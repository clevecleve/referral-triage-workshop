---
description: Turn a loose requirement (e.g. an email) into a Jira work item
---
Here is the requirement, as I received it (for example, an email):

$ARGUMENTS

Before drafting, read:
- AGENTS.md, for the data rules
- design/DESIGN.md, the design system any UI must follow
- the existing screens and code in src/ that this change would touch

Draft one Jira work item, in this format:

- **Title:** short, plain English
- **Goal:** one sentence, from the user's point of view
- **Done when:** 3–5 checks. Each one is a single behaviour I can click in the browser, see in a command's output, see an agent do in OpenCode, or prove with `npm test`. No vague checks like "code is clean".
- **Out of scope:** what this work item won't do
- **Data the AI may see:** only if there's an AI call. Name exactly which fields are sent; never the patient's name, date of birth, Medicare number or referring GP. If the feature must not call the AI (for example because it uses identifiers), say so and add a "done when" check that proves it.
- **Design:** if the UI doesn't change (e.g. an agent file or a script), write "No UI change". Otherwise: which screen or component changes, and that it follows design/DESIGN.md and the existing UI (colours, type, buttons, badges). No new fonts, colours or dependencies. Name the screen and the elements that change.
- **Open questions:** anything the requirement leaves unclear. List them; don't guess silently.

Show me the draft and stop. Don't write any code.

When I say so, create it in Jira, in project RT unless I name another project, using the Atlassian tools:
1. Call getAccessibleAtlassianResources and take the cloudId from the result (it's at data.resources[0].cloudId).
2. Call createJiraIssue with flat arguments: cloudId, projectKey (e.g. "RT"), issueType "Task", summary (the title) and description (the whole work item as text, including the "done when" checks).
3. If a tool call fails, read the error message, fix the arguments and try again. Don't stop and say you can't; tell me the exact error if it still fails after three tries.

Then tell me the new work item's key, so I can run `/build <key>`.
