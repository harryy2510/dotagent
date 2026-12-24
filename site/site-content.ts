import { readFile, readdir, stat } from "node:fs/promises";
import { extname } from "node:path";
import { fileURLToPath } from "node:url";
import { type Plugin } from "vite-plus";

const repo = new URL("../", import.meta.url);

// An explicit public file map, not a server for arbitrary repository paths.
// The same map feeds Vite dev middleware and production build assets.
export async function publicFiles() {
  const files = new Map<string, URL>([
    ["install", new URL("install.sh", repo)],
    ["readme.md", new URL("README.md", repo)],
    ["pack/memory/fragments/dotagent.md", new URL(".agentsync/memory/fragments/dotagent.md", repo)],
  ]);
  async function addDirectory(directory: URL, prefix: string) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const source = new URL(entry.name, directory);
      if (entry.isDirectory()) {
        await addDirectory(new URL(`${entry.name}/`, directory), `${prefix}${entry.name}/`);
      } else if (entry.isFile() && /\.(md|png)$/.test(entry.name)) {
        files.set(`${prefix}${entry.name}`, source);
      }
    }
  }
  await addDirectory(new URL(".agentsync/skills/", repo), "pack/skills/");
  return files;
}

/** The demo at /library/, as `build.ts` last built it. */
export const libraryOutput = new URL(".library/.output/public/", import.meta.url);

const types: Record<string, string> = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".json": "application/json",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".zip": "application/zip",
  // The search index has no extension.
  "": "application/json; charset=utf-8",
};

type Reply = { status: number; headers?: Record<string, string>; body?: string | Buffer };

/** Answers an address under /library/ like the published site does, or nothing when no page has it. */
export async function libraryReply(pathname: string, from = libraryOutput): Promise<Reply | null> {
  if (!(await stat(new URL("index.html", from)).catch(() => null)))
    return {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
      body: 'The library is not built yet. Run "bun run build" in site/ once, then reload this page.\n',
    };
  const file = new URL(`.${pathname.slice("/library".length) || "/"}`, from);
  if (!file.href.startsWith(from.href)) return null;
  const found = await stat(file).catch(() => null);
  if (found?.isDirectory() && !pathname.endsWith("/"))
    return { status: 308, headers: { Location: `${pathname}/` } };
  const source = found?.isDirectory() ? new URL("index.html", file) : file;
  const body = await readFile(source).catch(() => null);
  if (!body) return null;
  const type = types[extname(source.pathname)] ?? "application/octet-stream";
  return { status: 200, headers: { "Content-Type": type, "Cache-Control": "no-cache" }, body };
}

export function siteContent(): Plugin {
  return {
    name: "dotagent-public-source",
    async configureServer(server) {
      const files = await publicFiles();
      for (const source of files.values()) server.watcher.add(fileURLToPath(source));
      server.middlewares.use((req, res, next) => {
        const address = req.url?.split("?")[0] ?? "";
        if (/^\/library(?:\/|$)/.test(address)) {
          libraryReply(address)
            .then((reply) => {
              if (!reply) return next();
              res.writeHead(reply.status, reply.headers);
              res.end(req.method === "HEAD" ? undefined : reply.body);
            })
            .catch(next);
          return;
        }
        const pathname = address.replace(/^\//, "");
        const source = files.get(pathname);
        if (!source) {
          next();
          return;
        }
        if (req.method !== "GET" && req.method !== "HEAD") {
          res.statusCode = 405;
          res.end();
          return;
        }
        readFile(source)
          .then((content) => {
            res.setHeader(
              "Content-Type",
              pathname.endsWith(".png") ? "image/png" : "text/plain; charset=utf-8",
            );
            res.setHeader("X-Content-Type-Options", "nosniff");
            res.setHeader("Cache-Control", "no-cache");
            res.end(req.method === "HEAD" ? undefined : content);
          })
          .catch(next);
      });
      // Runs after Vite has looked for a file or a page, so what is left does not exist.
      return () => {
        server.middlewares.use((req, res, next) => {
          const address = req.url ?? "/";
          if (address.split("?")[0]!.endsWith("index.html")) return next();
          readFile(new URL("404.html", import.meta.url))
            .then((page) => {
              res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
              res.end(page);
            })
            .catch(next);
        });
      };
    },
    async generateBundle() {
      for (const [fileName, source] of await publicFiles()) {
        this.emitFile({ type: "asset", fileName, source: await readFile(source) });
      }
    },
  };
}
