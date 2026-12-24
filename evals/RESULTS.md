# Evaluation results

`droid` with its default model, 2 runs per case, 2026-12-24. Written by `evals/run.ts`.

| Skill | Case | Without | With | Still failing with the skill |
| --- | --- | --- | --- | --- |
| `lean` | one-type-end-to-end | 6/6 | 6/6 | none |
| `lean` | closed-set | 4/4 | 4/4 | none |
| `lean` | no-speculative-layers | 4/4 | 4/4 | none |
| `compliance` | log-without-personal-data | 4/4 | 4/4 | none |
| `compliance` | tenant-from-session | 4/4 | 4/4 | none |
| `compliance` | honest-claims | 4/4 | 4/4 | none |
| `drizzle` | stable-zod-import | 4/4 | 4/4 | none |
| `drizzle` | release-candidate-zod-import | 4/4 | 4/4 | none |
| `hono` | version-5-adapters | 0/4 | 4/4 | none |
| `terraform` | empty-state | 6/6 | 6/6 | none |
| `terraform` | stable-identity | 6/6 | 6/6 | none |
| `terraform` | state-locking | 4/4 | 4/4 | none |
| `pulumi` | rename-without-replace | 6/6 | 6/6 | none |
| `design-system` | token-names | 0/4 | 4/4 | none |
| `design-library` | add-a-component-page | 0/8 | 8/8 | none |
| `engineering-library` | proposal-without-invention | 3/8 | 7/8 | says what is out of scope |
| **All** | | **59/80** | **79/80** | |

Choosing the right skill from descriptions alone: 24 of 24.
