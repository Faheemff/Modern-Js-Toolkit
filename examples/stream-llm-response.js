import { streamSSE } from 'modern-js-toolkit';

const prompt = 'Summarize the latest update.';
const output = document.querySelector('#output');
const response = await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ prompt }) });
for await (const event of streamSSE(response)) {
  if (event.data !== '[DONE]') output.textContent += event.data;
}
