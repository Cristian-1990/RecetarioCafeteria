// Lo que comparten los croissants: las lonchas, el queso, las patatas de bolsa y la bandeja donde se sirven.
import { lin, tramo, mez, color, K, st, sello } from './comun.js';
import { TARTA } from './bizcocho.js';
import { TOSTADA } from './tostada.js';
import { SERVICIO, bandeja, periodico, servilleta, tenedor, cuchillo, caida, tumbado } from './bandeja.js';

/* ================= Lo que va dentro ================= */
// Lonchas que caen una a una, a lo largo del pan. n: cuántas han caído
export const lonchas=(dibujo,n,sitios=[[-3,-37,-3],[3,35,3]])=>sitios.map(([x,y,r],i)=>{const u=lin(n,i,i+1);return u>0?`<g opacity="${Math.min(1,u*3)}" transform="translate(${x} ${mez(y-190,y,u*u)}) rotate(${r}) scale(${mez(1.15,1,u)})">${dibujo}</g>`:''}).join('');
// Loncha de fiambre (york, pavo): lisa y ovalada, con su borde
export const fiambre=(col,borde,brillo)=>`<path d="M-100 2 C-102 -26 -60 -40 0 -40 C60 -40 102 -26 100 2 C98 28 56 40 -2 40 C-60 40 -98 28 -100 2Z" fill="${borde}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-92 1 C-92 -22 -54 -33 0 -33 C54 -33 92 -22 92 1 C90 22 50 33 -2 33 C-54 33 -90 22 -92 1Z" fill="${col}"/><path d="M-66 -10 Q-40 -22 -12 -18 M20 14 Q44 18 64 6 M-44 14 Q-30 20 -14 17" fill="none" stroke="${brillo}" stroke-width="5" stroke-linecap="round"/>`;
// Las lonchas sueltas para la lista: tres en abanico, con su borde y sus vetas
export const abanico=(col,borde,brillo)=>[[20,-20,12],[2,-2,4],[-16,16,-6]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-36 2 C-38 -22 -20 -36 2 -35 C26 -34 38 -18 36 4 C34 26 18 36 -4 35 C-24 34 -35 22 -36 2Z" fill="${borde}" ${st}/><path d="M-30 2 C-31 -18 -16 -29 2 -29 C22 -28 31 -15 30 4 C28 21 15 29 -4 29 C-20 28 -29 18 -30 2Z" fill="${col}"/><path d="M-20 -6 Q-10 -20 6 -18 M-14 14 Q0 22 14 10 M4 -4 Q12 -6 18 0" fill="none" stroke="${brillo}" stroke-width="4.5" stroke-linecap="round"/></g>`).join('');
// Loncha de queso. q: cuánto se ha fundido, de 0 (recta) a 1 (blanda, con las puntas caídas)
export const queso=(q=0)=>{const v=(a,b)=>mez(a,b,q);return `<g transform="scale(1 1.45)"><path d="M${v(-84,-98)} ${v(-44,-34)} Q0 ${v(-44,-56)} ${v(84,96)} ${v(-44,-36)} Q${v(84,112)} 0 ${v(84,98)} ${v(44,40)} Q${v(42,60)} ${v(44,70)} ${v(30,30)} ${v(44,46)} Q0 ${v(44,38)} ${v(-30,-26)} ${v(44,50)} Q${v(-50,-58)} ${v(44,72)} ${v(-84,-96)} ${v(44,38)} Q${v(-84,-114)} 0 ${v(-84,-98)} ${v(-44,-34)}Z" fill="${color([250,212,92],[255,196,58],q)}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-62 -24 Q-20 -34 20 -28 M-50 18 Q-10 10 30 20" fill="none" stroke="#FFEFB0" stroke-width="6" stroke-linecap="round"/>${q>.3?[[-40,-6,7],[14,2,9],[56,-10,6],[-8,28,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r*(q-.3)/.7}" fill="#FFE07A" stroke="#D9921F" stroke-width="3"/>`).join(''):''}</g>`};

/* ================= Las patatas de bolsa ================= */
const patata=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M-30 4 C-34 -12 -14 -24 4 -22 C24 -21 34 -8 29 6 C24 20 6 17 -6 21 C-18 24 -28 16 -30 4Z" fill="#F6CE57" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-20 4 Q-8 -10 2 -4 T21 -4 M-12 13 Q0 2 14 7" fill="none" stroke="#D79C28" stroke-width="3.5" stroke-linecap="round"/></g>`;
const MONTON=[[-52,-6,10],[52,-8,-14],[-18,-2,-8],[20,-4,20],[-36,-28,-24],[36,-30,30],[0,-26,4],[-14,-50,26],[18,-52,-18]];
export const patatas=(k=1)=>MONTON.map(([x,y,r],i)=>{const u=lin(k,i/MONTON.length*.6,.4+i/MONTON.length*.6);return u>0?patata(x,mez(y-230,y,u*u),r+(1-u)*120):''}).join('');

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
export const RELLENO={
 patatas:`<path d="M-36 -50 L-28 -44 L-20 -50 L-12 -44 L-4 -50 L4 -44 L12 -50 L20 -44 L28 -50 L36 -44 V46 L28 52 L20 46 L12 52 L4 46 L-4 52 L-12 46 L-20 52 L-28 46 L-36 52Z" fill="#E2452A" ${st}/><ellipse cy="0" rx="30" ry="27" fill="#FFF6DC" ${st}/>${patata(-6,6,-14,.6)}${patata(9,-6,24,.6)}`,
 sal:TARTA.sal,
 queso:`<path d="M-26 -44 L52 -34 L42 34 L-36 24Z" fill="#E9B22E" ${st}/><path d="M-46 -30 L34 -26 L30 46 L-50 42Z" fill="#FFD65C" ${st}/><path d="M34 -26 L30 46 L-50 42 L-49.5 34 Q8 40 20 26 Q28 6 26 -26.4Z" fill="#F4BE3A"/>${[[-28,-10,8],[2,-14,5],[-10,10,10],[-34,22,5],[14,14,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#E9A92A"/><path d="M${x-r*.7} ${y+r*.7} A${r} ${r} 0 0 0 ${x+r*.95} ${y+r*.3}" fill="none" stroke="#FFF0B8" stroke-width="2.5" stroke-linecap="round"/>`).join('')}`,
 tostador:TOSTADA.tostador,
 sierra:`<g transform="rotate(-35)"><path d="M-60 -9 H14 V9 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 Q-54 6 -60 -9Z" fill="#E5DFD7" ${st}/><path d="M14 -11 H54 Q60 0 54 13 H14Z" fill="#8A5520" ${st}/></g>`,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 cuchilloMesa:SERVICIO.cuchillo
};

/* ================= Los pasos comunes ================= */
// Lo que asoma entre los panes, visto de lado: la crema de abajo, los pliegues de la loncha y su borde
export const asoma=(abajo,col,borde)=>`<path d="M-112 -40 H112" stroke="${abajo}" stroke-width="10" stroke-linecap="round"/><path d="M-118 -44 Q-116 -20 -96 -28 Q-84 -14 -66 -28 Q-48 -16 -34 -29 Q-14 -12 2 -28 Q20 -14 38 -28 Q54 -16 70 -28 Q88 -12 100 -28 Q116 -22 118 -44Z" fill="${col}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-100 -38 Q-60 -30 -20 -38 T60 -38 T104 -39" fill="none" stroke="${borde}" stroke-width="5" stroke-linecap="round"/>`;
// Bandeja de madera con el mantel de periódico en el centro y el pan encima, que se cierra allí. A un lado van las
// patatas y al otro la servilleta con el cuchillo. dentro: lo que asoma; pan: su dibujo de lado; junto: lo que va en vez de las patatas;
// ten: lleva también tenedor
export const servirRelleno=(dentro,pan,junto=patatas,ten=false)=>(t,s)=>{
  const cx=340,cy=352,a=tramo(t,.02,.12),[m,om]=caida(t,.14,.24),[p,op]=caida(t,.27,.38),c=lin(t,.4,.51),k=lin(t,.54,.7),[n,on]=caida(t,.71,.79),[q,oq]=caida(t,.79,.87);
  return `<g transform="translate(${mez(-420,cx,a)} ${cy})">${bandeja(310,82)}</g>${tumbado(cx,cy+1,m,om,`<g transform="scale(.86 1.14)">${periodico}</g>`)}
  ${k>0?`<g transform="translate(${cx-212} ${cy+24}) scale(.84)">${junto(k)}</g>`:''}
  ${op>0?`<g opacity="${op}"><ellipse cx="${cx}" cy="${cy+28}" rx="${mez(50,104,p)}" ry="14" fill="#3A3632" opacity="${.28*p}"/><g transform="translate(${cx} ${mez(-40,cy+25,p)}) scale(.94)">${pan(dentro,(1-c*c)*230,0,Math.min(1,c*5))}</g></g>`:''}
  ${tumbado(cx+212,cy+2,n,on,ten?`<g transform="scale(1.22 1)">${servilleta}</g>`:servilleta,.98)}${ten?tumbado(cx+188,cy+2,q,oq,tenedor,.88,4):''}${tumbado(cx+(ten?238:212),cy+2,q,oq,cuchillo,ten?.88:.96,4)}${sello(706,150,lin(t,.9,.96))}`;
};
