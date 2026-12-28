import { K, st, pieza } from './comun.js';
import { TARTA } from './bizcocho.js';
import { RELLENO, QUESO_CREMA, abrir, tostar, untarBase, poner, servirRelleno, quesoCrema, sal, lonchas, fiambre, asoma } from './relleno.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const pavo=fiambre('#F8E0CC','#CF9A68','#FFF3E6');
const IC={
 mollete:RELLENO.mollete,
 crema:`<path d="M-50 -14 L-42 40 Q0 54 42 40 L50 -14Z" fill="#7FB2DC" ${st}/><ellipse cy="-16" rx="50" ry="17" fill="#fff" ${st}/><ellipse cy="-15" rx="40" ry="11" fill="#FFFDF5"/><path d="M-24 -16 Q-8 -24 4 -16 T28 -17" fill="none" stroke="#D9CEAE" stroke-width="4" stroke-linecap="round"/><path d="M-32 4 L32 4 L28 32 Q0 40 -28 32Z" fill="#fff" ${st}/><text y="26" font-size="19" text-anchor="middle" fill="${K}">queso</text>`,
 sal:RELLENO.sal,
 pavo:`<g transform="translate(-2 -21) rotate(-10) scale(.52)">${pavo}</g><g transform="translate(2 21) rotate(-10) scale(.52)">${pavo}</g>`,
 aceite:TARTA.aceite,
 patatas:RELLENO.patatas,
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
const untar=untarBase(quesoCrema,ic,'crema','Queso','cuchillo');
const rellenar=poner(quesoCrema(1)+sal(1),k=>lonchas(pavo,k*2),ic,[['pavo','2 lonchas',.02]]);
export const ASOMA=asoma(QUESO_CREMA[0],'#F3CFAF','#FFF3E6');
const servir=servirRelleno(ASOMA);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:4,quieto:.96,a:'Un cuchillo de sierra corta el mollete por la mitad y se levanta la tapa.'},
 tostar:{f:tostar,seg:7.5,quieto:.99,a:'Las dos mitades del mollete se tuestan en el tostador y después cae un chorro de aceite en las dos caras interiores.'},
 untar:{f:untar,seg:5,quieto:.98,a:'Un cuchillo de punta redonda extiende el queso de untar en la base del mollete y cae un toque de sal.'},
 poner:{f:rellenar,seg:4,quieto:.99,a:'Caen dos lonchas de pavo sobre el queso.'},
 servir:{f:servir,seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico en el centro, con el mollete encima, que se cierra con su tapa. A un lado van las patatas fritas de bolsa y al otro una servilleta y un cuchillo.'}
};
