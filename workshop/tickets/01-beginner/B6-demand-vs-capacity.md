# B6. Specialist demand vs capacity

| Level | Builds on | Starts from | Touches |
|---|---|---|---|
| Beginner: fully specified, paste and review. A bigger feature, but every number is already decided | Saved Category 1 decisions (AI-assisted or not); the AI call pattern in `src/ai.js` for the optional note | `finished` | `src/capacity.js` (new), `src/inbox.js`, `tests/`; reads `src/capacity.json` |

**Why this is beginner:** it touches more code than most tickets, but the spec, the formula and the expected numbers are all written down. Your job is to review what the agent builds and check it against the table. A well-defined feature is fast for an agent, however big it is.

## Problem statement

With the AI triage assist, the team assigns categories faster, so Category 1 demand shows up sooner. But triage decides *how soon* a patient must be seen, not whether there's a slot. When Category 1 demand for a specialty outruns its new-patient slots, patients breach the 30-day target, and the clinic finds out weeks later from the waiting-time report.

## Suggested solution

A "Demand vs capacity" panel above the inbox list. For each specialty: Category 1 demand (`category1Waiting` from `src/capacity.json`, plus referrals triaged Category 1 in this inbox), slots in the next 30 days (`newPatientSlots`), and the gap. Flag over-capacity specialties with extra sessions = (demand − slots) ÷ `slotsPerSession`, rounded up. The calculation is a pure function in a new `src/capacity.js`. Optionally, an AI-written staffing note from the numbers only, using `callModel()` like the triage assist. Leave `src/dashboard.js` alone: `AGENTS.md` says it's a mock-up.

`src/capacity.json` is synthetic and already in the repo. Its `category1Waiting` values add up to the dashboard's "Waitlist · Cat 1: 41".

## User stories

**US1. See the gap.** As the outpatient manager, I want Category 1 demand next to capacity for every specialty, so that I can see where we'll breach.
- [ ] A "Demand vs capacity" panel above the inbox list has one row per specialty: Category 1 demand, slots in the next 30 days, and the gap

**US2. Demand includes today's triage.** As the outpatient manager, I want today's Category 1 decisions counted on top of the waitlist.
- [ ] Category 1 demand = category1Waiting from src/capacity.json + referrals triaged Category 1 in this inbox

**US3. Know what to do about it.** As the outpatient manager, I want over-capacity specialties flagged with the extra sessions needed.
- [ ] Specialties over capacity are flagged, with extra sessions = (demand − slots) ÷ slotsPerSession, rounded up

**US4. Live and tested.** As a developer, I want the panel to update on save, with the calculation under test.
- [ ] The panel updates as soon as a decision is saved, and tests cover the calculation

**US5 (optional). A note for the executive.** As the outpatient manager, I want an AI-drafted staffing note from the numbers only.
- [ ] A "Draft staffing note" button asks the AI for a one-paragraph note, sending only the panel's numbers (no patient data), and a test proves it

## Work item (paste into Jira, then after `/build`)

```text
B6. Specialist demand vs capacity

Goal: The clinic can see where urgent demand is outstripping specialist capacity, and how many extra clinic sessions would cover it.

Done when:
- [ ] A "Demand vs capacity" panel above the inbox list has one row per specialty: Category 1 demand, slots in the next 30 days, and the gap
- [ ] Category 1 demand = category1Waiting from src/capacity.json + referrals triaged Category 1 in this inbox
- [ ] Specialties over capacity are flagged, with extra sessions = (demand − slots) ÷ slotsPerSession, rounded up
- [ ] The panel updates as soon as a decision is saved, and tests cover the calculation
- [ ] Optional: a "Draft staffing note" button asks the AI for a one-paragraph note, sending only the panel's numbers (no patient data), and a test proves it

Notes for the agent: put the calculation in a new src/capacity.js as a pure function, demandVsCapacity(capacity, records, referrals), so it's easy to test. Don't edit src/capacity.json or src/referrals.json. For the optional note, reuse callModel() from src/resetdata.js.
```

## Expected result

1. With nothing triaged, the panel shows:

   | Specialty | Cat 1 demand | Slots (30 days) | Status |
   |---|---|---|---|
   | Cardiology | 9 | 10 | OK |
   | Dermatology | 6 | 12 | OK |
   | Endocrinology | 5 | 4 | **Over by 1 · 1 extra session** |
   | Gastroenterology | 8 | 8 | At capacity |
   | Neurology | 10 | 6 | **Over by 4 · 2 extra sessions** |
   | Orthopaedics | 3 | 9 | OK |

2. Triage **R-1004** (iron deficiency and weight loss, Gastroenterology) as **Category 1**. Gastroenterology changes to 9 against 8: **over by 1 · 1 extra session**.
3. Triage **R-1001** and **R-1008** (both Cardiology) as **Category 1**. Cardiology goes to 11 against 10: **over by 1 · 1 extra session**.
4. Triage a referral as **Category 2**: nothing in the panel changes.

## Facilitator notes

The table was computed from `src/capacity.json` (added 4 Dec). If the file changes, recompute it. The file must be on the `finished` branch before the day.
