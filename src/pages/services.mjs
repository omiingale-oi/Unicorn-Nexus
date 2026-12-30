// Nine service pages and twelve city pages, all from data/services.ts and data/location-pages.ts.
import { services } from '../../data/services.ts';
import { locationPages } from '../../data/location-pages.ts';
import * as C from '../lib/home-content.mjs';
import * as P from '../lib/parts.mjs';
import { scene, person, crowd, bubble, heart, rep, r, red } from '../lib/scene.mjs';
import { fronts } from '../lib/street.mjs';
import { SITE, CITIES, POLITICAL, cityLinks, esc } from '../lib/layout.mjs';

// which switch on the street belongs to which page
const SWITCH = { 'google-business-profile-management': 0, 'google-virtual-tour-360': 1, 'google-map-services': 2, 'ai-marketing': 3, 'digital-marketing': 4, 'social-media-management': 5, 'website-development': 6, 'real-estate-marketing': 7, 'political-branding-reels': 8 };
const url = s => s.slug === 'political-branding-reels' ? POLITICAL : `/services/${s.slug}`;
const webp = f => f.replace(/\.(png|jpe?g)$/, '.webp'), ogName = f => f.split('/').pop().replace(/\.\w+$/, '');
const cityName = l => CITIES.find(c => c[1] === l)[0];

const rally = `<svg class="scene c4" style="--n:4" viewBox="300 60 660 590" preserveAspectRatio="xMidYMax slice" role="img" aria-label="A crowd outside a public office"><rect class="sky" x="-400" y="-400" width="2000" height="1100"/>${rep(20, i => `<circle cx="${(i * 173) % 1240}" cy="${(i * 97) % 250 + 40}" r="${1.6 + i % 3 * .7}" fill="#fff"/>`)}${rep(14, i => r(i * 90 - 20, 330 - (i * 61) % 110, 91, 260, '#3d6f96'))}<g transform="translate(392 -8) scale(1.17)">${fronts[6]}</g>${r(-400, 540, 2000, 60, '#d8cbe0')}${r(-400, 600, 2000, 200, '#5a4a68')}${[...crowd, [430, '#6fcdf0', '#8d5433', '#2b1440', 0], [780, '#fff', '#a9683f', '#2d4a8a', 1]].map(a => person(...a)).join('')}${bubble(452, 190, '#fff', heart(1.4, red))}${bubble(800, 210, '#f46fa0', heart(1.4, '#fff'))}${bubble(380, 400, '#2d6cdf', '<text y="8" font-size="24" text-anchor="middle" fill="#fff">+1</text>')}</svg>`;

const template = ({ d, s, k, path, trail, art, cls, name, area, more = [], city }) => {
  const cities = cityLinks(k < 8 ? C.services[k].t : ''), faqs = d.faq.items;
  return { path, title: d.metaTitle, desc: d.metaDescription, keywords: d.metaKeywords, og: ogName(s.overview.image),
    schema: [{ '@context': 'https://schema.org', '@type': 'Service', serviceType: name, name: d.hero.title, description: d.metaDescription, provider: { '@type': 'ProfessionalService', name: 'Unicorn Nexus 360', '@id': `${SITE}/#organization` }, areaServed: area, url: SITE + path },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(q => ({ '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: q.answer } })) }, P.crumbs(trail), ...more],
    body: `<section class="hero svc ${cls}"><div class="l">${P.crumbNav(trail)}<p class="eb">${esc(d.hero.eyebrow)}</p><h1>${esc(d.hero.title)}</h1><h2 class="line">${esc(d.hero.tagline)}</h2><p>${esc(d.hero.description)}</p><div class="act"><a class="btn" href="/contact">Get Started</a><a class="btn alt" href="/services">Explore Services</a></div></div>${art}</section>
<div class="board">${P.switchNav(k === 8 ? 5 : k)}</div>
<section class="band look"><div class="say"><p class="eb">${esc(d.overview.eyebrow)}</p><h2>${esc(d.overview.title)}</h2><p class="big">${esc(d.overview.description)}</p></div>${P.wood(webp(s.overview.image), s.overview.imageAlt, 800, 600)}<div class="phone"><video controls playsinline preload="none" poster="${webp(s.overview.image)}" aria-label="${esc(s.hero.videoAlt)}" src="${s.hero.video}"></video></div></section>
${k === 1 ? `<section aria-label="Look around the room">${P.room('Show Your Business to the World', false)}<div class="bar one">${P.tell}</div></section>` : ''}
<section class="band teal hang">${P.hd(esc(d.features.heading), esc(d.features.description))}${P.signs(d.features.items.map(i => [esc(i.title), esc(i.description)]))}</section>
<section class="band">${P.hd(esc(d.benefits.heading), esc(d.benefits.description))}<div class="ben">${P.wood(webp(s.benefits.image), s.benefits.imageAlt, 800, 600)}${P.stairs(d.benefits.items.map(i => ['', esc(i.title), esc(i.description)]))}</div></section>
${P.road(esc(d.process.heading), esc(d.process.description), d.process.steps.map(x => [`Step ${x.number}`, esc(x.title), esc(x.description)]))}
<section class="band ink">${P.hd('Built For Different Businesses.', esc(d.audience.description))}${P.windows(d.audience.items)}</section>
${cities.length ? `<nav class="band stones" aria-label="Cities">${cities.map(([n, u, full]) => `<a href="${u}"${n === city ? ' aria-current="page"' : ''}><svg viewBox="-60 -140 120 146" aria-hidden="true">${P.milestone(0, 0, n)}</svg>${full}</a>`).join('')}</nav>` : ''}
<section class="band pale two-c"><h2>${esc(d.faq.heading)}</h2>${P.faq(faqs)}</section>
${P.cta(esc(d.cta.title), esc(d.cta.description), [[esc(d.cta.buttonText), '/contact'], ['Back to Services', '/services']], esc(d.cta.eyebrow))}` };
};

// When each service video was first added to the website (Google wants date, time and time zone).
const videoAdded = v => v.includes('google-virtual-tour-360') ? '2026-10-12T12:31:25+05:30' : '2026-09-01T11:46:10+05:30';

const servicePage = s => { const k = SWITCH[s.slug], path = url(s);
  const trail = [['Home', '/'], ['Services', '/services'], ...(k === 8 ? [['Social Media Management', '/services/social-media-management']] : []), [s.navTitle, path]];
  return template({ d: s, s, k, path, trail, name: s.navTitle, cls: 'night', art: k === 8 ? rally : scene([k, 1], k === 7 ? '380 -30 800 680' : k === 4 ? '30 -30 800 680' : '200 -30 800 680', { light: 3 }),
    area: [{ '@type': 'City', name: 'Pune' }, { '@type': 'City', name: 'Mumbai' }, { '@type': 'City', name: 'Nashik' }, { '@type': 'Country', name: 'India' }],
    more: [{ '@context': 'https://schema.org', '@type': 'VideoObject', name: s.hero.title, description: s.metaDescription, thumbnailUrl: `${SITE}/og/${ogName(s.overview.image)}.jpg`, contentUrl: SITE + s.hero.video, uploadDate: videoAdded(s.hero.video) }] }); };

const cityPage = l => { const s = services.find(x => x.slug === l.service), k = SWITCH[s.slug], city = cityName(l.location), path = `/services/${l.slug}`;
  return template({ d: l, s, k, path, city, name: l.hero.title, cls: 'city', trail: [['Home', '/'], ['Services', '/services'], [s.navTitle, url(s)], [city, path]],
    art: scene([...new Set([0, 1, 2, k])], '350 -30 850 680', { light: 8, right: P.landmarks[l.location], front: P.milestone(418, 596, city, 1.05) }),
    area: [{ '@type': 'City', name: city }] }); };

// title, tagline, link and picture for the services page
export const allServices = [...services].sort((a, b) => SWITCH[a.slug] - SWITCH[b.slug]).map(s => [esc(s.navTitle), esc(s.hero.tagline), url(s), SWITCH[s.slug]]);
export const servicePages = [...services.map(servicePage), ...locationPages.map(cityPage)];
// the same city page used to live at a second address
export const cityRedirects = locationPages.flatMap(l => [[`/${l.slug}`, `/services/${l.slug}`], [`/services/${l.service}/${l.location}`, `/services/${l.slug}`]]);
