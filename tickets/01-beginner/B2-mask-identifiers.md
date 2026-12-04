# B2. Mask patient identifiers

| Level | Builds on | Starts from | Touches |
|---|---|---|---|
| Beginner: fully specified, paste and review | The AI triage assist's data rule: the AI never sees identifiers. Now the screen shows them less too. | `finished` | `src/inbox.js` |

## Problem statement

The AI triage assist keeps patient identifiers away from the model, but the screen still shows every one of them. Triage happens in shared offices, and each open referral displays the full Medicare number and date of birth, though the clinician rarely needs them to triage. That's an easy privacy leak by shoulder-surfing.

## Suggested solution

Mask the two identifiers in the referral view (`renderDetail()` in `src/inbox.js`): Medicare number to the last digit, date of birth to the year. A "Show" button reveals them for that referral only, and they mask again when another referral is opened. Display only: stored data and the AI request don't change, and the existing sovereignty test proves it.

## User stories

**US1. Hidden by default.** As a triage clinician working in a shared office, I want identifiers masked by default, so that passers-by can't read them.
- [ ] The referral shows the Medicare number as •••• ••••• 9 (last digit only) and the date of birth as ••/••/1968 (year only)

**US2. Reveal when needed.** As a triage clinician, I want to reveal the identifiers for one referral when I need them.
- [ ] A "Show" button reveals both, for that referral only
- [ ] Opening another referral masks them again

**US3. Display only.** As the privacy officer, I want masking to change only the screen, so that it can't affect what's stored or what the AI sees.
- [ ] Nothing changes in what's stored or what's sent to the AI, and the existing tests still pass

## Work item (paste into Jira, then after `/build`)

```text
B2. Mask patient identifiers

Goal: Medicare numbers and dates of birth aren't shown in full, to reduce shoulder-surfing.

Done when:
- [ ] The referral shows the Medicare number as •••• ••••• 9 (last digit only) and the date of birth as ••/••/1968 (year only)
- [ ] A "Show" button reveals both, for that referral only
- [ ] Opening another referral masks them again
- [ ] Nothing changes in what's stored or what's sent to the AI, and the existing tests still pass

Notes for the agent: change only how renderDetail() in src/inbox.js displays the values. Don't change src/referrals.json, src/store.js or src/ai.js.
```

## Expected result

1. Open R-1001 (Alex Nguyen). Date of birth shows `••/••/1968`; Medicare no. shows `•••• ••••• 9`.
2. Click **Show**: `03/02/1968` and `0123 45678 9` appear.
3. Open R-1002, then go back to R-1001: masked again.
4. **Suggest with AI** still works on R-1001, and `npm test` still passes, including the sovereignty test.
