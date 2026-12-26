import { lin, tramo, mez, color, rep, K, st, pieza, txt, vapor, sello, rec, botella, CUCHARA } from './comun.js';
import { PIEZAS, VASO } from './reposteria.js';
import { TARTA, tabla, engrasar, batir, conPausa, alHorno, YOGUR, TABLETA } from './bizcocho.js';
import { DDL, DULCE, MICRO, micro, dulce } from './microondas.js';

const HUEVO=[250,226,142], AMARILLA=[249,222,130], NEGRA=[104,60,34], HECHO=[70,38,20], BRANDY=[178,94,30], ALMIBAR=[214,146,60];
const rgb=c=>`rgb(${c})`;

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 chocolate:TABLETA,
 harina:TARTA.harina,
 levadura:TARTA.levadura,
 sal:TARTA.sal,
 aceite:TARTA.aceite,
 yogur:YOGUR,
 huevos:TARTA.huevos,
 azucar:TARTA.azucar,
 mantequilla:TARTA.mantequilla,
 brandy:botella('brandy',BRANDY),
 agua:`<path d="M0 -54 Q44 2 34 26 Q24 52 0 52 Q-24 52 -34 26 Q-44 2 0 -54Z" fill="#8CC7E0" ${st}/><path d="M-18 14 Q-18 34 0 38" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
 dulce:DULCE,
 glas:TARTA.glas,
 bol:PIEZAS.bol,
 batidora:TARTA.batidora,
 molde:TARTA.molde,
 pincel:TARTA.pincel,
 micro:MICRO,
 vasito:`<path d="M-34 -42 H34 L28 46 H-28Z" fill="#fff" ${st}/><path d="M-31 0 H31 L28 44 H-28Z" fill="${rgb(ALMIBAR)}"/><path d="M-34 -42 H34 L28 46 H-28Z" fill="none" ${st}/>`,
 cuchillo:TARTA.cuchillo,
 cuchara:CUCHARA,
 espatula:TARTA.espatula,
 colador:TARTA.colador,
 bascula:PIEZAS.bascula
};
const ic=pieza(IC);
// Bizcocho negro visto de lado
const capa=(cx,y,w,h,extra='')=>`<rect x="${cx-w/2}" y="${y}" width="${w}" height="${h}" rx="12" fill="${rgb(HECHO)}" stroke="${K}" stroke-width="8"/>${rep(Math.round(w*h/1700),i=>`<circle cx="${cx-w/2+22+(i*61.8)%(w-44)}" cy="${y+16+(i*37)%Math.max(1,h-32)}" r="${3+i%3}" fill="#2E1609"/>`)}${extra}`;

/* ================= Los pasos ================= */
const huevos=batir([{k:'huevo',num:3,q:'3',n:'huevos',alto:26,c:[252,226,140]},{k:'polvo',q:'220 g',n:'azúcar',alto:32,c:[253,232,165]}],{c:HUEVO,sube:62,doble:1});
const aceite=batir([{k:'chorro',q:'180 ml',n:'aceite',alto:14,c:[249,220,118]},{k:'chorro',d:YOGUR,col:'#fff',gr:26,q:'1',n:'yogur natural',alto:12,c:[252,230,160]}],{base:{n:322,c:HUEVO},c:AMARILLA,sube:0});
const harina=batir([{k:'polvo',d:IC.harina,pc:'#FFF8EC',q:'130 g',n:'harina',alto:14,c:[250,228,160]},{k:'polvo',d:IC.levadura,q:'15 g',n:'levadura',alto:2,c:[250,228,160]},{k:'polvo',d:IC.sal,q:'1 pizca',n:'sal',alto:1,c:[250,228,160]},{k:'polvo',d:TABLETA,pc:'#5A2E18',q:'80 g',n:'chocolate',alto:7,c:[196,150,96]}],{base:{n:310,c:AMARILLA},c:NEGRA,sube:0,mano:1});
// Brandy, agua y azúcar en un vaso, y al microondas
function almibar(t,s){
  const d=tramo(t,.52,.58),cx=230,cosas=[['brandy','50 ml','brandy',0],['agua','50 ml','agua',.17],['azucar','50 g','azúcar',.34]];
  const [b,a,z]=cosas.map(c=>lin(t,c[3]+.05,c[3]+.15)),niv=mez(420,344,b*.45+a*.45+z*.1),col=color(BRANDY,ALMIBAR,a),on=tramo(t,.62,.66)*(1-tramo(t,.9,.93)),ev=lin(t,.64,.9);
  const cae=(k,c,w)=>k>0&&k<1?`<path d="M${cx} 150 V${niv+6}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`:'';
  const arr=(n,i)=>{const m=cosas[i][3],o=tramo(t,m+.01,m+.04)*(1-tramo(t,m+.15,m+.17));return o<=0?'':`<g opacity="${o}" transform="translate(${cx+84} 112) rotate(${-112*tramo(t,m+.02,m+.05)}) scale(1.4)">${n}</g>`};
  const jarra=`<path d="M-26 -40 H34 L26 46 H-22Z" fill="#E3F1F7" ${st}/><path d="M-23 -10 H31 L26 44 H-22Z" fill="#8CC7E0"/><path d="M-26 -40 L-36 -46 M33 -22 Q56 -18 50 6 Q46 22 28 22" fill="none" ${st}/>`;
  return d<.5?`<g opacity="${1-d*2}">${cae(b,rgb(BRANDY),12)}${cae(a,'#8CC7E0',14)}${z>0&&z<1?rep(20,i=>{const v=(s*1.6+i*.137)%1;return `<circle cx="${cx+((i*29)%34)-17}" cy="${mez(140,niv,v)}" r="${3+i%3}" fill="#fff" stroke="#b9a58c" stroke-width="1.5"/>`}):''}
  ${rec(VASO,cx,340,0,1.8,b>0?niv:null,col,'','m1')}${arr(IC.brandy,0)}${arr(jarra,1)}${arr(TARTA.glas.replace(/<circle.*$/,''),2)}
  ${cosas.map(([n,q,c,m],i)=>{const o=mez(.28,1,tramo(t,m,m+.04));return ic(n,470,110+i*108,.85,0,o)+txt(536,106+i*108,q,46,'start',K,o)+txt(536,142+i*108,c,32,'start',K,o)}).join('')}</g>`
  :`<g opacity="${d*2-1}">${micro(on,rec(VASO,212,328,0,1.05,mez(306,322,ev),color(ALMIBAR,[190,112,36],ev),'','m2'),'',s)}${vapor(212,252,ev*on,s)}${txt(636,230,'Almíbar',50,'middle')}${txt(636,280,'al microondas',34,'middle')}</g>${sello(636,364,lin(t,.94,.98))}`;
}
// Se abre por la mitad y se moja por las dos caras de dentro
function mojar(t,s){
  const k=lin(t,.04,.3),ab=tramo(t,.36,.52),w=mez(330,300,ab),fuera=tramo(t,.3,.36),kx=mez(560,220,k)+(k>0&&k<1?Math.sin(s*11)*22:0)+fuera*500;
  const c1=mez(400,200,ab),c2=mez(400,566,ab),y2=mez(302,372,ab)-Math.sin(ab*Math.PI)*150,p1=lin(t,.56,.72),p2=lin(t,.75,.9);
  const moja=(cx,p)=>p<=0?'':`<clipPath id="mj${cx|0}"><rect x="${cx-150}" y="360" width="${300*p}" height="90"/></clipPath><path clip-path="url(#mj${cx|0})" d="M${cx-142} 376 H${cx+142} V388 q-14 22 -28 2 q-14 14 -30 0 q-16 26 -34 2 q-18 14 -34 -2 q-16 24 -34 2 q-16 14 -32 0 q-16 22 -34 0 q-16 12 -30 0 q-14 14 -28 -2Z" fill="${rgb(ALMIBAR)}"/>`;
  const br=(cx,p)=>p>0&&p<1?`<g transform="translate(${mez(cx-130,cx+130,p)} ${352+Math.sin(s*12)*3}) scale(1.9) rotate(8) translate(30 -46)">${IC.pincel}</g>`:'';
  return `${tabla(400,mez(420,760,ab))}${fuera<1?`<g transform="translate(${kx} 366)"><path d="M0 -4 Q14 -20 40 -20 H330 V12 l-14 7 l-14 -7 l-14 7 l-14 -7 l-14 7 l-14 -7 l-14 7 l-14 -7 l-14 7 l-14 -7 l-14 7 l-14 -7 l-14 7 l-14 -7 l-14 7 l-14 -7 l-14 7 l-14 -7 l-14 7 l-14 -7 H40 Q10 12 0 -4Z" fill="#E5DFD7" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M330 -26 H440 Q456 -2 440 24 H330Z" fill="#E0BC4F" stroke="${K}" stroke-width="8" stroke-linejoin="round"/></g>`:''}
  ${capa(c1,372,w,58,moja(c1,p1))}<g transform="rotate(${ab*180} ${c2} ${y2+29})">${capa(c2,y2,w,58)}</g>${ab>=1?moja(c2,p2):''}${ab<=0&&k<1?`<path d="M${566-k*332} 366 H234" stroke="${rgb(HECHO)}" stroke-width="16"/>`:''}
  ${br(c1,p1)}${br(c2,p2)}${txt(400,70,'Las dos caras de dentro',42,'middle',K,tramo(t,.5,.56))}${sello(400,150,lin(t,.92,.97))}`;
}
function montar(t,s){
  const cx=290,w=350,x0=cx-w/2,a=lin(t,.06,.32),b=tramo(t,.38,.5),g=lin(t,.58,.86),yT=mez(60,284,b*b),mu=g>0&&g<1?Math.sin(s*14)*50:0,os=tramo(t,.54,.58)*(1-tramo(t,.87,.91));
  return `${tabla(cx,440)}${capa(cx,366,w,64)}${a>0?`<path d="M${x0-4} 344 H${mez(x0+20,cx+w/2+6,a)} V${368} q-13 20 -26 0 ${rep(Math.max(0,Math.floor(a*w/40)-1),i=>`q-10 ${10+i%3*8} -20 0 q-10 6 -20 0 `)} H${x0-4}Z" fill="${rgb(DDL)}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`:''}
  ${a>0&&a<1?`<g transform="translate(${mez(x0+30,cx+w/2,a)} 326) rotate(76) scale(1.75)">${TARTA.espatula}</g>`:''}${b>0?`<g opacity="${Math.min(1,b*6)}">${capa(cx,yT,w,62)}</g>`:''}
  ${g>0?`<clipPath id="gl"><rect x="${x0-10}" y="200" width="${w+20}" height="120"/></clipPath><path clip-path="url(#gl)" d="M${x0+4} ${mez(288,274,g)} Q${cx} ${mez(286,262,g)} ${cx+w/2-4} ${mez(288,274,g)} V${mez(288,296,g)} ${rep(9,i=>`q-19 ${mez(0,14-(i%3)*6,g)} -38 0 `)}Z" fill="#fff" stroke="#CFC6BC" stroke-width="3"/>`:''}
  ${g>0&&g<1?rep(34,i=>{const v=(s*1.4+i*.137)%1;return `<circle cx="${cx+mu*.7+((i*37)%150)-75}" cy="${mez(158,274,v)}" r="${2.5+i%3}" fill="#fff" stroke="#b9a58c" stroke-width="1.2"/>`}):''}${os>0?`<g opacity="${os}" transform="translate(${cx+16+mu} 116) scale(1.7)">${IC.colador}</g>`:''}
  ${[['dulce','200 g',0],['glas','Azúcar glas',.54]].map(([n,c,m],i)=>{const o=mez(.28,1,tramo(t,m,m+.05));return ic(n,556,124+i*116,.9,0,o)+txt(614,138+i*116,c,i?26:46,'start',K,o)}).join('')}${sello(640,366,lin(t,.92,.97))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 engrasar:{f:conPausa(engrasar),seg:7,quieto:.75,a:'Un pincel unta el molde con mantequilla y después se espolvorea harina.'},
 huevos:{f:conPausa(huevos),seg:9,quieto:.92,a:'Caen al bol tres huevos y 220 gramos de azúcar. Se baten hasta que doblan su volumen.'},
 aceite:{f:conPausa(aceite),seg:8,quieto:.85,a:'Se añaden 180 mililitros de aceite y un yogur natural, y se sigue batiendo.'},
 harina:{f:conPausa(harina,1.06),seg:12,quieto:.7,a:'Caen 130 gramos de harina, 15 de levadura, una pizca de sal y 80 de chocolate. Primero se remueve con la batidora apagada y después se enciende.'},
 hornear:{f:alHorno({min:38,masa:NEGRA,hecho:HECHO}),seg:9,quieto:.72,a:'La masa llena el molde y se hornea a 180 grados durante 38 minutos.'},
 almibar:{f:conPausa(almibar),seg:9,quieto:.45,a:'En un vaso se juntan 50 mililitros de brandy, 50 de agua y 50 gramos de azúcar, y se calienta en el microondas.'},
 mojar:{f:conPausa(mojar),seg:10,quieto:.98,a:'Un cuchillo abre el bizcocho por la mitad y un pincel moja con el almíbar las dos caras de dentro.'},
 dulce:{f:conPausa(dulce),seg:10,quieto:.5,a:'El dulce de leche se calienta tapado en el microondas 30 segundos, se remueve y se calienta otros 30. Quema mucho.'},
 montar:{f:conPausa(montar),seg:8,quieto:.98,a:'Se extiende el dulce de leche, se tapa con la otra mitad y se espolvorea azúcar glas por encima.'}
};
