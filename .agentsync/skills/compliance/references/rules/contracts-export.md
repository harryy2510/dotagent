# Contracts, sanctions and export controls

**Checked:** 2026-12-25 against the official texts below.

[Electronic signatures and click-through acceptance](#electronic-signatures-and-click-through-acceptance) · [Sanctions screening](#sanctions-screening) · [Export controls](#export-controls) · [Sales contracts and security questionnaires](#sales-contracts-and-security-questionnaires) · [Unconfirmed](#unconfirmed)

## Electronic signatures and click-through acceptance

### Does it apply?

Yes, if people accept terms, orders or data agreements on screen. These laws stop a contract being refused *solely* because it is electronic. They do not prove that the person saw the terms, agreed, or had authority.
- **US, ESIGN:** a signature is a sound, symbol or process tied to a record and adopted with intent to sign.
- **US, UETA:** a model act that states adopt in their own versions. Both sides must have agreed to deal electronically, which conduct can show. Its official comment treats clicking "I agree" as a signature. New York has its own statute, which gives electronic signatures the same effect as handwritten ones.
- **EU, eIDAS:** only a **qualified** signature equals a handwritten one. National contract rules still apply.

**Quickest way out:** handle excluded documents another way. ESIGN's main rule does not cover wills, family law, most of the Uniform Commercial Code, court papers, papers that must travel with dangerous goods, or notices of utility shutoff, home foreclosure or eviction, loss of health or life insurance, or dangerous product recalls. For qualified signatures, use a qualified provider.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Acceptance record: account, person, organization, exact text version and hash, time, action taken | Rebuild the exact text and screen wording of an old acceptance; its hash matches the stored one | 15 U.S.C. 7006(5); UETA 2(8), 9; eIDAS Art. 3(10) | Control 22 (consent record) |
| Clear act of agreement beside linked terms. We recommend an unticked box or a button that names the terms, and a statement that the signer may bind the organization | Submit without either: the server refuses | UETA 2(8) comment, 5(b); authority statement is our advice | Control 22 (consent record) |
| Terms the user can save and print. Under UETA, a record is not enforceable against a recipient whom the sender stops from saving or printing it | Download and print with a normal account | 15 U.S.C. 7001(e); UETA 8(a), (c) | Control 13 (export and exit) |
| Review and correct step before a person places an order | Change a wrong quantity before the final click | UETA 10(2) | Control 16 (change control) |
| Consumer e-delivery consent, **only when a law requires written information**: any paper option, right to withdraw with its conditions, consequences and fees, scope, how to withdraw and update contact details, how to get a paper copy later and its fee, hardware and software needs, and consent given in a way that shows the person can open the format. If those needs change and may lock the person out, tell them, offer withdrawal without a fee, and get consent again | Flow stops if any item is missing or the person has not opened a sample in the real format; withdrawal works; a format change asks again | 15 U.S.C. 7001(c)(1)(A) to (D) | Control 22 (consent record) |
| Published versions that cannot be edited in place (our way to keep records accurate; the laws require accuracy, not this method) | Try to change one: refused and logged | 15 U.S.C. 7001(d); UETA 12 | Control 5 (audit log) |

### Deadlines

ESIGN sets no retention period. We recommend the contract term plus the longest claim period counsel gives you.

### Evidence

Version history with hashes, sample acceptance records, a dated screenshot of the flow, and the rebuild test.

### Changing

**Adopted:** EU countries must offer a digital identity wallet that can make qualified signatures. By our count of the legal periods, the duty fell due on December 24, 2026; the Commission says countries are rolling wallets out throughout 2027. Private services that a law or contract requires to use strong user authentication must accept the wallet, when the user asks, by December 24, 2027 (Art. 5a(1), 5f(2)). Micro and small enterprises are exempt.

### Do not claim

"Legally binding everywhere", or "eIDAS compliant" without the level: simple, advanced or qualified.

### Sources

- ESIGN: [15 U.S.C. 7001](https://www.law.cornell.edu/uscode/text/15/7001), [7003](https://www.law.cornell.edu/uscode/text/15/7003), [7006](https://www.law.cornell.edu/uscode/text/15/7006)
- [UETA, with the final act and comments](https://www.uniformlaws.org/committees/community-home?CommunityKey=2c04b76c-2b7d-4399-977e-d5876ba7e034)
- [New York State Technology Law 304](https://www.nysenate.gov/legislation/laws/STT/304)
- [eIDAS, Regulation 910/2014](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02014R0910-20241018)
- [EU wallet page](https://digital-strategy.ec.europa.eu/en/policies/eudi-regulation)

## Sanctions screening

### Does it apply?

- **Who, US (OFAC):** citizens and permanent residents anywhere, anyone in the US, and US companies with their foreign branches. Some programs reach foreign subsidiaries. Others must not cause a US person to break the rules.
- **Places under broad US sanctions** (OFAC answer updated October 26, 2026): Cuba, Iran, North Korea, and the Crimea, so-called Donetsk and so-called Luhansk regions of Ukraine. **Not Syria**, though some persons stay listed.
- **Persons:** the SDN List, plus any entity owned 50 percent or more, directly or indirectly and added together, by blocked persons, even when no list names it. The governments of Cuba, Iran, North Korea and Venezuela, and most Cuban nationals, are blocked too, listed or not.
- **Russia, US:** no cloud delivery or IT support of enterprise management or design and manufacturing software (such as ERP, CRM, BI, project management, CAD), and no IT consultancy or design, to persons in Russia. Exclusions apply.
- **Russia, EU:** similar software, IT consultancy, AI model or platform access, high-performance computing and managed security services are banned for the Russian government and entities established in Russia.
- **EU and UK lists:** EU rules bind EU nationals, EU companies and business done in the EU. EU freezes also bar making funds or economic resources available to listed persons. For the UK, use only the UK Sanctions List; the OFSI Consolidated List closed on January 28, 2026.

**Quickest way out:** none for a US person. Some general licenses help, such as 31 CFR 560.540 (communication, Iran). OFAC suspended several other Iran licenses in August and September 2026, so read the current text first.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Place check at sign-up, login and payment, using the **real client IP**, billing country and stated address | Simulate each blocked place through the production path on web, mobile and API; repeat after each network or proxy change | OFAC framework (internal controls, testing) | Control 7 (monitoring) |
| Name and ownership check of customers, owners and payers, at onboarding and whenever a list changes | Add a test name to a list copy: new and existing accounts are held. Two blocked owners at 25 percent each: held. A company half owned by a company that a blocked person half owns: held | OFAC FAQ 91, 401 | Control 20 (vendor register), extended to customers |
| Hold for human review, not automatic refund: blocked property must be frozen | A match cannot trigger a refund or deletion, and opens a report task due in 10 business days | OFAC FAQ 9; 31 CFR 501.603 | Control 2 (least privilege) |
| Russia rule by software type and customer location | Covered product sold to a Russian company: refused | E.O. 14071 determination; Reg. 833/2014 Art. 5n | Control 16 (change control) |
| Alarm when the list feed, IP service or daily report goes silent | Stop the feed: alert within one day (our target) | March 2026 release | Control 7 (monitoring) |
| Deletion exception for sanctions records | Erasure keeps only the required record, with the reason | 31 CFR 501.601 | Control 12 (deletion) |

### Deadlines

- **10 business days:** report blocked property and most later transfers or unblocking of it (31 CFR 501.603).
  The same limit applies to rejected prohibited transactions (501.604(c)).
- **September 30:** yearly report of blocked property held on June 30 (501.603).
- **10 years:** keep records of covered transactions; for blocked property, 10 years after unblocking (501.601).
- **Two weeks, EU:** report frozen assets to your national authority after you learn of them (Reg. 269/2014 Art. 8(1)).

### Evidence

Written risk assessment, list version and time of each check, match decisions with reviewer, test runs, filed reports. A US enforcement release of March 17, 2026 shows why the tests matter. One IP check read the company's own server address, another stayed off after an update, and an alert subscription lapsed. The case settled for $1,110,661.

### Do not claim

"OFAC certified" (it issues no such certificate) or "we block all sanctioned users". Say what you check, and when.

### Sources

- [OFAC FAQ 401, 50 percent rule](https://ofac.treasury.gov/faqs/401)
- [OFAC basics, FAQ 9, 10, 11, 91 and 469](https://ofac.treasury.gov/faqs/topic/1501)
- [OFAC Syria page](https://ofac.treasury.gov/sanctions-programs-and-country-information/paarss)
- [OFAC framework](https://ofac.treasury.gov/system/files/126/framework_ofac_cc.pdf)
- [OFAC release, March 17, 2026](https://ofac.treasury.gov/media/935351/download?inline=)
- Russia software ban, US: [determination](https://ofac.treasury.gov/system/files/2024-06/determination_06122024_eo14071.pdf), [FAQ 1186](https://ofac.treasury.gov/faqs/1186), [General License 25G](https://ofac.treasury.gov/system/files/2024-10/russia_gl25g.pdf)
- OFAC rules: [31 CFR part 501](https://www.ecfr.gov/current/title-31/part-501), [560.540](https://www.ecfr.gov/current/title-31/section-560.540)
- Suspended Iran licenses: [August 2026](https://www.federalregister.gov/d/2026-17426), [September 2026](https://www.federalregister.gov/d/2026-18461)
- [EU 833/2014](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02014R0833-20261127)
- [EU 269/2014](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02014R0269-20261116)
- [UK list change](https://www.gov.uk/guidance/moving-to-a-single-list-for-uk-sanctions-designations-28-january-2026)

## Export controls

### Does it apply?

| You do this | Position under the US Export Administration Regulations (EAR) |
| --- | --- |
| Users only run software on your servers | BIS said in 2014 that this is not an export of software. Technology sent to users can still be one. Sanctions still apply |
| Users download an app, agent, command-line tool or SDK | Sending software abroad is an export. For controlled encryption software, offering a download that people abroad can reach counts |
| You publish encryption source code openly | Not subject to the EAR. Notify BIS and NSA by email only for **non-standard** cryptography |
| You share controlled source code or technology with a foreign person in the US | A "deemed export" |
| You export from the EU | EU rule, not EAR: Regulation (EU) 2021/821 requires authorization for listed dual-use items, including listed software made available electronically outside the EU |

**Quickest way out:** keep software on the server, or publish the source with standard cryptography. If not, classify.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Classification note per download: cryptography, ECCN (control list number), reason, date, owner. Mass-market software is usually 5D992 after self-classification; other ordinary encryption is 5D002 under License Exception ENC | Release is blocked when a download has no note | 15 CFR 740.17(b)(1), 742.15 | Control 17 (secure development) |
| Stop step for crypto libraries and toolkits that are not mass-market, non-standard cryptography, network infrastructure, penetration or forensic tools. These need a BIS classification request, often with a 30-day wait | Adding one of these opens a review | 15 CFR 740.17(b)(2), (b)(3), (d) | Control 21 (risk register) |
| Download block for Cuba, Iran, North Korea, and the Crimea, so-called Donetsk and so-called Luhansk regions, unless an authorization or exclusion is recorded. Same for Russia and Belarus when the software has an ECCN (5D992 included) or is business or design software such as ERP, CRM or CAD | Request from each place: refused | 15 CFR 740.17; 746.2, 746.4, 746.6, 746.7, 746.8(a)(1), (a)(8) | Control 7 (monitoring) |
| Entity List check before exporting anything subject to the EAR | Test name: held | 15 CFR 744.11(a) | Control 20 (vendor register), extended to customers |

### Deadlines

- **February 1:** self-classification report (CSV, to BIS and NSA) for (b)(1) items exported the year before that are **not** mass-market, plus mass-market components and their "executable software" (15 CFR 740.17(e)(3)). Finished mass-market apps have needed no report since March 29, 2021. List each product once. If nothing changed, email to say so. Not needed for items BIS classified, or with no exports.
- **February 1 and August 1:** sales reports for (b)(2) and (b)(3)(iii) items (15 CFR 740.17(e)(1)). Free, anonymous downloads are among the exclusions.
- **Five years:** keep EAR records, counted from the latest event such as the export or a known reexport (15 CFR 762.6), and EU export records, counted from the end of the calendar year of export (Reg. 2021/821 Art. 27(3)).

### Evidence

Classification notes, BIS rulings, sent reports with receipts, download logs by country, screening results.

### Changing

- **In force since November 19, 2026, comments open to January 19, 2027:** exporting advanced AI chips needs a license if you know a data center will give over 12,000,000 "aggregate TPP" of compute to companies based in, or with a parent in, Macau or Country Group D:5. Data centers already above it on that date need BIS approval by February 17, 2027. Access only for a commercial recommender system is exempt if you file the required information (15 CFR 744.24). The same rule requires a license to send these chips to Brazil, Indonesia, Malaysia, Singapore or Thailand, with an exception for companies with a US headquarters or parent if reports are filed (15 CFR 742.6(a)(6)(iii)).
- **Adopted, but paused until January 10, 2027:** extending the Entity List to foreign companies owned 50 percent or more by listed ones. It applies again after that unless BIS extends the pause. The paused text already shows in 15 CFR 744.11(a)(1). We recommend building the ownership check now.

### Do not claim

"No export rules apply because we are SaaS", or "BIS approved" for a self-classified product.

### Sources

- EAR: [15 CFR part 734](https://www.ecfr.gov/current/title-15/part-734), [740.17](https://www.ecfr.gov/current/title-15/section-740.17), [742.15](https://www.ecfr.gov/current/title-15/section-742.15), [744.11](https://www.ecfr.gov/current/title-15/section-744.11), [744.24](https://www.ecfr.gov/current/title-15/section-744.24), [part 746](https://www.ecfr.gov/current/title-15/part-746), [762.6](https://www.ecfr.gov/current/title-15/section-762.6)
- [2021 rule that cut encryption reports](https://www.federalregister.gov/d/2021-05481)
- BIS encryption pages: [mass market](https://www.bis.gov/learn-support/encryption-controls/mass-market), [yearly report](https://www.bis.gov/learn-support/encryption-controls/annual-self-classification)
- [BIS 2014 cloud opinion](https://www.bis.gov/media/documents/cloud-based-storefronts-redacted.pdf)
- AI chips: [rule](https://www.federalregister.gov/d/2026-23529), [BIS FAQ](https://www.bis.gov/media/documents/faq-12.1.2026.pdf)
- [Entity List pause](https://www.federalregister.gov/d/2026-22793)
- [EU 2021/821](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02021R0821-20260921)

## Sales contracts and security questionnaires

### Does it apply?

These duties come from a signature, not from a law that covers everyone. Regulated customers pass their own rules down by contract; the other rule files cover those laws. The "Build" rows below are our advice, not legal duties.
- **Not covered by this skill yet:** New York DFS 23 NYCRR 500, CJIS, and state student-privacy laws. If a customer names one, read the official text and ask counsel.
- **CAIQ v4.1:** Cloud Security Alliance yes or no questions. Only the STAR Level 1 version can go in its registry.
- **SIG:** licensed Shared Assessments questions, updated yearly. Lite is basic; Core is for sensitive data.

**Quickest way out:** offer a standard security exhibit and one completed questionnaire. Decline terms you cannot run.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Register of special terms: customer, clause, duty, limit, owner, end date | Pick a signed contract: every special term is there | Contract | Control 21 (risk register) |
| Answer library: owner, proof link and review date per answer | An answer with expired proof cannot be sent | Questionnaire | Control 16 (change control) |
| Shortest signed breach notice limit feeds the incident plan | Drill meets it | Security exhibit | Control 19 (incident process) |
| Data location promise covers backups, logs, support access and vendors; new vendors wait for the notice period | Compare real storage and access places with the promise | Residency and subprocessor clauses | Control 20 (vendor register) |
| Exit: export, deletion and written confirmation | Close a test account and time each step | Termination clause | Control 13 (export and exit) |
| Uptime and recovery promises match measured results | Compare the last restore test with signed targets | Service levels | Control 14 (backup and restore test) |

### Evidence

Signed contracts, the register, sent questionnaires with date and version, and the proof behind each answer.

### Do not claim

"Yes" for a planned control (say "No, planned for [date]"), or "CSA certified" for a Level 1 self-assessment.

### Sources

- CSA: [matrix and CAIQ](https://cloudsecurityalliance.org/artifacts/cloud-controls-matrix-v4-1), [STAR Level 1](https://cloudsecurityalliance.org/artifacts/star-level-1-security-questionnaire-caiq-v4-1)
- [SIG](https://sharedassessments.org/about-sig/)

## Unconfirmed

- **UETA state count:** the official map did not load. Check the state's own law.
- **EU signatures:** no official page we found states the exact wallet days. We counted 24 and 36 months from December 24, 2024, when the first implementing rules ([2024/2979](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R2979), [2024/2981](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R2981)) took effect. We also found no published result of the review of advanced signature standards due May 21, 2026.
- **Refused sign-ups:** the "rejected transaction" rule names sales of goods or services, not sign-ups. Ask counsel.
- **Code sent to a browser:** the 2014 BIS opinion covers use without a download, so it may not settle this.
- **US Russia software ban:** OFAC still lists the 2024 determination. General License 25G covers internet communication services, with exclusions; we did not read License 6D (farm and medical). Check both before you rely on one.
- **BIS mass-market page:** it still says mass-market toolkits need a BIS request and implies a yearly report for all self-classified items. That conflicts with the current 15 CFR 740.17, which we followed.
