import { lin, tramo, mez, color, st, pieza, sello, rec, HIELOS, BRIK_LECHE, botella, vasitoMedidor, CUCHARA, PAJITA } from './comun.js';
import { TAZA_CAFE } from './granizado.js';
import { vetas, echar, vasito } from './blendtec.js';
import { VASO_ALTO, TONO_CAFE, espresso, lista, montar } from './vaso-hielo.js';

// Igual que el ice latte, pero la leche lleva sirope saborizante de caramelo salado
const SIROPE=[196,122,44], LECHE=[255,253,247], MEZCLA=[246,221,178];
const IC={
 hielo:HIELOS,
 leche:BRIK_LECHE,
 sirope:botella('caramel',SIROPE),
 cafe:TAZA_CAFE,
 mezcla:`<path d="M-40 -46 H40 L33 50 H-33Z" fill="#fff" ${st}/><path d="M-37 -14 H37 L32 47 H-32Z" fill="rgb(${MEZCLA})"/><path d="M-30 6 q10 -10 20 0 t20 0 t18 0" fill="none" stroke="rgb(${SIROPE})" stroke-width="6" stroke-linecap="round"/><path d="M-40 -46 H40 L33 50 H-33Z" fill="none" ${st}/>`,
 medidor:vasitoMedidor(SIROPE),
 cuchara:CUCHARA,
 vaso:VASO_ALTO,
 pajita:PAJITA
};
const ic=pieza(IC);

/* ================= Los 2 pasos ================= */
// En un vaso aparte: la leche, el sirope y a mezclar con la cuchara
function mezclar(v,s){
  const t=Math.min(1,v*1.13);                                   // el final se queda un momento a la vista
  const x=212,le=lin(t,.06,.27),si=lin(t,.38,.5),m=lin(t,.62,.86),g=tramo(t,.56,.62),niv=le>0?mez(444,268-si*10,le):null,gira=m<1?Math.sin(s*9)*30*g:0;
  const caramelo=si>0?`<g opacity="${1-m}"><path d="M${x} ${niv} q-16 40 6 74 t-4 ${si*70}" fill="none" stroke="rgb(${SIROPE})" stroke-width="15" stroke-linecap="round" stroke-dasharray="${si*170} 400"/></g>${m>0?vetas(x,niv,s,m<1,m,'#FFF6E2','#DFAE66'):''}`:'';
  return `${g>0?`<g opacity="${g}" transform="translate(${x+16+gira} ${mez(60,268,g)}) rotate(${gira*.25}) scale(2.35)">${CUCHARA}</g>`:''}${rec('M-90 -120 H90 L74 118 H-74Z',x,328,0,1,niv,color(LECHE,MEZCLA,m),caramelo,'v8')}
  ${echar(x,t,BRIK_LECHE,0,.28,le,(niv??430)+6,'#FFFDF7',15)}${vasito(x,t,si,.33,.51,13,SIROPE,'m7',(niv??268)+4)}
  ${lista(t,ic,[['leche','Leche',0],['sirope','20 ml',.33],['cuchara','Mezcla',.56]],1.25)}${sello(600,386,lin(t,.87,.92))}`;
}
const servir=(v,s)=>montar(v,s,ic,'cafe','30 ml',espresso,TONO_CAFE,{base:`rgb(${MEZCLA})`},['mezcla','La mezcla']);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 mezclar:{f:mezclar,seg:6,quieto:.98,a:'En un vaso se juntan la leche y 20 mililitros de sirope saborizante de caramelo salado, y una cuchara los mezcla.'},
 servir:{f:servir,seg:7,quieto:.98,a:'Cuatro hielos grandes llenan un vaso alto hasta el ras. Encima van la leche con caramelo, hasta cuatro quintos, y el doble espresso. Al final entra una pajita.'}
};
