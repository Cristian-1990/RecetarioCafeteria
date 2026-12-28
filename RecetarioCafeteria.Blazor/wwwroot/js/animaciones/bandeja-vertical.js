// La bandeja de las presentaciones: vertical y vista desde arriba, para enseñar dónde va cada cosa.
// Todo se dibuja ya en su sitio, en una caja de 600 x 800.
import { lin, tramo, mez, rep, sello } from './comun.js';

export const CAJA='0 0 600 800';
export const TINTA='#2A1A12';
export const borde=(g=5)=>`stroke="${TINTA}" stroke-width="${g}" stroke-linejoin="round" stroke-linecap="round"`;

const vetas=[[-150,190],[-118,250],[-84,290],[-48,318],[-14,326],[22,324],[58,312],[92,284],[124,240],[154,184]];
const bandeja=`<ellipse cx="300" cy="409" rx="226" ry="369" fill="#A9602B" ${borde(6)}/><ellipse cx="300" cy="400" rx="226" ry="369" fill="#E2A05C" ${borde(6)}/>
 <ellipse cx="300" cy="400" rx="203" ry="344" fill="#DB9450" stroke="#B87033" stroke-width="5"/><path d="M104 470 A203 344 0 0 0 496 470" fill="none" stroke="#EDB677" stroke-width="5" stroke-linecap="round"/>
 <path d="${vetas.map(([x,a],i)=>`M${300+x} ${400-a} q${i%2?9:-9} ${a*.5} 0 ${a} t0 ${a}`).join(' ')}" fill="none" stroke="#C67F3F" stroke-width="2.5" stroke-linecap="round" opacity=".75"/>`;

// Mantel: papel de periódico apaisado, casi tan ancho como la bandeja
const renglones=(x,y,w,n)=>rep(n,i=>`<path d="M${x} ${y+i*12} h${i===n-1?w*.6:w-(i*7)%8}" stroke="#AD9C84" stroke-width="5"/>`);
const mantel=`<path d="M96 264 H505 V552 H96Z" fill="#7A431C" opacity=".35"/><path d="M96 259 H505 V544 H96Z" fill="#EBDCC6" ${borde()}/>
 <text x="114" y="306" font-size="36" fill="#34402F">El Diario</text><path d="M114 319 H290" stroke="#34402F" stroke-width="4"/>
 ${renglones(114,338,62,17)}${renglones(188,338,62,17)}${renglones(262,338,62,17)}${renglones(336,280,58,21)}${renglones(452,336,42,5)}${renglones(400,496,94,4)}
 <path d="M452 286 h32 q0 26 -16 26 q-16 0 -16 -26Z M484 291 q11 0 9 8 q-2 7 -12 6 M446 317 h44" fill="#34402F" stroke="#34402F" stroke-width="3" stroke-linecap="round"/>
 <path d="M400 404 H494 V482 H400Z" fill="#CDBFA6"/><path d="M400 482 V448 h14 v-14 h12 v14 h14 v10 h12 v-22 l9 -12 l9 12 v12 h12 v-14 h12 V482Z" fill="#8B8468"/>`;

// Servilleta blanca cuadrada, girada como un rombo
const servilleta=`<path d="M300 34 L449 167 L300 302 L151 167Z" fill="#7A431C" opacity=".3"/><path d="M300 26 L449 159 L300 294 L151 159Z" fill="#FFFCF6" ${borde()}/><path d="M168 161 L300 280 L432 161" fill="none" stroke="#EADFD0" stroke-width="4" stroke-linejoin="round"/>`;

// Tenedor recto, con las puntas arriba
const tenedor=`<path d="M393 152 Q393 146 398 146 Q402 146 403 152 L404 222 H411 L412 152 Q412 146 416.5 146 Q421 146 421 152 V222 H429 V152 Q429 146 433.5 146 Q438 146 438 152 L439 222 H446 L447 152 Q448 146 452 146 Q457 146 457 152 L458 238 Q458 268 440 281 Q433 288 434 304 L444 604 Q444 632 425 632 Q406 632 406 604 L416 304 Q417 288 410 281 Q392 268 392 238Z"`;
const cubierto=`<g transform="translate(9 9)" opacity=".28">${tenedor} fill="#4A2A12"/></g>${tenedor} fill="#C6C0BA" ${borde()}/><path d="M402 236 Q403 258 417 269 M424 306 L417 604" fill="none" stroke="#F4F1ED" stroke-width="6" stroke-linecap="round"/><path d="M448 240 Q447 258 437 268 M431 330 L435 602" fill="none" stroke="#98918B" stroke-width="5" stroke-linecap="round"/>`;

// Baja hasta la bandeja: llega más grande y se queda en su sitio. v: de 0 a 1; (x,y): su centro
const posar=(v,x,y,d)=>v<=0?'':`<g opacity="${Math.min(1,v*3)}" transform="translate(${x} ${mez(y-70,y,v)}) scale(${mez(1.18,1,v)}) translate(${-x} ${-y})">${d}</g>`;

// plato y remate: dibujo y centro de lo que se sirve y de lo que lleva encima, que cae al final
export const presentarEn=(plato,remate)=>t=>{
  const v=(a,b)=>tramo(t,a,b);
  return `<g opacity="${Math.min(1,v(0,.08)*2)}" transform="translate(0 ${mez(120,0,v(0,.08))})">${bandeja}</g>
  ${posar(v(.12,.2),300,400,mantel)}${posar(v(.23,.31),300,160,servilleta)}${posar(v(.34,.43),425,390,cubierto)}
  ${posar(v(.46,.55),plato.x,plato.y,plato.d)}${posar(v(.6,.67),remate.x,remate.y,remate.d)}${sello(536,74,lin(t,.7,.75))}`;
};
