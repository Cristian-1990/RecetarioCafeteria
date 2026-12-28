import { lin, tramo, mez, rep, vapor } from './comun.js';
import { rollo, rejilla, polvoCanela } from './cinnamon-roll.js';
import { micro } from './microondas.js';
import { CAJA, borde, presentar } from './bandeja-vertical.js';

const R=100, CANELA='#8A4B1F', SEG=18, FINAL=[250,414,1.04];
// El rollo. i: de 0 (visto desde arriba, como en la bandeja) a 1 (de lado, como dentro del microondas)
const pieza=(x,y,e,i)=>{const ry=mez(1,.42,i),alto=mez(14,66,i);return `<g transform="translate(${x} ${y}) scale(${e})"><ellipse cx="${10*(1-i)}" cy="${alto+10*(1-i)}" rx="${R}" ry="${R*ry}" fill="#4A2A12" opacity=".28"/><path d="M${-R} 0 V${alto} A${R} ${R*ry} 0 0 0 ${R} ${alto} V0Z" fill="#A8642A" ${borde()}/><g transform="scale(1 ${ry})">${rollo(0,0,R,1)}</g></g>`};

// El film que lo envuelve, en (0,0). k: de 0 (envuelto) a 1 (quitado); se va recogiendo de izquierda a derecha
const film=k=>{
  if(k>=1)return '';
  const q=lin(k,0,.75),va=lin(k,.75,1),x=mez(-128,120,q);
  return `<clipPath id="film-rollo"><rect x="${x}" y="-160" width="320" height="340"/></clipPath>${q<1?`<g clip-path="url(#film-rollo)"><path d="M-122 -6 Q-128 -70 -84 -98 Q-40 -132 14 -122 Q84 -122 108 -70 Q132 -30 120 28 Q116 88 62 114 Q8 138 -50 122 Q-108 104 -118 50Z" fill="#CBE8F4" fill-opacity=".62" stroke="#5F9DB8" stroke-width="5" stroke-linejoin="round"/><path d="M-92 -40 Q-60 -84 -18 -92 M-70 6 Q-40 -46 20 -58 M-52 74 Q10 58 48 6 M20 92 Q70 70 88 16 M44 -84 Q78 -66 86 -36" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".9"/></g>`:''}
  ${k>0?`<g opacity="${1-va}" transform="translate(${x+va*110} ${-va*60}) rotate(${va*30})"><path d="M-10 ${mez(-60,-118,Math.sin(q*3.14))} q22 26 4 52 q-20 26 4 54 q20 28 0 56 l-4 34 q34 -8 32 -46 q14 -30 -4 -58 q16 -34 -4 -62 q0 -26 -28 -30Z" fill="#DDF1F9" stroke="#5F9DB8" stroke-width="5" stroke-linejoin="round"/></g>`:''}`;
};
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
