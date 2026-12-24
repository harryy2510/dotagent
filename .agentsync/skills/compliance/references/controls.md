# Controls

Build these once. Every rule file points here instead of describing the same lock again. The proof is what an
auditor samples, and what a test should show.

| #  | Control                           | Build                                                                                                                  | Proof                                                      |
| -- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 1  | **Sign-in and MFA**               | Unique identity for each person and service; MFA for all staff and offered to all users; phishing-resistant for admins | Login without MFA fails; MFA coverage report               |
| 2  | **Least privilege**               | Deny by default; roles in one place; time-limited admin access                                                         | Role matrix; test of a refused action per role             |
| 3  | **Joiners, movers, leavers**      | Access follows the HR record; quarterly review                                                                         | Leaver removed within the stated time; signed review       |
| 4  | **Tenant isolation**              | Tenant scope in every query, cache, file, job and export                                                               | Automated cross-tenant tests, all refused                  |
| 5  | **Audit log**                     | Who, what, target, when, result; append-only; edits detectable; original can be rebuilt                                | Integrity check; rebuild test                              |
| 6  | **Logging without personal data** | Allowlisted fields; one redaction point                                                                                | Test that fails when an email or card number reaches a log |
| 7  | **Monitoring and alerts**         | Alerts for sign-in abuse, privilege change, mass export and failed scans                                               | Alert drill with response time                             |
| 8  | **Encryption**                    | TLS outside and inside; strong encryption at rest                                                                      | Configuration export; scan                                 |
| 9  | **Key and secret handling**       | Managed key service; rotation; secrets never in code or prompts                                                        | Rotation test; secret scan in CI                           |
| 10 | **Data inventory and classes**    | Every field has a class, owner and purpose                                                                             | Build fails on an unclassified field                       |
| 11 | **Retention**                     | One schedule per class, run by jobs; legal hold supported                                                              | Job logs; sample past its date is gone                     |
| 12 | **Deletion**                      | Removes a person everywhere, with recorded legal exceptions; restore re-applies deletions                              | Erasure test across every store                            |
| 13 | **Export and exit**               | Self-service, usable format, includes the audit trail                                                                  | Timed export and re-import                                 |
| 14 | **Backup and restore test**       | Separate account; recovery targets; tested at least yearly                                                             | Dated restore report against targets                       |
| 15 | **Continuity plan**               | Plan for losing a region, a vendor or a key person                                                                     | Exercise notes and fixes                                   |
| 16 | **Change control**                | Review, tests, approval and rollback, enforced by the platform                                                         | Full change list; blocked unreviewed merge                 |
| 17 | **Secure development**            | Threat notes for new flows; dependency, secret and code scans; bill of materials per release                           | Release artifacts; scan history                            |
| 18 | **Vulnerability handling**        | Public contact; triage by exploitability; time limits by risk; yearly penetration test                                 | Time-to-fix report; accepted risk list                     |
| 19 | **Incident process**              | Roles, severity, evidence, and every clock in [deadlines](deadlines.md)                                                | Drill with timestamps; decision log                        |
| 20 | **Vendor register**               | Purpose, data, region, contract, breach notice time and review date, before data flows                                 | Register matches real outbound hosts                       |
| 21 | **Risk register**                 | Threats, owners, treatments, reviewed at least yearly                                                                  | Dated review; link from risk to control                    |
| 22 | **Consent and notice record**     | Person, exact text version, time, channel, withdrawal; one suppression list                                            | Replay of what a person saw and agreed to                  |
| 23 | **Page and script integrity**     | Script inventory and change detection on sensitive pages                                                               | Unlisted script blocked and alerted                        |
| 24 | **AI register and safeguards**    | Each AI use: role, risk class, model version, data, disclosure, human review, off switch                               | One decision traced end to end                             |
| 25 | **Accessibility**                 | WCAG 2.2 AA in design, code and content                                                                                | Scan plus manual test of key flows                         |

Beside these, name an owner for the program, train people yearly, and check backgrounds where the law allows it.

## In what order

1. Stop the worst: 1, 2, 4, 8, 9.
2. Prove and recover: 5, 7, 14, 16, 18, 19.
3. Data duties: 10, 11, 12, 13, 20, 22.
4. The rest, as [what applies](applies.md) asks for them.

## What each one helps with

`●` is main support and `○` is partial. **This is our own judgment, not an official mapping.** Helping to meet a rule
is not the same as meeting it.

| #  | Control                       | Privacy | Health | SOC 2, ISO | US government | PCI | EU product | AI | US industry | Messages |
| -- | ----------------------------- | ------- | ------ | ---------- | ------------- | --- | ---------- | -- | ----------- | -------- |
| 1  | Sign-in and MFA               | ○       | ●      | ●          | ●             | ●   | ●          |    | ●           |          |
| 2  | Least privilege               | ●       | ●      | ●          | ●             | ●   | ●          |    | ●           |          |
| 3  | Joiners, movers, leavers      | ○       | ●      | ●          | ●             | ●   | ●          |    | ●           |          |
| 4  | Tenant isolation              | ●       | ●      | ●          | ●             | ○   | ○          |    | ●           |          |
| 5  | Audit log                     | ○       | ●      | ●          | ●             | ●   | ●          | ●  | ●           | ○        |
| 6  | Logging without personal data | ●       | ●      | ○          |               | ●   | ○          | ○  | ●           |          |
| 7  | Monitoring and alerts         | ○       | ●      | ●          | ●             | ●   | ●          | ○  | ●           |          |
| 8  | Encryption                    | ●       | ●      | ●          | ●             | ●   | ●          |    | ●           |          |
| 9  | Key and secret handling       | ○       | ●      | ●          | ●             | ●   | ●          |    | ●           |          |
| 10 | Data inventory and classes    | ●       | ●      | ●          | ●             | ●   | ○          | ●  | ●           | ○        |
| 11 | Retention                     | ●       | ○      | ○          | ○             | ●   |            | ●  | ●           | ●        |
| 12 | Deletion                      | ●       | ●      | ○          | ○             | ●   | ●          | ○  | ●           | ○        |
| 13 | Export and exit               | ●       | ●      | ○          | ○             |     | ●          | ○  | ●           |          |
| 14 | Backup and restore test       | ○       | ●      | ●          | ●             |     | ●          |    | ●           |          |
| 15 | Continuity plan               |         | ●      | ●          | ●             |     | ●          |    | ○           |          |
| 16 | Change control                | ○       | ○      | ●          | ●             | ●   | ●          | ●  | ●           | ○        |
| 17 | Secure development            | ○       | ○      | ●          | ●             | ●   | ●          | ○  | ●           |          |
| 18 | Vulnerability handling        | ○       | ○      | ●          | ●             | ●   | ●          |    | ●           |          |
| 19 | Incident process              | ●       | ●      | ●          | ●             | ●   | ●          | ○  | ●           |          |
| 20 | Vendor register               | ●       | ●      | ●          | ●             | ●   | ●          | ○  | ●           | ○        |
| 21 | Risk register                 | ●       | ●      | ●          | ●             | ●   | ●          | ●  | ●           |          |
| 22 | Consent and notice record     | ●       | ●      |            |               |     |            | ●  | ●           | ●        |
| 23 | Page and script integrity     | ●       | ●      | ○          | ○             | ●   | ○          |    | ○           |          |
| 24 | AI register and safeguards    | ●       | ○      | ○          | ○             |     |            | ●  | ○           |          |
| 25 | Accessibility                 |         | ○      |            | ○             |     |            | ○  |             | ○        |

How to build them in code: [engineering](engineering.md) and [security](security.md).
