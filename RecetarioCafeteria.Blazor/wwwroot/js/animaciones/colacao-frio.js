import { lin, tramo, mez, color } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { escena, lista, BRIK_LECHE, CUCHARA, VASO_FRIO, PAJITA } from './bebida-pintada.js';
import { montonAzucar, granosAzucar, cucharada } from './granizado.js';
import { licuadora, ola, ICONO_JARRA, iconoBlendtec, echar, cartel } from './blendtec.js';
import { servirFrio } from './vaso-frio.js';

const LECHE=[255,252,244], BATIDO=[176,126,88], POLVO='#7A4A2C', BORDE_POLVO='#4F2D1A';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 leche:A.leche,
 colacao:A.colacao,
 azucar:A.azucar,
 jarra:ICONO_JARRA,
 batidora:iconoBlendtec(2),
 cuchara:CUCHARA,
 vaso:VASO_FRIO,
 pajita:PAJITA
};

/* ================= Los 2 pasos ================= */
function batir(v,s){
  const t=Math.min(1,v*1.08);                                   // el final se queda un momento a la vista
  const x=190,le=lin(t,.05,.2),co=lin(t,.28,.42)*2,az=lin(t,.51,.56),baja=1-tramo(t,.62,.68),on=t>.7&&t<.92,m=tramo(t,.71,.88),vib=on?Math.sin(s*50)*1.5:0;
  const niv=le>0?mez(mez(312,242,le),208,m):null,encima=1-lin(m,0,.4),antes=1-tramo(t,.61,.645),y=(niv??300)+4;
  return escena(`${licuadora(x,baja*330,niv,color(LECHE,BATIDO,m),(encima>0?`<g opacity="${encima}">${montonAzucar(x,y,co*.9,POLVO,BORDE_POLVO)}${az>0?montonAzucar(x,y-10-co*6,az*.05):''}</g>`:'')+ola(x,niv,s,on),'c4',vib,t>.6,2)}
  ${granosAzucar(x,y-10,co,2,s,POLVO,BORDE_POLVO)}${granosAzucar(x,y-22,az,1,s)}${echar(x,t,BRIK_LECHE,0,.21,le,(niv??300)+6,'#FFFDF7',15)}
  ${cucharada(x,co,2,tramo(t,.24,.265)*(1-tramo(t,.42,.445)),POLVO)}${cucharada(x,az,1,tramo(t,.465,.49)*(1-tramo(t,.57,.595)),'#fff',true)}`,
  `${antes>0?`<g opacity="${antes}">${lista(t,IC,[['leche','300 ml'],['colacao','2 cdas.',.24],['azucar','1 punta',.465]])}</g>`:''}${cartel('2',tramo(t,.65,.7))}`,lin(t,.93,.97));
}
const servir=(v,s)=>servirFrio(v,s,`rgb(${BATIDO})`,'#D2A67E');

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:8,quieto:.55,a:'En la jarra de la Blendtec caen 300 mililitros de leche, 2 cucharadas de Colacao y una punta de azúcar blanco. Baja la cúpula y bate a potencia 2.'},
 servir:{f:servir,seg:6,quieto:.98,a:'El Colacao batido llena un vaso frío y después entra una pajita.'}
};
