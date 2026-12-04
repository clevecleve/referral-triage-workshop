# B4. Return-to-GP letter

| Level | Builds on | Starts from | Touches |
|---|---|---|---|
| Beginner: fully specified, paste and review | The AI triage assist: for thin referrals it drafts "More information needed" and a justification saying what's missing | `finished` | `src/inbox.js`, `src/style.css` |

## Problem statement

For a thin referral, the AI now drafts "More information needed" with a justification listing what's missing, and the clinician saves it. Then someone still has to write to the GP, in another system, copying details by hand. The useful part, what's missing, is already in the app but stops there.

## Suggested solution

For a saved "More information needed" decision, show a **Letter to GP** preview under the decision, filled from a template: the GP's name and practice, the patient's name and date of birth, the referral ID and reason, and the saved justification (AI-drafted or not) as the "what we need" paragraph. A **Copy letter** button copies it. A plain template, **no AI call**: the letter contains identifiers, so it never leaves the browser.

## User stories

**US1. A letter, ready to send.** As a triage clinician, I want a return-to-GP letter built from my saved decision, so that I don't type it from scratch.
- [ ] A saved "More information needed" decision shows a "Letter to GP" preview with the GP's name and practice, the patient's name and date of birth, the referral ID, the reason, and the saved justification

**US2. Only when it applies.** As a triage clinician, I want the letter only for "More information needed".
- [ ] Other outcomes show no letter

**US3. Get it out of the app.** As an administration officer, I want to copy the letter in one click, so that I can paste it into our correspondence system.
- [ ] A "Copy letter" button copies the letter text and shows "Copied"

## Work item (paste into Jira, then after `/build`)

```text
B4. Return-to-GP letter

Goal: When a referral needs more information, the clinician gets a ready-to-send letter to the GP.

Done when:
- [ ] A saved "More information needed" decision shows a "Letter to GP" preview with the GP's name and practice, the patient's name and date of birth, the referral ID, the reason, and the saved justification
- [ ] Other outcomes show no letter
- [ ] A "Copy letter" button copies the letter text and shows "Copied"

Notes for the agent: build the letter in renderDecision() in src/inbox.js from a plain template. Fill it with textContent, not innerHTML. No AI call: this letter contains patient identifiers.
```

## Expected result

1. Open **R-1009** (Ben Kowalski, "Right shoulder pain. Please see."), click **Suggest with AI**. It usually drafts **More information needed** and lists what's missing. **Save**.
2. Under the decision: a letter to **Dr J. Patel, Strathfield Medical Rooms**, about Ben Kowalski (27/01/1983), referral R-1009, "Shoulder pain", with the justification as the request.
3. Click **Copy letter** and paste it into any text editor: the same text.
4. Save R-1001 as **Category 1**: no letter.
5. In the **Network** tab, no request is made when the letter appears.
