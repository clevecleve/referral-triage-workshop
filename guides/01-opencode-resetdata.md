# 1. OpenCode + ResetData

1. Check Node is v20.19 or later:
   ```bash
   node -v
   ```
2. Install OpenCode:
   ```bash
   curl -fsSL https://opencode.ai/v2/install | bash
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
5. Create an API key at [app.resetdata.com.au](https://app.resetdata.com.au) and paste it into `.env` after `RESETDATA_API_KEY=`.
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

## Using the Mac desktop app instead

Step 7 works because `npm run agent` loads `.env` before starting OpenCode. The Mac desktop app is launched by macOS itself, and apps opened from the Dock or Finder never see `.env` or your shell settings — so OpenCode can't find `RESETDATA_API_KEY` and the model fails to authenticate. If you prefer the desktop app, do steps 1–6, then:

9. Copy your API key into a file the app can read (git-ignored, never committed):
   ```bash
   printf '%s' "$(grep '^RESETDATA_API_KEY=' .env | cut -d= -f2-)" > .opencode/resetdata-api-key
   chmod 600 .opencode/resetdata-api-key
   ```
10. Copy the desktop config into place (also git-ignored). OpenCode loads it on top of `opencode.json`, reading the key from the file instead of the environment:
    ```bash
    cp opencode.desktop.json .opencode/opencode.json
    ```
11. Open this repo folder in the OpenCode app (quit and reopen the app if it's already running) and ask: `Explain this repo in 5 bullets.`
    Expected: an answer describing a referral triage app.

If you rotate your API key, update `.env`, repeat step 9, then quit and reopen the app.
