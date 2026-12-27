// One painted board per theme, in the same order as THEMES. The art is a 100x100 picture under the 64 real squares: a 4 unit frame, then squares of 11.5 units.
// Every square motif is drawn in a 10x10 box and kept faint so the pieces stay easy to read.
const {BOARDS,EXTRA,boardArt,boardThumb}=(()=>{
// page, panel, light square, dark square, label on light, label on dark, last-move and selection colour
const BOARDS=[
 ['#33201b','#180d0b','#b9aa94','#75605a','#3a2720','#ffe9d0','#ffb52e'],
 ['#2e0c1a','#14050c','#e0d2d6','#8a1f3b','#6a1029','#ffe3e8','#ffc83d'],
 ['#14432c','#0a2517','#f5f9fc','#348654','#1f6b3e','#f2fff5','#ffc83d'],
 ['#2b3346','#141926','#ead09a','#4a6ea8','#2c4470','#fff0cc','#ff9a2e'],
 ['#14232c','#0a1318','#b4c4cd','#3f6b7d','#1e3a47','#dcfaff','#ffc83d'],
 ['#573a27','#2d1c11','#f8ecd2','#c8694a','#7a3a22','#fff3e0','#ffd23d'],
 ['#0d3a52','#061f2e','#f0dfb2','#3590b4','#1c5a75','#eafaff','#b9f24a'],
 ['#4d2a5e','#2a1436','#fff1f6','#e88db4','#a8386c','#5c1238','#ffc83d'],
 ['#3a2417','#1d100a','#efd3a2','#a86a3e','#7a4420','#fff0d6','#b4d63c'],
 // From 9 on: the boards of the Theme page, named in EXTRA, then the plain black and white one.
 ['#3b2214','#1e0f07','#e2bd86','#6b3f22','#6b3f22','#ffe9c8','#8fd14a'],
 ['#30363c','#171b1f','#cbd1d6','#565f68','#343b42','#f2f6f9','#ffb52e'],
 ['#24443b','#10231e','#eef0ee','#2f5d50','#2f5d50','#e9fff7','#e8b53a'],
 ['#1f5674','#0e3046','#e2f5fc','#62add0','#2b6f92','#f3fcff','#ffcf4a'],
 ['#2a0f0b','#120504','#b7a091','#33201b','#4a2a20','#ffd9b8','#ff8a1f'],
 ['#4a3208','#241703','#f6d877','#a06d14','#7a4f08','#fff3c4','#58c7b0'],
 ['#24501f','#11290e','#bcdb78','#4f8d35','#2f6420','#f4ffe6','#ffd23d'],
 ['#141033','#080618','#8d84c6','#1b1842','#2a2360','#e6e2ff','#ffcf3d'],
 ['#4a2316','#240f08','#f6e3bd','#7a4128','#8a4d2f','#ffe9cf','#ff7fae'],
 ['#130a2c','#080413','#4a3b88','#150d33','#ffb8ee','#8ff4ff','#ff3fc0'],
 ['#1d2a44','#0c1322','#dfe6e2','#3b5a8c','#23375a','#f4f8ff','#ffd23d'],
 ['#2d2d2d','#141414','#f2f2f2','#6a6a6a','#3a3a3a','#ffffff','#7fb2e8']];
const EXTRA=['Wood','Metal','Marble','Ice','Lava','Gold','Garden','Space','Chocolate','Neon','Stained glass'];
const P=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`,L=(d,c,w,o=1,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const C=(x,y,r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`,R=(x,y,w,h,c,r=0,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${x2}/>`;
const spin=(n,s,x=5,y=5)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${360/n*i} ${x} ${y})">${s}</g>`).join('');
// A drawing for the top edge or the top left corner, repeated on all four sides.
const sides=s=>spin(4,s,50,50),along=(n,f)=>sides(Array.from({length:n},(_,i)=>f(4+92/n*(i+.5),92/n)).join(''));
const grad=(id,a,b,at='x1="0" y1="0" x2="1" y2="1"')=>`<linearGradient id="b-${id}" ${at}><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const star=(x,y,r,k=.45)=>'M'+Array.from({length:10},(_,i)=>{const a=Math.PI*(i/5-.5),q=i%2?r*k:r;return`${(x+q*Math.cos(a)).toFixed(2)} ${(y+q*Math.sin(a)).toFixed(2)}`}).join('L')+'z';
const flake=spin(6,L('M5 5V1.700M5 3l-1-.9M5 3l1-.9','#8fb8d8',.4,.75));
const wave=y=>`M0 ${y}q1.250-1.200 2.500 0t2.500 0 2.500 0 2.500 0`;
const petal='M5 5C3.300 3.700 3.500 2 4.500 1.200L5 1.800l.5-.6C6.500 2 6.700 3.700 5 5z';
const lily='M5 1.500c1.300 1.300 1.500 2.600.8 4C6.500 4 8.300 3.800 8.300 5.300c0 1-1.300 1.200-1.600.4-.2.900-.7 1.300-1.200 1.400l.7 1.500H3.800l.7-1.500c-.5-.1-1-.5-1.200-1.400-.3.800-1.600.6-1.600-.4C1.700 3.800 3.500 4 4.200 5.500c-.7-1.400-.5-2.700.8-4z';
const bat='M5 4.200l.5-.7.200.8C7 3.300 8.300 3.300 9.300 4 8.300 4.200 8 5 8.100 5.900 7.300 5.300 6.500 5.500 6.200 6.300 5.800 5.900 5.300 6.200 5 7 4.700 6.200 4.200 5.900 3.800 6.300 3.500 5.500 2.700 5.300 1.900 5.900 2 5 1.700 4.200.7 4c1-.7 2.300-.7 3.600.3l.2-.8z';
// Each theme: gradients, frame, then a square painter (dark?, row, column, a fixed random number 0..1).
const ART=[
 {defs:grad('a','#e6dac4','#bfb09a')+grad('b','#7c655d','#4c3a36')+grad('f','#4a403b','#1d1614'),
  frame:R(0,0,100,100,'url(#b-f)')+R(3.300,3.300,93.400,93.400,'#ff6a14')+along(16,x=>P(`M${x-1.700} 3.200L${x} .5l1.700 2.700z`,'#8d827a')+P(`M${x} .5l1.700 2.700H${x}z`,'#2a211e',.7))+sides(P('M0 0h7L4 4 0 7z','#6b5f58')+C(2.500,2.500,1.300,'#d9cda8')+C(2,2.400,.35,'#1d1614')+C(3,2.400,.35,'#1d1614')),
  sq:(d,r,c,n)=>R(.18,.18,9.640,9.640,`url(#b-${d?'b':'a'})`,.9)+L('M.8 9V1.500Q.8.800 1.500.8H9','#fff',.25,.35)+(n<.45?L(n<.22?'M0 3l2 1 .7 2 2 .8M2 4l1.500-1.200':'M10 6.500L8 6 7 8 5.500 8.500M8 6L7.200 4.500','#1d1210',.28,.6):'')+(d&&n>.6?L(['M5 2v6M5 3l2 1.500-2 1.500','M3.500 2v6l3-6v6','M5 2v6M3 4l2-2 2 2','M3.500 2.500l3 2.500-3 2.500M6.500 2.500v5'][(r+(c>>1))%4],'#ffa14a',.5,.6):'')},
 {defs:grad('a','#f1e6e9','#cbb8be')+grad('b','#a02646','#6e152d')+grad('f','#3a1424','#0d0308'),
  frame:R(0,0,100,100,'url(#b-f)')+along(23,(x,w)=>L(`M${x-w/2+.3} 3.500V2.300Q${x-w/2+.5} 1 ${x} .5 ${x+w/2-.5} 1 ${x+w/2-.3} 2.300V3.500`,'#c9a24a',.25)+C(x,2.500,.4,'#d11f3a'))+R(3.600,3.600,92.800,92.800,'#c9a24a')+sides(P('M0 0h6.500L4 4 0 6.500z','#1a060e')+P('M2.500.7L4.300 2.500 2.500 4.300.7 2.500z','#e01b3c')+P('M2.500.7L4.300 2.500H.7z','#ff8a9a',.6)),
  sq:(d,r,c,n)=>R(0,0,10,10,`url(#b-${d?'b':'a'})`)+(d?(n>.6?P(bat,'#2a0412',.45):L('M5 .8L9.200 5 5 9.200.8 5z','#ff9aac',.2,.4)+spin(4,P('M5 5Q3.800 3.500 5 2q1.200 1.500 0 3z','#3d0818',.45))):L(n<.5?'M0 2.500q3 .5 4 3T10 8M4 5.500q2-3 6-3':'M2 0q0 4 3 5t3 5M5 5q-2 2-5 2','#8a6a78',.22,.5))},
 {defs:grad('a','#ffffff','#dfeaf3')+grad('b','#3f9a62','#256b41'),
  frame:R(0,0,100,100,'#fdfdfd')+`<g clip-path="url(#b-ring)">${Array.from({length:42},(_,i)=>P(`M${i*5-104} 0h2.500l104 104h-2.500z`,'#d4202f')).join('')}</g>`+R(3.500,3.500,93,93,'#e8b53a')+sides(P('M3 3Q-1 1.200.6 5.500 2 6 3 3zM3 3Q1.200-1 5.500.6 6 2 3 3z','#1f8a48')+C(3,3,1.250,'#ffcf3d')),
  sq:(d,r,c,n)=>R(0,0,10,10,`url(#b-${d?'b':'a'})`)+(d?(n>.5?`<g opacity=".75">${P('M5 6Q3.500 6.500 3.200 5.500 2 5.800 1.700 4.700 2.700 4.600 2.600 3.500 4.500 3.500 5 6z','#134a2a')+P('M5 6q1.500.5 1.800-.5 1.200.3 1.500-.8-1-.1-.9-1.200Q5.500 3.500 5 6z','#134a2a')+C(4.500,6.500,.7,'#e0303f')+C(5.700,6.500,.7,'#e0303f')+C(5.100,5.500,.7,'#e0303f')}</g>`:P('M5 1.500L7 4H6.200L7.700 6H6.700L8.200 8H1.800L3.300 6H2.300L3.800 4H3z','#1c5a36',.6)+P(star(5,1.700,.8),'#ffd24a',.8)):n>.35?flake:C(2.500,3,.5,'#a9c8e0',.6)+C(7,2,.4,'#a9c8e0',.6)+C(6,7.500,.6,'#a9c8e0',.6)+P('M0 10V8.800q2.500-1.200 5-.2t5-.3V10z','#fff'))},
 {defs:grad('a','#f3dfb0','#dcbd82')+grad('b','#5a80bc','#3a5a90')+grad('f','#a9adb4','#6d727b'),
  frame:R(0,0,100,100,'#3a3f4a')+R(1.300,1.300,97.400,97.400,'url(#b-f)')+along(23,(x,w)=>R(x-w/4,0,w/2,2,'#9b9fa7')+L(`M${x-w/2} 2.600h${w}M${x} 1.500v1.100M${x+w/2} 2.600v1`,'#454a55',.18))+R(3.600,3.600,92.800,92.800,'#c9a24a')+sides(R(0,0,5,5,'#8b9099',.4)+R(.7,.7,3.600,3.600,'#5a606b',.3)+P('M2.500 1l1.300.4v1.300q0 1-1.300 1.500-1.300-.5-1.300-1.500V1.400z','#c8283a')+L('M2.500 1.300v2.600M1.400 2.300h2.200','#ffd76a',.35)),
  sq:(d,r,c,n)=>R(0,0,10,10,`url(#b-${d?'b':'a'})`)+(d?L('M.7.7h8.600v8.600H.7z','#ffd98a',.18,.55)+P(lily,'#f3cf7a',.4):L('M1 1l1.500 1.500M9 1L7.500 2.500M1 9l1.500-1.500M9 9L7.500 7.500','#8a6430',.3,.5)+(n>.5?spin(4,P('M5 5L4 2.500 5 1.800l1 .7z','#b08a4a',.4)):L('M1.500 4q3-.5 7 0M2 6.300q3 .4 6 0','#b08a4a',.2,.5)))},
 {defs:grad('a','#d3dfe5','#93a6b1')+grad('b','#4b7d91','#2b4f5f')+grad('f','#46555f','#12191e'),
  frame:R(0,0,100,100,'url(#b-f)')+sides(L('M8 1.800h22l1.500 1h37l1.500-1h22','#3df0ff',.4)+L('M8 1.800h22l1.500 1h37l1.500-1h22','#3df0ff',1.300,.2))+R(3.400,3.400,93.200,93.200,'#0a1318')+sides(P('M1.400.6h2.200l1.100 1.900-1.100 1.900H1.400L.3 2.500z','#9fb0ba')+C(2.500,2.500,.9,'#ff7a1a')+C(2.200,2.200,.3,'#ffe0b0')),
  sq:(d,r,c,n)=>P('M1.300.15h7.400L9.850 1.300v7.400L8.700 9.850H1.300L.15 8.700V1.300z',`url(#b-${d?'b':'a'})`)+(d?L(n<.33?'M0 3h2.500l1.500 1.500V10M10 7H7.500L6 5.500V0':n<.66?'M3 0v2.500L5 4.500h5M0 7h3l2 3':'M0 5h3M7 5h3M5 0v3M5 7v3','#5af0ff',.28,.6)+(n<.66?C(n<.33?4:5,4.500,.55,'#5af0ff',.7):L('M3 3h4v4H3z','#5af0ff',.35,.6)):[[1.500,1.500],[8.500,1.500],[1.500,8.500],[8.500,8.500]].map(([x,y])=>C(x,y,.45,'#5a6d78',.8)).join('')+(n>.6?L('M3.500 4h3M3.500 5h3M3.500 6h3','#5a6d78',.35,.5):''))},
 {defs:grad('a','#fff7e4','#f0dfbb')+grad('f','#b67c48','#7a4a26'),
  frame:R(0,0,100,100,'url(#b-f)')+sides(L('M7 1.900h86','#ffe7b8',.45,.9,'stroke-dasharray="1.600 1.300"'))+R(3.500,3.500,93,93,'#5a3418')+[[0,0],[94.800,0],[0,94.800],[94.800,94.800]].map(([x,y])=>`<g transform="translate(${x} ${y})">`+C(2.600,2.600,2.300,'#f2b03a')+C(2.600,2.600,1.800,'#ffcf62')+C(1.900,2.200,.4,'#3a2010')+C(3.300,2.200,.4,'#3a2010')+L('M1.800 3.200q.8.700 1.600 0','#3a2010',.3)+'</g>').join(''),
  sq:(d,r,c,n)=>{const k=d?['#c8694a','#4f93a0','#b0608a','#7d9a4a'][(r+c*3>>1)%4]:'url(#b-a)',i='#7a4a2a';return R(.12,.12,9.760,9.760,k,1)+R(.8,.8,8.400,8.400,'none',.6,`stroke="${d?'#fff3dc':'#c9803f'}" stroke-width=".25" stroke-dasharray=".8 .6" opacity=".75"`)+(d?(n>.5?[2.500,5,7.500].map(x=>[2.500,5,7.500].map(y=>C(x,y,.4,'#fff',.28)).join('')).join(''):L('M1 3.300h8M1 6.700h8M3.300 1v8M6.700 1v8','#fff',.3,.25)):n>.66?C(5,5,1.700,'#e2b98a',.7)+[[4.500,4.500],[5.500,4.500],[4.500,5.500],[5.500,5.500]].map(([x,y])=>C(x,y,.25,i,.7)).join(''):n>.33?L('M3 4h3.700v1.800q0 1.700-1.800 1.700T3 5.800zM6.700 4.500q1.300 0 1.200 1T6.500 6.500M4 3.200q-.4-.6 0-1.200M5.500 3.200q-.4-.6 0-1.200',i,.3,.35):L('M4.300 5.700a1.500 1.500 0 1 1 1.400 0v1h-1.400zM4.400 7.400h1.200',i,.3,.35))}},
 {defs:grad('a','#faecc6','#e3cb94')+grad('b','#46a6c9','#26769a')+grad('f','#1b5a7a','#08283b'),
  frame:R(0,0,100,100,'url(#b-f)')+along(40,x=>L(`M${x-1.100} 2.700q.3-1.500 2.200-1.600`,'#e9cf96',1.150)+L(`M${x-1.100} 2.900q.5-1 2.200-1.500`,'#9a7440',.2,.8))+R(3.500,3.500,93,93,'#083044')+sides(P(star(2.800,2.800,2.700,.5),'#ff8a5a')+C(2.800,2.800,.35,'#ffd9b8')+C(2.800,1.500,.25,'#ffd9b8')+C(1.700,2.500,.25,'#ffd9b8')+C(3.900,2.500,.25,'#ffd9b8')),
  sq:(d,r,c,n)=>R(0,0,10,10,`url(#b-${d?'b':'a'})`)+(d?[2,4.700,7.400].map((y,i)=>L(wave(y),i%2?'#1a5a78':'#b8ecf8',.35,.5)).join('')+(n>.7?C(3,6,.6,'#dff8ff',.4)+C(4.200,4.500,.35,'#dff8ff',.5):''):n>.7?P('M5 7.300L2.300 4.500Q2.800 2.300 5 2.200t2.700 2.300z','#f0a080',.6)+L('M5 7V2.400M4.700 6.500L3.400 2.900M5.300 6.500L6.600 2.900','#a85a40',.2,.6):n>.45?P(star(5,5,2.600,.45),'#f09a5a',.5):L('M0 3q2.500 1 5 0t5 0M0 6.500q2.500 1 5 0t5 0','#b8924e',.25,.5)+C(3,5,.2,'#8a6430',.6)+C(7,8.300,.2,'#8a6430',.6)+C(7.500,1.500,.2,'#8a6430',.6))},
 {defs:grad('a','#ffffff','#ffe2ec')+grad('b','#f3a3c4','#d873a0')+grad('f','#a98bf0','#f07fb4'),
  frame:R(0,0,100,100,'url(#b-f)')+along(46,(x,w)=>C(x,1.200,.42,'#fff',.6)+C(x+w/2,2.400,.28,'#fff',.5))+R(3.400,3.400,93.200,93.200,'#fff')+sides(P(star(2.900,2.900,2.900,.5),'#ffd83d')+P(star(2.900,2.900,1.700,.5),'#fff6b0')),
  sq:(d,r,c,n)=>R(0,0,10,10,`url(#b-${d?'b':'a'})`)+(d?(n>.55?`<g opacity=".55">${spin(5,P(petal,'#fff0f6'))+C(5,5,.6,'#ffd83d')}</g>`:[0,1,2,3].map(i=>[0,1,2,3].slice(i).map(j=>C(1+j*1.500,9-i*1.500,.45-(3-j+i)*.05,'#fff',.35)).join('')).join('')):n>.6?`<g transform="translate(${n*3-1} 1)scale(.6)rotate(${n*200} 5 5)">${P(petal,'#f58ab4',.7)}</g><g transform="translate(5 ${n*4})scale(.5)rotate(${n*90} 5 5)">${P(petal,'#f58ab4',.55)}</g>`:n>.3?P(star(7.500,2.500,1.100,.4),'#ffc2d8')+P(star(3,7,.8,.4),'#d8c4ff'):'')},
 {defs:grad('a','#f7e0b6','#e4c08a')+grad('b','#b87a4a','#8f5530')+grad('f','#6d3f22','#331a0c'),
  frame:R(0,0,100,100,'url(#b-f)')+sides(L('M0 .9q30 .6 50 0t50 .2M5 2.900q30-.4 60 .1t30-.2','#1f0e06',.2,.5))+R(1.750,1.750,96.500,96.500,'none',.5,'stroke="#f0c75a" stroke-width=".35"')+R(3.500,3.500,93,93,'#f0c75a')+R(3.750,3.750,92.500,92.500,'#2a140a')+sides(P('M2.500.5L4.500 2.500 2.500 4.500.5 2.500z','#f0c75a')+P('M2.500 1.300L3.700 2.500 2.500 3.700 1.300 2.500z','#5a3018')),
  sq:(d,r,c,n)=>{const k=d?'#5a2e14':'#b07e42',y=n*3;return R(0,0,10,10,`url(#b-${d?'b':'a'})`)+`<g ${(r+c*2)%3?'':'transform="rotate(180 5 5)"'}>`+L(`M0 ${1+y*.3}q4 ${.5+n} 10 0M0 ${3+y*.3}q5 ${1+n} 10 .3M0 ${8.700-y*.2}q5-${.6+n} 10-.2`,k,.18,.55)+(n>.72?`<ellipse cx="6" cy="6" rx="1.500" ry=".7" fill="none" stroke="${k}" stroke-width=".2" opacity=".6"/><ellipse cx="6" cy="6" rx=".7" ry=".3" fill="${k}" opacity=".5"/>`:L(`M0 ${5.500+n}q5 ${n} 10-.4`,k,.18,.5))+'</g>'}},
 // Wood: parquet, three planks to a square, laid crosswise on the dark ones.
 {defs:grad('a','#efd09c','#d2a467')+grad('b','#83502e','#54301a')+grad('f','#8a5732','#3f2212'),
  frame:R(0,0,100,100,'url(#b-f)')+sides(P('M0 0h100l-4 4H4z','#fff',.07)+L('M0 0l4 4','#1e0f07',.3)+L('M6 1.200q30 .7 55 0t33 .3M5 2.600q35-.6 60 .1t30-.1','#2a1408',.2,.6))+R(3.500,3.500,93,93,'#1e0f07'),
  sq:(d,r,c,n)=>{const k=d?'#2f180b':'#9a6a34';return R(0,0,10,10,`url(#b-${d?'b':'a'})`)+`<g ${d?'transform="rotate(90 5 5)"':''}>`+[0,1,2].map(i=>R(0,i*3.340,10,3.300,i===(n*3|0)?'#fff':'#000',0,`opacity="${i===(n*3|0)?.1:.05}"`)+L(`M0 ${i*3.340}h10`,k,.22,.7)+L(`M0 ${1+i*3.340}q${3+n*3} ${.6-n} 10 .2M0 ${2.300+i*3.340}q5 ${n-.3} 10-.1`,k,.14,.5)+L(`M${(2+i*3.700+n*4)%9+.5} ${i*3.340}v3.340`,k,.18,.55)).join('')+'</g>'}},
 // Metal: brushed steel plates with screws.
 {defs:grad('a','#eef1f4','#a4adb5')+grad('b','#727c86','#3a4249')+grad('f','#8b949c','#22282d'),
  frame:R(0,0,100,100,'url(#b-f)')+along(23,(x,w)=>L(`M${x-1.100} 2.600l1-1.400M${x+.3} 1.200l1 1.400`,'#dfe5ea',.45,.6))+R(3.400,3.400,93.200,93.200,'#14181b')+sides(C(2.300,2.300,1.700,'#c9d0d6')+C(2.300,2.300,1.350,'#8b949c')+L('M1.300 2.900l2-1.200','#22282d',.4)),
  sq:(d,r,c,n)=>R(.1,.1,9.800,9.800,`url(#b-${d?'b':'a'})`,.35)+[1.500,2.700,3.600,5,6.200,7.300,8.500].map((y,i)=>L(`M${.5+(n*7+i*2.300)%3} ${y}H${7+(n*9+i*1.700)%2.500}`,i%2?'#fff':'#0d1013',.12,i%2?.5:.35)).join('')+L('M.5 9.500V.5h9',d?'#c5cfd8':'#fff',.2,.7)+[[1.100,1.100],[8.900,1.100],[1.100,8.900],[8.900,8.900]].map(([x,y])=>C(x,y,.5,d?'#aab4bd':'#6b757e',.9)+L(`M${x-.3} ${y+.2}l.6-.4`,d?'#2a3036':'#e9edf0',.14)).join('')},
 // Marble: white and green, veined, in a gold band.
 {defs:grad('a','#ffffff','#dfe3e2')+grad('b','#3a7061','#1c4238')+grad('f','#1a3a32','#0b1b17'),
  frame:R(0,0,100,100,'url(#b-f)')+sides(L('M0 1.500q12 1.500 25 0t30 .8 45-.6M20 0q5 2 3 4M70 0q-4 2-1 4','#7fb3a4',.2,.5))+R(3.200,3.200,93.600,93.600,'#e0b04a')+sides(P('M0 0h5L3.200 3.200 0 5z','#e0b04a')+C(2,2,.9,'#fff3cf')),
  sq:(d,r,c,n)=>R(0,0,10,10,`url(#b-${d?'b':'a'})`)+`<g transform="rotate(${(n*4|0)*90} 5 5)">`+L(`M0 ${2+n*3}q2.500-1.500 4 .6T10 ${3+n*4}M4 ${2.600+n*3}q.6 3 3.500 3.600T9 10`,d?'#b9e0d3':'#8d9a9a',.26,.6)+L(`M0 ${7-n}q2 .3 3.200 1.700T6 10M6 0q-.4 1.800 1.200 2.600T10 2`,d?'#8fc4b3':'#b3bcbb',.16,.7)+'</g>'},
 // Ice: cracked blocks with a shine, icicles round the frame.
 {defs:grad('a','#ffffff','#c5e8f6')+grad('b','#8ccfe8','#3f90ba')+grad('f','#bfe9f8','#3a86ae'),
  frame:R(0,0,100,100,'url(#b-f)')+along(34,(x,w)=>P(`M${x-w/2} 0h${w}l-${w/2} ${2.200+(x*7%3)/2.500}z`,'#fff',.75))+R(3.500,3.500,93,93,'#0e3046')+sides(`<g transform="translate(-2.500 -2.500)">${spin(6,L('M5 5V2.600M5 3.400l-.6-.6M5 3.400l.6-.6','#0e3046',.4))}</g>`),
  sq:(d,r,c,n)=>R(.1,.1,9.800,9.800,`url(#b-${d?'b':'a'})`,.7)+P('M1 4.500L4.500 1H6L1 6zM1 7.200L7.200 1h.7L1 7.900z','#fff',d?.35:.8)+(n>.4?`<g transform="rotate(${(n*8|0)*90} 5 5)">${L('M10 6L7.300 6.600 6 8.500 4 9M7.300 6.600L7 4.800M6 8.500l.6 1.500',d?'#e8f9ff':'#6fb4d2',.24,.8)}</g>`:C(7.500,7.300,.5,'#fff',.6)+C(6.400,8.300,.3,'#fff',.6))},
 // Lava: ash and black rock split by glowing cracks.
 {defs:grad('a','#c9b4a5','#98806f')+grad('b','#46291f','#1b0c09')+grad('f','#3a1a12','#0c0302'),
  frame:R(0,0,100,100,'url(#b-f)')+sides(L('M0 2l6-.8 5 1.300 7-1.500 8 1.700 6-1.200 9 1 7-1.500 8 1.500 7-1 8 1.200 7-1.500 9 1.300 6-1 7 .5','#ff5a14',.9,.55)+L('M0 2l6-.8 5 1.300 7-1.500 8 1.700 6-1.200 9 1 7-1.500 8 1.500 7-1 8 1.200 7-1.500 9 1.300 6-1 7 .5','#ffd23d',.3))+R(3.500,3.500,93,93,'#ff6a14'),
  sq:(d,r,c,n)=>{const k=['M0 3l2.500 1L4 3l2 2.500L10 5M4 3l.7-3M6 5.500L5.200 8 6 10','M3 0l.6 2.700L2 5l2.500 2L4 10M4.500 7l3-.7L10 8M2 5L0 5.500','M0 7l3-1 1.500 1.500L7 6l3 .5M7 6L6.500 3 8 0M3 6L2 3.500 0 2.500'][n*3|0];return R(.12,.12,9.760,9.760,`url(#b-${d?'b':'a'})`,.4)+(d?L(k,'#ff4a10',.75,.45)+L(k,'#ffc23d',.24,.95):L(k,'#6a5042',.22,.45)+C(2+n*5,7.500,.4,'#7a6254',.4)+C(7,2+n*2,.3,'#7a6254',.4))}},
 // Gold: polished bars with engraved diamonds, jewels round the frame.
 {defs:grad('a','#fff6c8','#e8bd4c')+grad('b','#c48e24','#7d520c')+grad('f','#f7d56a','#8a5a0e'),
  frame:R(0,0,100,100,'url(#b-f)')+along(20,(x)=>P(`M${x-1} 1.800L${x} .8l1 1-1 1z`,['#d11f3a','#1f8a6a','#2a5fc0'][x*5%3|0])+P(`M${x-1} 1.800L${x} .8v1z`,'#fff',.5))+R(3.400,3.400,93.200,93.200,'#241703')+sides(C(2.200,2.200,1.700,'#fff0b0')+C(2.200,2.200,1.200,'#d11f3a')+C(1.800,1.800,.35,'#ffc4cc')),
  sq:(d,r,c,n)=>R(0,0,10,10,`url(#b-${d?'b':'a'})`)+P('M0 0h10L9 1H1v8l-1 1z','#fff',d?.25:.6)+P('M10 10H0l1-1h8V1l1-1z','#4a2c02',d?.4:.22)+(d?L('M5 2l3 3-3 3-3-3zM5 3.500L6.500 5 5 6.500 3.500 5z','#ffe28a',.2,.6):n>.5?P('M1 6.500L6.500 1H8.300L1 8.300z','#fff',.4):L('M2.500 2.500h5v5h-5z','#b07f1c',.18,.5))},
 // Garden: a mown lawn with daisies, inside a hedge.
 {defs:grad('a','#d2ea94','#a8cd60')+grad('b','#649f44','#3c742a')+grad('f','#2f6a27','#143611'),
  frame:R(0,0,100,100,'url(#b-f)')+along(40,(x)=>C(x,1.300+(x*3%1),1.350,x*7%2<1?'#3f8432':'#2a5f22'))+along(13,(x)=>spin(5,C(x,1,.5,'#fff'),x,1.700)+C(x,1.700,.4,'#ffd23d'))+R(3.500,3.500,93,93,'#6b4526'),
  sq:(d,r,c,n)=>R(0,0,10,10,`url(#b-${d?'b':'a'})`)+[0,2,4].map(i=>R(i*2,0,2,10,'#fff',0,'opacity=".07"')).join('')+[[2,8.500],[7.500,3],[4.500,5.500],[8.300,9]].map(([x,y])=>L(`M${x} ${y}l-.5-1.200M${x} ${y}v-1.500M${x} ${y}l.5-1.200`,d?'#2a5c1c':'#7fae3e',.2,.75)).join('')+(n>.62?`<g transform="translate(${n*3} ${3-n*2})" opacity=".9">${spin(6,C(3,1.900,.55,d?'#fff':n>.8?'#ff9ac0':'#fff'),3,3)+C(3,3,.5,'#ffc21a')}</g>`:'')},
 // Space: stars, planets and shooting stars.
 {defs:grad('a','#a49bdb','#7269b2')+grad('b','#282358','#0c0a24')+grad('f','#2d2168','#070514'),
  frame:R(0,0,100,100,'url(#b-f)')+along(26,(x)=>C(x,1+(x*13%2),.12+(x*7%3)/9,'#fff',.9))+R(3.500,3.500,93,93,'#6f5be0')+sides(C(2.300,2.300,1.500,'#ff9a4a')+`<ellipse cx="2.300" cy="2.300" rx="2.300" ry=".6" fill="none" stroke="#ffe2b0" stroke-width=".35" transform="rotate(-20 2.300 2.300)"/>`),
  sq:(d,r,c,n)=>R(0,0,10,10,`url(#b-${d?'b':'a'})`)+[1,2,3,4,5,6].map(i=>C((n*37*i)%9+.5,(n*53*i+i*2)%9+.5,.12+(i%3)*.08,'#fff',d?.85:.7)).join('')+(d?n>.75?C(6.700,3.200,1.300,'#e0704a',.75)+`<ellipse cx="6.700" cy="3.200" rx="2.200" ry=".5" fill="none" stroke="#ffd9a0" stroke-width=".25" opacity=".8" transform="rotate(-18 6.700 3.200)"/>`:n>.5?C(3,6.800,1.200,'#4aa0e0',.7)+C(2.600,6.400,.4,'#c9ecff',.6):n<.2?L('M8.500 1.500L5 4','#bcd4ff',.25,.7)+C(5,4,.3,'#fff'):'':n>.6?C(7,6.800,1.200,'#e9e4ff',.55)+C(6.600,6.500,.3,'#8f86c9',.6)+C(7.500,7.200,.22,'#8f86c9',.6):'')},
 // Chocolate: white and milk chocolate pieces, sprinkles on the frame.
 {defs:grad('a','#fff3d6','#ecd2a0')+grad('b','#8f5236','#5c2d1a')+grad('f','#ffb3cd','#ee7fa8'),
  frame:R(0,0,100,100,'url(#b-f)')+along(30,(x)=>L(`M${x-.5} ${1.200+(x*3%1.200)}l1 ${(x*7%2-1).toFixed(2)}`,['#fff','#5fd0e0','#ffe23d','#8a5ae0','#5c2d1a'][x*3%5|0],.55))+R(3.400,3.400,93.200,93.200,'#3a190d'),
  sq:(d,r,c,n)=>R(.15,.15,9.700,9.700,`url(#b-${d?'b':'a'})`,.8)+P('M.4.4h9.200L8.300 1.700H1.700v6.600L.4 9.600z','#fff',d?.2:.65)+P('M9.600 9.600H.4l1.300-1.300h6.600V1.700L9.600.4z','#2a0f05',d?.35:.16)+(d?n>.6?L('M3 5q1-1.700 2 0t2 0','#c98a63',.35,.6):'':n>.55?`<g opacity=".7">${L('M3 4l.8.5','#ff7fae',.4)+L('M6.500 3l-.3.900','#5fc0d0',.4)+L('M5 6.500l.9-.2','#e0b020',.4)+L('M3.500 7l.2-.9','#8a5ae0',.4)}</g>`:'')},
 // Neon: glowing lines on black glass.
 {defs:grad('a','#5b49a3','#392b70')+grad('b','#1d1244','#0a0520'),
  frame:R(0,0,100,100,'#080413')+R(1.500,1.500,97,97,'none',2,'stroke="#ff3fc0" stroke-width="1.700" opacity=".3"')+R(1.500,1.500,97,97,'none',2,'stroke="#ff9ae2" stroke-width=".45"')+R(3.300,3.300,93.400,93.400,'none',.5,'stroke="#3df0ff" stroke-width=".9" opacity=".35"')+R(3.500,3.500,93,93,'#3df0ff'),
  sq:(d,r,c,n)=>{const k=d?'#3df0ff':'#ff6ad5',m=d?['M5 2.500L7.500 7h-5z','M3 3l4 4M7 3L3 7','M5 2.700a2.300 2.300 0 1 0 .01 0z','M3 3h4v4H3z'][n*4|0]:'';return R(0,0,10,10,`url(#b-${d?'b':'a'})`)+L('M.6.6h8.800v8.800H.6z',k,.7,.18)+L('M.6.6h8.800v8.800H.6z',k,.16,.8)+(d?L(m,'#ff3fc0',.8,.14)+L(m,'#ff8ade',.2,.5):'')}},
 // Stained glass: coloured panes held in lead.
 {defs:grad('f','#5a6068','#23272c'),
  frame:R(0,0,100,100,'url(#b-f)')+along(23,(x,w)=>P(`M${x} .6L${x+w/2-.3} 2 ${x} 3.200 ${x-w/2+.3} 2z`,['#d8433f','#f0b02e','#3f9a5a','#3a78c8','#8a4ab8'][x*3%5|0]))+R(3.500,3.500,93,93,'#15181c'),
  sq:(d,r,c,n)=>{const k=d?['#2f5fa8','#7a3a8a','#2a7a5c','#a8383c']:['#fbe6a8','#cfe8f2','#f6cfd2','#d6ecc4'],j=n*4|0,q=i=>k[(i+j)%4];return P('M0 0h10L5 5z',q(0))+P('M10 0v10L5 5z',q(1))+P('M10 10H0L5 5z',q(2))+P('M0 10V0l5 5z',q(3))+P('M5 2.200L7.800 5 5 7.800 2.200 5z',q(j+1))+P('M0 0h10L0 10z','#fff',d?.1:.25)+L('M0 0l10 10M10 0L0 10M5 2.200L7.800 5 5 7.800 2.200 5z','#1c2024',.2,.5)+L('M0 0h10v10H0z','#1c2024',.3,.9)}},
 {defs:'',frame:R(0,0,100,100,'#141414')+R(3.500,3.500,93,93,'#f2f2f2')+R(3.800,3.800,92.400,92.400,'#141414'),sq:d=>R(0,0,10,10,d?'#6a6a6a':'#f2f2f2')}];
// The top left corner of board t, as a picture. Its gradients get names of their own, so many can be on one page.
const cell=(a,t,r,c)=>{const n=(Math.sin((r*8+c+1)*12.9898+t*7)*43758.5453%1+1)%1;return`<svg x="${4+c*11.5}" y="${4+r*11.5}" width="11.5" height="11.5" viewBox="0 0 10 10">${a.sq((r+c)%2===1,r,c,n)}</svg>`};
const boardThumb=t=>{const a=ART[t];return`<svg viewBox="0 0 50 50" aria-hidden="true"><defs>${a.defs}<clipPath id="b-ring"><path clip-rule="evenodd" d="M0 0h100v100H0zM3.500 3.500v93h93v-93z"/></clipPath></defs>${a.frame+Array.from({length:16},(_,i)=>cell(a,t,i>>2,i&3)).join('')}</svg>`.replace(/([#"])b-(\w)/g,`$1b${t}-$2`)};
// rows is 8, or 16 for long chess: there the frame is its top half, two slices of its side and its bottom half, stacked.
const boardArt=(t,rows=8)=>{const a=ART[t];let s='';
  const tall=8+rows*11.5,part=(y,from,h)=>`<svg y="${y}" width="100" height="${h}" viewBox="0 ${from} 100 ${h}">${a.frame}</svg>`,frame=rows===8?a.frame:part(0,0,50)+part(50,27,46)+part(96,27,46)+part(142,50,50);
  for(let r=0;r<rows;r++)for(let c=0;c<8;c++)s+=cell(a,t,r,c);
  return`<svg id="art" viewBox="0 0 100 ${tall}" aria-hidden="true"><defs>${a.defs}<clipPath id="b-ring"><path clip-rule="evenodd" d="M0 0h100v100H0zM3.500 3.500v93h93v-93z"/></clipPath></defs>${frame+s}</svg>`};
return{BOARDS,EXTRA,boardArt,boardThumb}})();
