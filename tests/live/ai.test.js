// One real request to ResetData, to prove the AI triage assist is wired up.
// Run with `npm run test:live` (skips when .env has no key).

import { describe, it, expect } from 'vitest';
import referrals from '../../src/referrals.json';
import { TRIAGE_OUTCOMES } from '../../src/store.js';
import { buildMessages, parseSuggestion } from '../../src/ai.js';
import { liveReady, callResetData } from './resetdata.js';

describe.skipIf(!liveReady)('AI triage assist: live', () => {
  it('gets a valid suggestion from ResetData', async () => {
    const text = await callResetData(buildMessages(referrals[0]));
    const result = parseSuggestion(text);

    expect(Object.keys(TRIAGE_OUTCOMES)).toContain(result.outcome);
    expect(result.justification.length).toBeGreaterThan(0);
  });
});
