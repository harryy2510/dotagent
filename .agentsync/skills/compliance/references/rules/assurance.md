# Assurance: SOC 2, ISO/IEC 27001 and 27701, HITRUST

**Checked:** 2026-12-25 against the official texts below.

**Contents**

- [SOC 2](#soc-2)
- [ISO/IEC 27001 and ISO/IEC 27701](#isoiec-27001-and-isoiec-27701)
- [HITRUST](#hitrust)
- [CSA STAR and Cyber Essentials](#csa-star-and-cyber-essentials)
- [Unconfirmed](#unconfirmed)

**How to read this file**

- **The SOC 2 criteria, the ISO standards and the HITRUST CSF were not read.** They are paid, licensed or
  behind an account. We read the owners' public pages. Get the text from its owner before an audit.
- The work is described in our own words. Do not quote this file as the wording of a standard.
- All of these are voluntary. They bind only when a contract asks for them.
- "Practice" in a Source column means our own recommendation, not a quoted requirement.
- "Control 5 (audit log)" points to the shared control list. Its build and proof are not repeated here.

## SOC 2

### Does it apply?

Customers ask for it, usually in a contract or a security questionnaire. No law requires it.

- It is an examination by a licensed, independent CPA under AICPA attestation standards. The result is a
  report with an opinion, not a certificate.
- The current criteria are the 2017 Trust Services Criteria with points of focus revised in 2022.
- They cover five areas: security, availability, processing integrity, confidentiality and privacy.

| Report | Question it answers |
| --- | --- |
| Type 1 | Were the controls suitably designed on one date? |
| Type 2 | Did the controls also operate over a period? |

**Quickest way out:** no customer contract or questionnaire asks for the report.

### Build

| What to build | Test that proves it | Source | Control |
| --- | --- | --- | --- |
| A system description that matches what runs | Every listed component exists, and every production component is listed | Practice | Control 10 (data inventory and classes) |
| One identity per person, with MFA | A shared account cannot be found; a login without MFA fails | Practice | Control 1 (sign-in and MFA) |
| Access that is requested, approved, reviewed and removed | A sampled joiner has a request and an approval; a sampled review is dated; a sampled leaver lost access within your stated time | Practice | Control 3 (joiners, movers, leavers) |
| Change rules enforced by the platform | A merge without review is blocked, including for administrators | Practice | Control 16 (change control) |
| Alerts that reach a person | A test alert is acknowledged and recorded | Practice | Control 7 (monitoring and alerts) |
| Restore tests | A dated restore meets the stated recovery time | Practice | Control 14 (backup and restore test) |
| Vendor reviews | Each vendor has an owner and a dated, completed review | Practice | Control 20 (vendor register) |
| Exports of complete lists for any date range | The count of exported changes equals the count in the source system | Practice | Control 5 (audit log) |

### Deadlines

- No legal deadline. The contract sets the date.
- Type 2 evidence has to cover the whole period. Plan the start date before you promise a report date.
- A period of "3 to 12 months" is common in the market. It is **unconfirmed** as an AICPA rule.

### Evidence

The auditor picks samples from full lists, so a hand-picked set of good examples does not work. Keep:

- the system description and the risk assessment;
- every change, joiner, leaver and incident in the period;
- access reviews, alerts with their follow-up, vendor reviews, restore tests and training records.

For Type 2, a control that ran once but was meant to run all period can be reported as an exception.

### Changing

- **Adopted with a future date:** nothing found.
- **Proposed only:** in late October 2026 the AICPA announced draft 2027 trust services and description
  criteria. Comments close January 15, 2027.
  If approved, they apply to engagements beginning on or after December 31, 2027, with early adoption allowed.
  The draft adds AI topics: governance, model monitoring, prompt manipulation and data poisoning. We read the
  AICPA journal's article, not the draft. Do not claim to meet it.

### Do not claim

| Do not say | Why | Say, when true |
| --- | --- | --- |
| "SOC 2 certified" | It is a CPA's report | "SOC 2 Type 2 report covering [dates], available under NDA" |
| "SOC 2 compliant", with no report | Nobody independent has examined it | "We are preparing for a SOC 2 examination. We have no report yet" |
| "Our cloud provider has SOC 2, so we do" | Their report covers their controls | "Our hosting provider has its own SOC 2 report. Ours is [status]" |
| "Our Type 1 proves the controls work" | Type 1 looks at design on one date | "SOC 2 Type 1 report as of [date]" |

Some official sites say "SOC 2 certification", including FedRAMP's. Common use does not make the phrase right.

### Sources

- AICPA, criteria landing page (criteria file not read): https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022
- AICPA, 2027 exposure drafts, landing page (drafts not read): https://www.aicpa-cima.com/resources/download/aicpa-exposure-drafts-proposed-2027-soc-2-trust-services-criteria-and-description-criteria

## ISO/IEC 27001 and ISO/IEC 27701

### Does it apply?

Organizations choose certification, or a buyer or tender requires it.

| Standard | What it covers | Current edition |
| --- | --- | --- |
| ISO/IEC 27001:2022 | An information security management system | Edition 3, October 2022, plus Amd 1:2024 on climate action |
| ISO/IEC 27701:2025 | A privacy information management system | Edition 2, October 14, 2025. The 2019 edition is withdrawn |

- ISO writes standards. Certification bodies issue certificates. Look for an accredited one.
- ISO says 27701:2025 can be used alone. Older advice that it only extends 27001 is out of date.

**Quickest way out:** no contract or tender names either standard.

### Build

This is a management system. Working controls without the records around them are not enough.

| What to build | Test that proves it | Source | Control |
| --- | --- | --- | --- |
| A written scope: products, teams, places, systems | The product you sell is named in it | Our words; text not read | Control 10 (data inventory and classes) |
| A risk assessment with owners and treatments | Each open risk has an owner, a decision and a date | Our words; text not read | Control 21 (risk register) |
| A statement of which Annex A controls apply, and why | Each "applies" row links to a live control; each exclusion has a reason | Our words; text not read | Control 21 (risk register) |
| Internal audits, management reviews and corrective actions | A dated audit report and dated review minutes exist; each finding has an owner and a closing record | Our words; text not read | Control 21 (risk register) |
| For 27701: controller and processor roles, and purposes | Each processing activity names its role and purpose | Our words; text not read | Control 10 (data inventory and classes) |
| For 27701: retention, rights handling and transfers | A test request is completed and logged end to end; expired test data is gone; each transfer is on a list | Our words; text not read | Control 11 (retention), Control 12 (deletion), Control 13 (export and exit) |

### Deadlines

- **27001:2013 certificates:** the transition ended **October 31, 2025**. They had to expire or be withdrawn then.
- **27701:2019 certificates:** certification bodies accredited by ANAB, a US accreditation body, must use the 2025
  edition for all clients by **October 31, 2028**. Other accreditation bodies may differ. Ask yours.
- No recurring audit deadline was confirmed. Ask the certification body for its audit schedule.

### Evidence

Scope, risk register, statement of applicability, internal audit report, management review minutes, corrective
actions, and records that the chosen controls ran.

### Do not claim

| Do not say | Why | Say, when true |
| --- | --- | --- |
| "ISO certified" | Names no standard, edition or scope | "Certified to ISO/IEC 27001:2022 by [body], scope: [scope]" |
| "ISO 27001 compliant", with no certificate | Reads like a certificate | "Our security program is modeled on ISO/IEC 27001:2022. We are not certified" |
| A certificate for one office, shown beside a product | The scope may not cover the product | Quote the scope from the certificate |

### Sources

- ISO/IEC 27001:2022, public page: https://www.iso.org/standard/27001
- ISO/IEC 27701:2025, public page: https://www.iso.org/standard/27701
- IAF MD 26, transition to 27001:2022: https://iaf.nu/iaf_system/uploads/documents/IAF_MD26_Issue_2_15012023.pdf
- ANAB Heads Up 550, transition to 27701:2025: https://anab.qualtraxcloud.com/showdocument.aspx?ID=47674

## HITRUST

### Does it apply?

Mostly US health care vendors whose customers ask for it. It is voluntary.

| Assessment | Size | Valid for |
| --- | --- | --- |
| e1 | 44 requirement statements in CSF v11.9.0. The product page still says 43 | 1 year |
| i1 | 182 requirement statements | 1 year |
| r2 | Tailored to you; includes all of i1 | 2 years, with an interim assessment after 1 year |

CSF v11.9.0 was released September 24, 2026. It updated the mapping to NIST SP 800-53 release 5.2.0 and added a
mapping to the OWASP Top 10 for Agentic Applications 2026.

**Quickest way out:** no customer names it. If one does, ask which assessment type they accept before you start.

### Build

| What to build | Test that proves it | Source | Control |
| --- | --- | --- | --- |
| A tracker with one row per requirement statement | Each row has proof of operation; for r2, each row also has a policy and a procedure | Practice; CSF not read | Control 21 (risk register) |
| The shared controls, before the assessment starts | Each control's own proof passes | Practice; CSF not read | Controls 1 to 21 |
| Safeguards for AI agents, if you ship them | Each agent is in the register; its off switch stops it in a test | Practice; advisory for v11.9.0 | Control 24 (AI register and safeguards) |

### Deadlines

- Certification lasts 1 year for e1 and i1. It lasts 2 years for r2, which needs an interim assessment after 1 year.
- From **December 31, 2026**, new e1 and i1 assessments must be created in CSF v11.9.0.
- From **March 31, 2027**, e1 and i1 assessments on v11.8.0 or earlier can no longer be submitted.

### Evidence

An approved assessor checks it. r2: policy, procedure and proof of operation for each statement. e1 and i1: proof of
operation, plus a policy or procedure where the statement itself calls for one.

### Do not claim

| Do not say | Why | Say, when true |
| --- | --- | --- |
| "HITRUST certified, so HIPAA compliant" | No certification equals HIPAA compliance | "HITRUST i1 certified, valid to [date]" |
| "HITRUST certified", with no type | e1, i1 and r2 differ greatly in size | Name the type, the scope and the end date |

### Sources

- HITRUST advisory HAA 2026-005: https://hitrustalliance.net/advisories/haa-2026-005-csf-version-11.9.0-release
- HITRUST advisory HAA 2026-006, v11.8 cut-off dates: https://hitrustalliance.net/advisories/haa-2026-006-csf-v11.8-creation-deadline-for-e1-and-i1-assessments
- HITRUST advisory HAA 2023-004, what e1, i1 and r2 score: https://hitrustalliance.net/advisories/haa-2023-004-e1-assessment-introduction
- HITRUST assessments: https://hitrustalliance.net/assessments-and-certifications and r2: https://hitrustalliance.net/assessments-and-certifications/r2

## CSA STAR and Cyber Essentials

### Does it apply?

| | CSA STAR | Cyber Essentials (UK) |
| --- | --- | --- |
| Who asks | Buyers of cloud services | UK buyers. More organizations now require it from suppliers |
| What it is | A Cloud Security Alliance program built on its Cloud Controls Matrix, with a public registry | A government-backed certification on five technical controls: firewalls, secure configuration, security updates, user access, malware protection |
| Lower level | Level 1: you publish a self-assessment questionnaire. No third-party audit | Self-assessment signed by a board member or equivalent, then marked by an assessor |
| Higher level | Level 2: third-party audit on top of ISO/IEC 27001 or SOC 2 (C-STAR for Greater China). Needs a current Level 1 listing | Plus: same five controls, with independent technical testing |
| Rules that change the build | STAR for AI is a separate track on the AI Controls Matrix. Level 2 is open | Version 3.3, from April 27, 2026. Cloud services holding your data or services cannot be left out of scope and must always use MFA. Critical and high-risk fixes (CVSS v3 of 7 or more, or no severity given) go in within 14 days of release |
| How long it lasts | Level 2 on SOC 2: renew every 12 months. Level 2 on ISO/IEC 27001: 3 years. Level 1: see "Unconfirmed" | 12 months |
| Do not claim | "STAR certified" for a Level 1 self-assessment. Say "STAR Level 1 self-assessment, listed [date]" | "Cyber Essentials Plus" when you hold the basic level. Name the level and scope |

**Quickest way out:** no customer or tender names the scheme.

### Sources

- CSA STAR: https://cloudsecurityalliance.org/star/about-star and https://cloudsecurityalliance.org/star
- CSA STAR for AI: https://cloudsecurityalliance.org/star/about-star-for-ai
- CSA, Level 2 renewal periods, March 2024: https://cloudsecurityalliance.org/blog/2024/03/23/csa-star-level-2-all-about-star-attestations-and-certifications
- NCSC, Cyber Essentials: https://www.ncsc.gov.uk/cyberessentials/overview and v3.3 start date: https://www.ncsc.gov.uk/cyberessentials/resources
- IASME, NCSC's delivery partner, 12-month validity: https://iasme.co.uk/cyber-essentials/
- NCSC, requirements v3.3: https://www.ncsc.gov.uk/sites/default/files/2026-11/Cyber-Essentials-Requirements-for-IT-Infrastructure-v3-3.pdf

## Unconfirmed

| Point | Why | What to do |
| --- | --- | --- |
| What SOC 2 Type 1 and Type 2 each cover | The AICPA's public pages name both types. The definitions sit behind an account | Confirm with the CPA |
| SOC 2 Type 2 period of 3 to 12 months | Market practice, not found as an AICPA rule | Agree the period with the CPA |
| 93 controls in ISO/IEC 27001 Annex A | Not on ISO's public page | Count them in the standard |
| How long a STAR Level 1 listing lasts | CSA's submission guide needs a sign-in | Ask CSA before stating an end date |
