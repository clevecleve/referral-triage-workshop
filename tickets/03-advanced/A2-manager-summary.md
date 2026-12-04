# A2. The outpatient manager's morning briefing

| Level | Builds on | Starts from |
|---|---|---|
| Advanced: you design it. Problem and constraints given; you write the solution, the stories and the checks | The AI call pattern (`callModel()`, allowlists) and the saved triage decisions | `finished` |

## Problem statement

The outpatient manager needs to know, every morning, what's coming: how much urgent work arrived, what themes are showing up, what's still untriaged and where the AI was overruled. Today that means reading the inbox or waiting for a weekly report. Summarising across many referrals is also where it's most tempting to send the model far more patient data than it needs, and where re-identification can creep in through combinations of harmless-looking fields.

## Suggested solution

**Fixed constraints:**
- No names, dates of birth, Medicare numbers or GPs ever go to the model.
- Leave `src/dashboard.js` alone: `AGENTS.md` says it's a mock-up. Put it somewhere in the inbox.
- Same failure handling as the triage assist (error and Retry).

**Questions to answer before you write a work item:**
1. What does the manager actually need to know? Write the 3–5 questions the briefing answers.
2. Which of those need the AI at all, and which are just counts you can compute?
3. What's the minimum data the AI needs for the rest? Do clinical notes need to go? Could a combination of fields identify someone?
4. What happens with nothing to summarise, or with hundreds of referrals?

**One direction (if you're stuck):** compute the counts locally; send the AI only specialty, reason and outcome per referral for the themes; show 3–5 bullets.

## User stories

**Seed story:** As the outpatient manager, I want a short briefing on the triaged inbox each morning, so that I know the day's urgent load and themes in seconds.

✎ **Write 2–4 more stories**, each with acceptance checks you can click or test. Cover at least: the data the AI may see (with a test that proves it), the empty case and failure.

**Shortcut (optional): start with sample decisions.** To skip triaging by hand first, load 8 sample decisions: in the browser, open the developer console on `localhost:5173` and run:

```js
fetch('/sample-decisions.json').then(r => r.json()).then(d => { localStorage.setItem('referral-triage', JSON.stringify(d)); location.reload(); });
```

Chrome may ask you to type `allow pasting` first. To start empty again: `localStorage.removeItem('referral-triage')`, then refresh. With the sample loaded, 8 of 12 referrals are triaged: a better test for a briefing.

## Done when

You define it. At show and tell, be ready to open the `/api/ai` request in the Network tab and justify every field in it.

## Facilitator notes: one sketch

A "Summarise inbox" button in the inbox header; counts computed in the browser; `summariseInbox()` in `src/ai.js` with its own allowlist (specialty, reason, outcome, `aiEdited`); "Nothing triaged yet" with no call; test asserts the payload has none of the identifier values. Good challenge question: "is *reason* ever identifying?"
