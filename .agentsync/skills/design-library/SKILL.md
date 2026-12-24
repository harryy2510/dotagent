---
name: design-library
description: "Use when building, extending or fixing a design library: the site where people see the design system live, with component pages, interactive demos, tokens, patterns, real product screens on phone, tablet and desktop, prototypes, proposals, slides and downloads. Use it when the user asks for a design library, component docs, a kitchen sink, a Storybook alternative, demos or clickable prototypes to share, a deck in the library, or a design system people can see and download. Ships a tested Fumadocs starter, filled in for a sample company, that also holds the engineering library. For how tokens and components themselves work use design-system; for system maps, tables, message flows and decisions use engineering-library."
---

# Design library

The place people go to see what we have, try it, show new work and get started. It shows the
[design system](../design-system/SKILL.md) and never holds a second copy of it.

A library dies when adding a page is slow or its pages stop being true. So **one text file adds a page**,
and **everything shown is the product's own code**.

See a finished one at <https://dotagent.dev/library/>. It is this skill's starter, unchanged.

## Start from the starter

`assets/starter` is a complete site on [Fumadocs](https://fumadocs.dev), TanStack Start and Vite+: menus,
search, live demos, device frames, diagrams, slides, proposals, downloads, Markdown for agents, MCP and
tests. Copy it. Do not write another shell, and do not start from an empty Fumadocs template.

```sh
cp -R <this skill>/assets/starter/. apps/library/
cd apps/library
bun install
bun run check
```

It comes filled in for Acme, a made-up company. Read a few of its pages first: they show how much belongs on
a page. Then replace it, in this order:

1. `library.config.ts`: `company`, `about`, `base` (`/` on its own domain), and which sections each library
   shows. Set `note` to `undefined`. Design and engineering share one app. Remove one if the team wants only one.
2. `content/`: delete Acme's pages, then write this team's.
3. `product/`: everything about the product, and the only place for it. Import tokens, components and logo from
   the app's package when there is one. Copy only when you cannot. Its files are listed in the starter's README:
   keep their names, and keep the class `.product` around every product style.
4. `README.md`: write this library's own.

Expect type errors until step 3 is finished. Then `bun run check` names every link, menu entry, diagram, demo and
screen that does not exist. `src/` holds nothing about Acme, so leave it alone.

No trace of Acme may stay. Search for `acme` at the end, and for the names of its people and jobs. Ask the user to
run `bun run dev` and look.

If the repository already has a healthy library, extend it. Offer a move only when finding or adding things
there is the actual complaint.

## Add things

| To add             | Do this                                                                                   |
| ------------------ | ----------------------------------------------------------------------------------------- |
| A page             | `content/<section>/<name>.mdx`, and its name in that folder's `meta.json`                 |
| A component        | A demo in `product/showcase/demos.story.tsx`, its name in `showcase/index.ts`, then a page |
| A product screen   | An entry in `product/screens/index.tsx`                                                    |
| A proposal         | A folder in `content/proposals/` with an `index.mdx`. It gets its own menu                 |
| A section          | A folder with a `meta.json`, its name in `content/meta.json` and in `library.config.ts`    |
| A diagram          | A list in `content/diagrams/`. See `engineering-library`                                   |

A demo names the props worth trying. Take their types from the component, so a new variant shows up by itself:

```tsx
// product/showcase/demos.story.tsx
type BadgeDemo = { children: string; tone: NonNullable<BadgeProps['tone']> }
const BadgeStory = (props: BadgeDemo) => <Badge {...props} />
export const badge = defineStory({
	Component: BadgeStory,
	args: { initial: { children: 'Overdue', tone: 'bad' } },
	displayName: 'Badge'
})
```

Pages use these without importing them:

| Write                                              | Shows                                                    |
| -------------------------------------------------- | -------------------------------------------------------- |
| `<Demo of="button" />`                             | The component, its options and its code                  |
| `<Shots of="today job">Caption</Shots>`            | Screens side by side. Each opens live                    |
| `<Screens of="phone board" />`                     | One screen to use, with a device and theme picker        |
| `<Examples><Example say="…">…</Example></Examples>` | Right and wrong, drawn with real components. Add `no`    |
| `<Colors group="brand" />`                          | Colors and contrast, read from the product's stylesheet  |
| `<TypeScale />`, `<Sizes />`, `<Shapes />`         | The lists in `product/showcase/foundations.ts`           |
| `<Facts><Fact name="Owner">…</Fact></Facts>`       | The few facts a reader needs first                       |
| `<Deck>` and `<Slide>`                             | Slides, with notes, presenter view and PDF               |

Page shapes and the four layouts: [pages](references/pages.md).

## Choose what goes in

Start with the sections that have content. An empty section teaches people not to look.

| Section       | Holds                                                                   |
| ------------- | ----------------------------------------------------------------------- |
| `guide`       | How the library works, how to add a page, what changed                  |
| `proposals`   | Work that still needs a decision. Shared with engineering               |
| `brand`       | Logo, voice, downloads                                                  |
| `foundations` | Color, type, space, icons, accessibility                                |
| `components`  | The kitchen sink, then one page per shipped component                   |
| `patterns`    | Problems that come up on more than one screen, such as errors and money |
| `screens`     | The product itself, running                                             |

A proposal says what we want. Every other page says what is true now. When a proposal ships, move what lasts
into those pages and set it to `done`. Tasks and dates belong in the issue tracker.

## Rules

1. **Import, never redraw.** If a component cannot be imported, fix the package. A new idea is a new
   component in the product, or a screen marked as part of a proposal.
2. **Read values, never retype them.** Colors, options and downloads come from the source.
3. **Show it in use.** A component page needs a real label and a real case, not “Button” and “Lorem ipsum”.
4. **Write facts.** Titles say what the page is. No slogans, no eyebrow labels, no three-card rows, no line
   that would fit any company.
5. **No real people's data, client names, secrets or internal numbers** in a page that leaves the company.
6. **Leave `src/styles` to the library and `product/tokens.css` to the product.** The library's rules sit in a
   lower cascade layer so they cannot restyle a component on display. Keep it that way.

## Look at it

The checks do not test how a page looks. After any change to layout or styles, look at every kind of page before you say it is done:
a reading page, a component, a canvas, slides, a list and all three home pages, at 1440 and 390 pixels wide, in light
and dark. If you may not open a browser, say plainly that the look is unchecked and list what the user should
open.

## Publish

`bun run build` writes plain files to `.output/public`: one HTML file per page, `llms.txt`, and each page as
Markdown. Any static host works. Under a folder such as `/library/`, copy them into that folder.

- The site shows its own screens in frames, so it needs `frame-ancestors 'self'`. It also needs `'unsafe-inline'` and `'wasm-unsafe-eval'` scripts, for the
  first drawing and code colors. Give it its own headers if the site around it is stricter.
- It has no sign-in. A company library goes behind the host's access control **before** the first deploy. The
  search index and `llms-full.txt` hold every page, so protect them too.
- The user deploys.

## Done

1. `bun run check` and `bun run build` pass.
2. Nothing of Acme is left, and every demo and screen is the shipped code.
3. A newcomer reaches any component from the home page in two steps.
4. You looked at it, or said that nobody has.
