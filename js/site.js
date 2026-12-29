(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.main-nav');
  const year = document.querySelector('#current-year');
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#form-status');
  const submitButton = form?.querySelector('button[type="submit"]');

  if (year) year.textContent = new Date().getFullYear();

  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
      menu.classList.toggle('is-open', !isOpen);
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menu');
      menu.classList.remove('is-open');
    }));
  }

  if (!form || !status || !submitButton) return;

  const setStatus = (message, type = '') => {
    status.textContent = message;
    status.classList.remove('is-error', 'is-success');
    if (type) status.classList.add(type);
  };

  form.addEventListener('submit', event => {
    event.preventDefault();
    const requiredFields = [...form.querySelectorAll('[required]')];
    let firstInvalid = null;
    requiredFields.forEach(field => {
      const valid = field.checkValidity() && field.value.trim().length > 0;
      field.setAttribute('aria-invalid', String(!valid));
      if (!valid && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      setStatus('Confira os campos obrigatórios antes de continuar.', 'is-error');
      firstInvalid.focus();
      return;
    }

    const number = (window.MASF_CONFIG?.whatsappNumber || '').replace(/\D/g, '');
    if (!number) {
      setStatus('O formulário está pronto. Para receber mensagens, configure o número de WhatsApp em js/config.js.', 'is-error');
      return;
    }

    submitButton.disabled = true;
    submitButton.classList.add('is-loading');
    submitButton.querySelector('.submit-label').textContent = 'Preparando mensagem';
    setStatus('Preparando sua mensagem…');

    const data = new FormData(form);
    // Salva o pedido no banco (Neon via Cloudflare Pages Function). Se falhar, segue pro WhatsApp.
    fetch('/api/quotes', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(data.entries())) }).catch(() => {});
    const lines = [
      'Olá! Gostaria de conversar com a MASF.',
      '',
      `Nome: ${String(data.get('name') || '').trim()}`,
      `Contato: ${String(data.get('contact') || '').trim()}`,
      `Projeto: ${String(data.get('service') || '').trim()}`,
      `Cidade: ${String(data.get('city') || '').trim() || 'Não informado'}`,
      `Data: ${String(data.get('event_date') || '').trim() || 'Não informado'}`,
      `Participantes: ${String(data.get('participants') || '').trim() || 'Não informado'}`,
      `Estimativa do simulador: ${String(data.get('estimate') || '').trim() || 'Não simulou'}`,
      `Detalhes: ${String(data.get('message') || '').trim() || 'Não informado'}`
    ];
    const url = `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus('Mensagem preparada. Se a nova aba não abriu, verifique o bloqueador de pop-ups.', 'is-success');
    submitButton.disabled = false;
    submitButton.classList.remove('is-loading');
    submitButton.querySelector('.submit-label').textContent = 'Enviar mensagem';
  });

  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) field.removeAttribute('aria-invalid');
      if (status.classList.contains('is-error')) setStatus('Seus dados serão usados apenas para responder ao contato.');
    });
  });
})();
