// The five designs of a digital card. The scanned card, the preview in the form and the small pictures in the picker all use this.
// The keys are saved in the database (supabase/card-designs.sql). Cards without a design show the first one.
const FACE = (() => {
  const LIST = [['clean', 'Clinic & Office'], ['pro', 'Advocate & Agent'], ['shop', 'Shop & Salon'], ['call', 'Service & Gym'], ['studio', 'Artist & Studio']];
  const el = (t, p = {}, ...c) => { const x = Object.assign(document.createElement(t), p); x.append(...c.filter(Boolean)); return x; };
  const svg = s => { const t = document.createElement('template'); t.innerHTML = s; return t.content.firstChild; };
  const D = {
    call: 'M6.500 3.500h3l1.500 4-2 1.500a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2 2A15 15 0 0 1 4.500 5.500a2 2 0 0 1 2-2z',
    chat: 'M4 20l1.300-4a8.200 8.200 0 1 1 3 3zM9.300 8c-.8 3.500 3.200 7.500 6.700 6.700l.4-1.700-2-1-1 .9a4.500 4.500 0 0 1-2.300-2.300l.9-1-1-2z',
    map: 'M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21zM12 7a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
    web: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17',
    mail: 'M3.500 5.500h17v13h-17zM4 6.500l8 6.500 8-6.500',
    instagram: 'M8 3.500h8A4.500 4.500 0 0 1 20.500 8v8a4.500 4.500 0 0 1-4.500 4.500H8A4.500 4.500 0 0 1 3.500 16V8A4.500 4.500 0 0 1 8 3.500zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7v.01',
    facebook: 'M14 21v-7.500h3l.5-3.500H14V8c0-1 .5-1.700 1.700-1.700h1.800V3.200C14 2.500 10.500 3.500 10.500 7.500V10h-3v3.500h3V21z',
    linkedin: 'M4 9.500v10.500M4 4.500v.01M9.500 20V9.500M9.500 14c0-6 10-6 10 0v6',
    youtube: 'M6 5.500h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3zM10 9v6l5-3z',
    save: 'M10 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 20.500c.5-4 3.300-6 7-6 1.500 0 2.800.3 4 1M18 14.500v6M15 17.500h6',
  };
  const icon = k => svg(`<svg class="cf-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${D[k]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const wave = (cls, y) => `<path class="${cls}" d="M0 ${y}q50-24 100 0t100 0t100 0t100 0V0H0z"/>`;
  const SCENE = {
    pro: '<svg class="cf-line" aria-hidden="true"><rect x="1%" y="1%" width="98%" height="98%" rx="10" pathLength="1"/></svg>',
    clean: `<svg class="cf-wave" viewBox="0 0 200 74" preserveAspectRatio="none" aria-hidden="true">${wave('cf-w2', 58)}${wave('cf-w1', 50)}</svg>`,
    shop: `<svg class="cf-awn" viewBox="0 0 200 58" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h200v18H0z" fill="#8a4b22"/>${many(5, i => `<path d="M${i * 40} 14h40v28a20 14 0 0 1-40 0z" fill="${i % 2 ? '#fff' : '#d42a30'}"/>`)}</svg>`,
    call: `<svg class="cf-rays" viewBox="-100 -100 200 200" aria-hidden="true">${many(12, i => `<path d="M0 0L-13-100H13z" transform="rotate(${i * 30})"/>`)}</svg>`,
    studio: '<svg class="cf-lens" viewBox="0 0 200 150" aria-hidden="true"><circle cx="100" cy="75" r="60" fill="#2b1440"/><path class="cf-open" d="M100 27l41.500 24v48L100 123 58.500 99V51z"/><circle cx="100" cy="75" r="60" fill="none" stroke="#fff" stroke-width="6"/></svg>',
  };
  const initials = n => { const w = n.trim().replace(/^((dr|adv|ca|mr|mrs|ms|prof|shri|smt)\.?\s+)+(?=\S)/i, '').split(/\s+/), f = s => Array.from(s)[0] || ''; return (w[1] ? f(w[0]) + f(w[1]) : Array.from(w[0]).slice(0, 2).join('')).toUpperCase(); };
  // Only details that lead somewhere. Older cards may hold a landline or a foreign number: it can still be called, but WhatsApp needs a mobile.
  const links = c => { const good = (k, v) => CARD.good(k, v), digits = (c.phone || '').replace(/\D/g, ''), mob = good('phone', c.phone).replace(/\D/g, ''), abroad = /^\s*\+(?!91)/.test(c.phone || ''), call = mob ? `+${mob}` : digits.length >= 7 && digits.length <= 15 ? c.phone : '', wa = mob || (abroad && call ? digits : '');
    return { call, wa, mail: good('card_email', c.email), web: good('website_url', c.website_url), map: good('location', c.location) || (/^https?:|^\W*$/i.test(c.location || '') || !good('description', c.location) ? '' : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.location)}`), instagram: good('instagram', c.instagram), facebook: good('facebook', c.facebook), linkedin: good('linkedin', c.linkedin), youtube: good('youtube', c.youtube) }; };
  // live = the scanned card, with working links. Otherwise it is only a picture of the card.
  const build = (c, { live, save } = {}) => {
    const key = SCENE[c.design] ? c.design : LIST[0][0], n = c.business_name.trim(), u = links(c), noPhone = c.sample && !live, about = CARD.good('description', c.description), who = (c.contact_name || '').trim();
    if (noPhone) u.call = u.wa = 'sample'; // a preview before a number is typed: shows the buttons, never a number that could be someone's
    let all = [['call', 'Call', u.call && `tel:${u.call}`], ['chat', 'WhatsApp', u.wa && `https://wa.me/${u.wa}`, 1], ['map', 'Map', u.map, 1], ['web', 'Website', u.web, 1], ['mail', 'Email', u.mail && `mailto:${u.mail}`], ['instagram', 'Instagram', u.instagram, 1], ['facebook', 'Facebook', u.facebook, 1], ['linkedin', 'LinkedIn', u.linkedin, 1], ['youtube', 'YouTube', u.youtube, 1]].filter(x => x[2]);
    const link = ([k, t, href, out], cls, text = t) => el(live ? 'a' : 'span', { className: `${cls} cf-${k}`, ...(live ? { href, ...(out ? { target: '_blank', rel: 'noopener noreferrer' } : {}) } : {}) }, el('i', {}, icon(k)), el('b', { textContent: text }));
    const take = (...ks) => { const got = all.filter(x => ks.includes(x[0])); all = all.filter(x => !ks.includes(x[0])); return got; }, wide = [];
    if (key === 'call') wide.push(...take('call', 'chat').map(x => link(x, 'cf-wide', x[0] === 'call' ? 'Call Now' : x[1])));
    if (key === 'clean') wide.push(...take('call', 'chat', 'map').map(x => link(x, 'cf-row', { call: 'Call Us', chat: 'Message on WhatsApp', map: 'Find Us on the Map' }[x[0]])));
    if (key === 'studio') { const w = all.find(x => x[0] === 'instagram') || all.find(x => x[0] === 'youtube') || all.find(x => x[0] === 'web'); if (w) wide.push(link(take(w[0])[0], 'cf-wide', 'See My Work')); }
    const text = (t, href) => el(live ? 'a' : 'span', { textContent: t, ...(live ? { href } : {}) });
    const info = [who && who.toLowerCase() !== n.toLowerCase() && el('b', { textContent: who }), u.call && text(noPhone ? '+91 XXXXX XXXXX' : c.phone, `tel:${u.call}`), u.mail && text(u.mail, `mailto:${u.mail}`)].filter(Boolean);
    return el('div', { className: `cf cfd-${key}${n.length > 34 ? ' cf-xl' : n.length > 18 ? ' cf-l' : ''}` },
      el('div', { className: 'cf-top' }, svg(SCENE[key]), el('p', { className: 'cf-ini', textContent: initials(n), ariaHidden: 'true' }), el('div', { className: 'cf-name' }, el(live ? 'h1' : 'strong', { textContent: n }), about && el('p', { textContent: about }))),
      el('div', { className: 'cf-body' }, wide.length && el('div', { className: 'cf-first' }, ...wide), all.length && el('div', { className: 'cf-acts' }, ...all.map(x => link(x, 'cf-tile'))), info.length && el('p', { className: 'cf-info' }, ...info),
        el(live ? 'button' : 'span', { className: 'cf-save', ...(live ? { type: 'button', onclick: save } : {}) }, icon('save'), 'Save Contact'), live && el('p', { className: 'cf-foot' }, el('a', { href: '/qr-generator', textContent: 'Make Your Free Card' }), el('a', { href: '/', textContent: 'Powered by Unicorn Nexus 360' }))),
      key === 'shop' && el('div', { className: 'cf-shut', ariaHidden: 'true' }));
  };
  return { LIST, build, links };
})();
