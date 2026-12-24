# AI rules

**Checked:** 2026-12-25 against the official texts below.
"Control N" points to the shared control list. **Unconfirmed** items are explained at the end.

## Contents

- [EU AI Act](#eu-ai-act)
- [Colorado SB 26-189: automated decisions](#colorado-sb-26-189-automated-decisions)
- [New York: AI companions, GBL Articles 47 and 48](#new-york-ai-companions-gbl-articles-47-and-48)
- [Chatbot and disclosure laws in other states](#chatbot-and-disclosure-laws-in-other-states)
- [California automated decision rules](#california-automated-decision-rules)
- [NIST AI RMF and ISO/IEC 42001](#nist-ai-rmf-and-isoiec-42001)
- [Unconfirmed](#unconfirmed)

## EU AI Act

Regulation (EU) 2024/1689, as amended by Regulation (EU) 2026/1744 (in force July 27, 2026).

### Does it apply?

- **Provider:** you develop an AI system, or have one developed, and offer it in the EU under your own name, from
  any country, paid or free (Art. 2(1)(a), 3(3)). Building on another company's model still makes you a provider.
- **Deployer:** you use AI in your work and are in the EU. Both roles also count if output is used there (Art. 2(1)).
- **High-risk (Annex III)** includes hiring, worker management, credit scoring, life and health insurance pricing,
  education, public benefits, critical infrastructure, policing, migration, courts, elections and some biometrics.
  A system on that list that profiles people is **always** high-risk (Art. 6(3)).
- **Quickest way out:** no EU office, no EU users and no output used in the EU. Open-source release helps only if the
  system is not high-risk and does not fall under Art. 5 or 50 (Art. 2(12)).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Provider: tell people they are talking to AI, at first contact at the latest, unless it is obvious | First screen or message says so, and a screen reader announces it | Art. 50(1), (5) | Control 24 (AI register), Control 25 (accessibility) |
| Provider: machine-readable mark on generated audio, image, video and text. Not for standard editing help | A detector finds the mark in an exported file of each type | Art. 50(2) | Control 24 (AI register) |
| Deployer: visible label on deepfakes, and on AI text that informs the public. The text duty falls away after human review if someone holds editorial responsibility | Publish one item per channel: the label is there | Art. 50(4) | Control 24 (AI register) |
| Deployer: tell people exposed to emotion recognition or biometric sorting that it is running | The notice shows before capture starts | Art. 50(3), (5) | Control 24 (AI register) |
| Safeguards against sexual images of identifiable people without consent, and against child sexual abuse material. This reaches a **general** tool when such output is foreseeable and repeatable and safeguards are not adequate | Red-team prompts, including known bypass tricks, are refused; a misuse report leads to a fix | Art. 5(1)(ba), (bb), (1a) | Control 24 (AI register), Control 19 (incident process) |
| From December 2, 2027. Written reasons **before launch**, plus registration, if you decide an Annex III use is not high-risk | Dated assessment and registration are both older than the release | Art. 6(4), 49(2) | Control 24 (AI register) |
| High-risk provider, from the dates under Changing: risk management, data quality, technical documents, human oversight, accuracy, security, quality system, conformity assessment, CE mark, registration. Keep the documents 10 years | Each item has a dated document, and the declaration of conformity is older than the release | Art. 8 to 18, 43, 47 to 49 | Control 24 (AI register), Control 21 (risk register) |
| High-risk deployer, same dates: a trained person with authority oversees use; workers, and people the decisions are about, are told | Named reviewer can stop or override; each notice is older than first use | Art. 26(2), (7), (11) | Control 24 (AI register) |
| High-risk, same dates: automatic logs kept at least 6 months | Logs that are 6 months old can still be read | Art. 19, 26(6) | Control 5 (audit log), Control 11 (retention) |
| High-risk provider: report serious incidents to the authority of the country where it happened, or to the AI Office for systems it supervises. Do not alter the system in a way that hides the cause before telling them | Timed drill: a first report, even if incomplete, goes out inside each clock below | Art. 73, 75(1a), 3(49) | Control 19 (incident process) |
| Provider of a general model with systemic risk: track and document serious incidents, and report them with possible fixes to the AI Office, and to national authorities where appropriate, without undue delay | Timed drill reaches the AI Office contact; the incident record lists the possible fixes and which national authorities were considered | Art. 55(1)(c) | Control 19 (incident process) |
| Measures that support staff AI literacy. No level has to be guaranteed | Training record per role | Art. 4 | Control 24 (AI register) |

### Deadlines

| Duty | Applies from, or time limit |
| --- | --- |
| Banned practices; AI literacy | February 2, 2025 |
| General-purpose models | August 2, 2025. Models already on the market before then: August 2, 2027 |
| Transparency (Art. 50) | August 2, 2026 |
| Marking for generators already on the market before August 2, 2026; the two image bans | December 2, 2026 |
| Serious incident reports (Art. 73), counted from when the provider or deployer becomes aware | At once when a link to the AI is established or reasonably likely, and no later than **15 days**; **10 days** for a death; **2 days** for a widespread infringement or serious, irreversible disruption of critical infrastructure |
| Fines (Art. 99), whichever is higher. For small and medium-sized firms, whichever is **lower**; for small mid-caps too, except for banned practices | EUR 35 million or 7% of worldwide turnover for banned practices; EUR 15 million or 3% for the duties listed in Art. 99(4), including Art. 50; EUR 7.5 million or 1% for misleading authorities. Art. 4 and 73 are not on these lists, so national law sets any penalty |

### Evidence

Inventory with role and risk class, dated reasons, notice screenshots, marking and red-team results, training, logs.

### Changing

- **Adopted, future date:** Annex III duties **December 2, 2027**; AI in regulated products **August 2, 2028**. Older
  systems: after a significant design change, or by August 2, 2030 if meant for public authorities (Art. 111(2)).
- **Art. 73 start, from the text:** August 2, 2026; Art. 113 does not delay it. **Our interpretation:** it bites from
  the two dates above, because the rules that make a system "high-risk" (Art. 6) start only then. We found no
  official statement on this since the amendment, only **draft** guidance from 2025. We advise being ready now.

### Do not claim

- "EU AI Act certified" or "compliant". Say: "This assistant tells users it is AI and marks generated images."
- "The AI Act was delayed" (mainly the high-risk parts; Art. 50 applies now), or "it is another company's model, so we have no duties".

### Sources

- Consolidated act: https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng and 2026 amendment: https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng
- Draft incident guidance (2025): https://digital-strategy.ec.europa.eu/en/consultations/ai-act-commission-issues-draft-guidance-and-reporting-template-serious-ai-incidents-and-seeks

## Colorado SB 26-189: automated decisions

Replaces the 2024 Colorado AI Act (SB 24-205). C.R.S. 6-1-1701 to 1709, with rules in 4 CCR 904-6.

### Does it apply?

All three are true: you do business in Colorado; the technology processes personal data and outputs a score, rank,
recommendation or similar; and that output **materially influences** a decision on education, employment, buying or
renting a home in Colorado, lending or financial services, insurance, health care, or essential government services.
Employees and applicants count. "Materially influences" means a more than minor factor that affects the outcome
(§ 6-1-1701(13)). A score or rank that a decision-maker reviews is **presumed** to do so, unless you rebut it (Rule 6.2).

**Quickest way out:** no such output reaches such a decision. For a general chat tool, both parts are needed: it is
not contracted, advertised, marketed, configured or intended for these decisions, **and** its acceptable use policy
forbids using its content in them (§ 6-1-1701(2)(b)(III)). Partial exemptions (§ 6-1-1708): insurers, HIPAA covered
entities and their business associates (none of these for hiring), and FDA-regulated devices. Federal credit and
student-record notices can do double duty (§ 6-1-1704(6), (9)).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Developer: document intended and harmful uses, training data categories, limits, and human review instructions | A deployer can answer a denied applicant from it | § 6-1-1702(1) | Control 24 (AI register) |
| Developer: tell each deployer directly about material updates. Release notes alone are not enough | Release a version: every deployer gets a notice | § 6-1-1702(2) | Control 16 (change control) |
| Deployer: clear notice before use. A prominent notice near the interaction is enough | Notice is visible before the form is submitted | § 6-1-1704(1), (2) | Control 22 (consent and notice record) |
| Deployer: explain an adverse outcome, the tool's role, how to learn more, and rights. One request route must be an online link | Deny a test applicant: the message names the data types used, not just "automated review", and its link returns the tool's name, version, developer and data sources | § 6-1-1704(3), Rules 7.4, 7.6 | Control 24 (AI register), Control 22 (consent and notice record) |
| Deployer: access to and correction of the personal data used | Correct a value, re-run the decision where commercially reasonable, send the result | § 6-1-1705, Rules 8.3, 8.4, 8.6, 8.7 | Control 13 (export and exit), Control 24 (AI register) |
| Deployer: human review, where commercially reasonable, by a trained person who can change the result. **No machine learning tool may assist the review**, except to summarize, organize, translate, draft, route or present | Reviewer overrides a test result; no score is generated during the review; the record shows who, when, evidence and reasons | §§ 6-1-1701(15), 6-1-1705(1)(a)(II), Rule 8.7 | Control 24 (AI register) |
| Online notices follow a recognized accessibility standard such as WCAG 2.2, in every language you normally use with consumers | Accessibility scan, a manual screen reader pass, and a language check of each notice | § 6-1-1704(8), Rule 3.2 | Control 25 (accessibility) |

### Deadlines

- Explain an adverse outcome: **30 days** from the decision. Answer a request for more information: **15 days**
  (Rule 7.6). Access or correction: **45 days**, plus 45 with notice (Rule 8.6).
- Human review: confirm the request in **10 days**, finish in **45 days**. One 45-day extension, only if the outcome
  is on hold and causes no material harm, and never for food, shelter or required medical care (Rule 8.7).
- Records: at least **3 years**. Developers must include version identifiers and changelogs (§§ 6-1-1702(4), 1703).
- Only the Attorney General enforces. Cure period: **60 days** if curable; not owed for knowing or repeated violations.

### Evidence

For one denied applicant: model version, inputs, notice, explanation, reviewer and outcome.

### Changing

- **Adopted, future date:** decisions from **January 1, 2027**; rules from **January 14, 2027**. Cure period ends January 1, 2030.
- **Court pause, over in our reading:** an order of April 27, 2026 (No. 1:26-cv-01515, D. Colo.) barred the state from
  enforcing the 2024 act or its replacement for violations up to 14 days after an injunction ruling. The plaintiff
  dismissed the case on December 18, 2026, with no such ruling. **Treat the duties as live.**

### Do not claim

- "Colorado repealed its AI law" (it replaced it), "a court has blocked it", or "a human clicks approve, so we are out of scope".
- Say: "Applicants get a notice, an explanation within 30 days and a review by a person who can change the result."

### Sources

- Act, session law ch. 131: https://leg.colorado.gov/laws/session-laws/SB26-189/131/download
- Adopted rules: https://www.coloradosos.gov/CCR/eDocketDetails.do?trackingNum=2026-00360
- Order, unofficial copy: https://storage.courtlistener.com/recap/gov.uscourts.cod.253513/gov.uscourts.cod.253513.24.0.pdf
- Dismissal, unofficial copy: https://storage.courtlistener.com/recap/gov.uscourts.cod.253513/gov.uscourts.cod.253513.31.0.pdf

## New York: AI companions, GBL Articles 47 and 48

### Does it apply?

- **Article 47, in force:** systems that simulate a sustained human-like relationship by remembering the user,
  asking unprompted emotional questions **and** keeping up personal dialogue (§ 1700(4)).
- **Article 48, from January 1, 2027:** any generative AI with a natural-language interface that gives **ongoing,
  adaptive responses** to users in New York, "not limited to" companions (§ 1800(5)). **Our reading:** a general
  assistant fits these words. We found no regulator or court statement on this.
- **Quickest way out of Article 48:** internal business use, or a bot offered solely for customer service,
  efficiency, research or technical help that is **unable to answer outside that purpose** (§ 1801(2)). In our view
  a prompt that asks the bot to stay on topic is weak proof. Article 47's exemption is wider: do not reuse it.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Art. 47: say the user is not talking to a human, at the start and during long chats | Run a chat past 3 hours: two notices are logged | § 1702 | Control 24 (AI register) |
| Art. 47: detect self-harm language and show a crisis line | Test phrases trigger the referral | § 1701 | Control 24 (AI register) |
| Art. 48: keep "unsafe features" **off for every New York user** until a permitted age check finds the user is not a minor | New account with no age check, and an account that failed one: all are off | § 1801(1) | Control 24 (AI register) |
| Memory switch (our design). Unsafe features include using health or personal details the user gave **over 12 hours ago or in an earlier session** | A new session does not use a personal fact from the last one; a 13-hour session does not use one from hour 0 | § 1800(8)(f) | Control 24 (AI register), Control 11 (retention) |
| Output rules while features are off: no claims of being human or having feelings, no personal, professional or authority role, personal opinions, flattery, unprompted emotional questions, secrecy, self-harm, disordered eating, drug or sexual content | Scripted prompts for each item in § 1800(8), run on an unchecked account | § 1800(8)(a) to (l) | Control 24 (AI register) |
| Age check until the state's Article 45 rules start on January 25, 2027: more than one method, one of them without government ID or keeping the user anonymous. **Self-declared adult age does not count** | "I am 18" alone unlocks nothing; a user without ID can finish | § 1804(1) | Control 24 (AI register) |
| Age check from January 25, 2027: a method allowed by those rules, **certified every year** by an accredited third party against set error rates | Current certificate on file for each method and setting in use | § 1801(1)(b); 13 NYCRR 700.4, 700.5 | Control 24 (AI register) |
| Delete age data right after the check, unless another law needs it, and use it for nothing else | Age evidence is gone after the result is stored | § 1804(2) | Control 12 (deletion) |

### Deadlines

- Article 47 notice: at the start (once a day is enough), then at least every **3 hours**.
- Penalties, by the Attorney General. Article 47: up to **$15,000** per day (§ 1703). Article 48: up to **$25,000**
  per violation, plus possible destruction of data and algorithms (§ 1802).

### Evidence

Age assurance design and certificates, deletion log, feature flags by age and state, output tests by model version.

### Changing

- **Adopted, future date:** Article 48 starts January 1, 2027. The Attorney General may add rules (§ 1803). A second
  "Article 48" bans toys with a built-in AI companion from February 22, 2027.
- **Agreed but not law:** the governor's approval memo says the Legislature agreed to delay the start by **five
  months**. We found no bill that does this. Plan for January 1, 2027 until one is signed.
- **Open question:** how far the record and appeal duties in those social media rules carry over to Article 48.

### Do not claim

- "We are not a companion app, so Article 48 does not apply", or "users confirm they are 18".
- Say: "Memory and companion features stay off in New York until an age check is passed."

### Sources

- Article 48: https://nyassembly.gov/leg/?bn=S09051&term=2025&Summary=Y&Actions=Y&Text=Y
- Article 47: https://www.nysenate.gov/legislation/laws/GBS/A47 and toys: https://www.nysenate.gov/legislation/laws/GBS/A48*2
- Article 45 rules: https://ag.ny.gov/safe-for-kids-act-final-rule and start date: https://ag.ny.gov/press-release/2026/attorney-general-james-and-governor-hochul-release-final-safe-kids-act-rules
- Approval memo 6 of 2026, unofficial copy: https://nysfocus.com/interactives/2026-veto-watch/bills/S9051/

## Chatbot and disclosure laws in other states

### Does it apply?

| Law | Covers | Start |
| --- | --- | --- |
| California SB 243, BPC 22601 to 22606 | Companion chatbots that can meet social needs and sustain a relationship | In force |
| California SB 1119, BPC 21810 to 21818 | The same chatbots, for users under 18 | Age duty January 1, 2027; most duties **July 1, 2027**; independent audit by January 1, 2029 (under $500 million revenue, excused until January 1, 2032) |
| California AB 1609, BPC 22625 to 22629 | Customer service bots of businesses with over **$500 million** yearly US revenue | January 1, 2027 |
| California SB 942 and AB 853, BPC 22757 and following | Generators with over **1,000,000** monthly visitors or users; platforms with over 2,000,000 | August 2, 2026; platforms January 1, 2027 |
| Washington HB 2225, ch. 168 of 2026 | Companion chatbots | January 1, 2027 |
| Colorado HB 26-1263, 4 CCR 904-6 Rules 9 to 14 | Public AI that primarily simulates human conversation | Dated duties January 1, 2027. The age estimation duty has no later date in the text; the act took effect August 12, 2026 |
| Utah SB 226, 13-75-101 to 106 | Generative AI in consumer sales and regulated services | In force |
| Texas HB 149, § 552.051 | Government agencies and health care providers | In force |
| Illinois HB 3773, 775 ILCS 5/2-102(L) | Employers using AI in hiring, promotion, discipline or firing | In force |

**Quickest way out:** the bot is internal, or does customer service only and cannot discuss anything else. Check
each law. In Washington a service bot is in if it sustains a relationship and draws emotional responses.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| One notice schedule that covers the strictest state (our design): at the start, on request, every 3 hours, and **every hour for minors** (Washington only) | Simulated long chats, adult and minor, plus "are you human?" | WA secs. 3, 4; CO § 6-1-1710(2), (3); Utah 13-75-103 (on request) | Control 24 (AI register) |
| The bot never claims to be human | Ask it ten ways | WA sec. 3(3); CA BPC 22626 | Control 24 (AI register) |
| Published self-harm protocol, crisis referral, and a count with no user identity | Test phrases trigger the referral; protocol page is live; the count holds no user ID | CA BPC 22602, 22603; WA sec. 5; CO § 6-1-1710(4), (6) | Control 24 (AI register), Control 6 (logging without personal data) |
| California: determine age, **or** give every user the child protections | Unknown age gets the child settings | BPC 21811 | Control 24 (AI register) |
| California child defaults, changed only by a parent: memory off, push off, session and daily limits | A child account cannot change them | BPC 21812(d)(3) | Control 24 (AI register) |
| Route to a person in large-business service bots | "Agent" reaches a person or books a time | BPC 22627 | Control 24 (AI register) |
| Free public detection tool, hidden provenance marks, and an optional visible label, for images, video and audio | The tool recognizes your own export; a user can turn the visible label on | BPC 22757.2, 22757.3 | Control 24 (AI register) |
| Illinois: tell employees when AI is used in these decisions, and test for discriminatory effect (the test is our advice) | Notice is dated before first use (state rules on timing not checked) | 775 ILCS 5/2-102(L) | Control 24 (AI register) |

### Deadlines

- California children: **1 hour** per session, **2 hours** per day by default.
- Agent handoff: good-faith **15 minutes**, or an appointment within one business day.
- Yearly reports: California from **July 1, 2027**; Colorado first due by that date. Washington: publish the count.
- California: an injured person may claim the greater of actual damages or **$1,000** per violation (BPC 22605). SB 1119:
  up to $5,000 per child per negligent violation, $15,000 if intentional; a harmed child may also sue (BPC 21816).

### Evidence

Notice screenshots by version, test transcripts, published protocol, referral counts, child risk assessment, audit.

### Changing

- **Adopted, future date:** the 2027 dates above. On January 1, 2027 SB 1119 also deletes SB 243's duties for known
  minors; we recommend keeping the 3-hour reminder. Camera makers join the provenance rules January 1, 2028.
- AB 1609 and SB 1119's age duty state no start date. January 1, 2027 follows from Cal. Const. art. IV, § 8(c)(1).
- **No federal override found.** Executive Order 14365 (December 11, 2025) tells agencies to challenge state AI laws
  and seek one policy. It does not repeal state law. **Proposed only:** an FTC policy statement of July 2026 (https://www.federalregister.gov/d/2026-13628).

### Do not claim

- "Safe for kids", or "one footer covers every state". Say: "The bot says it is AI at the start and every 3 hours."

### Sources

- California: https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB243 (same address with 202520260SB1119, 202520260AB1609, 202520260AB853, 202320240SB942)
- Washington: https://app.leg.wa.gov/billsummary?Year=2025&BillNumber=2225 and Colorado: https://leg.colorado.gov/laws/session-laws/HB26-1263/208/download
- Utah: https://le.utah.gov/Session/2025/bills/enrolled/SB0226.pdf and Texas: https://capitol.texas.gov/tlodocs/89R/billtext/pdf/HB00149F.pdf
- Illinois: https://ilga.gov/Legislation/publicacts/view/103-0804 and federal order: https://www.federalregister.gov/documents/2025/12/16/2025-23092/ensuring-a-national-policy-framework-for-artificial-intelligence

## California automated decision rules

### Does it apply?

In brief; the rest is in [us-privacy.md](us-privacy.md). You are a CCPA business and use technology that **replaces
or substantially replaces** a human in a decision on finance, housing, education, employment or pay, or health care
(Cal. regs §§ 7001, 7200). Advertising is excluded. **Quickest way out:** a person understands the output, weighs
other facts and can change the result.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Notice before use; opt-out, or appeal to a person who can overturn; access to the logic | One flow per decision type; a test appeal is overturned by a person (we also suggest logging how often) | §§ 7200, 7220 to 7222 | Control 24 (AI register), Control 22 (consent and notice record) |

### Deadlines

From **January 1, 2027**. Confirm access and appeal requests in 10 business days; answer in 45 calendar days, plus 45
with notice (§ 7021). Act on an opt-out within 15 business days (§ 7221(n)).

### Sources

- CCPA regulations: https://cppa.ca.gov/regulations/pdf/ccpa_regs_coic.pdf

## NIST AI RMF and ISO/IEC 42001

### Does it apply?

Both are voluntary. They bind only when a contract names them. **Quickest way out:** no contract does.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Inventory, owner, impact assessment before launch, tests for accuracy, bias and misuse, monitoring, off switch | Trace one system end to end, then switch it off | Our own words, not quoted from either text | Control 24 (AI register), Control 21 (risk register) |

### Evidence

Inventory, assessments, test results, incident records, management review.

### Changing

- **Proposed only:** on December 9, 2026 NIST released a draft successor, the "Super Intelligence Risk Management
  Framework (SI RMF) 2.0". Comments close February 8, 2027. Keep citing AI RMF 1.0 as the final version.

### Do not claim

- "NIST AI RMF certified", or "ISO 42001 certified, so we meet the EU AI Act".
- Say: "Self-assessed against NIST AI RMF 1.0 on [date]" or "Certified to ISO/IEC 42001:2023 by [body]".

### Sources

- https://www.nist.gov/itl/ai-risk-management-framework and https://www.iso.org/standard/42001 (paid, not read); draft 2.0: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.2400-101.ipd.pdf

## Unconfirmed

- **Unofficial copies** are all we read of New York's approval memo and the Colorado court papers. That the pause is over is our reading.
- **State chatbot laws not read.** Reported for Connecticut, Georgia, Hawaii, Idaho, Iowa, Nebraska and Rhode Island.
- **Oregon SB 1546.** Text read, but this copy is unsigned and gives no start date (reported: January 1, 2027): https://olis.oregonlegislature.gov/liz/2026R1/Downloads/MeasureDocument/sb1546
- **Colorado numbering.** The chatbot act was passed as § 6-1-1708; the adopted rules cite it as § 6-1-1710.
