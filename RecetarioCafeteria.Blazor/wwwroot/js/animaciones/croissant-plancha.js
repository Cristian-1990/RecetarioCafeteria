import { lin, mez, K, st, pieza, txt } from './comun.js';
import { tostarCon } from './tostada.js';
import { SERVICIO } from './bandeja.js';
import { RELLENO, servirRelleno } from './relleno.js';
import { CROISSANT, LUNA, mitad, abrirCon } from './croissant.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
// Tarrinas individuales: planas y rectangulares, con su tapa de papel
const tarrinaPlana=(col,osc,dib)=>`<path d="M-54 8 L-44 30 H44 L54 8Z" fill="#fff" ${st}/><path d="M-60 2 L-42 -34 H42 L60 2Z" fill="${col}" ${st}/><path d="M-60 2 H60 V11 H-60Z" fill="${osc}" ${st}/>${dib}`;
const mantequilla=tarrinaPlana('#F9E08A','#E8CE7A',`<path d="M-44 -4 L-37 -21 H37 L44 -4Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>${txt(0,-7,'mantequilla',12.5,'middle')}`);
const mermelada=tarrinaPlana('#F39A3B','#D97A1E',`<path d="M-44 -3 L-34 -28 H34 L44 -3Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M0 -24 C14 -27 19 -7 0 -5 C-19 -7 -14 -27 0 -24Z" fill="#F7A94F" stroke="${K}" stroke-width="3"/><path d="M0 -24 Q-5 -15 0 -6" fill="none" stroke="#C8621C" stroke-width="2.5"/><path d="M1 -24 Q8 -32 16 -28 Q11 -21 1 -24Z" fill="#5FAE45" stroke="${K}" stroke-width="2.5"/>`);
const IC={
 croissant:CROISSANT,
 mantequilla:`<g transform="scale(.9)">${mantequilla}</g>`,
 mermelada:`<g transform="scale(.9)">${mermelada}</g>`,
 sierra:RELLENO.sierra,
 salamandra:RELLENO.tostador,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 tenedor:SERVICIO.tenedor,
 cuchilloMesa:RELLENO.cuchilloMesa
};
const ic=pieza(IC);

/* ================= Los pasos ================= */
// Las dos mitades se doran en la salamandra, con el calor por arriba
const dorar=tostarCon((i,c,b,q)=>`<g transform="scale(1 .85)">${mitad('',q)}</g>`,()=>ic('croissant',664,196,1.4)+txt(664,308,'Doradito',36,'middle'));
// A un lado del mantel van la mantequilla y la mermelada
export const untables=k=>[[mantequilla,38,2,.83,0],[mermelada,16,-54,.83,.4]].reverse().map(([d,x,y,e,i])=>{const u=lin(k,i,i+.6);return u>0?`<g transform="translate(${x} ${mez(y-250,y,u*u)}) scale(${e})">${d}</g>`:''}).join('');
// El croissant se sirve abierto: las dos mitades tumbadas, con la miga dorada hacia arriba. La segunda cae después
const tumbada=(x,y)=>`<g transform="translate(${x} ${y}) matrix(1 0 -.18 .62 0 0) scale(.82)">${[`fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"`,'fill="#C9822F"'].map(e=>[24,18,12,6].map(d=>`<path transform="translate(0 ${d})" d="${LUNA}" ${e}/>`).join('')).join('')}${mitad('',1)}</g>`;
export const abierto=(dentro,sube,giro,cae)=>tumbada(10,-58)+(cae>0?`<g opacity="${cae}">${tumbada(-6,-4-sube)}</g>`:'');
const servir=servirRelleno('',abierto,untables,true);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrirCon(),seg:4,quieto:.96,a:'Un cuchillo de sierra corta el croissant por la mitad y se levanta la tapa.'},
 dorar:{f:dorar,seg:4,quieto:.95,a:'Las dos mitades del croissant se doran en la salamandra, con el calor por arriba.'},
 servir:{f:servir,seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico con las dos mitades del croissant encima, abiertas y con la miga dorada hacia arriba. A un lado van una tarrina de mantequilla y otra de mermelada de melocotón, y al otro una servilleta con tenedor y cuchillo.'}
};
