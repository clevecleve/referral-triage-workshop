# 2. Design in OpenCode

There's nothing extra to install: the design step uses OpenCode, which you set up in [guide 1](01-opencode-resetdata.md).

In Part 1 of the workshop you ask OpenCode for a **static HTML mock-up** of the AI triage assist, saved as `design/ai-triage-assist.html`. It's a picture of "done", with no logic, that the agent builds from in Part 3.

The full brief and the prompt to paste are in [`design/PROMPT.md`](../design/PROMPT.md). In short:

1. In OpenCode (`npm run agent`), paste the prompt from `design/PROMPT.md`. The agent reads the brief, the design system (`design/DESIGN.md`) and today's triage form (`src/inbox.js`, `src/style.css`), then writes the mock-up. Approve the new file.
2. Open `design/ai-triage-assist.html` in your browser.
3. Refine once: `Make it obvious this is a draft the clinician must review, not a decision.`
4. Commit it.

**Why the HTML and not a screenshot?** GLM-5.3, the model on ResetData we use, reads text, not images. Pointing it at the real form's HTML and CSS also keeps the mock-up close to what's already there.

**Behind or stuck?** `git switch checkpoint/1-design` has a finished mock-up.
