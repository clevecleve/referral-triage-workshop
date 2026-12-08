# B6 · Specialist demand vs capacity

**From:** Rachel Osei, Outpatient Services Manager  
**To:** Referral Triage dev team  
**Date:** Tue 8 Dec 2026, 1:05 pm  
**Subject:** Are we going to breach Category 1 targets?
**Attachments:** `src/capacity.json` (capacity figures, loaded by IT)

---

Hi team,

The AI assist means categories come through faster, which is great. But triage tells us how soon someone must be seen, not whether we have a slot for them. When Category 1 demand outruns a specialty's slots, we breach the 30-day target, and I find out weeks later from the waiting-time report.

I'd like a **Demand vs capacity** panel above the inbox list, with a row per specialty:

- **Category 1 demand** = the Category 1 patients already waiting, plus referrals triaged Category 1 in the inbox
- **New-patient slots** in the next 30 days
- the **gap**

Flag any specialty that's over capacity, with the number of **extra clinic sessions** needed: (demand − slots) ÷ slots per session, rounded up. It should update as soon as a decision is saved. Please keep the calculation separate and tested, because I'll be quoting these numbers.

IT has loaded the figures into the app as `src/capacity.json`: Category 1 already waiting, new-patient slots, and slots per session, for each specialty. With nothing triaged yet, I'd expect Endocrinology to be over by 1 (1 extra session) and Neurology over by 4 (2 extra sessions). If R-1004 is then triaged Category 1, Gastroenterology tips over by 1.

If it's easy, a "Draft staffing note" button that writes me a one-paragraph note from the numbers would be lovely. Numbers only, no patient details.

Thanks,
Rachel
