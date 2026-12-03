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

  const toggle = document.querySelector('[data-menu-toggle]');
  const panel = document.querySelector('.menu-panel');

  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    toggle?.setAttribute('aria-expanded', String(open));
    panel?.setAttribute('aria-hidden', String(!open));
  }

  toggle?.addEventListener('click', () => {
    setMenu(!document.body.classList.contains('menu-open'));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  panel?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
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
