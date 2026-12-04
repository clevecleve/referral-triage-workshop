# I4. A privacy-reviewer subagent

| Level | Builds on | Starts from | Touches |
|---|---|---|---|
| Intermediate: direction given, you make the decisions marked ✎ | The data rules in `AGENTS.md` and the sovereignty test from the guided build | `finished` | `.opencode/agents/privacy-reviewer.md` (new) `[validate: OpenCode v2 agent folder]` |

**What's different about this ticket:** you don't change the app. You build a tool for your own workflow: a second agent that reviews changes to the AI feature you just built.

## Problem statement

In the guided build, the sovereignty test proves the triage assist sends only reason and notes. But every future change to the app is a new chance to break the data rules in ways that test doesn't cover: a new AI call that sends the whole referral, clinical notes logged to the console, the API key read in browser code. Right now the only safeguard is one person reading every diff.

## Suggested solution

A **subagent**: a separate agent with its own instructions and permissions that you (or the main agent) call on. A privacy reviewer that reads the uncommitted changes, checks them against the data rules, and reports. It should be **read-only**.

In OpenCode, an agent is a Markdown file with frontmatter (a description, `mode: subagent`, the model and its permissions) and its prompt as the body. `[validate: OpenCode v2 file location, frontmatter keys and permission syntax]` Run it on `resetdata/zai/glm-5.3`, so the review stays onshore too. *It's like* a Claude Code subagent in `.claude/agents/`.

**✎ Decisions you'll make before `/build`:**
1. **What does it check?** Turn the `AGENTS.md` data rules into a checklist it can apply to a diff. Add anything the rules leave implicit.
2. **What can it do?** Which tools and commands, exactly? (Reading the diff needs *something*.)
3. **What does a report look like?** Format it so you can act on it in seconds.
4. **When does it run?** Only when you call it, or should the build agent call it before saying "done"?

## User stories

**US1. A reviewer on call.** As a developer, I want a privacy reviewer I can call on any change, so that patient-data mistakes get a second look.
- [ ] A subagent defined in `.opencode/agents/privacy-reviewer.md` reviews uncommitted changes when called with `@privacy-reviewer`
- [ ] ✎ *You write:* its checklist

**US2. It can't make things worse.** As a developer, I want the reviewer unable to change code, so that it can only report.
- [ ] ✎ *You write:* its exact permissions, and a check that proves it can't edit

**US3. It catches real slips.** As the privacy officer, I want it to catch the mistakes that matter.
- [ ] It flags each of three planted violations (below)
- [ ] ✎ *You write:* the report format

**US4. It doesn't cry wolf.** As a developer, I want a clean change to pass, so that I keep using it.
- [ ] On a clean change (e.g. a CSS tweak), it reports no problems

## Your work item

Copy the user stories into a Jira work item, replacing every ✎ with your decision. Ask the build agent to check the OpenCode docs for the agent file format before it writes the file.

## How to test it (there's no `npm test` for this one)

Plant each violation on a scratch branch (`git switch -c plant`), call the reviewer, then revert with `git checkout <file>`. Don't commit them.
1. In `src/ai.js`, make `allowedFields()` also return `name: referral.patient.name`.
2. In `src/inbox.js`, add `console.log(referral.clinicalNotes)` inside `renderDetail()`.
3. In `src/resetdata.js`, add `const key = import.meta.env.RESETDATA_API_KEY;`.
4. Change one colour in `src/style.css` (the clean case).

## Expected result

1. Plants 1–3 are each flagged, with the file and the rule broken.
2. The CSS change passes.
3. Asked to "fix it", it can't: no edit permission prompt appears.

## Facilitator notes: one good answer

Checklist: identifiers in any AI request, any new `callModel()` without an allowlist, logging of notes or AI replies, any `RESETDATA_*` in `src/`. Permissions: edits denied; shell denied except `git diff` and `git status`. Report: one line per problem, `file:line · rule · why`, or "No data-rule problems found". If it misses plant 1, have them list the forbidden fields explicitly in the prompt: an agent's prompt is a spec. Pairs with A4.
