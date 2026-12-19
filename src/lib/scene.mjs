// The night street from the homepage: one drawing, eight switchable services.
export const ink = '#2b1440', sun = '#ffcf33', sky = '#6fcdf0', red = '#e5383b';
export const r = (x,y,w,h,f,e='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
export const p = (d,f,e='') => `<path d="${d}" fill="${f}" ${e}/>`;
export const c = (x,y,q,f,e='') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
export const rep = (n,f) => Array.from({length:n},(_,i) => f(i)).join('');
const nm = (x,y,w,s,f) => `<text class="nm" data-w="${w}" data-s="${s}" x="${x}" y="${y}" font-size="${Math.min(s,w/(9*.62)).toFixed(0)}" text-anchor="middle" dominant-baseline="central" fill="${f}">YOUR SHOP</text>`;
export const person = (x,shirt,skin,legs,long) => `<g transform="translate(${x} 588)">${r(-13,-44,11,44,legs)}${r(2,-44,11,44,legs)}${r(-15,-5,14,6,'#1d1028')}${r(1,-5,14,6,'#1d1028')}${long?p('M-17-92H17L24-24H-24Z',shirt):r(-18,-92,36,52,shirt,'rx="8"')}${p('M-18-86L-28-52L-20-50L-12-74Z',shirt)}${p('M18-86L27-66L12-58L8-66L14-70Z',shirt)}${r(4,-72,11,17,'#111','rx="2"')}${c(0,-108,15,skin)}${long?p('M-15-104Q-18-126 0-126Q18-126 16-104L19-82H10V-110Q-4-110-10-116L-12-82H-19Z','#1d1028'):p('M-15-108Q-17-126 0-126Q18-126 15-106Q8-116-8-115Z','#1d1028')}</g>`;
export const crowd = [[508,'#e5383b','#a9683f','#2d4a8a',1],[700,'#1f9d8b','#8d5433','#3b2b20',0],[590,'#ffcf33','#c68642','#5a2a6b',0],[300,'#f46fa0','#a9683f','#2b1440',1],[866,'#2d6cdf','#8d5433','#2b1440',0],[236,'#fff','#c68642','#2d4a8a',0],[944,'#ff8c42','#a9683f','#2b1440',1],[640,'#7bbf4a','#8d5433','#2b1440',0]];
export const bubble = (x,y,f,inner) => `<g transform="translate(${x} ${y})">${p('M-34-26h68a10 10 0 0 1 10 10v32a10 10 0 0 1-10 10h-42l-16 16v-16h-10a10 10 0 0 1-10-10v-32a10 10 0 0 1 10-10Z',f)}${inner}</g>`;
export const heart = (s,f) => p(`M0 ${8*s}C${-14*s} ${-2*s} ${-10*s} ${-13*s} ${-4*s} ${-11*s}Q${-1*s} ${-10*s} 0 ${-6*s}Q${1*s} ${-10*s} ${4*s} ${-11*s}C${10*s} ${-13*s} ${14*s} ${-2*s} 0 ${8*s}Z`,f);
const on = (i,s) => `<g class="s s${i}">${s}</g>`;
const FLATS = `${r(930,80,240,460,'#e9e1f2')}${r(1126,80,44,460,'#0001')}${rep(20,i => r(952+(i%4)*52,106+Math.floor(i/4)*76,32,44,'#8b7fa3'))}`;
const BOT = `${r(-20,-18,14,18,'#54405e')}${r(6,-18,14,18,'#54405e')}${r(-28,-74,56,58,'#fff','rx="12"')}${c(0,-46,9,sky)}${r(-24,-118,48,38,'#fff','rx="12"')}${r(-18,-110,36,20,ink,'rx="8"')}${c(-8,-100,4,sky)}${c(8,-100,4,sky)}${r(-2,-132,4,14,'#fff')}${c(0,-134,5,red)}<g class="wave">${p('M28-66L46-92L54-86L34-56Z','#fff')}</g>`;
export const robot = (x,y) => `<g transform="translate(${x} ${y})">${BOT}</g>`;
export const scene = (lit, box, {label = '', light = lit.length, right = FLATS, front = ''} = {}) => `<svg class="scene c${light} ${lit.map(i => 'o'+i).join(' ')}" style="--n:${light}" viewBox="${box}" preserveAspectRatio="xMidYMax slice" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>
<rect class="sky" x="-400" y="-400" width="2000" height="1100"/>${rep(26,i => c((i*173)%1240-20,(i*97)%250-30,1.6+i%3*.7,'#fff','class="star"'))}<g class="moon">${c(150,60,34,'#fff3c9')}</g><g class="sunny">${c(150,60,46,sun)}</g>
<g class="cloud">${p('M420 90a22 22 0 0 1 40-14a30 30 0 0 1 56 6a20 20 0 0 1 4 40H424a18 18 0 0 1-4-32Z','#fff')}${p('M930 40a18 18 0 0 1 32-11a24 24 0 0 1 45 5a16 16 0 0 1 3 32H934a14 14 0 0 1-4-26Z','#fff')}</g>
${rep(14,i => r(i*90-20,330-(i*61)%110,91,260,'#4ba7cf'))}
${r(40,300,280,240,'#f2935c')}${r(272,300,48,240,'#0002')}${rep(6,i => r(66+(i%3)*76,340+Math.floor(i/3)*86,44,54,'#7a4a3a'))}${r(86,262,10,40,'#54405e')}${r(264,262,10,40,'#54405e')}${r(48,122,264,146,'#54405e')}${r(58,132,244,126,'#8a7c92')}
${right}
${r(400,230,400,310,'#ef5d60')}${r(760,230,40,310,'#0002')}${r(390,216,420,18,'#b23a48')}${r(410,246,380,76,'#54405e')}${r(418,254,364,60,'#8a7c92')}
${r(430,346,340,194,'#b9b3c2')}${rep(13,i => r(430,352+i*15,340,3,'#8f889b'))}${r(570,520,60,12,'#54405e')}
${r(-400,540,2000,52,'#d8cbe0')}${r(-400,592,2000,200,'#5a4a68')}${rep(14,i => r(i*120-40,620,60,6,'#fff8'))}
<rect class="dark" x="-400" y="-400" width="2000" height="1200" fill="${ink}"/>
${on(7,rep(20,i => r(952+(i%4)*52,106+Math.floor(i/4)*76,32,44,i%5===2?'#ffe9a0':sun))+rep(5,i => r(946+((i*3)%4)*52,176+i*62,44,17,red,'rx="2"')+`<text x="${968+((i*3)%4)*52}" y="${189+i*62}" font-size="13" text-anchor="middle" fill="#fff">SOLD</text>`)+r(952,470,196,36,red)+'<text x="1050" y="496" font-size="23" text-anchor="middle" fill="#fff">NEW FLATS</text>')}
${on(4,r(58,132,244,126,sun)+p('M74 226L108 178V216L92 224L98 244H86L82 228Z',red)+p('M108 178Q132 166 136 152V238Q130 224 108 216Z','#fff')+nm(216,184,150,32,ink)+`<text x="216" y="222" font-size="20" text-anchor="middle" fill="${red}">VISIT TODAY</text>`+p('M110 270L90 300M180 270V300M250 270L270 300','none','stroke="#ffe9a0" stroke-width="5"'))}
<g class="s1 shop">${r(430,346,340,194,'#ffe9a0')}${rep(2,j => r(446,388+j*44,130,6,'#b9733a')+rep(5,i => r(452+i*25,366+j*44,17,22,['#e5383b','#2d6cdf','#1f9d8b','#ff8c42','#f46fa0'][(i+j*2)%5])))}${r(640,458,118,82,'#b9733a')}${r(632,450,134,12,'#8a4f22')}${r(700,424,40,28,'#2b1440')}${c(540,360,9,'#fff')}${c(660,360,9,'#fff')}${c(608,424,15,'#a9683f')}${p('M592 426Q590 406 608 406Q626 406 624 424Q614 414 602 416Z','#1d1028')}${r(588,440,42,100,'#1f9d8b','rx="10"')}</g>
${on(0,r(418,254,364,60,sun)+nm(600,285,330,48,ink)+rep(13,i => c(424+i*29.3,246,4.5,'#fff'))+`<g class="open">${r(776,330,64,34,red,'rx="5"')}<text x="808" y="354" font-size="21" text-anchor="middle" fill="#fff">OPEN</text></g>`)}
${on(2,p('M600 214C584 178 552 162 552 122a48 48 0 0 1 96 0C648 162 616 178 600 214Z',red,'stroke="#fff" stroke-width="6"')+c(600,122,18,'#fff'))}
${on(6,r(822,384,82,156,'#1d1028','rx="11"')+r(829,396,68,132,'#fff','rx="4"')+r(829,396,68,22,red)+nm(863,407,60,14,'#fff')+r(836,426,54,36,sky)+p('M842 462L858 440L870 454L876 446L888 462Z','#1f9d8b')+r(836,470,54,5,'#b9b3c2')+r(836,480,36,5,'#b9b3c2')+r(836,496,54,20,sun,'rx="4"')+`<text x="863" y="510" font-size="12" text-anchor="middle" fill="${ink}">Call now</text>`)}
${on(3,`<g transform="translate(366 588)">${BOT}</g>`)}
<g class="tour"><path d="M802 448L782 544M802 448L822 544M802 448V540" stroke="#2b1440" stroke-width="6" stroke-linecap="round"/><circle cx="802" cy="430" r="23" fill="#2b1440"/><circle cx="802" cy="430" r="13" fill="#6fcdf0"/><circle cx="802" cy="430" r="5" fill="#2b1440"/><path class="spin" d="M768 430a34 13 0 1 0 12-10" fill="none" stroke="#ffcf33" stroke-width="5" stroke-linecap="round"/></g>
<g class="crowd">${crowd.map((a,i) => `<g class="pp" style="--i:${i}">${person(...a)}</g>`).join('')}</g>${front}
${on(5,bubble(462,170,'#fff',heart(1.4,red))+bubble(738,160,'#f46fa0',heart(1.4,'#fff'))+bubble(338,418,'#2d6cdf','<text y="8" font-size="24" text-anchor="middle" fill="#fff">+1</text>')+bubble(902,330,'#fff','<text y="8" font-size="22" text-anchor="middle" fill="'+ink+'">Nice!</text>'))}
</svg>`;
