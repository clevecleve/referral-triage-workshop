// App shell: header, inbox notification dot, and simple page routing.
//   #/       → dashboard (a mock-up; scenery only)
//   #/inbox         → referral triage (where the workshop feature lives)
//   #/inbox/R-1001  → referral triage with that referral open

import referrals from './referrals.json';
import { getRecord } from './store.js';
import { CURRENT_USER } from './user.js';
import { renderDashboard } from './dashboard.js';
import { renderInbox } from './inbox.js';

const viewEl = document.querySelector('#view');
const dotEl = document.querySelector('#inbox-dot');
const toastEl = document.querySelector('#toast');

export function updateInboxDot() {
  const awaiting = referrals.filter((r) => !getRecord(r.id).outcome).length;
  dotEl.textContent = awaiting;
  dotEl.hidden = awaiting === 0;
}

let toastTimer;
export function showNotAvailable() {
  toastEl.textContent = 'You don’t have access to this area. Contact your system administrator.';
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toastEl.hidden = true), 3000);
}

function route() {
  const page = location.hash.startsWith('#/inbox') ? 'inbox' : 'dashboard';
  document.body.dataset.page = page;
  if (page === 'inbox') {
    const referralId = location.hash.split('/')[2];
    renderInbox(viewEl, { onChange: updateInboxDot, referralId });
  } else {
    renderDashboard(viewEl, { onMockClick: showNotAvailable });
  }
  updateInboxDot();
}

// Any element marked data-mock-link (nav items, tiles) is a mock-up and deliberately not built.
// Clicking it shows a realistic "no access" message instead.
document.addEventListener('click', (event) => {
  const mock = event.target.closest('[data-mock-link]:not([data-mock-link="false"])');
  if (mock) {
    event.preventDefault();
    showNotAvailable();
  }
});

document.querySelector('#current-user').textContent = CURRENT_USER.name;
window.addEventListener('hashchange', route);
route();
