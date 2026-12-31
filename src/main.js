const menu = document.querySelector('.menu-btn');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', open);
  document.getElementById('drawer').classList.toggle('is-open', open);
});

const form = document.getElementById('quote-form');
if (form) {
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    button.textContent = 'Sending…';
    status.className = 'form-status';
    status.textContent = '';
    let result;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      result = await response.json();
    } catch {
      result = { ok: false };
    }
    if (result.ok) {
      form.reset();
      window.gtag?.('event', 'generate_lead');
    }
    status.classList.add(result.ok ? 'ok' : 'err');
    status.textContent = result.ok
      ? 'Thanks, your request is in. We respond the same business day.'
      : result.error || 'That didn’t go through. Please call (813) 921-5733 or email sales@crossroadstechnology.co.';
    button.disabled = false;
    button.textContent = 'Send request';
  });
}
