import { K, st, pieza } from './comun.js';
import { TARTA } from './bizcocho.js';
import { RELLENO, QUESO_CREMA, abrir, tostar, untarBase, poner, servirRelleno, quesoCrema, sal, lonchas, asoma } from './relleno.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
// Loncha de salmón ahumado, con sus vetas claras
const salmon=`<path d="M-104 -4 C-100 -28 -72 -34 -40 -28 C-14 -38 20 -34 44 -29 C74 -32 100 -18 104 2 C104 20 82 30 56 24 C30 34 4 26 -18 31 C-48 36 -74 28 -92 18 C-104 12 -106 4 -104 -4Z" fill="#F4814F" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-78 -20 Q-64 0 -80 14 M-50 -24 Q-32 2 -50 26 M-18 -28 Q2 0 -16 26 M16 -27 Q36 0 18 24 M48 -24 Q66 -2 52 20 M78 -20 Q90 -4 80 14" fill="none" stroke="#FFD0B0" stroke-width="5" stroke-linecap="round"/>`;
const SITIOS=[[-4,-56,-4],[4,0,3],[-2,54,-2]];
const IC={
 mollete:RELLENO.mollete,
 crema:`<path d="M-50 -14 L-42 40 Q0 54 42 40 L50 -14Z" fill="#7FB2DC" ${st}/><ellipse cy="-16" rx="50" ry="17" fill="#fff" ${st}/><ellipse cy="-15" rx="40" ry="11" fill="#FFFDF5"/><path d="M-24 -16 Q-8 -24 4 -16 T28 -17" fill="none" stroke="#D9CEAE" stroke-width="4" stroke-linecap="round"/><path d="M-32 4 L32 4 L28 32 Q0 40 -28 32Z" fill="#fff" ${st}/><text y="26" font-size="19" text-anchor="middle" fill="${K}">queso</text>`,
 sal:RELLENO.sal,
 salmon:`<path d="M-54 -38 H54 V42 H-54Z" fill="#DCE9F0" ${st}/><path d="M-44 -28 H44 V32 H-44Z" fill="#F3F9FC" stroke="#9DB8C6" stroke-width="3"/><g transform="translate(0 -11) rotate(-4) scale(.39)">${salmon}</g><g transform="translate(0 15) rotate(-4) scale(.39)">${salmon}</g><path d="M-54 -38 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l6 -5 l6 5" fill="none" ${st}/><path d="M-36 -22 L-24 -14" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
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
const rellenar=poner(quesoCrema(1)+sal(1),k=>lonchas(salmon,k*3,SITIOS),ic,[['salmon','1 paquete',.02]]);
export const ASOMA=asoma(QUESO_CREMA[0],'#F4814F','#FFD0B0');
const servir=servirRelleno(ASOMA);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:4,quieto:.96,a:'Un cuchillo de sierra corta el mollete por la mitad y se levanta la tapa.'},
 tostar:{f:tostar,seg:7.5,quieto:.99,a:'Las dos mitades del mollete se tuestan en el tostador y después cae un chorro de aceite en las dos caras interiores.'},
 untar:{f:untar,seg:5,quieto:.98,a:'Un cuchillo de punta redonda extiende el queso de untar en la base del mollete y cae un toque de sal.'},
 poner:{f:rellenar,seg:4,quieto:.99,a:'Caen las lonchas de un paquete de salmón ahumado sobre el queso.'},
 servir:{f:servir,seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico en el centro, con el mollete encima, que se cierra con su tapa. A un lado van las patatas fritas de bolsa y al otro una servilleta y un cuchillo.'}
};
