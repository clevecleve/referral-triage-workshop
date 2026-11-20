// The outpatient system's home screen. This is a MOCK-UP for realism only:
// the tiles and lists are not built, and clicking them shows a "no access"
// message. The workshop feature lives in the referral inbox.

import { CURRENT_USER } from './user.js';

const TILES = [
  { title: 'Clinics', detail: '6 clinics running today' },
  { title: 'Waitlist', detail: 'Cat 1: 41 · Cat 2: 312 · Cat 3: 1,208' },
  { title: 'Patients', detail: 'Search and records' },
  { title: 'Correspondence', detail: '7 letters to referrers' },
  { title: 'Bookings', detail: '23 appointments to schedule' },
  { title: 'Reports', detail: 'Waiting-time performance' },
];

// Synthetic, display-only.
const TODAY = [
  { time: '08:30', clinic: 'Cardiology', clinician: 'Dr A. Fraser', booked: '12 / 14' },
  { time: '09:00', clinic: 'Gastroenterology', clinician: 'Dr L. Moore', booked: '10 / 10' },
  { time: '09:00', clinic: 'Dermatology', clinician: 'Dr P. Okoye', booked: '16 / 18' },
  { time: '13:00', clinic: 'Neurology', clinician: 'Dr H. Brennan', booked: '8 / 9' },
  { time: '13:30', clinic: 'Orthopaedics', clinician: 'Dr R. Castillo', booked: '15 / 15' },
  { time: '14:00', clinic: 'Endocrinology', clinician: 'Dr S. Iyer', booked: '9 / 12' },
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
        <h3>Today's clinics</h3>
        <table>
          <thead><tr><th>Start</th><th>Clinic</th><th>Consultant</th><th>Booked</th></tr></thead>
          <tbody>
            ${TODAY.map(
              (c) => `<tr data-mock-link><td>${c.time}</td><td>${c.clinic}</td><td>${c.clinician}</td><td>${c.booked}</td></tr>`,
            ).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}
