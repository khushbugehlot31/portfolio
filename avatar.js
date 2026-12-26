/* The illustrated Sanghmitra. One face, one skeleton; only outfit, prop and pose change.
   Avatar.svg(outfit, prop) -> markup, feet at 0,0, about 310 units tall, facing right.
   Avatar.pose(node, name, phase) -> moves the joints. */
{
const SK='#B87C58', SKD='#9C6344', HAIR='#2B2024', HAIR2='#4A3840', CORAL='#E79A8B', CORALD='#CF7D6E';
const OUT={
  school:{top:'#E6E4EC',topD:'#CFCDD7',leg:'#6B2F42',legD:'#532233',kind:'shirt',tie:'#6B2F42'},
  college:{top:'#B9B6C4',topD:'#9C98AA',leg:'#767C99',legD:'#5F6581',kind:'tee'},
  mba:{top:'#6E7079',topD:'#585A63',leg:'#C9C6D0',legD:'#AAA7B4',kind:'blazer'},
  work:{top:'#6B2F42',topD:'#532233',leg:'#3B3C42',legD:'#2B2C31',kind:'blazer'},
  travel:{top:'#C9C6D0',topD:'#A9A6B3',leg:'#6E7079',legD:'#585A63',kind:'coat'},
  hoodie:{top:'#6B2F42',topD:'#532233',leg:'#5A6078',legD:'#474C62',kind:'hoodie'},
  blazer:{top:'#8D8F98',topD:'#73757E',leg:'#3B3C42',legD:'#2B2C31',kind:'blazer'},
  suit:{top:'#9B9DA6',topD:'#80828B',leg:'#9B9DA6',legD:'#80828B',kind:'blazer'}
};
let uid=0;
/* Head drawn at portrait size: chin at y=68, crown at y=-94 */
function hairBack(){return `<path d="M-6,-95C-60,-96 -72,-44 -69,8C-67,80 -80,150 -72,226Q-30,238 0,232Q36,238 70,222C78,150 68,80 68,8C70,-46 46,-94 -6,-95Z" fill="${HAIR}"/>`}
function head(){const i='f'+(++uid);return `
<path d="M-22,40L-23,112Q0,130 25,112L22,40Z" fill="${SK}"/><path d="M-22,48Q2,86 22,50L23,74Q2,96 -22,72Z" fill="${SKD}"/>
<clipPath id="${i}"><path d="M-45,-34C-47,6 -42,32 -24,53C-11,68 11,69 24,55C41,36 48,8 46,-30C44,-88 -42,-90 -45,-34Z"/></clipPath>
<g clip-path="url(#${i})"><rect x="-50" y="-95" width="100" height="170" fill="${SK}"/>
<path d="M-50,-95H-20C-40,-40 -36,30 -8,70H-50Z" fill="${SKD}" opacity=".45"/>
<ellipse cx="29" cy="20" rx="12" ry="8" fill="#C9705F" opacity=".28"/><ellipse cx="-25" cy="21" rx="10" ry="8" fill="#C9705F" opacity=".28"/></g>
<path d="M-33,-19Q-22,-27 -8,-21L-8,-17.5Q-22,-22 -33,-16.500Z" fill="${HAIR}"/><path d="M13,-21Q26,-28 37,-18L36.500,-15.500Q25,-23 13,-17.500Z" fill="${HAIR}"/>
<g data-j="eyes"><path d="M-31,-3Q-21,-13 -9,-3Q-20,4 -31,-3Z" fill="#FBF7F5"/><path d="M13,-3Q24,-13 36,-3Q25,4 13,-3Z" fill="#FBF7F5"/>
<circle cx="-19" cy="-4" r="5.200" fill="#3A2420"/><circle cx="25" cy="-4" r="5.200" fill="#3A2420"/><circle cx="-17.200" cy="-6" r="1.500" fill="#fff"/><circle cx="26.800" cy="-6" r="1.500" fill="#fff"/>
<path d="M-34,-3Q-22,-16 -8,-3.500" fill="none" stroke="${HAIR}" stroke-width="3" stroke-linecap="round"/><path d="M12,-3.500Q24,-16 39,-4" fill="none" stroke="${HAIR}" stroke-width="3" stroke-linecap="round"/></g>
<path d="M5,-4Q8,10 11,17Q8,23 -1,20" fill="none" stroke="${SKD}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-15,33Q4,38 25,31Q19,52 5,52Q-8,51 -15,33Z" fill="#8E3A44"/><path d="M-10,35.500Q5,39 20,34Q16,42 5,42Q-5,42 -10,35.500Z" fill="#fff"/>
<path d="M-18,31Q-15,33 -13,33M28,29Q25,31 23,31" stroke="${SKD}" stroke-width="2" stroke-linecap="round" fill="none"/>`}
function hairFront(){return `
<path d="M-20,-93C26,-104 66,-66 67,-10C68,60 76,120 70,196Q56,204 42,192C54,120 58,60 47,8C45,-20 26,-46 -26,-66L-24,-93Z" fill="${HAIR}"/>
<path d="M-16,-93C-56,-92 -70,-50 -68,2C-66,70 -78,130 -70,200Q-56,210 -40,196C-52,120 -54,60 -47,6C-47,-24 -42,-50 -26,-66L-16,-93Z" fill="${HAIR}"/>
<path d="M-8,-84C24,-70 50,-44 55,-8C60,50 64,110 58,180M8,-86C42,-74 60,-40 61,0M-26,-80C-50,-60 -58,-20 -57,20C-58,80 -64,130 -58,184" fill="none" stroke="${HAIR2}" stroke-width="2.400" stroke-linecap="round"/>`}
function ruffle(){return `<path d="M-27,84Q-22,74 -15,82Q-8,73 0,82Q8,73 15,82Q23,74 28,84L30,112Q22,122 15,113Q8,124 0,114Q-8,124 -15,113Q-22,122 -29,112Z" fill="${CORAL}"/>
<path d="M-15,84L-14,112M0,84V113M15,84L15,112" stroke="${CORALD}" stroke-width="2.200" fill="none" stroke-linecap="round"/>`}
function limb(w1,w2,len,c){return `<path d="M${-w1/2},0A${w1/2},${w1/2} 0 0 1 ${w1/2},0L${w2/2},${len}A${w2/2},${w2/2} 0 0 1 ${-w2/2},${len}Z" fill="${c}"/>`}
function prop(p){return {
 laptop:`<g transform="translate(0,40) rotate(90)"><path d="M-6,-44L34,-52L34,-4L-6,2Z" fill="#3B3C42"/><path d="M-6,-44L34,-52L36,-49L-3,-41L-3,4L-6,2Z" fill="#8D8F98"/><circle cx="14" cy="-25" r="4" fill="#C9C6D0"/></g>`,
 folder:`<g transform="translate(0,40) rotate(84)"><path d="M-8,-40H30V8H-8Z" fill="#6B2F42"/><path d="M-4,-44H26V4H-4Z" fill="#F6F6F7"/><path d="M-8,-36H30V8H-8Z" fill="#8A4A5E"/></g>`,
 bag:`<g transform="translate(0,44)"><path d="M-12,4Q0,-14 12,4" fill="none" stroke="#2B2C31" stroke-width="4"/><path d="M-22,2H22L26,42H-26Z" fill="#8A4A5E"/><path d="M-22,2H22L23,14H-23Z" fill="#6B2F42"/></g>`}[p]||''}
function arm(id,o,p){const sk=o.kind==='tee';return `<g data-j="${id}"><g>${limb(15,13,45,sk?SK:o.topD)}${sk?limb(16,16,24,o.topD):''}</g><g transform="translate(0,45)"><g data-j="${id}f">${p||''}<g>${limb(13,sk?9:12,38,sk?SK:o.top)}<path d="M-5,38Q-7,50 -1,54Q6,54 6,46L5,37Z" fill="${SK}"/></g></g></g></g>`}
function leg(id,c,cd){return `<g data-j="${id}">${limb(24,20,72,c)}<g transform="translate(0,72)"><g data-j="${id}k">${`<path d="M-10,0A10,10 0 0 1 10,0L11,64H-10Z" fill="${c}"/><path d="M-10,0L-10,64H-3L-2,0Z" fill="${cd}" opacity=".6"/>`}<path d="M-9,63H8Q22,66 23,74H-9Z" fill="#241A1E"/></g></g></g>`}
function torso(o){
 const hem=o.kind==='coat'?-96:o.kind==='blazer'?-134:-140;
 let b=`<path d="M-25,-236Q-20,-244 -8,-247H11Q22,-244 27,-235L23,-188L${o.kind==='coat'?32:26},${hem}Q0,${hem+7} ${o.kind==='coat'?-31:-26},${hem}L-22,-188Z" fill="${o.top}"/><path d="M-25,-236Q-20,-244 -8,-247L-10,-190L-14,${hem+3}L${o.kind==='coat'?-31:-26},${hem}L-22,-188Z" fill="${o.topD}"/>`;
 if(o.kind==='blazer'||o.kind==='coat')b+=`<path d="M-8,-248H12L6,-182L2,-176Z" fill="${CORAL}"/><path d="M-9,-248L-15,-222L-8,-216L3,-176L-5,-216Z" fill="${o.topD}"/><path d="M13,-248L20,-222L13,-216L3,-176L9,-222Z" fill="${o.topD}"/><path d="M3,-176L4,${hem+5}" stroke="${o.topD}" stroke-width="1.500"/><circle cx="7" cy="-168" r="2" fill="#2B2024"/>`;
 if(o.kind==='shirt')b+=`<path d="M-9,-248L2,-230L13,-248L16,-238L2,-222L-12,-238Z" fill="${o.topD}"/><path d="M0,-228H4L7,-190L2,-182L-3,-190Z" fill="${o.tie}"/>`;
 if(o.kind==='hoodie')b+=`<path d="M-18,-244Q2,-214 21,-244L24,-232Q2,-204 -22,-232Z" fill="${o.topD}"/><path d="M-3,-222V-202M7,-222V-204" stroke="#C9AEB8" stroke-width="2" stroke-linecap="round"/><path d="M-13,-172H17L21,-150H-17Z" fill="${o.topD}"/><path d="M-26,-146Q0,-138 26,-146V-138Q0,-131 -26,-138Z" fill="${o.topD}"/>`;
 if(o.kind==='tee')b+=`<path d="M-10,-247Q2,-232 13,-247L15,-243Q2,-226 -13,-243Z" fill="${o.topD}"/>`;
 return b}
function svg(outfit,pr){const o=OUT[outfit],col=o.kind==='blazer'||o.kind==='coat';
 return `<g data-j="all"><ellipse data-j="sh" cx="2" cy="2" rx="40" ry="5" fill="#000" opacity=".16"/>
 ${pr==='suitcase'?`<g data-j="case" transform="translate(-62,0)"><path d="M-9,-66V-160H11V-66" fill="none" stroke="#8D8F98" stroke-width="4"/><rect x="-24" y="-70" width="48" height="62" rx="6" fill="#6B2F42"/><rect x="-24" y="-70" width="14" height="62" rx="6" fill="#532233"/><path d="M-2,-62V-16M10,-62V-16" stroke="#8A4A5E" stroke-width="3"/><circle cx="-16" cy="-4" r="5" fill="#241A1E"/><circle cx="16" cy="-4" r="5" fill="#241A1E"/></g>`:''}
 <g data-j="body">
 <g transform="translate(20,-230)">${arm('aB',o)}</g>
 <g transform="translate(1,-277) scale(.33)">${hairBack()}</g>
 ${pr==='backpack'?`<path d="M-22,-232Q-52,-230 -52,-190V-156Q-50,-146 -22,-148Z" fill="#8A4A5E"/><path d="M-50,-186H-24V-156H-50Z" fill="#6B2F42"/>`:''}
 <g transform="translate(9,-146)">${leg('lB',o.legD,o.legD)}</g><g transform="translate(-8,-146)">${leg('lA',o.leg,o.legD)}</g>
 ${torso(o)}${pr==='backpack'?`<path d="M-17,-243Q-10,-200 -20,-166" stroke="#6B2F42" stroke-width="6" fill="none"/>`:''}
 <g data-j="hd"><g transform="translate(1,-277) scale(.33)">${head()}${col?ruffle():''}${hairFront()}</g></g>
 <g transform="translate(-21,-230)">${arm('aA',o,prop(pr))}</g>
 </g></g>`}
function pose(n,name,ph=0,face=1){
 const J=n._j||(n._j=Object.fromEntries([...n.querySelectorAll('[data-j]')].map(e=>[e.dataset.j,e])));
 const s=Math.sin(ph),c=Math.cos(ph),r=(k,a)=>J[k]&&J[k].setAttribute('transform',`rotate(${a.toFixed(1)})`);
 let lA=0,lAk=0,lB=0,lBk=0,aA=6,aAf=-10,aB=-6,aBf=-12,y=0,hd=0;
 const hold=n.dataset.hold;
 if(name==='walk'||name==='board'){lA=-24*s;lAk=5+40*Math.max(0,c)*(.4+.6*Math.max(0,1-Math.abs(s)));lB=24*s;lBk=5+40*Math.max(0,-c)*(.4+.6*Math.max(0,1-Math.abs(s)));aA=22*s;aAf=-16-10*Math.max(0,-s);aB=-22*s;aBf=-18;y=5*Math.abs(s);hd=1.5*c}
 if(name==='idle'){y=.8+.8*s;lB=-5;lBk=5;aB=-10}
 if(name==='celebrate'){aA=158+6*s;aAf=14;aB=-158-6*s;aBf=-14;y=-4*Math.abs(s);lA=4;lB=-6;lBk=6;hd=-3}
 if(name==='wave'){aB=-142;aBf=-22+18*s;lB=-5;lBk=5;hd=3}
 if(name==='board'){aB=-62;aBf=-26}
 if(hold==='front'&&name!=='celebrate'){aA=-16+2*s;aAf=-74}
 if(hold==='case'){aA=30;aAf=4}
 r('lA',lA);r('lAk',lAk);r('lB',lB);r('lBk',lBk);r('aA',aA);r('aAf',aAf);r('aB',aB);r('aBf',aBf);
 J.body.setAttribute('transform',`translate(0,${y.toFixed(1)})`);J.hd.setAttribute('transform',`rotate(${hd.toFixed(1)} 1 -250)`);
}
/* Portrait bust for the closing scene, 400 x 480 */
function bust(){return `<svg viewBox="0 0 400 480" role="img" aria-label="Illustration of Sanghmitra in a grey blazer and coral blouse" preserveAspectRatio="xMidYMax slice">
<rect width="400" height="480" fill="#DEDBE3"/><path d="M0,300Q120,210 400,270V480H0Z" fill="#CBC7D3"/><path d="M0,390Q200,300 400,370V480H0Z" fill="#B9B4C3"/>
<g transform="translate(200,216) scale(1.300)">${hairBack()}
<path d="M-160,270C-156,180 -128,146 -84,128L-24,100L26,100L86,128C130,146 156,180 160,270Z" fill="#8D8F98"/>
<path d="M-160,270C-156,180 -128,146 -84,128L-50,114L-70,270Z" fill="#73757E"/>
<path d="M-28,100H30L10,250H-4Z" fill="${CORAL}"/><path d="M-6,122Q-16,150 -3,170Q-12,196 0,220M12,122Q22,150 9,170Q18,196 6,220" stroke="${CORALD}" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-30,98L-58,128L-40,146L-52,158L2,262L-14,180Z" fill="#666871"/><path d="M32,98L62,128L44,146L56,158L4,262L22,180Z" fill="#7B7D86"/>
${head()}${ruffle()}${hairFront()}</g></svg>`}
window.Avatar={svg,pose,bust};
}
