import { lin, tramo, mez, rep, K, st, pieza, sello, HIELOS, VASO_FRIO, vasitoMedidor, PAJITA } from './comun.js';
import { CAFE, TAZA_CAFE } from './granizado.js';
import { TONO_CAFE, caen, leche, espresso, pajita, lista } from './vaso-hielo.js';

// Rodaja de naranja con sus gajos
const rodaja=(x,y,e=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><circle r="34" fill="#F28A1E" stroke="${K}" stroke-width="5"/><circle r="27" fill="#FFE9C4"/>${rep(8,i=>`<path transform="rotate(${i*45})" d="M0 -4 L-8 -21 Q0 -27 8 -21Z" fill="#F7941D" stroke="#F7941D" stroke-width="1" stroke-linejoin="round"/>`)}</g>`;
const BOTELLA='M-13 -72 H13 V-44 Q32 -28 32 -8 V66 Q32 72 26 72 H-26 Q-32 72 -32 66 V-8 Q-32 -28 -13 -44Z';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 hielo:HIELOS,
 tonica:`<g transform="scale(.8)"><path d="${BOTELLA}" fill="#E3F1F3" ${st}/><path d="M-32 2 H32 V42 H-32Z" fill="#F2C230" ${st}/><text y="29" font-size="19" text-anchor="middle" fill="${K}">tónica</text><path d="M-15 -80 H15 V-66 H-15Z" fill="${K}"/><path d="M-12 56h.1M4 60h.1M14 52h.1M-4 -18h.1M10 -10h.1" stroke="#8FC3CE" stroke-width="7" stroke-linecap="round"/></g>`,
 naranja:rodaja(0,0,1.45),
 cafe:TAZA_CAFE,
 vaso:VASO_FRIO,
 medidor:vasitoMedidor(CAFE),
 pajita:PAJITA
};
const ic=pieza(IC);

/* ================= Los 2 pasos ================= */
const CX=310, SITIO=[CX-38,184];
// La tónica con sus burbujas y, si ya ha caído, la rodaja junto a los hielos
const tonica=(s,fruta)=>({base:'#DDEEF0',envase:[BOTELLA,[-13,-72],10],dentro:niv=>`${niv==null?'':rep(20,i=>{const y=440-((s*34+i*61)%236);return y<niv+8?'':`<circle cx="${CX-56+(i*43)%114+Math.sin(s*3+i)*3}" cy="${y}" r="${3+i%3*1.4}" fill="#fff" stroke="#8FC3CE" stroke-width="1.6"/>`})}${fruta?rodaja(...SITIO,1,-12):''}`});
function llenar(v,s){
  const t=Math.min(1,v*1.13);                                   // el final se queda un momento a la vista
  const f=lin(t,.76,.87),cae=f>0&&f<1;
  return `${t<.34?caen(CX,s,lin(t,.03,.31)*4):leche(Math.min(.88,(t-.34)/.41*.88),s,tonica(s,f>=1))}${cae?rodaja(SITIO[0],mez(-50,SITIO[1],f*f),1,(1-f)*120-12):''}
  ${lista(t,ic,[['hielo','4 hielos',0],['tonica','Tónica',.34],['naranja','Naranja',.74]],1.25)}${sello(600,386,lin(t,.9,.95))}`;
}
function servir(v,s){
  const t=Math.min(1,v*1.13);
  return `${t<.56?espresso(t/.56*.835,s,TONO_CAFE,tonica(s,1)):pajita((t-.56)/.44,s,TONO_CAFE,tonica(s,1))}${lista(t,ic,[['cafe','30 ml',0],['pajita','Pajita',.56]],1.25)}${sello(600,310,lin(t,.88,.93))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 llenar:{f:llenar,seg:6,quieto:.98,a:'Cuatro hielos grandes llenan un vaso frío hasta el ras, la tónica sube hasta cuatro quintos y cae una rodaja de naranja.'},
 servir:{f:servir,seg:5,quieto:.98,a:'El doble espresso se vierte sobre la tónica y se va fundiendo con ella. Después entra una pajita.'}
};
