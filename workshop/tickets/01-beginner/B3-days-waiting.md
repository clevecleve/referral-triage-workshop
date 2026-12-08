# B3. How long has it been waiting?

| Level | Builds on | Starts from | Touches |
|---|---|---|---|
| Beginner: fully specified, paste and review | The inbox list; triaged referrals (AI-assisted or not) drop off the clock | `finished` | `src/inbox.js`, `src/style.css`, `tests/` |

## Problem statement

The AI triage assist makes each decision faster, but only for the referrals someone opens. The inbox shows the date each referral arrived, not how long it has been waiting. The Category 1 clock (seen within 30 days) starts when the referral arrives, so a referral that waits weeks for triage has used up most of its target before anyone books it.

## Suggested solution

Add a "Waiting" column to the inbox list: whole days since `receivedDate`, for referrals still awaiting triage. Flag anything waiting 28 days or more as "Overdue". Make it a pure function, `daysWaiting(receivedDate, today)`, so tests can pass in a fixed date. Triaged referrals show "—". No new AI call.

## User stories

**US1. See the wait.** As a triage clinician, I want to see how many days each untriaged referral has waited, so that I start with what's been sitting longest.
- [ ] A "Waiting" column shows whole days since the referral was received, for referrals awaiting triage; triaged referrals show "—"

**US2. Catch the overdue ones.** As the triage team leader, I want referrals waiting 28 days or more flagged, so that none run out the 30-day Category 1 clock in the inbox.
- [ ] Referrals awaiting triage for 28 days or more show an "Overdue" flag

**US3. Testable dates.** As a developer, I want the day count to take "today" as an input, so that tests don't depend on the real date.
- [ ] daysWaiting(receivedDate, today) is a pure function with tests for 0 days, 27 days and 28 days

## Work item (paste into Jira, then after `/build`)

```text
B3. How long has it been waiting?

Goal: The clinician can see how long each untriaged referral has been waiting, and which ones are overdue.

Done when:
- [ ] A "Waiting" column shows whole days since the referral was received, for referrals awaiting triage; triaged referrals show "—"
- [ ] Referrals awaiting triage for 28 days or more show an "Overdue" flag
- [ ] daysWaiting(receivedDate, today) is a pure function with tests for 0 days, 27 days and 28 days

Notes for the agent: add daysWaiting() to src/inbox.js (or a small new module) and use it in renderList(). Use local dates, not times, so a referral received today is 0 days. No new AI call.
```

## Expected result

On the day (Wed 9 December 2026), with nothing triaged:
1. R-1001 and R-1002 (received 16/11) show **23 days**; R-1012 (10/11) shows **29 days**.
2. R-1011 (28 days) and R-1012 (29 days) show **Overdue**; the rest don't.
3. Open R-1012, **Suggest with AI**, **Save**: its Waiting cell changes to "—" and the flag goes.
4. `npm test` passes, with the three date tests.

*On another date the numbers shift, but the order and the 28-day rule don't.*
