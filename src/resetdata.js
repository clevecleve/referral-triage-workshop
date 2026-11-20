// Calls a model on ResetData through the dev server's /api/ai endpoint.
//
// You pass the chat messages; the dev server adds the model and the API key
// (from .env) and forwards the request to ResetData in Australia.
// Returns the model's reply text.

export async function callModel(messages, { temperature = 0.2 } = {}) {
  const response = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, temperature }),
  });

  if (!response.ok) {
    throw new Error(`AI request failed (${response.status})`);
  }

  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content;
  if (typeof text !== 'string') {
    throw new Error('AI response had no message content');
  }
  return text;
}
