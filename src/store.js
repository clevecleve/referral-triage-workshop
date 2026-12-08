// Saves triage decisions in the browser's localStorage, so they survive a refresh.
//
// Shape: {
//   [referralId]: {
//     outcome: 'cat-1' | 'cat-2' | 'cat-3' | 'more-info' | 'redirect',
//     justification: string,
//     triagedBy: string,
//     triagedAt: ISO date-time string,
//     aiAssisted: boolean,   // the AI drafted this decision
//     aiEdited: boolean      // the clinician changed the AI's draft before saving
//   }
// }
// Add more fields per referral as features need them.

const STORAGE_KEY = 'referral-triage';

// Australian public outpatient referral categories (30 / 90 / 365 days), plus two
// common non-booking outcomes. [Clinical review pending: confirm wording.]
export const TRIAGE_OUTCOMES = {
  'cat-1': { label: 'Category 1 — Urgent', detail: 'Seen within 30 days', badge: 'Cat 1' },
  'cat-2': { label: 'Category 2 — Semi-urgent', detail: 'Seen within 90 days', badge: 'Cat 2' },
  'cat-3': { label: 'Category 3 — Non-urgent', detail: 'Seen within 365 days', badge: 'Cat 3' },
  'more-info': { label: 'More information needed', detail: 'Return to referring GP', badge: 'More info' },
  redirect: { label: 'Redirect — needs acute care', detail: 'Advise referrer, e.g. emergency department', badge: 'Redirect' },
};

export function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getRecord(id) {
  return loadState()[id] ?? {};
}

export function updateRecord(id, changes) {
  const state = loadState();
  state[id] = { ...state[id], ...changes };
  saveState(state);
  return state[id];
}
