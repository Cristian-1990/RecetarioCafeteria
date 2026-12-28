// Presentación de lo que se sirve en plato: las tostadas y el Cheesegg, vistos desde arriba.
import { lin, tramo, mez, rep, sello } from './comun.js';
import { montado, plato, tosta } from './tostada.js';
import { LISTA as AGUACATE } from './tostada-aguacate.js';
import { LISTA as PESTO } from './tostada-pesto-rosso.js';
import { LISTA as HUMMUS } from './tostada-hummus.js';
import { LISTA as CACAHUETE } from './tostada-cacahuete.js';
import { bombay, corona, dibujos as BOMBAY, enPlato, plato as platoClaro } from './tostada-bombay.js';
import { cheesegg } from './croissant-cheesegg.js';

const CAJA='0 0 600 620', X=300, Y=330;
// Llega el plato y encima va lo demás. El plato mide 236 de radio y aquí se agranda
const enElPlato=(fondo,dentro,tic)=>t=>{const p=tramo(t,.01,.12);
  return `<g transform="translate(${X} ${Y}) scale(${1.1*mez(1.15,1,p)})" opacity="${Math.min(1,p*2)}">${fondo(0,0)}${dentro(t)}</g>${sello(546,58,tramo(t,...tic))}`};
const TODO={aguacate:1,h:1,s:1,tajin:1,sesamo:1};

// Las dos tostadas y, como toque final, el tarro de sal y la lima
const conSal=(lista,que)=>({f:enElPlato(plato,t=>montado(lista,0,0,tramo(t,.14,.32),tramo(t,.26,.44),tramo(t,.52,.64),tramo(t,.68,.8)),[.86,.92]),seg:7,quieto:.96,caja:CAJA,a:`Dos tostadas de ${que} se colocan en un plato negro redondo. Al lado, un tarro pequeño de sal del Himalaya y un trozo de lima.`});
const cacahuete=t=>{const a=tramo(t,.16,.42),b=tramo(t,.4,.66);return tosta(mez(-560,0,a),-76,1.28,mez(-30,-5,a),'pa',CACAHUETE)+tosta(mez(-560,0,b),76,1.28,mez(30,-5,b),'pb',CACAHUETE)};
// Un poco de aceite en el plato, la tostada encima y los brotes alrededor
function conBrotes(t){
  const k=lin(t,.16,.38),o=tramo(t,.13,.17)*(1-tramo(t,.38,.42)),p=tramo(t,.45,.62),b=lin(t,.68,.86),[x,y]=enPlato(k);
  return `${k>0?`<path opacity="${mez(1,.3,p)}" d="${rep(Math.ceil(k*120)+1,i=>`${i?'L':'M'}${enPlato(Math.min(k,i/120)).map(n=>n.toFixed(1)).join(' ')} `)}" fill="none" stroke="#EFC64A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`:''}
  ${o>0?`<g opacity="${o}"><path d="M${x} ${y} V${y-60}" stroke="#F2C230" stroke-width="5" stroke-linecap="round"/><g transform="translate(${x+52} ${y-80}) rotate(-110) scale(1.1)">${BOMBAY.aceite}</g></g>`:''}
  ${p>0?bombay(mez(-600,0,p),0,1.42,mez(-30,-6,p),{...TODO,aguacate:15}):''}${b>0?corona(b):''}`;
}

/* ================= Lo que usa la app ================= */
export const pasos={
 aguacate:conSal(AGUACATE,'aguacate con tomate, queso feta y sésamo'),
 pesto:conSal(PESTO,'aguacate y pesto rosso'),
 hummus:conSal(HUMMUS,'hummus con arándanos, queso feta y rúcula'),
 cacahuete:{f:enElPlato(plato,cacahuete,[.74,.82]),seg:5,quieto:.94,caja:CAJA,a:'Dos tostadas de crema de cacahuete con plátano se colocan en un plato negro redondo, una junto a la otra.'},
 bombay:{f:enElPlato(platoClaro,conBrotes,[.9,.95]),seg:9,quieto:.98,caja:CAJA,a:'En un plato blanco y gris claro se riega un poco de aceite, se pone la tostada Bombay encima y se colocan brotes alrededor.'},
 cheesegg:{f:enElPlato(plato,t=>{const p=tramo(t,.2,.64);return cheesegg(mez(-560,0,p),0,1.32,TODO)},[.74,.82]),seg:5,quieto:.94,caja:CAJA,a:'El Cheesegg se coloca en un plato negro redondo, sin nada más.'}
};
