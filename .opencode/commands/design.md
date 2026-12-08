---
description: Shape the UI for a requirement (e.g. an email) in the real app, with sample data and no logic
---
Here is the requirement, as I received it (for example, an email):

$ARGUMENTS

Before changing anything, read:
- AGENTS.md, for the rules
- design/DESIGN.md, the design system any UI must follow
- the existing screens and code in src/ that this change would touch

Then add the UI this requirement needs to the real app, so I can judge it by eye at localhost:5173:
- UI only: the new buttons, fields, columns or panels, filled with hard-coded sample data that looks realistic.
- No AI calls, no fetch, no saving new data, no new dependencies, and don't edit src/referrals.json.
- Follow design/DESIGN.md and the existing UI (colours, type, buttons, badges). Keep the change small.
- Mark sample data clearly in the code (e.g. a SAMPLE_ constant), so the next step can replace it with the real behaviour.

When you're done:
1. Say in one line what you added.
2. Tell me exactly where to look in the browser.
3. List any design questions the requirement leaves open.
4. Remind me to commit it ("Design: …") before running /ticket with the same requirement.
