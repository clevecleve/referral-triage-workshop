import { describe, it, expect, beforeEach } from 'vitest';
import referrals from '../src/referrals.json';
import { getRecord, updateRecord } from '../src/store.js';

describe('starter app', () => {
  it('has 12 synthetic referrals with the fields the app needs', () => {
    expect(referrals).toHaveLength(12);
    for (const referral of referrals) {
      expect(referral.id).toBeTruthy();
      expect(referral.patient.name).toBeTruthy();
      expect(referral.reason).toBeTruthy();
      expect(referral.clinicalNotes).toBeTruthy();
    }
  });

  describe('store', () => {
    beforeEach(() => localStorage.clear());

    it('saves and reloads a manual triage decision', () => {
      updateRecord('R-1001', { outcome: 'cat-1', justification: 'Exertional chest pain with risk factors.' });
      expect(getRecord('R-1001')).toMatchObject({ outcome: 'cat-1', justification: 'Exertional chest pain with risk factors.' });
    });
  });
});
