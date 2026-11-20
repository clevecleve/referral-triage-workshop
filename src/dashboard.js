// The practice system's home screen. This is a MOCK-UP for realism only:
// the tiles and lists are not built, and clicking them shows a "not part of
// the demo" message. The workshop feature lives in the referral inbox.

import { CURRENT_USER } from './user.js';

const TILES = [
  { title: 'Appointments', detail: '14 booked today' },
  { title: 'Patients', detail: 'Search and records' },
  { title: 'Waitlist', detail: '86 patients waiting' },
  { title: 'Correspondence', detail: '5 letters to sign' },
  { title: 'Billing', detail: '3 claims to review' },
  { title: 'Reports', detail: 'Clinic activity' },
];

// Synthetic, display-only.
const TODAY = [
  { time: '09:00', who: 'J. Morales', clinician: 'Dr A. Fraser', type: 'New patient' },
  { time: '09:30', who: 'R. Singh', clinician: 'Dr A. Fraser', type: 'Review' },
  { time: '10:15', who: 'E. Novak', clinician: 'Dr L. Moore', type: 'Procedure' },
  { time: '11:00', who: 'K. Adeyemi', clinician: 'Dr L. Moore', type: 'New patient' },
  { time: '11:45', who: 'P. Walsh', clinician: 'Dr A. Fraser', type: 'Review' },
];

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function renderDashboard(container) {
  const today = new Date().toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  container.innerHTML = `
    <section class="dashboard">
      <div class="dashboard-intro">
        <h2>${greeting()}, ${CURRENT_USER.firstName}</h2>
        <p>${today} · ${CURRENT_USER.role}</p>
      </div>

      <div class="tiles">
        ${TILES.map(
          (tile) => `
          <a href="#" class="tile" data-mock-link>
            <strong>${tile.title}</strong>
            <span>${tile.detail}</span>
          </a>`,
        ).join('')}
      </div>

      <div class="panel">
        <h3>Today's clinic</h3>
        <table>
          <thead><tr><th>Time</th><th>Patient</th><th>Clinician</th><th>Type</th></tr></thead>
          <tbody>
            ${TODAY.map(
              (a) => `<tr data-mock-link><td>${a.time}</td><td>${a.who}</td><td>${a.clinician}</td><td>${a.type}</td></tr>`,
            ).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}
