import { lin, tramo, mez, color } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { escena, lista, BRIK_LECHE, vasitoMedidor, VASO_FRIO, PAJITA } from './bebida-pintada.js';
import { licuadora, vetas, ola, ICONO_JARRA, iconoBlendtec, echar, vasito, cartel } from './blendtec.js';
import { HELADO_NATA, trozo } from './helado.js';
import { servirFrio } from './vaso-frio.js';

const SIROPE=[122,158,58], LECHE=[224,234,192], BATIDO=[186,208,136];

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 helado:HELADO_NATA,
 sirope:A.siropeMatcha,
 leche:A.leche,
 jarra:ICONO_JARRA,
 batidora:iconoBlendtec(4),
 medidor:vasitoMedidor(SIROPE),
 vaso:VASO_FRIO,
 pajita:PAJITA
};

/* ================= Los 2 pasos ================= */
function batir(v,s){
  const t=Math.min(1,v*1.08);                                   // el final se queda un momento a la vista
  const x=190,he=lin(t,.04,.15),si=lin(t,.25,.35),le=lin(t,.45,.57),baja=1-tramo(t,.64,.7),on=t>.72&&t<.93,m=tramo(t,.73,.89),vib=on?Math.sin(s*50)*1.5:0;
  const liq=si*8+le*66,niv=liq<=0?null:mez(312-liq,196,m),base=SIROPE.map((c,i)=>mez(c,LECHE[i],Math.sqrt(le))),e=.85*(1-lin(m,.1,.8)),antes=1-tramo(t,.62,.655);
  // El trozo de helado cae en la jarra y se deshace al batir
  const bloque=he<=0||e<=.03?'':trozo(x+(on?Math.sin(s*9)*24:-4),on?258:mez(-70,258,he*he),on?s*300:(1-he)*50+6,e);
  return escena(`${licuadora(x,baja*330,niv,color(base,BATIDO,m),(he>=.8?bloque:'')+(m>0?vetas(x,niv,s,on,m,'#F3F6DE','#8FB04A'):'')+ola(x,niv,s,on),'c5',vib,t>.61,4)}${he<.8?bloque:''}
  ${vasito(x,t,si,.2,.36,13,SIROPE,'m6')}${echar(x,t,BRIK_LECHE,.4,.58,le,Math.max(190,(niv??300)+6),'#FFFDF7',15)}`,
  `${antes>0?`<g opacity="${antes}">${lista(t,IC,[['helado','1 trozo'],['sirope','20 ml',.2],['leche','250 ml',.4]])}</g>`:''}${cartel('4',tramo(t,.66,.71))}`,lin(t,.94,.98));
}
const servir=(v,s)=>servirFrio(v,s,`rgb(${BATIDO})`,'#DCE8B8');

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:8,quieto:.47,a:'En la jarra de la Blendtec caen un trozo de helado de nata, 20 mililitros de saborizante de matcha y 250 mililitros de leche. Baja la cúpula y bate a potencia 4.'},
 servir:{f:servir,seg:6,quieto:.98,a:'El batido de matcha llena un vaso frío y después entra una pajita.'}
};
