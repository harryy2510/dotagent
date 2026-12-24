# What applies

Answer the questions, then read only the files they point to. A "no" removes the whole file. Write the
answers down in the repository's own instructions, so nobody has to ask again.

A law applies because of what you do, not because you signed something or put a badge on a page.

| #   | Question                                                                                                          | If yes, read                                                          |
| --- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 1   | Do people in the EU, UK or Switzerland use it, or do we watch what they do?                                       | [gdpr-uk](rules/gdpr-uk.md)                                           |
| 2   | Do people in the US use it?                                                                                       | [us-privacy](rules/us-privacy.md)                                     |
| 3   | Do people in Canada, Brazil, India, Australia, Japan, China, Singapore or South Korea use it?                     | [world-privacy](rules/world-privacy.md)                               |
| 4   | Could children use it?                                                                                            | [us-privacy](rules/us-privacy.md), [gdpr-uk](rules/gdpr-uk.md)        |
| 5   | Do we hold health data for a US clinic, insurer or their vendor?                                                  | [hipaa](rules/hipaa.md), then [us-health](rules/us-health.md)         |
| 6   | Do we collect anything about health, fitness, mood, cycle or sex life directly from people?                       | [us-health](rules/us-health.md)                                       |
| 7   | Do we take card payments, or build a page that leads to one?                                                      | [payments](rules/payments.md)                                         |
| 8   | Does an AI feature talk to people, make things for them, or help decide about them?                               | [ai](rules/ai.md)                                                     |
| 9   | Do we ship software or devices that run on the customer's side in the EU, or serve EU banks or essential services? | [eu-product](rules/eu-product.md)                                     |
| 10  | Do we lend, move money, advise on it, keep broker records, hold student records, or scan faces or voices?         | [us-industry](rules/us-industry.md)                                   |
| 11  | Do we send texts or marketing email, or renew subscriptions?                                                      | [messages-renewals](rules/messages-renewals.md)                       |
| 12  | Does a US federal agency, or a defense contractor, use it?                                                        | [us-government](rules/us-government.md)                               |
| 13  | Do businesses ask for SOC 2, ISO 27001 or HITRUST?                                                                | [assurance](rules/assurance.md)                                       |
| 14  | Does the public use it, or a government, a school or an EU consumer?                                              | [accessibility](rules/accessibility.md)                               |
| 15  | Do people accept terms by clicking, or do we sell outside the US?                                                 | [contracts-export](rules/contracts-export.md)                         |

SOC 2, ISO, HITRUST, NIST CSF and the NIST AI framework are voluntary. They bind when a contract names them.

## Classes of data

| Class             | Means                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| `standard`        | Says nothing about a person                                                                                   |
| `pii`             | Can be linked to a person: names, emails, IDs, IP addresses, device data, pseudonyms                          |
| `sensitive`       | Personal data the law guards more: health, biometrics, precise location, beliefs, sex life, children, finances |
| `consumer_health` | Health data that people gave us directly, outside HIPAA. State laws and the FTC apply                         |
| `phi`             | Health data held as, or for, a HIPAA covered entity                                                           |

The same heart rate is `phi` in a clinic's app and `consumer_health` in a fitness app. The rules differ, so the
class has to. Unknown means the strictest class it could be.

## Role

- **Controller**, or "business": decides why and how the data is used. Answers people directly.
- **Processor**, "service provider" or "business associate": acts on a customer's instructions. Helps the
  customer answer, tells them about breaches, and passes the same terms to its own vendors.

One product is often both: controller for its own accounts, processor for what customers store in it. Decide for
each kind of data, not for the company.

## Not covered in detail

These have no rule file. If one applies, say so, read the official text and get advice. Do not guess.

- **New York financial licenses, 23 NYCRR 500:** anyone who needs a license, registration, charter or similar
  approval under New York's banking, insurance or financial services law. A few are fully exempt (500.19).
  Report an incident within **72 hours** of determining it happened, and an extortion payment within **24
  hours** of paying. File a yearly notice by April 15. https://www.dfs.ny.gov/cybersecurity/submissions
- **US state and local government buyers:** they may ask for GovRAMP, a separate program from FedRAMP.
  https://govramp.org/
- **Police data (CJIS), state student privacy laws, and face or voice laws in Texas and Washington.**
- **National rules:** each EU country's NIS2 law, consent age and cookie rules, and state telemarketing laws.
- **Extra badges buyers mention:** SOC 3 (a report on the same topics as SOC 2, with less detail, that can be
  shared freely), ISO/IEC 27017 (security controls for cloud services, new edition July 2026) and ISO/IEC
  27018 (personal data that a public cloud processes for its customers). Voluntary, like the ones above.
  https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-3 and
  https://www.iso.org/standard/27017 and https://www.iso.org/standard/27018
