import { lin, tramo, mez, color, rep, K, st, pieza, txt, vapor, sello, rec } from './comun.js';
import { PIEZAS, batidora, BOL, VASO, enBol, apagada, bolGrande, reloj, horno } from './reposteria.js';

const CREMA='#FFF3D6';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const nuez=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M0 -21 C14 -26 28 -16 26 -2 C32 10 18 24 0 20 C-18 24 -32 10 -26 -2 C-28 -16 -14 -26 0 -21Z" fill="#C08A4E" ${st}/><path d="M0 -19 V18 M-15 -13 Q-6 -6 -14 1 Q-6 7 -13 13 M15 -13 Q6 -6 14 1 Q6 7 13 13" fill="none" stroke="#6b4420" stroke-width="3" stroke-linecap="round"/></g>`;
const pasa=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M-22 2 Q-24 -14 -8 -15 Q4 -20 14 -13 Q26 -8 22 4 Q20 16 4 15 Q-10 19 -22 2Z" fill="#6B3A4A" ${st}/><path d="M-12 -5 Q-4 0 2 -6 M-8 7 Q2 2 12 5" fill="none" stroke="#3d1c28" stroke-width="3" stroke-linecap="round"/></g>`;
const cuenco=d=>`${d}<path d="M-50 0 H50 C48 34 26 46 0 46 C-26 46 -48 34 -50 0Z" fill="#E0BC4F" ${st}/>`;
const IC={
 zanahoria:`<g transform="rotate(38)"><path d="M-3 -24 Q-26 -40 -22 -58 Q-8 -50 0 -28 Q0 -52 6 -62 Q16 -48 4 -26 Q18 -46 28 -44 Q24 -28 6 -22Z" fill="#5E9438" ${st}/><path d="M0 58 Q-20 14 -18 -14 Q0 -34 18 -14 Q20 14 0 58Z" fill="#EE7F22" ${st}/><path d="M-16 -2 H-4 M16 10 H5 M-11 22 H-2" ${st} stroke="#A84F0C"/></g>`,
 harina:`<path d="M-34 -36 L-28 -50 H28 L34 -36 L36 52 H-36Z" fill="#FFF8EC" ${st}/><path d="M-34 -36 H34" ${st}/><path d="M0 38 V-18" ${st} stroke="#E0BC4F"/>${[-14,2,18].map(y=>`<path d="M0 ${y+8} Q-18 ${y+4} -16 ${y-10} Q-2 ${y-6} 0 ${y+8} Q2 ${y-6} 16 ${y-10} Q18 ${y+4} 0 ${y+8}Z" fill="#E9A93A"/>`).join('')}`,
 azucar:PIEZAS.azucar,
 aceite:`<path d="M-9 -54 H9 V-30 Q26 -20 26 0 V46 Q26 54 18 54 H-18 Q-26 54 -26 46 V0 Q-26 -20 -9 -30Z" fill="#fff" ${st}/><path d="M-24 -4 H24 V46 Q24 52 18 52 H-18 Q-24 52 -24 46Z" fill="#F0B92B"/><path d="M-9 -54 H9 V-30 Q26 -20 26 0 V46 Q26 54 18 54 H-18 Q-26 54 -26 46 V0 Q-26 -20 -9 -30Z" fill="none" ${st}/><rect x="-12" y="-60" width="24" height="13" rx="4" fill="${K}"/><path d="M0 8 Q13 24 0 34 Q-13 24 0 8Z" fill="#fff"/>`,
 huevos:PIEZAS.huevos,
 levadura:`<path d="M-34 -48 H34 V48 H-34Z" fill="#E0BC4F" ${st}/><path d="M-34 -34 H34" ${st} stroke-dasharray="1 9"/><circle cy="10" r="24" fill="#fff"/><path d="M0 22 V-4 M-10 6 L0 -5 L10 6" fill="none" ${st} stroke-width="6"/>`,
 canela:`<g transform="rotate(-28)">${[-20,2,24].map(y=>`<path d="M-50 ${y-10} H46 V${y+10} H-50Z" fill="#A65A2A" ${st}/><path d="M46 ${y-10} q10 10 0 20 q-10 -10 0 -20" fill="#7a3d18" ${st}/><path d="M-38 ${y} H30" stroke="#7a3d18" stroke-width="3"/>`).join('')}<path d="M-6 -34 V38" stroke="#E9C98F" stroke-width="10"/></g>`,
 sal:`<path d="M-22 -26 H22 L30 50 H-30Z" fill="#fff" ${st}/><path d="M-22 -26 Q-22 -52 0 -52 Q22 -52 22 -26Z" fill="#9C8F84" ${st}/><path d="M-9 -40h.1M0 -44h.1M9 -40h.1M0 -35h.1" ${st} stroke-width="5"/><text y="28" font-size="34" text-anchor="middle" fill="${K}">S</text>`,
 nueces:nuez(-24,-16,-15)+nuez(26,-12,20)+nuez(0,26,0,1.1),
 queso:`<path d="M-46 -14 H46 L38 46 H-38Z" fill="#4A4A4A" ${st}/><path d="M-50 -14 Q-40 -44 -14 -34 Q0 -56 18 -34 Q42 -44 50 -14Z" fill="#fff" ${st}/><rect x="-24" y="2" width="48" height="26" rx="6" fill="#fff"/><text y="22" font-size="14" text-anchor="middle" fill="${K}">queso</text>`,
 mantequilla:`<path d="M-50 2 L-26 -24 H52 L30 2Z" fill="#FFE591" ${st}/><path d="M-50 2 H30 V38 H-50Z" fill="#F9D052" ${st}/><path d="M30 2 L52 -24 V12 L30 38Z" fill="#E3B22F" ${st}/><path d="M-26 2 V38 M-2 2 V38" ${st} stroke="#C9971A" stroke-width="3"/>`,
 glas:cuenco(`<path d="M-44 2 Q-30 -26 -12 -30 Q0 -48 14 -30 Q32 -24 44 2Z" fill="#fff" ${st}/>`)+[[-30,-44],[-6,-56],[22,-50],[38,-34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="${K}" stroke-width="2"/>`).join(''),
 pasas:pasa(-26,-22,-12)+pasa(24,-26,20)+pasa(-2,4,5)+pasa(-28,30,25)+pasa(27,30,-15),
 vainilla:`<path d="M-12 -46 H12 V-28 Q28 -22 28 -4 V46 Q28 54 20 54 H-20 Q-28 54 -28 46 V-4 Q-28 -22 -12 -28Z" fill="#6b4420" ${st}/><rect x="-15" y="-60" width="30" height="16" rx="4" fill="${K}"/><rect x="-27" y="2" width="54" height="34" fill="#F6E7B4" stroke="${K}" stroke-width="3"/>${[0,72,144,216,288].map(a=>`<ellipse cy="-8" rx="4.5" ry="7" transform="translate(0 19) rotate(${a})" fill="#fff" stroke="${K}" stroke-width="2"/>`).join('')}<circle cy="19" r="3.5" fill="#E0BC4F"/>`,
 bol:PIEZAS.bol,
 batidora:'',
 naranja:`<circle cy="8" r="42" fill="#F59331" ${st}/><path d="M-22 -4h.1M-10 14h.1M8 -2h.1M22 16h.1M2 30h.1M-20 26h.1" ${st} stroke="#111" stroke-width="4"/><path d="M0 -34 Q4 -58 34 -56 Q30 -34 0 -34Z" fill="#5E9438" ${st}/>`,
 rallador:PIEZAS.rallador,
 colador:`<path d="M-50 -10 Q-46 38 -8 38 Q30 38 34 -10Z" fill="#fff" ${st}/><path d="M-30 -8 Q-26 24 -16 36 M-8 -8 V36 M14 -8 Q10 24 0 36 M-46 10 H30 M-36 26 H20" stroke="#8a8078" stroke-width="3" fill="none"/><path d="M-54 -10 H38" ${st} stroke-width="8"/><path d="M40 -10 H58" stroke="#E0BC4F" stroke-width="11" stroke-linecap="round"/>`,
 espatula:`<path d="M0 -58 V6" ${st} stroke-width="14"/><path d="M0 -56 V4" stroke="#E0BC4F" stroke-width="7" stroke-linecap="round"/><path d="M-20 2 H20 V40 Q20 56 0 56 Q-20 56 -20 40Z" fill="#4A4A4A" ${st}/>`,
 molde:`<path d="M-54 -18 L-48 30 Q0 50 48 30 L54 -18Z" fill="#B9B1A8" ${st}/><ellipse cy="-18" rx="54" ry="17" fill="#E5DFD7" ${st}/><ellipse cy="-14" rx="42" ry="10" fill="#B9B1A8"/>`,
 bascula:PIEZAS.bascula,
 paleta:`<g transform="rotate(-40)"><path d="M-58 -8 H10 V8 H-54 Q-62 0 -58 -8Z" fill="#E5DFD7" ${st}/><path d="M10 -9 H52 Q60 0 52 9 H10Z" fill="#E0BC4F" ${st}/></g>`,
 tabla:`<path d="M-54 -20 Q-54 -28 -46 -28 H34 Q42 -28 42 -20 V-8 H54 Q60 -8 60 0 V4 Q60 12 54 12 H42 V24 Q42 32 34 32 H-46 Q-54 32 -54 24Z" fill="#E9C98F" ${st}/><path d="M52 2h.1" ${st} stroke-width="7"/><path d="M-40 -10 H20 M-34 6 H28 M-40 20 H10" stroke="#C99A62" stroke-width="3" stroke-linecap="round"/>`,
 pincel:`<g transform="rotate(35)"><path d="M0 -58 V2" ${st} stroke-width="15"/><path d="M0 -56 V0" stroke="#E0BC4F" stroke-width="8" stroke-linecap="round"/><rect x="-16" y="0" width="32" height="16" fill="#B9B1A8" ${st}/><path d="M-16 16 H16 L18 50 Q9 58 0 50 Q-9 58 -18 50Z" fill="#FFF3D6" ${st}/><path d="M-6 22 V46 M6 22 V46" stroke="${K}" stroke-width="2.5"/></g>`,
 palillos:[-26,0,26].map((x,i)=>`<path transform="rotate(${(i-1)*14} 0 40)" d="M${x*.4} -52 L${x*.4+5} -44 V36 L${x*.4} 52 L${x*.4-5} 36 V-44Z" fill="#E9C98F" ${st} stroke-width="3"/>`).join(''),
 rejilla:`<path d="M-40 -16 H40 L56 20 H-56Z" fill="#fff" ${st}/><path d="M-26 -16 L-36 20 M-9 -16 L-13 20 M9 -16 L13 20 M26 -16 L36 20 M-48 2 H48" stroke="${K}" stroke-width="3"/><path d="M-50 22 V36 M50 22 V36" ${st} stroke-width="7"/>`,
 cuchillo:`<g transform="rotate(-35)"><path d="M-58 -9 H18 V11 L10 6 L2 11 L-6 6 L-14 11 L-22 6 L-30 11 L-38 6 Q-52 6 -58 -9Z" fill="#E5DFD7" ${st}/><path d="M18 -11 H54 Q60 0 54 13 H18Z" fill="#E0BC4F" ${st}/></g>`,
 guante:PIEZAS.guante
};
IC.batidora=batidora(.6);
const ralladorE=(g,centro='',emp=-42)=>`<path d="M4 -46 H36 V-10 H4Z" fill="#fff" fill-opacity=".7"/>${centro}<path d="M12 ${emp} H28 V${emp-16} H34 V${emp-24} H6 V${emp-16} H12Z" fill="#4A4A4A" ${st}/><path d="M0 -48 H40 L36 -40 V-10 H4 V-40Z" fill="none" ${st}/>
 <path d="M-8 -12 H46 Q54 -12 54 -4 V12 Q54 20 46 20 H-8Z" fill="#D8D2CA" ${st}/>${rep(4,i=>{const y=((i*7.5+g*9)%30);return y>2&&y<28?rep(5,c=>`<path d="M${3+c*10+(i%2)*4} ${-11+y} h4" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/>`):''})}
 <path d="M-56 -20 Q-56 -32 -44 -32 H-14 Q-4 -32 -4 -22 V50 H-56Z" fill="#fff" ${st}/><circle cx="-30" cy="-10" r="10" fill="#E0BC4F" ${st}/><path d="M-42 18 H-18 M-42 28 H-18" ${st} stroke-width="3"/><path d="M-60 50 H0 V56 H-60Z" fill="${K}" ${st}/>`;
IC.ralladorE=ralladorE(.5);
const ic=pieza(IC);


const hebra=(x,y,r)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M-11 0 Q0 -6 11 0" fill="none" stroke="#E8701A" stroke-width="6" stroke-linecap="round"/>`;
const AZ=[...Array(40)].map((_,i)=>({x:(i*.57+.2)%1-.5,y:(i*.755+.1)%1,r:(i*67)%180}));
const MOLDE='M-165 -66 H165 L154 66 H-154Z';
const moldeFrente=(cx,by,e,alto,col)=>`<g transform="translate(${cx} ${by}) scale(${e})"><path d="M-136 -60 V${-66-alto*.35} Q-120 ${-74-alto} 0 ${-78-alto} Q120 ${-74-alto} 136 ${-66-alto*.35} V-60Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-146 -72 H146 L136 0 H-136Z" fill="#B9B1A8" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M-120 -54 L-114 -18" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/></g>`;
// Capa de bizcocho vista de lado, con zanahoria y nuez
const capa=(cx,y,w,h,o=1)=>`<g opacity="${o}"><rect x="${cx-w/2}" y="${y}" width="${w}" height="${h}" rx="12" fill="#A9652F" stroke="${K}" stroke-width="8"/>${AZ.slice(0,Math.round(w*h/1500)).map((a,i)=>{const X=cx+a.x*(w-44),Y=y+16+a.y*(h-32);return i%5===1||i%5===3?`<circle cx="${X}" cy="${Y}" r="6" fill="${i%5===1?'#E3B678':'#4d2433'}"/>`:`<path transform="translate(${X} ${Y}) rotate(${a.r})" d="M-7 0 H7" stroke="#F28B2E" stroke-width="5.5" stroke-linecap="round"/>`}).join('')}</g>`;
const tabla=(cx,w)=>`<rect x="${cx-w/2}" y="430" width="${w}" height="20" rx="8" fill="#fff" stroke="${K}" stroke-width="7"/>`;

/* ================= Los 17 pasos ================= */
function encender(t,s){
  const k=tramo(t,.15,.7);
  return horno(170,k,'',Math.round(180*k/5)*5,k*230)+vapor(370,54,0,s)+sello(660,250,lin(t,.74,.82));
}
function engrasar(t,s){
  const k=lin(t,.05,.42), h=lin(t,.52,.84), cx=330, cy=290, va=tramo(t,.42,.49), so=tramo(t,.46,.52)*(1-tramo(t,.84,.9));
  const P=q=>[cx+150*Math.cos(q),cy+22+38*Math.sin(q)], [px,py]=P((k*400-200)*Math.PI/180);
  const arco=rep(41,i=>(i?'L':'M')+P((i/40*k*400-200)*Math.PI/180).join(' '));
  const mota=(a,i)=>`<circle cx="${cx+Math.cos(i*2.4)*Math.sqrt(a.y)*158}" cy="${cy+18+Math.sin(i*2.4)*Math.sqrt(a.y)*42}" r="${4+i%4*1.6}" fill="#fff"/>`;
  return `<path d="M${cx-200} ${cy} L${cx-184} 420 Q${cx} 474 ${cx+184} 420 L${cx+200} ${cy}Z" fill="#B9B1A8" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <ellipse cx="${cx}" cy="${cy}" rx="200" ry="66" fill="#E5DFD7" stroke="${K}" stroke-width="8"/><ellipse cx="${cx}" cy="${cy+14}" rx="172" ry="50" fill="#A79E94"/>
  ${k>0?`<path d="${arco}" fill="none" stroke="#FFD84F" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/>`:''}${k>.6?`<ellipse cx="${cx}" cy="${cy+22}" rx="130" ry="24" fill="#FFD84F" opacity="${lin(k,.6,.95)}"/>`:''}
  ${[...AZ,...AZ.map(a=>({y:(a.y+.37)%1})),...AZ.map(a=>({y:(a.y+.71)%1}))].slice(0,Math.round(h*120)).map(mota).join('')}
  ${h>0&&h<1?rep(34,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${cx+((i*37)%130)-65}" cy="${mez(150,cy+20,v)}" r="${3+i%3}" fill="#fff" stroke="#b9a58c" stroke-width="1.2"/>`}):''}
  <path d="M${cx-200} ${cy} A200 66 0 0 0 ${cx+200} ${cy}" fill="none" stroke="${K}" stroke-width="8"/>
  ${va<1?`<g opacity="${1-va}" transform="translate(${px} ${py-va*90}) scale(2.1) rotate(8) translate(30 -46)">${IC.pincel}</g>`:''}
  ${so>0?`<g opacity="${so}" transform="translate(${cx+14+Math.sin(s*15)*11} 92) scale(1.7)">${IC.colador}</g>`:''}
  ${ic('mantequilla',668,390,1.35,0,1-va*.65)}${ic('harina',668,262,1.25,0,mez(.35,1,va))}${sello(668,128,lin(t,.9,.96))}`;
}

function rallar(t,s){
  const k=lin(t,.05,.84), an=k>0&&k<1, v=(k*5)%1, n=Math.round(k*40), pc=350;
  const y=mez(-86,30,lin(v,0,.8)), emp=an?mez(-74,-24,tramo(v,.25,.85))-(v>.85?tramo(v,.85,1)*50:0):-52;
  const zan=an?`<clipPath id="cz"><rect x="-20" y="-120" width="90" height="109"/></clipPath><g clip-path="url(#cz)"><g transform="translate(20 ${y-14}) scale(.62) rotate(-38)">${IC.zanahoria}</g></g>`:'';
  return `<ellipse cx="${pc}" cy="436" rx="150" ry="14" fill="#fff" stroke="${K}" stroke-width="7"/>
  <g transform="translate(270 282) scale(2.9)">${ralladorE(an?s*3:.5,zan,emp)}</g>
  ${an?rep(9,i=>{const q=(s*1.6+i/9)%1;return hebra(272+(i*53)%140,mez(346,424,q),q*200+i*50)}):''}
  ${AZ.slice(0,n).map((a,i)=>hebra(pc+a.x*mez(110,230,i/40),428-Math.max(0,1-Math.abs(a.x)*2)*a.y*56,a.r)).join('')}
  ${ic('zanahoria',650,130,1.35)}${txt(650,262,'500 g',58,'middle')}${sello(650,350,lin(t,.88,.95))}`;
}

// Echar cosas en un bol y batir. Sirve para la masa y para la crema.
function batir(cosas,final){return (t,s)=>{
  const cx=290,n=cosas.length,V=final.vaso,fin=V?.9:.56,g=V?0:tramo(t,.58,.66),mix=V?0:tramo(t,.6,.88),rep1=V?tramo(t,.68,1):mix;
  let nivel=final.base?final.base.n:440,col=final.base?final.base.c:cosas[0].c,arriba='',medio='',et='',hay=!!final.base;
  cosas.forEach((c,i)=>{const u=lin(t,i*fin/n,(i+1)*fin/n);if(u<=0)return;
    const cae=lin(u,.28,.9);if(cae>0)hay=true;nivel-=c.alto*cae;if(i||final.base)col=col.map((v,j)=>mez(v,c.c[j],cae));
    if(u<1){const o=tramo(u,0,.15)*(1-tramo(u,.88,1));et=txt(478,104,c.q,58,'start',K,o)+txt(478,150,c.n,38,'start',K,o);
      if(c.k==='huevo'){const j=Math.min(3,Math.floor(cae*4)),v=cae*4-j,ab=cae>0&&cae<1?tramo(v,0,.25)*(1-tramo(v,.8,1)):0;
        const m=(l)=>`<g transform="translate(${cx+l*(26+ab*36)} 96) rotate(${l*(90+ab*24)})"><path d="M-40 26 C-40 -14 -24 -44 0 -44 C24 -44 40 -14 40 26 L26 14 L12 28 L-2 14 L-16 28 L-28 14Z" fill="#E9B98A" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`;
        arriba+=`<g opacity="${o}">${v>.15&&v<.8&&cae<1?`<circle cx="${cx}" cy="${mez(100,420,(v-.15)/.65)}" r="22" fill="#F7A81B" stroke="${K}" stroke-width="5"/>`:''}${m(-1)}${m(1)}</g>`}
      else if(c.k==='pieza'){const y=mez(110,430,cae*cae);medio+=ic(c.i,cx,y,1.5,cae*25,o*(1-lin(cae,.85,1)))}
      else if(c.k==='vaso'){const an=tramo(u,.12,.28)*42+lin(u,.28,.88)*50,X=cx+66,Y=104,q=an*Math.PI/180,px=X-53*Math.cos(q)-58*Math.sin(q),py=Y+53*Math.sin(q)-58*Math.cos(q),nv=Math.max(Y-30,py),yL=Y+44*Math.sin(q)+58*Math.cos(q),osc=lin(u,.66,.76),ve=py>Y-30&&u<.9;
        arriba+=`<g opacity="${o}">${ve?`<path d="M${px+3} ${py} Q${px-6} ${py+8} ${px-6} ${py+30} V${nivel+10}" fill="none" stroke="${color([240,185,43],[74,42,20],osc)}" stroke-width="16" stroke-linecap="round"/>${rep(4,i=>{const w=(s*1.4+i/4)%1;return `<path transform="translate(${px-6} ${mez(py+14,nivel,w)}) rotate(${i*50})" d="M-5 0 H5" stroke="#E8701A" stroke-width="4.5" stroke-linecap="round"/>`})}`:''}${rec(VASO,X,Y,an,1,u<.9?nv:null,'#F0B92B',(u<.9?`<rect x="${X-120}" y="${Math.max(nv,yL-24)}" width="240" height="90" fill="#4A2A14"/>`:'')+(u<.8?AZ.slice(0,14).map(a=>`<path transform="translate(${X+a.x*80} ${nv+10+a.y*60}) rotate(${a.r})" d="M-5 0 H5" stroke="#E8701A" stroke-width="4.5" stroke-linecap="round"/>`).join(''):''),'bv')}</g>`}
      else if(c.k==='ralla'){const v=cae>0&&cae<1?Math.sin(s*9)*20:0;arriba+=`<g opacity="${o}">${cae>0&&cae<1?rep(12,p=>{const q=(s*1.3+p*.137)%1;return hebra(cx+((p*29)%70)-35,mez(170,nivel,q),q*200+p*40)}):''}<g transform="translate(${cx} 128) rotate(72) scale(1.25)">${IC.rallador}</g><g transform="translate(${cx+v} 62) scale(.95)">${IC.naranja}</g></g>`}
      else{const gi=tramo(u,.12,.3)*(c.k==='chorro'?-112:-100);arriba+=`<g opacity="${o}">${cae>0&&cae<.98?(c.k==='chorro'?`<path d="M${cx} 130 V${nivel+8}" stroke="${c.col||'#F0B92B'}" stroke-width="${c.gr||18}" stroke-linecap="round"/>`:rep(26,p=>{const v=(s*1.6+p*.137)%1;return `<circle cx="${cx+((p*29)%46)-23}" cy="${mez(130,nivel,v)}" r="${4+p%3}" fill="#fff" stroke="#cbb89f" stroke-width="1.5"/>`})):''}<g transform="translate(${cx+(c.k==='chorro'?92:74)} 98) rotate(${gi}) scale(1.6)">${c.k==='chorro'?IC[c.i||'aceite']:IC.glas.replace(/<circle.*$/,'')}</g></g>`}
    }});
  const yemas=cosas[0].k==='huevo'?rep(4,i=>{const u=lin(t,0,fin/n),c=lin(u,.28,.9);return c*4>i+.8?`<circle cx="${cx-66+i*44}" cy="${418-(i%2)*8}" r="22" fill="#F7A81B" stroke="#c97a08" stroke-width="4" opacity="${1-tramo(t,.6,.7)}"/>`:''}):'';
  const c2=color(col,final.c,mix);
  let vai='';if(V){const cv=lin(lin(t,fin/3,2*fin/3),.28,.9),h=cv*46;if(cv>0)vai=`<path d="M${cx-120} ${450-h} q30 -9 60 0 t60 0 t60 0 t60 0 V470 H${cx-120}Z" fill="#4A2A14"/>`+(cv<1?rep(9,i=>{const v=(s*.9+i/9)%1;return `<circle cx="${cx+Math.sin(i*4+v*5)*13}" cy="${mez(nivel+6,440-h,v)}" r="${5+i%3*2}" fill="#4A2A14"/>`}):'')}
  return `${medio}${enBol(cx,s,g,1)}
  ${(V?(...a)=>rec(VASO,a[0],331,0,1.98,...a.slice(1)):bolGrande)(cx,hay?nivel-mix*final.sube:null,c2,vai+yemas+(final.motas?AZ.slice(0,Math.round(24*lin(t,fin*(n-1)/n+.08,fin))).map((a,i)=>`<path transform="translate(${cx+a.x*(V?150:mez(200,250,mix))} ${nivel-mix*final.sube+14+a.y*mez(12,V?112:96,rep1)}) rotate(${a.r})" d="M-5 0 H5" stroke="#F59331" stroke-width="4" stroke-linecap="round"/>`).join(''):'')+(g>0?rep(5,i=>`<circle cx="${cx-120+i*60+Math.sin(s*5+i)*12}" cy="${nivel+34+(i%3)*22}" r="${7+i%3*3}" fill="#fff" opacity="${.6*g}"/>`):''),'b1')}

  ${arriba}${et}${final.doble&&t>fin?`<path d="M${cx-170} ${nivel} H${cx+176}" stroke="${K}" stroke-width="5" stroke-dasharray="12 10"/><g opacity="${tramo(mix,.05,.3)}"><path d="M${cx+206} ${nivel} V${nivel-mix*final.sube} m-13 15 l13 -15 l13 15" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${txt(cx+232,nivel-14,'x2',62)}</g>`:''}${sello(final.doble?652:610,final.doble?250:330,lin(t,.94,.985))}`}}
function tamizar(t,s){
  const cx=270,k=lin(t,.05,.5),va=tramo(t,.52,.59),g=tramo(t,.57,.66),m=tramo(t,.66,.92),mueve=k>0&&k<1?Math.sin(s*15)*13:0,NIV=304;
  const cosas=[['harina','300 g',0],['levadura','10 g',.45],['canela','13 g',.62],['sal','3 g',.78]];
  const tono=color([255,250,240],[222,178,136],tramo(k,.55,.8)), alto=mez(62,0,k);
  const sub=(1-m)*(20*k),pun=(1-m)*(14+k*40);
  return `${enBol(cx,s,g,0)}${apagada(cx,g)}${bolGrande(cx,NIV,color([249,222,130],[240,205,150],m),k>0&&m<1?`<path d="M${cx-200} ${NIV+6} Q${cx-90} ${NIV-sub} ${cx} ${NIV-pun} Q${cx+90} ${NIV-sub} ${cx+200} ${NIV+6}Z" fill="${color([255,250,240],[238,212,184],tramo(k,.55,1))}" stroke="#cbb89f" stroke-width="3"/>`+(m>0?AZ.slice(0,30).map((a,i)=>`<ellipse cx="${cx+a.x*230+Math.sin(s*2+i)*10}" cy="${NIV+12+a.y*100*Math.min(1,m*2)}" rx="15" ry="6" fill="#F6E3CC" opacity="${1-m}"/>`).join(''):''):'','b2')}
  ${k>0&&k<1?rep(46,p=>{const v=(s*1.3+p*.137)%1;return `<circle cx="${cx+mueve*.5+((p*37)%150)-75}" cy="${mez(196,NIV-30*k,v)}" r="${3+p%3}" fill="${tono}" stroke="#b9a58c" stroke-width="1.2"/>`}):''}
  <g opacity="${1-va}" transform="translate(${cx+mueve} ${132-va*120})"><path d="M-104 0 Q-94 74 0 74 Q94 74 104 0Z" fill="#fff" fill-opacity=".75"/>${alto>1?`<path d="M${-60-alto*.6} ${66-alto*.75} Q0 ${10-alto} ${60+alto*.6} ${66-alto*.75} Q40 73 0 73 Q-40 73 ${-60-alto*.6} ${66-alto*.75}Z" fill="${tono}" stroke="#b9a58c" stroke-width="3"/>`:''}
   <path d="M-104 0 Q-94 74 0 74 Q94 74 104 0 M-62 0 Q-54 50 -32 70 M0 0 V74 M62 0 Q54 50 32 70 M-98 24 H98 M-80 48 H80" fill="none" stroke="#8a8078" stroke-width="4"/><path d="M-118 0 H118" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M118 0 H206" stroke="#E0BC4F" stroke-width="20" stroke-linecap="round"/></g>
  ${cosas.map(([i,q,a],j)=>{const o=mez(.28,1,j?tramo(k,a-.08,a):1);return ic(i,590,72+j*98,.72,0,o)+txt(648,87+j*98,q,42,'start',K,o)}).join('')}${sello(502,404,lin(t,.94,.985))}`;
}
const mezclar=frutos=>(t,s)=>{
  const cx=270,NIV=304,z=lin(t,.06,.38),g=tramo(t,.42,.5),m=tramo(t,.45,.86),mc=frutos?1:m;
  const cosa=(i,x,y,r)=>!frutos?hebra(x,y,r):i%2?pasa(x,y,r,.5):nuez(x,y,r,.52);
  const pos=(a,mm,i)=>[cx+a.x*mez(210,250,mm)+Math.sin(s*2.4+i)*16*g,mez(NIV+8+a.y*20,NIV+16+a.y*100,mm)+Math.cos(s*2.4+i)*9*g];
  const cae=z>0&&z<1?rep(14,i=>{const v=(s*1.4+i/14)%1;return cosa(i,cx+Math.sin(i*7)*70,mez(20,NIV,v),v*260+i*40)}):'';
  let den=AZ.map((a,i)=>!frutos&&i/40>z?'':hebra(...pos(a,mc,i),a.r)).join('');
  if(frutos)den+=AZ.slice(0,18).map((a,i)=>i/18>=z?'':cosa(i,...pos({x:(a.x+.81)%1-.5,y:(a.y+.43)%1},m,i),a.r)).join('');
  return `${enBol(cx,s,g,1)}
  ${bolGrande(cx,NIV,frutos?'rgb(226,160,84)':color([240,205,150],[226,160,84],m),den,'b3')}${cae}
  ${frutos?ic('pasas',590,100,.95)+txt(660,116,'20 g',46)+ic('nueces',590,226,.95)+txt(660,242,'25 g',46):ic('zanahoria',650,120,1.25)+txt(650,240,'500 g',54,'middle')}${sello(640,370,lin(t,.92,.98))}`;
};

function llenar(t,s){
  const cx=300,e=.82,ang=tramo(t,.06,.2)*32+lin(t,.2,.7)*62-tramo(t,.74,.84)*94,X=cx+146,Y=136,r=ang*Math.PI/180;
  const lx=-150*e,ly=-75*e,px=X+lx*Math.cos(r)+ly*Math.sin(r),py=Y-lx*Math.sin(r)+ly*Math.cos(r),base=Y-22;
  const vert=t>.1&&t<.7&&py>base,niv=t<.7?Math.max(base,py):null,k=lin(t,.2,.74),sup=mez(442,360,k),M='rgb(226,160,84)',fuera=tramo(t,.8,.88);
  const mig=AZ.slice(0,26).map((a,i)=>{const y=sup+14+a.y*70;return i%5===1?nuez(cx+a.x*290,y,a.r,.4):i%5===3?pasa(cx+a.x*290,y,a.r,.4):hebra(cx+a.x*290,y,a.r)}).join('');
  return `${rec(MOLDE,cx,380,0,1,k>0?sup:null,M,k>0?mig:'','b4')}
  <path d="M${cx-164} 358 H${cx+164}" stroke="${K}" stroke-width="5" stroke-dasharray="14 11"/><path d="M${cx-170} 358 l-26 -14 v28Z" fill="${K}"/>${txt(cx-206,373,'2/3',44,'end')}
  ${vert?`<path d="M${px+4} ${py} Q${px-10} ${py+14} ${px-10} ${py+50} V${Math.min(422,sup+10)}" fill="none" stroke="${M}" stroke-width="34" stroke-linecap="round"/>${rep(3,i=>{const v=(s*.9+i/3)%1;return hebra(px-10,mez(py+30,sup,v),i*60)})}`:''}
  ${fuera<1?`<g opacity="${1-fuera}">${rec(BOL,X,Y,ang,e,niv,M,'','b5')}</g>`:''}${sello(620,370,lin(t,.88,.95))}`;
}
function hornear(t,s){
  const k=lin(t,.08,.84);
  return horno(60,1,`<path d="M90 386 H430" stroke="${K}" stroke-width="7"/>${moldeFrente(260,384,.86,mez(-6,58,tramo(k,.05,.75)),color([226,160,84],[165,92,40],k))}${vapor(260,264,.5*k,s)}`,180,230)
  +reloj(640,240,k,Math.round(90*k),'min')+sello(728,372,lin(t,.87,.94));
}
function pinchar(t,s){
  return [0,1].map(j=>{const cx=j?590:210,baja=tramo(t,.08,.24)*(1-tramo(t,.38,.54)),y=mez(150,262,baja),k=lin(t,.58,.68);
    const sale=t>.36&&!j;
    return `<g transform="translate(${cx} ${y})"><path d="M0 -92 L9 -78 V72 L0 100 L-9 72 V-78Z" fill="#E9C98F" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${sale?`<path d="M-10 34 Q-24 48 -14 62 Q-22 84 0 96 Q22 84 13 60 Q24 44 10 32Z" fill="#E2A054" stroke="${K}" stroke-width="5"/>`:''}</g>
    ${moldeFrente(cx,446,1,56,'#A9652F')}
    ${sello(cx+92,120,k,!j)}${txt(cx,42,j?'Limpio: ¡listo!':'Manchado: +10 min',36,'middle',j?'#2F6B1F':'#A32D2D',k)}`}).join('')+`<path d="M400 20 V446" stroke="${K}" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round"/>`;
}
function enfriar(t,s){
  const sube=tramo(t,.06,.24),k=lin(t,.28,.84),cx=260;
  return `${tabla(cx,380)}${capa(cx,312,280,118)}${vapor(cx,294,sube*(1-k),s)}
  ${sube<1?`<g transform="translate(${cx} ${mez(364,-80,sube)})"><path d="M-150 -66 H150 L164 66 H-164Z" fill="#B9B1A8" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M-128 -44 L-134 38" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"/></g>`:''}
  ${reloj(630,240,k,Math.round(60*k),'min',mez(.35,1,tramo(t,.24,.3)))}${sello(718,372,lin(t,.87,.94))}`;
}
function cortar(t,s){
  const cx=330,w=350,k=lin(t,.1,.7),sube=tramo(t,.78,.9),vai=k>0&&k<1?Math.sin(s*11)*26:0,fuera=tramo(t,.7,.78);
  const kx=mez(470,150,k)+vai+fuera*520,cor=cx+w/2-k*w;
  return `${tabla(cx,440)}
  <g transform="translate(${kx} 364)"><path d="M0 -4 Q14 -22 40 -22 H330 V14 l-14 8 l-14 -8 l-14 8 l-14 -8 l-14 8 l-14 -8 l-14 8 l-14 -8 l-14 8 l-14 -8 l-14 8 l-14 -8 l-14 8 l-14 -8 l-14 8 l-14 -8 l-14 8 l-14 -8 l-14 8 l-14 -8 H40 Q10 14 0 -4Z" fill="#E5DFD7" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M330 -28 H440 Q456 -2 440 26 H330Z" fill="#E0BC4F" stroke="${K}" stroke-width="8" stroke-linejoin="round"/></g>
  ${k<1?capa(cx,296,w,134)+(k>0?`<path d="M${cor} 363 H${cx+w/2}" stroke="${K}" stroke-width="8"/>`:''):capa(cx,366,w,64)+`<g transform="translate(0 ${-sube*88}) rotate(${-sube*4} ${cx} 330)">${capa(cx,298,w,66)}</g>`}
  ${sello(650,250,lin(t,.9,.97))}`;
}
function montar(t,s){
  const cx=330,w=350,x0=cx-w/2,a=lin(t,.05,.22),b=tramo(t,.25,.35),c=lin(t,.39,.58),NU=6;
  const pala=(x,y,o)=>o<=0?'':`<g opacity="${o}" transform="translate(${x+20} ${y-4}) rotate(76) scale(1.75)">${IC.espatula}</g>`;
  const yT=mez(110,292,b*b);
  let o=tabla(cx,440)+capa(cx,370,w,60);
  if(a>0)o+=`<rect x="${x0-6}" y="346" width="${mez(20,w+12,a)}" height="30" rx="14" fill="${CREMA}" stroke="${K}" stroke-width="7"/>`;
  if(b>0)o+=capa(cx,yT,w,58,Math.min(1,b*5));
  if(c>0){const an=mez(30,w+34,c);o+=`<clipPath id="ct"><rect x="${x0-20}" y="200" width="${an+12}" height="200"/></clipPath><path clip-path="url(#ct)" d="M${x0-8} 282 Q${x0-8} 262 ${x0+14} 262 H${cx+w/2-14} Q${cx+w/2+8} 262 ${cx+w/2+8} 282 V306 q-14 16 -28 0 q-16 -12 -32 4 q-20 20 -40 0 q-18 -14 -38 0 q-22 22 -44 0 q-18 -14 -40 2 q-20 20 -42 -2 q-18 -14 -36 2 q-18 18 -34 0 q-14 -10 -26 0Z" fill="${CREMA}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`}
  for(let i=0;i<NU;i++){const u=lin(t,.62+i*.038,.7+i*.038);if(u>0)o+=nuez(cx-137+i*55,mez(20,246,u*u),(1-u)*160+i*11,1.02)}
  o+=pala(mez(x0+40,cx+w/2+10,a),330,(a>0?1:0)*(1-lin(t,.22,.26)))+pala(mez(x0+40,cx+w/2+10,c),244,(c>0?1:0)*(1-lin(t,.58,.62)));
  return o+(t>.6?`<g opacity="${tramo(t,.6,.66)}">${nuez(600,372,0,1.5)}${txt(650,390,'x 12',54)}</g>`:'')+sello(650,250,lin(t,.91,.97));
}

/* ================= La porción servida ================= */
const MADERA='#EBCB96', PAPEL='#FBF6E9';
// Bandeja ovalada de madera clara, vista un poco desde arriba. (0,0) es el centro
const bandeja=(rx,ry,g=8)=>`<path d="M${-rx} 0 V16 A${rx} ${ry} 0 0 0 ${rx} 16 V0Z" fill="#CFA468" stroke="${K}" stroke-width="${g}" stroke-linejoin="round"/><ellipse rx="${rx}" ry="${ry}" fill="${MADERA}" stroke="${K}" stroke-width="${g}"/><ellipse cy="2" rx="${rx*.92}" ry="${ry*.87}" fill="#F5DFB6" stroke="#CFA468" stroke-width="${g*.5}"/><path d="M${-rx*.84} -8 Q${-rx*.76} 4 ${-rx*.84} 18 M${-rx*.76} -22 Q${-rx*.66} 4 ${-rx*.74} 32 M${rx*.86} -6 Q${rx*.78} 6 ${rx*.84} 20 M${rx*.77} -24 Q${rx*.68} 2 ${rx*.76} 30" fill="none" stroke="#D9B47A" stroke-width="${g*.5}" stroke-linecap="round"/>`;
// Mantel de papel de periódico en plano: titular, foto y columnas de texto. Mide 300 x 210
const renglones=(x,y,w,n)=>rep(n,i=>`<path d="M${x} ${y+i*11} h${i===n-1?w*.6:w-(i*7)%9}" stroke="#77716A" stroke-width="4"/>`);
const periodico=`<path d="M-150 -105 H150 V105 H-150Z" fill="${PAPEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><text y="-68" font-size="36" text-anchor="middle" fill="#3A3632">NOTICIAS</text><path d="M-138 -58 H138 M-138 -52 H138" stroke="#3A3632" stroke-width="3"/>${renglones(-138,-38,62,13)}${renglones(-66,-38,62,13)}<rect x="8" y="-42" width="130" height="58" fill="#C9C2B6" stroke="#77716A" stroke-width="3"/><path d="M14 12 L48 -20 L74 4 L96 -14 L132 12Z" fill="#8F877C"/>${renglones(8,30,60,7)}${renglones(78,30,60,7)}`;
const servilleta=`<path d="M-46 -100 H46 V100 H-46Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-34 -88 H34 V88 H-34Z" fill="none" stroke="#D9574A" stroke-width="5"/><path d="M0 -100 V100" stroke="#D8D2CA" stroke-width="4"/>`;
const tenedor=`<path d="M0 -4 V88" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M-31 -94 V-44 Q-31 -12 0 -10 Q31 -12 31 -44 V-94 H20 V-54 H6 V-94 H-6 V-54 H-20 V-94Z" fill="#D5D8DB" stroke="${K}" stroke-width="5.5" stroke-linejoin="round"/><path d="M0 -14 V88" stroke="#D5D8DB" stroke-width="11" stroke-linecap="round"/>`;
// Porción en triángulo: se ven el corte con sus capas, el borde de fuera y la crema de arriba
const PT=[-128,-86], PF=[74,-66], PB=[128,-116], ALTO=92;
const cara=(a,b,y0,y1,c)=>`<path d="M${a[0]} ${a[1]+y0*ALTO} L${b[0]} ${b[1]+y0*ALTO} V${b[1]+y1*ALTO} L${a[0]} ${a[1]+y1*ALTO}Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
const migas=(y0,n,sem)=>rep(n,i=>{const u=(i+.5)/n,x=mez(PT[0]+18,PF[0]-10,u),y=mez(PT[1],PF[1],u)+(y0+.1+((i*.618+sem)%1)*.18)*ALTO;return i%3===2?`<circle cx="${x}" cy="${y}" r="4.5" fill="${i%2?'#4d2433':'#E3B678'}"/>`:`<path transform="translate(${x} ${y}) rotate(${i*67%180})" d="M-6 0 H6" stroke="#F28B2E" stroke-width="5" stroke-linecap="round"/>`});
const porcion=`${cara(PF,PB,0,1,'#8E5226')}${cara(PF,PB,.5,.62,'#F1DFB8')}${cara(PT,PF,0,1,'#A9652F')}${cara(PT,PF,.5,.62,CREMA)}${migas(.14,9,.1)}${migas(.64,9,.5)}
  <path d="M${PT[0]} ${PT[1]} L${PB[0]} ${PB[1]} V${PB[1]+15} q-9 13 -18 9 q-8 -3 -17 11 q-10 9 -19 3 L${PF[0]} ${PF[1]+16} q-15 16 -29 1 q-13 -11 -27 2 q-18 17 -35 -3 q-14 -12 -30 1 q-17 14 -31 -5 q-13 -10 -26 0 q-14 9 -24 -14Z" fill="${CREMA}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M${PT[0]} ${PT[1]} L${PF[0]} ${PF[1]} L${PB[0]} ${PB[1]}Z" fill="#FFFAEC" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
Object.assign(IC,{
 bandeja:`<g transform="translate(0 -3) scale(.185)">${bandeja(300,150,22)}</g>`,
 mantel:`<g transform="rotate(-6) scale(.36)">${periodico}</g>`,
 servilleta:`<g transform="rotate(8) scale(.54)">${servilleta}</g>`,
 tenedor:`<g transform="rotate(18) scale(.58)">${tenedor}</g>`
});
// Bandeja, papel, porción, servilleta y tenedor, uno detrás de otro
function servir(t,s){
  const cx=340,cy=352,a=tramo(t,.02,.14),cae=(i,f)=>{const v=lin(t,i,f);return [v*v,Math.min(1,v*5)]};
  const [p,op]=cae(.17,.28),[c,oc]=cae(.33,.46),[n,on]=cae(.54,.64),[f,of]=cae(.68,.78);
  // Lo que va tumbado en la bandeja se aplasta y se inclina un poco
  const tumbado=(x,y,v,o,d,e=1,g=0)=>o<=0?'':`<g opacity="${o}" transform="translate(${x} ${mez(y-300,y,v)}) matrix(1 0 -.3 .56 0 0) rotate(${g}) scale(${e})">${d}</g>`;
  return `<g transform="translate(${mez(-420,cx,a)} ${cy})">${bandeja(310,82)}</g>${tumbado(cx-50,cy-2,p,op,periodico,1.12)}
  ${oc>0?`<g opacity="${oc}"><ellipse cx="${cx-62}" cy="${cy+10}" rx="${mez(60,122,c)}" ry="17" fill="#3A3632" opacity="${.22*c}"/><g transform="translate(${cx-62} ${mez(-40,cy+4,c)}) scale(1.12)">${porcion}${nuez(56,-102,8,.92)}</g></g>`:''}
  ${tumbado(cx+200,cy+2,n,on,servilleta,1.08)}${tumbado(cx+200,cy+2,f,of,tenedor,1.12,4)}${sello(706,150,lin(t,.84,.91))}`;
}

const ESP=[250,226,142];
const batirMasa=batir([{k:'huevo',q:'4',n:'huevos',alto:32,c:[252,226,140]},{k:'polvo',q:'465 g',n:'azúcar',alto:36,c:[253,232,165]}],{c:ESP,sube:68,doble:1});
const llenarVaso=batir([{k:'chorro',q:'180 g',n:'aceite',alto:150,c:[240,185,43]},{k:'chorro',i:'vainilla',col:'#6b4420',gr:9,q:'15 ml',n:'vainilla líquida',alto:10,c:[240,185,43]},{k:'ralla',q:'½ naranja',n:'solo la piel',alto:3,c:[240,185,43]}],{vaso:1,c:[240,185,43],sube:0,motas:1});
const echarVaso=batir([{k:'vaso',q:'Todo',n:'el vaso',alto:12,c:[249,220,118]}],{base:{n:304,c:ESP},c:[249,222,130],sube:0});
const batirCrema=batir([{k:'pieza',i:'queso',q:'300 g',n:'queso de untar',alto:52,c:[255,252,244]},{k:'polvo',q:'100 g',n:'azúcar',alto:26,c:[255,251,240]},{k:'ralla',q:'½ naranja',n:'solo la piel',alto:4,c:[255,246,224]}],{c:[255,244,216],sube:16,motas:1});

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 encender:{f:encender,seg:6,quieto:.9,a:'Un horno se enciende y sube hasta 180 grados.'},
 engrasar:{f:engrasar,seg:9,quieto:.75,a:'Un pincel unta el molde con mantequilla y después un colador espolvorea harina.'},
 rallar:{f:rallar,seg:10,quieto:.6,a:'Las zanahorias bajan por el tubo del rallador eléctrico y caen ralladas en un plato.'},
 'llenar-vaso':{f:llenarVaso,seg:12,quieto:.98,a:'En un vaso se echan aceite, vainilla líquida, que baja oscura al fondo, y ralladura de naranja.'},
 'batir-masa':{f:batirMasa,seg:13,quieto:.92,a:'Caen al bol cuatro huevos y azúcar. La batidora eléctrica los mezcla y la masa sube hasta el doble.'},
 'echar-vaso':{f:echarVaso,seg:10,quieto:.3,a:'El vaso con aceite, vainilla y ralladura se vierte en el bol y la batidora eléctrica lo mezcla.'},
 tamizar:{f:tamizar,seg:13,quieto:.85,a:'Un colador deja caer harina, levadura, canela y sal. Después se mezcla moviendo a mano la batidora apagada.'},
 zanahoria:{f:mezclar(0),seg:10,quieto:.75,a:'Cae la zanahoria rallada en la masa y la batidora encendida la mezcla.'},
 frutos:{f:mezclar(1),seg:10,quieto:.75,a:'Caen pasas y nueces en la masa y la batidora encendida las reparte.'},
 llenar:{f:llenar,seg:8,quieto:.5,a:'El bol se inclina y la masa llena el molde hasta la marca de dos tercios.'},
 hornear:{f:hornear,seg:9,quieto:.7,a:'La tarta sube y se dora dentro del horno mientras el reloj llega a 90 minutos.'},
 pinchar:{f:pinchar,seg:8,quieto:.8,a:'Dos tartas pinchadas: con el palillo manchado falta horno, con el palillo limpio está lista.'},
 enfriar:{f:enfriar,seg:10,quieto:.6,a:'El molde se levanta y la tarta se enfría durante una hora.'},
 'batir-crema':{f:batirCrema,seg:14,quieto:.88,a:'Caen al bol queso de untar, azúcar blanco y ralladura de naranja, y se baten con batidora eléctrica hasta formar una crema.'},
 cortar:{f:cortar,seg:8,quieto:.89,a:'Un cuchillo de sierra corta la tarta por la mitad en horizontal.'},
 montar:{f:montar,seg:12,quieto:.98,a:'Se extiende crema, se pone la segunda capa, se cubre con más crema y caen las nueces.'},
 servir:{f:servir,seg:8,quieto:.97,a:'En una bandeja ovalada de madera clara se ponen un mantel de papel de periódico, una porción de carrot cake con una nuez, una servilleta y un tenedor.'}
};
