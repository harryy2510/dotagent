import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vite-plus/test";
import { parse } from "yaml";

const root = fileURLToPath(new URL("../../", import.meta.url));
const pack = join(root, ".agentsync");
const skillsDir = join(pack, "skills");
const names = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

// The Agent Skills specification, plus two keys Claude Code reads and other hosts ignore.
const knownKeys = new Set([
  "name",
  "description",
  "license",
  "compatibility",
  "metadata",
  "allowed-tools",
  "user-invocable",
  "disable-model-invocation",
]);

function markdownFiles(directory: string): string[] {
  return readdirSync(directory, { recursive: true, encoding: "utf8" })
    .filter((path) => /\.mdx?$/.test(path) && !path.includes("node_modules"))
    .map((path) => join(directory, path));
}

function readSkill(name: string) {
  const source = readFileSync(join(skillsDir, name, "SKILL.md"), "utf8");
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`${name}: SKILL.md needs YAML frontmatter`);
  const frontmatter = parse(match[1]!) as Record<string, string | undefined>;
  return { frontmatter, body: match[2]! };
}

function localLinks(source: string) {
  const prose = source.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  return [...prose.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)]
    .map((match) => match[1]!)
    .filter((path) => !/^(?:[a-z]+:|\/)/.test(path));
}

describe.each(names)("skill %s", (name) => {
  const { frontmatter, body } = readSkill(name);

  // Codex skips a skill whose description is over the limit, so this is not cosmetic.
  test("follows the Agent Skills specification", () => {
    expect(frontmatter["name"]).toBe(name);
    expect(name).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    expect(name.length).toBeLessThanOrEqual(64);
    const description = frontmatter["description"] ?? "";
    expect(description.length).toBeGreaterThan(0);
    expect(description.length).toBeLessThanOrEqual(1024);
    expect(Object.keys(frontmatter).filter((key) => !knownKeys.has(key))).toEqual([]);
  });

  test("keeps SKILL.md small enough to load whole", () => {
    expect(body.split("\n").length).toBeLessThanOrEqual(500);
    // About 5,000 tokens at four characters each; security-audit is the one long workflow.
    expect(body.length).toBeLessThanOrEqual(name === "security-audit" ? 26_000 : 20_000);
  });

  test("has no broken links and no reference nobody points to", () => {
    const directory = join(skillsDir, name);
    const files = markdownFiles(directory).filter((path) => !path.includes("/assets/"));
    const sources = files.map((path) => ({ path, text: readFileSync(path, "utf8") }));
    const broken = sources.flatMap(({ path, text }) =>
      localLinks(text)
        .filter((link) => !existsSync(resolve(dirname(path), link)))
        .map((link) => `${relative(directory, path)} -> ${link}`),
    );
    expect(broken).toEqual([]);
    const orphans = files.filter((path) => {
      const file = path.split("/").at(-1)!;
      return (
        file !== "SKILL.md" &&
        !sources.some((source) => source.path !== path && source.text.includes(file))
      );
    });
    expect(orphans.map((path) => relative(directory, path))).toEqual([]);
  });
});

describe("compliance rules", () => {
  const rules = join(skillsDir, "compliance/references");
  const files = [...markdownFiles(join(rules, "rules")), join(rules, "deadlines.md")];
  // Places that make, enforce or publish the rules. A law firm or a news site can point at one, not replace it.
  const official =
    /^https?:\/\/(?:[\w-]+\.)*(?:gov|mil|europa\.eu|gov\.\w{2}|go\.(?:jp|kr)|gc\.ca|parl\.ca|state\.\w{2}\.us|cityofnewyork\.us|tnsosfiles\.com|flrules\.org|(?:legis|leg|legislature|le)\.[\w.]+|legislation\.gov\.uk|parliament\.uk|ico\.org\.uk|admin\.ch|cnil\.fr|gouv\.qc\.ca|iso\.org|iec\.ch|aicpa-cima\.com|aicpa\.org|pcisecuritystandards\.org|hitrustalliance\.net|cloudsecurityalliance\.org|sharedassessments\.org|iasme\.co\.uk|iaf\.nu|anab\.qualtraxcloud\.com|w3\.org|etsi\.org|uniformlaws\.org|ilga\.gov|nysenate\.gov|law\.cornell\.edu)(?:\/|$)/;

  test("every rule file says when it was checked and links official sources", () => {
    expect(files.length).toBeGreaterThan(10);
    for (const path of files) {
      const text = readFileSync(path, "utf8");
      expect(text, path).toMatch(/^\*\*Checked:\*\* 20\d\d-\d\d-\d\d/m);
      if (path.endsWith("deadlines.md")) continue;
      expect(text, path).toMatch(/^### Does it apply\?/m);
      expect(text, path).toContain("Quickest way out:");
      const lines = text
        .split("\n")
        .flatMap((line) =>
          [...line.matchAll(/https?:\/\/[^\s)>|\]]+/g)].map((match) => ({ line, link: match[0] })),
        );
      expect(lines.length, path).toBeGreaterThan(2);
      // Some countries publish a law only as a scan. A copy may stand in when the line says that it is one.
      const others = lines.filter(
        ({ line, link }) => !official.test(link) && !/unofficial copy/i.test(line),
      );
      expect(
        others.map(({ link }) => link),
        path,
      ).toEqual([]);
    }
  });

  test("the questions lead to every rule file", () => {
    const applies = readFileSync(join(rules, "applies.md"), "utf8");
    const missing = markdownFiles(join(rules, "rules")).filter(
      (path) => !applies.includes(`rules/${path.split("/").at(-1)}`),
    );
    expect(missing).toEqual([]);
  });

  // An old date is a reason to look, not a reason to stop somebody's commit.
  test("rule files older than 90 days are named", () => {
    const old = files.filter((path) => {
      const date = /^\*\*Checked:\*\* (\S+)/m.exec(readFileSync(path, "utf8"))?.[1] ?? "";
      return Date.now() - Date.parse(date) > 90 * 86_400_000;
    });
    if (old.length)
      console.warn(
        `Run "compliance refresh". Not checked for 90 days: ${old.map((path) => relative(rules, path)).join(", ")}`,
      );
  });
});

describe("pack inventory", () => {
  test("the memory fragment routes to every skill and to nothing else", () => {
    const fragment = readFileSync(join(pack, "memory/fragments/dotagent.md"), "utf8");
    const table = fragment.slice(fragment.indexOf("## Load"));
    const routed = [...table.matchAll(/^\|[^|]+\|([^|]+)\|$/gm)].flatMap((row) =>
      [...row[1]!.matchAll(/`([a-z0-9-]+)`/g)].map((match) => match[1]!),
    );
    expect([...new Set(routed)].sort()).toEqual(names);
  });

  test("every stated skill count matches the pack", () => {
    for (const file of ["README.md", ".agentsync/README.md", "site/index.html"]) {
      const text = readFileSync(join(root, file), "utf8").replace(/\s+/g, " ");
      const counts = [...text.matchAll(/(\d+) (?:engineering )?skills/g)].map(
        (match) => +match[1]!,
      );
      expect(counts.length, file).toBeGreaterThan(0);
      expect(new Set(counts), file).toEqual(new Set([names.length]));
    }
  });
});

test("security-audit validators pass their own suite", () => {
  const cwd = join(skillsDir, "security-audit");
  const suites = readdirSync(cwd).filter((file) => file.endsWith(".test.cjs"));
  expect(suites.length).toBeGreaterThan(0);
  execFileSync("node", ["--test", ...suites], { cwd, stdio: "pipe" });
}, 60_000);
