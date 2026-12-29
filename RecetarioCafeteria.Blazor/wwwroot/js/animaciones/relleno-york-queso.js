import { pieza } from './comun.js';
import { TARTA } from './bizcocho.js';
import { RELLENO, abrir, tostar, poner, gratinar, servirRelleno, lonchas, fiambre, queso, asoma } from './relleno.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const york=fiambre('#F4AEA6','#D9776F','#FBD3CD');
const IC={
 mollete:RELLENO.mollete,
 york:`<g transform="translate(-2 -21) rotate(-10) scale(.52)">${york}</g><g transform="translate(2 21) rotate(-10) scale(.52)">${york}</g>`,
 queso:RELLENO.queso,
 aceite:TARTA.aceite,
 patatas:RELLENO.patatas,
 sierra:RELLENO.sierra,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 cuchilloMesa:RELLENO.cuchilloMesa,
 tostador:RELLENO.tostador
};
const ic=pieza(IC);

/* ================= Los pasos ================= */
// Las 2 lonchas de york y encima la de queso
const rellenar=poner('',k=>lonchas(york,k*3)+lonchas(queso(),k*3-2,[[0,0,0]]),ic,[['york','2 lonchas',.02],['queso','1 loncha',.5]]);
const fundir=gratinar(q=>lonchas(york,2)+queso(q));
export const ASOMA=asoma('#FFC43A','#F4AEA6','#FFC43A');
const servir=servirRelleno(ASOMA);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:4,quieto:.96,a:'Un cuchillo de sierra corta el mollete por la mitad y se levanta la tapa.'},
 tostar:{f:tostar,seg:7.5,quieto:.99,a:'Las dos mitades del mollete se tuestan en el tostador y después cae un chorro de aceite en las dos caras interiores.'},
 poner:{f:rellenar,seg:5,quieto:.99,a:'Caen dos lonchas de jamón york y una de queso sobre la base del mollete.'},
 fundir:{f:fundir,seg:4.5,quieto:.95,a:'El mollete vuelve al tostador 30 segundos y el queso se funde.'},
 servir:{f:servir,seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico en el centro, con el mollete encima, que se cierra con su tapa. A un lado van las patatas fritas de bolsa y al otro una servilleta y un cuchillo.'}
};
