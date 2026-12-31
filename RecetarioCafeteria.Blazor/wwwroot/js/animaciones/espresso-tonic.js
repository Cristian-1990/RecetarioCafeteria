import { lin, mez, rep } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, o } from './tostada-pintada.js';
import { escena, lista, raya, vasitoMedidor, PAJITA, VASO_FRIO } from './bebida-pintada.js';
import { CAFE } from './granizado.js';
import { TONO_CAFE, caen, leche, espresso, pajita } from './vaso-hielo.js';

// Rodaja de naranja con sus gajos
const rodaja=(x,y,e=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><circle r="34" fill="#F28A1E" ${o(D,4)}/><circle r="27" fill="#FFEFCF"/>${rep(8,i=>`<path transform="rotate(${i*45})" d="M0 -4 L-8 -21 Q0 -27 8 -21Z" fill="#F9A02C" stroke="#E07A12" stroke-width="1.2" stroke-linejoin="round"/>`)}${raya('M-28 -12Q-23 -23 -12 -28','#FFD9A0',3.5)}</g>`;
const BOTELLA='M-13 -72 H13 V-44 Q32 -28 32 -8 V66 Q32 72 26 72 H-26 Q-32 72 -32 66 V-8 Q-32 -28 -13 -44Z';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 hielo:A.hielo,
 tonica:A.tonica,
 naranja:A.naranja,
 cafe:A.dobleEspresso,
 vaso:VASO_FRIO,
 medidor:vasitoMedidor(CAFE),
 pajita:PAJITA
};

/* ================= Los 2 pasos ================= */
const CX=310, SITIO=[CX-38,184];
// La tónica con sus burbujas y, si ya ha caído, la rodaja junto a los hielos
const tonica=(s,fruta)=>({base:'#DDEEF0',envase:[BOTELLA,[-13,-72],10],dentro:niv=>`${niv==null?'':rep(20,i=>{const y=440-((s*34+i*61)%236);return y<niv+8?'':`<circle cx="${CX-56+(i*43)%114+Math.sin(s*3+i)*3}" cy="${y}" r="${3+i%3*1.4}" fill="#fff" stroke="#8FC3CE" stroke-width="1.6"/>`})}${fruta?rodaja(...SITIO,1,-12):''}`});
function llenar(v,s){
  const t=Math.min(1,v*1.13);                                   // el final se queda un momento a la vista
  const f=lin(t,.76,.87),cae=f>0&&f<1;
  return escena(`${t<.34?caen(CX,s,lin(t,.03,.31)*4):leche(Math.min(.88,(t-.34)/.41*.88),s,tonica(s,f>=1))}${cae?rodaja(SITIO[0],mez(-50,SITIO[1],f*f),1,(1-f)*120-12):''}
  `,lista(t,IC,[['hielo','4 hielos'],['tonica','Tónica',.34],['naranja','Naranja',.74]]),lin(t,.9,.95));
}
function servir(v,s){
  const t=Math.min(1,v*1.13);
  return escena(t<.56?espresso(t/.56*.835,s,TONO_CAFE,tonica(s,1)):pajita((t-.56)/.44,s,TONO_CAFE,tonica(s,1)),lista(t,IC,[['cafe','30 ml'],['pajita','Pajita',.56]]),lin(t,.88,.93));
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 llenar:{f:llenar,seg:6,quieto:.98,a:'Cuatro hielos grandes llenan un vaso frío hasta el ras, la tónica sube hasta cuatro quintos y cae una rodaja de naranja.'},
 servir:{f:servir,seg:5,quieto:.98,a:'El doble espresso se vierte sobre la tónica y se va fundiendo con ella. Después entra una pajita.'}
};
