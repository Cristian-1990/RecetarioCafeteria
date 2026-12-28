import { mez, rep } from './comun.js';
import { CAJA, TINTA, borde, presentarEn } from './bandeja-vertical.js';

/* ================= La porción, con la punta hacia abajo ================= */
const IZQ=[152,344], DER=[380,332], PUNTA=[280,566], ALTO=84;
const CREMA='#FFEFC9', BIZCOCHO='#C4622A';
// Un trozo de la cara cortada que va de a hasta la punta. y0 e y1: de 0 (arriba) a 1 (abajo)
const banda=(a,y0,y1,c)=>`<path d="M${a[0]} ${a[1]+y0*ALTO} L${PUNTA[0]} ${PUNTA[1]+y0*ALTO} V${PUNTA[1]+y1*ALTO} L${a[0]} ${a[1]+y1*ALTO}Z" fill="${c}"/>`;
const migas=(a,y0,n)=>rep(n,i=>{const u=(i+1.1)/(n+1.1),x=mez(a[0],PUNTA[0],u),y=mez(a[1],PUNTA[1],u)+(y0+.07+((i*.618)%1)*.2)*ALTO;return i%3===2?`<circle cx="${x}" cy="${y}" r="3.2" fill="#7E3512"/>`:`<path transform="translate(${x} ${y}) rotate(${i*67%180})" d="M-4.5 0 H4.5" stroke="#F59A3E" stroke-width="4" stroke-linecap="round"/>`});
const cara=(a,tono)=>banda(a,0,1,tono)+banda(a,0,.2,'#F6DFA9')+banda(a,.52,.68,CREMA)+migas(a,.2,11)+migas(a,.68,11)
  +`<path d="M${a[0]} ${a[1]} L${PUNTA[0]} ${PUNTA[1]} V${PUNTA[1]+ALTO} L${a[0]} ${a[1]+ALTO}Z" fill="none" ${borde()}/>`;
const contorno=`M${IZQ[0]} ${IZQ[1]} Q${IZQ[0]-3} 326 170 322 Q266 304 362 312 Q381 313 ${DER[0]} ${DER[1]} L${PUNTA[0]+7} ${PUNTA[1]-12} Q${PUNTA[0]} ${PUNTA[1]+4} ${PUNTA[0]-7} ${PUNTA[1]-12}Z`;
const porcion=`<path d="M${IZQ[0]+4} 420 L${PUNTA[0]+8} ${PUNTA[1]+ALTO+14} L${DER[0]+14} 408 V340Z" fill="#4A2A12" opacity=".28"/>
 ${cara(IZQ,BIZCOCHO)}${cara(DER,'#A94E1E')}
 <path d="${contorno}" fill="${CREMA}" ${borde(4)}/>
 <path d="M176 344 Q262 322 356 332 M186 372 Q206 388 232 392 M312 398 Q340 390 352 366 M212 424 Q262 452 322 420 M232 466 Q270 486 306 460 M250 506 Q274 520 294 500" fill="none" stroke="#F1CF8E" stroke-width="6" stroke-linecap="round"/>`;

// Media nuez vista por dentro: dos mitades con sus pliegues
const mitad=`<path d="M-3 -34 Q-12 -44 -22 -35 Q-35 -34 -33 -21 Q-43 -12 -36 -1 Q-43 11 -33 19 Q-32 33 -20 32 Q-11 41 -3 30Z" fill="#D98F3C" ${borde(4.5)}/><path d="M-9 -26 Q-20 -28 -21 -18 Q-31 -14 -25 -5 M-9 -10 Q-19 -9 -17 2 Q-29 5 -25 14 M-8 10 Q-17 13 -14 23" fill="none" stroke="#8A4A18" stroke-width="4" stroke-linecap="round"/><path d="M-26 -27 Q-30 -25 -29 -20" fill="none" stroke="#F6C27C" stroke-width="4" stroke-linecap="round"/>`;
const nuez=`<g transform="translate(270 380)"><ellipse cx="3" cy="7" rx="40" ry="37" fill="#C99A55" opacity=".55"/>${mitad}<g transform="scale(-1 1)">${mitad}</g><path d="M0 -29 V27" stroke="${TINTA}" stroke-width="5" stroke-linecap="round"/></g>`;

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:{f:presentarEn({x:270,y:470,d:porcion},{x:270,y:380,d:nuez}),seg:12,quieto:.95,caja:CAJA,a:'Una bandeja ovalada de madera en vertical, vista desde arriba. Se pone un mantel de papel de lado a lado; arriba, una servilleta blanca girada como un rombo, y a la derecha un tenedor recto con las puntas sobre la servilleta. Al final, una porción de carrot cake con la punta hacia abajo y media nuez encima.'}
};
