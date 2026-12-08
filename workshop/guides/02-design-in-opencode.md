# 2. Design in OpenCode

There's nothing extra to install: the design step uses OpenCode, which you set up in [guide 1](01-opencode-resetdata.md).

In Part 1 of the workshop you shape the AI triage assist **in the real app**, before any AI is wired in. The agent adds the UI (a "Suggest with AI" button and a draft area filled with sample text) straight into the triage form, and you iterate on it by eye at `http://localhost:5173`. Vite reloads the page whenever the agent saves a file.

1. Keep `npm run dev` running and open a referral at `http://localhost:5173`. In OpenCode (`npm run agent`), paste:
   ```
   Add the AI triage assist to the triage form in src/inbox.js, UI only: a 'Suggest with AI' button, and a draft area marked 'AI draft — review' filled with a hard-coded sample outcome and justification. The clinician can edit the draft before saving. Don't call any AI yet. Follow design/DESIGN.md.
   ```
   Approve the change and watch the page update.
2. Iterate once or twice, by eye: `Make it obvious this is a draft the clinician must review, not a decision.`
3. If the agent adds an AI call, other logic or a new dependency, reject it: Part 1 is the look only.
4. Check: "Suggest with AI" sits in the triage form · the draft is marked "AI draft — review" · the clinician can edit before saving · no AI call yet, sample text only.
5. Commit: `git add -A && git commit -m "Design: AI triage assist UI"`.

That screen is the design: in Part 3, `/build` replaces the sample text with the real AI call.

**Behind or stuck?** `git switch checkpoint/1-design` has the finished UI.
