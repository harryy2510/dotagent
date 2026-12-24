# World privacy

**Checked:** 2026-12-25 against the official texts below.

Contents:

- [Canada: PIPEDA](#canada-pipeda)
- [Quebec: Law 25](#quebec-law-25)
- [Brazil: LGPD](#brazil-lgpd)
- [India: DPDP Act and Rules](#india-dpdp-act-and-rules)
- [Australia: Privacy Act](#australia-privacy-act)
- [Japan, China, Singapore and South Korea](#japan-china-singapore-and-south-korea)
- [Unconfirmed](#unconfirmed)

"Must" marks a legal duty. "We recommend" marks our own advice.

## Canada: PIPEDA

### Does it apply?

Yes, if you handle personal information in commercial activity in Canada. Alberta, British Columbia and Quebec
have their own laws, which generally replace PIPEDA for activity inside the province. PIPEDA still applies
when data crosses a provincial or national border in commercial activity.

**Quickest way out:** no commercial activity in Canada. Business contact data used only for business contact
is out (s. 4.01).
**Maximum fine:** C$100,000, for knowing offenses such as not reporting a reportable breach (s. 28).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Meaningful consent, tied to a clear purpose | For one test user, rebuild the text, purpose and choice they saw | s. 6.1; Schedule 1, 4.3 | Control 22 (consent and notice record) |
| Safeguards that match how sensitive the data is | Access and encryption tests pass for the most sensitive class | Schedule 1, 4.7 | Control 8 (encryption) |
| Register of **every** breach, even when no report is due | A minor test incident is recorded | s. 10.3 | Control 19 (incident process) |

### Deadlines

- Breach with a real risk of significant harm: tell the regulator and people as soon as feasible (s. 10.1).
- Breach records: keep for 24 months after you determine the breach happened (SOR/2018-64, s. 6).
- Access requests: 30 days from receipt. You may add up to 30 days in limited cases, if you send a notice with
  the reason within the first 30 days (s. 8(3), (4)).

### Evidence

- Breach register with the harm assessment for each entry, and consent text versions.

### Changing

- **Adopted, not in force:** a right to move data between organizations in a "data mobility framework" (2026,
  c. 3, s. 389). It needs regulations.
- **Proposed only: Bill C-36.** It would replace PIPEDA's privacy part. It was in second reading on
  2026-11-30. Penalties would reach the greater of C$10M or 3% of global revenue, and C$25M or 5% for
  offenses. There is nothing to comply with yet.

### Do not claim

- False: "We comply with Canada's new privacy act." Honest: "We follow PIPEDA. Bill C-36 is not law."

### Sources

- Act: https://laws-lois.justice.gc.ca/eng/acts/P-8.6/FullText.html and breach regulations: https://laws-lois.justice.gc.ca/eng/regulations/SOR-2018-64/FullText.html
- Breach guidance: https://www.priv.gc.ca/en/privacy-topics/business-privacy/breaches-and-safeguards/privacy-breaches-at-your-business/gd_pb_201810/ and scope: https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda_brief/
- Bill C-36: https://www.parl.ca/legisinfo/en/bill/45-1/c-36

## Quebec: Law 25

### Does it apply?

Yes, if an enterprise handles personal information in Quebec. All parts are in force since 2024-09-22. Section
numbers below are from the private sector act, chapter P-39.1.

**Quickest way out:** no people in Quebec.
**Maximum administrative fine:** the greater of C$10M or 2% of worldwide turnover (s. 90.12).
**Maximum penal fine:** the greater of C$25M or 4% of worldwide turnover, doubled for a repeat (ss. 91, 92.1).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Privacy officer. It is the top executive unless delegated in writing | Title and contact are published; any delegation is signed and on file | s. 3.1 | Control 21 (risk register) |
| Published privacy policy, and plain details of your data governance rules | Both pages open without sign-in | ss. 3.2, 8.2 | Control 22 (consent and notice record) |
| Privacy impact assessment for each new or rebuilt system, and before data leaves Quebec | Release, and any new transfer out of Quebec, is blocked without one | ss. 3.3, 17 | Control 21 (risk register) |
| Written agreement for each transfer out of Quebec, based on that assessment | Every outside recipient in the vendor list has one | s. 17 | Control 20 (vendor register) |
| Highest privacy settings by default (cookie settings are excluded) | A new account starts with every setting at its most private | s. 9.1 | Control 22 (consent and notice record) |
| Identification, location and profiling functions **off until the person turns them on** | A new account sends no such data until the switch is on | s. 8.1, as the regulator reads it | Control 22 (consent and notice record) |
| Tell people about fully automated decisions, give reasons on request, and let them speak to someone who can review | Notice shows by the time of the decision; a test request gets reasons and reaches a reviewer | s. 12.1 | Control 24 (AI register and safeguards) |
| Portable export in a structured, commonly used format | The export holds everything a test user provided, and opens in a common tool | s. 27 | Control 13 (export and exit) |
| Parental consent under 14 | An under-14 test account cannot go on without it | ss. 4.1, 14 | Control 22 (consent and notice record) |

### Deadlines

- Incident with a risk of serious injury: tell the regulator (the CAI) promptly, and tell the people (s. 3.5).
- Incident register: list every incident, and keep it at least **5 years** after you learn of it.
- Access and correction requests: 30 days. Silence counts as a refusal (s. 32).
- Biometric database: tell the CAI at least 60 days before it goes into service (chapter C-1.1, s. 45).

### Evidence

- Impact assessments with dates, the incident register, the written delegation and the published contact.

### Do not claim

- False: "PIPEDA compliance covers Quebec." Honest: "We meet PIPEDA and Quebec's own act."

### Sources

- Act: https://www.legisquebec.gouv.qc.ca/en/document/cs/P-39.1
- Regulator's summary: https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25 and incident regulation: https://www.legisquebec.gouv.qc.ca/en/document/cr/A-2.1,%20r.%203.1 and biometrics: https://www.legisquebec.gouv.qc.ca/en/document/cs/C-1.1

## Brazil: LGPD

### Does it apply?

Yes, if you process data in Brazil, offer goods or services to people there, process data about people there,
or the data was collected there (Art. 3).

**Quickest way out:** none of these.
**Maximum fine:** 2% of last year's revenue in Brazil, capped at R$50 million per infraction (Art. 52).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Legal basis for each purpose, and records for controller **and** processor | Every purpose has a basis; work done for customers is listed too | Arts. 7, 11, 37 | Control 10 (data inventory and classes) |
| Published contact for the DPO. Small agents may offer a contact channel instead | Contact is on the privacy page, and a test message gets a reply | Art. 41; Resolution 2/2022, Art. 11 | Control 22 (consent and notice record) |
| Review of fully automated decisions on request. The law does not say a human must do it | A test request gets a review and the criteria used | Art. 20 | Control 24 (AI register and safeguards) |
| Two-step access: simple form at once, full statement later | A test request gets both on time | Art. 19 | Control 13 (export and exit) |
| A valid route for each transfer abroad: an adequacy decision, the ANPD's standard clauses **word for word**, or another Art. 33 route | Every foreign recipient has a route on file; clause text matches the official text | Art. 33; Resolution 19/2024 | Control 20 (vendor register) |
| Page in Portuguese that explains transfers made under contract clauses | Page names the countries, purpose and contacts | Resolution 19/2024, Art. 17 | Control 22 (consent and notice record) |

**Transfers:** contracts that rely on clauses had to use the ANPD's text by 2025-08-23. The European Union,
Iceland, Liechtenstein and Norway are recognized as adequate since 2026-01-27 (Resolution 32/2026).

**Children:** Law 15.211/2025 applies since 2026-03-17 to any digital product likely to be accessed by minors
in Brazil, wherever it is made. Fines reach 10% of group revenue in Brazil, with a limit of R$50 million per
infraction in the same clause (Art. 35). Foreign suppliers need a legal representative in Brazil (Art. 40).
Read it separately if minors may use the product.

### Deadlines

| Event | Time | Citation |
| --- | --- | --- |
| Breach that may cause relevant risk or harm, to the regulator (ANPD) and to people | **3 business days** from learning that personal data was affected, doubled for small agents | Resolution 15/2024, Arts. 4, 6, 9 |
| Additions to the breach report | Within 20 business days of the report, doubled for small agents | Resolution 15/2024, Art. 6 |
| Access | Simple form at once; full statement within 15 days. Small agents get 15 and 30 days | Art. 19; Resolution 2/2022, Arts. 14, 15 |
| Copy of the transfer clauses, on request | 15 days | Resolution 19/2024, Art. 17 |
| Incident record | Keep at least 5 years, reported or not | Resolution 15/2024, Art. 10 |

### Evidence

- Processing records, the incident record, the legal basis per purpose, and the route for each transfer.

### Do not claim

- False: "GDPR's 72 hours covers Brazil." Honest: "We notify in Brazil within 3 business days."

### Sources

- LGPD: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm and children's statute: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm
- Resolution 15/2024: https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-15-de-24-de-abril-de-2024-556243024
- Resolution 19/2024: https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-19-de-23-de-agosto-de-2024 and 2/2022: https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-2-de-27-de-janeiro-de-2022 and 32/2026: https://www.in.gov.br/web/dou/-/resolucao-n-32-de-26-de-janeiro-de-2026-683334547

## India: DPDP Act and Rules

### Does it apply?

Yes, if digital personal data is processed in India, or abroad to offer goods or services there (s. 3).

**Quickest way out:** neither is true. Today the duties below are adopted but **not yet binding**.
**Maximum penalty:** INR 250 crore for weak security; INR 200 crore for breach notice or children's failures.

### Build

Everything here starts on **2027-05-13**, a date computed as 18 months after publication (r. 1(4)).

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Notice that stands alone, lists each data item and purpose, and links to withdrawal, rights and complaint | Notice review; all three links work | r. 3 | Control 22 (consent and notice record) |
| Verifiable parental consent for anyone **under 18** | An under-18 test account is blocked until an adult's identity and age are checked | s. 9; r. 10 | Control 22 (consent and notice record) |
| Security minimum: encryption or masking, access control, logs kept one year, backups, contract terms | Each item has a passing check | r. 6 | Control 8 (encryption) |
| Notice of **every** breach to the Board and to each affected person, with no risk threshold | Drill with one affected person: both notices go out | r. 7 | Control 19 (incident process) |
| Keep personal data, traffic data and logs **at least one year** from the processing, even after account deletion, then erase them | A deleted Indian test account is still held, locked down, and gone after its end date | r. 8(3) | Control 11 (retention) |
| Very large platforms: erase after 3 years of inactivity, with 48 hours' warning | Job test: the warning goes out first, and a login stops the erasure | r. 8(1), (2); Third Schedule | Control 11 (retention) |

"Very large" means e-commerce and social platforms with 20 million users in India, and gaming with 5 million.
The one-year rule conflicts with erasure duties elsewhere. We recommend applying it by region, never globally.

### Deadlines

- Breach: tell the Board and people without delay, then send the Board details within **72 hours**.
- Grievances: publish a response period of at most 90 days (r. 14(3)).

### Evidence

- Notice versions, parental consent records, one year of logs, and breach notices.

### Changing

- **Adopted:** the gazette is dated 2025-11-13. Rules for consent managers started 2026-11-13. Product duties
  start 2027-05-13. The gazette gives periods, not calendar dates, and its file was signed on 2025-11-14.
- **Not found:** press reports say the 18 months may be shortened. No amending notice was found.

### Do not claim

- False: "We are DPDP compliant today." Honest: "We are preparing for the duties that start on 2027-05-13."

### Sources

- Act: https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
- Rules: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf and start dates of the act: https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf

## Australia: Privacy Act

### Does it apply?

Yes, if you are an Australian business, or carry on business in Australia, and annual turnover was above **A$3
million** in any completed financial year (ss. 5B, 6D). Some smaller businesses are also in: health providers,
traders in personal information, Commonwealth contractors, credit reporting bodies, companies related to a
larger one, and businesses with anti-money-laundering duties, for that work (ss. 6D, 6E).

**Quickest way out:** turnover never above A$3 million, and none of the listed exceptions.
**Maximum penalty for a serious breach of privacy:** the greatest of A$50 million, 3 times the benefit gained,
or, if that benefit cannot be worked out, 30% of adjusted turnover (s. 13G).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Privacy policy that describes programs which use personal information to make, or do something substantially and directly related to making, decisions that could significantly affect people | The policy lists the kinds of data and decisions in the register, and nothing is missing | APP 1.7, 1.8, since 2026-12-10 | Control 24 (AI register and safeguards) |
| Breach assessment with a timer | Drill closes within 30 days, with a written serious harm decision | s. 26WH | Control 19 (incident process) |

### Deadlines

- Suspected breach: take all reasonable steps to finish the assessment within **30 days** (s. 26WH).
- Breach likely to cause serious harm: tell the regulator and people as soon as practicable (ss. 26WK, 26WL).
- Access requests: a reasonable period. The act sets no number of days for businesses (APP 12.4).

### Evidence

- Register of automated decisions, dated policy versions, and breach assessments.

### Changing

- **In force since 2025-06-10:** people can sue for serious invasions of privacy (Schedule 2). It can reach
  businesses below the turnover line.
- **Adopted for later:** the Children's Online Privacy Code was registered 2026-12-10. It starts the day after
  a 12-month period, which we compute as **2027-12-10**. It covers online services likely to be accessed by
  under-18s: privacy by default, best interests of the child, parental consent under 15, destruction on
  request, and impact assessments. Answer a child's access, correction or destruction request within a
  reasonable period, at most **30 days** (ss. 33, 34, 36). Take reasonable steps to deal with an inquiry or
  complaint within 30 days (s. 41(6)). Consent lasts at most 12 months, then needs renewing (ss. 18(4),
  19(2)).
- **Proposed only:** the 2026 exposure draft bill. It has a "fair and reasonable" test, a 72-hour breach
  statement, and erasure on large platforms.

### Do not claim

- False: "Australia has a 72-hour breach deadline." Honest: "We assess within 30 days, then notify as soon as
  practicable."

### Sources

- Act, in force 2026-12-10: https://www.legislation.gov.au/C2004A03712/latest/text
- Automated decisions: https://www.oaic.gov.au/news/media-centre/new-resources-on-transparency-for-use-of-ai-and-automated-decision-making and children's code: https://www.legislation.gov.au/F2026L01709/asmade/text
- Breaches: https://www.oaic.gov.au/privacy/notifiable-data-breaches/quick-reference-guide-for-responding-to-data-breaches and right to sue: https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/statutory-tort-for-serious-invasions-of-privacy
- Exposure draft: https://consultations.ag.gov.au/rights-and-protections/privacy-reform/

## Japan, China, Singapore and South Korea

This is a screening table, not a full guide. Read the law before launching there.

| | Japan (APPI) | China (PIPL) | Singapore (PDPA) | South Korea (PIPA) |
| --- | --- | --- | --- | --- |
| **Reaches foreign companies** | Yes, when supplying goods or services to people in Japan (Art. 171) | Yes, when offering products or services to people in China, or analyzing their behavior (Art. 3) | Yes. "Organization" includes those with no office there (s. 2) | Yes, says the regulator's guide: when serving people in Korea, when processing affects them directly and significantly, or with a place of business there. Large ones must name a local agent (Art. 31-2) |
| **Build first** | Consent before sending data to a third party abroad, unless an exception applies (Art. 28) | Separate consent for sensitive data and for exports (Arts. 29, 39); assessment kept 3 years (Arts. 55, 56); local representative (Art. 53) | Consent, purpose notice, a DPO with a public contact, and a transfer safeguard (ss. 11, 13, 20, 26) | Separate consent for sensitive data, unless a law allows it (Art. 23); a legal ground for each transfer abroad, including remote viewing (Art. 28-8) |
| **Children** | See "Changing" | Guardian consent under 14 (Art. 31) | Regulator's guidance: parent's consent under 13; ages 13 to 17 may consent if they understand | Guardian consent under 14 (Art. 22-2) |
| **Breach, regulator** | Promptly: the regulator says about **3 to 5 days**. Full report in 30 days, or 60 if malicious (Rules Art. 8) | **Immediately** (Art. 57). Large incidents also have a **4-hour** clock, see below | **3 calendar days** after deciding it is notifiable (s. 26D) | **72 hours** (Decree Art. 40) |
| **Breach, trigger** | Sensitive data, risk of financial loss, malicious act, or over 1,000 people. A likely leak counts (Rules Art. 7) | Any leak, tampering or loss that has happened **or may have** | Likely significant harm, or 500 or more people | 1,000 or more people, sensitive or unique ID data, or outside intrusion |
| **Breach, people** | Promptly | Immediately, unless your measures avoid the harm | If significant harm is likely, on or after telling the regulator | **72 hours**, for any breach. In two cases a **suspected** breach counts (Decree Arts. 39, 39-2, 39-3) |
| **Maximum fine** | JPY 100 million for a company that breaks a regulator's order (Arts. 178, 184) | RMB 50 million or 5% of last year's turnover (Art. 66) | S$1 million, or 10% of turnover in Singapore if that turnover is above S$10 million (s. 48J) | 3% of total turnover; since 2026-09-11, **10%** in serious cases (Art. 64-2) |
| **Changing** | Adopted 2026-07-17. Tougher criminal penalties start 2027-01-17. The rest starts within 2 years, on a date to be set: guardian consent under 16, administrative fines | In force since 2026-01-01: rules for certifying exports | Portability duty is not in force until regulations are issued | Adopted: rules on using data for AI development, from 2027-03-09; mandatory certification for companies above a size to be set, from 2027-07-01 |

- **China, exports.** Count people since January 1 of the current year. Operators of critical infrastructure,
  and anyone exporting "important data", always need the security assessment.
  - Under 100,000 people and no sensitive data: exempt from the three export procedures.
  - 100,000 to under 1 million, or under 10,000 with sensitive data: standard contract or certification.
  - 1 million or more, or 10,000 or more with sensitive data: government security assessment.
  - Some transfers are exempt, such as those needed for a contract with the person. Notice, separate consent
    and the impact assessment duties remain (Provisions of 2024-03-22, Arts. 5, 7, 8, 10).
- **China, second clock.** Since 2025-11-01, a network operator in China must report a larger incident within
  **4 hours**, or **1 hour** for critical infrastructure. A leak of data on 1 million or more people counts as
  larger. So does a direct loss of RMB 5 million (Incident Reporting Measures, Art. 4 and annex).
- **South Korea, second clock.** An online service provider must also report a hacking incident within
  **24 hours** of learning of it (Network Act Art. 48-3). We recommend filing both reports.
- **South Korea, access requests:** 10 days (Decree Art. 41).
- **South Korea, local agent:** total revenue of KRW 1 trillion or more last year, data of 1 million or more
  people in Korea on average per day, or an order from the regulator (Decree Art. 32-3).
- **South Korea, privacy officer:** since 2026-09-11, a company with revenue above KRW 180 billion, and data
  on 1 million people or sensitive or unique ID data on 50,000, needs a board vote to name or change the
  officer. It must file with the regulator within 6 months (Act Art. 31, Decree Art. 32).

### Sources

- Japan, act and rules in force: https://laws.e-gov.go.jp/law/415AC0000000057 and https://laws.e-gov.go.jp/law/428M60020000003
- Japan, breach reports: https://www.ppc.go.jp/personalinfo/legal/leakAction/ and 2026 amendment: https://www.ppc.go.jp/news/press/2026/260717/
- China, PIPL in English, 3 pages: https://en.spp.gov.cn/2021-12/29/c_948419.htm and export rules: https://www.cac.gov.cn/2024-03/22/c_1712776611775634.htm
- China, incident reports: https://www.cac.gov.cn/2025-09/15/c_1759583017717009.htm and certification: https://www.cac.gov.cn/2025-10/17/c_1762449728720008.htm
- Singapore, act: https://sso.agc.gov.sg/Act/PDPA2012 and breach regulations: https://sso.agc.gov.sg/SL/PDPA2012-S64-2021
- Singapore, duties: https://www.pdpc.gov.sg/overview-of-pdpa/the-legislation/personal-data-protection-act/data-protection-obligations and children: https://www.pdpc.gov.sg/organisations/regulations-decisions/regulatory-guidance/advisory-guidelines-on-the-pdpa-for-childrens-personal-data-in-the-digital-environment
- South Korea, act: https://www.law.go.kr/법령/개인정보보호법 and decree: https://www.law.go.kr/법령/개인정보보호법시행령
- South Korea, Network Act: https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001 and reach: https://www.pipc.go.kr/eng/user/ltn/new/noticeDetail.do?bbsId=BBSMSTR_000000000001&nttId=2488

## Unconfirmed

- How far Quebec's act reaches companies with no presence there. The act has no clause on it.
- Whether India will shorten the 18 months, and whether they run from 2025-11-13 or 2025-11-14.
- Whether Brazil's R$50 million limit in Law 15.211/2025 also caps the 10% fine. The clause is unclear.
- Whether China's incident clock binds a company with no network or service inside China.
- Whether a Korean privacy breach report also counts as the 24-hour Network Act report. The act treats a
  report under another law as enough, but no official statement was found that covers this case.
- Other changes to China's and Singapore's laws. Only the sources above were checked.
