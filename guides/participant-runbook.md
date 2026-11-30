# Referral Triage: participant runbook

Your take-home guide to the workshop: what to set up beforehand, every step of the guided build, the "Your turn" tickets, and what to do when something goes wrong.

> ⚠ **All patient data in this workshop is synthetic** and the app is **not medical advice**.

**Contents**
1. [The workshop at a glance](#1-the-workshop-at-a-glance)
2. [Before the workshop: pre-work](#2-before-the-workshop-pre-work)
3. [On the day: the guided build](#3-on-the-day-the-guided-build)
4. [Your turn: pick a ticket](#4-your-turn-pick-a-ticket)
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
| **Design** | Open Design | A picture of "done": `design/ai-triage-assist.html` |
| **Plan** | Jira | A work item with a goal and "done when" checks |
| **Build** | OpenCode + ResetData | The feature, one check at a time, with you approving every change |
| **Test** | OpenCode + `npm test` | Tests for every check, including one proving no patient identifiers reach the AI |

**The tools, in one line each:**
- **OpenCode:** an AI coding agent, like Claude Code or Codex, but open source and it works with any model
- **ResetData:** the model API behind it all, hosted in Australia
- **Open Design:** an AI design tool, like Claude Artifacts or Lovable, but open source
- **Jira:** where the work is planned

---

## 2. Before the workshop: pre-work

Do all of this **before the day, and allow about an hour**: most of it is installing apps. If you get stuck, email us before the workshop and we'll help. We'll check it together at the start; if you're all set, you'll go straight to a warm-up task.

### 2.1 What you'll need

You don't need to have used any of these before. Here's what each one is, and how we'll use it.

| App | What it is | How we use it on the day | Install | Time |
|---|---|---|---|---|
| **Node.js** (v20.19+) and **Git** | Node runs JavaScript apps on your computer; Git downloads and tracks code | Running the referral app, and getting the workshop code | [nodejs.org](https://nodejs.org) and [git-scm.com](https://git-scm.com). Windows: `winget install OpenJS.NodeJS.LTS` and `winget install Git.Git` | ~15 min |
| **ResetData account** | The AI model service, hosted in Australia | Powers the coding agent, the design tool and the app's AI feature | Sign up at [app.resetdata.ai](https://app.resetdata.ai) and create an API key | ~5 min |
| **OpenCode** | An AI coding agent, like Claude Code or Codex, but open source and works with any model | Builds the feature with you, asking before every change | macOS/Linux: `curl -fsSL https://opencode.ai/v2/install \| bash`. Windows: `npm install -g @opencode/cli` | ~10 min |
| **Open Design** | An AI design tool, like Claude Artifacts or Lovable, but open source | Sketching the feature before we build it | Download from [open-design.ai/download](https://open-design.ai/download/) (macOS, Windows; on Linux, pair with a colleague) | ~10 min |
| **Jira** (Free plan) | Where software teams plan and track work | Writing the work item that tells the agent what "done" means | Sign up at [atlassian.com/software/jira/free](https://www.atlassian.com/software/jira/free) | ~10 min |
| **The workshop code** | A small hospital referral app we'll add an AI feature to | Everything we build goes in here | `git clone`, then `npm ci` (section 2.3) | ~10 min |

You'll also use a **terminal**: Terminal on macOS, PowerShell on Windows. OpenCode also has a desktop app if you'd rather not run the agent in the terminal (section 2.3).

### 2.2 Checklist

**OpenCode + ResetData** (section 2.3)
- [ ] `node -v` shows v20.19 or later
- [ ] `opencode --version` shows v2.x
- [ ] Repo cloned and `npm ci` run
- [ ] `.env` has your ResetData API key
- [ ] `npm run dev` shows the Riverside Hospital dashboard at http://localhost:5173
- [ ] `npm run agent`, then `Explain this repo in 5 bullets.`, gets a sensible answer

**Open Design** (section 2.4)
- [ ] Open Design installed (macOS or Windows; on Linux, pair with a colleague), usage sharing off
- [ ] Connected to ResetData (`qwen/qwen3-coder-30b-a3b-instruct`), and a test design works

**Jira** (section 2.5)
- [ ] Your own Jira site (Free plan)
- [ ] A project called "Referral Triage" with the key `RT`
- [ ] A test work item `RT-1`
- [ ] Optional: OpenCode connected to Jira, and it can read `RT-1`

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

### 2.4 Open Design + ResetData

1. Download from https://open-design.ai/download/:
   - **macOS:** `…-mac-arm64.dmg` (Apple Silicon) or `…-mac-x64.dmg` (Intel)
   - **Windows:** `…-win-x64-setup.exe`
   - **Linux:** no desktop build, so pair with a colleague
2. Install and open it. When asked about sharing usage data, choose **Don't share**.
3. In **Settings**, add a provider:
   - Type: **OpenAI** (OpenAI-compatible)
   - Base URL: `https://app.resetdata.ai/api/v1`
   - API key: your ResetData API key
   - Model: `qwen/qwen3-coder-30b-a3b-instruct`
4. Save. **Check it works:** create a design with `Design a card showing a patient referral with a Triage button.`

### 2.5 Jira

1. Sign up for Jira (Free plan) at https://www.atlassian.com/software/jira/free and create **your own** site.
2. Create a project called **Referral Triage** with the key **RT**.
3. Create a test work item. It should get the key `RT-1`.

**Optional: let OpenCode read your Jira work items** (we'll demo this on the day):
1. In `opencode.json`, under `"atlassian"`, change `"disabled": true` to `"disabled": false`.
2. Run `opencode mcp auth atlassian`, sign in and approve access.
3. Check: `opencode mcp list` shows `atlassian` as connected.
4. In OpenCode: `Use Jira to read work item RT-1 and summarise it.`

---

## 3. On the day: the guided build

For the guided build, **follow along**: the presenter does each step on screen; you do the same, then wait for the room. Nobody needs to get ahead, and if you fall behind, see [section 5](#5-fallen-behind-catch-up).

### 3.0 Setup check (~15 min)
We run through the checklist in 2.2 together.

**All set already? Do the warm-up:**
1. `git switch -c warm-up`
2. In OpenCode: `Add a "referrals per specialty" count to the inbox header.`
3. Approve each change and check the browser.
4. Then `git switch main`. The warm-up is thrown away.

### 3.1 Design (~8 min)
**Goal:** a picture of "done" for the agent to build from.

1. Open `design/PROMPT.md` and read the brief.
2. In Open Design, start a new design. Attach `design/current-triage-screen.png` (today's screen), add `design/DESIGN.md` (the app's design system), paste the brief and send.
3. Check the preview: "Suggest with AI" is in the triage form, the draft is marked "AI draft — review", and the clinician can edit before saving.
4. Refine once: `Make it obvious this is a draft the clinician must review, not a decision.`
5. Export as **HTML** and save it into the repo as **`design/ai-triage-assist.html`**.

**Why it matters:** a design removes the guesswork, for you and for the agent.

### 3.2 Plan (~9 min)
**Goal:** one work item that defines exactly what "done" means, including what data the AI may see.

In your Jira project (RT), create this work item:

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
> **Design:** `design/ai-triage-assist.html`

Then copy the whole work item: you'll paste it into OpenCode next.

**Why it matters:** if you can't say what done looks like, neither can the agent. The work item holds the *spec*, never patient data.

### 3.3 Build (~23 min)
**Goal:** build the AI triage assist with the agent, approving every change.

**Key ideas:**
- `/build` is a **slash command**: a saved prompt (`.opencode/commands/build.md`) that builds only the next unchecked item, as a small change, and tells you what to click to check it.
- `AGENTS.md` holds the rules the agent always reads, including the **data rules**.

**Steps:**
1. In OpenCode, type `/build`, paste the work item, press Enter.
2. **Read every change before approving it.** Check that it sends only the reason and clinical notes (an *allowlist*) and that it uses `callModel()` from `src/resetdata.js`.
3. In the browser, open a referral and click **Suggest with AI**. The outcome and justification fill in, marked as a draft.
4. Tick the check in Jira yourself: **the human ticks it, not the agent.**
5. Run `/build` again for each remaining check: edit then save (shows "AI-assisted"), and survives a refresh.

**Reject (and say why) if the agent:**
- puts the API key, or any `RESETDATA_*` value, in browser code
- sends the whole referral (name, Medicare number) to the model
- rewrites whole files, or adds new dependencies

**How the AI call works:** the browser calls `/api/ai`; the dev server (`vite.config.js`) adds your key and forwards to ResetData. **Your key never reaches the browser.**

### 3.4 Test and run (~12 min)
**Goal:** prove it works, then ship it.

1. `/test`, then paste the work item. Review the proposed tests before approving. The `writing-tests` skill (`.opencode/skills/`) tells the agent how to test here.
2. Find the **sovereignty test**: it fails if a name, date of birth or Medicare number is in what's sent to the AI.
3. `npm test`: all green. If a test fails, ask the agent to fix the **code**, never to weaken the test.
4. `npm run dev`, then click through every "done when" check.
5. Commit: `git add -A && git commit -m "AI triage assist"`. Move the Jira item to **Done**.

---

## 4. Your turn: pick a ticket

Pick **one** ticket at the level that suits you, and run the whole loop on your own.

| Level | Time | What it stretches |
|---|---|---|
| **Beginner** | ~15–20 min | One `/build` loop on the UI. No new AI call. |
| **Intermediate** | ~25–35 min | A new AI call, or new saved state, and tests |
| **Advanced** | ~40–50 min | Prompt design, extra data, several parts working together |

**How to work a ticket:**
1. Start from the finished app:
   ```bash
   git switch finished
   git switch -c my-ticket
   ```
2. Copy the ticket into your Jira project.
3. Run the same loop: (optional) a quick design → `/build` with the work item → review each change → `/test` → click through every check.
4. Any AI call follows the data rules in `AGENTS.md`: only the fields the AI needs, never patient identifiers.

### Beginner

#### B1. Show "AI-assisted" in the inbox
**Goal:** A reviewer can see at a glance which triage decisions the AI drafted.

**Done when:**
- [ ] AI-assisted decisions show a small "AI" tag next to their status badge in the inbox
- [ ] Decisions made without the AI show no tag
- [ ] The tag survives a refresh

**Hint:** the saved record already has `aiAssisted` (`src/store.js`); the list is rendered in `src/inbox.js`.

#### B2. Most urgent first
**Goal:** The inbox puts the referrals that need action soonest at the top.

**Done when:**
- [ ] Order: Redirect, Category 1, Category 2, Category 3, More info, then Awaiting triage (oldest first)
- [ ] The order updates as soon as a decision is saved
- [ ] The selected referral stays selected after re-sorting

#### B3. Mask patient identifiers
**Goal:** Medicare numbers and dates of birth aren't shown in full, to reduce shoulder-surfing.

**Done when:**
- [ ] The referral shows the Medicare number as `•••• ••••• 9` and the date of birth as `••/••/1968`
- [ ] A "Show" button reveals them for that referral only
- [ ] Nothing changes in what's stored or sent to the AI

---

### Intermediate

#### I1. "Check completeness" with the AI
**Goal:** Before triaging, the clinician can ask the AI what a thin referral is missing.

**Done when:**
- [ ] A "Check completeness" button lists what's missing (e.g. duration, test results, medications), or says the referral is complete
- [ ] It works on R-1009 (shoulder pain) and R-1012 (low TSH), and says R-1001 is complete
- [ ] Only the reason and clinical notes are sent to the AI, and a test proves it
- [ ] A failed AI call shows an error and Retry

**Hint:** reuse `callModel()` and the allowlist pattern in `src/ai.js`.

#### I2. Filters and counts
**Goal:** The clinician can focus on one specialty or status, and see the workload at a glance.

**Done when:**
- [ ] Filter by specialty (dropdown) and by status (Awaiting / triaged)
- [ ] The header shows counts per category (e.g. "Cat 1: 2 · Cat 2: 1 · Awaiting: 7")
- [ ] Counts and filters update when a decision is saved

#### I3. Keep the AI's original draft
**Goal:** When the clinician changes the AI's draft, both versions are on record, for review and audit.

**Done when:**
- [ ] When a decision was "AI-assisted (edited)", the decision view shows the AI's original outcome and justification beside the saved one
- [ ] "Accepted as drafted" decisions don't show a duplicate
- [ ] It survives a refresh, and tests cover both cases

---

### Advanced

#### A1. Ground the AI in published referral criteria
**Goal:** For one specialty, the AI's draft follows the state's published category criteria, and says which criterion it used.

**Done when:**
- [ ] A criteria file for one specialty (e.g. cardiology, from a NSW or Queensland referral-criteria page) is in the repo, with its source URL
- [ ] For that specialty, the prompt includes the criteria; the justification names the criterion it relied on
- [ ] The sovereignty test still passes: no identifiers are sent
- [ ] Other specialties still work as before

#### A2. Clinic manager's summary
**Goal:** A manager can get a short AI summary of the triaged inbox: workload, urgent themes, what's waiting.

**Done when:**
- [ ] A "Summarise inbox" action on the dashboard returns 3–5 bullet points
- [ ] Only de-identified fields are sent (specialty, reason, outcome), never names, dates of birth, Medicare numbers or GPs. A test proves it.
- [ ] It handles an empty or all-awaiting inbox sensibly

#### A3. Specialist demand vs capacity
**Goal:** The clinic can see where urgent demand is outstripping specialist capacity, and where extra cover is needed.

**Done when:**
- [ ] Uses `src/capacity.json` (new-patient slots per specialty over the next 30 days). **If it's not in your copy yet, ask a facilitator.**
- [ ] The view compares Category 1 demand (must be seen within 30 days) with capacity, per specialty
- [ ] Specialties over capacity are flagged, with a suggested number of extra sessions
- [ ] Optional: an AI-written one-paragraph staffing note from the numbers only (no patient data)

---

## 5. Fallen behind? Catch up

Each part has a branch with its finished state:

| Branch | State |
|---|---|
| `main` | The starting point |
| `checkpoint/1-design` | After Design |
| `checkpoint/2-plan` | After Plan (the work item text is in `WORK-ITEM-EXAMPLE.md`) |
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
| `package-lock.json` shows as changed | You ran `npm install`. Run `git checkout package-lock.json && npm ci` |
| The agent edits without asking | `git checkout opencode.json` |
| The agent goes in circles | Press Esc, restate the single check you want, or catch up with a branch (section 5) |
| Port 5173 is in use | Close the other dev server, or use the address Vite prints |
| OpenCode desktop app can't authenticate | It can't see `.env`: follow "Prefer the OpenCode desktop app?" in 2.3 |
| On Linux, no Open Design | Pair with a neighbour for Design, or `git switch checkpoint/1-design` |

---

## 7. After the workshop

**Keep going:** the repo is yours to keep. Try another ticket from section 4, or use the same loop (design → plan → build → test) on a small task from your own work.

**Use ResetData in your own projects:** the [ResetData docs](https://docs.resetdata.ai/guides/coding-tools/#opencode) show how to set up OpenCode (and Codex or Claude Code) with ResetData outside this repo.

**Where things are in the repo:**
- `src/inbox.js`: the referral inbox and triage form
- `src/ai.js`: the AI triage assist
- `src/resetdata.js`: `callModel()`, which talks to the model through the dev server
- `vite.config.js`: the `/api/ai` endpoint that adds your key server-side
- `AGENTS.md`: the rules the agent follows
- `.opencode/`: the `/build` and `/test` commands and the testing skill
- `opencode.json`: OpenCode settings (ResetData provider, ask-first permissions, optional Jira)

**Glossary:**
- **Harness:** the agent loop that reads, edits and runs code (OpenCode). **Model:** the AI behind it (GLM-5.3).
- **Open-weight model:** a model whose weights are published, so it can be hosted anywhere, including in Australia.
- **Slash command:** a saved prompt you run by name (`/build`, `/test`).
- **Skill:** know-how the agent loads when it needs it (`writing-tests`).
- **Hook:** an action that runs automatically on an event (in OpenCode, a plugin).
- **MCP:** a standard way to give an agent access to tools, like reading Jira.
- **Allowlist:** send only named fields; everything else stays out by default.
- **Sovereignty:** keeping data (here, prompts and patient information) under Australian jurisdiction.
