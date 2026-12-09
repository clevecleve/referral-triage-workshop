import { describe, it, expect, beforeEach, vi } from 'vitest';

const STORAGE_KEY = 'referral-triage';

function seed(decisions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(decisions));
}

async function mountedRows() {
  document.body.innerHTML = '<div id="view"></div>';
  const { renderInbox } = await import('../src/inbox.js');
  renderInbox(document.querySelector('#view'));
  return [...document.querySelectorAll('#referral-rows tr')].map((tr) => tr.dataset.referralId);
}

describe('referral inbox sort', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.resetModules();
  });

  it('orders a clean inbox oldest received first, referral ID ascending on same dates', async () => {
    const rows = await mountedRows();

    expect(rows).toEqual([
      'R-1012', 'R-1011', 'R-1009', 'R-1010', 'R-1007', 'R-1008',
      'R-1005', 'R-1006', 'R-1003', 'R-1004', 'R-1001', 'R-1002',
    ]);
  });

  it('orders all six groups: redirect, cat-1, cat-2, cat-3, more-info, awaiting', async () => {
    seed({
      'R-1001': { outcome: 'redirect' },
      'R-1002': { outcome: 'cat-1' },
      'R-1003': { outcome: 'cat-2' },
      'R-1004': { outcome: 'cat-3' },
      'R-1005': { outcome: 'more-info' },
    });

    const rows = await mountedRows();

    expect(rows).toEqual([
      'R-1001', 'R-1002', 'R-1003', 'R-1004', 'R-1005',
      'R-1012', 'R-1011', 'R-1009', 'R-1010', 'R-1007', 'R-1008', 'R-1006',
    ]);
  });

  it('puts the oldest first within a group and breaks date ties by referral ID', async () => {
    seed({
      'R-1012': { outcome: 'cat-2' },
      'R-1010': { outcome: 'cat-2' },
      'R-1009': { outcome: 'cat-2' },
      'R-1002': { outcome: 'cat-2' },
    });

    const rows = await mountedRows();

    expect(rows).toEqual([
      'R-1012', 'R-1009', 'R-1010', 'R-1002',
      'R-1011', 'R-1007', 'R-1008', 'R-1005', 'R-1006', 'R-1003', 'R-1004', 'R-1001',
    ]);
  });
});
