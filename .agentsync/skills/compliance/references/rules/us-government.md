# US government: NIST CSF, SP 800-53, SP 800-171, CMMC, FedRAMP

**Checked:** 2026-12-25 against the official texts below.

**Contents**

- [NIST CSF 2.0](#nist-csf-20)
- [NIST SP 800-53 and SP 800-171](#nist-sp-800-53-and-sp-800-171)
- [CMMC](#cmmc)
- [FedRAMP](#fedramp)
- [Unconfirmed](#unconfirmed)

"Control 5 (audit log)" points to the shared control list. "Practice" in a Source column means our own advice.
CUI is controlled unclassified information. FCI is federal contract information.

## NIST CSF 2.0

### Does it apply?

It is voluntary for private companies. **Quickest way out:** no contract or customer names it.

### Build

| What to build | Test that proves it | Source | Control |
| --- | --- | --- | --- |
| Govern and Identify: owners, risk decisions, vendors, what you run and what data it holds | Each risk, vendor and data field has an owner | CSF 2.0 | Control 21 (risk register), Control 20 (vendor register), Control 10 (data inventory and classes) |
| Protect: access, encryption, safe development | Each control's own proof passes | CSF 2.0 | Control 1 (sign-in and MFA), Control 2 (least privilege), Control 8 (encryption), Control 17 (secure development) |
| Detect: events that reach a person | A test alert is acknowledged | CSF 2.0 | Control 7 (monitoring and alerts) |
| Respond and Recover: an incident process and restores, both tested | Drill notes with times; a dated restore meets its target | CSF 2.0 | Control 19 (incident process), Control 14 (backup and restore test), Control 15 (continuity plan) |

### Evidence

There is no official audit. We recommend a dated self-assessment with one row per outcome: state, owner, proof, gap.

### Do not claim

Do not say "NIST certified" or "NIST compliant". NIST offers no certification for the framework.
Say, when true: "Self-assessed against NIST CSF 2.0 on [date]".

### Sources

- NIST CSF 2.0: https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf and FAQ on certification: https://www.nist.gov/cyberframework/faqs

## NIST SP 800-53 and SP 800-171

### Does it apply?

| Document | Who uses it | Status |
| --- | --- | --- |
| SP 800-53 Rev. 5 | Federal systems, and FedRAMP Rev5 through it | Current. Minor release 5.2.0, August 27, 2025 |
| SP 800-171 Rev. 3 | Whoever's contract names it | Final, May 14, 2024 |
| SP 800-171 Rev. 2 (110 requirements) | **Defense contractors, still** | Withdrawn by NIST May 14, 2024, but CMMC uses it by reference |

**The trap:** NIST's newest version is not the version a defense contract uses. Read the clause. CMMC uses Rev. 2.
**Quickest way out:** no federal contract, no CUI, and no customer names either document.

### Build

| What to build | Test that proves it | Source | Control |
| --- | --- | --- | --- |
| A drawn boundary around every place CUI lives | A search for CUI outside the boundary finds nothing | SP 800-171, our words | Control 10 (data inventory and classes) |
| Access by role, with MFA, and encryption for CUI | A user without the role is refused; a login without MFA fails; encryption matches the plan | SP 800-171, our words | Control 1 (sign-in and MFA), Control 2 (least privilege), Control 8 (encryption) |
| Audit logs for systems inside the boundary | One user action is traced from log to person | SP 800-171, our words | Control 5 (audit log) |
| Configuration baselines kept in code | A manual change is detected and reverted | SP 800-171, our words | Control 16 (change control) |
| Tested incident response | Drill notes with times and fixes | SP 800-171, our words | Control 19 (incident process) |
| A system security plan that matches reality | Ten sampled statements are true in production | SP 800-171; sample size is practice | Control 21 (risk register) |

### Evidence

Boundary diagram, system security plan, plan of action for gaps, the score, and the final, approved proof
behind it. For CMMC, drafts and working papers do not count as evidence (32 CFR 170.24(b)(1)).

### Changing

**Proposed only:** a June 23, 2026 FAR proposal would extend CUI duties to civilian contracts, name SP 800-171
**Rev. 3**, and set **72 hours** from discovery to report. Comments closed July 23, 2026. No final rule was found.

### Do not claim

Do not say "NIST 800-171 certified". A self-assessment is not a certificate. Do not leave out the revision.
Say, when true: "Self-assessed against SP 800-171 Rev. [2 or 3] on [date]".

### Sources

- SP 800-53 Rev. 5: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- SP 800-171 Rev. 3: https://csrc.nist.gov/pubs/sp/800/171/r3/final and Rev. 2 (withdrawn): https://csrc.nist.gov/pubs/sp/800/171/r2/upd1/final
- FAR proposed rule, June 23, 2026: https://www.federalregister.gov/documents/2026/06/23/2026-12559/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-39-and-40

## CMMC

### Does it apply?

It applies to defense contractors and subcontractors, at any tier, that handle FCI or CUI. On July 13, 2026 the
Department **suspended Phase 2**, due November 10, 2026, and all later milestones. **Phase 1 self-assessments remain
in force**, and DFARS 252.204-7012 still applies.

| Level | Requirements | Who assesses today |
| --- | --- | --- |
| 1 | 15 | You |
| 2 | 110, from SP 800-171 **Rev. 2** | You. Third-party assessment is suspended. The government can still assess you |
| 3 | 24 more, from SP 800-172, **February 2021** edition | Suspended |

**Cloud vendors:** a contractor at Level 2 may put CUI in your cloud service only if it is FedRAMP Authorized at
Moderate or higher, or meets equivalent requirements under DoD policy (32 CFR 170.16(c)(2)).

**Quickest way out:** no defense contract at any tier, and no customer who would store FCI or CUI with you.
Contracts only for commercial off-the-shelf items, or at or below the micro-purchase threshold, are also
outside CMMC (32 CFR 170.3(c)).

### Build

| What to build | Test that proves it | Source | Control |
| --- | --- | --- | --- |
| A list of which systems hold FCI and which hold CUI | Follow one contract's files from receipt to deletion; every system they touch is on the list | 32 CFR 170.15, 170.16 | Control 10 (data inventory and classes) |
| Level 1: all 15 requirements met | No open item exists. Level 1 allows no plan of action | 32 CFR 170.15 | Control 1 (sign-in and MFA), Control 2 (least privilege) |
| Level 2: a score with proof for each requirement | A second person reaches the same score from the proof | 32 CFR 170.16; second scorer is practice | Control 21 (risk register) |
| A list of cloud and outside providers that touch CUI | Each cloud provider has proof of FedRAMP Moderate or higher, or of equivalence; every provider has a responsibility matrix on file | 32 CFR 170.16(c) | Control 20 (vendor register) |

### Deadlines

| Duty | Time |
| --- | --- |
| Self-assessment | Level 1: every year. Level 2: every 3 years |
| Affirmation by a senior official, Levels 1 and 2 | After each assessment, **and every year**. Miss a year and a Level 2 assessment lapses |
| Close Level 2 open items. Allowed only with a score of 88 of 110 or more, and never for some requirements (32 CFR 170.21) | Within **180 days** of the conditional status date, or the status expires |
| Keep assessment evidence | **6 years** from the status date |
| Enter results and affirmation in the Supplier Performance Risk System | Before award of a contract that needs them |
| Report a cyber incident to the Department (DFARS 252.204-7012) | Within **72 hours** of discovery. Keep system images at least 90 days after the report |

### Evidence

The score, the proof for each requirement, the scope, the closing plan, the affirmation and who signed it.

### Changing

Nothing is adopted with a future date. Phase 2 has no new date. The program review is open, see "Unconfirmed".

### Do not claim

| Do not say | Why | Say, when true |
| --- | --- | --- |
| "CMMC is cancelled" | Phase 1 duties remain | "Phase 2 is suspended. We keep our self-assessment current" |
| "CMMC certified", after a self-assessment | A self-assessment is not certification | "CMMC Level 2 (Self), affirmed [date]" |
| A score higher than the proof supports | The score and affirmation are statements to the government | The score you can prove today |

### Sources

- 32 CFR part 170: https://www.ecfr.gov/current/title-32/part-170 and DFARS 252.204-7012: https://www.ecfr.gov/current/title-48/section-252.204-7012
- DoD CIO, CMMC page: https://dodcio.defense.gov/CMMC/ and levels today: https://dodcio.defense.gov/cmmc/About/ and press release, July 13, 2026: https://www.war.gov/News/Releases/Release/Article/4542329/forging-the-arsenal-of-freedom-department-of-war-suspends-cmmc-phase-ii-require/

## FedRAMP

### Does it apply?

It is for cloud services used directly by several federal agencies, or used inside services that are. There are two
paths: **20x** (new) and **Rev5** (old, based on SP 800-53). FedRAMP says 20x will replace Rev5. It recommends starting
with Class A if your commercial product already has a SOC 2 Type 2 report and a mature program.

**Quickest way out:** no agency uses you directly, and no service that agencies use depends on you.

| Old term | Term since the Consolidated Rules for 2026 |
| --- | --- |
| Authorization | Certification |
| Low, Moderate, High | Class A, B, C, D. There is no one-to-one match |
| System security plan | Certification Package Overview and Security Decision Record |
| Plan of action and milestones | Removed. Replaced by a list of accepted weaknesses |

### Build

| What to build | Test that proves it | Source | Control |
| --- | --- | --- | --- |
| Automated checks of all machine-based resources | Every resource in the inventory was checked, and no gap between runs is longer than your limit below | Vulnerability rules | Control 7 (monitoring and alerts) |
| Triage by exploitability, internet reach and agency impact | A sampled flaw shows all three, a rating and a start time | Vulnerability evaluation rules | Control 18 (vulnerability handling) |
| A failed check, or an out-of-date Security Decision Record, opens a vulnerability | Stop one scanner and plant one outdated record entry; a tracked item appears for each | Vulnerability rules | Control 18 (vulnerability handling) |
| An incident record that decides "reportable or not", with the reason | A drill record shows the decision and its reason, and the first report goes out inside the clock | Incident rules | Control 19 (incident process) |
| JSON packages built from live data, with a record of where FIPS 140 encryption is used | The output validates against FedRAMP's schema, matches production, and lists each use of FIPS 140 encryption | What is changing | Control 16 (change control), Control 8 (encryption) |

### Deadlines

| Clock | Class B | Class C | Class D |
| --- | --- | --- | --- |
| Check machine-based resources, 20x | 7 days | 3 days | 3 days (placeholder) |
| Check machine-based resources, Rev5 | 1 month (should) | 1 month | 1 month |
| Check resources that are not machine-based | 3 months | 3 months | 3 months |
| Lower the risk of the worst flaws (should) | 4 days | 2 days | 12 hours |
| First incident report | 6 hours | **1 hour** | **15 minutes** |
| Updates during the incident | 1 business day | 6 hours | 3 hours |
| Final report, after recovery | 3 business days | 6 hours | 3 hours |

- Rows and cells marked "should" are targets. The rest are duties. Class A has lighter rules, mostly targets.
- "Worst flaws": likely exploitable, internet-reachable, top impact rating. Time runs from evaluation. A
  partial fix that lowers the impact rating counts toward the target.
- Also duties for Classes B to D: report vulnerability activity at least **monthly**, and mark as accepted any
  flaw that is not, or will not be, fully mitigated or fixed within **192 days** of evaluation.
- Incident rows cover the three worst of five ratings. An unrated incident uses the worst one.
- Reportable: it affects, or likely affects, confidentiality or integrity of federal customer data. The
  first-report clock runs from identifying the incident as reportable. Report to FedRAMP and to affected
  agency customers.

### Evidence

Check results over time, vulnerability records, incident log (drills count), decision record, independent assessment.

### Changing

**Adopted.** January 1, 2027 is the general mandatory date, but each rule set has its own dates. The
communication, secure configuration and marketplace rule sets are already past their last date (July 2026).

| Rule set | New applicants | Existing certifications: last date before revocation |
| --- | --- | --- |
| Vulnerability rules, both paths | Since December 7, 2026 | **March 7, 2027** |
| Incident rules, Rev5 | January 1, 2027 | June 1, 2027 |
| Cryptographic module and significant change rules, Rev5 | January 1, 2027 | June 1, 2027 |
| Collaborative monitoring rules, Rev5 | January 1, 2027 | October 1, 2027 |
| Certification data sharing rules, Rev5 | January 1, 2027 | February 1, 2028 |
| Incident rules, 20x | Since July 4, 2026 | First independent assessment started after January 1, 2027 |

An existing certification that missed December 7, 2026 for the vulnerability rules needs a corrective action plan.
For Rev5, the same applies after January 1, 2027 (incident, cryptographic module and significant change rules),
April 2, 2027 (collaborative monitoring) and August 1, 2027 (certification data sharing).
New Rev5 applications end June 11, 2027. Existing Rev5 certifications stay active until at least December 31, 2028.

### Do not claim

| Do not say | Why | Say, when true |
| --- | --- | --- |
| "FedRAMP authorized for the whole government" | Each agency still makes its own decision | "FedRAMP Certified, Class [x]" |
| "FedRAMP certified", because the host is | The host's certification is not yours | "Hosted on a FedRAMP Certified service. We are not certified" |
| "FedRAMP equivalent" | FedRAMP does not support it. Only the DoD rule above uses the idea, for CUI | Name the DoD policy and the assessment behind it, or say nothing |

### Sources

- Dates: https://www.fedramp.gov/2026/timeline/ and https://www.fedramp.gov/2026/providers/updating/deadlines/rev5/ and https://www.fedramp.gov/2026/providers/updating/deadlines/20x/ and what is changing: https://www.fedramp.gov/2026/providers/updating/changes/
- Vulnerability rules: https://www.fedramp.gov/2026/reference/vulnerability-detection-and-response/ and evaluation: https://www.fedramp.gov/2026/reference/vulnerability-evaluation-and-reporting/ and incident rules: https://www.fedramp.gov/2026/reference/incident-evaluation-and-communication/
- Classes and eligibility: https://www.fedramp.gov/2026/providers/start/class/ and https://www.fedramp.gov/2026/providers/

## Unconfirmed

| Point | Why | What to do |
| --- | --- | --- |
| Outcome of the 60-day CMMC review; a December 9, 2026 lawsuit to restore Phase 2 | Trade press only. The DoD CMMC page shows no outcome | Check the DoD CMMC page |
| What class deviation 2026-O0025 Revision 3 (September 3, 2026) says | The [official list](https://www.acq.osd.mil/dpap/dars/dfars_far_overhaul_class_deviations.html) confirms it is current. The file would not open | Read it before relying on DFARS clause text |
| DoD policy on "FedRAMP Moderate equivalent", and which new Class counts as Moderate | The policy was not read. The rule still uses the old term | Ask the contracting officer |
