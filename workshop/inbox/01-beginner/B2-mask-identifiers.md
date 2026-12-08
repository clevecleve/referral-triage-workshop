# B2 · Mask patient identifiers

**From:** David Lim, Privacy Officer  
**To:** Referral Triage dev team  
**Date:** Tue 8 Dec 2026, 9:05 am  
**Subject:** Identifiers visible on screen in the triage office

---

Hi team,

The AI assist was set up carefully so it never sees identifiers. Thank you. But the screen still shows every one of them, and triage happens in a shared office where people walk past all day.

Please mask two things on the referral screen by default:

- **Medicare number:** show only the last digit, e.g. `•••• ••••• 9`
- **Date of birth:** show only the year, e.g. `••/••/1968`

A clinician will sometimes need the full details, so add a **Show** button that reveals them for that one referral. When they open another referral, it should be masked again.

This is a display change only. Nothing about what's stored, or what's sent to the AI, should change. The existing tests should still pass.

Regards,
David Lim
Privacy Officer, Riverside Hospital
