import referrals from './referrals.json';
import { getRecord, updateRecord, URGENCY_LEVELS, URGENCY_LABELS } from './store.js';

const rowsEl = document.querySelector('#referral-rows');
const detailEl = document.querySelector('#detail');
const countEl = document.querySelector('#count');

let selectedId = null;

function formatDate(iso) {
  const [year, month, day] = iso.split('-');
  return `${day}/${month}/${year}`;
}

function urgencyLabel(id) {
  const { urgency } = getRecord(id);
  return urgency ? URGENCY_LABELS[urgency] : '—';
}

function cell(text) {
  const td = document.createElement('td');
  td.textContent = text;
  return td;
}

function renderList() {
  countEl.textContent = `${referrals.length} referrals`;
  rowsEl.replaceChildren(
    ...referrals.map((referral) => {
      const tr = document.createElement('tr');
      tr.dataset.id = referral.id;
      if (referral.id === selectedId) tr.classList.add('selected');
      tr.append(
        cell(referral.patient.name),
        cell(formatDate(referral.patient.dateOfBirth)),
        cell(referral.patient.medicareNumber),
        cell(referral.reason),
        cell(urgencyLabel(referral.id)),
      );
      tr.addEventListener('click', () => select(referral.id));
      return tr;
    }),
  );
}

function renderDetail() {
  const referral = referrals.find((r) => r.id === selectedId);
  if (!referral) return;
  const { urgency } = getRecord(referral.id);

  detailEl.innerHTML = `
    <h2></h2>
    <dl>
      <dt>Received</dt><dd data-field="received"></dd>
      <dt>Specialty</dt><dd data-field="specialty"></dd>
      <dt>Referred by</dt><dd data-field="gp"></dd>
      <dt>Reason</dt><dd data-field="reason"></dd>
    </dl>
    <h3>Clinical notes</h3>
    <p class="notes" data-field="notes"></p>

    <label class="urgency">
      Urgency
      <select id="urgency-select">
        <option value="">— Not triaged —</option>
        ${URGENCY_LEVELS.map((level) => `<option value="${level}">${URGENCY_LABELS[level]}</option>`).join('')}
      </select>
    </label>

    <div class="ai-panel" aria-disabled="true">
      <div class="ai-panel-header">AI summary</div>
      <button id="summarise" disabled title="Coming in Part 3">Summarise with AI</button>
      <span class="coming-soon">Coming in Part 3</span>
      <p class="ai-suggestion">Suggested urgency: —</p>
      <div class="ai-actions">
        <button disabled>Accept</button>
        <button disabled>Override ▾</button>
      </div>
    </div>
  `;

  // Fill text with textContent so referral data is never treated as HTML.
  detailEl.querySelector('h2').textContent = referral.patient.name;
  detailEl.querySelector('[data-field="received"]').textContent = formatDate(referral.receivedDate);
  detailEl.querySelector('[data-field="specialty"]').textContent = referral.specialty;
  detailEl.querySelector('[data-field="gp"]').textContent = `${referral.referringGp.name}, ${referral.referringGp.practice}`;
  detailEl.querySelector('[data-field="reason"]').textContent = referral.reason;
  detailEl.querySelector('[data-field="notes"]').textContent = referral.clinicalNotes;

  const select = detailEl.querySelector('#urgency-select');
  select.value = urgency ?? '';
  select.addEventListener('change', () => {
    updateRecord(referral.id, { urgency: select.value || undefined });
    renderList();
  });
}

function select(id) {
  selectedId = id;
  renderList();
  renderDetail();
}

renderList();
