// The 56 bots, easiest first: six per theme, then two more grandmasters. Portraits are flat cartoon busts in a 100x100 box. People face forward, lit from the left; the left half of a face is drawn once and mirrored.
const {BOTS,THEMES,face}=(()=>{
const THEMES=['Fantasy','Vampire','Christmas','Medieval','Robotic','Living objects','Ocean','Anime','Grandmasters'].map(t=>[t]);
// name|what it is|base|skin|hair|hairstyle|iris|expression|beard|clothes|extras
const BOTS=`Gorzug|orc brute|o|#6f7f4e|#1b1613|K|#ffb01f|a||#2c2623|orcears,warplate,warpaint,scars
Karn|undead captain|bone|#d8d0b4||||||#2a2624|
Brannok|dwarf berserker|w|#c98d6c|#8a3216|S|#8fc4e0|a|l|#33291f|warpaint,scars,helm,warplate
Faelar|hooded wraith|f|#c9cfd0|#dfe6ea|C|#9ff0ff|a||#1d2a30|hoodup,ghost
Ignara|dragonborn warlord|o|#8f2a1f|#1b0c0a|B|#ffd21f|a||#1f1614|horns,scales,warplate,scars
Aldwyn|dark sorcerer|f|#cdb9a6|#c9ccd0|Cl|#8dffb0|a|l|#1c1a22|hood,ironcrown,ghost,scars
Milo|fledgling|f|#e9dcd8|#4a2d1e|M|#b3262e|v||#3a3540|vest
Sable|night huntress|f|#dccfcf|#1b1518|Fl|#c2272d|v||#7a1a2c|hood,lips
Orlo|crypt dweller|m|#c3c4b6|#77756a|B|#d9a51f|v||#2c2a28|bigears,old,cape
Carmine|countess|f|#f0e2df|#1a0f12|Cl|#b01e2c|v||#6d0f1f|cape,choker,lips
Valeria|bat queen|f|#e2d5dc|#c9c6d2|Fl|#d11f3a|v||#1d1420|batwings,crown,choker,lips
Vesper|the first count|m|#e4d8d4|#141114|W|#e01b24|v|g|#17121a|cape,medal
Flurry|snowman|snow||||#222|s||#c4262e|
Jingle|toy-shop elf|f|#f8caa6|#c4622a|S|#3fa35a|h||#1f9148|elfears,elfhat
Prancer|reindeer|deer||||#222|s||#b3202a|
Crackle|nutcracker|m|#edbd98|#f3f0ea|S|#2f5f9a|g|g|#b3202a|soldier,braid
Holly|Mrs Claus|w|#f1c9ae|#eeeef0|Ul|#5a8a6a|s||#b3202a|glasses,old,fur
Santa|Father Christmas|w|#edb898|#f7f7f8|S|#4a86b8|s|l|#c01f2a|santahat,old
Tilda|milkmaid|f|#efc4a0|#c98f3f|Cl|#6a8f5a|s||#7d6a4a|coif,vest
Perkin|court jester|f|#f4cda8|#6a3416|S|#3a8f5a|h||#7a2fa0|ruff,jester
Anselm|monk|w|#e8b48c|#6a4324|T|#6a4a2c|s||#7a4a2a|cowl
Rowan|outlaw|m|#d79a70|#6b3416|S|#4f9a4a|n|f|#2f7a3c|hoodup
Garrick|knight|m|#e8b48e|#7a4a24|S|#3f7fb0|n|f|#5a7fae|plume,visor,armor
Matilda|queen|f|#f8d3b8|#b8401c|Cl|#2f9a8a|s||#a01848|crown,ermine,lips,earring
Bolt|tin robot|tin|#a9b7bf|||#ffc247|s||#7d8c96|
Dot-E|helper droid|dome|#eef2f5|||#45e0ff|s||#d5dde3|
Cass|android|f|#e2c3b2|#d9dde2|P|#38b6ff|n||#e6eaee|panels
Forge|foundry unit|forge|#c9822c|||#ff5a1f|a||#4a4f55|
Seraph|chrome oracle|f|#bcc8d4||B|#7ff0ff|n||#8795a3|chrome,panels
Nexus|war engine|skull|#59636d|||#ff2a2a|a||#2a3036|
Earl|teapot|teapot|#5f8fc4|#2d4a70|B|#3b5f3a|s||#fff|monocle
Wick|candle|candle|#f1e3c0|#8a6a3a|B|#a5662a|s||#b98a2c|
Tock|alarm clock|clock|#f4ecd8|#4a3420|B|#4a6f9a|n|m|#c2382e|
Watt|light bulb|bulb|#ffe9a0|#8a6a20|B|#c27a1a|g||#8b9299|
Folio|spellbook|book|#7c3b2a|#2a120c|B|#d9a52c|n||#d9b45a|glasses
Rampart|living rook|rook|#e9dcc0|#6a5638|B|#5a4a3a|a||#cdbb95|
Barnaby|sea captain|w|#e8b08c|#eef0f2|S|#3f86b8|s|f|#23407a|peacoat,captain
Pinch|crab|crab|#dd4f2a|||#222|s||#a8321a|
Inkwell|octopus|octo|#9a4fa3|||#f0b429|n||#7a3a85|
Lumen|anglerfish|angler|#2f4756|||#bff7ff|a||#1c2f3b|
Razor|great white|shark|#7d8f9b|||#111|a||#dfe7ea|
Triton|sea king|m|#c9d3b4|#1f6f70|Cl|#ffd24a|a|l|#1f5a70|coralcrown
Hana|class president|a|#ffe3d3|#f07fa8|Fl|#d6447a|s||#34457f|sailor,ribbon
Ren|spiky hero|a|#ffdcc2|#f5c22b|M|#2f86d6|g||#e2662a|vest
Yuki|fox spirit|a|#fff0ea|#eef0fa|Fl|#8a5ad6|s||#d23f4f|foxears,robe
Kaito|shadow ninja|a|#f6d3b8|#23283f|M|#33a07a|a||#2b3047|ninja
Akari|mech pilot|a|#ffe0cc|#d8392f|Cl|#e08a1f|n||#e9ecf2|pilot,headset
Shiro|silver rival|a|#fbe6dc|#c4cbe0|M|#d3232f|a||#23202e|scar,cape
Judit|Judit Polgár|f|#f2c6a4|#7a3018|Cl|#6f8f9a|s||#7a5a48|blazer,lips
Vishy|Viswanathan Anand|m|#b08060|#1d1614|S|#3a2010|s||#4a4650|openshirt,specs
Garry|Garry Kasparov|m|#dda880|#a3a19e|R|#5a6a5a|n||#27467e|bluesuit
Levy|Levy Rozman of GothamChess|m|#f0c09c|#3a241a|V|#5a4024|s|f|#8a1f3f|floral,specs
Hikaru|Hikaru Nakamura|m|#e8b88e|#1c1615|H|#3a2014|s|k|#3a4252|orangeshirt
Magnus|Magnus Carlsen|m|#f2c4a2|#94673c|Q|#5a8098|s|s|#363b48|blazer
Gilad The Master|grandmaster|m|#e6b08a|#2a1a14|S|#4f8a5a|s|s|#1f3f8a|suit,medal,crown
Malcolm|chess engine|m|#efc9ae|#e4e8ee|Q|#19c8f5|n||#20283a|blazer,panels,headset`.split('\n').map(l=>l.split('|'));

const K='#2a1712';
const G=(d,g,o=1)=>`<path d="${d}" fill="url(#${g})" opacity="${o}"/>`;
const INK='';
const P=(d,c,g='form')=>`<path d="${d}" fill="${c}"/>`+G(d,g).replace('/>',INK+'/>');
const E=(x,y,a,b,c,g='form')=>{const s=`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="`;return s+c+'"/>'+(g?s+`url(#${g})" ${INK}/>`:'')};
const S=(x,y,a,b,g='sock')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#${g})"/>`;
const L=(d,w,c=K,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
const M=s=>s+`<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;
const gold='url(#gold)',steel='url(#steel)';

const HEAD={f:'M50 15C36 15 28.500 25 28.500 40c0 6 .6 12 2 17 2.200 8 8.500 15 14 18 3.500 1.800 7.500 1.800 11 0 5.500-3 11.800-10 14-18 1.400-5 2-11 2-17C71.500 25 64 15 50 15z',
 m:'M50 15C36 15 28 24 28 39c0 7 .5 13 1.500 18.500 1.500 8 6.500 14.500 13 17.800 4.500 2.200 10.500 2.200 15 0 6.500-3.300 11.500-9.800 13-17.800C71.500 52 72 46 72 39 72 24 64 15 50 15z',
 w:'M50 16C34 16 26.500 26 26.500 41c0 7 .3 13 1.500 18.500 2 9 10 17 22 17s20-8 22-17c1.200-5.500 1.500-11.500 1.500-18.500C73.500 26 66 16 50 16z',
 o:'M50 17c15 0 22 8 22 20 1 8 2 15 3 24-2 11-13 18-25 18s-23-7-25-18c1-9 2-16 3-24 0-12 7-20 22-20z',
 a:'M50 17C36 17 28.500 27 28.500 41c0 8 1 14 4 19 3.500 6 10 11.500 14.500 14 2 1.100 4 1.100 6 0 4.500-2.500 11-8 14.500-14 3-5 4-11 4-19C71.500 27 64 17 50 17z'};
// A bumpy outline: each pair of points is joined by an outward arc.
const curly=(...pts)=>pts.map((q,i)=>(i?'A5.500 5.500 0 0 1 ':'M')+q).join('')+'z';
const HAIR={S:'M72.500 47C72.500 41 71 36 68 32 58 33 48 31 41 26 38 30 34 32 32 34 29.500 38 28 42 27.500 47 24.500 40 24 30 27 22 31 12 40 8 51 8c13 0 22 7 24 18 1 8 0 15-2.500 21z',
 W:'M72.500 47C72.500 40 71 34 67 28 61 26 55 27 50 32 45 27 39 26 33 28 29 34 27.500 40 27.500 47 24 38 24 28 28 20 33 11 41 8 50 8s17 3 22 12c4 8 4 18 .5 27z',
 U:'M72 44C71 36 68 30 62 26 55 22 45 22 38 26 32 30 29 36 28 44 24 34 25 8 50 8s26 26 22 36z',
 C:'M73 54C73 42 70 33 62 28 57 25 52 21 50 17 48 21 43 25 38 28 30 33 27 42 27 54 22 44 22 28 28 19 33 11 41 7.500 50 7.500S67 11 72 19c6 9 6 25 1 35z',
 F:'M73 54C73 46 72 40 70 34 58 36.500 42 36.500 30 34 28 40 27 46 27 54 22 44 22 28 28 19 33 11 41 7.500 50 7.500S67 11 72 19c6 9 6 25 1 35z',
 M:'M72.500 48C72 42 70 37 67 33 64 36 61 35 59 31 56 36 51 36 48 31 45 36 40 36 38 32 35 36 31 38 30 41 28.500 43 28 45 27.500 48 24 42 23 36 24 31 21 30 20 28 19 25 22 25 24 24 25 22 24 19 24 16 25 13 28 15 31 15 33 13 35 9 38 6 42 4 43 7 45 8 48 8 51 6 55 4 59 4 59 7 61 9 64 10 68 9 72 10 75 13 74 16 75 19 77 22 79 24 81 25 82 27 80 29 78 31 77 34 77 40 75 44 72.500 48z',
 T:'M28 45C25 34 28 25 35 23c9-3 21-3 30 0 7 2 10 11 7 22-1-6-3-10-6-13-9-3-23-3-32 0-3 3-5 7-6 13z',
 H:'M72 46C72 41 71 37 69 33 66 30 64 28 61 27 54 29 46 29 39 27 35 29 32 32 31 35 29 38 28.500 42 28 46 25 38 25 30 27 23 28 19 30 16 32 14 34 11 37 9 40 8 42 5 45 5 47 7 49 4 53 4 55 7 58 5 61 6 63 9 66 10 69 13 70 16 74 21 76 35 72 46z',
 R:'M72 46C72 40 71 34 68 29 64 24 60 22 57 23 53 25 47 25 43 23 40 22 36 24 32 29 29 34 28 40 28 46 25 38 25 28 29 21 34 13 42 10.500 50 10.500s16 2.500 21 10.500c4 7 4 17 1 25z',
 V:'M72 46C72 40 71 35 68 31 60 28 52 31 44 29 38 28 34 31 32 34 29 38 28 42 28 46 24 38 24 27 28 19 32 9 42 5 53 5 65 5 73 11 75 21c2 9 0 17-3 25z',
 Q:curly('27 47','23 38','22 28','26 19','33 11','42 6','52 5','61 7','69 12','75 20','78 29','76 39','73 47','69 37','62 33','54 35','47 30','40 34','33 32','30 39'),K:'M44 20Q38 4 48-2q14 2 9 22z'};HAIR.P=HAIR.U;
const strands='<path d="M33 22C39 14 48 11 58 13 49 15 40 17 33 22z" fill="#fff" opacity=".28"/>',curls=L('M31 24q5-6 9 0M42 17q6-6 9 1M54 15q7-4 9 3M65 23q7-2 7 5M35 29q4-5 8-1M48 25q5-5 9 0M60 28q5-3 7 2',1.300,'#2a1408',.38);
const hair=(d,c)=>P(d,c,'hair')+(d===HAIR.Q?curls:strands);

const soft=o=>o[2]!=='a'&&o[5][1]==='l'&&!o[8]&&!/elf/.test(o[1])||/lips/.test(o[10]||''); // slimmer brows, lashes, coloured lips
const brute=o=>M(E(39.5,48,8,6,'#1a0c0a',0)+E(40,48.5,5.2,3.3,o[6],0)+S(40,48.5,9,7,'glow')+E(40.800,48.500,1,2.800,'#140a0c',0))+P('M27 39q11-6 23 1 12-7 23-1 0 5-2 9-10-5-17 0h-8q-7-5-17 0-2-4-2-9z',o[3])+L('M36 34q6-2 10 2M64 34q-6-2-10 2M50 41v5M47 42l-1 4M53 42l1 4',1,'#2b0f16',.55)+P('M45 47h10l6 11q-3 4.500-11 4.500T39 58z',o[3])+M(E(45.500,58.500,2.200,1.700,'#1a0c0a',0))+
  '<path d="M33 67q17-6 34 0-2 10.500-17 10.500T33 67z" fill="#2a0a0a" stroke="#2b0f16"/>'+[36,41,46,51,56,61].map((x,i)=>`<path d="M${x} ${65-(i>0&&i<5)*.9}l3.500-.2-1.500 ${i%2?4.500:3}z" fill="#d9c795"/>`).join('')+M(P(o[7]==='g'?'M37 73q-3-4-2-10 4 3 5 9z':'M35 73q-6-8-2-18 5 6 7 17z','#e6d6a6'))+L('M43 81q7 2 14 0M31 60q-2 5 1 9M69 60q2 5-1 9',1,'#2b0f16',.45);

const D='#3b1420',shape=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
function eyes(o){const[, ,base,skin,h,,iris,ex]=o,cross=ex==='a'||ex==='v',calm=ex==='n',thin=soft(o),brow=/Kasparov/.test(o[1])?'#40302a':h||D;
  if(base==='a')return M('<g transform="translate(7.400 8.800)scale(.82)">'+E(40,49,5.600,6.600,'#fff',0)+E(40.500,49.500,4.300,5.800,iris,0)+E(40.500,49.500,4.300,5.800,'url(#anime)',0)+E(40.500,49,1.800,2.800,'#1a1020',0)+E(38.700,46.200,1.500,1.800,'#fff',0)+shape('M32 48.500q2-7.800 9-7.600 5.500.2 7.500 6.600-3.200-4-7.700-4-5 0-8.800 5z',D)+`<g transform="rotate(${cross?13:-4} 40 38)">${shape('M33 38.500q7-4 14-1-7-1-13.500 2.600z',h)}</g></g>`);
  return M(shape('M34.500 46.500C36 42.300 44 41.300 46.500 47 44 50.600 37 50.600 34.500 46.500z','#fff')+E(40.700,46.500,/sea king/.test(o[1])?2.900:2.700,2.700,iris,0)+E(40.700,46.500,/sea king/.test(o[1])?.7:1.400,/sea king/.test(o[1])?2.500:1.400,'#1d0f14',0)+E(39.800,45.500,.75,.75,'#fff',0)+
    (cross||calm?shape('M33.800 46.200C35.500 41 44.500 40.500 47 47.300 42 '+(cross?'45.300 38 44.300':'44.600 38 44')+' 33.800 46.200z',skin)+shape('M33.800 46.200C38 '+(cross?'43.600 43 44.300':'43.200 43 43.600')+' 47.200 47.500 42.500 '+(cross?'45.900 38 45.100':'45.100 38 44.700')+' 33.800 46.200z',D):shape('M33.800 46.800C35.500 41.300 44.500 40.500 47.200 47.300 44 43.500 37 43.200 33.800 46.800z',D))+
    (thin&&!/glasses/.test(o[10])?shape('M35.300 45l-3.300-1.600 2 3.200z',D):'')+L('M37 50.300q4 1.400 8-.3',.6,D,.25)+
    `<g fill="${brow}" transform="rotate(${cross?13:calm?4:-3} 41 38)translate(0 ${cross?.8:calm?0:-1})"><path d="${thin?'M33.500 38.500C36.500 35 42 35 46 37.500 41.500 36.900 37 37 33.500 38.500z':'M33 39.500C36 35.300 42 35.300 46.500 38.300 46.600 39.700 46.200 40.400 45.500 40.400 41.500 38.300 37 38.200 33 39.500z'}"/></g>`)}
function mouth(o){const ex=o[7],lip=(o[10]||'').includes('lips')?'#b01f35':'#c4564f',fang=ex==='v'?M(shape('M45.300 66.300l1.100 3.200 1.300-2.700z','#fff')):'';
  if(o[2]==='a')return ex==='g'?shape('M46 63.500q4 1 8 0-.6 4.200-4 4.200t-4-4.200z','#8c2430')+shape('M46.400 63.800q3.600.8 7.200 0l-.4 1.300h-6.400z','#fff'):L(ex==='s'?'M46.800 65q3.200 2 6.400 0':'M47.300 66h5.400',1,D);
  if(ex==='h'||ex==='g')return shape('M44.500 64q5.500 1.300 11 0-.8 4.600-5.500 4.600t-5.500-4.600z','#7a1c2c')+shape('M45 64.300q5 1.100 10 0l-.6 1.700q-4.400 1-8.800 0z','#fff');
  if(soft(o))return shape('M45 65.300q2.700-1.900 5-1 2.300-.9 5 1-2.200 3.200-5 3.200t-5-3.200z',lip)+L('M45 65.300q5 1.300 10 0',.8,D,.75)+fang;
  return L({s:'M45 65.300q5 2.700 10 0',a:'M45.500 66.800q4.500-2 9 0',v:'M45 65.700q5 1.800 10 0'}[ex]||'M45.500 66q4.500.5 9 0',1.300,D)+shape('M47 69.500q3 1.200 6 0-3 2.200-6 0z',D,.18)+fang}
const nose=o=>o[2]==='a'?L('M49.200 57.500q.8.700 1.600 0',.9,D,.55):shape('M51 43c1 5 2.600 8.500 4.300 11.500 1 2-.6 3.600-3.300 3.700 1-4-.5-9-1-15.200z','#5a1040',.12)+M(L('M46.300 57.900c-1.500-.5-1.600-2.500-.4-3.300',1,'#7a2a24',.45)+E(48.200,58.200,.9,.55,'#5a1a1c',0).replace('/>',' opacity=".6"/>'))+S(49.500,54.500,2,2,'shine');
const wrinkles=M(L('M31.500 45l2-.6M31.500 48l2 .4M37 52.300q3.500 1.700 7 0M43.500 59.500q-2.800 2.300-2.700 5.500',.9,D,.28))+L('M41 29q9-1.600 18 0M42 32.500q8-1.300 16 0',.9,D,.24);
const JAW='-2 5-3.500 8-6 10.500-4 2.500-9 3-15.500 3s-11.500-.5-15.500-3C32 54 30.500 51 28.500 46z',FULL='M28.500 46C29 58 32 68 38 74c7 6 17 6 24 0 6-6 9-16 9.500-28'+JAW,clip=(h,x)=>`<g clip-path="url(#in-${h})">${x}</g>`;
const beards={s:(c,h)=>clip(h,shape(FULL,c,.28)),k:(c,h)=>clip(h,shape(FULL,c,.22)+shape('M41.500 63c3-3.800 14-3.800 17 0 2 5 1.500 9.500-1.500 14H43c-3-4.500-3.500-9-1.500-14z',c,.72)+E(50,66,4.600,1.700,'#c98672',0)),f:c=>P(FULL,c,'beard'),l:c=>P('M28.500 46C28 60 31 74 37 84c4 8 9 13 13 15 4-2 9-7 13-15 6-10 9-24 8.500-38'+JAW,c,'beard'),g:c=>P('M45 70q5 2 10 0 0 8-5 11-5-3-5-11z',c,'hair'),m:()=>''};
const moust=c=>`<g fill="${c}">${M('<path d="M50.200 60.300c-3-1.600-7-1-9.700 1.900-1 1.200-2.300 1.700-3.500 1.500 1.500 2.900 5.500 3.200 8.500 1.900 2-.8 3.700-1.300 4.700-1.300z"/>')}</g>`;
const features=o=>{if(o[2]==='o')return brute(o);const hairy=/[flgm]/.test(o[8]);return(o[7]==='v'?'':M(S(35,o[2]==='a'?58:56,5,3.500,'blush')))+eyes(o)+nose(o)+(o[8]?beards[o[8]](o[4],o[2]):'')+(hairy?`<g transform="translate(0 2)">${mouth(o)}</g>`+moust(o[4]):mouth(o))};
const body=c=>P('M12 100C13 88 20 84 30 81.500L41 77.500Q50 85.500 59 77.500L70 81.500C80 84 87 88 88 100z',c,'cloth');

// Things worn or grown. XB is drawn behind the head, XF in front.
const XB={plume:()=>P('M43 12C38 2 44-3 50-3s12 5 7 15z','#e8203c','hair'),wings:()=>M('<path d="M40 82Q8 74 2 40q-1-20 12-22 18 6 27 50z" fill="#d9f5ee" opacity=".55"/>'+L('M40 78Q18 58 8 28M38 72Q22 48 18 24M36 82Q14 74 5 52',.6,'#fff',.8)),
 batwings:()=>M(P('M42 84Q30 40 2 12q4 16-1 22 7 4 5 14 8 0 9 11 8-1 10 9z','#33202c')+L('M40 80Q24 44 2 13M40 80Q20 56 6 48M40 80Q26 66 15 59',.9,'#000',.5)),
 cape:o=>P('M50 100L14 94 12 44q12 10 22 30l16 12 16-12q10-20 22-30l-2 50z','#7d0f1f','cloth')+M(L('M12 44q12 10 22 30',1.6,o[9])),
 horns:()=>M(P('M36 26Q20 22 18 2q10 12 24 15z','#4a3a30')+L('M22 13l4-2M26 18l4-3M31 22l3-4',.8,'#000',.4)),
 foxears:o=>M(P('M29 30Q24 10 28 2q12 6 17 16z',o[4],'hair')+'<path d="M31 24q-3-10-1-15 7 5 10 11z" fill="#f3a5b0"/>'),
 mail:()=>P('M50 8Q24 9 26 46l-6 40h60l-6-40Q76 9 50 8z','#6f7880')+G('M50 8Q24 9 26 46l-6 40h60l-6-40Q76 9 50 8z','mesh'),
 ribbon:()=>P('M50 13Q34-3 30 5q-2 9 20 8zM50 13Q66-3 70 5q2 9-20 8z','#d3243c'),
 flowers:()=>'',elfears:o=>M(P('M33 57C24 56 14 46 9 33 18 34 28 37 33 42z',o[3])+shape('M29 53C23 51 17 45 13.500 37 20 39 26 41 29 44z','#8a2f30',.28)),orcears:o=>M(P('M30 54Q18 52 9 38q12-1 22 6z',o[3])+L('M14 41l4 4M12 39l1 5',1,'#2b0f16',.5)),ghost:()=>S(50,46,52,56,'cyan'),bigears:o=>M(P('M31 56Q14 54 3 28q16 0 29 12z',o[3])+S(20,42,9,6))};
const flower=(x,y,c)=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-2.6}" rx="1.700" ry="2.600" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')+E(x,y,1.4,1.4,'#f5c93a');
const spikes=[[8,84,-34],[17,80,-16],[27,81,-2]].map(([x,y,a])=>`<g transform="rotate(${a} ${x} ${y})">${P(`M${x-3.500} ${y+2}L${x} ${y-14}l3.500 16z`,'url(#iron)')}</g>`).join('');
const lapels=o=>M(P('M38 77l-12 6 14 17h7z',o[9],'hair')+L('M38 78l9 21',.8,'#000',.3));
const XF={warplate:()=>M(spikes+P('M0 100q1-20 18-20 14 0 17 20z','url(#iron)')+L('M4 95q13-7 29-1M7 88q11-5 22-2',1.100,'#000',.6)+[8,18,28].map(x=>E(x,97,1.300,1.300,'#a7a29a')).join('')+L('M12 84l5 7M24 84l-2 5',.8,'#d8cfc2',.5))+P('M33 80q17 10 34 0l5 20H28z','url(#iron)')+L('M50 86v14M38 85l3 15M62 85l-3 15',1,'#000',.55)+P('M44 86h12v6l-3 2v4h-6v-4l-3-2z','#d9cda8')+M(E(47.500,90,1.400,1.500,'#1a0c0a',0)),
 warpaint:o=>o[2]!=='o'?M(shape('M31 51.500l8 1.500v2l-7.500-1zM32 56l7 1.200v2l-6.300-1z','#a01c1c',.85)):`<g fill="#e9e2d0" opacity=".8"><path d="M33 26l5-3 4 22-5 1zM42 22l4-1 1 17-3 1zM33 54l4-1 3 17-4-3z"/><path d="M60 57l8-3-1 4-7 3zM60 63l7-3-1 4-6 2z"/></g>`,
 scars:o=>L('M62 27l-4 13'+(o[8]?'':'M60 52l6 13M34 60l6 4'),1.800,'#e8a490',.8)+L('M59 31l5 1.500M57.500 36l5 1.500'+(o[8]?'':'M60 57l4.500-2M62.500 62l4.500-2'),1,'#2b0f16',.7),
 nosering:()=>L('M47.500 61q-1 5 2.500 5t2.500-5',1.500,'#c9a04a'),
 ghost:o=>M(S(40.500,46.500,9,8,'cyan'))+(o[8]?'':shape('M34 52l2 13 1.500-12.500zM55 52.500l1.500 15 2-15zM61 51l2 9 1-9.500z','#aef6ff',.55)),
 ironcrown:()=>P('M27 32L22 6l9 13 5-19 7 17 7-21 7 21 7-17 5 19 9-13-5 26q-23-9-46 0z','url(#iron)')+L('M28 28q22-8 44 0',1,'#d8cfc2',.5)+S(50,24,7,7,'cyan')+E(50,24,2,3,'#8dffb0'),flowers:()=>L('M29 29q21-16 42 0',1.4,'#3f6b34')+[[30,28],[39,22],[50,19.500],[61,22],[70,28]].map(([x,y],i)=>flower(x,y,i%2?'#fff':'#f0a0c0')).join(''),
 vest:()=>L('M41 77l9 14 9-14',2.4,'#000',.4)+L('M50 91v9',1.4,'#000',.4),robe:()=>P('M39 76l11 15 11-15 5 3-13 21h-6L34 79z','#efe6d6','cloth'),
 helm:()=>P('M27 38Q25 9 50 9t23 29q-23-9-46 0z',steel)+P('M26 34q24-9 48 0l.5 5q-24.500-8-49 0z',gold)+P('M46 9h5l-2.500 26-3.500 13-2-13z',gold)+[32,41,59,68].map(x=>E(x,33.5,1,1,'#fff6c8')).join(''),
 circlet:()=>L('M30 33q20-5 40 0',1.5,gold)+E(50,32,2,2.8,'#3fb58a'),
 scales:()=>G('M31 28q19-14 38 0l-3 9q-16-7-32 0zM31 55l8 14 2-6-7-11zM69 55l-8 14-2-6 7-11z','scale',.8),
 armor:()=>M(P('M4 100q0-18 18-19 12 0 14 19z',steel)+L('M8 94q12-6 26-1M11 88q10-5 20-2',.8,'#000',.35))+P('M36 79q14 9 28 0l2 10q-16 9-32 0z',steel),
 wizard:()=>P('M22 30Q40 22 42 4 46-6 66-2q-9 4-7 13 4 13 20 19-28-9-57 0z','#3a4798','cloth')+P('M17 31q33-14 66 0-3 5-9 4-24-8-48 0-6 1-9-4z','#2b3576')+L('M36 25q14-4 29 0',2.2,gold)+[[50,12],[45,19],[57,18]].map(([x,y])=>`<path d="M${x} ${y-2.5}l.8 1.700 1.900.2-1.400 1.300.4 1.800-1.700-.9-1.700.9.4-1.800-1.400-1.300 1.900-.2z" fill="#ffe58a"/>`).join(''),
 hood:o=>{const d='M50 4C27 4 20 24 20 48c0 14-2 24-8 34l-2 18h80l-2-18c-6-10-8-20-8-34C80 24 73 4 50 4zM50 15C36 15 29.500 27 29.500 44c0 12 3 22 8 29'+(o[8]==='l'?'L35 100h30l-2.500-27':' 3 4 7 7 12.500 10 5.500-3 9.500-6 12.500-10')+'c5-7 8-17 8-29C70.500 27 64 15 50 15z';return`<path fill-rule="evenodd" d="${d}" fill="${o[9]}"/><path fill-rule="evenodd" d="${d}" fill="url(#cloth)"/>`+shape('M50 15C36 15 29.500 27 29.500 44c0 5 .5 9 1.500 13-1-22 4-38 19-38s20 16 19 38c1-4 1.500-8 1.500-13C70.500 27 64 15 50 15z','#1a0510',.4)},hoodup:o=>XF.hood(o),
 openshirt:(o,c='#f4f3f0')=>shape('M38 76.500Q50 80 62 76.500L50 95z',o[3])+P('M38 77l12 17 12-17 4 3-10 20H44L34 80z',c,'cloth')+lapels(o),orangeshirt:o=>XF.openshirt(o,'#f0641e'),
 blazer:(o,c=/Judit/.test(o[0])?'#f7f3ee':'#17181d')=>P('M36 79L41 77.500Q50 85.500 59 77.500L64 79 60 100H40z',c,'cloth')+lapels(o),
 peacoat:o=>XF.blazer(o,'#f4f1ea')+M(E(33,91,1.600,1.600,gold)+E(35,97,1.600,1.600,gold)),
 floral:o=>shape('M41.500 77q8.500 6 17 0L50 90z',o[3])+[[22,91],[32,87],[29,96],[70,88],[79,92],[68,96],[43,95],[58,94]].map(([x,y],i)=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-1.300}" rx=".95" ry="1.300" fill="${['#e8506a','#e89a4a','#4a8aa8'][i%3]}" transform="rotate(${a+i*25} ${x} ${y})"/>`).join('')).join('')+M(P('M41 76l-6 4 7 11 8-3z',o[9],'hair'))+L('M50 89v11',1,'#000',.35),
 captain:()=>P('M25 27C20 13 33 5 50 5s30 8 25 22Q50 17 25 27z','#fbfaf5','cloth')+P('M26 26Q50 16 74 26l.5 7Q50 23 25.500 33z','#1d2f5c','cloth')+P('M29 32Q50 22 71 32 62 36 50 35.500 38 36 29 32z','#15161c')+L('M29 31Q50 21.500 71 31',1.200,gold)+L('M50 12v8M47.500 14h5M46 17q4 5.500 8 0',1.300,gold),
 pilot:()=>L('M41 79l9 9 9-9M50 88v12',1.400,'#e0662a'),
 choker:()=>L('M42 74.500q8 5 16 0',2.4,'#17090d')+E(50,78.500,1.7,2.2,'#d11f3a'),necklace:()=>L('M37 80q13 14 26 0',1.3,gold)+E(50,89,2.4,3,'#2f9ab0'),
 crown:()=>P('M29 27L25 7l10 8L42 3l8 10 8-10 7 12 10-8-4 20q-21-8-42 0z',gold)+P('M29 27q21-8 42 0l-.5 4q-20.500-8-41 0z',gold)+E(50,21.5,2.4,2.4,'#c01f3a')+E(38,23,1.7,1.7,'#2f7fc0')+E(62,23,1.7,1.7,'#2f7fc0')+[[25,7],[42,3],[58,3],[75,7]].map(([x,y])=>E(x,y,1.7,1.7,'#fbf6ea')).join(''),
 santahat:()=>P('M29 29Q28 2 55 3q24 2 29 30-8-10-15-12l2 9z','#c4202c','cloth')+E(84,35,5,5,'#fbfbfd')+fluff(26,30,74,30,7),
 elfhat:()=>P('M29 30Q30 6 60 0q18 2 24 14-11-5-17 0l4 16q-21-8-42 0z','#c4202c','cloth')+P('M28 32q22-10 44 0v-6q-22-9-44 0z','#2f8a48')+E(85,16,3,3,'#f0c040'),
 soldier:()=>P('M30 32L28 0h44l-2 32q-20-7-40 0z','#1d1f2a','cloth')+P('M28 33q22-9 44 0l1 4q-23-8-46 0z','#111')+L('M29 27q21-7 42 0',2,gold)+E(50,13,5,6,gold),
 braid:()=>[84,90,96].map(y=>L(`M37 ${y}h26`,1.8,gold)).join('')+M(P('M8 88q9-8 22-6l-2 6q-10-2-19 5z',gold)),
 glasses:(o,c='#2b2227',w=1.700)=>M(`<ellipse cx="40" cy="47" rx="7.700" ry="6.800" fill="#dff1fb" fill-opacity=".22" stroke="${c}" stroke-width="${w}"/>`+L('M32.300 46l-4-1',w,c))+L('M47.500 46q2.500-1.800 5 0',w,c),specs:o=>XF.glasses(o,/Levy/.test(o[0])?'#d9d2c8':'#3a302c',1.200),
 monocle:()=>`<circle cx="59.300" cy="46.500" r="8" fill="#fff" fill-opacity=".15" stroke="#e0b040" stroke-width="1.300"/>`+L('M66 50q5 12 2 24',.9,'#e0b040'),
 fur:()=>fluff(32,80,68,80,6),coif:()=>P('M25 43C23 20 33 5 50 5s27 15 25 38c-2-6-6-10-10-12-10-4-20-4-30 0-4 2-8 6-10 12z','#fffaf0')+P('M25 44C29 33 38 29 50 29s21 4 25 15l1-5C72 28 62 24 50 24S28 28 24 39z','#dfe8f5'),
 jester:()=>P('M50 9C42 5 32 7 25 13 16 12 10 18 9 28 15 23 20 23 24 25L27 34Q38 27 50 27z','#e8203c','cloth')+P('M50 9c8-4 18-2 25 4 9-1 15 5 16 15-6-5-11-5-15-3l-3 9q-11-7-23-7z','#ffb81f','cloth')+P('M37 12C41 7 45 3 50 0 55 3 59 7 63 12 60 18 55 24 50 27 45 24 40 18 37 12z','#1f9ad0','cloth')+P('M26 35Q50 20 74 35l.5-6Q50 15 25.500 29z','#7a2fa0','cloth')+[[9,29],[91,29],[50,0]].map(([x,y])=>E(x,y,3,3,gold)).join(''),
 ruff:()=>{const q=t=>[27+46*t,81+36*t*(1-t)],n=6;return Array.from({length:n},(_,i)=>{const a=q(i/n),b=q((i+1)/n),k=.2,x=(a[0]+b[0])/2-(b[1]-a[1])*1.100,y=(a[1]+b[1])/2+(b[0]-a[0])*1.050;return P(`M${a}L${b}Q${b[0]*(1-k)+x*k} ${b[1]*(1-k)+y*k+1} ${x} ${y}Q${a[0]*(1-k)+x*k} ${a[1]*(1-k)+y*k+1} ${a}z`,['#e8203c','#ffb81f','#1f9ad0'][i%3],'cloth')+E(x,y,1.300,1.300,gold)}).join('')+P('M41 76.500Q50 85.500 59 76.500L73 81Q50 99 27 81z','#9a4cc4','cloth')+L('M27 81Q50 99 73 81',1.200,gold)},
 cowl:o=>P('M28 82C31 74 37 73 41 76c5.500 5 12.500 5 18 0 4-3 10-2 13 6 1 9-9 15-22 15S27 91 28 82z',o[9],'hair')+shape('M40 77.500c6 7 14 7 20 0-2 8-18 8-20 0z','#2a120a',.4)+L('M50 95v5',1.500,'#e8d8a8'),
 visor:()=>P('M50 7C33 7 25 19 25 40c0 14 2 25 7 33l7 2c-4-9-6-19-6-29 0-6 3-9 6-11 7-3 15-3 22 0 3 2 6 5 6 11 0 10-2 20-6 29l7-2c5-8 7-19 7-33C75 19 67 7 50 7z',steel)+P('M25 34C26 20 36 11 50 11s24 9 25 23C63 25 37 25 25 34z','#c8d4e0','cloth')+L('M30 27q20-10 40 0M33 22q17-8 34 0',1.200,'#2a3440',.6)+M(E(26,37,2.300,2.300,gold)),
 ermine:()=>P('M24 88C28 78 37 74 41 77c6 5.500 12 5.500 18 0 4-3 13 1 17 11-4 8-13 5-17 2-7 4-11 4-18 0-4 3-13 6-17-2z','#fff','cloth')+[[30,85],[40,84],[50,87],[60,84],[70,85]].map(([x,y])=>shape(`M${x} ${y}l1.300 4h-2.600z`,'#221820')).join('')+E(50,93,2.600,3,'#1fb0a0'),
 earring:()=>M(E(27.500,60,1.600,2.200,gold)),
 mail:()=>`<path fill-rule="evenodd" d="M50 8Q24 9 26 46l3 32q21 18 42 0l3-32Q76 9 50 8zM50 24q17 1 18 20 0 17-8 27-10 7-20 0-8-10-8-27 1-19 18-20z" fill="#7d868e"/><path fill-rule="evenodd" d="M50 8Q24 9 26 46l3 32q21 18 42 0l3-32Q76 9 50 8zM50 24q17 1 18 20 0 17-8 27-10 7-20 0-8-10-8-27 1-19 18-20z" fill="url(#mesh)"/>`,
 panels:o=>L('M47 18l-2 13M71 40l-9 2-2 12 5 9M38 30h13',.9,'#2a5a78',.7)+E(72,50,3.500,6,'#5d6b77')+S(72,50,2.700,4.500,'glow')+E(45,27,2,2,o[6],0),
 chrome:()=>shape('M36 24q8-7 18-5-13 3-17 14-3-4-1-9zM33 53l3 13 3 2-3-14zM64 30q5 12 0 26 7-12 4-24z','#fff',.5)+M(S(40.500,46.500,8,7,'cyan')),
 shells:()=>P('M62 24q-5-9 4-12 10-1 9 9-5 5-13 3z','#f5b6a0')+L('M64 23l3-10M66 24l6-10M68 24l7-6',.6,'#a5503a',.7)+E(33,26,2,2,'#fdf6ef')+E(37,21,1.6,1.6,'#fdf6ef'),
 coralcrown:()=>P('M28 30L22 8l7 7 3-13 6 13 6-15 6 13 6-13 6 15 6-13 3 13 7-7-6 22q-22-9-44 0z','#e0674f')+[[30,24],[40,21],[50,20],[60,21],[70,24]].map(([x,y])=>E(x,y,1.6,1.6,'#fdf6ef')).join(''),
 sailor:()=>P('M30 80l20 18 20-18-8-4-12 13-12-13z','#fff','cloth')+P('M44 93l6-3 6 3 3 7H41z','#d3243c','cloth'),
 ninja:()=>P('M29 56q21-7 42 0 0 8-6 14-9 9-15 9t-15-9q-6-6-6-14z','#1c2033','cloth')+P('M28 36q22-6 44 0v-6q-22-7-44 0z','#8f1f2c','cloth')+P('M42 30h16v5H42z',steel),
 headset:()=>L('M25.500 46Q23 6 50 6t24.500 40',3,'#59647a')+M(E(26.500,50,4.500,7,'#e8ecf2')+E(25.500,50,2,3.500,'#ff7a2a',0))+L('M73 57q-3 9-14 9.500',1.2,'#3a4250'),
 scar:()=>L('M57 37l5 21',1.1,'#b8455a',.8),
 bluesuit:o=>XF.suit(o,'#a9cdf2','#e0aa2c'),suit:(o,shirt='#f7f6f3',tie='#8f2436')=>shape('M39 76.500Q50 80 61 76.500L50 94z',o[3])+P('M39 76l11 17 11-17 3 3-9 21H45l-9-21z',shirt,'cloth')+P('M47.500 86h5l3 14h-11z',tie,'cloth')+P('M39 75l-13 7 16 18h6zM61 75l13 7-16 18h-6z',o[9],'hair')+'<path d="M29 93l1-3-1-1 1-1a1.500 1.500 0 1 1 2 0l1 1-1 1 1 3z" fill="#f0c75a"/>',
 medal:()=>L('M36 80l14 14 14-14',1.8,'#b3202a')+E(50,95,4,4,gold)};
const fluff=(x1,y1,x2,y2,n)=>Array.from({length:n+1},(_,i)=>E(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n-(y1===y2&&y1<50?Math.sin(Math.PI*i/n)*6:-Math.sin(Math.PI*i/n)*(y1===y2?8:0)),5,4.6,'#fafbfd','cloth')).join('');

// Bots that are not people. The living objects wear the same face as the people do.
const lamp=(x,y,r,c)=>E(x,y,r+1.6,r+1.6,'#20262c')+E(x,y,r,r,c)+S(x,y,r*2.4,r*2.4,'glow')+E(x-r*.3,y-r*.3,r*.3,r*.3,'#fff',0);
const on=(t,o)=>`<g transform="${t}">${features(o)}</g>`;
const C={
 bone:o=>M(P('M36 26Q14 24 8 2q14 12 30 12z','#cbbd94'))+body(o[9])+P('M43 66h14v18H43z','#a79d80')+L('M43 72h14M43 78h14',1.200,'#3a3024',.6)+XF.warplate()+P('M50 16q23 0 23 24 0 9-6 14l-2 9q-1 13-15 13T35 63l-2-9q-6-5-6-14 0-24 23-24z',o[3])+
  M(shape('M31 42q8-5 16 2-1 9-8 10-8 0-8-12z','#1b1512')+S(39.500,47.500,8,7,'cyan')+E(39.500,47.500,2.300,2.300,'#c8fff2',0)+shape('M33 56q5 3 6 9l-4-2z','#6b5f48',.6))+shape('M50 51l4 8q-2 1.500-4-.5-2 2-4 .5z','#1b1512')+shape('M37 63q13 4 26 0l-2 9q-11 5-22 0z','#1b1512')+
  [39,43.500,48,52.500,57].map((x,i)=>shape(`M${x} ${64.300+(i%4?.8:0)}h3.800l-.5 4h-2.800zM${x+.3} ${73.300-(i%4?0:.9)}h3.400l-.5-3.500h-2.400z`,i===3?'#8d8264':'#efe7cc')).join('')+L('M60 36l3 5-2 3 3 4',1,'#4a3f30',.8)+
  P('M27 38Q24 11 50 11t23 27q-9-6-18-6l-5 14-5-14q-9 0-18 6z','url(#iron)')+L('M50 12v32M30 33q9-5 17-5M70 33q-9-5-17-5',1,'#000',.45)+[[33,31],[41,28.500],[59,28.500],[67,31]].map(([x,y])=>E(x,y,1.200,1.200,'#a7a29a')).join('')+P('M46 11l4-11 4 11z','url(#iron)'),
 snow:()=>E(50,104,37,30,'#eef5fb')+M(L('M22 88L4 68M10 75l-8 1M9 73l1-8',2.2,'#5a3d28'))+E(50,49,25,25,'#f5f9fd')+M(E(41,44,3,3.4,'#17191c')+E(40,43,.9,.9,'#fff',0)+S(36,54,6,4,'blush')+L('M36 38q4-3 8-1',1.3,'#3a2a20'))+P('M48 49q4-3 6 1l19 9q-15 1-25-4z','#ee7a22')+L('M52 51l2 3M58 53l1.500 3M64 56l1 2',.6,'#8a3c08',.6)+[[39,59],[43,63],[48,65],[53,65],[58,63]].map(([x,y])=>E(x,y,1.5,1.5,'#17191c')).join('')+P('M27 68q23 12 46 0l1 8q-24 13-48 0z','#c4262e','cloth')+P('M62 76l9-2 5 22-10 2z','#c4262e','cloth')+P('M33 27L35 2h30l2 25z','#23242b','cloth')+P('M22 29q28-10 56 0-28 9-56 0z','#17181e')+L('M34 23q16-4 32 0',3,'#c4262e'),
 deer:()=>body('#7a4d2c')+M(L('M40 25Q28 18 24 2M30 17Q20 17 14 8M35 22q-10 3-15 0',3.4,'#6b4a30')+L('M39 24Q28 17 24.500 3',1,'#fff',.25)+P('M33 38Q18 38 11 27q14-4 25 4z','#8a5a36')+S(22,32,6,3))+P('M50 20q18 0 18 21-1 13-6 24-3 14-12 14t-12-14q-5-11-6-24 0-21 18-21z','#8f5f3a')+S(50,34,10,12,'shine')+E(50,69,11.5,10,'#c49a72')+M(S(39,46,8,7)+E(39,46,4,4.5,'#1c100a')+E(37.700,44.300,1.300,1.500,'#fff',0)+L('M34 45q4-6 9-2',1.200))+S(50,64,14,12,'red')+E(50,64,6.5,5,'#d8202a')+E(48,62,1.8,1.2,'#fff',0)+L('M50 69v4q-4 4-8 1M50 73q4 4 8 1',.9)+P('M32 80q18 10 36 0l2 7q-20 11-40 0z','#b3202a','cloth')+E(50,91,4,4.4,gold)+L('M46.500 92h7',.8),
 tin:o=>body(o[9])+P('M42 70h16v12H42z','#5d6b75')+L('M42 74h16M42 78h16',1,'#000',.4)+L('M50 18V7',1.8,'#6d7a84')+lamp(50,6,2.6,'#ff5a3a')+M(P('M22 40h7v16h-7z','#6d7a84'))+P('M34 17h32q7 0 7 7v42q0 7-7 7H34q-7 0-7-7V24q0-7 7-7z',o[3])+G('M34 17h32q7 0 7 7v42q0 7-7 7H34q-7 0-7-7V24q0-7 7-7z','metal',.5)+lamp(40,40,5.5,o[6])+lamp(60,40,5.5,o[6])+P('M47 48h6l1.500 7h-9z','#7d8c96')+'<path d="M36 59h28q-3 9-14 9t-14-9z" fill="#1e252b"/>'+L('M42 59v7M47 59v9M53 59v9M58 59v7',1.2,'#c4cfd6')+[[31,22],[69,22],[31,68],[69,68]].map(([x,y])=>E(x,y,1.5,1.5,'#e8eef2')).join('')+L('M66 26q3 8 1 14',.8,'#8a4a22',.5),
 dome:o=>body(o[9])+P('M41 70h18v12H41z','#3a444d')+M(E(25,46,5,9,'#c2ccd4'))+E(50,44,27,28,o[3])+'<path d="M31 35q19-9 38 0 5 10 0 21-19 9-38 0-5-11 0-21z" fill="#0c141c"/>'+L('M38 47q4-7 8 0M54 47q4-7 8 0',2.6,o[6])+L('M44 55q6 4 12 0',1.8,o[6])+M(S(42,45,8,7,'cyan'))+G('M33 36q14-6 26-3L45 57q-7 0-12-2-4-9 0-19z','shine',.6)+S(40,24,12,6,'shine'),
 forge:o=>body(o[9])+P('M40 70h20v14H40z','#2a2f34')+M(L('M34 72q-4 8-2 16',3,'#8d959c')+P('M20 34l9-3v28l-9-4z','#3a4148'))+P('M35 14h30l9 16-3 32-11 13H40L29 62l-3-32z',o[3])+G('M35 14h30l9 16-3 32-11 13H40L29 62l-3-32z','metal',.45)+'<path d="M29 35l21 5 21-5-1 10-20 5-20-5z" fill="#150d0a"/>'+L('M34 41l16 4 16-4',2.6,'#ffb27a')+S(50,43,24,9,'red')+P('M38 56h24l-4 14H42z','#33393f')+L('M42 60h16M43 64h14M44 68h12',1.3,'#ff8a3a')+L('M35 14l4 18M65 14l-4 18',1,'#000',.4)+[[33,30],[67,30],[36,68],[64,68]].map(([x,y])=>E(x,y,1.6,1.6,'#2a2f34')).join('')+L('M58 20l6 5M61 18l4 4',.7,'#fff',.5),
 skull:o=>body(o[9])+P('M43 68h14v16H43z','#1c2126')+M(L('M38 70q-3 8 0 18',2,'#7d8892'))+P('M50 13q23 0 23 26 0 9-5 15l-3 9H35l-3-9q-5-6-5-15 0-26 23-26z',o[3])+G('M50 13q23 0 23 26 0 9-5 15l-3 9H35l-3-9q-5-6-5-15 0-26 23-26z','metal',.55)+M('<path d="M32 40l15 5-3 8q-9 2-12-5z" fill="#0b0d0f"/>'+E(40.500,47,2.400,2.400,'#ff3b30')+S(40.500,47,8,7,'red')+E(40,46.500,.8,.8,'#fff',0))+'<path d="M50 50l3.500 7h-7z" fill="#0b0d0f"/>'+P('M35 62h30l-3 12q-12 6-24 0z','#77828c')+L('M39 62v11M43.500 62v13M48 62v14M52.500 62v14M57 62v13M61 62v11M36 67.500h28',1,'#14181b')+L('M50 13v14M37 19l5 10M63 19l-5 10',.9,'#000',.5)+E(50,29,1.8,1.8,'#ff3b30'),
 teapot:o=>L('M76 40q20-2 16 16-4 14-20 14',6,'#3f6a9c')+L('M76 40q19-2 15 16',1.4,'#fff',.4)+P('M28 66Q12 62 10 44 8 34 2 33l11-3q7 4 8 14 3 6 10 6z',o[3])+E(50,58,33,31,o[3])+P('M38 84h24l5 9H33z','#3f6a9c')+P('M28 32q22-13 44 0-22 8-44 0z','#4a78ad')+E(50,18,5,5,gold)+L('M21 74q29 14 58 0',1.6,gold)+on('translate(-3 -1)scale(1.06)',o),
 candle:o=>S(50,12,40,34,'glow')+P('M20 90q30-10 60 0l-6 10H26z',o[9])+P('M28 28q22-8 44 0v62q-22 8-44 0z',o[3])+E(50,28,22,5,'#fff6da')+P('M28 28q-3 16 2 20 4 1 4-7 1-6 4-4 1 9 4 8 4-2 2-16zM72 28q3 24-2 30-4 0-4-10-1-9-4-6-3-2-3-13z','#fdf4dc')+L('M50 28v-8',1.4)+P('M50 0q11 12 6 19-6 6-12 0-3-7 6-19z','#ffa51f')+'<path d="M50 9q5 7 2.500 10-2.500 2-5 0-2-4 2.500-10z" fill="#fff8d0"/>'+on('translate(4 9)scale(.92)',o),
 clock:o=>M(L('M32 84l-9 13',5,'#8a8f96')+E(28,16,13,10,o[9])+L('M34 24l5 6',3,'#8a8f96'))+L('M50 18V7M44 7h12',3,'#8a8f96')+E(50,54,37,37,o[9])+E(50,54,31,31,o[3])+Array.from({length:12},(_,i)=>`<path d="M50 25v${i%3?3:5}" stroke="#3a2a20" stroke-width="${i%3?1:2}" transform="rotate(${i*30} 50 54)"/>`).join('')+on('translate(4 5)scale(.92)',o),
 bulb:o=>S(50,44,50,50,'glow')+P('M37 74h26l-2 20q-11 8-22 0z',o[9])+G('M37 74h26l-2 20q-11 8-22 0z','metal',.6)+L('M37 79l26 3M37 85l26 3M38 91l24 3',1.6,'#000',.4)+P('M50 4q32 1 33 34 0 15-12 26-6 6-7 12H36q-1-6-7-12-12-11-12-26Q18 5 50 4z',o[3])+S(33,22,12,14,'shine')+L('M42 25l3-9 3 8 2-9 2 9 3-8 3 9',1,'#e07a10')+on('translate(-2 -3)scale(1.04)',o),
 book:o=>P('M16 12h64q6 0 6 6v72H16z','#f3e6c6')+L('M20 88h64M20 85h64M83 16v70M80 16v70',.7,'#a58b58',.8)+P('M12 8h62q4 0 4 4v70H16q-6 0-6 5V12q0-4 2-4z',o[3])+P('M10 87q0-5 6-5h62v5H16q-3 0-3 3h65v4H16q-6 0-6-7z','#5a2a1c')+L('M19 14h53v62H19z',1.3,gold)+M('')+[[19,14],[72,14],[19,76],[72,76]].map(([x,y])=>E(x,y,4,4,gold)).join('')+on('translate(-7 -4)scale(1.05)',o)+P('M62 82h7v18l-3.500-4-3.500 4z','#c4262e'),
 rook:o=>P('M16 100q0-9 10-11h48q10 2 10 11z',o[3])+P('M27 90q6-26 3-56h40q-3 30 3 56z',o[3])+P('M22 8h12v8h9V8h14v8h9V8h12v20l-8 8H30l-8-8z',o[3])+L('M23 28h54M29 36h42M26 88h48',1.3,'#6a5638',.6)+L('M33 74l4 5-2 6M66 40l-3 6 3 4',.7,'#6a5638',.6)+on('translate(4 7)scale(.92)',o),
 crab:()=>M(L('M26 74L8 82 4 96M30 80l-14 10-2 10',4,'#b8401f')+L('M24 62Q10 56 13 40',6,'#c9482a')+P('M14 44Q-2 36 4 14q4 10 9 12 1-10 9-16 8 22-3 34z','#e2572f'))+P('M50 38q36 0 36 27 0 24-36 26-36-2-36-26 0-27 36-27z','#dd4f2a')+[[30,50],[40,45],[62,46],[72,54],[50,43]].map(([x,y])=>E(x,y,1.8,1.3,'#f58a60')).join('')+M(L('M41 42L38 26',4,'#c9482a')+E(38,22,7.5,7.5,'#f7f2ea')+E(39.500,23,3.800,3.800,'#2f7a5a','iris')+E(39.500,23,1.900,1.900,'#0c0706',0)+E(38,21,1.200,1.200,'#fff',0)+S(27,68,7,5,'blush'))+'<path d="M36 66q14 5 28 0-3 13-14 13t-14-13z" fill="#4a0f0a"/>'+E(50,75,7,3.4,'#e0787a')+L('M36 66q14 5 28 0',1.2,'#7a2010'),
 octo:o=>[[14,96,-20],[30,100,-8],[70,100,8],[86,96,20]].map(([x,y,k])=>P(`M${50+k} 60Q${x-8} 74 ${x-9} 100h18Q${x+8} 84 ${50+k+12} 70z`,'#8a4494')).join('')+P('M50 5q31 1 31 33 0 14-9 25 10 18 4 37H24q-6-19 4-37-9-11-9-25Q19 6 50 5z',o[3])+M([84,90,96].map((y,i)=>E(34-i*1.500,y,2.600,2.200,'#e3b3e0')).join('')+E(28,26,4,3,'#b873bf')+E(36,15,3,2,'#b873bf')+S(38,48,12,10)+E(38,48,8,7,'#f5ecd8')+E(38.500,48,5.200,5.600,'#f0b429','iris')+'<path d="M33.500 47h10v2.500h-10z" fill="#0c0706"/>'+E(36.500,45,1.300,1.300,'#fff',0)+'<path d="M28 44q10-9 20 1-10-4-20-1z" fill="#7a3a85"/>'+L('M30 58q8 4 15 0',.8,K,.35))+L('M42 66q8 4 16 0',1.4)+S(50,69,7,2),
 angler:o=>M(P('M22 62Q4 52 2 74q12 14 24 6z','#22394a'))+P('M50 24q36 2 37 40-3 33-37 34-34-1-37-34 1-38 37-40z',o[3])+[[30,40],[70,44],[62,34],[24,60],[76,62],[42,33]].map(([x,y])=>E(x,y,1.8,1.5,'#56788c')).join('')+L('M50 26Q48 6 66 9',2,'#4a6a7c')+S(68,12,20,18,'cyan')+E(68,12,4.5,4.5,'#e8ffff')+M(S(34,48,11,10)+E(34,48,6.500,6.500,'#dff6f5')+E(34.500,48.500,2.400,2.400,'#0a0d10',0)+E(33,46.500,1.200,1.200,'#fff',0)+L('M26 41l15 4',2,'#16262f'))+'<path d="M19 66q31-14 62 0-4 25-31 26-27-1-31-26z" fill="#12060a"/>'+[22,29,36,43,50,57,64,71].map((x,i)=>`<path d="M${x} ${64-Math.sin((x-19)/62*3.140)*6}l3 ${i%2?14:9} 3-${i%2?14:9}z" fill="#eef3e4"/>`).join('')+[30,37,44,51,58,65].map((x,i)=>`<path d="M${x} ${83+Math.sin((x-19)/62*3.140)*7}l3-${i%2?9:13} 3 ${i%2?9:13}z" fill="#dfe6d2"/>`).join(''),
 shark:o=>P('M50 0q9 8 9 24H41q0-16 9-24z','#66777f')+M(P('M24 70Q2 74 0 92q18 0 32-8z','#66777f'))+P('M50 14q29 4 34 44 0 34-34 42-34-8-34-42 5-40 34-44z',o[3])+P('M50 46q24 4 29 20-3 28-29 34-26-6-29-34 5-16 29-20z','#eef2f3')+M(S(31,46,8,7)+E(31,46,3.800,3.800,'#0b0d0f')+E(29.800,44.700,1.100,1.100,'#fff',0)+L('M24 40l13 3',1.500,'#3a474f')+L('M46 36q-2 1-2 3',1.300,'#2b363c')+L('M22 72q3 5 2 11M26 76q3 5 2 10',1,'#5a6a73',.8))+'<path d="M28 66q22-16 44 0-4 20-22 21-18-1-22-21z" fill="#5a1018"/>'+E(50,80,11,5,'#c4606a')+[29,35,41,47,53,59,65].map(x=>`<path d="M${x} ${65-Math.sin((x-27)/46*3.140)*7}h6l-3 8z" fill="#fff"/>`).join('')+[34,40,46,52,58].map(x=>`<path d="M${x} ${79+Math.sin((x-29)/42*3.140)*7}h6l-3-6z" fill="#f4f4ee"/>`).join('')+L('M56 26l8 7M60 25l5 5',.8,'#4a5961',.8)};

function human(o){const[,,h,skin,hc,style,,,,cl,xs]=o,x=xs.split(','),s=style[0],hood=/hood/.test(xs),long=style[1]==='l'&&!hood,B=k=>XB[k]?XB[k](o):'',F=k=>XF[k]?XF[k](o):'',covered=long||hood||x.some(k=>/ears|visor|coif|headset/.test(k)),hat=/visor|helm|elfhat|soldier|santahat|jester|coif|ironcrown|captain/.test(xs);
  const low=/^(suit|bluesuit|armor|warplate|vest|robe|cowl|ermine|ruff|openshirt|orangeshirt|blazer|peacoat|floral|pilot|choker|necklace|medal|fur|braid|sailor|cape|batwings)$/,put=(f,on)=>x.filter(k=>low.test(k)===on&&!/^(chrome|hood|hoodup)$/.test(k)).map(f).join(''),head='<g transform="translate(5 3)scale(.9)">',under=t=>hat?`<g clip-path="url(#under)">${t}</g>`:t,w=h==='o'?15:h==='f'||h==='a'?8:h==='w'?10:9;
  return put(B,true)+(hood?shape('M50 9C32 9 26 28 26 46c0 20 8 40 24 48 16-8 24-28 24-48C74 28 68 9 50 9z',cl)+shape('M50 9C32 9 26 28 26 46c0 20 8 40 24 48 16-8 24-28 24-48C74 28 68 9 50 9z','#10040c',.55):'')+head+put(B,false)+(s==='U'?E(50,6,9,8,hc,'hair'):'')+(long?under(P('M50 9C30 9 23 26 24 46c.5 14-1 26-6 38 9 5 18 4 24 0h16c6 4 15 5 24 0-5-12-6.500-24-6-38C77 26 70 9 50 9z',hc,'hair')):'')+'</g>'+
    P(`M${50-w} 58V75Q${49-w} 78.500 ${44-w} 81L50 92 ${56+w} 81Q${51+w} 78.500 ${50+w} 75V58z`,skin,'')+shape(`M${50-w} 66Q50 82 ${50+w} 66V74Q50 85 ${50-w} 74z`,'#4a1038',.24)+body(cl)+put(F,true)+head+
    (h==='o'||covered?'':M(E(h==='w'?26.500:28,48.500,4,6.500,skin,0)+shape(`M${h==='w'?24:25.500} 45q3 2 2 7`,'#8a2f30',.35)))+P(HEAD[h],skin,h==='a'?'soft':'form')+(h==='o'?'':clip(h,shape('M85 15V95H44C58 84 66 70 68 52 69 40 67 28 62 20z','#5a1040',h==='a'?.06:.09)+(HAIR[s]&&!hat?`<g transform="translate(0 2.600)">${shape(HAIR[s],'#5a1040',.18)}</g>`:'')))+
    (x.includes('chrome')?XF.chrome():'')+(x.includes('old')?wrinkles:'')+features(o)+(HAIR[s]?hat?under(P(HAIR[s],hc,'hair')):s==='T'?P(HAIR.T,hc,'hair'):hair(HAIR[s],hc):'')+
    (long?under(M(P('M28 32C23 44 24 56 22 68c-1 8-2 14-4 19 5 3 11 2 14-2 1-10-1-18-2-27-1-8 0-17 1-24z',hc,'hair'))):'')+x.filter(k=>!low.test(k)&&!/^(chrome|hood|hoodup)$/.test(k)&&!(hood&&k==='ironcrown')).map(k=>/^(elfhat|soldier|helm|coif|santahat)$/.test(k)?`<g transform="translate(-5 0)scale(1.100 1)">${F(k)}</g>`:F(k)).join('')+'</g>'+(hood?XF.hood(o)+(x.includes('ironcrown')?head+XF.ironcrown()+'</g>':''):'')}
const grad=(id,stops,at='',t='radial')=>`<${t}Gradient id="${id}" ${at}>${stops.map(([p,c,o=1])=>`<stop offset="${p}" stop-color="${c}" stop-opacity="${o}"/>`).join('')}</${t}Gradient>`;
const down='x1="0" y1="0" x2="0" y2="1"',diag='x1="0" y1="0" x2="1" y2="1"';
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[
 grad('form',[[0,'#fff',.2],[.4,'#fff',0],[.55,'#5a1040',0],[1,'#5a1040',.32]],'x1=".1" y1=".1" x2="1" y2=".9"','linear'),grad('soft',[[.55,'#fff',0],[1,'#a0405a',.3]],'cx=".42" cy=".35" r=".75"'),
 grad('cloth',[[0,'#fff',.24],[.4,'#fff',0],[1,'#200a30',.42]],'x1=".1" y1="0" x2=".9" y2="1"','linear'),grad('hair',[[0,'#fff',.28],[.4,'#fff',0],[1,'#200a30',.45]],'x1=".15" y1="0" x2=".85" y2="1"','linear'),grad('beard',[[0,'#fff',.14],[.45,'#fff',0],[1,'#200a30',.42]],down,'linear'),grad('iron',[[0,'#8d8780'],[.35,'#4d4844'],[.6,'#2b2725'],[1,'#5d4a3c']],diag,'linear'),
 grad('tile',[[0,'#8b8580'],[1,'#2b2826']],'cx=".5" cy=".42" r=".72"'),grad('sock',[[0,'#3a120c',.4],[1,'#3a120c',0]]),grad('blush',[[0,'#e0405a',.2],[1,'#e0405a',0]]),grad('shine',[[0,'#fff',.55],[1,'#fff',0]]),grad('glow',[[0,'#fff3b8',.85],[1,'#ffd970',0]]),grad('red',[[0,'#ff4a2a',.75],[1,'#ff2a1a',0]]),grad('cyan',[[0,'#8ff6ff',.75],[1,'#40d0ff',0]]),
 grad('iris',[[0,'#fff',.35],[.5,'#000',0],[1,'#000',.65]],'cx=".5" cy=".65"'),grad('lid',[[0,'#2a1712',.6],[1,'#2a1712',0]],down,'linear'),grad('anime',[[0,'#0a0418',.75],[.55,'#000',.05],[1,'#fff',.6]],down,'linear'),
 grad('metal',[[0,'#fff',.8],[.3,'#fff',0],[.5,'#0a141c',.45],[.62,'#fff',.35],[1,'#0a141c',.65]],diag,'linear'),grad('steel',[[0,'#f2f6f9'],[.4,'#a3adb6'],[.6,'#78838d'],[1,'#c3ccd4']],diag,'linear'),grad('gold',[[0,'#fff6b8'],[.4,'#ffc42e'],[.7,'#d68f12'],[1,'#ffe07a']],diag,'linear'),
 ].join('')}
 <clipPath id="under"><path d="M0 30Q50 18 100 30V100H0z"/></clipPath>${['f','m','w','a'].map(k=>`<clipPath id="in-${k}"><path d="${HEAD[k]}"/></clipPath>`).join('')}<pattern id="mesh" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.500" cy="1.500" r="1.100" fill="none" stroke="#1d2328" stroke-width=".5"/></pattern><pattern id="scale" width="5" height="4" patternUnits="userSpaceOnUse"><path d="M0 0q2.500 5 5 0M-2.500 2q2.500 5 5 0M2.500 2q2.500 5 5 0" fill="none" stroke="#1a0508" stroke-width=".6" opacity=".6"/></pattern></defs></svg>`);
// Near-black hair and clothes are lifted a little so they stand out from the dark tile.
const lift=c=>{const v=(c||'').match(/^#(..)(..)(..)$/)?.slice(1).map(h=>parseInt(h,16));return v&&Math.max(...v)<72?'#'+v.map(n=>(n+12).toString(16).padStart(2,'0')).join(''):c};
// More saturation and contrast for every colour in a portrait; near-greys keep their hue.
const vivid=c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),m=(Math.max(...v)+Math.min(...v))/2;return'#'+v.map(n=>Math.round(Math.min(255,Math.max(0,((m+(n-m)*1.28)-128)*1.08+130))).toString(16).padStart(2,'0')).join('')};
const face=i=>{const o=[...BOTS[i]],c=C[o[2]];o[4]=lift(o[4]);o[9]=lift(o[9]);
  return`<svg viewBox="0 0 100 100" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><rect width="100" height="100" fill="url(#tile)"/><g>${c?c(o)+(o[10]?`<g transform="${o[2]==='book'?'translate(-7 -4)scale(1.05)':o[2]==='teapot'?'translate(-3 -1)scale(1.06)':'translate(0 0)'}">${o[10].split(',').map(k=>XF[k](o)).join('')}</g>`:''):human(o)}</g></svg>`.replace(/#[0-9a-f]{6}\b/g,vivid)};
return{BOTS,THEMES,face}})();
