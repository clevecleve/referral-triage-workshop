# Referral Triage workshop

A small starter app for learning **agentic coding with open-source tools and sovereign, open-weight models**. You'll use [OpenCode](https://opencode.ai) running on models hosted by ResetData in Australia to design, plan, build and test one AI-enhanced feature.

**The app:** the referral triage screen of a fictional public hospital's specialist outpatient service. Today, a clinical nurse consultant reads each GP referral, picks a triage category (Category 1, 2 or 3: seen within 30, 90 or 365 days), or sends it back for more information, and records a justification, all by hand.

**The feature you'll build:** **AI triage assist**. "Suggest with AI" sends only the referral's reason and clinical notes to a model on ResetData, and drafts a triage category and justification into the form. The clinician reviews, edits and saves; the AI never decides on its own.

> ⚠ **All patient data in this repo is synthetic** and the app is **not medical advice**. Medicare numbers are deliberately invalid.

---

## Setup guides

**Everything in one place:** the [participant runbook](guides/participant-runbook.md) covers pre-work, every step of the guided build, the "Your turn" tickets and troubleshooting. Take it home.

**Before the workshop:** complete the [pre-work checklist](guides/00-pre-work-checklist.md).

Step-by-step guides for each tool are in [`guides/`](guides/README.md):
1. [OpenCode + ResetData](guides/01-opencode-resetdata.md)
2. [Design in OpenCode](guides/02-design-in-opencode.md) (nothing to install)
3. [Jira + OpenCode](guides/03-jira.md)

The quick version is below.

## What you need (macOS and Linux)

- **Node.js 22 or 24 LTS** (`node -v`; 20.19+ also works)
- **Git** (`git --version`)
- **VS Code** (or any editor)
- **OpenCode v2** (`opencode --version`). Install: `curl -fsSL https://opencode.ai/v2/install | bash`
- A **ResetData account and API key** at [app.resetdata.ai](https://app.resetdata.ai). How OpenCode connects to ResetData: [ResetData docs](https://docs.resetdata.ai/guides/coding-tools/#opencode)
- A free **Jira** site, for the planning step (see the guides). The design step uses OpenCode, so there's nothing else to install

## What you need (Windows)

Open **PowerShell** from the Start menu and install the essentials with [winget](https://learn.microsoft.com/windows/package-manager/winget/), which is built into Windows 10 and 11:

```powershell
winget install OpenJS.NodeJS.LTS
winget install Git.Git
```

Prefer installers? Get the Node.js LTS `.msi` from [nodejs.org](https://nodejs.org) and Git from [git-scm.com](https://git-scm.com).

Close and reopen PowerShell so the new tools are on your `PATH`, then check:

```powershell
node -v        # 22 or 24 LTS (20.19+ also works)
git --version
```

You also need:

- **VS Code** (or any editor)
- **OpenCode v2** (`opencode --version`). Install with npm (Node is already installed above): `npm install -g @opencode/cli`
- A **ResetData account and API key** at [app.resetdata.ai](https://app.resetdata.ai). How OpenCode connects to ResetData: [ResetData docs](https://docs.resetdata.ai/guides/coding-tools/#opencode)
- A free **Jira** site, for the planning step (see the guides). The design step uses OpenCode, so there's nothing else to install

## Set up

```bash
git clone https://github.com/jgulay-rd/referral-triage-workshop.git
cd referral-triage-workshop
npm ci
cp .env.example .env
```

Open `.env` and paste in your ResetData API key.

On Windows (PowerShell), use `Copy-Item .env.example .env` for the last line above.

## Run the app

```bash
npm run dev
```

Open the URL it prints (usually http://localhost:5173). You'll land on the hospital's outpatient system dashboard. Most of it is a mock-up (clicking around shows a "no access" message); click the **inbox icon (top right)**, with its notification dot, to open the referral inbox. Click a referral to read it, then record a triage decision by hand: choose an outcome, write a justification and save. In the workshop, you'll add an AI assist to this form.

## Start the agent

In a second terminal, in the same folder:

```bash
npm run agent
```

This starts OpenCode with your ResetData settings from `.env`. The agent asks before it edits a file or runs a command; you approve each step.

Prefer the OpenCode desktop app? Set it up with [guide 1](guides/01-opencode-resetdata.md#using-the-desktop-app-instead).

## Use ResetData in OpenCode everywhere (optional)

The steps above set up OpenCode for **this repo only**. To use ResetData's models in OpenCode in any folder, for example on your own projects after the workshop, add a global config from the template `opencode.global.example.json`. It's like `.env.example`: a copy of a working config with the API key taken out.

**macOS and Linux:**

```bash
mkdir -p ~/.config/opencode
cp opencode.global.example.json ~/.config/opencode/opencode.json
chmod 600 ~/.config/opencode/opencode.json
```

**Windows (PowerShell):**

```powershell
New-Item -ItemType Directory -Force "$HOME\.config\opencode" | Out-Null
Copy-Item opencode.global.example.json "$HOME\.config\opencode\opencode.json"
```

Then open `~/.config/opencode/opencode.json` (on Windows, `%USERPROFILE%\.config\opencode\opencode.json`), replace `PASTE_YOUR_RESETDATA_API_KEY_HERE` with your ResetData API key, and save. Start `opencode` in any folder and choose a ResetData model: **GLM-5.3**, or **DeepSeek V4.1 Flash**, which also reads images (screenshots, diagrams).

- **Already have a global OpenCode config?** Don't overwrite it: copy the `"resetdata"` block from the template into your file's `"provider"` section instead.
- **Changed the config? Restart OpenCode.** It reads its config only when it starts. The desktop app keeps a background service running, which the terminal `opencode` shares, so quit the desktop app too, or run `opencode service restart`.
- **Images refused ("this model does not support image input")?** OpenCode trusts the `modalities` you declare over its own model list. Make sure the model's entry has `"input": ["text", "image"]`, as DeepSeek V4.1 Flash does in the template.
- **Check what OpenCode actually loaded:** `opencode debug config` lists every config file it read, in order.
- **Keep the key out of git.** The filled-in file lives in your home folder, not in this repo. Never paste your key into `opencode.global.example.json`.
- More options: the [ResetData docs for OpenCode](https://docs.resetdata.ai/guides/coding-tools/#opencode).

## Run the tests

```bash
npm test
```

## The workshop loop

1. **Design:** in OpenCode, add the AI triage assist's UI to the real app, with sample text and no AI call yet, using the prompt in `design/PROMPT.md`. Iterate by eye at `localhost:5173`, then commit.
2. **Plan:** write a work item (in Jira) with a goal and "done when" checks.
3. **Build:** in OpenCode, run `/build` followed by your work item. Review and approve each change.
4. **Test:** run `/test` followed by your work item, then `npm test`.
5. **Run:** `npm run dev` and click through every check.

## Your turn

After the guided build, pick one ticket from [`tickets/`](tickets/README.md). There are three levels (beginner, intermediate and advanced), set by how much you decide yourself, not by how hard the feature is. Every ticket starts from the `finished` branch.

## Fallen behind? Catch up

Each part of the workshop has a branch with the finished state of that part:

| Branch | State |
|---|---|
| `main` | The starting point |
| `checkpoint/1-design` | After Design |
| `checkpoint/2-plan` | After Plan (includes an example work item) |
| `checkpoint/3-build` | After Build |
| `finished` | The finished app, with tests |

To jump ahead:

```bash
git stash -u                      # put your work aside (you can get it back)
git switch checkpoint/2-plan      # or whichever part you need
git switch -c my-work             # carry on from here on your own branch
```

Your `.env` file stays where it is.

## How it fits together

- `src/main.js`: the app shell and page routing
- `src/dashboard.js`: the outpatient system home screen (a mock-up for realism)
- `src/inbox.js`: the referral inbox and triage form (where the feature goes)
- `src/store.js`: the triage categories, and saved decisions in your browser (`localStorage`)
- `src/resetdata.js`: `callModel()` sends messages to the model through the dev server
- `src/ai.js`: the AI triage assist (you build this)
- `vite.config.js`: a small server-side endpoint, `/api/ai`, that adds your API key and forwards requests to ResetData. **Your key never reaches the browser.**
- `src/capacity.json`, `src/ai-trial-log.json`, `public/sample-decisions.json`: synthetic data some tickets build on
- `design/`: the Part 1 brief (`PROMPT.md`) and the design system (`DESIGN.md`)
- `tickets/`: the "Your turn" tickets, one file each
- `AGENTS.md`: the rules the agent follows in this repo
- `.opencode/`: OpenCode's `/build` and `/test` commands and a testing skill
- `opencode.json`: OpenCode settings: the ResetData provider, "ask before acting" permissions, and an optional Jira connection (off by default)
- `opencode.global.example.json`: a template for a **global** OpenCode config (in your home folder) so you can use ResetData's models in any project. Contains no API key
- `.env.example`: a template for `.env`, which holds your API key for this repo
- `guides/`: step-by-step setup guides

## Licence

MIT. See `LICENSE`.
