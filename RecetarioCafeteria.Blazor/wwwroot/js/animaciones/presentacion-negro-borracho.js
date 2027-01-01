import { lin, mez, rep } from './comun.js';
import { CAJA, TINTA, borde, marcas, volcar } from './bandeja-vertical.js';
import { CAJA_MOSTRADOR, azar } from './barra.js';
import { G } from './tostada-pintada.js';
import { MOSTRADOR, presentarPintada } from './tarta-pintada.js';
import { cortarPintado } from './tarta-redonda.js';

const RACIONES=10, PASO=360/RACIONES, CX=300, CY=430, R=214, HUECO=58, GAJOS=16, RAD=Math.PI/180;
const HECHO='#46261A', GAJO='#7A4830', DULCE='#C27230';
// Punto a g grados, desde arriba; el borde hace ondas, como el molde
const en=(g,r)=>[(Math.sin(g*RAD)*r).toFixed(1),(-Math.cos(g*RAD)*r).toFixed(1)];
const onda=g=>R-13+13*Math.abs(Math.cos(g*RAD*GAJOS/2));
const linea=(a,b,r)=>[...Array(Math.round(Math.abs(b-a)/2.5)+1)].map((_,i,l)=>en(mez(a,b,i/(l.length-1)),r(mez(a,b,i/(l.length-1))))).join(' L');
const sector=(a,b)=>`M${linea(a,b,onda)} L${linea(b,a,()=>HUECO)}Z`;
const surcos=(a,b)=>rep(GAJOS,i=>{const g=-180+(i+.5)*360/GAJOS;return g<=a||g>=b?'':`<path d="M${en(g,HUECO+10)} L${en(g,R-20)}" stroke="#2E1609" stroke-width="7" stroke-linecap="round"/>`})+rep(GAJOS,i=>{const g=-180+i*360/GAJOS;return g<=a+4||g>=b-4?'':`<path d="M${en(g,HUECO+34)} L${en(g,R-34)}" stroke="${GAJO}" stroke-width="17" stroke-linecap="round"/><path d="M${en(g-2,HUECO+44)} L${en(g-2,R-44)}" stroke="#B87C50" stroke-width="4" stroke-linecap="round" opacity=".7"/>`});
const azucar=(a,b)=>rep(150,i=>{const g=-178+azar(i)*356;return g<=a+3||g>=b-3?'':`<circle cx="${en(g,1)[0]*(HUECO+16+azar(i+200)*124)}" cy="${en(g,1)[1]*(HUECO+16+azar(i+200)*124)}" r="${2.4+i%3}" fill="#fff"/>`});
const trozo=(a,b)=>`<path d="${sector(a,b)}" fill="${HECHO}" ${borde()}/>${surcos(a,b)}${azucar(a,b)}`;

const M=PASO/2, radio=(g,r)=>{const [x,y]=en(g,r);return [CX+ +x,CY+ +y]};
const entero=({marca,corte,saca},t)=>`<circle cx="${CX}" cy="${CY+34}" r="262" fill="#A9B0B3" ${borde()}/><circle cx="${CX}" cy="${CY+24}" r="262" fill="${G('blancoDentro')}" ${borde()}/>
 <g transform="translate(${CX} ${CY+28})"><path d="${sector(saca>0?M:-180,saca>0?360-M:180)}" fill="#2E1609" ${borde()}/></g>
 <g transform="translate(${CX} ${CY})">${saca>0?`<path d="${sector(M,360-M)}" fill="${HECHO}" ${borde()}/>${surcos(M,181)}${surcos(-181,-M)}${azucar(M,181)}${azucar(-181,-M)}`:trozo(-180,180)}</g>
 ${marcas([...Array(RACIONES)].map((_,i)=>[...radio(M+i*PASO,HUECO-6),...radio(M+i*PASO,R+8)]),marca).replaceAll(TINTA,'#FFE9C2')}
 ${saca>0?'':cortarPintado([[...radio(-M,R),...radio(-M,HUECO)],[...radio(M,R),...radio(M,HUECO)]],corte,t)}`;

// La rebanada tumbada: el corte sube en arco, con el dulce de leche entre las dos capas
const CARA='M-88 92 Q-98 92 -98 78 V-14 C-98 -78 -66 -98 -22 -96 C44 -92 90 -36 100 40 Q104 92 92 92Z';
const perfil=[[-94,-32],[-84,-66],[-62,-86],[-30,-93],[2,-88],[34,-70],[62,-40],[82,-6]];
const cara=`<path d="${CARA}" transform="translate(10 40)" fill="#4A2A12" opacity=".28"/>${rep(8,i=>`<path d="${CARA}" transform="translate(0 ${32-i*4})" fill="${i%4<2?HECHO:GAJO}" ${borde(i?0:10)}/>`)}<path d="${CARA}" fill="${G('migaNegra')}"/>
 <clipPath id="pn"><path d="${CARA}"/></clipPath><g clip-path="url(#pn)"><path d="M-110 10 H110 V38 H-110Z" fill="#E9B36A"/><path d="M-110 15 H110 V33 H-110Z" fill="${G('dulceLeche')}"/>${rep(26,i=>{const y=-70+azar(i)*150;return y>4&&y<44?'':`<circle cx="${-84+azar(i+40)*160}" cy="${y}" r="3" fill="#5E3219"/>`})}<path d="${CARA}" fill="none" stroke="${HECHO}" stroke-width="22"/></g><path d="${CARA}" fill="none" ${borde()}/>
 ${rep(46,i=>{const u=azar(i)*6.99,n=Math.floor(u);return `<circle cx="${mez(perfil[n][0],perfil[n+1][0],u-n)+azar(i+90)*8-2}" cy="${mez(perfil[n][1],perfil[n+1][1],u-n)+azar(i+50)*9}" r="${2.4+i%3}" fill="#fff"/>`})}`;
const racion=({saca,viaje:k})=>`<g transform="translate(${mez(CX,250,k)} ${mez(CY-136-44*saca,426,k)})">${volcar(k,`<g transform="translate(0 136)">${trozo(-M,M)}</g>`,cara,'x')}</g>`;

// Chorrito de sirope en zigzag por la parte de arriba, desde un biberón
const Z=[[-74,-40],[-52,-74],[-44,-28],[-20,-84],[-10,-26],[14,-78],[24,-22],[46,-54],[56,-10],[76,-22]].map(([x,y])=>[250+x,426+y]);
const sirope=(k,t)=>{
  if(k<=0)return '';
  const u=lin(k,.05,.92)*(Z.length-1),n=Math.min(Z.length-2,Math.floor(u)),x=mez(Z[n][0],Z[n+1][0],u-n),y=mez(Z[n][1],Z[n+1][1],u-n),d=`M${Z.slice(0,n+1).map(p=>p.join(' ')).join(' L')} L${x} ${y}`;
  return [[TINTA,17],[DULCE,10]].map(([c,w])=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')
   +`<path d="${d}" fill="none" stroke="#F6C27C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(-1 -2)"/>`
   +(k<1?`<path d="M${x} ${y} V${y-34}" stroke="${DULCE}" stroke-width="8"/><g transform="translate(${x} ${y-30}) rotate(14)"><path d="M-5 0 L-13 -30 H13 L5 0Z" fill="${G('loza')}" ${borde()}/><path d="M-30 -30 H30 V-138 Q30 -150 18 -150 H-18 Q-30 -150 -30 -138Z" fill="${G('dulceLeche')}" ${borde()}/><path d="M-17 -46 V-130" stroke="#F6C27C" stroke-width="7" stroke-linecap="round"/></g>`:'');
};

// Para el mostrador: la corona entera, vista de lado, y delante su rebanada con el sirope
const mostrador=()=>`${MOSTRADOR}${rep(24,i=>`<path transform="translate(178 ${246-i*3}) scale(.76 .46)" d="${sector(-180,180)}" fill="#2E1609" fill-rule="evenodd" ${borde(i?0:20)}/>`)}
 <g transform="translate(178 174) scale(.76 .46)">${trozo(-180,180)}</g><g transform="translate(306 262) scale(.86)">${cara}<g transform="translate(-250 -426)">${sirope(1)}</g></g>`;

/* ================= Lo que usa la app ================= */
export const pasos={
 montar:{f:presentarPintada({entero,racion,remate:sirope,rotulo:`${RACIONES} rebanadas`,centro:[250,426],conCuchillo:true}),seg:13,quieto:.95,caja:CAJA,a:'Un negro borracho entero, con su forma de corona, se marca en 10 rebanadas. Un cuchillo corta una y pasa tumbada a la bandeja ovalada de madera, en vertical, con el mantel, la servilleta blanca en rombo arriba y, a la derecha, el tenedor y el cuchillo rectos. Al final cae un chorrito de sirope de dulce de leche por la parte de arriba.'},
 mostrador:{f:mostrador,seg:1,quieto:0,caja:CAJA_MOSTRADOR}
};
