import { access, copyFile, cp, readFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "vite-plus";
import { libraryOutput } from "./site-content.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const modeIndex = process.argv.indexOf("--mode");
await build({
  root,
  mode: modeIndex === -1 ? "production" : process.argv[modeIndex + 1],
  // Only Vite's generated directory is replaced, never source files.
  build: { outDir: "dist", emptyOutDir: true },
});
for (const name of ["_headers", "_redirects", "CNAME"]) {
  await copyFile(`${root}${name}`, `${root}dist/${name}`);
}

/** The demo at /library/ is the starter itself. It is built in a copy, so the skill's folder stays clean. */
async function buildLibrary() {
  const work = `${root}.library`;
  await rm(work, { recursive: true, force: true });
  await cp(`${root}../.agentsync/skills/design-library/assets/starter`, work, { recursive: true });
  for (const command of [
    ["bun", "--no-env-file", "install", "--frozen-lockfile"],
    ["bun", "--no-env-file", "run", "build"],
  ]) {
    const { exitCode } = Bun.spawnSync(command, {
      cwd: work,
      stdout: "inherit",
      stderr: "inherit",
    });
    if (exitCode !== 0) throw new Error(`The library did not build: ${command.join(" ")}`);
  }
  const page = await readFile(new URL("index.html", libraryOutput), "utf8");
  for (const [, path] of page.matchAll(/href="\/library\/([^"]+\.css)"/g)) {
    // A page that names a stylesheet the build did not write would open without any styles.
    await access(new URL(path!, libraryOutput));
  }
  await cp(fileURLToPath(libraryOutput), `${root}dist/library`, { recursive: true });
  const home = await readFile(`${root}dist/index.html`, "utf8");
  for (const [, path] of home.matchAll(/href="\.\/(library\/[^"]*)"/g)) {
    await access(`${root}dist/${path}index.html`);
  }
}
await buildLibrary();
