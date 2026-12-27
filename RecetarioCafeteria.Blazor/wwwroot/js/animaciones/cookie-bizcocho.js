import { lin, tramo, mez, rep, K, st, pieza, txt, sello } from './comun.js';
import { PIEZAS } from './reposteria.js';
import { TARTA, batir, conPausa, alHorno, YOGUR, TABLETA } from './bizcocho.js';
import { SERVICIO, servirEn } from './bandeja.js';

const HUEVO=[250,226,142], AMARILLA=[249,222,130], MASA=[240,205,140], HECHO=[208,142,72];

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 harina:TARTA.harina,
 levadura:TARTA.levadura,
 sal:TARTA.sal,
 aceite:TARTA.aceite,
 vainilla:TARTA.vainilla,
 yogur:YOGUR,
 azucar:TARTA.azucar,
 huevos:TARTA.huevos,
 chocolate:TABLETA,
 bol:PIEZAS.bol,
 batidora:TARTA.batidora,
 molde:`<path d="M-48 -14 H48 L58 0 H-58Z" fill="#E5DFD7" ${st}/><path d="M-58 0 H58 L52 24 H-52Z" fill="#B9B1A8" ${st}/><path d="M-43 -9 H43 L49 -2 H-49Z" fill="#9B9288"/>`,
 pincel:TARTA.pincel,
 cuchillo:TARTA.cuchillo,
 bascula:PIEZAS.bascula,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 tenedor:SERVICIO.tenedor,
 cuchilloMesa:SERVICIO.cuchillo
};
const ic=pieza(IC);
const cuadrado=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><rect x="-11" y="-11" width="22" height="22" rx="4" fill="#5A2E18" stroke="${K}" stroke-width="3.5"/><path d="M-5 -5 H4" stroke="#9A6440" stroke-width="3" stroke-linecap="round"/></g>`;

/* ================= Los pasos ================= */
// Molde alargado (tres veces más largo que ancho) visto desde arriba
function engrasar(t,s){
  const k=lin(t,.04,.44),h=lin(t,.54,.86),va=tramo(t,.44,.5),so=tramo(t,.48,.54)*(1-tramo(t,.86,.91)),mu=Math.sin(s*3)*150;
  const P=q=>{const f=Math.min(2.999,q*3),i=Math.floor(f),u=f-i;return [i%2?mez(540,90,u):mez(90,540,u),320+i*32]},[px,py]=P(k);
  return `<rect x="35" y="262" width="560" height="184" rx="24" fill="#D8D2CA" stroke="${K}" stroke-width="9"/><rect x="63" y="288" width="504" height="130" rx="14" fill="#A79E94" stroke="${K}" stroke-width="6"/><clipPath id="mr"><rect x="66" y="291" width="498" height="124" rx="12"/></clipPath>
  <g clip-path="url(#mr)">${k>0?`<path d="M90 320 ${rep(3,i=>i<k*3?`${i?`V${320+i*32}`:''} H${P(Math.min(k,(i+.999)/3))[0]}`:'')}" fill="none" stroke="#FFD84F" stroke-width="70" stroke-linecap="square" stroke-linejoin="miter"/>`:''}${rep(Math.round(h*110),i=>`<circle cx="${74+(i*.618%1)*482}" cy="${298+(i*.755%1)*110}" r="${4+i%4*1.6}" fill="#fff"/>`)}</g>
  ${h>0&&h<1?rep(34,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${315+mu+((i*37)%130)-65}" cy="${mez(196,350,v)}" r="${3+i%3}" fill="#fff" stroke="#b9a58c" stroke-width="1.2"/>`}):''}
  ${va<1?`<g opacity="${1-va}" transform="translate(${px} ${py-va*90}) scale(2.1) rotate(8) translate(30 -46)">${IC.pincel}</g>`:''}${so>0?`<g opacity="${so}" transform="translate(${329+mu+Math.sin(s*15)*11} 140) scale(1.7)">${TARTA.colador}</g>`:''}
  ${pieza({m:TARTA.mantequilla})('m',684,384,1.3,0,1-va*.65)}${ic('harina',684,262,1.2,0,mez(.35,1,va))}${sello(684,128,lin(t,.92,.97))}`;
}
// La tableta se corta en cuadraditos
function cortar(t,s){
  const F=4,C=7,L=50,k=lin(t,.08,.62),q=lin(t,.66,.82),x0=140,y0=172,corte=k*(C-1),n=Math.min(C-2,Math.floor(corte)),u=corte-n,vivo=k>0&&k<1;
  const sep=c=>vivo||k>=1?Math.min(c,k>=1?C:n+(u>.6?1:0))*7:0,sepF=q*9;
  const cu=rep(F*C,i=>{const c=i%C,f=Math.floor(i/C),r=q*((i*37)%26-13);return `<g transform="translate(${x0+c*L+sep(c)+25} ${y0+f*(L+sepF)+25-q*14}) rotate(${r})"><rect x="-25" y="-25" width="50" height="50" rx="5" fill="#5A2E18" stroke="${K}" stroke-width="5"/><rect x="-14" y="-14" width="28" height="28" rx="4" fill="none" stroke="#8A5230" stroke-width="4"/></g>`});
  const kx=x0+(n+1)*L+sep(n+1)-3,ky=mez(-60,14,vivo?Math.sin(Math.min(1,u/.6)*Math.PI/2)*(1-tramo(u,.7,1)):0);
  return `<path d="M84 128 ${rep(12,i=>`L${104+i*40} ${i%2?128:142}`)} L556 128 L562 436 ${rep(12,i=>`L${540-i*40} ${i%2?436:424}`)} L78 436Z" fill="#E0BC4F" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><rect x="104" y="156" width="432" height="256" rx="8" fill="#F3EEE6"/>${cu}
  ${vivo?`<g transform="translate(${kx} ${ky+150})"><path d="M-7 -40 H9 V240 Q-7 226 -7 200Z" fill="#E5DFD7" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-13 -128 Q0 -140 14 -128 V-40 H-13Z" fill="#E0BC4F" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`:''}
  ${ic('chocolate',682,150,1.2)}${txt(682,270,'300 g',52,'middle')}${sello(682,350,lin(t,.88,.94))}`;
}
const huevos=batir([{k:'huevo',num:3,q:'3',n:'huevos',alto:28,c:[252,226,140]},{k:'polvo',q:'220 g',n:'azúcar',alto:32,c:[253,232,165]}],{c:HUEVO,sube:66,doble:1});
const aceite=batir([{k:'chorro',q:'180 ml',n:'aceite',alto:12,c:[249,220,118]},{k:'chorro',i:'vainilla',col:'#6b4420',gr:9,q:'15 ml',n:'vainilla',alto:3,c:[247,216,120]},{k:'chorro',d:YOGUR,col:'#fff',gr:26,q:'1',n:'yogur',alto:11,c:[252,230,160]}],{base:{n:316,c:HUEVO},c:AMARILLA,sube:0});
const harina=batir([{k:'polvo',d:IC.harina,pc:'#FFF8EC',q:'230 g',n:'harina',alto:18,c:[250,228,170]},{k:'polvo',d:IC.levadura,q:'15 g',n:'levadura',alto:2,c:[250,228,170]},{k:'polvo',d:IC.sal,q:'Sal',n:'',alto:1,c:[250,228,170]}],{base:{n:312,c:AMARILLA},c:MASA,sube:0,mano:1});
const chocolate=batir([{k:'lluvia',q:'300 g',n:'chocolate',alto:16,c:MASA}],{base:{n:306,c:MASA},c:MASA,sube:0,trozo:cuadrado});

// Una ración: rebanada tumbada en la bandeja, con el chocolate a la vista. El grosor es el de partir el bizcocho en 10.
// (0,0) es donde se apoya; plano pasa un punto del corte a la rebanada tumbada
const GIRO=-.16, GRUESO=30;
const plano=(x,y)=>{const u=x*Math.cos(GIRO)-(y+62)*Math.sin(GIRO),v=x*Math.sin(GIRO)+(y+62)*Math.cos(GIRO);return `${(1.42*(u-.3*v)).toFixed(1)} ${(.86*v-34).toFixed(1)}`};
const corte=e=>{const p=(x,y)=>plano(x*e,-62+(y+62)*e);return `M${p(-60,-4)} Q${p(-62,0)} ${p(-56,0)} L${p(56,0)} Q${p(62,0)} ${p(62,-6)} L${p(62,-84)} Q${p(58,-122)} ${p(0,-124)} Q${p(-58,-122)} ${p(-62,-84)}Z`};
const TROZOS=[[-36,-24,10],[-4,-20,-15],[34,-26,25],[-40,-56,-8],[-8,-50,20],[20,-54,-25],[42,-62,12],[-28,-84,30],[4,-82,-12],[30,-92,8],[-6,-106,18]];
const trozo=([x,y,r])=>{const a=r*Math.PI/180,q=[[-9,-9],[9,-9],[9,9],[-9,9]].map(([m,n])=>plano(x+m*Math.cos(a)-n*Math.sin(a),y+m*Math.sin(a)+n*Math.cos(a)));return `<path d="M${q.join(' L')}Z" fill="#5A2E18" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M${plano(x-4,y-3)} L${plano(x+4,y-3)}" stroke="#9A6440" stroke-width="3" stroke-linecap="round"/>`};
const MIGAS=[[-20,-36],[14,-36],[-50,-40],[48,-44],[-24,-68],[8,-66],[-46,-76],[48,-82],[-12,-94],[18,-104],[14,-8],[-18,-6]];
const canto=e=>rep(GRUESO/2+1,i=>`<path transform="translate(0 ${GRUESO-i*2})" d="${corte(1)}" ${e}/>`);
const rebanada=`${canto(`fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"`)}${canto('fill="#A9692C"')}<path d="${corte(1)}" fill="#C4843C" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${corte(.88)}" fill="#F0CB8C"/>${MIGAS.map(([x,y])=>`<path d="M${plano(x-3,y)} L${plano(x+3,y)}" stroke="#D9A860" stroke-width="5" stroke-linecap="round"/>`).join('')}${TROZOS.map(trozo).join('')}`;
const servir=servirEn(rebanada,1);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 engrasar:{f:conPausa(engrasar),seg:7,quieto:.72,a:'Un pincel unta un molde rectangular y alargado con mantequilla y después se espolvorea harina.'},
 cortar:{f:conPausa(cortar),seg:7,quieto:.98,a:'Un cuchillo corta una tableta de 300 gramos de chocolate en cuadraditos, sobre su propio envoltorio abierto.'},
 huevos:{f:conPausa(huevos),seg:9,quieto:.92,a:'Caen al bol tres huevos y 220 gramos de azúcar. Se baten hasta que doblan su volumen.'},
 aceite:{f:conPausa(aceite),seg:10,quieto:.85,a:'Se añaden 180 mililitros de aceite con 15 mililitros de vainilla y el yogur, y se sigue batiendo.'},
 harina:{f:conPausa(harina,1.06),seg:11,quieto:.7,a:'Caen 230 gramos de harina, 15 de levadura y la sal. Primero se mezcla a mano con la batidora apagada y después se enciende.'},
 chocolate:{f:conPausa(chocolate),seg:7,quieto:.9,a:'Los cuadraditos de chocolate caen en la masa y se mezclan.'},
 hornear:{f:alHorno({min:48,masa:MASA,hecho:HECHO,trozo:cuadrado}),seg:9,quieto:.72,a:'La masa con chocolate llena el molde alargado y se hornea a 180 grados durante 48 minutos.'},
 servir:{f:servir,seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una rebanada tumbada de bizcocho con trozos de chocolate por dentro, una servilleta, un tenedor y un cuchillo.'}
};
