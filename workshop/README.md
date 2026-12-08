# Workshop: Moving Your Agentic Coding Workflow to Open-Weight Models

Everything for the workshop is in this folder, kept apart from the app itself (the rest of the repo). The app, how to run it and how the code fits together are in the main [README](../README.md).

> ⚠ **All patient data in this repo is synthetic** and the app is **not medical advice**.

## Start here

- **Everything in one document:** the [participant runbook](guides/participant-runbook.md): pre-work, every step of the guided build, the feature-request inbox and troubleshooting. Take it home.
- **Before the workshop:** the [pre-work checklist](guides/00-pre-work-checklist.md) (installs only, about 25 minutes).
- **On the day, we set up together:** the [setup guides](guides/README.md):
  1. [OpenCode + ResetData](guides/01-opencode-resetdata.md)
  2. [Design in OpenCode](guides/02-design-in-opencode.md) (nothing to install)
  3. [Jira + OpenCode](guides/03-jira.md)

## What's in this folder

| Path | What it is |
|---|---|
| [`guides/`](guides/README.md) | Setup guides and the participant runbook |
| [`go-further/`](go-further/) | Three starter prompts for Claude Code users: one repo for both tools; each model where the data allows; Claude orchestrating OpenCode subagents |
| [`inbox/`](inbox/README.md) | Feature requests as emails: the guided build's request, then beginner, intermediate and advanced requests for "Your turn" |
| [`opencode.global.example.json`](opencode.global.example.json) | A template to use ResetData's models in OpenCode in any folder, after the workshop |

## The workshop loop

1. **Design:** in OpenCode, add the AI triage assist's UI to the real app, with sample text and no AI call yet ([guide 2](guides/02-design-in-opencode.md) has the prompt). Iterate by eye at `localhost:5173`, then commit.
2. **Plan:** turn the request email ([`inbox/00-ai-triage-assist.txt`](inbox/00-ai-triage-assist.txt)) into a Jira work item with a goal and "done when" checks. In the guided build we write it by hand; afterwards, `/ticket` followed by the pasted email drafts it for you to review.
3. **Build:** in OpenCode, run `/build RT-2` (your work item's key, read from Jira; or paste the work item). Review and approve each change.
4. **Test:** run `/test RT-2`, then `npm test`.
5. **Run:** `npm run dev` and click through every check.

## Your turn

After the guided build, pick one email from the [inbox](inbox/README.md) and run the whole loop yourself: **email → Jira work item → build → test**. There are three levels (beginner, intermediate and advanced), set by how much the email leaves for you to decide, not by how hard the feature is. Start from the `finished` branch.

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

## After the workshop: use ResetData in OpenCode everywhere (optional)

The main [README](../README.md) sets up OpenCode for **this repo only**. To use ResetData's models in OpenCode in any folder, for example on your own projects after the workshop, add a global config from the template `workshop/opencode.global.example.json`. It's like `.env.example`: a copy of a working config with the API key taken out.

**macOS and Linux:**

```bash
mkdir -p ~/.config/opencode
cp workshop/opencode.global.example.json ~/.config/opencode/opencode.json
chmod 600 ~/.config/opencode/opencode.json
```

**Windows (PowerShell):**

```powershell
New-Item -ItemType Directory -Force "$HOME\.config\opencode" | Out-Null
Copy-Item workshop\opencode.global.example.json "$HOME\.config\opencode\opencode.json"
```

Then open `~/.config/opencode/opencode.json` (on Windows, `%USERPROFILE%\.config\opencode\opencode.json`), replace `PASTE_YOUR_RESETDATA_API_KEY_HERE` with your ResetData API key, and save. Start `opencode` in any folder and choose a ResetData model: **GLM-5.3**, or **DeepSeek V4.1 Flash**, which also reads images (screenshots, diagrams).

- **Already have a global OpenCode config?** Don't overwrite it: copy the `"resetdata"` block from the template into your file's `"provider"` section instead.
- **Changed the config? Restart OpenCode.** It reads its config only when it starts. The desktop app keeps a background service running, which the terminal `opencode` shares, so quit the desktop app too, or run `opencode service restart`.
- **Images refused ("this model does not support image input")?** OpenCode trusts the `modalities` you declare over its own model list. Make sure the model's entry has `"input": ["text", "image"]`, as DeepSeek V4.1 Flash does in the template.
- **Check what OpenCode actually loaded:** `opencode debug config` lists every config file it read, in order.
- **Keep the key out of git.** The filled-in file lives in your home folder, not in this repo. Never paste your key into `workshop/opencode.global.example.json`.
- More options: the [ResetData docs for OpenCode](https://docs.resetdata.ai/guides/coding-tools/#opencode).

