// Lo que comparten los bizcochos de molde alargado: preparar el molde y la rebanada con la que se sirven.
import { lin, tramo, mez, rep, K, st, pieza, sello } from './comun.js';
import { TARTA } from './bizcocho.js';

const ic=pieza(TARTA);
// Dibujo suelto (caja de 120 x 120)
export const MOLDE_ALARGADO=`<path d="M-48 -14 H48 L58 0 H-58Z" fill="#E5DFD7" ${st}/><path d="M-58 0 H58 L52 24 H-52Z" fill="#B9B1A8" ${st}/><path d="M-43 -9 H43 L49 -2 H-49Z" fill="#9B9288"/>`;
// Molde alargado (tres veces más largo que ancho) visto desde arriba. Con mantequilla o, si es vegano, con aceite
const engrasarCon=(grasa,tono)=>(t,s)=>{
  const k=lin(t,.04,.44),h=lin(t,.54,.86),va=tramo(t,.44,.5),so=tramo(t,.48,.54)*(1-tramo(t,.86,.91)),mu=Math.sin(s*3)*150;
  const P=q=>{const f=Math.min(2.999,q*3),i=Math.floor(f),u=f-i;return [i%2?mez(540,90,u):mez(90,540,u),320+i*32]},[px,py]=P(k);
  return `<rect x="35" y="262" width="560" height="184" rx="24" fill="#D8D2CA" stroke="${K}" stroke-width="9"/><rect x="63" y="288" width="504" height="130" rx="14" fill="#A79E94" stroke="${K}" stroke-width="6"/><clipPath id="mr"><rect x="66" y="291" width="498" height="124" rx="12"/></clipPath>
  <g clip-path="url(#mr)">${k>0?`<path d="M90 320 ${rep(3,i=>i<k*3?`${i?`V${320+i*32}`:''} H${P(Math.min(k,(i+.999)/3))[0]}`:'')}" fill="none" stroke="${tono}" stroke-width="70" stroke-linecap="square" stroke-linejoin="miter"/>`:''}${rep(Math.round(h*110),i=>`<circle cx="${74+(i*.618%1)*482}" cy="${298+(i*.755%1)*110}" r="${4+i%4*1.6}" fill="#fff"/>`)}</g>
  ${h>0&&h<1?rep(34,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${315+mu+((i*37)%130)-65}" cy="${mez(196,350,v)}" r="${3+i%3}" fill="#fff" stroke="#b9a58c" stroke-width="1.2"/>`}):''}
  ${va<1?`<g opacity="${1-va}" transform="translate(${px} ${py-va*90}) scale(2.1) rotate(8) translate(30 -46)">${TARTA.pincel}</g>`:''}${so>0?`<g opacity="${so}" transform="translate(${329+mu+Math.sin(s*15)*11} 140) scale(1.7)">${TARTA.colador}</g>`:''}
  ${ic(grasa,684,384,1.3,0,1-va*.65)}${ic('harina',684,262,1.2,0,mez(.35,1,va))}${sello(684,128,lin(t,.92,.97))}`;
};
export const engrasar=engrasarCon('mantequilla','#FFD84F');
export const engrasarConAceite=engrasarCon('aceite','#E9C95A');

// Una ración: rebanada tumbada en la bandeja, con el corte a la vista. El grosor es el de partir el bizcocho en 10.
// (0,0) es donde se apoya; plano pasa un punto del corte a la rebanada tumbada
export const GRUESO=30;
const GIRO=-.16;
export const plano=(x,y)=>{const u=x*Math.cos(GIRO)-(y+62)*Math.sin(GIRO),v=x*Math.sin(GIRO)+(y+62)*Math.cos(GIRO);return `${(1.42*(u-.3*v)).toFixed(1)} ${(.86*v-34).toFixed(1)}`};
const corte=e=>{const p=(x,y)=>plano(x*e,-62+(y+62)*e);return `M${p(-60,-4)} Q${p(-62,0)} ${p(-56,0)} L${p(56,0)} Q${p(62,0)} ${p(62,-6)} L${p(62,-84)} Q${p(58,-122)} ${p(0,-124)} Q${p(-58,-122)} ${p(-62,-84)}Z`};
const canto=e=>rep(GRUESO/2+1,i=>`<path transform="translate(0 ${GRUESO-i*2})" d="${corte(1)}" ${e}/>`);
// lado, corteza y miga: los colores. dentro: lo que se ve en el corte
export const tumbada=({lado,corteza,miga},dentro)=>`${canto(`fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"`)}${canto(`fill="${lado}"`)}<path d="${corte(1)}" fill="${corteza}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${corte(.88)}" fill="${miga}"/>${dentro}`;
