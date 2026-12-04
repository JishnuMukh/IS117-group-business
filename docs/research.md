# Group business research: student tutoring booking

**Status: DRAFT.** AI tools (Claude and Codex) helped draft and update this record, and the team is responsible for its content. The observations below are paraphrased from each page as it appeared on 2026-11-23. Jishnu checked them against the pages on 2026-12-03 (see the recheck log). Rajveer checked the Wyzant homepage on 2026-11-30 for pricing, scheduling information and the three-step explanation; that limited check is recorded below.

## Team

| Member | GitHub username |
| --- | --- |
| Jishnu Mukherjee | JishnuMukh |
| Rajveer Sharma | rajveer-r-sharma |

## Question

How can a student book one tutoring session without having to guess the price or the available times first?

## Business and one workflow

- Business (team agreement reported by Rajveer on 2026-12-03): a small tutoring service where students book one-on-one sessions with peer tutors.
- Workflow: a student picks a tutor, picks an open time slot, and confirms one session.
- Customer task to solve: confirm a single booking for a chosen tutor and time.

## Three references (dated sources)

Observations are what each page showed. Interpretations are tentative readings and are not proven. Page figures such as ratings and tutor counts are the sites' own claims and are not verified.

| ID | Reference | Link | Viewed |
| --- | --- | --- | --- |
| R1 | Wyzant (tutoring marketplace) | https://wyzant.com/ | 2026-11-23 |
| R2 | Varsity Tutors (tutoring marketplace) | https://www.varsitytutors.com/ | 2026-11-23 |
| R3 | Calendly (adjacent: scheduling tool, not a tutoring competitor) | https://calendly.com/ | 2026-11-23 |

### R1 Wyzant

- Observation: the homepage presents a large network of independent tutors and lists three steps (choose a tutor, share goals, book a lesson) without explaining them. It offers trending subject shortcuts and a Good Fit Guarantee on the first hour with a new tutor. It shows no prices, calendars or availability on the homepage.
- Interpretation (tentative): trust is emphasized, but a student must go further to learn the cost and the times.

### R2 Varsity Tutors

- Observation: the homepage leads with a chat box asking what the visitor needs help with, plus topic buttons. A section says a few quick questions lead to a recommended plan and a matched tutor. The page says the team can discuss tutoring options, availability and pricing, shows a phone number, and shows no prices, booking calendar or time slots. (Corrected 2026-12-03: the first draft said the homepage asked for a grade level first and had a short form; neither was found.)
- Interpretation (tentative): it guides students with questions, and defers times and price to a conversation.

### R3 Calendly (adjacent)

- Observation: hosts set availability, share a booking link, and the invitee picks a slot. Invitees can reschedule on their own, reminders are sent, and a deposit can be collected at booking. The homepage shows no pricing tiers.
- Interpretation (tentative): a useful pattern for the booking step only (slot choice and self-rescheduling). It is not a tutoring service, so its audience differs.

## Recheck log

- 2026-12-03, recheck of the live homepage text of each page. R3 matched the draft. R1 matched except that city shortcuts and a Find a Tutor link were not seen in the main page text (they may be in the header or footer, which were not read), so they were removed. R2 had one error (grade level first and a short form), corrected above. Pages may change over time.
- 2026-12-03, Jishnu opened R1, R2 and R3 himself and compared them with the draft as corrected above. Rajveer's separate Wyzant observation is recorded below.
- 2026-11-30, Rajveer Sharma (@rajveer-r-sharma) reported opening [Wyzant's homepage](https://www.wyzant.com/). He saw no pricing or available appointment times. Under “Finding the perfect tutor is easy,” he saw “Choose your tutor,” “Share your goals,” and “Book your lesson.” This observation covers the homepage and those details only.

## Evidence and assumptions

| Item | Status |
| --- | --- |
| R1 and R2 homepages show no price or open time slots | Jishnu reports checking both on 2026-12-03. Rajveer independently reported this homepage observation for R1 on 2026-11-30. |
| R3 shows slot picking and self-rescheduling | Jishnu reports checking R3 against the corrected draft on 2026-12-03. |
| Students want price and times before signing up | Assumption, not tested |
| Peer tutors would fit a small campus service | Assumption, not tested |

## Two positions

- **Position A, browse first:** show tutors, open slots and the session price together, so a student picks a slot directly. Strength: removes guessing. Risk: needs accurate availability data.
- **Position B, match first:** ask a few questions (subject, course level), then recommend a tutor and open slots. Strength: helps students who do not know whom to choose. Risk: adds steps before the student sees a price.
- Chosen (team agreement reported by Rajveer on 2026-12-03): Position A, because both tutoring references defer times and price while the booking reference shows slot choice. B stays a possible later feature.

## Two persona hypotheses (fictional, not interviews)

| | Persona 1: Maya | Persona 2: Chris |
| --- | --- | --- |
| Situation | First-year student with an exam in a week | Student who wants a weekly tutor for a hard course |
| Goal | Book one session this week | Reserve a recurring slot |
| Concern | Unsure of the price and open times before committing | Fit with a class schedule and how to reschedule |
| Information needed | Times, price, subject fit | Recurring availability, reschedule rules |
| Evidence or assumption | Hypothesis | Hypothesis |

## Audience choice

Persona 1, confirmed as the team focus by Rajveer on 2026-12-03. Her task, booking a single session, is small and observable. Persona 2 is deferred. This research does not show that students want this service, or how many would use it.

### Reason for the choice

Rajveer explained that showing the session price and open times before signup could prevent wasted time, build trust and reduce uncertainty about fees. He also suggested that delaying the price behind information and registration could cause visitors to leave. These are expected benefits to test; the homepage observation does not establish hidden fees or actual abandonment.

## Source to decision to check

- Observation: R1 and R2 do not show price or open slots on their homepages, and R3 shows slot choice and self-rescheduling.
- Proposed feature: a tutor page that lists open slots and the session price before any signup.
- Check (planned, not run): a reviewer starting at the tutor list finds a price and an open slot within 30 seconds.
- Still needs testing: whether students actually want price and times first. There is no customer evidence yet.

## Limits

Website observations do not establish demand, quality or pricing. The AI feature is optional and not planned yet.

## Contributions

| Member | Research | Review | Decision |
| --- | --- | --- | --- |
| Jishnu | Created the repository and invited Rajveer; directed the research on R1 to R3 and the first draft. | Checked R1 to R3 against the live pages on 2026-12-03 and compared them with the corrected draft. Reviewed Rajveer's request in issue #2 (Wyzant homepage) on 2026-12-03 and opened issue #5 asking Rajveer to review the Varsity Tutors observation. | Agreed with Rajveer on the proposed business; accepted the correction to the R2 observation. |
| Rajveer | Checked Wyzant’s homepage on 2026-11-30 for prices, appointment times and the three steps. | Compared those observations with the draft’s homepage claims. Opened issue #2 asking for a review of the Wyzant homepage observation. His own review of issue #5 is pending. | Supported showing price and times before signup to save time and reduce uncertainty; reported team agreement on Position A and the single-session customer on 2026-12-03. |

- Verification of the source observations: Jishnu's check of R1 to R3 done on 2026-12-03 (see the recheck log); Rajveer checked the Wyzant homepage on 2026-11-30 for pricing, scheduling information and the three-step explanation; that limited check is recorded above.

## Peer review

The two team members are reviewing each other's work. No outside classmate has reviewed the record.

- [Issue #2](https://github.com/JishnuMukh/IS117-group-business/issues/2): Rajveer's request for a source check of the Wyzant homepage (R1). Jishnu reviewed it on 2026-12-03 and questioned whether price and open times should come before tutor fit. The team's response, any linked change and the retry result are pending.
- [Issue #5](https://github.com/JishnuMukh/IS117-group-business/issues/5): Jishnu's request for a source check of the Varsity Tutors homepage (R2). Rajveer's own review is pending. An AI-assisted preliminary response was posted there on 2026-12-03 and is not counted as his review. Issue #4 was a duplicate and is closed.

## Open items

- Rajveer's own source check and assumption question on issue #5.
- Team response to each review (fix, investigate, save for later, or decline, with a reason), any resulting commit or PR linked to the issue, a request for the reviewer to retry, and the retry outcome before each issue is closed.
