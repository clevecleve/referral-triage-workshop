import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

function modelReply(content) {
  return {
    ok: true,
    json: async () => ({ choices: [{ message: { content } }] }),
  };
}

// Fresh module import per test so the inbox's selected referral does not leak.
async function mount() {
  document.body.innerHTML = '<div id="view"></div>';
  const { renderInbox } = await import('../src/inbox.js');
  renderInbox(document.querySelector('#view'), { referralId: 'R-1001' });
}

describe('AI triage assist in the triage form', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.resetModules();
  });

  afterEach(() => vi.unstubAllGlobals());

  it('shows an inline error, re-enables the button and saves nothing when the call fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('AI request failed (500)')));

    await mount();
    const button = document.querySelector('#suggest-ai');
    button.click();

    await vi.waitFor(() => expect(document.querySelector('#ai-error').hidden).toBe(false));

    expect(document.querySelector('#ai-error').textContent).toMatch(/still triage by hand/);
    expect(button.disabled).toBe(false);
    expect(button.textContent).toBe('Suggest with AI');
    expect(localStorage.getItem('referral-triage')).toBeNull();
  });

  it('fills the draft and shows no error when the call succeeds', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        modelReply('{"outcome":"cat-1","justification":"Chest pain on exertion with risk factors."}'),
      ),
    );

    await mount();
    document.querySelector('#suggest-ai').click();

    await vi.waitFor(() => expect(document.querySelector('#outcome').value).toBe('cat-1'));

    expect(document.querySelector('#justification').value).toBe('Chest pain on exertion with risk factors.');
    expect(document.querySelector('#ai-draft-note').hidden).toBe(false);
    expect(document.querySelector('#ai-error').hidden).toBe(true);
    expect(localStorage.getItem('referral-triage')).toBeNull();
  });
});
