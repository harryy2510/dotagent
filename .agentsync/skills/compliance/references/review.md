# Modes

All modes report and draft; they change product code only when the user asks.

## compliance check (a diff) and compliance audit (a repository)

One line per finding, most severe first:

`<severity> <file>:L<line>: <tag> <what>. <required control or evidence>.`

Severity: `blocker` (must fix before merge or release), `high`, `medium`, `low`.

Tags:

| Tag          | Finds                                                                             |
| ------------ | --------------------------------------------------------------------------------- |
| `authz:`     | Missing or weak authorization, ID from input trusted, default allow              |
| `tenant:`    | Data that can cross tenants (query, cache, file, job, export, log)               |
| `pii-log:`   | Personal or health data reaching logs, traces, metrics, errors, analytics        |
| `secret:`    | Secret in code, logs, URL, client bundle, model context, response                |
| `crypto:`    | Weak or custom crypto, missing encryption, TLS gaps                              |
| `retention:` | New copy of personal data with no retention or deletion path                     |
| `erasure:`   | A store the erasure or organization deletion does not reach                      |
| `vendor:`    | New external data flow not in the processor register or without an agreement    |
| `phi:`       | Health data path without BAA coverage or fail-closed gate                        |
| `health:`    | Health data outside HIPAA shared, sold or tracked without the consent state law needs |
| `biometric:` | Face, voice or fingerprint data without a policy, notice and written release     |
| `message:`   | Text or email without consent, a working opt-out or one suppression list         |
| `audit:`     | Sensitive action not audited, or audit containing sensitive content              |
| `consent:`   | Tracking, cookies or marketing without consent or notice                         |
| `rights:`    | Data the access, export or deletion process cannot reach                         |
| `transfer:`  | New cross-border flow without a mechanism                                        |
| `ai:`        | Customer data to models or training without contract and notice; missing AI disclosure |
| `a11y:`      | Accessibility failure on a user-facing screen                                    |
| `claim:`     | Public or legal text the evidence does not support                               |
| `doc-drift:` | Privacy policy, DPA, subprocessors, retention schedule or records no longer match the code |

End with: `<B> blockers, <H> high. Frameworks touched: <list>. Documents to update: <list>.`
Nothing found: `No compliance findings. Gate recorded.`

`compliance audit` adds, per framework in scope, the missing evidence and the owner.

## compliance claims

For every claim in the given pages or text: `<page>: "<claim>": <supported | unsupported |
overstated> by <evidence or missing evidence>. <safer wording>.`

## compliance vendor

Walk through and record:

1. Service, exact products used, and products explicitly not used.
2. Data it receives (classes), and whether it is customer data (subprocessor) or the
   organization's own data (processor only).
3. Region and transfers; mechanism.
4. Agreements: DPA accepted (date), BAA if health data, their assurance (SOC 2, ISO) and date.
5. Retention and deletion at the vendor; zero-retention options.
6. Entry in the processor register; public subprocessor list and customer notice if it
   processes customer personal data (with the notice period the DPA promises).
7. Privacy policy update if it changes what users are told.

## compliance records

Create or update, from the code and configuration: records of processing, retention schedule,
DPIA/TIA/LIA where triggered. Each entry cites the code or config it describes.

## compliance refresh

Laws change between releases of this skill. Refresh finds out what did, and proposes edits. It changes nothing by
itself.

1. List the rule files with the date on their **Checked** line, the oldest first. Take those over 90 days, those
   the repository uses, and any date in [deadlines](deadlines.md) that has passed or is within 90 days.
2. For each, open its official sources. Read the text itself: the register, the statute, the regulator's own page.
   A news site or a law firm may point to a change. It never proves one.
3. Sort what you find: **adopted and in force**, **adopted for a later date**, **proposed**, **withdrawn or struck
   down**, **could not be opened**.
4. Report one line for each change: `<file> <section>: was <old>, now <new>. <status, date>. <official URL>`
   Then list what has not changed, and what nobody could confirm.
5. After the user agrees, edit the file and [deadlines](deadlines.md) together, and move the **Checked** date only for
   files whose sources were all opened. A date moved without reading is worse than an old one.
6. Say which of the product's controls, documents and claims the change touches.

Never fill a gap from memory. Never copy from a framework whose license forbids it, such as the Secure Controls
Framework, or from paid standards.
