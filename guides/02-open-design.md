# Guide 2: Open Design + ResetData

**Goal:** install [Open Design](https://github.com/nexu-io/open-design), an open-source, local-first alternative to tools like Claude Design and Lovable, and connect it to the same ResetData model.

**Time:** about 10 minutes (plus a ~400 MB download).

> Menu labels below may differ slightly between Open Design versions. Look for the closest match.

---

## 1. Install the desktop app

1. Go to [open-design.ai/download](https://open-design.ai/download/), or the [GitHub releases page](https://github.com/nexu-io/open-design/releases).
2. Download the Mac version for your chip:
   - **Apple Silicon** (M1 or later): `open-design-<version>-mac-arm64.dmg`
   - **Intel**: `open-design-<version>-mac-x64.dmg`

   Not sure which you have? Apple menu → About This Mac → "Chip".
3. Open the `.dmg` and drag **Open Design** into **Applications**. Then open it from Applications.

Needs macOS 11 (Big Sur) or newer.

## 2. Choose your privacy settings

On first launch, Open Design asks whether to share usage data. Choose **Don't share**. You can change this later under **Settings → Privacy**.

Your projects and API keys stay on your computer. Design requests go to the AI provider you choose, which in our case is ResetData, in Australia.

## 3. Connect it to ResetData

1. Open **Settings** and find the models / providers section.
2. Add a provider using your own API key ("BYOK"), and choose the **OpenAI** (OpenAI-compatible) provider type.
3. Fill in:

   | Field | Value |
   |---|---|
   | Base URL | `https://app.resetdata.ai/api/v1` |
   | API key | your ResetData API key (the same one as in `.env`) |
   | Model | `zai/glm-5.3` |

4. Save. If there's a **connection test** button, use it.

## Check it works

1. Start a new design project.
2. Type: `Design a simple card showing a patient referral with a "Triage" button.`
3. A design appears. ✅

## Exporting a design into the repo

When the workshop asks you to export, export as **HTML** (a single file) and save it into the repo's `design/` folder, e.g. `design/ai-triage-assist.html`.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| macOS says the app "can't be opened" | Right-click the app in Applications → **Open** → **Open**. |
| Connection test fails | Check the base URL ends in `/api/v1`, there are no spaces around the key, and the model is exactly `zai/glm-5.3`. |
| No OpenAI provider option | Update to the latest version; older versions may label it differently. |
| Very slow | Try the model `qwen/qwen3-coder-30b-a3b-instruct`. |
