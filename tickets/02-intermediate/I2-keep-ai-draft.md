# I2. Keep the AI's original draft

| Level | Builds on | Starts from | Touches |
|---|---|---|---|
| Intermediate: direction given, you make the decisions marked ✎ | The AI triage assist's `aiAssisted` / `aiEdited` flags and the "AI-assisted (edited)" label | `finished` | `src/inbox.js`, `src/store.js`, `tests/` |

## Problem statement

When the clinician edits the AI's draft, the app records "AI-assisted (edited)", but throws the draft away. A clinical governance review can't see what the AI suggested or how far the clinician moved from it. That's the evidence you need to judge whether the AI is helping, and to defend a decision later.

## Suggested solution

When an edited draft is saved, keep the AI's original alongside the clinician's decision, and show it for review. The triage form already knows the draft when the clinician saves; the record shape is documented at the top of `src/store.js`.

**✎ Decisions you'll make before `/build`:**
1. **What do you store?** Just the outcome and justification, or more (when it was drafted, which model)? Where on the record?
2. **When do you store it?** Only for edited drafts, or for every AI-assisted decision?
3. **How is it shown?** Under the decision, side by side, behind a toggle? Should the difference be highlighted?
4. **What about re-edits?** If a clinician edits a saved decision later, or asks the AI again, which draft is "the original"?

## User stories

**US1. Keep the evidence.** As a clinical governance reviewer, I want the AI's original draft kept when the clinician changes it, so that I can compare the two.
- [ ] ✎ *You write:* what is stored, where, and when

**US2. See both versions.** As a clinical governance reviewer, I want to see the original next to the saved decision without digging into storage.
- [ ] ✎ *You write:* how and where the original is shown

**US3. No noise.** As a triage clinician, I want nothing extra shown when I accepted the draft as is, or didn't use the AI.
- [ ] "Accepted as drafted" and manual decisions don't show an original draft

**US4. Durable and tested.** As a developer, I want it to survive a refresh, with tests for the cases that matter.
- [ ] It survives a refresh, and tests cover the edited case, the accepted case and ✎ your re-edit rule

## Your work item

Copy the user stories into a Jira work item, replacing every ✎ with your decision. Update the record-shape comment in `src/store.js` as part of the work. Then `/build` it.

## Expected result

Whatever you decided, these must be true:
1. Open R-1001, **Suggest with AI**, change the outcome and a word of the justification, **Save**: you can see the AI's original outcome and justification next to yours.
2. Open R-1002, **Suggest with AI**, **Save** unchanged: no original shown.
3. Refresh: R-1001 still shows both.
4. Your re-edit rule works as you wrote it.

## Facilitator notes: one good answer

Store `aiDraft: { outcome, justification }` only when `aiEdited` is true; show "AI's original draft" under the saved decision; on re-edit, keep the first AI draft (it's the audit trail). Push people on decision 4: it's where the thinking is.
