# US privacy

**Checked:** 2026-12-25 against the official texts below.

Contents:
- [California CCPA and its regulations](#california-ccpa-and-its-regulations)
- [California Delete Act and DROP](#california-delete-act-and-drop)
- [Other state privacy laws](#other-state-privacy-laws)
- [State breach notice](#state-breach-notice)
- [COPPA and children](#coppa-and-children)
- [Unconfirmed](#unconfirmed)

## California CCPA and its regulations

### Does it apply?

You are for-profit, you do business in California, you decide why data is processed, and you meet **one** of
these:
- **Revenue:** over $26,625,000 last year. From 2027-01-01 the figure is **$28,488,750**.
- **Volume:** you **buy, sell or share** data of 100,000 or more consumers or households a year.
- **Share of revenue:** 50% or more comes from selling or sharing data.

"Sharing" means giving data to a third party for cross-context behavioral advertising, even for free. A normal
ad pixel qualifies. The law also protects employees, job applicants and business contacts.

**Quickest way out:** none of the three is met, and no parent or subsidiary with common branding that shares
data with you meets them. Holding 100,000 records without selling or sharing does not meet the volume test.

**Fine per violation:** $2,663, or $7,988 if intentional or involving under-16s. From 2027-01-01: $2,849 and
$8,547. **Private claim per person per breach:** $107 to $799. From 2027-01-01: $114 to $855.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Global Privacy Control (GPC) as an opt-out of sale and sharing | Send `Sec-GPC: 1`: no tag that sells or shares data fires | CCPA regs § 7025(b), (c)(1) | Control 23 (page and script integrity) |
| The signal covers the browser, linked pseudonymous profiles and, if the person is known, the account | Sign in on device A with GPC: device B stops too | § 7025(c)(1) | Control 22 (consent and notice record) |
| Show whether the signal was processed (mandatory since 2026-01-01), with no identity check. For a known person the opt-out stays when the signal disappears, with no new prompt for 12 months | The site shows the opt-out status, for example "Opt-Out Request Honored", also when signed out; sign in and remove GPC: still opted out, no prompt | §§ 7025(c)(2), (5), (6), 7026(k) | Control 22 (consent and notice record) |
| Delete in all live systems and pass it to vendors. Backups may wait until restored or used | The seeded person is gone; vendor answers are logged; a restore re-applies deletions | § 7022(b) to (d) | Control 12 (deletion), Control 14 (backup and restore test) |
| From 2027-01-01, also delete data obtained from third parties. Keep a suppression entry for that use only | Enrichment data is removed; re-import is blocked | Civ. Code 1798.105(a), (c)(2) | Control 12 (deletion) |
| From 2027-01-01, an online-only business with a direct relationship offers an email address **and** an online form or portal for requests. Others: two or more methods, including a toll-free number | A request sent each way reaches the log | Civ. Code 1798.130(a)(1) | Control 13 (export and exit) |
| Retention period per category, or the criteria that set it, in the notice at collection | The notice matches the schedule in code | Civ. Code 1798.100(a)(3) | Control 11 (retention) |
| Opt-in before selling or sharing data of a known 13 to 15 year old; under 13 a parent opts in | An age flag blocks ad tags | Civ. Code 1798.120(c) | Control 22 (consent and notice record) |
| Service provider terms with each vendor (without them the disclosure can be a sale). Tell third parties that got the data between the opt-out request and your compliance | No vendor row lacks a contract; one outbound notice per such recipient | §§ 7051, 7026(f)(2) | Control 20 (vendor register) |
| From 2027-01-01, automated decision-making technology (ADMT) in significant decisions: pre-use notice, opt-out (or appeal to a human who can change the result; narrow exceptions for hiring and work allocation), access to logic | One flow per decision type; override works | §§ 7001(e)(1), 7200, 7220 to 7222 | Control 24 (AI register and safeguards) |

A **significant decision** gives or denies financial or lending services, housing, education, employment or
pay, or healthcare. Advertising is excluded. A tool with real human involvement is not ADMT (§ 7001(e),
(ddd)).

### Deadlines

| Duty | Time |
| --- | --- |
| Know, delete, correct, ADMT access and appeal | Confirm in **10 business days**; answer in **45 calendar days**, up to 90 with notice. Identity checks do not stop the clock |
| Opt-out of sale or sharing, limit, and ADMT opt-out | As soon as feasible, at most **15 business days** |
| Risk assessment | **Before** a new activity starts (§ 7150). By **2027-12-31** for activity that began before 2026 |
| Risk assessment update, and handover | Every 3 years and within 45 calendar days of a material change. To the regulator within 30 calendar days of a request (§ 7157(e)) |

**Risk assessment** applies if you sell or share data, process sensitive data (narrow HR exception), use ADMT
for a significant decision, infer traits from watching workers, students or applicants or from presence in a
sensitive location, or train such systems or identity or face recognition. **Cybersecurity audit** (§ 7120)
applies only if you meet the 50% test, **or** revenue is over the threshold **and** you process data of
250,000 or more consumers or households, or sensitive data of 50,000 or more.

### Evidence

- Network captures with GPC on, the request log (kept 24 months, § 7101), and vendor contracts with the
  required terms.
- Risk assessments, kept as long as the processing continues or 5 years, whichever is later (§ 7155(c)), and a
  statement signed by an executive under penalty of perjury (§ 7157(b), (c)).

### Changing

| Date | What |
| --- | --- |
| 2027-01-01 | New amounts above; ADMT rules apply; wider deletion; online request form; browsers must offer an opt-out signal |
| 2028-04-01 | First risk assessment summary and attestation, for 2026 and 2027; then every April 1 |
| 2028 to 2030, April 1 | First audit report: 2028 if 2026 revenue is over $100M; 2029 if 2027 revenue is $50M to $100M; 2030 if 2028 revenue is under $50M |

**Proposed only:** opt-out signal regulations (comments until 2027-01-20). They would require honoring the
signal **before** tracking loads. We recommend building that now.

### Do not claim

- False: "We have 100,000 California users, so CCPA applies." Honest: "We meet none of the three tests,
  checked [date]."
- False: "A cookie banner satisfies US law." Honest: "We honor Global Privacy Control even if the banner is
  ignored."
- False: "We are B2B, so CCPA does not apply." Honest: "Business contacts and staff have CCPA rights."
- False, with an ad pixel: "We never sell or share data." Honest: "We share data for advertising. You can opt
  out here."

### Sources

- Amounts: https://cppa.ca.gov/regulations/cpi_adjustment.html and statute from 2027-01-01: https://cppa.ca.gov/regulations/pdf/20270101_ccpa_statute.pdf
- Wider deletion and online request form (SB 923): https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB923
- Regulations: https://cppa.ca.gov/regulations/pdf/ccpa_regs_coic.pdf and signal rulemaking: https://cppa.ca.gov/regulations/oops.html and settlement of 2026-02-11 ($2.75M) on opt-outs that must reach every device and service of an account: https://oag.ca.gov/news/press-releases/california-wont-let-it-go-attorney-general-bonta-announces-275-million

## California Delete Act and DROP

### Does it apply?

Yes, if you knowingly collect **and sell** data of consumers with whom you have **no direct relationship**.
DROP is the state's deletion list for data brokers.

**Quickest way out:** you sell nothing, or you sell only data that people gave you directly while using your
service. Data about your own users that came from elsewhere still counts (DROP regs § 7601(d)).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Fetch the list, hash your own normalized records with the supplied algorithm, delete matches, report each result, tell vendors, and sell no new data about the person | A test record is gone; its status is reported; vendor answers are logged; re-import is blocked | DROP regs §§ 7613, 7614 | Control 12 (deletion), Control 20 (vendor register) |

### Deadlines

- Register by **January 31** after each year in which you met the definition. Fine: $200 per day unregistered.
- Process the list every **45 days** through 2026-12-31 and every **30 days** from 2027-01-01.
- The DROP regulation effective 2027-01-01 still says 45 (§ 7612(a)). The statute ranks higher. **Build 30.**
  Fine: $200 per request per day not deleted (Civ. Code 1798.99.82).

### Evidence

- Registration, a log of each list run, match counts and vendor confirmations.

### Changing

- **Adopted:** independent audits every three years from 2028-01-01. **Proposed only:** the audit regulations.

### Sources

- Statute from 2027-01-01: https://cppa.ca.gov/regulations/pdf/data_broker_reg_delete_act_statute_eff_20270101.pdf and DROP regulations: https://cppa.ca.gov/regulations/pdf/data_broker_drop_reg_eff_20270101.pdf and audit rulemaking: https://cppa.ca.gov/regulations/drop_audits.html

## Other state privacy laws

### Does it apply?

No comprehensive federal privacy law was found in force. Count residents of each state per year. The
definitions of "consumer" that were read leave out business contacts and employees.

- **(p)** = data used only to complete a payment is not counted. **25,000 + 50%** = 25,000 residents **and**
  over 50% of revenue from sale; other pairs read the same way. "Sale" usually includes any valuable
  consideration. In IA, IN, KY, OK, TN, UT and VA only money counts.
- **Signal: Yes** = a browser signal such as GPC must be honored. **Agent** = you must honor an opt-out sent
  by technology acting for the person, with exceptions. **No** = no such duty found in the text read.
- **†** = no official page with the start date could be opened.

| State | Start | Applies at | Signal |
| --- | --- | --- | --- |
| Virginia | 2023-01-01 | 100,000; or 25,000 + 50% | No |
| Colorado | 2023-07-01 | 100,000; or 25,000 and any revenue or discount from sale. **Any** biometric data, for that data only | **Yes** |
| Connecticut | 2023-07-01 | Since 2026-07-01: **35,000** (p); or **any** sensitive data (p); or **any** data offered for sale | **Yes** |
| Utah | 2023-12-31 | Revenue of $25M or more **and** (100,000; or 25,000 + 50%). From 2027-01-01 also vehicle makers, no count | No |
| Florida | 2024-07-01 | Over $1B global revenue **and** an ad sales, smart speaker or app store test. **Any for-profit business** needs consent and a notice to sell sensitive data | No |
| Texas | 2024-07-01 | **No count.** SBA small businesses are out, but need consent to sell sensitive data | **Agent** |
| Oregon | 2024-07-01 | 100,000 (p); or 25,000 and 25% or more. Vehicle makers: no count | **Yes** |
| Montana | 2024-10-01 † | **25,000** (p); or 15,000 + 25%. Three sections have no count | **Yes** |
| Iowa | 2025-01-01 | 100,000; or 25,000 + 50% | No |
| Delaware | 2025-01-01 | 35,000 (p); or 10,000 + 20%. **From 2027-01-01: 10,000 (p); or 5,000 + 20%**, and third parties that acquire data from a controller | **Yes** |
| Nebraska | 2025-01-01 | **No count.** SBA small businesses are out, except for a sensitive data rule (87-1118) | **Agent** |
| New Hampshire | 2025-01-01 | 35,000 (p); or 10,000 + 25% | **Yes** |
| New Jersey | 2025-01-15 | 100,000 (p); or 25,000 and any revenue or discount from sale. **The ban on selling sensitive data has no count** | **Yes** |
| Tennessee | 2025-07-01 | Revenue over $25M **and** (175,000; or 25,000 + 50%) | No |
| Minnesota | 2025-07-31 | 100,000 (p); or 25,000 + 25%. SBA small businesses only need consent to sell sensitive data | **Yes** |
| Maryland | 2025-10-01 | 35,000 (p); or 10,000 + 20% | Link **or** signal; **Agent** |
| Indiana | 2026-01-01 | 100,000; or 25,000 + 50% | No |
| Kentucky | 2026-01-01 | 100,000; or 25,000 + 50% | No |
| Rhode Island | 2026-01-01 | 35,000 (p); or 10,000 + 20%. The website notice rule has no count | No |
| **Oklahoma** | **2027-01-01** | 100,000; or 25,000 + 50% | No |
| **Louisiana** | **2027-01-01** | **Any one:** revenue over $25M; 75,000 consumers, households or devices; 50% or more from selling | **Agent** |
| **Alabama** | **2027-05-01** | **Over 25,000** (p); or over 25% from sale at any count. **Out:** businesses under 500 employees that sell no personal data | Unclear |
| **Vermont** | **2028-01-01** | 35,000 (p); or sensitive data of 3,000 (p); or data of 3,000 offered for sale | **Yes** |

**Quickest way out:** under the lowest count in every state, no sale of data, and no sensitive data. Then
check the rules with no count. Texas and Nebraska: you must be a small business under the federal SBA
definition. Also Montana's three sections and the Rhode Island website notice.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Opt-out of sale, targeted ads and significant profiling. We recommend honoring GPC for **every** US visitor | Each switch stops its own processing; `Sec-GPC: 1` from any state stops ad and sale tags | State laws; Signal column | Control 22 (consent and notice record) |
| Access, correction, deletion and portable export, with an appeal path | A refusal shows how to appeal | State laws | Control 13 (export and exit) |
| Opt-in for sensitive data (most states). Maryland: only when strictly necessary for the product requested | No sensitive field is stored without a record | State laws | Control 10 (data inventory and classes) |
| **Block every sale** of sensitive data in Maryland and New Jersey; consent does not help. Delaware, from 2027-01-01: only if strictly necessary for the product requested, with notice, consent and a record kept 5 years. Block sale of precise location in Connecticut, Virginia, and Oregon (within 1,750 feet) | A sale job rejects these rows | Md. Com. Law 14-4707; NJ P.L. 2026, c. 25; 6 Del. C. 12D-106(a)(12); state laws | Control 10 (data inventory and classes) |
| No sale or targeted ads for under-18s (Connecticut if known; Maryland also if you should have known; Vermont from 2028). No sale, ads or profiling for known under-16s (Oregon). No sale of a child's data (New Hampshire, from 2027-01-01) | An age flag blocks tags | State laws | Control 22 (consent and notice record) |
| Data inventory, and a way to question a profiling result (Minnesota) | Inventory is complete; the request path works | Minn. Stat. 325M.14, 325M.16 | Control 10 (data inventory and classes) |

### Deadlines

- Requests: usually 45 days plus 45; Iowa 90. Appeals: usually 60; Minnesota and New Jersey 45.
- Withdrawn consent: 15 days in CT, DE, MN, NH, NJ, OR and RI; 30 in MD; 45 in MT.
- Connecticut: brokers may sell only if registered from 2027-01-01; profiling assessments cover activities
  created from 2026-08-01.

### Evidence

- Resident counts per state with the date, so that "does not apply" can be shown.
- Processor contracts, the appeal log, and assessments for ads, sale, sensitive data and risky profiling.

### Changing

- **Adopted:** the rows with a 2027 or 2028 date, and Utah's extension to vehicle makers.
- **New Jersey, since 2026-06-30:** selling, offering or licensing sensitive data costs **$50,000 per
  record**, at any company size. Brokers must register every year, and so must firms that sell their own
  users' data to brokers. The state registry itself starts 270 days after 2026-06-30.

### Do not claim

- False: "Users agreed, so we can sell sensitive data." Honest: "We do not sell sensitive data."
- False: "We are too small for state laws." Honest: "We are below the counts in [states], checked [date]."

### Sources

- [AL](https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/HB351-enr.pdf), [CO](https://coag.gov/resources/colorado-privacy-act/) and [biometric act](https://leg.colorado.gov/bill_files/42280/download), [CT](https://portal.ct.gov/ag/sections/privacy/the-connecticut-data-privacy-act), [2025 act](https://www.cga.ct.gov/2025/ACT/PA/PDF/2025PA-00113-R00SB-01295-PA.PDF) and [broker act](https://www.cga.ct.gov/2026/act/pa/pdf/2026PA-00064-R00SB-00004-PA.pdf)
- [DE](https://delcode.delaware.gov/title6/c012d/index.html) and [start](https://attorneygeneral.delaware.gov/fraud/personal-data-privacy-portal/business/), [FL](https://www.flsenate.gov/Laws/Statutes/2026/501.702), [sensitive data](https://www.flsenate.gov/Laws/Statutes/2026/501.715) and [start](https://laws.flrules.org/files/Ch_2023-201.pdf), [IN](https://iga.in.gov/laws/2026/ic/titles/24#24-15)
- [IA](https://www.legis.iowa.gov/docs/code/715D.pdf) and [start](https://www.legis.iowa.gov/docs/publications/LGE/90/SF262.pdf), [KY](https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=56648) and [controller duties](https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=55839), [LA](https://www.legis.la.gov/legis/ViewDocument.aspx?d=1480202), [MD scope](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcl&section=14-4702&enactments=false), [duties](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcl&section=14-4707&enactments=false) and [start](https://mgaleg.maryland.gov/2024RS/Chapters_noln/CH_455_sb0541e.pdf)
- [MN](https://www.revisor.mn.gov/statutes/cite/325M/full) and [start](https://www.revisor.mn.gov/laws/2024/0/Session+Law/Chapter/121/), [MT](https://mca.legmt.gov/bills/mca/title_0300/chapter_0140/part_0280/section_0030/0300-0140-0280-0030.html) and [signal](https://mca.legmt.gov/bills/mca/title_0300/chapter_0140/part_0280/section_0090/0300-0140-0280-0090.html), [NE](https://nebraskalegislature.gov/laws/statutes.php?statute=87-1103) and [start](https://protectthegoodlife.nebraska.gov/data-privacy-homepage), [NH](https://gc.nh.gov/rsa/html/LII/507-H/507-H-mrg.htm)
- [NJ](https://pub.njleg.gov/Bills/2022/PL23/266_.HTM) and [2026 act](https://pub.njleg.gov/Bills/2026/PL26/25_.HTM), [OK](http://webserver1.lsb.state.ok.us/cf_pdf/2025-26%20ENR/SB/SB546%20ENR.PDF), [OR](https://www.oregonlegislature.gov/bills_laws/ors/ors646A.html) and [questions](https://www.doj.state.or.us/consumer-protection/for-businesses/privacy-law-faqs-for-businesses/), [RI](https://webserver.rilegislature.gov/Statutes/TITLE6/6-48.1/INDEX.htm)
- [TN](https://publications.tnsosfiles.com/acts/113/pub/pc0408.pdf), [TX](https://statutes.capitol.texas.gov/Docs/BC/htm/BC.541.htm), [UT](https://le.utah.gov/xcode/Title13/Chapter61/13-61-S102.html), [from 2027](https://le.utah.gov/xcode/Title13/Chapter61/C13-61-S102_2026050620270101.html) and [start](https://le.utah.gov/~2022/bills/static/SB0227.html), [VT](https://legislature.vermont.gov/Documents/2026/Docs/ACTS/ACT145/ACT145%20As%20Enacted.pdf)
- [VA](https://law.lis.virginia.gov/vacode/59.1-576/), [location ban](https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-578/) and [start](https://www.oag.state.va.us/consumer-protection/files/tips-and-info/Virginia-Consumer-Data-Protection-Act-Summary-2-2-23.pdf)

## State breach notice

### Does it apply?

All states, the District of Columbia, Puerto Rico and the Virgin Islands have a breach law. The six below have
no company size test. What counts is where the **person** lives, and the data type, such as a name with a
Social Security number.

**Quickest way out:** no listed data type was exposed, or it was encrypted and the key is safe. The lists
differ by state.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Count affected people by state and data type. Store both first awareness and the time you determined a breach | A drill produces the counts; both times are required fields | Table below | Control 19 (incident process) |
| Notice template with California's title and five headings. Never email it to a mailbox you provide whose login was exposed | Template review; drill uses another channel | Civ. Code 1798.82(d), (j)(5); RCW 19.255.010(4) | Control 19 (incident process) |

### Deadlines

| State | To people | To the state | If you hold data for others |
| --- | --- | --- | --- |
| California | 30 calendar days from discovery | Sample within 15 calendar days of notifying people, over 500 residents | Immediately |
| Colorado | 30 days from determination | 30 days, 500 or more | As fast as possible, without unreasonable delay |
| Florida | 30 days from determination or reason to believe | 30 days, 500 or more | **10 days** |
| New York | 30 days from discovery | Attorney General, Department of State and State Police (and Financial Services if it regulates you), for **any** number | Immediately, at most 30 days |
| Texas | 60 days from determination | 30 days, 250 or more | Immediately |
| Washington | 30 calendar days from discovery | 30 days, over 500 | Immediately |

All six allow a delay for law enforcement. California, Colorado, Texas and Washington also allow time to
determine the scope and restore the system. We recommend one internal limit: 30 days from **awareness**.

### Evidence

- Timeline, counts per state, copies of notices, and the encryption state of the data.
- Written decisions **not** to notify. Florida and New York require them to be kept for 5 years. Florida also
  wants a copy within 30 days, and New York within 10 days if over 500 residents are affected.
- New York, HIPAA covered entities: the notice to the Attorney General, due 5 business days after telling HHS
  (GBL 899-aa(9)).

### Do not claim

- False: "We have 60 days." Honest: "We notify within 30 days, or sooner where the law requires."

### Sources

- All states: https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business and CA: https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1798.82.
- CO: https://coag.gov/resources/data-protection-laws/ and processor rule: https://leg.colorado.gov/bill_files/109701/download and FL: https://www.flsenate.gov/Laws/Statutes/2026/501.171 and NY: https://www.nysenate.gov/legislation/laws/GBS/899-AA and TX: https://statutes.capitol.texas.gov/Docs/BC/htm/BC.521.htm and WA: https://app.leg.wa.gov/RCW/default.aspx?cite=19.255.010

## COPPA and children

### Does it apply?

Yes, if you run a commercial online service directed to children under 13, or you have **actual knowledge**
that a user is under 13, or that you collect data directly from users of another service directed to children.
Most nonprofits are outside. All amended duties for operators bind now; the compliance date was 2026-04-22.

**Quickest way out:** the service is not directed to children, and sign-up, support and age signals give you
no actual knowledge. Terms that say "13+" do not decide it.

### Build

| What to build | Test that proves it | Citation (16 CFR) | Control |
| --- | --- | --- | --- |
| Only if children are not the main audience: a neutral age question, with no default age and no hint, before collecting anything else. A service aimed mainly at children treats every visitor as a child | UI review; no data is stored before the answer | 312.2 | Control 22 (consent and notice record) |
| Verified parental consent **before** collection, and a **separate** consent for disclosure to third parties unless integral. New methods: text message plus a further step (no disclosure), or ID matched to a face image by trained staff, both then deleted | Nothing is collected before consent; two consent records | 312.5(a), (b) | Control 22 (consent and notice record) |
| Voiceprints, face templates, gait and government identifiers treated as personal information | Fields are classed as child data | 312.2 | Control 10 (data inventory and classes) |
| Written security program: named owner, yearly risk assessment, tests, yearly review | Dated program and test results | 312.8 | Control 21 (risk register) |
| Written vendor assurances **before** they get the data. The notice names third-party recipients and their categories | Data flow is blocked without one; the notice matches real outbound hosts | 312.4(d), 312.8(c) | Control 20 (vendor register) |
| Written retention policy in the online notice, never indefinite | The policy page and the job agree | 312.10 | Control 11 (retention) |

### Evidence

- Consent records, the security program with test results, the retention policy and vendor assurances.

### Changing

- **Enforcement policy, not a rule** (FTC, 2026-02-25): no action for collecting data without parental consent
  only to check age, on general or mixed audience services. Conditions: no other use, prompt deletion, written
  assurances from recipients, clear notice, reasonable security, and a method likely to be accurate. The FTC
  plans to review the rule.

### Do not claim

- False: "Our terms say 13+, so COPPA does not apply." Honest: "The service is not directed to children."

### Sources

- Rule: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-312 and amendment: https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule
- Age check policy: https://www.ftc.gov/news-events/news/press-releases/2026/02/ftc-issues-coppa-policy-statement-incentivize-use-age-verification-technologies-protect-children

## Unconfirmed

- Montana's start date (†). The current code and the state's page do not give it, and the 2023 act could not
  be opened.
- Alabama's signal duty. Section 6(b) asks only for a link or contact details, but Section 6(c) says you must
  comply with a signal "sent in accordance with this section". We recommend honoring it.
- Breach laws of the other states and territories. Only the six in the table were opened.
