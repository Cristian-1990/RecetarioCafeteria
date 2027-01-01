import { rep } from './comun.js';
import { TINTA } from './bandeja-vertical.js';
import { azar } from './barra.js';
import { barra, cima, mostrador } from './barra-pintada.js';
import { G } from './tostada-pintada.js';

const semilla=(x,y,g)=>`<ellipse transform="translate(${x} ${y}) rotate(${g})" rx="4" ry="2.8" fill="#28304F"/>`;
// Glaseado: solo por encima, sin bajar por los lados
const arco='M'+[...Array(25)].map((_,i)=>{const x=-86+i*172/24;return `${x.toFixed(1)} ${(cima(x)+4).toFixed(1)}`}).join(' L');

const BIZCOCHO={corteza:G('cortezaLimon'),lado:'#B9832F',miga:G('migaLimon'),a:'Un Juan de limón entero, con glaseado y amapola por encima,',
  tira:n=>`<path d="M20 ${n?-1:22} Q12 ${n?16:34} 18 32 Q8 48 20 ${n===7?52:66} H176 Q188 48 178 32 Q186 16 176 ${n?-1:18} ${n?'':'Q170 9 150 9 H46 Q24 9 20 22'}Z" fill="#FFFDF2"/>`+rep(11,i=>semilla(32+azar(n*30+i)*132,(n?6:16)+azar(n*30+i+15)*(n?44:40),i*50)),
  dentro:rep(34,i=>{const x=-76+azar(i)*152,y0=cima(x)+36;return semilla(x,y0+azar(i+90)*(72-y0),i*47)})
   +`<path d="${arco}" fill="none" stroke="${TINTA}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="${arco}" fill="none" stroke="#FFFDF2" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`
   +rep(17,i=>{const x=-80+i*10;return semilla(x,cima(x)+azar(i+7)*8,i*50)})};

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:barra(BIZCOCHO),
 mostrador:mostrador(BIZCOCHO)
};
