import { rep } from './comun.js';
import { CAJA } from './bandeja-vertical.js';
import { G } from './tostada-pintada.js';
import { NUEZ, hebra } from './tarta-pintada.js';
import { tartaEnMostrador, tartaRedonda } from './tarta-redonda.js';

const ONDA='#E9CD94';
// Hebras de zanahoria y trocitos de nuez en las dos capas de bizcocho
const migas=p=>[.2,.68].map(w=>rep(11,i=>{const [x,y]=p((i+1.1)/12.1,w+.07+((i*.618)%1)*.2);return i%3===2?`<circle cx="${x}" cy="${y}" r="3.4" fill="${i%2?'#5E2A42':'#F0C487'}"/>`:hebra(x,y,i*67%180,.42)})).join('');

const CARROT={
 raciones:12, lado:G('cremaTarta'), arriba:G('cremaArriba'), encima:NUEZ, migas,
 capas:[[0,1,G('bizcocho'),'#94491C'],[0,.2,'#FFF1CE','#EFD49C'],[.52,.68,'#FFF1CE','#EFD49C']],
 adorno:`<path d="M176 344 Q262 322 356 332 M186 372 Q206 388 232 392 M312 398 Q340 390 352 366 M212 424 Q262 452 322 420 M232 466 Q270 486 306 460 M250 506 Q274 520 294 500" fill="none" stroke="${ONDA}" stroke-width="6" stroke-linecap="round"/>`,
 adornoEntera:`<path d="M300 430 m-84 0 a84 84 0 0 1 150 -50 M384 440 a84 84 0 0 1 -150 44 M300 430 m-34 6 a34 34 0 0 1 62 -20" fill="none" stroke="${ONDA}" stroke-width="7" stroke-linecap="round"/>`
};

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:{f:tartaRedonda(CARROT)({}),seg:14,quieto:.95,caja:CAJA,a:'Una carrot cake entera, vista desde arriba, se marca con una cruz recta que la divide en cuartos, y uno de los cuartos se divide en 3. Un cuchillo corta una y pasa a la bandeja ovalada de madera, en vertical: el mantel de lado a lado, la servilleta blanca en rombo arriba y el tenedor recto a la derecha, con las puntas sobre la servilleta. La porción queda con la punta hacia abajo y media nuez encima.'},
 mostrador:tartaEnMostrador(CARROT)
};
