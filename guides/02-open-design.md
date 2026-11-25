# 2. Open Design + ResetData

1. Download the Mac app (`.dmg`) from https://open-design.ai/download/
   - Apple Silicon: `open-design-<version>-mac-arm64.dmg`
   - Intel: `open-design-<version>-mac-x64.dmg`
2. Open the `.dmg` and drag Open Design into Applications. Open it.
3. When asked about sharing usage data, choose **Don't share**.
4. In **Settings**, add a provider `[verify menu names]`:
   - Type: **OpenAI** (OpenAI-compatible)
   - Base URL: `https://app.resetdata.ai/api/v1`
   - API key: your ResetData API key
   - Model: `qwen/qwen3-coder-30b-a3b-instruct`
5. Save.
6. Create a new design and type: `Design a card showing a patient referral with a Triage button.`
   Expected: a design appears.
