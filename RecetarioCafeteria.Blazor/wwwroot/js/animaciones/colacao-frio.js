import { lin, tramo, mez, color, K, st, pieza, sello, BRIK_LECHE, CUCHARA, VASO_FRIO, PAJITA } from './comun.js';
import { montonAzucar, granosAzucar, cucharada, boteAzucar } from './granizado.js';
import { licuadora, ola, ICONO_JARRA, iconoBlendtec, echar, cartel } from './blendtec.js';
import { lista } from './vaso-hielo.js';
import { servirFrio } from './vaso-frio.js';

const LECHE=[255,252,244], BATIDO=[176,126,88], POLVO='#7A4A2C', BORDE_POLVO='#4F2D1A';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 leche:BRIK_LECHE,
 colacao:`<path d="M-36 -30 H36 V46 Q36 56 26 56 H-26 Q-36 56 -36 46Z" fill="#F2C230" ${st}/><path d="M-40 -46 H40 V-30 H-40Z" fill="#B3261E" ${st}/><path d="M-36 -8 H36 V26 H-36Z" fill="${K}"/><text y="15" font-size="16.5" text-anchor="middle" fill="#fff">colacao</text>`,
 azucar:boteAzucar('#fff'),
 jarra:ICONO_JARRA,
 batidora:iconoBlendtec(2),
 cuchara:CUCHARA,
 vaso:VASO_FRIO,
 pajita:PAJITA
};
const ic=pieza(IC);

/* ================= Los 2 pasos ================= */
function batir(v,s){
  const t=Math.min(1,v*1.08);                                   // el final se queda un momento a la vista
  const x=190,le=lin(t,.05,.2),co=lin(t,.28,.42)*2,az=lin(t,.51,.56),baja=1-tramo(t,.62,.68),on=t>.7&&t<.92,m=tramo(t,.71,.88),vib=on?Math.sin(s*50)*1.5:0;
  const niv=le>0?mez(mez(312,242,le),208,m):null,encima=1-lin(m,0,.4),antes=1-tramo(t,.61,.645),y=(niv??300)+4;
  return `${licuadora(x,baja*330,niv,color(LECHE,BATIDO,m),(encima>0?`<g opacity="${encima}">${montonAzucar(x,y,co*.9,POLVO,BORDE_POLVO)}${az>0?montonAzucar(x,y-10-co*6,az*.05):''}</g>`:'')+ola(x,niv,s,on),'c4',vib,t>.6,2)}
  ${granosAzucar(x,y-10,co,2,s,POLVO,BORDE_POLVO)}${granosAzucar(x,y-22,az,1,s)}${echar(x,t,BRIK_LECHE,0,.21,le,(niv??300)+6,'#FFFDF7',15)}
  ${cucharada(x,co,2,tramo(t,.24,.265)*(1-tramo(t,.42,.445)),POLVO)}${cucharada(x,az,1,tramo(t,.465,.49)*(1-tramo(t,.57,.595)),'#fff',true)}
  ${antes>0?`<g opacity="${antes}">${lista(t,ic,[['leche','300 ml',0],['colacao','2 cucharadas',.24],['azucar','1 punta',.465]],1.15,440)}</g>`:''}${cartel('2',tramo(t,.65,.7))}${sello(580,396,lin(t,.93,.97))}`;
}
const servir=(v,s)=>servirFrio(v,s,`rgb(${BATIDO})`,'#D2A67E');

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:8,quieto:.55,a:'En la jarra de la Blendtec caen 300 mililitros de leche, 2 cucharadas de Colacao y una punta de azúcar blanco. Baja la cúpula y bate a potencia 2.'},
 servir:{f:servir,seg:6,quieto:.98,a:'El Colacao batido llena un vaso frío y después entra una pajita.'}
};
