/**
 * Interações comuns a todas as páginas.
 * Menu de navegação e cópia da mensagem de contato.
 */
(() => {
  'use strict';

  /* Define o contraste pela superfície realmente posicionada atrás do cabeçalho.
     Observa os blocos principais e acompanha a rolagem em ambos os sentidos. */
  const stickyNav = document.querySelector('.nav--adaptive');
  if (stickyNav) {
    const surfaces = [...document.querySelectorAll('main > *, footer')];
    let navUpdatePending = false;
    const updateNavTheme = () => {
      navUpdatePending = false;
      const y = stickyNav.getBoundingClientRect().height / 2;
      let active = surfaces.find(node => {
        const rect = node.getBoundingClientRect();
        return rect.top <= y && rect.bottom > y;
      });
      // Se houver uma composição sem fundo, subir na hierarquia até achar a cor.
      let color = null;
      for (let node = active; node && node !== document.documentElement; node = node.parentElement) {
        const value = getComputedStyle(node).backgroundColor;
        if (value && value !== 'transparent' && !/^rgba?\([^)]*,\s*0(?:\.0+)?\)$/.test(value)) {
          const values = value.match(/[\d.]+/g)?.map(Number) || [];
          if (values.length >= 3 && (values.length < 4 || values[3] >= .5)) { color = values; break; }
        }
      }
      const [r,g,b] = color || [242,238,231];
      const dark = .2126*r + .7152*g + .0722*b < 145;
      stickyNav.classList.toggle('nav--over-dark', dark);
    };
    const requestNavUpdate = () => {
      if (navUpdatePending) return;
      navUpdatePending = true;
      requestAnimationFrame(updateNavTheme);
    };
    window.addEventListener('scroll', requestNavUpdate, {passive:true});
    window.addEventListener('resize', requestNavUpdate, {passive:true});
    requestNavUpdate();
  }

  /* Menu do celular e tablet: abre o painel, leva o foco para dentro,
     mantém o Tab no painel enquanto aberto e devolve o foco ao fechar. */
  const toggle = document.querySelector('[data-menu-toggle]');
  const panel = document.querySelector('.menu-panel');
  const toggleLabel = toggle?.querySelector('.menu-btn__label');
  const isOpen = () => document.body.classList.contains('menu-open');

  function setMenu(open, {returnFocus = true} = {}) {
    if (!toggle || !panel || open === isOpen()) return;
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    panel.setAttribute('aria-hidden', String(!open));
    if (toggleLabel) toggleLabel.textContent = open ? 'Fechar' : 'Menu';
    if (open) requestAnimationFrame(() => panel.querySelector('a[href]')?.focus());
    else if (returnFocus) toggle.focus();
  }

  toggle?.addEventListener('click', () => setMenu(!isOpen()));

  document.addEventListener('keydown', (event) => {
    if (!isOpen()) return;
    if (event.key === 'Escape') { setMenu(false); return; }
    if (event.key !== 'Tab') return;
    const items = [toggle, ...panel.querySelectorAll('a[href]')];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  panel?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false, {returnFocus: false}));
  });

  // Ao alargar a janela até o layout de computador, o painel deixa de existir.
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
    if (event.matches) setMenu(false, {returnFocus: false});
  });

  // O formulário não envia dados: apenas prepara uma mensagem para copiar.
  const copyButton = document.querySelector('[data-copy-message]');

  copyButton?.addEventListener('click', async () => {
    const message = document.querySelector('#projectMessage')?.value ||
      'Olá! Gostaria de conversar sobre um projeto com a Lobo Analytics & Business.';

    try {
      await navigator.clipboard.writeText(message);
      copyButton.textContent = 'Mensagem copiada ✓';
    } catch {
      const field = document.querySelector('#projectMessage');
      field?.select();
      copyButton.textContent = 'Selecione e copie a mensagem';
    }
  });
})();
