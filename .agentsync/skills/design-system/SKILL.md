---
name: design-system
description: "Use when creating, changing or governing a design system: design tokens and themes, a DESIGN.md, shared UI components and their contracts, accessibility rules, a component package or shadcn registry, versioning, deprecation and adoption. Use it when the user says design system, tokens, theme, brand colours, component library, UI kit or DESIGN.md, or when the same styling decision is being made in a second place. It covers the rules and the shipped components. The site that shows them is design-library."
---

# Design system

The design system is the set of decisions and components the product ships. The design library is the
site that shows them live. Build the system first: a library without one is a gallery of drawings.

`ui` says how to style a screen, `shadcn` how to add components, and this skill how to decide, name,
ship and change what they share.

## Find what exists

1. Search for tokens (`@theme`, `:root` custom properties), a `DESIGN.md`, a UI package,
   `components.json`, and repeated class strings.
2. List each decision that exists twice with different values. Those conflicts are the real work.
3. Improve the existing system. Start a new one only when the user asks for it.

## One owner per decision

| Decision                          | Owner                                    | Everything else         |
| --------------------------------- | ---------------------------------------- | ----------------------- |
| Token values                      | One CSS file in the UI package           | Imports it              |
| Why the values are what they are  | `DESIGN.md`                              | Links to it             |
| Component behaviour and variants  | The component's source                   | Imports it              |
| How to use a component            | Its page in the design library           | Links to it             |

A design tool may be where values are chosen, but one direction of sync is the rule. Two editable
copies drift within weeks.

## Tokens

- **Three layers.** Raw values (`--green-700`), meaning (`--primary`, `--danger`), and only when needed a
  component value (`--sidebar-width`). Components read meaning, never raw values.
- **Name the job, not the look.** `--danger` survives a rebrand; `--red` does not.
- **Pairs.** Every background has a foreground chosen for it, and the pair passes contrast in every
  theme: 4.5:1 for text, 3:1 for large text and control edges.
- **Every theme defines every meaning token.** A missing one falls back silently.
- **Motion, layers and focus are tokens too:** durations, easings, `z-index` steps, the focus ring.
- Add a token on the second real use. One use is a value.

One web product needs only CSS variables and Tailwind's `@theme`. Add the standard token file and a
compiler only when a second platform needs the same values: see [tokens](references/tokens.md).

## DESIGN.md

A short file at the repository root that tells people and agents the look and the reasons. Write it when
none exists. Keep it under 200 lines and refer to token names. The format from Google Labs is still
marked alpha, so treat its linter as advice, not a gate. Template: [DESIGN.md](references/design-md.md).

## Components

Before adding one, name two real places that need it. Then decide its contract:

- **Job:** one sentence, and what to use instead when that is not the job.
- **Props:** the smallest set. Variants are a closed list of meanings (`tone="danger"`), not looks
  (`red`). No boolean that turns it into a different component.
- **States:** default, hover, focus, active, disabled, busy, empty, error, long text, right-to-left.
  List the ones that apply. All of them appear in its demo.
- **Escape hatch:** accept `className` and native props. If people keep overriding the same thing, the
  contract is wrong.
- **Accessibility:** native element first, then a headless primitive the repo already uses. State the
  role, the name, the keys and where focus goes.
- **Content:** what the label says, and what happens at twice the length.

Ship through the UI package inside a monorepo. Use a shadcn registry when separate repositories need to
own and edit the code.

## Change without breaking people

| Change                                                   | Release |
| -------------------------------------------------------- | ------- |
| Fix that keeps the look and the props                    | Patch   |
| New component, variant, optional prop or token           | Minor   |
| Removed or renamed prop or token, changed default, changed size or meaning | Major |

- Deprecate first: mark it `@deprecated` with the replacement, move every use you can reach, then remove
  it in the next major.
- A token value change can break contrast everywhere it is used. Check its pairs in every theme.
- One owner approves changes. Someone who needs an exception uses the escape hatch and says so; the
  second exception becomes a proposal.

## Keep it true

- Lint for raw palette classes and hex values in components.
- Test contrast pairs from the token file.
- Every component has a page and a demo in the [design library](../design-library/SKILL.md).

## Done

1. Each decision has one owner, and the duplicates are gone.
2. Every meaning token exists in every theme, and its pairs pass contrast.
3. Each new component has a job, a contract, every state and a real user.
4. The change is classified as patch, minor or major, and callers are moved.
