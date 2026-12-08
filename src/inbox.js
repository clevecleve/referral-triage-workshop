// The referral inbox: read incoming GP referrals and record a triage decision.
// This is where the workshop's AI triage assist gets added.

import referrals from './referrals.json';
import { getRecord, updateRecord, TRIAGE_OUTCOMES } from './store.js';
import { CURRENT_USER } from './user.js';
import { suggestTriage } from './ai.js';

let selectedId = null;
let editingId = null; // the referral whose saved decision is being edited
let container;
let notifyChange = () => {};

function formatDate(iso) {
  const [year, month, day] = iso.slice(0, 10).split('-');
  return `${day}/${month}/${year}`;
}

function formatDateTime(iso) {
  const time = new Date(iso).toLocaleTimeString('en-AU', { hour: '2-digit', minute: '2-digit' });
  return `${formatDate(iso)} ${time}`;
}

function cell(text) {
  const td = document.createElement('td');
  td.textContent = text;
  return td;
}

function statusCell(id) {
  const { outcome } = getRecord(id);
  const td = document.createElement('td');
  const badge = document.createElement('span');
  badge.className = `badge ${outcome ?? 'awaiting'}`;
  badge.textContent = outcome ? TRIAGE_OUTCOMES[outcome].badge : 'Awaiting triage';
  td.append(badge);
  return td;
}

function renderList() {
  const awaiting = referrals.filter((r) => !getRecord(r.id).outcome).length;
  container.querySelector('#count').textContent = `${awaiting} of ${referrals.length} awaiting triage`;

  container.querySelector('#referral-rows').replaceChildren(
    ...referrals.map((referral) => {
      const tr = document.createElement('tr');
      if (referral.id === selectedId) tr.classList.add('selected');
      tr.append(
        cell(formatDate(referral.receivedDate)),
        cell(referral.patient.name),
        cell(referral.specialty),
        cell(referral.reason),
        statusCell(referral.id),
      );
      tr.addEventListener('click', () => select(referral.id));
      return tr;
    }),
  );
}

function renderDetail() {
  const detailEl = container.querySelector('#detail');
  const referral = referrals.find((r) => r.id === selectedId);
  if (!referral) return;

  detailEl.innerHTML = `
    <article class="letter">
      <header class="letter-header">
        <div>
          <span class="label">Referral</span>
          <h2 data-field="patient"></h2>
        </div>
        <span class="ref" data-field="id"></span>
      </header>
      <dl>
        <dt>Date of birth</dt><dd data-field="dob"></dd>
        <dt>Medicare no.</dt><dd data-field="medicare"></dd>
        <dt>Received</dt><dd data-field="received"></dd>
        <dt>Specialty</dt><dd data-field="specialty"></dd>
        <dt>Referred by</dt><dd data-field="gp"></dd>
        <dt>Reason</dt><dd data-field="reason"></dd>
      </dl>
      <h3>Clinical notes</h3>
      <p class="notes" data-field="notes"></p>
    </article>

    <section id="triage" class="triage"></section>
  `;

  // Fill text with textContent so referral data is never treated as HTML.
  const set = (field, text) => (detailEl.querySelector(`[data-field="${field}"]`).textContent = text);
  set('patient', referral.patient.name);
  set('id', referral.id);
  set('dob', formatDate(referral.patient.dateOfBirth));
  set('medicare', referral.patient.medicareNumber);
  set('received', formatDate(referral.receivedDate));
  set('specialty', referral.specialty);
  set('gp', `${referral.referringGp.name}, ${referral.referringGp.practice}`);
  set('reason', referral.reason);
  set('notes', referral.clinicalNotes);

  const record = getRecord(referral.id);
  if (record.outcome && editingId !== referral.id) {
    renderDecision(referral, record);
  } else {
    renderTriageForm(referral, record);
  }
}

// A saved decision, shown as read-only text with an "Edit decision" button.
function renderDecision(referral, record) {
  const triageEl = container.querySelector('#triage');
  const outcome = TRIAGE_OUTCOMES[record.outcome];

  triageEl.innerHTML = `
    <h3>Triage decision</h3>
    <div class="decision">
      <span class="badge ${record.outcome}"></span>
      <div>
        <strong data-field="outcome-label"></strong>
        <span class="decision-detail" data-field="outcome-detail"></span>
      </div>
    </div>
    <h4>Justification</h4>
    <p class="justification" data-field="justification"></p>
    <div class="form-actions">
      <button type="button" class="secondary" id="edit-decision">Edit decision</button>
      <span class="saved-note" data-field="saved"></span>
    </div>
  `;

  const set = (field, text) => (triageEl.querySelector(`[data-field="${field}"]`).textContent = text);
  triageEl.querySelector('.badge').textContent = outcome.badge;
  set('outcome-label', outcome.label);
  set('outcome-detail', outcome.detail);
  set('justification', record.justification);
  const aiNote = record.aiAssisted ? ` · AI-assisted (${record.aiEdited ? 'edited' : 'accepted as drafted'})` : '';
  set('saved', `Triaged by ${record.triagedBy}, ${formatDateTime(record.triagedAt)}${aiNote}`);

  triageEl.querySelector('#edit-decision').addEventListener('click', () => {
    editingId = referral.id;
    renderTriageForm(referral, record);
  });
}

// The triage form: choose an outcome, write a justification, save.
function renderTriageForm(referral, record) {
  const triageEl = container.querySelector('#triage');
  const isEdit = Boolean(record.outcome);

  triageEl.innerHTML = `
    <form id="triage-form" novalidate>
      <h3>Triage decision</h3>

      <div class="ai-row">
        <button type="button" class="secondary" id="suggest">✦ Suggest with AI</button>
        <span class="ai-status" data-field="ai-status">Drafts an outcome and justification for you to review</span>
      </div>
      <div class="draft-banner" hidden>✦ AI draft — review before saving</div>

      <label for="outcome">Triage outcome</label>
      <select id="outcome" name="outcome" required>
        <option value="">Select an outcome…</option>
        ${Object.entries(TRIAGE_OUTCOMES)
          .map(([value, o]) => `<option value="${value}">${o.label} (${o.detail})</option>`)
          .join('')}
      </select>

      <label for="justification">Justification</label>
      <textarea id="justification" name="justification" rows="4" required
        placeholder="Why this outcome? Key symptoms, red flags, or what information is missing."></textarea>

      <p class="error" role="alert" hidden></p>

      <div class="form-actions">
        <button type="submit">${isEdit ? 'Save changes' : 'Save triage decision'}</button>
        ${isEdit ? '<button type="button" class="secondary" id="cancel-edit">Cancel</button>' : ''}
      </div>
    </form>
  `;

  const form = triageEl.querySelector('#triage-form');
  const outcomeEl = form.querySelector('#outcome');
  const justificationEl = form.querySelector('#justification');
  const errorEl = form.querySelector('.error');

  const suggestEl = form.querySelector('#suggest');
  const aiStatusEl = form.querySelector('[data-field="ai-status"]');
  const bannerEl = form.querySelector('.draft-banner');
  let draft = null; // the AI's last suggestion, if any

  outcomeEl.value = record.outcome ?? '';
  justificationEl.value = record.justification ?? '';

  suggestEl.addEventListener('click', async () => {
    const hasText = outcomeEl.value || justificationEl.value.trim();
    if (hasText && !window.confirm('Replace what you have entered with an AI draft?')) return;

    suggestEl.disabled = true;
    suggestEl.textContent = '✦ Suggest with AI';
    aiStatusEl.textContent = 'Drafting a suggestion…';
    errorEl.hidden = true;
    try {
      draft = await suggestTriage(referral);
      outcomeEl.value = draft.outcome;
      justificationEl.value = draft.justification;
      outcomeEl.classList.add('drafted');
      justificationEl.classList.add('drafted');
      bannerEl.hidden = false;
      aiStatusEl.textContent = 'Drafted by the AI from the reason and clinical notes only';
    } catch {
      aiStatusEl.textContent = 'Couldn’t draft a suggestion. Try again.';
      suggestEl.textContent = '↻ Retry';
    } finally {
      suggestEl.disabled = false;
    }
  });

  form.querySelector('#cancel-edit')?.addEventListener('click', () => {
    editingId = null;
    renderDetail();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const outcome = outcomeEl.value;
    const justification = justificationEl.value.trim();

    if (!outcome || !justification) {
      errorEl.textContent = 'Choose a triage outcome and write a justification before saving.';
      errorEl.hidden = false;
      return;
    }

    updateRecord(referral.id, {
      outcome,
      justification,
      triagedBy: CURRENT_USER.name,
      triagedAt: new Date().toISOString(),
      aiAssisted: Boolean(draft),
      aiEdited: Boolean(draft) && (outcome !== draft.outcome || justification !== draft.justification),
    });
    editingId = null;
    renderList();
    renderDetail();
    notifyChange();
  });
}

function select(id) {
  selectedId = id;
  editingId = null;
  history.replaceState(null, '', `#/inbox/${id}`);
  renderList();
  renderDetail();
}

export function renderInbox(target, { onChange, referralId } = {}) {
  container = target;
  notifyChange = onChange ?? (() => {});
  if (referralId && referrals.some((r) => r.id === referralId)) selectedId = referralId;

  container.innerHTML = `
    <div class="page-header">
      <a href="#/" class="back">← Dashboard</a>
      <h2>Referral inbox</h2>
      <span id="count" class="count"></span>
    </div>
    <div class="layout">
      <section class="inbox">
        <table>
          <thead>
            <tr><th>Received</th><th>Patient</th><th>Specialty</th><th>Reason</th><th>Status</th></tr>
          </thead>
          <tbody id="referral-rows"></tbody>
        </table>
      </section>
      <section id="detail" class="detail">
        <p class="empty">Select a referral to read it and record a triage decision.</p>
      </section>
    </div>
  `;

  renderList();
  if (selectedId) renderDetail();
}
