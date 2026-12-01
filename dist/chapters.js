(() => {
  const enabled = matchMedia('(min-width:1024px) and (min-height:620px) and (prefers-reduced-motion:no-preference)');
  const root = document.documentElement;
  const chapters = [...document.querySelectorAll('main > .hero, main > section, body > footer')];
  let raf = 0, used = false, lastWheel = -Infinity, sum = 0, lastDir = 0;
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    root.classList.remove('chapter-moving');
  };
  function carry(top) {
    const from = scrollY, began = performance.now(), duration = 760;
    root.classList.add('chapter-moving');
    const tick = now => {
      const ratio = Math.min(1, (now - began) / duration);
      const eased = (1 - Math.cos(Math.PI * ratio)) / 2;
      window.scrollTo({top: from + (top - from) * eased, behavior:'instant'});
      if (ratio < 1) raf = requestAnimationFrame(tick);
      else stop();
    };
    raf = requestAnimationFrame(tick);
  }
  addEventListener('wheel', e => {
    if (!enabled.matches || !e.cancelable || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
    const target = e.target instanceof Element ? e.target : null;
    if (target?.closest('textarea,select,input,[contenteditable="true"]')) return;
    const now = performance.now(), dir = Math.sign(e.deltaY);
    if (now - lastWheel > 155 || dir !== lastDir) { used = false; sum = 0; }
    lastWheel = now; lastDir = dir;
    if (raf || used) { e.preventDefault(); return; }
    const y = scrollY, view = document.documentElement.clientHeight;
    const nav = document.querySelector('header').getBoundingClientRect().height;
    const stops = chapters.map(n => Math.max(0, n.getBoundingClientRect().top + y - nav));
    let i = 0;
    for (let k = 1; k < stops.length && stops[k] <= y + 8; k++) i = k;
    const rest = stops[i+1] === undefined ? Infinity : stops[i+1] - (view - nav) - y;
    if ((dir > 0 && rest > 34) || (dir < 0 && y - stops[i] > 30)) return;
    if (dir < 0 && i === 0) return;
    const n = i + dir;
    if (!chapters[n]) return;
    let to = stops[n];
    if (dir < 0) to = Math.max(to, stops[i] - (view - nav));
    to = Math.min(to, root.scrollHeight - view);
    if (Math.abs(to - y) < 7) return;
    e.preventDefault();
    sum += Math.abs(e.deltaY) * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? view : 1);
    if (sum < 22) return;
    used = true; sum = 0; carry(to);
  }, {passive:false});
  enabled.addEventListener('change', stop);
  addEventListener('resize', stop, {passive:true});
  document.addEventListener('click', e => { if (raf && e.target instanceof Element && e.target.closest('a[href^="#"]')) stop(); }, true);
})();
