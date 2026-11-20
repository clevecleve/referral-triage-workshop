// AI triage assist: this is the feature you build in Part 3.
//
// Today the triage nurse reads each referral, picks an outcome and writes a
// justification by hand. The AI assist drafts both; the nurse reviews, edits
// and saves. The AI never saves anything itself.
//
// Goal: given a referral, return
//   { outcome: 'cat-1' | 'cat-2' | 'cat-3' | 'more-info', justification: string }
//
// Use callModel() from ./resetdata.js to talk to the model.
// Data rule: send ONLY the referral's reason and clinical notes. Never the
// patient's name, date of birth, Medicare number or the referring GP.

export async function suggestTriage(referral) {
  throw new Error('Not built yet: this is the Part 3 feature.');
}
