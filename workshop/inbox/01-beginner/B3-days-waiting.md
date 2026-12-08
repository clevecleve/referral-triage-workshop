# B3 · How long has it been waiting?

**From:** Sam Taylor, Clinical Nurse Consultant, Central Referral Triage  
**To:** Referral Triage dev team  
**Date:** Tue 8 Dec 2026, 9:30 am  
**Subject:** Referrals running out the clock before we triage them

---

Hi team,

The Category 1 clock (seen within 30 days) starts when a referral arrives, not when we triage it. Some referrals sit in the inbox for weeks, and by the time we triage them most of the 30 days have gone.

Could the inbox show how long each untriaged referral has been waiting?

- A **Waiting** column with whole days since the referral was received, for referrals still awaiting triage. Triaged ones can just show "—".
- Flag anything waiting **28 days or more** as **Overdue**, so we catch them before the 30 days run out.

Today (9 December), R-1012 was received on 10 November, so it should show 29 days and be flagged. R-1001 (16 November) should show 23 days and not be flagged.

Please make sure it's tested with fixed dates, not today's date, or the tests will break tomorrow.

Thanks,
Sam
