// The QR Generator page: a moving picture that explains the idea, and small icons for the buttons.
const cells = Array.from({ length: 441 }, (_, i) => [i % 21, Math.floor(i / 21)]).filter(([x, y]) => !((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) && (x * 7 + y * 11 + x * y * 3) % 5 < 2).map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('');
const eyes = [[0, 0], [14, 0], [0, 14]].map(([x, y]) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`).join('');
const code = (x, y, size) => `<g transform="translate(${x} ${y}) scale(${size / 21})"><path d="${cells}${eyes}" fill="#2b1440" fill-rule="evenodd" shape-rendering="crispEdges"/></g>`;
const key = (x, y, w, text, fill) => `<rect x="${x}" y="${y}" width="${w}" height="38" rx="9" fill="${fill}"/><text x="${x + w / 2}" y="${y + 24.500}" text-anchor="middle" font-size="13.500" fill="#fff">${text}</text>`;

// Three moments in one loop: a customer scans, the card opens, the customer calls. Standing still it shows the opened card, so it also explains itself without movement.
// The same picture serves the pages in src/pages/cards.mjs, with their own words and surroundings.
const awning = Array.from({ length: 8 }, (_, i) => `<path d="M${i * 70} 0h70v34a35 20 0 0 1-70 0z" fill="${i % 2 ? '#fff' : '#d42a30'}"/>`).join('');
export const storyOf = ({ label = "A customer scans the QR code on a shop counter. The shop's card opens on the phone, and the customer calls.", name = 'Your Business', ini = 'YB', toast = 'New customer call!', steps = ['Customer scans', 'Your card opens', 'They contact you'], wall = '#ffe1d2', back = awning, desk = ['#8a4b22', '#a9643a'], frame = '#8a4b22', sign = '#ffcf33', signText = 'Scan Me' } = {}) => `<figure class="story"><svg viewBox="0 0 560 450" role="img" aria-label="${label}"><defs><clipPath id="shop-c"><rect width="560" height="450" rx="22"/></clipPath><clipPath id="scr-c"><rect x="328" y="78" width="160" height="312" rx="16"/></clipPath></defs><g clip-path="url(#shop-c)">
<rect width="560" height="450" fill="${wall}"/>${back}
<rect y="384" width="560" height="66" fill="${desk[0]}"/><rect y="384" width="560" height="13" fill="${desk[1]}"/>
<path d="M78 356h26l-8 30H66zM184 356h26l12 30h-30z" fill="#6b3a1b"/><rect x="42" y="104" width="204" height="260" rx="10" fill="${frame}"/><rect x="54" y="116" width="180" height="236" fill="#fff"/><rect x="54" y="116" width="180" height="42" fill="${sign}"/><text x="144" y="145" text-anchor="middle" font-size="23" fill="#2b1440">${signText}</text>${code(76, 172, 136)}<text x="144" y="338" text-anchor="middle" font-size="18" fill="#2b1440">${name}</text>
<g class="s-call"><path d="M66 58h156a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12h-64l-14 14-14-14H66a12 12 0 0 1-12-12V70a12 12 0 0 1 12-12z" fill="#0e7c7b"/><text x="144" y="89" text-anchor="middle" font-size="19" fill="#fff">${toast}</text></g>
<g class="s-phone"><path d="M430 372h92l44 90H418z" fill="#6fcdf0"/><rect x="430" y="318" width="86" height="82" rx="34" fill="#c98a5e"/><rect x="318" y="66" width="180" height="336" rx="26" fill="#2b1440"/><g clip-path="url(#scr-c)"><rect x="328" y="78" width="160" height="312" fill="#fff"/><rect x="328" y="78" width="160" height="62" fill="#0e7c7b"/><circle cx="408" cy="140" r="31" fill="#ffcf33" stroke="#fff" stroke-width="5"/><text x="408" y="149" text-anchor="middle" font-size="25" fill="#2b1440">${ini}</text><text x="408" y="198" text-anchor="middle" font-size="20" fill="#2b1440">${name}</text><text x="408" y="219" text-anchor="middle" font-size="14" font-weight="600" fill="#2b1440">+91 XXXXX XXXXX</text>${key(337, 234, 68, 'Call', '#d42a30')}${key(411, 234, 68, 'WhatsApp', '#176f3c')}${key(337, 280, 68, 'Email', '#2b1440')}${key(411, 280, 68, 'Website', '#2b1440')}${key(337, 330, 142, 'Save Contact', '#8a4b22')}
<g class="s-cam"><rect x="328" y="78" width="160" height="312" fill="#1c0d2b"/><rect x="352" y="160" width="112" height="112" fill="#fff"/>${code(360, 168, 96)}<path d="M344 178v-26h26M446 152h26v26M472 254v26h-26M370 280h-26v-26" fill="none" stroke="#ffcf33" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect class="s-line" x="346" y="162" width="124" height="4" rx="2" fill="#d42a30"/><text x="408" y="320" text-anchor="middle" font-size="18" fill="#fff">Scanning...</text></g></g>
<rect x="488" y="296" width="20" height="62" rx="10" fill="#c98a5e"/><g class="s-tap"><rect x="334" y="231" width="74" height="44" rx="11" fill="none" stroke="#ffcf33" stroke-width="5"/><g transform="translate(384 262)"><path d="M17 4a4.500 4.500 0 0 1 9 0v19l12 3.200c4 1.100 6 4 5.500 8L41.500 47c-.7 4.600-3.500 7-8 7H21c-3 0-5-1-6.800-3.400L4.500 37c-1.600-2.300-1.300-4.700.5-6 1.900-1.400 4.300-1 6 1l6 6Z" transform="translate(-14 0)" fill="#fff" stroke="#2b1440" stroke-width="3" stroke-linejoin="round"/></g></g></g>
</g></svg><ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol></figure>`;
export const story = storyOf();

const icon = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const ic = {
  down: icon('M12 4v11M7 11l5 5 5-5M5 20h14'),
  eye: icon('M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z'),
  pen: icon('M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19zM14 6.500l3.500 3.500'),
  back: icon('M20 12H5M11 6l-6 6 6 6'),
  user: icon('M12 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c.6-4 3.600-6 7.500-6s6.900 2 7.500 6'),
  swap: icon('M4 8.500h14M14.500 5l3.500 3.500-3.500 3.500M20 15.500H6M9.500 12L6 15.500 9.500 19'),
  out: icon('M14 4.500H5v15h9M10 12h10.500M17 8.500l3.500 3.500-3.500 3.500'),
  form: icon('M6 3.500h12v17H6zM9 8.500h6M9 12.500h6M9 16.500h3'),
  qr: icon('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h1'),
};
