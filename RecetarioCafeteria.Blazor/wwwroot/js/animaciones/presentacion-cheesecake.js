import { CAJA } from './bandeja-vertical.js';
import { tartaEnMostrador, tartaRedonda } from './tarta-redonda.js';

const DULCE='#C47834', BRILLO='#E3A15C';
const CHEESECAKE={
 raciones:12, lado:'#A86F3A', arriba:DULCE,
 // Dulce de leche, crema de queso y galleta
 capas:[[0,.16,'#A85F24','#8F4F1C'],[.16,.76,'#FFF3D2','#F3DFB0'],[.76,1,'#BA8046','#96602E']],
 adorno:`<path d="M178 342 Q262 322 350 331 M196 376 Q250 400 330 372 M226 436 Q266 454 306 430 M250 492 Q272 504 290 488" fill="none" stroke="${BRILLO}" stroke-width="6" stroke-linecap="round"/>`,
 adornoEntera:`<circle cx="300" cy="430" r="196" fill="none" stroke="#A85F24" stroke-width="5"/><path d="M300 430 m-150 0 a150 150 0 0 1 120 -146 M450 440 a150 150 0 0 1 -118 138 M300 430 m-84 0 a84 84 0 0 1 150 -50 M384 440 a84 84 0 0 1 -150 44" fill="none" stroke="${BRILLO}" stroke-width="8" stroke-linecap="round"/>`
};

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:{f:tartaRedonda(CHEESECAKE)({}),seg:14,quieto:.95,caja:CAJA,a:'Una cheesecake entera, cubierta de dulce de leche, se marca con una cruz recta que la divide en cuartos, y uno de los cuartos se divide en 3. Un cuchillo corta una y pasa a la bandeja ovalada de madera, en vertical, con el mantel, la servilleta blanca en rombo arriba y el tenedor recto a la derecha. La porción queda con la punta hacia abajo.'},
 mostrador:tartaEnMostrador(CHEESECAKE)
};
