/**
 * Canais de contato da Lobo.
 * Para trocar telefone ou e-mail, edite SOMENTE os valores abaixo.
 * Número de WhatsApp: DDI + DDD + número, sem espaços.
 * Formulário: envia para o Google Apps Script definido em _config.yml
 * (formulario.endereco). Sem endereço, abre o aplicativo de e-mail.
 */
(() => {
  'use strict';
  const CONTACT = Object.freeze({
    email: 'miguellobo001@gmail.com',
    whatsapp: '5561992198031'
  });

  const baseWhatsApp = 'https://wa.me/' + CONTACT.whatsapp;
  const standardText = 'Olá! Gostaria de conversar sobre um desafio da minha empresa com a Lobo Analytics & Business.';

  document.querySelectorAll('[data-whatsapp-link]').forEach(link => {
    link.href = baseWhatsApp + '?text=' + encodeURIComponent(standardText);
  });
  document.querySelectorAll('[data-email-link]').forEach(link => {
    link.href = 'mailto:' + CONTACT.email;
    if (link.dataset.showEmail === 'true') link.textContent = CONTACT.email;
  });

  const form = document.querySelector('#lobo-contact-form');
  if (!form) return;
  const status = document.querySelector('#contact-form-status');
  const whatsAppButton = document.querySelector('[data-contact-whatsapp]');

  function compose() {
    if (!form.reportValidity()) return null;
    const fields = new FormData(form);
    const challenges = fields.getAll('desafios');
    const lines = [
      'Olá, equipe Lobo!',
      '',
      'Gostaria de conversar sobre os desafios da minha empresa.',
      '',
      'Nome: ' + String(fields.get('nome') || '').trim(),
      'E-mail: ' + String(fields.get('email') || '').trim(),
      'Empresa: ' + String(fields.get('empresa') || '').trim(),
      'Tamanho da equipe: ' + String(fields.get('porte') || '').trim(),
      'Principais desafios: ' + (challenges.length ? challenges.join('; ') : 'Não informado'),
      '',
      'Contexto do desafio:',
      String(fields.get('mensagem') || '').trim() || 'Prefiro explicar durante a conversa.'
    ];
    return {subject:'Contato pelo site — '+ String(fields.get('empresa') || 'Lobo').trim(), message:lines.join('\n')};
  }

  /* Envio direto: os dados vão para o Google Apps Script configurado em
     _config.yml (formulario.endereco), que grava na planilha e avisa por e-mail.
     Sem endereço configurado, mantém o modo antigo (aplicativo de e-mail). */
  const endpoint = form.dataset.endpoint || '';
  const prazo = form.dataset.prazo || '';
  const submitButton = form.querySelector('[data-contact-submit]');
  const submitLabel = submitButton?.textContent;
  const loadedAt = Date.now();
  let sending = false;

  function setStatus(text, state) {
    if (!status) return;
    status.textContent = text;
    if (state) status.dataset.state = state; else delete status.dataset.state;
  }

  function collect() {
    const fields = new FormData(form);
    const value = name => String(fields.get(name) || '').trim();
    return {
      nome: value('nome'),
      email: value('email'),
      empresa: value('empresa'),
      porte: value('porte'),
      desafios: fields.getAll('desafios'),
      mensagem: value('mensagem'),
      site: value('site'), // campo-armadilha: pessoas não o veem
      tempo: Date.now() - loadedAt,
      pagina: location.pathname
    };
  }

  async function sendDirect() {
    if (sending || !form.reportValidity()) return;
    sending = true;
    if (submitButton) { submitButton.disabled = true; submitButton.textContent = 'Enviando…'; }
    setStatus('Enviando sua mensagem…');
    try {
      // text/plain evita a verificação prévia de CORS, que o Apps Script não atende.
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'text/plain;charset=utf-8'},
        body: JSON.stringify(collect())
      });
      const result = await response.json();
      if (!result.ok) throw new Error(result.erro || 'falha');
      form.reset();
      // Página de obrigado: confirmação clara e ponto de medição de conversões.
      if (form.dataset.obrigado) { window.location.assign(form.dataset.obrigado); return; }
      setStatus('Recebemos sua mensagem.' + (prazo ? ' Respondemos ' + prazo + ' pelo e-mail informado.' : ' Vamos responder pelo e-mail informado.'), 'ok');
    } catch (error) {
      setStatus('Não conseguimos enviar agora. Tente de novo em instantes ou use o botão "Enviar pelo WhatsApp".', 'erro');
    } finally {
      sending = false;
      if (submitButton) { submitButton.disabled = false; submitButton.textContent = submitLabel; }
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (endpoint) { sendDirect(); return; }
    const payload = compose();
    if (!payload) return;
    window.location.href = 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent(payload.subject) + '&body=' + encodeURIComponent(payload.message);
    setStatus('Seu aplicativo de e-mail será aberto com a mensagem pronta. Revise e envie para concluir.');
  });

  whatsAppButton?.addEventListener('click', () => {
    const payload = compose();
    if (!payload) return;
    window.open(baseWhatsApp + '?text=' + encodeURIComponent(payload.message), '_blank', 'noopener,noreferrer');
    setStatus('O WhatsApp foi aberto com os dados preenchidos. Revise e envie a mensagem para concluir.');
  });
})();
