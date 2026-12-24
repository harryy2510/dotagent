import { expect, test } from "vite-plus/test";
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build, createServer, preview } from "vite-plus";
import { libraryReply, publicFiles } from "./site-content.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const skillCount = (
  await readdir(join(root, "../.agentsync/skills"), { withFileTypes: true })
).filter((entry) => entry.isDirectory()).length;

test("development and production serve every source link as the actual file", async () => {
  const outDir = await mkdtemp(join(tmpdir(), "dotagent-site-"));
  const files = await publicFiles();
  const dev = await createServer({
    root,
    envDir: false,
    logLevel: "silent",
    server: { host: "127.0.0.1", port: 0 },
  });
  let built: Awaited<ReturnType<typeof preview>> | undefined;
  try {
    await dev.listen();
    await build({ root, envDir: false, logLevel: "silent", build: { outDir, emptyOutDir: false } });
    built = await preview({
      root,
      envDir: false,
      logLevel: "silent",
      build: { outDir },
      preview: { host: "127.0.0.1", port: 0 },
    });
    for (const server of [dev, built]) {
      const address = server.httpServer?.address();
      if (!address || typeof address === "string") throw new Error("Missing preview address");
      const origin = `http://127.0.0.1:${address.port}`;
      const page = await (await fetch(origin)).text();
      expect(page.match(/class="skill-row"/g)).toHaveLength(skillCount);
      expect(page).toContain("curl -fsSL https://dotagent.dev/install | sh");
      expect(page).not.toContain("--source");
      expect(page).not.toContain("<!--skill-rows-->");
      for (const [path, source] of files) {
        const response = await fetch(`${origin}/${path}`);
        expect(response.status, `${origin}/${path}`).toBe(200);
        expect(response.headers.get("content-type")).not.toContain("text/html");
        expect(Buffer.from(await response.arrayBuffer()).equals(await readFile(source))).toBe(true);
      }
      // Check every local navigation target, not just the links in the file map.
      for (const [, path] of page.matchAll(/(?:href|src)="\.\/([^"]+)"/g)) {
        // The library is built by build.ts, which checks these links itself.
        if (!path!.startsWith("library/"))
          expect((await fetch(`${origin}/${path}`)).status, path).toBe(200);
      }
      // The home page must never stand in for a page that is missing: its links would then stack up.
      for (const path of [
        "nope",
        "nope/deeper/",
        "library/nope/",
        "library/design/library/design/",
      ]) {
        const response = await fetch(`${origin}/${path}`);
        expect(response.status, path).not.toBe(200);
        expect(await response.text(), path).not.toContain('class="skill-row"');
      }
    }
  } finally {
    if (built) await built.close();
    await dev.close();
    await rm(outDir, { recursive: true, force: true });
  }
}, 30_000);

test("development serves the built library, and says so when it is not built", async () => {
  const folder = await mkdtemp(join(tmpdir(), "dotagent-library-"));
  const from = pathToFileURL(`${folder}/public/`);
  try {
    expect((await libraryReply("/library/design/", from))?.status).toBe(503);
    await mkdir(new URL("design/", from), { recursive: true });
    await writeFile(new URL("index.html", from), "library");
    await writeFile(new URL("design/index.html", from), "design");
    await writeFile(`${folder}/private.txt`, "private");
    expect(String((await libraryReply("/library/", from))?.body)).toBe("library");
    expect(String((await libraryReply("/library/design/", from))?.body)).toBe("design");
    expect((await libraryReply("/library/design", from))?.headers?.["Location"]).toBe(
      "/library/design/",
    );
    expect(await libraryReply("/library/nope/", from)).toBeNull();
    expect(await libraryReply("/library/../private.txt", from)).toBeNull();
    expect(await libraryReply("/library/%2e%2e/private.txt", from)).toBeNull();
    expect(await libraryReply("/library/..%2fprivate.txt", from)).toBeNull();
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
});
