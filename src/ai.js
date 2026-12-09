// AI triage assist.
//
// The triage clinician (a clinical nurse consultant) reads each referral, picks
// an outcome and writes a justification by hand. The AI assist drafts both; the
// clinician reviews, edits and saves. The AI never saves anything itself.
//
// suggestTriage(referral) returns
//   { outcome: 'cat-1' | 'cat-2' | 'cat-3' | 'more-info' | 'redirect', justification: string }
//
// Data rule: send ONLY the referral's reason and clinical notes. Never the
// patient's name, date of birth, Medicare number or the referring GP. The
// allowlist in buildMessages() is the only place referral data becomes a model
// message, so keep it that way.

import { TRIAGE_OUTCOMES } from './store.js';
import { callModel } from './resetdata.js';

const SYSTEM_PROMPT = `You are a triage assistant for a public hospital specialist outpatient service in Australia. Read one GP referral and draft a triage outcome and a short justification for a clinical nurse consultant to review.

Choose exactly one outcome:
- "cat-1": Category 1, urgent, seen within 30 days
- "cat-2": Category 2, semi-urgent, seen within 90 days
- "cat-3": Category 3, non-urgent, seen within 365 days
- "more-info": more information needed, return to the referring GP
- "redirect": needs acute care now, advise the referrer (for example, emergency department)

Base the draft only on the reason for referral and the clinical notes. Do not invent facts that are not in the referral. If the referral is ambiguous or missing information needed to triage safely, say so in the justification, and choose "more-info" when that is the right outcome.

Reply with JSON only, no markdown and no commentary:
{"outcome":"cat-1|cat-2|cat-3|more-info|redirect","justification":"2-4 sentences citing the clinical features that drive the outcome"}`;

// Build the model messages from the allowlisted fields only.
export function buildMessages(referral) {
  const payload = {
    reason: referral.reason,
    clinicalNotes: referral.clinicalNotes,
  };
  return [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: JSON.stringify(payload) },
  ];
}

// Read the model's JSON reply, tolerating a code fence or stray prose around it.
export function parseSuggestion(text) {
  if (typeof text !== 'string') throw new Error('AI response had no message content');

  const cleaned = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1 || end < start) {
    throw new Error('AI response did not contain a JSON object');
  }

  let parsed;
  try {
    parsed = JSON.parse(cleaned.slice(start, end + 1));
  } catch {
    throw new Error('AI response was not valid JSON');
  }

  const outcome = typeof parsed.outcome === 'string' ? parsed.outcome.trim() : '';
  const justification = typeof parsed.justification === 'string' ? parsed.justification.trim() : '';

  if (!Object.hasOwn(TRIAGE_OUTCOMES, outcome)) {
    throw new Error('AI suggested an unknown triage outcome');
  }
  if (!justification) {
    throw new Error('AI suggestion had no justification');
  }

  return { outcome, justification };
}

export async function suggestTriage(referral) {
  const text = await callModel(buildMessages(referral));
  return parseSuggestion(text);
}
