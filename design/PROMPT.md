# Design brief for Open Design

Paste the text below into Open Design.

---

Design an **AI triage assist** for the referral triage screen of a public hospital's specialist outpatient service, used by clinical nurse consultants in the central referral triage team. All data is synthetic.

**Today's screen:** a table of GP referrals on the left (received date, patient, specialty, reason, status). On the right, the selected referral (patient details, referring GP, reason, clinical notes) and a **Triage decision** form: a **Triage outcome** dropdown (Category 1 — Urgent, within 30 days; Category 2 — Semi-urgent, within 90 days; Category 3 — Non-urgent, within 365 days; More information needed; Redirect — needs acute care), a **Justification** text box, and a **Save triage decision** button.

**Add the AI assist to the triage form:**
- A **"Suggest with AI"** button at the top of the form
- A **loading** state ("Drafting a suggestion…")
- The AI **fills in** the outcome and the justification as a **draft**, clearly marked "AI draft — review before saving"
- The clinician can **edit** either field before saving
- After saving, the record shows it was AI-assisted: "AI-assisted · accepted as drafted" or "AI-assisted · edited by clinician"
- An **error** state with a Retry button that leaves the form untouched

**Important:** the AI drafts; the clinician decides. Nothing is saved until the clinician clicks Save. Keep the visible "Synthetic data · not medical advice" banner.

**Style:** clean and clinical; dark teal (#153239) header, light background, one accent red (#E73452) used sparingly.
