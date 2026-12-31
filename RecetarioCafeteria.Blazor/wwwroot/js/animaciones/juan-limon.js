import { lin, tramo, mez, color, rep } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G, o, etiqueta, columna, enVuelo } from './tostada-pintada.js';
import { RELLENO } from './relleno-pintado.js';
import { P, suelto, TENEDOR, pieza, raya, sombra, piel, cuenco, escena, conPausa, alHorno, tablero, servir } from './tarta-pintada.js';
import { MOLDE_LARGO, azar, batirCon, enElHorno, engrasar, plano, semilla, tumbada } from './bizcocho-pintado.js';
import { limones as rallarYExprimir } from './lemon-pie.js';

const HUEVO=[250,226,142], AMARILLA=[250,226,132], MASA=[250,230,146], HECHO=[222,166,78], ZUMO='#FFE05A', SECA=[251,232,160], CON_ZUMO=[252,232,140];

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const RALLADURA=`${pieza('M-46 4Q-30 -26 0 -27Q30 -26 46 4Z','#F7B52C')}${rep(9,i=>piel(((i*.7549+.3)%1-.5)*62,-4-((i*.5698+.1)%1)*12,i*47,'#FFE08A'))}${pieza('M-54 2H54C52 34 28 48 14 48H-14C-28 48 -52 34 -54 2Z',G('tapa'))}${raya('M-42 12Q-38 30 -22 38','#fff',4,.8)}`;
const IC={
 limones:A.limones, harina:A.harina, levadura:A.levadura, sal:A.sal, amapola:T.amapola, aceite:T.aceite, leche:T.condensada, huevos:A.huevos, azucar:A.azucar,
 mantequilla:T.mantequilla, glas:A.azucarGlas, zumo:A.zumoLimon,
 bol:RELLENO.bol, batidora:suelto(P.batidora,0,.96), molde:suelto(MOLDE_LARGO), pincel:suelto(P.pincel), rallador:suelto(P.rallador,0,.95), exprimidor:suelto(P.exprimidor), bascula:suelto(P.bascula),
 bandeja:RELLENO.bandeja, mantel:RELLENO.mantel, servilleta:RELLENO.servilleta, tenedor:TENEDOR, cuchilloMesa:RELLENO.cuchilloMesa
};
// Los que solo salen en las escenas
const E={...IC, ralladura:suelto(RALLADURA)};

/* ================= Los pasos ================= */
// El zumo y la ralladura esperan en la nevera
function nevera(t){
  const a=tramo(t,.06,.36),b=tramo(t,.24,.54),p=tramo(t,.6,.7),pon=(d,x,k)=>k<=0?'':`<g opacity="${Math.min(1,k*5)}" transform="translate(${mez(620,x,k)} ${318-Math.sin(k*Math.PI)*24}) scale(.98)">${d}</g>`;
  return escena(`<g transform="translate(66 0)">${sombra(268,452,206,16)}${pieza('M96 40H424Q440 40 440 56V448H80V56Q80 40 96 40Z',G('loza'),6)}<rect x="106" y="66" width="308" height="356" rx="12" fill="#DDEEF5" ${o(D,5)}/>${raya('M122 84V400','#fff',7,.7)}<rect x="212" y="78" width="96" height="14" rx="7" fill="#FFFDF0" ${o('#A9CBDA',3)}/>${[190,376].map(y=>raya(`M110 ${y}H410`,D,10)+raya(`M110 ${y}H410`,'#F4FBFD',5)).join('')}
  ${pon(E.zumo,186,a)}${pon(E.ralladura,326,b)}</g>`,
  `<g opacity="${p}"><circle cx="676" cy="206" r="92" fill="${G('blancoDentro')}" ${o(D,5)}/><g transform="translate(676 206) scale(1.1)">${[0,60,120].map(g=>`<g transform="rotate(${g})">${raya('M0 -62V62M-16 -50L0 -34L16 -50M-16 50L0 34L16 50','#2F86B0',10)}</g>`).join('')}</g>${etiqueta(676,342,'En frío')}</g>`,lin(t,.82,.92));
}
const limones=(t,s)=>t<.66?rallarYExprimir(Math.min(.88,t/.62*.88),s)+etiqueta(400,150,'x 2'):nevera((t-.66)/.34);
const huevos=batirCon(E,[{k:'huevo',num:4,n:'huevos',q:'4',alto:34,c:[252,226,140]},{k:'polvo',d:cuenco(),n:'azucar',q:'250 g',alto:32,c:[253,232,165]}],{c:HUEVO,sube:46,sigue:1});
const aceite=batirCon(E,[{k:'chorro',d:T.aceite,n:'aceite',q:'180 ml',alto:14,c:[249,222,124]},{k:'chorro',d:T.condensada,col:'#FFF1CF',gr:22,n:'leche',q:'100 g',alto:12,c:[252,230,150]}],{base:{n:328,c:HUEVO},c:AMARILLA,sube:0});
// Primero se baten los huevos y el azúcar; después se añade lo líquido y se sigue batiendo
const batido=(t,s)=>t<.5?huevos(t/.5,s):aceite(Math.min(1,(t-.5)/.46),s);
const harina=batirCon(E,[{k:'polvo',d:enVuelo(A.harina),n:'harina',q:'220 g',alto:16,c:SECA},{k:'polvo',d:T.amapola,pc:'#28304F',n:'amapola',q:'3 cdas.',alto:2,c:SECA},{k:'polvo',d:A.levadura,n:'levadura',q:'15 g',alto:2,c:SECA},{k:'polvo',d:A.sal,n:'sal',q:'1 pizca',alto:1,c:SECA},{k:'chorro',d:A.zumoLimon,col:ZUMO,n:'zumo',q:'Zumo',alto:8,c:CON_ZUMO},{k:'polvo',d:RALLADURA,pc:'#F7B52C',n:'ralladura',q:'Piel',alto:2,c:CON_ZUMO}],{base:{n:312,c:AMARILLA},c:MASA,sube:0,trozo:(x,y,r)=>semilla(x+(r*7)%31-15,y+(r*5)%27-8,r,1.15),desde:.13});
const glaseado=batirCon(E,[{k:'polvo',d:cuenco(),n:'glas',q:'300 g',alto:62,c:[255,255,255]},{k:'chorro',d:A.zumoLimon,col:ZUMO,gr:13,n:'zumo',q:'60 ml',alto:12,c:[255,254,240]}],{c:[255,252,232],sube:0});

// El bizcocho entero, de lado. El glaseado cae por encima y escurre; después, las semillas
const ENTERO='M94 432L84 336Q88 280 150 270Q300 252 450 270Q512 280 516 336L506 432Q300 440 94 432Z';
const GOTAS=[34,58,28,74,40,24,66,36,52,26,44];
const GLASA=`M86 328Q90 280 150 270Q300 252 450 270Q510 280 514 328${GOTAS.map(g=>`q-2 ${g} -19.5 ${g}q-17 0 -19.4 ${-g}`).join('')}Z`;
function cubrir(t,s){
  const k=lin(t,.08,.54),g=lin(t,.64,.86),op=tramo(t,.02,.07)*(1-tramo(t,.56,.62)),x=mez(96,506,k),cae=k>0&&k<1;
  return escena(`${tablero(300,470)}${sombra(306,434,216,12)}${pieza(ENTERO,G('cortezaLimon'),5)}<path d="${ENTERO}" fill="${G('hondo')}"/>${raya('M114 404Q300 414 486 404','#8E5E1C',5,.55)}${raya('M104 340L112 396','#FFE9B4',6,.7)}
  ${k>0?`<clipPath id="gl"><rect x="70" y="230" width="${x-70+12}" height="200"/></clipPath><g clip-path="url(#gl)">${pieza(GLASA,G('glasa'),4.5)}${raya('M124 298Q160 282 220 278M250 274H290','#fff',8)}${raya('M130 318Q300 296 470 318','#D8CBA0',4,.7)}</g>`:''}
  ${rep(Math.round(g*70),i=>{const u=(i+azar(i))/70*7%1,px=110+u*380,sup=258+Math.pow(Math.abs(px-300)/200,3)*26;return semilla(px,sup+10+azar(i+200)*44,i*47,1.1)})}
  ${g>0&&g<1?rep(26,i=>{const v=(s*1.4+i*.137)%1;return semilla(130+((i*73)%340),mez(40,262,v),i*50+v*200,1.1)}):''}
  ${op>0?`<g opacity="${op}">${cae?raya(`M${x} 140Q${x+Math.sin(s*5)*4} 200 ${x} 274`,'#B9A878',20)+raya(`M${x} 140Q${x+Math.sin(s*5)*4} 200 ${x} 276`,'#FFFDF2',15):''}<g transform="translate(${x+74} 74) rotate(${cae?-70:-20}) scale(1.5)">${pieza('M-54 -22H54C52 14 28 30 14 30H-14C-28 30 -52 14 -54 -22Z',G('tapa'),3)}<path d="M-48 -16H48Q44 -2 36 6H-38Q-46 -4 -48 -16Z" fill="${G('glasa')}"/>${raya('M-40 -6Q-36 12 -22 20','#fff',4,.8)}</g></g>`:''}`,
  columna(E,[['glas','Glaseado',.02],['amapola','Amapola',.58]],t),lin(t,.9,.96));
}

/* ================= La rebanada servida ================= */
// Miga amarilla con semillas y el glaseado solo por encima, sin bajar por los lados
const p=(x,y)=>plano(x,y).join(' '), ARCO=`M${p(-51,-107)}Q${p(-37,-123)} ${p(0,-125)}Q${p(37,-123)} ${p(51,-107)}`;
const enCorte=rep(42,i=>{const x=-47+azar(i)*94,y=-9-azar(i+90)*(Math.abs(x)>34?78:98);return semilla(...plano(x,y),i*47,.75)});
const enGlasa=[[-46,-112],[-33,-120],[-21,-123],[-9,-126],[3,-123],[15,-126],[26,-122],[37,-120],[47,-111]].map(([x,y],i)=>semilla(...plano(x,y),i*50,.8)).join('');
export const racion=tumbada({lado:'#B9832F',corteza:G('cortezaLimon'),miga:G('migaLimon')},enCorte+raya(ARCO,D,22)+raya(ARCO,'#FFFCEC',14.5)+enGlasa);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 engrasar:{f:conPausa(engrasar),seg:7,quieto:.72,a:'Un pincel unta un molde rectangular y alargado con mantequilla y después se espolvorea harina.'},
 limones:{f:limones,seg:12,quieto:.98,a:'Se ralla la piel de dos limones y se exprimen. El zumo y la ralladura se guardan en la nevera.'},
 huevos:{f:batido,seg:11,quieto:.95,a:'Caen al bol cuatro huevos y 250 gramos de azúcar blanco, y se baten. Después se añaden 180 mililitros de aceite y 100 gramos de leche condensada, y se sigue batiendo.'},
 harina:{f:conPausa(harina),seg:12,quieto:.88,a:'Caen 220 gramos de harina, tres cucharadas de semillas de amapola, 15 gramos de levadura, una pizca de sal, y el zumo y la ralladura de limón. Después se bate.'},
 hornear:{f:alHorno({min:48,masa:MASA,alto:58,lleno:358,trozo:semilla,enHorno:enElHorno(k=>color(MASA,HECHO,k),(x,y,i)=>i%2?semilla(x,y+4,i*50,1.1):'')}),seg:9,quieto:.72,a:'La masa llena el molde alargado y se hornea a 180 grados durante 48 minutos.'},
 glaseado:{f:conPausa(glaseado),seg:8,quieto:.88,a:'En un bol se mezclan 300 gramos de azúcar glas y 60 mililitros de zumo de limón.'},
 cubrir:{f:cubrir,seg:8,quieto:.98,a:'Con el bizcocho ya frío, el glaseado cae por encima y escurre por los lados. Para acabar, se echan semillas de amapola.'},
 servir:{f:servir(racion,1),seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una rebanada tumbada de bizcocho de limón con glaseado y semillas de amapola, una servilleta, un tenedor y un cuchillo.'}
};
