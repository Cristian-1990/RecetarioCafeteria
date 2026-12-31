import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { RELLENO, ABRIR, TOSTAR, SERVIR, abrir, tostar, servirRelleno, untarBase, poner, tomate, sal, lonchas, jamon, cremaDeLado, pliegues } from './relleno-pintado.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 mollete:RELLENO.mollete,
 tomate:A.tomateRallado,
 sal:RELLENO.sal,
 jamon:T.jamon,
 aceite:RELLENO.aceite,
 patatas:RELLENO.patatas,
 cuchara:RELLENO.cuchara,
 sierra:RELLENO.sierra,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 cuchilloMesa:RELLENO.cuchilloMesa,
 tostador:RELLENO.tostador
};

/* ================= Los pasos ================= */
const echarTomate=untarBase(tomate,'tomate',IC,'tomate','Tomate',true);
const rellenar=poner(tomate(1)+sal(1),k=>lonchas(jamon,k*2),IC,[['jamon','2 lonchas']]);
export const ASOMA=cremaDeLado(-47,'tomate')+pliegues(-57,'jamon','#5C0F12','#F8DCC8');

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,...ABRIR},
 tostar:{f:tostar,...TOSTAR},
 tomate:{f:echarTomate,seg:5,quieto:.98,a:'Una cuchara extiende el tomate en la base del mollete y cae un toque de sal.'},
 poner:{f:rellenar,seg:4,quieto:.99,a:'Caen dos lonchas de jamón sobre el tomate.'},
 servir:{f:servirRelleno(ASOMA),...SERVIR}
};
