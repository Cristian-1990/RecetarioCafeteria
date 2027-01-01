// La taza y el plato amarillos, la jarra de acero y los dibujos de la crema: lo que comparten las bebidas calientes.
import { lin, tramo, mez, rep } from './comun.js';
import { D, G, o } from './tostada-pintada.js';
import { raya, forma, sombra, suelto } from './bebida-pintada.js';

const LUZ='#FFE98C', AMARILLO='#F7C51E', HONDO='#D08E08', LECHE='#FFFBEF';
const DEGRADADO=`<defs><linearGradient id="tz-loza"><stop offset="0" stop-color="${LUZ}"/><stop offset=".35" stop-color="${AMARILLO}"/><stop offset="1" stop-color="${HONDO}"/></linearGradient>
<linearGradient id="tz-dentro" x2="0" y2="1"><stop offset="0" stop-color="#E2A41A"/><stop offset="1" stop-color="#FFE27A"/></linearGradient>
<radialGradient id="tz-plato" cx=".42" cy=".32" r=".75"><stop offset="0" stop-color="#FFEC9C"/><stop offset=".55" stop-color="${AMARILLO}"/><stop offset="1" stop-color="${HONDO}"/></radialGradient></defs>`;
const LOZA='url(#tz-loza)', DENTRO='url(#tz-dentro)', PLATO='url(#tz-plato)';

/* ================= Taza cortada, para ver lo que pasa dentro ================= */
// Con el centro en y=346: borde en 246, fondo por dentro en 424 y base en 450
export const BORDE=246, FONDO=424;
const FUERA='M-172 -100 H172 C172 0 150 76 84 90 V104 H-84 V90 C-150 76 -172 0 -172 -100Z';
const HUECO='M-157 -100 H157 C156 -4 134 78 76 78 H-76 C-134 78 -156 -4 -157 -100Z';
const ASA='M160 -66 C236 -74 232 46 138 36';
// subir: cuánto se levanta de la mesa (sobre la báscula)
export const tazaCorte=(cx,nivel,col,dentro='',subir=0)=>`${DEGRADADO}<g transform="translate(0 ${-subir})">${subir?'':sombra(cx,449,130,10)}<g transform="translate(${cx} 346)">${raya(ASA,D,35)}${raya(ASA,AMARILLO,25)}${raya('M164 -72C214 -76 218 -30 204 0',LUZ,6)}${forma(FUERA,LOZA,5.5)}<path d="${HUECO}" fill="#FFF6D0" ${o('#A86F08',3.5)}/></g>
  <clipPath id="tz-hueco"><path transform="translate(${cx} 346)" d="${HUECO}"/></clipPath><g clip-path="url(#tz-hueco)">${nivel==null?'':`<rect x="${cx-180}" y="${nivel}" width="360" height="240" fill="${col}"/>`}${dentro}</g>${raya(`M${cx-165} 262Q${cx-162} 350 ${cx-126} 400`,'#fff',5,.75)}</g>`;

/* ================= Taza vista desde arriba ================= */
// Tulipa de 5, en un círculo de radio 100: cuatro capas de abajo arriba y un corazón. k de 0 a 1: cuánto lleva dibujado
export const CAPAS=[[64,66],[39,62],[14,55],[-11,46],[-46,33]];        // [altura, ancho]
const capa=w=>`M${-w} -15C${-w*.95} 14 ${-w*.4} 20 0 27C${w*.4} 20 ${w*.95} 14 ${w} -15C${w*.7} 1 ${w*.3} 4 0 11C${-w*.3} 4 ${-w*.7} 1 ${-w} -15Z`;
const CORAZON='M0 32C-15 18 -35 6 -35 -12C-35 -32 -9 -34 0 -17C9 -34 35 -32 35 -12C35 6 15 18 0 32Z';
export const tulipa=k=>k<=0?'':`<g fill="${LECHE}" ${o(LECHE,5)}>${CAPAS.map(([y,w],i)=>{const q=tramo(k,i*.19,i*.19+.17);return q<=0?'':`<path d="${i<4?capa(w):CORAZON}" transform="translate(0 ${y}) scale(${q})"/>`}).join('')}</g>`;
// Corazón grande: crece en el sitio y acaba en punta
export const corazon=k=>k<=0?'':`<path d="${CORAZON}" fill="${LECHE}" transform="translate(0 ${mez(10,4,k)}) scale(${(2.05*tramo(k,0,.75)).toFixed(3)} ${(mez(1.6,2.1,tramo(k,.7,1))*tramo(k,0,.7)).toFixed(3)})"/>`;
// Roseta: hojas finas de abajo arriba [altura, ancho], un corazón pequeño y el tallo que las cruza
export const HOJAS=[[66,26],[51,42],[36,53],[21,58],[6,57],[-9,51],[-24,42],[-39,30]];
const hoja=w=>`M${-w} -13C${-w*.9} 4 ${-w*.4} 9 0 15C${w*.4} 9 ${w*.9} 4 ${w} -13C${w*.72} -4 ${w*.3} 0 0 5C${-w*.3} 0 ${-w*.72} -4 ${-w} -13Z`;
export const roseta=k=>k<=0?'':`<g fill="${LECHE}" ${o(LECHE,3)}>${HOJAS.map(([y,w],i)=>{const q=tramo(k,i*.095,i*.095+.11);return q<=0?'':`<path d="${hoja(w)}" transform="translate(0 ${y}) scale(${q})"/>`}).join('')}${k>.76?`<path d="${CORAZON}" transform="translate(0 -65) scale(${.62*tramo(k,.76,.86)})"/>`:''}${k>.86?`<path d="M0 -50V${mez(-50,86,lin(k,.86,.99))}" fill="none" ${o(LECHE,5)}/>`:''}</g>`;
// Cisne mirando a la izquierda: primero el ala, después el cuerpo, el cuello y la cabeza
const PLUMA='M0 0C-17 -30 -15 -76 7 -104C22 -72 20 -28 0 0Z';
export const RUTA_CISNE=[[0,16,14],[.5,69,2],[.6,9,55],[.66,-24,39],[.76,-46,-2],[.84,-24,-33],[.9,-32,-59],[1,-63,-40]];
export const cisne=k=>k<=0?'':`<g transform="translate(9 5) scale(.86)" fill="${LECHE}">${rep(6,i=>{const q=tramo(k,i*.075,.16+i*.075);return q<=0?'':`<path d="${PLUMA}" transform="translate(${-16+i*5} ${48-i*1.5}) rotate(${-14+i*19}) scale(${(.72+.28*q)*q*(1.02-i*.055)})"/>`})}
  <path d="M-46 34C-40 78 30 84 74 34C46 44 4 30 -22 30C-32 26 -44 24 -46 34Z" transform="translate(0 ${mez(12,0,tramo(k,.52,.62))})" opacity="${tramo(k,.5,.62)}"/>
  ${k>.62?`<path d="M-34 42C-82 14 -66 -18 -44 -34C-24 -50 -30 -76 -50 -74" fill="none" ${o(LECHE,13)} pathLength="1" stroke-dasharray="${lin(k,.62,.9)} 2"/>`:''}
  <path d="M-42 -85C-58 -88 -66 -78 -68 -68C-78 -62 -84 -56 -86 -50C-76 -52 -66 -54 -56 -60C-42 -62 -36 -78 -42 -85Z" opacity="${tramo(k,.88,.97)}"/></g>`;
// r: radio del borde. cafe: color de la bebida. dentro: lo que se dibuja encima, en un círculo de radio 100
export const tazaArriba=(x,y,r,cafe,dentro='',lleno=1)=>`${DEGRADADO}<g transform="translate(${x} ${y}) scale(${r/118})"><ellipse cx="6" cy="10" rx="120" ry="120" fill="#2A1206" opacity=".35"/><g transform="rotate(24)">${raya('M112 0H158',D,34)}${raya('M112 0H158',AMARILLO,25)}${raya('M118 -6H156',LUZ,5)}</g>
  <circle r="118" fill="${PLATO}" ${o(D,4)}/><circle r="106" fill="${DENTRO}" ${o('#A86F08',2.5)}/><circle r="${mez(80,101,lleno)}" fill="${cafe}"/>${dentro}<path d="M-92 -58A110 110 0 0 1 -38 -104" fill="none" ${o('#fff',5)} opacity=".8"/></g>`;

/* ================= Taza servida, de frente y un poco desde arriba ================= */
// Con la base en y=0 y el centro en x=0. dentro: lo que se ve en la bebida (círculo de radio 100); canto: lo del borde. cae: cuánto le falta a la taza para apoyarse en el plato
export const servida=(cafe,cae=0,op=1,dentro='',canto='')=>`${DEGRADADO}<ellipse cx="6" cy="2" rx="212" ry="48" fill="#2A1206" opacity=".36"/>
  <path d="M-206 -28C-196 4 -110 18 0 18S196 4 206 -28Z" fill="${HONDO}" ${o(D,4.5)}/><ellipse cy="-30" rx="206" ry="48" fill="${PLATO}" ${o(D,4.5)}/><ellipse cy="-28" rx="122" ry="26" fill="none" ${o('#B87A08',4)} opacity=".65"/>${raya('M-180 -40Q-150 -64 -84 -71','#fff',5,.75)}
  ${op<=0?'':`<g opacity="${op}" transform="translate(0 ${-cae})"><ellipse cy="${-24+cae*.9}" rx="92" ry="17" fill="#2A1206" opacity="${.34-cae*.001}"/>${raya('M122 -150C204 -166 196 -58 98 -66',D,31)}${raya('M122 -150C204 -166 196 -58 98 -66',AMARILLO,21)}${raya('M132 -155C170 -160 180 -132 172 -112',LUZ,5)}
  ${forma('M-140 -182C-140 -104 -112 -50 -62 -38V-26Q0 -14 62 -26V-38C112 -50 140 -104 140 -182Z',LOZA,5)}${raya('M-118 -116Q-106 -74 -76 -56','#fff',8,.7)}
  <ellipse cy="-182" rx="140" ry="76" fill="${PLATO}" ${o(D,5)}/><ellipse cy="-181" rx="127" ry="66" fill="${DENTRO}" ${o('#A86F08',2.5)}/><ellipse cy="-178" rx="121" ry="61" fill="${cafe}"/><g transform="translate(4 -180) scale(1.05 .6)">${dentro}</g>${canto?`<g transform="translate(0 -182) scale(1.13 .6)">${canto}</g>`:''}${raya('M-112 -214Q-82 -240 -40 -248','#fff',5,.8)}</g>`}`;

/* ================= Jarra de acero ================= */
// Centro en 0,0; el pico a la izquierda
const PICO=[-70,-86];
const JARRA='M-70 -88Q-50 -78 -47 -58Q-66 -10 -67 42Q-67 74 -50 74H50Q67 74 67 42Q66 -10 51 -58L53 -82Q0 -70 -70 -88Z', ASA_JARRA='M52 -54Q116 -60 112 -2Q106 48 66 40';
const JARRA_DENTRO='M-50 -72Q-40 -64 -38 -52Q-57 -8 -58 40Q-58 65 -45 65H45Q58 65 58 40Q57 -8 42 -52V-69Q0 -62 -50 -72Z';
const jarraBase=`${raya(ASA_JARRA,D,19)}${raya(ASA_JARRA,'#C3CBCF',10)}${raya('M62 -52Q102 -52 104 -10','#fff',3,.8)}${forma(JARRA,G('molde'),4)}`;
const JARRA_ACERO=`${jarraBase}${raya('M-42 -34Q-54 4 -54 46','#fff',7,.8)}${raya('M34 -44Q50 4 50 44','#7F8B91',4,.5)}`;
// Cortada, para ver la leche. nivel va en las coordenadas de la jarra, de 65 (vacía) a -70
export const jarraCorte=(x,y,e,nivel,dentro='',col='#FFF3D6')=>`<g transform="translate(${x} ${y}) scale(${e})">${jarraBase}<path d="${JARRA_DENTRO}" fill="#F6FAFB" ${o('#7F8B91',2.5)}/><clipPath id="tz-jarra"><path d="${JARRA_DENTRO}"/></clipPath><g clip-path="url(#tz-jarra)">${nivel<65?`<rect x="-80" y="${nivel}" width="160" height="160" fill="${col}"/>`:''}${dentro}</g></g>`;
// Inclinada, con el pico siempre en x, y
export const jarraVierte=(x,y,ang,e,op=1)=>{const r=-ang*Math.PI/180,[a,b]=PICO.map(v=>v*e);
  return op<=0?'':`<g opacity="${op}" transform="translate(${x-a*Math.cos(r)+b*Math.sin(r)} ${y-a*Math.sin(r)-b*Math.cos(r)}) rotate(${-ang}) scale(${e})">${JARRA_ACERO}</g>`};

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
export const TAZA=suelto(`${DEGRADADO}<g transform="translate(-10 58) scale(.34)">${raya('M122 -150C204 -166 196 -58 98 -66',D,36)}${raya('M122 -150C204 -166 196 -58 98 -66',AMARILLO,20)}${forma('M-140 -222C-140 -104 -112 -40 -62 -28V-10Q0 2 62 -10V-28C112 -40 140 -104 140 -222Z',LOZA,8)}<ellipse cy="-222" rx="140" ry="50" fill="${DENTRO}" ${o(D,8)}/>${raya('M-112 -130Q-100 -84 -72 -62','#fff',12,.75)}</g>`);
export const PLATILLO=suelto(`${DEGRADADO}<path d="M-58 22C-52 40 -30 46 0 46S52 40 58 22Z" fill="${HONDO}" ${o(D,3)}/><ellipse cy="20" rx="58" ry="21" fill="${PLATO}" ${o(D,3)}/><ellipse cy="21" rx="32" ry="10" fill="none" ${o('#B87A08',2.5)} opacity=".7"/>${raya('M-46 12Q-36 4 -16 2','#fff',4,.8)}`);
export const JARRA_ICONO=suelto(`<g transform="translate(-13 7) scale(.62)">${JARRA_ACERO}</g>`);
