# Library

A design library and an engineering library in one site, built on [Fumadocs](https://fumadocs.dev). It comes filled in for Acme, a made-up company, so you can see what a finished one looks like and replace it piece by piece.

```bash
bun install
bun run dev      # http://localhost:5202
bun run check    # format, lint, types and tests
bun run build    # plain files in .output/public, for any host
```

| Folder              | Holds                                                     | You          |
| ------------------- | --------------------------------------------------------- | ------------ |
| `library.config.ts` | Name, address, and which sections each library shows      | Change first |
| `product/`          | Tokens, components, logo, screens, and how they are shown | Replace      |
| `content/`          | The pages, one text file each, and the diagrams           | Rewrite      |
| `src/`              | The site itself. Nothing in it is about Acme              | Leave alone  |

## Making it yours

1. **`library.config.ts`**: `company`, `about` and `base`. Use `/` as the base if the library has its own domain. Set `note` to `undefined`. Remove a library you do not want.
2. **`content/`**: delete Acme's pages first, then write yours. Keep `meta.json` in step with the files.
3. **`product/`**: put your own code behind the same file names.

| File in `product/`         | What it has to do                                                                                                                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tokens.css`               | Define your colors on `.product`, and the dark ones as this file does. `background`, `foreground`, `card`, `muted`, `muted-foreground`, `border`, `primary` and `primary-foreground` are used by the library too |
| `fonts.ts`                 | Load your font. Name it in `--font-product`                                                                                                                                                                      |
| `ui/`, `logo/`             | Your components, and `mark.svg`, which is also the browser icon                                                                                                                                                  |
| `screens/index.tsx`        | List your screens and the sizes each was designed for                                                                                                                                                            |
| `showcase/index.ts`        | Say which demos exist, what is on the kitchen sink, and the picture that opens the design library                                                                                                                |
| `showcase/foundations.ts`  | Color groups, text sizes, spacing and the list of downloads                                                                                                                                                      |
| `showcase/demos.story.tsx` | One demo per component. Its options come from the props type you give it                                                                                                                                         |

Until every import has a home again, `bun run check` stops at type errors. After that its tests name each link, menu entry, diagram, demo and screen that does not exist.

Then write your own README over this one, and search the folder for `acme`.

The guide inside the library explains how to add a page, what a proposal contains and which layout to use.

## Agents

Every page is also Markdown at its own address with `.md`, and `llms.txt` lists them all. Inside the repository, `bun run mcp` offers the same pages as MCP tools.

## Private libraries

The site is only files, so it has no sign-in of its own. Put a company library behind your host's access control before you publish it. The search index and `llms-full.txt` contain every page, so they need the same protection.
