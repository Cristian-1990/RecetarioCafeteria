// La licuadora Blendtec con su jarra y su cúpula, para las bebidas que se baten en ella.
import { tramo, rep, mez, txt } from './comun.js';
import { D, G, o as trazo } from './tostada-pintada.js';
import { ACERO, raya, forma, sombra, suelto, chorro, letrero, rec, verter, brillo, MEDIDOR, marcasVasito } from './bebida-pintada.js';

export const JARRA='M-62 -88 H62 L52 88 H-52Z';                        // jarra cuadrada de la licuadora
// Marcas de medida de la jarra: la larga es la de 350 ml
export const marcas=(x,y,e,ang=0)=>`<g transform="translate(${x} ${y}) rotate(${-ang}) scale(${e})">${[-50,-22,6,34,62].map(m=>raya(`M${-58+(m+88)/17.6} ${m} h${m===6?30:15}`,D,m===6?5:3)).join('')}</g>`;
// (x,446) es el centro de la base. sube: cuánto le falta a la cúpula para cerrarse
const cupula=(x,sube)=>`<g transform="translate(${x} ${-sube})"><path d="M-94 316 V112 Q-94 66 -48 62 H48 Q94 66 94 112 V316Z" fill="#DCEEF6" fill-opacity=".3" ${trazo(D,5)}/><path d="M-94 112 Q-94 66 -48 62 H48 Q94 66 94 112 Q0 92 -94 112Z" fill="${G('negro')}" ${trazo(D,4.5)}/>${raya('M-76 92Q-72 76 -46 74H10','#fff',5,.45)}${raya('M-78 134V286','#fff',8,.75)}${raya('M80 150V230','#fff',4,.5)}</g>`;
export function licuadora(x,sube,nivel,col,dentro,id,vib=0,cerrar=true,potencia=5){
  return `${id==='il'?'':sombra(x,446,118,10)}${rec(JARRA,x+vib,224,0,1,nivel,col,dentro,id)}${marcas(x+vib,224,1)}${brillo(`M${x+46+vib} 156L${x+40+vib} 290`,6)}${raya(`M${x-68+vib} 134 H${x+68+vib}`,'#1D1A19',15)}${raya(`M${x-62+vib} 131 H${x+40+vib}`,'#7A746F',4)}
  <path d="M${x-98} 318 H${x+98} L${x+106} 440 H${x-106}Z" fill="${G('negro')}" ${trazo(D,5)}/>${raya(`M${x-88} 332L${x-94} 426`,'#fff',5,.3)}<path d="M${x-50} 328 H${x+50} L${x+32} 434 H${x-32}Z" fill="${ACERO}" ${trazo(D,3.5)}/>
  <rect x="${x-32}" y="337" width="64" height="46" rx="5" fill="#1F4FA3" ${trazo(D,3.5)}/>${txt(x,375,potencia,42,'middle','#fff')}<rect x="${x-13}" y="396" width="26" height="24" rx="5" fill="${G('negro')}" ${trazo(D,2.5)}/>${cerrar?cupula(x,sube):''}`;
}
// Vetas de color que se van mezclando (m de 0 a 1) y hueco que hace el remolino arriba
export const vetas=(x,niv,s,on,m,claro,oscuro)=>m<=0?'':rep(4,i=>{const y=niv+28+i*24,d=Math.sin((on?s*8:0)+i*1.4)*9;return `<path d="M${x-54} ${y+d} Q${x-20} ${y+17-d} ${x} ${y} T${x+54} ${y-d}" fill="none" stroke="${i%2?claro:oscuro}" stroke-width="7" stroke-linecap="round" opacity="${mez(.7,.25,m)}"/>`});
export const ola=(x,niv,s,on)=>on?`<path d="M${x-62} ${niv-2} Q${x-22} ${niv+26} ${x} ${niv+30+Math.sin(s*12)*5} Q${x+22} ${niv+26} ${x+62} ${niv-2} V${niv-8} H${x-62}Z" fill="#fff" opacity=".65"/>`:'';
export const ICONO_JARRA=suelto(`${forma('M-36 -46H36L29 44H-29Z',G('tapa'),3)}${raya('M24 -34L19 28','#fff',5,.85)}${forma('M-42 -54H42V-44H-42Z',G('negro'),3)}${forma('M-20 44H20V56H-20Z',G('negro'),3)}${raya('M-14 38L0 30L14 38',D,4)}${raya('M-33 -24h12M-32 -8h12M-31 8h20M-30 24h11',D,3.5)}`);
export const iconoBlendtec=potencia=>suelto(`<g transform="translate(0 -70) scale(.282)" stroke-width="8">${licuadora(0,0,null,'','','il',0,true,potencia).replace(/stroke-width="([\d.]+)"/g,(m,w)=>`stroke-width="${w*1.9}"`)}</g>`);
// Lo que se echa en la jarra, siempre con el pico encima de x. ap y fin: cuándo aparece y se va; k: cuánto ha caído
// Un brik o una botella que se inclina
export const echar=(x,t,d,ap,fin,k,hasta,col,gr)=>{const o=tramo(t,ap,ap+.02)*(1-tramo(t,fin,fin+.025)),g=-114*tramo(t,ap+.01,ap+.04),r=g*Math.PI/180;return o<=0?'':`${k>0&&k<1?chorro(`M${x} 84 V${hasta}`,col,gr):''}<g opacity="${o}" transform="translate(${x-58*Math.sin(r)} ${76+58*Math.cos(r)}) rotate(${g})">${d}</g>`};
// El vasito medidor (medio: 13 para 20 ml, 31 para 30 ml)
export const vasito=(x,t,k,ap,fin,medio,col,id,hasta=206)=>{const o=tramo(t,ap,ap+.02)*(1-tramo(t,fin,fin+.025));if(o<=0)return '';const giro=k<1?tramo(t,ap+.01,ap+.04)*(medio>20?30:38)+k*60:99,[,j,X]=verter(MEDIDOR,[-32,-40],1.1,x,66,giro,`rgb(${col})`,`rgb(${col})`,hasta,medio,id,11);return `<g opacity="${o}">${j}<g transform="translate(${X} 66) scale(.733) translate(${-X} -66)">${marcasVasito(X,66,giro)}</g></g>`};
// Cartel grande con la potencia
export const cartel=(n,o)=>o>0?`<g opacity="${o}"><rect x="542" y="110" width="196" height="170" rx="20" fill="#1F4FA3" ${trazo(D,6)}/>${raya('M560 128H640','#fff',6,.4)}${txt(640,252,n,140,'middle','#fff')}${letrero(640,334,'Potencia '+n)}</g>`:'';
