# US industry rules

**Checked:** 2026-12-25 against the official texts below.
"Control N" points to the shared control list. State student privacy and breach laws are not covered.

## Contents

- [GLBA Safeguards Rule](#glba-safeguards-rule)
- [SEC Regulation S-P](#sec-regulation-s-p)
- [SEC Rule 17a-4](#sec-rule-17a-4)
- [FERPA](#ferpa)
- [Biometric laws: Illinois BIPA](#biometric-laws-illinois-bipa)
- [Unconfirmed](#unconfirmed)

## GLBA Safeguards Rule

16 CFR Part 314, enforced by the Federal Trade Commission (FTC).

### Does it apply?

- **Directly:** businesses significantly engaged in financial activities and under FTC authority. Examples in the
  rule: mortgage lenders and brokers, finance companies, tax preparers, collection agencies, wire transferors,
  credit counselors, some investment advisers, and **finders** that bring buyers and sellers together (§§ 314.1(b),
  314.2(h)).
- **Through contracts:** service providers that receive customer information from such a firm (§ 314.4(f)).
- **Lighter version:** under **5,000** consumers, § 314.6 removes the written risk assessment, the penetration test
  and scan rule, the incident plan and the board report. Everything else stays.

**Quickest way out:** you are not significantly engaged in financial activities. Accepting cards issued by others
does not make a shop a financial institution (§ 314.2(h)(4)).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| One qualified person in charge. If outsourced, a senior employee still oversees | Name and appointment on file | § 314.4(a) | Control 21 (risk register) |
| Written risk assessment, repeated periodically | Each risk is mitigated or accepted, with a date | § 314.4(b) | Control 21 (risk register) |
| Access limited to what each user needs; customers see only their own data | Cross-account request is refused | § 314.4(c)(1) | Control 2 (least privilege), Control 4 (tenant isolation) |
| List of data, people, devices and systems, and security training for staff | List matches reality; completion report | § 314.4(c)(2), (e) | Control 10 (data inventory and classes), Control 21 (risk register) |
| Encryption at rest and in transit over external networks | Storage and TLS configuration scan | § 314.4(c)(3) | Control 8 (encryption), Control 9 (key and secret handling) |
| Secure development for in-house apps, and security testing of bought ones | Release record shows both | § 314.4(c)(4) | Control 17 (secure development) |
| MFA for **any individual** accessing any information system. Read literally, that includes customers | Password-only sign-in fails for staff and customers | § 314.4(c)(5) | Control 1 (sign-in and MFA) |
| Disposal job for customer information | A record past its date is gone, or its exception is recorded | § 314.4(c)(6) | Control 11 (retention), Control 12 (deletion) |
| Change management | Unreviewed change is blocked | § 314.4(c)(7) | Control 16 (change control) |
| Activity logs that detect misuse by authorized users | Bulk export by a valid user raises an alert | § 314.4(c)(8) | Control 5 (audit log), Control 7 (monitoring and alerts) |
| Continuous monitoring, **or** penetration tests and scans | Monitoring flags a planted weakness, or the last penetration test is under 12 months old and the last scan under 6 | § 314.4(d)(2) | Control 18 (vulnerability handling) |
| Vendor selection, contract terms and periodic review | Pick one vendor: all three exist | § 314.4(f) | Control 20 (vendor register) |
| Written incident response plan | Drill with roles and times | § 314.4(h) | Control 19 (incident process) |

Exceptions need the qualified person. For MFA: written approval of controls that are at least as secure. For
encryption: only where it is not feasible, with effective alternative controls that person reviewed and approved.

### Deadlines

- Notify the FTC as soon as possible, at most **30 days** after discovery, when unencrypted information of at least
  **500** consumers is acquired without authorization (§ 314.4(j)).
- Discovery is the first day **any employee, officer or agent** knows, except the person behind the breach
  (§ 314.4(j)(2)). Unauthorized access is presumed to be acquisition unless reliable evidence shows otherwise. If an
  unauthorized person accessed the key, data counts as unencrypted (§ 314.2(m)).
- Dispose of customer information within **2 years** of its last use for a product or service to that customer.
  Exceptions: legitimate business need, a legal duty to keep it, or disposal that is not feasible (§ 314.4(c)(6)).
- Without continuous monitoring: penetration test **yearly**, scans every **6 months** and after material
  changes (§ 314.4(d)(2)).
- Written report to the board or equivalent at least **yearly** (§ 314.4(i)).

### Evidence

Written program, risk assessment, yearly board report, test results, disposal log, vendor reviews, incident plan.

### Do not claim

- "GLBA certified". No such certificate was found. Say: "We sign the safeguards terms the rule requires."
- "Only banks are covered."
- "The data was encrypted, so nothing to report" when the key was reachable too.

### Sources

- 16 CFR Part 314: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-314

## SEC Regulation S-P

17 CFR 248.30, as amended in 2024.

### Does it apply?

- **Directly:** brokers and dealers, investment companies, and investment advisers and transfer agents registered
  with the SEC or another appropriate agency (§ 248.30(d)(3)).
- **Through oversight:** any service provider that receives, maintains or can access their customer information.

**Quickest way out:** you are not one of these firms and hold no customer information for one.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Written safeguards and an incident response program | Drill covers assess, contain and notify | § 248.30(a)(1), (3) | Control 19 (incident process) |
| Vendor side: breach notice to the firm | Timed drill from awareness to the firm's inbox | § 248.30(a)(5)(i)(B) | Control 19 (incident process) |
| Firm side: due diligence on and monitoring of vendors | Vendor file shows both | § 248.30(a)(5)(i) | Control 20 (vendor register) |
| Find who was affected. If you cannot tell, notify **everyone whose sensitive information is in the affected system** | Logs can narrow the list for a test incident | § 248.30(a)(4)(ii) | Control 5 (audit log) |
| Notice text with every required item | Template checked against the list | § 248.30(a)(4)(iv) | Control 22 (consent and notice record) |
| Secure disposal | Disposal record for retired media | § 248.30(b) | Control 12 (deletion) |

### Deadlines

- Vendor to firm: as soon as possible, at most **72 hours** after becoming aware of the breach. The firm has to
  arrange this, so expect it in your contract.
- Firm to people whose **sensitive** customer information was, or probably was, accessed: as soon as practicable, at
  most **30 days** after becoming aware that access happened or is reasonably likely. No notice is due if a reasonable
  investigation finds that substantial harm or inconvenience is not reasonably likely. The US Attorney General can
  delay notice for national security or public safety (§ 248.30(a)(4)).
- Both compliance dates have passed: **December 3, 2025** for larger entities, **June 3, 2026** for smaller ones.
- Larger means investment companies with at least $1 billion net assets as a group, advisers with at least $1.5
  billion under management, and broker-dealers and transfer agents that are not "small entities" under SEC rules.

### Evidence

Response program, incident records, the investigation behind any decision **not** to notify, notices sent, vendor
contracts. Broker-dealers keep these at least 3 years (17 CFR 240.17a-4(e)(14)).

### Do not claim

- "Our vendor handles notices, so we are covered". The duty stays with the firm (§ 248.30(a)(5)(iii)).
- Say, as a vendor: "We notify you of a breach within 24 hours." Only if contract and drill support it.

### Sources

- 17 CFR 248.30: https://www.ecfr.gov/current/title-17/section-248.30
- Adopting release with compliance periods: https://www.federalregister.gov/d/2024-11116

## SEC Rule 17a-4

17 CFR 240.17a-4: how broker-dealers keep records, including electronic ones.

### Does it apply?

- **Directly:** broker-dealers.
- **Through § 240.17a-4(i):** any outside service that prepares or maintains their required records, including one
  that only runs the servers.

**Quickest way out:** no customer is a broker-dealer, or none of its required records sit with you.

### Build

Choose **one** storage option. Write-once storage has not been the only route since 2023.

| | Option A: audit trail, (f)(2)(i)(A) | Option B: write-once, (f)(2)(i)(B) |
| --- | --- | --- |
| Store | Every change and deletion, with date and time, and who did it where applicable | Only in a form that cannot be rewritten or erased |
| Must allow | **Re-creating the original record** | The original is unchanged by design |
| Also | Protects the authenticity and reliability of the record | A separate audit system for inputs and changes, (f)(3)(iii) |

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Option A trail with every change, date, time and person. We recommend that administrators cannot edit it | Edit, then delete a record. Rebuild the original from the trail alone. An administrator's edit of the trail is refused | (f)(2)(i)(A) | Control 5 (audit log) |
| Automatic check that storage is complete and accurate | Drop one record on purpose: the check reports it | (f)(2)(ii) | Control 7 (monitoring and alerts) |
| Download of a record **and** its trail, both human-readable and in a usable electronic format | Export both for one record, open them elsewhere | (f)(2)(iv) | Control 13 (export and exit) |
| Backup system or equal redundancy | Take the main system down: records are still available | (f)(2)(v) | Control 14 (backup and restore test) |
| Retention lock per record class | A deletion job skips records still in their period | (a), (b) | Control 11 (retention) |
| Only for the lighter vendor undertaking below: the customer reaches its records **without your help**, including decryption | Customer exports while your support is offline | (i)(1)(ii)(B) | Control 13 (export and exit) |

**Two different undertakings.** The firm files one with its examining authority, signed by a senior executive or an
outside third party ((f)(3)(v)). The record vendor files its own **with the SEC** ((i)(1)). A host may use the
lighter version only for electronic records on its servers to which the firm has independent access ((i)(1)(ii)).
Having to ask the vendor to decrypt first fails that test.

**Conflict to design for.** Rule 17a-4 has no exception for privacy erasure requests. Check whether the privacy law
behind the request lets you keep the record. We recommend restricting access to it and writing down why it was kept.

### Deadlines

- Core ledgers and similar records: at least **6 years** ((a)).
- Communications and many others: at least **3 years** ((b)).
- For both, the first **2 years** in an easily accessible place.
- Account opening and terms: 6 years after the account closes ((c)). Charter and minute books: life of the firm ((d)).

### Evidence

Rebuild test, completeness check reports, both undertakings, retention schedule, access log, restore test.

### Do not claim

- "17a-4 certified storage" or "17a-4 compliant". The firm is the regulated party.
- "17a-4 requires write-once storage". It is one of two options.
- "Our database history is enough" when an administrator can edit the history.
- Say: "Supports the audit-trail option in Rule 17a-4(f)(2)(i)(A)."

### Sources

- 17 CFR 240.17a-4: https://www.ecfr.gov/current/title-17/section-240.17a-4
- SEC guide to the amendments:
  https://www.sec.gov/investment/amendments-electronic-recordkeeping-requirements-broker-dealers

## FERPA

34 CFR Part 99: education records.

### Does it apply?

- **Directly:** schools and agencies that receive US Department of Education funds. Student aid counts (§ 99.1).
- **Vendors:** through the "school official" exception. All three are needed: you do work the school would otherwise
  use employees for, you stay under its **direct control** over the records, and you follow the limits on reuse and
  sharing (§ 99.31(a)(1)(i)(B)). The school's yearly notice must also say who counts as a school official
  (§ 99.7(a)(3)(iii)).

**Quickest way out:** you hold no records that relate to a student and are kept by or for such a school.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Use records only for the purpose the school gave. We read this as no advertising and no training of your own models | Student data is absent from ad, analytics and training pipelines | § 99.33(a) | Control 10 (data inventory and classes), Control 24 (AI register) |
| Access only for people with a legitimate educational interest | A teacher cannot open another class's records | § 99.31(a)(1)(ii) | Control 2 (least privilege) |
| No onward sharing without consent or the school's authorization | Every subprocessor that gets student data is on the list the school authorized | § 99.33(a), (b) | Control 20 (vendor register) |
| Export of one student's records for the school | Timed export, with other students' data removed | §§ 99.10, 99.12(a) | Control 13 (export and exit) |
| Hold deletion while an access request is open | Deletion job skips that student | § 99.10(e) | Control 11 (retention) |
| Log of requests and disclosures the school can use, kept as long as the student's records. No entry is needed for school officials, the parent or student, consented disclosures or directory information | An outside request and an outside disclosure each show who and why | § 99.32(a), (d) | Control 5 (audit log) |
| Return or delete on the school's instruction | Deletion certificate per school | Contract | Control 12 (deletion) |

Rights move from parent to student at 18 or on entering college (§ 99.5). Build the account model for that switch.

### Deadlines

- The school answers access requests within **45 days** (§ 99.10(b)). We recommend promising the school 10 days.
- A third party found to have improperly redisclosed data is barred from that school's records for **at least 5
  years** (§ 99.67).

### Evidence

Contract naming the school's control, access logs, subprocessor list, deletion certificate, purpose limits in code.

### Do not claim

- "FERPA certified" or "FERPA compliant". No such certificate was found in the rule.
- "We de-identified it" when only names were removed. Linkable details still count (§ 99.3).
- Say: "We act as a school official under the school's direct control and sign those terms."

### Sources

- 34 CFR Part 99: https://www.ecfr.gov/current/title-34/part-99

## Biometric laws: Illinois BIPA

740 ILCS 14, Biometric Information Privacy Act.

### Does it apply?

Any private entity that collects or holds a fingerprint, voiceprint, retina or iris scan, or scan of hand or face
geometry of people in Illinois, or information **based on** one that is used to identify a person (§ 10). There is
no size threshold. Excluded: state and local agencies, their contractors while working for them, financial
institutions under GLBA Title V and their affiliates, and some health data (§§ 10, 25).

**Quickest way out:** you never capture or create one of these scans or prints, or data based on one. Not using a scan
to identify people is not a safe way out. In § 10, only the "based on" part of the definition mentions identifying.
Photos alone are excluded, but **face geometry taken from a photo is the disputed area**, so get legal advice.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Written notice of what is collected, why and for how long, plus a written release, **before** capture. An electronic signature counts | Camera or microphone feature cannot start until a release is stored | §§ 10, 15(b) | Control 22 (consent and notice record) |
| Public retention and destruction policy | Policy page and deletion job use the same period; a template past it is gone | § 15(a) | Control 11 (retention), Control 12 (deletion) |
| No sale, lease, trade or other profit from the data | No biometric field in any partner feed | § 15(c) | Control 10 (data inventory and classes) |
| Sharing only with consent or a listed exception | A vendor call without consent is refused | § 15(d) | Control 20 (vendor register) |
| Reasonable care for your industry, and protection at least as strong as for your other sensitive data | Templates are encrypted and kept apart from profiles | § 15(e) | Control 8 (encryption) |

### Deadlines

- Destroy when the purpose ends or within **3 years** of the person's last interaction, whichever is first.
- Damages for each violation: **$1,000** (negligent) or **$5,000** (intentional or reckless), or actual damages if
  greater, plus attorney fees. People can sue directly (§ 20).
- Since August 2, 2024, repeated capture of the same person by the same method is **one** recovery. The same goes
  for repeated sharing with the same recipient. This limit names §§ 15(b) and 15(d) only. A federal appeals court
  applied it to cases already pending when it was enacted (7th Cir., No. 25-2185, April 1, 2026).

### Evidence

Releases with text version and time, public policy with its history, destruction log, vendor contracts.

### Do not claim

- "We only store a hash, so BIPA does not apply". Information based on a scan is covered.
- "Users accepted our terms" as the release, unless the notice items were shown before capture.
- Say: "We ask for a written release before any face or voice scan and delete templates on a published schedule."

### Sources

- 740 ILCS 14: https://www.ilga.gov/Legislation/ILCS/Articles?ActID=3004&ChapterID=57
- 7th Cir., No. 25-2185: https://www.govinfo.gov/content/pkg/USCOURTS-ca7-25-02185/pdf/USCOURTS-ca7-25-02185-0.pdf

## Unconfirmed

- **BIPA and older cases in state court.** The federal ruling above predicts Illinois law. We found no Illinois Supreme
  Court ruling on the point, so state courts could still differ.
- **Texas and Washington biometric laws.** Neither text was read here. Read them before launching a
  face, voice or fingerprint feature in those states.
- **State student privacy laws.** They often ask for more than FERPA and were not covered.
