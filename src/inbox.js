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

// Urgency order for the bookings team: acute first, then the categories, then
// referrals still awaiting triage. Within a group the oldest received is first,
// then referral ID so same-date referrals have a stable order.
const OUTCOME_RANK = {
  redirect: 0,
  'cat-1': 1,
  'cat-2': 2,
  'cat-3': 3,
  'more-info': 4,
};

function sortedReferrals() {
  return referrals
    .map((referral) => {
      const { outcome } = getRecord(referral.id);
      return { referral, rank: OUTCOME_RANK[outcome] ?? 5 };
    })
    .sort(
      (a, b) =>
        a.rank - b.rank ||
        a.referral.receivedDate.localeCompare(b.referral.receivedDate) ||
        a.referral.id.localeCompare(b.referral.id),
    )
    .map(({ referral }) => referral);
}

function renderList() {
  const awaiting = referrals.filter((r) => !getRecord(r.id).outcome).length;
  container.querySelector('#count').textContent = `${awaiting} of ${referrals.length} awaiting triage`;

  container.querySelector('#referral-rows').replaceChildren(
    ...sortedReferrals().map((referral) => {
      const tr = document.createElement('tr');
      tr.dataset.referralId = referral.id;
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
      <span class="ai-flag" data-field="ai-flag" hidden>AI-assisted</span>
      <span class="saved-note" data-field="saved"></span>
    </div>
  `;

  const set = (field, text) => (triageEl.querySelector(`[data-field="${field}"]`).textContent = text);
  triageEl.querySelector('.badge').textContent = outcome.badge;
  set('outcome-label', outcome.label);
  set('outcome-detail', outcome.detail);
  set('justification', record.justification);
  set('saved', `Triaged by ${record.triagedBy}, ${formatDateTime(record.triagedAt)}`);
  if (record.aiAssisted) triageEl.querySelector('[data-field="ai-flag"]').hidden = false;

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

      <div class="ai-assist">
        <div>
          <strong>AI triage assist</strong>
          <p>Drafts an outcome and justification from the reason and clinical notes only. You decide: review and edit the draft before saving.</p>
        </div>
        <button type="button" class="secondary" id="suggest-ai">Suggest with AI</button>
      </div>

      <p class="ai-draft-note" id="ai-draft-note" hidden>
        <span class="ai-flag">AI draft</span>
        Suggested from clinical content only. Review and edit before saving.
      </p>

      <p class="ai-warning" id="ai-warning" role="alert" hidden>
        This will replace the outcome and justification you have entered. Click <strong>Suggest with AI</strong> again to replace them.
      </p>

      <p class="error" id="ai-error" role="alert" hidden></p>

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
  const errorEl = form.querySelector('.error:not(#ai-error)');
  const suggestButton = form.querySelector('#suggest-ai');
  const draftNote = form.querySelector('#ai-draft-note');
  const warningEl = form.querySelector('#ai-warning');
  const aiErrorEl = form.querySelector('#ai-error');
  let aiFilled = false;
  let aiUsed = false;
  let confirmingReplace = false;

  outcomeEl.value = record.outcome ?? '';
  justificationEl.value = record.justification ?? '';

  const clearWarning = () => {
    confirmingReplace = false;
    warningEl.hidden = true;
  };

  // Editing after an AI draft, or after the warning, counts as the clinician's own text.
  for (const field of [outcomeEl, justificationEl]) {
    field.addEventListener('input', () => {
      aiFilled = false;
      clearWarning();
    });
  }

  suggestButton.addEventListener('click', async () => {
    aiErrorEl.hidden = true;
    const hasClinicianText = !aiFilled && Boolean(outcomeEl.value.trim() || justificationEl.value.trim());

    if (hasClinicianText && !confirmingReplace) {
      confirmingReplace = true;
      warningEl.hidden = false;
      return;
    }

    clearWarning();
    suggestButton.disabled = true;
    suggestButton.textContent = 'Suggesting…';

    try {
      const suggestion = await suggestTriage(referral);
      outcomeEl.value = suggestion.outcome;
      justificationEl.value = suggestion.justification;
      aiFilled = true;
      aiUsed = true;
      draftNote.hidden = false;
    } catch {
      // Never log the referral or the model reply: clinical content stays out of the console.
      aiErrorEl.textContent = 'Could not get an AI suggestion. You can still triage by hand, or try again.';
      aiErrorEl.hidden = false;
    } finally {
      suggestButton.disabled = false;
      suggestButton.textContent = 'Suggest with AI';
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
      aiAssisted: aiUsed || Boolean(record.aiAssisted),
      triagedBy: CURRENT_USER.name,
      triagedAt: new Date().toISOString(),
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
