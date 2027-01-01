import { mez, rep } from './comun.js';
import { CAJA_MOSTRADOR } from './barra.js';
import { CAJA, borde } from './bandeja-vertical.js';
import { G } from './tostada-pintada.js';
import { MOSTRADOR, presentarPintada } from './tarta-pintada.js';

// Tartaleta vista desde arriba, un poco inclinada: masa, crema de limón y el merengue en tres vueltas con la punta dorada
const vuelta=(y,r)=>`<path d="M${-r} ${y} C${-r-4} ${y-r*.62} ${-r*.5} ${y-r*.86} 0 ${y-r*.86} C${r*.5} ${y-r*.86} ${r+4} ${y-r*.62} ${r} ${y} C${r} ${y+r*.6} ${r*.5} ${y+r*.8} 0 ${y+r*.8} C${-r*.5} ${y+r*.8} ${-r} ${y+r*.6} ${-r} ${y}Z" fill="${G('merengue')}" ${borde()}/><path d="M${-r*.72} ${y+r*.28} Q${-r*.3} ${y+r*.62} ${r*.34} ${y+r*.54}" fill="none" stroke="#DCCDAE" stroke-width="6" stroke-linecap="round"/>`;
const tartaleta=`<ellipse cx="12" cy="44" rx="104" ry="92" fill="#4A2A12" opacity=".28"/><path d="M-104 0 L-86 46 A88 74 0 0 0 86 46 L104 0Z" fill="${G('tartaleta')}" ${borde()}/>${[-78,-52,-26,0,26,52,78].map(x=>`<path d="M${x} ${Math.sqrt(1-(x/104)**2)*90} L${x*.86} ${28+Math.sqrt(1-(x*.86/88)**2)*72}" stroke="#8A5320" stroke-width="4" stroke-linecap="round"/>`).join('')}
 <ellipse rx="104" ry="92" fill="#E9B66E" ${borde()}/><ellipse rx="86" ry="75" fill="${G('cremaLimon')}" ${borde(4)}/>${vuelta(-4,68)}${vuelta(-20,48)}${vuelta(-36,29)}
 <path d="M-15 -40 Q-10 -66 8 -78 Q12 -56 16 -42 Q2 -30 -15 -40Z" fill="#DE9E4C" ${borde()}/><path d="M-50 -34 q8 -14 20 -20 M38 -46 q10 8 14 18" fill="none" stroke="#DE9E4C" stroke-width="7" stroke-linecap="round"/>`;
const SITIOS=[0,1,2].flatMap(f=>[-1,0,1].map(c=>[300+c*158,236+f*184])), E=.68;

const entero=({saca})=>`<rect x="34" y="128" width="532" height="586" rx="26" fill="#7C868B" ${borde()}/><rect x="34" y="116" width="532" height="586" rx="26" fill="${G('chapa')}" ${borde()}/><rect x="56" y="138" width="488" height="542" rx="16" fill="${G('papel')}" stroke="#8C867F" stroke-width="5"/>
 ${rep(9,i=>i===1&&saca>0?'':`<g transform="translate(${SITIOS[i][0]} ${SITIOS[i][1]}) scale(${E})">${tartaleta}</g>`)}`;
const racion=({saca,viaje:k})=>`<g transform="translate(${mez(300,250,k)} ${mez(SITIOS[1][1]-34*saca,416,k)}) scale(${mez(E+.06*saca,1,k)})">${tartaleta}</g>`;

// Para el mostrador, vistas de lado: una tartaleta entera y, delante, otra partida por la mitad. (0,0) es el borde de la masa
const merengue=`<path d="M-84 4 C-98 -34 -70 -52 -58 -50 C-58 -76 -34 -86 -24 -82 C-18 -104 -4 -112 10 -122 C10 -106 16 -96 24 -84 C44 -88 60 -72 58 -50 C76 -50 96 -32 84 4Z" fill="${G('merengue')}" ${borde(7)}/><path d="M-56 -46 Q-30 -34 -6 -44 M-22 -78 Q2 -68 22 -80 M20 -38 Q42 -34 56 -46" fill="none" stroke="#DCCDAE" stroke-width="6" stroke-linecap="round"/><path d="M-10 -100 Q0 -110 10 -121 Q9 -104 18 -92 Q4 -86 -10 -100Z M-70 -44 q4 -6 11 -6 M60 -48 q10 1 16 8" fill="#DE9E4C" stroke="#DE9E4C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
const entera=`${merengue}<path d="M-96 6 L-78 76 H78 L96 6Z" fill="${G('tartaleta')}" ${borde(7)}/>${rep(7,i=>`<path d="M${(i-3)*26} 20 L${(i-3)*22} 72" stroke="#8A5320" stroke-width="5" stroke-linecap="round"/>`)}<rect x="-104" y="-8" width="208" height="20" rx="10" fill="#E9B66E" ${borde(7)}/>`;
const partida=`${merengue}<path d="M-100 0 L-82 76 H82 L100 0Z" fill="${G('tartaleta')}" ${borde(7)}/><path d="M-82 2 L-69 58 H69 L82 2Z" fill="${G('cremaLimon')}" ${borde(5)}/><path d="M-62 18 H40 M-50 36 H-8 M14 40 H52" stroke="#F3C93F" stroke-width="6" stroke-linecap="round"/>`;
const mostrador=()=>`${MOSTRADOR}<g transform="translate(142 224) scale(1.2)">${entera}</g><g transform="translate(314 280)">${partida}</g>`;

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:{f:presentarPintada({entero,racion,rotulo:'1 tartaleta',centro:[250,416],conCuchillo:true}),seg:13,quieto:.95,caja:CAJA,a:'De una bandeja de horno con tartaletas de lemon pie se coge una. Pasa entera a la bandeja ovalada de madera, en vertical, con el mantel, la servilleta blanca en rombo arriba y, a la derecha, el tenedor y el cuchillo rectos.'},
 mostrador:{f:mostrador,seg:1,quieto:0,caja:CAJA_MOSTRADOR}
};
