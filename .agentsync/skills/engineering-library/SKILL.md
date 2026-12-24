---
name: engineering-library
description: "Use when building or extending an engineering library: the site where engineers see how current systems fit together and where they propose and present work. Covers infrastructure and architecture diagrams with real service logos, sequence diagrams, user flows, database tables and schemas, decision records, technical proposals and RFCs, runbooks, service levels, on call and onboarding for new engineers. Use it when the user asks to document the architecture, map our systems, draw a diagram, show the database, write a proposal, ADR, RFC or runbook, present technical work or help a new engineer start. Not for tasks, sprints or roadmaps."
---

# Engineering library

One place that answers **how does it work today**, **why is it like this**, and **what are we thinking of doing
next**. It is one half of the same app as the [design library](../design-library/SKILL.md): one setup, one guide,
one list of proposals.

See a finished one at <https://dotagent.dev/library/engineering/>.

Tasks, sprints and assignments stay in the issue tracker. A page may link to a ticket. It never tracks one.

## Set it up

Follow [design-library](../design-library/SKILL.md) to copy its starter. If the team only wants the
engineering half, remove the design entry from `libraries` in `library.config.ts`, and delete its folders in
`content/`. `bun run check` lists every link that has to go.

For a single diagram, proposal or decision in a repository with no library, write the Markdown file where its
docs already live. Do not build a site for one page.

## What belongs in it

| Section      | Answers                                          | Comes from                            |
| ------------ | ------------------------------------------------ | ------------------------------------- |
| `system`     | What runs, where the code is, how a change ships | Infrastructure code and configuration |
| `data`       | What we store, who can see it, when it goes      | The schema in the code                |
| `flows`      | What happens when somebody taps a button         | The code path, read end to end        |
| `decisions`  | Why is it like this?                             | Written once, then replaced           |
| `operations` | What we promise, and what to do when it breaks   | The people on call                    |
| `proposals`  | What should we change?                           | Shared with design                    |

The home page opens with the map of what is running, because a person on call needs that first.

## Describe what is true

Read the code before drawing: entry points, configuration, queues, bindings, infrastructure code, schemas and
outbound calls. [Sources](references/sources.md) says where each fact comes from. Then:

1. **Draw from evidence.** For each part, know the file that proves it. Turn what you could not confirm into a
   question for its owner. Never fill a gap with a plausible guess.
2. **Draw what is there.** A product with no server or database gets a map of its real files and services, or no
   map. It does not get an imagined backend.
3. **Generate what can be generated.** A hand-drawn table is wrong after the next migration.
4. **Never include** secrets, account numbers, internal addresses, state files or real customer rows. Everyone
   with the link reads this.

## Draw

You write short lists in `content/diagrams/`. The starter places the cards, routes the lines, and turns every
diagram into sentences for screen readers and agents. No coordinates.

| Question                              | Write                                     | Shows                                        |
| ------------------------------------- | ----------------------------------------- | -------------------------------------------- |
| What exists, and what talks to what?  | `SystemMap`, `<System of="…" />`          | Zones of services with their real logos      |
| How do the tables relate?             | `DataModel`, `<Database of="…" />`        | Tables with types, keys and links            |
| How does a person get through it?     | `Journey`, `<UserFlow of="…" />`          | Real screens in order. Each opens live       |
| In what order do the parts talk?      | `Sequence`, `<Messages of="…" />`         | Lanes and numbered messages                  |

```ts
export const production: SystemMap = {
	links: [{ from: 'app', to: 'api' }, { from: 'api', to: 'database' }],
	zones: [
		{ at: [0, 0], id: 'people', title: 'People', tone: 'blue', services: [
			{ id: 'app', name: 'Web app', role: 'Customers', logo: 'react', about: 'What it does, and one thing worth knowing.' }
		] },
		{ at: [1, 0], columns: 2, id: 'cloud', title: 'AWS', tone: 'amber', services: [/* … */] }
	]
}
```

- `at` is the column and row of a zone, or of a table. A user flow is one array per row, with `null` for a gap.
- Add logos in `src/diagrams/logos.tsx`, from `@thesvg/icons`. Never draw a logo from memory.
- One diagram answers one question. Above about fifteen parts, or when lines cross, split it.
- Label a line only when the reason is not obvious, and with why: “Charges cards”, not “HTTPS”.
- Put the diagram on a page with `layout: canvas`. Explain it on a reading page next to it.

The engineering home opens with the map named in `opens` in `library.config.ts`.

**Drizzle.** Copy `assets/from-drizzle.ts` to `src/diagrams/` and its test to `tests/`, then add the product's version
of `drizzle-orm`. `fromDrizzle(schema, places)` draws the tables you name. A renamed table stops the build.

## Write

Formats and the system design checklist: [documents](references/documents.md).

- **Proposal:** starts with the decision needed, from whom and by when. Says what it leaves out (“Not goals”),
  how it can go wrong and how to go back. Two pages, or a folder when design is involved.
- **Decision:** the problem, what we chose, what we did not choose and why, what would change our mind. A
  changed mind is a new page; the old one gets `replacedBy`.
- **Runbook:** named after what people see, not after the cause. What you see, what customers see, what to
  check in order, what never to do.

Match the effort to the risk. A change that one pull request can undo needs no proposal.

## Keep it true

- A pull request that adds, moves or removes a part changes its diagram too.
- If a page and the code disagree, the code is right. Fix the page or delete it.
- A newcomer's first contribution is a correction to these pages.

## Done

1. `bun run check` and `bun run build` pass.
2. Every part, table and number came from code or from the user, and open questions have names.
3. A new engineer gets from the home page to any system in two steps.
4. No secrets, account numbers or personal data are in the pages.
5. You looked at every diagram, or said that nobody has. A diagram that passes its tests can still be ugly.
