(() => {
  const cards = Array.from(document.querySelectorAll('#products .showcase'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 600px)');
  let active = null;
  function setButtonState(card, expanded) {
    const button = card.querySelector('.product-replay');
    const product = card.querySelector('h3').textContent.trim();
    const label = expanded ? 'Скрыть пример' : 'Показать в работе';
    button.setAttribute('aria-expanded', String(expanded));
    button.setAttribute('aria-label', `${label} «${product}»`);
    button.lastChild.nodeValue = ` ${label}`;
  }
  function close(card) {
    if (!card) return;
    const panel = card.querySelector('.product-preview');
    panel.hidden = true;
    panel.classList.remove('preview-enter');
    setButtonState(card, false);
    if (active === card) active = null;
  }
  function show(card) {
    if (active === card) return;
    if (active) active.dispatchEvent(new Event('preview-reset'));
    close(active);
    active = card;
    const panel = card.querySelector('.product-preview');
    panel.hidden = false;
    if (!reduce.matches) panel.classList.add('preview-enter');
    setButtonState(card, true);
  }
  for (const card of cards) {
    const button = card.querySelector('.product-replay');
    if (!button) continue;
    const panel = card.querySelector('.product-preview');
    const visual = panel.parentElement;
    let timer = 0, pinned = false;
    setButtonState(card, false);
    function placePreview() {
      if (narrow.matches) button.after(panel);
      else visual.append(panel);
    }
    narrow.addEventListener('change', placePreview);
    placePreview();
    card.addEventListener('pointerenter', e => {
      if (narrow.matches || e.pointerType !== 'mouse' || reduce.matches) return;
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
      else {
        pinned = true;
        show(card);
        if (narrow.matches) panel.scrollIntoView({ block: 'nearest', behavior: reduce.matches ? 'instant' : 'smooth' });
      }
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
