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
