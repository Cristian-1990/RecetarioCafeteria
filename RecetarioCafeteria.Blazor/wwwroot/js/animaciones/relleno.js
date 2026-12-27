// Lo que comparten los rellenos: el mollete, las patatas de bolsa, el corte del pan y la bandeja donde se sirven.
import { lin, tramo, mez, color, rep, K, st, CUCHARA, sello, txt } from './comun.js';
import { TARTA } from './bizcocho.js';
import { reloj } from './reposteria.js';
import { TOSTADA, mesa, columna, enOnda, hilo, tostarCon } from './tostada.js';
import { SERVICIO, bandeja, servilleta, cuchillo, caida, tumbado } from './bandeja.js';

/* ================= El mollete ================= */
// Visto desde arriba, abierto: la miga de una mitad. Mide unos 270 x 150
export const MITAD='M-134 4 C-138 -44 -84 -74 0 -75 C86 -74 138 -42 134 6 C130 52 80 75 -2 75 C-84 75 -130 50 -134 4Z';
const POROS=[[-92,-20,8],[-50,-44,6],[-8,-30,9],[40,-46,6],[86,-22,8],[104,14,5],[-104,16,6],[-62,14,9],[-20,20,6],[26,8,8],[66,26,7],[-40,48,6],[14,50,7],[58,52,5]];
// q: cuánto está tostada, de 0 a 1
export const mitad=(dentro='',q=1)=>`<path d="${MITAD}" fill="${color([224,174,104],[196,130,62],q)}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path transform="scale(.91 .87)" d="${MITAD}" fill="${color([251,240,214],[241,212,152],q)}"/>${POROS.map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.3}" ry="${r}" fill="${color([239,221,180],[221,172,98],q)}"/>`).join('')}${dentro}`;
// Las dos mitades abiertas: arriba la tapa y abajo la base
export const TAPA=[343,170], BASE=[343,350];
export const abiertos=(base='',tapa='',q=1)=>`${txt(112,180,'Tapa',30,'middle')}${txt(112,360,'Base',30,'middle')}<g transform="translate(${TAPA})">${mitad(tapa,q)}</g><g transform="translate(${BASE})">${mitad(base,q)}</g>`;
// De lado, con (0,0) donde se apoya. dentro: lo que asoma entre los panes; sube: cuánto se levanta la tapa
// Harina por encima: manchas suaves, sin borde
const HARINA=[[-58,-24,34,9],[2,-34,46,7],[60,-23,32,8],[-10,-17,24,5]];
export const deLado=(dentro='',sube=0,giro=0,tapa=1)=>`<path d="M-122 -34 H122 Q128 -4 98 0 H-98 Q-128 -4 -122 -34Z" fill="#E5B672" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-116 -31 H116" stroke="#FBF0D6" stroke-width="7" stroke-linecap="round"/>${dentro}
  ${tapa<=0?'':`<g opacity="${tapa}" transform="translate(0 ${-42-sube}) rotate(${giro})"><path d="M-124 0 C-130 -30 -92 -45 0 -46 C92 -45 130 -30 124 0Z" fill="#EDC384" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-116 -4 H116" stroke="#FBF0D6" stroke-width="7" stroke-linecap="round"/>${HARINA.map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#fff" opacity=".42"/>`).join('')}</g>`}`;

/* ================= Lo que va dentro ================= */
// Crema extendida en la miga. k va de 0 a 1; tonos: [color, borde, brillo]; granos: pepitas o trocitos por encima
export const extendido=(k,[col,borde,brillo],granos='')=>k<=0?'':`<clipPath id="ext"><rect x="-140" y="-80" width="${k*280}" height="160"/></clipPath><g clip-path="url(#ext)"><path transform="scale(.83 .77)" d="${MITAD}" fill="${col}" stroke="${borde}" stroke-width="5"/><path d="M-84 -18 Q-50 -42 -14 -22 T54 -26 T94 -10 M-88 16 Q-48 -4 -8 16 T58 14 T90 18 M-44 40 Q-10 28 24 40" fill="none" stroke="${brillo}" stroke-width="8" stroke-linecap="round"/>${granos}</g>`;
export const TOMATE=['#DB4630','#A92C1C','#F0745A'], QUESO_CREMA=['#FFFDF5','#C9BE9E','#E9E0C6'];
const PEPITAS=rep(22,i=>`<ellipse transform="translate(${-90+(i*59)%181} ${-34+(i*37)%69}) rotate(${i*50})" rx="4.5" ry="2.5" fill="#FFE3A8"/>`);
export const tomate=k=>extendido(k,TOMATE,PEPITAS), quesoCrema=k=>extendido(k,QUESO_CREMA);
// Reparte n cosas por el pan sin que hagan filas: posición de la número i
export const suelto=(i,ancho=184,alto=78)=>[((i*.7549+.3)%1-.5)*ancho,((i*.5698+.1)%1-.5)*alto];
// Toque de sal: granitos sueltos. k va de 0 a 1
export const sal=k=>rep(26,i=>k*26>i?`<rect x="${suelto(i)[0]}" y="${suelto(i)[1]}" width="4.5" height="4.5" fill="#fff" stroke="#6E675C" stroke-width="1.3"/>`:'');
// Lonchas que caen una a una, a lo largo del pan. n: cuántas han caído
export const lonchas=(dibujo,n,sitios=[[-5,-25,-3],[5,23,3]])=>sitios.map(([x,y,r],i)=>{const u=lin(n,i,i+1);return u>0?`<g opacity="${Math.min(1,u*3)}" transform="translate(${x} ${mez(y-190,y,u*u)}) rotate(${r}) scale(${mez(1.15,1,u)})">${dibujo}</g>`:''}).join('');
// Loncha de fiambre (york, pavo): lisa y ovalada, con su borde
export const fiambre=(col,borde,brillo)=>`<path d="M-100 2 C-102 -26 -60 -40 0 -40 C60 -40 102 -26 100 2 C98 28 56 40 -2 40 C-60 40 -98 28 -100 2Z" fill="${borde}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-92 1 C-92 -22 -54 -33 0 -33 C54 -33 92 -22 92 1 C90 22 50 33 -2 33 C-54 33 -90 22 -92 1Z" fill="${col}"/><path d="M-66 -10 Q-40 -22 -12 -18 M20 14 Q44 18 64 6 M-44 14 Q-30 20 -14 17" fill="none" stroke="${brillo}" stroke-width="5" stroke-linecap="round"/>`;
// Loncha de queso. q: cuánto se ha fundido, de 0 (recta) a 1 (blanda, con las puntas caídas)
export const queso=(q=0)=>{const v=(a,b)=>mez(a,b,q);return `<path d="M${v(-84,-98)} ${v(-44,-34)} Q0 ${v(-44,-56)} ${v(84,96)} ${v(-44,-36)} Q${v(84,112)} 0 ${v(84,98)} ${v(44,40)} Q${v(42,60)} ${v(44,70)} ${v(30,30)} ${v(44,46)} Q0 ${v(44,38)} ${v(-30,-26)} ${v(44,50)} Q${v(-50,-58)} ${v(44,72)} ${v(-84,-96)} ${v(44,38)} Q${v(-84,-114)} 0 ${v(-84,-98)} ${v(-44,-34)}Z" fill="${color([250,212,92],[255,196,58],q)}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-62 -24 Q-20 -34 20 -28 M-50 18 Q-10 10 30 20" fill="none" stroke="#FFEFB0" stroke-width="6" stroke-linecap="round"/>${q>.3?[[-40,-6,7],[14,2,9],[56,-10,6],[-8,28,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r*(q-.3)/.7}" fill="#FFE07A" stroke="#D9921F" stroke-width="3"/>`).join(''):''}`};

/* ================= Las patatas de bolsa ================= */
export const patata=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M-30 4 C-34 -12 -14 -24 4 -22 C24 -21 34 -8 29 6 C24 20 6 17 -6 21 C-18 24 -28 16 -30 4Z" fill="#F6CE57" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-20 4 Q-8 -10 2 -4 T21 -4 M-12 13 Q0 2 14 7" fill="none" stroke="#D79C28" stroke-width="3.5" stroke-linecap="round"/></g>`;
const MONTON=[[-52,-6,10],[52,-8,-14],[-18,-2,-8],[20,-4,20],[-36,-28,-24],[36,-30,30],[0,-26,4],[-14,-50,26],[18,-52,-18]];
export const patatas=(k=1)=>MONTON.map(([x,y,r],i)=>{const u=lin(k,i/MONTON.length*.6,.4+i/MONTON.length*.6);return u>0?patata(x,mez(y-230,y,u*u),r+(1-u)*120):''}).join('');

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
export const RELLENO={
 mollete:`<g transform="translate(0 34) scale(.44)">${deLado()}</g>`,
 patatas:`<path d="M-36 -50 L-28 -44 L-20 -50 L-12 -44 L-4 -50 L4 -44 L12 -50 L20 -44 L28 -50 L36 -44 V46 L28 52 L20 46 L12 52 L4 46 L-4 52 L-12 46 L-20 52 L-28 46 L-36 52Z" fill="#E2452A" ${st}/><ellipse cy="0" rx="30" ry="27" fill="#FFF6DC" ${st}/>${patata(-6,6,-14,.6)}${patata(9,-6,24,.6)}`,
 sal:TARTA.sal,
 queso:`<g transform="rotate(-8) scale(.58 .85)">${queso()}</g>`,
 cuchara:CUCHARA,
 untador:TOSTADA.untador,
 tostador:TOSTADA.tostador,
 sierra:`<g transform="rotate(-35)"><path d="M-60 -9 H14 V9 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 Q-54 6 -60 -9Z" fill="#E5DFD7" ${st}/><path d="M14 -11 H54 Q60 0 54 13 H14Z" fill="#8A5520" ${st}/></g>`,
 bandeja:SERVICIO.bandeja,
 servilleta:SERVICIO.servilleta,
 cuchilloMesa:SERVICIO.cuchillo
};

/* ================= Los pasos comunes ================= */
// El cuchillo de sierra corta el mollete por el medio y se levanta la tapa
export function abrir(t,s){
  const k=lin(t,.1,.56),q=tramo(t,.64,.82),va=k>0&&k<1?Math.sin(s*14)*16:0,o=tramo(t,.02,.08)*(1-tramo(t,.58,.64)),cx=320,x=mez(640,250,k)+va;
  return `<ellipse cx="${cx}" cy="424" rx="246" ry="17" fill="var(--animacion-sombra)"/><g transform="translate(${cx} 420) scale(1.9)">${deLado('',q*62,q*-9)}</g>
  ${k<1?`<path d="M${cx-226} 347 H${cx+226}" stroke="${K}" stroke-width="5" stroke-dasharray="14 12" opacity="${1-k}"/>`:''}
  ${o>0?`<g opacity="${o}" transform="translate(${x} 347)"><path d="M-150 -13 H104 V13 ${rep(15,i=>`l-8 ${i%2?-7:7} `)} H-110 Q-140 8 -150 -13Z" fill="#E5DFD7" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M104 -18 H214 Q228 0 214 20 H104Z" fill="#8A5520" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`:''}${sello(706,150,lin(t,.86,.94))}`;
}
// El mollete se tuesta abierto en el tostador
export const tostarPan=tostarCon((i,c,b,q)=>mitad('',q),()=>`<g transform="translate(664 226) scale(1.4)">${RELLENO.mollete}</g>${txt(664,310,'Abierto',36,'middle')}`);
// Vuelve al tostador 30 segundos para que el queso quede elástico. base y tapa: q => lo que lleva cada mitad; tueste: el del pan
export const gratinar=(base,tapa=()=>'',tueste=()=>1)=>tostarCon((i,c,b,q)=>mitad(i?base(q):tapa(q),tueste(q)),t=>`<g transform="translate(664 214) scale(.92)">${reloj(0,0,lin(t,.2,.72),Math.round(30*lin(t,.2,.72)),'seg')}</g>`);
// Se extiende una crema en la base y después cae el toque de sal
export const untarBase=(capa,ic,nombre,etiqueta,util,letra=30)=>(t,s)=>{
  const k=lin(t,.1,.56),q=lin(t,.68,.86),o=tramo(t,.03,.08)*(1-tramo(t,.58,.64)),x=BASE[0]+mez(-104,104,k),y=BASE[1]+Math.sin(s*7)*22;
  return `${mesa}${abiertos(capa(k)+sal(q))}<g opacity="${o}">${util==='cuchara'?`<g transform="translate(${x} ${y-70}) scale(1.7)">${CUCHARA}</g>`:`<g transform="translate(${x} ${y}) rotate(-20) scale(1.7) translate(-17 25)">${TOSTADA.untador}</g>`}</g>
  ${q>0&&q<1?rep(16,i=>{const v=(s*1.5+i*.137)%1;return `<rect x="${BASE[0]-88+(i*71)%176}" y="${mez(BASE[1]-150,BASE[1]-36+(i*31)%72,v)}" width="6" height="6" fill="#fff" stroke="#6E675C" stroke-width="1.5"/>`}):''}
  ${columna(ic,[[nombre,etiqueta,.02,letra],['sal','Un toque',.62]],t,160)}${sello(704,408,lin(t,.9,.96))}`;
};
// Encima de la base cae lo demás y después un chorro de aceite en cada mitad, que se empapa y deja de verse.
// capa: k => lo que cae, de 0 a 1; filas: los dibujos de la derecha, sin el aceite
const ORO=[['#B98516',5],['#F2C230',3]];
export const ponerConAceite=(fondo,capa,ic,filas)=>(t,s)=>{
  const a=lin(t,.5,.64),b=lin(t,.67,.81),una=t<.655,[x,y]=enOnda(3,una?a:b),[px,py]=una?BASE:TAPA,o=tramo(t,.45,.5)*(1-tramo(t,.81,.85));
  const aceite=(g,v)=>g>0&&v>0?`<g opacity="${v}">${hilo(3,g,ORO)}</g>`:'',tres=filas.length>1;
  return `${mesa}${abiertos(fondo+capa(lin(t,.06,.4))+aceite(a,1-tramo(t,.7,.8)),aceite(b,1-tramo(t,.83,.91)))}
  ${o>0?`<g opacity="${o}"><path d="M${px+x} ${py+y} V${py+y-60}" stroke="#F2C230" stroke-width="4" stroke-linecap="round"/><g transform="translate(${px+x+46} ${py+y-78}) rotate(-110) scale(.9)">${TARTA.aceite}</g></g>`:''}
  ${columna(ic,[...filas,['aceite','Aceite',.45]],t,tres?122:160)}${sello(704,tres?448:408,lin(t,.92,.98))}`;
};
// Lo que asoma entre los panes, visto de lado: la crema de abajo, los pliegues de la loncha y su borde
export const asoma=(abajo,col,borde)=>`<path d="M-112 -40 H112" stroke="${abajo}" stroke-width="10" stroke-linecap="round"/><path d="M-118 -44 Q-116 -20 -96 -28 Q-84 -14 -66 -28 Q-48 -16 -34 -29 Q-14 -12 2 -28 Q20 -14 38 -28 Q54 -16 70 -28 Q88 -12 100 -28 Q116 -22 118 -44Z" fill="${col}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-100 -38 Q-60 -30 -20 -38 T60 -38 T104 -39" fill="none" stroke="${borde}" stroke-width="5" stroke-linecap="round"/>`;
// Bandeja de madera con el mollete, que se cierra allí, las patatas, la servilleta y el cuchillo. dentro: lo que asoma
export const servirRelleno=dentro=>(t,s)=>{
  const cx=340,cy=352,a=tramo(t,.02,.14),[p,op]=caida(t,.16,.28),c=lin(t,.32,.44),k=lin(t,.48,.66),[n,on]=caida(t,.68,.77),[q,oq]=caida(t,.78,.86),x=cx-138;
  return `<g transform="translate(${mez(-420,cx,a)} ${cy})">${bandeja(310,82)}</g>
  ${op>0?`<g opacity="${op}"><ellipse cx="${x}" cy="${cy+18}" rx="${mez(60,126,p)}" ry="15" fill="#3A3632" opacity="${.22*p}"/><g transform="translate(${x} ${mez(-40,cy+14,p)})">${deLado(dentro,(1-c*c)*230,0,Math.min(1,c*5))}</g></g>`:''}
  ${k>0?`<g transform="translate(${cx+68} ${cy+22})">${patatas(k)}</g>`:''}
  ${tumbado(cx+212,cy+2,n,on,servilleta,1.08)}${tumbado(cx+212,cy+2,q,oq,cuchillo,1.05,4)}${sello(706,150,lin(t,.9,.96))}`;
};
