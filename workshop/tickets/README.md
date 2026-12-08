# Your turn: pick a ticket

By now the guided build is done: [Ticket 0, the AI triage assist](00-ai-triage-assist.md), is in the app. Every ticket below **builds on it**, starting from the `finished` branch. Pick **one**.

## How the levels work

The level is about **how much thinking and guidance you give the agent**, not how big the feature is. An agent builds a well-defined feature fast, however big it is. What takes time is deciding what to build.

| Level | The ticket gives you | You | Pick this if… |
|---|---|---|---|
| **01 Beginner** · *follow the spec* | Everything: problem, solution, user stories with every check, a work item ready to paste, the expected result | Paste, `/build`, review each change, check the result | You're new to coding agents and want to learn the loop |
| **02 Intermediate** · *fill the gaps* | The problem, a direction, user stories with some checks marked ✎, and the decisions to make | Make the decisions, write the missing checks, then build | You've used an agent and want to practise specifying |
| **03 Advanced** · *own the design* | The problem, fixed constraints, questions to answer, one seed user story | Design the solution, write the stories and checks, decide what the AI may see, then build | You use Claude Code or Codex most days |

Every ticket is written as a **problem statement**, a **suggested solution** and **user stories**. Intermediate and advanced tickets end with **facilitator notes**: one good answer. Try it yourself first, and read them only when you're stuck.

## How to work a ticket

**1. Start from the finished app** (in a terminal, in the repo folder):
```bash
git switch finished
git switch -c my-ticket
```
Keep `npm run dev` running in one terminal and `npm run agent` (OpenCode) in another. The app is at `http://localhost:5173`.

**2. Plan:** in your Jira site's RT project, create a work item: a goal and "done when" checks. Beginner tickets give you the block to paste. For intermediate and advanced, write it from the user stories, replacing every ✎ with your decision.

**3. Build, one check at a time:** in OpenCode, type `/build `, paste the work item, and press Enter. The agent builds only the **first unchecked** item.
- Read each change before you approve it. Reject anything that breaks the data rules in `AGENTS.md`.
- Do what the agent tells you to click in the browser. If it works, tick that item in Jira, change its `[ ]` to `[x]` in your copy, and run `/build` again with the updated work item.

**4. Test:** `/test`, paste the work item, approve the tests, then `npm test`. If a test fails, fix the code, not the test.

**5. Check:** click through the expected result (or your own "done when"). Then commit:
```bash
git add -A && git commit -m "B1: most urgent first"
```

**Useful at any point:**
- **Start the inbox again from empty:** in the browser's developer console, run `localStorage.removeItem('referral-triage')`, then refresh.
- **Skip triaging by hand:** some tickets show a one-line command to load sample decisions.
- **The agent is going in circles:** press Esc, then paste just the one check you're on.
- **Everything's broken:** `git stash -u`, then `git switch finished` and `git switch -c my-ticket-2`.
- **Any AI call** follows the data rules in `AGENTS.md`: an allowlist of only the fields the AI needs, and never a name, date of birth, Medicare number or GP.

---

## 01 Beginner: follow the spec

| Ticket | Problem it solves |
|---|---|
| [B1. Most urgent first](01-beginner/B1-most-urgent-first.md) | Urgent referrals, AI-drafted or not, sit halfway down the list |
| [B2. Mask patient identifiers](01-beginner/B2-mask-identifiers.md) | The AI never sees identifiers, but the screen shows them all |
| [B3. How long has it been waiting?](01-beginner/B3-days-waiting.md) | The Category 1 clock runs down while referrals wait for triage |
| [B4. Return-to-GP letter](01-beginner/B4-return-to-gp-letter.md) | The AI says what's missing, but the letter to the GP is still typed by hand |
| [B5. Filters and counts](01-beginner/B5-filters-and-counts.md) | No way to focus on a specialty, or to pull up just the AI-assisted decisions |
| [B6. Specialist demand vs capacity](01-beginner/B6-demand-vs-capacity.md) | Capacity breaches are found weeks too late. *A big feature, fully specified* |

## 02 Intermediate: fill the gaps

| Ticket | Problem it solves |
|---|---|
| [I1. Check completeness before triage](02-intermediate/I1-check-completeness.md) | Thin referrals are only found when the full draft comes back |
| [I2. Keep the AI's original draft](02-intermediate/I2-keep-ai-draft.md) | Edited AI drafts are thrown away, so they can't be audited |
| [I3. A second opinion from another model](02-intermediate/I3-second-opinion.md) | One fluent draft hides a borderline case |
| [I4. A privacy-reviewer subagent](02-intermediate/I4-privacy-reviewer-subagent.md) | One person is the only check on data-rule slips in future changes *(agents)* |
| [I5. A planner agent that writes work items](02-intermediate/I5-planner-agent.md) | Good work items are the step people skip *(agents)* |

## 03 Advanced: own the design

| Ticket | Problem it solves |
|---|---|
| [A1. Ground the AI in published referral criteria](03-advanced/A1-published-criteria.md) | Drafts can't point to the state's published criteria |
| [A2. The outpatient manager's morning briefing](03-advanced/A2-manager-summary.md) | No quick picture of the day, without over-sharing patient data |
| [A3. Is the AI helping?](03-advanced/A3-is-the-ai-helping.md) | The governance committee must decide whether to keep the AI |
| [A4. A build team of subagents](03-advanced/A4-build-team-subagents.md) | One agent writes the code, the tests and judges its own work *(subagents)* |
| [A5. A safety net for under-triage](03-advanced/A5-safety-net-for-downgrades.md) | The AI, or a rushed clinician, can make an urgent referral wait a year |

**Data the tickets use** (all synthetic, already in the repo): `src/referrals.json` (the inbox), `src/capacity.json` (B6), `src/ai-trial-log.json` (A3, A5), `public/sample-decisions.json` (the optional sample decisions).
