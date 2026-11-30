// Ticks requirements as the sections that cover them scroll into view. Ticks are one-way; the current act stays highlighted.
export function initTracker(doc) {
  const total = doc.querySelectorAll('#tracker li[data-req]:not(.uncounted)').length;
  const count = doc.getElementById('tracker-count');
  const update = () => {
    count.textContent = `${doc.querySelectorAll('#tracker li.ticked:not(.uncounted)').length} of ${total} covered`;
  };
  // The act in the middle of the screen is "current": its requirements stay
  // highlighted until the next act takes over. Ticks are one-way.
  let current = null;
  const tick = section => {
    if (section === current) return;
    current = section;
    doc.querySelectorAll('#tracker li.current').forEach(li => li.classList.remove('current'));
    for (const id of (section.dataset.reqs || '').split(',').filter(Boolean)) {
      const li = doc.querySelector(`#tracker li[data-req="${id}"]`);
      if (li) li.classList.add('ticked', 'current');
    }
    update();
    // If the panel still has to scroll (small screens), bring the current items into view.
    const first = doc.querySelector('#tracker li.current');
    const box = doc.getElementById('tracker');
    if (first && box.scrollHeight > box.clientHeight) {
      const last = [...doc.querySelectorAll('#tracker li.current')].pop();
      const top = first.offsetTop - box.offsetTop - 40, bottom = last.offsetTop + last.offsetHeight - box.offsetTop;
      box.scrollTo({ top: Math.max(0, Math.min(top, bottom - box.clientHeight + 16)), behavior: 'smooth' });
    }
  };
  // An act becomes current when it occupies the middle band of the screen for DWELL ms.
  // The band is viewport-based, so tall acts on phones still count, and
  // fast scrolls (smooth-scroll jumps) pass through without ticking.
  const DWELL = 600;
  const timers = new Map();
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting && !timers.has(e.target)) {
        timers.set(e.target, setTimeout(() => { timers.delete(e.target); tick(e.target); }, DWELL));
      } else if (!e.isIntersecting && timers.has(e.target)) {
        clearTimeout(timers.get(e.target)); timers.delete(e.target);
      }
    }
  }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });
  doc.querySelectorAll('section[data-reqs]').forEach(s => io.observe(s));
  update();
  const tracker = doc.getElementById('tracker');
  const toggle = doc.getElementById('tracker-toggle');
  if (toggle) toggle.addEventListener('click', () => {
    const open = !tracker.classList.contains('open');
    tracker.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Hide list' : 'Show list';
  });
}
