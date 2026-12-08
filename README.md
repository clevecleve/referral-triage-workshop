# Referral Triage workshop

A small starter app for learning **agentic coding with open-source tools and sovereign, open-weight models**. You'll use [OpenCode](https://opencode.ai) running on models hosted by ResetData in Australia to design, plan, build and test one AI-enhanced feature.

**The app:** the referral triage screen of a fictional public hospital's specialist outpatient service. Today, a clinical nurse consultant reads each GP referral, picks a triage category (Category 1, 2 or 3: seen within 30, 90 or 365 days), or sends it back for more information, and records a justification, all by hand.

**The feature you'll build:** **AI triage assist**. "Suggest with AI" sends only the referral's reason and clinical notes to a model on ResetData, and drafts a triage category and justification into the form. The clinician reviews, edits and saves; the AI never decides on its own.

> ⚠ **All patient data in this repo is synthetic** and the app is **not medical advice**. Medicare numbers are deliberately invalid.

**Here for the workshop?** Start at [`workshop/README.md`](workshop/README.md): setup guides, the guided build, the feature-request inbox and how to catch up. Everything course-related lives in `workshop/`; the rest of the repo is the app.

---

## What you need (macOS and Linux)

- **Node.js 22 or 24 LTS** (`node -v`; 20.19+ also works)
- **Git** (`git --version`)
- **VS Code** (or any editor)
- **OpenCode v2** (`opencode --version`). Install: `curl -fsSL https://opencode.ai/v2/install | bash`
- A **ResetData account and API key** at [app.resetdata.ai](https://app.resetdata.ai). How OpenCode connects to ResetData: [ResetData docs](https://docs.resetdata.ai/guides/coding-tools/#opencode)
- A free **Jira** site, for the planning step (see [Connect OpenCode to Jira](#connect-opencode-to-jira) below). The design step uses OpenCode, so there's nothing else to install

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
- A free **Jira** site, for the planning step (see [Connect OpenCode to Jira](#connect-opencode-to-jira) below). The design step uses OpenCode, so there's nothing else to install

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

### Prefer the OpenCode desktop app?

The desktop app is started by your operating system, not from this terminal, so it can't see `.env` and fails to authenticate. Give it the key in a file instead (both files are git-ignored). From the repo folder:

**macOS and Linux:**
```bash
printf '%s' "$(grep '^RESETDATA_API_KEY=' .env | cut -d= -f2-)" > .opencode/resetdata-api-key
chmod 600 .opencode/resetdata-api-key
cp opencode.desktop.json .opencode/opencode.json
```

**Windows (PowerShell):**
```powershell
$key = (Get-Content .env | Where-Object { $_ -like 'RESETDATA_API_KEY=*' }) -replace '^RESETDATA_API_KEY=', ''
Set-Content -NoNewline .opencode\resetdata-api-key $key
Copy-Item opencode.desktop.json .opencode\opencode.json
```

Then open this folder in the OpenCode app (quit and reopen it if it's running) and ask `Explain this repo in 5 bullets.` If you change your key, update `.env`, repeat the commands, and reopen the app.

## Connect OpenCode to Jira

The agent reads your Jira work items directly, through Atlassian's MCP server. It's already set up in `opencode.json`; you only need to sign in, once. You need a Jira site (the free plan is fine) with at least one work item.

1. Sign in to Atlassian:
   ```bash
   opencode mcp auth atlassian
   ```
   A browser opens: sign in with your Jira account and approve access.
2. Start the agent (`npm run agent`) and try it, using one of your own work item keys:
   ```
   Use Jira to read work item RT-1 and summarise it.
   ```

**Not working?** Run `opencode service restart` and try again. To sign out: `opencode mcp logout atlassian`. Jira's free plan can't keep data in Australia, so use it for specs only, never patient data.

## Run the tests

```bash
npm test
```

## How it fits together

- `src/main.js`: the app shell and page routing
- `src/dashboard.js`: the outpatient system home screen (a mock-up for realism)
- `src/inbox.js`: the referral inbox and triage form (where the feature goes)
- `src/store.js`: the triage categories, and saved decisions in your browser (`localStorage`)
- `src/resetdata.js`: `callModel()` sends messages to the model through the dev server
- `src/ai.js`: the AI triage assist (you build this)
- `vite.config.js`: a small server-side endpoint, `/api/ai`, that adds your API key and forwards requests to ResetData. **Your key never reaches the browser.**
- `src/capacity.json`, `src/ai-trial-log.json`, `public/sample-decisions.json`: synthetic data some feature requests build on
- `design/DESIGN.md`: the app's design system (colours, type, components), which the agent follows
- `AGENTS.md`: the rules the agent follows in this repo
- `.opencode/`: OpenCode's slash commands (`/ticket` turns a requirement into a Jira work item; `/build` and `/test` work through it) and a testing skill
- `opencode.json`: OpenCode settings: the ResetData provider, "ask before acting" permissions, and the Jira connection (Atlassian's MCP server)
- `.env.example`: a template for `.env`, which holds your API key for this repo
- `workshop/`: **everything for the workshop**, kept apart from the app: setup guides, the participant runbook, the feature-request inbox (`workshop/inbox/`) and a global OpenCode config template. Start at [`workshop/README.md`](workshop/README.md)

## Licence

MIT. See `LICENSE`.
