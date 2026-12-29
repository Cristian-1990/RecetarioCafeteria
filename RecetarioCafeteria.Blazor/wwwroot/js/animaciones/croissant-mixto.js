import { lin, pieza, txt, sello } from './comun.js';
import { columna, tostarCon } from './tostada.js';
import { SERVICIO } from './bandeja.js';
import { RELLENO, lonchas, fiambre, queso, asoma, servirRelleno } from './relleno.js';
import { CROISSANT, deLado, mitad, abrirCon, dosMitades } from './croissant.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const york=fiambre('#F4AEA6','#D9776F','#FBD3CD');
const IC={
 croissant:CROISSANT,
 york:`<g transform="translate(-2 -21) rotate(-10) scale(.52)">${york}</g><g transform="translate(2 21) rotate(-10) scale(.52)">${york}</g>`,
 queso:RELLENO.queso,
 patatas:RELLENO.patatas,
 sierra:RELLENO.sierra,
 salamandra:RELLENO.tostador,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 tenedor:SERVICIO.tenedor,
 cuchilloMesa:RELLENO.cuchilloMesa
};
const ic=pieza(IC);

/* ================= Los pasos ================= */
const plano=d=>`<g transform="scale(1 .85)">${d}</g>`;
const tostar=tostarCon((i,c,b,q)=>plano(mitad('',q)),()=>ic('croissant',664,196,1.4)+txt(664,308,'Abierto',36,'middle'));
// Las 2 lonchas de york siguen la curva del croissant y la de queso va encima
const YORK=`<g transform="scale(.7 .86)">${york}</g>`, jamon=n=>lonchas(YORK,n,[[-50,-10,-36],[50,-10,36]]);
const loncha=q=>`<g transform="scale(.72 .6)">${queso(q)}</g>`;
const poner=(t,s)=>{const k=lin(t,.08,.78)*3;return `${dosMitades(jamon(k)+lonchas(loncha(0),k-2,[[0,-24,0]]))}${txt(185,396,'Base',34,'middle')}${txt(455,396,'Tapa',34,'middle')}
  ${columna(ic,[['york','2 lonchas',.02],['queso','1 loncha',.5]],t,160)}${sello(704,408,lin(t,.87,.95))}`};
const calentar=tostarCon((i,c,b,q)=>plano(mitad(i?'':jamon(2)+`<g transform="translate(0 -24)">${loncha(q)}</g>`)),()=>ic('queso',664,186,1.3)+txt(664,300,'Un poco',38,'middle'));
export const ASOMA=asoma('#FFC43A','#F4AEA6','#FFC43A');
const servir=servirRelleno(ASOMA,deLado,undefined,true);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrirCon(),seg:4,quieto:.96,a:'Un cuchillo de sierra corta el croissant por la mitad y se levanta la tapa.'},
 tostar:{f:tostar,seg:4,quieto:.95,a:'Las dos mitades del croissant se tuestan en la salamandra.'},
 poner:{f:poner,seg:5,quieto:.99,a:'Caen dos lonchas de jamón york y una de queso sobre la base del croissant.'},
 calentar:{f:calentar,seg:4,quieto:.95,a:'El croissant vuelve un poco a la salamandra para que se caliente y el queso se ablande.'},
 servir:{f:servir,seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico con el croissant encima, que se cierra con su tapa. A un lado van las patatas fritas de bolsa y al otro una servilleta con tenedor y cuchillo.'}
};
