# I5 · A planner agent that writes work items

**From:** Marcus Bell, Engineering Lead, Digital Health  
**To:** Referral Triage dev team  
**Date:** Tue 8 Dec 2026, 4:20 pm  
**Subject:** Better work items from emails like these

---

Hi team,

Our feature requests arrive as emails like the ones in this inbox, and the work items we write from them vary a lot. Some have checks you can't actually test ("code is clean"), and some forget to say what data the AI may see.

Could you set up a **planning agent in OpenCode**: a primary agent you switch to, which turns an email into a work item in our format? A one-sentence goal, 3–5 "done when" checks you can click or test, what's out of scope, and, whenever there's an AI call, exactly which fields the AI may see. It should read the repo but never edit code. If asked to build, it should point you back to the build agent.

The work item in `workshop/work-item-example.md` (on the `checkpoint/2-plan` branch onwards) is the format we like. Try it on two or three other emails in this inbox and see if the result is good enough to `/build` from.

Cheers,
Marcus
