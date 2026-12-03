/**
 * Canais de contato da Lobo.
 * Para trocar telefone ou e-mail, edite SOMENTE os valores abaixo.
 * Número de WhatsApp: DDI + DDD + número, sem espaços.
 * Não há servidor: o formulário abre o cliente de e-mail ou o WhatsApp.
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

  form.addEventListener('submit', event => {
    event.preventDefault();
    const payload = compose();
    if (!payload) return;
    window.location.href = 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent(payload.subject) + '&body=' + encodeURIComponent(payload.message);
    if (status) status.textContent = 'Seu aplicativo de e-mail será aberto com a mensagem pronta. Revise e envie para concluir.';
  });

  whatsAppButton?.addEventListener('click', () => {
    const payload = compose();
    if (!payload) return;
    window.open(baseWhatsApp + '?text=' + encodeURIComponent(payload.message), '_blank', 'noopener,noreferrer');
    if (status) status.textContent = 'O WhatsApp foi aberto com os dados preenchidos. Revise e envie a mensagem para concluir.';
  });
})();
