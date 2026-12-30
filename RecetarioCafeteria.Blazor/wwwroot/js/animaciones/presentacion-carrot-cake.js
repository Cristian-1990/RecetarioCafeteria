import { rep } from './comun.js';
import { CAJA, TINTA, borde } from './bandeja-vertical.js';
import { tartaEnMostrador, tartaRedonda } from './tarta-redonda.js';

const CREMA='#FFEFC9', ONDA='#F1CF8E';
// Hebras de zanahoria y trocitos de nuez en las dos capas de bizcocho
const migas=p=>[.2,.68].map(w=>rep(11,i=>{const [x,y]=p((i+1.1)/12.1,w+.07+((i*.618)%1)*.2);return i%3===2?`<circle cx="${x}" cy="${y}" r="3.2" fill="#7E3512"/>`:`<path transform="translate(${x} ${y}) rotate(${i*67%180})" d="M-4.5 0 H4.5" stroke="#F59A3E" stroke-width="4" stroke-linecap="round"/>`})).join('');

// Media nuez vista por dentro: dos mitades con sus pliegues
const mitad=`<path d="M-3 -34 Q-12 -44 -22 -35 Q-35 -34 -33 -21 Q-43 -12 -36 -1 Q-43 11 -33 19 Q-32 33 -20 32 Q-11 41 -3 30Z" fill="#D98F3C" ${borde(4.5)}/><path d="M-9 -26 Q-20 -28 -21 -18 Q-31 -14 -25 -5 M-9 -10 Q-19 -9 -17 2 Q-29 5 -25 14 M-8 10 Q-17 13 -14 23" fill="none" stroke="#8A4A18" stroke-width="4" stroke-linecap="round"/><path d="M-26 -27 Q-30 -25 -29 -20" fill="none" stroke="#F6C27C" stroke-width="4" stroke-linecap="round"/>`;
const nuez=`<ellipse cx="3" cy="7" rx="40" ry="37" fill="#C99A55" opacity=".55"/>${mitad}<g transform="scale(-1 1)">${mitad}</g><path d="M0 -29 V27" stroke="${TINTA}" stroke-width="5" stroke-linecap="round"/>`;

const CARROT={
 raciones:12, lado:'#F1D79C', arriba:CREMA, encima:nuez, migas,
 capas:[[0,1,'#C4622A','#A94E1E'],[0,.2,'#F6DFA9','#F6DFA9'],[.52,.68,CREMA,CREMA]],
 adorno:`<path d="M176 344 Q262 322 356 332 M186 372 Q206 388 232 392 M312 398 Q340 390 352 366 M212 424 Q262 452 322 420 M232 466 Q270 486 306 460 M250 506 Q274 520 294 500" fill="none" stroke="${ONDA}" stroke-width="6" stroke-linecap="round"/>`,
 adornoEntera:`<path d="M300 430 m-84 0 a84 84 0 0 1 150 -50 M384 440 a84 84 0 0 1 -150 44 M300 430 m-34 6 a34 34 0 0 1 62 -20" fill="none" stroke="${ONDA}" stroke-width="7" stroke-linecap="round"/>`
};

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:{f:tartaRedonda(CARROT)({}),seg:14,quieto:.95,caja:CAJA,a:'Una carrot cake entera, vista desde arriba, se marca con una cruz recta que la divide en cuartos, y uno de los cuartos se divide en 3. Un cuchillo corta una y pasa a la bandeja ovalada de madera, en vertical: el mantel de lado a lado, la servilleta blanca en rombo arriba y el tenedor recto a la derecha, con las puntas sobre la servilleta. La porción queda con la punta hacia abajo y media nuez encima.'},
 mostrador:tartaEnMostrador(CARROT)
};
