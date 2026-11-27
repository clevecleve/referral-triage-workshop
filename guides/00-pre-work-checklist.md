# Pre-work checklist

**Do this before the workshop, and allow about an hour.** Most of that is installing apps, so please don't leave it for the day. If you get stuck, email us before the workshop and we'll help.

We'll go through the checklist together at the start; if you're all ticked, you'll start on a warm-up task.

## What you'll need

You don't need to have used any of these before. Here's what each one is, and how we'll use it.

| App | What it is | How we use it on the day | Install | Time |
|---|---|---|---|---|
| **Node.js** (v20.19+) and **Git** | Node runs JavaScript apps on your computer; Git downloads and tracks code | Running the referral app, and getting the workshop code | [nodejs.org](https://nodejs.org) and [git-scm.com](https://git-scm.com). Windows: `winget install OpenJS.NodeJS.LTS` and `winget install Git.Git` | ~15 min |
| **ResetData account** | The AI model service, hosted in Australia | Powers the coding agent, the design tool and the app's AI feature | Sign up at [app.resetdata.ai](https://app.resetdata.ai) and create an API key | ~5 min |
| **OpenCode** | An AI coding agent, like Claude Code or Codex, but open source and works with any model | Builds the feature with you, asking before every change | macOS/Linux: `curl -fsSL https://opencode.ai/v2/install \| bash`. Windows: `npm install -g @opencode/cli` | ~10 min |
| **Open Design** | An AI design tool, like Claude Artifacts or Lovable, but open source | Sketching the feature before we build it | Download from [open-design.ai/download](https://open-design.ai/download/) (macOS, Windows; on Linux, pair with a colleague) | ~10 min |
| **Jira** (Free plan) | Where software teams plan and track work | Writing the work item that tells the agent what "done" means | Sign up at [atlassian.com/software/jira/free](https://www.atlassian.com/software/jira/free) | ~10 min |
| **The workshop code** | A small hospital referral app we'll add an AI feature to | Everything we build goes in here | `git clone`, then `npm ci` (see [guide 1](01-opencode-resetdata.md)) | ~10 min |

You'll also use a **terminal**: Terminal on macOS, PowerShell on Windows. OpenCode also has a desktop app if you'd rather not run the agent in the terminal (see [guide 1](01-opencode-resetdata.md)).

## Checklist

### OpenCode + ResetData ([guide 1](01-opencode-resetdata.md))
- [ ] `node -v` shows v20.19 or later
- [ ] `opencode --version` shows v2.x
- [ ] Repo cloned and `npm ci` run
- [ ] `.env` has your ResetData API key
- [ ] `npm run dev` shows the Riverside Hospital dashboard at http://localhost:5173
- [ ] `npm run agent`, then `Explain this repo in 5 bullets.`, gets a sensible answer

### Open Design ([guide 2](02-open-design.md))
- [ ] Open Design installed (macOS or Windows; on Linux, pair with a colleague), usage sharing off
- [ ] Connected to ResetData (`qwen/qwen3-coder-30b-a3b-instruct`), and a test design works

### Jira ([guide 3](03-jira.md))
- [ ] Your own Jira site (Free plan)
- [ ] A project called "Referral Triage" with the key `RT`
- [ ] A test work item `RT-1`
- [ ] Optional: OpenCode connected to Jira, and it can read `RT-1`
