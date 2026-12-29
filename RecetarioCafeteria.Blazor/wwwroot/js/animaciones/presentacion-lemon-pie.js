import { mez, rep } from './comun.js';
import { CAJA, borde, presentar } from './bandeja-vertical.js';

// Tartaleta vista desde arriba, un poco inclinada: masa, crema de limón y el merengue en tres vueltas con la punta dorada
const vuelta=(y,r,c)=>`<path d="M${-r} ${y} C${-r-4} ${y-r*.62} ${-r*.5} ${y-r*.86} 0 ${y-r*.86} C${r*.5} ${y-r*.86} ${r+4} ${y-r*.62} ${r} ${y} C${r} ${y+r*.6} ${r*.5} ${y+r*.8} 0 ${y+r*.8} C${-r*.5} ${y+r*.8} ${-r} ${y+r*.6} ${-r} ${y}Z" fill="${c}" ${borde()}/><path d="M${-r*.72} ${y+r*.28} Q${-r*.3} ${y+r*.62} ${r*.34} ${y+r*.54}" fill="none" stroke="#E6D9BE" stroke-width="6" stroke-linecap="round"/>`;
const tartaleta=`<ellipse cx="12" cy="44" rx="104" ry="92" fill="#4A2A12" opacity=".28"/><path d="M-104 0 L-86 46 A88 74 0 0 0 86 46 L104 0Z" fill="#C98A45" ${borde()}/>${[-78,-52,-26,0,26,52,78].map(x=>`<path d="M${x} ${Math.sqrt(1-(x/104)**2)*90} L${x*.86} ${28+Math.sqrt(1-(x*.86/88)**2)*72}" stroke="#8A5320" stroke-width="4" stroke-linecap="round"/>`).join('')}
 <ellipse rx="104" ry="92" fill="#E2AA60" ${borde()}/><ellipse rx="86" ry="75" fill="#FDE278" ${borde(4)}/>${vuelta(-4,68,'#FFFFFF')}${vuelta(-20,48,'#FFFBF0')}${vuelta(-36,29,'#FBEBCB')}
 <path d="M-15 -40 Q-10 -66 8 -78 Q12 -56 16 -42 Q2 -30 -15 -40Z" fill="#E9B768" ${borde()}/><path d="M-50 -34 q8 -14 20 -20 M38 -46 q10 8 14 18" fill="none" stroke="#E9B768" stroke-width="7" stroke-linecap="round"/>`;
const SITIOS=[0,1,2].flatMap(f=>[-1,0,1].map(c=>[300+c*158,236+f*184])), E=.68;

const entero=({saca})=>`<rect x="34" y="128" width="532" height="586" rx="26" fill="#7E7A76" ${borde()}/><rect x="34" y="116" width="532" height="586" rx="26" fill="#B9B4AE" ${borde()}/><rect x="56" y="138" width="488" height="542" rx="16" fill="#F7EFDF" stroke="#8C867F" stroke-width="5"/>
 ${rep(9,i=>i===1&&saca>0?'':`<g transform="translate(${SITIOS[i][0]} ${SITIOS[i][1]}) scale(${E})">${tartaleta}</g>`)}`;
const racion=({saca,viaje:k})=>`<g transform="translate(${mez(300,250,k)} ${mez(SITIOS[1][1]-34*saca,416,k)}) scale(${mez(E+.06*saca,1,k)})">${tartaleta}</g>`;

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:{f:presentar({entero,racion,rotulo:'1 tartaleta',centro:[250,416],conCuchillo:true}),seg:13,quieto:.95,caja:CAJA,a:'De una bandeja de horno con tartaletas de lemon pie se coge una. Pasa entera a la bandeja ovalada de madera, en vertical, con el mantel, la servilleta blanca en rombo arriba y, a la derecha, el tenedor y el cuchillo rectos.'}
};
