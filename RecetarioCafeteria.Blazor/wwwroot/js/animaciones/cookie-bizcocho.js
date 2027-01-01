import { lin, tramo, mez, color, rep } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { G, o, columna, enVuelo } from './tostada-pintada.js';
import { RELLENO } from './relleno-pintado.js';
import { P, suelto, TENEDOR, BOTELLA, pieza, raya, sombra, cuenco, escena, conPausa, alHorno, servir } from './tarta-pintada.js';
import { MOLDE_LARGO, batirCon, cuadrado, enElHorno, engrasar, plano, tumbada } from './bizcocho-pintado.js';

const HUEVO=[250,226,142], AMARILLA=[249,222,130], MASA=[240,205,140], HECHO=[208,142,72], SECA=[250,228,170];

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 harina:A.harina, levadura:A.levadura, sal:A.sal, aceite:T.aceite, vainilla:A.vainilla, yogur:A.yogur, azucar:A.azucar, huevos:A.huevos, chocolate:A.chocolate,
 bol:RELLENO.bol, batidora:suelto(P.batidora,0,.96), molde:suelto(MOLDE_LARGO), pincel:suelto(P.pincel), cuchillo:RELLENO.sierra, bascula:suelto(P.bascula),
 bandeja:RELLENO.bandeja, mantel:RELLENO.mantel, servilleta:RELLENO.servilleta, tenedor:TENEDOR, cuchilloMesa:RELLENO.cuchilloMesa
};

/* ================= Los pasos ================= */
// La tableta se corta en cuadraditos, sobre su envoltorio abierto
function cortar(t){
  const F=4,C=7,L=50,k=lin(t,.08,.62),q=lin(t,.66,.82),x0=120,y0=172,corte=k*(C-1),n=Math.min(C-2,Math.floor(corte)),u=corte-n,vivo=k>0&&k<1;
  const sep=c=>vivo||k>=1?Math.min(c,k>=1?C:n+(u>.6?1:0))*7:0,sepF=q*9;
  const cuadros=rep(F*C,i=>{const c=i%C,f=Math.floor(i/C),r=q*((i*37)%26-13);return `<g transform="translate(${x0+c*L+sep(c)+25} ${y0+f*(L+sepF)+25-q*14}) rotate(${r})"><rect x="-25" y="-25" width="50" height="50" rx="6" fill="${G('chocolate')}" ${o('#2A1206',4)}/><rect x="-15" y="-15" width="30" height="30" rx="4" fill="none" ${o('#3A1A0A',3.5)}/>${raya('M-14 15H15V-14','#A8714A',3,.9)}${raya('M-18 -20H2','#C08A60',3,.8)}</g>`});
  const kx=x0+(n+1)*L+sep(n+1)-3,ky=mez(-60,14,vivo?Math.sin(Math.min(1,u/.6)*Math.PI/2)*(1-tramo(u,.7,1)):0);
  return escena(`<g transform="translate(0 8)">${sombra(306,436,250,14)}${pieza(`M64 128${rep(12,i=>`L${84+i*40} ${i%2?128:142}`)}L536 128L542 436${rep(12,i=>`L${520-i*40} ${i%2?436:424}`)}L58 436Z`,G('mantequilla'),5)}${raya('M96 148L88 408M516 150L522 404','#FFF6C8',4,.8)}<rect x="84" y="156" width="432" height="256" rx="8" fill="#FBF6EA" ${o('#C9B98E',2.5)}/>${cuadros}
  ${vivo?`<g transform="translate(${kx} ${ky+150})">${pieza('M-7 -40H9V240Q-7 226 -7 200Z',G('acero'),4.5)}${raya('M4 -30V214','#fff',2.5,.8)}${pieza('M-13 -128Q0 -140 14 -128V-40H-13Z',G('mango'),4.5)}${raya('M0 -108h.1M0 -66h.1','#E9C79A',6)}</g>`:''}</g>`,columna(IC,[['chocolate','300 g']]),lin(t,.88,.94));
}
const huevos=batirCon(IC,[{k:'huevo',num:3,n:'huevos',q:'3',alto:28,c:[252,226,140]},{k:'polvo',d:cuenco(),n:'azucar',q:'220 g',alto:32,c:[253,232,165]}],{c:HUEVO,sube:66,doble:1});
const aceite=batirCon(IC,[{k:'chorro',d:T.aceite,n:'aceite',q:'180 ml',alto:12,c:[249,220,118]},{k:'chorro',d:BOTELLA,col:'#5E3416',gr:9,n:'vainilla',q:'15 ml',alto:3,c:[247,216,120]},{k:'chorro',d:A.yogur,col:'#FFFDF6',gr:26,n:'yogur',q:'1',alto:11,c:[252,230,160]}],{base:{n:316,c:HUEVO},c:AMARILLA,sube:0});
const harina=batirCon(IC,[{k:'polvo',d:enVuelo(A.harina),n:'harina',q:'230 g',alto:18,c:SECA},{k:'polvo',d:A.levadura,n:'levadura',q:'15 g',alto:2,c:SECA},{k:'polvo',d:A.sal,n:'sal',q:'Sal',alto:1,c:SECA}],{base:{n:312,c:AMARILLA},c:MASA,sube:0,mano:1});
const chocolate=batirCon(IC,[{k:'lluvia',trozo:cuadrado,n:'chocolate',q:'300 g',alto:16,c:MASA}],{base:{n:306,c:MASA},c:MASA,sube:0,trozo:cuadrado});

/* ================= La rebanada servida ================= */
const TROZOS=[[-36,-24,10],[-4,-20,-15],[34,-26,25],[-40,-56,-8],[-8,-50,20],[20,-54,-25],[42,-62,12],[-28,-84,30],[4,-82,-12],[30,-92,8],[-6,-106,18]];
const trozo=([x,y,r])=>{const a=r*Math.PI/180,q=[[-9,-9],[9,-9],[9,9],[-9,9]].map(([m,n])=>plano(x+m*Math.cos(a)-n*Math.sin(a),y+m*Math.sin(a)+n*Math.cos(a)).join(' '));return pieza(`M${q.join('L')}Z`,G('chocolate'),2.8)+raya(`M${plano(x-5,y-4).join(' ')}L${plano(x+3,y-4).join(' ')}`,'#C08A60',2.6)};
const MIGAS=[[-20,-36],[14,-36],[-50,-40],[48,-44],[-24,-68],[8,-66],[-46,-76],[48,-82],[-12,-94],[18,-104],[14,-8],[-18,-6]];
export const racion=tumbada({lado:'#A9692C',corteza:G('cortezaCookie'),miga:G('migaCookie')},MIGAS.map(([x,y])=>raya(`M${plano(x-3,y).join(' ')}L${plano(x+3,y).join(' ')}`,'#D29C54',4.5)).join('')+TROZOS.map(trozo).join(''));

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 engrasar:{f:conPausa(engrasar),seg:7,quieto:.72,a:'Un pincel unta un molde rectangular y alargado con mantequilla y después se espolvorea harina.'},
 cortar:{f:conPausa(cortar),seg:7,quieto:.98,a:'Un cuchillo corta una tableta de 300 gramos de chocolate en cuadraditos, sobre su propio envoltorio abierto.'},
 huevos:{f:conPausa(huevos),seg:9,quieto:.92,a:'Caen al bol tres huevos y 220 gramos de azúcar. Se baten hasta que doblan su volumen.'},
 aceite:{f:conPausa(aceite),seg:10,quieto:.85,a:'Se añaden 180 mililitros de aceite con 15 mililitros de vainilla y el yogur, y se sigue batiendo.'},
 harina:{f:conPausa(harina,1.06),seg:11,quieto:.7,a:'Caen 230 gramos de harina, 15 de levadura y la sal. Primero se mezcla a mano con la batidora apagada y después se enciende.'},
 chocolate:{f:conPausa(chocolate),seg:7,quieto:.9,a:'Los cuadraditos de chocolate caen en la masa y se mezclan.'},
 hornear:{f:alHorno({min:48,masa:MASA,alto:58,lleno:358,trozo:cuadrado,enHorno:enElHorno(k=>color(MASA,HECHO,k),(x,y,i)=>i%3===1?cuadrado(x,y+4,i*40,.8):'')}),seg:9,quieto:.72,a:'La masa con chocolate llena el molde alargado y se hornea a 180 grados durante 48 minutos.'},
 servir:{f:servir(racion,1),seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una rebanada tumbada de bizcocho con trozos de chocolate por dentro, una servilleta, un tenedor y un cuchillo.'}
};
