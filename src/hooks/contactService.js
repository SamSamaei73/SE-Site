// The same worker serves the Contact page and homepage helper. Vite proxies
// local preview requests because the worker allows the production origin.
const local = typeof window !== 'undefined' && ['localhost', '127.0.0.1'].includes(window.location.hostname);
const base = local ? '/contact-api' : 'https://smartexpedite-contact.fbaghaeinaeini.workers.dev';

export async function getContactChallenge(signal) {
  const response = await fetch(base + '/api/captcha', { signal, cache: 'no-store' });
  const data = await response.json();
  if (!response.ok || !data.question || !data.token) throw new Error('Verification could not be loaded.');
  return data;
}

const KEYS = ['role', 'firstName', 'lastName', 'company', 'email', 'phone', 'message', 'website', 'captchaAnswer', 'captchaToken'];

async function post(values) {
  const response = await fetch(base + '/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(KEYS.map(key => [key, values[key] || '']))),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || data?.success !== true) {
    throw new Error(typeof data?.error === 'string' ? data.error : 'Submission could not be confirmed. Please try again.');
  }
}

export async function sendContactMessage(form, topic) {
  const fields = new FormData(form);
  if (topic) fields.set('message', topic + '\n' + fields.get('message'));
  await post(Object.fromEntries(KEYS.map(key => [key, fields.get(key) || ''])));
}

// Book a Demo uses the same worker and team inbox; demo details travel in the message.
export function sendDemoRequest(values) {
  return post(values);
}
