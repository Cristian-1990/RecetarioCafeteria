import { lin, tramo, mez, rep, vapor } from './comun.js';
import { film, rejilla, polvoCanela, rolloEntero as pieza } from './cinnamon-roll.js';
import { micro } from './microondas.js';
import { CAJA, borde, presentar } from './bandeja-vertical.js';

const R=100, CANELA='#8A4B1F', SEG=18, FINAL=[250,414,1.04];
// Aquí no se corta nada: primero se quita el film y después se calienta
const MICRO=[212,322], DENTRO=[300+(MICRO[0]-260)*1.2,400+(MICRO[1]-290)*1.2,.92];
const entero=({saca},t)=>{
  const entra=tramo(t,.145,.195),k=lin(t,.205,.325),on=k>0&&k<1?1:0;
  return `${entra>0?`<g opacity="${entra}" transform="translate(300 400) scale(1.2) translate(-260 -290)">${micro(on,'',Math.ceil(30*(1-k)),t*SEG*2)}</g>`:''}
  ${saca>0?'':pieza(mez(300,DENTRO[0],entra),mez(390,DENTRO[1],entra),mez(1.7,DENTRO[2],entra),entra)}<g transform="translate(300 390) scale(1.7)">${film(lin(t,.04,.135))}</g>`;
};
const racion=({saca,viaje:k},t)=>{const x=mez(DENTRO[0],FINAL[0],k),y=mez(DENTRO[1]-20*saca,FINAL[1],k);return pieza(x,y,mez(DENTRO[2],FINAL[2],k),1-k)+vapor(x,y-70,saca*(1-lin(t,.62,.72)),t*SEG*2)};

// Ya en la bandeja: la crema en rejilla y un toque de canela
const manga=(x,y)=>`<g transform="translate(${x} ${y}) rotate(24)"><path d="M0 0 L-12 -30 L-44 -130 Q0 -156 44 -130 L12 -30Z" fill="#FFF8E8" ${borde()}/><path d="M-34 -136 Q0 -170 34 -136 L24 -176 H-24Z" fill="#DDF0F8" ${borde()}/></g>`;
const remate=(k,t)=>{
  if(k<=0)return '';
  const crema=lin(k,.04,.6),canela=lin(k,.68,.95),[x,y,e]=FINAL;
  // La punta de la manga va al final de la línea que se está echando
  const j=Math.min(9,Math.floor(crema*10)),u=crema*10-j,a=(j<5?45:-45)*Math.PI/180,f=((j%5)-2)*R*.4,l=mez(-1,1,u)*Math.sqrt(R*R*.88-f*f);
  return `<g transform="translate(${x} ${y}) scale(${e})">${rejilla(R,crema,11)}${polvoCanela(R,canela,1.1)}</g>
  ${crema>0&&crema<1?manga(x+e*(l*Math.cos(a)-f*Math.sin(a)),y+e*(l*Math.sin(a)+f*Math.cos(a))):''}
  ${canela>0&&canela<1?rep(18,i=>{const v=(k*9+i*.137)%1;return `<circle cx="${x+((i*53)%150)-75}" cy="${mez(y-170,y+40,v)}" r="${3+i%2}" fill="${CANELA}"/>`}):''}`;
};

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:{f:presentar({entero,racion,remate,rotulo:t=>t<.145?'Quita el film':'30 segundos al máximo',centro:[250,414],conCuchillo:true,
  ritmo:[[0,0],[.42,.38],[.64,.72],[.88,.8],[1,1]]}),seg:SEG,quieto:.97,caja:CAJA,a:'A un cinnamon roll envuelto se le quita el film y se calienta 30 segundos en el microondas a máxima potencia. Pasa a la bandeja ovalada de madera, en vertical, con el mantel, la servilleta blanca en rombo arriba y, a la derecha, el tenedor y el cuchillo rectos. Ya en la bandeja se le pone la crema en rejilla y un toque de canela.'}
};
