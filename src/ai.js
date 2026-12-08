// AI triage assist: drafts a triage outcome and justification for a referral.
//
// The AI only drafts. The clinician reviews, edits and saves; nothing here saves.
// Data rule: only the referral's reason and clinical notes are sent to the model,
// never the patient's name, date of birth, Medicare number or the referring GP.

import { callModel } from './resetdata.js';

export const OUTCOME_VALUES = ['cat-1', 'cat-2', 'cat-3', 'more-info', 'redirect'];

const SYSTEM_PROMPT = `You help a triage clinician at an Australian public hospital's specialist outpatient service triage GP referrals. You only draft a suggestion; the clinician reviews it and makes the decision.

Choose one outcome:
- "cat-1": Category 1, urgent, should be seen within 30 days
- "cat-2": Category 2, semi-urgent, within 90 days
- "cat-3": Category 3, non-urgent, within 365 days
- "more-info": the referral lacks the information needed to triage it
- "redirect": the patient needs acute care now (e.g. emergency department), not an outpatient appointment

Write a justification of 2-3 sentences for the clinical record: the key findings and red flags behind the outcome. For "more-info", say what information is missing. For "redirect", say why.

Respond with JSON only, no other text:
{"outcome": "cat-1" | "cat-2" | "cat-3" | "more-info" | "redirect", "justification": string}`;

// Allowlist: build a new object with only the fields the AI may see.
export function allowedFields(referral) {
  return { reason: referral.reason, clinicalNotes: referral.clinicalNotes };
}

export function buildMessages(referral) {
  const { reason, clinicalNotes } = allowedFields(referral);
  return [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: `Reason for referral: ${reason}\n\nClinical notes: ${clinicalNotes}` },
  ];
}

// Turn the model's reply into { outcome, justification }, or throw if it's not usable.
export function parseSuggestion(text) {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1 || end <= start) throw new Error('The AI response had no JSON');

  const data = JSON.parse(text.slice(start, end + 1));
  if (!OUTCOME_VALUES.includes(data.outcome)) throw new Error('The AI response had an unknown outcome');
  if (typeof data.justification !== 'string' || !data.justification.trim()) {
    throw new Error('The AI response had no justification');
  }
  return { outcome: data.outcome, justification: data.justification.trim() };
}

export async function suggestTriage(referral) {
  const text = await callModel(buildMessages(referral));
  return parseSuggestion(text);
}
