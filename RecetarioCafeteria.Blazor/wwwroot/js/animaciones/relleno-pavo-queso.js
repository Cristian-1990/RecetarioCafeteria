import { dibujos as A } from './alimentos-pintados.js';
import { RELLENO, ABRIR, TOSTAR, SERVIR, abrir, tostar, servirRelleno, untarBase, poner, quesoCrema, sal, lonchas, pavo, cremaDeLado, pliegues } from './relleno-pintado.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 mollete:RELLENO.mollete,
 crema:A.quesoUntar,
 sal:RELLENO.sal,
 pavo:A.pavo,
 aceite:RELLENO.aceite,
 patatas:RELLENO.patatas,
 untador:RELLENO.untador,
 sierra:RELLENO.sierra,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 cuchilloMesa:RELLENO.cuchilloMesa,
 tostador:RELLENO.tostador
};

/* ================= Los pasos ================= */
const untar=untarBase(quesoCrema,'quesoCrema',IC,'crema','Queso');
const rellenar=poner(quesoCrema(1)+sal(1),k=>lonchas(pavo,k*2),IC,[['pavo','2 lonchas']]);
export const ASOMA=cremaDeLado(-47,'quesoCrema')+pliegues(-57,'pavo','#7A4A22','#FFFAF0');

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,...ABRIR},
 tostar:{f:tostar,...TOSTAR},
 untar:{f:untar,seg:5,quieto:.98,a:'Un cuchillo de punta redonda extiende el queso de untar en la base del mollete y cae un toque de sal.'},
 poner:{f:rellenar,seg:4,quieto:.99,a:'Caen dos lonchas de pavo sobre el queso.'},
 servir:{f:servirRelleno(ASOMA),...SERVIR}
};
