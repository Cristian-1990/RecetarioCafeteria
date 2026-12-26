import { lin, tramo, pieza, sello, verter, HIELOS, BRIK_LECHE, MEDIDOR, marcasVasito, vasitoMedidor, PAJITA } from './comun.js';
import { CAFE, TAZA_CAFE } from './granizado.js';
import { LINEA, vaso, VASO_ALTO, caen, leche, pajita, lista } from './vaso-hielo.js';

// Igual que el ice matcha, con un doble espresso en lugar del matcha
const TONO={arriba:CAFE,medio:[188,142,98],espuma:[228,194,150]};
const IC={
 hielo:HIELOS,
 leche:BRIK_LECHE,
 cafe:TAZA_CAFE,
 vaso:VASO_ALTO,
 medidor:vasitoMedidor(CAFE),
 pajita:PAJITA
};
const ic=pieza(IC);

function espresso(t,s){
  const cx=310,k=lin(t,.2,.7),o=tramo(t,0,.06)*(1-tramo(t,.74,.82)),giro=t<.7?tramo(t,.06,.2)*30+k*60:99,niv=LINEA-k*17;
  const [,j,X]=verter(MEDIDOR,[-32,-40],1.3,cx,72,giro,`rgb(${CAFE})`,`rgb(${CAFE})`,niv+12,37,'j2',13);
  return `${vaso(cx,s,{nivel:niv,mat:k,tono:TONO})}${o>0?`<g opacity="${o}">${j}<g transform="translate(${X} 72) scale(.867) translate(${-X} -72)">${marcasVasito(X,72,giro)}</g></g>`:''}`;
}

/* ================= Los 2 pasos ================= */
// v*1.13: el final se queda un momento a la vista
function hielos(v,s){
  const t=Math.min(1,v*1.13);
  return `${t<.45?caen(310,s,lin(t,.04,.4)*4):leche((t-.45)/.55*.88,s)}${lista(t,ic,[['hielo','4 hielos',0],['leche','Leche',.45]],1.25)}${sello(600,310,lin(t,.9,.95))}`;
}
function servir(v,s){
  const t=Math.min(1,v*1.13);
  return `${t<.56?espresso(t/.56*.835,s):pajita((t-.56)/.44,s,TONO)}${lista(t,ic,[['cafe','30 ml',0],['pajita','Pajita',.56]],1.25)}${sello(600,310,lin(t,.88,.93))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 hielos:{f:hielos,seg:5,quieto:.98,a:'Cuatro hielos grandes llenan un vaso alto hasta el ras y la leche sube hasta cuatro quintos.'},
 servir:{f:servir,seg:5,quieto:.98,a:'El doble espresso se vierte sobre la leche y forma una capa oscura arriba. Después entra una pajita.'}
};
