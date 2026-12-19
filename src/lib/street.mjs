// Hand-drawn market street: one front per industry, each 340 wide, ground line at G.
export const ink = '#11302f', G = 470, STEP = 360;
const r = (x,y,w,h,f,e='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const p = (d,f,e='') => `<path d="${d}" fill="${f}" ${e}/>`;
const t = (x,y,s,txt,f='#fff') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle">${txt}</text>`;
const rep = (n,f) => Array.from({length:n},(_,i) => f(i)).join('');
const grid = (x,y,c,n,w,h,gx,gy,f) => rep(c*n, i => { const a = x+(i%c)*(w+gx), b = y+Math.floor(i/c)*(h+gy); return r(a,b,w,h,f)+p(`M${a} ${b+h}L${a+w} ${b}V${b+h}Z`,'#0002'); });
const awn = (x,y,w,n,c) => rep(n, i => { const u = w/n, a = x+i*u; return p(`M${a} ${y}h${u}v26a${u/2} ${u/2} 0 0 1-${u} 0Z`, i%2?'#fff':c); });

export const fronts = [
 // school
 r(20,230,300,240,'#f4e4cf')+r(270,230,50,240,'#0001')+p('M120 230L170 170L220 230Z','#c8343a')+`<circle cx="170" cy="208" r="13" fill="#fff"/><path d="M170 200v8h6" stroke="${ink}" stroke-width="2.5" fill="none"/>`
 +r(168,120,4,52,ink)+p('M172 122h40l-9 11 9 11h-40Z','#1d8a8a')+r(20,246,300,38,'#c8343a')+t(170,273,25,'SCHOOL')+grid(40,304,2,2,40,48,12,18,'#2f7f88')+grid(210,304,2,2,40,48,12,18,'#2f7f88')+r(145,372,50,98,ink)+r(169,372,2,98,'#fff5'),
 // hospital
 r(30,140,190,330,'#fff')+r(180,140,40,330,'#0001')+r(220,250,100,220,'#d7ecec')+r(95,160,60,60,'#d92b4b')+r(118,168,14,44,'#fff')+r(103,183,44,14,'#fff')
 +grid(50,236,4,3,28,34,12,16,'#2f9aa0')+r(20,392,310,30,'#157a80')+t(175,414,21,'HOSPITAL')+r(90,422,70,48,ink)+r(124,422,2,48,'#fff5')+grid(236,268,2,2,28,36,12,18,'#2f9aa0'),
 // factory
 r(250,90,30,220,'#c2552f')+r(250,110,30,14,'#fff')+r(292,130,26,180,'#a84524')+p('M20 300V240L95 300V240L170 300V240L245 300V470H20Z','#4c7d84')+r(245,300,80,170,'#3b676e')
 +r(20,310,305,38,'#f4f1e8')+t(172,337,23,'MANUFACTURING',ink)+r(46,374,110,96,'#234a50')+rep(6,i => r(46,374+i*16,110,2,'#fff3'))+grid(180,376,3,1,36,40,10,0,'#ffd980')
 +'<circle cx="262" cy="70" r="18" fill="#fff"/><circle cx="284" cy="52" r="24" fill="#fff"/><circle cx="314" cy="42" r="17" fill="#fff"/>',
 // hotel
 r(60,60,220,410,'#e7477b')+r(235,60,45,410,'#0002')+r(60,60,220,14,'#fff')+grid(80,94,4,5,32,34,16,18,'#ffe2a6')+rep(5,i => r(74,130+i*52,190,5,'#fff'))+r(30,372,280,36,ink)+t(170,398,25,'HOTEL')
 +r(136,408,68,62,'#7d1f43')+r(169,408,2,62,'#fff6')+p('M40 470Q46 420 34 386L44 384Q58 420 52 470Z','#6b4426')+p('M38 388Q14 356-8 388Q18 374 38 388Q20 340-4 348Q26 352 38 388Q44 340 74 344Q50 356 38 388Q64 356 86 384Q60 374 38 388Z','#1c6b55'),
 // technology
 p('M40 110L300 70V470H40Z','#1d8a8a')+rep(8,i => p(`M40 ${148+i*32}L300 ${112+i*34.5}v17L40 ${166+i*32}Z`,'#bfe9e4'))+p('M230 81L300 70V470H230Z','#0002')+r(20,396,310,32,'#fff')+t(175,420,22,'IT PARK',ink)+r(110,428,120,42,ink)+r(169,428,2,42,'#fff5'),
 // flats
 r(50,40,120,430,'#f7f2e6')+r(136,40,34,430,'#0001')+r(176,130,120,340,'#f0883e')+r(262,130,34,340,'#0002')+grid(64,62,3,8,24,24,10,16,'#2f7f88')+grid(190,152,3,6,24,24,10,16,'#fff1cf')
 +r(30,400,290,34,'#c8343a')+t(175,424,21,'FLATS FOR SALE')+r(86,434,44,36,ink)+r(214,434,44,36,ink),
 // public office
 p('M10 250L170 170L330 250Z','#e9d9b6')+r(168,96,4,76,ink)+r(172,98,46,11,'#f58a1f')+r(172,109,46,10,'#fff')+r(172,119,46,11,'#16824a')+'<circle cx="195" cy="114" r="4" fill="none" stroke="#1b3f9c" stroke-width="1.5"/>'
 +r(20,250,300,30,'#d8c393')+t(170,272,19,'PUBLIC OFFICE',ink)+r(30,280,280,160,'#b99f69')+rep(6,i => r(38+i*49,280,24,160,'#f6ecd4')+r(56+i*49,280,6,160,'#0002'))+r(144,340,38,100,ink)+r(14,440,312,14,'#e9d9b6')+r(4,454,332,16,'#d8c393'),
 // shops
 r(20,240,300,230,'#2b5f93')+grid(44,256,4,1,44,50,24,0,'#ffe2a6')+r(20,320,148,34,'#d92b4b')+t(94,344,19,'SWEETS')+r(172,320,148,34,'#157a80')+t(246,344,19,'MOBILES')+r(28,372,132,98,'#ffefcf')+r(180,372,132,98,'#e2f3f3')
 +[40,66,92].map((x,i) => r(x,434-i*6,22,36+i*6,['#f58a1f','#e7477b','#ffb400'][i])).join('')+[194,222,250].map(x => r(x,404,18,32,ink)).join('')+r(122,392,34,78,ink)+r(276,392,30,78,'#7fb6ba')+awn(20,354,148,6,'#d92b4b')+awn(172,354,148,6,'#157a80'),
];
const pins = [[230,222],[125,132],[98,236],[170,52],[170,84],[110,32],[80,206],[170,232]];
const pin = ([x,y]) => `<g class="pin" transform="translate(${x} ${y})"><g><path d="M0 0C-8-18-24-26-24-46a24 24 0 0 1 48 0C24-26 8-18 0 0Z" fill="#d92b4b" stroke="#fff" stroke-width="3"/><circle cy="-46" r="9" fill="#fff"/></g></g>`;
export const tree = (x,s) => `<g transform="translate(${x} ${G}) scale(${s})">${r(-5,-70,10,70,'#6b4426')}<circle cx="20" cy="-92" r="34" fill="#175a47"/><circle cx="-18" cy="-86" r="30" fill="#1c6b55"/><circle cy="-120" r="32" fill="#278068"/></g>`;
export const rick = `${p('M14 84L26 22Q30 8 46 8H128Q140 8 142 22L150 84Z','#1c6b55')}${p('M52 26H88V58H46Z','#bfe9e4')}${p('M96 26H130L136 84H96Z',ink)}${p('M2 84Q0 62 22 60H92V50H152Q160 70 158 96H4Z','#ffcf33')}${r(2,90,158,10,'#c99500')}${[30,126].map(x => `<circle cx="${x}" cy="104" r="17" fill="${ink}"/><circle cx="${x}" cy="104" r="7" fill="#ddd"/>`).join('')}<circle cx="6" cy="72" r="6" fill="#fff"/>`;
export const W = 8*STEP;
export const street = `<svg viewBox="0 -45 ${W} 645" width="${W}" height="645" role="img" aria-label="A market street with a school, hospital, factory, hotel, IT park, flats, public office and shops, each marked with a map pin">
${rep(24, i => { const h = 180+((i*53)%130); return r(i*125,G-h,126,h,'#f5a300'); })}
${fronts.map((b,i) => `<g class="bld" transform="translate(${i*STEP+10} 0)">${b}${pin(pins[i])}</g>`).join('')}
${[2,363,1082,1443,2163,2522].map((x,i) => tree(x+4,.8+(i%3)*.12)).join('')}
${r(0,G,W,24,'#e8ddc6')}${r(0,G+24,W,8,'#c4b592')}${r(0,G+32,W,100,'#234a50')}${rep(30,i => r(i*100,G+82,52,5,'#fff9'))}
<g class="ride"><g transform="translate(0 456)">${rick}</g></g></svg>`;
