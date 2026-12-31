// Presentación de lo que se sirve en plato: las tostadas y el Cheesegg, vistos desde arriba.
import { lin, tramo, mez, sello } from './comun.js';
import { plato } from './tostada.js';
import { DEGRADADOS, servido, servidoSolo } from './tostada-pintada.js';
import { LISTA as AGUACATE } from './tostada-aguacate.js';
import { LISTA as PESTO } from './tostada-pesto-rosso.js';
import { LISTA as HUMMUS } from './tostada-hummus.js';
import { LISTA as CACAHUETE } from './tostada-cacahuete.js';
import { servidaBombay } from './tostada-bombay.js';
import { cheesegg } from './croissant-cheesegg.js';
import { cubiertosEnServilleta } from './bandeja-vertical.js';

const CAJA='0 0 760 620', X=280, Y=330;
// Llega el plato, encima va lo demás y al lado, la servilleta con los cubiertos. El plato mide 236 de radio y aquí se agranda
const FIN=.8;
const enElPlato=(fondo,dentro)=>real=>{const t=lin(real,0,FIN),p=tramo(t,.01,.12),c=tramo(real,FIN,.88);
  return `<g transform="translate(${X} ${Y}) scale(${1.1*mez(1.15,1,p)})" opacity="${Math.min(1,p*2)}">${fondo(0,0)}${dentro(t)}</g>
  ${c>0?`<g opacity="${Math.min(1,c*3)}" transform="translate(${mez(860,654,c)} ${Y+14}) scale(.88)">${cubiertosEnServilleta}</g>`:''}${sello(706,52,tramo(real,.91,.95))}`};
const TODO={aguacate:1,h:1,s:1,tajin:1,sesamo:1};

// Las tostadas, pintadas, llegan ya en su plato
const pintado=dentro=>enElPlato(()=>DEGRADADOS,t=>`<g transform="translate(6 20) scale(1.6)">${dentro(t)}</g>`);
// Las dos tostadas y, como toque final, el tarro de sal y la lima
const conSal=(lista,que)=>({f:pintado(t=>servido(lista,tramo(t,.14,.32),tramo(t,.26,.44),tramo(t,.52,.64),tramo(t,.68,.8))),seg:8.5,quieto:.98,caja:CAJA,a:`Dos tostadas de ${que} se colocan en un plato negro redondo. Al lado, un tarro pequeño de sal del Himalaya y un trozo de lima. Junto al plato, una servilleta con el tenedor y el cuchillo.`});

/* ================= Lo que usa la app ================= */
export const pasos={
 aguacate:conSal(AGUACATE,'aguacate con tomate, queso feta y sésamo'),
 pesto:conSal(PESTO,'aguacate y pesto rosso'),
 hummus:conSal(HUMMUS,'hummus con arándanos, queso feta y rúcula'),
 cacahuete:{f:pintado(t=>servidoSolo(CACAHUETE,tramo(t,.16,.42),tramo(t,.4,.66))),seg:6.5,quieto:.98,caja:CAJA,a:'Dos tostadas de crema de cacahuete con plátano se colocan en un plato negro redondo, una junto a la otra. Junto al plato, una servilleta con el tenedor y el cuchillo.'},
 bombay:{f:pintado(t=>servidaBombay(lin(t,.16,.38),tramo(t,.45,.62),lin(t,.68,.86))),seg:11,quieto:.98,caja:CAJA,a:'En un plato blanco y gris claro se riega un poco de aceite, se pone la tostada Bombay encima y se colocan brotes alrededor. Junto al plato, una servilleta con el tenedor y el cuchillo.'},
 cheesegg:{f:enElPlato(plato,t=>{const p=tramo(t,.2,.64);return cheesegg(mez(-560,0,p),0,1.32,TODO)}),seg:6.5,quieto:.98,caja:CAJA,a:'El Cheesegg se coloca en un plato negro redondo. Junto al plato, una servilleta con el tenedor y el cuchillo.'}
};
