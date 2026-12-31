import { lin, mez, txt } from './comun.js';
import { DEGRADADOS, D, G, o } from './tostada-pintada.js';
import { RELLENO, abrirCon, servirRelleno } from './relleno-pintado.js';
import { CROISSANT, ABRIR, deLado, mitad, alTostador } from './croissant-pintado.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
// Tarrinas individuales: planas y rectangulares, con su tapa de papel
const tarrinaPlana=(col,osc,dib)=>`<ellipse cx="3" cy="31" rx="50" ry="8" fill="#2A1206" opacity=".32"/><path d="M-54 8L-44 30H44L54 8Z" fill="${G('blanco')}" ${o(D,3.5)}/><path d="M-60 2L-42 -34H42L60 2Z" fill="${G(col)}" ${o(D,3.5)}/><path d="M-60 2H60V11H-60Z" fill="${osc}" ${o(D,3.5)}/>${dib}<path d="M-40 -29H8" fill="none" ${o('#fff',3)} opacity=".8"/>`;
const mantequilla=tarrinaPlana('mantequilla','#E0B238',`<path d="M-45 -4L-38 -22H38L45 -4Z" fill="#FFFDF2" ${o(D,2.5)}/>${txt(0,-9,'mantequilla',11,'middle','#111')}`);
const mermelada=tarrinaPlana('mermelada','#C96A18',`<path d="M-44 -3L-35 -25H35L44 -3Z" fill="#FFFDF2" ${o(D,2.5)}/><path d="M0 -23C14 -26 19 -6 0 -4C-19 -6 -14 -26 0 -23Z" fill="${G('mermelada')}" ${o(D,2.5)}/><path d="M0 -22Q-5 -14 0 -6" fill="none" ${o('#B0500E',2)}/><path d="M1 -23Q8 -32 16 -28Q11 -20 1 -23Z" fill="${G('rucula')}" ${o('#1F4716',2)}/>`);
const suelta=d=>`${DEGRADADOS}<g transform="translate(0 2) scale(.94)">${d}</g>`;
const IC={
 croissant:CROISSANT,
 mantequilla:suelta(mantequilla),
 mermelada:suelta(mermelada),
 sierra:RELLENO.sierra,
 salamandra:RELLENO.tostador,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 tenedor:RELLENO.tenedor,
 cuchilloMesa:RELLENO.cuchilloMesa
};

/* ================= Los pasos ================= */
// A un lado del mantel van la mantequilla y la mermelada
export const untables=k=>[[mermelada,16,-50,.4],[mantequilla,2,8,0]].map(([d,x,y,i])=>{const u=lin(k,i,i+.6);return u>0?`<g transform="translate(${x} ${mez(y-250,y,u*u)}) scale(.94)">${d}</g>`:''}).join('');
// El croissant se sirve abierto: las dos mitades tumbadas, con la miga dorada hacia arriba. La segunda cae después
const tumbada=(x,y)=>`<g transform="translate(${x} ${y}) matrix(1 0 -.18 .62 0 0) scale(.82)">${mitad('',1,24)}</g>`;
export const abierto=(dentro,sube,giro,cae)=>tumbada(10,-58)+(cae>0?`<g opacity="${cae}">${tumbada(-6,-4-sube)}</g>`:'');

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrirCon(deLado),...ABRIR},
 dorar:{f:alTostador(IC.croissant,'Doradito'),seg:4,quieto:.95,a:'Las dos mitades del croissant se doran en la salamandra, con el calor por arriba.'},
 servir:{f:servirRelleno('',{pan:abierto,junto:untables,conTenedor:true}),seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico con las dos mitades del croissant encima, abiertas y con la miga dorada hacia arriba. A un lado van una tarrina de mantequilla y otra de mermelada de melocotón, y al otro una servilleta con tenedor y cuchillo.'}
};
