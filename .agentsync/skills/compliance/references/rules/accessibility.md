# Accessibility law

**Checked:** 2026-12-25 against the official texts below.

## Contents

- [Which WCAG version each law names](#which-wcag-version-each-law-names)
- [Shared build list and evidence](#shared-build-list-and-evidence)
- [ADA Title II: state and local government](#ada-title-ii-state-and-local-government)
- [HHS Section 504: recipients of health funding](#hhs-section-504-recipients-of-health-funding)
- [Section 508: federal agencies](#section-508-federal-agencies)
- [ADA Title III: private businesses](#ada-title-iii-private-businesses)
- [European Accessibility Act](#european-accessibility-act)
- [Unconfirmed](#unconfirmed)

## Which WCAG version each law names

| Law | Who carries the duty | WCAG version named | Applies from |
| --- | --- | --- | --- |
| ADA Title II, 28 CFR 35.200 | State and local governments | **2.1**, levels A and AA | **April 26, 2027** or **April 26, 2028** |
| HHS Section 504, 45 CFR 84.84 | Recipients of HHS funds | **2.1**, levels A and AA | **May 11, 2027** or **May 10, 2028** |
| Section 508, 36 CFR Part 1194 | Federal agencies | **2.0**, levels A and AA | In force |
| ADA Title III | Businesses open to the public | **None.** The Justice Department says it has no regulation with detailed web standards | In force |
| European Accessibility Act, Directive (EU) 2019/882 | Sellers of listed consumer products and services | **None in the directive,** and no standard is cited under it yet (see Changing) | Applied since June 28, 2025 |

**We recommend building to WCAG 2.2 AA.** The laws name older versions or none. W3C says content that meets 2.2 also
meets 2.1 and 2.0, except that 2.2 dropped 4.1.1 Parsing as obsolete. Where a law or contract names 2.0 or 2.1, W3C
says you may still need to test and report 4.1.1. Meeting WCAG does not cover a law's other duties.

## Shared build list and evidence

These rows serve every law below. Each law's own table adds only what is different. They are a starting check. Full
conformance means testing every A and AA criterion.

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Everything works by keyboard, with visible focus | Finish sign-up, checkout and settings with no mouse | WCAG 2.1.1, 2.4.7 | Control 25 (accessibility) |
| Names, labels, errors and status messages reach a screen reader | Run each main flow in one screen reader per platform | WCAG 1.3.1, 3.3.1, 4.1.2, 4.1.3 | Control 25 (accessibility) |
| Enough contrast, and no meaning by color alone | Automated scan, plus a check of charts and form states | WCAG 1.4.1, 1.4.3, 1.4.11 | Control 25 (accessibility) |
| Content reflows when enlarged | 200% text size and 400% zoom with nothing lost | WCAG 1.4.4, 1.4.10 | Control 25 (accessibility) |
| Captions and audio description on recorded video, captions on live video, text alternatives on images | Review of every published media item, and of one live event | WCAG 1.1.1, 1.2.2, 1.2.4, 1.2.5 | Control 25 (accessibility) |
| Mobile apps meet the same list | The same flows with the phone's own screen reader | 28 CFR 35.200(a)(2); 45 CFR 84.84(a)(2) | Control 25 (accessibility) |
| Exported documents and emails are accessible too | Check one exported PDF and one email per template | 36 CFR 1194, App. A, E205 | Control 25 (accessibility) |
| Automated checks on every change, manual checks on every release | The build fails on a new violation; the dated manual report exists | Our recommendation | Control 16 (change control) |

**Evidence for every law:** conformance report for the exact version delivered, scan results, dated manual test notes,
issue log with fix dates, and a public statement that lists known gaps. The Justice Department says a clean automated
report does not necessarily mean everything is accessible.

## ADA Title II: state and local government

### Does it apply?

Yes, to web content and mobile apps that a state or local government provides or makes available, **directly or
through contracts, licenses or other arrangements** (28 CFR 35.200(a)). The government carries the duty. Vendors
meet it through the contract.

**Quickest way out:** no customer is a public body. That includes public schools, universities, hospitals,
libraries, courts, transit agencies and special districts.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| WCAG 2.1 A and AA for all web content and apps the government uses to serve people | Conformance report for that version | § 35.200(b) | Control 25 (accessibility) |
| Logged-in **pages** meet the same standard. Only secured document files about one person are excepted | Test the portal as a signed-in user | § 35.201(d) | Control 25 (accessibility) |
| New files are accessible. So are old files that people still need to apply for or use a service | Sample of current forms | § 35.201(b) | Control 25 (accessibility) |

Five narrow exceptions (§ 35.201): archived content; old document files not in current use; posts by third parties
with **no** arrangement with the government; secured personal document files; old social media posts. **A vendor's
tool is not third-party content**, because the vendor acts under an arrangement. A government may also prove undue
burden or fundamental alteration, with written reasons from its head or a designee (§ 35.204).

### Deadlines

**April 26, 2027** for a population of 50,000 or more. **April 26, 2028** for a smaller population and for every
special district. A school district is not a special district; it uses a population figure. Older pages still show
April 24, 2026 and April 26, 2027. The general ADA duty to serve people with disabilities already applies.

### Changing

- **Adopted:** the dates come from an **interim** final rule of April 20, 2026 (91 FR 20902). It is in force.
- **Planned, no text yet:** the Department says it plans future rulemaking on the substance of the 2024 rule. If none
  comes, it expects to apply the rule on the new dates. Check again before you quote a date.
- **In court:** a pending lawsuit asks a judge to cancel this extension and the HHS one (see Unconfirmed).

### Do not claim

"ADA certified", or "ADA Title II compliant" for a product. Say: "Tested against WCAG 2.1 AA on [date]. Known gaps are
listed in our conformance report."

### Sources

- 28 CFR Part 35, Subpart H: https://www.ecfr.gov/current/title-28/part-35/subpart-H
- Fact sheet: https://www.ada.gov/resources/2024-03-08-web-rule/
- Interim rule: https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web

## HHS Section 504: recipients of health funding

### Does it apply?

Yes, to every program or activity that receives federal financial assistance from the Department of Health and
Human Services (45 CFR 84.82), such as many hospitals and clinics. Vendors meet it through the contract.

**Quickest way out:** no customer receives HHS funds. Ask in writing, and ask for the employee count too.

### Build

The shared list at WCAG 2.1 A and AA (§ 84.84(b)), with the same five exceptions as Title II (§ 84.85). In addition:

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Check-in kiosks do not shut out people with disabilities | Complete check-in with a screen reader, or by an equal staffed route (our reading) | § 84.83 | Control 25 (accessibility) |
| Patient portal pages, booking and forms meet the standard behind sign-in | Signed-in test of each flow | § 84.84(b), § 84.85(d) | Control 25 (accessibility) |

### Deadlines

**May 11, 2027** for recipients with 15 or more employees. **May 10, 2028** for recipients with fewer. Older pages
still show May 11, 2026 and May 10, 2027. The kiosk section has no later date, so treat it as in force now. The rule
that added it took effect July 8, 2024.

### Changing

- **Adopted:** the dates come from an **interim** final rule (91 FR 25496, May 11, 2026). It is in force.
- **Planned, no text yet:** HHS also says it plans future rulemaking on the substance of the 2024 rule.
- **In court:** the lawsuit noted under ADA Title II covers these dates too.

### Do not claim

"HHS approved" or "Section 504 certified". Say: "Our patient portal was tested against WCAG 2.1 AA on [date]."

### Sources

- 45 CFR Part 84, Subpart I: https://www.ecfr.gov/current/title-45/part-84/subpart-I
- Interim rule: https://www.govinfo.gov/content/pkg/FR-2026-05-11/html/2026-09266.htm

## Section 508: federal agencies

### Does it apply?

Yes, to technology that federal agencies buy, build, maintain or use (36 CFR 1194.1; App. A, E201.1).

**Quickest way out:** no federal customer, or the product is something a contractor bought for itself, incidental to
a contract (App. A, E202.4).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Web pages, documents and software at **WCAG 2.0** A and AA | Report lists each criterion with its result | App. A, E205.4, E207.2 | Control 25 (accessibility) |
| Software works with the platform's accessibility services | Test with the system screen reader | App. C, Chapter 5 | Control 25 (accessibility) |
| Help content and support are accessible | Test the help site and one support contact | App. A, E208; App. C, Chapter 6 | Control 25 (accessibility) |

Installed software and documents skip four criteria: 2.4.1, 2.4.5, 3.2.3 and 3.2.4 (E205.4, E207.2). Federal buyers
ask for an Accessibility Conformance Report. The VPAT is the usual template for it.

### Do not claim

"508 certified", or "508 compliant" from an automated scan. Say: "Our VPAT for version [x], dated [date], reports
support and gaps for each criterion."

### Sources

- 36 CFR Part 1194: https://www.ecfr.gov/current/title-36/part-1194
- Federal guidance on conformance reports: https://www.section508.gov/sell/acr-vpat-faq/

## ADA Title III: private businesses

### Does it apply?

Yes, to businesses open to the public, such as shops, banks, hotels, clinics and theaters. The Justice Department
says the ADA covers the goods and services they offer **on the web**. Its guidance has no force of law by itself.

**Quickest way out:** none that is reliable for a public US site. The lawsuit risk stays.

### Build

The shared list at WCAG 2.2 AA, plus an accessible way to report a barrier. This is our recommendation. The guidance
lets businesses choose how, and names WCAG and the Section 508 standards as helpful.

### Do not claim

"ADA compliant", or "our overlay widget makes us compliant". Say: "Tested against WCAG 2.2 AA on [date]; known gaps
listed."

### Sources

- Justice Department web guidance, March 18, 2022: https://www.ada.gov/resources/web-guidance/

## European Accessibility Act

### Does it apply?

Yes, if you offer one of these to **consumers** in the EU (Directive (EU) 2019/882, Art. 2): online shops and other
**e-commerce**, consumer banking, e-books, electronic communications, access to audiovisual media, parts of passenger
transport, or listed hardware such as computers, phones, payment terminals and e-readers. National law applies it.

**Quickest way out:** business customers only, or a **service** provider with **fewer than 10 people and** at most
EUR 2 million in turnover or balance sheet (Art. 3(23), 4(5)). That exemption does not cover products.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Site and app perceivable, operable, understandable and robust | The shared list at WCAG 2.1 AA or better (our reading) | Annex I, Section III(c) | Control 25 (accessibility) |
| Sign-in, security and payment steps accessible, embedded providers included | Pay with keyboard and screen reader | Annex I, Section IV(e), (g) | Control 20 (vendor register) |
| Accessibility information from the maker is shown for products on sale | The field exists and is displayed | Annex I, Section IV(g)(i) | Control 10 (data inventory) |
| Banking information no harder than language level B2 | Reading-level check | Annex I, Section IV(e)(ii) | Control 16 (change control) |
| Public explanation of how the service meets the rules, kept while the service runs | It is in the terms or a similar document, in written and spoken form, and is itself accessible | Art. 13(2), Annex V | Control 25 (accessibility) |

Left out: recorded media and office files published before June 28, 2025, archives, some online maps, and third-party
content you neither fund, develop nor control (Art. 2(4)).

### Deadlines

- Applied since **June 28, 2025**. If a service does not conform, fix it and tell the national authority
  **immediately** (Art. 13(4)).
- Relying on disproportionate burden: write the assessment, tell the authority, and keep it **5 years** after the
  service was last provided. Redo it every 5 years, when the service changes, or when the authority asks (Art. 14).
- Service contracts agreed before June 28, 2025 may run unchanged until they end, for at most 5 years. Products
  already lawfully used to provide a service may stay in use until **June 28, 2030** (Art. 32(1)).
- A country may let self-service terminals already in use stay until worn out, for at most 20 years (Art. 32(2)).

### Changing

- **Adopted:** accessible answering of 112 emergency calls, a duty on countries, by June 28, 2027 at the latest
  (Art. 31(3)).
- **Published, with no legal effect yet:** EN 301 549 v4.1.1 (September 2026) moves to **WCAG 2.2**. The Commission's
  AccessibleEU center still treats v3.2.1, based on WCAG 2.1 AA, as the current reference.
- **No legal shortcut yet:** v3.2.1 is cited in the Official Journal only for public sector websites and apps, under
  Directive (EU) 2016/2102. Following it is good evidence, but this act presumes conformity only from a standard cited
  under it (Art. 15(1)). The Commission's list showed none.

### Do not claim

"EAA certified", or "we meet WCAG, so we meet the act". It also asks for a public explanation, records and notices.
Say, when true: "Our service follows EN 301 549 v3.2.1. Our accessibility statement explains how."

### Sources

- Directive (EU) 2019/882: https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng
- EN 301 549 update: https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en
- Commission list of cited standards: https://single-market-economy.ec.europa.eu/single-market/goods/european-standards/harmonised-standards_en
- Decision citing v3.2.1 for the public sector: https://eur-lex.europa.eu/eli/dec_impl/2021/1339/oj/eng
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- W3C on 4.1.1 Parsing: https://www.w3.org/WAI/standards-guidelines/wcag/faq/

## Unconfirmed

- How the lawsuit over the 2026 date extensions will end (D. Md., No. 1:26-cv-02007, filed May 21, 2026). If it wins,
  earlier dates could return. We read a public copy of the docket, not the court's own site. It showed no ruling, and
  its last entry was November 25, 2026
- How courts treat website claims under ADA Title III. Court cases were not surveyed.
- When EN 301 549 v4.1.1 will be cited in the Official Journal. We found no Commission date.
- National laws that carry out the European Accessibility Act, including their fines. They were not read.
