# Design brief for Open Design

Paste the text below into Open Design.

---

Design the **AI summary panel** for a referral inbox used by triage nurses at a specialist clinic. All data is synthetic.

**Context:** the page shows a table of GP referrals on the left (patient, date of birth, Medicare number, reason, urgency) and the selected referral's details on the right (received date, specialty, referring GP, reason, clinical notes, and an urgency dropdown). Add the AI summary panel below the clinical notes.

**The panel needs:**
- A **"Summarise with AI"** button
- A **loading** state ("Summarising…")
- The result: a **two-sentence summary**, a **suggested urgency** (Urgent / Routine / Non-urgent) clearly labelled **"AI suggestion"**, and a one-line reason
- **Accept** and **Override** buttons. Override lets the nurse choose a different urgency
- After a decision, a note showing how it was decided: "Accepted AI suggestion" or "Overridden (AI suggested Urgent)"
- An **error** state with a Retry button

**Important:** the AI only suggests; the nurse decides. Make the suggestion look like a suggestion, not a decision. Keep a visible "Synthetic data · not medical advice" banner.

**Style:** clean and clinical; dark teal (#153239) header, light background, one accent red (#E73452) used sparingly.
