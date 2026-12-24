# Documents

The starter has filled-in examples: the Offline jobs proposal, six decisions and three runbooks. Start from
those, not from an empty template.

## Contents

- [Proposal](#proposal)
- [System design checklist](#system-design-checklist)
- [Decision](#decision)
- [Runbook](#runbook)
- [Proof of concept](#proof-of-concept)
- [Presentation](#presentation)

## Proposal

| Section         | Holds                                                                                  |
| --------------- | -------------------------------------------------------------------------------------- |
| Decision needed | The yes or no you want, and who gives it                                               |
| Problem         | Who has it, how often, with numbers and their source. If you lack them, say so          |
| Goals           | What will be true afterwards, in a form you can check                                   |
| Not goals       | Reasonable things you leave out, so review does not reopen them                         |
| Proposal        | The design: contracts, data, the flow, a diagram. Not the code                          |
| Alternatives    | Real options, including doing nothing, and why each loses                               |
| Risks           | What could go wrong, how you would notice, what you would do                            |
| Rollout         | Steps small enough to stop between, and how to go back                                  |

Write it for the person who has to say no. State your recommendation; do not list options and leave.
Never invent a number, a quote or an estimate. Mark what is missing and who can supply it.

## System design checklist

Answer the lines that apply. Skipping one is a choice you write down.

- **Load:** requests, data size and growth, today and at ten times. Which part breaks first?
- **Data:** the source of truth, who may write, how long it is kept, how it is deleted.
- **Consistency:** what may be briefly stale, and what must never be. Two people press the button at once.
- **Failure:** each dependency is slow, down or wrong. What does the user see?
- **Repeats:** every retry, queue and webhook delivers twice. What makes the second one harmless?
- **Order:** what if events arrive in the wrong order?
- **Security:** who may do this, checked where; which tenant; what an attacker would try.
- **Privacy:** the class of data, new copies, new vendors (`compliance`).
- **Operation:** how you know it works, what wakes someone, who that is.
- **Cost:** what grows with use, and the bill at ten times.
- **Change:** old and new versions run together during a deploy. Does the data work for both?

Prefer the boring option already in the stack. Each new part must remove a named problem:

| Reach for       | When you have shown                                 | It costs you                                      |
| --------------- | --------------------------------------------------- | ------------------------------------------------- |
| Cache           | A measured slow read that may be stale              | Invalidation, and a cold start                    |
| Queue           | Work that can happen later or must survive failure  | Repeats, ordering, a place for stuck messages     |
| Read replica    | Read load the primary cannot carry                  | Stale reads right after a write                   |
| Separate service | A different owner, scale or security boundary      | Network failure, versioned contracts, more to run |
| Event log       | Several independent consumers, or a need to replay  | Schema evolution, and deletion is hard            |

## Decision

One decision on each page, named after what was decided: “Money is a whole number of cents”. Say when, and who
decided. Name the options you turned down with their real strengths; a decision with one option explains
nothing. End with what would make you choose again. Never rewrite an old one: add a new page, and set
`replacedBy` on the old one.

## Runbook

Written for somebody who was asleep two minutes ago.

| Part          | Holds                                                               |
| ------------- | ------------------------------------------------------------------- |
| You see       | The alert, word for word                                            |
| Customers see | What is broken for them, and what still works                       |
| Check         | Numbered steps, the most likely cause first, each with what to do   |
| Never         | The tempting thing that makes it worse                              |

Commands are read only unless the step says otherwise. Agents write them. People run them.

## Proof of concept

- One question, answerable with yes, no or a number. Decide what counts as success before you build.
- A demo when it can be seen. Otherwise the measurement: method, machine, data size, result.
- Set a time limit. When it runs out, write down what you know.
- It holds no real customer data, secrets or production access.
- **What this does not prove** is the most useful section. Readers will assume more than you tested.

## Presentation

1. The ask or the answer.
2. Why it matters, with one number or one story.
3. How it works: one diagram or one live screen.
4. What could go wrong, and what you do then.
5. The ask again, with the next step.

One idea per slide, and the title says the idea as a sentence. Details go in speaker notes or the proposal.
The PDF button opens the print window, where you save a file to share.
