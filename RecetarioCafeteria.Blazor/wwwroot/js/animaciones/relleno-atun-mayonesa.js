import { lin, tramo, mez, rep } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { DEGRADADOS, G, o, apoyo, columna, etiqueta, listo, untadorCon, enVuelo } from './tostada-pintada.js';
import { RELLENO, ABRIR, TOSTAR, SERVIR, abrir, tostar, servirRelleno, BASE, suelto, abiertos, extendido, bol, cuchara, cremaDeLado } from './relleno-pintado.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 mollete:RELLENO.mollete,
 atun:A.atun,
 mayonesa:A.mayonesa,
 aceite:RELLENO.aceite,
 bol:RELLENO.bol,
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

/* ================= Los pasos ================= */
const trozo=(x,y,r,e=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-14 -3L-5 -9L7 -7L14 -1L8 7L-4 8L-12 5Z" fill="#F2CFAE" ${o('#C08E64',1.5)}/><path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-9 -1L4 -4M-6 4L9 1" fill="none" ${o('#DDB088',1.5)}/>`;
// La mezcla en el bol, con el borde en ondas. y: a qué altura llega, con (0,0) en el centro del bol
const mezcla=y=>`<path d="M-160 ${y}Q-120 ${y-10} -80 ${y}T0 ${y}T80 ${y}T160 ${y}V90H-160Z" fill="${G('atun')}" ${o('#7E5630',3)}/><path d="M-110 ${y+12}Q-60 ${y+2} -10 ${y+12}T90 ${y+10}" fill="none" ${o('#fff',4)} opacity=".6"/>`;
// Atún, mayonesa y aceite caen al bol y se mezclan con la cuchara
function mezclar(t,s){
  const cx=310,cy=350,a=lin(t,.05,.24),b=lin(t,.3,.42),c=lin(t,.48,.58),m=lin(t,.64,.88),mueve=m>0&&m<1,op=tramo(t,.6,.64)*(1-tramo(t,.88,.92)),g=mueve?Math.sin(s*7):0;
  const atun=rep(26,i=>{const u=lin(a,i/26*.6,.4+i/26*.6),x=-83+(i*54)%166,azar=n=>{const v=Math.sin(i*n+n)*4375.5;return v-Math.floor(v)},y=40-Math.floor(i/9)*15-(i*4)%7,fin=8+azar(7.3)*56;return u>0?trozo(mez(x,(azar(12.9)-.5)*(240-(fin-8)*1.6),m)+g*11*Math.sin(i),mez(mez(y-264,y,u*u),fin,m)+g*5*Math.cos(i),i*47,mez(1.36,.92,m)):''});
  const mayo=b>0&&m<1?`<path transform="translate(0 ${mez(-264,-10,b*b)}) scale(${.8+m*.4} ${.8-m*.5})" d="M-58 12Q-62 -18 -34 -20Q-24 -46 2 -34Q34 -40 38 -14Q62 -8 56 14Q0 30 -58 12Z" fill="#FFF3C4" ${o('#A98A3C',4)} opacity="${1-m}"/><path transform="translate(0 ${mez(-264,-10,b*b)}) scale(.8)" d="M-34 -4Q-24 -18 -8 -20" fill="none" ${o('#fff',6)} opacity="${1-m}"/>`:'';
  const aceite=c>0&&m<.5?`<path d="M-28 -20Q0 ${-20+c*10} ${28*c} -20" fill="none" ${o('#F2C530',6)} opacity="${1-m*2}"/>`:'';
  return `${DEGRADADOS}${apoyo(cx+4,cy+94,120,14)}<g transform="translate(${cx} ${cy}) scale(1.25)">${bol((m>0?`<g opacity="${Math.min(1,m*2)}">${mezcla(mez(50,-14,Math.min(1,m*1.6)))}</g>`:'')+atun+mayo+aceite,'bolat')}</g>
  ${c>0&&c<1?`<path d="M${cx} ${cy-26}V190" ${o('#F2C530',6)}/><g transform="translate(${cx+66} 168) rotate(-110) scale(1.2)">${enVuelo(RELLENO.aceite)}</g>`:''}
  ${op>0?`<g opacity="${op}" transform="translate(${cx+g*70} 262) rotate(${g*-8}) scale(2.3)">${cuchara}</g>`:''}
  ${columna(IC,[['atun','1 lata',.02],['mayonesa','1 cucharada',.27],['aceite','Una pizca',.45]],t)}${listo(lin(t,.93,.98))}`;
}
const TROZOS=rep(28,i=>trozo(...suelto(i,160,150),i*47,.85));
// Solo la mitad del bol va al pan
function untar(t,s){
  const k=lin(t,.1,.76),op=tramo(t,.03,.08)*(1-tramo(t,.79,.86));
  return `${abiertos(extendido(k,'atun',TROZOS))}${untadorCon('atun',BASE[0]+mez(-90,90,k),BASE[1]+Math.sin(s*7)*46,op)}
  ${apoyo(706,243,44,7)}<g transform="translate(704 206) scale(.5)">${bol(mezcla(mez(-52,14,k)),'bolmi')}</g>${etiqueta(704,290,'La mitad')}${listo(lin(t,.88,.95))}`;
}
export const ASOMA=cremaDeLado(-46,'atun')+[-88,-60,-34,-6,24,52,84].map((x,i)=>trozo(x,-44+(i%2)*5,i*50,.95)).join('')+cremaDeLado(-59,'atun');

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,...ABRIR},
 tostar:{f:tostar,...TOSTAR},
 mezclar:{f:mezclar,seg:7,quieto:.98,a:'En un bol caen una lata de atún, una cucharada bien colmada de mayonesa y una pizca de aceite, y se mezclan con una cuchara.'},
 untar:{f:untar,seg:4.5,quieto:.97,a:'Un cuchillo de punta redonda extiende la mitad de la mezcla en la base del mollete.'},
 servir:{f:servirRelleno(ASOMA),...SERVIR}
};
