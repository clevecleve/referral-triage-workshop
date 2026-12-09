# Restart here

Where the project is up to, and how to pick it back up.

Last checkpoint: **9 Dec 2026**, after RT-2 and RT-3.

## Current state

- **RT-2, AI triage assist** — built, tested, merged.
- **RT-3, sort the referral inbox by urgency** — built, tested, merged.
- Both tickets are **Done** in Jira, project RT:
  - https://jasewatson.atlassian.net/browse/RT-2
  - https://jasewatson.atlassian.net/browse/RT-3
- Restore point: branch `checkpoint/rt3` (tag `checkpoint-rt3`).

## Resume on this machine

```sh
cd ~/src/resetdata/referral-triage-workshop
git switch checkpoint/rt3
npm install            # only if node_modules is missing
npm run dev            # http://localhost:5173
```

Then open http://localhost:5173/#/inbox

## Resume from a new clone

```sh
git clone https://github.com/clevecleve/referral-triage-workshop.git
cd referral-triage-workshop
git switch checkpoint/rt3
npm install
cp .env.example .env
```

Now open `.env` and paste your ResetData API key after `RESETDATA_API_KEY=`.

`.env` is gitignored, so the key is not in the repo and never will be. A fresh clone has no key until you add it.

## Commands

```sh
npm run dev          # app and the /api/ai proxy on localhost:5173
npm test             # unit tests, mocked fetch, no real API calls
npm run test:live    # one real ResetData call; skips if .env has no key
npm run agent        # OpenCode with the workshop commands
```

## Where things live

| Path | What it does |
| --- | --- |
| `src/inbox.js` | Inbox table, triage form, Suggest with AI button, urgency sort |
| `src/ai.js` | Prompt, field allowlist, JSON parsing, `suggestTriage()` |
| `src/store.js` | Saved decisions in `localStorage`, key `referral-triage` |
| `src/resetdata.js` | Browser side of the `/api/ai` call |
| `vite.config.js` | Dev-server proxy that adds the model and API key |
| `tests/` | Unit tests (jsdom, mocked fetch) |
| `tests/live/` | Real ResetData test, run with `npm run test:live` |
| `.opencode/commands/` | `/ticket`, `/build`, `/test` |
| `design/DESIGN.md` | Design system, follow it for any UI change |

## Starting the next feature

1. Pick a request from `workshop/inbox/`.
2. Run `/ticket` and paste the email text after the command.
3. Review the draft, answer its open questions, then say "create it in Jira".
4. `/build RT-<key>` builds one unchecked "done when" item. Check it in the browser, tick it in Jira, repeat.
5. `/test RT-<key>` writes and runs the tests.
6. Commit, merge to `main`, push.

## Git, in this repo

- `origin` = `jgulay-rd/referral-triage-workshop`, the workshop's repo. **Read only** for you.
- `mine` = `clevecleve/referral-triage-workshop`, your fork. Push here.
- `main` and `my-request` both track `mine`.
- `git push` from `my-request` pushes the branch to your fork.

Commit, merge and push:

```sh
git add <files>
git commit -m "RT-<key>: what changed"
git push

git switch main
git merge --ff-only my-request
git push
git switch my-request
```

## Data rules, do not break these

- The AI gets **only** the referral's `reason` and `clinicalNotes`.
- Never send the patient's name, date of birth, Medicare number, or the referring GP.
- The API key stays in `.env`, used only by the dev server. Never in browser code.
- Nothing is saved until the clinician clicks **Save triage decision**.
- All patient data in this repo is synthetic.
