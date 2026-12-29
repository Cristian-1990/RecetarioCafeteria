import { K, st, pieza } from './comun.js';
import { TARTA } from './bizcocho.js';
import { RELLENO, TOMATE, abrir, tostar, untarBase, poner, servirRelleno, tomate, sal, lonchas, asoma } from './relleno.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
// Loncha fina de jamón vista desde arriba: alargada, con el tocino en un borde y vetas finas. Mide unos 210 x 70
const loncha=`<path d="M-104 -6 C-98 -30 -70 -36 -44 -30 C-20 -40 14 -38 36 -31 C62 -38 92 -28 104 -8 C108 8 96 20 80 20 C62 34 40 26 22 32 C-2 38 -20 26 -42 32 C-64 36 -76 24 -90 20 C-102 16 -108 6 -104 -6Z" fill="#A9332F" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-98 -10 C-90 -27 -68 -31 -44 -25 C-20 -35 14 -33 36 -26 C62 -33 88 -24 98 -10 C78 -22 60 -20 38 -14 C14 -22 -16 -22 -42 -13 C-64 -20 -84 -18 -98 -10Z" fill="#F8E4D2"/><path d="M-84 4 Q-64 -4 -46 4 M-30 -2 Q-10 -9 10 0 M28 4 Q50 -6 74 4 M-60 18 Q-40 10 -22 18 M0 16 Q20 8 42 16" fill="none" stroke="#E9A296" stroke-width="3" stroke-linecap="round"/><path d="M-70 10 Q-54 6 -40 12 M14 24 Q28 20 40 22 M50 12 Q64 8 78 12" fill="none" stroke="#7F1F20" stroke-width="3" stroke-linecap="round"/>`;
const IC={
 mollete:RELLENO.mollete,
 tomate:`<path d="M-52 -4 H52 C50 32 28 46 0 46 C-28 46 -50 32 -52 -4Z" fill="#fff" ${st}/><ellipse cy="-6" rx="52" ry="20" fill="#DB4630" ${st}/><path d="M-32 -8 Q-16 -16 0 -9 T30 -10 M-22 3 Q-4 -4 18 3" fill="none" stroke="#F58A6A" stroke-width="4" stroke-linecap="round"/><path d="M-12 -2h.1M8 -14h.1M26 -2h.1M-30 0h.1" stroke="#FFE3A8" stroke-width="5" stroke-linecap="round"/>`,
 sal:RELLENO.sal,
 jamon:`<g transform="translate(-2 -21) rotate(-10) scale(.52)">${loncha}</g><g transform="translate(2 21) rotate(-10) scale(.52)">${loncha}</g>`,
 aceite:TARTA.aceite,
 patatas:RELLENO.patatas,
 cuchara:RELLENO.cuchara,
 sierra:RELLENO.sierra,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 cuchilloMesa:RELLENO.cuchilloMesa,
 tostador:RELLENO.tostador
};
const ic=pieza(IC);

/* ================= Los pasos ================= */
const echarTomate=untarBase(tomate,ic,'tomate','Tomate','cuchara');
const rellenar=poner(tomate(1)+sal(1),k=>lonchas(loncha,k*2),ic,[['jamon','2 lonchas',.02]]);
export const ASOMA=asoma(TOMATE[0],'#A9332F','#F6D9C8');
const servir=servirRelleno(ASOMA);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:4,quieto:.96,a:'Un cuchillo de sierra corta el mollete por la mitad y se levanta la tapa.'},
 tostar:{f:tostar,seg:7.5,quieto:.99,a:'Las dos mitades del mollete se tuestan en el tostador y después cae un chorro de aceite en las dos caras interiores.'},
 tomate:{f:echarTomate,seg:5,quieto:.98,a:'Una cuchara extiende el tomate en la base del mollete y cae un toque de sal.'},
 poner:{f:rellenar,seg:4,quieto:.99,a:'Caen dos lonchas de jamón sobre el tomate.'},
 servir:{f:servir,seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico en el centro, con el mollete encima, que se cierra con su tapa. A un lado van las patatas fritas de bolsa y al otro una servilleta y un cuchillo.'}
};
