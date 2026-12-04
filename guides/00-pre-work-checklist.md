# Moving Your Agentic Coding Workflow to Open-Weight Models

## Pre-work checklist

We're excited to run this workshop with you! To help the session run as smoothly as possible, please set up the following before the day.

Estimated time required: 25 min

You don't need to have used any of these before. Work down the table, easiest first.

**Some steps ask you to run a command in a terminal.** To open one:
- **macOS:** open **Terminal** (press Cmd + Space, type `Terminal`, press Enter)
- **Windows:** open **PowerShell** (press the Windows key, type `PowerShell`, press Enter)

Type or paste the command, then press Enter.

| App | What it is | macOS | Windows |
|---|---|---|---|
| **Jira** | Where software teams plan and track work | Sign up at `https://www.atlassian.com/software/jira/free` and create your own site.<br>**Check:** you can sign in to your site. | Same as macOS |
| **GitHub** | Where developers store, share and collaborate on code | Sign up at `https://github.com/signup`.<br>**Check:** you can sign in. | Same as macOS |
| **Node.js** (v20.19 or later) | Runs JavaScript apps on your computer | Download the LTS installer from `https://nodejs.org` and run it.<br>**Check:** open a new Terminal and run `node -v`. It should show v20.19 or later. | Download the LTS installer from `https://nodejs.org` and run it, or in PowerShell run `winget install OpenJS.NodeJS.LTS`.<br>**Check:** open a new PowerShell and run `node -v`. It should show v20.19 or later. |
| **Git** | Downloads and tracks code | In Terminal, run `git --version`. If Git isn't installed, macOS offers to install it: click **Install**.<br>**Check:** open a new Terminal and run `git --version`. | Download from `https://git-scm.com` and run the installer, or in PowerShell run `winget install Git.Git`.<br>**Check:** open a new PowerShell and run `git --version`. |
| **OpenCode** | An AI coding agent, like Claude Code or Codex, but open source and works with any model | In Terminal, run:<br>`curl -fsSL https://opencode.ai/v2/install \| bash`<br>**Check:** open a new Terminal and run `opencode --version`. It should show v2.x. | Install Node.js first (above). Then in PowerShell, run:<br>`npm install -g @opencode/cli`<br>**Check:** open a new PowerShell and run `opencode --version`. It should show v2.x. |

**On the day, we'll set up together:** your ResetData account and API key, the workshop code, and connecting OpenCode to ResetData.