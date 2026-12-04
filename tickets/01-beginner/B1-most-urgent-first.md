# B1. Most urgent first

| Level | Builds on | Starts from | Touches |
|---|---|---|---|
| Beginner: fully specified, paste and review | The AI triage assist: AI-drafted and manual decisions are both saved outcomes | `finished` | `src/inbox.js` |

## Problem statement

Now that the AI drafts decisions, the team triages faster, and the inbox fills with categories quickly. But it still lists referrals in file order, so a redirect to acute care or a Category 1 referral can sit halfway down the list. The booking team works top to bottom, and the most urgent patients are the easiest to miss.

## Suggested solution

Sort a copy of the referrals in `renderList()` (`src/inbox.js`) by the saved outcome: Redirect, Category 1, 2, 3, More info, then Awaiting triage, oldest received first. AI-assisted and manual decisions sort the same way. Re-sort after every save, and keep the selected referral selected. Never edit `src/referrals.json`.

## User stories

**US1. Urgent at the top.** As a booking officer, I want the most urgent referrals at the top of the inbox, so that I act on them first.
- [ ] The list is ordered: Redirect, Category 1, Category 2, Category 3, More info, then Awaiting triage (oldest received first)

**US2. Always current.** As a triage clinician, I want the order to update as soon as I save, whether I used the AI or not, so that I don't have to refresh.
- [ ] The order updates as soon as a decision is saved

**US3. Don't lose my place.** As a triage clinician, I want the referral I'm working on to stay open when the list re-sorts.
- [ ] The selected referral stays selected (highlighted, with its details open) after re-sorting

## Work item (paste into Jira, then after `/build`)

```text
B1. Most urgent first

Goal: The inbox puts the referrals that need action soonest at the top.

Done when:
- [ ] The list is ordered: Redirect, Category 1, Category 2, Category 3, More info, then Awaiting triage (oldest received first)
- [ ] The order updates as soon as a decision is saved
- [ ] The selected referral stays selected (highlighted, with its details open) after re-sorting

Notes for the agent: sort a copy of the referrals in renderList() in src/inbox.js. Never edit src/referrals.json. Don't change the AI triage assist.
```

**Shortcut (optional): start with sample decisions.** To skip triaging by hand first, load 8 sample decisions: in the browser, open the developer console on `localhost:5173` and run:

```js
fetch('/sample-decisions.json').then(r => r.json()).then(d => { localStorage.setItem('referral-triage', JSON.stringify(d)); location.reload(); });
```

Chrome may ask you to type `allow pasting` first. To start empty again: `localStorage.removeItem('referral-triage')`, then refresh. The expected result below starts from an **empty** inbox.

## Expected result

1. With nothing triaged, the list starts with R-1012 (received 10/11/2026) and ends with R-1001 and R-1002 (16/11/2026).
2. Open R-1006 (sudden severe headache), click **Suggest with AI** (it usually drafts **Redirect**), and **Save**. It jumps to the top and stays highlighted, with its details still open.
3. Triage R-1001 as **Category 1**. It goes second, under R-1006.
