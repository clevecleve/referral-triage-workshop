// Live test: one real request to ResetData (key from .env), to prove the
// connection works and the real reply parses into a usable draft.
// Run with `npm run test:live`; `npm test` skips it.
import { describe, it, expect } from 'vitest';
import { liveReady, callResetData } from './resetdata.js';
import referrals from '../../src/referrals.json';
import { buildMessages, parseSuggestion, OUTCOME_VALUES } from '../../src/ai.js';

describe.skipIf(!liveReady)('AI triage assist: live ResetData connection', () => {
  const referral = referrals.find((r) => r.id === 'R-1001');
  const messages = buildMessages(referral);

  it('sends only the reason and clinical notes, never patient identifiers', () => {
    const sent = JSON.stringify(messages);
    expect(sent).toContain(referral.clinicalNotes);
    expect(sent).not.toContain(referral.patient.name);
    expect(sent).not.toContain(referral.patient.dateOfBirth);
    expect(sent).not.toContain(referral.patient.medicareNumber);
    expect(sent).not.toContain(referral.referringGp.name);
  });

  it('gets a real draft from ResetData that parses into a valid outcome and justification', async () => {
    const draft = parseSuggestion(await callResetData(messages));
    expect(OUTCOME_VALUES).toContain(draft.outcome);
    expect(draft.justification.length).toBeGreaterThan(20);
  });
});
