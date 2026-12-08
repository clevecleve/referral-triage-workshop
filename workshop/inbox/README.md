# Inbox: feature requests

Feature requests arrive the way they do at work: as **emails** (plain `.txt` files) from people at Riverside Hospital (all fictional). Your job is the same as on a real team:

**email → Jira work item → build → test**

[`00-ai-triage-assist.txt`](00-ai-triage-assist.txt) is the request we build together in the guided build. After that, in "Your turn", pick **one** request below.

## The levels

The level is about **how much the email leaves for you to decide**, not how hard the feature is. An agent builds a well-defined feature fast, however big it is. What takes time is working out what to build.

| Level | The email… | You… |
|---|---|---|
| **01 Beginner** | Spells out what's wanted, often with examples | Turn it into a work item, build, review |
| **02 Intermediate** | Describes the need, but leaves some decisions open | Decide the details, write the checks, then build |
| **03 Advanced** | Describes a problem, not a solution | Design the solution, decide what the AI may see, then build |

## How to work a request

**1. Start from the finished app:**
```bash
git switch finished
git switch -c my-request
```
Keep `npm run dev` running in one terminal and `npm run agent` in another.

**2. Turn the email into a Jira work item** with the `/ticket` command. Open the email, copy all of its text, and paste it after `/ticket`:
```
/ticket From: Josh Kemp, Outpatient Bookings Team Leader
Subject: Urgent referrals getting lost in the inbox
Hi team, My team books appointments by working down the inbox …
```
The agent reads the email, the data rules (`AGENTS.md`) and the design system (`design/DESIGN.md`), and drafts a work item: a goal, 3–5 "done when" checks, what's out of scope, what the AI may see, the design, and any open questions. **Review it before you build.** Is every check something you can click or test? Is the data rule right? Answer its open questions, then say "create it in Jira" and note the key. (You can also write the work item yourself.)

**3. Build, one check at a time:** `/build RT-5` (your work item's key). The agent reads it from Jira and builds only the next unchecked item. Read each change before approving it. Check it in the browser, tick it in Jira, then `/build RT-5` again.

**4. Test:** `/test RT-5`. The agent writes the tests and runs them itself (`npm test`, plus `npm run test:live` if the feature calls the AI); approve each command. If a test fails, fix the code, not the test.

**5. Done:** click through every check, commit, and move the work item to Done. If you like, reply to the sender: what changed, and anything you decided.

**Tips:**
- **No Jira?** Paste the work item text after `/build` instead of the key.
- **Skip triaging by hand:** load 8 sample decisions. In the browser console on `localhost:5173`: `fetch('/sample-decisions.json').then(r => r.json()).then(d => { localStorage.setItem('referral-triage', JSON.stringify(d)); location.reload(); });` (Chrome may ask you to type `allow pasting` first). Start empty again: `localStorage.removeItem('referral-triage')`, then refresh.
- **Added an agent or command in `.opencode/`?** Restart OpenCode (`npm run agent` again) before using it.
- **Agent going in circles?** Press Esc and paste just the one check you're on.
- **Everything's broken?** `git stash -u`, then `git switch finished` and `git switch -c my-request-2`.
- **Any AI call** follows the data rules in `AGENTS.md`: only the fields the AI needs, never a name, date of birth, Medicare number or GP.

---

## 01 Beginner

| Email | From | About |
|---|---|---|
| [B1 · Most urgent first](01-beginner/B1-most-urgent-first.txt) | Bookings team leader | Sort the inbox by urgency |
| [B2 · Mask patient identifiers](01-beginner/B2-mask-identifiers.txt) | Privacy officer | Hide Medicare numbers and dates of birth on screen |
| [B3 · How long has it been waiting?](01-beginner/B3-days-waiting.txt) | Triage CNC | Days waiting, and overdue flags |
| [B4 · Return-to-GP letter](01-beginner/B4-return-to-gp-letter.txt) | Correspondence officer | A ready-to-send letter for "more information needed" |
| [B5 · Filters and counts](01-beginner/B5-filters-and-counts.txt) | Triage CNC | Filter by specialty, status and AI-assisted |
| [B6 · Specialist demand vs capacity](01-beginner/B6-demand-vs-capacity.txt) | Outpatient services manager | Will we breach Category 1 targets? |

## 02 Intermediate

| Email | From | About |
|---|---|---|
| [I1 · Check completeness before triage](02-intermediate/I1-check-completeness.txt) | Triage CNC | What's missing from a thin referral |
| [I2 · Keep the AI's original draft](02-intermediate/I2-keep-ai-draft.txt) | Clinical governance chair | An audit trail for edited AI drafts |
| [I3 · A second opinion from another model](02-intermediate/I3-second-opinion.txt) | Clinical director | Flag when two models disagree |
| [I4 · A privacy-reviewer subagent](02-intermediate/I4-privacy-reviewer-subagent.txt) | Engineering lead | An agent that reviews changes against the data rules |
| [I5 · A planner agent](02-intermediate/I5-planner-agent.txt) | Engineering lead | An agent that turns emails into work items |

## 03 Advanced

| Email | From | About |
|---|---|---|
| [A1 · Published referral criteria](03-advanced/A1-published-criteria.txt) | Orthopaedic surgeon | Drafts that cite the state's criteria |
| [A2 · Morning briefing](03-advanced/A2-manager-summary.txt) | Outpatient services manager | A daily summary without over-sharing patient data |
| [A3 · Is the AI helping?](03-advanced/A3-is-the-ai-helping.txt) | Clinical governance chair | Evidence to keep, or drop, the AI |
| [A4 · A build team of subagents](03-advanced/A4-build-team-subagents.txt) | Engineering lead | Agents that don't mark their own homework |
| [A5 · A safety net for under-triage](03-advanced/A5-safety-net-for-downgrades.txt) | Clinical director | Catch urgent referrals saved as less urgent |
| [A6 · Which model should we use?](03-advanced/A6-which-model.txt) | Clinical director | An eval: score each model against expected outcomes |

**Data the requests mention** (all synthetic, already in the repo): `src/referrals.json` (the inbox), `src/capacity.json` (B6), `src/ai-trial-log.json` (A3, A5), `public/sample-decisions.json` (the sample decisions).
