import { useEffect } from 'react';

import { getContactChallenge, sendContactMessage } from './contactService.js';

const COLORS = {
  success: { bg: 'hsla(160, 84%, 39%, 0.1)', border: 'hsla(160, 84%, 39%, 0.3)', text: 'hsl(160, 84%, 52%)' },
  error: { bg: 'hsla(0, 84%, 60%, 0.1)', border: 'hsla(0, 84%, 60%, 0.3)', text: 'hsl(0, 84%, 68%)' },
  loading: { bg: 'hsla(210, 84%, 55%, 0.1)', border: 'hsla(210, 84%, 55%, 0.3)', text: 'hsl(210, 84%, 68%)' },
};

/** Wires up #contact-form: loads the captcha and submits via fetch. */
export function useContactForm() {
  useEffect(() => {
    const form = document.getElementById('contact-form');
    if (!form) return;
    let alive = true;
    let clearTimer;

    const statusEl = document.getElementById('form-status');
    const showStatus = (type, message) => {
      const c = COLORS[type] || COLORS.error;
      statusEl.style.cssText = `background:${c.bg};border:1px solid ${c.border};border-radius:0.5rem;padding:1rem;margin-top:0.75rem;color:${c.text};font-weight:600;text-align:center;`;
      statusEl.textContent = message;
    };
    const clearStatus = () => {
      statusEl.textContent = '';
      statusEl.removeAttribute('style');
    };

    const loadCaptcha = () => {
      const questionEl = document.getElementById('captcha-question');
      const tokenEl = document.getElementById('captcha-token');
      questionEl.textContent = 'Loading verification...';
      getContactChallenge()
        .then((data) => {
          if (!alive) return;
          questionEl.textContent = data.question;
          tokenEl.value = data.token;
        })
        .catch(() => {
          if (alive) questionEl.textContent = 'Could not load captcha. Please refresh the page.';
        });
    };

    const onSubmit = (e) => {
      e.preventDefault();
      clearStatus();
      const submitBtn = document.getElementById('contact-submit');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      showStatus('loading', 'Sending your message...');

      sendContactMessage(form)
        .then(() => {
          if (!alive) return;
          showStatus('success', "Thank you! Your message has been sent. We'll get back to you as soon as possible.");
          form.reset();
          loadCaptcha();
          clearTimer = setTimeout(clearStatus, 8000);
        })
        .catch(error => {
          if (!alive) return;
          showStatus('error', error.message || 'Please check your connection and try again.');
          loadCaptcha();
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        });
    };

    loadCaptcha();
    form.addEventListener('submit', onSubmit);
    return () => {
      alive = false;
      clearTimeout(clearTimer);
      form.removeEventListener('submit', onSubmit);
    };
  }, []);
}
