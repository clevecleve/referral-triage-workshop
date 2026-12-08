# Workshop: Moving Your Agentic Coding Workflow to Open-Weight Models

Everything for the workshop is in this folder, kept apart from the app itself (the rest of the repo). The app, how to run it and how the code fits together are in the main [README](../README.md).

> ⚠ **All patient data in this repo is synthetic** and the app is **not medical advice**.

## Start here

- **Setup and running the app:** the main [README](../README.md): install, `.env`, `npm run dev`, `npm run agent`, the desktop app and Jira.
- **The requests:** the [inbox](inbox/README.md). The guided build starts from `inbox/00-ai-triage-assist.txt`.

## What's in this folder

| Path | What it is |
|---|---|
| [`go-further/`](go-further/) | Three starter prompts for Claude Code users: one repo for both tools; each model where the data allows; Claude orchestrating OpenCode subagents. Do 1 first: 2 and 3 build on it |
| [`inbox/`](inbox/README.md) | Feature requests as emails: the guided build's request, then beginner, intermediate and advanced requests for "Your turn" |
| [`opencode.global.example.json`](opencode.global.example.json) | A template to use ResetData's models in OpenCode in any folder, after the workshop |

## The workshop loop

Every feature goes round the same loop, one "done when" check at a time:

1. **Ticket:** `/ticket`, then paste the request email. The agent drafts the Jira work item: a goal, "done when" checks you can click, what's out of scope, what the AI may see, and the design. Review it, then create it in Jira.
2. **Build:** `/build RT-2` (your work item's key). The agent builds the next unchecked check as one small diff, following `design/DESIGN.md`. Read it, then approve or reject.
3. **Check:** click through that check at `localhost:5173`, including the design (does it look like the rest of the app?). Tick it in Jira yourself. Then `/build RT-2` again for the next check.
4. **Test:** `/test RT-2` turns each check into a test; run `npm test`. If a test fails, fix the code, not the test. Commit and move the work item to Done.

## Your turn

After the guided build, pick one email from the [inbox](inbox/README.md) and run the whole loop yourself: **email → Jira work item → build → test**. There are three levels (beginner, intermediate and advanced), set by how much the email leaves for you to decide, not by how hard the feature is. Start from the `finished` branch.

## Fallen behind? Catch up

Each part of the workshop has a branch with the finished state of that part:

| Branch | State |
|---|---|
| `main` | The starting point |
| `checkpoint/1-ticket` | After Ticket: the example work item is in `workshop/work-item-example.md` (paste it into Jira) |
| `checkpoint/2-build` | After Build (and Check): the AI triage assist works in the app |
| `finished` | After Test: the finished app, with tests |

To jump ahead:

```bash
git stash -u                      # put your work aside (you can get it back)
git switch checkpoint/2-build     # or whichever part you need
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

