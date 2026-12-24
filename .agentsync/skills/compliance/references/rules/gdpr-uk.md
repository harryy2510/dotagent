# EU, UK and Swiss privacy

**Checked:** 2026-12-25 against the official texts below.

Contents:
- [EU GDPR](#eu-gdpr)
- [ePrivacy and cookies (EU)](#eprivacy-and-cookies-eu)
- [UK GDPR, PECR and the 2025 Act](#uk-gdpr-pecr-and-the-2025-act)
- [Swiss FADP](#swiss-fadp)
- [International transfers](#international-transfers)
- [Unconfirmed](#unconfirmed)

"Must" marks a legal duty. "We recommend" marks our own advice. In the build tables, the citation is the law
and the test is our suggested way to prove it. The law does not prescribe the tests.

## EU GDPR

### Does it apply?

Yes, if you are established in the EU, **or** offer goods or services to people there, **or** monitor their
behavior there (Art. 3). There is no size threshold.

**Quickest way out:** no EU establishment, no EU customers or end users, no EU language, currency or
marketing, and no tracking of EU visitors. A site that can merely be reached from the EU is not enough
(recital 23). Being small or selling only to businesses is not a way out.

**Processors:** if you only process data for customers, Articles 28, 30(2), 32 and 33(2) still bind you. So do
the representative, DPO and transfer rules (Art. 27, 37, 44) when their conditions are met.

**Maximum fine:** EUR 20 million or 4% of worldwide turnover, whichever is higher, for principles, consent,
rights and transfers (Art. 83(5)). EUR 10 million or 2% for others, such as Articles 25 to 39 (Art. 83(4)).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| A lawful basis for every purpose, chosen before processing starts. Legitimate interest needs a balancing test | A purpose with no recorded basis fails the build; each legitimate-interest purpose links to a dated balancing test | Art. 5(2), 6(1) | Control 10 (data inventory and classes) |
| Special category data (health, biometric ID, genetic, race or ethnicity, religion or belief, politics, union membership, sex life or orientation) blocked unless an Article 9(2) condition applies, on top of the Article 6 basis | A seeded health field with no recorded condition is refused; explicit consent is stored apart from other consent | Art. 9(1), 9(2) | Control 10 (data inventory and classes), Control 22 (consent and notice record) |
| Privacy notice at the moment of collection, with every item in Art. 13(1) and (2). For data from another source, add the data categories and the source | Item-by-item checklist passes on the live notice; it is reachable before each form is sent; its recipients and retention match the vendor register and schedule; an imported contact triggers a notice in time | Art. 12(1), 13, 14 | Control 22 (consent and notice record) |
| Consent per purpose, default off. Do not make the service depend on consent it does not need | One record per purpose; nothing is pre-ticked; the service still works after a refusal | Art. 4(11), 7(2), 7(4); recitals 32, 43 | Control 22 (consent and notice record) |
| Proof of consent (we recommend who, text version, purpose, time, method), and withdrawal as easy as consent | Rebuild the exact text for any record; same number of steps; the processing stops after withdrawal | Art. 7(1), 7(3) | Control 22 (consent and notice record) |
| Access answer: a copy of the data plus purposes, categories, recipients, retention, source, rights, transfer safeguards and automated-decision logic | Seed a person in every store, log, support tool and vendor; the answer finds all of it and has each listed item | Art. 15 | Control 13 (export and exit) |
| Correction of wrong data and completion of incomplete data, passed on to recipients | Correct a seeded field; every store, cache and vendor shows the new value | Art. 16, 19 | Control 10 (data inventory and classes), Control 20 (vendor register) |
| Restriction: a flag that keeps the data stored but stops other use, while accuracy or an objection is checked, or when the person needs it for a legal claim or prefers it to erasure of unlawful data | A flagged person is skipped by email, analytics, exports and jobs; they are told before the flag is lifted | Art. 18, 19 | Control 10 (data inventory and classes) |
| Portability: data the person provided, in a structured, common, machine-readable file. It covers automated processing based on consent or contract. Direct transfer to another provider where feasible | JSON or CSV validates against a schema; a shared record does not expose another person | Art. 20 | Control 13 (export and exit), Control 4 (tenant isolation) |
| Objection: direct marketing and its profiling always stop. Uses based on legitimate interest or a public task stop unless you show compelling grounds or need the data for legal claims. State the right separately from other text, at first contact | After an objection, no marketing or related profiling runs in any tool; other cases have a dated decision; the first message shows the right on its own | Art. 21(1) to (4) | Control 22 (consent and notice record) |
| Identity check only when there is reasonable doubt | A signed-in user is not asked for extra documents by default; each extra request records the doubt | Art. 12(6) | Control 1 (sign-in and MFA) |
| Erasure from live systems, caches, search, analytics and files. A refusal gives the reason, the right to complain and the right to go to court | The seeded person is gone from each store; the refusal text has all three | Art. 12(4), 17 | Control 12 (deletion) |
| Erasure passed to processors and other recipients, unless impossible or disproportionate | The seeded person is gone at each vendor, or the vendor's dated confirmation is on file | Art. 17(2), 19, 28(3)(e) | Control 20 (vendor register), Control 12 (deletion) |
| Erasure reaches backups. We recommend a fixed expiry, no other use, and an erasure list replayed after each restore | Restore to a test system; erased people are removed before it serves traffic; no backup is older than the expiry | Art. 17; EDPB erasure report, issue 6 | Control 14 (backup and restore test) |
| A retention period or rule for every category, matching the notice. We recommend a job that enforces it | No table or bucket lacks a rule; a seeded record past its date is gone; the notice matches the schedule in code | Art. 5(1)(e), 13(2)(a) | Control 11 (retention) |
| Return or deletion of all customer data at contract end, copies included, unless the law requires storage | After a test offboarding, a search of every store finds nothing; backups have a dated expiry | Art. 28(3)(g) | Control 12 (deletion) |
| Decisions with legal or similarly significant effect that no human meaningfully makes: allowed only if needed for a contract, authorized by law, or based on explicit consent. Add human review, a chance to respond and a way to contest. Special category data also needs explicit consent or a substantial public interest law | Each entry has an owner, inputs, effect and ground; without a ground it is blocked; a reviewer can change the result | Art. 22(1) to (4) | Control 24 (AI register and safeguards) |
| Age rule per country where consent is the basis and the service is offered directly to children: 16, lowered by some countries to no less than 13. Below that, a parent must consent and you must make reasonable efforts to verify it | Country table test; a child under the age cannot proceed on consent alone | Art. 8 | Control 22 (consent and notice record) |
| Data protection by design: safeguards planned before the build, and running in production | Dated design review for each new flow, older than the code it covers; its safeguards exist in the product | Art. 25(1) | Control 17 (secure development) |
| Data protection by default: only the data each purpose needs, and nothing public unless the person chooses it | In a new account, all optional collection and sharing is off and the profile is private; each required field maps to a purpose | Art. 25(2) | Control 10 (data inventory and classes) |
| Security that fits the risk, such as encryption, resilience, restore and regular testing. Staff act only on instructions | Dated risk assessment explains the choices; configuration shows encryption; a wrong role is refused; restore and security tests are dated, with fixes | Art. 32 | Control 8 (encryption), Control 2 (least privilege), Control 14 (backup and restore test), Control 18 (vulnerability handling) |
| DPIA before processing that is likely high risk. Always for large-scale special category data, large-scale monitoring of public areas, and extensive profiling that drives significant decisions. If high risk remains, consult the authority first | Release is blocked until a dated DPIA covers the processing, need, risks and measures; a risk change reopens it | Art. 35, 36 | Control 21 (risk register) |
| EU representative, if Article 3(2) applies and you have no EU establishment. Exempt only if processing is occasional, **and** has no large-scale special category or criminal data, **and** is unlikely to be a risk | Signed mandate; the representative is in a country where your users are; the notice names it. Or a dated screening shows all three conditions | Art. 27, 13(1)(a) | Control 21 (risk register) |
| DPO, if core activities are regular and systematic monitoring on a large scale, or large-scale special category or criminal data. Public authorities always. National law can add cases | Dated screening; if required, contact details are published and sent to the authority, and the DPO reports to top management with no conflicting role | Art. 37, 38 | Control 21 (risk register) |
| Use only processors that give sufficient guarantees. Have a written contract, or another binding legal act, with each one before it gets data. It describes the processing (subject, duration, purpose, data types, people) and covers the duties in Art. 28(3): instructions, confidentiality, security, subprocessors, help with rights, breaches and DPIAs, deletion or return, and audits | No vendor that receives personal data lacks a signed contract dated before the first transfer; an item-by-item check passes | Art. 28(1), 28(3), 28(9) | Control 20 (vendor register) |
| As a processor: no new subprocessor without the customer's written authorization. Under a general one, tell customers first so they can object. Pass the same duties down by contract | Adding a test subprocessor is blocked until the notice is sent and the objection period in the contract has passed | Art. 28(2), 28(4) | Control 20 (vendor register) |
| Breach handling: detect, assess the risk to people, decide, notify and record. The notice has each item in Art. 33(3); the message to people is in plain language (Art. 34(2)) | A timed exercise with a seeded leak yields a decision, both notices and a register entry within 72 hours of becoming aware | Art. 33, 34 | Control 19 (incident process) |
| Record of processing, for controller and processor roles | Every system in the inventory has an entry with each item in Art. 30(1) or (2) | Art. 30(1), (2) | Control 10 (data inventory and classes) |

### Deadlines

| Event | Time | Citation |
| --- | --- | --- |
| Breach, to the authority | Without undue delay and, where feasible, within **72 hours** of becoming aware, unless risk is unlikely. A later notice must give reasons. Facts can follow in phases | Art. 33(1), (4) |
| Breach, to people | Without undue delay, if high risk is likely. Exceptions in Art. 34(3), such as data that was encrypted | Art. 34 |
| Breach, processor to controller | Without undue delay. The law gives no hours; we recommend that the contract does | Art. 33(2) |
| Requests from people | Without undue delay, at most 1 month from receipt. Up to 2 more if needed for complexity or number, if the person is told why within the first month | Art. 12(3) |
| Notice for data from another source | At most 1 month, or at first contact or first disclosure if that is sooner | Art. 14(3) |

### Evidence

- Record of processing, or a dated screening that shows an exemption (Art. 30(4), (5)).
- Consent logs with the text and a screenshot of each version.
- Request log with dates, identity check, answer and reason for refusal.
- Proof that one real deletion reached backups and vendors.
- Breach register with facts, effects and fixes (Art. 33(5)), including decisions **not** to notify and why.
- DPIAs, legitimate interest assessments and transfer assessments, dated **before** launch.
- Processor contracts, and the subprocessor list with notice dates (Art. 28(2), (3)).

### Changing

- **Adopted, not yet in force: Article 30 records ("Omnibus IV", PE-CONS 49/1/26 REV 1).** Parliament voted on
  2026-11-24, the Council adopted it on 2026-12-11, and it was signed on 2026-12-16. It enters into force on
  the twentieth day after publication. It was not in the Official Journal up to the latest L issue,
  2026-12-23, so it cannot start before mid-January 2027. An organization with fewer than **1,000 persons**
  will then need records only for specific activities that are likely high risk (Art. 35), or that are core
  activities requiring a DPO under Art. 37(1)(b) or (c).
- **In force today:** the 250-person rule. The exemption is lost if processing is not occasional, is likely to
  be a risk, or includes special category or criminal data (Art. 30(5)). Running a live service is rarely
  occasional. We recommend keeping the record in every case.
- **Adopted, applies later: Regulation 2025/2518** on cross-border case procedure applies from 2027-04-02. It
  binds authorities more than builders.

**Proposed only: the Digital Omnibus, COM(2025) 837.** The Council agreed a mandate on 2026-10-21.
Parliament's committees have not voted, so there is no Parliament position. Do not ship any of this as
compliance. The Commission proposed a 96-hour breach notice for high risk only, and the Council agrees. The
Council **deleted** the narrower definition of personal data and the browser consent signals. It would keep
cookies in ePrivacy, with its own exemptions, one-click refusal and no new request for 4 months after refusal.

### Do not claim

| False claim | Honest wording |
| --- | --- |
| "Pseudonymized data is outside the GDPR" | "Hashed emails and user IDs in our systems are personal data." A recipient may be outside only if it truly cannot identify people. The person must still be told about that recipient (C-413/23 P, decided under the matching rules for EU bodies) |
| "The breach deadline is now 96 hours" | "We notify within 72 hours." The 96 hours is a proposal |
| "We have under 1,000 staff, so GDPR does not apply" | "We may be exempt from some Article 30 records" (once in force) |
| "Backups are exempt from deletion" | "Backups expire after [N] days, and erasures are re-applied after a restore" |
| "GDPR certified" | Describe the controls, unless you hold a certificate under a named, approved Article 42 scheme for that processing |

### Sources

- GDPR with recitals: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679 and corrected text: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02016R0679-20160504
- C-413/23 P: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62023CJ0413 and EDPB erasure report: https://www.edpb.europa.eu/system/files/2026-02/edpb_cef-report_2025_right-to-erasure_en.pdf
- Omnibus IV signed text: https://data.consilium.europa.eu/doc/document/PE-49-2026-REV-1/en/pdf and status: https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025%2F0130%28COD%29
- Digital Omnibus: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:52025PC0837 and Council mandate: https://data.consilium.europa.eu/doc/document/ST-14756-2026-INIT/en/pdf and status: https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025%2F0360%28COD%29
- Regulation 2025/2518: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32025R2518

## ePrivacy and cookies (EU)

### Does it apply?

Yes, if you store or read **anything** on a device in the EU, personal data or not (Directive 2002/58/EC, Art.
5(3)). EDPB guidance says that includes cookies, local storage, pixels, SDK calls, URL tracking and unique
identifiers. Each country applies the directive through its own law.

**Quickest way out:** you store or read only what is strictly necessary for the service the user asked for, or
to transmit a communication. Legitimate interest is not an alternative to consent here.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Clear information, then opt-in, before anything non-essential runs | Clean profile, every page: no such request or write before "accept" | Art. 5(3); EDPB Guidelines 2/2023 | Control 23 (page and script integrity) |
| Withdrawal as easy as consent. We recommend one-click refusal beside "accept", and not asking again for six months (our number, not the law's) | Same number of steps; after withdrawal the tag no longer runs or reads its storage | GDPR Art. 7(3) | Control 22 (consent and notice record) |
| EU visitors do not get the UK analytics exemption | An EU visitor gets no analytics before opt-in; a UK visitor gets the UK flow | Art. 5(3) has no such exemption | Control 22 (consent and notice record) |

### Evidence

- Network captures that show what fires before consent, after refusal and after withdrawal.
- A list of every cookie, key, pixel and SDK with its purpose and whether it needs consent.

### Changing

**Proposed only:** the cookie parts of the Digital Omnibus, described above. The directive is unchanged.

### Do not claim

- False: "The EU has relaxed cookie rules." Honest: "We ask before any non-essential storage."
- False: "No cookies, so no consent needed." Honest, if tested: "We store only what the service needs."

### Sources

- ePrivacy Directive: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02002L0058-20091219 and EDPB Guidelines 2/2023: https://www.edpb.europa.eu/system/files/documents/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf

## UK GDPR, PECR and the 2025 Act

### Does it apply?

The tests are the same as for the EU GDPR and ePrivacy, read for the UK. The Data (Use and Access) Act 2025
amended UK GDPR, the Data Protection Act 2018 (DPA) and PECR. The main start dates:

- **2026-02-05:** lawful basis, automated decisions, children's design duty, transfers, cookies, PECR fines.
- **2026-06-19:** complaints. The regulator says all the Act's data protection provisions are now in force.
- **2026-09-30:** the Information Commission replaced the Information Commissioner.

**Quickest way out:** no UK establishment, customers, end users, targeting or tracking. PECR has its own test:
nothing non-essential is stored on or read from UK devices.

**Maximum fine:** GBP 17.5 million or 4% of worldwide turnover, whichever is higher. It also covers the main
PECR rules, cookies included. The complaint duty has a lower one: GBP 8.7 million or 2% (DPA s. 157).

### Build

The EU GDPR build table is the base, but the representative must be in the UK. These rows differ in the UK.

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| A way to complain to you about data protection, such as an electronic form plus another route. We recommend a queue separate from support | A test complaint by each route gets a dated acknowledgment within 30 days, then an outcome | DPA s. 164A | Control 19 (incident process) |
| Notice, access answer and refusal text state the right to complain to you **and** to the Information Commission | All three texts name both routes | Art. 12(4), 13(2)(ca), 14(2)(da), 15(1)(ea) | Control 22 (consent and notice record) |
| Lawful basis: "recognized legitimate interest" needs no balancing test, but covers only the Annex 1 list (such as crime, emergencies, safeguarding). Ordinary product use is not on it | Each purpose that uses it names an Annex 1 condition; any other is refused | Art. 6(1)(ea), 6(5), Annex 1 | Control 10 (data inventory and classes) |
| Analytics without opt-in, **only** if the sole purpose is statistics to improve your own service, with clear information and a simple, free way to object. The regulator says it never covers advertising or tracking individual visitors | After an objection nothing is stored or read; the contract bars the vendor's own use; reports are aggregate, with no visitor-level tracking | PECR Sch. A1 para 5; regulator's cookie guidance | Control 22 (consent and notice record) |
| Appearance or function settings without opt-in, **only** for that sole purpose, with the same information and objection | After an objection nothing is stored or read; the value is used nowhere else | PECR Sch. A1 para 6 | Control 22 (consent and notice record) |
| Significant decisions with no meaningful human involvement: tell the person, let them respond, give them a human, let them contest | All four work end to end on one test decision | UK GDPR Art. 22A, 22C | Control 24 (AI register and safeguards) |
| Block such decisions if they use special category data without an Article 22B condition, or rely on recognized legitimate interest | A test decision of each kind is refused | UK GDPR Art. 22B | Control 24 (AI register and safeguards) |
| Children's higher protection matters in the design, if children are likely to access the online service | Dated design review names them and the choices made | Art. 25(1A), (1B) | Control 21 (risk register) |
| The regulator's Children's Code, if under-18s are likely to use the online service, even if it is not aimed at them. The regulator sets a low bar: more than a negligible number of children. Preventive and counseling services are outside | Dated check against each standard; or a dated decision, with evidence, that children are unlikely to use it | DPA s. 123 | Control 21 (risk register) |
| Consent age of 13 for online services offered directly to children | Country table test; the age is a setting, not a constant | Art. 8 | Control 22 (consent and notice record) |
| A UK transfer tool for each vendor outside the UK: UK adequacy regulations, or the UK agreement (IDTA) or UK Addendum with a transfer risk assessment. EU clauses alone are not valid | No vendor row lacks a UK tool; US vendors show the **UK Extension** as active | Art. 44A, 45A, 46 | Control 20 (vendor register) |

### Deadlines

| Event | Time | Citation |
| --- | --- | --- |
| Breach | 72 hours where feasible, as in the EU, to the **Information Commission** | UK GDPR Art. 33(1) |
| Requests from people | 1 month, plus 2 if needed for complexity or number. Runs from the latest of receipt, identity information or fee. It pauses while you wait for a clarification you reasonably need on an access request. The search must be reasonable and proportionate, not unlimited | Art. 12A, 15(1A) |
| Complaints | Acknowledge within **30 days** of receipt. Take steps to respond and report the outcome without undue delay | DPA s. 164A |

### Evidence

- Complaint process and log, and a cookie audit that shows which exemption each purpose uses.
- Record of automated decisions, and the EU GDPR evidence list.

### Changing

- **In force:** the regulator's new name, Information Commission. We recommend updating it in notices.
- **Power in force, not used in the text we checked:** since 2026-04-29 ministers can raise the consent age,
  to 16 at most, and set age-check rules (Art. 8(2A), 8ZA).
- **Adopted, applies later:** S.I. 2026/1291 starts on 2026-12-28. It only makes the College of Policing a law
  enforcement authority. We found no adopted change with a future date that affects builders.
- The Article 30 threshold is still 250 persons. The EU change does not apply.

### Do not claim

- False: "UK analytics need no notice." Honest: "UK visitors can switch analytics off at any time."
- False: "UK and EU rules are the same." Honest: "EU visitors get EU rules, UK visitors get UK rules."

### Sources

- UK GDPR: https://www.legislation.gov.uk/eur/2016/679 and PECR: https://www.legislation.gov.uk/uksi/2003/2426
- DPA complaints: https://www.legislation.gov.uk/ukpga/2018/12/section/164A and fines: https://www.legislation.gov.uk/ukpga/2018/12/section/157 and 2025 Act: https://www.legislation.gov.uk/ukpga/2025/18 and start dates: https://www.legislation.gov.uk/uksi/2026/82/made and https://www.legislation.gov.uk/uksi/2026/1015/made
- Consent age power: https://www.legislation.gov.uk/ukpga/2026/21/section/72 and S.I. 2026/1291: https://www.legislation.gov.uk/uksi/2026/1291/made
- Regulator's guide: https://ico.org.uk/about-the-ico/what-we-do/legislation-we-cover/data-use-and-access-act-2025/the-data-use-and-access-act-2025-what-does-it-mean-for-organisations/ and cookie exemptions: https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/
- Children's Code, who it covers: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/services-covered-by-this-code/ and when children are likely to use a service: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/likely-to-be-accessed-by-children/ and DPA s. 123: https://www.legislation.gov.uk/ukpga/2018/12/section/123
- UK transfer clauses: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/appropriate-safeguards/what-are-standard-data-protection-clauses-the-uk-idta-and-the-addendum/

## Swiss FADP

### Does it apply?

Yes, if the processing has an effect in Switzerland, even when it starts abroad (Art. 3). In force since
2023-09-01. The current version dates from 2025-07-07. Later amendments do not change the duties below.

**Quickest way out:** no people in Switzerland are affected.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Exports only to a country on the Swiss list, with safeguards, or under an Article 17 exception. The Swiss regulator recognizes the EU clauses; adapt them for Swiss law | No vendor row lacks a Swiss transfer tool; signed clauses include the Swiss changes | Art. 16, 17 | Control 20 (vendor register) |
| Swiss representative for a controller based abroad, only if **all four** hold: you target or monitor people there, on a large scale, regularly, with high risk | Dated screening; if required, the name and address are published | Art. 14 | Control 21 (risk register) |

### Deadlines

- Breach: as quickly as possible, to the Swiss regulator, if high risk is likely (Art. 24(1)). No hour count.
- Breach, other notices: a processor tells the controller of any breach as quickly as possible. The controller
  tells people if they need it to protect themselves, or if the regulator asks (Art. 24(3), (4)).
- Notice for data from another source: at most 1 month, sooner if you disclose the data first (Art. 19(5)).
- Access requests: in general within 30 days (Art. 25(7)).

### Evidence

- Breach decisions, the transfer tool per vendor, and the representative screening.

### Do not claim

- False: "Only the company can be fined." Fines of up to CHF 250,000 fall on **individuals** who act willfully
  (Art. 60 to 63). The business can be fined instead only in small cases, up to CHF 50,000 (Art. 64).

### Sources

- FADP, current version: https://www.fedlex.admin.ch/eli/cc/2022/491/en and regulator on transfers: https://www.edoeb.admin.ch/en/cross-border-transfer-of-personal-data

## International transfers

### Does it apply?

Yes, if personal data under the EU GDPR goes to a separate controller or processor outside the EEA, or that
party can **view** it from there. A US vendor or affiliate with remote access to data hosted in the EU is a
transfer. Access by your own employee on a trip is not, but you must still secure it (EDPB Guidelines
05/2021). UK and Swiss transfers need their own tool. See those sections.

**Quickest way out:** no vendor, subprocessor or affiliate outside the EEA can reach the data.

Check each vendor in this order:

1. **Adequacy.** The Commission's list includes the UK (to 2031-12-27), Brazil, Korea, Canada (commercial
   organizations), and the US only for certified companies.
2. **Data Privacy Framework (US).** That exact legal entity is active on the list, and its certification
   covers this data. HR data is separate. The UK Extension and the Swiss-US Framework are separate too.
3. **Standard Contractual Clauses 2021/914.** Right module, annexes filled in, and a documented transfer
   assessment (Clause 14). They are meant for importers whose processing is not itself subject to the GDPR
   (Art. 1(1)).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| A valid transfer tool for each vendor. We recommend recording the date you checked it | No vendor outside the EEA lacks a tool; the register matches real outbound hosts and remote access | GDPR Art. 44 to 46, 49 | Control 20 (vendor register) |
| We recommend a scheduled check of Framework status every quarter. Certification is renewed every year | Set a test vendor to inactive; the alert fires | Decision 2023/1795 | Control 20 (vendor register) |
| We recommend signed clauses as a fallback for every Framework vendor | Signed copy on file, with annexes and the date it takes over | Decision 2021/914 | Control 15 (continuity plan) |

### Evidence

- Transfer assessments, signed clauses with annexes, and dated captures of each vendor's list entry.

### Changing

The Framework is valid today. The General Court rejected a challenge on 2025-09-03 (T-553/23). The appeal,
C-703/25 P, was brought on 2025-10-31 and was still listed as pending on 2026-12-25.

On 2026-06-29 the US Supreme Court (*Trump v. Slaughter*) struck down the rule that protected members of the
Federal Trade Commission, which enforces the Framework, from removal at will. On 2026-07-31 the EDPB asked the
Commission to assess the effect on its decision. The decision has not been withdrawn.

The UK Extension took effect on 2023-10-12 and the Swiss-US Framework on 2024-09-15. The UK regulator says the
UK Extension would not end automatically if an EU court struck down the EU decision.

### Do not claim

- False: "EU region, so no transfer." Honest: "Stored in the EU. [Vendor] in [country] can view it by [tool]."
- False: "The Framework covers US vendors." Honest: "[Entity] is certified for [data type], checked [date]."
- False: "The Framework was struck down." Honest: "The Framework is valid and under appeal."

### Sources

- Adequacy list: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en and UK renewal: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32025D2574
- Framework decision: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023D1795 and clauses: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021D0914 and what counts as a transfer: https://www.edpb.europa.eu/system/files/documents/2023-02/edpb_guidelines_05-2021_interplay_between_the_application_of_art3-chapter_v_of_the_gdpr_v2_en_0.pdf
- T-553/23: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62023TJ0553 and appeal: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AC_202506610 and status: https://infocuria.curia.europa.eu/tabs/affair?lang=EN&searchTerm=%22C-703%2F25%20P%22
- *Trump v. Slaughter*: https://www.supremecourt.gov/opinions/25pdf/609us2r62_g314.pdf and EDPB letter: https://www.edpb.europa.eu/system/files/2026-08/edpb_letter_20260731_us_supremecourt_judgment_trump_v_slaughter_en.pdf
- UK Extension: https://www.legislation.gov.uk/uksi/2023/1028/made and guidance: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/adequacy-regulations/how-does-the-uk-extension-to-the-eu-us-data-privacy-framework-work/ and Swiss-US Framework: https://www.edoeb.admin.ch/en/15082024-new-swiss-us-data-privacy-framework

## Unconfirmed

- The number, publication date and exact start date of Omnibus IV. It was still unpublished when we checked.
- Any reply from the Commission to the EDPB letter of 2026-07-31. We found none.
- The content of the order of 2026-06-04 in C-703/25 P. The EUR-Lex page did not open.
- Final EDPB guidelines on pseudonymization (01/2025) and anonymization (02/2026). We found only drafts.
- UK social media ban for under-16s, announced for spring 2027. We did not confirm any regulations.
- Any replacement for the UK Children's Code. The regulator's site still lists the code, and we found no new
  version.
- New versions of the UK transfer agreement and Addendum. The regulator planned them for 2026; we found none.
- National rules in each EU country: consent age, extra DPO cases and cookie law. We did not check them.
