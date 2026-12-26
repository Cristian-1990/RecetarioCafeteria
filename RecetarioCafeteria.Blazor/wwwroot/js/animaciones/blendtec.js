// La licuadora Blendtec con su jarra y su cúpula, para las bebidas que se baten en ella.
import { tramo, rep, mez, K, st, txt, rec, ACERO, verter, MEDIDOR, marcasVasito } from './comun.js';

export const JARRA='M-62 -88 H62 L52 88 H-52Z';                        // jarra cuadrada de la licuadora
// Marcas de medida de la jarra: la larga es la de 350 ml
export const marcas=(x,y,e,ang=0)=>`<g transform="translate(${x} ${y}) rotate(${-ang}) scale(${e})">${[-50,-22,6,34,62].map(m=>`<path d="M${-58+(m+88)/17.6} ${m} h${m===6?30:15}" stroke="${K}" stroke-width="${m===6?6:4}"/>`).join('')}</g>`;
// (x,446) es el centro de la base. sube: cuánto le falta a la cúpula para cerrarse
const cupula=(x,sube)=>`<g transform="translate(${x} ${-sube})"><path d="M-94 316 V112 Q-94 66 -48 62 H48 Q94 66 94 112 V316Z" fill="#CFE0E8" fill-opacity=".34" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M-94 112 Q-94 66 -48 62 H48 Q94 66 94 112 Q0 92 -94 112Z" fill="#3A3A3A" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-78 134 V286" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"/></g>`;
export function licuadora(x,sube,nivel,col,dentro,id,vib=0,cerrar=true,potencia=5){
  return `${rec(JARRA,x+vib,224,0,1,nivel,col,dentro,id)}${marcas(x+vib,224,1)}<path d="M${x-68+vib} 134 H${x+68+vib}" stroke="${K}" stroke-width="15" stroke-linecap="round"/>
  <path d="M${x-98} 318 H${x+98} L${x+106} 440 H${x-106}Z" fill="#3A3A3A" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M${x-50} 328 H${x+50} L${x+32} 434 H${x-32}Z" fill="${ACERO}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="${x-32}" y="337" width="64" height="46" rx="5" fill="#1F4FA3" stroke="${K}" stroke-width="4"/>${txt(x,375,potencia,42,'middle','#fff')}<rect x="${x-13}" y="396" width="26" height="24" rx="5" fill="${K}"/>${cerrar?cupula(x,sube):''}`;
}
// Vetas de color que se van mezclando (m de 0 a 1) y hueco que hace el remolino arriba
export const vetas=(x,niv,s,on,m,claro,oscuro)=>m<=0?'':rep(4,i=>{const y=niv+28+i*24,d=Math.sin((on?s*8:0)+i*1.4)*9;return `<path d="M${x-54} ${y+d} Q${x-20} ${y+17-d} ${x} ${y} T${x+54} ${y-d}" fill="none" stroke="${i%2?claro:oscuro}" stroke-width="7" stroke-linecap="round" opacity="${mez(.7,.25,m)}"/>`});
export const ola=(x,niv,s,on)=>on?`<path d="M${x-62} ${niv-2} Q${x-22} ${niv+26} ${x} ${niv+30+Math.sin(s*12)*5} Q${x+22} ${niv+26} ${x+62} ${niv-2} V${niv-8} H${x-62}Z" fill="#fff" opacity=".65"/>`:'';
export const ICONO_JARRA=`<path d="M-36 -44 H36 L29 44 H-29Z" fill="#E8F4F9" ${st}/><path d="M-42 -50 H42 V-42 H-42Z" fill="${K}" ${st}/><path d="M-20 44 H20 V56 H-20Z" fill="#4A4A4A" ${st}/><path d="M-14 38 L0 30 L14 38" fill="none" ${st}/><path d="M-34 -24 h12 M-33 -8 h12 M-32 8 h20 M-31 24 h11" stroke="${K}" stroke-width="4"/>`;
export const iconoBlendtec=potencia=>`<g transform="translate(0 -72) scale(.285)">${licuadora(0,0,null,'','','il',0,true,potencia)}</g>`;
// Lo que se echa en la jarra, siempre con el pico encima de x. ap y fin: cuándo aparece y se va; k: cuánto ha caído
// Un brik o una botella que se inclina
export const echar=(x,t,d,ap,fin,k,hasta,chorro,gr)=>{const o=tramo(t,ap,ap+.02)*(1-tramo(t,fin,fin+.025)),g=-114*tramo(t,ap+.01,ap+.04),r=g*Math.PI/180;return o<=0?'':`${k>0&&k<1?`<path d="M${x} 84 V${hasta}" stroke="${chorro}" stroke-width="${gr}" stroke-linecap="round"/>`:''}<g opacity="${o}" transform="translate(${x-58*Math.sin(r)} ${76+58*Math.cos(r)}) rotate(${g})">${d}</g>`};
// El vasito medidor (medio: 13 para 20 ml, 31 para 30 ml)
export const vasito=(x,t,k,ap,fin,medio,col,id,hasta=206)=>{const o=tramo(t,ap,ap+.02)*(1-tramo(t,fin,fin+.025));if(o<=0)return '';const giro=k<1?tramo(t,ap+.01,ap+.04)*(medio>20?30:38)+k*60:99,[,j,X]=verter(MEDIDOR,[-32,-40],1.1,x,66,giro,`rgb(${col})`,`rgb(${col})`,hasta,medio,id,11);return `<g opacity="${o}">${j}<g transform="translate(${X} 66) scale(.733) translate(${-X} -66)">${marcasVasito(X,66,giro)}</g></g>`};
// Cartel grande con la potencia
export const cartel=(n,o)=>o>0?`<g opacity="${o}"><rect x="482" y="92" width="196" height="170" rx="20" fill="#1F4FA3" stroke="${K}" stroke-width="9"/>${txt(580,226,n,140,'middle','#fff')}${txt(580,332,'Potencia '+n,50,'middle')}</g>`:'';
