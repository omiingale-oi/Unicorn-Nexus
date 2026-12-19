// One-off: joins the qrcode library's browser files into a single script (public/vendor/qrcode.js).
import fs from 'node:fs'; import path from 'node:path';
const [root, out] = process.argv.slice(2); const mods = {}, seen = {};
const find = (from, q) => { const b = q.startsWith('.') ? path.resolve(path.dirname(from), q) : path.join(root, q, JSON.parse(fs.readFileSync(path.join(root, q, 'package.json'))).main || 'index.js');
  return [b, b + '.js', path.join(b, 'index.js')].find(f => fs.existsSync(f) && fs.statSync(f).isFile()); };
const add = f => { if (f in seen) return seen[f]; const id = seen[f] = Object.keys(seen).length; mods[id] = fs.readFileSync(f, 'utf8').replace(/require\(['"]([^'"]+)['"]\)/g, (_, q) => `require(${add(find(f, q))})`); return id; };
const first = add(path.join(root, 'qrcode/lib/browser.js'));
fs.writeFileSync(out, `/*! qrcode (MIT) */(()=>{const m={${Object.entries(mods).map(([i, s]) => `${i}:(module,exports,require)=>{${s}\n}`).join(',')}},c={},r=i=>{if(!c[i]){c[i]={exports:{}};m[i](c[i],c[i].exports,r)}return c[i].exports};window.QRCode=r(${first})})()`);
