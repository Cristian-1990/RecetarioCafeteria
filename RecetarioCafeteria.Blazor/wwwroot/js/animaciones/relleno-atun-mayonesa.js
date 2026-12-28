import { lin, tramo, mez, rep, K, st, rec, CUCHARA, pieza, txt, sello } from './comun.js';
import { TARTA } from './bizcocho.js';
import { BOL, PIEZAS } from './reposteria.js';
import { mesa, columna } from './tostada.js';
import { RELLENO, suelto, BASE, abiertos, abrir, tostar, servirRelleno, extendido, asoma } from './relleno.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const MEZCLA=['#EBCDA9','#B98F63','#F8E8CF'];
const trozo=(x,y,r,e=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-15 -4 Q-6 -11 6 -8 L15 -3 Q12 7 2 9 L-10 7Z" fill="#D9A47C" stroke="#8F5F3E" stroke-width="2.5" stroke-linejoin="round"/>`;
const lata=`<path d="M-48 -14 V22 A48 18 0 0 0 48 22 V-14Z" fill="#7FB2DC" ${st}/><path d="M-48 -4 A48 18 0 0 0 48 -4 V12 A48 18 0 0 1 -48 12Z" fill="#fff" ${st}/><text y="24" font-size="19" text-anchor="middle" fill="${K}">atún</text><ellipse cy="-14" rx="48" ry="18" fill="#D5D8DB" ${st}/><ellipse cy="-13" rx="39" ry="12" fill="#D9A47C" stroke="#8F5F3E" stroke-width="3"/><path d="M-20 -14 Q-10 -20 0 -14 M4 -10 Q14 -16 24 -11" fill="none" stroke="#8F5F3E" stroke-width="3" stroke-linecap="round"/>`;
const IC={
 mollete:RELLENO.mollete,
 atun:lata,
 mayonesa:`<g transform="rotate(-18)"><path d="M10 4 H58" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M10 4 H58" stroke="#D5D8DB" stroke-width="7" stroke-linecap="round"/><ellipse cx="-20" cy="6" rx="36" ry="22" fill="#D5D8DB" ${st}/><path d="M-52 2 Q-50 -20 -32 -20 Q-26 -40 -10 -28 Q8 -28 10 -4 Q-6 14 -24 12 Q-46 14 -52 2Z" fill="#FFF3C4" ${st}/><path d="M-36 -8 Q-26 -18 -14 -12" fill="none" stroke="#E0C97A" stroke-width="4" stroke-linecap="round"/></g>`,
 aceite:TARTA.aceite,
 bol:PIEZAS.bol,
 patatas:RELLENO.patatas,
 cuchara:RELLENO.cuchara,
 untador:RELLENO.untador,
 sierra:RELLENO.sierra,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 cuchilloMesa:RELLENO.cuchilloMesa,
 tostador:RELLENO.tostador
};
const ic=pieza(IC);

/* ================= Los pasos ================= */
// Atún, mayonesa y aceite caen al bol y se mezclan con la cuchara
function mezclar(t,s){
  const cx=300,a=lin(t,.05,.24),b=lin(t,.3,.42),c=lin(t,.48,.58),m=lin(t,.64,.88),mueve=m>0&&m<1,o=tramo(t,.6,.64)*(1-tramo(t,.88,.92)),g=mueve?Math.sin(s*7):0;
  const atun=rep(26,i=>{const u=lin(a,i/26*.6,.4+i/26*.6),x=cx-104+(i*67)%208,y=400-Math.floor(i/9)*19-(i*5)%9;const fin=360+((i*.5698+.1)%1)*72;return u>0?trozo(mez(x,cx+((i*.7549+.3)%1-.5)*(300-(fin-360)*1.6),m)+g*14*Math.sin(i),mez(mez(y-330,y,u*u),fin,m)+g*6*Math.cos(i),i*47,mez(1.7,1.15,m)):''});
  const mayo=b>0?`<path transform="translate(${cx} ${mez(20,338,b*b)}) scale(${1+m*.5} ${1-m*.6})" d="M-58 12 Q-62 -18 -34 -20 Q-24 -46 2 -34 Q34 -40 38 -14 Q62 -8 56 14 Q0 30 -58 12Z" fill="#FFF3C4" stroke="${K}" stroke-width="5" stroke-linejoin="round" opacity="${1-m}"/>`:'';
  const ace=c>0&&m<.5?`<path d="M${cx-34} 326 Q${cx} ${326+c*12} ${cx+34*c} 326" fill="none" stroke="#F2C230" stroke-width="7" stroke-linecap="round" opacity="${1-m*2}"/>`:'';
  return `<g opacity="1">${rec(BOL,cx,352,0,1.25,m>0?mez(470,340,Math.min(1,m*1.6)):null,MEZCLA[0],atun+mayo+ace,'bolat')}</g>
  ${c>0&&c<1?`<path d="M${cx} 326 V190" stroke="#F2C230" stroke-width="5" stroke-linecap="round"/><g transform="translate(${cx+48} 168) rotate(-110)">${TARTA.aceite}</g>`:''}
  ${o>0?`<g opacity="${o}" transform="translate(${cx+g*70} 268) rotate(${g*-8}) scale(2.3)">${CUCHARA}</g>`:''}
  ${columna(ic,[['atun','1 lata',.02],['mayonesa','1 cucharada',.27,26],['aceite','Una pizca',.45]],t)}${sello(704,448,lin(t,.93,.98))}`;
}
const TROZOS=rep(28,i=>trozo(...suelto(i,160,150),i*47,.85));
const capa=k=>extendido(k,MEZCLA,TROZOS);
// Solo la mitad del bol va al pan
function untar(t,s){
  const k=lin(t,.1,.76),o=tramo(t,.03,.08)*(1-tramo(t,.79,.86));
  return `${mesa}${abiertos(capa(k))}<g opacity="${o}" transform="translate(${BASE[0]+mez(-90,90,k)} ${BASE[1]+Math.sin(s*7)*46}) rotate(-20) scale(1.7) translate(-17 25)">${RELLENO.untador}</g>
  <g transform="translate(704 160) scale(.42)">${rec(BOL,0,0,0,1.25,mez(-70,14,k),MEZCLA[0],'','bolmi')}</g>${txt(704,268,'La mitad',34,'middle')}${sello(704,372,lin(t,.88,.95))}`;
}
export const ASOMA=asoma(MEZCLA[2],MEZCLA[0],'#D9A47C');
const servir=servirRelleno(ASOMA);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:4,quieto:.96,a:'Un cuchillo de sierra corta el mollete por la mitad y se levanta la tapa.'},
 tostar:{f:tostar,seg:7.5,quieto:.99,a:'Las dos mitades del mollete se tuestan en el tostador y después cae un chorro de aceite en las dos caras interiores.'},
 mezclar:{f:mezclar,seg:7,quieto:.98,a:'En un bol caen una lata de atún, una cucharada bien colmada de mayonesa y una pizca de aceite, y se mezclan con una cuchara.'},
 untar:{f:untar,seg:4.5,quieto:.97,a:'Un cuchillo de punta redonda extiende la mitad de la mezcla en la base del mollete.'},
 servir:{f:servir,seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico en el centro, con el mollete encima, que se cierra con su tapa. A un lado van las patatas fritas de bolsa y al otro una servilleta y un cuchillo.'}
};
