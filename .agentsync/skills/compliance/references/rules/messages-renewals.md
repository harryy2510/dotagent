# Texts, calls, commercial email and automatic renewals

**Checked:** 2026-12-25 against the official texts below.

US rules, plus Canada's anti-spam law. European marketing consent sits in `gdpr-uk.md`. State telemarketing laws
are not covered here.

## Contents

- [Texts and calls: TCPA](#texts-and-calls-tcpa)
- [Commercial email: CAN-SPAM](#commercial-email-can-spam)
- [Commercial messages to Canada: CASL](#commercial-messages-to-canada-casl)
- [Automatic renewal and cancellation](#automatic-renewal-and-cancellation)
- [Unconfirmed](#unconfirmed)

## Texts and calls: TCPA

The rule is 47 CFR 64.1200. Its opt-out rules changed on **November 25, 2026**. Older advice is wrong on them.

### Does it apply?

Yes, if any of these is true:

- You call or text mobile numbers with an autodialer, or call mobile or home numbers with an artificial or
  prerecorded voice (§ 64.1200(a)(1), (a)(3)). An autodialer is equipment that can store or produce numbers with a
  random or sequential number generator and dial them (§ 64.1200(f)(2)).
- You send marketing calls or texts to residential subscribers, mobile numbers included, or to numbers on the
  national do-not-call registry (§ 64.1200(c), (d), (e)).
- You send advertising faxes (§ 64.1200(a)(4)).
- Someone else sends these messages for you. The seller stays liable for missed do-not-call requests
  (§ 64.1200(d)(3)).

**Quickest way out:** you send no texts or advertising faxes, and make no automated or marketing calls.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Signed written consent before automated marketing. It names the seller and the number, and says consent is not a condition of purchase. An electronic signature counts. Nonprofits and HIPAA health care messages to mobile numbers need consent, but not signed consent | A marketing send to a number with no consent record is refused. A stored record shows the signed text, seller and number | § 64.1200(a)(2), (a)(3), (f)(9) | Control 22 (consent record) |
| Consent before automated informational messages to mobile numbers, unless a listed exemption fits | Same refusal for informational sends | § 64.1200(a)(1), (a)(9) | Control 22 (consent record) |
| One suppression list that every sender checks at send time, vendors included | Reply STOP to a marketing text. No marketing text or call then leaves any system | § 64.1200(a)(10), (d)(3) | Control 22 (consent record) |
| When a reply is a way to opt out, recognize all seven words: **stop, quit, end, revoke, opt out, cancel, unsubscribe** | Each word, in any letter case, records an opt-out | § 64.1200(a)(10)(ii) | Control 22 (consent record) |
| Name your exclusive way to opt out in **every** message, or accept any reasonable way. Only three kinds can be exclusive: voice or key press on a call, a reply with a listed word, or your website or phone number | Template check fails when an exclusive way is set and its line is missing. If no exclusive way is named, an emailed or spoken opt-out is recorded too | § 64.1200(a)(10), (a)(11) | Control 16 (change control) |
| If replies cannot be received, say so in each text and give another way to opt out | A one-way sender cannot send a template without that notice | § 64.1200(a)(10) | Control 16 (change control) |
| Store the category of every message: marketing, or a named kind of informational | A stop on a marketing text ends all marketing. A stop on a delivery notice ends at least delivery notices | § 64.1200(a)(10) | Control 10 (data inventory) |
| Send window of **8 a.m. to 9 p.m.** in the recipient's local time. The rule leaves out people who gave permission or have an established business relationship. We recommend the window for all marketing | A send at 7:59 a.m. or 9:01 p.m. local time is held. An unknown time zone is held | § 64.1200(c)(1), (e), (f)(15) | Control 16 (change control) |
| Check the national do-not-call registry with a copy at most **31 days** old. Exceptions: signed written permission, or a purchase in the last 18 months or inquiry in the last 3 months, until the person asks you to stop | A listed number with no exception is refused. A send with an older copy is blocked | § 64.1200(c)(2), (f)(5), (f)(15) | Control 20 (vendor register) |
| Every prerecorded call says first who is calling. Marketing calls, and exempt calls to homes, then offer a key press or voice opt-out within 2 seconds, and leave a toll-free opt-out number on voicemail | Recorded test calls, one answered and one sent to voicemail | § 64.1200(b)(1), (b)(3) | Control 16 (change control) |

Two exemptions engineers use, both only when the message is free to the recipient (§ 64.1200(a)(9)). Each text
names the sender, gives contact details, offers STOP and stays near 160 characters:

- **Health care providers:** appointment, lab, prescription and similar notices. At most 1 a day and 3 a week,
  no marketing and no billing.
- **Financial institutions:** fraud, breach and money transfer alerts. At most 3 messages per event over 3 days,
  no marketing and no debt collection.

We recommend consent and one opt-out path even where an exemption fits.

### Deadlines

| Event | Limit | Citation |
| --- | --- | --- |
| Opt-out, the general limit | Reasonable time, at most **10 business days** from receipt | § 64.1200(a)(10), (a)(11) |
| Opt-out from an **exempt** health care or bank message | **Immediately** | § 64.1200(a)(9)(iii)(H), (iv)(H) |
| Opt-out from an exempt package delivery notice | At most 6 business days | § 64.1200(a)(9)(i)(F) |
| Do-not-call request to your company | List it at once, honor it within 10 business days, keep it **5 years** | § 64.1200(d)(3), (d)(6) |
| Text confirming an opt-out | One, with no marketing. Within **5 minutes** is presumed fine; later needs a reason | § 64.1200(a)(12) |
| Fax advertising opt-out | At most 30 days | § 64.1200(a)(4)(v) |

We recommend one setting: suppress within minutes, for every message type.

### Evidence

- Consent record: person, number, exact text and version, time, page or call, signature.
- Opt-out log with time received, time applied, channel and category.
- Message templates by version, send logs with local time, and registry download dates.
- Written do-not-call policy, which must be available on demand (§ 64.1200(d)(1)), and training records.

People can sue. The law sets **$500 per violation** of the consent rules, and up to $500 per violation of the
do-not-call rules after more than one call in 12 months. A court can raise either to three times that for
willful or knowing violations (47 U.S.C. 227(b)(3), (c)(5)).

### Changing

- **Adopted, not yet in force:** nothing found. The date of January 31, 2027 in older articles no longer
  matters. The November 25, 2026 rule replaced that delayed provision (91 FR 67214).
- **Proposed, not law** (91 FR 67239, reply comments due December 28, 2026). The agency asks for views and gives no
  draft rule text on: a shorter opt-out limit, with 7 business days suggested; required two-way texting; a
  required "stop everything" option; clearer rules for affiliates.

### Do not claim

| False | Why | Say, when true |
| --- | --- | --- |
| "They gave us their number, so we have consent" | Automated marketing needs signed written consent with set wording | "We send marketing texts only to people who signed our text consent" |
| "STOP must end every message" | On an informational text it may cover that category only. On a marketing text it ends all marketing | "Reply STOP to end marketing texts" |
| "We have 10 days to act" | That is the outer limit, and some exempt messages have none | "Opt-outs normally apply within minutes" |

### Sources

- 47 CFR 64.1200: https://www.ecfr.gov/current/title-47/section-64.1200
- Final rule, October 26, 2026: https://www.federalregister.gov/documents/2026/10/26/2026-21821/enhancing-the-ability-of-consumers-to-control-robocalls
- Proposal, October 26, 2026: https://www.federalregister.gov/documents/2026/10/26/2026-21820/modernizing-the-ability-of-consumers-to-control-robocalls
- 47 U.S.C. 227: https://www.govinfo.gov/content/pkg/USCODE-2024-title47/html/USCODE-2024-title47-chap5-subchapII-partI-sec227.htm

## Commercial email: CAN-SPAM

### Does it apply?

Yes, to every email whose main purpose is to advertise or promote a product or service. **Business-to-business
email is included.** The main purpose is commercial when a mixed message has a promotional subject line, or when
the account content does not come first. When ads are mixed with other content, such as news, a promotional subject
line or the overall impression of the body decides (16 CFR 316.3).

**Quickest way out:** the message contains only transaction or relationship content from the list in 16 CFR
316.3(c), such as a receipt, a security notice or a change in terms. Its sender details must still be true.

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| True sender, reply address and domain. Subject line matches the content | Template review records both checks | 15 U.S.C. 7704(a)(1), (a)(2) | Control 16 (change control) |
| Clear statement that it is an ad, unless the person gave prior affirmative consent | Template check fails without it | 15 U.S.C. 7704(a)(5) | Control 16 (change control) |
| Valid postal address of the sender | Template check fails without it | 15 U.S.C. 7704(a)(5); 16 CFR 316.2(p) | Control 16 (change control) |
| Clear unsubscribe notice in **every** commercial email. It works by one reply or **one page**: no fee, no sign-in, nothing asked beyond the email address and choices | Template check fails without it. Unsubscribe works in a private window with no account | 15 U.S.C. 7704(a)(3), (a)(5); 16 CFR 316.5 | Control 22 (consent record) |
| A choice to stop **all** marketing on any preference page | The option exists and works | 15 U.S.C. 7704(a)(3)(B) | Control 22 (consent record) |
| Suppression applies to vendors. An opted-out address is never sold or shared, except to help you comply | An import of an opted-out address stays suppressed. A list export leaves it out | 15 U.S.C. 7704(a)(4) | Control 20 (vendor register) |
| Each template is classed as commercial or transactional, with a reason | An unclassified template cannot be sent | 16 CFR 316.3 | Control 10 (data inventory) |

### Deadlines

| Event | Limit | Citation |
| --- | --- | --- |
| Honor an unsubscribe | At most **10 business days** after receipt | 15 U.S.C. 7704(a)(4)(A) |
| Keep the unsubscribe link working | At least **30 days** after sending | 15 U.S.C. 7704(a)(3)(A)(ii) |

### Evidence

Suppression log, templates with their class and reason, unsubscribe test results, and email vendor contracts. You
stay responsible for mail a vendor sends for you. Penalties reach **$53,088 per email**, the figure for penalties
assessed after January 17, 2025 and still the one in 16 CFR 1.98.

### Do not claim

| False | Why | Say, when true |
| --- | --- | --- |
| "B2B email is exempt" | The FTC says the law makes no such exception | "Every marketing email has an unsubscribe link" |
| "It is a product update, so no unsubscribe" | The main purpose decides, not the label | "Service notices contain no promotion" |

### Sources

- 15 U.S.C. 7704: https://www.govinfo.gov/content/pkg/USCODE-2024-title15/html/USCODE-2024-title15-chap103-sec7704.htm
- 16 CFR Part 316: https://www.ecfr.gov/current/title-16/part-316
- FTC guide: https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business
- Penalty amounts, 16 CFR 1.98: https://www.ecfr.gov/current/title-16/section-1.98

## Commercial messages to Canada: CASL

### Does it apply?

Yes, if a commercial message (email, text or direct message to an account) is sent from **or opened on** a
computer in Canada (s. 12(1)). Mail sent from Canada to other countries counts too. One promotional purpose
among several is enough (s. 1(2)). A message that asks for consent to send marketing is itself commercial (s.
1(3)). Selling only to businesses is not a way out by itself.

**Main exemptions from the message rules** (SOR/2013-221, s. 3). Check the exact conditions before you rely on
one:

- Staff of one organization write to staff of another, the two organizations have a relationship, and the
  message concerns the activities of the one that receives it.
- The message answers a request, inquiry or complaint, or the person asked for it.
- The message gives notice of a legal right or duty, or enforces one.
- It goes to a secure, limited-access account where only the account provider can send messages.
- It stays inside a messaging service that clearly shows the sender's details and an unsubscribe in its
  interface, and the person consented, expressly or by implication.
- You reasonably believe it will be opened in a listed country, such as the United States, and it follows that
  country's similar law.

**Quickest way out:** you send nothing from Canada, and nobody opens your messages there.

**Service messages:** a commercial message that **only** confirms a purchase, gives safety or recall facts, or
gives facts about an ongoing account needs no consent. The act removes only the consent duty (s. 6(6)), so the
sender's details and a way to unsubscribe are still needed. A message with no commercial purpose is outside
these rules (s. 1(2)). We recommend sender details and an unsubscribe in both kinds.

**Maximum penalty:** C$10 million per violation for a company, C$1 million for an individual (s. 20(4)).
Directors, officers and agents are liable too if they directed, authorized, accepted or took part in the
violation (s. 31).

### Build

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Consent **before** the first message. The US opt-out approach is not enough. Implied consent has a closed list of grounds. The main ones are a purchase in the last 2 years, a written contract that is current or ended in the last 2 years, an inquiry in the last 6 months, and some published or disclosed business addresses. The first message after a personal referral can be exempt | A Canadian contact with no express consent and no recorded ground is sent no marketing | s. 6(1), 10(9), 10(10), 10(13); SOR/2013-221, s. 4 | Control 22 (consent record) |
| Proof of consent: the burden is on you. Store who, when, how, the text shown and the purpose. A request for express consent gives the purpose, your name, mailing address, a phone, email or web contact, and says consent can be withdrawn | Rebuild the record for any address; the stored request has each item | s. 10(1), 13; SOR/2012-36, s. 4 | Control 22 (consent record) |
| Implied consent from a purchase or inquiry expires on its own. For a subscription, account or loan, the 2 years start when it **ends** | A contact whose one-time purchase was over 2 years ago, or whose inquiry was over 6 months ago, drops out of the audience. An active subscriber stays in | s. 10(10), 10(14) | Control 11 (retention) |
| Every commercial message that is not exempt names the sender, gives a mailing address plus a phone, email or web contact, and has a free, easy unsubscribe. If they do not fit, a clear link to a free web page is allowed | Template check fails without any of the three, commercial service messages included | s. 6(2), 6(6), 11(1); SOR/2012-36, s. 2, 3 | Control 16 (change control) |
| Express consent before your business installs software on someone else's computer, with its function described. Unexpected functions, such as hidden data collection, need a separate notice and written acknowledgment. Regulator staff say software that people install themselves is outside, but its hidden functions and background updates are not. Cookies, HTML and JavaScript count as agreed to if the person's conduct fits | The installer does nothing before the person agrees; a background update with no consent on record does not run | s. 8, 10(1), 10(3) to (5), 10(7), 10(8); SOR/2012-36, s. 5 | Control 22 (consent record) |

### Deadlines

| Event | Limit | Citation |
| --- | --- | --- |
| Honor an unsubscribe | Without delay, at most **10 business days** after it was sent | s. 11(3) |
| Keep the unsubscribe link and contact details working | At least **60 days** after sending | s. 6(3), 11(2) |

### Evidence

Consent records, unsubscribe log with times, and template checks. Due diligence is a defense (s. 33).

### Do not claim

| False | Why | Say, when true |
| --- | --- | --- |
| "We follow CAN-SPAM, so Canada is covered" | Canada needs consent first, express or implied | "We send marketing email to people in Canada only with consent" |

### Sources

- Act, current to 2026-12-07: https://laws-lois.justice.gc.ca/eng/acts/E-1.6/FullText.html
- Exemptions, SOR/2013-221: https://laws-lois.justice.gc.ca/eng/regulations/SOR-2013-221/FullText.html
- Message and consent details, SOR/2012-36: https://laws-lois.justice.gc.ca/eng/regulations/SOR-2012-36/FullText.html
- Regulator staff guidance, not binding: https://crtc.gc.ca/eng/com500/faq500.htm and on software: https://crtc.gc.ca/eng/internet/install.htm

## Automatic renewal and cancellation

### Does it apply?

Yes, if a consumer's plan renews or continues until canceled, or a free trial turns into a paid plan.

| Law | Reaches |
| --- | --- |
| **ROSCA**, 15 U.S.C. 8403 | Online sales to consumers where silence means they keep paying |
| **California**, BPC 17600 to 17606 | Offers to consumers in California, for personal, family or household use (17601(a)(4)). Banks, insurers, and services from firms regulated by the FCC or the state utility commission are among those exempt (17605). The 2025 changes cover contracts made, amended or extended on or after July 1, 2025 (17602(j)) |
| **New York State**, GBL 527 and 527-a | Offers to consumers in the state, same household test. Banks, firms regulated by the Department of Financial Services and some others are exempt (527-a(4)) |
| **New York City**, 6 RCNY 5-110 to 5-110.3 | Offers to consumers, in force since **October 1, 2026**, with similar exemptions |

The FTC's 2024 "click to cancel" rule was **vacated** on July 8, 2025. The older rule is back in 16 CFR Part 425
and covers only plans that announce and then ship merchandise. The laws in the table still apply. The city's
notice lists other states with cancellation laws. They were not read here.

**Quickest way out:** nothing renews. Selling only to businesses takes you outside the California and New York State
laws, but do not rely on it for ROSCA. In October 2026 the FTC sued a seller under ROSCA over subscriptions sold to
small businesses. The case is pending.

### Build

One flow that meets all four laws.

| What to build | Test that proves it | Citation | Control |
| --- | --- | --- | --- |
| Price, frequency, renewal, cancel deadline and how to cancel, next to the consent button and **before** billing details | Screenshot per version shows them beside the button, before the billing step | ROSCA (1); CA 17602(a)(1); NY 527-a(1)(a) | Control 16 (change control) |
| Express consent to the renewal terms before any charge | A charge with no consent record is refused | ROSCA (2); CA 17602(a)(2), (a)(4) | Control 22 (consent record) |
| A confirmation the person can keep, with terms and cancel steps | Every test sign-up, trials included, receives one with all of these | CA 17602(a)(3); NY 527-a(1)(c) | Control 22 (consent record) |
| Cancel online whenever sign-up was online, through a clear button or link. California also accepts a ready-made email the person can send | A test plan is canceled fully online, with no call or chat, in no more steps than signing up | CA 17602(d)(1); NY 527-a(1)(d) | Control 16 (change control) |
| Cancel in **every** channel that accepts sign-ups. For in-person sign-ups, New York City requires an online way too. The state accepts online or phone | One cancel test per channel | NY 527-a(1)(d-1); 6 RCNY 5-110.1(d) | Control 16 (change control) |
| A way to cancel for people who cannot sign in | Canceling works by phone, email or another listed way | CA 17602(d)(3) | Control 16 (change control) |
| Any online save offer shows a "click to cancel" button, or similar words, on the same screen | The button is visible with the offer and ends the plan | CA 17602(e)(2) | Control 16 (change control) |
| Jobs that send renewal, trial and price notices inside the windows below | Clock test for each window, by state | See Deadlines | Control 11 (retention) |

### Deadlines

| Notice or record | California 17602 | New York State 527-a(1). New York City matches in 6 RCNY 5-110.1(g) to (i) |
| --- | --- | --- |
| Yearly plan about to renew | 15 to 45 days before **renewal** (b)(2) | 15 to 45 days before the **cancel deadline**, when the first term is a year or more and the renewal 6 months or more (f) |
| Trial ending | 3 to 21 days before the end, for trials **and promotional prices** over 31 days (b)(1) | 3 to 21 days before the **cancel deadline**, for trials over a month (h) |
| Price rise | 7 to 30 days before (g)(2) | 5 business days to 30 days before (g). This covers any material change, not only price. The state also wants consent, **or** a cancel right for at least 14 days after the charge with a pro rata refund (b-1) |
| Yearly reminder | Yes (h) | Not in this section |
| Voicemail asking to cancel | Cancel or call back within **1 business day** (c)(2)(B) | No number; no unreasonable delay (e) |
| Proof of consent | 3 years, or 1 year after the contract ends, whichever is longer (a)(6) | Not stated |

We recommend for everyone: renewal notice 30 days before the cancel deadline, trial notice 7 days before it, price
notice 14 to 30 days before the change with fresh consent, and a yearly reminder. These dates fit both states only if
the cancel deadline is at most 14 days before the renewal or the end of the trial.

### Evidence

Screenshots of sign-up and cancel by version, consent records, notice logs, time-to-cancel measurements, and
refunds. New York City can order repayment of charges made after the **first attempt** to cancel (6 RCNY 5-110.2),
so log attempts as well as completed cancellations.

### Changing

- **Adopted, not yet in force:** nothing found.
- **Not yet proposed:** on March 13, 2026 the FTC published an advance notice asking whether to change its rule.
  Comments closed April 13, 2026. We found no proposed rule since.

### Do not claim

| False | Why | Say, when true |
| --- | --- | --- |
| "Click to cancel was struck down, so we can require a call" | ROSCA, California, New York State and New York City still apply | "Cancel online at any time from your account" |
| "Cancel anytime", when it takes a chat or a call | The cancel route must match the sign-up route | Name the steps |

### Sources

- ROSCA, 15 U.S.C. 8403: https://www.govinfo.gov/content/pkg/USCODE-2024-title15/html/USCODE-2024-title15-chap110-sec8403.htm
- FTC lawsuit under ROSCA over small business subscriptions, October 29, 2026. Pending. Listed in the FTC's
  press releases of that day: https://www.ftc.gov/news-events/news/press-releases
- California 17602: https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=17602
- California 17601: https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=17601
- California 17605: https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=17605
- New York GBL 527-a: https://www.nysenate.gov/legislation/laws/GBS/527-A
- New York City rule page: https://rules.cityofnewyork.us/rule/cancellation-of-subscriptions/
- New York City adopted text: https://rules.cityofnewyork.us/wp-content/uploads/2026/07/DCWP-NOA-Cancellation-of-Subscriptions.pdf
- 16 CFR Part 425: https://www.ecfr.gov/current/title-16/part-425
- FTC advance notice, March 13, 2026: https://www.federalregister.gov/documents/2026/03/13/2026-04952/rule-concerning-the-use-of-prenotification-negative-option-plans

## Unconfirmed

- Whether courts will agree that ROSCA protects business customers. We found no ruling.
- Whether California or New York has passed renewal changes that start after today. The official pages show only
  current text, and a search found none.
- State telemarketing and renewal laws outside California and New York. They can be stricter.
