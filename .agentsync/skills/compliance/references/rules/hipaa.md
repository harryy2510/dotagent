# HIPAA

**Checked:** 2026-12-25 against the official texts below.

Contents

- [HIPAA rules](#hipaa-privacy-security-breach-notification-and-enforcement-rules): [does it apply?](#does-it-apply), [build](#build), [deadlines](#deadlines), [evidence](#evidence), [changing](#changing), [do not claim](#do-not-claim), [sources](#sources)
- [HITECH and recognized security practices](#hitech-and-recognized-security-practices)
- [Unconfirmed](#unconfirmed)

Words used here: **CE** is a covered entity, **BA** a business associate, **BAA** their contract, **PHI**
protected health information, **ePHI** its electronic form. "Reading" marks our interpretation of a text. Section
numbers are in 45 CFR unless stated. For health data outside HIPAA, see [us-health.md](us-health.md).

## HIPAA Privacy, Security, Breach Notification and Enforcement Rules

### Does it apply?

Who holds the data, and for whom, decides it. There is no revenue threshold. The one size test: a health plan with
fewer than 50 participants that the employer runs itself is not a CE (160.103).

| Question | If yes |
| --- | --- |
| Are we a health plan, a clearinghouse, or a provider that sends health information electronically in a standard transaction, such as a claim or eligibility check? | CE (160.102, 160.103) |
| Do we create, receive, maintain or transmit PHI on behalf of a CE? | BA (160.103) |
| Do we do that for another BA, or offer a personal health record on behalf of a CE? | Also a BA, at any depth of the chain |

Quickest way out: one of these is true for all the data.

- No customer is a CE or BA, and we are not one. An app a person chooses for themselves, and that is not offered for a
  CE, is outside HIPAA, even when the data came from a hospital record. FTC and state rules can then apply.
- The data is de-identified by one of the two methods in 164.514(b).
- It is an employment record a CE holds as employer, a FERPA education record, or about a person dead for more
  than 50 years (160.103).
- We only transmit it, and any storage is temporary and incidental to transmission. This exception is narrow.
- **Not** ways out: "it is encrypted and we have no key", "we never look at it", "nobody signed a BAA".
- Use two data classes: `phi` for data held as or for a CE, and `consumer_health` for health data outside HIPAA.
  Consent, deletion, breach and contract rules differ between them.

### Build

The letter after each citation is its type. We recommend treating encryption at rest and in transit as required:
it can remove the breach notice duty.

- **R**, required: implement it. Appendix A also marks a standard with no items under it as R.
- **A**, addressable: not optional. Assess it. Implement it if reasonable and appropriate. If not, document why,
  and implement an equivalent alternative if that is reasonable and appropriate (164.306(d)(3)).
- **S**, a Security Rule standard: mandatory, even when the items under it are addressable.
- **P**, Privacy Rule, or **B**, Breach Notification Rule: mandatory. "Addressable" does not exist there.

#### Security Rule

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Risk analysis of all systems with ePHI, and a plan that reduces the risks | Every system that creates, receives, keeps or sends ePHI is in the analysis; a search for untagged ePHI finds nothing missing; each risk has an owner and a dated action | 164.308(a)(1)(ii)(A), (B), R | Control 21 (risk register) |
| Access only for people and programs granted rights | Wrong role, wrong tenant and no session are all refused | 164.312(a)(1), S | Control 2 (least privilege), Control 4 (tenant isolation) |
| One identity per user; we recommend the same per service | No shared or generic account can reach ePHI | 164.312(a)(2)(i), R | Control 1 (sign-in and MFA) |
| Emergency access: defined, limited, logged | Drill works; each use creates an audit event and a review task | 164.312(a)(2)(ii), R | Control 2 (least privilege), Control 5 (audit log) |
| Session ends after a set idle time | The server refuses the idle session; hiding the screen is not enough | 164.312(a)(2)(iii), A | Control 1 (sign-in and MFA) |
| Encryption at rest: databases, objects, backups, queues, search indexes, logs | Config check fails on any unencrypted store tagged `phi` | 164.312(a)(2)(iv), A | Control 8 (encryption), Control 9 (key and secret handling) |
| Encryption and integrity protection in transit, internal hops included | Plain HTTP and old TLS are refused, inside and outside | 164.312(e)(1), S; (e)(2)(i), (ii), A | Control 8 (encryption) |
| Record **and examine** activity where ePHI is held or used | Read, create, change, delete, export and failed access each create an event | 164.312(b), R | Control 5 (audit log) |
| Regular review of audit logs, access reports and incidents | Dated reviews exist, with findings and follow-up | 164.308(a)(1)(ii)(D), R | Control 7 (monitoring and alerts) |
| Protection from improper change or destruction | A tampered record is detected; destructive actions need a special right | 164.312(c)(1), S; (c)(2), A | Control 2 (least privilege), Control 5 (audit log) |
| Proof that a person or system is who it claims to be | Expired, revoked and forged credentials are refused, service accounts included | 164.312(d), R | Control 1 (sign-in and MFA) |
| Backups that restore exact copies; disaster recovery and emergency mode plans | Restore succeeds and matches the source; a drill keeps critical work running in emergency mode; results are kept | 164.308(a)(7)(ii)(A) to (C), R; testing (D), A | Control 14 (backup and restore test), Control 15 (continuity plan) |
| Access removed when a person leaves or changes role | Offboarded account, tokens and keys are refused everywhere; a changed role loses its old rights | 164.308(a)(3)(ii)(C), (a)(4)(ii)(C), A | Control 3 (joiners, movers, leavers) |
| ePHI destroyed on disposal and before media re-use | A read after deletion or wiping finds no ePHI, and a record exists; media follows NIST SP 800-88 (our choice of method) | 164.310(d)(2)(i), (ii), R | Control 12 (deletion) |
| Incidents identified, handled and documented with outcomes | Drill shows the response, the steps that limited harm, and a complete record | 164.308(a)(6)(ii), R | Control 19 (incident process) |

The table does not cover every item. These are also in force:

- **R:** sanction policy, 164.308(a)(1)(ii)(C); named security official, (a)(2); separate clearinghouse functions,
  (a)(4)(ii)(A); periodic evaluation, (a)(8); workstation use and security, 164.310(b), (c); group health plan
  documents, 164.314(b)(2); documents kept, available and updated, 164.316(b)(2).
- **S:** workforce security, 164.308(a)(3); access management, (a)(4); training for the whole workforce, (a)(5);
  facility access, 164.310(a)(1); device and media controls, (d)(1); written policies and records, 164.316(a), (b)(1).
- **A:** supervision and clearance, 164.308(a)(3)(ii)(A), (B); granting access, (a)(4)(ii)(B); security reminders,
  malware protection, log-in monitoring and password management, (a)(5)(ii); criticality analysis, (a)(7)(ii)(E);
  the four facility items, 164.310(a)(2); media tracking and a copy before moving equipment, (d)(2)(iii), (iv).

#### Privacy Rule

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| **Minimum necessary:** fields limited per role and purpose | A role gets only its listed fields; no API returns the whole record by default | 164.502(b), 164.514(d), P | Control 2 (least privilege), Control 10 (data inventory and classes) |
| **Access:** a copy in the form and format asked for, if readily producible | Export covers the whole designated record set, BA copies included, in the format asked for | 164.524, P | Control 13 (export and exit) |
| **Amendment:** accept, link or append; record denials and disagreement statements | Amended data is linked and sent on to known recipients | 164.526, P | Control 5 (audit log) |
| **Accounting:** log disclosures, except for treatment, payment, operations and the other exceptions in 164.528(a)(1) | Report shows date, recipient, what and why, for 6 years back | 164.528, P | Control 5 (audit log), Control 11 (retention) |
| **Restriction:** on request, do not send a health plan data for payment or operations about an item paid in full without the plan, unless law requires it | A flagged item never reaches the plan feed | 164.522(a)(1)(vi), P | Control 10 (data inventory and classes) |
| **Authorization** before marketing use, sale of PHI, or any use HIPAA does not otherwise permit | A missing, expired or revoked authorization blocks the flow | 164.508, 164.502(a)(5)(ii), P | Control 22 (consent and notice record) |

- Access, amendment, accounting and restriction are duties of the CE. A BA supports them as its BAA says. HHS can act
  directly against a BA that does not deliver the electronic copy a CE owes (HHS BA liability guidance).
- Minimum necessary does not apply to disclosures to a provider for treatment, to the person, under an
  authorization, to HHS, or when required by law (164.502(b)(2)). It applies to BAs directly.
- An authorization needs: the information, who discloses, who receives, each purpose, an expiry date or event,
  signature and date, and statements on revoking, conditioning and redisclosure. It must be in plain language,
  with a copy to the person (164.508(c)). A cookie banner is not one.
- HIPAA gives rights to access, amend and ask for restrictions. It gives **no right to deletion**.
- De-identification means a documented expert determination, or removal of 18 identifier types with no actual
  knowledge that the rest identifies someone. The 18 include dates more exact than a year, small-area ZIP codes,
  email, IP addresses, URLs, device identifiers and other unique codes. Hashing an email does not de-identify it
  (reading of 164.514(c)).

#### Contracts and vendors

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| No PHI to a vendor acting for us without a BAA. Each link in the chain signs its own. Storage outside the US is allowed with a BAA; put the location in the risk analysis | Every destination that gets PHI has a signed BAA on file; an unknown destination is blocked | 164.308(b)(3), R; 164.502(e), P | Control 20 (vendor register) |
| BAA terms: permitted uses; safeguards; reporting; subcontractors bound; access, amendment and accounting support; books open to HHS; return or destroy; termination | Contract checklist passes before the vendor is enabled | 164.314(a)(2), R; 164.504(e)(2), P | Control 20 (vendor register) |
| The BAA says who answers access requests: the BA directly, or through the CE | A test request reaches the named party the same day (our target) | 164.502(a)(4)(ii), P | Control 13 (export and exit) |
| PHI returned or destroyed at contract end if feasible, subcontractor copies included. If not feasible, it stays protected and its use is limited | Offboarding job checks every store and produces a certificate | 164.504(e)(2)(ii)(J), P | Control 12 (deletion) |

#### Breach

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Logs that answer whose records, which fields, when and by whom, per tenant | Drill produces an exportable list of affected people | 164.404, 164.410(c), B | Control 5 (audit log) |
| One incident record: discovery time, four-factor assessment, decision, notices sent | Record is complete for incidents you decide **not** to report too | 164.402, 164.414(b), B | Control 19 (incident process) |
| We recommend encryption that meets HHS guidance, with keys kept on a separate device or location | Data store access alone does not give access to the key | HHS unsecured PHI guidance, not a duty | Control 9 (key and secret handling) |
| Notice text: what happened with dates, data types, steps to take, our response, contact route | Template has all five parts, in plain language | 164.404(c), B | Control 19 (incident process) |

- An unpermitted acquisition, access, use or disclosure is **presumed a breach** unless a documented assessment
  shows a low probability of compromise. The four factors: what data and how identifiable; who got it; whether it
  was actually acquired or viewed; how far the risk was reduced.
- Three narrow exclusions exist (164.402(1)). Two need no further improper use: good-faith access by our workforce
  within their authority, and inadvertent sharing between authorized people in the same organization. The third is a
  good-faith belief that the recipient could not have kept the data.
- Notice covers only *unsecured* PHI. PHI is secured when encrypted consistently with NIST SP 800-111 at rest, or
  SP 800-52, 800-77, 800-113 or other FIPS 140-2 validated methods in transit, **and the key was not taken**.
  Media destroyed or wiped as the guidance says is also secured. Disk encryption does not help when the attacker used
  a valid login (reading).

### Deadlines

| Duty | Limit | Citation |
| --- | --- | --- |
| Access request, until 2027-07-18 | 30 days, plus one 30-day extension | 164.524(b)(2), current |
| Access request, from 2027-07-19 | As soon as practicable, at most 15 calendar days, plus one extension of at most 30 calendar days with a written reason and date | 164.524(b)(2), 91 FR 74848 |
| Amendment request | 60 days, plus 30 | 164.526(b)(2) |
| Accounting of disclosures | 60 days, plus 30; covers 6 years | 164.528 |
| Breach: BA to CE, subcontractor to BA, and CE to each person | No unreasonable delay, at most 60 calendar days after discovery | 164.410, 164.404 |
| Breach: CE to HHS, **500 or more** people | At the same time as notice to people | 164.408(b) |
| Breach: CE to HHS, fewer than 500 | Log it; report within 60 days after the calendar year ends | 164.408(c) |
| Breach: CE to media, **more than 500** residents of one state or jurisdiction | No unreasonable delay, at most 60 calendar days after discovery | 164.406 |
| 10 or more people cannot be reached | 90 days on the website home page or major media notice; toll-free number for at least 90 days | 164.404(d)(2) |
| Law enforcement delay asked for orally | At most 30 days, documented | 164.412 |
| Keep required policies, actions and assessments | 6 years from creation or last effective date | 164.316(b)(2)(i), 164.530(j) |

- **Discovery** is the first day the breach was known, or would have been known with reasonable diligence, to any
  workforce member or agent other than the person who caused it. Record that day as well as the day the team became
  aware.
- If a BA is the CE's agent, the CE's clock can start on the BA's day. We recommend a contract notice time of 24
  hours. State breach laws can also be shorter than 60 days.
- HIPAA sets no retention period for medical records, and names none for raw audit logs. Log reviews and incident
  files fall under 6 years (reading). Set the raw log period from the risk analysis.

### Evidence

Auditors ask for documents in force on the notice date **and proof they were followed**:

- Written risk analysis covering all systems with ePHI, and the risk management plan. Audit log capability per
  system, and dated records of who reviewed logs.
- Access lists, access reviews, changes and terminations. Encryption and key management. **For each addressable
  item not implemented, the written reason and the alternative.**
- Contingency plan, test dates, results and corrective action. Disposal and media records.
- BAAs and subcontractor terms. Access requests with received and completed dates.
- Breach list, incident list, assessments of incidents not reported, copies of notices. Training records,
  sanctions, complaints and how each was closed.
- HHS may act within 6 years of a violation (160.414). In March 2026 a software company acting as a BA settled
  potential violations: no proper risk analysis, impermissible disclosure and no breach notice to its CEs (HHS press
  release, 2026-03-05).

Penalties assessed on or after 2026-01-28 for violations on or after 2015-11-02 (91 FR 3665, 45 CFR 102.3). The yearly
cap is for identical violations. As enforcement discretion since 2019, HHS applies lower yearly caps to the first
three tiers: $25,000, $100,000 and $250,000 before inflation (84 FR 18151).

| Culpability | Per violation | Calendar-year cap in the table |
| --- | --- | --- |
| Did not know | $145 to $73,011 | $2,190,294 |
| Reasonable cause | $1,461 to $73,011 | $2,190,294 |
| Willful neglect, corrected in 30 days | $14,602 to $73,011 | $2,190,294 |
| Willful neglect, not corrected | $73,011 to $2,190,294 | $2,190,294 |

### Changing

**Adopted, future date.** Privacy Rule changes, 91 FR 74848: effective 2027-01-19, comply by **2027-07-19**.

| Topic | From 2027-07-19 | Build impact |
| --- | --- | --- |
| Access time | 15 calendar days; a shorter federal or state limit counts as practicable | Clock starts at receipt; limit is configurable per state |
| Apps and format | On request, send to or through the person's personal health application if readily producible. A format another applicable law requires is deemed readily producible | App or API route for access; a required API route cannot be called unavailable |
| Fees | No fee to inspect, or to get ePHI by an internet-based method such as an app. A CE that charges for copies posts a fee schedule on its website if it has one, at the point of service and on request (164.525) | Remove those charges; public fee page |
| Sending to another person | Right covers an electronic copy of PHI in an electronic health record; request is clear, conspicuous and specific; same time limit (164.524(d)) | Separate request type from an authorization |
| BA sending directly | A BA sends the copy to the person or their designee only when the BAA says so; otherwise to the CE (164.502(a)(4)(ii)) | Check whom each BAA names |
| Identity checks | No unreasonable verification that impedes a right (164.514(h)(2)(v)) | No notary or in-person step when a lighter check is practicable |
| Privacy notice | Written acknowledgment removed; new header; named contact with phone and email (164.520) | New notice; delete the acknowledgment flow |
| Care coordination | Express permission to disclose to social and community services for a specific person (164.506(c)(6)) | Minimum necessary still applies unless it is a disclosure to a provider for treatment |

- The proposed minimum necessary exception for care coordination was **not** adopted.
- **Old BAAs:** a compliant BAA in place before 2026-11-19, and not renewed or modified from 2027-01-19 until
  2027-07-19, is deemed compliant until it is renewed or modified on or after 2027-07-19, or 2028-01-18,
  whichever is first (164.532(e)). This covers the contract only. The 15-day limit still applies from 2027-07-19.
- **Vacated, but still printed in the eCFR.** A court vacated most of the 2024 reproductive health privacy rule
  on 2025-06-18 (*Purl v. HHS*, N.D. Tex.). Do not build an attestation flow from 164.509. The notice changes
  about substance use disorder records survived.
- **Proposed only, not law.** Security Rule update, 90 FR 898 (2025-01-06). The Unified Agenda lists it as a long-term
  action with final action in 07/2027, which is a target. It would mostly end the required and addressable split, and
  require encryption and MFA with limited exceptions, an asset inventory and network map, 72-hour restoration of
  certain systems, vulnerability scans every 6 months, penetration tests and compliance audits every 12 months, yearly
  BA verification, and 24-hour BA notice when a contingency plan is activated. Your risk analysis may still call for
  these today.

### Do not claim

| False claim | Why | Honest wording, when true |
| --- | --- | --- |
| "HIPAA certified" | HHS recognizes no certification. The FTC treats false HIPAA claims as deceptive | "An independent firm assessed us against [framework] on [date]" |
| "Our cloud is HIPAA compliant, so we are" | HHS endorses no product; the provider's BAA covers its part only | "We sign BAAs for [named plan]. PHI is supported only in [named features]" |
| "HIPAA requires MFA" or "requires AES-256" | The current text names neither | "We require MFA for access to PHI" |
| "Addressable means optional" | Assess it, then implement it or document why not | "Our addressable decisions were last reviewed on [date]" |
| "We have 60 days to report" | 60 days is the outer limit | "We notify without unreasonable delay, and within [contract time]" |
| "HIPAA says keep medical records for 6 years" | Six years is for compliance documents | "We keep records for the period state law or the contract sets" |

### Sources

- Rules: [Part 160](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-160), [Security](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C), [Breach Notification](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D), [Privacy](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E)
- Changes: [91 FR 74848, adopted](https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23429.htm), [90 FR 898, proposed](https://www.govinfo.gov/content/pkg/FR-2025-01-06/html/2024-30983.htm), [Unified Agenda](https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=0945-AA22)
- Penalties: [91 FR 3665](https://www.federalregister.gov/documents/2026/01/28/2026-01688/annual-civil-monetary-penalties-inflation-adjustment), [84 FR 18151](https://www.govinfo.gov/content/pkg/FR-2019-04-30/html/2019-08530.htm)
- False HIPAA claims: [FTC guidance](https://www.ftc.gov/business-guidance/resources/collecting-using-or-sharing-consumer-health-information-look-hipaa-ftc-act-health-breach)
- HHS guidance: [cloud](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html), [BA liability](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/factsheet/index.html), [unsecured PHI](https://www.hhs.gov/hipaa/for-professionals/breach-notification/guidance/index.html), [certification](https://www.hhs.gov/hipaa/for-professionals/faq/2003/are-we-required-to-certify-our-organizations-compliance-with-the-standards/index.html), [record retention](https://www.hhs.gov/hipaa/for-professionals/faq/580/does-hipaa-require-covered-entities-to-keep-medical-records-for-any-period/index.html), [audit protocol](https://www.hhs.gov/hipaa/for-professionals/compliance-enforcement/audit/protocol/index.html)

## HITECH and recognized security practices

### Does it apply?

HITECH (Public Law 111-5) made BAs directly liable, created breach notification and set the penalty tiers. Teams
meet it through the rules above. Public Law 116-321 added section 13412 (42 USC 17941): HHS **must consider**
whether a CE or BA had recognized security practices in place for **at least the previous 12 months**. That may
reduce fines, end an audit early and favorably, or soften settlement terms. Quickest way out: adoption is
voluntary, and HHS may not raise fines because you did not adopt a practice.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Choose one: practices under section 2(c)(15) of the NIST Act, approaches under section 405(d) of the Cybersecurity Act of 2015, or a program recognized in regulations under another statute | Every control in the chosen framework has an owner and a status | 42 USC 17941 | Control 21 (risk register) |
| Collect dated evidence all year | Proof exists for each control in every one of the last 12 months | 42 USC 17941 | Control 7 (monitoring and alerts), Control 16 (change control) |

### Deadlines

The practices must have been in place for at least the previous 12 months. The law does not say from which date to
count back. A policy adopted after the incident is weak proof (reading).

### Evidence

Dated configuration snapshots, tickets, scan results, reviews and training records across the 12 months.

### Do not claim

"Safe harbor" is false. There is no immunity, and the Security Rule still applies in full. Honest wording: "We
have followed [framework] since [date] and keep dated evidence."

### Sources

- [Public Law 116-321](https://www.congress.gov/116/plaws/publ321/PLAW-116publ321.htm)

## Unconfirmed

- The current inflation-adjusted value of the lower yearly caps HHS applies under its 2019 discretion.
- Results or current status of the HHS 2024-2025 audits, planned for 50 CEs and BAs. The HHS page was last reviewed
  2024-12-31.
