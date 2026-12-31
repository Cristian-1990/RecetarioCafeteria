import { rep } from './comun.js';
import { azar, barra, cima, mostrador } from './barra.js';

const semilla=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#2B2F3A"/>`;
const picada=(x,y,g,e=1)=>`<path transform="translate(${x} ${y}) rotate(${g}) scale(${e})" d="M-7 -4 L2 -7 L8 0 L2 6 L-6 5Z" fill="#D99A4E" stroke="#6B4420" stroke-width="2.5" stroke-linejoin="round"/>`;
const nuez=(x,y,g)=>`<g transform="translate(${x} ${y}) rotate(${g})"><path d="M-15 0 Q-13 -13 0 -11 Q14 -13 15 0 Q12 12 0 10 Q-13 12 -15 0Z" fill="#E2B274" stroke="#6B4420" stroke-width="3"/><path d="M-9 -2 Q-3 4 2 -2 T10 1" fill="none" stroke="#6B4420" stroke-width="2.5"/></g>`;
// Punto dentro de la miga, sin salirse por las esquinas de arriba
const migaXY=i=>{const x=-80+azar(i)*160,y0=cima(x)+26;return [x,y0+azar(i+90)*(74-y0)]};

// Por encima, media tira de amapola y media de nuez picada
const BIZCOCHO={corteza:'#8E562C',lado:'#6E3F1C',miga:'#CC9558',a:'Un banana bread entero, con amapola y nuez picada por encima,',
  tira:n=>rep(18,i=>semilla(34+azar(n*40+i)*56,(n?5:12)+azar(n*40+i+20)*(n?56:48)))+rep(11,i=>picada(108+azar(n*31+i+300)*56,(n?8:14)+azar(n*31+i+340)*(n?50:44),azar(i+n)*180)),
  dentro:rep(40,i=>{const [x,y]=migaXY(i);return i%3?`<ellipse transform="translate(${x} ${y}) rotate(${i*47})" rx="5.5" ry="3" fill="#8A5020"/>`:`<ellipse transform="translate(${x} ${y}) rotate(${i*31})" rx="6" ry="4" fill="#F3E2BC"/>`})
   +[[-46,-34,20],[24,-50,-30],[52,4,40],[-14,8,-12],[-54,48,60],[26,52,8]].map(a=>nuez(...a)).join('')
   +rep(34,i=>{const x=-84+i*2.5;return semilla(x,cima(x)+2+azar(i)*12)})+rep(15,i=>{const x=6+i*5.6;return picada(x,cima(x)+3+azar(i+60)*8,azar(i)*180,1.05)})};

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:barra(BIZCOCHO),
 mostrador:mostrador(BIZCOCHO)
};
