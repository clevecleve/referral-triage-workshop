# B5. Filters and counts

| Level | Builds on | Starts from | Touches |
|---|---|---|---|
| Beginner: fully specified, paste and review | Saved outcomes and the existing `aiAssisted` flag | `finished` | `src/inbox.js`, `tests/` |

## Problem statement

The inbox is one flat list across six specialties, and the only workload figure is "N of 12 awaiting triage". A clinician covering one specialty has to scan past everything else. And a clinical reviewer who wants to spot-check the AI's work has no way to pull up just the AI-assisted decisions.

## Suggested solution

Three dropdowns above the list that filter together: specialty, status (All, Awaiting, Triaged) and AI (All, AI-assisted, Manual), using the `aiAssisted` flag the triage assist already saves. A per-outcome count line in the header (the `#count` element in `src/inbox.js`). Build the specialty list from the data. Counts cover the whole inbox, not just the filtered rows, and update on every save. No new AI call.

## User stories

**US1. Focus on my specialty.** As a triage clinician covering one specialty, I want to filter by specialty, so that I only see my referrals.
- [ ] A specialty dropdown (All, Cardiology, Dermatology, …) filters the list

**US2. Focus on what's left.** As a triage clinician, I want to filter by status, together with specialty.
- [ ] A status dropdown (All, Awaiting, Triaged) filters the list, together with the specialty filter

**US3. Spot-check the AI.** As a clinical reviewer, I want to list only AI-assisted decisions, so that I can review a sample of them.
- [ ] An AI dropdown (All, AI-assisted, Manual) filters the list using the saved aiAssisted flag, together with the other filters

**US4. Workload at a glance.** As the triage team leader, I want counts per outcome in the header, always up to date.
- [ ] The header shows counts per outcome for the whole inbox, e.g. "Cat 1: 2 · Cat 2: 1 · Awaiting: 9", and counts and filters update as soon as a decision is saved

## Work item (paste into Jira, then after `/build`)

```text
B5. Filters and counts

Goal: The clinician can focus on one specialty, status or AI-assisted decisions, and see the workload at a glance.

Done when:
- [ ] A specialty dropdown (All, Cardiology, Dermatology, …) filters the list
- [ ] A status dropdown (All, Awaiting, Triaged) filters the list, together with the specialty filter
- [ ] An AI dropdown (All, AI-assisted, Manual) filters the list using the saved aiAssisted flag, together with the other filters
- [ ] The header shows counts per outcome for the whole inbox, e.g. "Cat 1: 2 · Cat 2: 1 · Awaiting: 9", and counts and filters update as soon as a decision is saved

Notes for the agent: build the specialty list from the data, not a hard-coded list. Use the aiAssisted field already saved by src/store.js. No new AI call. Add tests for the filtering and counting.
```

**Shortcut (optional): start with sample decisions.** To skip triaging by hand first, load 8 sample decisions: in the browser, open the developer console on `localhost:5173` and run:

```js
fetch('/sample-decisions.json').then(r => r.json()).then(d => { localStorage.setItem('referral-triage', JSON.stringify(d)); location.reload(); });
```

Chrome may ask you to type `allow pasting` first. To start empty again: `localStorage.removeItem('referral-triage')`, then refresh. The expected result below starts from an **empty** inbox.

## Expected result

1. With nothing triaged, the header shows `Awaiting: 12`.
2. Choose **Cardiology**: only R-1001 and R-1008 are listed.
3. Triage R-1001 with **Suggest with AI** as **Category 1**: the header changes to `Cat 1: 1 · Awaiting: 11` straight away. Set status to **Awaiting**: only R-1008 is left in Cardiology.
4. Triage R-1002 by hand. Set specialty and status to **All** and AI to **AI-assisted**: only R-1001. **Manual**: R-1002 and everything else that's been triaged by hand.
