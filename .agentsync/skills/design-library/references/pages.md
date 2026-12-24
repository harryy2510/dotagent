# Page shapes

Skip a part that would be empty. Order matters: readers learn where to look.

## Contents

- [The four layouts](#the-four-layouts)
- [Component](#component)
- [Pattern](#pattern)
- [Proposal](#proposal)
- [Prototype](#prototype)
- [Slides](#slides)

## The four layouts

Set `layout` at the top of the page.

| Layout      | For                                         | Gives you                                      |
| ----------- | ------------------------------------------- | ---------------------------------------------- |
| `reading`   | Text people read from top to bottom          | A readable column and an outline. The default  |
| `component` | Examples that need room                      | The full width, with text between              |
| `canvas`    | One diagram or one live screen, nothing else | The whole window                               |
| `slides`    | A `<Deck>`                                   | Thumbnails, notes, presenter view and PDF      |

`description` is one sentence under the title. Leave it out when the title is enough. `also` lists the other
words people search for: a page called Status is also “badge” and “pill”.

## Component

1. The demo. People come to look.
2. **Which one**, or when to use it, and what to use instead.
3. **Rules**: at most five.
4. Right and wrong, with real components. Each pair shows one difference.

No table of props. The demo's options come from the types, and the editor shows the rest.

## Pattern

1. The screens where it happens.
2. What people see, in order.
3. Rules, including what never to do.
4. A link to the proposal or decision behind it.

## Proposal

A question one person can judge in five minutes is one page: what, why, what it costs. When design and
engineering both have to agree, use a folder. Group the pages in `meta.json` with `---Design---` lines.

| Group       | Pages                                                          |
| ----------- | -------------------------------------------------------------- |
| Start here  | Overview, what goes wrong today, the rules                     |
| Design      | Screens, a user flow, one page per hard question               |
| Engineering | How it works, data model, build plan, how we know it works     |
| Decisions   | Settled, still open                                            |
| Share       | Slides                                                         |

**Overview, Settled and Still open are always there.**

- The overview starts with the decision needed, by whom and by when. Then the change, in the screens that are
  different, what stays the same, and what it costs.
- List open questions under `waiting` at the top of `index.mdx`. They show on the home page.
- Every open question names a person, says what it blocks, and says what you suggest. If nobody owns it yet,
  write “No owner yet”. Never pick a name.
- An answer moves to Settled the same day, with the date and the reason. Rejected ideas go there too.
- Never invent a number, a quote or a date. Write what is missing and who can supply it.

## Prototype

Add it as a product screen, so it opens in a real device frame. Put the question it answers in the proposal,
and say what is fake. Use awkward data: a long name, nothing at all, a thousand rows. It calls no real API.

## Slides

One idea on each slide, and the title says it. Five looks: `title`, `statement`, `split`, `full`, `closing`.

1. The point, with the screens that show it.
2. Why it matters: one number or one story.
3. What changes, in the real screens.
4. How it works: one diagram.
5. What you need from the room, and by when.

Details go in `notes`. Slides use the product's type and colors, so they already look like the company.
