# A4. A build team of subagents

| Level | Builds on | Starts from |
|---|---|---|
| Advanced: you design it. Problem and constraints given; you write the solution, the stories and the checks | The guided build's loop (`/build`, `/test`, the writing-tests skill, `AGENTS.md`) and the AI feature's data rules | `finished` |

**What's different about this ticket:** you design an agent workflow, then use it to build one beginner ticket (for example B3 or B4) on top of the AI feature.

## Problem statement

In the guided build, one agent did everything: wrote the code, wrote the tests and, in effect, judged whether it had broken the data rules. It marks its own homework, and it gets worse as its context fills up. Real teams split those jobs so each check is independent. As Referral Triage grows beyond the first AI feature, that matters more: every new change can touch patient data.

## Suggested solution

**Fixed constraints:**
- Every edit is still approved by a human.
- Every agent runs on ResetData (`resetdata/zai/glm-5.3` or `qwen/qwen3-coder-30b-a3b-instruct`), so nothing leaves Australia.
- Each agent gets the **narrowest permissions that let it do its job**.

In OpenCode, an agent is a Markdown file with frontmatter (description, `mode: primary` or `subagent`, model, permissions) and its prompt as the body. A primary agent can call subagents, and each subagent works in its own context. `[validate: OpenCode v2 agent folder, frontmatter keys, permission syntax, how subagents are called and shown, and whether permissions can be scoped to a folder]` *It's like* a Claude Code main agent with `.claude/agents/` subagents.

**Questions to answer before you write a work item:**
1. Which jobs deserve their own agent? (Implementing, testing, privacy review, planning? Something else?)
2. For each agent: exactly what may it edit and run? What stops the implementer from editing tests, or the tester from "fixing" code to pass?
3. Who decides "done", and what must have happened first?
4. Which model for which agent, and why?
5. Was it worth it? How will you compare with a single agent (time, tokens on the ResetData dashboard, quality)?

**One direction (if you're stuck):** a read-only `lead` (primary) that delegates each "done when" item; `implementer` (edits `src/` only); `test-writer` (edits `tests/` only, runs `npm test`); `privacy-reviewer` (read-only; reuse I4's).

## User stories

**Seed story:** As a developer, I want a lead agent to delegate a work item to specialist subagents with only the permissions each one needs, so that no single agent writes the code, writes the tests and approves its own work.

✎ **Write 2–4 more stories**, each with acceptance checks you can verify. Cover at least: permissions you can prove (try to make an agent break its role), the "done" gate, and building a real beginner ticket with the team.

## Done when

You define it. At show and tell, show the agent files, the run that built the beginner ticket, and your answer to question 5.

## Facilitator notes: one sketch

The four agents above. Proof of permissions: ask the implementer to run `npm test` (denied), the test-writer to edit `src/inbox.js` (denied), the reviewer to fix something (denied). The lead won't report done until the reviewer passes. Draw out: **permissions are the design** ("which agent could leak a Medicare number, and how did you stop it?"), and more agents isn't always better. If folder-scoped permissions aren't supported in v2, fall back to "ask" plus prompt rules, and discuss why a prompt is weaker than a permission.
