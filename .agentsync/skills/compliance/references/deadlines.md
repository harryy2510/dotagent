# Deadlines across all frameworks

**Checked:** 2026-12-25 against the official texts named in each row.

**Strictest common setting to build.** These are our recommendations. Each one meets every row of its kind
below, except the rows it names as stricter. A law or signed contract that applies to you may be stricter
still.

- **Clock start:** the moment anyone on the team or at a vendor first knows. Do not wait for proof. HIPAA and
  the FTC health rule start earlier, on the day you **should have known**. Some others start at a likely or
  suspected breach. Store the first alert and the first awareness, and count from the earlier one.
- **Regulators:** first report in **24 hours**, fuller report in **72 hours**. Stricter: FedRAMP (from 15
  minutes), DORA (4 hours after classifying), China (immediately, or 1 to 4 hours), the European Accessibility
  Act (immediately), NIS2 trust services (full notice in 24 hours), and the EU AI Act's worst cases (2 days).
- **Vendor to customer:** at once, and never over **24 hours**, written into the contract. Stricter: FedRAMP.
- **Affected people:** as soon as you know who they are, at most **30 calendar days**. Stricter: Brazil (3
  business days), South Korea (72 hours), China (immediately). Laws that say "without delay" give no 30 days
  to use up.
- **Data requests:** confirm in **10 calendar days**, answer in **15 calendar days**. Stricter: South Korea
  (access in 10 days), Brazil (simple answer at once), information blocking (refusal reasons in 10 business
  days).
- **Opt-outs and withdrawn consent:** apply within minutes, never over 6 business days. Stricter: exempt
  health care and bank messages (immediately).
- **Appeals and human reviews:** confirm in 10 calendar days, finish in 45 days.
- **Complaints:** confirm in 10 calendar days, answer in 30 days.

The File column names the rule file, under `rules/`. A row with no citation rests on the sources in its rule
file. **Unconfirmed** marks a point that was not checked in an official text. Do not state it as fact.
**Computed** marks a date we counted from a period in the law.

## Contents

- [Incident and breach clocks](#incident-and-breach-clocks)
- [Answering people](#answering-people)
- [Coming up: adopted dates](#coming-up-adopted-dates)
- [Not law: proposals](#not-law-proposals)

## Incident and breach clocks

Most limits are outer limits. The duty is usually "without undue delay", and the number is the last moment.

| Rule | Who tells whom | Clock | What starts it | Citation | File |
| --- | --- | --- | --- | --- | --- |
| **FedRAMP Class D** | Provider to FedRAMP and affected agencies | **15 minutes** for impact ratings 3 to 5, 1 hour for 1 and 2. Updates, and the final report after recovery: 3 hours for ratings 3 to 5, 6 hours for 2, 24 hours for 1 | Incident identified as reportable. No rating yet means rating 5 | IEC-CSO-IIR, OIR, FIR, DPR | us-government.md |
| **FedRAMP Class C** | Same | **1 hour** for ratings 3 to 5, 24 hours for 2, 1 business day for 1. Updates: 6 hours, 24 hours, 1 business day. Final after recovery: 6 hours for ratings 3 to 5, else 1 business day | Same | Same | us-government.md |
| **FedRAMP Class A and B** | Same | **6 hours** for ratings 3 to 5, else 1 business day. Updates each business day. Final 3 business days after recovery. For Class A the first report and updates are a "should" | Same | Same | us-government.md |
| **Cyber Resilience Act**, exploited vulnerability | Manufacturer to the national response team and ENISA, on one platform | **24 hours**, then 72 hours, then final 14 days after a fix or mitigation is available | Manufacturer becomes aware | Art. 14(1), (2) | eu-product.md |
| **Cyber Resilience Act**, severe incident | Same | **24 hours**, then 72 hours, then final 1 month after the 72-hour notice | Manufacturer becomes aware | Art. 14(3), (4) | eu-product.md |
| **Cyber Resilience Act**, users | Manufacturer to affected users | No number | After becoming aware | Art. 14(8) | eu-product.md |
| **NIS2** | Covered entity to the national response team or authority | **24 hours**, then 72 hours, then final 1 month after the 72-hour notice. Still ongoing: progress report then, final 1 month after handling. Trust services: full notice in 24 hours. Affected customers, where appropriate: without undue delay | Aware of a **significant** incident | Art. 23(1), (4) | eu-product.md |
| **DORA** | EU financial firm to its authority | **4 hours** after calling the incident major, at most **24 hours** after becoming aware. Called major later than that: 4 hours after the call. Then 72 hours after the first notice, then a final report 1 month after that report or its latest update. Agree a vendor time of at most 24 hours in the contract | Classifying the incident as major; becoming aware | Delegated Reg. 2025/301 Art. 5 | eu-product.md |
| **GDPR**, authority | Controller to authority | **72 hours** where feasible, unless risk is unlikely. Later needs reasons. Facts can follow in phases | Controller becomes aware | Art. 33(1), (4) | gdpr-uk.md |
| **GDPR**, people | Controller to people | Without undue delay, if high risk is likely | Same | Art. 34 | gdpr-uk.md |
| **GDPR**, processor | Processor to controller | Without undue delay. No number in the law | Processor becomes aware | Art. 33(2) | gdpr-uk.md |
| **UK GDPR** | As GDPR, to the Information Commission | 72 hours where feasible; people and processor to controller without undue delay | Same | UK GDPR Art. 33, 34 | gdpr-uk.md |
| **Switzerland** | Controller to the regulator; processor to controller; controller to people if needed for their protection or the regulator asks | As quickly as possible. No number | To the regulator: a breach likely to lead to high risk. Processor: any breach | FADP Art. 24(1), (3), (4) | gdpr-uk.md |
| **HIPAA**, business associate | To the covered entity, or the associate above it | No unreasonable delay, at most **60 calendar days** | First day known, **or that reasonable diligence would have shown** | 45 CFR 164.410 | hipaa.md |
| **HIPAA**, covered entity | To each person | Same | Same. It can start on an agent's day | 164.404 | hipaa.md |
| **HIPAA**, HHS | To HHS | 500 or more people: with the notice to people. Fewer: 60 days after the calendar year ends | Discovery; year end | 164.408 | hipaa.md |
| **HIPAA**, media | To media in the state | No unreasonable delay, at most 60 calendar days, for **more than 500** residents of one state | Discovery | 164.406 | hipaa.md |
| **42 CFR Part 2** | Program, as under HIPAA | HIPAA's breach clocks | Discovery | 42 CFR 2.16(b) | us-health.md |
| **FTC Health Breach Rule** | App vendor to people, and service provider to vendor | No unreasonable delay, at most **60 calendar days** | First day known or reasonably should have been. **Sharing without permission counts** | 16 CFR 318.3, 318.4 | us-health.md |
| **FTC Health Breach Rule**, FTC and media | To the FTC, and media at **500 or more** residents of a state | FTC, 500 or more people: with the notice to people. Fewer: 60 calendar days after the calendar year ends. Media: at most 60 calendar days | Same | 318.3 to 318.5 | us-health.md |
| **California**, owner of the data | Business to people | **30 calendar days** | Discovery, or being told | Civ. Code 1798.82(a)(2) | us-privacy.md |
| **California**, holder for someone else | Vendor to the owner of the data | **Immediately** | Discovery | 1798.82(b) | us-privacy.md |
| **California**, Attorney General | Business to the Attorney General, over 500 residents | 15 calendar days | Notice to people | 1798.82(f) | us-privacy.md |
| **Colorado** | Business to people, and to the Attorney General at 500 or more | **30 days**. Vendor to business: as fast as possible, without unreasonable delay | Determination that a breach happened | C.R.S. 6-1-716 | us-privacy.md |
| **Florida** | Business to people, and to the state at 500 or more | **30 days**. Vendor to business: 10 days | Determination, or reason to believe | Fla. Stat. 501.171(3), (4), (6) | us-privacy.md |
| **New York** | Business to people, and to three state offices for any number. Also to Financial Services, if it regulates you | **30 days**; state offices without delaying that notice | Discovery | GBL 899-aa(2), (8) | us-privacy.md |
| **New York**, holder for someone else | Vendor to the owner of the data | **Immediately**, at most 30 days | Discovery | GBL 899-aa(3) | us-privacy.md |
| **New York**, HIPAA covered entities | To the state Attorney General | 5 business days | Telling HHS about the breach | GBL 899-aa(9) | us-privacy.md |
| **New York and Florida**, decision not to notify | Business to the state | New York: 10 days, if over 500 residents. Florida: 30 days | The written decision | GBL 899-aa(2)(a); Fla. Stat. 501.171(4) | us-privacy.md |
| **New York financial licenses** | Licensed firm to Financial Services | **72 hours**. Extortion payment: **24 hours**, with written reasons in 30 days | Determining that an incident happened, at the firm, an affiliate or a vendor; making the payment | 23 NYCRR 500.17(a), (c) | [applies.md](applies.md) |
| **Texas** | Business to people; to the Attorney General at 250 or more residents | People: **60 days**. Attorney General: **30 days**. Vendor to owner: immediately | Determination that a breach happened | Bus. & Com. Code 521.053 | us-privacy.md |
| **Washington** | Business to people, and to the Attorney General over 500 residents | **30 days**. Vendor to owner: immediately | Discovery | RCW 19.255.010(2), (7), (8) | us-privacy.md |
| **Other US states** | Varies | Every state has a breach law. Not checked | Varies | None read | us-privacy.md |
| **GLBA Safeguards** | Financial firm to the FTC, 500 or more consumers | As soon as possible, at most **30 days** | First day known to any employee, officer or agent | 16 CFR 314.4(j) | us-industry.md |
| **Regulation S-P**, vendor | Service provider to covered firm | As soon as possible, at most **72 hours** | Aware of a breach of a customer information system | 17 CFR 248.30(a)(5) | us-industry.md |
| **Regulation S-P**, firm | Covered firm to people | As soon as practicable, at most **30 days**, unless an investigation finds harm is not reasonably likely | Aware that access happened **or is reasonably likely** | 248.30(a)(4) | us-industry.md |
| **DFARS 252.204-7012** | Defense contractor to the Defense Department | **72 hours**. Keep system images 90 days after the report | Discovery of a cyber incident | DFARS 252.204-7012(c), (e) | us-government.md |
| **EU AI Act**, high-risk systems | Provider to market authority | At once when a link to the AI is established or likely. At most 15 days; 10 days for a death; 2 days for a widespread or critical infrastructure case | Provider or deployer becomes aware | Art. 73(2) to (5). Our reading: in practice from December 2, 2027 | ai.md |
| **EU AI Act**, general models with systemic risk | Provider to the AI Office, and national authorities where appropriate | Without undue delay. No number | Serious incident | Art. 55(1)(c) | ai.md |
| **European Accessibility Act** | Service provider to national authority | Immediately | The service does not conform | Directive 2019/882 Art. 13(4) | accessibility.md |
| **Brazil** | Controller to ANPD and to people | **3 business days**. More detail within 20 business days of the report. Both doubled for small agents | Learning that personal data was affected, with relevant risk or harm | Resolution 15/2024, Arts. 4, 6, 9 | world-privacy.md |
| **India**, from 2027-05-13 | Business to the Board and to every affected person | Without delay. Details to the Board in **72 hours**. No risk threshold | Becoming aware | DPDP Rules r. 7 | world-privacy.md |
| **Canada, PIPEDA** | To the regulator and people | As soon as feasible | Determining that a breach has a real risk of significant harm | PIPEDA s. 10.1 | world-privacy.md |
| **Quebec** | To the regulator and people | Promptly | An incident with a risk of serious injury | P-39.1, s. 3.5 | world-privacy.md |
| **Australia** | To the regulator and people | As soon as practicable. Assess a suspicion within **30 days** | Reasonable grounds to believe; for the 30 days, to suspect | Privacy Act ss. 26WH, 26WK, 26WL | world-privacy.md |
| **Japan** | To the regulator and people | Promptly; the regulator says about **3 to 5 days**. Full report in 30 days, or 60 if malicious | Learning of a listed type of breach. A likely leak counts | Rules Arts. 7, 8 | world-privacy.md |
| **China**, personal data | To the regulator; to people unless your measures avoid the harm | **Immediately** | A leak, tampering or loss that happened **or may have** | PIPL Art. 57 | world-privacy.md |
| **China**, network operators | To the authorities | **4 hours**; **1 hour** for critical infrastructure | A larger incident, such as a leak on 1 million people | Incident Reporting Measures, Art. 4 | world-privacy.md |
| **Singapore** | To the regulator; to people if significant harm is likely | **3 calendar days**. People: on or after telling the regulator | Deciding that the breach is notifiable | PDPA s. 26D | world-privacy.md |
| **South Korea**, personal data | To people for any breach; to the regulator for larger, sensitive or outside-intrusion cases | **72 hours** | Learning of it. In two cases a suspected breach counts | Decree Arts. 39 to 40 | world-privacy.md |
| **South Korea**, hacking | Online service provider to the authorities | **24 hours** | Learning of the incident | Network Act Art. 48-3 | world-privacy.md |
| **US sanctions** (OFAC) | Holder to OFAC | **10 business days** | Blocking property, most later transfers or unblocking of it, or rejecting a prohibited transaction | 31 CFR 501.603, 501.604 | contracts-export.md |
| **EU sanctions** | Holder of frozen assets to the national authority | **2 weeks** | Learning of the assets | Reg. 269/2014 Art. 8(1) | contracts-export.md |

**Not in force:** US critical infrastructure reporting (CIRCIA). CISA says reports are not required until its
final rule takes effect. Source:
https://www.cisa.gov/topics/cyber-threats-and-advisories/information-sharing/cyber-incident-reporting-critical-infrastructure-act-2022-circia

**Not checked:** card brand and acquirer incident times. Read the merchant contract. A signed contract can set a
shorter limit than any row above.

## Answering people

| Law | Request | Answer within | Extension | Citation | File |
| --- | --- | --- | --- | --- | --- |
| **GDPR** | Access, deletion, correction, portability, objection, or a refusal with reasons | Without undue delay, at most **1 month** from receipt | 2 months, told within the first month | Art. 12(3), (4) | gdpr-uk.md |
| **GDPR and Switzerland** | Notice to a person whose data came from someone else | At most 1 month, sooner if you disclose the data first. GDPR: also by first contact | None | GDPR Art. 14(3); FADP Art. 19(5) | gdpr-uk.md |
| **UK GDPR** | Same requests as GDPR | 1 month from the latest of request, identity proof or fee. Pauses while you wait for a needed clarification on access | 2 months, told within the first month | Art. 12, 12A | gdpr-uk.md |
| **UK complaints** | Data protection complaint | Confirm in **30 days**, then act and report the outcome without undue delay | None stated | DPA 2018 s. 164A | gdpr-uk.md |
| **Switzerland** | Access | In general **30 days** | None stated in the act | FADP Art. 25(7) | gdpr-uk.md |
| **HIPAA**, until 2027-07-18 | Access | 30 days | 30 days, once | 45 CFR 164.524(b)(2) | hipaa.md |
| **HIPAA**, from **2027-07-19** | Access | As soon as practicable, at most **15 calendar days** | 30 calendar days, once, with a written reason and date | 164.524(b)(2), 91 FR 74848 | hipaa.md |
| **HIPAA** | Amendment | 60 days | 30 days | 164.526(b)(2) | hipaa.md |
| **HIPAA** | List of disclosures, 6 years back | 60 days | 30 days | 164.528 | hipaa.md |
| **42 CFR Part 2** | List of recipients from an intermediary, 3 years back | 30 days | None stated | 42 CFR 2.24 | us-health.md |
| **Information blocking** | Refusal because a request is infeasible | 10 business days, in writing | None stated | 45 CFR 171.204(b) | us-health.md |
| **Information blocking** | License for interoperability | Start in 10, finish in 30 business days, both from receipt | None stated | 171.303(a) | us-health.md |
| **Washington health data** | Access, deletion, withdrawal | 45 days from receipt. Backups at most 6 months | 45 days, once | RCW 19.373.040 | us-health.md |
| **Washington health data** | Appeal | 45 days | None stated | RCW 19.373.040 | us-health.md |
| **Nevada health data** | Requests | 45 days after identity is confirmed | 45 days | NRS 603A.510 | us-health.md |
| **Nevada health data** | Deletion | **30 days** after identity is confirmed. Backups at most 2 years | None stated | NRS 603A.515 | us-health.md |
| **California CCPA** | Know, delete, correct, automated decision access and appeal | Confirm in **10 business days**, answer in **45 calendar days**. Identity checks do not stop the clock | 45 calendar days, 90 in total, with notice | CCPA regs § 7021 | us-privacy.md |
| **California CCPA** | Opt-out of sale, sharing or automated decisions; limit sensitive data | As soon as feasible, at most **15 business days** | None | §§ 7026(f), 7027, 7221(n) | us-privacy.md, ai.md |
| **California CCPA** | Regulator asks for a risk assessment | 30 calendar days | None stated | § 7157(e) | us-privacy.md |
| **California Delete Act** | Data brokers process the deletion list | Every 45 days; every **30 days** from 2027-01-01. The regulation still says 45, but the statute wins | None | Civ. Code 1798.99.86 | us-privacy.md |
| **Other US state privacy laws** | Access, deletion, correction, opt-out | Usually 45 days; Iowa 90 | Usually 45 days | Each state's law | us-privacy.md |
| **Other US state privacy laws** | Appeal | Usually 60 days; Minnesota and New Jersey 45 | Varies | Each state's law | us-privacy.md |
| **Other US state privacy laws** | Withdrawn consent | Stop within 15 days in CT, DE, MN, NH, NJ, OR and RI; 30 in MD; 45 in MT | None stated | Each state's law | us-privacy.md |
| **Colorado AI decisions**, from 2027-01-01 | Explanation after an adverse outcome | **30 days** from the decision, without being asked | None stated | § 6-1-1704(3) | ai.md |
| **Colorado AI decisions**, from 2027-01-01 | Data access and correction | 45 days | 45 days, with notice | § 6-1-1705, Rule 8.6 | ai.md |
| **Colorado AI decisions**, from 2027-01-01 | Request for information; human review | Answer in 15 days; review confirmed in 10 and finished in 45 days | 45 days for a review, only while the outcome is on hold and does no material harm. Never for food, shelter or required medical care | Rules 7.6, 8.7 | ai.md |
| **California AB 1609**, from 2027-01-01 | Customer asks a large business's bot for a person | Good-faith target of 15 minutes, or an appointment within 1 business day | None stated | BPC 22627 | ai.md |
| **FERPA** | School answers an access request; vendor helps | 45 days | None stated | 34 CFR 99.10(b) | us-industry.md |
| **TCPA** | Stop calls or texts; do-not-call request to your company | At most **10 business days** | None | 47 CFR 64.1200(a)(10), (a)(11), (d)(3) | messages-renewals.md |
| **TCPA**, exempt messages and faxes | Stop | Health care and bank messages **immediately**; package notices 6 business days; advertising faxes 30 days | None | 64.1200(a)(9), (a)(4)(v) | messages-renewals.md |
| **CAN-SPAM** | Unsubscribe | At most 10 business days | None | 15 U.S.C. 7704(a)(4) | messages-renewals.md |
| **Canada, CASL** | Unsubscribe | Without delay, at most **10 business days** after it was sent | None | S.C. 2010, c. 23, s. 11(3) | messages-renewals.md |
| **California renewals** | Cancel by voicemail | Cancel or call back in 1 business day. Online: no step that delays canceling at once | None | BPC 17602(c)(2), (d) | messages-renewals.md |
| **Canada, PIPEDA** | Access | **30 days** from receipt | Up to 30 days in limited cases, with notice in the first 30 | PIPEDA s. 8(3), (4) | world-privacy.md |
| **Quebec** | Access and correction | 30 days. Silence counts as a refusal | None stated | P-39.1, s. 32 | world-privacy.md |
| **Brazil** | Access | Simple answer at once, full answer in **15 days**. Small agents: 15 and 30 days | None stated | LGPD Art. 19; Resolution 2/2022, Arts. 14, 15 | world-privacy.md |
| **Brazil** | Copy of the transfer clauses | 15 days | None stated | Resolution 19/2024, Art. 17 | world-privacy.md |
| **India**, from 2027-05-13 | Grievance | The period you publish, at most 90 days | None stated | DPDP Rules r. 14(3) | world-privacy.md |
| **South Korea** | Access | **10 days** | Not recorded | Decree Art. 41 | world-privacy.md |
| **Australia** | Access | A reasonable period. No number for businesses | None stated | APP 12.4 | world-privacy.md |
| **Australia**, children's code, from 2027-12-10 | Child's access, correction or destruction request; complaint | A reasonable period, at most **30 days**. Complaints: reasonable steps within 30 days | None stated | Children's Online Privacy Code ss. 33, 34, 36, 41 | world-privacy.md |

COPPA and Illinois BIPA: the rule files give no answer time. Read the law before you promise one. Notices due
before a renewal, a trial's end or a price rise have their own windows, in `messages-renewals.md`.

## Coming up: adopted dates

Adopted means final or enacted. A date can still move, so check again before you rely on it. We found no new
adopted date in `payments.md` (PCI DSS), `us-industry.md` or `messages-renewals.md`.

| Date | What happens | File |
| --- | --- | --- |
| 2026-12-28 | US health IT certification rule takes effect, some parts on 2027-01-01 (91 FR 67916) | us-health.md |
| 2026-12-28 | UK: S.I. 2026/1291 makes the College of Policing a law enforcement authority. Nothing to build | gdpr-uk.md |
| **2026-12-31** | HITRUST: new e1 and i1 assessments must use CSF v11.9.0 | assurance.md |
| **2027-01-01** | California: automated decision rules apply, revenue test rises to $28,488,750, fines rise, deletion covers data from third parties, online-only firms offer an email address and a form, browsers must offer an opt-out signal, brokers process the deletion list every 30 days | us-privacy.md |
| **2027-01-01** | Oklahoma and Louisiana privacy laws start. Delaware thresholds fall, and sale of sensitive data narrows. New Hampshire bans sale of a child's data. Utah covers vehicle makers. Connecticut brokers must be registered | us-privacy.md |
| **2027-01-01** | Colorado SB 26-189 on automated decisions. The court case that paused it was dismissed on 2026-12-18, so in our reading the duties are live | ai.md |
| **2027-01-01** | New York: unsafe AI companion features stay off for everyone until an age check. By our reading the words also fit general assistants. A five-month delay is agreed but **not law**, so check again. Washington chatbot law. California: SB 1119 age duty, and provenance duties for large platforms (AB 853) | ai.md |
| 2027-01-01 | Dated duties of Colorado HB 26-1263. California AB 1609, by the state's usual start date | ai.md |
| **2027-01-01** | FedRAMP Consolidated Rules: general mandatory date. New Rev5 applicants must follow the incident rules. Existing 20x certifications: by the first independent assessment started after this date | us-government.md |
| **2027-01-10** | US Entity List: the pause ends, so the rule again reaches foreign companies owned 50 percent or more by listed ones, unless the pause is extended | contracts-export.md |
| 2027-01-14 | Colorado rules 4 CCR 904-6 take effect | ai.md |
| 2027-01-17 | Japan: tougher criminal penalties under the 2026 amendment | world-privacy.md |
| 2027-01-19 | HIPAA Privacy Rule changes take effect. Compliance comes on 2027-07-19 | hipaa.md |
| 2027-01-25 | New York age checks must use certified methods (final Article 45 rules) | ai.md |
| 2027-01-31 | California data broker registration, then every January 31 | us-privacy.md |
| **2027-02-01** | US encryption: yearly self-classification report and half-yearly sales report, for the items that need them. Then every February 1, and sales reports also every August 1 | contracts-export.md |
| 2027-02-17 | US advanced AI chips: data centers already above the compute limit on 2026-11-19 need approval by this date. Comments on the rule close 2027-01-19 | contracts-export.md |
| 2027-02-22 | New York ban on toys with AI companions | ai.md |
| 2027-03-01 | Yearly report of 2026 breaches under 500 people, to HHS (HIPAA) and the FTC (health apps). Computed | hipaa.md, us-health.md |
| **2027-03-07** | FedRAMP vulnerability rules, both paths: last date before revocation. Since 2026-12-07 a late provider needs a corrective action plan | us-government.md |
| 2027-03-09 | South Korea: rules on using data for AI development | world-privacy.md |
| 2027-03-27 | New Jersey data broker registry starts. Computed, 270 days after 2026-06-30 | us-privacy.md |
| **2027-03-31** | HITRUST: e1 and i1 assessments on CSF v11.8.0 or earlier can no longer be submitted | assurance.md |
| 2027-04-02 | EU procedure rules for cross-border GDPR cases apply (Reg. 2025/2518) | gdpr-uk.md |
| 2027-04-15 | New York financial licenses: yearly compliance notice for 2026, then every April 15 (23 NYCRR 500.17(b)) | [applies.md](applies.md) |
| **2027-04-26** | ADA Title II web rule, populations of 50,000 or more. Set by an interim final rule that a pending lawsuit asks a court to cancel, so check again | accessibility.md |
| 2027-05-01 | Alabama privacy law starts | us-privacy.md |
| **2027-05-11** | HHS Section 504 web rule, 15 or more employees. Same warning | accessibility.md |
| **2027-05-13** | India: notice, consent, security, breach and rights duties start. Computed from the Rules. A shorter period is reported, **unconfirmed** | world-privacy.md |
| 2027-06-01 | FedRAMP Rev5: last date before revocation for the incident, cryptographic module and significant change rules. Some other rule sets have later dates | us-government.md |
| 2027-06-11 | FedRAMP stops taking new Rev5 applications | us-government.md |
| 2027-06-28 | EU: last date for accessible answering of 112 emergency calls | accessibility.md |
| **2027-07-01** | California: most SB 1119 child-safety duties, and first yearly reports under SB 243. Colorado: first yearly chatbot report due by this date | ai.md |
| 2027-07-01 | South Korea: certification becomes mandatory for companies above a size to be set | world-privacy.md |
| **2027-07-19** | HIPAA access in 15 calendar days, and the other 2026 Privacy Rule changes | hipaa.md |
| 2027-08-02 | EU AI Act: general models placed before 2025-08-02 must comply | ai.md |
| 2027-09-30 | OFAC yearly report of blocked property held on June 30, then every September 30 | contracts-export.md |
| 2027-10-01 | FedRAMP Rev5: last date before revocation for the collaborative monitoring rules | us-government.md |
| **2027-12-02** | EU AI Act: Annex III high-risk systems | ai.md |
| 2027-12-10 | Australia: Children's Online Privacy Code starts. Computed | world-privacy.md |
| **2027-12-11** | EU Cyber Resilience Act applies in full | eu-product.md |
| 2027-12-24 | EU: private services that must use strong user authentication accept the identity wallet, except micro and small firms. Computed | contracts-export.md |
| 2027-12-31 | California risk assessments due for processing that began before 2026 | us-privacy.md |
| 2028-01-01 | Vermont privacy law starts, health data rules included. California data broker audits start | us-privacy.md, us-health.md |
| 2028-01-01 | California provenance duties for camera makers (AB 853) | ai.md |
| 2028-01-18 | Last day for older HIPAA business associate contracts that were deemed compliant | hipaa.md |
| 2028-02-01 | FedRAMP Rev5: last date before revocation for the certification data sharing rules | us-government.md |
| 2028-02-29 | Yearly report of 2027 breaches under 500 people, to HHS and the FTC. Computed | hipaa.md, us-health.md |
| 2028-04-01 | California: first risk assessment submission, and first security audit report if 2026 revenue is over $100 million | us-privacy.md |
| **2028-04-26** | ADA Title II web rule, smaller governments and special districts | accessibility.md |
| **2028-05-10** | HHS Section 504 web rule, under 15 employees | accessibility.md |
| 2028-07-16 | Japan: latest start for the rest of the 2026 amendment. Computed; the real date is still to be set | world-privacy.md |
| 2028-08-02 | EU AI Act: high-risk AI inside regulated products | ai.md |
| 2028-10-31 | ISO/IEC 27701: certification bodies under one US accreditor must use the 2025 edition. Others may differ. The ISO/IEC 27001:2013 transition ended on 2025-10-31 | assurance.md |
| 2028-12-31 | Earliest end of existing FedRAMP Rev5 certifications | us-government.md |
| No date yet | EU exemption from most GDPR Article 30 records under 1,000 people: 20 days after publication. Signed 2026-12-16, not published by 2026-12-23, so not before mid-January 2027 | gdpr-uk.md |
| No date | Waiting for more rules: Part 2 list of disclosures (42 CFR 2.25), Canada's data mobility right, Singapore's portability duty | us-health.md, world-privacy.md |
| Suspended | CMMC Phase 2, since 2026-07-13. Phase 1 self-assessments remain | us-government.md |

## Not law: proposals

Never tell a customer that these apply.

| Proposal | Status | File |
| --- | --- | --- |
| HIPAA Security Rule update (MFA, encryption, yearly audit) | Proposed 2025-01-06. Agenda target July 2027, not a commitment | hipaa.md |
| Information blocking changes | Proposed 2025-12-29, not finalized | us-health.md |
| EU Digital Omnibus (GDPR and cookies, 96-hour breach notice, one entry point for incident reports) | Council position 2026-10-21. Parliament has no position yet | gdpr-uk.md, eu-product.md |
| NIS2 amendments | Proposed 2026-01-20. Parliament draft report 2026-09-22 | eu-product.md |
| California opt-out signal rules; data broker audit rules | Comments close 2027-01-20; 2027-01-06 | us-privacy.md |
| New York five-month delay of the AI companion law | Agreed, per an unofficial copy of a memo. No bill found | ai.md |
| Canada Bill C-36; Australia's second privacy reform | Second reading; exposure draft | world-privacy.md |
| FAR rule for controlled unclassified information (72 hours) | Comments closed 2026-07-23. No final rule found | us-government.md |
| ADA Title II and HHS Section 504 web rules, changes to their substance | Planned by both departments. No proposal text yet | accessibility.md |
| CIRCIA incident reporting (72 hours; 24 hours for a ransom payment) | Proposed 2024-04-04. CISA is still working on the final rule | None. See the link above |
| SOC 2 criteria for 2027 | Comments close 2027-01-15. Would cover engagements beginning on or after 2027-12-31 | assurance.md |
| NIST successor to the AI risk framework; FTC policy statement on AI | Comments close 2027-02-08; proposed July 2026 | ai.md |
| TCPA: shorter opt-out limit, two-way texting | Reply comments due 2026-12-28 | messages-renewals.md |
| FTC renewal and cancellation rule | Early notice only; comments closed 2026-04-13 | messages-renewals.md |
