// Lo que comparten los rellenos: el mollete, las patatas de bolsa, el corte del pan y la bandeja donde se sirven.
import { lin, tramo, mez, rep, K, st, sello, txt } from './comun.js';
import { SERVICIO, bandeja, servilleta, cuchillo, caida, tumbado } from './bandeja.js';

/* ================= El mollete ================= */
// Visto desde arriba, abierto: la miga de una mitad. Mide unos 270 x 150
export const MITAD='M-134 4 C-138 -44 -84 -74 0 -75 C86 -74 138 -42 134 6 C130 52 80 75 -2 75 C-84 75 -130 50 -134 4Z';
const POROS=[[-92,-20,8],[-50,-44,6],[-8,-30,9],[40,-46,6],[86,-22,8],[104,14,5],[-104,16,6],[-62,14,9],[-20,20,6],[26,8,8],[66,26,7],[-40,48,6],[14,50,7],[58,52,5]];
export const mitad=(dentro='')=>`<path d="${MITAD}" fill="#E0AE68" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path transform="scale(.91 .87)" d="${MITAD}" fill="#FBF0D6"/>${POROS.map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.3}" ry="${r}" fill="#EFDDB4"/>`).join('')}${dentro}`;
// Las dos mitades abiertas: arriba la tapa y abajo la base
export const TAPA=[343,170], BASE=[343,350];
export const abiertos=(base='',tapa='')=>`${txt(112,180,'Tapa',30,'middle')}${txt(112,360,'Base',30,'middle')}<g transform="translate(${TAPA})">${mitad(tapa)}</g><g transform="translate(${BASE})">${mitad(base)}</g>`;
// De lado, con (0,0) donde se apoya. dentro: lo que asoma entre los panes; sube: cuánto se levanta la tapa
// Harina por encima: manchas suaves, sin borde
const HARINA=[[-58,-24,34,9],[2,-34,46,7],[60,-23,32,8],[-10,-17,24,5]];
export const deLado=(dentro='',sube=0,giro=0,tapa=1)=>`<path d="M-122 -34 H122 Q128 -4 98 0 H-98 Q-128 -4 -122 -34Z" fill="#E5B672" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-116 -31 H116" stroke="#FBF0D6" stroke-width="7" stroke-linecap="round"/>${dentro}
  ${tapa<=0?'':`<g opacity="${tapa}" transform="translate(0 ${-42-sube}) rotate(${giro})"><path d="M-124 0 C-130 -30 -92 -45 0 -46 C92 -45 130 -30 124 0Z" fill="#EDC384" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-116 -4 H116" stroke="#FBF0D6" stroke-width="7" stroke-linecap="round"/>${HARINA.map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#fff" opacity=".42"/>`).join('')}</g>`}`;

/* ================= Las patatas de bolsa ================= */
export const patata=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M-30 4 C-34 -12 -14 -24 4 -22 C24 -21 34 -8 29 6 C24 20 6 17 -6 21 C-18 24 -28 16 -30 4Z" fill="#F6CE57" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-20 4 Q-8 -10 2 -4 T21 -4 M-12 13 Q0 2 14 7" fill="none" stroke="#D79C28" stroke-width="3.5" stroke-linecap="round"/></g>`;
const MONTON=[[-52,-6,10],[52,-8,-14],[-18,-2,-8],[20,-4,20],[-36,-28,-24],[36,-30,30],[0,-26,4],[-14,-50,26],[18,-52,-18]];
export const patatas=(k=1)=>MONTON.map(([x,y,r],i)=>{const u=lin(k,i/MONTON.length*.6,.4+i/MONTON.length*.6);return u>0?patata(x,mez(y-230,y,u*u),r+(1-u)*120):''}).join('');

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
export const RELLENO={
 mollete:`<g transform="translate(0 34) scale(.44)">${deLado()}</g>`,
 patatas:`<path d="M-36 -50 L-28 -44 L-20 -50 L-12 -44 L-4 -50 L4 -44 L12 -50 L20 -44 L28 -50 L36 -44 V46 L28 52 L20 46 L12 52 L4 46 L-4 52 L-12 46 L-20 52 L-28 46 L-36 52Z" fill="#E2452A" ${st}/><ellipse cy="0" rx="30" ry="27" fill="#FFF6DC" ${st}/>${patata(-6,6,-14,.6)}${patata(9,-6,24,.6)}`,
 sierra:`<g transform="rotate(-35)"><path d="M-60 -9 H14 V9 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 l-7 -4 l-7 4 Q-54 6 -60 -9Z" fill="#E5DFD7" ${st}/><path d="M14 -11 H54 Q60 0 54 13 H14Z" fill="#8A5520" ${st}/></g>`,
 bandeja:SERVICIO.bandeja,
 servilleta:SERVICIO.servilleta,
 cuchilloMesa:SERVICIO.cuchillo
};

/* ================= Los pasos comunes ================= */
// El cuchillo de sierra corta el mollete por el medio y se levanta la tapa
export function abrir(t,s){
  const k=lin(t,.1,.56),q=tramo(t,.64,.82),va=k>0&&k<1?Math.sin(s*14)*16:0,o=tramo(t,.02,.08)*(1-tramo(t,.58,.64)),cx=320,x=mez(640,250,k)+va;
  return `<ellipse cx="${cx}" cy="424" rx="246" ry="17" fill="var(--animacion-sombra)"/><g transform="translate(${cx} 420) scale(1.9)">${deLado('',q*62,q*-9)}</g>
  ${k<1?`<path d="M${cx-226} 347 H${cx+226}" stroke="${K}" stroke-width="5" stroke-dasharray="14 12" opacity="${1-k}"/>`:''}
  ${o>0?`<g opacity="${o}" transform="translate(${x} 347)"><path d="M-150 -13 H104 V13 ${rep(15,i=>`l-8 ${i%2?-7:7} `)} H-110 Q-140 8 -150 -13Z" fill="#E5DFD7" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M104 -18 H214 Q228 0 214 20 H104Z" fill="#8A5520" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`:''}${sello(706,150,lin(t,.86,.94))}`;
}
// Bandeja de madera con el mollete, que se cierra allí, las patatas, la servilleta y el cuchillo. dentro: lo que asoma
export const servirRelleno=dentro=>(t,s)=>{
  const cx=340,cy=352,a=tramo(t,.02,.14),[p,op]=caida(t,.16,.28),c=lin(t,.32,.44),k=lin(t,.48,.66),[n,on]=caida(t,.68,.77),[q,oq]=caida(t,.78,.86),x=cx-138;
  return `<g transform="translate(${mez(-420,cx,a)} ${cy})">${bandeja(310,82)}</g>
  ${op>0?`<g opacity="${op}"><ellipse cx="${x}" cy="${cy+18}" rx="${mez(60,126,p)}" ry="15" fill="#3A3632" opacity="${.22*p}"/><g transform="translate(${x} ${mez(-40,cy+14,p)})">${deLado(dentro,(1-c*c)*230,0,Math.min(1,c*5))}</g></g>`:''}
  ${k>0?`<g transform="translate(${cx+68} ${cy+22})">${patatas(k)}</g>`:''}
  ${tumbado(cx+212,cy+2,n,on,servilleta,1.08)}${tumbado(cx+212,cy+2,q,oq,cuchillo,1.05,4)}${sello(706,150,lin(t,.9,.96))}`;
};
