// Los bizcochos en estilo pintado: lo que llevan dentro, el molde alargado, engrasarlo, batir y la rebanada servida.
// El bol, el horno, el reloj y la bandeja son los de las tartas (tarta-pintada.js).
import { lin, tramo, mez, rep } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G, o, columna } from './tostada-pintada.js';
import { P, pieza, raya, en, sombra, escena, lista, colador, cuenco, enElBol, moldeFrente } from './tarta-pintada.js';

// Número entre 0 y 1 que parece al azar, pero sale siempre igual: así lo que cae queda suelto, sin hacer filas
export const azar=i=>{const v=Math.sin(i*12.9898+4.1)*43758.5453;return v-Math.floor(v)};

/* ================= Trocitos ================= */
export const semilla=(x,y,r=0,e=1)=>`<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="${4.8*e}" ry="${3.6*e}" fill="#28304F" ${o('#141A33',1)}/>`;
export const lino=(x,y,r=0,e=1)=>`<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="${6.6*e}" ry="${3.8*e}" fill="#BC7830" ${o('#6E3F14',1.3)}/>`;
export const copo=(x,y,r=0,e=1)=>en(x,y,`<ellipse rx="10" ry="7" fill="#F8E7BE" ${o('#A07A3E',2)}/>${raya('M-6 0H6','#C49F5E',2)}`,e,r);
export const picada=(x,y,r=0,e=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-8 -3L-1 -8L8 -4L6 6L-5 7Z" fill="#DDA35A" ${o('#6B3A14',2.2)}/>`;
export const cuadrado=(x,y,r=0,e=1)=>en(x,y,`<rect x="-12" y="-12" width="24" height="24" rx="5" fill="${G('chocolate')}" ${o('#2A1206',2.8)}/>${raya('M-6 -6H4','#C08A60',3)}`,e,r);
// Cuenco con nuez muy picada, para decorar. Son trocitos bastante más finos que los de la masa
export const PICADAS=cuenco('#D79A50','#FFE0A8')+rep(64,i=>{const x=(i*.755%1-.5)*78;return picada(x,1-(i*.57%1)*(38-Math.abs(x)*.85),i*67%180,mez(.42,.62,azar(i)))});

/* ================= El molde alargado ================= */
// Dibujo suelto (caja de 128 x 128)
export const MOLDE_LARGO=`${pieza('M-59 -4H59L52 32Q51 36 46 36H-46Q-51 36 -52 32Z',G('molde'))}${pieza('M-48 -22H48L60 -3H-60Z',G('chapa'))}<path d="M-42 -17H42L50 -7H-50Z" fill="#8C979D" ${o(D,1.6)}/>${raya('M-46 6L-42 26','#fff',5,.75)}`;
// Molde visto desde arriba, tres veces más largo que ancho. dentro: lo que se ve en él
export const moldeArriba=(dentro,id)=>`${sombra(320,452,282,14)}<rect x="35" y="246" width="560" height="200" rx="26" fill="${G('chapa')}" ${o(D,6)}/>${raya('M66 260H420','#fff',5,.9)}<rect x="63" y="274" width="504" height="144" rx="15" fill="#8C979D" ${o(D,4.5)}/><clipPath id="${id}"><rect x="65" y="276" width="500" height="140" rx="14"/></clipPath><g clip-path="url(#${id})">${dentro}<path d="M65 276H565V292H65Z" fill="#2A1206" opacity=".22"/></g>`;
// Con mantequilla o, si es vegano, con aceite
const engrasarCon=(grasa,nombre,tono,brillo)=>(t,s)=>{
  const k=lin(t,.04,.44),h=lin(t,.54,.86),va=tramo(t,.44,.5),so=tramo(t,.48,.54)*(1-tramo(t,.86,.91)),mu=Math.sin(s*3)*150;
  const pt=q=>{const f=Math.min(2.999,q*3),i=Math.floor(f),u=f-i;return [i%2?mez(540,90,u):mez(90,540,u),308+i*38]},[px,py]=pt(k);
  const d=`M90 308${rep(3,i=>i<k*3?`${i?`V${308+i*38}`:''}H${pt(Math.min(k,(i+.999)/3))[0]}`:'')}`;
  const dentro=`${k>0?`<path d="${d}" fill="none" stroke="${tono}" stroke-width="78" stroke-linecap="square"/>${raya(d,brillo,7,.6)}`:''}${rep(Math.round(h*120),i=>`<circle cx="${74+(i*.618%1)*482}" cy="${284+(i*.755%1)*126}" r="${4+i%4*1.6}" fill="${i%3?'#fff':'#EFE2C8'}"/>`)}`;
  return escena(`${moldeArriba(dentro,'mr')}${h>0&&h<1?rep(34,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${315+mu+((i*37)%130)-65}" cy="${mez(170,340,v)}" r="${3+i%3}" fill="#fff" ${o('#B9A58C',1.2)}/>`}):''}
  ${va<1?`<g opacity="${1-va}" transform="translate(${px} ${py-va*90}) scale(2.1) rotate(8) translate(30 -46)">${P.pincel}</g>`:''}${so>0?en(315+mu+Math.sin(s*15)*11,106,colador(50,'#FFFDF6'),.8,0,so):''}`,
  columna({g:T[grasa],h:A.harina},[['g',nombre,.02],['h','Harina',.48]],t),lin(t,.92,.97));
};
export const engrasar=engrasarCon('mantequilla','Mantequilla','#F9D55A','#FFF0A8');
export const engrasarConAceite=engrasarCon('aceite','Aceite','#E8C548','#FFF3B4');

/* ================= Batir ================= */
/* Como enElBol, con la lista a la derecha. Cada cosa lleva además n (su dibujo en IC) y q (lo que pone en la etiqueta).
   final.sigue: la escena continúa, así que aún no sale el tic */
export const batirCon=(IC,cosas,final)=>{
  const f=enElBol(cosas,final),filas=cosas.map((c,i)=>[c.n,c.q,i?i*.56/cosas.length:.02]);
  return (t,s)=>escena(f(t,s),(filas.length>3?lista:columna)(IC,filas,t),final.sigue?0:lin(t,.94,.985));
};
// El bizcocho sube en el molde, con su adorno por encima. adorno(x,y,i): lo que se ve en la corteza
export const enElHorno=(color,adorno)=>k=>{
  const a=mez(-6,58,tramo(k,.05,.75)),alto=x=>-78-a+Math.pow(Math.abs(x)/136,2.6)*(a*.65+12);
  return moldeFrente(260,386,.86,a,color(k))+`<g transform="translate(260 386) scale(.86)">${rep(22,i=>{const x=-116+i*11;return adorno(x,alto(x)+8+azar(i)*9,i)})}</g>`;
};

/* ================= La rebanada servida ================= */
// Rebanada tumbada, con el corte a la vista. (0,0) es donde se apoya; plano pasa un punto del corte a la rebanada tumbada
const GIRO=-.16, GRUESO=30;
export const plano=(x,y)=>{const u=x*Math.cos(GIRO)-(y+62)*Math.sin(GIRO),v=x*Math.sin(GIRO)+(y+62)*Math.cos(GIRO);return [+(1.42*(u-.3*v)).toFixed(1),+(.86*v-34).toFixed(1)]};
const corte=e=>{const p=(x,y)=>plano(x*e,-62+(y+62)*e).join(' ');return `M${p(-60,-4)}Q${p(-62,0)} ${p(-56,0)}L${p(56,0)}Q${p(62,0)} ${p(62,-6)}L${p(62,-84)}Q${p(58,-122)} ${p(0,-124)}Q${p(-58,-122)} ${p(-62,-84)}Z`};
const capas=e=>rep(GRUESO/2+1,i=>`<path transform="translate(0 ${GRUESO-i*2})" d="${corte(1)}" ${e}/>`);
// Altura de la corteza de arriba en x
export const cresta=x=>-84-38*Math.pow(1-Math.pow(Math.min(1,Math.abs(x)/61),2.6),.6);
// lado, corteza y miga: los colores. dentro: lo que se ve en el corte
export const tumbada=({lado,corteza,miga},dentro)=>`<g transform="translate(0 -24)">${capas(`fill="none" ${o(D,9)}`)}${capas(`fill="${lado}"`)}<path d="${corte(1)}" fill="${corteza}" ${o(D,4)}/><path d="${corte(.89)}" fill="${miga}"/>${dentro}</g>`;
