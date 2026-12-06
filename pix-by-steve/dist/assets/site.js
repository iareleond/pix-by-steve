(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  const closeMenu = () => { toggle?.setAttribute('aria-expanded', 'false'); nav?.classList.remove('is-open'); };
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav?.classList.contains('is-open')) { closeMenu(); toggle.focus(); } });
  nav?.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);
  const form = document.querySelector('#enquiry-form');
  if (!form) return;
  const service = new URLSearchParams(location.search).get('service');
  if (['weddings', 'families', 'corporate'].includes(service)) form.elements.service.value = service;
  const dialog = document.querySelector('#brief-dialog');
  const text = document.querySelector('#brief-text');
  const status = document.querySelector('#brief-status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.elements.name.setCustomValidity(form.elements.name.value.trim() ? '' : 'Please enter your name.');
    form.elements.message.setCustomValidity(form.elements.message.value.trim() ? '' : 'Please describe your plans.');
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const selected = form.elements.service.selectedOptions[0].textContent;
    text.value = ['PIX BY STEVE — PHOTOGRAPHY ENQUIRY', '', `Name: ${data.get('name').trim()}`, `Email: ${data.get('email').trim()}`, `Service: ${selected}`, `Preferred date: ${data.get('date') || 'To discuss'}`, `Location: ${data.get('location').trim() || 'To discuss'}`, '', 'The brief:', data.get('message').trim(), '', 'Prepared locally. Not sent. Availability and booking details must be confirmed.'].join('\n');
    status.textContent = '';
    dialog.showModal();
  });
  form.hidden = false;
  ['name', 'message'].forEach(name => form.elements[name].addEventListener('input', () => form.elements[name].setCustomValidity('')));
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  document.querySelector('#download-brief').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([text.value], {type: 'text/plain;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = 'pix-by-steve-enquiry.txt'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Your brief is ready to download. No enquiry has been sent.';
  });
  document.querySelector('#copy-brief').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(text.value); status.textContent = 'Brief copied. No enquiry has been sent.'; }
    catch { text.focus(); text.select(); status.textContent = 'Select and copy the brief above.'; }
  });
})();
