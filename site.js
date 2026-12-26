/* Engine: builds each stage from content.js, ties it to native scroll with GSAP ScrollTrigger.
   Scroll speed is never touched; stages are plain position:sticky. */
{
const K=CONTENT,F=K.fillIns,{clamp,map,lerp,ease,G}=U,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,GS=window.gsap&&window.ScrollTrigger;
if(GS){gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true})}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const big=t=>esc(t).replace(/\+/g,'<span class="plus">+</span>');
const todo=t=>`<span class="todo">To add: ${t}</span>`;
const tween=(o,to,d,done)=>{if(RM||!GS){Object.assign(o,to);o.f&&o.f();done&&done();return}gsap.to(o,{...to,duration:d,ease:'power2.inOut',onUpdate:()=>o.f&&o.f(),onComplete:done})};
const dart=`<svg viewBox="0 0 30 26" aria-hidden="true"><path d="M1 13L29 1L20 25L13 17Z"/><path d="M13 17L29 1L10 15L11 24Z" fill="#CF7D6E"/></svg>`;
const xBtn=`<button class="x" type="button" data-close aria-label="Close"><svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20"/></svg></button>`;

/* ---- stamps: eight different shapes ---- */
const SH=['M60,8A52,52 0 1 1 59,8Z','M34,8H86L112,34V86L86,112H34L8,86V34Z','M60,4L74,20L95,14L97,36L116,46L106,65L116,84L96,90L90,111L70,105L54,118L42,101L20,102L21,80L4,67L17,50L12,29L33,27L42,8Z','M6,28H114V48A12,12 0 0 0 114,72V94H6V72A12,12 0 0 0 6,48Z','M60,4L116,60L60,116L4,60Z','M18,14H102V72Q102,102 60,116Q18,102 18,72Z','M60,14C96,14 116,38 116,60S96,106 60,106S4,82 4,60S24,14 60,14Z','M12,12H108V108H12Z'];
const IC=['M46,64Q44,40 60,38Q78,38 76,54Q74,62 62,66V74M62,84v1','M48,44L34,60L48,76M72,44L86,60L72,76M66,38L54,82','M34,82V66H46V82M54,82V52H66V82M74,82V38H86V82','M36,76V46Q36,38 44,38H76Q84,38 84,46V76ZM36,60H84M46,68h2M72,68h2M42,86l6,-10M78,86l-6,-10','M60,34V52M60,68V86M34,60H52M68,60H86M52,52L60,44L68,52L76,60L68,68L60,76L52,68L44,60Z','M38,80V60M52,80V48M66,80V40M80,80V30','M60,34A26,26 0 1 1 59,34M34,60H86M60,34Q42,60 60,86Q78,60 60,34','M36,84L60,36L84,84M48,84l12,-12l12,12'];
const stamp=(i,on=true)=>`<svg class="stamp" viewBox="0 0 120 120" aria-hidden="true"><path d="${SH[i-1]}" fill="${on?'#E79A8B':'none'}" stroke="${on?'#E79A8B':'#8D8F98'}" stroke-width="3" ${on?'':'stroke-dasharray="6 7"'}/><path d="${SH[i-1]}" fill="none" stroke="${on?'#4A1F2E':'none'}" stroke-width="2.200" transform="translate(60,60) scale(.86) translate(-60,-60)"/><path d="${IC[i-1]}" fill="none" stroke="${on?'#4A1F2E':'#8D8F98'}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const earned=new Set(),found=new Set();

/* ---- markup ---- */
const ORD=[['opening','#26272C',1],[1,'#F6F6F7',0],[2,'#2B2C31',1],[3,'#4A1F2E',1],[4,'#DAD7E1',0],['leap','#0F1130',1],[5,'#EFE6EA',0],[6,'#F6F6F7',0],[7,'#26272C',1],['trophies','#4A1F2E',1],[8,'#EDEBF0',0]];
const show=(a,b)=>`data-show="${a},${b}"`;
const panel=(i,extra='',till=.74)=>{const L=K.levels[i];return `<div class="panel"><div class="sh" ${show(0,till)}><p class="where">Level ${i}${L.where?', '+esc(L.where):''}</p><h2>${esc(L.title)}</h2><p class="story">${esc(L.story)}</p>${extra}${L.details?`<button class="btn" type="button" data-sheet="${i}">${esc(L.button)}</button>`:''}</div>${unl(i)}</div>`};
const unl=(i,a=.76)=>{const L=K.levels[i];return `<div class="sh unl" ${show(a,1.1)}>${stamp(i)}<div><p>Unlocked</p><h3>${esc(L.unlock)}</h3><p>${esc(L.unlockLine)}</p></div></div>`};
const peek=(i,t)=>{const n=ORD[ORD.findIndex(o=>o[0]===i)+1];return `<div class="peek" style="--nx:${n[1]};--nxi:${n[2]?'#F6F6F7':'#3B3C42'}"><p>${esc(t)}</p></div>`};
const find=(n,l,t)=>`<button class="find" type="button" data-plane="${n}" style="left:${l};top:${t}" aria-label="Hidden paper plane">${dart}</button>`;
const H={
 opening:()=>`<p class="hook">${esc(K.opening.hook).split(/(?<=\.) /).map(s=>`<span>${s} </span>`).join('')}</p><button id="dot" type="button"><span>${esc(K.opening.dot)}</span></button><div class="low"><p class="sub">${esc(K.opening.sub).split(/(?<=\.) /).map(s=>`<span style="display:inline-block">${s}</span>`).join(" ")}</p><div class="row"><a class="btn solid" href="#level-1">${esc(K.opening.start)}</a><button class="btn" type="button" data-quick>${esc(K.opening.quick)}</button></div></div>`,
 1:()=>panel(1,`<p style="display:flex;flex-wrap:wrap;gap:0 10px">${F.school?`<b>${esc(F.school)}</b>`:todo('school name, city, years')}${F.childhood?`<span>${esc(F.childhood)}</span>`:todo('one childhood detail')}</p>`)+peek(1,K.levels[1].teaser),
 2:()=>panel(2)+find(0,innerWidth>760?'54%':'80%',innerWidth>760?'14%':'62%')+peek(2,K.levels[2].teaser),
 3:()=>panel(3)+peek(3,K.levels[3].teaser),
 4:()=>{const L=K.levels[4],A=L.stationA,B=L.stationB;return `<div class="panel"><div class="sh" ${show(0,.29)}><p class="where">Level 4, ${esc(L.where)}</p><h2>${esc(L.title)}</h2><p class="story">${esc(L.story)}</p></div>
  <div class="sh metric" ${show(.31,.52)}><p class="where">${esc(A.role)}</p><p class="big num">${A.big}</p><p class="story">${esc(A.line)}</p><button class="btn" type="button" data-sheet="A">${esc(A.button)}</button></div>
  <div class="sh stB" ${show(.57,.845)}><p class="where">${esc(B.role)}</p><h2 style="font-size:clamp(30px,3.600vw,52px)">${esc(B.line).replace('sign-ups','<span style="white-space:nowrap">sign-ups</span>')}</h2><button class="btn" type="button" data-sheet="B">${esc(B.button)}</button></div>${unl(4,.86)}</div>
  <div class="game sh" ${show(.57,.845)}><p class="cap"><span class="gl">New user sign-ups</span><span>${esc(B.note)}</span></p><p class="pct num" aria-live="polite">17%</p><div class="gauge"><i></i></div><ul>${B.friction.map((f,i)=>`<li><button type="button" data-fr="${i}" aria-label="Remove: ${esc(f)}">${esc(f)}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14"/></svg></button></li>`).join('')}</ul></div>`+peek(4,L.teaser)},
 leap:()=>{const L=K.levels.leap;return `<p class="hush sh" ${show(.03,.17)}>${esc(L.hush)}</p>
  <div class="env"><div class="bk"></div><div class="letter"><p>${esc(L.letterTop)}</p><p class="big">${esc(L.letterBig)}</p><svg viewBox="0 0 400 40" aria-hidden="true"><path d="M0,40V26Q60,6 120,24T250,18T400,26V40Z" fill="#DCCBD5"/><path d="M0,40V34Q90,18 190,32T400,34V40Z" fill="#B9A5B0"/></svg></div><div class="pk"></div><div class="flap"></div><button type="button" id="open"><i></i><b>${esc(L.open)}</b></button></div>
  <div class="bp"><div class="slot"></div><div class="clip"><div class="tk"><div class="mn"><h3>${esc(L.passTitle)}</h3><div class="rt"><span>${L.from}</span><svg viewBox="0 0 120 34" preserveAspectRatio="xMidYMid meet" aria-label="to"><path d="M4,26Q60,-8 116,26" stroke-dasharray="2 8" stroke-linecap="round"/></svg><span>${L.to}</span></div><dl><div><dt>Passenger</dt><dd>${esc(L.passenger)}</dd></div><div><dt>Class of</dt><dd class="num">${L.klass}</dd></div></dl></div><button class="st" type="button" id="tear"><span>${L.from} ${L.to}</span><i class="bar" aria-hidden="true"></i>${esc(L.tear)}</button></div></div></div>
  <div class="sky sh" ${show(.575,.65)}><h2>${esc(L.sky)}</h2></div>
  <div class="sky why sh" ${show(.66,.78)}><h3>${esc(L.why)}</h3>${F.whyCMU?`<p>${esc(F.whyCMU)}</p>`:todo('her own words, 1 to 2 sentences')}</div>
  <div class="land sh" ${show(.85,1.1)}><h2>${esc(L.land)}</h2></div>`},
 5:()=>{const L=K.levels[5];return `<div class="panel"><div class="sh" ${show(0,.46)}><p class="where">Level 5, ${esc(L.where)}</p><h2>${esc(L.title)}</h2><p class="story">${esc(L.story)}</p><button class="btn" type="button" data-sheet="5">${esc(L.button)}</button></div>
  <div class="sh" ${show(.48,.755)}><h2 style="font-size:clamp(32px,4.200vw,58px)">${esc(L.bossTitle)}</h2><p class="story">${esc(L.boss)}</p></div>${unl(5,.775)}</div>`+find(1,innerWidth>760?'56%':'12%',innerWidth>760?'20%':'50%')+peek(5,L.teaser)},
 6:()=>{const L=K.levels[6],m=innerWidth<=760;return `<div class="panel"><div class="sh" ${show(0,.605)}><p class="where">Level 6, ${esc(L.where)}</p><h2>${esc(L.title)}</h2><p class="story">${esc(L.story)}</p></div>${unl(6,.8)}</div>
  <div class="doors">${L.doors.map((d,i)=>`<button class="door" type="button" data-door="${i}" aria-expanded="false" style="left:${(m?[17,50,83]:[30,55,80])[i]}%;--dc:${['#6B2F42','#4F505A','#8A4A5E'][i]}"><span class="in"><b class="num">${big(d.big)}</b>${esc(d.small)}</span><span class="lf">${d.name}</span></button>`).join('')}</div>
  <div class="crowd sh" ${show(.62,.785)}><canvas aria-hidden="true"></canvas><div><p class="big num">942</p><p>${esc(L.crowd.line)}</p></div></div>`+peek(6,L.teaser)},
 7:()=>panel(7)+`<div class="tag sh" ${show(.4,.93)}><b>${esc(K.levels[7].now)}</b><span id="clock">Carmel, Indiana</span></div>`+find(2,innerWidth>760?'88%':'78%',innerWidth>760?'62%':'70%')+peek(7,K.levels[7].teaser),
 trophies:()=>`<div class="panel" style="width:min(700px,100% - 2*var(--gut))"><div><h2>${esc(K.trophies.title)}</h2><p>${esc(K.trophies.line)}</p></div></div>${K.trophies.items.map((t,i)=>`<button class="tr sh" type="button" data-trophy="${i}">${TA[t.art]}<span><b class="num">${big(t.big)}</b>${esc(t.small)}</span></button>`).join('')}`+peek('trophies',K.trophies.teaser),
 8:()=>{const L=K.levels[8];return `<div class="panel"><div class="sh" ${show(0,.4)}><p class="where">Level 8</p><h2>${esc(L.title)}</h2><p class="story">${esc(L.story)}</p></div><div class="sh" ${show(.44,1.1)}><h2>${esc(L.reveal)}</h2></div></div>`}
};
const TA={
 tiers:`<svg viewBox="0 0 160 170" aria-hidden="true"><path d="M8,170V120H56V170Z" fill="#CF7D6E"/><path d="M56,170V80H104V170Z" fill="#E79A8B"/><path d="M104,170V36H152V170Z" fill="#F0B5A9"/>${[[32,108],[80,68],[128,24]].map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="20" ry="8" fill="#F6F6F7"/><ellipse cx="${q[0]}" cy="${q[1]-7}" rx="20" ry="8" fill="#C9C6D0"/><ellipse cx="${q[0]}" cy="${q[1]-7}" rx="12" ry="4" fill="#F6F6F7"/>`).join('')}</svg>`,
 lens:`<svg viewBox="0 0 160 170" aria-hidden="true"><path d="M52,170H108L100,152H60Z" fill="#C9C6D0"/><path d="M74,154L78,108H86L90,154Z" fill="#A9A6B3"/><circle cx="82" cy="62" r="56" fill="#E79A8B"/><circle cx="82" cy="62" r="43" fill="#F6F6F7"/><path d="M52,82H66V66H52ZM75,82H89V50H75ZM98,82H112V38H98Z" fill="#6B2F42"/><path d="M50,46Q58,30 74,27" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`,
 door:`<svg viewBox="0 0 160 170" aria-hidden="true"><path d="M30,170V20Q30,6 44,6H116Q130,6 130,20V170Z" fill="#C9C6D0"/><path d="M42,170V28Q42,18 52,18H108Q118,18 118,28V170Z" fill="#E79A8B"/><path d="M42,170V28Q42,18 52,18L84,34V170Z" fill="#8A4A5E"/><circle cx="76" cy="104" r="4" fill="#F6F6F7"/><path d="M101,140V74M90,88L101,72L112,88" stroke="#F6F6F7" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 horn:`<svg viewBox="0 0 160 170" aria-hidden="true"><path d="M44,170H116L108,152H52Z" fill="#C9C6D0"/><path d="M74,152V112H88V152Z" fill="#A9A6B3"/><path d="M26,68L118,18V126L26,92Z" fill="#E79A8B"/><path d="M26,82L118,84V126L26,92Z" fill="#CF7D6E"/><ellipse cx="118" cy="72" rx="15" ry="54" fill="#F0B5A9"/><ellipse cx="119" cy="72" rx="8" ry="34" fill="#6B2F42"/><path d="M26,68Q10,70 12,82Q14,92 26,92Z" fill="#8A4A5E"/><path d="M144,40L156,32M148,72H160M144,104L156,112" stroke="#F6F6F7" stroke-width="5" stroke-linecap="round"/></svg>`,
 key:`<svg viewBox="0 0 160 170" aria-hidden="true"><path d="M48,170H112L104,152H56Z" fill="#C9C6D0"/><path d="M73,154V72H87V154Z" fill="#E79A8B"/><path d="M87,104H112V118H104V126H96V118H87ZM87,132H106V144H87Z" fill="#CF7D6E"/><path fill-rule="evenodd" d="M80,2A40,40 0 1 1 79,2ZM80,22A20,20 0 1 0 81,22Z" fill="#E79A8B"/><path d="M52,28Q60,12 78,11" stroke="#F0B5A9" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`};

$('#main').insertAdjacentHTML('beforeend',ORD.map(([id,bg,dk])=>`<section class="lv${dk?' dark':''}" id="${typeof id==='number'?'level-'+id:id}" data-id="${id}" style="--bg:${bg}" aria-label="${esc(id==='opening'?'Opening':id==='trophies'?K.trophies.title:id==='leap'?'The leap, Mumbai to Pittsburgh':'Level '+id+', '+K.levels[id].title)}"><div class="stage">${id==='leap'?'<div class="night"></div><div class="dawn"></div>':''}<svg class="bk" aria-hidden="true"></svg>${H[id]()}<svg class="fr" aria-hidden="true"></svg></div></section>`).join('')+closing());
function photo(cls=''){return F.photo?`<img ${cls} src="${esc(F.photo)}" alt="Portrait of Sanghmitra Wankhade" loading="lazy">`:''}
function links(){const c=K.closing;return `<a class="btn solid" href="mailto:${K.person.email}">${esc(c.email)}</a>${/^https:\/\//.test(F.linkedin)?`<a class="btn" href="${esc(F.linkedin)}" target="_blank" rel="noopener">${esc(c.linkedin)}</a>`:todo('LinkedIn URL')}${F.resume?`<button class="btn" type="button" data-resume>${esc(c.resume)}</button>`:todo('resume file')}`}
function closing(){const c=K.closing;return `<section class="close" id="contact" aria-labelledby="close-h"><div class="frame">${Avatar.bust()}${F.photo?photo('class="ph" style="opacity:0"'):todo('her photo. The drawing fades into it here')}</div><div><h2 id="close-h">${esc(c.headline)}</h2><dl><dt>${esc(c.want)}</dt><dd>${F.targetRole?esc(F.targetRole):todo('target role')}</dd></dl><div class="acts">${links()}</div><p class="addr"><span>${K.person.email}</span><button type="button" data-copy>Copy address</button></p></div></section>
<section class="done" id="complete" aria-labelledby="done-h"><div><h2 id="done-h">${esc(c.doneTitle)}</h2><p>${esc(c.doneLine)}</p><div class="acts dark"><button class="btn solid" type="button" id="save">Save the page</button><button class="btn" type="button" data-pass>Open the passport</button></div></div><img id="card" alt="Journey complete passport page with eight stamps, Sanghmitra Wankhade, Product Manager, and five career wins" width="900" height="1200"></section>
<footer><span>${esc(K.person.name)}, ${esc(K.person.role)}</span><a href="#opening">Back to the first dot</a></footer>`}

/* ---- journey map ---- */
const NAV=[1,2,3,4,'leap',5,6,7,8];
$('#map').innerHTML=NAV.map(i=>`<li><a href="#${i==='leap'?'leap':'level-'+i}" data-n="${i}"><i>${i==='leap'?'<svg viewBox="0 0 30 26" width="12" aria-hidden="true"><path fill="currentColor" d="M1 13L29 1L20 25L13 17Z"/></svg>':i}</i><span>${esc(K.levels[i].nav)}</span></a></li>`).join('');

/* ---- scene engine ---- */
const scenes=[],byId={};
class Scene{
 constructor(el){this.el=el;this.id=el.dataset.id;this.def=this.id==='opening'?Open:Scenes[this.id];this.st=$('.stage',el);this.bk=$('svg.bk',el);this.fr=$('svg.fr',el);this.p=0;this.pr={v:0};this.ps=-1;
  el.style.height=this.def.N*100+'vh';this.sh=$$('[data-show]',el).map(n=>[n,...n.dataset.show.split(',').map(Number)]);this.peek=$('.peek',el)}
 build(){const d=this.def,w=this.st.clientWidth,h=this.st.clientHeight,W=900*w/h,c=this.c={W,N:d.N,mob:w<=760,m:Math.max(14*900/h,W*.03),dir:d.dir,X:x=>d.dir>0?x:W-x,K:{},px:h/900,st:this.st};
  c.k=n=>c.K[n]||(c.K[n]=this.st.querySelector(`[data-k="${n}"]`));
  d.pre&&d.pre(c);const back=d.draw(c),pd=d.path(c),flip=d.dir<0?`transform="translate(${W},0) scale(-1,1)"`:'';
  for(const s of[this.bk,this.fr])s.setAttribute('viewBox',`0 0 ${W} 900`);
  this.bk.innerHTML=back;const ghost=this.el.classList.contains('dark')?'#F6F6F7':'#3B3C42';
  this.fr.innerHTML=(c.fg||'')+(d.fgOf?d.fgOf(c):'')+`<g data-k="lw"><g ${flip}><path d="${pd}" fill="none" stroke="${ghost}" stroke-width="2" opacity=".22" ${d.dash?'stroke-dasharray="3 14" stroke-linecap="round"':''}/><path data-k="ln" d="${pd}" fill="none" stroke="#E79A8B" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></g></g>`+(d.frontPre?d.frontPre(c):'')+(d.outfit?`<g data-k="av" data-hold="${d.hold||''}">${Avatar.svg(d.outfit,d.prop)}</g>`:'');
  const ln=c.ln=c.k('ln');c.total=ln.getTotalLength();const n=700;c.pts=[];for(let i=0;i<=n;i++){const l=c.total*i/n,q=ln.getPointAtLength(l);c.pts.push([l,q.x,q.y])}
  const xm=Math.max(...c.pts.map(q=>q[1]));c.a=c.pts.find(q=>q[1]>c.m+56)?.[0]||0;let bi=c.pts.length-1;while(bi&&c.pts[bi][1]>xm-58)bi--;c.b=c.pts[bi][0];
  ln.style.strokeDasharray=`${c.total} ${c.total+60}`;
  c.draw=l=>{ln.style.strokeDashoffset=c.total-l;ln.style.visibility=l<1?'hidden':'visible'};
  c.pt=l=>ln.getPointAtLength(clamp(l,0,c.total));
  c.lenAt=x=>{const P=c.pts;for(let i=1;i<P.length;i++)if(P[i][0]>=c.a&&P[i][1]>=x){const a=P[i-1],b=P[i];return lerp(a[0],b[0],clamp((x-a[1])/((b[1]-a[1])||1)))}return c.b};
  c.nearest=(x,y)=>c.pts.reduce((a,q)=>{const e=(q[1]-x)**2+(q[2]-y)**2;return e<a[1]?[q[0],e]:a},[0,1e12])[0];c.lpk=()=>c.lp;
  const av=c.k('av');c.avAt=(x,y,pose,ph,s,o=1,dir=d.dir)=>{av.setAttribute('transform',`translate(${x.toFixed(1)},${(y-3).toFixed(1)}) scale(${dir*s},${s})`);av.style.opacity=o;av.style.visibility=o<.01?'hidden':'visible';Avatar.pose(av,pose,RM?0:ph)};
  c.av=(x,pose,ph,s,o)=>{const q=c.pt(c.lenAt(x));c.avAt(c.X(q.x),q.y,pose,ph,s,o)};
  const par=$$('[data-par]',this.bk).map(n=>[n,+n.dataset.par]);c.par=v=>par.forEach(([n,f])=>n.setAttribute('transform',`translate(${v*f},0)`));
  c.world=(x,y=0)=>c.k('lw').setAttribute('transform',`translate(${x},${y})`);
  c.day=v=>{this.dawn=this.dawn||$('.dawn',this.el);this.dawn.style.opacity=v;const t=v>.6;if(this.lt!==t){this.lt=t;this.el.classList.toggle('dark',!t);tone()}};
  c.tag=(x,y)=>{const t=$('.tag',this.el);t.style.left=x/W*100+'%';t.style.top=y/9+'%'};
  c.trophy=()=>{};
  if(this.id==='trophies'){const sp=d.spots(c),bt=$$('.tr',this.el);this.el.style.setProperty('--tw',(c.mob?W*.29:Math.min(W*.24,260))*c.px+'px');this.el.style.setProperty('--th',(c.mob?120:158)*c.px+'px');bt.forEach((b,i)=>{b.style.left=sp[i][0]/W*100+'%';b.style.top=sp[i][1]/9+'%'});c.trophy=p=>bt.forEach((b,i)=>b.classList.toggle('on',p>.3+i*.07))}
  if(this.id==='6'){this.el.style.setProperty('--dw',Math.min(W*(c.mob?.29:.17),250)*c.px+'px');this.el.style.setProperty('--dh',(c.mob?330:370)*c.px+'px');crowd.init(this)}
  d.after&&d.after(c);this.ok=true;this.ps=-1;this.render(this.p)}
 render(p){this.p=p;if(!this.ok)return;
  if(RM&&this.def.rest)p=this.def.rest.reduce((a,b)=>Math.abs(b-p)<Math.abs(a-p)?b:a);
  this.def.render(p,this.c);for(const[n,a,b]of this.sh)n.classList.toggle('on',p>=a&&p<b);
  if(this.peek)this.peek.style.transform=`translateY(${RM?0:(1-ease(map(p,.86,.94)))*102}%)`;
  extra[this.id]&&extra[this.id](p,this)}
 set(p){this.p=p;if(!this.ok)this.build();else this.render(p);reach(this.id,p)}
}
/* ---- opening: the dot becomes the line, the line becomes her name ---- */
const name={v:0,started:false,f:()=>byId.opening&&byId.opening.render(byId.opening.p)};
const Open={N:2.1,dir:1,outfit:'blazer',prop:'',
 draw(c){const W=c.W,m=c.mob;let s='';[['#2D2E34',640,30],['#32333A',690,60],['#26272C',770,90]].forEach(([f,y,q],i)=>s+=`<path d="M-20,${y+q}Q${W*(.2+i*.12)},${y-q} ${W*(.5+i*.05)},${y+q*.4}T${W+20},${y-q*.2}V920H-20Z" fill="#000" opacity=".18" transform="translate(0,-8)"/><path d="M-20,${y+q}Q${W*(.2+i*.12)},${y-q} ${W*(.5+i*.05)},${y+q*.4}T${W+20},${y-q*.2}V920H-20Z" fill="${f}"/>`);
  const gx=m?36*900/c.st.clientHeight:c.W*.07,words=Object.values(NAME_STROKES),k=m?Math.min((W-gx*1.9)/154,2.900):Math.min((W-gx*2)/303,4.600),rows=m?[[gx,320],[gx,320+k*34]]:[[gx,390],[gx+k*168,390]];c.st0=[];let paths='';
  words.forEach((w,wi)=>w.s.forEach(st=>{const q=st.map(a=>[rows[wi][0]+(a[0]-w.box[0])*k,rows[wi][1]+a[1]*k]);let d=`M${q[0]}`;if(q.length<3)d+=q.slice(1).map(a=>'L'+a).join('');else{for(let i=1;i<q.length-1;i++)d+=`Q${q[i]} ${(q[i][0]+q[i+1][0])/2},${(q[i][1]+q[i+1][1])/2}`;d+=`L${q[q.length-1]}`}c.st0.push(d);c.last=q[q.length-1];c.first=c.first||q[0]}));
  c.sw=m?4.500:6.500;return s+`<g fill="none" stroke="#E79A8B" stroke-width="${c.sw}" stroke-linecap="round" stroke-linejoin="round">${c.st0.map(d=>`<path class="nm" d="${d}"/>`).join('')}</g>`},
 path(c){const W=c.W,[x,y]=c.last,m=c.m;return `M${x},${y}C${x+W*.05},${y-10} ${W-m+6},${y+60} ${W-m},${y+190}Q${W-m-10},${G} ${W-m-90},${G}H${m+60}Q${m},${G} ${m},${G+60}V900`},
 after(c){c.nm=$$('.nm',c.st);c.nl=c.nm.map(n=>n.getTotalLength());c.sum=c.nl.reduce((a,b)=>a+b);c.nm.forEach((n,i)=>n.style.strokeDasharray=`${c.nl[i]} ${c.nl[i]+30}`)},
 render(p,c){if(!c.nm)return;const s=map(p,.49,.72),v=RM?1:Math.max(name.v,s);let left=v*c.sum,tip=c.first;c.nm.forEach((n,i)=>{const l=clamp(left,0,c.nl[i]);n.style.strokeDashoffset=c.nl[i]-l;n.style.visibility=l>0?'visible':'hidden';if(l>0&&l<c.nl[i]){const q=n.getPointAtLength(l);tip=[q.x,q.y]}left-=c.nl[i]});
  const sw=RM?1:Math.min(Math.max(map(name.w||0,0,1)*.8,map(p,.62,1)),v>=1?1:0);const ground=c.lenG||(c.lenG=c.nearest(c.m+70,G));c.draw(p>.9?lerp(ground,c.total,map(p,.9,1)):sw*ground/.8>ground?ground:sw/.8*ground);
  c.k('lw').querySelector('path').style.opacity=0;const dot=$('#dot');dot.style.left=tip[0]/c.W*100+'%';dot.style.top=tip[1]/9+'%';dot.classList.toggle('gone',v>=1);dot.firstChild.style.opacity=v>0?0:1;
  const x=c.W*(c.mob?.84:.86);c.avAt(x,G,'wave',performance.now()/260,c.mob?.62:.84,map(sw,.3,.55)*(1-map(p,.95,.99)),-1)}};
function drawName(){if(name.started)return;name.started=true;note([0,4,7,12]);tween(name,{v:1},2.600*(1-name.v)+.2,()=>{name.w=name.w||0;tween(name,{w:1},1.300)})}

/* ---- per-level extras ---- */
const env={v:0,f:()=>byId.leap.render(byId.leap.p)},tear={v:0,f:env.f};
const game={off:new Set(),user:false};
const crowd={init(s){const cv=$('canvas',s.el),w=s.st.clientWidth,h=s.st.clientHeight,r=Math.min(devicePixelRatio||1,2),N=K.levels[6].crowd.to;cv.width=w*r;cv.height=h*r;const x=cv.getContext('2d');this.x=x;this.n=0;const g=Math.sqrt(w*(h-70)/N)*.985,cols=Math.ceil(w/g),R=U.rng(3);this.q=[];for(let i=0;i<N;i++)this.q.push([(i%cols+.5*(Math.floor(i/cols)%2))*g+R()*2,h-Math.floor(i/cols)*g-g*.6+R()*2]);
  const mk=(a,b)=>{const c=document.createElement('canvas');c.width=c.height=Math.ceil(g*1.12*r);const y=c.getContext('2d'),z=c.width/30;y.scale(z,z);y.fillStyle=a;y.beginPath();y.moveTo(3,30);y.quadraticCurveTo(3,16,15,16);y.quadraticCurveTo(27,16,27,30);y.fill();y.fillStyle=b;y.beginPath();y.arc(15,9,6.500,0,7);y.fill();return c};
  this.sp=[mk('#E79A8B','#4A2A2E'),mk('#E79A8B','#6B2F42'),mk('#D98878','#3B3C42'),mk('#F0B5A9','#4A2A2E')];this.old=[mk('#A9A6B3','#5C5D66')];this.g=g;this.r=r;this.w=w;this.h=h},
 draw(n){const x=this.x;if(n===this.n)return;let i=this.n;if(n<i){x.clearRect(0,0,1e5,1e5);i=0}const s=this.g*1.12,r=this.r;for(;i<n;i++){const q=this.q[i],im=i<942?this.old[0]:this.sp[(i*7)%4];x.drawImage(im,(q[0]-s/2)*r,(q[1]-s/2)*r)}this.n=n}};
function fr(i,user){if(game.off.has(i))return;game.off.add(i);const li=$$('.game li')[i];li.className='off';$('button',li).setAttribute('aria-disabled','true');if(user){game.user=true;note([game.off.size*2])}gameUp()}
function gameUp(){const v=K.levels[4].stationB.steps[game.off.size];$('.game .pct').textContent=v+'%';$('.game .gauge i').style.transform=`scaleX(${v/36})`;$('.game .gl').textContent=game.off.size>3?'After the onboarding revamp':'New user sign-ups'}
const extra={
 4(p){[.7,.73,.76,.79].forEach((t,i)=>p>t&&fr(i))},
 leap(p,s){const E=s.E||(s.E={e:$('.env',s.el),l:$('.letter',s.el),f:$('.flap',s.el),b:$('.bp',s.el),t:$('.tk',s.el),s:$('#tear'),pk:$('.pk',s.el)});
  const inn=ease(map(p,.08,.15)),o=Math.max(env.v,map(p,.18,.25)),gone=ease(map(p,.32,.36)),fl=map(o,0,.45),up=ease(map(o,.4,1));
  E.e.style.transform=`translateY(${(1-inn)*70+up*14}svh) rotate(${(1-inn)*-14}deg) scale(${1-gone*.1})`;E.e.style.opacity=1-gone;E.e.style.visibility=inn<=0||gone>=1?'hidden':'visible';E.e.classList.toggle('open',o>0);
  E.f.style.transform=`rotateX(${fl*178}deg)`;E.f.style.zIndex=fl>.5?0:4;E.f.style.background=fl>.5?'#C9B4BF':'';E.l.style.transform=`translateY(${-up*72}%)`;E.l.style.zIndex=1;E.pk.style.zIndex=3;
  if(o>.5&&!env.sung){env.sung=true;note([12,16,19,24,19,28],.26)}
  const pr=map(p,.345,.405),tr=Math.max(tear.v,map(p,.44,.475)),bg=map(p,.48,.505);E.b.style.visibility=pr<=0||bg>=1?'hidden':'visible';E.b.style.opacity=1-bg;E.t.style.transform=`translateY(${-(1-pr)*102}%)`;E.s.style.transform=`translate(${tr*26}px,${tr*34}px) rotate(${tr*13}deg)`;
  if(tr>.05&&!tear.snd){tear.snd=true;noise()}},
 6(p,s){[.4,.46,.52].forEach((t,i)=>p>t&&door(i,true));const f=K.levels[6].crowd,q=ease(map(p,.635,.75)),n=Math.round(lerp(f.from,f.to,q));$('.doors',s.el).style.opacity=p>.62&&p<.785?0:1;if(p>.6&&p<.8){crowd.draw(n);$('.crowd .big',s.el).innerHTML=q>=1?big('4,800+'):n.toLocaleString('en-US')}},
 };
function door(i,auto){const d=$$('.door')[i];if(!d.classList.contains('open')){d.classList.add('open');d.setAttribute('aria-expanded','true');if(!auto)note([5,9])}else if(!auto){const D=K.levels[6].doors[i];sheet([{h:D.name,sub:'KATBOTZ, New Jersey, 2024 to 2026',items:D.items}])}}

/* ---- progress ---- */
const mapEl=$('#map'),navA=$$('a',mapEl);
function reach(id,p){const i=+id;if(i&&p>(i===8?.6:i===4?.86:.76)&&!earned.has(i)){earned.add(i);$('#count').textContent=earned.size;$('#count').dataset.n=earned.size;if(document.hasFocus())note([i,i+4,i+7])}}
$('#count').dataset.n=0;
function tone(){const y=32;for(const s of $$('main>section')){const r=s.getBoundingClientRect();if(r.top<=y&&r.bottom>y){$('#bar').dataset.tone=s.classList.contains('dark')||s.id==='complete'?'dark':'light';break}}}
function where(){let v=0,cur=null;const h=innerHeight;NAV.forEach((n,i)=>{const s=byId[n],r=s.el.getBoundingClientRect(),q=clamp((h*.6-r.top)/r.height);if(r.top<h*.6){cur=n;v=i+q}navA[i].classList.toggle('hit',r.top<h*.6)});
 navA.forEach(a=>a.dataset.n==cur?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'));mapEl.style.setProperty('--p',cur===null?(name.v>=1||scrollY>h*.3?.05:0):Math.min(1,.05+v/8.200*.95));tone()}

$$('section.lv').forEach(el=>{const s=new Scene(el);scenes.push(s);byId[s.id]=s});
const prog=s=>{const r=s.el.getBoundingClientRect(),h=s.st.clientHeight;return clamp((h-r.top)/r.height)};
scenes.forEach(s=>{if(GS){if(RM)ScrollTrigger.create({trigger:s.el,start:'top bottom',end:'bottom bottom',onUpdate:t=>s.set(t.progress),onRefresh:t=>t.progress>0&&s.set(t.progress)});
  else gsap.to(s.pr,{v:1,ease:'none',onUpdate:()=>s.set(s.pr.v),scrollTrigger:{trigger:s.el,start:'top bottom',end:'bottom bottom',scrub:.35}});
  ScrollTrigger.create({trigger:s.el,start:'top bottom+=120%',end:'bottom top',onToggle:t=>{s.live=t.isActive;if(t.isActive){if(s.id==='6'||s.id==='7')loadWorld();if(!s.ok)s.build()}}})}});
let tick=0;addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;where();if(!GS)scenes.forEach(s=>{const r=s.el.getBoundingClientRect();if(r.top<innerHeight*1.2&&r.bottom>-200)s.set(prog(s))})})},{passive:true});
byId.opening.p=prog(byId.opening);byId.opening.build();byId[1].build();if(!GS)scenes.forEach(s=>s.build());
/* idle life: breathing, waving. Only for the stage on screen. */
let last=0;function idle(t){if(t-last>32&&!document.hidden){last=t;const h=innerHeight;for(const s of scenes)if(s.ok){const r=s.el.getBoundingClientRect();if(r.top<h*.6&&r.bottom>h*.4){s.render(s.p);break}}}requestAnimationFrame(idle)}if(!RM)requestAnimationFrame(idle);
let vw=innerWidth,vh=innerHeight,rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(innerWidth===vw&&Math.abs(innerHeight-vh)<130)return;vw=innerWidth;vh=innerHeight;scenes.forEach(s=>{if(s.ok)s.build()});where()},180)});
function loadWorld(){if(window.WORLD||loadWorld.d)return;loadWorld.d=1;const t=document.createElement('script');t.src='world.js';t.onload=()=>byId[7].ok&&byId[7].build();document.body.append(t)}
/* jumping by map or hash: land where the title is readable */
function jump(h){const el=document.getElementById(h);if(!el)return false;const top=el.getBoundingClientRect().top+scrollY;scrollTo(0,h==='opening'?0:top+(el.classList.contains('lv')?innerHeight*.12:0));where();return true}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href').slice(1);e.preventDefault();if(h==='summary')return quick();if(jump(h)){try{history.replaceState(null,'','#'+h)}catch{}}});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);h==='summary'?quick():jump(h)});

/* ---- dialogs ---- */
const openD=d=>{if(!d.open)d.showModal();d.scrollTop=0};
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));
function sheet(b,title){$('#sheet').innerHTML=xBtn+b.map((x,i)=>`<div class="blk"><${i?'h3':'h2 id="sheet-h"'}>${esc(x.h)}</${i?'h3':'h2'}><p class="sub">${esc(x.sub)}</p><ul>${x.items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`).join('');openD($('#sheet'))}
function trophy(i){const t=K.trophies.items[i];$('#sheet').innerHTML=xBtn+`<h2 id="sheet-h" class="num">${big(t.big)}</h2><p class="sub">${esc(t.small)}</p><div class="steps"><div><h3>Challenge</h3><p>${esc(t.challenge)}</p></div><div><h3>What she did</h3><p>${esc(t.did)}</p></div><div><h3>Result</h3><p>${esc(t.result)}</p></div></div>`;openD($('#sheet'));note([i,i+7])}
function pass(){$('#passport').innerHTML=xBtn+`<div class="sp"><div class="pg"><h2 id="pass-h">Passport</h2><p>${earned.size} of 8 stamps.${earned.size<8?' Scroll the journey to collect the rest.':' Journey complete.'}</p><ol id="stamps">${[1,2,3,4,5,6,7,8].map(i=>`<li>${stamp(i,earned.has(i))}${earned.has(i)?esc(i===8?'Unwritten':K.levels[i].unlock):`Level ${i}`}</li>`).join('')}</ol><p class="pl">${[0,1,2].map(i=>dart.replace('<svg','<svg class="'+(found.has(i)?'g':'')+'"').replace('fill="#CF7D6E"',found.has(i)?'fill="#CF7D6E"':'fill="#A9A6B3"')).join('')}<span>${found.size} of 3 hidden paper planes</span></p></div><div class="pg"><h2>Skills</h2><dl>${K.skills.map(s=>`<div><dt><h3>${esc(s.h)}</h3></dt><dd>${esc(s.t)}</dd></div>`).join('')}</dl></div></div>`;openD($('#passport'))}
function quick(){const R=K.recruiter,jl=a=>`<ul class="j">${a.map(j=>`<li><span class="num">${esc(j[0])}</span><p><b>${esc(j[1])}</b><br>${esc(j[2])}</p></li>`).join('')}</ul>`;
 $('#summary-d').innerHTML=xBtn+`<div class="sm"><header><div class="pic">${F.photo?photo():Avatar.bust()}</div><div><h2 id="sum-h">${esc(K.person.name)}</h2><p>${esc(R.line)}</p></div></header>
 <div class="c"><a class="btn solid" href="mailto:${K.person.email}">Email</a><span>${K.person.email}</span>${/^https:\/\//.test(F.linkedin)?`<a href="${esc(F.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`:todo('LinkedIn URL')}${F.resume?'<button type="button" class="btn" data-resume>Download resume</button>':todo('resume file')}</div>
 <div class="w"><h3>Top wins</h3><ul>${R.wins.map(w=>`<li><b>${big(w[0])}</b>${esc(w[1])}</li>`).join('')}</ul></div>
 <div class="rt"><div><h3>Experience</h3>${jl(R.jobs)}</div><div class="two"><div><h3>Education</h3><ul class="k">${R.study.map(s=>`<li style="margin-bottom:6px"><b>${esc(s[1])}</b><br>${esc(s[2])}, <span class="num">${esc(s[0])}</span></li>`).join('')}</ul></div><div><h3>Skills</h3><p class="k">${K.skills.slice(0,4).map(s=>esc(s.t)).join(', ')}</p></div></div></div></div>`;openD($('#summary-d'))}
let tt;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),6500)}

document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.sheet)sheet(d.sheet==='A'?K.levels[4].stationA.details:d.sheet==='B'?K.levels[4].stationB.details:K.levels[d.sheet].details);
 else if(d.trophy)trophy(+d.trophy);else if(d.fr)fr(+d.fr,true);else if(d.door)door(+d.door);
 else if('quick'in d||t.id==='b-quick')quick();else if('pass'in d||t.id==='b-pass')pass();
 else if(d.plane){const i=+d.plane;if(!found.has(i)){found.add(i);t.classList.add('got');toast(K.planes[i]);note([12,14,19]);setTimeout(()=>t.style.visibility='hidden',1000)}}
 else if(t.id==='open'){tween(env,{v:1},1.500)}else if(t.id==='tear'){tween(tear,{v:1},.7)}
 else if('copy'in d){const ok=()=>toast('Address copied.');navigator.clipboard?.writeText(K.person.email).then(ok,()=>toast(K.person.email))||toast(K.person.email)}
 else if('resume'in d)fetch(F.resume).then(r=>r.blob()).then(b=>save(b,F.resume.split('/').pop())).catch(()=>toast('The resume could not be loaded. Email works.'));
 else if(t.id==='save')saveCard()});

/* ---- the dot: click, tap, keyboard or drag ---- */
{const d=$('#dot');let x0=null,moved=0;d.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||name.started)return;x0=e.clientX;moved=0;d.setPointerCapture(e.pointerId)});
d.addEventListener('pointermove',e=>{if(x0===null)return;moved=Math.max(moved,Math.abs(e.clientX-x0));name.v=clamp((e.clientX-x0)/(innerWidth*.6),0,.98);name.f()});
d.addEventListener('pointerup',()=>{if(x0!==null){x0=null;if(moved>4)drawName()}});d.addEventListener('pointercancel',()=>x0=null);d.addEventListener('click',drawName);setTimeout(()=>{if(x0===null)drawName()},4500)}

/* ---- sound: off until asked for ---- */
let ac=null,snd=false;function note(ns,gap=.13){if(!snd||!ac)return;ns.forEach((n,i)=>{const t=ac.currentTime+i*gap,f=523.250*2**(n/12);for(const[m,g]of[[1,.09],[3,.022],[5.400,.008]]){const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=f*m;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.006);a.gain.exponentialRampToValueAtTime(.0001,t+1.400/m**.4);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+1.500)}})}
function noise(){if(!snd||!ac)return;const b=ac.createBuffer(1,ac.sampleRate*.25,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)*(.4+.6*Math.random());const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=2600;g.gain.value=.12;s.buffer=b;s.connect(f).connect(g).connect(ac.destination);s.start()}
$('#b-sound').onclick=e=>{snd=!snd;if(snd){ac=ac||new (window.AudioContext||webkitAudioContext)();ac.resume();note([0,7,12])}e.currentTarget.setAttribute('aria-pressed',snd)};

/* ---- clock at the current level ---- */
const clock=()=>{try{$('#clock').textContent='Carmel, Indiana, '+new Intl.DateTimeFormat('en-US',{timeZone:'America/Indiana/Indianapolis',hour:'numeric',minute:'2-digit'}).format(new Date())}catch{}};clock();setInterval(clock,20000);

/* ---- journey complete page, drawn to an image ---- */
let cardBlob=null;async function card(){try{await Promise.all([document.fonts.load('40px Gloock'),document.fonts.load('600 24px "Anek Latin"')])}catch{}
 const c=document.createElement('canvas');c.width=900;c.height=1200;const x=c.getContext('2d');x.fillStyle='#F6F6F7';x.fillRect(0,0,900,1200);x.fillStyle='#6B2F42';x.fillRect(0,0,900,236);x.fillStyle='#F6F6F7';x.textBaseline='alphabetic';x.font='68px Gloock, serif';x.fillText(K.closing.doneTitle,60,112);x.font='600 30px "Anek Latin", sans-serif';x.fillText(K.person.name+', '+K.person.role,62,172);
 const nm=[1,2,3,4,5,6,7,8].map(i=>i===8?'Unwritten':K.levels[i].unlock);
 nm.forEach((n,i)=>{const cx=135+(i%4)*210,cy=350+(i>3?235:0);x.save();x.translate(cx,cy);x.rotate([-.1,.07,-.05,.09,.06,-.08,.05,-.06][i]);x.scale(1.180,1.180);x.translate(-60,-60);x.fillStyle='#E79A8B';x.fill(new Path2D(SH[i]));x.translate(60,60);x.scale(.86,.86);x.translate(-60,-60);x.strokeStyle='#4A1F2E';x.lineWidth=2.500;x.stroke(new Path2D(SH[i]));x.lineWidth=5.500;x.lineCap=x.lineJoin='round';x.stroke(new Path2D(IC[i]));x.restore();
  x.fillStyle='#3B3C42';x.textAlign='center';x.font='600 21px "Anek Latin", sans-serif';const w=n.split(' '),half=Math.ceil(w.length/2);(w.length>1?[w.slice(0,half).join(' '),w.slice(half).join(' ')]:[n]).forEach((l,j)=>x.fillText(l,cx,cy+98+j*24));x.textAlign='left'});
 x.strokeStyle='#CFCBD8';x.lineWidth=2;x.beginPath();x.moveTo(60,738);x.lineTo(840,738);x.stroke();
 K.trophies.items.forEach((t,i)=>{const y=794+i*62;x.fillStyle='#3B3C42';x.font='38px Gloock, serif';{const g=t.big.replace('+','');x.fillText(g,60,y);if(g!==t.big){const w=x.measureText(g).width;x.font='600 36px "Anek Latin", sans-serif';x.fillText('+',62+w,y)}}x.font='500 25px "Anek Latin", sans-serif';x.fillText(t.small,368,y-3)});
 x.fillStyle='#3B3C42';x.fillRect(0,1106,900,94);x.fillStyle='#F6F6F7';x.font='600 28px "Anek Latin", sans-serif';x.fillText(K.person.email,60,1163);
 cardBlob=await new Promise(r=>c.toBlob(r,'image/png'));$('#card').src=URL.createObjectURL(cardBlob)}
if('IntersectionObserver'in window){const ioCard=new IntersectionObserver(e=>{if(e.some(q=>q.isIntersecting)){ioCard.disconnect();card()}},{rootMargin:'1800px'});ioCard.observe($('#complete'))}else card();
async function save(blob,filename){if(window.claude?.use){let d=null;try{d=await Promise.race([claude.use('downloads'),new Promise(r=>setTimeout(r,3000,null))])}catch{}if(!d)return toast('Saving is off in this view. Press and hold the image, or right-click it, to keep a copy.');try{await d.save({filename,data:blob})}catch{toast('Not saved.')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click()}
async function saveCard(){if(!cardBlob)await card();save(cardBlob,'Sanghmitra-Wankhade-Journey-Complete.png')}

/* the illustration crossfades into the real photo */
const ph=$('.ph');if(ph){const ioPh=new IntersectionObserver(e=>{if(e[0].isIntersecting){ioPh.disconnect();if(RM||!GS)ph.style.opacity=1;else gsap.to(ph,{opacity:1,duration:1.800,delay:.9})}},{threshold:.5});ioPh.observe(ph)}

gameUp();where();if(GS&&document.fonts)document.fonts.ready.then(()=>ScrollTrigger.refresh());
{const h=location.hash.slice(1);if(h==='summary')quick();else if(h&&document.getElementById(h))requestAnimationFrame(()=>jump(h))}
window.__site={byId,name,drawName};
}
