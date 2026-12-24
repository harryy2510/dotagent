# EU product and operations rules

**Checked:** 2026-12-25 against the official texts below.

"Control N" points to the shared control list of this skill. Personal data breaches have their own GDPR clock, which
is not covered here.

## Contents

- [Cyber Resilience Act](#cyber-resilience-act)
- [NIS2](#nis2)
- [DORA](#dora)
- [Unconfirmed](#unconfirmed)

| If you | Read |
| --- | --- |
| Ship an app, device, library or other software that runs on the customer's side | Cyber Resilience Act |
| Run a cloud, data center, managed service, marketplace, search or social platform | NIS2 |
| Sell software or hosting to EU banks, insurers, investment or payment firms | DORA, through the contract |

One product can fall under more than one. A mobile app with its own backend can be under the Cyber Resilience Act
while the company is under NIS2.

## Cyber Resilience Act

Regulation (EU) 2024/2847.

### Does it apply?

All three are true:

1. You make a hardware or software product, or have it made, and market it under your name (Art. 3(13)).
2. It is supplied on the EU market in the course of a commercial activity. Charging a price is not the only sign.
   Paid support beyond its cost, monetizing other services through the software, or requiring personal data for more
   than security or compatibility can be enough (recital 15).
3. It is a "product with digital elements", and its intended or foreseeable use includes a data connection to a
   device or network (Art. 2(1)). That includes desktop and mobile apps, browser extensions, separately sold
   components, and **the backend you build, or have built for you, without which the product cannot do one of its
   functions** (Art. 3(1), (2), recitals 11, 12).

**Quickest way out:** a web app that people use only through a browser is out, unless it supports a product that is in
(Commission guidance, points 20 and 21, not binding). NIS2 may cover it instead. Websites that do not support a
product's function are out. Medical devices, motor vehicles and certified aviation products follow other laws
(Art. 2(2), (3)). Free open-source software that its maker does not monetize is out, but a monetized product built on
it is in. Organizations that steward open-source projects have lighter duties (Art. 24).

### Build

Reporting is the only part of this table that already applies. The rest applies from December 11, 2027.

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| **In force:** a way to report exploited vulnerabilities and severe incidents through ENISA's single platform, and to inform affected users | Timed drill: the 24-hour, 72-hour and final reports and the user notice are ready on time, with the awareness time recorded | Art. 14, 16 | Control 19 (incident process) |
| Written cybersecurity risk assessment, kept up to date through the support period | Assessment names the release it covers and each Annex I item that does not apply, with the reason | Art. 13(2) to (4) | Control 21 (risk register) |
| Release with no known exploitable vulnerabilities | Release is blocked while an exploitable finding is open | Annex I, Part I(2)(a) | Control 17 (secure development) |
| Secure defaults, and a reset to the original state | Fresh install scan; reset returns to defaults | Annex I, Part I(2)(b) | Control 17 (secure development) |
| Automatic security updates on by default where applicable, with an easy opt-out and a way to postpone | Old version updates itself; opt-out and postpone work | Annex I, Part I(2)(c) | Control 18 (vulnerability handling) |
| Access control, encryption, integrity protection and data minimization | Refused access test; storage and traffic scan shows encryption; tampered file or config is detected; every stored field has a purpose | Annex I, Part I(2)(d) to (g) | Control 2 (least privilege), Control 8 (encryption), Control 10 (data inventory and classes) |
| Security logging, with a user opt-out | Access and change events are recorded; opt-out stops them | Annex I, Part I(2)(l) | Control 5 (audit log) |
| Users can permanently remove their data and settings | After removal, nothing is found on the device or in the backend | Annex I, Part I(2)(m) | Control 12 (deletion) |
| Machine-readable bill of materials covering at least top-level dependencies | Each release has one, and it matches the build | Annex I, Part II(1) | Control 17 (secure development) |
| Security fixes without delay, free, and separate from feature updates where feasible | Ship a fix alone from a release branch; users get it at no charge | Annex I, Part II(2), (8) | Control 16 (change control) |
| Public advisory once a fix is out | Advisory lists affected versions, severity and what users should do | Annex I, Part II(4) | Control 18 (vulnerability handling) |
| Published disclosure policy and a contact address | Both are public, and a test report gets an answer | Annex I, Part II(5), (6) | Control 18 (vulnerability handling) |
| Due diligence on third-party and open-source components, and reporting flaws to their maintainers | Pick one dependency: a dated review exists, and any flaw found was reported upstream | Art. 13(5), (6) | Control 17 (secure development) |
| Conformity assessment, EU declaration of conformity and CE marking | Assessment record, signed declaration, CE marking and technical file all exist before launch | Art. 13(12), 28, 30 to 32 | Control 17 (secure development) |

**Which conformity route.** Most products may use internal control, a self-assessment (Art. 32(1)). Annex III
"important" products face stricter routes. The product's core function decides; including such a component does not by
itself move your product into the class (Art. 7(1)). Class I includes password managers, browsers, VPN products,
identity management, operating systems and smart home security products. Class I needs a third party unless harmonized
standards or their equivalents are fully applied; class II, such as firewalls and hypervisors, needs more than
self-assessment (Art. 32(2), (3)). Open-source products in either class may self-assess if their technical file is
public (Art. 32(5)). Annex IV "critical" products have their own route (Art. 32(4)).

### Deadlines

The clock starts when you become **aware** (Art. 14).

| Event | Early warning | Notification | Final report |
| --- | --- | --- | --- |
| Actively exploited vulnerability | 24 hours | 72 hours | 14 days after a fix or mitigation is available |
| Severe incident affecting product security | 24 hours | 72 hours | 1 month after the 72-hour notification |

| Duty | Length |
| --- | --- |
| Support period | At least **5 years**, or the expected use time if shorter (Art. 13(8)). Show the end month and year at purchase (Art. 13(19)) |
| Keep each security update available | 10 years from issue, or the rest of the support period, whichever is longer (Art. 13(9)) |
| Keep technical file and declaration | 10 years, or the support period, whichever is longer (Art. 13(13)) |

Fines: up to EUR 15 million or 2.5% of worldwide turnover, whichever is higher, for Annex I, Art. 13 and Art. 14
(Art. 64(2)). Micro and small firms are not fined for missing the **24-hour** deadline, but the other deadlines still
count. Open-source stewards are not fined (Art. 64(10), as corrected).

### Evidence

Risk assessment, bill of materials per release, security test reports, update and advisory history, support period
reasoning, technical file, declaration of conformity, and a dated reporting drill.

### Changing

- **Already applying:** reporting since **September 11, 2026**. It covers products placed on the market earlier too
  (Art. 69(3)).
- **Adopted, future date:** everything else on **December 11, 2027**. Older products are caught when they are
  substantially modified from that date (Art. 69(2)). Reporting by open-source stewards also starts then. Only the
  rules on assessment bodies started earlier, on June 11, 2026 (Art. 71(2)).
- **Guidance:** the Commission published guidance on July 27, 2026. It is not binding.

### Do not claim

| Do not say | Why | Say, when true |
| --- | --- | --- |
| "The CRA starts in 2027" | Reporting started in September 2026 | "We report exploited vulnerabilities now and are preparing for December 2027" |
| "Open source is exempt" | Paid products built on it are not | "We assess every component we ship, including open source" |
| "We are SaaS, so it does not apply" | An app or agent you ship brings its backend in | "Our mobile app and its API are in scope" |
| "CRA compliant" before conformity assessment | The declaration is a signed legal statement | "We publish a bill of materials and a disclosure policy" |

### Sources

- Regulation: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- Corrected text (consolidated, for reference): https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02024R2847-20241120
- Commission guidance C(2026) 6013: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_202606013
- Commission, reporting: https://digital-strategy.ec.europa.eu/en/policies/cra-reporting
- Commission, overview: https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act
- ENISA reporting platform: https://www.enisa.europa.eu/topics/product-security/single-reporting-platform-srp

## NIS2

Directive (EU) 2022/2555. It is a directive: **national law sets your actual duties**, registration and regulator.

### Does it apply?

You provide services in the EU, in a listed sector (Annex I or II), **and** meet the size test or an exception.

- **Digital sectors:** cloud including SaaS (recital 33), data centers, content delivery, managed services, managed
  security, DNS, domain registries, internet exchange points, trust services, telecoms, online marketplaces, search
  engines and social platforms. The annexes also list other sectors, such as energy, health and manufacturing.
- **Size test:** medium-sized or larger (Art. 2(1)). A small enterprise has fewer than 50 staff and turnover or
  balance sheet of at most EUR 10 million. Staff and money of linked and partner companies can count.
- **Any size:** public telecoms, trust services, domain registries, DNS providers and domain name registration
  services, plus sole or critical providers (Art. 2(2) to (4)). Cloud, SaaS and marketplaces are not on this list.
- **No EU office:** a cloud, managed service, marketplace or similar digital provider that offers services in the EU
  has to name a representative there (Art. 26(3)).

**Quickest way out:** you are a small enterprise and not an any-size type. Confirm it in the national law.

Financial firms under DORA follow DORA for risk management and reporting instead (recital 28).

### Build

Art. 21(2) lists ten areas. For the digital providers above, except telecoms and internet exchange points,
Implementing Regulation (EU) 2024/2690 sets the detail.

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Risk analysis and security policy, approved by management, who also take training | Signed approval and training record | Art. 20, 21(2)(a) | Control 21 (risk register) |
| Incident handling with a "significant or not" decision | Drill: the decision and its reasons are logged with times | Art. 21(2)(b), 23 | Control 19 (incident process) |
| Backup, disaster recovery and crisis plan | Dated restore meets the recovery target; a dated crisis exercise has notes and fixes | Art. 21(2)(c) | Control 14 (backup and restore test), Control 15 (continuity plan) |
| Security terms and review for direct suppliers | Pick one supplier: review and contract clause exist | Art. 21(2)(d), (3) | Control 20 (vendor register) |
| Secure development, vulnerability handling and disclosure | Finding goes from report to fix with dates | Art. 21(2)(e) | Control 17 (secure development), Control 18 (vulnerability handling) |
| Checks that the measures work | Results lead to tracked actions | Art. 21(2)(f) | Control 21 (risk register) |
| Cyber hygiene and training | Completion report | Art. 21(2)(g) | Control 21 (risk register) |
| Cryptography policy | Configuration matches the policy | Art. 21(2)(h) | Control 8 (encryption), Control 9 (key and secret handling) |
| Access control, joiners and leavers, asset list | A leaver loses access; the asset list matches reality | Art. 21(2)(i) | Control 2 (least privilege), Control 3 (joiners, movers, leavers) |
| MFA or continuous authentication where appropriate | Admin sign-in without MFA fails | Art. 21(2)(j) | Control 1 (sign-in and MFA) |
| Written reason for each "where appropriate" item you skip | Every gap has a reason | Reg. 2024/2690, Art. 2 | Control 21 (risk register) |

**When a cloud incident is significant** (Reg. 2024/2690, Art. 3, 4, 7). Any one is enough:

- the service is **completely unavailable for more than 30 minutes**;
- it is limited for more than 1 hour for over 5% of EU users or over 1 million EU users, whichever is smaller;
- data is compromised by a suspected malicious act, or with an impact on that same share of users;
- direct loss exceeds, or could exceed, **EUR 500,000 or 5%** of yearly turnover, whichever is **lower**;
- a suspected malicious break-in could cause severe disruption;
- it caused, or could cause, theft of the provider's trade secrets, a death or considerable harm to health;
- smaller incidents with the same cause happen at least twice within 6 months and together pass that loss limit.

Scheduled maintenance does not count. Other provider types have their own limits in Art. 5 to 14.

### Deadlines

| Step | Time from awareness (Art. 23(4)) |
| --- | --- |
| Early warning | 24 hours |
| Incident notification | 72 hours. Trust service providers: 24 hours |
| Status update | When the authority asks |
| Final report | 1 month after the notification. If still ongoing, a progress report then and the final report 1 month after handling |

Where appropriate, customers likely to be affected are told without undue delay (Art. 23(1)). National fine ceilings
are at least EUR 10 million or 2% of worldwide turnover (essential entities), or EUR 7 million or 1.4% (important
entities), whichever is higher (Art. 34).

### Evidence

Management approval, risk assessment, supplier reviews, incident log with decisions, drill, restore test, and the
written reasons for measures not applied.

### Changing

- **Proposed only:** COM(2026) 13 of January 20, 2026 would simplify NIS2 and add a small mid-cap category. The
  Parliament's draft report is dated September 22, 2026. Not adopted.
- **Proposed only:** the Digital Omnibus, COM(2025) 837, would send NIS2 and DORA incident reports through one EU entry
  point. The Council's position of October 21, 2026 prefers national entry points. Not adopted.

### Do not claim

- "NIS2 certified". Say: "We have mapped our controls to Article 21 and to Regulation 2024/2690."
- "We are not in the EU, so it does not apply." Offering listed services there can be enough.
- "The directive says X, so we are done." The national law decides.

### Sources

- Directive: https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng
- Implementing Regulation 2024/2690: https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj/eng
- Company size definition, Recommendation 2003/361/EC:
  https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32003H0361
- Amendment status:
  https://www.europarl.europa.eu/legislative-train/package-digital-package/file-targeted-amendments-to-the-nis2-directive
- Digital Omnibus status:
  https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package

## DORA

Regulation (EU) 2022/2554. In application since January 17, 2025.

### Does it apply?

- **Directly:** EU banks, insurers, investment firms, payment firms and similar financial entities.
- **Through contracts:** software, cloud and data vendors that serve them. This is the usual case for a software
  team.
- **Direct oversight of a vendor:** only if it is designated as critical (Art. 31).

**Quickest way out:** no EU financial customer.

### Build

What a vendor should be ready to sign and deliver. Rows marked "critical" apply when the service supports a critical
or important function of the customer (Art. 30(3)).

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| List of regions where the service runs and data is stored, with advance notice of changes | Change a region in a test: the customer notice goes out first | Art. 30(2)(b) | Control 20 (vendor register) |
| Return of all customer data in an easy format, on exit or insolvency | The customer runs a full export without help | Art. 30(2)(d) | Control 13 (export and exit) |
| Incident help at no extra cost, or at a price set beforehand | Contract states the price or that it is free; runbook names the contact | Art. 30(2)(f) | Control 19 (incident process) |
| Subcontracting terms for critical or important functions: allowed or not, and on what conditions | Contract states both; the subcontractor list matches real data flows | Art. 30(2)(a) | Control 20 (vendor register) |
| Service levels, security commitments, termination rights, notice periods, and terms for joining the customer's security training | Contract check against Art. 30(2) finds no gap | Art. 30(2)(c), (e), (h), (i) | Control 20 (vendor register) |
| Cooperation with the customer's regulators | Contract has the duty; a named contact and evidence pack exist | Art. 30(2)(g) | Control 19 (incident process) |
| Critical: measurable service targets and notice of anything that could affect them | Dashboard and alert match the contract targets | Art. 30(3)(a), (b) | Control 7 (monitoring and alerts) |
| Critical: tested continuity plan | Dated exercise with fixes | Art. 30(3)(c) | Control 15 (continuity plan), Control 14 (backup and restore test) |
| Critical: join the customer's threat-led penetration tests | Contract has the duty; agreed rules of engagement protect other tenants | Art. 30(3)(d) | Control 18 (vulnerability handling) |
| Critical: audit, inspection and access rights | Trial audit; alternative assurance is agreed where other clients are affected | Art. 30(3)(e) | Control 5 (audit log) |
| Critical: exit plan with a transition period | Exit rehearsal, timed | Art. 30(3)(f) | Control 13 (export and exit) |

### Deadlines

The regulation sets no hour count for vendors. Your customer, the financial entity, reports major incidents to its
authority (Art. 19) within these limits (Delegated Regulation (EU) 2025/301, Art. 5):

| Step | Time limit for the financial entity |
| --- | --- |
| Initial notification | **4 hours** after classifying the incident as major, and at most **24 hours** after becoming aware. If it is classified as major after those 24 hours: 4 hours after classification |
| Intermediate report | **72 hours** after the initial notification, with an update once regular activity is back |
| Final report | **1 month** after the intermediate report, or after its latest update |

A limit that falls on a weekend or bank holiday can move to noon of the next working day. Banks, trading venues,
central counterparties and NIS2 essential or important entities cannot use this for the first two steps.

Your customer needs early notice from you to meet these. We recommend agreeing on at most **24 hours** in the contract.

### Evidence

Signed addendum, region list and change notices, restore and continuity tests, subcontractor list, exit test, audit
reports.

### Changing

- **Proposed only:** the Digital Omnibus would change where incidents are reported. See NIS2 above. Not adopted.

### Do not claim

- "DORA certified". No such certificate was found in the regulation.
- "DORA regulates us" when you are only a vendor and not designated as critical.
- Say: "We sign the contract terms in DORA Article 30 and test our exit plan each year."

### Sources

- Regulation: https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng
- Incident time limits, Delegated Regulation 2025/301: https://eur-lex.europa.eu/eli/reg_del/2025/301/oj/eng

## Unconfirmed

- **NIS2 national laws.** Not checked country by country. Scope, registration and fines can differ.
