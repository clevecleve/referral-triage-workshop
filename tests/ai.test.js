import { describe, it, expect, afterEach, vi } from 'vitest';
import referrals from '../src/referrals.json';
import { parseSuggestion, suggestTriage } from '../src/ai.js';

const referral = referrals[0];

function modelReply(content) {
  return {
    ok: true,
    json: async () => ({ choices: [{ message: { content } }] }),
  };
}

describe('AI triage assist', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('sends only the reason and clinical notes, never patient identifiers', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        modelReply('{"outcome":"cat-1","justification":"Exertional chest tightness with cardiac risk factors."}'),
      );
    vi.stubGlobal('fetch', fetchMock);

    await suggestTriage(referral);

    const request = JSON.parse(fetchMock.mock.calls[0][1].body);
    const payload = JSON.parse(request.messages.at(-1).content);
    expect(payload).toEqual({ reason: referral.reason, clinicalNotes: referral.clinicalNotes });

    const sent = JSON.stringify(request.messages);
    const identifiers = [
      referral.patient.name,
      referral.patient.dateOfBirth,
      referral.patient.medicareNumber,
      referral.referringGp.name,
      referral.referringGp.practice,
    ];
    for (const value of identifiers) {
      expect(sent).not.toContain(value);
    }
  });

  it('parses a plain JSON suggestion', () => {
    expect(
      parseSuggestion('{"outcome":"cat-2","justification":"Progressive knee pain limiting mobility."}'),
    ).toEqual({ outcome: 'cat-2', justification: 'Progressive knee pain limiting mobility.' });
  });

  it('parses a fenced JSON suggestion', () => {
    const text = '```json\n{"outcome":"more-info","justification":"No recent imaging or trial of therapy."}\n```';
    expect(parseSuggestion(text)).toEqual({
      outcome: 'more-info',
      justification: 'No recent imaging or trial of therapy.',
    });
  });

  it('rejects an outcome outside the app categories', () => {
    expect(() => parseSuggestion('{"outcome":"cat-9","justification":"Something."}')).toThrow(
      /unknown triage outcome/,
    );
  });

  it('rejects a suggestion with no justification', () => {
    expect(() => parseSuggestion('{"outcome":"cat-1","justification":"  "}')).toThrow(/no justification/);
  });

  it('rejects a reply that is not JSON', () => {
    expect(() => parseSuggestion('Category 1, probably.')).toThrow(/JSON object/);
  });
});
