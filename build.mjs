// Builds the whole site into dist/. No packages needed: node build.mjs
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { page, SITE, esc } from './src/lib/layout.mjs';
import { fixed } from './src/pages/main.mjs';
import { servicePages, allServices, cityRedirects } from './src/pages/services.mjs';
import { articlePages } from './src/pages/articles.mjs';
import { privacy } from './src/pages/privacy.mjs';
import { terms } from './src/pages/terms.mjs';
import { cardPages } from './src/pages/cards.mjs';
import { services, industries } from './src/lib/home-content.mjs';

const at = p => new URL(p, import.meta.url), read = p => fs.readFileSync(at(p), 'utf8');
// The website's database. Both values are public: every visitor's browser receives them, and the rules in supabase/setup.sql protect the data.
// MOCK_DB points a local preview at tools/serve.mjs --mock instead.
const mock = process.env.MOCK_DB, url = mock || 'https://jlwcjipawbhnsyggfmsw.supabase.co', key = mock ? 'test' : 'sb_publishable_wBQm_LYBPZd8OzQy7OruQw_TeWlFYTT';
// Also public. Google Cloud project unicorn-nexus-qr, client "Unicorn Nexus QR Web". Its redirect URIs must include <site>/qr-generator.
const googleId = mock ? '' : '587184927583-ofln83muk6qce3va3lcjp38caoff411r.apps.googleusercontent.com';

fs.rmSync(at('dist/'), { recursive: true, force: true });
fs.cpSync(at('public/'), at('dist/'), { recursive: true });
fs.mkdirSync(at('dist/assets/'), { recursive: true });
const asset = (name, ext, text) => { const f = `/assets/${name}.${createHash('sha256').update(text).digest('hex').slice(0, 10)}.${ext}`; fs.writeFileSync(at('dist' + f), text); return f; };
const json = v => JSON.stringify(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
const js = (read('src/card-rules.js') + read('src/card-face.js') + read('src/site.js')).replace('__SUPABASE_URL__', () => url.replace(/\/$/, '')).replace('__SUPABASE_KEY__', () => key).replace('__GOOGLE_ID__', () => googleId).replace('__SERVICES__', () => json(services.map(s => [s.t, s.d, s.h]))).replace('__INDUSTRIES__', () => json(industries.map(i => i[0])));
const css = (read('src/site.css') + read('src/card-face.css')).replace(/\/\*[^]*?\*\//g, '').replace(/\n+/g, '');
const assets = { css: asset('site', 'css', css), js: asset('site', 'js', js), sound: asset('sound', 'js', read('src/sound.js').replace(/^\s*\/\/.*$/gm, '').replace(/\n\s*/g, '\n')) };

const pages = [...fixed(allServices), ...servicePages, ...articlePages, ...cardPages, privacy, terms];
for (const p of pages) { const f = at('dist' + (p.path === '/' ? '/index' : p.path) + '.html'); fs.mkdirSync(new URL('./', f), { recursive: true }); fs.writeFileSync(f, page(p, assets)); }

// The page for visitors without internet, and the small script that shows it.
const offline = read('src/offline.html').replace('<!--AWNING-->', Array.from({ length: 10 }, (_, i) => `<path d="M${i * 40} 14h40v30a20 14 0 0 1-40 0z" fill="${i % 2 ? '#fff' : '#d42a30'}"/>`).join('')), worker = read('src/sw.js');
fs.writeFileSync(at('dist/offline.html'), offline);
fs.writeFileSync(at('dist/sw.js'), worker.replace('__VERSION__', createHash('sha256').update(offline + worker).digest('hex').slice(0, 10)));

const open = pages.filter(p => !p.noindex);
fs.writeFileSync(at('dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${open.map(p => `<url><loc>${SITE}${p.path}</loc>${p.date ? `<lastmod>${p.date}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(at('dist/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const line = p => `- [${p.title}](${SITE}${p.path}): ${p.desc}`, sec = (h, f) => `## ${h}\n${open.filter(f).map(line).join('\n')}`;
fs.writeFileSync(at('dist/llms.txt'), `# Unicorn Nexus 360\n\n> Unicorn Nexus 360 provides Google Maps and Google Business Profile services, 360-degree virtual tours, digital and AI marketing, website development, social media management, and real estate marketing across India.\n\n${sec('Main pages', p => !/^\/(services|knowledge-hub)\//.test(p.path))}\n\n${sec('Services', p => p.path.startsWith('/services/'))}\n\n${sec('Articles', p => p.path.startsWith('/knowledge-hub/'))}\n\n## Contact\n- Phone: +91 91121 51399\n- Office: Panhalgad, Sector-12, Bhosari MIDC, Pune - 411026, Maharashtra, India\n`);

// Old addresses keep working. Order matters: first match wins.
const political = '/services/social-media-management/political-branding-reels', walk = d => fs.readdirSync(at(d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(`${d}${e.name}/`) : [`${d}${e.name}`]);
const media = read('data/services.ts').concat(read('data/blogs.ts')).match(/\/(services|knowledge-hub)\/[\w./-]+\.(png|jpe?g)/g);
const redirects = [['/services/ocial-media-management/political-branding-reels', political], ['/services/political-branding-reels', political], ...cityRedirects, ...[...new Set([...media, '/gallery/gallery-hero.jpg', '/knowledge-hub/knowledge-hero.png'])].map(f => [f, f.replace(/\.\w+$/, '.webp')])];
fs.writeFileSync(at('dist/_redirects'), [...redirects.map(r => `${r[0]} ${r[1]} 301`), '/qr/* /qr-card.html 200'].join('\n') + '\n');
fs.writeFileSync(at('dist/_headers'), `/*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: SAMEORIGIN\n  Referrer-Policy: strict-origin-when-cross-origin\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/sw.js\n  Cache-Control: no-cache\n`);

// Stop the build if any internal link, image or redirect target is missing.
const have = new Set(walk('dist/').map(f => f.slice(4))), ok = u => u === '/' || have.has(u) || have.has(u + '.html'), bad = new Set();
for (const p of pages) { const h = page(p, assets); const ids = new Set([...h.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
  for (const [, u] of h.matchAll(/(?:href|src|poster)="([^"]*)"/g)) { if (/^(https?:|tel:|mailto:)/.test(u) || u === '#') continue; const [path, hash] = u.split('#'); if (path ? !ok(decodeURI(path)) : !ids.has(hash)) bad.add(`${p.path} -> ${u}`); }
  for (const [, u] of h.matchAll(new RegExp(SITE.replaceAll('.', '\\.') + '(/[^"\\\\#]*)', 'g'))) if (u !== '/' && !ok(u)) bad.add(`${p.path} -> ${u}`); }
redirects.forEach(r => { if (!ok(r[1])) bad.add(`redirect -> ${r[1]}`); if (ok(r[0])) bad.add(`redirect hidden by a real file: ${r[0]}`); });
if (bad.size) { console.error('Broken links:\n' + [...bad].join('\n')); process.exit(1); }
const size = walk('dist/').reduce((s, f) => s + fs.statSync(at(f)).size, 0);
console.log(`${pages.length} pages, ${redirects.length} redirects, ${(size / 1e6).toFixed(1)} MB, all links good`);
