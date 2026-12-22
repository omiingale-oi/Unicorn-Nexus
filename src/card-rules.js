// What each box of a QR card accepts. Used by the form while typing, and by the scanned card to hide a detail that leads nowhere.
// The database repeats these checks (supabase/card-rules.sql). check(box, text) gives { v: tidy value } or { e: message }.
const CARD = (() => {
  const JUNK = /^(none|no|na|n\/a|n\.a\.?|nil|null|nothing|not available|undefined|test|testing|abc|abcd|xyz|asdf|qwerty|website|link)$/i, letters = s => (s.match(/\p{L}/gu) || []).length;
  const link = s => { if (/\s/.test(s) || (/^[a-z][a-z0-9+.-]*:/i.test(s) && !/^https?:\/\//i.test(s) && !/^[^:]+\.[a-z]+:\d+/i.test(s))) return null; try { const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`); return u.username || u.password || u.hostname.length > 253 || !/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/.test(u.hostname) ? null : u; } catch { return null; } };
  const bare = u => u.hostname.replace(/^(www|m|web|in)\./, ''), tidy = u => u.href.replace(/^http:/, 'https:');
  const social = (name, hosts, handle, home) => s => { const no = { e: `Type your ${name} name or paste its link, or leave this empty.` }, u = link(s), known = u && hosts.includes(bare(u)); if (known) return u.pathname.length > 1 ? { v: tidy(u) } : no; if (/[/:]/.test(s)) return { e: `This is not a ${name} link. Paste the ${name} link, or leave this empty.` }; const h = s.replace(/^@/, ''); return handle.test(h) && /[a-z0-9]/i.test(h) && !JUNK.test(h) ? { v: home + h } : no; };
  const text = (min, e) => s => letters(s) < min || JUNK.test(s) ? { e } : { v: s.replace(/\s+/g, ' ') };
  const box = {
    business_name: text(2, 'Type your real business name.'),
    contact_name: s => /\p{N}/u.test(s) ? { e: 'Only letters are allowed in a name.' } : text(2, 'Type the name of a person.')(s),
    phone: s => { const d = tel(s); return d.length !== 10 ? { e: `Enter 10 digits. You have typed ${d.length}.` } : /^[6-9]/.test(d) && !/^(\d)\1{9}$/.test(d) ? { v: `+91 ${d.slice(0, 5)} ${d.slice(5)}` } : { e: 'This is not a correct mobile number.' }; },
    card_email: s => /^[^\s@,;:<>()"]+@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(s) && !/\.\.|^\.|\.@/.test(s) ? { v: s } : { e: 'Type a full email, like name@example.com.' },
    website_url: s => { const u = link(s); return u && !JUNK.test(s) ? { v: u.href.replace(/^(https?:\/\/[^/]+)\/$/, '$1') } : { e: 'This is not a website. Type it like yourbusiness.com, or leave this empty.' }; },
    description: s => letters(s) < 3 || JUNK.test(s) ? { e: 'Write a few words about your business, or leave this empty.' } : { v: s },
    instagram: social('Instagram', ['instagram.com'], /^[a-z0-9._]{2,30}$/i, 'https://instagram.com/'),
    facebook: social('Facebook', ['facebook.com', 'fb.com', 'fb.me'], /^[a-z0-9.]{5,50}$/i, 'https://facebook.com/'),
    linkedin: social('LinkedIn', ['linkedin.com', 'lnkd.in'], /^[a-z0-9-]{3,100}$/i, 'https://linkedin.com/in/'),
    youtube: social('YouTube', ['youtube.com', 'youtu.be'], /^[a-z0-9._-]{3,30}$/i, 'https://youtube.com/@'),
    location: s => { const u = link(s), h = u && u.hostname.replace(/^www\./, ''); return u && u.href.length > u.origin.length + 1 && (['maps.app.goo.gl', 'g.page', 'share.google'].includes(h) || (/^(goo\.gl|google\.(com|[a-z]{2}|com?\.[a-z]{2}))$/.test(h) && u.pathname.startsWith('/maps')) || /^maps\.google\.(com|[a-z]{2}|com?\.[a-z]{2})$/.test(h)) ? { v: tidy(u) } : { e: 'Paste a Google Maps link, or leave this empty.' }; },
  };
  const tel = s => { let d = s.replace(/\D/g, ''); if (d.length > 10) d = d.replace(/^0*(91)?0*(?=\d{10}$)/, ''); return d; };
  const NEED = { business_name: 'Business name is required.', contact_name: 'Contact name is required.', phone: 'Phone number is required.', card_email: 'Email is required.' };
  const check = (k, s) => { s = (s || '').trim(); return s ? box[k](s) : NEED[k] ? { e: NEED[k] } : { v: null }; };
  // Asks Google's public address book whether the website name exists. No answer in time counts as yes, so slow internet never blocks anyone.
  const exists = async href => { const host = new URL(href).hostname, ask = async (n, t) => { const r = await (await fetch(`https://dns.google/resolve?name=${encodeURIComponent(n)}&type=${t}`, { signal: AbortSignal.timeout(5000), referrerPolicy: 'no-referrer' })).json(); if (r.Status !== 0 && r.Status !== 3) throw new Error(`dns ${r.Status}`); return (r.Answer || []).some(a => a.type === 1 || a.type === 28); }; try { return (await Promise.all([ask(host, 'A'), ask(host, 'AAAA'), ask(`www.${host}`, 'A')])).some(Boolean); } catch (x) { console.warn(x); return true; } };
  return { check, tel, exists, good: (k, s) => check(k, s).v || '' };
})();
