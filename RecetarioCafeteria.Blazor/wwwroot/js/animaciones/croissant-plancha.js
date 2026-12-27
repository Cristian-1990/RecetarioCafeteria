import { lin, tramo, mez, rep, K, st, pieza, txt, sello } from './comun.js';
import { mesa } from './tostada.js';
import { RELLENO, servirRelleno } from './relleno.js';
import { CROISSANT, LUNA, deLado, mitad, abrirCon } from './croissant.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
// Mantequilla individual en su envoltorio, y tarrito de mermelada de melocotón
const mantequilla=`<path d="M-46 -14 L-30 -30 H46 L32 -14Z" fill="#FFF3C4" ${st}/><path d="M32 -14 L46 -30 V6 L32 24Z" fill="#E8CE7A" ${st}/><path d="M-46 -14 H32 V24 H-46Z" fill="#F9E08A" ${st}/><path d="M-46 -4 H32 V14 H-46Z" fill="#fff" stroke="${K}" stroke-width="3"/><text x="-7" y="9" font-size="11" text-anchor="middle" fill="${K}">mantequilla</text>`;
const mermelada=`<path d="M-34 -22 H34 Q40 -14 40 -4 V36 Q40 48 28 48 H-28 Q-40 48 -40 36 V-4 Q-40 -14 -34 -22Z" fill="#F39A3B" ${st}/><path d="M-38 -44 H38 V-22 H-38Z" fill="#fff" ${st}/><path d="M-26 -44 V-22 M-12 -44 V-22 M2 -44 V-22 M16 -44 V-22 M28 -44 V-22" stroke="#C9C2B6" stroke-width="3"/><circle cy="16" r="21" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M0 4 C16 -2 18 24 0 30 C-18 24 -16 -2 0 4Z" fill="#F7B267" stroke="${K}" stroke-width="3"/><path d="M0 4 Q-5 16 0 29" fill="none" stroke="#C8621C" stroke-width="2.5"/><path d="M1 3 Q6 -7 15 -4 Q11 5 1 3Z" fill="#5FAE45" stroke="${K}" stroke-width="2.5"/>`;
const IC={
 croissant:CROISSANT,
 mantequilla:`<g transform="translate(2 4) scale(1.1)">${mantequilla}</g>`,
 mermelada,
 sierra:RELLENO.sierra,
 plancha:`<path d="M-52 -18 H52 L58 16 H-58Z" fill="#4A4F52" ${st}/><path d="M-58 16 H58 V34 H-58Z" fill="#D5DADD" ${st}/><g transform="translate(-22 -3) scale(.15 .11)">${mitad()}</g><g transform="translate(22 -3) scale(.15 .11)">${mitad()}</g><circle cx="-34" cy="25" r="4" fill="#111"/><circle cx="34" cy="25" r="4" fill="#E2452A"/><path d="M-20 -32 q-5 -7 0 -13 M0 -32 q-5 -7 0 -13 M20 -32 q-5 -7 0 -13" fill="none" stroke="#A3956A" stroke-width="5" stroke-linecap="round"/>`,
 bandeja:RELLENO.bandeja,
 mantel:RELLENO.mantel,
 servilleta:RELLENO.servilleta,
 cuchilloMesa:RELLENO.cuchilloMesa
};
const ic=pieza(IC);

/* ================= Los pasos ================= */
// Vista desde arriba: las dos mitades se doran con la miga hacia abajo y se les da la vuelta
const espalda=`<path d="${LUNA}" fill="#D6923C" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-110 -4 Q-84 8 -74 38 M-60 -62 Q-40 -26 -38 24 M60 -62 Q40 -26 38 24 M110 -4 Q84 8 74 38" fill="none" stroke="#8A4E16" stroke-width="6" stroke-linecap="round"/><path d="M-24 -58 Q0 -64 22 -59 M78 -46 Q90 -34 95 -20" fill="none" stroke="#F8D592" stroke-width="8" stroke-linecap="round"/>`;
function dorar(t,s){
  const una=(x,i)=>{const g=lin(t,.56+i*.12,.68+i*.12),e=Math.abs(Math.cos(g*Math.PI)),a=lin(t,.02+i*.06,.12+i*.06);
    return a<=0?'':`<g transform="translate(${x} ${mez(60,264,a*a)-Math.sin(g*Math.PI)*46}) scale(.84 ${.84*Math.max(.06,e)})">${g<.5?espalda:mitad('',1)}</g>`};
  return `${mesa}<rect x="36" y="92" width="528" height="346" rx="22" fill="#D5DADD" stroke="${K}" stroke-width="8"/><rect x="62" y="116" width="476" height="282" rx="12" fill="#4A4F52" stroke="${K}" stroke-width="7"/><path d="M84 140 H300" stroke="#7B8286" stroke-width="8" stroke-linecap="round"/>
  <circle cx="110" cy="418" r="11" fill="#111"/><circle cx="490" cy="418" r="11" fill="#E2452A"/>${una(176,0)}${una(424,1)}
  ${rep(4,i=>{const v=(s*.45+i*.27)%1;return t>.16&&t<.9?`<path d="M${120+i*120} ${190-v*60} q-14 -18 0 -36 t0 -36" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="${.55*Math.sin(v*Math.PI)}"/>`:''})}
  ${ic('croissant',684,190,1.4)}${txt(684,304,'Doradito',34,'middle')}${sello(684,400,lin(t,.9,.96))}`;
}
// A un lado del mantel van la mantequilla y la mermelada
const untables=k=>[[mantequilla,-14,30,1.25,0],[mermelada,2,-44,1.12,.4]].reverse().map(([d,x,y,e,i])=>{const u=lin(k,i,i+.6);return u>0?`<g transform="translate(${x} ${mez(y-250,y,u*u)}) scale(${e})">${d}</g>`:''}).join('');
const servir=servirRelleno('',deLado,untables);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrirCon(),seg:4,quieto:.96,a:'Un cuchillo de sierra corta el croissant por la mitad y se levanta la tapa.'},
 dorar:{f:dorar,seg:5,quieto:.98,a:'Las dos mitades del croissant se doran en la plancha y se les da la vuelta.'},
 servir:{f:servir,seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico con el croissant encima. A un lado van una mantequilla individual y una mermelada de melocotón, y al otro una servilleta y un cuchillo.'}
};
