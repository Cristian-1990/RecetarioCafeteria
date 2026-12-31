// El huevo en el microondas y la salsa Bombay, pintados. Los usan la tostada Bombay y el Cheesegg.
import { lin, tramo, mez, rep, txt } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { DEGRADADOS, D, G, o, apoyo, etiqueta, listo, columna, biberonDe, enVuelo, reloj } from './tostada-pintada.js';

/* ================= El huevo ================= */
const HUEVO='M-45 2C-47 -24 -26 -41 0 -41C27 -42 47 -23 45 2C46 26 25 41 -1 41C-27 41 -44 25 -45 2Z';
// Huevo hecho en su recipiente redondo, visto desde arriba
export const huevo=`<ellipse cx="2" cy="10" rx="46" ry="40" fill="#2A1206" opacity=".35"/><path d="${HUEVO}" transform="translate(0 4)" fill="#CDBF9E" ${o(D,2.5)}/><path d="${HUEVO}" fill="${G('huevo')}" ${o(D,2.5)}/><circle cy="-1" r="19" fill="${G('yema')}" ${o('#A85A08',2.2)}/><ellipse cx="-7" cy="-8" rx="6" ry="4" transform="rotate(-30 -7 -8)" fill="#fff" opacity=".85"/>`;
// Recipiente redondo de plástico, de lado. dentro: lo que se ve a través; tapa: altura de la tapa, o nada
const TARRO='M-86 -46H86L72 46Q70 54 60 54H-60Q-70 54 -72 46Z';
const recipiente=(dentro='',tapa=null)=>`${apoyo(3,55,80,9)}<path d="${TARRO}" fill="#EAF6FB" fill-opacity=".72"/>${dentro}<path d="${TARRO}" fill="none" ${o(D,5)}/><path d="M-72 -30L-62 34" ${o('#fff',6)} opacity=".85"/>${tapa===null?'':`<g transform="translate(0 ${-tapa})"><rect x="-20" y="-76" width="40" height="16" rx="5" fill="${G('tapa')}" ${o(D,4)}/><rect x="-95" y="-63" width="190" height="22" rx="8" fill="${G('tapa')}" ${o(D,5)}/><path d="M-80 -56H20" ${o('#fff',4)}/></g>`}`;
// Huevo dentro del recipiente. q: de crudo (0) a hecho (1)
const enTarro=q=>`<path d="M-76 14Q-40 6 0 6T76 14L71 44Q70 50 60 50H-60Q-70 50 -71 44Z" fill="${G('clara')}" opacity="${1-q}"/><path d="M-76 10Q-40 0 0 0T76 10L71 44Q70 50 60 50H-60Q-70 50 -71 44Z" fill="${G('huevo')}" stroke="#D0C4A8" stroke-width="3" opacity="${q}"/><path d="M-30 12A30 25 0 0 1 30 12Q30 24 0 24Q-30 24 -30 12Z" fill="${G('yema')}" ${o('#A85A08',3)}/><path d="M-16 2Q-10 -6 0 -7" fill="none" ${o('#fff',4)} opacity=".8"/>`;

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
export const dibujos={
 huevo:DEGRADADOS+`<ellipse cx="3" cy="52" rx="38" ry="8" fill="#5A2E0C" opacity=".28"/><path d="M0 -52C26 -52 41 -14 41 11C41 36 22 51 0 51C-22 51 -41 36 -41 11C-41 -14 -26 -52 0 -52Z" fill="${G('cascara')}" ${o(D,3)}/><path d="M-24 0Q-20 -22 -8 -34" fill="none" ${o('#fff',7)} opacity=".75"/><path d="M12 -8h.1M22 14h.1M4 30h.1M-10 18h.1M16 34h.1" ${o('#B67A48',3)}/>`,
 recipiente:DEGRADADOS+`<g transform="translate(0 10) scale(.6)">${recipiente(enTarro(1),0)}</g>`,
 microondas:DEGRADADOS+`<ellipse cx="3" cy="46" rx="56" ry="7" fill="#5A2E0C" opacity=".28"/><path d="M-42 36V44M42 36V44" ${o(D,9)}/><rect x="-58" y="-40" width="116" height="77" rx="9" fill="${G('chapa')}" ${o(D,3)}/><rect x="-48" y="-29" width="68" height="55" rx="7" fill="#33292A" ${o(D,3)}/><path d="M-37 14L-13 -18M-22 14L-6 -8" ${o('#fff',5)} opacity=".4"/><rect x="28" y="-29" width="22" height="13" rx="3" fill="#33292A"/><path d="M32 -22H45" ${o('#F6C94A',3)}/><circle cx="39" cy="3" r="9" fill="${G('loza')}" ${o(D,3)}/><rect x="30" y="18" width="18" height="9" rx="3" fill="${G('loza')}" ${o(D,2.5)}/>`,
 salsa:T.salsa,
 sal:A.sal,
 tajin:T.tajin
};

/* ================= La salsa ================= */
// Salsa Bombay: una cucharada cremosa solo por encima del huevo. k va de 0 a 1
export const enSalsa=u=>[Math.cos(u*14)*17*u,Math.sin(u*14)*13*u];
const MANCHA='M-31 -3C-33 -18 -18 -27 -3 -25C10 -31 29 -22 30 -7C36 2 30 15 21 16C17 28 4 25 -1 21C-10 29 -23 24 -23 14C-31 12 -34 4 -31 -3Z';
export const salsa=k=>k<=0?'':`<g transform="scale(${mez(.28,1.12,Math.sqrt(k))})"><path d="${MANCHA}" transform="translate(1 4)" fill="#8A6A2A" opacity=".45"/><path d="${MANCHA}" fill="${G('salsa')}" ${o('#A07818',2.2)}/><path d="M-20 -4C-20 -18 0 -22 13 -16M-13 13Q-4 18 6 14" fill="none" ${o('#fff',4)} opacity=".85"/></g>`;
export const biberonSalsa=biberonDe(G('salsa'));

/* ================= El paso ================= */
// Primero se casca el huevo en el recipiente y se tapa; después, 30 segundos de microondas
function cascar(t){
  const a=tramo(t,.1,.26),c=lin(t,.26,.42),p=lin(t,.5,.66),cae=c*c,x=300,y=384;
  const mitad=m=>`<g transform="translate(${x+m*mez(0,62,a)} 118) rotate(${m*mez(0,38,a)})"><path d="M0 -58C${m*30} -58 ${m*46} -18 ${m*46} 12C${m*46} 40 ${m*24} 56 0 56L${m*9} 34L${m*-4} 14L${m*8} -6L${m*-4} -28L${m*6} -42Z" fill="${G('cascara')}" ${o(D,5)}/></g>`;
  return `${DEGRADADOS}${t<.5?`<g opacity="${1-tramo(t,.4,.48)}">${mitad(-1)}${mitad(1)}</g>`:''}
  ${c>0&&c<1?`<g transform="translate(${x} ${mez(130,y+8,cae)})"><ellipse rx="42" ry="34" fill="${G('clara')}" ${o('#A9B08E',3)}/><circle r="22" fill="${G('yema')}" ${o('#A85A08',3)}/></g>`:''}
  <g transform="translate(${x} ${y}) scale(1.4)">${recipiente(c>=1?enTarro(0):'',t>.68?mez(230,0,tramo(t,.7,.86)):null)}</g>
  ${p>0&&p<1?`<g transform="translate(${x+52} 176) rotate(-140) scale(1.3)">${enVuelo(A.sal)}</g>${rep(12,i=>{const v=(p*3+i*.137)%1;return `<rect x="${x-34+(i*29)%60}" y="${mez(250,y+6,v)}" width="6" height="6" fill="#fff" ${o('#8E8574',1.5)}/>`})}`:''}
  ${columna(dibujos,[['huevo','1 huevo'],['sal','Una pizca',.46],['recipiente','Tápalo',.68]],t)}`;
}
function microondas(t,s){
  const k=lin(t,.12,.84),on=k>0&&k<1,x=52,y=124;
  return `${DEGRADADOS}${apoyo(x+246,450,250,18)}<path d="M${x+50} 432V446M${x+438} 432V446" ${o(D,20)}/><rect x="${x}" y="${y}" width="488" height="306" rx="24" fill="${G('chapa')}" ${o(D,6)}/><path d="M${x+28} ${y+17}H${x+300}" ${o('#fff',7)}/>
  <rect x="${x+30}" y="${y+34}" width="328" height="238" rx="18" fill="${on?'#FFD98A':'#5A4A44'}" ${o(D,6)}/><path d="M${x+36} ${y+212}H${x+352}V${y+256}Q${x+352} ${y+266} ${x+342} ${y+266}H${x+46}Q${x+36} ${y+266} ${x+36} ${y+256}Z" fill="#2A1206" opacity=".25"/><ellipse cx="${x+194}" cy="${y+246}" rx="136" ry="14" fill="${G('loza')}" ${o(D,4)}/>
  <g transform="translate(${x+194+(on?Math.sin(s*3)*5:0)} ${y+186}) scale(1.08)">${recipiente(enTarro(k),0)}</g>
  ${on?[0,1,2].map(i=>`<path d="M${x+82+i*92} ${y+62}q14 -12 28 0t28 0" fill="none" ${o('#E8702A',7)} opacity="${.55+.4*Math.sin(s*6+i*2)}"/>`).join(''):''}
  <rect x="${x+376}" y="${y+36}" width="92" height="50" rx="9" fill="#241A1A" ${o(D,4)}/>${txt(x+422,y+72,'0:30',32,'middle','#F6D98A')}<circle cx="${x+422}" cy="${y+136}" r="27" fill="${G('loza')}" ${o(D,5)}/><path d="M${x+422} ${y+132}V${y+118}" ${o(D,7)}/><rect x="${x+374}" y="${y+192}" width="96" height="56" rx="11" fill="${G('loza')}" ${o(D,5)}/>${txt(x+422,y+229,'100%',26,'middle','#111')}
  <g transform="translate(692 190)">${reloj(k,Math.round(30*k))}</g>${etiqueta(692,318,'Potencia')}${etiqueta(692,372,'100 %')}${listo(lin(t,.88,.95))}`;
}
export const hacerHuevo=(t,s)=>t<.55?cascar(t/.55):microondas((t-.55)/.45,s);
