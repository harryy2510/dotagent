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
