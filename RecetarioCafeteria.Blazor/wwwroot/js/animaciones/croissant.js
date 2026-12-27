// Lo que comparten los croissants: su dibujo de lado, desde arriba y abierto, y el corte.
import { lin, tramo, mez, color, rep, K, sello } from './comun.js';
import { mesa } from './tostada.js';

/* ================= El croissant ================= */
// De lado, con (0,0) donde se apoya. Igual que el mollete: dentro es lo que asoma; sube, cuánto se levanta la tapa
export const deLado=(dentro='',sube=0,giro=0,tapa=1)=>`<path d="M-126 -42 H126 C124 -14 98 0 62 0 H-62 C-98 0 -124 -14 -126 -42Z" fill="#C9822F" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-76 -36 Q-66 -18 -74 -4 M-26 -36 Q-20 -18 -24 -4 M26 -36 Q20 -18 24 -4 M76 -36 Q66 -18 74 -4" fill="none" stroke="#8A4E16" stroke-width="5" stroke-linecap="round"/><path d="M-118 -41 H118" stroke="#FBE6B4" stroke-width="7" stroke-linecap="round"/><g transform="translate(0 -9)">${dentro}</g>
  ${tapa<=0?'':`<g opacity="${tapa}" transform="translate(0 ${-52-sube}) rotate(${giro})"><path d="M-130 2 C-138 -20 -114 -38 -88 -40 C-78 -62 -58 -74 -38 -74 C-20 -88 20 -88 38 -74 C58 -74 78 -62 88 -40 C114 -38 138 -20 130 2Z" fill="#E0A048" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-88 -40 Q-70 -22 -78 -3 M-38 -74 Q-18 -40 -28 -3 M38 -74 Q18 -40 28 -3 M88 -40 Q70 -22 78 -3" fill="none" stroke="#8A4E16" stroke-width="6" stroke-linecap="round"/><path d="M-60 -52 Q-50 -60 -40 -58 M-10 -72 Q2 -76 12 -71 M56 -56 Q64 -52 68 -44 M-108 -24 Q-102 -30 -94 -29" fill="none" stroke="#F8D592" stroke-width="7" stroke-linecap="round"/><path d="M-122 -2 H122" stroke="#FBE6B4" stroke-width="6" stroke-linecap="round"/></g>`}`;
// Media luna, desde arriba. Mide unos 256 x 156
export const LUNA='M-126 62 C-138 4 -92 -76 0 -76 C92 -76 138 4 126 62 C122 86 92 82 84 58 C74 34 42 22 0 22 C-42 22 -74 34 -84 58 C-92 82 -122 86 -126 62Z';
// Por fuera: gajos y brillos
export const entero=`<path d="${LUNA}" fill="#E0A048" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-110 -4 Q-84 8 -74 38 M-60 -62 Q-40 -26 -38 24 M60 -62 Q40 -26 38 24 M110 -4 Q84 8 74 38" fill="none" stroke="#8A4E16" stroke-width="6" stroke-linecap="round"/><path d="M-92 -28 Q-84 -42 -72 -50 M-24 -58 Q0 -64 22 -59 M78 -46 Q90 -34 95 -20 M-112 38 Q-113 24 -109 14" fill="none" stroke="#F8D592" stroke-width="8" stroke-linecap="round"/>`;
// Abierto: la miga de una mitad. q: cuánto está tostada, de 0 a 1
const POROS=[[-104,30,7],[-88,-2,9],[-60,-26,8],[-28,-44,9],[4,-28,10],[36,-46,7],[62,-20,9],[92,2,8],[104,34,6],[-40,0,6],[30,2,7],[-108,56,5],[106,58,5],[-6,-56,5]];
export const mitad=(dentro='',q=1)=>`<path d="${LUNA}" fill="${color([214,150,70],[186,112,40],q)}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path transform="translate(0 -3) scale(.9 .84)" d="${LUNA}" fill="${color([253,238,200],[240,196,116],q)}"/>${POROS.map(([x,y,r])=>`<ellipse transform="rotate(${x*.5} ${x} ${y})" cx="${x*.94}" cy="${y*.9}" rx="${r*1.4}" ry="${r*.7}" fill="${color([240,212,150],[214,150,66],q)}"/>`).join('')}${dentro}`;

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
export const CROISSANT=`<g transform="translate(0 -1) scale(.43)">${entero}</g>`;

/* ================= Los pasos comunes ================= */
// El cuchillo de sierra lo corta por el medio y se levanta la tapa. lado: lo que se ve a la derecha
export const abrirCon=(lado=()=>'',tic=150)=>(t,s)=>{
  const k=lin(t,.1,.56),q=tramo(t,.64,.82),va=k>0&&k<1?Math.sin(s*14)*16:0,o=tramo(t,.02,.08)*(1-tramo(t,.58,.64)),cx=312,x=mez(640,240,k)+va;
  return `<ellipse cx="${cx}" cy="424" rx="250" ry="17" fill="var(--animacion-sombra)"/><g transform="translate(${cx} 420) scale(1.85)">${deLado('',q*44,q*-7)}</g>
  ${k<1?`<path d="M${cx-236} 334 H${cx+236}" stroke="${K}" stroke-width="5" stroke-dasharray="14 12" opacity="${1-k}"/>`:''}
  ${o>0?`<g opacity="${o}" transform="translate(${x} 334)"><path d="M-150 -13 H104 V13 ${rep(15,i=>`l-8 ${i%2?-7:7} `)} H-110 Q-140 8 -150 -13Z" fill="#E5DFD7" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M104 -18 H214 Q228 0 214 20 H104Z" fill="#8A5520" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`:''}${lado(t)}${sello(706,tic,lin(t,.86,.94))}`;
};
// Las dos mitades desde arriba, con lo que lleva cada una
export const dosMitades=(base='',tapa='',q=1)=>`${mesa}<g transform="translate(185 250) scale(1.02)">${mitad(base,q)}</g><g transform="translate(455 250) scale(1.02)">${mitad(tapa,q)}</g>`;
