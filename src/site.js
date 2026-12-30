// One small script for the whole site. Each block runs only where its section exists.
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, touch = !matchMedia('(hover:hover)').matches;
const DB = { url: '__SUPABASE_URL__', key: '__SUPABASE_KEY__' };
const db = (path, method = 'GET', body) => fetch(`${DB.url}/rest/v1/${path}`, { method, headers: { apikey: DB.key, ...(DB.key.startsWith('ey') ? { Authorization: `Bearer ${DB.key}` } : {}), 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: body && JSON.stringify(body) });

{ const m = $('.side'); if (m) { let x = 0, y = 0; const shut = () => m.open && m.close();
  $('.burger').onclick = () => m.showModal(); // the browser keeps the keyboard inside, closes on Escape and gives the focus back
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('a,.s-x')) shut(); }); // m itself = the dark area beside the panel
  m.addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  m.addEventListener('touchend', e => { const t = e.changedTouches[0], dx = t.clientX - x; if (dx > 70 && dx > 2 * Math.abs(t.clientY - y)) shut(); }); // swipe it away
  matchMedia('(min-width:1001px)').addEventListener('change', shut); addEventListener('pageshow', shut); } }

// light one, dim the rest
for (const q of ['.ind', '.wins']) { const L = $$(`${q} li`); L.forEach(l => ['pointerenter', 'click'].forEach(e => l.addEventListener(e, () => L.forEach(x => x.classList.toggle('lit', x === l))))); if (touch && q === '.ind') L.forEach(l => l.classList.add('lit')); }

// homepage: a closed shop, and one clear thing to do at a time
{ const B = $$('button.sw'), V = $('.hero .scene'), tip = $('.tip'), all = $('.all'), S = $('.start');
  if (B.length && S) { const G = $('.guide', S), ask = $('.ask', G), next = $('.gsw', G), re = $('.re', G), name = $('#shopname'), on = b => b.getAttribute('aria-checked') === 'true'; let named = false, editing = false, cur = 0;
    const ASK = ['Tap to open your shop', 'Now put your name on it', 'Now bring more customers', 'This is what we do for your business'];
    const now = $('.now p', S), hand = $('.hand', G).cloneNode(true);
    // steps 0 and 1 happen at the top; from step 2 everything happens on the board
    const guide = () => { const n = B.filter(on).length, was = cur, off = B.find(b => !on(b)); cur = !on(B[0]) ? 0 : editing || !named ? 1 : n < 8 ? 2 : 3;
      S.dataset.step = cur; if (cur < 2 && ask.textContent !== ASK[cur]) ask.textContent = ASK[cur]; const t = cur > 1 ? ASK[cur] : ''; if (now.textContent !== t) now.textContent = t;
      re.textContent = cur === 1 ? 'Skip' : 'Change the name'; const next = cur === 0 ? B[0] : off; // also glows while the name box is open, for people who just scroll down
      B.forEach(b => b.classList.toggle('glow', b === next)); if (cur === 2) { if (hand.parentElement !== next) next.append(hand); } else hand.remove();
      // with a mouse or keyboard the cursor is placed ready; on phones that would throw the keyboard over the shop
      if (was === 0 && cur === 1 && !touch && G.contains(document.activeElement)) name.focus({ preventScroll: true }); };
    // glide down until every switch is in view, keeping as much of the shop on screen as possible
    const toBoard = () => { const top = $('.top').offsetHeight, shop = V.getBoundingClientRect().top - top, end = $('.sws', S).getBoundingClientRect().bottom - innerHeight + (innerWidth <= 760 ? 84 : 28), most = $('.plate', S).getBoundingClientRect().top - top - 8; scrollBy({ top: Math.min(most, Math.max(shop, end)), behavior: still ? 'auto' : 'smooth' }); if (!touch) $('.sw.glow', S)?.focus({ preventScroll: true }); };
    const paint = () => { const n = B.filter(on).length; V.setAttribute('class', `scene c${n}${B.map((b, i) => on(b) ? ` o${i}` : '').join('')}`); V.style.setProperty('--n', n); all.textContent = n === 8 ? 'Switch everything off' : 'Switch everything on'; guide(); };
    const set = (b, v) => { if (b !== B[0]) named = true; b.setAttribute('aria-checked', v); paint(); $('b', tip).textContent = b.textContent; $('p', tip).innerHTML = `${b.dataset.d} <a href="${b.dataset.h}">Explore Service</a>`; };
    B.forEach(b => b.onclick = () => set(b, !on(b)));
    next.onclick = () => set(B[0], true);
    V.onclick = () => { if (!on(B[0])) set(B[0], true); }; // tapping the shutter itself works too
    all.onclick = () => { named = true; const v = !B.every(on); B.forEach((b, i) => setTimeout(() => { b.setAttribute('aria-checked', v); paint(); }, still ? 0 : i * 170)); };
    const finish = () => { if (cur !== 1) return; named = true; editing = false; guide(); if (touch) name.blur(); setTimeout(toBoard, touch ? 350 : 60); };
    name.addEventListener('input', () => { const v = (name.value.trim() || 'Your shop').toUpperCase(); $$('.nm').forEach(t => { t.textContent = v; t.setAttribute('font-size', Math.min(+t.dataset.s, t.dataset.w / (v.length * .62))); }); });
    name.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); finish(); } });
    $('.ok', G).onclick = finish; re.onclick = () => { if (cur === 1) finish(); else { editing = true; guide(); name.focus({ preventScroll: true }); } };
    // if nothing is happening, the hand taps again, quietly
    if (!still) setInterval(() => { if (cur === 0 || cur === 2) { S.classList.remove('nudge'); void S.offsetWidth; S.classList.add('nudge'); } }, 9000);
    guide(); } }

// 360 room. Laptops see a whole wall, so the arrows turn wall by wall. Phones see a narrow slice,
// so there the room has one exact stop for the heading and one for each service, and always rests on a stop.
{ const R = $('.room'); if (R) { const Q = $('.cube', R), view = $('.view', R), tell = $('.tell'), H = $$('.hot', R), info = JSON.parse('__SERVICES__'), intro = tell.innerHTML;
  const face = h => [...Q.children].indexOf(h.parentElement) * 90 + Math.atan((parseFloat(h.style.left) - 500) / 500) * 180 / Math.PI; // the direction you look in to face a label
  const S = [{ a: 0 }, ...H.map(h => ({ h, a: (face(h) + 360) % 360 }))].sort((a, b) => a.a - b.a), n = S.length, at = i => S[(i % n + n) % n], ang = i => at(i).a + 360 * Math.floor(i / n);
  let yaw = 0, pit = 0, ty = 0, tp = 0, z = 540, cur = 0, x0 = null, y0 = 0, a0 = 0, p0 = 0, mv = 0, run = 0, last = 0, seen = false, slow = true, until = 0, timer = 0, small = false, W = 0;
  const zoom = () => !small ? 540 : at(cur).h ? Math.min(460, W * 1.1) : Math.min(460, W * .82);
  const draw = () => { view.style.perspective = `${z}px`; Q.style.transform = `translateZ(${z}px) rotateX(${pit}deg) rotateY(${yaw}deg)`; };
  const mouse = matchMedia('(hover:hover)'), busy = () => x0 !== null || (mouse.matches && H.some(h => h.matches(':hover'))) || !!$(':focus-visible', R);
  const loop = t => { const dt = Math.min(.05, (t - last) / 1000), ready = !still && t >= until && !busy(); last = t;
    if (ready) { slow = true; tp = 0; if (!small) ty += 6 * dt; else if (Math.abs(ty - yaw) < .4) { stop(cur + 1); hold(6800); } } // phones: about 2 seconds of travel, then a rest
    const k = still ? 1 : 1 - Math.exp(-dt * (slow && small ? 2.4 : 7.5)); yaw += (ty - yaw) * k; pit += (tp - pit) * k; z += (zoom() - z) * k; draw();
    run = seen && ((!still && !small && t >= until) || Math.abs(ty - yaw) + Math.abs(tp - pit) + Math.abs(zoom() - z) / 9 > .02) ? requestAnimationFrame(loop) : 0; };
  const go = () => { if (!run && seen) { last = performance.now() - 16; run = requestAnimationFrame(loop); } };
  const hold = ms => { until = performance.now() + ms; clearTimeout(timer); timer = setTimeout(wake, ms + 20); };
  const wake = () => { if (still) return; if (busy()) return hold(1500); go(); }; // after a touch the room waits a little, then carries on
  const say = h => { H.forEach(x => x.setAttribute('aria-pressed', x === h)); if (!h) { tell.innerHTML = intro; return; } const s = info[h.dataset.s]; tell.innerHTML = '<b></b><p></p><a class="lnk">Explore Service</a>'; $('b', tell).textContent = s[0]; $('p', tell).textContent = s[1]; $('a', tell).href = s[2]; };
  const stop = i => { cur = i; ty = ang(i); tp = 0; say(at(i).h); };
  const near = a => { let b = 0, d = 1e9; const o = Math.floor(a / 360) * n; for (let i = o - 1; i <= o + n; i++) if (Math.abs(ang(i) - a) < d) { d = Math.abs(ang(i) - a); b = i; } return b; };
  const short = a => ty + ((a - ty) % 360 + 540) % 360 - 180; // the same direction, reached the short way round
  const by = () => { slow = false; tell.setAttribute('aria-live', 'polite'); };
  const turn = d => { by(); hold(6000); if (small) stop(cur + d); else { ty = (Math.round(ty / 90) + d) * 90; tp = 0; } go(); };
  $('.turn.a', R).onclick = () => turn(-1); $('.turn.b', R).onclick = () => turn(1);
  R.addEventListener('pointerdown', e => { if (e.target.closest('.turn')) return; x0 = e.clientX; y0 = e.clientY; a0 = ty = yaw; p0 = tp; mv = 0; });
  addEventListener('pointermove', e => { if (x0 === null) return; const dx = e.clientX - x0; mv = Math.max(mv, Math.abs(dx)); if (mv > 5) { by(); R.classList.add('drag'); ty = a0 - dx * .16; if (e.pointerType === 'mouse') tp = Math.max(-16, Math.min(16, p0 + (e.clientY - y0) * .08)); go(); } });
  // letting go on a phone: rest on a stop, and even a short swipe moves on by one
  const up = () => { if (x0 === null) return; x0 = null; R.classList.remove('drag'); if (small) { let i = near(ty); if (mv > 30 && i === cur) i += ty > a0 ? 1 : -1; stop(i); } hold(5000); go(); }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  H.forEach(h => h.onclick = () => { if (mv > 6) return; by(); if (small) stop(near(short(face(h)))); else { ty = yaw; say(h); } hold(10000); go(); });
  tell.addEventListener('pointerdown', () => hold(10000));
  R.addEventListener('focusin', e => { const h = e.target.closest('.hot'); if (h && h.matches(':focus-visible')) { by(); if (small) stop(near(short(face(h)))); else { ty = short([...Q.children].indexOf(h.parentElement) * 90); tp = 0; } view.scrollLeft = 0; hold(5000); go(); } });
  const fit = () => { const was = small; W = R.clientWidth; small = W <= 760; R.classList.toggle('stops', small); if (small && !was) stop(near(ty)); z = zoom(); draw(); };
  new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v && !seen) { seen = true; hold(3500); go(); } seen = v; }, { threshold: .3 }).observe(R);
  addEventListener('resize', () => { if (R.clientWidth !== W) { fit(); go(); } }); tell.setAttribute('aria-live', 'off'); fit(); } }

// sliding market street
{ const S = $('.street'); if (S) { const I = JSON.parse('__INDUSTRIES__'), V = $('svg', S), B = $$('.bld', S), cap = $('.cap'); let cur = 0, moved = 0, x0 = null, s0 = 0;
  const show = (i, go) => { cur = (i + 8) % 8; B.forEach((b, k) => b.classList.toggle('on', k === cur)); $('b', cap).innerHTML = I[cur]; if (go) { const k = V.getBoundingClientRect().width / 2880; S.scrollTo({ left: (cur * 360 + 180) * k - S.clientWidth / 2, behavior: still ? 'auto' : 'smooth' }); } };
  show(0); B.forEach((b, i) => { b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && x0 === null) show(i); }); b.addEventListener('click', () => { if (moved < 6) show(i); }); });
  const [P, N] = $$('button', cap); P.onclick = () => show(cur - 1, 1); N.onclick = () => show(cur + 1, 1);
  S.addEventListener('pointerdown', e => { moved = 0; if (e.pointerType === 'mouse') { x0 = e.clientX; s0 = S.scrollLeft; } }); addEventListener('pointermove', e => { if (x0 === null) return; moved = Math.abs(e.clientX - x0); if (moved > 5) S.classList.add('drag'); S.scrollLeft = s0 - (e.clientX - x0); }); addEventListener('pointerup', () => { x0 = null; S.classList.remove('drag'); }); } }

// the road with the rickshaw
{ const M = $('.road'); if (M) { const A = $('.land', M), way = $('.way', A), trip = $('.trip', A); let P = null, len = 0, end = 0, small = false;
  const at = y => { let a = 0, b = len; for (let i = 0; i < 16; i++) { const m = (a + b) / 2; P.getPointAtLength(m).y < y ? a = m : b = m; } const q = P.getPointAtLength(a), n = P.getPointAtLength(Math.min(len, a + 4)), e = P.getPointAtLength(Math.max(0, a - 4)); return { x: q.x, y: q.y, a: Math.atan2(n.y - e.y, n.x - e.x) * 180 / Math.PI }; };
  const drive = () => { if (!P) return; const q = at(Math.min(end, Math.max(30, innerHeight * .6 - M.getBoundingClientRect().top))); trip.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${(q.a - 90).toFixed(1)}) scale(${small ? .78 : 1})`); };
  const build = () => { const W = M.clientWidth, H = M.offsetHeight, o = M.getBoundingClientRect(); small = W <= 760; A.setAttribute('width', W); A.setAttribute('height', H); A.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const amp = small ? W * .1 : Math.min(34, W * .03), n = Math.max(3, Math.round(H / 300)), pts = [[W / 2, -20]]; for (let i = 1; i < n; i++) pts.push([W / 2 + (i % 2 ? amp : -amp), H * i / n]); pts[pts.length - 1][0] = W / 2; const last = H - 130; if (pts.at(-1)[1] > last - 90) pts.pop(); pts.push([W / 2, last]);
    let d = `M${pts[0]}`; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], m = (a[1] + b[1]) / 2; d += `C${a[0]} ${m} ${b[0]} ${m} ${b}`; }
    const w = small ? 64 : 86; way.innerHTML = `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w + 14}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#3d434f" stroke-width="${w}" stroke-linecap="round"/><path class="ln" d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="26 26"/>`; P = $('.ln', way); len = P.getTotalLength();
    const k = small ? .72 : .8; $('.shopend', A).setAttribute('transform', `translate(${W / 2 - 170 * k} ${H - 40 - 470 * k}) scale(${k})`); end = H - 40 - 230 * k - 100 * k - 46;
    const keep = $$('.mid,.board2', M).map(e => { const b = e.getBoundingClientRect(); return [b.left - o.left, b.top - o.top, b.width, b.height]; }); let s = 7, out = ''; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, put = [];
    for (let i = 0; i < W * H / 9000; i++) { const t = rnd(), z = (small ? 38 : 50) + rnd() * 26, x = rnd() * (W + 60) - 30, y = 30 + rnd() * (H - 60), g = z * .62; if (keep.some(b => x > b[0] - g - 12 && x < b[0] + b[2] + g + 12 && y > b[1] - g - 8 && y < b[1] + b[3] + g + 8) || Math.abs(at(y).x - x) < w / 2 + g + 22 || (y > H - 480 * k && Math.abs(W / 2 - x) < 170 * k + g + 10) || put.some(q => Math.hypot(q[0] - x, q[1] - y) < q[2] + g)) continue; put.push([x, y, g]); out += `<use href="#${t > .94 ? 'cow' : t > .66 ? 'palm' : 'tree'}" x="${(x - z / 2).toFixed(0)}" y="${(y - z / 2).toFixed(0)}" width="${z.toFixed(0)}" height="${z.toFixed(0)}"/>`; }
    $('.deco', A).innerHTML = out; drive(); };
  let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; drive(); }); }, { passive: true }); new ResizeObserver(build).observe(M); } }

// article progress: the rickshaw drives as you read
{ const r = $('main>.ride'); if (r) { const f = () => { const a = $('.read article').getBoundingClientRect(); r.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * .5 - a.top) / a.height)).toFixed(4)); }; addEventListener('scroll', () => requestAnimationFrame(f), { passive: true }); f(); } }

// no internet: our own page appears instead of the browser's (src/sw.js). A number left there is sent on the next visit with internet.
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(console.warn));
{ const K = 'un-call', read = () => { try { return JSON.parse(localStorage.getItem(K)); } catch { return null; } };
  const send = async () => { const v = read(); if (!v) return; localStorage.removeItem(K); if (!/^\d{10}$/.test(v.phone) || Date.now() - v.at > 30 * 864e5) return;
    try { const r = await db('contact_enquiries', 'POST', { name: 'Call me back', phone: v.phone, service: 'No internet page' }); if (!r.ok) throw new Error(r.status); const t = document.createElement('p'); t.className = 'gotnum'; t.setAttribute('role', 'status'); document.body.append(t); t.textContent = 'We got your number. We will call you.'; setTimeout(() => t.remove(), 9000); }
    catch (x) { console.error('Saved number:', x); if (!read()) localStorage.setItem(K, JSON.stringify(v)); } };
  if (!$('#vcard')) { send(); addEventListener('online', send); } }

// a sample card on the pages for shops, doctors and property agents
$$('[data-face]').forEach(x => x.append(FACE.build({ ...JSON.parse(x.dataset.face), sample: true })));

// contact form: saves straight into the same enquiries table as before
{ const f = $('#contact-form'); if (f) f.addEventListener('submit', async e => { e.preventDefault(); const n = $('.note', f), b = $('.btn', f), v = Object.fromEntries([...new FormData(f)].map(([k, x]) => [k, String(x).trim()]));
  const say = (t, ok) => { n.textContent = t; n.classList.toggle('ok', !!ok); }, bad = (k, t) => { say(t); f.elements[k].focus(); }; say('');
  if (!/^[\p{L}\p{M}\s.'’-]+$/u.test(v.name)) return bad('name', 'Please enter a valid name using letters only.');
  if (!/^\d{10}$/.test(v.phone)) return bad('phone', 'Phone number must contain exactly 10 digits.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return bad('email', 'Please enter a valid email address.');
  if (!v.service) return bad('service', 'Please select a service.');
  if (v.company_site) return say('Your enquiry has been submitted successfully.', true);
  b.disabled = true; b.textContent = 'Sending...';
  try { const r = await db('contact_enquiries', 'POST', { name: v.name, phone: v.phone, email: v.email.toLowerCase(), service: v.service, message: v.message || null }); if (!r.ok) throw new Error(r.status); say('Your enquiry has been submitted successfully.', true); f.reset(); }
  catch (x) { console.error('Contact form:', x); say('Unable to submit your enquiry. Please try again, or call or WhatsApp us on +91-9112151399.'); }
  b.disabled = false; b.textContent = 'Send Enquiry'; }); }

// digital business card, /qr/<id>
{ const V = $('#vcard'); if (V) (async () => { const id = location.pathname.split('/').filter(Boolean)[1], h = $('h1', V), body = $('.vbody', V), ava = $('.ava', V);
  const el = (t, p = {}, ...c) => { const x = Object.assign(document.createElement(t), p); x.append(...c); return x; };
  const stop = (t, p, links) => { ava.textContent = '!'; h.textContent = t; document.title = t; body.append(el('p', { textContent: p }), el('div', { className: 'act', style: 'justify-content:center' }, ...links.map(([a, b]) => el('a', { className: 'btn', href: b, textContent: a })))); };
  let c; try { const r = await db('rpc/open_card', 'POST', { card_id: id || '' }); if (!r.ok && r.status !== 400) throw new Error(r.status); c = r.ok ? await r.json() : null; } catch (x) { console.error(x); return stop('Card could not load', 'Please check your connection and try again.', [['Try again', location.href]]); }
  if (!c) return stop('Card not found', 'Please check the link or scan the QR code again.', [['Back to Home', '/']]);
  if (!c.is_active) return stop('This QR Code Has Expired', `A newer QR code has been generated for ${c.business_name}. Please ask them for the updated one.`, [['Generate a New QR Code', '/qr-generator'], ['Back to Home', '/']]);
  const name = c.contact_name || c.business_name, q = s => s.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([;,])/g, '\\$1');
  const { call, mail, web: site } = FACE.links(c), face = FACE.build(c, { live: true, save: () => { const a = el('a', { download: `${name}.vcf`, href: URL.createObjectURL(new Blob([['BEGIN:VCARD', 'VERSION:3.0', `FN:${q(name)}`, `ORG:${q(c.business_name)}`, call && `TEL;TYPE=CELL:${q(call)}`, mail && `EMAIL:${q(mail)}`, site && `URL:${q(site)}`, 'NOTE:Created via Unicorn Nexus 360', 'END:VCARD'].filter(Boolean).join('\r\n')], { type: 'text/vcard;charset=utf-8' })) }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); } });
  document.title = c.business_name; V.className = `vcard vlive v-${face.classList[1].slice(4)}`; V.replaceChildren(face);
})(); }

// QR generator: same table, same Google sign-in, up to 10 cards per account. The database checks the limit and who owns each card.
// Google returns people straight to this page, so its screen names our website and not the database. If that ever fails, the next try goes through the database.
{ const S = $('.story'); if (S && !still) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { S.classList.add('go'); o.disconnect(); } }, { threshold: .4 }).observe(S); }
{ const Q = $('#qr'); if (Q && !window.supabase) { document.documentElement.classList.remove('back'); $('.note', Q).textContent = 'This page did not load fully. Please check your connection and open it again.'; }
  if (Q && window.supabase && DB.url) { const GOOGLE = '__GOOGLE_ID__', back = new URLSearchParams(location.hash.slice(1)), kept = JSON.parse(sessionStorage.getItem('un-google') || 'null'), token = kept && back.get('state') === kept.state && back.get('id_token'); let direct = !!GOOGLE;
  sessionStorage.removeItem('un-google'); if (back.has('id_token') || (kept && back.has('error'))) history.replaceState(null, '', location.pathname);
  const google = async () => { const rnd = () => Array.from(crypto.getRandomValues(new Uint8Array(24)), b => b.toString(16).padStart(2, '0')).join(''), state = rnd(), nonce = rnd(), hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(nonce))), b => b.toString(16).padStart(2, '0')).join(''); sessionStorage.setItem('un-google', JSON.stringify({ state, nonce })); location.href = `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({ client_id: GOOGLE, redirect_uri: `${location.origin}/qr-generator`, response_type: 'id_token', scope: 'openid email profile', prompt: 'select_account', state, nonce: hash })}`; };
  const sb = window.supabase.createClient(DB.url, DB.key), F = $('#qr-form'), ask = $('.sure'), MAX = 10, K = ['business_name', 'website_url', 'contact_name', 'phone', 'card_email', 'description', 'instagram', 'facebook', 'linkedin', 'youtube', 'location'], cv = $('canvas', Q); let user = null, cards = [], card = null, returning = !!token;
  const OOPS = 'Something went wrong. Please check your connection and try again.', table = () => sb.from('qr_cards'), err = t => $$('.note').forEach(n => n.textContent = t || ''), said = t => $$('.said').forEach(n => n.textContent = t || '');
  const view = v => { document.documentElement.classList.remove('back'); for (const x of ['out', 'first', 'list', 'card', 'form']) $(`[data-view=${x}]`).hidden = x !== v; const intro = v === 'out' || v === 'first'; Q.hidden = !intro && v !== 'card'; $('.story').hidden = $('.how').hidden = !intro; $$('.asked').forEach(x => x.hidden = !intro); $('.qrbox').hidden = v !== 'card'; };
  const draw = async (cv, c) => { await window.QRCode.toCanvas(cv, `${location.origin}/qr/${c.id}`, { width: 512, margin: 2, errorCorrectionLevel: 'H', color: { dark: '#050505', light: '#ffffff' } }); const im = new Image(); im.src = '/logo-black.png'; try { await im.decode(); } catch { return; } const x = cv.getContext('2d'), w = cv.width * .2, h = w * im.height / im.width; x.fillStyle = '#fff'; x.fillRect((cv.width - w) / 2 - 8, (cv.height - h) / 2 - 8, w + 16, h + 16); x.drawImage(im, (cv.width - w) / 2, (cv.height - h) / 2, w, h); };
  const pick = c => { card = c; $$('.cn').forEach(n => n.textContent = c?.business_name || ''); };
  // the preview and the five small pictures show the real card with what has been typed so far
  const peek = () => { const v = k => F.elements[k].value.trim(), c = { ...Object.fromEntries(K.map(k => [k, v(k)])), business_name: v('business_name') || 'Your Business', email: v('card_email'), phone: CARD.good('phone', v('phone')), sample: !v('phone') }; $('.pv-in').replaceChildren(FACE.build({ ...c, design: F.elements.design.value })); $$('.pick label>i').forEach(i => i.replaceChildren(FACE.build({ business_name: c.business_name, sample: true, design: i.dataset.k }))); };
  { const phone = matchMedia('(max-width:760px)'), put = () => $(phone.matches ? '.pv-slot' : '.fl').append($('.pv')); put(); phone.addEventListener('change', put); const fit = new ResizeObserver(es => es.forEach(e => e.target.style.setProperty('--s', e.contentRect.width / 340))); $$('.pick label>i').forEach(i => fit.observe(i)); F.addEventListener('change', e => { if (e.target.name === 'design') peek(); }); }
  // the line under each box: a red message, or green when it is right, with a link to try it
  const LINKS = ['website_url', 'instagram', 'facebook', 'linkedin', 'youtube', 'location'], tell = (k, t, bad) => { const p = $(`#e-${k}`), i = F.elements[k]; p.textContent = t || ''; p.className = `fe${bad ? ' bad' : ''}`; i.toggleAttribute('aria-invalid', !!bad); if (bad) i.setAttribute('aria-invalid', 'true'); };
  const judge = (k, must) => { const i = F.elements[k], c = CARD.check(k, i.value); if (!i.value.trim() && !must) { tell(k); return c; } tell(k, c.e || (c.v ? 'Looks right.' : ''), !!c.e); if (c.v && LINKS.includes(k)) $(`#e-${k}`).append(' ', Object.assign(document.createElement('a'), { textContent: 'Test this link', href: c.v, target: '_blank', rel: 'noopener noreferrer' })); return c; };
  const strict = i => { const was = i.value; let now = was, t = ''; if (i.name === 'phone') { now = CARD.tel(was).slice(0, 10); if (/[^\d\s+()-]/.test(was)) t = 'Only numbers are allowed here.'; } if (i.name === 'contact_name') { now = was.replace(/[^\p{L}\p{M}\s.'’-]/gu, ''); if (now !== was) t = 'Only letters are allowed here.'; } if (now !== was) { const at = Math.max(0, i.selectionStart - (was.length - now.length)); i.value = now; i.setSelectionRange(at, at); } return t; };
  const typed = e => { const i = e.target; if (!K.includes(i.name)) return; const t = e.isComposing ? '' : strict(i); if (t) tell(i.name, t, true); else if (i.getAttribute('aria-invalid') || CARD.check(i.name, i.value).v) judge(i.name); else tell(i.name); err(); peek(); };
  F.addEventListener('input', typed); F.addEventListener('compositionend', typed); F.addEventListener('focusout', e => { if (K.includes(e.target.name)) judge(e.target.name); });
  // People fill in their card first and sign in only to save it. The card waits in this tab while Google opens.
  const DRAFT = 'un-card', keep = v => { try { v ? sessionStorage.setItem(DRAFT, JSON.stringify(v)) : sessionStorage.removeItem(DRAFT); } catch (x) { console.warn(x); } }, waiting = () => { try { const v = JSON.parse(sessionStorage.getItem(DRAFT)); keep(null); return v; } catch { return null; } };
  const form = (c, v = c) => { pick(c); err(); said(); $('[data-view=form] .who').hidden = !user; $('.ft').textContent = c ? 'Edit Your Digital Business Card.' : 'Create Your Digital Business Card.'; $('.fs').textContent = c ? 'Update your information. Your existing QR code will remain unchanged.' : 'Fill in the details. You get one permanent QR code for this card.'; $('.btn', F).textContent = c ? 'Save Changes' : 'Generate My QR Code'; $('.later').hidden = !!user; $('[data-do=list]', F).textContent = user ? 'Back to My Cards' : 'Go Back'; $('[data-do=ask]').hidden = !c; K.forEach(k => { F.elements[k].value = v?.[k] || ''; tell(k); }); F.elements.design.value = FACE.LIST.some(x => x[0] === v?.design) ? v.design : FACE.LIST[0][0]; F.elements.phone.value = CARD.tel(v?.phone || '').slice(0, 10); if (!v?.card_email && user) F.elements.card_email.value = user.email; $('.extra').open = ['website_url', 'description', 'instagram', 'facebook', 'linkedin', 'youtube', 'location'].some(k => v?.[k]); peek(); view('form'); scrollTo(0, 0); };
  const show = async c => { pick(c); err(); $('[data-view-link]').href = `/qr/${c.id}`; view('card'); scrollTo(0, 0); await draw(cv, c); };
  const list = t => { if (!user) { err(); return view('out'); } pick(null); err(); said(t); const el = (tag, p, ...c) => { const x = Object.assign(document.createElement(tag), p); x.append(...c); return x; }, b = (text, go, cls, name) => el('button', { type: 'button', className: `btn small ${cls}`, textContent: text, onclick: go, ariaLabel: `${text}: ${name}` });
    if (cards.length) { $('.used').textContent = cards.length < MAX ? `${cards.length} of ${MAX} cards used.` : `You have used all ${MAX} cards. Delete one to make a new one.`;
      $('.mine').replaceChildren(...cards.map(c => { const q = el('canvas', { width: 512, height: 512 }); q.setAttribute('aria-hidden', 'true'); draw(q, c).catch(console.error); return el('li', {}, el('div', { className: 'wood' }, q), el('div', {}, el('b', { textContent: c.business_name }), ...[c.contact_name, c.phone].filter(Boolean).map(t => el('span', { textContent: t })), el('div', { className: 'do' }, b('Show QR Code', () => show(c), '', c.business_name), b('Edit', () => form(c), 'alt', c.business_name)))); }), ...(cards.length < MAX ? [el('li', { className: 'plus' }, el('button', { type: 'button', onclick: () => form(null) }, el('i', { textContent: '+', ariaHidden: 'true' }), 'Create Another Card'))] : [])); }
    view(cards.length ? 'list' : 'first'); scrollTo(0, 0); };
  // A card with no owner yet, brought over from the old website, goes to the Google account with its email.
  const load = async me => { const r = await table().select('*').eq('is_active', true).order('created_at'); if (r.error) throw r.error; if (r.data.some(c => !c.user_id)) { const claim = await table().update({ user_id: me.id }).is('user_id', null).eq('email', me.email); if (claim.error) throw claim.error; } return r.data; };
  const add = async (v, me) => { const r = await table().insert([{ ...v, user_id: me.id, email: me.email, is_active: true }]).select('*').single(); if (r.error) throw r.error; if (user !== me) return; cards.push(r.data); await show(r.data); };
  const why = x => { console.error(x); return /limit reached/.test(x.message) ? `You have used all ${MAX} cards. Delete one to make a new one.` : /card detail/.test(x.message) ? 'Some details are not correct. Please check every box.' : OOPS; };
  const start = async s => { const open = !user && !$('[data-view=form]').hidden; if (!s?.user) { if (open) return; user = null; cards = []; pick(null); if (ask.open) ask.close(); const v = waiting(); return v ? form(null, v) : view('out'); } if (user?.id === s.user.id) return; const me = user = { id: s.user.id, email: (s.user.email || '').trim().toLowerCase() }; if (ask.open) ask.close(); $$('.mail').forEach(m => m.textContent = me.email); try { const c = await load(me); if (user !== me) return; cards = c; const v = waiting(); if (v) try { await add(v, me); } catch (x) { form(null, v); err(why(x)); } else if (open) { $('[data-view=form] .who').hidden = false; $('.later').hidden = true; $('[data-do=list]', F).textContent = 'Back to My Cards'; } else list(); } catch (x) { console.error(x); if (user === me) { user = null; view('out'); err(OOPS); } } };
  sb.auth.onAuthStateChange((_, s) => setTimeout(() => returning || start(s), 0));
  if (token) { const b = $('[data-do=in]'), t = b.textContent; b.disabled = true; b.textContent = 'Signing in...'; (async () => { let bad = null; try { bad = (await sb.auth.signInWithIdToken({ provider: 'google', token, nonce: kept.nonce })).error; } catch (x) { bad = x; } returning = false; b.disabled = false; b.textContent = t; await start((await sb.auth.getSession()).data.session); if (bad) { console.error(bad); direct = false; err('Unable to sign in with Google. Please try again.'); } })(); }
  const enter = async () => { err(); if (direct) try { return await google(); } catch (x) { console.error(x); direct = false; } const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${location.origin}/qr-generator`, queryParams: { prompt: 'select_account' } } }); if (error) err('Unable to sign in with Google. Please try again.'); };
  const acts = { in: () => { keep(null); return enter(); }, switch: () => { keep(null); return enter(); }, out: async () => { err(); const { error } = await sb.auth.signOut({ scope: 'local' }); if (error) { console.error(error); err(OOPS); } }, list: () => list(), new: () => form(null), edit: () => form(card), ask: () => { err(); ask.showModal(); }, keep: () => ask.close(),
    del: async b => { const c = card; b.disabled = true; err(); try { const r = await table().delete().eq('id', c.id).select('id'); if (r.error) throw r.error; cards = cards.filter(x => x.id !== c.id); ask.close(); list(`${c.business_name} was deleted.`); } catch (x) { console.error(x); err(OOPS); } finally { b.disabled = false; } },
    save: () => Object.assign(document.createElement('a'), { download: `${card.business_name || 'qr-code'}.png`, href: cv.toDataURL('image/png') }).click() };
  document.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b) acts[b.dataset.do](b); });
  F.addEventListener('submit', async e => { e.preventDefault(); const b = $('.btn', F), t = b.textContent, c = card, me = user; if (b.disabled) return; err(); strict(F.elements.phone); strict(F.elements.contact_name);
    const v = {}, wrong = K.filter(k => { const x = judge(k, true); v[k] = x.v ?? null; return x.e; }), stop = k => { const i = F.elements[k]; if (i.closest('.extra')) $('.extra').open = true; i.focus(); err('Please correct the boxes marked in red.'); }; if (wrong.length) return stop(wrong[0]);
    b.disabled = true; b.textContent = v.website_url ? 'Checking...' : 'Saving...'; if (v.website_url && !await CARD.exists(v.website_url)) { b.disabled = false; b.textContent = t; tell('website_url', 'We could not find this website. Check the spelling, or leave this empty.', true); return stop('website_url'); } b.textContent = 'Saving...';
    v.design = F.elements.design.value;
    try { if (!me) { b.textContent = 'Opening Google...'; keep(v); await enter(); setTimeout(() => { b.disabled = false; b.textContent = t; }, 4000); return; } if (!c) return await add(v, me); const r = await table().update(v).eq('id', c.id).select('*').single(); if (r.error) throw r.error; if (user !== me) return; cards = cards.map(x => x.id === c.id ? r.data : x); list('Saved. The QR code stays the same.'); }
    catch (x) { err(why(x)); } finally { b.disabled = false; if (b.textContent === 'Saving...') b.textContent = t; } }); } }
