import { lin, mez, rep } from './comun.js';
import { rollo, rejilla, polvoCanela } from './cinnamon-roll.js';
import { CAJA, borde, presentar } from './bandeja-vertical.js';

const R=100, E=.84, CANELA='#8A4B1F', SITIOS=[[186,268],[414,268],[186,500],[414,500]];
// El rollo visto desde arriba, con la crema en rejilla (crema) y el toque de canela (canela), de 0 a 1
const pieza=(crema,canela)=>`<circle cx="10" cy="24" r="${R}" fill="#4A2A12" opacity=".28"/><circle cy="14" r="${R}" fill="#A8642A" ${borde()}/>${rollo(0,0,R,1)}${rejilla(R,crema,11)}${polvoCanela(R,canela,1.1)}`;
const manga=(x,y)=>`<g transform="translate(${x} ${y}) rotate(24)"><path d="M0 0 L-12 -30 L-44 -130 Q0 -156 44 -130 L12 -30Z" fill="#FFF8E8" ${borde()}/><path d="M-34 -136 Q0 -170 34 -136 L24 -176 H-24Z" fill="#DDF0F8" ${borde()}/></g>`;

// Aquí no se corta nada: donde las tartas llevan las marcas y el corte, se pone la crema y la canela
const entero=({marca,corte,saca},t)=>{
  const crema=(lin(marca,.2,1)+lin(corte,0,.45))/2,canela=lin(corte,.55,.95),[x,y]=SITIOS[0],g=Math.sin(t*230);
  return `<rect x="50" y="138" width="500" height="516" rx="26" fill="#7E7A76" ${borde()}/><rect x="50" y="126" width="500" height="516" rx="26" fill="#B9B4AE" ${borde()}/><rect x="72" y="148" width="456" height="472" rx="16" fill="#F7EFDF" stroke="#8C867F" stroke-width="5"/>
  ${rep(4,i=>!i&&saca>0?'':`<g transform="translate(${SITIOS[i]}) scale(${E})">${pieza(i?0:crema,i?0:canela)}</g>`)}
  ${crema>0&&crema<1?manga(x+g*52,y+mez(-50,50,(crema*2)%1)):''}
  ${canela>0&&canela<1?rep(18,i=>{const v=(t*40+i*.137)%1;return `<circle cx="${x+((i*53)%150)-75}" cy="${mez(y-150,y+40,v)}" r="${3+i%2}" fill="${CANELA}"/>`}):''}`;
};
const racion=({saca,viaje:k})=>`<g transform="translate(${mez(SITIOS[0][0],250,k)} ${mez(SITIOS[0][1]-30*saca,414,k)}) scale(${mez(E+.05*saca,1.04,k)})">${pieza(1,1)}</g>`;

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:{f:presentar({entero,racion,rotulo:'Crema y canela',centro:[250,414],conCuchillo:true}),seg:13,quieto:.95,caja:CAJA,a:'Sobre un cinnamon roll recién horneado se dibuja una rejilla de crema y cae un toque de canela. Pasa a la bandeja ovalada de madera, en vertical, con el mantel, la servilleta blanca en rombo arriba y, a la derecha, el tenedor y el cuchillo rectos.'}
};
