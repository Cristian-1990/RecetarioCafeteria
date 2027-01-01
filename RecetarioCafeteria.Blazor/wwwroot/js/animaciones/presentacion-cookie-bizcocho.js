import { rep } from './comun.js';
import { borde } from './bandeja-vertical.js';
import { azar } from './barra.js';
import { barra, mostrador } from './barra-pintada.js';
import { G } from './tostada-pintada.js';

const trozo=(x,y,g,e=1)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${e})"><path d="M-14 -10 H12 L15 9 H-12Z" fill="${G('chocolate')}" ${borde(4)}/><path d="M-8 -5 H7" stroke="#C08A60" stroke-width="3.5" stroke-linecap="round"/></g>`;

const BIZCOCHO={corteza:G('cortezaCookie'),lado:'#A9692C',miga:G('migaCookie'),a:'Un cookie bizcocho entero, con trozos de chocolate,',
  tira:n=>rep(4,i=>trozo(30+i*45+azar(n*9+i)*10,20+azar(n*9+i+50)*28,azar(n*5+i)*90,.8)),
  frente:[[-52,-48,12],[8,-62,-18],[58,-34,24],[-66,18,-10],[-10,4,18],[46,34,-14],[-34,60,22]].map(a=>trozo(...a)).join(''),
  dentro:rep(22,i=>`<path d="M${-74+azar(i)*142} ${-56+azar(i+40)*128} h7" stroke="#D29C54" stroke-width="5" stroke-linecap="round"/>`)
   +[[-50,-52,10],[-4,-66,-15],[46,-54,25],[-64,-10,-8],[-18,-20,20],[28,-16,-25],[68,-4,12],[-42,30,30],[6,24,-12],[50,36,8],[-62,64,18],[-8,62,-20],[34,68,14]].map(a=>trozo(...a)).join('')};

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:barra(BIZCOCHO),
 mostrador:mostrador(BIZCOCHO)
};
