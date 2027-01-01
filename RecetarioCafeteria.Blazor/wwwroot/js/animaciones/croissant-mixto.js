import { lin } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { columna, listo } from './tostada-pintada.js';
import { RELLENO, abrirCon, servirRelleno, lonchas, york, queso, pliegues, picos } from './relleno-pintado.js';
import { CROISSANT, ABRIR, deLado, abiertos, alTostador } from './croissant-pintado.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 croissant:CROISSANT,
 york:A.york,
 queso:T.queso,
 patatas:RELLENO.patatas,
 sierra:RELLENO.sierra,
 salamandra:RELLENO.tostador,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 tenedor:RELLENO.tenedor,
 cuchilloMesa:RELLENO.cuchilloMesa
};

/* ================= Los pasos ================= */
// Las 2 lonchas de york siguen la curva del croissant y la de queso va encima
const YORK=`<g transform="scale(.76 .9)">${york}</g>`, jamon=n=>lonchas(YORK,n,[[-52,-8,-38],[52,-8,38]]);
const loncha=q=>`<g transform="scale(.74 .62)">${queso(q)}</g>`;
const poner=t=>{const k=lin(t,.08,.78)*3;return `${abiertos(jamon(k)+lonchas(loncha(0),k-2,[[0,-24,0]]))}${columna(IC,[['york','2 lonchas',.02],['queso','1 loncha',.5]],t)}${listo(lin(t,.87,.95))}`};
const calentar=alTostador(IC.queso,'Un poco',(q,i)=>i?'':`${jamon(2)}<g transform="translate(0 -24)">${loncha(q)}</g>`,()=>1);
export const ASOMA=`<g transform="translate(0 4) scale(1.12 .95)">${pliegues(-42,'york','#8A3436','#FFE9E4')}${picos(-49)}</g>`;

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrirCon(deLado),...ABRIR},
 tostar:{f:alTostador(IC.croissant,'Abierto'),seg:4,quieto:.95,a:'Las dos mitades del croissant se tuestan en la salamandra.'},
 poner:{f:poner,seg:5,quieto:.99,a:'Caen dos lonchas de jamón york y una de queso sobre la base del croissant.'},
 calentar:{f:calentar,seg:4,quieto:.95,a:'El croissant vuelve un poco a la salamandra para que se caliente y el queso se ablande.'},
 servir:{f:servirRelleno(ASOMA,{pan:deLado,conTenedor:true}),seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico con el croissant encima, que se cierra con su tapa. A un lado van las patatas fritas de bolsa y al otro una servilleta con tenedor y cuchillo.'}
};
