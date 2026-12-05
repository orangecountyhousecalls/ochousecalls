// Sends a FormSubmit.co form in the background (AJAX) so visitors stay on our site
// and always see a clear "sent" or "couldn't send" message, instead of being
// redirected to a FormSubmit page.
const PHONE_TEL = 'tel:+19497410512';
const PHONE_TXT = '(949) 741-0512';

export function wireAjaxForm(form: HTMLFormElement | null, opts: { event: string; fallbackMsg?: string }) {
  if (!form) return;
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const btnHtml = btn?.innerHTML ?? '';

  const show = (kind: 'ok' | 'err', html: string) => {
    if (!status) return;
    status.hidden = false;
    status.dataset.kind = kind;
    status.innerHTML = html;
    status.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };

  form.addEventListener('submit', async (e) => {
    if (form.dataset.hasEndpoint !== 'true') {
      e.preventDefault();
      if (confirm(opts.fallbackMsg ?? `Online requests are being set up. Would you like to call us now at ${PHONE_TXT}?`)) {
        window.location.href = PHONE_TEL;
      }
      return;
    }
    e.preventDefault();
    if (!form.reportValidity()) return;

    const fd = new FormData(form);
    // Honeypot filled in => a bot. Pretend success, send nothing.
    if (String(fd.get('_honey') || '').trim() !== '') {
      form.reset();
      show('ok', '<strong>Thank you!</strong> Your request was received.');
      return;
    }
    fd.delete('_honey');
    fd.delete('_next');
    const data: Record<string, string> = {};
    fd.forEach((v, k) => { data[k] = String(v); });

    const url = form.action.replace('://formsubmit.co/', '://formsubmit.co/ajax/');
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
    if (status) status.hidden = true;

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && String(body.success) === 'true') {
        form.reset();
        show('ok', `<strong>Thank you — your request was sent.</strong> We'll reach out shortly. If it's urgent, call <a href="${PHONE_TEL}">${PHONE_TXT}</a>.`);
        (window as any).dataLayer?.push({ event: opts.event });
      } else {
        throw new Error(body.message || `HTTP ${res.status}`);
      }
    } catch (err) {
      console.error('Form submit failed:', err);
      show('err', `<strong>Sorry, we couldn't send your request online.</strong> Please call or text us at <a href="${PHONE_TEL}">${PHONE_TXT}</a> and we'll get you scheduled.`);
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = btnHtml; }
    }
  });
}
