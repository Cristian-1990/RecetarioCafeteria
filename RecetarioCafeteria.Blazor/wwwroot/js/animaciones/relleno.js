// Lo que comparten los rellenos: el mollete, las patatas de bolsa, el corte del pan y la bandeja donde se sirven.
import { lin, tramo, mez, color, rep, K, st, CUCHARA, sello, txt } from './comun.js';
import { TARTA } from './bizcocho.js';
import { reloj } from './reposteria.js';
import { TOSTADA, mesa, columna, tostarCon } from './tostada.js';
import { SERVICIO, bandeja, periodico, servilleta, tenedor, cuchillo, caida, tumbado } from './bandeja.js';

/* ================= El mollete ================= */
// Visto desde arriba, abierto: la miga de una mitad. Mide unos 250 x 220
export const MITAD='M-125 2 C-128 -64 -72 -110 2 -110 C76 -109 128 -62 125 4 C122 68 70 110 -2 110 C-76 110 -122 66 -125 2Z';
const POROS=[[-92,-20,8],[-50,-44,6],[-8,-30,9],[40,-46,6],[86,-22,8],[104,14,5],[-104,16,6],[-62,14,9],[-20,20,6],[26,8,8],[66,26,7],[-40,48,6],[14,50,7],[58,52,5]];
// q: cuánto está tostada, de 0 a 1
export const mitad=(dentro='',q=1)=>`<path d="${MITAD}" fill="${color([224,174,104],[196,130,62],q)}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path transform="scale(.9)" d="${MITAD}" fill="${color([251,240,214],[241,212,152],q)}"/>${POROS.map(([x,y,r])=>`<ellipse cx="${x*.88}" cy="${y*1.45}" rx="${r*1.2}" ry="${r*1.1}" fill="${color([239,221,180],[221,172,98],q)}"/>`).join('')}${dentro}`;
// Las dos mitades abiertas: la base a la izquierda y la tapa a la derecha
export const BASE=[185,235], TAPA=[455,235];
export const abiertos=(base='',tapa='',q=1)=>`${txt(BASE[0],396,'Base',34,'middle')}${txt(TAPA[0],396,'Tapa',34,'middle')}<g transform="translate(${TAPA})">${mitad(tapa,q)}</g><g transform="translate(${BASE})">${mitad(base,q)}</g>`;
// De lado, con (0,0) donde se apoya. dentro: lo que asoma entre los panes; sube: cuánto se levanta la tapa
// Harina por encima: manchas suaves, sin borde
const HARINA=[[-44,-46,32,13],[10,-66,38,9],[54,-40,26,12],[2,-30,24,8]];
export const deLado=(dentro='',sube=0,giro=0,tapa=1)=>`<path d="M-106 -44 H106 Q116 -8 78 0 H-78 Q-116 -8 -106 -44Z" fill="#E5B672" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-100 -41 H100" stroke="#FBF0D6" stroke-width="7" stroke-linecap="round"/><g transform="translate(0 -9) scale(.89 1)">${dentro}</g>
  ${tapa<=0?'':`<g opacity="${tapa}" transform="translate(0 ${-52-sube}) rotate(${giro})"><path d="M-108 0 C-118 -50 -72 -86 0 -87 C72 -86 118 -50 108 0Z" fill="#EDC384" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-101 -4 H101" stroke="#FBF0D6" stroke-width="7" stroke-linecap="round"/>${HARINA.map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#fff" opacity=".42"/>`).join('')}</g>`}`;

/* ================= Lo que va dentro ================= */
// Reparte n cosas por el pan sin que hagan filas: posición de la número i
export const suelto=(i,ancho=160,alto=140)=>[((i*.7549+.3)%1-.5)*ancho,((i*.5698+.1)%1-.5)*alto];
// Crema extendida en la miga. k va de 0 a 1; tonos: [color, borde, brillo]; granos: pepitas o trocitos por encima
export const extendido=(k,[col,borde,brillo],granos='')=>k<=0?'':`<clipPath id="ext"><rect x="-140" y="-120" width="${k*280}" height="240"/></clipPath><g clip-path="url(#ext)"><path transform="scale(.81)" d="${MITAD}" fill="${col}" stroke="${borde}" stroke-width="5"/><path d="M-70 -44 Q-40 -72 -8 -48 T46 -52 T74 -34 M-84 -4 Q-48 -28 -10 -4 T56 -8 T86 0 M-68 38 Q-36 16 0 38 T68 34 M-30 68 Q-6 56 26 66" fill="none" stroke="${brillo}" stroke-width="8" stroke-linecap="round"/>${granos}</g>`;
export const TOMATE=['#DB4630','#A92C1C','#F0745A'], QUESO_CREMA=['#FFFDF5','#C9BE9E','#E9E0C6'];
const PEPITAS=rep(30,i=>`<ellipse transform="translate(${suelto(i,150,140)}) rotate(${i*50})" rx="4.5" ry="2.5" fill="#FFE3A8"/>`);
export const tomate=k=>extendido(k,TOMATE,PEPITAS), quesoCrema=k=>extendido(k,QUESO_CREMA);
// Toque de sal: granitos sueltos. k va de 0 a 1
export const sal=k=>rep(26,i=>k*26>i?`<rect x="${suelto(i)[0]}" y="${suelto(i)[1]}" width="4.5" height="4.5" fill="#fff" stroke="#6E675C" stroke-width="1.3"/>`:'');
// Lonchas que caen una a una, a lo largo del pan. n: cuántas han caído
export const lonchas=(dibujo,n,sitios=[[-3,-37,-3],[3,35,3]])=>sitios.map(([x,y,r],i)=>{const u=lin(n,i,i+1);return u>0?`<g opacity="${Math.min(1,u*3)}" transform="translate(${x} ${mez(y-190,y,u*u)}) rotate(${r}) scale(${mez(1.15,1,u)})">${dibujo}</g>`:''}).join('');
// Loncha de fiambre (york, pavo): lisa y ovalada, con su borde
export const fiambre=(col,borde,brillo)=>`<path d="M-100 2 C-102 -26 -60 -40 0 -40 C60 -40 102 -26 100 2 C98 28 56 40 -2 40 C-60 40 -98 28 -100 2Z" fill="${borde}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-92 1 C-92 -22 -54 -33 0 -33 C54 -33 92 -22 92 1 C90 22 50 33 -2 33 C-54 33 -90 22 -92 1Z" fill="${col}"/><path d="M-66 -10 Q-40 -22 -12 -18 M20 14 Q44 18 64 6 M-44 14 Q-30 20 -14 17" fill="none" stroke="${brillo}" stroke-width="5" stroke-linecap="round"/>`;
// Las lonchas sueltas para la lista: tres en abanico, con su borde y sus vetas
export const abanico=(col,borde,brillo)=>[[20,-20,12],[2,-2,4],[-16,16,-6]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-36 2 C-38 -22 -20 -36 2 -35 C26 -34 38 -18 36 4 C34 26 18 36 -4 35 C-24 34 -35 22 -36 2Z" fill="${borde}" ${st}/><path d="M-30 2 C-31 -18 -16 -29 2 -29 C22 -28 31 -15 30 4 C28 21 15 29 -4 29 C-20 28 -29 18 -30 2Z" fill="${col}"/><path d="M-20 -6 Q-10 -20 6 -18 M-14 14 Q0 22 14 10 M4 -4 Q12 -6 18 0" fill="none" stroke="${brillo}" stroke-width="4.5" stroke-linecap="round"/></g>`).join('');
// Loncha de queso. q: cuánto se ha fundido, de 0 (recta) a 1 (blanda, con las puntas caídas)
export const queso=(q=0)=>{const v=(a,b)=>mez(a,b,q);return `<g transform="scale(1 1.45)"><path d="M${v(-84,-98)} ${v(-44,-34)} Q0 ${v(-44,-56)} ${v(84,96)} ${v(-44,-36)} Q${v(84,112)} 0 ${v(84,98)} ${v(44,40)} Q${v(42,60)} ${v(44,70)} ${v(30,30)} ${v(44,46)} Q0 ${v(44,38)} ${v(-30,-26)} ${v(44,50)} Q${v(-50,-58)} ${v(44,72)} ${v(-84,-96)} ${v(44,38)} Q${v(-84,-114)} 0 ${v(-84,-98)} ${v(-44,-34)}Z" fill="${color([250,212,92],[255,196,58],q)}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-62 -24 Q-20 -34 20 -28 M-50 18 Q-10 10 30 20" fill="none" stroke="#FFEFB0" stroke-width="6" stroke-linecap="round"/>${q>.3?[[-40,-6,7],[14,2,9],[56,-10,6],[-8,28,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r*(q-.3)/.7}" fill="#FFE07A" stroke="#D9921F" stroke-width="3"/>`).join(''):''}</g>`};

/* ================= Las patatas de bolsa ================= */
export const patata=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M-30 4 C-34 -12 -14 -24 4 -22 C24 -21 34 -8 29 6 C24 20 6 17 -6 21 C-18 24 -28 16 -30 4Z" fill="#F6CE57" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-20 4 Q-8 -10 2 -4 T21 -4 M-12 13 Q0 2 14 7" fill="none" stroke="#D79C28" stroke-width="3.5" stroke-linecap="round"/></g>`;
const MONTON=[[-52,-6,10],[52,-8,-14],[-18,-2,-8],[20,-4,20],[-36,-28,-24],[36,-30,30],[0,-26,4],[-14,-50,26],[18,-52,-18]];
export const patatas=(k=1)=>MONTON.map(([x,y,r],i)=>{const u=lin(k,i/MONTON.length*.6,.4+i/MONTON.length*.6);return u>0?patata(x,mez(y-230,y,u*u),r+(1-u)*120):''}).join('');

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
export const RELLENO={
 mollete:`<g transform="translate(0 36) scale(.5)">${deLado()}</g>`,
 patatas:`<path d="M-36 -50 L-28 -44 L-20 -50 L-12 -44 L-4 -50 L4 -44 L12 -50 L20 -44 L28 -50 L36 -44 V46 L28 52 L20 46 L12 52 L4 46 L-4 52 L-12 46 L-20 52 L-28 46 L-36 52Z" fill="#E2452A" ${st}/><ellipse cy="0" rx="30" ry="27" fill="#FFF6DC" ${st}/>${patata(-6,6,-14,.6)}${patata(9,-6,24,.6)}`,
 sal:TARTA.sal,
 queso:`<path d="M-26 -44 L52 -34 L42 34 L-36 24Z" fill="#E9B22E" ${st}/><path d="M-46 -30 L34 -26 L30 46 L-50 42Z" fill="#FFD65C" ${st}/><path d="M34 -26 L30 46 L-50 42 L-49.5 34 Q8 40 20 26 Q28 6 26 -26.4Z" fill="#F4BE3A"/>${[[-28,-10,8],[2,-14,5],[-10,10,10],[-34,22,5],[14,14,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#E9A92A"/><path d="M${x-r*.7} ${y+r*.7} A${r} ${r} 0 0 0 ${x+r*.95} ${y+r*.3}" fill="none" stroke="#FFF0B8" stroke-width="2.5" stroke-linecap="round"/>`).join('')}`,
 cuchara:CUCHARA,
 untador:TOSTADA.untador,
 tostador:TOSTADA.tostador,
 sierra:`<g transform="rotate(-35)"><path d="M-60 -9 H14 V9 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 Q-54 6 -60 -9Z" fill="#E5DFD7" ${st}/><path d="M14 -11 H54 Q60 0 54 13 H14Z" fill="#8A5520" ${st}/></g>`,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 cuchilloMesa:SERVICIO.cuchillo
};

/* ================= Los pasos comunes ================= */
// El cuchillo de sierra corta el mollete por el medio y se levanta la tapa
export function abrir(t,s){
  const k=lin(t,.1,.56),q=tramo(t,.64,.82),va=k>0&&k<1?Math.sin(s*14)*16:0,o=tramo(t,.02,.08)*(1-tramo(t,.58,.64)),cx=320,x=mez(640,250,k)+va;
  return `<ellipse cx="${cx}" cy="424" rx="246" ry="17" fill="var(--animacion-sombra)"/><g transform="translate(${cx} 420) scale(1.9)">${deLado('',q*48,q*-8)}</g>
  ${k<1?`<path d="M${cx-204} 330 H${cx+204}" stroke="${K}" stroke-width="5" stroke-dasharray="14 12" opacity="${1-k}"/>`:''}
  ${o>0?`<g opacity="${o}" transform="translate(${x} 330)"><path d="M-150 -13 H104 V13 ${rep(15,i=>`l-8 ${i%2?-7:7} `)} H-110 Q-140 8 -150 -13Z" fill="#E5DFD7" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M104 -18 H214 Q228 0 214 20 H104Z" fill="#8A5520" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`:''}${sello(706,150,lin(t,.86,.94))}`;
}
// El mollete se tuesta abierto en el tostador
const tostarPan=tostarCon((i,c,b,q)=>`<g transform="scale(1 .8)">${mitad('',q)}</g>`,()=>`<g transform="translate(664 200) scale(1.4)">${RELLENO.mollete}</g>${txt(664,310,'Abierto',36,'middle')}`);
// Chorro de aceite en ondas por la miga. k va de 0 a 1
const onda=u=>[-86+172*u,50*Math.sin(u*6*Math.PI)];
const chorro=(k,v)=>k<=0||v<=0?'':[['#B98516',5],['#F2C230',3]].map(([col,w])=>`<path opacity="${v}" d="${rep(Math.ceil(k*90)+1,i=>`${i?'L':'M'}${onda(Math.min(k,i/90)).map(n=>n.toFixed(1)).join(' ')} `)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
// Aceite en las dos caras interiores, con el pan ya tostado: se empapa y deja de verse
function echarAceite(t,s){
  const a=lin(t,.1,.4),b=lin(t,.48,.78),una=t<.44,[x,y]=onda(una?a:b),[px,py]=una?BASE:TAPA,o=tramo(t,.04,.1)*(1-tramo(t,.79,.85));
  return `${mesa}${abiertos(chorro(a,1-tramo(t,.5,.64)),chorro(b,1-tramo(t,.8,.92)))}
  ${o>0?`<g opacity="${o}"><path d="M${px+x} ${py+y} V${py+y-60}" stroke="#F2C230" stroke-width="4" stroke-linecap="round"/><g transform="translate(${px+x+46} ${py+y-78}) rotate(-110) scale(.9)">${TARTA.aceite}</g></g>`:''}
  <g transform="translate(704 170) scale(1.3)">${TARTA.aceite}</g>${txt(704,284,'Aceite',34,'middle')}${txt(704,320,'en las dos',26,'middle')}${sello(704,408,lin(t,.9,.97))}`;
}
// En la misma escena: primero se tuesta y después va el aceite
export const tostar=(t,s)=>t<.5?tostarPan(t*1.75,s):echarAceite(t*2-1,s);
// Vuelve al tostador 30 segundos para que el queso quede elástico. base y tapa: q => lo que lleva cada mitad; tueste: el del pan
export const gratinar=(base,tapa=()=>'',tueste=()=>1)=>tostarCon((i,c,b,q)=>`<g transform="scale(1 .8)">${mitad(i?tapa(q):base(q),tueste(q))}</g>`,t=>`<g transform="translate(664 214) scale(.92)">${reloj(0,0,lin(t,.2,.72),Math.round(30*lin(t,.2,.72)),'seg')}</g>`);
// Se extiende una crema en la base y después cae el toque de sal
export const untarBase=(capa,ic,nombre,etiqueta,util,letra=30)=>(t,s)=>{
  const k=lin(t,.1,.56),q=lin(t,.68,.86),o=tramo(t,.03,.08)*(1-tramo(t,.58,.64)),x=BASE[0]+mez(-90,90,k),y=BASE[1]+Math.sin(s*7)*46;
  return `${mesa}${abiertos(capa(k)+sal(q))}<g opacity="${o}">${util==='cuchara'?`<g transform="translate(${x} ${y-70}) scale(1.7)">${CUCHARA}</g>`:`<g transform="translate(${x} ${y}) rotate(-20) scale(1.7) translate(-17 25)">${TOSTADA.untador}</g>`}</g>
  ${q>0&&q<1?rep(16,i=>{const v=(s*1.5+i*.137)%1;return `<rect x="${BASE[0]+suelto(i)[0]}" y="${mez(BASE[1]-190,BASE[1]+suelto(i)[1],v)}" width="6" height="6" fill="#fff" stroke="#6E675C" stroke-width="1.5"/>`}):''}
  ${columna(ic,[[nombre,etiqueta,.02,letra],['sal','Un toque',.62]],t,160)}${sello(704,408,lin(t,.9,.96))}`;
};
// Encima de la base cae lo demás. capa: k => lo que cae, de 0 a 1; filas: los dibujos de la derecha
export const poner=(fondo,capa,ic,filas)=>(t,s)=>`${mesa}${abiertos(fondo+capa(lin(t,.08,.78)))}
  ${filas.length>1?columna(ic,filas,t,160):ic(filas[0][0],704,170,1.4)+txt(704,292,filas[0][1],32,'middle')}${sello(704,408,lin(t,.87,.95))}`;
// Lo que asoma entre los panes, visto de lado: la crema de abajo, los pliegues de la loncha y su borde
export const asoma=(abajo,col,borde)=>`<path d="M-112 -40 H112" stroke="${abajo}" stroke-width="10" stroke-linecap="round"/><path d="M-118 -44 Q-116 -20 -96 -28 Q-84 -14 -66 -28 Q-48 -16 -34 -29 Q-14 -12 2 -28 Q20 -14 38 -28 Q54 -16 70 -28 Q88 -12 100 -28 Q116 -22 118 -44Z" fill="${col}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-100 -38 Q-60 -30 -20 -38 T60 -38 T104 -39" fill="none" stroke="${borde}" stroke-width="5" stroke-linecap="round"/>`;
// Bandeja de madera con el mantel de periódico en el centro y el mollete encima, que se cierra allí. A un lado van las
// patatas y al otro la servilleta con el cuchillo. dentro: lo que asoma; pan: su dibujo de lado; junto: lo que va en vez de las patatas;
// ten: lleva también tenedor
export const servirRelleno=(dentro,pan=deLado,junto=patatas,ten=false)=>(t,s)=>{
  const cx=340,cy=352,a=tramo(t,.02,.12),[m,om]=caida(t,.14,.24),[p,op]=caida(t,.27,.38),c=lin(t,.4,.51),k=lin(t,.54,.7),[n,on]=caida(t,.71,.79),[q,oq]=caida(t,.79,.87);
  return `<g transform="translate(${mez(-420,cx,a)} ${cy})">${bandeja(310,82)}</g>${tumbado(cx,cy+1,m,om,`<g transform="scale(.86 1.14)">${periodico}</g>`)}
  ${k>0?`<g transform="translate(${cx-212} ${cy+24}) scale(.84)">${junto(k)}</g>`:''}
  ${op>0?`<g opacity="${op}"><ellipse cx="${cx}" cy="${cy+28}" rx="${mez(50,104,p)}" ry="14" fill="#3A3632" opacity="${.28*p}"/><g transform="translate(${cx} ${mez(-40,cy+25,p)}) scale(.94)">${pan(dentro,(1-c*c)*230,0,Math.min(1,c*5))}</g></g>`:''}
  ${tumbado(cx+212,cy+2,n,on,ten?`<g transform="scale(1.22 1)">${servilleta}</g>`:servilleta,.98)}${ten?tumbado(cx+188,cy+2,q,oq,tenedor,.88,4):''}${tumbado(cx+(ten?238:212),cy+2,q,oq,cuchillo,ten?.88:.96,4)}${sello(706,150,lin(t,.9,.96))}`;
};
