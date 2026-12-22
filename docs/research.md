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
| Rajveer | Checked Wyzant’s homepage on 2026-11-30 for prices, appointment times and the three steps.         | Compared those observations with the draft’s homepage claims. Opened issue #2 asking for a review of the Wyzant homepage observation. His personal source review and retry for issue #5 are complete; the issue is closed.                            | Supported showing price and times before signup to save time and reduce uncertainty; reported team agreement on Position A and the single-session customer on 2026-12-03. |

Unverified: the checks and statements attributed to the other team member here are reported, not verified. Jishnu has not repeated or confirmed them.

- Verification of the source observations: Jishnu's check of R1 to R3 done on 2026-12-03 (see the recheck log); Rajveer checked the Wyzant homepage on 2026-11-30 for pricing, scheduling information and the three-step explanation; that limited check is recorded above.

## Peer review

The two team members reviewed the research sources. Later Plan/Build/Improve sections report an outside classmate’s review and retry; that reviewer’s identity and feedback link still need clarification.

- [Issue #2](https://github.com/JishnuMukh/IS117-group-business/issues/2): Rajveer's request for a source check of the Wyzant homepage (R1). Jishnu reviewed it on 2026-12-03 and questioned whether price and open times should come before tutor fit. Jishnu posted the team response on the issue on 2026-12-09 (investigate: both orders were built and an outside classmate tried both; see Build A/B and Improve). The issue stays open until a retry is reported there.
- [Issue #5](https://github.com/JishnuMukh/IS117-group-business/issues/5): Jishnu's request for a source check of the Varsity Tutors homepage (R2). Rajveer’s personal source check and later confirmation of the revised wording are complete; the issue is closed. The earlier AI-assisted preliminary response is distinct from his later review. Issue #4 was a duplicate and is closed.

## Open items

- A retry on issue #2, reported on the issue after Jishnu's 2026-12-09 response, and clear attribution/linking of the outside reviewer’s feedback.
- Complete the remaining issue #2 review loop before closing it. Issue #5 already records the response, revision and confirmed retry.

## Plan

Status: initially written 2026-12-08 by Jishnu. The table now reflects the later completed checks and confirmed contribution discussion. A full independent code audit or agreement to every future task is not claimed. These checks are reported and unverified; Jishnu did not repeat them.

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
   - Steps: pick a time (in Version A, also choose the subject for the session), press "Confirm demo booking".
   - Expected result: a message with the tutor, subject, time, price and reference code. If I press confirm without picking a time, I see "Choose a time before confirming." and nothing is saved.
4. **Find my booking again (both versions).** As Maya, I want my booking to still be there when I come back, so that I do not worry it was lost.
   - Steps: confirm a booking, reload the page in the same browser.
   - Expected result: the booking is listed under "My demo bookings" with the same reference, and that time is no longer offered.
5. **Change my mind (both versions).** As Maya, I want to cancel a booking, so that I can pick another time.
   - Steps: press "Cancel" next to a booking.
   - Expected result: the booking disappears from the list and the time can be picked again.

### What JavaScript stores, and how it is found after a reload

- Where: the browser's `localStorage`, under the key `peerTutoringDemoBookings`.
- What: a list of bookings. Each has a reference code, a tutor id, a time id, the price and the time it was confirmed. Since 2026-12-08 each also has the subject chosen for the session (added after the outside classmate's reply, see Improve); bookings saved before that still load and show without a subject. It holds no name, email, phone number or other personal detail, and the site has no field that asks for one.
- How it is found: when either page loads it reads the list, drops anything damaged or pointing at a time that does not exist, and draws "My demo bookings" and the open times from it. Both versions use the same key, so a booking made in one shows in the other.
- If the browser refuses to save (for example in a private window), the confirmation says the booking will be gone after a reload.

### Who does what

Jishnu drafted this owner/reviewer table. Rajveer later confirmed discussing each person’s contributions with him. The completed checks are recorded below; this does not establish agreement to every future assignment or claim a review beyond the documented scope.

| Task                                                         | Owner   | Reviewer | Status                                                                                                           |
| ------------------------------------------------------------ | ------- | -------- | ---------------------------------------------------------------------------------------------------------------- |
| Research record and source checks                            | Jishnu  | Rajveer  | Done by Jishnu 2026-12-03. Rajveer’s source check and wording retry for issue #5 are complete                    |
| Wyzant homepage check                                        | Rajveer | Jishnu   | Done 2026-11-30, reviewed 2026-12-03                                                                             |
| Design: demo tutors, prices, times and wording               | Jishnu  | Rajveer  | Built. Rajveer checked demo wording and usability; no comprehensive design/data audit is claimed                 |
| Code: Version A, Version B, shared booking rules, saved list | Jishnu  | Rajveer  | Built. Rajveer completed a guided review of subject validation and matching, not an independent full-code review |
| Automated tests and the publish check                        | Jishnu  | Rajveer  | Built 2026-12-08                                                                                                 |
| Keyboard-only check of both versions                         | Rajveer | Jishnu   | Reported as completed, unverified (not repeated by Jishnu); see follow-up checks                                 |
| Phone check of both versions on a real phone                 | Rajveer | Jishnu   | Reported as completed, unverified (not repeated by Jishnu); see follow-up checks                                 |
| Asking an outside classmate to try the task                  | Jishnu  | Rajveer  | See Build A/B                                                                                                    |

### Checks planned

- Keyboard check: with no mouse, a visitor reaches the content from the skip link, picks a time and confirms. Automated for both versions; a person repeats it by hand.
- Phone check: at phone width nothing runs off the side and every control is at least 44 px tall. Automated at 375 px wide; a person repeats it on a real phone.
- Protecting private data: the site asks for no personal details, saves only the booking list in the visitor's own browser, has no accounts, analytics or forms that send anything, and says "Demo only" on every page.
- One thing worth measuring: whether Maya finds a price and an open time within 30 seconds, and how long she takes to reach a confirmed booking. This is the check planned in the research.
- Tool for that measurement: a stopwatch while an outside student shares their screen or is watched in person. Only the plan is recorded here; no measurement has been made.

### Peer explain-back

Outside classmate, 2026-12-08 (not on the team; the same classmate who reviewed my other IS117 work). Before opening either link they were asked what they expected a student would need to see to book a tutoring session. This is a summary of their reply, written by me from what they sent; it is not a verbatim copy.

- They expected to see: the subject or class, which tutors are free, the price, the open time slots, how long a session is, and whether it is in person or online.
- What this told the team: price and open times were on their list, which fits the research decision. Session length and in person or online were not in the first versions of the demo, and the first try below shows that they looked for them. They are added in the change described under Improve (made-up demo wording, like the rest of the demo data).

## Build A/B

Status: both versions are built and their automated tests pass. One outside classmate has tried both versions (2026-12-08) and their reply is recorded below. Rajveer’s completed checks and their limits are recorded below. The change made after the classmate's try, and the classmate's retry of it, are in Improve.

### Build A/B submission summary

**Customer task:** a student chooses a tutor, subject and available time, confirms a fictional booking, then reloads in the same browser to find the saved reference and price. Version A shows tutors, prices and times together; Version B asks for subject/day preferences before showing a match. Both reuse the demo data, booking rules and saved-booking list.

**Chosen version: A.** The recorded classmate comparison preferred its visible prices and times; the later subject filter makes relevant tutors easier to find. Rajveer also preferred A because the information is easier to access. Both versions remain available. The reported completion times below are estimates from one reviewer, not measured proof that A is faster for everyone.

**Evidence at this link:** [live versions and setup](#live-versions-and-repository), [check results](#check-results), [classmate comparison](#outside-student), [version choice](#version-i-would-launch-provisional), and [individual contributions](#what-each-teammate-built-and-checked).

**Assistance and limits:** Jishnu built the two versions and shared functionality with AI assistance. Codex helped Rajveer with research documentation, guided rule review and technical verification. The classmate comparison is Jishnu’s existing report; the reviewer’s name and a separate feedback issue have not been supplied. No new interview, timed test or Canvas submission is claimed. Improve feedback attribution and the separate research issue #2 follow-up remain open.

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
| Rule tests (booking, saving, matching, damaged data)                                                   | 21 passed on 2026-12-08                                                                                                             |
| Browser tests (both versions: book, reload, cancel, keyboard, phone width, accessibility scan, errors) | 27 passed on 2026-12-08 in a local run. The accessibility scan is only a stand-in locally; the real scan runs in the publish check. |
| Publish check (format, lint, tests, accessibility, then publish)                                       | Passed on 2026-12-08 (run #15, commit 8abd611, after the change in Improve), then the site was published to GitHub Pages            |
| Keyboard check by a person (Rajveer)                                                                   | Reported as completed, unverified (not repeated by Jishnu); see follow-up checks                                                    |
| Phone check on a real phone (Rajveer)                                                                  | Reported as completed, unverified (not repeated by Jishnu); see follow-up checks                                                    |

### Verified published build

[GitHub checks and publication for commit 50e81ec](https://github.com/JishnuMukh/IS117-group-business/actions/runs/48453302507) passed: formatting, lint, 21 rule/server tests and 27 browser tests. The assistant checked the published files against that commit: both HTML pages, shared booking/UI scripts, both layout scripts and the stylesheet matched. This verifies the deployed version; it does not replace the human observations below or prove complete accessibility.

### Live check

On 2026-12-08 I opened both live versions in a real browser, confirmed one demo booking in each, reloaded, found the same reference in "My demo bookings" with that time no longer offered, and cancelled it. This was one person on one computer. After the change in Improve was published (run #15) I opened both live pages again and saw the new subject list, the session note and the "Your choice" line; I did not repeat a full booking by hand, because the automated tests cover it.

### Steps compared (my own count, not a user result)

- Version A: three actions after the page loads once a subject is needed (choose the subject, pick a time, confirm). The price is on screen on arrival. Before 2026-12-08 it was two actions, because a booking carried no subject.
- Version B: four actions after the page loads (choose a subject, press "Find my tutor", pick a time, confirm). The price appears after the match.

### Outside student

Outside classmate, 2026-12-08 (not on the team; the same classmate who reviewed my other IS117 work). They tried both versions with no coaching from me. This is a summary of their reply, written by me from what they sent; it is not a verbatim copy. The times are their own estimates, not a stopwatch measurement.

|                      | Version A (browse first)                                                                                                                                | Version B (match first)                                                                                                                                                                                               |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Finished the task    | Yes, in about 10 seconds. They saw price and times on load.                                                                                             | Yes, in about 15 seconds, after cancelling their first booking. They saw the price only after "Find my tutor".                                                                                                        |
| What they booked     | Ava, Tue 4:00 PM, $18 (reference TUT-VTNSDN)                                                                                                            | Ava, Thu 6:00 PM, $18 (reference TUT-4BFUT2)                                                                                                                                                                          |
| After a reload       | Booking still listed                                                                                                                                    | Booking still listed                                                                                                                                                                                                  |
| Problems they raised | No way to choose which subject Ava is booked for. On a phone, Confirm sits below all five tutor cards. Times have no calendar dates. No subject filter. | Only one tutor is shown, so Dev ($22) is hidden. No "Your choice" line. The old "Cancelled TUT-VTNSDN" message stayed after the new booking. The booking row does not show the subject. Times have no calendar dates. |

Which they would use: Version A, ideally with Version B's subject dropdown added as a filter. Their retry after the change is in Improve.

### Version I would launch (provisional)

Version A. It matches the research decision, it shows the price and open times on arrival, and the one outside classmate who tried both picked it, with Version B's subject choice added as a filter. That is now done in Version A (see Improve). On the retry the same classmate again picked Version A, saying the subject filter gave it the focus of Version B while still showing prices and times up front. This remains one outside student’s view. Rajveer also chose A and completed the checks recorded below. The evidence supports that preference, not a measured result for all customers.

### What each teammate built and checked

| Member                             | Built                                                                                             | Checked someone else's work                                                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Jishnu Mukherjee (@JishnuMukh)     | Both versions, the shared booking rules and saved list, the tests, the publish check              | Checked Rajveer's Wyzant observation and reviewed his issue #2 on 2026-12-03                                                                 |
| Rajveer Sharma (@rajveer-r-sharma) | Research: Wyzant check, the price-first rationale and the Position A decision (see Contributions) | Keyboard and real-phone checks complete; guided subject-rule review and demo-label check complete. No independent full-code audit is claimed |

Unverified: the checks and statements attributed to the other team member here are reported, not verified. Jishnu has not repeated or confirmed them.

Issue #2 response (from Jishnu, posted on the issue on 2026-12-09): investigate. Both orders of steps were built and an outside classmate tried both and chose Version A (see Outside student and Improve). Rajveer has been asked to retry, and the issue stays open until a retry is reported.

## Improve

Status: one change round is made and published (2026-12-08, run #15), and the same outside classmate retried both versions on the same day. Their reply is in the retry section below. Rajveer’s keyboard/phone checks, guided subject-rule review, demo-label check and source retry are recorded below.

### First try (feedback)

See "Outside student" in Build A/B for what the classmate did and said. The same classmate repeated the task after the change; see the retry section below.

### Decisions on each point they raised

Each "Fixed" row was retried by the classmate and held up (see the retry section).

| What they said                                                                                      | Decision             | Why                                                                                                                                                                                                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No way to choose which subject Ava is booked for (A); the booking row does not show the subject (B) | Fixed                | A booking now needs a subject. Version A has a "Subject for your session" choice that also filters the tutors; a tutor who teaches several subjects cannot be confirmed until one is chosen. Version B passes along the subject already chosen. The booking row and the confirmation show it, for example "Ava (Calculus I), Tue 4:00 PM, $18". |
| No subject filter (A)                                                                               | Fixed                | The same Version A choice shows only tutors who teach that subject.                                                                                                                                                                                                                                                                             |
| No "Your choice" line (B)                                                                           | Fixed                | Version B now shows a line with the tutor, subject, time and price as soon as a time is picked. Version A has the same line.                                                                                                                                                                                                                    |
| The old "Cancelled ..." message stayed after a new booking (B)                                      | Fixed                | The message is cleared when a new match is requested or a new booking is confirmed.                                                                                                                                                                                                                                                             |
| Expected session length and in person or online                                                     | Fixed (demo wording) | Both versions say "50-minute session, online or on campus." This is made-up demo wording like the rest of the demo data.                                                                                                                                                                                                                        |
| Choosing online or on campus when booking (retry, minor)                                            | Saved for later      | The demo only states that sessions can be either. A real choice needs a field in the booking and a rule about which tutors offer which.                                                                                                                                                                                                         |
| Times have no calendar dates (both)                                                                 | Saved for later      | The demo uses weekly times that repeat. Real dates need a calendar rule and more data than this demo has. It is the clearest next step.                                                                                                                                                                                                         |
| On a phone, Confirm sits below all five cards (A)                                                   | Saved for later      | The subject choice shortens the list, but Confirm still follows the cards. Moving the confirm area needs a layout change that should be checked on a real phone, which I still need to look at on a real phone. A phone check reported on 2026-12-09 found nothing cut off or hard to use; it is unverified.                                    |
| Only one tutor is shown (B), so Dev at $22 is hidden                                                | Not changed          | Showing one matched tutor is what Version B is built to test, and the classmate picked Version A anyway. If Version B is chosen to launch, a "see other tutors" link should be added.                                                                                                                                                           |

### Checks after the change

- Rule tests: 21 passed. Browser tests: 27 passed in a local run on 2026-12-08, including new ones for the subject requirement, the subject filter, the "Your choice" line, the cleared message, the session note, and older saved bookings with no subject still showing.
- Publish check: passed on 2026-12-08 (run #15, commit 8abd611), then the site was published.
- Saved bookings from before the change still load; one made without a subject shows without one.

### Retry by the same classmate

Outside classmate, 2026-12-08 (the same day as the first try; they tried again after the change was published). They repeated the task on both live versions with no coaching. Their reply is pasted below as they sent it, and the times are their own estimates.

> 1. Did I finish in each one, and about how long did it take?
>
> - Version A (`https://jishnumukh.github.io/IS117-group-business/`): Yes—finished in about 10–15 seconds (3 steps: pick `Calculus I` in `Subject for your session`, select `Tue 4:00 PM`, click `Confirm demo booking`).
>   - Booked: Ava (`Calculus I`), `Tue 4:00 PM`, `$18` (`50-minute session, online or on campus.`), Reference `TUT-DH9W35`.
>   - Reload: `My demo bookings 1` and `TUT-DH9W35 · Ava (Calculus I), Tue 4:00 PM, $18` stayed saved after reloading, and `Tue 4:00 PM` stayed removed from Ava's open times.
> - Version B (`https://jishnumukh.github.io/IS117-group-business/version-b.html`): (Started fresh by cancelling `TUT-DH9W35` first.) Yes—finished in about 15 seconds (4 steps: pick `Calculus I`, click `Find my tutor`, select `Thu 6:00 PM`, click `Confirm demo booking`).
>   - Booked: Ava (`Calculus I`), `Thu 6:00 PM`, `$18` (`50-minute session, online or on campus.`), Reference `TUT-V2L6FW`.
>   - Reload: `My demo bookings 1` and `TUT-V2L6FW · Ava (Calculus I), Thu 6:00 PM, $18` stayed saved after reloading, and the old `"Cancelled"` message cleared as expected.
>
> 2. Was choosing the subject easier or still confusing?
>    Much easier and clear on both:
>
> - Version A's new `Subject for your session` dropdown immediately filtered the 5 tutors down to the 2 who teach `Calculus I` (Ava at `$18` and Dev at `$22`), and both the `Your choice:` line (`Your choice: Ava (Calculus I), Tue 4:00 PM, $18 per session.`) and the saved booking list now show the subject clearly.
> - Version B still walks through `Step 1: tell us what you need`, and adding the `Your choice:` summary line plus the subject in the confirmation and booking list fixed the guesswork from last time.
>
> 3. Anything still missing or annoying?
>
> - Version B still hides other tutors: Searching for `Calculus I` in Version B only shows `Ava ($18)` and hides `Dev ($22)` and his Mon/Sat times, and you still can't see any prices or times until after you click `Find my tutor`.
> - Online vs. on-campus choice (minor): Both versions now clearly say `"50-minute session, online or on campus."`, which answers how long the session is, though you can't pick online vs. on campus when booking.
>
> 4. Which one I'd pick now and why
>    Version A. Adding the `Subject for your session` filter gave Version A the clean focus of Version B (no scrolling past unrelated tutors) while still letting you see prices, open times, and compare tutors (`Ava` at `$18` vs. `Dev` at `$22`) right away without an extra step.
>
> same date tried

What this shows, in my words:

- Both versions were finished again, in about 10 to 15 seconds for Version A (3 steps) and about 15 seconds for Version B (4 steps). Both bookings were still there after a reload.
- Fixed and confirmed by the retry: the subject choice and filter in Version A, the "Your choice" line, the subject in the booking list, the cleared "Cancelled" message, and the session note. They called the subject choice "much easier and clear on both".
- Still open from their reply: Version B shows only one tutor and no prices or times before "Find my tutor"; they cannot choose online or on campus when booking (they called this minor). They would still pick Version A.

### What each teammate built and checked, and what still needs work

Unverified: the checks and statements attributed to the other team member here are reported, not verified. Jishnu has not repeated or confirmed them.

- Jishnu built and checked the changes above; see Build A/B for the full table.
- Rajveer: keyboard and real-phone checks complete; guided subject-rule review and demo-label check complete; issue #5 source retry complete. Customer task and contribution discussion confirmed. Scope limits are recorded below.
- Deferred product work: calendar dates, a choice of online or on campus, other-tutor links in B, and reconsidering Confirm placement on phones. Rajveer’s later phone check found the current controls usable; it does not mean the placement was redesigned. Outstanding feedback: issue #2 retry and outside-reviewer attribution/link.

## Rajveer's follow-up checks — December 9, 2026

Unverified: this section and every section after it were written by one team member and have not been repeated or confirmed by the other. Treat the checks and statements in them as reported, not verified.

This update supersedes the earlier pending keyboard and narrow-screen checks for Rajveer. These are learner-reported observations, separate from automated checks and the outside classmate's review.

- **Keyboard, both versions:** Rajveer confirmed he could complete a demo booking using the keyboard and see the focused control.
- **Reload, both versions:** Rajveer confirmed the saved booking retained the same reference and price after reloading. Exact reference values were not collected in this chat.
- **Narrow-screen layout, both versions:** Rajveer confirmed the content was readable and booking controls reachable without cut-off content or sideways scrolling. Whether he used a phone or narrowed desktop window was not specified.
- **Personal choice:** Version A. Rajveer explained: “I can directly see the time slots and prices and tutor information. The information is easier to access.” This records his preference, not a new team-wide decision.
- **Assisted code discussion:** after the assistant explained that the booking rule rejects an already-booked time, Rajveer said it avoids the hassle of unbooking and accidental payment. The assistant clarified that this prevents double-booking and rearrangement; the demo never takes payments. This is a guided explanation of one rule, not a completed independent code review.
- **Assistant checks on commit 0486baf:** formatting and lint passed; all 21 rule/server tests passed. All 27 browser tests were blocked at browser launch, so no passing local browser-suite result is claimed for this run.

Later follow-ups below record the guided subject-rule review, demo-label check, completed issue #5 retry, and confirmation of the customer task and contribution discussion. These checks do not claim an independent full-code audit or replace the outside-team reviewer. Issue #2 and outside-reviewer attribution remain open.

### Rajveer's Varsity Tutors source follow-up — December 9, 2026

Source: [Varsity Tutors homepage](https://www.varsitytutors.com/), checked personally by Rajveer on December 9. Asked whether the homepage showed prices and available times directly, he reported that it asks visitors to contact someone first. This is a limited homepage observation, not a check of every page or the contact process.

Rajveer said this supports showing the information directly in Version A because it is easier to access. That is his design rationale, not proof of customer preference. Keep subject and tutor information alongside prices and times, and keep the assumption testable.

This completes the personal source observation previously marked pending for [issue #5](https://github.com/JishnuMukh/IS117-group-business/issues/5). The later source-description retry is recorded in PR #8 and issue #5; that issue is now closed.

### Customer-task confirmation — December 9, 2026

Rajveer confirmed that the agreed customer task is: a student chooses a tutor, subject and time, confirms a demo booking, and finds it after reloading. This confirms the workflow described in the Plan; it does not establish review of every implementation detail or task assignment. The later guided subject-rule review and demo-label check are recorded below; a full independent audit is not claimed.

### Contribution summary for the final demo — December 9, 2026

- **Rajveer Sharma (@rajveer-r-sharma):** Checked Wyzant and Varsity Tutors homepages; explained why prices and available times should be visible before booking; preferred Version A because tutor details, prices and slots are easier to access. Personally checked both versions using the keyboard and at a narrow width, confirmed the same booking reference and price after reload, and tried confirming without a time. He reported an error and no added booking in that missing-time check. These are his reported checks, not an independent code review or an outside-team usability session.
- **Jishnu Mukherjee (@JishnuMukh):** Built both booking versions, shared booking rules, saved-booking functionality, automated tests and publishing checks with AI assistance. The earlier team record describes his outside-classmate feedback and improvement round.
- **Assistance and limits:** Codex helped Rajveer document his research and checks and explained a booking validation rule. The later guided subject-rule review and demo-label check are recorded below. Issue #2 and outside-reviewer attribution remain pending. This summary consolidates the existing record and chat observations; it does not claim new testing.

### Rajveer’s real-phone check

Rajveer confirmed checking both Version A and Version B on a real phone. The text was readable, the booking controls were usable, and nothing was cut off. This is his reported observation, separate from automated phone-width checks. It supersedes the earlier real-phone-check-pending entries; it does not claim a new timed test or an independent code review.

See the later contribution confirmation and guided review below. Remaining feedback is Jishnu’s issue #2 retry and outside-reviewer attribution/link; a full independent code audit or confirmation of every future assignment is not claimed.

### Contribution confirmation, guided rule review and source retry

Rajveer reported confirming each person’s contributions with Jishnu. This confirms their contribution discussion; it does not establish that every future task assignment or reviewer role has been agreed.

Rajveer tried finding a tutor in Version B without selecting a subject and saw the request to choose a subject first. He explained that selecting a subject lets the site more accurately find a tutor matching what the student needs help with. After viewing the subject validation in `public/version-b.js` and the subject filter in `public/booking.js`, he correctly said that a tutor teaching only Chemistry and Biology should not appear for Calculus I. This was a guided review of these rules, not an independent review of the entire codebase.

For the demo-data check, Rajveer read the notice: “Demo only. The tutors, prices and times are made up. Nothing is sent and nothing is paid. Your demo bookings stay in this browser.” This checks that the site clearly labels fictional data, payment limits and browser storage. It does not claim verification of real tutor credentials or prices.

For [issue #5](https://github.com/JishnuMukh/IS117-group-business/issues/5), Rajveer confirmed that the revised homepage description matches what he saw: a chat asks what help is needed, visitors are directed to contact the team about pricing and availability, and no prices or open time slots are shown. This retry covers those homepage statements only; it does not establish what other pages show or that registration is required. The decision is to keep that limited wording and retain subject fit alongside price/time visibility as something to test.

The earlier pending source-review, contribution-discussion and demo-label-check entries are superseded by this follow-up. The guided code review is recorded at its actual scope. Jishnu’s retry for issue #2 remains pending while he is unavailable. The outside-classmate review and retry still need a clear reviewer attribution and feedback link. No Canvas submission is claimed here.

## Current technical verification

Group PRs #6, #7 and #8 are merged. The publishing failure cleared on a fresh run: [main checks and publication succeeded](https://github.com/JishnuMukh/IS117-group-business/actions/runs/48430007440), with 21 rule/server tests and 27 browser tests passing. Both live versions and their supporting files matched the merged code. This is automated/assistant verification, separate from the learner and outside-reviewer observations above.

## Later change: new look for Version A

Added on 2026-12-22 by Jishnu. This is a new section; the sections above describe the earlier design.

Version A has its own stylesheet, `public/version-a.css`, plus photos, new fonts and a short How it works section. The booking rules, tutors, prices, times and Version B are unchanged. The tutor photos show the subject instead of a person, because the tutors are made up. On wide screens the chosen time and the confirm button stay beside the tutor list. The link to Version B moved from the menu to the footer.

- **Photos:** Pexels, free to use, by Andy Barbour, Ivan S, Nothing Ahead, Daniil Komov, Kindel Media, Vitaly Gariev and Lukas Blazek.
- **Fonts:** Bricolage Grotesque and Figtree, SIL Open Font License, stored in `public/fonts/`.
- **Checks:** the same rule, booking, keyboard, phone-width and accessibility tests run on the new page, with one new test for the photos and the Version B link.
- **Still open:** no classmate has tried the new look, and it has not been checked by hand on a real phone.
