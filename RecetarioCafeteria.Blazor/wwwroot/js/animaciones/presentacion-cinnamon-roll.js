import { lin, tramo, mez, rep } from './comun.js';
import { CAJA } from './bandeja-vertical.js';
import { film, rejilla, puntaRejilla, polvoCanela, MANGA, rolloEntero as pieza } from './cinnamon-roll.js';
import { micro } from './microondas-pintado.js';
import { en, presentarPintada, vapor } from './tarta-pintada.js';

const R=100, SEG=18, FINAL=[250,414,1.04];
// Aquí no se corta nada: primero se quita el film y después se calienta
const DENTRO=[300+(221-270)*1.2,400+(302-290)*1.2,1.01];
const entero=({saca},t)=>{
  const entra=tramo(t,.145,.195),k=lin(t,.205,.325),on=k>0&&k<1?1:0;
  return `${entra>0?`<g opacity="${entra}" transform="translate(300 400) scale(1.2) translate(-270 -290)">${micro(on,'',Math.ceil(30*(1-k)),t*SEG*2)}</g>`:''}
  ${saca>0?'':pieza(mez(300,DENTRO[0],entra),mez(390,DENTRO[1],entra),mez(1.7,DENTRO[2],entra),entra)}<g transform="translate(300 390) scale(1.7)">${film(lin(t,.04,.135))}</g>`;
};
const racion=({saca,viaje:k},t)=>{const x=mez(DENTRO[0],FINAL[0],k),y=mez(DENTRO[1]-20*saca,FINAL[1],k);return pieza(x,y,mez(DENTRO[2],FINAL[2],k),1-k)+vapor(x,y-70,saca*(1-lin(t,.62,.72)),t*SEG*2)};
// Ya en la bandeja: la crema en rejilla y un toque de canela
const remate=(k,t)=>{
  if(k<=0)return '';
  const crema=lin(k,.04,.6),canela=lin(k,.68,.95),[x,y,e]=FINAL,[px,py]=puntaRejilla(R,crema);
  return `<g transform="translate(${x} ${y}) scale(${e})">${rejilla(R,crema,11)}${polvoCanela(R,canela,1.1)}</g>${crema>0&&crema<1?en(x+e*px,y+e*py,MANGA,1,24):''}
  ${canela>0&&canela<1?rep(18,i=>{const v=(k*9+i*.137)%1;return `<circle cx="${x+((i*53)%150)-75}" cy="${mez(y-170,y+40,v)}" r="${3+i%2}" fill="#8A4B1F"/>`}):''}`;
};

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:{f:presentarPintada({entero,racion,remate,rotulo:t=>t<.145?'Quita el film':'30 segundos al máximo',centro:[250,414],conCuchillo:true,
  ritmo:[[0,0],[.42,.38],[.64,.72],[.88,.8],[1,1]]}),seg:SEG,quieto:.97,caja:CAJA,a:'A un cinnamon roll envuelto se le quita el film y se calienta 30 segundos en el microondas a máxima potencia. Pasa a la bandeja ovalada de madera, en vertical, con el mantel, la servilleta blanca en rombo arriba y, a la derecha, el tenedor y el cuchillo rectos. Ya en la bandeja se le pone la crema en rejilla y un toque de canela.'}
};
