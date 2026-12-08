# I5. A planner agent that writes work items

| Level | Builds on | Starts from | Touches |
|---|---|---|---|
| Intermediate: direction given, you make the decisions marked ✎ | The guided build's work item (`workshop/work-item-example.md`) and the `/build` command, which builds from it | `finished` | `.opencode/agents/planner.md` (new) `[validate: OpenCode v2 agent folder]` |

**What's different about this ticket:** you don't change the app. You build an agent for the "plan" step of the loop.

## Problem statement

The guided build worked because the work item was good: one clear goal, checks you can click, and a line on exactly what the AI may see. Writing that is the step people skip or rush, and a general agent asked to "plan" tends to start writing code. The next features on Referral Triage will only be as good as their work items.

## Suggested solution

A **primary agent** you switch to for planning (in OpenCode, Tab cycles primary agents `[validate in v2]`). Given a one-line idea, it writes a work item in this team's format, using the guided build's work item as its example. It can read the repo, so it can refer to real files and the existing AI feature, but it can't edit or run anything.

In OpenCode, an agent is a Markdown file with frontmatter (a description, `mode: primary`, the model and its permissions) and its prompt as the body. `[validate: OpenCode v2 file location, frontmatter keys and permission syntax]` *It's like* Claude Code's plan mode, with your team's definition of a good work item built in.

**✎ Decisions you'll make before `/build`:**
1. **What's "our format"?** Which sections, in what order, how many checks?
2. **What makes a check good?** Write the rules the planner applies (e.g. clickable or testable, one behaviour each).
3. **The data line:** when is it required, and what must it say?
4. **What does it do with a vague idea?** Ask questions, or propose options?

## User stories

**US1. Idea in, work item out.** As a developer, I want to turn a one-line idea into a work item in our format, so that `/build` has a clear spec.
- [ ] A primary agent defined in `.opencode/agents/planner.md` turns a one-line idea into a work item
- [ ] ✎ *You write:* the format it must follow

**US2. Checks you can click.** As a developer, I want every check to be verifiable, so that I know when it's done.
- [ ] ✎ *You write:* your rules for a good check, and how the planner handles a vague one

**US3. The data line is never missing.** As the privacy officer, I want every AI-related work item to say exactly what the AI may see, so that the data rule is set before any code.
- [ ] When the idea involves an AI call, the work item names exactly the fields the AI may see, never patient identifiers

**US4. Plans, doesn't build.** As a developer, I want the planner unable to edit, so that planning stays planning.
- [ ] It has no edit or shell permissions, and asking it to "build it" gets a reply pointing back to the build agent

## Your work item

Copy the user stories into a Jira work item, replacing every ✎ with your decision. Ask the build agent to check the OpenCode docs for the agent file format first.

## How to test it

Switch to the planner and try:
1. `Show how long each referral has been waiting.`
2. `Let the AI suggest which specialist clinic to book.`
3. `Make the code better.`

## Expected result

1. Idea 1 gives a work item you could `/build` straight away (compare it with ticket B3).
2. Idea 2 includes a data line naming the fields the AI may see.
3. Idea 3 doesn't produce "code is clean" as a check; it asks or narrows.
4. "Build it" gets a polite refusal, and no edit prompt appears.
5. Bonus: `/build` the output of idea 1 with the build agent. Was it good enough?

## Facilitator notes: one good answer

Format: title, goal (one sentence), 3–5 "done when", out of scope, data line. A good check names one behaviour you can click or test. The data line is required whenever any AI call is added or changed. For vague ideas, ask up to three questions, then propose. Stretch: with the Atlassian MCP signed in, let it create the Jira item, still with no file edits.
