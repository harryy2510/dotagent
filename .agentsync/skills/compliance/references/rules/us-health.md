# US health data laws beyond HIPAA

**Checked:** 2026-12-25 against the official texts below.

Contents, with the question that triggers each law. One product can fall under several. "Reading" marks our
interpretation of a text. **CE**, **BA**, **BAA** and **PHI** are defined in [hipaa.md](hipaa.md).

- [42 CFR Part 2](#42-cfr-part-2): does any record come from a substance use disorder (SUD) program?
- [Information blocking](#information-blocking): do we make certified health IT, run an exchange, or provide care?
- [FTC rules](#ftc-health-breach-notification-rule-and-ftc-act-section-5): do people put health or fitness data in our app?
- [State consumer health data laws](#state-consumer-health-data-laws): do we hold or infer health data about people?
- [Online tracking](#online-tracking-on-health-sites): does third-party code run on a health page?
- [Unconfirmed](#unconfirmed)

## 42 CFR Part 2

### Does it apply?

- It covers records of a **Part 2 program**: federally assisted **and** both providing SUD diagnosis, treatment or
  referral and holding itself out as doing so (2.11, 2.12). In a general medical facility, only an identified SUD
  unit, or staff identified as mainly doing SUD care, counts. Medicare participation, a DEA registration used for SUD
  treatment, federal funds and tax-exempt status all count. It also binds those who **receive** the records: CEs, BAs,
  qualified service organizations (QSOs) and other lawful holders.
- Quickest way out: no customer or data source is an SUD program or passes on its records. Ask each customer in
  writing. A treating provider outside Part 2 can write its own note about SUD without making it a Part 2 record
  (2.12(d)(2)(ii)).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Mark of Part 2 origin and consent on each record, kept through copies, exports and APIs | Exported and re-imported record still has the mark | 2.12(d), 2.32 (reading) | Control 10 (data inventory and classes) |
| Consent record: patient, discloser, what, recipients, purpose, right to revoke, expiry, signature, date. Electronic is allowed. Written revocation stops future use, except where already relied on | A missing element or a revocation blocks the next disclosure | 2.31(a), (c), 2.33(a)(2) | Control 22 (consent and notice record) |
| One consent for all future treatment, payment and operations, with its redisclosure statements | One consent covers a later disclosure for those purposes | 2.31(a)(4), (5), (10), 2.33 | Control 22 (consent and notice record) |
| Separate consent for SUD counseling notes, with narrow exceptions, and for use in legal proceedings | Neither can be combined with a general consent | 2.31(b), (d) | Control 22 (consent and notice record) |
| Each disclosure made with consent carries the notice text **and** the consent or a clear explanation of its scope | Every export and API response in scope has both | 2.32 | Control 13 (export and exit) |
| Hold on legal demands. A subpoena alone is not enough: it takes patient consent, or a Part 2 court order together with a subpoena | A request logged as "subpoena only" cannot release records | 2.13, 2.31(d), 2.61 to 2.67 | Control 19 (incident process) |
| Replies that never reveal a named person is an SUD patient | Errors, search and invitations read the same for patients and strangers | 2.13(c) | Control 6 (logging without personal data) |
| Written security policies: creation, access, transfer, destruction, de-identification. The HIPAA breach process covers unsecured records of programs too | Each topic has a policy and an owner; a drill includes a Part 2 record | 2.16 | Control 12 (deletion), Control 19 (incident process) |
| Legal-proceedings ban that follows the data. A CE or BA with records under a treatment, payment and operations consent may redisclose under HIPAA, **except** in proceedings against the patient. It need not segregate the records | Legal export refuses marked records unless a specific consent or a Part 2 court order is on file | 2.12(d)(1), (2)(i)(C), 2.33(b)(1) | Control 10 (data inventory and classes) |
| **QSO agreement** when we serve a program, saying we are bound by Part 2. The definition includes a BA of a program that is also a CE. Raise a BAA without Part 2 terms with counsel | Agreement is on file before records flow | 2.11 | Control 20 (vendor register) |

### Deadlines

- Intermediary (never a CE or BA, 2.11): recipient list within 30 days of a written request, for 3 years (2.24).
- Breach notices follow the [HIPAA limits](hipaa.md#deadlines).

### Evidence

- Consent records, notices sent with disclosures, QSO agreements, log of legal requests and outcomes, security
  policies, patient notice, breach file. A CE must also cover these records in its HIPAA notice.
- HHS enforces since 2026-02-16: $103 to $51,299 per violation in the lowest tier, up to $1,538,970 a
  year for identical violations (91 FR 3665).

### Changing

**Adopted, no compliance date yet:** accounting of disclosures (2.25). It waits until HHS revises 45 CFR 164.528.
The rest of the 2024 rule (89 FR 12472) had to be met by 2026-02-16.

### Do not claim

"A subpoena means we have to hand it over" is false. Honest wording: "We accept Part 2 records only under a
signed QSO agreement, in [named features]."

### Sources

[42 CFR Part 2](https://www.ecfr.gov/current/title-42/chapter-I/subchapter-A/part-2), [2024 rule](https://www.govinfo.gov/content/pkg/FR-2024-02-16/html/2024-02544.htm), [HHS fact sheet](https://www.hhs.gov/hipaa/for-professionals/regulatory-initiatives/fact-sheet-42-cfr-part-2-final-rule/index.html), [HHS Part 2 page](https://www.hhs.gov/hipaa/part-2/index.html), [penalties, 91 FR 3665](https://www.federalregister.gov/documents/2026/01/28/2026-01688/annual-civil-monetary-penalties-inflation-adjustment)

## Information blocking

### Does it apply?

- 45 CFR Part 171 binds three kinds of **actor** (171.102): health care providers; those who develop or offer
  certified health IT, with **at least one** certified module, but not a provider that builds it only for itself; and
  networks or exchanges, which control rules or technology for exchange among **more than two** unaffiliated parties
  for treatment, payment or operations.
- It covers ePHI in a designated record set, except psychotherapy notes and material prepared for litigation.
- Liability needs knowledge. For developers and networks, **should have known** is enough (171.103).
- Most build rows are conditions of voluntary exceptions. Missing one leads to a case-by-case review.
- Quickest way out: you are none of the three. A BAA or hospital customers do not make you an actor.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Fulfill requests in the manner requested, unless technically unable or terms cannot be agreed; then offer alternatives in the set order | Request log shows the manner asked for, the manner given and why | 171.301 | Control 13 (export and exit) |
| Written reasons when a request is infeasible | Every infeasible request in the log has written reasons sent within 10 business days of receipt | 171.204(b) | Control 13 (export and exit) |
| No fee for a person's own internet-based access, for a certified export used to switch systems or give patients their data, or for an export or conversion not agreed in writing when the technology was bought. Other fees from objective, uniform, cost-related criteria | Price list has no such charge; two similar customers, one a competitor, get the same price | 171.302 | Control 13 (export and exit), Control 16 (change control) |
| Security refusals tailored to a specific risk, and privacy refusals tied to a named legal precondition that is not met. Both under a written policy or a case record | Each refusal stores its risk or precondition | 171.203, 171.202 | Control 5 (audit log), Control 21 (risk register) |
| Maintenance downtime no longer than needed, within the SLA | Downtime report against the SLA | 171.205 | Control 15 (continuity plan) |
| No terms, slow approvals, rate limits, missing documentation or blanket bot blocks that obstruct. ONC says interfering with automation, including agentic AI, can implicate the rule. We recommend not forcing customers, who may be actors, to block | Terms and limits reviewed each release; each bot rule links to its exception | 171.103 (reading); ONC FAQ, December 2025 | Control 16 (change control), Control 21 (risk register) |

### Deadlines

- Infeasible request: written reasons within **10 business days** of receipt (171.204(b)).
- License request: start talks within **10 business days** of receipt, finish within **30 business
  days** of receipt (171.303(a)).

### Evidence

- Request log, exception analysis written **at the time**, fee method, license timeline, policies, SLA records.
- Penalties: developers and networks up to **$1,327,209** per violation (91 FR 3665). ONC can also end
  certification or ban a developer. Providers face Medicare program disincentives (171.1001). HHS announced active
  enforcement on 2025-09-04.

### Changing

- **Adopted:** 91 FR 67916, effective 2026-12-28 (some parts 2027-01-01), changes Parts 170 and 172, **not** 171.
- **Proposed only:** 90 FR 60970 would remove the TEFCA Manner Exception, remove one condition of the Infeasibility
  Exception and revise or remove another, and say that access and use include automated means such as autonomous AI.

### Do not claim

"HIPAA blocks us from sharing with the patient's app" is usually false. Honest wording: "We send records to the
app you choose. If we cannot, we tell you why in writing."

### Sources

[45 CFR Part 171](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-D/part-171), [OIG penalties](https://www.ecfr.gov/current/title-42/chapter-V/subchapter-B/part-1003/subpart-N), [91 FR 67916, adopted](https://www.govinfo.gov/content/pkg/FR-2026-10-28/html/2026-21943.htm), [90 FR 60970, proposed](https://www.govinfo.gov/content/pkg/FR-2025-12-29/html/2025-23896.htm), [ONC FAQs](https://healthit.gov/information-blocking/), [enforcement alert](https://healthit.gov/information-blocking/enforcement-alert/)

## FTC Health Breach Notification Rule and FTC Act Section 5

### Does it apply?

- 16 CFR Part 318 covers vendors of **personal health records**, related entities and their service providers, US
  or foreign, that hold data of US citizens or residents. Such a record **has the technical capacity to draw
  information from multiple sources** and is managed, shared and controlled by or primarily for the person. User
  input plus a wearable sync or an API is enough, even if the user never turns the sync on.
- Quickest way out: you are a HIPAA CE, you act only as a BA for that data, or the product cannot draw from more than
  one source. **Section 5 of the FTC Act still applies**, to HIPAA companies too.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| **A breach is not only a hack.** It includes an unauthorized disclosure **by the company itself**, such as sending health data with an advertising ID to an ad or analytics network without the person's authorization | Drill: a tracker found on a health screen opens a breach incident | 318.2 | Control 19 (incident process) |
| Affirmative express consent before health data goes to advertising, analytics or another third party; record who, what, recipient, version, time | No consent, no request leaves the device or server; replay shows what the person agreed to | 318.2 (reading); FTC guidance | Control 22 (consent and notice record) |
| Without that consent, no SDK, pixel, URL, page title or event name sends health data or an identifier from health screens | Network capture of each health screen shows only allowed hosts and fields | 318.2; FTC guidance | Control 6 (logging without personal data), Control 23 (page and script integrity) |
| Access logs that can show data was **not** acquired, because access is presumed to be acquisition. Encryption to the HHS standard, because the rule covers only *unsecured* data | Drill answers what was read, and by whom; same encryption test as HIPAA | 318.2 | Control 5 (audit log), Control 8 (encryption) |
| Notice by first-class mail, or by email if the person chose email as the main contact method. We recommend asking at sign-up. "Electronic mail" notice means email **plus** text, in-app message or banner. It names third parties that acquired the data and gives **two or more** contact methods | Test notice goes by mail without an email choice, and on two channels with one; template check | 318.2, 318.5(a), 318.6 | Control 19 (incident process) |
| Tell service providers the rule covers you, for example in the contract. They must notify you and get your acknowledgment | Notice or clause on file for each service provider | 318.3(b) | Control 20 (vendor register) |

### Deadlines

- To people, to media, and from service provider to vendor: no unreasonable delay, at most **60 calendar days**
  after discovery (318.4). Discovery includes the day you reasonably should have known (318.3(c)).
- To the FTC: with the notice to people when **500 or more** are affected. Otherwise a yearly log within 60
  calendar days after the calendar year ends.
- Media notice starts at **500 or more** residents of a state. HIPAA says *more than* 500.

### Evidence

- Data-flow map of every SDK and recipient, consent logs, network captures, breach decisions, notices, vendor
  contracts, and privacy text that matches the traffic.
- Penalty: up to **$53,088 per violation** (16 CFR 1.98, 318.7), the figure in the eCFR on the check date.

### Changing

- **In force:** health app amendments, 89 FR 47028, since 2024-07-29. The FTC withdrew its 2021 policy statement
  on 2026-09-09. That did **not** narrow the rule.
- **Pending, allegations only:** telehealth data shared with ad platforms (N.D. Cal., 3:26-cv-07871). The FTC case
  page, updated 2026-11-10, says pending.

### Do not claim

"We are not under HIPAA, so there are no rules" is false. Honest wording: "HIPAA does not cover this app. We
share health data only with [named recipients], after you agree."

### Sources

[16 CFR Part 318](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-318), [2024 amendments](https://www.govinfo.gov/content/pkg/FR-2024-05-30/html/2024-10855.htm), [compliance guide](https://www.ftc.gov/business-guidance/resources/complying-ftcs-health-breach-notification-rule-0), [HIPAA and FTC guidance](https://www.ftc.gov/business-guidance/resources/collecting-using-or-sharing-consumer-health-information-look-hipaa-ftc-act-health-breach), [penalties](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-A/part-1/subpart-L/section-1.98), [statement withdrawn](https://www.ftc.gov/news-events/news/press-releases/2026/09/ftc-withdraws-obsolete-policy-statement)

## State consumer health data laws

### Does it apply?

- **Washington My Health My Data Act** (RCW 19.373): any legal entity, except government agencies and tribal
  nations, that does business in Washington or targets consumers there, and decides why and how consumer health data is
  processed. Only storing data there does not count (Attorney General FAQ). **No revenue or size threshold.**
  It protects residents **and anyone whose data is collected in Washington**.
- "Consumer health data" identifies past, present or future health status. It includes biometrics, precise
  location that suggests a visit for care, and **health inferred from non-health data**. IP addresses, cookie IDs
  and device IDs count as personal information.
- Quickest way out: in Washington, the data is PHI under HIPAA, Part 2 data, or covered by GLBA, FCRA or FERPA
  (19.373.100). This follows **the data**, so a HIPAA company's website can be covered. Employment data is out.

| Similar law | Key differences |
| --- | --- |
| Nevada, NRS 603A.400 to .550 | Close to Washington. Exempts any **entity** subject to HIPAA. Geofence 1,750 ft around in-person care. No private right of action |
| Connecticut, CGS 42-515, 42-526 | No size threshold for the health rules. Consent to sell. Geofence 1,750 ft around mental, reproductive or sexual health facilities. Exempts CEs and BAs. Since 2026-07-01 it covers health "status", and the state's general privacy act covers anyone who handles sensitive data, health data included, with some exemptions (42-516, 42-517) |
| Maryland, Com. Law 14-4701 to 14-4704, 14-4707 | **Has a size threshold:** 35,000 consumers a year, or 10,000 and over 20% of revenue from selling personal data. PHI is exempt. Collect, process or share only if **strictly necessary** for a requested product. **Sale banned**, consent or not. Geofence 1,750 ft around mental, reproductive or sexual health facilities |
| Virginia, Code 59.1-200(A)(85) | Suppliers in consumer transactions: no obtaining, disclosing or selling identifiable reproductive or sexual health information without consent |
| California, Civil Code 56.06 | Businesses and apps designed to maintain medical information for people or their providers, and mental, reproductive and sexual health digital services, are deemed health care providers under the state medical privacy act (CMIA) |
| Other states | Not a complete list. Many general state privacy laws treat health data as sensitive and need consent |

### Build

| What to build | Test that proves it | Citation (RCW 19.373) | Control |
| --- | --- | --- | --- |
| Separate health data privacy policy, linked from the homepage, every page that collects personal information, and the app download and settings pages | Crawl finds the link on each | .020, .010(16) | Control 22 (consent and notice record) |
| Collect only with opt-in consent for a stated purpose, or as necessary for what the person asked for. We recommend only strictly necessary data, because Maryland does not accept consent instead. Terms of use, closing, hovering or deceptive design are not consent | No consent and not necessary: nothing stored; closing the dialog records "no"; each field maps to a requested feature | .030(1)(a), .010(6) | Control 10 (data inventory and classes), Control 22 (consent and notice record) |
| Share only with a **second, separate** consent, or as necessary for what the person asked for | Collection consent alone does not enable sharing; withdrawing either consent stops that flow | .030(1)(b), .040(1)(b) | Control 22 (consent and notice record) |
| Sale only with a signed authorization with nine elements. We recommend no sale at all | No sale path exists, or a missing, incomplete, combined, revoked or expired authorization blocks it | .070 | Control 22 (consent and notice record) |
| Access includes a list of all third parties and affiliates that got the data, with a contact for each third party | Response matches real recipients | .040(1)(a) | Control 13 (export and exit), Control 20 (vendor register) |
| Delete everywhere, archives and backups included, and notify every affiliate, processor and third party, who must delete too. There is **no general "we must keep it" exception** (reading); .100(3) allows use for security, fraud and illegal activity | Erasure test covers each store and recipient; conflicts with retention laws are escalated | .040(1)(c), .100(3) | Control 12 (deletion) |
| Staff and vendor access limited to what is necessary; binding processor contract | Wrong role refused; contract on file | .050, .060 | Control 2 (least privilege), Control 20 (vendor register) |
| **No geofence** of 2,000 feet or less around in-person health care to identify, track, collect from or message people. We recommend this everywhere | Config check fails on any such fence | .080, .010(14) | Control 10 (data inventory and classes) |

### Deadlines

- Washington requests: 45 days from **receipt**, plus one 45-day extension. Authenticating the person does not
  extend it. Appeals: 45 days. Free twice a year. No new account may be required (19.373.040).
- Backups: at most 6 months from authenticating the request in Washington, 2 years in Nevada.
- Nevada: requests 45 days after authentication, plus 45 (NRS 603A.510); deletion 30 days after it (603A.515). We
  recommend 30 days for live systems everywhere.
- Washington sale authorization: expires 1 year after signing; seller and buyer keep it 6 years (19.373.070).

### Evidence

Consent logs with text version, authorizations, deletion proof per store and vendor, request log, processor
contracts, geofence settings, policy history. The state **and private lawsuits** enforce Washington's act.

### Changing

- **Adopted, future date:** Vermont Act 145 of 2026 (9 V.S.A. 2415k), effective **2028-01-01**. Consent to sell;
  geofence 1,850 ft around any health care facility; no size threshold for the health rules; no private right of
  action.
- **Not law:** New York S929 (2025) and S9269 (2026) were both vetoed.

### Do not claim

"The cookie banner covers it" is false for consent to share or sell. Honest wording: "We ask separately before we
collect and before we share health data."

### Sources

Washington [RCW 19.373](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373&full=true) and [Attorney General FAQ](https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy), [Nevada](https://www.leg.state.nv.us/nrs/nrs-603a.html), Connecticut [chapter](https://www.cga.ct.gov/current/pub/chap_743jj.htm) and [2026 supplement](https://cga.ct.gov/2026/sup/chap_743jj.htm), Maryland [threshold](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcl&section=14-4702&enactments=false), [geofence](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcl&section=14-4704&enactments=false) and [sale ban](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcl&section=14-4707&enactments=false), [Virginia](https://law.lis.virginia.gov/vacode/title59.1/chapter17/section59.1-200/), [California](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=56.06), [Vermont](https://legislature.vermont.gov/bill/status/2026/S.71), [New York](https://www.nysenate.gov/legislation/bills/2025/S9269)

## Online tracking on health sites

### Does it apply?

The HHS bulletin (page last reviewed 2024-06-26) says HIPAA applies when a tracker on a CE's or BA's site or app gets
PHI. It says it lacks the force of law. In *American Hospital Association v. Becerra* (N.D. Tex., 4:23-cv-01110,
2024-06-20) the court vacated **one part**: that an IP address plus a visit to a public page about conditions or
providers triggers HIPAA. The rest stands. The ruling covers **HIPAA only**, not FTC or Washington law.
Quickest way out: load no third-party code on health pages.

| Place | Position |
| --- | --- |
| CE or BA: public page about conditions or doctors, IP address only | Not PHI on that basis alone |
| CE or BA: logged-in portal or app, or a public page with booking, symptom checker, login or registration form | Trackers can get PHI. BAA and permitted purpose, or authorization, or no tracker |
| Consumer app outside HIPAA | HIPAA no. FTC rule and state law can apply |

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| We recommend no third-party script, pixel, session replay or ad SDK on any screen that is logged in, takes health input or names a condition. Use first-party, server-side measurement with an allowlist of fields | Automated test fails on an unknown host; content security policy blocks it; an unlisted field is rejected | Our recommendation, from the HHS bulletin and 16 CFR 318.2 | Control 6 (logging without personal data), Control 23 (page and script integrity) |

### Evidence

Script inventory per page, network captures, BAA or authorization per tracker, content security policy history.

### Do not claim

"The court struck down the tracking guidance" is false. So is "the vendor strips it, so no BAA is needed". Honest
wording: "No third-party trackers run on [named pages]; last tested on [date]."

### Sources

[HHS bulletin](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/index.html), [court opinion](https://www.govinfo.gov/content/pkg/USCOURTS-txnd-4_23-cv-01110/pdf/USCOURTS-txnd-4_23-cv-01110-0.pdf)

## Unconfirmed

- Whether HHS dropped its appeal in the tracking case. Law firms report it. The HHS page still
  says it is evaluating next steps.
- Whether a first information blocking penalty has been imposed. None was found on official pages; the
  Inspector General page was last updated 2026-05-27.
- Which counts the pending FTC case contains beyond the FTC's summary. Date and number of New York's 2026 veto.
- Start dates of the Nevada and Maryland laws, and any 2026 session change in Connecticut.
- Not researched: state health privacy laws not listed here, and the detailed CMIA duties in California.
