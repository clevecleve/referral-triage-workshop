// Helper for live tests: send chat messages straight to ResetData, using .env.
//
// Live tests can't use callModel() or suggestTriage(): those go through the
// dev server's /api/ai, which isn't running during tests. Use this instead:
//
//   import { liveReady, callResetData } from './resetdata.js';
//   describe.skipIf(!liveReady)('my feature: live', () => {
//     it('gets a valid reply', async () => {
//       const text = await callResetData(buildMessages(referral));
//       const result = parseSuggestion(text);   // the feature's own parser
//       ...
//     });
//   });
//
// Another model: callResetData(messages, { model: 'deepseek/deepseek-v4.1-flash' })
// (model IDs are in opencode.json, without the 'resetdata/' prefix).

import { readDotEnv } from '../../scripts/env.mjs';

const env = readDotEnv() ?? {};

// True when .env has what a live call needs. Use with describe.skipIf(!liveReady).
export const liveReady = Boolean(env.RESETDATA_API_KEY && env.RESETDATA_BASE_URL && env.RESETDATA_MODEL);

if (!liveReady) console.warn('Live tests skipped: add your ResetData key to .env to run them.');

// Send messages to a model (default: RESETDATA_MODEL in .env) and return the reply text.
// Throws on any error. Reasoning effort is only sent to the .env model by default:
// some models (e.g. qwen/qwen3-coder-30b-a3b-instruct) reject it with a 400.
export async function callResetData(
  messages,
  {
    temperature = 0.2,
    model = env.RESETDATA_MODEL,
    reasoningEffort = model === env.RESETDATA_MODEL ? env.RESETDATA_REASONING_EFFORT : undefined,
    timeoutMs = 60000,
  } = {},
) {
  const response = await fetch(`${env.RESETDATA_BASE_URL.replace(/\/$/, '')}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.RESETDATA_API_KEY}` },
    body: JSON.stringify({
      model,
      messages,
      temperature,
      ...(reasoningEffort && { reasoning_effort: reasoningEffort }),
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) {
    throw new Error(`ResetData replied ${response.status}: ${(await response.text()).slice(0, 200)}`);
  }
  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content;
  if (typeof text !== 'string') throw new Error('ResetData reply had no message content');
  return text;
}
