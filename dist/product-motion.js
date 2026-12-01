(() => {
  const cards = Array.from(document.querySelectorAll('#products .showcase'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let active = null;
  function close(card) {
    if (!card) return;
    const panel = card.querySelector('.product-preview');
    const button = card.querySelector('.product-replay');
    panel.hidden = true;
    panel.classList.remove('preview-enter');
    button.setAttribute('aria-expanded','false');
    button.lastChild.nodeValue = ' Показать в работе';
    if (active === card) active = null;
  }
  function show(card) {
    if (active === card) return;
    if (active) active.dispatchEvent(new Event('preview-reset'));
    close(active);
    active = card;
    const panel = card.querySelector('.product-preview');
    const button = card.querySelector('.product-replay');
    panel.hidden = false;
    if (!reduce.matches) panel.classList.add('preview-enter');
    button.setAttribute('aria-expanded','true');
    button.lastChild.nodeValue = ' Скрыть пример';
  }
  for (const card of cards) {
    const button = card.querySelector('.product-replay');
    if (!button) continue;
    let timer = 0, pinned = false;
    button.setAttribute('aria-expanded','false');
    card.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse' || reduce.matches) return;
      timer = setTimeout(() => { if (card.matches(':hover')) show(card); }, 125);
    });
    card.addEventListener('pointerleave', e => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(timer);
      if (!pinned && !card.contains(document.activeElement)) close(card);
    });
    card.addEventListener('focusout', e => {
      if (!card.contains(e.relatedTarget) && !card.matches(':hover') && !pinned) close(card);
    });
    button.addEventListener('click', () => {
      clearTimeout(timer);
      if (active === card) { pinned = false; close(card); }
      else { pinned = true; show(card); }
    });
    card.addEventListener('preview-reset', () => { pinned = false; clearTimeout(timer); });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && active) { active.dispatchEvent(new Event('preview-reset')); close(active); }
  });
  document.addEventListener('pointerdown', e => {
    if (active && !active.contains(e.target)) { active.dispatchEvent(new Event('preview-reset')); close(active); }
  });
})();
