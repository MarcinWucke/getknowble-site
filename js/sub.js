/* Generowane przez scripts/port_prototype.py z prototypu: kursor jak na stronie głównej (litery przycisków renderuje components/SubBar.tsx) */
(function () {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const run = () => {
(function mobileMenu() {
  // Menu na telefonie (Casa Momo, kod Mobile Menu): stuknięcie otwiera ekran w kolorze sekcji pod paskiem (klasa on-light paska)
  const btn = document.getElementById('mmBtn'), panel = document.getElementById('mmenu');
  if (!btn || !panel) return;
  const head = btn.closest('header') || document.documentElement, root = document.documentElement;
  // panel poza paskiem (fixed): zwykła część strony, klasy stanu także na html (podstrony renderują go już poza paskiem)
  if (panel.closest('header')) document.body.appendChild(panel);
  const stop = e => { if (head.classList.contains('mm-open')) e.preventDefault(); };
  let hideT = 0;
  const set = open => {
    clearTimeout(hideT);
    if (open) { root.style.setProperty('--mm-y', scrollY + 'px'); head.classList.add('mm-show'); root.classList.add('mm-show'); void panel.offsetWidth; }
    else hideT = setTimeout(() => { if (!head.classList.contains('mm-open')) { head.classList.remove('mm-show'); root.classList.remove('mm-show'); } }, 550);
    head.classList.toggle('mm-open', open); root.classList.toggle('mm-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    panel.setAttribute('aria-hidden', String(!open));
    if (open) panel.querySelector('a').focus({ preventScroll: true, focusVisible: false });
  };
  btn.addEventListener('click', () => set(!head.classList.contains('mm-open')));
  // link do innej strony: menu zostaje otwarte, aż zasłona przejścia je zakryje (inaczej na chwilę widać stronę pod spodem)
  panel.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return;
    const u = new URL(a.href, location.href); if (u.pathname === location.pathname && u.hash) set(false); });
  addEventListener('pageshow', e => { if (e.persisted) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && head.classList.contains('mm-open')) { set(false); btn.focus(); } });
  addEventListener('touchmove', stop, { passive: false });
  addEventListener('wheel', stop, { passive: false });
  matchMedia('(min-width: 810px)').addEventListener('change', e => { if (e.matches) set(false); });
})();
(function morphCursor() {
  if (!matchMedia('(pointer: fine)').matches) return;
  const el = document.createElement('div'); el.className = 'cur'; el.setAttribute('aria-hidden', 'true');
  const dot = document.createElement('div'); dot.className = 'cur-dot'; el.appendChild(dot);
  const lab = document.createElement('div'); lab.className = 'cur-lab'; el.appendChild(lab); document.body.appendChild(el);
  const ARW = '<svg viewBox="0 0 10 10" width="10" height="10"><path d="M2 8 8 2M3.2 2H8v4.8" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>';
  let labText = '', LW = 0, LH = 0, exitT = 0;
  const setLabel = t => { if (t === labText) return; labText = t;
    lab.innerHTML = '<span class="txt">' + Array.from(t).map((c, i) => '<span class="ch" style="--i:' + i + '"><i class="h">' + c + '</i><i class="c1">' + c + '</i><i class="c2">' + c + '</i></span>').join('')
      + '</span><span class="arw">' + ARW.replace('<svg', '<svg class="a1"') + ARW.replace('<svg', '<svg class="a2"') + '</span>';
    // rozmiar etykiety: treść + 10 px po bokach i 7 px nad i pod (powyżej 1600 px rośnie z szerokością strony)
    const k = Math.max(1, innerWidth / 1600); LW = lab.offsetWidth + 20 * k; LH = lab.offsetHeight + 14 * k; };
  const SEL = 'a, button, [role="button"], input, select, textarea, label, summary';
  const L = .7, PS = { k: 220 + 1400 * L, c: 26 + 22 * L, m: .45 }, SS = { k: 300, c: 30, m: .9 };
  const sp = v => ({ x: v, v: 0, t: v });
  const X = sp(-100), Y = sp(-100), D = sp(12), S = sp(.4);
  let state = 'hidden', down = false, seen = false, mx = -100, my = -100, raf = 0, prev = 0;
  const H = sp(12);
  const setState = st => { if (st === state) return; const was = state; state = st;
    el.classList.toggle('is-dot', st === 'dot'); el.classList.toggle('is-link', st === 'link');
    clearTimeout(exitT);
    if (st === 'label') { el.classList.add('is-label'); lab.classList.remove('snap'); requestAnimationFrame(() => el.classList.add('go')); }
    else if (was === 'label') { lab.classList.add('snap'); el.classList.remove('go');
      // litery wracają od razu; widoczność i mieszanie zmieniają się po 380 ms
      exitT = setTimeout(() => el.classList.remove('is-label'), 380); }
    aim(); };
  const aim = () => {
    if (state === 'label') { D.t = LW; H.t = LH; } else { D.t = H.t = state === 'link' ? 46 : 12; }
    S.t = state === 'hidden' ? .4 : state === 'label' ? (down ? .85 : 1) : state === 'link' ? (down ? .85 : 1) : (down ? .7 : 1); kick(); };
  const pick = t => { const c = t && t.closest && t.closest('[data-cursor]');
    if (c) { setLabel(c.dataset.cursor); return setState('label'); }
    setState(t && t.closest && t.closest(SEL) ? 'link' : 'dot'); };
  const step = (s, P, dt) => { const a = (-P.k * (s.x - s.t) - P.c * s.v) / P.m; s.v += a * dt; s.x += s.v * dt; };
  const tick = now => {
    let dt = Math.min(.05, (now - (prev || now)) / 1000); prev = now;
    for (let left = dt; left > 0; left -= 1 / 240) { const h = Math.min(1 / 240, left);
      step(X, PS, h); step(Y, PS, h); step(D, SS, h); step(H, SS, h); step(S, SS, h); }
    if (reduce) { X.x = X.t; Y.x = Y.t; D.x = D.t; H.x = H.t; S.x = S.t; }
    el.style.transform = `translate3d(${X.x}px, ${Y.x}px, 0)`;
    dot.style.width = D.x + 'px'; dot.style.height = H.x + 'px';
    // prostokąt rośnie ze środka; kropka i koło zostają okrągłe
    dot.style.borderRadius = el.classList.contains('is-label') ? '2px' : '50%';
    dot.style.transform = `translate(-50%, -50%) scale(${S.x})`;
    lab.style.clipPath = el.classList.contains('is-label') ? `inset(${Math.max(0, (lab.offsetHeight - H.x) / 2)}px ${Math.max(0, (lab.offsetWidth - D.x) / 2)}px)` : '';
    const moving = [X, Y, D, H, S].some(s => Math.abs(s.x - s.t) > .01 || Math.abs(s.v) > .01);
    raf = moving ? requestAnimationFrame(tick) : 0; if (!moving) prev = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    if (!seen) { X.x = e.clientX; Y.x = e.clientY; seen = true; document.documentElement.classList.add('has-cur'); }
    mx = X.t = e.clientX; my = Y.t = e.clientY; pick(e.target); kick();
  }, { passive: true });
  let sr = 0; addEventListener('scroll', () => { if (!seen || state === 'hidden' || sr) return;
    sr = requestAnimationFrame(() => { sr = 0; pick(document.elementFromPoint(mx, my)); }); }, { passive: true, capture: true });
  document.addEventListener('mouseout', e => { if (!e.relatedTarget) setState('hidden'); });
  addEventListener('pointerdown', () => { down = true; aim(); });
  addEventListener('pointerup', () => { down = false; aim(); });
})();
};
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
})();
