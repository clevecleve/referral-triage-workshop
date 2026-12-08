import { describe, it, expect, vi, afterEach } from 'vitest';
import referrals from '../src/referrals.json';
import { allowedFields, buildMessages, parseSuggestion, suggestTriage } from '../src/ai.js';

const referral = referrals.find((r) => r.id === 'R-1001');

function mockModelReply(content) {
  const fetchMock = vi.fn(async () => ({
    ok: true,
    json: async () => ({ choices: [{ message: { content } }] }),
  }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => vi.unstubAllGlobals());

describe('AI triage assist: data rules', () => {
  it('only the reason and clinical notes are allowed through', () => {
    expect(allowedFields(referral)).toEqual({ reason: referral.reason, clinicalNotes: referral.clinicalNotes });
  });

  it('sovereignty test: the request to /api/ai contains no patient identifiers', async () => {
    const fetchMock = mockModelReply('{"outcome":"cat-1","justification":"Exertional chest pain."}');
    await suggestTriage(referral);

    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/ai');
    const body = options.body;
    expect(body).toContain(referral.clinicalNotes);
    expect(body).not.toContain(referral.patient.name);
    expect(body).not.toContain(referral.patient.dateOfBirth);
    expect(body).not.toContain(referral.patient.medicareNumber);
    expect(body).not.toContain(referral.referringGp.name);
    expect(body).not.toContain(referral.referringGp.practice);
  });

  it('the prompt asks for one of the five outcomes as JSON', () => {
    const [system] = buildMessages(referral);
    for (const value of ['cat-1', 'cat-2', 'cat-3', 'more-info', 'redirect']) expect(system.content).toContain(value);
  });
});

describe('AI triage assist: reading the reply', () => {
  it('returns the outcome and justification', async () => {
    mockModelReply('{"outcome":"redirect","justification":"Thunderclap headache."}');
    await expect(suggestTriage(referral)).resolves.toMatchObject({ outcome: 'redirect', justification: 'Thunderclap headache.' });
  });

  it('copes with code fences around the JSON', () => {
    expect(parseSuggestion('```json\n{"outcome":"cat-3","justification":"Stable."}\n```').outcome).toBe('cat-3');
  });

  it('rejects an unknown outcome or an empty justification', () => {
    expect(() => parseSuggestion('{"outcome":"cat-9","justification":"x"}')).toThrow();
    expect(() => parseSuggestion('{"outcome":"cat-1","justification":" "}')).toThrow();
    expect(() => parseSuggestion('no json here')).toThrow();
  });
});
