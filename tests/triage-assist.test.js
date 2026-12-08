import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import { getRecord } from '../src/store.js';

const DRAFT = { outcome: 'cat-1', justification: 'Exertional chest tightness with risk factors; review within 30 days.' };

function mockModel(reply) {
  vi.stubGlobal('fetch', vi.fn(async () => reply));
}
const okReply = { ok: true, json: async () => ({ choices: [{ message: { content: JSON.stringify(DRAFT) } }] }) };
const badReply = { ok: false, status: 502, json: async () => ({}) };

async function openReferral(id = 'R-1001') {
  const html = fs.readFileSync('index.html', 'utf8');
  document.body.innerHTML = html.slice(html.indexOf('<body>') + 6, html.indexOf('<script'));
  location.hash = `#/inbox/${id}`;
  vi.resetModules();
  await import('../src/main.js');
}

const $ = (sel) => document.querySelector(sel);
const flush = () => new Promise((r) => setTimeout(r, 0));
const save = () => $('#triage-form').dispatchEvent(new Event('submit', { cancelable: true }));

beforeEach(() => localStorage.clear());
afterEach(() => vi.unstubAllGlobals());

describe('AI triage assist in the triage form', () => {
  it('"Suggest with AI" fills in a triage outcome and a justification, marked as a draft', async () => {
    mockModel(okReply);
    await openReferral();
    $('#suggest').click();
    await flush();
    expect($('#outcome').value).toBe('cat-1');
    expect($('#justification').value).toBe(DRAFT.justification);
    expect($('.draft-banner').hidden).toBe(false);
  });

  it('nothing is saved until the clinician clicks Save', async () => {
    mockModel(okReply);
    await openReferral();
    $('#suggest').click();
    await flush();
    expect(getRecord('R-1001').outcome).toBeUndefined();
  });

  it('saving an unchanged draft records it as AI-assisted, accepted as drafted', async () => {
    mockModel(okReply);
    await openReferral();
    $('#suggest').click();
    await flush();
    save();
    expect(getRecord('R-1001')).toMatchObject({ outcome: 'cat-1', aiAssisted: true, aiEdited: false });
    expect($('[data-field="saved"]').textContent).toContain('AI-assisted (accepted as drafted)');
  });

  it('editing the draft before saving records it as edited, and it survives a refresh', async () => {
    mockModel(okReply);
    await openReferral();
    $('#suggest').click();
    await flush();
    $('#outcome').value = 'cat-2';
    save();
    expect(getRecord('R-1001')).toMatchObject({ outcome: 'cat-2', aiAssisted: true, aiEdited: true });

    await openReferral(); // simulate a page refresh
    expect($('[data-field="saved"]').textContent).toContain('AI-assisted (edited)');
  });

  it('a failed AI call shows Retry and leaves the form untouched', async () => {
    mockModel(badReply);
    await openReferral();
    $('#justification').value = '';
    $('#suggest').click();
    await flush();
    expect($('#suggest').textContent).toContain('Retry');
    expect($('#outcome').value).toBe('');
    expect($('.draft-banner').hidden).toBe(true);
  });

  it('a decision made without the AI is not marked AI-assisted', async () => {
    await openReferral();
    $('#outcome').value = 'cat-3';
    $('#justification').value = 'Stable, chronic symptoms.';
    save();
    expect(getRecord('R-1001')).toMatchObject({ outcome: 'cat-3', aiAssisted: false });
  });
});
