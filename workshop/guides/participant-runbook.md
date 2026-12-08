# Referral Triage: participant runbook

Your take-home guide to the workshop: what to set up beforehand, every step of the guided build, the feature-request inbox, and what to do when something goes wrong.

> ⚠ **All patient data in this workshop is synthetic** and the app is **not medical advice**.

**Contents**
1. [The workshop at a glance](#1-the-workshop-at-a-glance)
2. [Before the workshop: pre-work](#2-before-the-workshop-pre-work)
3. [On the day: the guided build](#3-on-the-day-the-guided-build)
4. [Your turn: pick a request](#4-your-turn-pick-a-request)
5. [Fallen behind? Catch up](#5-fallen-behind-catch-up)
6. [Troubleshooting](#6-troubleshooting)
7. [After the workshop](#7-after-the-workshop)

---

## 1. The workshop at a glance

**The app:** the referral inbox of Riverside Hospital's specialist outpatient service (fictional). Today a triage clinician reads each GP referral, picks a category (Category 1, 2 or 3: seen within 30, 90 or 365 days), returns it for more information, or redirects it to acute care, and writes a justification, all by hand.

**What you'll build:** an **AI triage assist**. "Suggest with AI" sends **only** the referral's reason and clinical notes to an open-weight model (GLM-5.3) hosted by ResetData in Australia, and drafts the outcome and justification into the form. **The clinician reviews, edits and saves; the AI never decides.**

**The loop you'll practise:**

| Step | Tool | What you produce |
|---|---|---|
| **Design** | OpenCode + ResetData | A picture of "done": the AI triage assist UI in the real app, with sample text |
| **Plan** | Jira | A work item with a goal and "done when" checks |
| **Build** | OpenCode + ResetData | The feature, one check at a time, with you approving every change |
| **Test** | OpenCode + `npm test` | Tests for every check, including one proving no patient identifiers reach the AI |

**The tools, in one line each:**
- **OpenCode:** an AI coding agent, like Claude Code or Codex, but open source and it works with any model
- **ResetData:** the model API behind it all, hosted in Australia
- **Jira:** where the work is planned

---

## 2. Before the workshop: pre-work

**Before the day (about 25 minutes):** install the apps on the [pre-work checklist](00-pre-work-checklist.md): Jira (your own free site), GitHub, Node.js, Git and OpenCode. Each row says how to check it worked. If you get stuck, email us before the workshop and we'll help.

**On the day, we set up the rest together** in the setup check: your ResetData account and API key, the workshop code, connecting OpenCode to ResetData, and your Jira project. Sections 2.3 and 2.4 have the steps, so you can also do them early or redo them later.

You'll use a **terminal**: Terminal on macOS, PowerShell on Windows. On Linux, follow the macOS steps. OpenCode also has a desktop app if you'd rather not run the agent in the terminal (section 2.3).

### 2.1 What you'll use

| App | What it is | How we use it on the day |
|---|---|---|
| **Node.js** (v20.19+) and **Git** | Node runs JavaScript apps on your computer; Git downloads and tracks code | Running the referral app, and getting the workshop code |
| **GitHub** | Where developers store, share and collaborate on code | Where the workshop code lives |
| **OpenCode** | An AI coding agent, like Claude Code or Codex, but open source and works with any model | Designing and building the feature with you, asking before every change |
| **ResetData account** | The AI model service, hosted in Australia | Powers the coding agent and the app's AI feature (set up on the day) |
| **Jira** (Free plan) | Where software teams plan and track work | Writing the work item that tells the agent what "done" means |
| **The workshop code** | A small hospital referral app we'll add an AI feature to | Everything we build goes in here (set up on the day) |

### 2.2 Setup check (on the day)

**Before the day** (pre-work)
- [ ] `node -v` shows v20.19 or later, and `git --version` works
- [ ] `opencode --version` shows v2.x
- [ ] You can sign in to your own Jira site and to GitHub

**On the day, together** (sections 2.3 and 2.4)
- [ ] ResetData account created, and an API key ready
- [ ] Repo cloned and `npm ci` run
- [ ] `.env` has your ResetData API key
- [ ] `npm run dev` shows the Riverside Hospital dashboard at http://localhost:5173
- [ ] `npm run agent`, then `Explain this repo in 5 bullets.`, gets a sensible answer
- [ ] A Jira project called "Referral Triage" with the key `RT`, and a test work item `RT-1`
- [ ] OpenCode signed in to Jira (`opencode mcp auth atlassian`), and it can read `RT-1`

### 2.3 OpenCode + ResetData

This repo is already set up to use ResetData. For how OpenCode connects to ResetData, see the [ResetData docs](https://docs.resetdata.ai/guides/coding-tools/#opencode).

1. **Install Node.js and Git.**
   - **macOS / Linux:** Node.js 22 or 24 LTS from [nodejs.org](https://nodejs.org), plus Git.
   - **Windows (PowerShell):**
     ```powershell
     winget install OpenJS.NodeJS.LTS
     winget install Git.Git
     ```
     Then close and reopen PowerShell.

   Check: `node -v` (v20.19 or later) and `git --version`.
2. **Install OpenCode.**
   - **macOS / Linux:**
     ```bash
     curl -fsSL https://opencode.ai/v2/install | bash
     ```
   - **Windows (PowerShell):**
     ```powershell
     npm install -g @opencode/cli
     ```
   Open a new terminal and check: `opencode --version` shows `v2.x`.
3. **Get the code:**
   ```bash
   git clone https://github.com/jgulay-rd/referral-triage-workshop.git
   cd referral-triage-workshop
   npm ci
   cp .env.example .env
   ```
   On Windows (PowerShell), use `Copy-Item .env.example .env` for the last line. Use `npm ci`, not `npm install`: it installs exactly the tested versions.
4. **Add your key.** Create an API key at [app.resetdata.ai](https://app.resetdata.ai) and paste it into `.env` after `RESETDATA_API_KEY=`. `.env` is git-ignored, so your key is never committed.
5. **Run the app:** `npm run dev`, then open http://localhost:5173. You'll see the Riverside Hospital dashboard. Click the **inbox icon** (top right) to open the referral inbox.
6. **Start the agent** in a second terminal, in the same folder: `npm run agent`.
7. **Check it works:** in OpenCode, type `Explain this repo in 5 bullets.` You should get an answer describing a referral triage app. If the agent wants to edit a file or run a command, it **asks first**.

**Prefer the OpenCode desktop app?** It can't see `.env`, so give it the key in a file. From the repo folder:
- **macOS / Linux:**
  ```bash
  printf '%s' "$(grep '^RESETDATA_API_KEY=' .env | cut -d= -f2-)" > .opencode/resetdata-api-key
  chmod 600 .opencode/resetdata-api-key
  cp opencode.desktop.json .opencode/opencode.json
  ```
- **Windows (PowerShell):**
  ```powershell
  $key = (Get-Content .env | Where-Object { $_ -like 'RESETDATA_API_KEY=*' }) -replace '^RESETDATA_API_KEY=', ''
  Set-Content -NoNewline .opencode\resetdata-api-key $key
  Copy-Item opencode.desktop.json .opencode\opencode.json
  ```
Then open the repo folder in the app. Both files are git-ignored.

### 2.4 Jira

1. Sign up for Jira (Free plan) at https://www.atlassian.com/software/jira/free and create **your own** site.
2. Create a project called **Referral Triage** with the key **RT**.
3. Create a test work item. It should get the key `RT-1`.

**Connect OpenCode to Jira** (already switched on in `opencode.json`; sign in once):
4. Run `opencode mcp auth atlassian`. A browser opens: sign in and approve access.
5. Start the agent (`npm run agent`) and type: `Use Jira to read work item RT-1 and summarise it.` You should get a summary of your test work item.

---

## 3. On the day: the guided build

For the guided build, **follow along**: the presenter does each step on screen; you do the same, then wait for the room. Nobody needs to get ahead, and if you fall behind, see [section 5](#5-fallen-behind-catch-up).

### 3.0 Setup check (~25 min)
We set up together, using the checklist in 2.2: your ResetData account and key, the workshop code, OpenCode on ResetData, and your Jira project.

**All set already? Do the warm-up:**
1. `git switch -c warm-up`
2. In OpenCode: `Add a "referrals per specialty" count to the inbox header.`
3. Approve each change and check the browser.
4. Then `git switch main`. The warm-up is thrown away.

### 3.1 Design (~10 min)
**Goal:** shape the AI triage assist in the real app, by eye, before any AI is wired in.

1. Keep `npm run dev` running and open a referral at http://localhost:5173. The page reloads whenever the agent saves a file.
2. In OpenCode, paste this prompt:
   ```
   Add the AI triage assist to the triage form in src/inbox.js, UI only: a 'Suggest with AI' button, and a draft area marked 'AI draft — review' filled with a hard-coded sample outcome and justification. The clinician can edit the draft before saving. Don't call any AI yet. Follow design/DESIGN.md.
   ```
   Approve the change and watch the page update.
3. Iterate by eye, once or twice: `Make it obvious this is a draft the clinician must review, not a decision.`
4. Check: "Suggest with AI" is in the triage form, the draft is marked "AI draft — review", the clinician can edit before saving, and there's **no AI call yet** (sample text only). If the agent adds an AI call, other logic or a new dependency, reject it.
5. Commit: `git add -A && git commit -m "Design: AI triage assist UI"`

**Why it matters:** this screen is the design. In Part 3, `/build` replaces the sample text with the real AI call.

### 3.2 Plan (~10 min)
**Goal:** one work item that defines exactly what "done" means, including what data the AI may see.

Today's request arrived as an email: read [`workshop/inbox/00-ai-triage-assist.txt`](../inbox/00-ai-triage-assist.txt). Turn it into a work item in your Jira project (RT). We'll write it together; it should end up like this:

> **Title:** AI triage assist
>
> **Goal:** The triage clinician can ask the AI to draft a triage outcome and justification, then review, edit and save it.
>
> **Done when:**
> - [ ] "Suggest with AI" fills in a triage outcome and a justification
> - [ ] Nothing is saved until I click Save, and I can edit the draft first
> - [ ] The saved decision shows it was AI-assisted, and survives a refresh
> - [ ] Only the reason and clinical notes are sent to the AI, never the name, date of birth, Medicare number or GP
>
> **Out of scope:** automatic saving, real patient data, masking (later)
>
> **Design:** the AI triage assist UI in the triage form (Part 1)

Note its key (e.g. `RT-2`): in Part 3, `/build RT-2` reads it straight from Jira. (No Jira? Copy the text and paste it after `/build` instead.)

**Why it matters:** if you can't say what done looks like, neither can the agent. The work item holds the *spec*, never patient data.

### 3.3 Build (~30 min)
**Goal:** build the AI triage assist with the agent, approving every change.

**Key ideas:**
- `/build` is a **slash command**: a saved prompt (`.opencode/commands/build.md`) that builds only the next unchecked item, as a small change, and tells you what to click to check it.
- `AGENTS.md` holds the rules the agent always reads, including the **data rules**.

**Steps:**
1. In OpenCode, type `/build RT-2` (your work item's key) and press Enter. The agent reads the work item from Jira. (No Jira? Paste the work item text after `/build` instead.)
2. **Read every change before approving it.** Check that it sends only the reason and clinical notes (an *allowlist*) and that it uses `callModel()` from `src/resetdata.js`.
3. In the browser, open a referral and click **Suggest with AI**. The outcome and justification fill in, marked as a draft.
4. Tick the check in Jira yourself: **the human ticks it, not the agent.**
5. Run `/build RT-2` again for each remaining check: edit then save (shows "AI-assisted"), and survives a refresh.

**Reject (and say why) if the agent:**
- puts the API key, or any `RESETDATA_*` value, in browser code
- sends the whole referral (name, Medicare number) to the model
- rewrites whole files, or adds new dependencies

**How the AI call works:** the browser calls `/api/ai`; the dev server (`vite.config.js`) adds your key and forwards to ResetData. **Your key never reaches the browser.**

### 3.4 Test and run (~15 min, after the break)
**Goal:** prove it works, then ship it.

1. `/test RT-2` (or paste the work item). Review the proposed tests before approving. The `writing-tests` skill (`.opencode/skills/`) tells the agent how to test here.
2. Find the **sovereignty test**: it fails if a name, date of birth or Medicare number is in what's sent to the AI.
3. `npm test`: all green. If a test fails, ask the agent to fix the **code**, never to weaken the test.
4. `npm run dev`, then click through every "done when" check.
5. Commit: `git add -A && git commit -m "AI triage assist"`. Move the Jira item to **Done**.

---

## 4. Your turn: pick a request

Feature requests arrive as **emails** in [`workshop/inbox/`](../inbox/README.md), from people at Riverside Hospital. Pick **one**, start from the `finished` branch, and run the whole loop yourself: **email → Jira work item → build → test**.

**The levels are about how much the email leaves for you to decide, not how hard the feature is:**

| Level | The email… | You… |
|---|---|---|
| **01 Beginner** | Spells out what's wanted | Turn it into a work item, build, review |
| **02 Intermediate** | Leaves some decisions open | Decide the details, write the checks, then build |
| **03 Advanced** | Describes a problem, not a solution | Design the solution, then build |

**How to work a request:**
1. `git switch finished`, then `git switch -c my-request`. Keep `npm run dev` and `npm run agent` running.
2. Turn the email into a Jira work item: type `/ticket`, paste the email's text, and press Enter. It drafts the work item (goal, checks, data rule, design, open questions). **Review it before building**, then tell the agent to create it in Jira. Or write it yourself.
3. `/build RT-5` (your key): it builds the next unchecked item. Review, check in the browser, tick it in Jira, and `/build RT-5` again.
4. `/test RT-5`, then `npm test`. Fix the code, not the test.
5. Click through every check, commit, and move the work item to Done.

**The requests:**
- **Beginner:** [B1 most urgent first](../inbox/01-beginner/B1-most-urgent-first.txt) · [B2 mask identifiers](../inbox/01-beginner/B2-mask-identifiers.txt) · [B3 days waiting](../inbox/01-beginner/B3-days-waiting.txt) · [B4 return-to-GP letter](../inbox/01-beginner/B4-return-to-gp-letter.txt) · [B5 filters and counts](../inbox/01-beginner/B5-filters-and-counts.txt) · [B6 demand vs capacity](../inbox/01-beginner/B6-demand-vs-capacity.txt)
- **Intermediate:** [I1 check completeness](../inbox/02-intermediate/I1-check-completeness.txt) · [I2 keep the AI's draft](../inbox/02-intermediate/I2-keep-ai-draft.txt) · [I3 second opinion](../inbox/02-intermediate/I3-second-opinion.txt) · [I4 privacy-reviewer subagent](../inbox/02-intermediate/I4-privacy-reviewer-subagent.txt) · [I5 planner agent](../inbox/02-intermediate/I5-planner-agent.txt)
- **Advanced:** [A1 published criteria](../inbox/03-advanced/A1-published-criteria.txt) · [A2 morning briefing](../inbox/03-advanced/A2-manager-summary.txt) · [A3 is the AI helping?](../inbox/03-advanced/A3-is-the-ai-helping.txt) · [A4 build team of subagents](../inbox/03-advanced/A4-build-team-subagents.txt) · [A5 safety net for under-triage](../inbox/03-advanced/A5-safety-net-for-downgrades.txt) · [A6 which model? (evals)](../inbox/03-advanced/A6-which-model.txt)


**Go further (Claude Code users):** three starter prompts in [`workshop/go-further/`](../go-further/). Open one, copy everything below the line, and paste it into Claude Code:
- `1-one-repo-two-harnesses.txt`: make this repo work in Claude Code as well as OpenCode, from one set of rules and commands
- `2-each-model-where-the-data-allows.txt`: a Claude Code hook that hands anything touching patient data to OpenCode on ResetData
- `3-claude-orchestrates-opencode-builds.txt`: Claude plans and checks; OpenCode subagents on ResetData build, each in its own worktree

---

## 5. Fallen behind? Catch up

Each part has a branch with its finished state:

| Branch | State |
|---|---|
| `main` | The starting point |
| `checkpoint/1-design` | After Design |
| `checkpoint/2-plan` | After Plan (the work item text is in `workshop/work-item-example.md`) |
| `checkpoint/3-build` | After Build |
| `finished` | The finished app, with tests |

To jump ahead:
```bash
git stash -u                      # put your work aside (you can get it back with: git stash pop)
git switch checkpoint/2-plan      # or whichever part you need
git switch -c my-work             # carry on from here on your own branch
```
Your `.env` stays where it is. If the app was running, it reloads; if not, run `npm run dev`.

---

## 6. Troubleshooting

| Problem | Fix |
|---|---|
| `opencode: command not found` | Close and reopen the terminal. Still missing? Re-run the install command (2.3, step 2). |
| `No .env file found` / `RESETDATA_API_KEY is empty` | `cp .env.example .env` (Windows: `Copy-Item .env.example .env`) and paste your key |
| "Suggest with AI" says it couldn't draft a suggestion | Check `.env` has the key, base URL and model, then **restart `npm run dev`**: it only reads `.env` when it starts |
| 401 / unauthorised | The key is wrong or expired. Create a new one at app.resetdata.ai |
| 403: "Your workspace does not have access to model …" | That model isn't on your ResetData plan, or OpenCode is using a different key from the one you expect. `npm run agent` prints which key it uses (last 4 characters) and ignores an old `RESETDATA_API_KEY` in your shell profile; if it mentions one, delete that line from `~/.zshrc` (or your profile) and open a new terminal. Then try GLM-5.3, which every account has |
| `package-lock.json` shows as changed | You ran `npm install`. Run `git checkout package-lock.json && npm ci` |
| The agent edits without asking | `git checkout opencode.json` |
| The agent goes in circles | Press Esc, restate the single check you want, or catch up with a branch (section 5) |
| Port 5173 is in use | Close the other dev server, or use the address Vite prints |
| OpenCode desktop app can't authenticate | It can't see `.env`: follow "Prefer the OpenCode desktop app?" in 2.3 |

---

## 7. After the workshop

**Keep going:** the repo is yours to keep. Try another request from the [inbox](../inbox/README.md), or use the same loop (design → plan → build → test) on a small task from your own work.

**Use ResetData in your own projects:** copy `workshop/opencode.global.example.json` to `~/.config/opencode/opencode.json` and add your key ([`workshop/README.md`](../README.md) has the steps), so OpenCode uses ResetData in any folder. The [ResetData docs](https://docs.resetdata.ai/guides/coding-tools/#opencode) also cover Codex and Claude Code.

**Where things are in the repo:**
- `src/inbox.js`: the referral inbox and triage form
- `src/ai.js`: the AI triage assist
- `src/resetdata.js`: `callModel()`, which talks to the model through the dev server
- `vite.config.js`: the `/api/ai` endpoint that adds your key server-side
- `AGENTS.md`: the rules the agent follows
- `.opencode/`: the `/ticket`, `/build` and `/test` commands and the testing skill
- `opencode.json`: OpenCode settings (ResetData provider, ask-first permissions, optional Jira)
- `design/DESIGN.md`: the design system the agent follows
- `workshop/`: everything for the workshop: these guides and the feature-request inbox (`inbox/`)

**Glossary:**
- **Harness:** the agent loop that reads, edits and runs code (OpenCode). **Model:** the AI behind it (GLM-5.3).
- **Open-weight model:** a model whose weights are published, so it can be hosted anywhere, including in Australia.
- **Slash command:** a saved prompt you run by name (`/build`, `/test`).
- **Skill:** know-how the agent loads when it needs it (`writing-tests`).
- **Hook:** an action that runs automatically on an event (in OpenCode, a plugin).
- **MCP:** a standard way to give an agent access to tools, like reading Jira.
- **Allowlist:** send only named fields; everything else stays out by default.
- **Sovereignty:** keeping data (here, prompts and patient information) under Australian jurisdiction.
