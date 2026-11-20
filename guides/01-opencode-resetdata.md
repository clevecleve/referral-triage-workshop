# Guide 1: OpenCode + ResetData

**Goal:** run the Referral Triage app, and an AI coding agent (OpenCode) that uses a model hosted in Australia by ResetData.

**Time:** about 15 minutes.

---

## 1. Check the basics

In Terminal:

```bash
node -v     # needs v20.19 or later (v22 or v24 LTS recommended)
git --version
```

No Node.js? Install the LTS version from [nodejs.org](https://nodejs.org).

## 2. Install OpenCode

```bash
curl -fsSL https://opencode.ai/v2/install | bash
```

Close and reopen Terminal, then check:

```bash
opencode --version   # should print v2.x
```

## 3. Get the code

```bash
git clone https://github.com/jgulay-rd/referral-triage-workshop.git
cd referral-triage-workshop
npm ci
```

Use `npm ci`, not `npm install`: it installs exactly the tested versions.

## 4. Add your ResetData API key

1. Sign in at [app.resetdata.com.au](https://app.resetdata.com.au) and create an API key. Copy it.
2. Create your settings file:
   ```bash
   cp .env.example .env
   ```
3. Open `.env` in VS Code and paste the key after `RESETDATA_API_KEY=`. Leave the other ResetData lines as they are.

`.env` is ignored by git, so your key never gets committed.

## 5. Run the app

```bash
npm run dev
```

Open the address it prints (usually http://localhost:5173). You'll see the Riverside Hospital outpatient dashboard. Click the **inbox icon (top right)** to open the referral inbox.

Leave this terminal running.

## 6. Start the agent

Open a **second** terminal in the same folder:

```bash
npm run agent
```

This loads your `.env` and starts OpenCode in the repo, using GLM-5.3 on ResetData.

## Check it works

In OpenCode, type:

```
Explain this repo in 5 bullets.
```

You should get a sensible answer about a referral triage app. ✅

That request (and the code the agent read) went to ResetData, in Australia.

**Also notice:** if the agent wants to edit a file or run a command, it **asks first**. That's set in `opencode.json`.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `opencode: command not found` | Close and reopen Terminal. Still missing? Re-run the install command. |
| `No .env file found` | Run `cp .env.example .env` and add your key. |
| `RESETDATA_API_KEY is empty` | Paste your key into `.env`, save, and run `npm run agent` again. |
| 401 / unauthorised | The key is wrong or expired. Create a new one at app.resetdata.com.au. |
| `package-lock.json` shows as changed | You ran `npm install`. Run `git checkout package-lock.json && npm ci`. |
| Port 5173 is in use | Another dev server is running; close it, or use the address Vite prints. |
