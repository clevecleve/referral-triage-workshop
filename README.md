# Referral Triage workshop

A small starter app for learning **agentic coding with open-source tools and sovereign, open-weight models**. You'll use [OpenCode](https://opencode.ai) running on models hosted by ResetData in Australia to design, plan, build and test one AI-enhanced feature.

**The app:** a referral inbox for a fictional specialist clinic. Triage staff need to decide how urgently each GP referral should be seen.

**The feature you'll build:** an **AI referral summary**. "Summarise with AI" sends only the referral's reason and clinical notes to a model on ResetData, and shows a short summary and a suggested urgency. Staff accept or override it; the AI never decides on its own.

> ⚠ **All patient data in this repo is synthetic** and the app is **not medical advice**. Medicare numbers are deliberately invalid.

---

## What you need (macOS)

- **Node.js 22 or 24 LTS** (`node -v`; 20.19+ also works)
- **Git** (`git --version`)
- **VS Code** (or any editor)
- **OpenCode v2** (`opencode --version`). Install: `curl -fsSL https://opencode.ai/v2/install | bash`
- A **ResetData account and API key** at [app.resetdata.com.au](https://app.resetdata.com.au)

## Set up

```bash
git clone https://github.com/jgulay-rd/referral-triage-workshop.git
cd referral-triage-workshop
npm install
cp .env.example .env
```

Open `.env` and paste in your ResetData API key.

## Run the app

```bash
npm run dev
```

Open the URL it prints (usually http://localhost:5173). You'll see the referral inbox. Click a referral to see its details and set its urgency by hand. The AI summary panel is greyed out: that's what you'll build.

## Start the agent

In a second terminal, in the same folder:

```bash
npm run agent
```

This starts OpenCode with your ResetData settings from `.env`. The agent asks before it edits a file or runs a command; you approve each step.

## Run the tests

```bash
npm test
```

## The workshop loop

1. **Design:** design the AI summary panel in Open Design, using `design/PROMPT.md`. Save the export in `design/`.
2. **Plan:** write a work item (in Plane) with a goal and "done when" checks.
3. **Build:** in OpenCode, run `/build` followed by your work item. Review and approve each change.
4. **Test:** run `/test` followed by your work item, then `npm test`.
5. **Run:** `npm run dev` and click through every check.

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

## How it fits together

- `src/main.js`: the referral list and detail view
- `src/store.js`: saves decisions in your browser (`localStorage`)
- `src/resetdata.js`: `callModel()` sends messages to the model through the dev server
- `src/ai.js`: the AI summary feature (you build this)
- `vite.config.js`: a small server-side endpoint, `/api/ai`, that adds your API key and forwards requests to ResetData. **Your key never reaches the browser.**
- `AGENTS.md`: the rules the agent follows in this repo
- `.opencode/`: OpenCode's `/build` and `/test` commands and a testing skill
- `opencode.json`: OpenCode settings: the ResetData provider, and "ask before acting" permissions

## Licence

MIT. See `LICENSE`.
