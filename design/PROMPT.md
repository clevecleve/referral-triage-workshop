# Design brief (Part 1, in OpenCode)

In Part 1 you ask OpenCode for a **static mock-up** of the feature, a picture of "done" for the agent to build from in Part 3. No logic, just how it looks.

**Why HTML, not a screenshot:** GLM-5.3 can't read images, so the agent works from the real form's HTML and CSS instead of `current-triage-screen.png`.

## 1. Paste this into OpenCode

```
Read design/PROMPT.md and design/DESIGN.md, and the current triage form in src/inbox.js (renderTriageForm) and its CSS in src/style.css.
Create a static HTML mock-up of the triage form with the AI triage assist: no logic, just how it looks.
Save it as design/ai-triage-assist.html.
```

## 2. What the mock-up must show

- Redesign only the "Triage decision" form. Keep the rest of the referral screen as it is today.
- **User:** a triage clinician. **Job:** get an AI-drafted triage outcome and justification, review and edit it, then save.
- A **"Suggest with AI"** button, a **"Drafting…"** state, a clear **"AI draft — review before saving"** marker on the drafted fields, and an **error state with Retry**.
- The clinician decides: nothing saves until they click **"Save triage decision"**.
- Follow `design/DESIGN.md`. Desktop width only. One self-contained HTML file (inline CSS, no scripts, no external links).
- Show the states side by side or stacked on one page, so they can all be seen at once.

## 3. Check it, refine once, commit

1. Open `design/ai-triage-assist.html` in your browser (double-click it, or drag it onto a browser window).
2. Refine once, in OpenCode: `Make it obvious this is a draft the clinician must review, not a decision.`
3. Refresh the browser and check the four things in section 2.
4. Commit: `git add design/ai-triage-assist.html && git commit -m "Design: AI triage assist mock-up"`

Clear beats polished. Stuck or slow? `git switch checkpoint/1-design` has a finished mock-up.
