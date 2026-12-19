// All sound on the site. Nothing is downloaded: every sound is made here by the browser.
// Rules: only soft rounded tones, nothing that hums or runs without a pause, and scrolling itself is silent.
// Browsers only allow sound after the visitor's first tap, click or key press.
(() => {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
  const store = (s, k, v) => { try { return v === undefined ? s().getItem(k) : s().setItem(k, v); } catch { return null; } };
  const local = () => localStorage, session = () => sessionStorage;
  let X, FX, BED, ROOM, NOISE, OUT, vol = 1;

  // ---------------------------------------------------------------- engine
  const setup = ctx => {
    X = ctx; OUT = X.createGain(); const warm = X.createBiquadFilter(); warm.type = 'lowpass'; warm.frequency.value = 4200; warm.Q.value = .5; // takes off every sharp edge
    const lim = X.createDynamicsCompressor(); lim.threshold.value = -8; lim.knee.value = 8; lim.ratio.value = 10; lim.attack.value = .003; lim.release.value = .2;
    lim.connect(warm).connect(OUT).connect(X.destination);
    FX = X.createGain(); BED = X.createGain(); FX.connect(lim); BED.connect(lim); FX.gain.value = .6; BED.gain.value = 0;
    const r = X.sampleRate, n = r * 2; NOISE = X.createBuffer(1, n, r); const d = NOISE.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    // a warm room around the notes
    const len = Math.floor(r * 2.8), ir = X.createBuffer(2, len, r); for (let c = 0; c < 2; c++) { const b = ir.getChannelData(c); let p = 0; for (let i = 0; i < len; i++) { p += ((Math.random() * 2 - 1) - p) * .22; b[i] = p * (1 - i / len) ** 3.2; } }
    const rev = X.createConvolver(), wet = X.createGain(); rev.buffer = ir; wet.gain.value = .5; ROOM = X.createGain(); ROOM.connect(rev).connect(wet).connect(BED);
  };
  const env = (t, a, d, v, to) => { const g = X.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * vol, t + a); g.gain.setTargetAtTime(0, t + a, d / 4); g.connect(to || FX); return g; };
  // one note: frequency, start, length, loudness
  const tone = (f, at, d, v, { to, a = .006, out } = {}) => { const t = X.currentTime + at, o = X.createOscillator(); o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + a + d * .6); o.connect(env(t, a, d, v, out)); o.start(t); o.stop(t + a + d * 1.6); };
  // one soft breath of air
  const air = (f, at, d, v, { to, a = .03, q = .9 } = {}) => { const t = X.currentTime + at, s = X.createBufferSource(), b = X.createBiquadFilter(); s.buffer = NOISE; s.loop = true; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + a + d); s.connect(b).connect(env(t, a, d, v)); s.start(t, Math.random()); s.stop(t + a + d * 1.6); };
  const mallet = (f, at, v, d = .5) => { tone(f, at, d, v); tone(f * 4, at, d * .16, v * .14, { a: .002 }); };
  const chime = (f, at, v, d = 1.1) => { tone(f, at, d, v); tone(f * 2, at, d * .6, v * .22); };
  const drop = (f, at, v) => tone(f, at, .16, v, { to: f * 1.6, a: .004 });
  const knock = (f, at, v) => { tone(f, at, .12, v, { to: f * .8, a: .002 }); air(f * 3, at, .025, v * .5, { a: .002 }); };
  const piano = (f, at, v, d = 3.2) => { for (const out of [BED, ROOM]) { tone(f, at, d, v, { a: .018, out }); tone(f * 2, at, d * .5, v * .2, { a: .012, out }); tone(f * 3, at, d * .28, v * .06, { a: .01, out }); } };

  // Every page has its own key and pace. Buttons are tuned to the same key, so they always blend with the music.
  const path = location.pathname.replace(/\/$/, '') || '/';
  const mood = path === '/' ? [294, 5.2] : path === '/about' ? [330, 5.4] : path === '/services' ? [349, 5.2] : path === '/gallery' ? [262, 6.4] : path === '/contact' ? [311, 5.6] : path.startsWith('/knowledge-hub') ? [277, 6.6] : path.startsWith('/qr') ? [294, 6] : [[294, 5.4], [311, 5.6], [330, 5.8], [349, 5.4], [262, 5.8]][[...path].reduce((s, c) => s + c.charCodeAt(0), 0) % 5];
  const SCALE = [0, 2, 4, 7, 9], semi = n => mood[0] * 2 ** (n / 12), note = i => semi(SCALE[((i % 5) + 5) % 5] + 12 * Math.floor(i / 5));

  // ---------------------------------------------------------------- button sounds
  const flip = (up, at = 0) => { knock(up ? 700 : 520, at, .55); mallet(note(up ? 7 : 4), at + .03, .5, .35); };
  const fx = {
    tap: () => mallet(note(5), 0, .6, .35),
    go: () => [5, 7, 9].forEach((n, i) => mallet(note(n), i * .075, .55)),
    soft: () => [5, 7].forEach((n, i) => mallet(note(n), i * .08, .5, .4)),
    on: () => flip(true), off: () => flip(false),
    menu: () => [4, 6, 8].forEach((n, i) => mallet(note(n), i * .05, .42, .3)),
    shut: () => [8, 6, 4].forEach((n, i) => mallet(note(n), i * .05, .42, .3)),
    open: () => [5, 8].forEach((n, i) => mallet(note(n), i * .07, .48, .35)),
    close: () => [8, 5].forEach((n, i) => mallet(note(n), i * .07, .48, .35)),
    frame: () => { knock(330, 0, .75); knock(392, .12, .75); },
    turn: () => { air(420, 0, .32, .55, { to: 1100, a: .14 }); mallet(note(6), .2, .35, .4); },
    spot: () => { drop(note(6), 0, .6); chime(note(9), .1, .35, .8); },
    page: () => { air(1300, 0, .16, .45, { to: 2000, a: .07, q: .6 }); mallet(note(6), .12, .35, .35); },
    message: () => { drop(note(6), 0, .65); drop(note(8), .14, .65); },
    dial: () => [5, 6, 8].forEach((n, i) => tone(note(n), i * .13, .12, .5, { a: .012 })),
    post: () => { air(500, 0, .3, .5, { to: 1500, a: .12 }); [6, 8, 10].forEach((n, i) => mallet(note(n), .06 + i * .08, .4, .4)); },
    win: () => [5, 7, 9, 10].forEach((n, i) => chime(note(n), i * .12, .45, 1.2)),
    oops: () => [5, 3].forEach((n, i) => mallet(note(n), i * .16, .55, .4)),
    key: () => knock(520 + Math.random() * 120, 0, .7),
    magic: () => [5, 7, 9, 12].forEach((n, i) => chime(note(n), i * .07, .34, 1)),
  };
  // what each service does when its switch goes on (same order as the switchboard)
  const service = [
    () => { air(500, .05, .3, .5, { to: 1300, a: .15 }); chime(note(9), .34, .42); },                // shutter opens, shop bell
    () => { knock(900, .1, .5); knock(700, .2, .5); tone(note(5), .28, .35, .4, { to: note(8) }); }, // camera, then the view turns
    () => { tone(note(10), .08, .22, .5, { to: note(4) }); mallet(note(4), .3, .75); },              // pin drops
    () => [7, 9, 8, 10].forEach((n, i) => tone(note(n), .1 + i * .11, .09, .45, { a: .012 })),       // friendly robot
    () => [5, 7, 9].forEach((n, i) => mallet(note(n), .1 + i * .12, .55)),                           // announcement
    () => [5, 7, 8].forEach((n, i) => drop(note(n), .1 + i * .12, .6)),                              // likes popping
    () => { for (let i = 0; i < 4; i++) knock(520 + i % 2 * 90, .1 + i * .08, .4); chime(note(9), .46, .38); }, // typing
    () => [9, 10, 12].forEach((n, i) => chime(note(n), .1 + i * .09, .36, .8)),                      // keys
  ];
  // what each industry sounds like (same order as the street)
  const industry = [
    () => [0, .34].forEach(t => chime(note(9), t, .5, 1)),                                           // school bell
    () => [0, .4].forEach(t => tone(note(7), t, .14, .5, { a: .02 })),                               // heartbeat monitor
    () => [0, .28].forEach(t => { knock(392, t, .7); mallet(note(4), t, .4, .4); }),                 // workshop
    () => chime(note(10), 0, .6, 1.6),                                                               // reception bell
    () => { for (let i = 0; i < 4; i++) knock(520 + i % 2 * 90, i * .085, .45); mallet(note(8), .38, .45, .4); }, // keyboard
    () => [9, 10, 12].forEach((n, i) => chime(note(n), i * .1, .42, .9)),                            // house keys
    () => [5, 7, 9, 10].forEach((n, i) => mallet(note(n), i * .1, .5)),                              // a proud little fanfare
    () => { mallet(note(7), 0, .5, .3); chime(note(10), .12, .55, 1.2); },                           // shop till
  ];

  // ---------------------------------------------------------------- background: slow, soft piano with rests
  const CHORDS = [[0, 7, 12, 16], [-3, 4, 12, 16], [5, 9, 12, 19], [-5, 7, 14, 16]]; let bar = 0, nextBar = 0;
  const phrase = (at, p) => { const end = p > .97, c = CHORDS[end ? 0 : bar % 4], beat = mood[1] / 8; bar++;
    c.forEach((n, i) => { if (i && Math.random() < .18) return; piano(semi(n), at + i * beat + Math.random() * .03, (i ? .13 : .16) * (.85 + Math.random() * .3)); });
    // further down the page, a little melody joins in
    if (Math.random() < .25 + p * .5) piano(semi([24, 21, 19, 24][Math.floor(Math.random() * 4)]), at + beat * 5, .06, 2.6); };
  const progress = () => Math.min(1, Math.max(0, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
  const beat = () => { if (!on() || duck === 0 || X.currentTime < nextBar - .4) return; const at = Math.max(X.currentTime + .1, nextBar); phrase(at - X.currentTime, progress()); nextBar = at + mood[1] * (bar % 4 === 0 ? 1.45 : 1); };

  // reaching a new part of the page: one quiet note, once only
  const parts = [...($('main')?.children || []), $('.foot')].filter(e => e && !e.matches('.ride')), met = new Set(); let lastPart = 0;
  const arrive = first => { const el = parts.findLast(e => { const b = e.getBoundingClientRect(); return b.height && b.top < innerHeight * .6 && b.bottom > 0; }); if (!el || met.has(el)) return; met.add(el); const t = performance.now(); if (first || t - lastPart < 2500) return; lastPart = t; play(() => chime(note(5 + met.size % 4), 0, .16, 1.4)); };

  // ---------------------------------------------------------------- on, off, volume and starting
  const savedVol = store(local, 'un-volume'); let muted = store(local, 'un-sound') === 'off', volume = savedVol === null ? .6 : Math.min(1, Math.max(0, +savedVol || 0)), live = false, timer = 0, duck = 1;
  // phones have their own volume buttons, so there the website's button is simply on and off
  const phone = () => innerWidth <= 760 || !matchMedia('(hover:hover)').matches, loud = () => phone() ? .8 : volume;
  const on = () => live && !muted && X.state === 'running';
  const level = () => { if (!X) return; OUT.gain.setTargetAtTime(muted ? 0 : loud() ** 1.5, X.currentTime, .05); BED.gain.setTargetAtTime(.6 * duck, X.currentTime, .8); };
  const box = document.createElement('div'); box.className = 'sndbox'; box.innerHTML = `<div class="vol" id="vol" role="group" aria-label="Sound" hidden><output></output><div class="rail"><input type="range" min="0" max="100" step="5" aria-label="Volume" aria-orientation="vertical"></div><button type="button" class="mute"></button></div>
<button type="button" class="snd" aria-controls="vol" aria-expanded="false"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor"/><path class="wv" d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path class="wv two" d="M18 6.5a8 8 0 0 1 0 11"/><path class="x" d="M16 9.5l5 5M21 9.5l-5 5"/></svg><span></span></button>`;
  document.body.append(box); const btn = $('.snd', box), panel = $('.vol', box), range = $('input', box), mute = $('.mute', box);
  const face = () => { const no = muted || !loud(), p = on(); btn.classList.toggle('off', no); btn.classList.toggle('low', loud() < .5); btn.classList.toggle('wait', !no && !p); btn.setAttribute('aria-label', phone() ? (p ? 'Turn sound off' : 'Turn sound on') : no ? 'Sound is off. Open volume' : 'Open volume'); $('span', btn).textContent = !no && !p ? 'Tap for sound' : ''; const v = muted ? 0 : Math.round(volume * 100); range.value = v; range.style.setProperty('--v', v + '%'); $('output', box).textContent = v + '%'; mute.textContent = no ? 'Turn on' : 'Turn off'; };
  face();
  const begin = () => { if (muted || document.hidden) return; if (!X) { setup(new AC()); X.onstatechange = () => { if (X.state === 'running' && !muted) store(session, 'un-heard', '1'); face(); }; } live = true; if (X.state !== 'running') X.resume().then(face, () => {}); if (!timer) { arrive(true); nextBar = X.currentTime + 1.2; timer = setInterval(beat, 200); } level(); face(); };
  // gesture = true when called from a real click, so a first click is heard as well
  const play = (f, gesture) => { if (muted || !live || !(gesture || on())) return; f(); };
  for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, ev => { if (!on() && !ev.target.closest?.('.sndbox')) begin(); }, { capture: true, passive: true });
  if (store(session, 'un-heard')) begin();
  const silence = v => { muted = v; store(local, 'un-sound', v ? 'off' : 'on'); if (v) { level(); face(); setTimeout(() => muted && X?.suspend(), 300); } else begin(); };
  const show = v => { panel.hidden = !v; btn.setAttribute('aria-expanded', String(v)); if (v) range.focus({ preventScroll: true }); };
  btn.onclick = () => { if (phone()) { show(false); if (on()) return silence(true); silence(false); return play(fx.magic, true); }
    begin(); const v = panel.hidden; show(v); play(v ? fx.open : fx.close, true); };
  range.oninput = () => { volume = range.value / 100; store(local, 'un-volume', String(volume)); if (muted && volume) silence(false); level(); face(); };
  range.onchange = () => play(fx.tap, true); // hear the new level
  mute.onclick = () => { const off = muted || !volume; if (off && !volume) { volume = .6; store(local, 'un-volume', '.6'); } silence(!off); if (off) play(fx.magic, true); };
  document.addEventListener('pointerdown', e => { if (!panel.hidden && !box.contains(e.target)) show(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { show(false); btn.focus(); } });
  addEventListener('resize', () => { if (phone() && !panel.hidden) show(false); level(); face(); });
  document.addEventListener('visibilitychange', () => { if (!X) return; if (document.hidden) X.suspend(); else if (!muted) X.resume().catch(() => {}); });
  addEventListener('pageshow', e => { if (e.persisted && X && !muted) X.resume().catch(() => {}); });
  let waiting = 0; addEventListener('scroll', () => { if (!waiting) waiting = requestAnimationFrame(() => { waiting = 0; if (on()) arrive(); }); }, { passive: true });
  // a playing video is never talked over
  for (const e of ['play', 'pause', 'ended']) document.addEventListener(e, () => { duck = $$('video').some(v => !v.paused && !v.ended) ? 0 : 1; level(); }, true);

  // ---------------------------------------------------------------- which sound belongs to which button
  const SW = $$('button.sw'), BLD = $$('.bld'), IND = $$('.ind li'); let allAt = 0;
  const RULES = [
    ['button.sw,.gsw,.sndbox *', null], // switches are heard through their state, below
    ['.all', () => { allAt = performance.now(); fx.tap(); }],
    ['a.sw', a => { flip(true); service[$$('a.sw').indexOf(a)]?.(); }],
    ['.turn', fx.turn], ['.hot', h => { fx.spot(); }],
    ['.cap button', () => { const i = BLD.findIndex(b => b.classList.contains('on')); industry[i]?.(); }],
    ['.bld', b => industry[BLD.indexOf(b)]()], ['.ind li', l => industry[IND.indexOf(l)]()],
    ['.burger', fx.menu], ['.s-x,dialog.side', fx.shut], ['summary', s => (s.parentElement.open ? fx.close : fx.open)()],
    ['.wa,a[href*="wa.me"]', fx.message], ['a[href^="tel:"]', fx.dial], ['a[href^="mailto:"]', fx.post],
    ['.logo', fx.magic], ['.gal a', fx.frame], ['.arts a,.read a:not(.btn)', fx.page], ['.wins li', fx.on], ['.stones a', fx.soft],
    ['form button:not([type=button])', fx.post], ['.save,[data-do=save]', fx.win], ['[data-do=in]', fx.go],
    ['.btn.alt,.btn.ghost', fx.soft], ['.btn', fx.go], ['a[href],button', fx.tap],
  ];
  const ruleFor = t => { for (const [q, f] of RULES) { const e = t.closest?.(q); if (e) return [e, f]; } };
  // read open/closed state before the page reacts, play after
  let hit = null, clickAt = -1e4; document.addEventListener('click', e => { clickAt = performance.now(); hit = ruleFor(e.target); if (hit?.[1] && hit[0].tagName === 'SUMMARY') { play(() => hit[1](hit[0]), true); hit = null; } }, true);
  document.addEventListener('click', e => { if (hit?.[1]) { const [el, f] = hit; play(() => f(el), true); } hit = null;
    // let the click be heard before the next page opens
    const a = e.target.closest?.('a[href]'); if (a && !muted && live && !e.defaultPrevented && e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && !a.target && !a.download && a.origin === location.origin && a.pathname !== location.pathname) { e.preventDefault(); setTimeout(() => { location.href = a.href; }, 150); } });
  SW.forEach((b, i) => new MutationObserver(() => { const v = b.getAttribute('aria-checked') === 'true', bulk = performance.now() - allAt < 1800; play(() => { if (bulk) { mallet(note(v ? 3 + i : 10 - i), 0, .45, .4); if (i === 7 && v) [10, 12].forEach((n, k) => chime(note(n), .2 + k * .12, .35)); } else { flip(v); if (v) service[i](); } }, performance.now() - clickAt < 400); }).observe(b, { attributes: true, attributeFilter: ['aria-checked'] }));
  // form results
  $$('.note').forEach(n => new MutationObserver(() => { if (n.textContent) play(n.classList.contains('ok') ? fx.win : fx.oops); }).observe(n, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['class'] }));
  { const c = $('[data-view=card]'); if (c) new MutationObserver(() => { if (!c.hidden) play(fx.win); }).observe(c, { attributes: true, attributeFilter: ['hidden'] }); }
  document.addEventListener('input', e => { if (e.target.matches('input:not([type=range]),textarea')) play(fx.key); }); document.addEventListener('change', e => { if (e.target.matches('select')) play(fx.on); });

  window.UNSound = { setup, phrase, fx, service, industry, open: () => { BED.gain.value = .6; }, get state() { return { muted, volume, live, ctx: X?.state, level: X && OUT.gain.value, met: met.size, bar }; } };
})();
