import { lin, pieza, sello, HIELOS, BRIK_LECHE, vasitoMedidor, PAJITA } from './comun.js';
import { CAFE, TAZA_CAFE } from './granizado.js';
import { VASO_ALTO, TONO_CAFE, caen, leche, espresso, pajita, lista } from './vaso-hielo.js';

// Igual que el ice matcha, con un doble espresso en lugar del matcha
const IC={
 hielo:HIELOS,
 leche:BRIK_LECHE,
 cafe:TAZA_CAFE,
 vaso:VASO_ALTO,
 medidor:vasitoMedidor(CAFE),
 pajita:PAJITA
};
const ic=pieza(IC);

/* ================= Los 2 pasos ================= */
// v*1.13: el final se queda un momento a la vista
function hielos(v,s){
  const t=Math.min(1,v*1.13);
  return `${t<.45?caen(310,s,lin(t,.04,.4)*4):leche((t-.45)/.55*.88,s)}${lista(t,ic,[['hielo','4 hielos',0],['leche','Leche',.45]],1.25)}${sello(600,310,lin(t,.9,.95))}`;
}
function servir(v,s){
  const t=Math.min(1,v*1.13);
  return `${t<.56?espresso(t/.56*.835,s):pajita((t-.56)/.44,s,TONO_CAFE)}${lista(t,ic,[['cafe','30 ml',0],['pajita','Pajita',.56]],1.25)}${sello(600,310,lin(t,.88,.93))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 hielos:{f:hielos,seg:5,quieto:.98,a:'Cuatro hielos grandes llenan un vaso alto hasta el ras y la leche sube hasta cuatro quintos.'},
 servir:{f:servir,seg:5,quieto:.98,a:'El doble espresso se vierte sobre la leche y forma una capa oscura arriba. Después entra una pajita.'}
};
