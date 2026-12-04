(() => {
  const tiles = [...document.querySelectorAll('.project-mosaic__tile')];
  if (!tiles.length) return;
  tiles.forEach(tile => {
    const button = tile.querySelector('.project-mosaic__trigger');
    if (!button) return;
    button.addEventListener('click', () => {
      const isOpen = tile.classList.contains('is-open');
      tiles.forEach(other => {
        other.classList.remove('is-open');
        other.querySelector('.project-mosaic__trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) { tile.classList.add('is-open'); button.setAttribute('aria-expanded','true'); }
    });
  });
})();
