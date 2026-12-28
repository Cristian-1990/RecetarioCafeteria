// Bizcochos alargados de las presentaciones: la barra entera vista desde arriba y su rebanada tumbada.
import { mez, rep } from './comun.js';
import { CAJA, TINTA, borde, cortar, marcas, presentar, volcar } from './bandeja-vertical.js';

const RACIONES=8, ANCHO=196, GRUESO=65, X=300-ANCHO/2, Y=166, LARGO=RACIONES*GRUESO;
// Números repartidos, siempre los mismos
export const azar=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
// Contorno del corte; e: tamaño
export const CORTE=e=>`M${-88*e} ${92*e} Q${-98*e} ${92*e} ${-98*e} ${80*e} L${-103*e} ${-30*e} Q${-98*e} ${-92*e} 0 ${-97*e} Q${98*e} ${-92*e} ${103*e} ${-30*e} L${98*e} ${80*e} Q${98*e} ${92*e} ${88*e} ${92*e}Z`;
// Altura de la corteza de arriba en x, para apoyar los adornos
export const cima=x=>-97+67*Math.pow(Math.abs(x)/103,2.6);

/* corteza, lado y miga: los colores. tira(i): lo que se ve desde arriba en cada rebanada, en una caja de 196 x 65 con
   el origen en su esquina. dentro: lo que se ve en el corte, con (0,0) en el centro. a: lo que oye el lector */
export function barra({corteza,lado,miga,tira,dentro,a}){
  const D='M0 26 Q4 4 40 0 H156 Q192 4 196 26 V65 H0Z';
  const primera=`<path d="${D}" fill="${corteza}" ${borde()}/>${tira(0)}`;
  const cara=`<path d="${CORTE(1)}" transform="translate(10 40)" fill="#4A2A12" opacity=".28"/>${rep(8,i=>`<path d="${CORTE(1)}" transform="translate(0 ${32-i*4})" fill="${lado}" ${borde(i?0:10)}/>`)}<path d="M-98 80 V112 M98 80 V112" stroke="${TINTA}" stroke-width="5"/><path d="${CORTE(1)}" fill="${corteza}" ${borde()}/><path d="${CORTE(.88)}" fill="${miga}"/>${dentro}`;
  const contorno=`V${Y+LARGO-26} Q${X+ANCHO-4} ${Y+LARGO-4} ${X+ANCHO-40} ${Y+LARGO} H${X+40} Q${X+4} ${Y+LARGO-4} ${X} ${Y+LARGO-26} V${Y+GRUESO}`,cuerpo=`H${X+ANCHO} ${contorno}Z`;
  const entero=({marca,corte,saca},t)=>`<rect x="128" y="126" width="344" height="608" rx="34" fill="#A9602B" ${borde()}/><rect x="128" y="114" width="344" height="608" rx="34" fill="#E8BC7E" ${borde()}/><path d="M156 170 V660 M444 190 V680 M170 420 V610 M430 250 V420" stroke="#D29E58" stroke-width="4" stroke-linecap="round"/>
   <path d="M${X} ${Y+(saca>0?GRUESO:26)} V${Y+LARGO+2} Q${X+4} ${Y+LARGO+22} ${X+40} ${Y+LARGO+22} H${X+ANCHO-40} Q${X+ANCHO-4} ${Y+LARGO+22} ${X+ANCHO} ${Y+LARGO+2} V${Y+(saca>0?GRUESO:26)}Z" fill="${lado}" ${borde()}/>
   <path d="M${X} ${Y+GRUESO} ${cuerpo}" fill="${corteza}" stroke="none"/><path d="M${X} ${Y+GRUESO} ${saca>0?`H${X+ANCHO}`:`M${X+ANCHO} ${Y+GRUESO}`} ${contorno}" fill="none" ${borde()}/>
   ${rep(RACIONES,i=>i?`<g transform="translate(${X} ${Y+i*GRUESO})">${tira(i)}</g>`:'')}${saca>0?'':`<g transform="translate(${X} ${Y})">${primera.replace(borde(),'')}<path d="M0 65 V26 Q4 4 40 0 H156 Q192 4 196 26 V65" fill="none" ${borde()}/></g>`}
   ${marcas([...Array(RACIONES-1)].map((_,i)=>[X-8,Y+(i+1)*GRUESO,X+ANCHO+8,Y+(i+1)*GRUESO]),marca)}${saca>0?'':cortar([[X+ANCHO+6,Y+GRUESO,X-6,Y+GRUESO]],corte,t)}`;
  // Sale por arriba y se tumba hacia atrás: el corte queda mirando arriba
  const racion=({saca,viaje:k})=>`<g transform="translate(${mez(300,250,k)} ${mez(Y+GRUESO/2-34*saca,426,k)})">${volcar(k,`<g transform="translate(${-ANCHO/2} ${-GRUESO/2})">${primera}</g>`,cara,'y')}</g>`;
  return {f:presentar({entero,racion,rotulo:'8 rebanadas',centro:[250,426],conCuchillo:true}),seg:13,quieto:.95,caja:CAJA,a:`${a} se marca en 8 rebanadas. Un cuchillo corta una y pasa tumbada a la bandeja ovalada de madera, en vertical, con el mantel, la servilleta blanca en rombo arriba y, a la derecha, el tenedor y el cuchillo rectos.`};
}
