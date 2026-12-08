# Design brief (Part 1, in OpenCode)

In Part 1 you shape the AI triage assist **in the real app**, by eye, before any AI is wired in. The agent builds the UI straight into the triage form, and you iterate on it live at `http://localhost:5173`: Vite reloads the page as soon as the agent saves a file. No throwaway mock-up.

## 1. Paste this into OpenCode

```
Add the AI triage assist to the triage form in src/inbox.js, UI only: a 'Suggest with AI' button, and a draft area marked 'AI draft — review' filled with a hard-coded sample outcome and justification. The clinician can edit the draft before saving. Don't call any AI yet. Follow design/DESIGN.md.
```

Approve the change, then look at a referral in the browser.

## 2. Iterate by eye

One or two rounds, for example:

```
Make it obvious this is a draft the clinician must review, not a decision.
```

Clear beats polished. **Keep the scope:** if the agent adds an AI call, other logic or a new dependency, reject it. Part 1 is the look only.

## 3. Done when

- "Suggest with AI" sits in the triage form
- The draft is marked "AI draft — review"
- The clinician can edit the draft before saving
- No AI call yet: sample text only

## 4. Commit

```bash
git add -A && git commit -m "Design: AI triage assist UI"
```

This screen is the design. In Part 2 the work item points at it; in Part 3, `/build` replaces the sample text with the real AI call. Stuck or slow? `git switch checkpoint/1-design` has the finished UI.
