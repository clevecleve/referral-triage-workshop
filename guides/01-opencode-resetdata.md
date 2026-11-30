# 1. OpenCode + ResetData

This repo is already set up to use ResetData. For how OpenCode connects to ResetData, or to set it up in your own projects, see the [ResetData docs](https://docs.resetdata.ai/guides/coding-tools/#opencode).

1. Check Node is v20.19 or later:
   ```bash
   node -v
   ```
2. Install OpenCode — macOS or Linux:
   ```bash
   curl -fsSL https://opencode.ai/v2/install | bash
   ```
   Windows (PowerShell) — Node is already installed from step 1, so use npm:
   ```powershell
   npm install -g @opencode/cli
   ```
3. Open a new terminal and check:
   ```bash
   opencode --version
   ```
   Expected: `v2.x`
4. Get the code:
   ```bash
   git clone https://github.com/jgulay-rd/referral-triage-workshop.git
   cd referral-triage-workshop
   npm ci
   cp .env.example .env
   ```
   On Windows (PowerShell), use `Copy-Item .env.example .env` for the last line.
5. Create an API key at [app.resetdata.ai](https://app.resetdata.ai) and paste it into `.env` after `RESETDATA_API_KEY=`.
6. Start the app:
   ```bash
   npm run dev
   ```
   Open http://localhost:5173. Expected: the Riverside Hospital dashboard.
7. In a second terminal, in the same folder:
   ```bash
   npm run agent
   ```
8. In OpenCode, type: `Explain this repo in 5 bullets.`
   Expected: an answer describing a referral triage app.

## Using the desktop app instead

Step 7 works because `npm run agent` loads `.env` before starting OpenCode. The desktop apps are launched by the operating system — from the Dock or Finder on macOS, the Start menu on Windows, or your app launcher on Linux — and never see `.env` or your shell settings, so OpenCode can't find `RESETDATA_API_KEY` and the model fails to authenticate.

Download the desktop app for your platform from [opencode.ai](https://opencode.ai/) (macOS `.dmg`, Windows `.exe`, Linux `.deb`/`.rpm`/AppImage).

The fix is the same on every platform: put the key in a file OpenCode can read and copy a config override into `.opencode/`. OpenCode loads `.opencode/opencode.json` on top of `opencode.json`, reading the key from the file instead of the environment. Both files are git-ignored, never committed. From the repo folder:

**macOS and Linux:**

9. Create the two local files:
   ```bash
   printf '%s' "$(grep '^RESETDATA_API_KEY=' .env | cut -d= -f2-)" > .opencode/resetdata-api-key
   chmod 600 .opencode/resetdata-api-key
   cp opencode.desktop.json .opencode/opencode.json
   ```

**Windows (PowerShell):**

10. Create the two local files:
    ```powershell
    $key = (Get-Content .env | Where-Object { $_ -like 'RESETDATA_API_KEY=*' }) -replace '^RESETDATA_API_KEY=', ''
    Set-Content -NoNewline .opencode\resetdata-api-key $key
    Copy-Item opencode.desktop.json .opencode\opencode.json
    ```

11. Open this repo folder in the OpenCode app (quit and reopen the app if it's already running) and ask: `Explain this repo in 5 bullets.`
    Expected: an answer describing a referral triage app.

If you rotate your API key, update `.env`, repeat step 9 (macOS and Linux) or 10 (Windows), then quit and reopen the app.
