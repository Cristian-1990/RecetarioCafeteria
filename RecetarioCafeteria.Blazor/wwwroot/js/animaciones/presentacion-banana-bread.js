import { rep } from './comun.js';
import { azar } from './barra.js';
import { barra, cima, mostrador } from './barra-pintada.js';
import { G } from './tostada-pintada.js';
import { trozoNuez } from './tarta-pintada.js';

const semilla=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#28304F"/>`;
const picada=(x,y,g,e=1)=>`<path transform="translate(${x} ${y}) rotate(${g}) scale(${e})" d="M-7 -4 L2 -7 L8 0 L2 6 L-6 5Z" fill="#D99A4E" stroke="#6B3A14" stroke-width="2.5" stroke-linejoin="round"/>`;
// Punto dentro de la miga, sin salirse por las esquinas de arriba
const migaXY=i=>{const x=-80+azar(i)*160,y0=cima(x)+26;return [x,y0+azar(i+90)*(74-y0)]};

// Por encima, media tira de amapola y media de nuez picada
const BIZCOCHO={corteza:G('cortezaPlatano'),lado:'#6E3F1C',miga:G('migaPlatano'),a:'Un banana bread entero, con amapola y nuez picada por encima,',
  tira:n=>rep(18,i=>semilla(34+azar(n*40+i)*56,(n?5:12)+azar(n*40+i+20)*(n?56:48)))+rep(32,i=>picada(106+azar(n*31+i+300)*60,(n?6:12)+azar(n*31+i+340)*(n?54:48),azar(i+n)*180,.55)),
  dentro:rep(40,i=>{const [x,y]=migaXY(i);return i%3?`<ellipse transform="translate(${x} ${y}) rotate(${i*47})" rx="5.5" ry="3" fill="#BC7830" stroke="#6E3F14" stroke-width="1.2"/>`:`<ellipse transform="translate(${x} ${y}) rotate(${i*31})" rx="6" ry="4" fill="#F8E7BE" stroke="#A07A3E" stroke-width="1.4"/>`})
   +[[-46,-34,20],[-8,-40,75],[40,-22,130],[-30,10,-80],[8,34,95],[24,-50,-30],[52,4,40],[-14,8,-12],[-54,48,60],[26,52,8]].map(a=>trozoNuez(...a,.62)).join('')
   +rep(34,i=>{const x=-84+i*2.5;return semilla(x,cima(x)+2+azar(i)*12)})+rep(36,i=>{const x=5+i*2.3;return picada(x,cima(x)+2+azar(i+60)*11,azar(i)*180,.55)})};

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:barra(BIZCOCHO),
 mostrador:mostrador(BIZCOCHO)
};
