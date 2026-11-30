// Keyboard navigation between acts: ↓ / PageDown / Space = next, ↑ / PageUp = previous.
// Stops: hero, each act, the extras heading, then each add-on.
export function initKeys(doc) {
  const stops = () => [doc.getElementById('hero'), ...doc.querySelectorAll('section.act'), doc.getElementById('extras'), ...doc.querySelectorAll('section[id^=addon]')].filter(Boolean);
  const NEXT = ['ArrowDown', 'PageDown', ' '], PREV = ['ArrowUp', 'PageUp'];
  doc.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName))) return;
    const dir = NEXT.includes(e.key) ? 1 : PREV.includes(e.key) ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const list = stops();
    // Current stop = last one whose top is at or above a line just below the top of the screen.
    const line = 80;
    let i = -1;
    list.forEach((s, k) => { if (s.getBoundingClientRect().top <= line) i = k; });
    const target = list[Math.max(0, Math.min(list.length - 1, i + dir))];
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
