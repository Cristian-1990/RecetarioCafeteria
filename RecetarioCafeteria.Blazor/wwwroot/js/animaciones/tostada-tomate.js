import { lin, mez, rep, txt } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { DEGRADADOS, D, G, o, etiqueta, listo, tarroSal } from './tostada-pintada.js';
import { RELLENO, ABRIR, abrir, tostarPan, mitad, enBandeja, servirRelleno } from './relleno-pintado.js';

/* ================= Lo que acompaña al pan ================= */
// Bol pequeño de loza con el tomate rallado
const bolTomate=`<ellipse cx="3" cy="40" rx="48" ry="9" fill="#1E0C04" opacity=".35"/><path d="M-56 -12C-54 20 -32 38 0 38C32 38 54 20 56 -12Z" fill="${G('loza')}" ${o(D,3.5)}/><ellipse cy="-12" rx="56" ry="20" fill="#fff" ${o(D,3.5)}/><ellipse cy="-11" rx="46" ry="14.5" fill="${G('tomate')}" ${o('#8A2012',2.5)}/><path d="M-32 -13Q-16 -22 0 -14T32 -15M-22 -5Q-4 -12 14 -4" fill="none" ${o('#FF9A7C',3)} opacity=".8"/>${rep(9,i=>`<ellipse transform="translate(${((i*37)%66)-33} ${((i*5)%13)-17}) rotate(${i*50})" rx="2.8" ry="1.7" fill="#FFE3A8"/>`)}<path d="M-44 4Q-38 20 -24 28" fill="none" ${o('#fff',4)} opacity=".9"/>`;
// Monodosis de aceite: tarrina transparente con su tapa de papel
const aceite=`<ellipse cx="3" cy="31" rx="46" ry="8" fill="#1E0C04" opacity=".32"/><path d="M-50 2L-38 30H38L50 2Z" fill="#E3B521" ${o(D,3.5)}/><path d="M-38 10L-30 24" fill="none" ${o('#FFF0A0',5)}/><path d="M-58 0L-40 -34H40L58 0Z" fill="#7C9A3A" ${o(D,3.5)}/><path d="M-43 -5L-34 -24H34L43 -5Z" fill="#FFFDF2" ${o(D,2.5)}/>${txt(0,-9,'aceite',16,'middle','#111')}`;
// Monodosis de sal: un sobre de papel
const sobre=`<path d="M-44 -22H46V32H-44Z" fill="#1E0C04" opacity=".3"/><path d="M-48 -28H42V26H-48Z" fill="#FFFDF8" ${o(D,3.5)}/><path d="M-36 -27V25M30 -27V25" ${o('#B9AFA2',2.5)} stroke-dasharray="4 5"/>${txt(-3,8,'sal',26,'middle','#1F4F86')}`;
const suelta=(d,e=.94)=>`${DEGRADADOS}<g transform="translate(0 4) scale(${e})">${d}</g>`;

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 mollete:RELLENO.mollete,
 tomate:A.tomateRallado,
 aceite:suelta(aceite),
 sal:suelta(sobre,1.1),
 himalaya:A.salHimalaya,
 sierra:RELLENO.sierra,
 tostador:RELLENO.tostador,
 bol:suelta(bolTomate),
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 cuchilloMesa:RELLENO.cuchilloMesa
};

/* ================= Los pasos ================= */
// Cae lo que va al lado, uno detrás de otro: [dibujo, x, y, tamaño]
const LADO=[[bolTomate,8,-48,1.02],[aceite,-36,16,.76],[sobre,42,8,.7],[tarroSal,10,54,.72]];
export const acompanar=k=>LADO.map(([d,x,y,e],i)=>{const u=lin(k,i*.2,i*.2+.4);return u>0?`<g opacity="${Math.min(1,u*3)}" transform="translate(${x} ${mez(y-220,y,u*u)}) scale(${e})">${d}</g>`:''}).join('');
// De cerca, con su nombre, para preparar lo que va en la bandeja
const CERCA=[[bolTomate,'Tomate',230,126,2],[aceite,'Aceite',560,126,1.75],[sobre,'Sal',230,364,1.6],[tarroSal,'Sal rosa',560,364,1.8]];
const preparar=t=>`${DEGRADADOS}${CERCA.map(([d,l,x,y,e],i)=>{const u=lin(t,.05+i*.19,.2+i*.19);return u>0?`<g opacity="${Math.min(1,u*3)}" transform="translate(${x} ${mez(y-110,y,u*u)}) scale(${e})">${d}</g>${etiqueta(x,y+108,l,lin(u,.7,1))}`:''}).join('')}${listo(lin(t,.88,.94))}`;
// El mollete se sirve abierto: las dos mitades tumbadas, con la miga tostada hacia arriba. La segunda cae después
const tumbada=(x,y)=>`<g transform="translate(${x} ${y}) matrix(1 0 -.18 .58 0 0) scale(.78)">${mitad('',1)}</g>`;
export const abierto=(dentro,sube,giro,cae)=>tumbada(10,-92)+(cae>0?`<g opacity="${cae}">${tumbada(-6,-22-sube)}</g>`:'');

// La bandeja ya servida: es la portada
export const portada=()=>`${DEGRADADOS}${enBandeja('',{pan:abierto,junto:acompanar})}`;

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,...ABRIR},
 tostar:{f:tostarPan,seg:4,quieto:.95,a:'Las dos mitades del mollete se tuestan en el tostador hasta que están doradas.'},
 preparar:{f:preparar,seg:6,quieto:.97,a:'Se preparan un bol pequeño de tomate rallado, una monodosis de aceite, otra de sal y un tarro pequeño de sal del Himalaya.'},
 servir:{f:servirRelleno('',{pan:abierto,junto:acompanar}),seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico con las dos mitades del mollete encima, abiertas y tostadas. A un lado van el tomate, el aceite, la sal y la sal del Himalaya, y al otro una servilleta y un cuchillo.'}
};
