// The 360 room (services page, virtual tour page) and the eight framed pictures.
import fs from 'node:fs';
const ink = '#2b1440', wallc = '#f9a38f', wall2 = '#f58f7b', teal = '#0e7c7b', cream = '#fff4dc', must = '#f6b420', blue = '#2c5fd1';
const india = fs.readFileSync(new URL('./india.txt', import.meta.url), 'utf8');
const r = (x,y,w,h,f,e='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const p = (d,f,e='') => `<path d="${d}" fill="${f}" ${e}/>`;
const c = (x,y,q,f,e='') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
const rep = (n,f) => Array.from({length:n},(_,i) => f(i)).join('');
const frame = (x,y,w,h,inner) => r(x+6,y+8,w,h,'#0002')+r(x,y,w,h,'#8a4b22')+r(x+9,y+9,w-18,h-18,'#fff')+inner;
const plant = (x,y,s=1) => `<g transform="translate(${x} ${y}) scale(${s})">${p('M0-60Q-60-110-70-170Q-20-140 0-60Q-20-160 10-210Q40-150 0-60Q30-140 80-150Q60-90 0-60Z','#15803d')}${p('M0-60Q-70-80-96-60Q-50-40 0-60Q60-80 90-50Q40-40 0-60Z','#1f9d55')}${p('M-34-62H34L26 0H-26Z','#fff')}${r(-36,-66,72,12,teal)}</g>`;
export const skirting = r(0,400,1000,20,'#8a4b22')+r(0,396,1000,5,'#b0642f');
// four walls, 1000 by 420 each
export const walls = [
 // front: painted heading, shop picture on the left, desk on the right
 frame(52,90,170,150,r(66,104,142,122,'#bfe8ef')+r(84,150,106,76,must)+r(84,140,106,18,'#e2402e')+rep(6,i => p(`M${84+i*17.7} 158h17.7v12a8.8 8.8 0 0 1-17.7 0Z`,i%2?'#fff':'#e2402e'))+r(94,184,34,30,cream)+r(142,180,30,46,ink))+plant(120,402,.62)
 +r(772,290,206,14,'#8a4b22')+r(786,304,12,98,'#6d3817')+r(952,304,12,98,'#6d3817')+r(818,206,118,80,'#222')+r(825,213,104,64,'#fff')+r(825,213,104,14,blue)+r(833,234,42,36,must)+r(882,236,40,6,'#bbb')+r(882,248,30,6,'#bbb')+r(882,260,26,10,'#e2402e')+p('M806 290L818 284H936L948 290Z','#999')+r(962,268,12,22,teal)+r(786,266,18,24,'#fff'),
 // right: big framed map, robot on a shelf
 frame(170,40,330,320,r(184,54,302,292,'#7cc7ea')+`<g transform="translate(208 62) scale(.196)">${p(india,cream)}</g>`+[[256,232],[300,160],[352,206],[290,290]].map(([x,y]) => p(`M${x} ${y}c-4-9-12-13-12-23a12 12 0 0 1 24 0c0 10-8 14-12 23Z`,'#e2402e')+c(x,y-23,4,'#fff')).join(''))
 +r(640,270,270,14,'#8a4b22')+r(664,284,10,24,'#6d3817')+r(876,284,10,24,'#6d3817')+`<g transform="translate(730 270)">${r(-22,-14,16,14,'#555')}${r(6,-14,16,14,'#555')}${r(-34,-74,68,62,'#fff','rx="14"')}${c(0,-44,11,teal)}${r(-30,-126,60,46,'#fff','rx="14"')}${r(-22,-116,44,25,ink,'rx="9"')}${c(-10,-104,5,'#7cf0e0')}${c(10,-104,5,'#7cf0e0')}${r(-2,-144,4,18,'#fff')}${c(0,-146,6,'#e2402e')}${p('M34-64L58-94L66-86L42-50Z','#fff')}</g>`+[['#e2402e',60],[teal,74],[must,52],[blue,68],['#fff',58]].map(([f,h],i) => r(806+i*17,270-h,15,h,f)).join('')+plant(950,402,.5)+r(560,330,60,70,must)+r(560,330,60,10,'#d39512'),
 // back: open doorway with a billboard outside, window with flats
 r(120,60,290,342,'#8a4b22')+r(136,76,258,326,'#9fdcf2')+r(136,330,258,72,'#d9c7a0')+r(162,130,6,220,'#555')+r(352,130,6,220,'#555')+r(150,104,220,118,ink)+r(158,112,204,102,must)+p('M176 176L206 138V170L192 176L197 194H187L183 178Z','#e2402e')+p('M206 138Q228 128 232 118V188Q226 176 206 170Z','#fff')+r(248,138,96,12,ink)+r(248,160,70,10,ink)+r(248,180,84,10,'#e2402e')+p('M136 76L96 48V432L136 402Z',teal)+c(112,240,6,must)+c(370,366,16,'#2f8f4e')+c(350,372,14,'#43a85f')
 +r(560,70,330,220,'#8a4b22')+r(574,84,302,192,'#9fdcf2')+r(600,140,70,136,'#f3e9f5')+r(690,104,82,172,'#e2583e')+r(790,160,66,116,must)+rep(8,i => r(612+(i%2)*26,152+Math.floor(i/2)*30,16,18,blue))+rep(12,i => r(702+(i%3)*22,116+Math.floor(i/3)*36,14,20,cream))+rep(6,i => r(800+(i%2)*26,172+Math.floor(i/2)*32,16,20,ink))+r(720,84,10,192,'#8a4b22')+r(552,290,346,14,'#b0642f')+p('M560 60H600Q596 190 560 300Z',teal)+p('M890 60H850Q854 190 890 300Z',teal)+r(540,52,370,10,'#6d3817')+plant(500,402,.6),
 // left: sofa, camera on tripod, social photos on the wall
 r(80,280,330,96,teal,'rx="20"')+r(60,300,60,90,'#0a6665','rx="18"')+r(370,300,60,90,'#0a6665','rx="18"')+r(100,236,290,86,teal,'rx="18"')+r(120,268,70,60,must,'rx="10" transform="rotate(-8 155 298)"')+r(80,388,20,14,'#6d3817')+r(390,388,20,14,'#6d3817')+frame(150,60,90,90,r(163,73,64,64,blue)+p('M163 137L186 100L204 122L212 112L227 137Z',cream)+c(212,88,7,must))+frame(260,80,90,90,r(273,93,64,64,'#e2583e')+p('M305 146C281 130 285 108 296 110Q303 111 305 119Q307 111 314 110C325 108 329 130 305 146Z','#fff'))
 +p('M700 250L650 404M700 250L750 404M700 250V404','none','stroke="#333" stroke-width="9" stroke-linecap="round"')+r(690,206,20,54,'#333')+c(700,170,44,'#222')+c(700,170,30,'#4b5563')+c(700,170,18,'#111')+c(692,162,6,'#fff')+p('M640 170q0 26 60 26t60-26','none',`stroke="${must}" stroke-width="7" stroke-linecap="round"`)+p('M768 178L760 156L746 174Z',must)+plant(900,402,.72),
];
export const spots = [[137,268,0,0],[877,176,0,6],[335,372,1,2],[762,330,1,3],[262,252,2,4],[725,330,2,7],[700,92,3,1],[250,196,3,5]];
export const tile = `<pattern id="tl" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="${cream}"/><path d="M50 8Q66 34 92 50Q66 66 50 92Q34 66 8 50Q34 34 50 8Z" fill="${teal}"/><circle cx="50" cy="50" r="13" fill="${must}"/><path d="M0 0h22Q16 16 0 22ZM100 0v22Q84 16 78 0ZM0 100v-22Q16 84 22 100ZM100 100h-22Q84 84 100 78Z" fill="#c8323c"/></pattern>`;
export const fan = `<g transform="translate(500 500)"><g class="fan">${rep(3,i => `<path d="M-16-20L-24-190Q0-204 24-190L16-20Z" fill="#b0642f" transform="rotate(${i*120})"/>`)}</g>${c(0,0,34,'#8a4b22')}${c(0,0,14,must)}</g>`;
export const pics = [
 p('M20 46H100L108 66H12Z','#e2402e')+r(20,66,80,44,cream)+r(28,74,26,24,blue)+r(66,74,22,36,ink),
 c(60,60,34,'#222')+c(60,60,20,'#7cc7ea')+c(60,60,9,'#111')+p('M14 70q0 28 46 28t46-28','none',`stroke="${must}" stroke-width="8" stroke-linecap="round"`)+p('M116 76L104 56L92 74Z',must),
 p('M10 26L44 14V96L10 108ZM78 26L112 14V96L78 108Z','#8fd19e')+p('M44 14L78 26V108L44 96Z',cream)+p('M62 84C52 62 40 56 40 40a22 22 0 0 1 44 0C84 56 72 62 62 84Z','#e2402e')+c(62,40,8,'#fff'),
 r(26,28,68,52,'#fff','rx="16"')+r(36,40,48,26,ink,'rx="10"')+c(50,53,6,'#7cf0e0')+c(70,53,6,'#7cf0e0')+r(57,12,6,16,'#fff')+c(60,11,7,'#e2402e')+r(34,84,52,28,'#fff','rx="10"'),
 p('M18 62L74 26V92L18 72Z','#e2402e')+p('M30 74H48L54 104H38Z',ink)+p('M88 40L106 28M92 60H114M88 80L106 92','none',`stroke="${must}" stroke-width="8" stroke-linecap="round"`),
 r(34,10,52,100,'#222','rx="10"')+r(40,20,40,78,'#fff')+p('M60 74C40 60 44 42 53 44Q58 45 60 51Q62 45 67 44C76 42 80 60 60 74Z','#e2402e'),
 r(14,24,92,62,'#222','rx="6"')+r(20,30,80,50,'#fff')+r(20,30,80,12,blue)+r(28,48,30,24,must)+r(64,50,28,6,'#bbb')+r(64,62,20,6,'#bbb')+p('M4 92H116L108 102H12Z','#999'),
 r(22,30,36,80,cream)+r(62,14,40,96,must)+rep(6,i => r(28+(i%2)*14,38+Math.floor(i/2)*20,9,12,blue))+rep(8,i => r(69+(i%2)*15,22+Math.floor(i/2)*20,10,12,ink))];
