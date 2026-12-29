import { st, pieza } from './comun.js';
import { TARTA } from './bizcocho.js';
import { RELLENO, TOMATE, abrir, tostar, untarBase, poner, gratinar, servirRelleno, tomate, sal, lonchas, fiambre, queso, asoma } from './relleno.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const york=fiambre('#F4AEA6','#D9776F','#FBD3CD');
const IC={
 mollete:RELLENO.mollete,
 tomate:`<path d="M-52 -4 H52 C50 32 28 46 0 46 C-28 46 -50 32 -52 -4Z" fill="#fff" ${st}/><ellipse cy="-6" rx="52" ry="20" fill="#DB4630" ${st}/><path d="M-32 -8 Q-16 -16 0 -9 T30 -10 M-22 3 Q-4 -4 18 3" fill="none" stroke="#F58A6A" stroke-width="4" stroke-linecap="round"/><path d="M-12 -2h.1M8 -14h.1M26 -2h.1M-30 0h.1" stroke="#FFE3A8" stroke-width="5" stroke-linecap="round"/>`,
 sal:RELLENO.sal,
 york:`<g transform="translate(-2 -21) rotate(-10) scale(.52)">${york}</g><g transform="translate(2 21) rotate(-10) scale(.52)">${york}</g>`,
 queso:RELLENO.queso,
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
// Las 2 lonchas de york y encima la de queso
const FONDO=tomate(1)+sal(1);
const rellenar=poner(FONDO,k=>lonchas(york,k*3)+lonchas(queso(),k*3-2,[[0,0,0]]),ic,[['york','2 lonchas',.02],['queso','1 loncha',.5]]);
const fundir=gratinar(q=>FONDO+lonchas(york,2)+queso(q));
export const ASOMA=asoma(TOMATE[0],'#F4AEA6','#FFC43A');
const servir=servirRelleno(ASOMA);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:4,quieto:.96,a:'Un cuchillo de sierra corta el mollete por la mitad y se levanta la tapa.'},
 tostar:{f:tostar,seg:7.5,quieto:.99,a:'Las dos mitades del mollete se tuestan en el tostador y después cae un chorro de aceite en las dos caras interiores.'},
 tomate:{f:echarTomate,seg:5,quieto:.98,a:'Una cuchara extiende el tomate en la base del mollete y cae un toque de sal.'},
 poner:{f:rellenar,seg:5,quieto:.99,a:'Caen dos lonchas de jamón york y una de queso sobre el tomate.'},
 fundir:{f:fundir,seg:4.5,quieto:.95,a:'El mollete vuelve al tostador 30 segundos y el queso se funde.'},
 servir:{f:servir,seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico en el centro, con el mollete encima, que se cierra con su tapa. A un lado van las patatas fritas de bolsa y al otro una servilleta y un cuchillo.'}
};
