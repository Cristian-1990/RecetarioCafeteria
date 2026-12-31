import { lin, tramo, mez, rep, K, st, pieza, txt, sello, rec } from './comun.js';
import { PIEZAS, piel, BOL } from './reposteria.js';
import { TARTA, batir, conPausa, alHorno, tabla } from './bizcocho.js';
import { SERVICIO, servirEn } from './bandeja.js';
import { MOLDE_ALARGADO, GRUESO, engrasar, plano, tumbada } from './bizcocho-alargado.js';

// Los limones, el exprimidor y el paso de rallarlos y exprimirlos
const LIMON={
 limones:`<path d="M-50 10 Q-60 4 -48 -4 C-40 -34 10 -42 32 -14 Q46 -10 46 2 Q44 12 34 14 C14 44 -36 40 -50 10Z" fill="#FFD21F" ${st}/><path d="M-26 -8h.1M-10 6h.1M8 -10h.1M16 10h.1M-20 18h.1" ${st} stroke="#C99A00" stroke-width="5"/><path d="M34 -20 Q28 -48 56 -52 Q58 -26 34 -20Z" fill="#5E9438" ${st}/>`,
 exprimidor:`<path d="M-54 4 H54 L42 48 H-42Z" fill="#fff" ${st}/><path d="M-22 4 Q-18 -44 0 -50 Q18 -44 22 4Z" fill="#FFE27A" ${st}/><path d="M0 -44 V2 M-10 -30 L-12 2 M10 -30 L12 2" ${st} stroke-width="3"/><path d="M-60 4 H60" ${st} stroke-width="8"/>`
};
const PUNTOS=[...Array(40)].map((_,i)=>({x:(i*.57+.2)%1-.5,y:(i*.755+.1)%1,r:(i*67)%180}));
const gota=(x,y,e,col)=>`<path transform="translate(${x} ${y}) scale(${e})" d="M0 -14 Q12 4 0 12 Q-12 4 0 -14Z" fill="${col}" stroke="${K}" stroke-width="3"/>`;
const medioLimon=`<path d="M-44 6 C-46 -34 -18 -46 -8 -46 Q0 -58 8 -46 C18 -46 46 -34 44 6Z" fill="#FFD21F" ${st}/><ellipse cy="6" rx="44" ry="10" fill="#FFF3A6" ${st}/>`;
function rallarYExprimir(t,s){
  const a=lin(t,.06,.44),b=lin(t,.54,.86),ra=a>0&&a<1,ex=b>0&&b<1,mx=ra?Math.sin(s*9)*26:0,gira=ex?Math.sin(s*5)*16:0;
  const n=Math.round(a*34),nivel=mez(440,352,b);
  return `${rec(BOL,205,390,0,.76,null,'',PUNTOS.slice(0,n).map((p,i)=>piel(205+p.x*mez(90,150,i/34),440-Math.max(0,1-Math.abs(p.x)*2)*p.y*58,p.r)).join(''),'l1')}
  ${ra?rep(8,i=>{const v=(s*1.5+i/8)%1;return piel(175+(i*37)%60,mez(230,430,v),v*200+i*50)}):''}
  <g transform="translate(205 206) rotate(72) scale(1.35)">${PIEZAS.rallador}</g>${pieza(LIMON)('limones',205+mx,122,1,0,mez(1,.35,tramo(t,.44,.5)))}
  ${rec('M-92 -50 H92 L78 60 H-78Z',580,386,0,1,b>0?nivel:null,'#FFE873','','l2')}
  ${ex?rep(4,i=>{const v=(s*1.3+i/4)%1;return gota(530+i*33,mez(322,nivel,v),.8,'#FFE873')}):''}
  <path d="M480 330 H680" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M542 326 Q548 250 580 240 Q612 250 618 326Z" fill="#FFF3D6" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <g transform="translate(580 ${mez(150,238,tramo(t,.46,.54))+(ex?Math.sin(s*5)*5:0)}) rotate(${gira}) scale(1.55)">${medioLimon}</g>
  ${sello(393,300,lin(t,.9,.96))}`;
}

const HUEVO=[250,226,142], AMARILLA=[250,226,132], MASA=[250,230,146], HECHO=[222,166,78], ZUMO='#FFE25A', SEMILLA='#2B2F3A';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const vasoZumo=`<path d="M-34 -40 H34 L27 48 H-27Z" fill="#fff" ${st}/><path d="M-31 -8 H31 L26 45 H-26Z" fill="${ZUMO}"/><path d="M-34 -40 H34 L27 48 H-27Z" fill="none" ${st}/><path d="M-22 6 L-19 32" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
export const cuencoCon=(monton,adorno='')=>`${monton}<path d="M-50 0 H50 C48 34 26 46 0 46 C-26 46 -48 34 -50 0Z" fill="#fff" ${st}/>${adorno}`;
const flor=`<g transform="translate(0 22)">${[0,90,180,270].map(a=>`<path transform="rotate(${a})" d="M0 0 C-12 -5 -11 -18 0 -18 C11 -18 12 -5 0 0Z" fill="#DB4630" stroke="${K}" stroke-width="2.5"/>`).join('')}<circle r="4.5" fill="${SEMILLA}"/></g>`;
const ralladura=cuencoCon(`<path d="M-44 2 Q-30 -26 -12 -28 Q0 -40 14 -28 Q32 -24 44 2Z" fill="#FFC23D" ${st}/><path d="M-22 -10 h10 M0 -20 h10 M14 -8 h10 M-6 -6 h8" stroke="#C98F1C" stroke-width="4" stroke-linecap="round"/>`);
const IC={
 limones:LIMON.limones,
 harina:TARTA.harina,
 levadura:TARTA.levadura,
 sal:TARTA.sal,
 amapola:cuencoCon(`<path d="M-44 2 Q-30 -26 -10 -28 Q2 -36 14 -28 Q32 -22 44 2Z" fill="${SEMILLA}" ${st}/><path d="M-26 -8h.1M-12 -18h.1M2 -10h.1M14 -20h.1M26 -8h.1M-2 -24h.1" stroke="#8E97AB" stroke-width="5" stroke-linecap="round"/>`,flor),
 aceite:TARTA.aceite,
 leche:PIEZAS.condensada,
 huevos:TARTA.huevos,
 azucar:TARTA.azucar,
 mantequilla:TARTA.mantequilla,
 glas:TARTA.glas,
 zumo:vasoZumo,
 bol:PIEZAS.bol,
 batidora:TARTA.batidora,
 molde:MOLDE_ALARGADO,
 pincel:TARTA.pincel,
 rallador:PIEZAS.rallador,
 exprimidor:LIMON.exprimidor,
 bascula:PIEZAS.bascula,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 tenedor:SERVICIO.tenedor,
 cuchilloMesa:SERVICIO.cuchillo
};
const ic=pieza(IC);
export const semilla=(x,y,r=0,e=1)=>`<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="${4.6*e}" ry="${3.4*e}" fill="${SEMILLA}"/>`;

// Número entre 0 y 1 que parece al azar, pero sale siempre igual: así las semillas caen sueltas, sin hacer filas
export const azar=i=>{const v=Math.sin(i*12.9898+4.1)*43758.5453;return v-Math.floor(v)};

/* ================= Los pasos ================= */
// Nevera abierta, sin nada dentro
export const FRIGO=`<path d="M96 40 H424 Q440 40 440 56 V446 H80 V56 Q80 40 96 40Z" fill="#D5DADD" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><rect x="108" y="68" width="304" height="352" rx="10" fill="#E3F1F7" stroke="${K}" stroke-width="7"/><path d="M112 190 H408 M112 366 H408" stroke="${K}" stroke-width="7"/><path d="M118 180 H402 M118 356 H402" stroke="#A9CBDA" stroke-width="6"/><rect x="214" y="80" width="92" height="12" rx="6" fill="#fff" stroke="#A9CBDA" stroke-width="3"/>`;
// El zumo y la ralladura esperan en la nevera
function nevera(t){
  const a=tramo(t,.06,.36),b=tramo(t,.24,.54),p=tramo(t,.6,.7);
  const pon=(d,x,k,e)=>k<=0?'':`<g opacity="${Math.min(1,k*5)}" transform="translate(${mez(600,x,k)} ${308-Math.sin(k*Math.PI)*24}) scale(${e})">${d}</g>`;
  return `${FRIGO}
  ${pon(vasoZumo,188,a,1)}${pon(ralladura,322,b,1)}
  ${p>0?`<g opacity="${p}"><g transform="translate(620 150)" stroke="#3E8FB5" stroke-width="11" stroke-linecap="round" fill="none">${[0,60,120].map(g=>`<path transform="rotate(${g})" d="M0 -62 V62 M-16 -50 L0 -34 L16 -50 M-16 50 L0 34 L16 50"/>`).join('')}</g>${txt(620,268,'En frío',44,'middle')}</g>`:''}${sello(620,364,lin(t,.82,.92))}`;
}
const limones=(t,s)=>t<.66?rallarYExprimir(Math.min(1,t/.62),s)+txt(393,110,'x 2',62,'middle'):nevera((t-.66)/.34);
const huevos=batir([{k:'huevo',num:4,q:'4',n:'huevos',alto:34,c:[252,226,140]},{k:'polvo',q:'250 g',n:'azúcar',alto:32,c:[253,232,165]}],{c:HUEVO,sube:46,sigue:1,sinTic:1});
const aceite=batir([{k:'chorro',q:'180 ml',n:'aceite',alto:14,c:[249,222,124]},{k:'chorro',d:IC.leche,col:'#FFF6DC',gr:22,q:'100 g',n:'condensada',alto:12,c:[252,230,150]}],{base:{n:328,c:HUEVO},c:AMARILLA,sube:0});
// Primero se baten los huevos y el azúcar; después se añade lo líquido y se sigue batiendo
const batido=(t,s)=>t<.5?huevos(t/.5,s):aceite(Math.min(1,(t-.5)/.46),s);
const harina=batir([{k:'polvo',d:IC.harina,pc:'#FFF8EC',q:'220 g',n:'harina',alto:16,c:[251,232,160]},{k:'polvo',d:IC.amapola,pc:SEMILLA,q:'3',n:'cucharadas',alto:2,c:[251,232,160]},{k:'polvo',d:IC.levadura,q:'15 g',n:'levadura',alto:2,c:[251,232,160]},{k:'polvo',d:IC.sal,q:'Sal',n:'una pizca',alto:1,c:[251,232,160]},{k:'chorro',d:vasoZumo,col:ZUMO,q:'Zumo',n:'2 limones',alto:8,c:[252,232,140]},{k:'polvo',d:ralladura,pc:'#FFC23D',q:'Piel',n:'rallada',alto:2,c:[252,232,140]}],{base:{n:312,c:AMARILLA},c:MASA,sube:0,trozo:(x,y,r)=>semilla(x+(r*7)%31-15,y+(r*5)%27-8,r),desde:.13});
const glaseado=batir([{k:'polvo',q:'300 g',n:'azúcar glas',alto:62,c:[255,255,255]},{k:'chorro',d:vasoZumo,col:ZUMO,gr:13,q:'60 ml',n:'zumo limón',alto:12,c:[255,254,240]}],{c:[255,253,238],sube:0});

// El bizcocho entero, de lado. El glaseado cae por encima y escurre; después, las semillas
const ENTERO='M94 426 L84 330 Q88 274 150 264 Q300 246 450 264 Q512 274 516 330 L506 426 Q300 434 94 426Z';
const GOTAS=[34,58,28,74,40,24,66,36,52,26,44];
const GLASA=`M86 322 Q90 274 150 264 Q300 246 450 264 Q510 274 514 322 ${GOTAS.map(g=>`q-2 ${g} -19.5 ${g} q-17 0 -19.4 ${-g}`).join(' ')}Z`;
function cubrir(t,s){
  const k=lin(t,.08,.54),g=lin(t,.64,.86),o=tramo(t,.02,.07)*(1-tramo(t,.56,.62)),x=mez(96,506,k),cae=k>0&&k<1;
  return `${tabla(300,500)}<path d="${ENTERO}" fill="rgb(${HECHO})" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M112 396 Q300 408 488 396" fill="none" stroke="#B9832F" stroke-width="7" stroke-linecap="round"/>
  ${k>0?`<clipPath id="gl"><rect x="70" y="230" width="${x-70+12}" height="200"/></clipPath><g clip-path="url(#gl)"><path d="${GLASA}" fill="#FFFDF2" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M124 292 Q160 276 220 272 M250 268 H290" fill="none" stroke="#E6DFC4" stroke-width="8" stroke-linecap="round"/></g>`:''}
  ${rep(Math.round(g*70),i=>{const u=(i+azar(i))/70*7%1,px=110+u*380,sup=252+Math.pow(Math.abs(px-300)/200,3)*26;return semilla(px,sup+10+azar(i+200)*44,i*47,1.05)})}
  ${g>0&&g<1?rep(26,i=>{const v=(s*1.4+i*.137)%1;return semilla(130+((i*73)%340),mez(40,262,v),i*50+v*200)}):''}
  ${o>0?`<g opacity="${o}">${cae?`<path d="M${x} 150 Q${x+Math.sin(s*5)*4} 200 ${x} 268" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M${x} 146 Q${x+Math.sin(s*5)*4} 200 ${x} 270" fill="none" stroke="#FFFDF2" stroke-width="15" stroke-linecap="round"/>`:''}<g transform="translate(${x+70} 84) rotate(${cae?-70:-20}) scale(1.6)">${IC.bol}<path d="M-50 -20 H50 Q46 -6 40 2 H-40 Q-48 -8 -50 -20Z" fill="#FFFDF2"/></g></g>`:''}
  ${[['glas','Glaseado',0],['amapola','Amapola',.58]].map(([n,c,m],i)=>{const q=mez(.28,1,tramo(t,m,m+.05));return ic(n,682,110+i*152,1,0,q)+txt(682,196+i*152,c,32,'middle',K,q)}).join('')}${sello(682,408,lin(t,.9,.96))}`;
}
// Rebanada tumbada: miga amarilla con semillas y el glaseado solo por encima, sin bajar por los lados
const ARCO=`M${plano(-51,-107)} Q${plano(-37,-123)} ${plano(0,-125)} Q${plano(37,-123)} ${plano(51,-107)}`;
const glasa=e=>`<path d="${ARCO}" fill="none" ${e} stroke-linecap="round" stroke-linejoin="round"/>`;
const enCorte=rep(42,i=>{const x=-47+azar(i)*94,y=-9-azar(i+90)*(Math.abs(x)>34?78:98);const [a,b]=plano(x,y).split(' ');return semilla(a,b,i*47,.72)});
const enGlasa=[[-46,-112],[-33,-120],[-21,-123],[-9,-126],[3,-123],[15,-126],[26,-122],[37,-120],[47,-111]].map(([x,y],i)=>{const [a,b]=plano(x,y).split(' ');return semilla(a,b,i*50,.72)}).join('');
const rebanada=tumbada({lado:'#C48A34',corteza:'#DDA748',miga:'#FAE596'},enCorte+glasa(`stroke="${K}" stroke-width="22"`)+glasa('stroke="#FFFDF2" stroke-width="13"')+enGlasa);
const servir=servirEn(rebanada,1);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 engrasar:{f:conPausa(engrasar),seg:7,quieto:.72,a:'Un pincel unta un molde rectangular y alargado con mantequilla y después se espolvorea harina.'},
 limones:{f:limones,seg:12,quieto:.98,a:'Se ralla la piel de dos limones y se exprimen. El zumo y la ralladura se guardan en la nevera.'},
 huevos:{f:batido,seg:11,quieto:.95,a:'Caen al bol cuatro huevos y 250 gramos de azúcar blanco, y se baten. Después se añaden 180 mililitros de aceite y 100 gramos de leche condensada, y se sigue batiendo.'},
 harina:{f:conPausa(harina),seg:12,quieto:.88,a:'Caen 220 gramos de harina, tres cucharadas de semillas de amapola, 15 gramos de levadura, una pizca de sal, y el zumo y la ralladura de limón. Después se bate.'},
 hornear:{f:alHorno({min:48,masa:MASA,hecho:HECHO,trozo:semilla}),seg:9,quieto:.72,a:'La masa llena el molde alargado y se hornea a 180 grados durante 48 minutos.'},
 glaseado:{f:conPausa(glaseado),seg:8,quieto:.88,a:'En un bol se mezclan 300 gramos de azúcar glas y 60 mililitros de zumo de limón.'},
 cubrir:{f:cubrir,seg:8,quieto:.98,a:'Con el bizcocho ya frío, el glaseado cae por encima y escurre por los lados. Para acabar, se echan semillas de amapola.'},
 servir:{f:servir,seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una rebanada tumbada de bizcocho de limón con glaseado y semillas de amapola, una servilleta, un tenedor y un cuchillo.'}
};
