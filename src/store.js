// Saves triage decisions in the browser's localStorage, so they survive a refresh.
//
// Shape: { [referralId]: { urgency: 'urgent' | 'routine' | 'non-urgent' } }
// Add more fields per referral as features need them.

const STORAGE_KEY = 'referral-triage';

export const URGENCY_LEVELS = ['urgent', 'routine', 'non-urgent'];

export const URGENCY_LABELS = {
  urgent: 'Urgent',
  routine: 'Routine',
  'non-urgent': 'Non-urgent',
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
