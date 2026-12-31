import { lin, tramo, mez } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { G, o, rodaja, hoja, hilo, enOnda, biberonPesto, columna, deUnoEnUno, listo } from './tostada-pintada.js';
import { RELLENO, ABRIR, TOSTAR, SERVIR, abrir, tostar, servirRelleno, BASE, abiertos, gratinar, lonchas, queso, picos } from './relleno-pintado.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 mollete:RELLENO.mollete,
 aceite:RELLENO.aceite,
 queso:T.queso,
 tomate:T.tomate,
 rucula:T.rucula,
 pesto:T.pesto,
 patatas:RELLENO.patatas,
 sierra:RELLENO.sierra,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 cuchilloMesa:RELLENO.cuchilloMesa,
 tostador:RELLENO.tostador
};

/* ================= Los pasos ================= */
// Una loncha de queso en cada mitad, con el pan ya tostado y con su aceite
function ponerQueso(t){
  const n=k=>lonchas(queso(),k,[[0,0,0]]);
  return `${abiertos(n(lin(t,.12,.4)),n(lin(t,.46,.74)))}${columna(IC,[['queso','1 en cada']],1)}${listo(lin(t,.85,.93))}`;
}
const fundir=gratinar(queso,queso);
const FILA=[[-52,-42],[50,-44],[0,0],[-52,44],[52,42]];
const HOJAS=[[-92,-8,-10],[0,-58,80],[-46,2,60],[46,-2,-60],[0,60,-80],[92,-6,14],[-84,-52,40],[86,56,40],[84,-56,-40],[-84,54,-40]];
// El pesto va en ondas a lo alto de la mitad
const ONDAS=3.5, ALTO=60, ANCHO=.86;
// En la base: 5 rodajas de tomate (n), rúcula (h) y un chorro de pesto (p)
const dentro=(n,h,p)=>queso(1)+deUnoEnUno(FILA,n,([x,y],u,i)=>rodaja(x,y,i*40,mez(2.6,1.42,u*u),Math.min(1,u*2)))+deUnoEnUno(HOJAS,h*HOJAS.length,([x,y,r],u)=>hoja(x,y,r,mez(1.1,.56,u)))
  +(p>0?`<g transform="scale(${ANCHO} 1)">${hilo(ONDAS,p,'#7A2410','#D4532A',5.6,ALTO,[['#FFDFA0',2.4,'.1 17'],['#4F7A28',2.4,'.1 23']])}</g>`:'');
function llenar(t){
  const n=lin(t,.05,.34)*5,h=lin(t,.4,.56),p=lin(t,.64,.86),op=tramo(t,.59,.64)*(1-tramo(t,.86,.9)),[u,v]=enOnda(ONDAS,p,ALTO);
  return `${abiertos(dentro(n,h,p),queso(1))}${op>0?`<g opacity="${op}" transform="translate(${BASE[0]+ANCHO*u} ${BASE[1]+v}) rotate(24) scale(.95)">${biberonPesto}</g>`:''}
  ${columna(IC,[['tomate','5 rodajas',.02],['rucula','Rúcula',.37],['pesto','Pesto',.58]],t)}${listo(lin(t,.92,.98))}`;
}
// De lado: las puntas de la rúcula y, delante, los cantos de las rodajas, bajo el queso de la tapa
const RODAJAS=[-70,0,70].map(x=>`<ellipse cx="${x}" cy="-43" rx="35" ry="9" fill="${G('tomate')}" ${o('#5C0F0B',3)}/><path d="M${x-22} -46H${x+6}" ${o('#FFC2A8',3)}/>`).join('');
const PUNTAS=[[-102,-44,-110],[-70,-36,200],[-36,-34,172],[-2,-36,190],[34,-34,168],[68,-36,162],[102,-44,110]].map(([x,y,r])=>hoja(x,y,r,.42)).join('');
export const ASOMA=PUNTAS+RODAJAS+picos(-57);

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,...ABRIR},
 tostar:{f:tostar,...TOSTAR},
 queso:{f:ponerQueso,seg:4,quieto:.96,a:'Cae una loncha de queso en el interior de cada mitad del mollete.'},
 fundir:{f:fundir,seg:4.5,quieto:.95,a:'Las dos mitades vuelven al tostador 30 segundos y el queso se funde.'},
 rellenar:{f:llenar,seg:8.5,quieto:.99,a:'Caen cinco rodajas de tomate en la base, después la rúcula y, por encima, un chorro de pesto rosso.'},
 servir:{f:servirRelleno(ASOMA),...SERVIR}
};
