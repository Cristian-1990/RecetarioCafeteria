// Piezas y pasos que comparten las tartas y los bizcochos: ingredientes, moldes, engrasar y batir.
import { lin, tramo, mez, color, rep, K, st, pieza, txt, vapor, sello, rec } from './comun.js';
import { PIEZAS, batidora, BOL, VASO, enBol, aMano, apagada, encendida, bolGrande, reloj, horno } from './reposteria.js';

const cuenco=d=>`${d}<path d="M-50 0 H50 C48 34 26 46 0 46 C-26 46 -48 34 -50 0Z" fill="#E0BC4F" ${st}/>`;
// Dibujos sueltos (caja de 120 x 120)
export const TARTA={
 harina:`<path d="M-34 -36 L-28 -50 H28 L34 -36 L36 52 H-36Z" fill="#FFF8EC" ${st}/><path d="M-34 -36 H34" ${st}/><path d="M0 38 V-18" ${st} stroke="#E0BC4F"/>${[-14,2,18].map(y=>`<path d="M0 ${y+8} Q-18 ${y+4} -16 ${y-10} Q-2 ${y-6} 0 ${y+8} Q2 ${y-6} 16 ${y-10} Q18 ${y+4} 0 ${y+8}Z" fill="#E9A93A"/>`).join('')}`,
 azucar:PIEZAS.azucar,
 aceite:`<path d="M-9 -54 H9 V-30 Q26 -20 26 0 V46 Q26 54 18 54 H-18 Q-26 54 -26 46 V0 Q-26 -20 -9 -30Z" fill="#fff" ${st}/><path d="M-24 -4 H24 V46 Q24 52 18 52 H-18 Q-24 52 -24 46Z" fill="#F0B92B"/><path d="M-9 -54 H9 V-30 Q26 -20 26 0 V46 Q26 54 18 54 H-18 Q-26 54 -26 46 V0 Q-26 -20 -9 -30Z" fill="none" ${st}/><rect x="-12" y="-60" width="24" height="13" rx="4" fill="${K}"/><path d="M0 8 Q13 24 0 34 Q-13 24 0 8Z" fill="#fff"/>`,
 huevos:PIEZAS.huevos,
 levadura:`<path d="M-34 -48 H34 V48 H-34Z" fill="#E0BC4F" ${st}/><path d="M-34 -34 H34" ${st} stroke-dasharray="1 9"/><circle cy="10" r="24" fill="#fff"/><path d="M0 22 V-4 M-10 6 L0 -5 L10 6" fill="none" ${st} stroke-width="6"/>`,
 sal:`<path d="M-22 -26 H22 L30 50 H-30Z" fill="#fff" ${st}/><path d="M-22 -26 Q-22 -52 0 -52 Q22 -52 22 -26Z" fill="#9C8F84" ${st}/><path d="M-9 -40h.1M0 -44h.1M9 -40h.1M0 -35h.1" ${st} stroke-width="5"/><text y="28" font-size="34" text-anchor="middle" fill="${K}">S</text>`,
 queso:`<path d="M-46 -14 H46 L38 46 H-38Z" fill="#4A4A4A" ${st}/><path d="M-50 -14 Q-40 -44 -14 -34 Q0 -56 18 -34 Q42 -44 50 -14Z" fill="#fff" ${st}/><rect x="-24" y="2" width="48" height="26" rx="6" fill="#fff"/><text y="22" font-size="14" text-anchor="middle" fill="${K}">queso</text>`,
 mantequilla:`<path d="M-50 2 L-26 -24 H52 L30 2Z" fill="#FFE591" ${st}/><path d="M-50 2 H30 V38 H-50Z" fill="#F9D052" ${st}/><path d="M30 2 L52 -24 V12 L30 38Z" fill="#E3B22F" ${st}/><path d="M-26 2 V38 M-2 2 V38" ${st} stroke="#C9971A" stroke-width="3"/>`,
 glas:cuenco(`<path d="M-44 2 Q-30 -26 -12 -30 Q0 -48 14 -30 Q32 -24 44 2Z" fill="#fff" ${st}/>`)+[[-30,-44],[-6,-56],[22,-50],[38,-34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="${K}" stroke-width="2"/>`).join(''),
 vainilla:`<path d="M-12 -46 H12 V-28 Q28 -22 28 -4 V46 Q28 54 20 54 H-20 Q-28 54 -28 46 V-4 Q-28 -22 -12 -28Z" fill="#6b4420" ${st}/><rect x="-15" y="-60" width="30" height="16" rx="4" fill="${K}"/><rect x="-27" y="2" width="54" height="34" fill="#F6E7B4" stroke="${K}" stroke-width="3"/>${[0,72,144,216,288].map(a=>`<ellipse cy="-8" rx="4.5" ry="7" transform="translate(0 19) rotate(${a})" fill="#fff" stroke="${K}" stroke-width="2"/>`).join('')}<circle cy="19" r="3.5" fill="#E0BC4F"/>`,
 bol:PIEZAS.bol,
 naranja:`<circle cy="8" r="42" fill="#F59331" ${st}/><path d="M-22 -4h.1M-10 14h.1M8 -2h.1M22 16h.1M2 30h.1M-20 26h.1" ${st} stroke="#111" stroke-width="4"/><path d="M0 -34 Q4 -58 34 -56 Q30 -34 0 -34Z" fill="#5E9438" ${st}/>`,
 rallador:PIEZAS.rallador,
 colador:`<path d="M-50 -10 Q-46 38 -8 38 Q30 38 34 -10Z" fill="#fff" ${st}/><path d="M-30 -8 Q-26 24 -16 36 M-8 -8 V36 M14 -8 Q10 24 0 36 M-46 10 H30 M-36 26 H20" stroke="#8a8078" stroke-width="3" fill="none"/><path d="M-54 -10 H38" ${st} stroke-width="8"/><path d="M40 -10 H58" stroke="#E0BC4F" stroke-width="11" stroke-linecap="round"/>`,
 espatula:`<path d="M0 -58 V6" ${st} stroke-width="14"/><path d="M0 -56 V4" stroke="#E0BC4F" stroke-width="7" stroke-linecap="round"/><path d="M-20 2 H20 V40 Q20 56 0 56 Q-20 56 -20 40Z" fill="#4A4A4A" ${st}/>`,
 molde:`<path d="M-54 -18 L-48 30 Q0 50 48 30 L54 -18Z" fill="#B9B1A8" ${st}/><ellipse cy="-18" rx="54" ry="17" fill="#E5DFD7" ${st}/><ellipse cy="-14" rx="42" ry="10" fill="#B9B1A8"/>`,
 bascula:PIEZAS.bascula,
 pincel:`<g transform="rotate(35)"><path d="M0 -58 V2" ${st} stroke-width="15"/><path d="M0 -56 V0" stroke="#E0BC4F" stroke-width="8" stroke-linecap="round"/><rect x="-16" y="0" width="32" height="16" fill="#B9B1A8" ${st}/><path d="M-16 16 H16 L18 50 Q9 58 0 50 Q-9 58 -18 50Z" fill="#FFF3D6" ${st}/><path d="M-6 22 V46 M6 22 V46" stroke="${K}" stroke-width="2.5"/></g>`,
 cuchillo:`<g transform="rotate(-35)"><path d="M-58 -9 H18 V11 L10 6 L2 11 L-6 6 L-14 11 L-22 6 L-30 11 L-38 6 Q-52 6 -58 -9Z" fill="#E5DFD7" ${st}/><path d="M18 -11 H54 Q60 0 54 13 H18Z" fill="#E0BC4F" ${st}/></g>`,
 guante:PIEZAS.guante,
 tabla:`<path d="M-54 -20 Q-54 -28 -46 -28 H34 Q42 -28 42 -20 V-8 H54 Q60 -8 60 0 V4 Q60 12 54 12 H42 V24 Q42 32 34 32 H-46 Q-54 32 -54 24Z" fill="#E9C98F" ${st}/><path d="M52 2h.1" ${st} stroke-width="7"/><path d="M-40 -10 H20 M-34 6 H28 M-40 20 H10" stroke="#C99A62" stroke-width="3" stroke-linecap="round"/>`,
 batidora:batidora(.6)
};
const IC=TARTA, ic=pieza(IC);

export const hebra=(x,y,r)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M-11 0 Q0 -6 11 0" fill="none" stroke="#E8701A" stroke-width="6" stroke-linecap="round"/>`;
export const AZ=[...Array(40)].map((_,i)=>({x:(i*.57+.2)%1-.5,y:(i*.755+.1)%1,r:(i*67)%180}));
export const MOLDE='M-165 -66 H165 L154 66 H-154Z';
export const moldeFrente=(cx,by,e,alto,col,h=72)=>`<g transform="translate(${cx} ${by}) scale(${e})"><path d="M-136 ${12-h} V${6-h-alto*.35} Q-120 ${-h-2-alto} 0 ${-h-6-alto} Q120 ${-h-2-alto} 136 ${6-h-alto*.35} V${12-h}Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-146 ${-h} H146 L136 0 H-136Z" fill="#B9B1A8" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M-120 ${18-h} L-114 -18" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/></g>`;
export const tabla=(cx,w)=>`<rect x="${cx-w/2}" y="430" width="${w}" height="20" rx="8" fill="#fff" stroke="${K}" stroke-width="7"/>`;

export function encender(t,s){
  const k=tramo(t,.15,.7);
  return horno(170,k,'',Math.round(180*k/5)*5,k*230)+vapor(370,54,0,s)+sello(660,250,lin(t,.74,.82));
}
export function engrasar(t,s){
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

// Echar cosas en un bol y batir. Sirve para las masas y las cremas. Cada cosa: k (cómo cae), q y n (letrero), alto y c (color)
// final.sigue: al final se sacan las varillas, para echar más cosas. final.lista: la escena pone su propia lista y su tic
// final.varillas: se bate a mano. final.mano: primero con la batidora apagada y después encendida. final.trozo: dibujo de lo que queda dentro; final.desde: cuándo empieza a verse,
// o negativo si ya venía mezclado; final.sinTic: sin tic, porque la escena continúa
export function batir(cosas,final){return (t,s)=>{
  const cx=290,n=cosas.length,HU=cosas[0].num||4,V=final.vaso,fin=V?.9:.56,g=V?0:tramo(t,.58,.66)*(final.sigue?1-tramo(t,.92,.99):1),mix=V?0:final.mano?tramo(t,.64,.95):tramo(t,.6,.88),rep1=V?tramo(t,.68,1):mix;
  let nivel=final.base?final.base.n:440,col=final.base?final.base.c:cosas[0].c,arriba='',medio='',et='',hay=!!final.base;
  cosas.forEach((c,i)=>{const u=lin(t,i*fin/n,(i+1)*fin/n);if(u<=0)return;
    const cae=lin(u,.28,.9);if(cae>0)hay=true;nivel-=c.alto*cae;if(i||final.base)col=col.map((v,j)=>mez(v,c.c[j],cae));
    if(u<1){const o=tramo(u,0,.15)*(1-tramo(u,.88,1));et=txt(478,104,c.q,58,'start',K,o)+txt(478,150,c.n,38,'start',K,o);
      if(c.k==='huevo'){const N=c.num||4,j=Math.min(N-1,Math.floor(cae*N)),v=cae*N-j,ab=cae>0&&cae<1?tramo(v,0,.25)*(1-tramo(v,.8,1)):0;
        const m=(l)=>`<g transform="translate(${cx+l*(26+ab*36)} 96) rotate(${l*(90+ab*24)})"><path d="M-40 26 C-40 -14 -24 -44 0 -44 C24 -44 40 -14 40 26 L26 14 L12 28 L-2 14 L-16 28 L-28 14Z" fill="#E9B98A" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`;
        arriba+=`<g opacity="${o}">${v>.15&&v<.8&&cae<1?`<circle cx="${cx}" cy="${mez(100,420,(v-.15)/.65)}" r="22" fill="#F7A81B" stroke="${K}" stroke-width="5"/>`:''}${m(-1)}${m(1)}</g>`}
      else if(c.k==='lluvia'){if(cae>0&&cae<1)arriba+=rep(12,p=>{const w=(s*1.3+p*.137)%1;return final.trozo(cx+((p*53)%190)-95,mez(20,nivel,w),w*240+p*40)})}
      else if(c.k==='pieza'){const y=mez(110,430,cae*cae);medio+=ic(c.i,cx,y,1.5,cae*25,o*(1-lin(cae,.85,1)))}
      else if(c.k==='vaso'){const an=tramo(u,.12,.28)*42+lin(u,.28,.88)*50,X=cx+66,Y=104,q=an*Math.PI/180,px=X-53*Math.cos(q)-58*Math.sin(q),py=Y+53*Math.sin(q)-58*Math.cos(q),nv=Math.max(Y-30,py),yL=Y+44*Math.sin(q)+58*Math.cos(q),osc=lin(u,.66,.76),ve=py>Y-30&&u<.9;
        arriba+=`<g opacity="${o}">${ve?`<path d="M${px+3} ${py} Q${px-6} ${py+8} ${px-6} ${py+30} V${nivel+10}" fill="none" stroke="${color([240,185,43],[74,42,20],osc)}" stroke-width="16" stroke-linecap="round"/>${rep(4,i=>{const w=(s*1.4+i/4)%1;return `<path transform="translate(${px-6} ${mez(py+14,nivel,w)}) rotate(${i*50})" d="M-5 0 H5" stroke="#E8701A" stroke-width="4.5" stroke-linecap="round"/>`})}`:''}${rec(VASO,X,Y,an,1,u<.9?nv:null,'#F0B92B',(u<.9?`<rect x="${X-120}" y="${Math.max(nv,yL-24)}" width="240" height="90" fill="#4A2A14"/>`:'')+(u<.8?AZ.slice(0,14).map(a=>`<path transform="translate(${X+a.x*80} ${nv+10+a.y*60}) rotate(${a.r})" d="M-5 0 H5" stroke="#E8701A" stroke-width="4.5" stroke-linecap="round"/>`).join(''):''),'bv')}</g>`}
      else if(c.k==='ralla'){const v=cae>0&&cae<1?Math.sin(s*9)*20:0;arriba+=`<g opacity="${o}">${cae>0&&cae<1?rep(12,p=>{const q=(s*1.3+p*.137)%1;return hebra(cx+((p*29)%70)-35,mez(170,nivel,q),q*200+p*40)}):''}<g transform="translate(${cx} 128) rotate(72) scale(1.25)">${IC.rallador}</g><g transform="translate(${cx+v} 62) scale(.95)">${IC.naranja}</g></g>`}
      else{const gi=tramo(u,.12,.3)*(c.k==='chorro'?-112:-100);arriba+=`<g opacity="${o}">${cae>0&&cae<.98?(c.k==='chorro'?`<path d="M${cx} 130 V${nivel+8}" stroke="${c.col||'#F0B92B'}" stroke-width="${c.gr||18}" stroke-linecap="round"/>`:rep(26,p=>{const v=(s*1.6+p*.137)%1;return `<circle cx="${cx+((p*29)%46)-23}" cy="${mez(130,nivel,v)}" r="${4+p%3}" fill="${c.pc||'#fff'}" stroke="#cbb89f" stroke-width="1.5"/>`})):''}<g transform="translate(${cx+(c.k==='chorro'?92:74)} 98) rotate(${gi}) scale(1.6)">${c.k==='chorro'?c.d||IC[c.i||'aceite']:c.d||IC.glas.replace(/<circle.*$/,'')}</g></g>`}
    }});
  const yemas=cosas[0].k==='huevo'?rep(HU,i=>{const u=lin(t,0,fin/n),c=lin(u,.28,.9);return c*HU>i+.8?`<circle cx="${cx-(HU-1)*22+i*44}" cy="${(final.base?nivel+30:418)-(i%2)*8}" r="22" fill="#F7A81B" stroke="#c97a08" stroke-width="4" opacity="${1-tramo(t,.6,.7)}"/>`:''}):'';
  const c2=color(col,final.c,mix);
  let vai='';if(V){const cv=lin(lin(t,fin/3,2*fin/3),.28,.9),h=cv*46;if(cv>0)vai=`<path d="M${cx-120} ${450-h} q30 -9 60 0 t60 0 t60 0 t60 0 V470 H${cx-120}Z" fill="#4A2A14"/>`+(cv<1?rep(9,i=>{const v=(s*.9+i/9)%1;return `<circle cx="${cx+Math.sin(i*4+v*5)*13}" cy="${mez(nivel+6,440-h,v)}" r="${5+i%3*2}" fill="#4A2A14"/>`}):'')}
  return `${medio}${final.varillas?aMano(cx,s,g,mix<1):enBol(cx,s,g,final.mano?tramo(t,.79,.82):1)}
  ${(V?(...a)=>rec(VASO,a[0],331,0,1.98,...a.slice(1)):bolGrande)(cx,hay?nivel-mix*final.sube:null,c2,vai+yemas+(final.trozo?AZ.slice(0,Math.round(24*lin(t,final.desde??.1,fin))).map((a,i)=>final.trozo(cx+a.x*mez(200,250,final.desde<0?1:mix),nivel+18+a.y*mez(12,96,final.desde<0?1:mix),a.r)).join(''):'')+(final.motas?AZ.slice(0,Math.round(24*lin(t,fin*(n-1)/n+.08,fin))).map((a,i)=>`<path transform="translate(${cx+a.x*(V?150:mez(200,250,mix))} ${nivel-mix*final.sube+14+a.y*mez(12,V?112:96,rep1)}) rotate(${a.r})" d="M-5 0 H5" stroke="#F59331" stroke-width="4" stroke-linecap="round"/>`).join(''):'')+(g>0?rep(5,i=>`<circle cx="${cx-120+i*60+Math.sin(s*5+i)*12}" cy="${nivel+34+(i%3)*22}" r="${7+i%3*3}" fill="#fff" opacity="${.6*g}"/>`):''),'b1')}

  ${arriba}${final.lista?'':et}${final.mano?apagada(cx,g,tramo(g,.8,1)*(1-tramo(t,.78,.8)))+encendida(cx,tramo(t,.8,.82)*(1-tramo(t,.97,.99))):''}${final.doble&&t>fin?`<path d="M${cx-170} ${nivel} H${cx+176}" stroke="${K}" stroke-width="5" stroke-dasharray="12 10"/><g opacity="${tramo(mix,.05,.3)}"><path d="M${cx+206} ${nivel} V${nivel-mix*final.sube} m-13 15 l13 -15 l13 15" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${txt(cx+232,nivel-14,'x2',62)}</g>`:''}${final.lista||final.sinTic?'':sello(final.doble?652:610,final.doble?250:330,lin(t,.94,.985))}`}}

// Para que el final de la escena se quede un momento a la vista
export const conPausa=(f,x=1.1)=>(v,s)=>f(Math.min(1,v*x),s);
export const YOGUR=`<path d="M-36 -34 H36 L27 48 H-27Z" fill="#fff" ${st}/><path d="M-33 -8 H33 L29 26 H-29Z" fill="#7FB2DC" ${st}/><path d="M-41 -34 H41" ${st} stroke-width="8"/><path d="M36 -36 Q56 -44 50 -58" fill="none" ${st}/><text y="16" font-size="17" text-anchor="middle" fill="${K}">yogur</text>`;
export const TABLETA=`<g transform="rotate(-10)"><path d="M-40 -54 H40 V54 H-40Z" fill="#5A2E18" ${st}/><path d="M-13 -54 V4 M13 -54 V4 M-40 -34 H40 M-40 -14 H40" stroke="#331707" stroke-width="4"/><path d="M-44 0 l9 -8 l9 8 l9 -8 l9 8 l9 -8 l9 8 l9 -8 l9 8 l9 -8 l7 8 V56 H-44Z" fill="#E0BC4F" ${st}/><text y="36" font-size="19" text-anchor="middle" fill="${K}">choco</text></g>`;
// La masa pasa del bol al molde y va al horno. masa y hecho: colores antes y después; alto: cuánto sube; base: lo que ya hay
// en el molde; forma y altoMolde: para un molde más bajo; enHorno: dibujo propio dentro del horno, según lo hecho que está; trozo: dibujo de lo que lleva la masa
export const alHorno=({min,masa,hecho,alto=58,lleno=358,base='',trozo,forma=MOLDE,altoMolde=72,enHorno})=>conPausa((t,s)=>{
  const u=lin(t,0,.42),d=tramo(t,.42,.48),k=lin(t,.5,.9);
  if(d<.5){
    const cx=300,e=.82,ang=tramo(u,.06,.2)*32+lin(u,.2,.8)*62,X=cx+146,Y=136,r=ang*Math.PI/180,lx=-150*e,ly=-75*e,px=X+lx*Math.cos(r)+ly*Math.sin(r),py=Y-lx*Math.sin(r)+ly*Math.cos(r);
    const ini=Y-22,vert=u>.1&&u<.84&&py>ini,k2=lin(u,.2,.86),sup=mez(442,lleno,k2),M=`rgb(${masa})`;
    return `<g opacity="${1-d*2}">${rec(forma,cx,380,0,1,k2>0?sup:null,M,(trozo&&k2>0?AZ.slice(0,22).map(a=>trozo(cx+a.x*290,sup+16+a.y*66,a.r)).join(''):'')+base,'h4')}${vert?`<path d="M${px+4} ${py} Q${px-10} ${py+14} ${px-10} ${py+50} V${Math.min(422,sup+10)}" fill="none" stroke="${M}" stroke-width="34" stroke-linecap="round"/>`:''}${rec(BOL,X,Y,ang,e,u<.84?Math.max(ini,py):null,M,'','h5')}</g>`;
  }
  const a=mez(-6,alto,tramo(k,.05,.75));
  return `<g opacity="${d*2-1}">${horno(60,1,`<path d="M90 386 H430" stroke="${K}" stroke-width="7"/>${enHorno?enHorno(k):moldeFrente(260,384,.86,a,color(masa,hecho,k),altoMolde)}${vapor(260,264,.5*k,s)}`,180,230)}${reloj(640,240,k,Math.round(min*k),'min')}</g>${sello(728,372,lin(t,.92,.97))}`;
});
