# A5 · A safety net for under-triage

**From:** Dr Margaret Hale, Clinical Director, Outpatients  
**To:** Referral Triage dev team  
**Date:** Wed 9 Dec 2026, 8:30 am  
**Subject:** Under-triage

---

Hi team,

The most dangerous triage mistake is under-triage: a referral that needs acute care, or a 30-day appointment, gets Category 3 and waits a year. The AI assist adds new ways for that to happen. The AI can under-call a case (one model missed R-1006, the sudden headache), a busy clinician can accept a draft without reading it, or a clinician can downgrade an urgent AI draft with a one-word justification.

I want a safety net. The clinician must always make the final call, and it mustn't nag so often that people learn to click through it.

`src/ai-trial-log.json` has three months of past AI-assisted decisions if you want to see how often your rule would have fired.

Thanks,
Margaret
