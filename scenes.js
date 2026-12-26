/* Paper-cut scenery and the choreography of each chapter.
   Every stage is 900 units tall and W units wide, so art is composed per screen shape.
   render(p) is a pure function of scroll position: it runs forwards, backwards or jumps. */
{
const C={ink:'#3B3C42',deep:'#26272C',coral:'#E79A8B',plum:'#6B2F42',plumD:'#4A1F2E',off:'#F6F6F7'};
const G=735, clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), map=(p,a,b)=>clamp((p-a)/(b-a)), lerp=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t);
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const cut=(d,f,sh=.1,dy=-7)=>`<path d="${d}" fill="#000" opacity="${sh}" transform="translate(0,${dy})"/><path d="${d}" fill="${f}"/>`;
function smooth(pts){let d=`M${pts[0].map(n=>n.toFixed(1))}`;for(let i=0;i<pts.length-1;i++){const a=pts[i-1]||pts[i],b=pts[i],c=pts[i+1],e=pts[i+2]||c;d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`}return d}
/* the snake: down the left margin, along the ground, out of the bottom right */
function base(c,mid='',WW=c.W){const m=c.m;return `M${m},0L${m},${G-60}Q${m},${G} ${m+60},${G}${mid}L${WW-m-60},${G}Q${WW-m},${G} ${WW-m},${G+60}L${WW-m},900`}
function city(x0,x1,base,lo,hi,fill,win,seed,bw=70){const r=rng(seed);let d='',w='',x=x0;while(x<x1){const W=bw*(.6+r()*.8),h=lo+(hi-lo)*r(),t=base-h;d+=`M${x|0},${base}V${t|0}`+(r()<.25?`h${W*.3|0}v${-18-r()*22|0}h${W*.4|0}V${t|0}`:'')+`H${x+W|0}V${base}Z`;
 if(win)for(let y=t+16;y<base-20;y+=24)for(let q=x+10;q<x+W-14;q+=17)if(r()<.55)w+=`M${q|0},${y|0}h7v10h-7z`;x+=W+(r()<.3?r()*20:0)}
 return cut(d,fill,.08)+(w?`<path d="${w}" fill="${win}"/>`:'')}
const cloud=(x,y,s,f)=>`<g transform="translate(${x},${y}) scale(${s})">${cut('M0,40Q-34,38 -30,14Q-26,-8 2,-4Q12,-34 46,-28Q74,-24 78,0Q110,-6 114,20Q114,40 90,40Z',f,.06)}</g>`;
const label=(x,y,t,f,z=20,a='middle',w=600)=>`<text x="${x}" y="${y}" fill="${f}" font-size="${z}" text-anchor="${a}" font-weight="${w}">${t}</text>`;
function bridge(cx,y,w,h,f,f2,o={}){const a=cx-w*.3,b=cx+w*.3,L=cx-w/2,R=cx+w/2,t=y-h;let hang='';for(let x=L+14;x<R;x+=w/34){let k;if(x<a)k=1-(x-L)/(a-L);else if(x>b)k=(x-b)/(R-b);else{k=1-Math.pow((x-cx)/(b-cx),2)}const yy=t+12+(h-30)*(x<a||x>b?k:k*.86);hang+=`M${x|0},${yy|0}V${y}`}
 return `<path d="${hang}" stroke="${f2}" stroke-width="2"/><path data-k="${o.k||''}" d="M${L},${y-14}L${a},${t+12}Q${cx},${2*(t+12+(h-30)*.86)-(t+12)} ${b},${t+12}L${R},${y-14}" fill="none" stroke="${f}" stroke-width="${o.cw||6}"/>
 ${[a,b].map(x=>cut(`M${x-13},${y+(o.leg||120)}L${x-9},${t}Q${x},${t-16} ${x+9},${t}L${x+13},${y+(o.leg||120)}Z`,f,.1,-3)).join('')}<path d="M${L},${y-2}H${R}V${y+16}H${L}Z" fill="${f}"/>`}
function pgh(W,ox,oy,pal,mob){const r=rng(77),b=oy+640;let s='';
 s+=cut(`M${ox-40},${b+30}Q${ox+W*.2},${b-230} ${ox+W*.5},${b-110}T${ox+W+40},${b-190}V${b+40}H${ox-40}Z`,pal[0],.05);
 const cx=ox+W*(mob?.5:.62);s+=`<g>${city(cx-300,cx+300,b+20,70,210,pal[1],pal[3],91,58)}`;
 /* glass tower with spires, a broad slab, a stepped tower */
 s+=cut(`M${cx-52},${b+20}V${b-250}l8,-34 8,34h12l8,-52 8,52h12l8,-34 8,34V${b+20}Z`,pal[2],.08)+cut(`M${cx+60},${b+20}V${b-300}H${cx+132}V${b+20}Z`,pal[1],.08)+cut(`M${cx-170},${b+20}V${b-160}h18v-36h16v-34h20v34h16v36h18V${b+20}Z`,pal[2],.08)+'</g>';
 s+=`<path d="M${ox-40},${b+14}H${ox+W+40}V${oy+960}H${ox-40}Z" fill="${pal[4]}"/>`;for(let i=0;i<16;i++)s+=`<path d="M${ox+r()*W|0},${b+40+r()*200|0}h${40+r()*90|0}" stroke="${pal[5]}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;return s}
const plane=`<g data-k="plane"><g transform="scale(1.150)"><path d="M-104,4Q-108,-6 -88,-9L58,-14Q92,-13 108,2Q98,17 60,19L-70,16Q-98,14 -104,4Z" fill="#F6F6F7"/><path d="M-104,4Q-98,14 -70,16L60,19Q98,17 108,2Q60,9 -104,4Z" fill="#C6C3D2"/><path d="M-100,-6L-122,-46H-100L-66,-10Z" fill="#6B2F42"/><path d="M8,8L-44,56H-22L46,10Z" fill="#A9A6B8"/><path d="M14,-13L-18,-44H-2L42,-14Z" fill="#8E8BA0"/><path d="M84,-8L98,-4Q92,1 80,0Z" fill="#26272C"/>${[-60,-44,-28,-12,4,36,52].map(x=>`<circle cx="${x}" cy="-1" r="4" fill="#3B3C62"/>`).join('')}<circle cx="20" cy="-1" r="7.500" fill="#E9DCC9"/><path d="M14,4Q13,-7 20,-7Q27,-7 26,4Z" fill="#2B2024"/><circle cx="20.500" cy="0" r="3.400" fill="#B87C58"/></g></g>`;

/* walking helper: logical x along the ground, mirrored for right-to-left chapters */
function walker(c,p,o={}){const e=1/c.N,x0=c.m+90,x1=o.x1??c.W*(c.mob?.74:.78),end=c.W-c.m-60;
 const t=map(p,e*.8,o.stop??.76),x=p<.93?lerp(x0,x1,t):lerp(x1,end-10,map(p,.93,1));
 const len=p<e*.95?c.a*map(p,0,e*.95):p<.93?c.lenAt(Math.max(c.m+60,Math.min(end,lerp(c.m+60,x1+70,map(p,e*.95,.78))))):lerp(c.lenAt(Math.min(end,x1+70)),c.total,map(p,.93,.99));
 c.draw(len);
 const s=o.s??(c.mob?.72:.92),mv=t>0&&t<1||p>.93;
 const op=map(p,e*.55,e*.85)*(1-map(p,.95,.985));
 c.av(x,mv?'walk':(p>.74&&p<.93?'celebrate':'idle'),mv?x/(34*s):performance.now()/420,s,op);
 return x}

const S={};
/* 1. Notebook -------------------------------------------------------- */
const DOOD=[
 ['sun','M0,-34A34,34 0 1 1 -1,-34M0,-52V-72M37,-37L52,-52M52,0H74M37,37L52,51M-37,-37L-51,-52M-52,0H-73M-37,37L-52,52M0,52V72M-10,-6V-2M12,-6V-2M-12,10Q1,22 14,9'],
 ['planet','M0,-40A40,40 0 1 1 -1,-40M-39,10C-90,34 -84,48 -20,28C50,8 96,-24 84,-34C76,-42 54,-32 36,-20M-14,-18Q-4,-24 6,-18M8,14Q18,10 24,14'],
 ['kite','M0,-62L42,-6L2,62L-40,-4ZM0,-62L2,62M-40,-4L42,-6M2,62Q24,84 4,104Q-16,122 8,146M4,104l-14,-6M4,104l14,6'],
 ['bulb','M-16,40V30Q-40,8 -34,-18Q-26,-48 2,-48Q32,-46 36,-16Q38,10 18,30V40ZM-14,50H16M-9,60H11M-12,-4L-4,8L3,-6L10,8L16,-4M0,-66V-82M48,-44L60,-56M-46,-44L-58,-56'],
 ['school','M-120,0V-96H120V0M-140,-96L0,-168L140,-96ZM-24,0V-54H24V0M0,-54V0M-92,-70h34v30h-34zM58,-70h34v30h-34zM0,-168V-214L44,-200L0,-188M-14,-122A14,14 0 1 1 -14,-121M0,-122V-131'],
 ['tree','M-8,0Q-4,-44 -10,-74M10,0Q6,-40 12,-74M-10,-74C-60,-66 -70,-120 -34,-130C-34,-176 34,-180 36,-134C76,-124 66,-66 12,-74M-20,-104q8,8 16,0M10,-126q8,8 16,0'],
 ['dart','M-46,14L52,-26L-6,30L-12,8ZM52,-26L-12,8M-60,30Q-84,44 -100,34']];
S[1]={N:3,dir:1,outfit:'school',prop:'backpack',rest:[.5,.84],
 draw(c){const W=c.W;let s='';for(let y=150;y<900;y+=39)s+=`<path d="M0,${y}H${W}" stroke="#DDDBE5" stroke-width="1.500"/>`;
 const at=c.mob?{planet:[.78,390,.6],kite:[.2,470,.6],school:[.5,G,.72],tree:[.9,G,.7],dart:[.6,470,.6]}:{sun:[.88,190,1],planet:[.62,215,1],kite:[.76,370,.95],bulb:[.92,420,.95],school:[.5,G,1.200],tree:[.72,G,1.150],dart:[.35,520,.95]};
 c.dd=[];DOOD.forEach(([n,d])=>{const a=at[n];if(!a)return;c.dd.push([n,a[0]*W,a[1]]);s+=`<g transform="translate(${a[0]*W},${a[1]}) scale(${a[2]})"><g data-k="${n}"><path d="${d}" pathLength="1" fill="none" stroke="#6B2F42" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1.200"/></g></g>`});return s},
 path:c=>{const a=c.m+60,b=c.W-c.m-60;let m='';for(let i=1;i<=6;i++){const x=lerp(a,b,i/6),q=lerp(a,b,(i-.5)/6);m+=`Q${q},${G+(i%2?-9:7)} ${x},${G}`}return base(c,m)},
 render(p,c){const x=walker(c,p);c.dd.forEach(([n,dx],i)=>{const g=c.k(n),q=Math.max(map(x,dx-230,dx+30),map(p,.55,.75));g.firstChild.style.strokeDashoffset=1-q;const sw=Math.sin(p*26+i*1.7);
  const ground=n==='school'||n==='tree';g.setAttribute('transform',n==='sun'?`rotate(${p*160})`:n==='dart'?`translate(${q*70+p*60},${-p*60+sw*6})`:ground?`skewX(${n==='tree'?sw*2.2:0})`:`translate(0,${sw*8}) rotate(${sw*6})`)})}};
/* 2. Circuit city ---------------------------------------------------- */
S[2]={N:3,dir:-1,outfit:'college',prop:'laptop',hold:'front',rest:[.55,.84],
 draw(c){const W=c.W,r=rng(5);let d='',n='';for(let i=0;i<26;i++){let x=r()*W,y=60+r()*640;d+=`M${x|0},${y|0}`;for(let j=0;j<4;j++){const l=40+r()*110;if(j%2){d+=`l${(r()<.5?-1:1)*30},30`}else d+=r()<.6?`h${l|0}`:`v${l|0}`}n+=`<circle cx="${x|0}" cy="${y|0}" r="6"/>`}
 let s=`<g fill="none" stroke="#3F4047" stroke-width="3">${`<path d="${d}"/>`}${n}</g>`;
 s+=c.X(1)?`<g transform="translate(${c.mob?W*.8:W*.84},${c.mob?380:210}) scale(${c.mob?.6:1})" fill="none" stroke="#6D6E78" stroke-width="4"><path d="M-18,-40H18L40,-18V18L18,40H-18L-40,18V-18Z"/><path d="M0,-52V-84M40,-40L58,-58V-76M52,0H88M40,40L58,58H80M0,52V84M-40,40L-58,58V76M-52,0H-88M-40,-40L-58,-58H-80"/>${[[0,-90],[58,-82],[94,0],[86,58],[0,90],[-58,82],[-94,0],[-86,-58]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="6"/>`).join('')}</g>`:'';
 const names=CONTENT.levels[2].chips,h=c.mob?[150,215,130]:[250,340,200],w=c.mob?96:190,fx=c.mob?[.78,.5,.2]:[.74,.55,.38];c.chips=[];
 names.forEach((t,i)=>{const x=W*fx[i],H=h[i],y=G-24-H;c.chips.push(x);let pins='';for(let q=-w/2+12;q<w/2-6;q+=22)pins+=`M${x+q|0},${G-26}v26`;for(let q=y+22;q<G-50;q+=26)pins+=`M${x-w/2-14},${q|0}h14M${x+w/2},${q|0}h14`;
  let wi='';for(let yy=y+(c.mob?46:70);yy<G-52;yy+=26)for(let xx=x-w/2+18;xx<x+w/2-18;xx+=26)if(r()<.62)wi+=`M${xx|0},${yy|0}h13v13h-13z`;
  s+=`<path d="${pins}" stroke="#8D8F98" stroke-width="7"/>${cut(`M${x-w/2},${G-24}V${y}H${x+w/2}V${G-24}Z`,['#44454D','#4F505A','#3B3C44'][i],.25)}<path d="${wi}" fill="#5F616C"/><path data-k="w${i}" d="${wi}" fill="#E79A8B" opacity="0"/>${label(x,y+(c.mob?30:44),t,C.off,c.mob?21:30)}<circle cx="${x-w/2+14}" cy="${y+14}" r="4" fill="#26272C"/>`});return s},
 path:c=>{let m='';const a=c.m+60,b=c.W-c.m-60,n=c.mob?2:4;for(let i=0;i<n;i++){const x=lerp(a,b,(i+.5)/n);m+=`L${x-34},${G}L${x-22},${G-12}L${x+22},${G-12}L${x+34},${G}`}return base(c,m)},
 render(p,c){const x=c.W-walker(c,p,{x1:c.W*(c.mob?.72:.74)});c.chips.forEach((q,i)=>c.k('w'+i).setAttribute('opacity',map(q-x,-90,40)))}};
/* 3. Stage ------------------------------------------------------------ */
S[3]={N:3,dir:1,outfit:'mba',prop:'folder',hold:'front',rest:[.5,.84],
 draw(c){const W=c.W,cw=c.mob?W*.13:W*.15,r=rng(9);let s=`<rect y="${G}" width="${W}" height="200" fill="#36141F"/>`;for(let i=-8;i<=8;i++)s+=`<path d="M${W/2+i*W*.07},${G}L${W/2+i*W*.13},900" stroke="#4A1F2E" stroke-width="3"/>`;
 s+=`<rect x="0" y="40" width="${W}" height="10" fill="#36141F"/>`;for(let i=0;i<(c.mob?4:9);i++){const x=W*(.12+i*(c.mob?.25:.095));s+=`<path d="M${x-12},50h24l6,30h-36z" fill="#26272C"/>`}
 s+=`<g data-k="beam"><path data-k="bm" fill="#F6F6F7" opacity=".13"/><ellipse data-k="pool" rx="${c.mob?80:130}" ry="20" cy="${G+3}" fill="#F6F6F7" opacity=".3"/></g>`;
 s+=`<g transform="translate(${W*(c.mob?.58:.64)},${G})"><path d="M0,0V-190L26,-214" stroke="#A9A6B3" stroke-width="5" fill="none"/><path d="M-24,0H24" stroke="#A9A6B3" stroke-width="7" stroke-linecap="round"/><ellipse cx="31" cy="-219" rx="13" ry="9" transform="rotate(-40 31 -219)" fill="#C9C6D0"/></g>`;
 for(const q of[-1,1]){let f='';for(let i=0;i<5;i++){const x=i*cw/4;f+=cut(`M${x-cw/4},-10H${x+cw/8}Q${x+cw/5},420 ${x-6},${G+14}H${x-cw/4-14}Q${x-cw/10},400 ${x-cw/4},-10Z`,i%2?'#6B2F42':'#5A2536',.2,0)}s+=`<g data-k="cur${q>0?1:0}" transform="${q>0?`translate(${W},0) scale(-1,1)`:''}">${f}</g>`}
 let v='M-10,-10';const n=c.mob?5:9;for(let i=0;i<n;i++)v+=(i?'':'V66')+`Q${W*(i+.5)/n},${112} ${W*(i+1)/n+(i===n-1?10:0)},66`;s+=cut(v+'V-10Z','#5A2536',.25,6);
 let a='';for(let row=0;row<2;row++)for(let x=-20+row*30;x<W+30;x+=62){const y=842+row*36+r()*10;a+=`M${x-32|0},930Q${x-30|0},${y+26|0} ${x},${y+24|0}Q${x+30|0},${y+26|0} ${x+32|0},930ZM${x-15|0},${y|0}a15,17 0 1 1 30,0a15,17 0 1 1 -30,0Z`}
 c.fg=`<path d="${a}" fill="#26101A"/><path data-k="hands" fill="none" stroke="#26101A" stroke-width="11" stroke-linecap="round" d="${[...Array(c.mob?5:14)].map((_,i)=>`M${W*(.06+i*(c.mob?.22:.068))|0},900l${i%2?8:-6},-${70+r()*34|0}`).join('')}"/>`;return s},
 path:c=>base(c),
 render(p,c){const x=walker(c,p,{x1:c.W*(c.mob?.42:.5)}),w=c.mob?80:130;c.k('bm').setAttribute('d',`M${c.W/2-16},78H${c.W/2+16}L${x+w},${G+3}H${x-w}Z`);c.k('pool').setAttribute('cx',x);const o=map(p,.12,.32);c.k('beam').setAttribute('opacity',o);
 for(const i of[0,1])c.k('cur'+i).setAttribute('transform',i?`translate(${c.W+(ease(o)-1)*c.W*.22},0) scale(${-(1.9-.9*ease(o))},1)`:`translate(${(1-ease(o))*c.W*.22},0) scale(${1.9-.9*ease(o)},1)`);
 c.k('hands').setAttribute('transform',`translate(0,${lerp(130,0,map(p,.76,.82))})`)}};
/* 4. Mumbai local ------------------------------------------------------ */
function train(c){const H=232,b=G-10,t=b-H;let s='';
 const coach=(x,w,front)=>{let q=cut(front?`M${x+46},${t}H${x+w}V${b-18}H${x+8}Q${x-4},${b-20} ${x},${b-60}L${x+14},${t+44}Q${x+20},${t} ${x+46},${t}Z`:`M${x},${t}H${x+w}V${b-18}H${x}Z`,'#F6F6F7',.12);
  q+=`<path d="M${x+(front?4:0)},${b-92}H${x+w}V${b-62}H${x+(front?1:0)}Z" fill="#6B2F42"/><path d="M${x+(front?34:0)},${t+4}H${x+w}V${t+14}H${x+(front?26:0)}Z" fill="#A9A6B3"/>`;
  if(front)q+=`<path d="M${x+18},${t+48}Q${x+22},${t+28} ${x+40},${t+26}H${x+70}V${b-112}H${x+9}Z" fill="#3B3C42"/><circle cx="${x+16}" cy="${b-44}" r="7" fill="#C9C6D0"/>`;
  return q};
 const win=(x,y)=>`<rect x="${x}" y="${y}" width="58" height="64" rx="5" fill="#4C4E58"/>${[14,28,42].map(d=>`<path d="M${x+d},${y}v64" stroke="#A9A6B3" stroke-width="3"/>`).join('')}`;
 const door=(x)=>`<path d="M${x},${b-18}V${t+30}H${x+104}V${b-18}Z" fill="#33343B"/><path d="M${x+52},${t+30}V${b-18}" stroke="#A9A6B3" stroke-width="4"/>`;
 const ppl=(x,f)=>`<path d="M${x-15},${b-18}V${b-104}Q${x},${b-124} ${x+15},${b-104}V${b-18}Z" fill="${f}"/><circle cx="${x}" cy="${b-132}" r="12" fill="#7A5140"/><path d="M${x-13},${b-132}Q${x-12},${b-148} ${x},${b-147}Q${x+13},${b-148} ${x+13},${b-132}Q${x},${b-142} ${x-13},${b-132}Z" fill="#2B2024"/>`;
 s+=coach(0,660,true)+door(120)+win(250,t+44)+win(324,t+44)+door(410)+ppl(438,'#8A8794')+ppl(488,'#5F6581')+win(540,t+44)+coach(672,900,false)+win(690,t+44)+door(780)+ppl(806,'#6E7079')+ppl(858,'#8A4A5E')+win(900,t+44)+win(974,t+44)+door(1060)+ppl(1100,'#5F6581')+win(1190,t+44)+win(1264,t+44)+door(1350);
 for(const x of[70,150,520,600,730,830,1360,1450])s+=`<circle cx="${x}" cy="${b-8}" r="16" fill="#26272C"/><circle cx="${x}" cy="${b-8}" r="6" fill="#8D8F98"/>`;
 return `<g data-k="train">${s}<g data-k="tav" data-hold="" transform="translate(172,${b-18}) scale(-.56,.56)">${Avatar.svg('work','bag')}</g></g>`}
S[4]={N:6.5,dir:-1,rest:[.2,.42,.72,.88],noAv:true,
 pre(c){c.D=Math.max(c.W*1.05,900);c.front=c.mob?.1*c.W:.4*c.W},
 draw(c){const W=c.W,D=c.D;let s='';
 s+=`<circle cx="${W*.8}" cy="230" r="70" fill="#EDEBF1"/>`;
 s+=`<g data-par=".08">${cloud(-W*.1,150,1.7,'#EAE8EF')}${cloud(W*.45,90,1.3,'#EAE8EF')}${cloud(-W*.7,220,1.4,'#EAE8EF')}</g>`;
 /* sea link: far cable-stayed bridge */
 s+=`<g data-par=".12"><path d="M${-W*1.2},610H${W*1.3}" stroke="#BDB8C8" stroke-width="7"/>${[-.35,.5].map(f=>{const x=W*f+120;let q='';for(let i=1;i<9;i++)q+=`M${x},${330+i*8}L${x-i*30},610M${x},${330+i*8}L${x+i*30},610`;return `<path d="${q}" stroke="#C9C5D2" stroke-width="2"/>${cut(`M${x-22},640L${x-4},320H${x+4}L${x+22},640H${x+10}L${x},470L${x-10},640Z`,'#B4AEC1',.05)}`}).join('')}</g>`;
 s+=`<g data-par=".25">${city(-2*D*.25-80,W+60,G,150,330,'#C2BDCC','#D6D2DE',31,84)}</g>`;
 /* mid layer: tenements, domed terminus, palms */
 const dome=x=>cut(`M${x-150},${G}V560H${x-96}V520Q${x-84},492 ${x-72},520V560H${x-46}V510H${x-34}Q${x-34},440 ${x},424V396L${x+3},384L${x+6},396V424Q${x+40},440 ${x+40},510H${x+52}V560H${x+78}V520Q${x+90},492 ${x+102},520V560H${x+156}V${G}Z`,'#8F899D',.1)+[...Array(9)].map((_,i)=>`<path d="M${x-134+i*33},${G-20}V620q8,-18 16,0V${G-20}Z" fill="#A8A2B4"/>`).join('');
 const palm=x=>`<path d="M${x},${G}Q${x+14},${G-110} ${x+4},${G-190}" stroke="#6E6880" stroke-width="9" fill="none"/>${cut(`M${x+4},${G-190}Q${x-40},${G-226} ${x-76},${G-176}Q${x-40},${G-196} ${x+4},${G-190}Q${x-34},${G-250} ${x-70},${G-236}Q${x-26},${G-226} ${x+4},${G-190}Q${x+8},${G-256} ${x+54},${G-250}Q${x+18},${G-226} ${x+4},${G-190}Q${x+48},${G-224} ${x+82},${G-170}Q${x+46},${G-196} ${x+4},${G-190}Z`,'#6E6880',.06)}`;
 s+=`<g data-par=".55">${city(-1.1*D-100,-D*.55,G,120,260,'#A7A1B3','#BDB8C8',12,100)}${dome(W*.62)}${city(W*.8,W*1.3,G,110,230,'#A7A1B3','#BDB8C8',44,96)}${dome(-D*.42)}${[W*.36,W*.46,-D*.12,-D*.9].map(palm).join('')}</g>`;
 /* world: stations and overhead line */
 s+='<g data-k="wld">';for(let x=-2*D-60;x<W+400;x+=430)s+=`<path d="M${x},${G}V408M${x-50},428H${x+50}" stroke="#7D788C" stroke-width="7"/>`;s+=`<path d="M${-2*D-200},444H${W+500}" stroke="#7D788C" stroke-width="2.500"/>`;
 [[1,'stationA'],[2,'stationB']].forEach(([i,k])=>{let x=W*(c.mob?.52:.7)-i*D,hw=c.mob?300:480,ty=c.mob?422:424;
  s+=cut(`M${x-hw},${ty}L${x-hw+40},${ty-34}H${x+hw-40}L${x+hw},${ty}V${ty+12}H${x-hw}Z`,'#5D5A6C',.12)+[-.82,-.3,.3,.82].map(f=>`<path d="M${x+hw*f-7},${G}V${ty+12}h14V${G}Z" fill="#5D5A6C"/>`).join('')+`<path d="M${(x-=c.mob?0:250)-90},${ty+10}v18M${x+90},${ty+10}v18" stroke="#26272C" stroke-width="4"/><rect x="${x-130}" y="${ty+26}" width="260" height="50" rx="4" fill="#6B2F42"/><rect x="${x-125}" y="${ty+31}" width="250" height="40" rx="2" fill="none" stroke="#C9AEB8" stroke-width="1.500"/>${label(x,ty+60,CONTENT.levels[4][k].sign,C.off,25)}`});
 s+=`<path d="M${-2*D-200},${G}H${W+500}V910H${-2*D-200}Z" fill="#A9A4B5"/><path d="M${-2*D-200},${G+22}H${W+500}V${G+34}H${-2*D-200}Z" fill="#8F899D"/>`;let t='';for(let x=-2*D-200;x<W+400;x+=34)t+=`M${x},${G-4}h16v14h-16z`;s+=`<path d="${t}" fill="#6E6880"/><path d="M${-2*D-200},${G}H${W+500}" stroke="#3B3C42" stroke-width="7"/></g>`;
 return s},
 path:c=>base(c,'',c.W+2*c.D),frontPre:c=>train(c),
 render(p,c){const e=1/c.N,D=c.D,W=c.W;const cam=D*ease(map(p,.17,.33))+D*ease(map(p,.5,.6));
  let sx=lerp(W+80,c.front,ease(map(p,e*.35,.2)));const out=ease(map(p,.86,.95));if(out>0)sx=lerp(c.front,c.m-30,out);if(p>.95)sx=lerp(c.m-30,-900,map(p,.95,1));
  c.k('wld').setAttribute('transform',`translate(${cam},0)`);c.world(cam);c.par(cam);
  c.k('train').setAttribute('transform',`translate(${sx},${Math.sin(cam*.05)*1.2})`);
  const lx=W-sx+cam;c.draw(p<e*.9?c.a*map(p,0,e*.9):p<.95?c.lenAt(clamp(lx,c.m+60,W+2*D-c.m-60)):lerp(c.b,c.total,map(p,.95,.995)));
  Avatar.pose(c.k('tav'),p>.33&&p<.5||p>.6&&p<.95?'wave':'idle',performance.now()/300)}};
/* The Leap --------------------------------------------------------------- */
const STAR=[['Curiosity',[[0,0],[30,-34],[72,-30],[84,8],[50,38],[46,74],[46,112]],[[0,1],[1,2],[2,3],[3,4],[4,5]]],
 ['Technical foundation',[[40,-30],[0,20],[40,70],[92,-40],[62,80],[116,-30],[156,20],[116,70]],[[0,1],[1,2],[3,4],[5,6],[6,7]]],
 ['Business strategy',[[0,90],[40,50],[74,66],[116,10],[160,-36],[126,-34],[158,0]],[[0,1],[1,2],[2,3],[3,4],[5,4],[4,6]]],
 ['Product leadership',[[0,60],[0,-10],[44,28],[80,-40],[116,28],[160,-10],[160,60]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0]]]];
S.leap={N:9,dir:1,outfit:'travel',prop:'suitcase',hold:'case',rest:[.08,.27,.43,.56,.7,.93],
 pre(c){c.F=c.mob?1900:Math.max(c.W*2.4,2300)},
 draw(c){const W=c.W,F=c.F,r=rng(21),m=c.mob;let far='',near='';
 for(let i=0;i<170;i++){const x=r()*(m?W:W+F*.5),y=m?900-r()*(900+F*.5):r()*760;far+=`M${x|0},${y|0}h.01`}
 let s=`<g data-k="stars"><g data-k="farst"><path d="${far}" stroke="#B9B7D6" stroke-width="3" stroke-linecap="round"/></g>
 <g data-k="moon" transform="translate(${W*.84},${m?180:170})"><circle r="${m?40:58}" fill="#E4E2EE"/><circle cx="-16" cy="-10" r="9" fill="#CFCCDF"/><circle cx="14" cy="16" r="13" fill="#CFCCDF"/></g></g>`;
 s+='<g data-k="wld">';
 /* first screen: sleeping city edge */
 s+=`<g data-k="room">${city(-30,W+40,900,40,150,'#1F2150','#4B4E86',66,80)}<path d="M-20,790H${W*.9}Q${W*1.4},796 ${W*2},940H-20Z" fill="#12132F"/></g>`;
 const cl=(x,y,z)=>cloud(x,y,z,'#34376F');
 s+=m?[-150,-560,-900].map((y,i)=>cl(i%2?W*.55:-30,y,1.300)).join(''):[W*1.05,W+F*.22,W+F*.4,F*.92].map((x,i)=>cl(x,[640,690,600,660][i],1.900)).join('');
 c.sk=[];STAR.forEach(([n,pt,ln],i)=>{const x=m?(i%2?W*.42:W*.14):W*.72+F*(.06+i*.185),y=m?60-i*385:136,z=m?1.050:1.250;c.sk.push(m?y:x);
  s+=`<g data-k="sk${i}" opacity=".12" transform="translate(${x},${y}) scale(${z})"><path d="${ln.map(l=>`M${pt[l[0]]}L${pt[l[1]]}`).join('')}" stroke="#F6F6F7" stroke-width="1.800" opacity=".75"/>${pt.map((q,j)=>`<circle cx="${q[0]}" cy="${q[1]}" r="${j%3?4.500:6.500}" fill="#E79A8B"/>`).join('')}${label(80,152,n,'#F6F6F7',19)}</g>`});
 const ox=m?0:F,oy=m?-F:0;s+=`<g data-k="pitt"><path d="M${ox-W*.9},${oy+930}Q${ox-W*.4},${oy+660} ${ox-30},${oy+654}V${oy+930}Z" fill="#A58CA8"/>${pgh(W,ox,oy,['#B79AAC','#8C7189','#75597A','#C7AFBF','#A58CA8','#D9C3CF'],m)}${bridge(ox+W*.16,oy+650,W*.5,m?90:130,'#6E5570','#8C7189',{leg:60,cw:4})}${bridge(ox+W*.5,oy+G,W*(m?1.5:1.1),m?210:270,'#4F3A55','#75597A',{k:'mainc'})}${m?'':cut(`M${ox-W*.75},930Q${ox-W*.3},${G-70} ${ox-W*.05},${G-2}L${ox+W*.02},${G+16}Q${ox+W*.05},${G+110} ${ox+W*.2},930Z`,'#5F4766',.08)}</g></g>`;
 return s},
 path(c){const W=c.W,F=c.F,m=c.m;let d;if(c.mob){const y=-F;d=`M${m},0L${m},730Q${m},790 ${m+60},790`+smooth([[m+60,790],[W*.42,788],[W*.72,680],[W*.56,360],[W*.3,40],[W*.62,-380],[W*.34,-800],[W*.6,-1180],[W*.34,y+560],[W*.36,y+440],[W*.5,y+560],[W*.62,y+G-4],[W-m-60,y+G]]).slice(1).replace(/^[^C]*/,'')+`Q${W-m},${y+G} ${W-m},${y+G+60}L${W-m},${y+900}`}
  else d=`M${m},0L${m},730Q${m},790 ${m+60},790`+smooth([[m+60,790],[W*.28,790],[W*.48,740],[W*.74,520],[W+F*.1,430],[W+F*.25,480],[W+F*.42,410],[F+W*.06,440],[F+W*.26,620],[F+W*.42,G-4],[F+W-m-60,G]]).slice(1).replace(/^[^C]*/,'')+`Q${F+W-m},${G} ${F+W-m},${G+60}L${F+W-m},900`;return d},
 frontPre:()=>plane,dash:true,
 render(p,c){const W=c.W,F=c.F,m=c.mob,e=1/c.N;
  if(!c.l0){c.l0=c.nearest(W*(m?.42:.28),790);c.l1=c.nearest(m?W*.62:F+W*.42,m?-F+G-4:G-4);let q=c.pts.reduce((a,b)=>b[2]<a[2]?b:a);c.lp=q[0]}
  const t=map(p,.5,.86),pl=lerp(c.l0,c.l1,ease(t)*.6+t*.4);
  let len=p<e*.95?c.a*map(p,0,e*.95):p<.44?c.a:p<.5?lerp(c.a,c.l0,map(p,.44,.5)):p<.86?pl:p<.93?lerp(c.l1,c.b,map(p,.86,.93)):lerp(c.b,c.total,map(p,.93,.99));c.draw(len);
  const q=c.pt(pl),q2=c.pt(pl+6);let cx=0,cy=0;if(m)cy=pl<c.lpk()?clamp(430-q.y,0,F):F;else cx=clamp(q.x-W*.42,0,F);
  c.k('wld').setAttribute('transform',`translate(${-cx},${cy})`);c.world(-cx,cy);c.k('farst').setAttribute('transform',`translate(${-cx*.35},${cy*.35})`);
  const day=map(p,.72,.87);c.day(day);c.k('stars').setAttribute('opacity',1-day);
  c.k('pitt').setAttribute('opacity',map(p,.69,.8));
  const ang=Math.atan2(q2.y-q.y,q2.x-q.x)*180/Math.PI,ps=(m?.8:1.250)*ease(map(p,.485,.53))*(1-.55*map(p,.82,.87));
  const P=c.k('plane');P.setAttribute('transform',`translate(${q.x-cx},${q.y-6+cy}) rotate(${clamp(ang,m?-90:-24,m?60:16)}) scale(${ps})`);P.setAttribute('opacity',map(p,.48,.5)*(1-map(p,.86,.875)));
  STAR.forEach((_,i)=>{const d=m?c.sk[i]+cy:c.sk[i]-cx;const near=m?map(d,-260,120):1-map(d,W*.5,W*.82);c.k('sk'+i).setAttribute('opacity',p<.5?0:lerp(.1,1,near)*(1-day))});
  const s=m?.72:.9;if(p<.6){const x=lerp(m?W*.2:W*.1,m?W*.42:W*.28,map(p,.43,.495));const g=c.pt(c.nearest(x,790));c.avAt(x,g.y,p>.43?'board':'idle',p>.43?x/28:performance.now()/420,s,map(p,.35,.385)*(1-map(p,.485,.5)))}
  else{const x=lerp(m?W*.66:F+W*.48,m?W*.76:F+W*.62,map(p,.87,.92)),Y=(m?-F:0)+G;c.avAt(x-cx,Y+cy,p>.92?'celebrate':'walk',p>.92?performance.now()/420:x/28,s*.92,map(p,.865,.885)*(1-map(p,.965,.99)))}}};
/* 5. Pittsburgh ---------------------------------------------------------- */
S[5]={N:4,dir:-1,outfit:'hoodie',prop:'',rest:[.36,.62,.86],
 draw(c){const W=c.W,m=c.mob;const bx=W*(m?.72:.8);
 return `<circle cx="${W*(m?.75:.52)}" cy="${m?330:300}" r="${m?60:96}" fill="#F8F2F4"/><g data-par=".1">${cloud(W*.6,130,1.500,'#F8F2F4')}${cloud(W*.05,m?360:470,1.200,'#F8F2F4')}</g><g data-par=".3">${pgh(W*1.1,-W*.05,0,['#DCCBD5','#BFA9B9','#A78FA3','#D8C7D2','#C9B7C7','#E6DAE2'],m)}</g>
 <g data-k="boss"><g transform="translate(${bx},${m?540:350}) scale(${m?.62:1.080})"><path d="M-8,120h16V560h-16z" fill="#6E5570"/>${cut('M-190,-130Q-190,-150 -170,-150H170Q190,-150 190,-130V120Q190,140 170,140H-170Q-190,140 -190,120Z','#4F3A55',.15)}<path d="M-172,-130H172V122H-172Z" fill="#F6F6F7"/><path d="M-172,60Q-90,10 0,52T172,20V122H-172Z" fill="#DCCBD5"/><path d="M-172,-60Q-110,-90 -60,-50T40,-70V-130H-172Z" fill="#E7E3EC"/><path data-k="route" d="M-130,76C-80,-50 -40,90 10,0S90,-90 128,-68" pathLength="1" stroke-dasharray="1 1.100" fill="none" stroke="#6B2F42" stroke-width="7" stroke-linecap="round"/>${[[-130,76],[10,0],[128,-68]].map(q=>`<g transform="translate(${q})"><path d="M0,0C-22,-24 -18,-46 0,-46S22,-24 0,0Z" fill="#6B2F42"/><circle cy="-29" r="7" fill="#F6F6F7"/></g>`).join('')}</g></g>
 ${bridge(W*.5,G+4,W*(m?1.7:1.200),m?230:300,'#5B4461','#A78FA3',{leg:160,k:'cab0'})}<g data-k="cabc"></g>`},
 path:c=>base(c,`Q${c.W/2},${G-16} ${c.W-c.m-60},${G}`),
 after(c){const a=c.k('cab0').cloneNode();a.setAttribute('stroke','#E79A8B');a.setAttribute('pathLength',1);a.setAttribute('stroke-dasharray','1 1.200');a.dataset.k='cab';c.k('cabc').append(a);c.K.cab=a},
 render(p,c){const x=walker(c,p,{x1:c.W*(c.mob?.7:.62)});c.par(p*300);c.k('cab').style.strokeDashoffset=-1+map(x,0,c.W*.8);
 const b=ease(map(p,.46,.54))*(1-ease(map(p,.74,.8)));c.k('boss').setAttribute('transform',`translate(0,${(1-b)*860})`);c.k('route').style.strokeDashoffset=1-map(p,.54,.68)}};
/* 6. Three doors ------------------------------------------------------------ */
S[6]={N:6.5,dir:1,outfit:'blazer',prop:'',rest:[.3,.5,.76,.88],
 draw(c){const W=c.W,m=c.mob;let s=`<rect y="${G}" width="${W}" height="200" fill="#DEDBE3"/>`;
 const f=m?[]:[[W*.62,130,'r'],[W*.75,190,'d'],[W*.88,130,'r'],[W*.88,250,'r'],[W*.75,310,'d']];s+=`<g fill="none" stroke="#CFCBD8" stroke-width="4">`;if(!m)s+=`<path d="M${W*.62+60},130H${W*.75}V152M${W*.75+38},190H${W*.88}V158M${W*.88},158V222M${W*.88-60},250H${W*.75}V272M${W*.75-38},310H${W*.6}"/>`;
 f.forEach(([x,y,k])=>s+=k==='r'?`<rect x="${x-60}" y="${y-28}" width="120" height="56" rx="6" fill="#ECEAF0"/>`:`<path d="M${x},${y-38}L${x+38},${y}L${x},${y+38}L${x-38},${y}Z" fill="#ECEAF0"/>`);s+='</g>';
 for(const q of(m?[.17,.5,.83]:[.3,.55,.8]))s+=`<path d="M${W*q},${G+14}l24,24l-24,24l-24,-24z" fill="#F6F6F7" stroke="#A9A6B3" stroke-width="4"/>`;return s+`<path d="M0,${G+38}H${W}" stroke="#A9A6B3" stroke-width="4" stroke-dasharray="2 10"/>`},
 path:c=>base(c),
 render(p,c){walker(c,p,{stop:.6,s:c.mob?.6:.8,x1:c.W*(c.mob?.8:.9)})}};
/* 7. World map ---------------------------------------------------------------- */
S[7]={N:4,dir:-1,outfit:'suit',prop:'',rest:[.3,.55,.86],
 pre(c){c.ms=c.mob?1.150:Math.max(1.350,c.W/1000);c.my=c.mob?330:120;c.tx=c.W*(c.mob?.42:.66)},
 draw(c){const W=c.W;const now=new Date(),d0=Date.UTC(now.getUTCFullYear(),0,0),day=(now-d0)/864e5,dec=-23.44*Math.cos(2*Math.PI*(day+10)/365)*Math.PI/180,sub=-15*(now.getUTCHours()+now.getUTCMinutes()/60-12);
 let n='';for(let l=-180;l<=180;l+=4){const la=Math.atan(-Math.cos((l-sub)*Math.PI/180)/Math.tan(dec))*180/Math.PI;n+=(n?'L':'M')+((l+180)/.36).toFixed(1)+' '+clamp((80-la)/.36,0,390).toFixed(1)}n+=dec>0?'L1000 390L0 390Z':'L1000 0L0 0Z';
 const land=window.WORLD?`<path d="${WORLD}" fill="#000" opacity=".25" transform="translate(-1,-3)"/><path d="${WORLD}" fill="#6A6C78"/>`:'';
 return `<g data-k="mp">${[-1000,0,1000].map(x=>`<g transform="translate(${x},0)">${land}<path d="${n}" fill="#1B1C22" opacity=".5"/></g>`).join('')}<g data-k="pin" transform="translate(260.800,111)">${[0,1,2,3].map(i=>`<circle data-k="r${i}" fill="none" stroke="#F6F6F7" stroke-width="1.600"/>`).join('')}<circle r="6" fill="#E79A8B"/><circle r="2.200" fill="#26272C"/></g></g>`},
 fgOf:c=>`<path d="M-20,${G+30}Q${c.W/2},${G-30} ${c.W+20},${G+30}V920H-20Z" fill="#C9C6D0"/>`,
 path:c=>base(c,`Q${c.W/2},${G-22} ${c.W-c.m-60},${G}`),
 render(p,c){walker(c,p,{x1:c.W*(c.mob?.7:.6),s:c.mob?.62:.8});const t=ease(map(p,.12,.44)),off=c.tx-lerp(714,261,t)*c.ms;c.k('mp').setAttribute('transform',`translate(${off},${c.my}) scale(${c.ms})`);
 for(let i=0;i<4;i++){const q=map(p,.42+i*.05,.62+i*.05);const r=c.k('r'+i);r.setAttribute('r',10+q*(1-i*.2)*(c.mob?120:190));r.setAttribute('opacity',q>0?.25+.55*(1-q):0)}
 c.tag(off+260.8*c.ms,c.my+111*c.ms)}};
/* Trophy room -------------------------------------------------------------------- */
S.trophies={N:3,dir:1,outfit:'suit',prop:'',rest:[.55,.8],
 pre(c){c.y1=c.mob?440:452;c.y2=c.mob?730:742},
 draw(c){const W=c.W,y1=c.y1,y2=c.y2;let s=`<path d="M0,0H${W}V${y2+40}H0Z" fill="#4A1F2E"/><path d="M0,${y2+40}H${W}V920H0Z" fill="#36141F"/>`;for(let x=0;x<W+60;x+=c.mob?52:90)s+=`<path d="M${x},0V${y2+40}" stroke="#421A28" stroke-width="3"/>`;
 [...this.spots(c)].forEach(([x,y],i)=>s+=`<path data-k="lt${i}" d="M${x-14},${y-(c.mob?200:270)}h28L${x+(c.mob?62:115)},${y}H${x-(c.mob?62:115)}Z" fill="#F6F6F7" opacity="0"/>`);
 for(const y of[y1,y2])s+=cut(`M${c.m},${y}H${W-c.m}V${y+14}H${c.m}Z`,'#8A4A5E',.2,8);return s},
 spots(c){const W=c.W;return c.mob?[[W*.2,c.y1],[W*.51,c.y1],[W*.82,c.y1],[W*.26,c.y2],[W*.6,c.y2]]:[[W*.2,c.y1],[W*.5,c.y1],[W*.8,c.y1],[W*.3,c.y2],[W*.56,c.y2]]},
 path(c){const m=c.m,W=c.W,a=c.y1,b=c.y2,R=W-m-(b-a)/2+18;const r=(b-a)/2;return `M${m},0V${a-40}Q${m},${a} ${m+40},${a}H${W-m-r*.5}C${W-m+4},${a} ${W-m+4},${b} ${W-m-r*.5},${b}H${m+40}Q${m},${b} ${m},${b+40}V900`},
 render(p,c){const q=ease(map(p,.28,.76));c.draw(p<.3?c.a*map(p,0,.3)+0:lerp(c.a,c.total,q*.86+map(p,.93,1)*.14));this.spots(c).forEach((_,i)=>c.k('lt'+i).setAttribute('opacity',.13*map(p,.3+i*.07,.36+i*.07)));c.trophy(p);
 c.avAt(c.W*(c.mob?.88:.82),c.y2,p>.72?'celebrate':'idle',performance.now()/420,c.mob?.54:.6,map(p,.5,.6)*(1-map(p,.95,.99)),-1)}};
/* 8. Road and the reveal ------------------------------------------------------------ */
S[8]={N:4.5,dir:1,outfit:'blazer',prop:'',rest:[.22,.7,.92],
 pre(c){const W=c.W,m=c.mob,f=[.02,.05,.1,.17,.27,.4,.62,1];c.P=f.map((v,i)=>[W*(m?.1:.09)+i*W*(m?.108:.108),lerp(748,m?400:270,v)])},
 draw(c){const W=c.W;return `<g data-par=".2">${cut(`M-60,${G+20}Q${W*.25},560 ${W*.55},640T${W+60},560V920H-60Z`,'#DAD6E1',.05)}</g>${cut(`M-60,${G+50}Q${W*.4},640 ${W+60},${G}V920H-60Z`,'#CBC6D4',.05)}
 <g data-k="axis"><path d="M${W*.05},790H${W*.95}" stroke="#A9A6B3" stroke-width="2"/></g><path data-k="rb" fill="none" stroke="#3B3C42" stroke-linecap="butt"/><path data-k="rd" fill="none" stroke="#8D8F98" stroke-width="5"/><path data-k="rc" fill="none" stroke="#E79A8B" stroke-linecap="round"/><g data-k="mk"></g>`},
 path:c=>`M${c.m},0V560Q${c.m},640 ${c.m+50},650L${c.W*.2},654`,
 render(p,c){const W=c.W,P=c.P,m=c.mob,L=P[7],z=ease(map(p,.36,.62)),s=Math.exp(lerp(Math.log(m?6:5.5),0,z)),ax=lerp(W*(m?.62:.62),L[0],z),ay=lerp(640,L[1],z);
 const T=q=>[ax+(q[0]-L[0])*s,ay+(q[1]-L[1])*s],pts=P.map(T);const d=smooth(pts),rw=lerp(m?84:110,m?7:9,Math.pow(z,.6));
 for(const k of['rb','rc'])c.k(k).setAttribute('d',d);c.k('rb').setAttribute('stroke-width',rw);c.k('rc').setAttribute('stroke-width',lerp(m?9:12,m?6:8,z));c.k('rb').setAttribute('opacity',1-.85*map(z,.6,1));
 const n=T([L[0]+W*.05,L[1]-(m?40:70)]);const ext=(1-z);c.k('rd').setAttribute('d',`M${pts[7]}L${lerp(L[0]+W*.05,W+40,ext)},${lerp(L[1]-(m?26:46),ay-190,ext)}`);c.k('rd').setAttribute('stroke-dasharray','3 15');c.k('rd').setAttribute('stroke-linecap','round');c.k('rd').setAttribute('stroke-width',lerp(9,5,z));
 const dr=map(p,.14,.3);c.draw(c.total*map(p,0,.18));c.k('rb').style.opacity=dr;c.k('rc').style.opacity=dr;c.ln.style.opacity=1-map(p,.16,.3);c.k('axis').setAttribute('opacity',map(z,.6,1));
 let mk='';const names=CONTENT.levels;pts.forEach((q,i)=>{const o=map(p,.58+i*.018,.63+i*.018);if(o>0&&i<7){mk+=`<g opacity="${o}"><circle cx="${q[0]}" cy="${q[1]}" r="${m?11:15}" fill="#6B2F42"/><text x="${q[0]}" y="${q[1]+(m?4.5:5.5)}" fill="#fff" font-size="${m?13:16}" font-weight="700" text-anchor="middle">${i+1}</text>${m?'':`<text x="${q[0]+(i>3?20:0)}" y="${q[1]+(i>3?30:i%2?58:40)}" fill="#3B3C42" font-size="16" text-anchor="${i>3?'start':'middle'}">${names[i+1].nav}</text>`}</g>`}});c.k('mk').innerHTML=mk;
 const sc=lerp(m?.72:.92,m?.42:.52,z);c.avAt(pts[7][0]-lerp(20,0,z),pts[7][1]-rw*.1,p>.6?'wave':p<.3?'walk':'idle',p<.3?p*40:performance.now()/380,sc,map(p,.16,.26))}};
window.Scenes=S;window.U={clamp,map,lerp,ease,rng,G};
}
