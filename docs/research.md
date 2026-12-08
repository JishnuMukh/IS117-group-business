# Group business research: student tutoring booking

**Status: DRAFT.** AI tools (Claude and Codex) helped draft and update this record and build the demo site, and the team is responsible for its content. The observations below are paraphrased from each page as it appeared on 2026-11-23. Jishnu checked them against the pages on 2026-12-03 (see the recheck log). Rajveer checked the Wyzant homepage on 2026-11-30 for pricing, scheduling information and the three-step explanation; that limited check is recorded below.

## Team

| Member           | GitHub username  |
| ---------------- | ---------------- |
| Jishnu Mukherjee | JishnuMukh       |
| Rajveer Sharma   | rajveer-r-sharma |

## Question

How can a student book one tutoring session without having to guess the price or the available times first?

## Business and one workflow

- Business (team agreement reported by Rajveer on 2026-12-03): a small tutoring service where students book one-on-one sessions with peer tutors.
- Workflow: a student picks a tutor, picks an open time slot, and confirms one session.
- Customer task to solve: confirm a single booking for a chosen tutor and time.

## Three references (dated sources)

Observations are what each page showed. Interpretations are tentative readings and are not proven. Page figures such as ratings and tutor counts are the sites' own claims and are not verified.

| ID  | Reference                                                       | Link                           | Viewed     |
| --- | --------------------------------------------------------------- | ------------------------------ | ---------- |
| R1  | Wyzant (tutoring marketplace)                                   | https://wyzant.com/            | 2026-11-23 |
| R2  | Varsity Tutors (tutoring marketplace)                           | https://www.varsitytutors.com/ | 2026-11-23 |
| R3  | Calendly (adjacent: scheduling tool, not a tutoring competitor) | https://calendly.com/          | 2026-11-23 |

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

| Item                                                 | Status                                                                                                                     |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| R1 and R2 homepages show no price or open time slots | Jishnu reports checking both on 2026-12-03. Rajveer independently reported this homepage observation for R1 on 2026-11-30. |
| R3 shows slot picking and self-rescheduling          | Jishnu reports checking R3 against the corrected draft on 2026-12-03.                                                      |
| Students want price and times before signing up      | Assumption, not tested                                                                                                     |
| Peer tutors would fit a small campus service         | Assumption, not tested                                                                                                     |

## Two positions

- **Position A, browse first:** show tutors, open slots and the session price together, so a student picks a slot directly. Strength: removes guessing. Risk: needs accurate availability data.
- **Position B, match first:** ask a few questions (subject, course level), then recommend a tutor and open slots. Strength: helps students who do not know whom to choose. Risk: adds steps before the student sees a price.
- Chosen (team agreement reported by Rajveer on 2026-12-03): Position A, because both tutoring references defer times and price while the booking reference shows slot choice. B stays a possible later feature.

## Two persona hypotheses (fictional, not interviews)

|                        | Persona 1: Maya                                      | Persona 2: Chris                                   |
| ---------------------- | ---------------------------------------------------- | -------------------------------------------------- |
| Situation              | First-year student with an exam in a week            | Student who wants a weekly tutor for a hard course |
| Goal                   | Book one session this week                           | Reserve a recurring slot                           |
| Concern                | Unsure of the price and open times before committing | Fit with a class schedule and how to reschedule    |
| Information needed     | Times, price, subject fit                            | Recurring availability, reschedule rules           |
| Evidence or assumption | Hypothesis                                           | Hypothesis                                         |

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

| Member  | Research                                                                                           | Review                                                                                                                                                                                                                                                | Decision                                                                                                                                                                  |
| ------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Jishnu  | Created the repository and invited Rajveer; directed the research on R1 to R3 and the first draft. | Checked R1 to R3 against the live pages on 2026-12-03 and compared them with the corrected draft. Reviewed Rajveer's request in issue #2 (Wyzant homepage) on 2026-12-03 and opened issue #5 asking Rajveer to review the Varsity Tutors observation. | Agreed with Rajveer on the proposed business; accepted the correction to the R2 observation.                                                                              |
| Rajveer | Checked Wyzant’s homepage on 2026-11-30 for prices, appointment times and the three steps.         | Compared those observations with the draft’s homepage claims. Opened issue #2 asking for a review of the Wyzant homepage observation. His own review of issue #5 is pending.                                                                          | Supported showing price and times before signup to save time and reduce uncertainty; reported team agreement on Position A and the single-session customer on 2026-12-03. |

- Verification of the source observations: Jishnu's check of R1 to R3 done on 2026-12-03 (see the recheck log); Rajveer checked the Wyzant homepage on 2026-11-30 for pricing, scheduling information and the three-step explanation; that limited check is recorded above.

## Peer review

The two team members are reviewing each other's work. No outside classmate has reviewed the record.

- [Issue #2](https://github.com/JishnuMukh/IS117-group-business/issues/2): Rajveer's request for a source check of the Wyzant homepage (R1). Jishnu reviewed it on 2026-12-03 and questioned whether price and open times should come before tutor fit. The team's response, any linked change and the retry result are pending.
- [Issue #5](https://github.com/JishnuMukh/IS117-group-business/issues/5): Jishnu's request for a source check of the Varsity Tutors homepage (R2). Rajveer's own review is pending. An AI-assisted preliminary response was posted there on 2026-12-03 and is not counted as his review. Issue #4 was a duplicate and is closed.

## Open items

- Rajveer's own source check and assumption question on issue #5.
- Team response to each review (fix, investigate, save for later, or decline, with a reason), any resulting commit or PR linked to the issue, a request for the reviewer to retry, and the retry outcome before each issue is closed.

## Plan

Status: written 2026-12-08 by Jishnu. Rajveer has not yet confirmed the task split or the checks below, so every task assigned to him is marked "Assigned, not done". Nothing here claims a result that has not happened.

### Customer, goal and what they see when finished

- Customer: Maya, the first-year student from the research (Persona 1). She has an exam in a week and wants one session this week.
- Goal: book one peer tutoring session without guessing the price or the open times first.
- What she sees when she finishes: a confirmation with the tutor, the time, the price and a reference code (for example `TUT-ABC123`), and the same booking listed under "My demo bookings", still there after she reloads the page.
- Persona 2 (Chris, recurring sessions) stays out of scope, as decided in the research.

### Two ways to finish the same task

Both versions are plain HTML, CSS and JavaScript on GitHub Pages. Both use the same made-up tutors, prices and times, and the same saved bookings.

|                          | Version A: browse first (Position A)                            | Version B: match first (Position B)                                                  |
| ------------------------ | --------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Page                     | `index.html`                                                    | `version-b.html`                                                                     |
| Steps for Maya           | See every tutor with price and open times, pick a time, confirm | Choose a subject and the days that work, see one matched tutor, pick a time, confirm |
| When the price shows     | On arrival, with every tutor                                    | After she asks for a match                                                           |
| Extra tool it needs      | A list drawn from the tutor data                                | A matching rule: the cheapest tutor with a matching open time                        |
| Strength (from research) | Removes guessing                                                | Helps a student who does not know whom to choose                                     |
| Risk (from research)     | Needs accurate availability data                                | Adds steps before the price                                                          |

Why compare: issue #2 asked whether price and open times should come before tutor fit. Building both lets an outside student try each one instead of the team arguing about it.

Kept small on purpose: no accounts, no payments, no real tutors, no recurring sessions, no rescheduling, no reminders and no AI feature. A booking is a demo only and nothing is sent anywhere.

### User stories

1. **See the price and times first (Version A).** As Maya, I want to see each tutor's price and open times without signing up, so that I can decide quickly.
   - Steps: open Version A and read the tutor cards.
   - Expected result: every tutor shows a price per session and either open times or "No open times right now."
2. **Get matched (Version B).** As Maya, I want to say what subject I need and get a tutor suggestion, so that I do not have to compare everyone myself.
   - Steps: open Version B, choose a subject, keep or change the days, press "Find my tutor".
   - Expected result: one tutor with a price and open times. If nobody has an open time, a sentence says so and no booking form appears.
3. **Book one session (both versions).** As Maya, I want to confirm one time with one tutor, so that I know it is set.
   - Steps: pick a time, press "Confirm demo booking".
   - Expected result: a message with the tutor, time, price and reference code. If I press confirm without picking a time, I see "Choose a time before confirming." and nothing is saved.
4. **Find my booking again (both versions).** As Maya, I want my booking to still be there when I come back, so that I do not worry it was lost.
   - Steps: confirm a booking, reload the page in the same browser.
   - Expected result: the booking is listed under "My demo bookings" with the same reference, and that time is no longer offered.
5. **Change my mind (both versions).** As Maya, I want to cancel a booking, so that I can pick another time.
   - Steps: press "Cancel" next to a booking.
   - Expected result: the booking disappears from the list and the time can be picked again.

### What JavaScript stores, and how it is found after a reload

- Where: the browser's `localStorage`, under the key `peerTutoringDemoBookings`.
- What: a list of bookings. Each has a reference code, a tutor id, a time id, the price and the time it was confirmed. It holds no name, email, phone number or other personal detail, and the site has no field that asks for one.
- How it is found: when either page loads it reads the list, drops anything damaged or pointing at a time that does not exist, and draws "My demo bookings" and the open times from it. Both versions use the same key, so a booking made in one shows in the other.
- If the browser refuses to save (for example in a private window), the confirmation says the booking will be gone after a reload.

### Who does what

Jishnu drafted the plan, so Rajveer's rows are proposals until he confirms them. The reviewer of each task is the other teammate.

| Task                                                         | Owner   | Reviewer | Status                                                                   |
| ------------------------------------------------------------ | ------- | -------- | ------------------------------------------------------------------------ |
| Research record and source checks                            | Jishnu  | Rajveer  | Done by Jishnu 2026-12-03. Rajveer's review of issue #5 is still pending |
| Wyzant homepage check                                        | Rajveer | Jishnu   | Done 2026-11-30, reviewed 2026-12-03                                     |
| Design: demo tutors, prices, times and wording               | Jishnu  | Rajveer  | Drafted. Rajveer's review: assigned, not done                            |
| Code: Version A, Version B, shared booking rules, saved list | Jishnu  | Rajveer  | Built 2026-12-08. Rajveer's code review: assigned, not done              |
| Automated tests and the publish check                        | Jishnu  | Rajveer  | Built 2026-12-08                                                         |
| Keyboard-only check of both versions                         | Rajveer | Jishnu   | Assigned, not done                                                       |
| Phone check of both versions on a real phone                 | Rajveer | Jishnu   | Assigned, not done                                                       |
| Asking an outside classmate to try the task                  | Jishnu  | Rajveer  | See Build A/B                                                            |

### Checks planned

- Keyboard check: with no mouse, a visitor reaches the content from the skip link, picks a time and confirms. Automated for both versions; a person repeats it by hand.
- Phone check: at phone width nothing runs off the side and every control is at least 44 px tall. Automated at 375 px wide; a person repeats it on a real phone.
- Protecting private data: the site asks for no personal details, saves only the booking list in the visitor's own browser, has no accounts, analytics or forms that send anything, and says "Demo only" on every page.
- One thing worth measuring: whether Maya finds a price and an open time within 30 seconds, and how long she takes to reach a confirmed booking. This is the check planned in the research.
- Tool for that measurement: a stopwatch while an outside student shares their screen or is watched in person. Only the plan is recorded here; no measurement has been made.

### Peer explain-back

An outside classmate is asked to explain the customer task back, in their own words, before trying it. Not done yet. The request is prepared and the reply will be recorded here when it arrives, as it came.

## Build A/B

Status: both versions are built and their automated tests pass. The outside student's try, Rajveer's checks and the final choice are still open, and each one is marked below.

### Live versions and repository

- Version A, browse first: https://jishnumukh.github.io/IS117-group-business/
- Version B, match first: https://jishnumukh.github.io/IS117-group-business/version-b.html
- Repository: https://github.com/JishnuMukh/IS117-group-business

Setup: Node 22 or newer, then `npm ci`, `npm run setup:browser` and `npm run check`. `npm start` serves `public/` at http://127.0.0.1:5173 for a local look.

### Labels and the reload check

- Every page starts with "Demo only. The tutors, prices and times are made up. Nothing is sent and nothing is paid." and the footer says the tutors are not real people.
- Reload check by the team's tests: confirm a booking, reload, and the same reference is listed and the time is no longer offered (both versions). Cancelling opens the time again. A booking made in one version appears in the other. Damaged saved data is ignored and the page still loads.

### Check results

| Check                                                                                                  | Result                                                                                                                              |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Rule tests (booking, saving, matching, damaged data)                                                   | 19 passed on 2026-12-08                                                                                                             |
| Browser tests (both versions: book, reload, cancel, keyboard, phone width, accessibility scan, errors) | 22 passed on 2026-12-08 in a local run. The accessibility scan is only a stand-in locally; the real scan runs in the publish check. |
| Publish check (format, lint, tests, accessibility, then publish)                                       | Passed on 2026-12-08 (run #11, commit 58c4c8b), then the site was published to GitHub Pages                                         |
| Keyboard check by a person (Rajveer)                                                                   | Assigned, not done                                                                                                                  |
| Phone check on a real phone (Rajveer)                                                                  | Assigned, not done                                                                                                                  |

### Live check

On 2026-12-08 I opened both live versions in a real browser, confirmed one demo booking in each, reloaded, found the same reference in "My demo bookings" with that time no longer offered, and cancelled it. This was one person on one computer; nobody else has tried it yet.

### Steps compared (my own count, not a user result)

- Version A: two actions after the page loads (pick a time, confirm). The price is on screen on arrival.
- Version B: four actions after the page loads (choose a subject, press "Find my tutor", pick a time, confirm). The price appears after the match.

### Outside student

Not done yet. One student outside the team is asked to try the same task in both versions with no coaching, and to say what they saw and where they got stuck. Their reply will be pasted here as it came, with the date.

### Version I would launch (provisional)

Version A. It matches the research decision, and it has fewer actions and shows the price on arrival. This choice is provisional: the outside student's try can change it, and if it does the change and the reason will be written here.

### What each teammate built and checked

| Member  | Built                                                                                             | Checked someone else's work                                                                           |
| ------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Jishnu  | Both versions, the shared booking rules and saved list, the tests, the publish check              | Checked Rajveer's Wyzant observation and reviewed his issue #2 on 2026-12-03                          |
| Rajveer | Research: Wyzant check, the price-first rationale and the Position A decision (see Contributions) | Assigned, not done: review of the code and demo data, keyboard check and phone check of both versions |

Issue #2 response (from Jishnu; Rajveer has not replied): investigate. Build both orders of steps and let an outside student try them. Not closed.

## Improve

Status: waiting. Nothing below is a result yet. This section will hold, in order: the outside student's first try, the one change made because of it, their retry, and what still needs work.

- Version I would launch: Version A for now (see Build A/B).
- Outside student's first try: not received yet.
- Change made because of it: none yet.
- Retry by the same student: not done yet.
- Each teammate's work and what each checked: see Build A/B. Rajveer's checks are still assigned, not done.
