// Page shell: head tags, header, footer. Every page goes through page().
import { services as S, waIcon, T } from './home-content.mjs';
export const SITE = 'https://www.unicornnexus360.com';
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const CITIES = [['Pune', 'pune'], ['Navi Mumbai', 'navi-mumbai'], ['Goa', 'goa'], ['Nashik', 'nashik']];
export const POLITICAL = '/services/social-media-management/political-branding-reels';
const cityPrefix = { GMB: 'gmb-service-in-', 'Digital Marketing': 'digital-marketing-services-in-', 'Website Development': 'website-development-company-in-' };
export const cityLinks = name => cityPrefix[name] ? CITIES.map(([n, s]) => [n, `/services/${cityPrefix[name]}${s}`, `${name} ${n}`]) : [];

const menuItem = s => { const c = cityLinks(s.t);
  return `<div><a href="${s.h}">${s.t}</a>${c.length ? `<p>${c.map(x => `<a href="${x[1]}" aria-label="${x[2]}">${x[0]}</a>`).join('')}</p>` : s.t.startsWith('Social') ? `<p><a href="${POLITICAL}">Political Branding &amp; Reels</a></p>` : ''}</div>`; };
const menu = S.map(menuItem).join('');
const nav = (path, home) => { const a = (h, t) => `<a href="${h}"${path === h || (h !== '/' && path.startsWith(h + '/')) ? ' aria-current="page"' : ''}>${t}</a>`;
  return `${home ? a('/', 'Home') : ''}${a('/about', 'About')}<div class="has">${a('/services', 'Services')}<div class="drop">${menu}</div></div>${a('/gallery', 'Gallery')}${a('/knowledge-hub', 'Knowledge Hub')}${a('/qr-generator', 'QR Generator')}`; };

const logo = '<img src="/logo-black.webp" width="560" height="209" alt="Unicorn Nexus 360">';
// phones and tablets: a panel that slides in from the right
const side = path => { const cur = h => path === h || (h !== '/' && path.startsWith(h + '/')) ? ' aria-current="page"' : '', a = (h, t) => `<a href="${h}"${cur(h)}>${t}</a>`;
  return `<dialog class="side" id="menu" aria-label="Menu"><div class="s-top"><a class="logo" href="/">${logo}</a><button type="button" class="s-x" aria-label="Close menu"><i></i><i></i></button></div>
<nav aria-label="Mobile">${a('/', 'Home')}${a('/about', 'About')}<details><summary${cur('/services') && ' class="cur"'}>Services</summary><div class="s-sub"><a href="/services"${path === '/services' ? ' aria-current="page"' : ''}>All Services</a>${menu}</div></details>${a('/gallery', 'Gallery')}${a('/knowledge-hub', 'Knowledge Hub')}${a('/qr-generator', 'QR Generator')}</nav>
<div class="s-end"><a class="btn" href="/contact">Contact</a><a class="btn s-wa" href="https://wa.me/919112151399" target="_blank" rel="noopener">WhatsApp</a></div></dialog>`; };

const header = path => `<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="logo" href="/">${logo}</a>
<nav class="nav" aria-label="Main">${nav(path, true)}<a class="btn small" href="/contact">Contact</a></nav>
<button type="button" class="burger" aria-haspopup="dialog" aria-controls="menu">Menu<span><i></i><i></i></span></button>${side(path)}</header>`;

const hello = encodeURIComponent('Hello Unicorn Nexus, I would like to know more about your services.');
const footer = `<footer class="foot band"><div class="fgrid"><div><img src="/logo.webp" width="560" height="209" alt="Unicorn Nexus 360" loading="lazy"><p>${T.foot}</p><p class="ofadr">Unicorn Nexus 360<br>Panhalgad, Sector-12, Bhosari MIDC,<br>Pune - 411026, Maharashtra, India</p></div>
<nav aria-label="Quick links"><b>Quick Links</b><a href="/">Home</a><a href="/about">About</a><a href="/services">Services</a><a href="/gallery">Gallery</a><a href="/knowledge-hub">Knowledge Hub</a><a href="/qr-generator">QR Generator</a><a href="/contact">Contact</a><b>Free Digital Card</b><a href="/digital-visiting-card-for-shops">For Shops</a><a href="/digital-visiting-card-for-doctors">For Doctors</a><a href="/digital-visiting-card-for-real-estate-agents">For Property Agents</a></nav>
<nav aria-label="Services"><b>Services</b>${S.map(s => `<a href="${s.h}">${s.t}</a>`).join('')}<a href="${POLITICAL}">Political Branding &amp; Reels</a></nav>
<nav aria-label="Contact"><b>Contact</b><a href="tel:+919112151399">+91-9112151399</a><a href="/contact#contact-form">Send an enquiry</a><a href="https://wa.me/919112151399">WhatsApp</a><b>Follow Us</b><a href="https://www.instagram.com/unicornnexus360">Instagram</a><a href="https://www.facebook.com/people/UnicornNexus360/61583591212451/">Facebook</a><a href="https://www.linkedin.com/company/unicorn-nexus-360/">LinkedIn</a></nav></div>
<p class="copy">© ${new Date().getFullYear()} Unicorn Nexus 360. All Rights Reserved. <a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms and Conditions</a></p></footer>
<a class="wa" href="https://wa.me/919112151399?text=${hello}" target="_blank" rel="noopener" aria-label="Chat with Unicorn Nexus on WhatsApp">${waIcon}</a>`;

const org = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Unicorn Nexus 360', url: SITE, logo: `${SITE}/logo.png`, telephone: '+91 91121 51399',
    address: { '@type': 'PostalAddress', streetAddress: 'Panhalgad, Sector-12, Bhosari MIDC', addressLocality: 'Pune', addressRegion: 'Maharashtra', postalCode: '411026', addressCountry: 'IN' },
    sameAs: ['https://www.instagram.com/unicornnexus360', 'https://www.facebook.com/people/UnicornNexus360/61583591212451/', 'https://www.linkedin.com/company/unicorn-nexus-360/'], areaServed: { '@type': 'Country', name: 'India' } },
  { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: 'Unicorn Nexus 360', publisher: { '@id': `${SITE}/#organization` }, inLanguage: 'en' }] };
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
export const crumbs = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })) });

// assets is filled in by build.mjs: { css, js } with fingerprinted file names
export const page = ({ path, title, desc, body, keywords, og = 'home', ogTitle = title, ogDesc = desc, type = 'website', schema = [], scripts = [], noindex, cls = '', chat }, assets) => {
  const full = /unicorn nexus/i.test(title) ? title : `${title} | Unicorn Nexus`, url = SITE + (path === '/' ? '/' : path), img = `${SITE}/og/${og}.jpg`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">${keywords ? `<meta name="keywords" content="${esc(keywords.join(', '))}">` : ''}${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}${path === '/' ? '<meta name="google-site-verification" content="TcoKitACyGM-oAtsjyFk5DTzDumvtn9gT40znS5cM_Q">' : ''}
<meta property="og:title" content="${esc(ogTitle)}"><meta property="og:description" content="${esc(ogDesc)}"><meta property="og:url" content="${url}"><meta property="og:site_name" content="Unicorn Nexus 360"><meta property="og:type" content="${type}"><meta property="og:image" content="${img}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(ogTitle)}"><meta name="twitter:description" content="${esc(ogDesc)}"><meta name="twitter:image" content="${img}">
<meta name="theme-color" content="#2b1440"><link rel="icon" href="/favicon.ico"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400..800&display=swap"><link rel="stylesheet" href="${assets.css}">
${[org, ...schema].map(ld).join('')}</head><body${cls ? ` class="${cls}"` : ''}>${header(path)}<main id="main">${body}</main>${chat ? footer.replace(hello, encodeURIComponent(chat)) : footer}${scripts.map(s => `<script src="${s}" defer></script>`).join('')}<script src="${assets.js}" defer></script><script src="${assets.sound}" defer></script></body></html>`;
};
