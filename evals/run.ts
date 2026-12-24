// Runs each case with and without its skill, then checks the answers with fixed rules.
//
//   bun evals/run.ts                       every case once, plus the trigger check
//   bun evals/run.ts --runs 3 lean hono    these skills, three times each
//   bun evals/run.ts --only-triggers
//
//   bun evals/run.ts --cli droid           with the Droid CLI instead of Claude
//
// It uses the CLI you are signed in to, so it spends your plan or credits.
import { mkdir, mkdtemp, readdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cases, triggers, type Case, type Check } from "./cases.ts";

const root = new URL("../", import.meta.url).pathname;
const args = process.argv.slice(2);
const option = (name: string, fallback: string) => {
  const index = args.indexOf(name);
  return index === -1 ? fallback : (args.splice(index, 2)[1] ?? fallback);
};
const cli = option("--cli", "claude") === "droid" ? "droid" : "claude";
const model = option("--model", "");
const runs = Number(option("--runs", "1"));
const onlyTriggers = args.includes("--only-triggers");
const wanted = new Set(args.filter((arg) => !arg.startsWith("--")));

const BASE =
  "You are a coding agent. You have no tools in this session. Answer with the files, code and commands you would produce, in fenced code blocks, and a short explanation.";

const cwd = await mkdtemp(join(tmpdir(), "dotagent-evals-"));

/**
 * Both CLIs run in an empty folder and cannot read files, so an answer cannot open a skill. Claude's
 * safe mode also drops your own memory file; Droid keeps it, equally in both columns. Droid insists
 * on one tool, so it gets the to-do list.
 */
const COMMANDS = {
  claude: (system: string) =>
    ["claude", "-p", "--safe-mode", "--no-session-persistence", "--tools", ""].concat(
      ["--output-format", "json", "--max-budget-usd", "1", "--system-prompt", system],
      model ? ["--model", model] : [],
    ),
  droid: (system: string) =>
    ["droid", "exec", "--output-format", "json", "--only-tools", "TodoWrite"].concat(
      ["--disable-builtin-skills", "--append-system-prompt", system],
      model ? ["--model", model] : [],
    ),
};

async function ask(system: string, prompt: string) {
  const child = Bun.spawn(COMMANDS[cli](system), {
    cwd,
    stdin: new Blob([prompt]),
    stdout: "pipe",
    stderr: "pipe",
  });
  const [out, error] = await Promise.all([
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
  ]);
  if (!out.trim()) throw new Error(`${cli} gave no answer: ${error.slice(0, 400)}`);
  const reply: { result: string; is_error: boolean } = JSON.parse(out);
  if (reply.is_error || (await child.exited) !== 0)
    throw new Error(`${cli}: ${reply.result.slice(0, 400)}`);
  return reply.result;
}

function passes(check: Check, answer: string) {
  const text =
    check.in === "text"
      ? answer
      : [...answer.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map((match) => match[1]).join("\n");
  // An answer without code cannot pass by simply lacking something.
  if (!text.trim()) return false;
  return (!check.has || check.has.test(text)) && (!check.lacks || !check.lacks.test(text));
}

const skillText = (name: string) => readFile(`${root}.agentsync/skills/${name}/SKILL.md`, "utf8");

/** Six at a time: enough to be quick, few enough to stay under rate limits. */
async function pool<T, R>(items: T[], work: (item: T) => Promise<R>) {
  const results: R[] = [];
  const queue = items.entries();
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (const [index, item] of queue) results[index] = await work(item);
    }),
  );
  return results;
}

type Result = {
  case: Case;
  withSkill: boolean;
  opened: string[];
  failed: string[];
  answer: string;
};

/**
 * A real agent opens the files a skill links to. This one has no tools, so it names the files it wants
 * and gets them, up to three times: enough for a link inside a linked file.
 */
async function openSkill(name: string, prompt: string) {
  const folder = `${root}.agentsync/skills/${name}/`;
  const closed = new Set(
    [...new Bun.Glob("references/**/*.md").scanSync(folder)].map((path) => path.toString()),
  );
  const opened = [`SKILL.md\n\n${await skillText(name)}`];
  for (let round = 0; round < 3 && closed.size; round++) {
    const answer = await ask(
      `You are a coding agent about to do a task. These are the skill files you have open:\n\n${opened.join("\n\n---\n\n")}\n\nWhich linked files do you need to open next for this task? Reply with JSON only: an array of paths from the skill folder, such as ["references/example.md"]. Reply [] when you have what you need.`,
      prompt,
    );
    const paths: unknown = JSON.parse(answer.match(/\[[^\]]*\]/)?.[0] ?? "[]");
    const wantedFiles = Array.isArray(paths) ? paths.filter((path) => closed.delete(path)) : [];
    if (!wantedFiles.length) break;
    for (const path of wantedFiles)
      opened.push(`${path}\n\n${await readFile(folder + path, "utf8")}`);
  }
  return opened;
}

async function runCase(item: { case: Case; withSkill: boolean }): Promise<Result> {
  const files = item.withSkill ? await openSkill(item.case.skill, item.case.prompt) : [];
  const system = files.length
    ? `${BASE}\n\nFollow this skill:\n\n${files.join("\n\n---\n\n")}`
    : BASE;
  const answer = await ask(system, item.case.prompt);
  const failed = item.case.checks.filter((check) => !passes(check, answer));
  return {
    ...item,
    opened: files.map((file) => file.slice(0, file.indexOf("\n"))),
    answer,
    failed: failed.map((check) => check.name),
  };
}

async function runTriggers() {
  const names = (await readdir(`${root}.agentsync/skills`)).sort();
  const listing = await Promise.all(
    names.map(async (name) => {
      const description = /^description:\s*(.*)$/m.exec(await skillText(name))?.[1] ?? "";
      return `- ${name}: ${description}`;
    }),
  );
  const answer = await ask(
    "You choose which skills a coding agent opens before it starts. Open every skill the request needs and no others. Reply with JSON only: an array with one array of skill names per request, in order.",
    `Skills:\n${listing.join("\n")}\n\nRequests:\n${triggers.map(({ query }, index) => `${index + 1}. ${query}`).join("\n")}`,
  );
  const chosen: string[][] = JSON.parse(
    answer.slice(answer.indexOf("["), answer.lastIndexOf("]") + 1),
  );
  return triggers.map((trigger, index) => {
    const opened = chosen[index] ?? [];
    const missing = trigger.expect.filter((name) => !opened.includes(name));
    const wrong = (trigger.never ?? []).filter((name) => opened.includes(name));
    return { query: trigger.query, opened, missing, wrong, ok: !missing.length && !wrong.length };
  });
}

const selected = onlyTriggers ? [] : cases.filter((item) => !wanted.size || wanted.has(item.skill));
const jobs = selected.flatMap((item) =>
  Array.from({ length: runs }, () => [
    { case: item, withSkill: false },
    { case: item, withSkill: true },
  ]).flat(),
);
const results = await pool(jobs, runCase);
const triggerResults = onlyTriggers || !wanted.size ? await runTriggers() : [];

const score = (list: Result[]) => {
  const total = list.reduce((sum, result) => sum + result.case.checks.length, 0);
  const passed = total - list.reduce((sum, result) => sum + result.failed.length, 0);
  return `${passed}/${total}`;
};
const lines = [
  `# Evaluation results`,
  "",
  `\`${cli}\` with ${model ? `\`${model}\`` : "its default model"}, ${runs} run${runs === 1 ? "" : "s"} per case, ${new Date().toISOString().slice(0, 10)}. Written by \`evals/run.ts\`.`,
];
if (selected.length) {
  lines.push(
    "",
    "| Skill | Case | Without | With | Still failing with the skill |",
    "| --- | --- | --- | --- | --- |",
  );
  for (const item of selected) {
    const mine = results.filter((result) => result.case === item);
    const withSkill = mine.filter((result) => result.withSkill);
    const failing = new Set(withSkill.flatMap((result) => result.failed));
    lines.push(
      `| \`${item.skill}\` | ${item.id} | ${score(mine.filter((result) => !result.withSkill))} | ${score(withSkill)} | ${[...failing].join(", ") || "none"} |`,
    );
  }
  lines.push(
    `| **All** | | **${score(results.filter((result) => !result.withSkill))}** | **${score(results.filter((result) => result.withSkill))}** | |`,
  );
}
if (triggerResults.length) {
  const missed = triggerResults.filter((result) => !result.ok);
  lines.push(
    "",
    `Choosing the right skill from descriptions alone: ${triggerResults.length - missed.length} of ${triggerResults.length}.`,
  );
  for (const miss of missed) {
    lines.push(
      `- “${miss.query}” opened ${miss.opened.join(", ") || "nothing"}; missing ${miss.missing.join(", ") || "none"}; wrong ${miss.wrong.join(", ") || "none"}`,
    );
  }
}

const folder = `${root}evals/.runs`;
await mkdir(folder, { recursive: true });
const stamp = new Date().toISOString().replaceAll(/[:.]/g, "-");
await writeFile(
  `${folder}/${stamp}.json`,
  JSON.stringify(
    {
      cli,
      model,

      results: results.map((result) => ({ ...result, case: result.case.id })),
      triggerResults,
    },
    null,
    2,
  ),
);
console.log(`${lines.join("\n")}\n\nFull answers: evals/.runs/${stamp}.json`);
if (!onlyTriggers && !wanted.size)
  await writeFile(`${root}evals/RESULTS.md`, `${lines.join("\n")}\n`);
