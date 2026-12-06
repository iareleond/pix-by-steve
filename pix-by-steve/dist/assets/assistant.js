(() => {
  const knowledge = globalThis.PixConciergeKnowledge;
  const launcher = document.querySelector('#pix-launcher');
  const dialog = document.querySelector('#pix-assistant');
  if (!knowledge || !launcher || !dialog) return;
  const find = id => document.getElementById(id);
  const messages = find('pix-messages');
  const chatForm = find('pix-chat-form');
  const enquiryForm = find('pix-enquiry-form');
  const askMode = find('pix-ask-mode');
  const enquiryMode = find('pix-enquiry-mode');
  let selectedService = '';
  let activeMode = 'chat';
  function setMode(mode) {
    activeMode = mode;
    find('pix-chat-view').hidden = mode !== 'chat';
    find('pix-enquiry-view').hidden = mode !== 'enquiry';
    find('pix-review-view').hidden = mode !== 'review';
    askMode.setAttribute('aria-pressed', String(mode === 'chat'));
    enquiryMode.setAttribute('aria-pressed', String(mode !== 'chat'));
    if (mode === 'enquiry' && selectedService && !enquiryForm.elements.service.value) enquiryForm.elements.service.value = selectedService;
    if (mode === 'chat') find('pix-question').focus();
    if (mode === 'enquiry') find('pix-service').focus();
    if (mode === 'review') find('pix-brief').focus();
  }
  function addMessage(text, who) {
    const message = document.createElement('div');
    message.className = `pix-message pix-message--${who}`;
    const speaker = document.createElement('span'); speaker.className = 'pix-speaker'; speaker.textContent = who === 'user' ? 'You' : 'Pix assistant';
    const p = document.createElement('p'); p.textContent = text;
    message.append(speaker, p); messages.append(message);
    while (messages.children.length > 40) messages.firstElementChild.remove();
    return message;
  }
  function ask(text) {
    addMessage(text, 'user');
    const response = knowledge.answer(text);
    if (response.service) selectedService = response.service;
    const reply = addMessage(response.message, 'assistant');
    const actions = document.createElement('div'); actions.className = 'pix-message-actions';
    if (response.href) { const link = document.createElement('a'); link.href = response.href; link.className = 'text-link'; link.textContent = response.link; actions.append(link); }
    if (response.enquire) { const button = document.createElement('button'); button.type = 'button'; button.className = 'pix-action'; button.textContent = 'Prepare an enquiry'; button.addEventListener('click', () => { if (response.service) selectedService = response.service; setMode('enquiry'); }); actions.append(button); }
    reply.append(actions);
    messages.scrollTop = messages.scrollHeight;
    chatForm.reset();
  }
  launcher.hidden = false;
  launcher.addEventListener('click', () => { dialog.showModal(); launcher.setAttribute('aria-expanded','true'); setMode(activeMode); });
  find('pix-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { launcher.setAttribute('aria-expanded','false'); launcher.focus(); });
  dialog.addEventListener('click', event => { if (event.target !== dialog) return; const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); });
  askMode.addEventListener('click', () => setMode('chat'));
  enquiryMode.addEventListener('click', () => setMode('enquiry'));
  chatForm.addEventListener('submit', event => { event.preventDefault(); const question = find('pix-question'); if (!question.value.trim()) { question.setCustomValidity('Please enter a question.'); question.reportValidity(); return; } ask(question.value.trim()); });
  find('pix-question').addEventListener('input', () => find('pix-question').setCustomValidity(''));
  find('pix-suggestions').addEventListener('click', event => { const button = event.target.closest('[data-question]'); if (button) { ask(button.dataset.question); find('pix-question').focus(); } });
  for (const field of ['name','plans']) enquiryForm.elements[field].addEventListener('input', () => enquiryForm.elements[field].setCustomValidity(''));
  enquiryForm.addEventListener('submit', event => {
    event.preventDefault();
    for (const field of ['name','plans']) enquiryForm.elements[field].setCustomValidity(enquiryForm.elements[field].value.trim() ? '' : 'Please complete this field.');
    if (!enquiryForm.reportValidity()) return;
    const data = new FormData(enquiryForm);
    find('pix-brief').value = ['PIX BY STEVE — ENQUIRY BRIEF','',`Service: ${knowledge.services[data.get('service')]}`,`Name: ${data.get('name').trim()}`,`Email: ${data.get('email').trim()}`,`Preferred date: ${data.get('date') || 'To discuss'}`,`Location: ${data.get('location').trim() || 'To discuss'}`,'','Plans and questions:',data.get('plans').trim(),'','Prepared locally with the Pix assistant. Not sent. Availability, pricing, and booking details need direct confirmation.'].join('\n');
    find('pix-brief-status').textContent = ''; setMode('review');
  });
  find('pix-edit').addEventListener('click', () => setMode('enquiry'));
  find('pix-download').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([find('pix-brief').value], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a'); link.href = url; link.download = 'pix-by-steve-assistant-enquiry.txt'; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url),1000);
    find('pix-brief-status').textContent = 'Your brief is ready to download. No enquiry has been sent.';
  });
})();
