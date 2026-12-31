import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { RELLENO, ABRIR, TOSTAR, SERVIR, abrir, tostar, servirRelleno, poner, gratinar, lonchas, york, queso, pliegues, picos } from './relleno-pintado.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 mollete:RELLENO.mollete,
 york:A.york,
 queso:T.queso,
 aceite:RELLENO.aceite,
 patatas:RELLENO.patatas,
 sierra:RELLENO.sierra,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 cuchilloMesa:RELLENO.cuchilloMesa,
 tostador:RELLENO.tostador
};

/* ================= Los pasos ================= */
// Las 2 lonchas de york y encima la de queso
const rellenar=poner('',k=>lonchas(york,k*3)+lonchas(queso(),k*3-2,[[0,0,0]]),IC,[['york','2 lonchas',.02],['queso','1 loncha',.5]]);
const fundir=gratinar(q=>lonchas(york,2)+queso(q));
export const ASOMA=pliegues(-44,'york','#8A3436','#FFE9E4')+picos();

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,...ABRIR},
 tostar:{f:tostar,...TOSTAR},
 poner:{f:rellenar,seg:5,quieto:.99,a:'Caen dos lonchas de jamón york y una de queso sobre la base del mollete.'},
 fundir:{f:fundir,seg:4.5,quieto:.95,a:'El mollete vuelve al tostador 30 segundos y el queso se funde.'},
 servir:{f:servirRelleno(ASOMA),...SERVIR}
};
