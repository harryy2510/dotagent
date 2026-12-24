# Payments: PCI DSS 4.0.1

**Checked:** 2026-12-25 against the official texts below.

**Contents**

- [PCI DSS 4.0.1](#pci-dss-401)
  - [Does it apply?](#does-it-apply)
  - [Build](#build)
  - [Deadlines](#deadlines)
  - [Evidence](#evidence)
  - [Do not claim](#do-not-claim)
  - [Sources](#sources)
- [Unconfirmed](#unconfirmed)

## PCI DSS 4.0.1

**The standard itself was not read.** Its text is restricted. We read the PCI Security Standards Council's public
FAQs and blog posts, and its SAQ A form for version 4.0. The work is described in our own words. Get the current
standard and your own form from the council before you validate.

### Does it apply?

It applies to anyone who stores, processes or transmits card data, **or can affect its security**. A web page that
embeds or redirects to a payment form can affect it, even when no card number reaches your servers.

The council writes the standard. Card brands and acquirers (merchant banks) decide who validates, and how.

**Quickest way out:** you take no card payments, and no page or code of yours embeds, runs on or redirects to a
payment page, for yourself or for a customer.

**Which questionnaire (SAQ).** Your acquirer decides. This table only helps you prepare for that talk.

| Type | In plain words | Status |
| --- | --- | --- |
| A | Card functions fully outsourced to PCI DSS compliant providers, no electronic card data on your systems. Online, mail or phone orders only, never face to face | Confirmed |
| A-EP | Online shop whose site does not receive card data but can affect the payment page | Description unconfirmed |
| B, B-IP | Card terminals: imprint or dial-out (B), or standalone approved terminals kept apart from other device types (B-IP) | B-IP confirmed. B unconfirmed |
| C-VT, C | One virtual terminal typed by hand, or payment software on an internet-connected system | Description unconfirmed |
| P2PE, SPoC | Validated encrypted terminals (P2PE), or a phone or tablet with a secure card reader in a listed SPoC solution | SPoC confirmed. P2PE unconfirmed |
| D, merchant | Every other merchant | Description unconfirmed |
| D, service provider | **The only questionnaire a service provider may use** | Confirmed |

If you handle payments for your customers, check whether you are a service provider before you pick a form.

The version 4.0 form for SAQ A also asks an online merchant to confirm two things. Every part of the payment page comes
only and directly from the compliant provider. The merchant has reviewed that provider's attestation.

**Payment page scripts and SAQ A.** Requirements 6.4.3 and 11.6.1 cover scripts and page changes. SAQ A no longer
lists them. Instead, the merchant confirms that its site is not open to script attacks. That condition depends on
how the payment form reaches the customer:

| Your setup | Does the SAQ A script condition apply? | Are external scans still required under SAQ A? |
| --- | --- | --- |
| Provider's form embedded in your page (iframe) | **Yes** | Yes |
| Your page redirects to the provider | No | **Yes** |
| You only send a payment link, with no shop page | No | Not covered by the council's answer. Ask your acquirer |

If the condition applies, there are two ways to meet it. Pick one and keep the proof:

1. Use techniques like those in 6.4.3 and 11.6.1. You or a third party can run them.
2. Get confirmation from your PCI DSS compliant provider that its solution, installed as it instructs, protects
   your page from script attacks. Then install it exactly that way.

Leaving SAQ A does not remove 6.4.3 and 11.6.1. They are still part of PCI DSS. Check your own form.

### Build

"Practice" in the Source column means our own recommendation. The control names point to the shared control list.

| What to build | Test that proves it | Source | Control |
| --- | --- | --- | --- |
| Card fields served only from the provider's domain | In the browser, every card field loads from the provider's domain; a scan of your own markup and components finds no card input | Practice | Control 23 (page and script integrity) |
| No card number in logs, databases, support tools or analytics | A test card number run through checkout is found nowhere | Practice | Control 6 (logging without personal data) |
| An inventory of every script on the payment page, with approval and reason | The inventory equals the scripts the browser really loads, and each entry has an approval and a reason | 6.4.3, our words | Control 23 (page and script integrity) |
| A way to prove that each script was not altered | A changed script is blocked or reported | 6.4.3, our words | Control 23 (page and script integrity) |
| Detection of changes to the page and its security headers, as the browser receives them | In a test, remove a header, then change a script on the page; a person is alerted each time | 11.6.1, our words | Control 7 (monitoring and alerts) |
| A strict content security policy on the payment page | An unlisted script is blocked and raises an alert | Practice | Control 23 (page and script integrity) |
| No tag manager or chat widget on the payment page, unless approved | The build fails when one is added without an entry | Practice | Control 16 (change control) |
| External scans of shop pages by a vendor on the council's approved list | Passing reports, no more than 3 months apart, name your live domains | FAQ 1604 (11.3.2) | Control 18 (vulnerability handling) |
| The provider's written confirmation, if you chose that route | The installed version and settings match its instructions | FAQ 1588 | Control 20 (vendor register) |
| Verified webhooks from the provider | An unsigned event and a replayed event are refused | Practice | Control 9 (key and secret handling) |
| A list of which party handles each requirement | Every requirement on your form has one named owner | Practice | Control 20 (vendor register) |

We also recommend few scripts on a page that redirects. A changed script there could send the customer elsewhere.

A server-side check of your own templates does not cover 11.6.1. The check has to look at what the browser receives.

### Deadlines

| Duty | Time |
| --- | --- |
| Requirements 6.4.3 and 11.6.1 | In force since **March 31, 2025** |
| SAQ A script condition | In force since **March 31, 2025** |
| Page change detection (11.6.1) | At least every **7 days**, or a frequency your own risk analysis supports |
| External scans (11.3.2, 11.3.2.1) | At least every **3 months**, and after any significant change |
| Validation | On the schedule your acquirer or card brand sets |

If you choose a frequency other than 7 days, write the risk analysis first and keep it with the evidence.

### Evidence

- The completed questionnaire and attestation.
- Approved scanning vendor reports for the shop pages.
- The script inventory with approvals and reasons, and the dated runs of the change check.
- Tamper alerts and what was done about each one.
- The provider's current attestation and, if used, its confirmation about script attacks.
- The list of which party handles each requirement.

### Do not claim

| Do not say | Why | Say, when true |
| --- | --- | --- |
| "PCI compliant because we use [provider]" | You still validate your own part | "Card data is handled by [provider]. We validate with SAQ [type], last on [date]" |
| "PCI certified" | You validate with a questionnaire or a report | "We completed SAQ [type] for PCI DSS 4.0.1 on [date]" |
| "We never touch cards, so PCI does not apply" | You can affect the security of the payment page | "Card numbers do not reach our servers. We validate with SAQ [type]" |
| "Hosted fields mean SAQ A" | The acquirer decides, and embedded forms carry the script condition | "We expect SAQ A. Our acquirer confirmed it on [date]" |
| "We completed SAQ A", from a service provider | A service provider may only use SAQ D for service providers | "We completed SAQ D for service providers on [date]" |

### Sources

- FAQ 1588, script condition in SAQ A, February 2025: https://www.pcisecuritystandards.org/faqs/1588/
- FAQ 1604, external scans in SAQ A, June 2026: https://www.pcisecuritystandards.org/faqs/1604
- FAQ 1133, why there are several questionnaires: https://www.pcisecuritystandards.org/faqs/1133
- SAQ A changes, January 30, 2025:
  https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a
- Questionnaires for version 4:
  https://blog.pcisecuritystandards.org/pci-dss-v4-whats-new-with-self-assessment-questionnaires
- SAQ A for version 4.0 (older form): https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-A.pdf

## Unconfirmed

| Point | Why | What to do |
| --- | --- | --- |
| Descriptions of SAQ A-EP, B, C-VT, C, P2PE and D for merchants | The version 4.0.1 instructions would not open. The names are confirmed | Read the eligibility page of each form |
| Exact content of 6.4.3, 11.3.2, 11.3.2.1 and 11.6.1, and the two extra SAQ A confirmations, in version 4.0.1 | Read in the council's SAQ A for version 4.0 | Check the current standard and form |
