# Evaluations

Does a skill make the answer better? Each case runs with and without its skill, and fixed rules check the
answers. A second check gives a model only the skill names and descriptions and asks which it would open.

```sh
bun evals/run.ts                      # every case once, with the Claude CLI
bun evals/run.ts --cli droid          # with the Droid CLI
bun evals/run.ts --runs 3 lean        # one skill, three times
bun evals/run.ts --only-triggers      # only the descriptions
```

It uses the CLI you are signed in to and spends your plan or credits, so CI does not run it. A full run
writes [RESULTS.md](RESULTS.md). Every answer is kept in `evals/.runs/`, which Git ignores.

How to read it:

- **With is higher:** the skill earns its place.
- **Both are full:** the model already knows this. Write a harder case, or cut that part of the skill.
- **With is lower:** the skill is in the way. Read the answer in `.runs` before changing anything.
- The rules are simple text patterns and the runs are few. A gap of one check is noise.

To add a case, copy one in `cases.ts`. Use a request someone would really type, and check for the mistake
the skill exists to prevent.

With a skill, the model first names the linked files it wants to open and gets those, as a real agent would.
Results dated before December 25, 2026 showed it `SKILL.md` only.
