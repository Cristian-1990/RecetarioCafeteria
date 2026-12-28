import { lin, tramo, mez, pieza, txt, sello } from './comun.js';
import { TARTA } from './bizcocho.js';
import { ZIGZAG, rodaja, hoja, biberon, hiloPesto, mesa, columna } from './tostada.js';
import { RELLENO, BASE, abiertos, abrir, tostar, gratinar, servirRelleno, lonchas, queso, asoma } from './relleno.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 mollete:RELLENO.mollete,
 aceite:TARTA.aceite,
 queso:RELLENO.queso,
 tomate:rodaja(-22,-18,0,1.15)+rodaja(24,-14,40,1.15)+rodaja(0,24,80,1.15),
 rucula:hoja(-26,4,-28,1.35)+hoja(27,4,28,1.35)+hoja(0,-6,0,1.6),
 pesto:`<g transform="translate(0 56) scale(.6)">${biberon}</g>`,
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
// Una loncha de queso en cada mitad, con el pan ya tostado y con su aceite
function ponerQueso(t,s){
  const n=k=>lonchas(queso(),k,[[0,0,0]]);
  return `${mesa}${abiertos(n(lin(t,.12,.4)),n(lin(t,.46,.74)))}${ic('queso',704,170,1.4)}${txt(704,280,'1 en cada',32,'middle')}${txt(704,318,'mitad',32,'middle')}${sello(704,404,lin(t,.85,.93))}`;
}
const fundir=gratinar(queso,queso);
const FILA=[[-52,-42],[50,-44],[0,0],[-52,44],[52,42]];
const HOJAS=[[-94,-8,-10],[0,-58,80],[-46,2,60],[46,-2,-60],[0,60,-80],[94,-6,14],[-84,-52,40],[86,56,40],[84,-56,-40],[-84,54,-40]];
// En la base: 5 rodajas de tomate (n), rúcula (h) y un chorro de pesto (p)
const dentro=(n,h,p)=>queso(1)+FILA.map(([x,y],i)=>{const u=lin(n,i,i+1);return u>0?rodaja(x,y,i*40,mez(2.4,1.2,u*u),Math.min(1,u*2)):''}).join('')+HOJAS.map(([x,y,r],i)=>{const u=lin(h*10,i,i+1);return u>0?hoja(x,y,r,mez(1.8,.92,u)):''}).join('')+(p>0?`<g transform="scale(.86 1.6)">${hiloPesto(p)}</g>`:'');
function llenar(t,s){
  const n=lin(t,.05,.34)*5,h=lin(t,.4,.56),p=lin(t,.64,.86),o=tramo(t,.59,.64)*(1-tramo(t,.86,.9)),f=Math.min(15.999,p*16),i=Math.floor(f),u=f-i;
  const x=BASE[0]+.86*mez(ZIGZAG[i][0],ZIGZAG[i+1][0],u),y=BASE[1]+1.6*mez(ZIGZAG[i][1],ZIGZAG[i+1][1],u);
  return `${mesa}${abiertos(dentro(n,h,p),queso(1))}${o>0?`<g opacity="${o}" transform="translate(${x} ${y}) rotate(24) scale(.95)">${biberon}</g>`:''}
  ${columna(ic,[['tomate','5 rodajas',.02],['rucula','Rúcula',.37],['pesto','Pesto',.58]],t)}${sello(704,448,lin(t,.92,.98))}`;
}
export const ASOMA=`${asoma('#DB4630','#5FAE45','#A6D487')}<path d="M-108 -43 H108" stroke="#FFC43A" stroke-width="7" stroke-linecap="round"/>`;
const servir=servirRelleno(ASOMA);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:4,quieto:.96,a:'Un cuchillo de sierra corta el mollete por la mitad y se levanta la tapa.'},
 tostar:{f:tostar,seg:7.5,quieto:.99,a:'Las dos mitades del mollete se tuestan en el tostador y después cae un chorro de aceite en las dos caras interiores.'},
 queso:{f:ponerQueso,seg:4,quieto:.96,a:'Cae una loncha de queso en el interior de cada mitad del mollete.'},
 fundir:{f:fundir,seg:4.5,quieto:.95,a:'Las dos mitades vuelven al tostador 30 segundos y el queso se funde.'},
 rellenar:{f:llenar,seg:8.5,quieto:.99,a:'Caen cinco rodajas de tomate en la base, después la rúcula y, por encima, un chorro de pesto rosso.'},
 servir:{f:servir,seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico en el centro, con el mollete encima, que se cierra con su tapa. A un lado van las patatas fritas de bolsa y al otro una servilleta y un cuchillo.'}
};
