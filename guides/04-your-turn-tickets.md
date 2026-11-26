# Your turn: pick a ticket

After the guided build, pick **one** ticket at the level that suits you.

| Level | Time | What it stretches |
|---|---|---|
| **Beginner** | ~15–20 min | One `/build` loop on the UI. No new AI call. |
| **Intermediate** | ~25–35 min | A new AI call, or new saved state, and tests |
| **Advanced** | ~40–50 min | Prompt design, extra data, several parts working together |

## How to work a ticket

1. Start from the finished app:
   ```bash
   git switch finished
   git switch -c my-ticket
   ```
2. Copy the ticket into your Jira project as a work item.
3. Same loop as the guided build: (optional) a quick design → `/build` with the work item → review each change → `/test` → click through every "done when" check.
4. Any AI call follows the data rules in `AGENTS.md`: only the fields the AI needs, never patient identifiers.

---

## Beginner

### B1. Show "AI-assisted" in the inbox
**Goal:** A reviewer can see at a glance which triage decisions the AI drafted.

**Done when:**
- [ ] AI-assisted decisions show a small "AI" tag next to their status badge in the inbox
- [ ] Decisions made without the AI show no tag
- [ ] The tag survives a refresh

**Hint:** the saved record already has `aiAssisted` (`src/store.js`); the list is rendered in `src/inbox.js`.

### B2. Most urgent first
**Goal:** The inbox puts the referrals that need action soonest at the top.

**Done when:**
- [ ] Order: Redirect, Category 1, Category 2, Category 3, More info, then Awaiting triage (oldest first)
- [ ] The order updates as soon as a decision is saved
- [ ] The selected referral stays selected after re-sorting

### B3. Mask patient identifiers
**Goal:** Medicare numbers and dates of birth aren't shown in full, to reduce shoulder-surfing.

**Done when:**
- [ ] The referral shows the Medicare number as `•••• ••••• 9` and the date of birth as `••/••/1968`
- [ ] A "Show" button reveals them for that referral only
- [ ] Nothing changes in what's stored or sent to the AI

---

## Intermediate

### I1. "Check completeness" with the AI
**Goal:** Before triaging, the clinician can ask the AI what a thin referral is missing.

**Done when:**
- [ ] A "Check completeness" button lists what's missing (e.g. duration, test results, medications), or says the referral is complete
- [ ] It works on R-1009 (shoulder pain) and R-1012 (low TSH), and says R-1001 is complete
- [ ] Only the reason and clinical notes are sent to the AI, and a test proves it
- [ ] A failed AI call shows an error and Retry

**Hint:** reuse `callModel()` and the allowlist pattern in `src/ai.js`.

### I2. Filters and counts
**Goal:** The clinician can focus on one specialty or status, and see the workload at a glance.

**Done when:**
- [ ] Filter by specialty (dropdown) and by status (Awaiting / triaged)
- [ ] The header shows counts per category (e.g. "Cat 1: 2 · Cat 2: 1 · Awaiting: 7")
- [ ] Counts and filters update when a decision is saved

### I3. Keep the AI's original draft
**Goal:** When the clinician changes the AI's draft, both versions are on record, for review and audit.

**Done when:**
- [ ] When a decision was "AI-assisted (edited)", the decision view shows the AI's original outcome and justification beside the saved one
- [ ] "Accepted as drafted" decisions don't show a duplicate
- [ ] It survives a refresh, and tests cover both cases

---

## Advanced

### A1. Ground the AI in published referral criteria
**Goal:** For one specialty, the AI's draft follows the state's published category criteria, and says which criterion it used.

**Done when:**
- [ ] A criteria file for one specialty (e.g. cardiology, from a NSW or Queensland referral-criteria page) is in the repo, with its source URL
- [ ] For that specialty, the prompt includes the criteria; the justification names the criterion it relied on
- [ ] The sovereignty test still passes: no identifiers are sent
- [ ] Other specialties still work as before

### A2. Clinic manager's summary
**Goal:** A manager can get a short AI summary of the triaged inbox: workload, urgent themes, what's waiting.

**Done when:**
- [ ] A "Summarise inbox" action on the dashboard returns 3–5 bullet points
- [ ] Only de-identified fields are sent (specialty, reason, outcome), never names, dates of birth, Medicare numbers or GPs. A test proves it.
- [ ] It handles an empty or all-awaiting inbox sensibly

### A3. Specialist demand vs capacity
**Goal:** The clinic can see where urgent demand is outstripping specialist capacity, and where extra cover is needed.

**Done when:**
- [ ] Uses `src/capacity.json` (new-patient slots per specialty over the next 30 days). **If it's not in your copy yet, ask a facilitator.**
- [ ] The view compares Category 1 demand (must be seen within 30 days) with capacity, per specialty
- [ ] Specialties over capacity are flagged, with a suggested number of extra sessions
- [ ] Optional: an AI-written one-paragraph staffing note from the numbers only (no patient data)
