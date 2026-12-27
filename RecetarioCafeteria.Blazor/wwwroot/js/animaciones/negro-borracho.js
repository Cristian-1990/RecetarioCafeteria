import { lin, tramo, mez, color, rep, K, st, pieza, txt, vapor, sello, rec, botella } from './comun.js';
import { PIEZAS, VASO } from './reposteria.js';
import { TARTA, batir, conPausa, alHorno, YOGUR, TABLETA } from './bizcocho.js';
import { DDL, DULCE, MICRO, micro, dulce } from './microondas.js';
import { SERVICIO, bandeja, servirEn } from './bandeja.js';

const HUEVO=[250,226,142], AMARILLA=[249,222,130], NEGRA=[104,60,34], HECHO=[70,38,20], BRANDY=[178,94,30], ALMIBAR=[214,146,60];
const rgb=c=>`rgb(${c})`;

// Forma del bizcocho: semicírculos en círculo, como una flor, y un hueco en medio. ky aplasta el dibujo para verlo inclinado
const PETALOS=10, HUECO=.3;
function flor(cx,cy,R,ky=1,hueco=0){
  const m=Math.PI/PETALOS,r0=R/(Math.cos(m)+Math.sin(m)),a=r0*Math.sin(m)*1.001,P=i=>`${cx+r0*Math.cos((2*i+1)*m)} ${cy+r0*Math.sin((2*i+1)*m)*ky}`,h=R*hueco;
  return `M${P(0)} ${rep(PETALOS,i=>`A${a} ${a*ky} 0 0 1 ${P(i+1)} `)}Z${h?` M${cx+h} ${cy} A${h} ${h*ky} 0 1 0 ${cx-h} ${cy} A${h} ${h*ky} 0 1 0 ${cx+h} ${cy}Z`:''}`;
}

// Medio bizcocho con forma de flor. cy: su cara de arriba; h: lo que tiene de alto
const CORTEZA=[100,58,34], MIGA=[132,80,48];
function pieza3d(cx,cy,R,ky,h,cara=rgb(CORTEZA),lado=rgb(HECHO),surco='#2E1609'){
  const n=Math.ceil(h/6),y=i=>cy+h*i/Math.max(1,n),m=Math.PI/PETALOS,r0=R/(Math.cos(m)+Math.sin(m)),cp=e=>rep(n+1,i=>`<path d="${flor(cx,y(n-i),R,ky,HUECO)}" ${e}/>`);
  const surcos=h>8?`<path d="${rep(PETALOS,i=>{const a=(2*i+1)*m;return Math.sin(a)>.1?`M${cx+r0*Math.cos(a)} ${cy+r0*Math.sin(a)*ky+5} v${h-6} `:''})}" stroke="${surco}" stroke-width="5" stroke-linecap="round"/>`:'';
  return `${cp(`fill="none" stroke="${K}" stroke-width="13" stroke-linejoin="round"`)}${cp(`fill="${lado}" fill-rule="evenodd"`)}${surcos}<path d="${flor(cx,cy,R,ky,HUECO)}" fill="${cara}" fill-rule="evenodd" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${h>1?`<ellipse cx="${cx}" cy="${cy}" rx="${R*HUECO}" ry="${R*HUECO*ky}" fill="#1E0E06" opacity="${Math.min(1,h/20)}"/>`:''}`;
}
// La mitad de arriba: cada gajo sube en arco hacia el centro, como un gorro, y el centro sigue hueco.
// cy: su base; H: lo que sube; p: de 0 (abombada) a 1 (vuelta del revés, con la cara del corte a la vista)
const LABIO=.46, SUBE=1-LABIO, CRESTA=[122,74,44];
const punto=(cx,cy,R,ky,H,th,a)=>{const r=R*(LABIO+SUBE*Math.cos(th)**.85);return [cx+r*Math.cos(a),cy-H*Math.sin(th)+r*Math.sin(a)*ky]};
const seVe=(R,ky,H,th,a)=>Math.cos(th)*Math.sin(a)*Math.sqrt(1-ky*ky)/(SUBE*R)+Math.sin(th)*ky/H>.0004;
// Colores: abajo, cresta, brillo, surco, borde del hueco, fondo del hueco y grosor de la línea de fuera
const PASTEL=[HECHO,CRESTA,'#94603C','#2E1609','#43230F','#1E0E06',13], METAL=[[150,142,134],[226,221,214],'#fff','#6E665E','#8C8379','#4A443E',24];
function cupula(cx,cy,R,ky,H,p=0,[bajo,alta,brillo,surco,boca1,boca2,linea1]=PASTEL){
  const N=12,m=Math.PI/PETALOS,h=H*(1-p),va=Math.max(0,1-p*2.5),q=tramo(p,.35,.65);
  const capa=(i,e)=>{const th=i/N*Math.PI/2,r=mez(LABIO+SUBE*Math.cos(th)**.85,1,p);return `<path d="${flor(cx,cy-h*Math.sin(th),R*r,ky,HUECO/r)}" ${e}/>`};
  const linea=(a,k,t0,t1)=>{let d='',ab=0;for(let i=0;i<=12;i++){const th=mez(t0,t1,i/12)*Math.PI/2;if(seVe(R,ky,H,th,a)){const [x,y]=punto(cx,cy,R*k,ky,h,th,a);d+=`${ab?'L':'M'}${x.toFixed(1)} ${y.toFixed(1)} `;ab=1}else ab=0}return d};
  const boca=`cx="${cx}" rx="${R*HUECO}" ry="${R*HUECO*ky}"`;
  return `${rep(N+1,i=>capa(i,`fill="none" stroke="${K}" stroke-width="${linea1}" stroke-linejoin="round"`))}${rep(N+1,i=>capa(i,`fill="${color(bajo.map((v,j)=>mez(v,alta[j],i/N)),MIGA,q)}" fill-rule="evenodd"`))}
  ${va>0?`<g opacity="${va}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${rep(PETALOS,i=>linea(2*i*m,.97,.2,.72))}" stroke="${brillo}" stroke-width="${R*.06}"/><path d="${rep(PETALOS,i=>linea((2*i+1)*m,.87,.03,1))}" stroke="${surco}" stroke-width="${linea1*.4}"/></g>
  <ellipse ${boca} cy="${cy-h}" fill="${boca1}" stroke="${K}" stroke-width="6" opacity="${va}"/><clipPath id="bo${Math.round(cx)}"><ellipse ${boca} cy="${cy-h}"/></clipPath><ellipse ${boca} cy="${cy-h+R*.09}" fill="${boca2}" clip-path="url(#bo${Math.round(cx)})" opacity="${va}"/>`:''}
  ${q>0?capa(0,`fill="none" stroke="${K}" stroke-width="5" opacity="${q}"`):''}`;
}
const MOLDE_FLOR=`<g transform="translate(0 26) scale(.3)">${cupula(0,0,172,.42,120,0,METAL)}</g>`;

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
 molde:MOLDE_FLOR,
 pincel:TARTA.pincel,
 micro:MICRO,
 vasito:`<path d="M-34 -42 H34 L28 46 H-28Z" fill="#fff" ${st}/><path d="M-31 0 H31 L28 44 H-28Z" fill="${rgb(ALMIBAR)}"/><path d="M-34 -42 H34 L28 46 H-28Z" fill="none" ${st}/>`,
 cuchillo:TARTA.cuchillo,
 espatula:TARTA.espatula,
 colador:TARTA.colador,
 bascula:PIEZAS.bascula,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 tenedor:SERVICIO.tenedor,
 cuchilloMesa:SERVICIO.cuchillo
};
const ic=pieza(IC);
// Vuelta alrededor del hueco, para pintar la cara poco a poco (p de 0 a 1)
const vuelta=(cx,cy,r,p)=>rep(41,i=>{const a=(p*i/40*363-90)*Math.PI/180;return `${i?'L':'M'}${cx+r*Math.cos(a)} ${cy+r*Math.sin(a)} `});

/* ================= Los pasos ================= */
// Molde con forma de flor y tubo en medio, visto desde arriba
function engrasar(t,s){
  const cx=290,cy=288,k=lin(t,.05,.42),h=lin(t,.52,.84),va=tramo(t,.42,.49),so=tramo(t,.46,.52)*(1-tramo(t,.84,.9)),a=(k*360-90)*Math.PI/180,px=cx+92*Math.cos(a),py=cy+92*Math.sin(a),mu=Math.sin(s*3)*80;
  return `<path d="${flor(cx,cy,158)}" fill="#D8D2CA" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="${flor(cx,cy,138)}" fill="#A79E94" stroke="${K}" stroke-width="5"/><clipPath id="fl"><path d="${flor(cx,cy,136)}"/></clipPath>
  <g clip-path="url(#fl)">${k>0?`<path d="${vuelta(cx,cy,90,k)}" fill="none" stroke="#FFD84F" stroke-width="112" stroke-linejoin="round"/>`:''}${rep(Math.round(h*110),i=>{const q=i*2.4,d=46+88*Math.sqrt((i*.755)%1);return `<circle cx="${cx+d*Math.cos(q)}" cy="${cy+d*Math.sin(q)}" r="${4+i%4*1.5}" fill="#fff"/>`})}</g>
  <path d="${rep(PETALOS,i=>{const a=(2*i+1)*Math.PI/PETALOS;return `M${cx+56*Math.cos(a)} ${cy+56*Math.sin(a)} L${cx+112*Math.cos(a)} ${cy+112*Math.sin(a)} `})}" stroke="#5E564E" stroke-width="6" stroke-linecap="round" opacity=".55"/><circle cx="${cx}" cy="${cy}" r="58" fill="none" stroke="#5E564E" stroke-width="4" opacity=".35"/>
  <circle cx="${cx}" cy="${cy}" r="40" fill="#D8D2CA" stroke="${K}" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="20" fill="#8C8379"/>
  ${h>0&&h<1?rep(30,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${cx+mu+((i*37)%110)-55}" cy="${mez(130,330,v)}" r="${3+i%3}" fill="#fff" stroke="#b9a58c" stroke-width="1.2"/>`}):''}
  ${va<1?`<g opacity="${1-va}" transform="translate(${px} ${py-va*90}) scale(2.1) rotate(8) translate(30 -46)">${IC.pincel}</g>`:''}${so>0?`<g opacity="${so}" transform="translate(${cx+14+mu+Math.sin(s*15)*11} 84) scale(1.7)">${IC.colador}</g>`:''}
  ${ic('mantequilla',650,390,1.35,0,1-va*.65)}${ic('harina',650,262,1.25,0,mez(.35,1,va))}${sello(650,128,lin(t,.9,.96))}`;
}
// En el horno: la masa sube por encima del molde hasta coger la forma de gorro
const mezcla=(a,b,k)=>a.map((v,i)=>mez(v,b[i],k));
const enHorno=k=>`${pieza3d(260,322,128,.28,30,'#A79E94','#B9B1A8','#6E665E')}${cupula(260,324,119,.28,mez(8,70,tramo(k,.05,.75)),0,[mezcla(NEGRA,HECHO,k),mezcla(NEGRA,CRESTA,k),...PASTEL.slice(2)])}`;
// Tubo del molde, en medio de la masa
const tubo=`<path d="M284 330 Q300 318 316 330 L328 452 H272Z" fill="#D8D2CA" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M170 340 L182 434 M222 340 L228 434 M378 340 L372 434 M430 340 L418 434" stroke="${K}" stroke-width="5" stroke-linecap="round" opacity=".28"/>`;
const huevos=batir([{k:'huevo',num:3,q:'3',n:'huevos',alto:26,c:[252,226,140]},{k:'polvo',q:'220 g',n:'azúcar',alto:32,c:[253,232,165]}],{c:HUEVO,sube:62,doble:1});
const aceite=batir([{k:'chorro',q:'180 ml',n:'aceite',alto:14,c:[249,220,118]},{k:'chorro',d:YOGUR,col:'#fff',gr:26,q:'1',n:'yogur natural',alto:12,c:[252,230,160]}],{base:{n:322,c:HUEVO},c:AMARILLA,sube:0});
const harina=batir([{k:'polvo',d:IC.harina,pc:'#FFF8EC',q:'130 g',n:'harina',alto:14,c:[250,228,160]},{k:'polvo',d:IC.levadura,q:'15 g',n:'levadura',alto:2,c:[250,228,160]},{k:'polvo',d:IC.sal,q:'1 pizca',n:'sal',alto:1,c:[250,228,160]},{k:'polvo',d:TABLETA,pc:'#5A2E18',q:'80 g',n:'chocolate',alto:7,c:[196,150,96]}],{base:{n:310,c:AMARILLA},c:NEGRA,sube:0,mano:1});
// Brandy, agua y azúcar en un vaso, y al microondas
function almibar(t,s){
  const d=tramo(t,.52,.58),cx=230,cosas=[['brandy','50 ml','brandy',0],['agua','50 ml','agua',.17],['azucar','50 g','azúcar',.34]];
  const [b,a,z]=cosas.map(c=>lin(t,c[3]+.05,c[3]+.15)),niv=mez(420,344,b*.45+a*.45+z*.1),col=color(BRANDY,ALMIBAR,a),on=tramo(t,.62,.66)*(1-tramo(t,.9,.93)),ev=lin(t,.64,.9);
  const cae=(k,c,w)=>k>0&&k<1?`<path d="M${cx} 150 V${niv+6}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`:'';
  const arr=(n,i)=>{const m=cosas[i][3],o=tramo(t,m+.01,m+.04)*(1-tramo(t,m+.15,m+.17));return o<=0?'':`<g opacity="${o}" transform="translate(${cx+84} 112) rotate(${-112*tramo(t,m+.02,m+.05)}) scale(1.4)">${n}</g>`};
  const queda=Math.ceil(90*(1-ev)),hi=tramo(ev,.45,.6),hervir=hi>0&&ev<1?rep(16,i=>{const v=(s*(.9+i%3*.25)+i*.137)%1;return `<circle cx="${212+((i*37)%84)-42}" cy="${mez(384,300,v)}" r="${(5+i%4*2.4)*hi}" fill="#fff" fill-opacity=".75" stroke="#8A5220" stroke-width="2"/>`}):'';
  const jarra=`<path d="M-26 -40 H34 L26 46 H-22Z" fill="#E3F1F7" ${st}/><path d="M-23 -10 H31 L26 44 H-22Z" fill="#8CC7E0"/><path d="M-26 -40 L-36 -46 M33 -22 Q56 -18 50 6 Q46 22 28 22" fill="none" ${st}/>`;
  return d<.5?`<g opacity="${1-d*2}">${cae(b,rgb(BRANDY),12)}${cae(a,'#8CC7E0',14)}${z>0&&z<1?rep(20,i=>{const v=(s*1.6+i*.137)%1;return `<circle cx="${cx+((i*29)%34)-17}" cy="${mez(140,niv,v)}" r="${3+i%3}" fill="#fff" stroke="#b9a58c" stroke-width="1.5"/>`}):''}
  ${rec(VASO,cx,340,0,1.8,b>0?niv:null,col,'','m1')}${arr(IC.brandy,0)}${arr(jarra,1)}${arr(TARTA.glas.replace(/<circle.*$/,''),2)}
  ${cosas.map(([n,q,c,m],i)=>{const o=mez(.28,1,tramo(t,m,m+.04));return ic(n,470,110+i*108,.85,0,o)+txt(536,106+i*108,q,46,'start',K,o)+txt(536,142+i*108,c,32,'start',K,o)}).join('')}</g>`
  :`<g opacity="${d*2-1}">${micro(on,rec(VASO,212,328,0,1.05,mez(306,314,ev),color(ALMIBAR,[190,112,36],ev),hervir,'m2'),`${Math.floor(queda/60)}:${String(queda%60).padStart(2,'0')}`,s,32)}${vapor(212,252,hi*on,s)}${txt(636,150,'Almíbar',50,'middle')}${txt(636,214,'1 min y medio',36,'middle')}${txt(636,280,'¡Que hierva!',38,'middle',K,hi)}</g>${sello(636,356,lin(t,.94,.98))}`;
}
const ALTO=84;
// Se abre por la mitad y se moja por las dos caras de dentro
function mojar(t,s){
  const k=lin(t,.05,.3),fuera=tramo(t,.3,.36),ab=tramo(t,.36,.52),ky=mez(.42,1,ab),h=mez(46,0,ab),R=mez(172,150,ab),kx=mez(600,230,k)+(k>0&&k<1?Math.sin(s*11)*20:0)+fuera*420,p1=lin(t,.56,.72),p2=lin(t,.75,.9);
  const c1=mez(400,205,ab),c2=mez(400,595,ab),y1=mez(326,290,ab),y2=mez(326,290,ab)-Math.sin(ab*Math.PI)*70;
  const moja=(cx,p,id)=>p<=0?'':`<clipPath id="${id}"><path clip-rule="evenodd" d="${flor(cx,290,147,1,HUECO+.02)}"/></clipPath><path clip-path="url(#${id})" d="${vuelta(cx,290,94,p)}" fill="none" stroke="${rgb(ALMIBAR)}" stroke-width="116" stroke-linejoin="round" opacity=".9"/>`;
  const br=(cx,p)=>{const a=(p*360-90)*Math.PI/180;return p>0&&p<1?`<g transform="translate(${cx+94*Math.cos(a)} ${290+94*Math.sin(a)}) scale(1.9) rotate(8) translate(30 -46)">${IC.pincel}</g>`:''};
  const cuchillo=fuera<1?`<g transform="translate(${kx} 392)"><path d="M0 -4 Q14 -20 40 -20 H330 V12 ${rep(20,i=>`l-14 ${i%2?-7:7} `)} H40 Q10 12 0 -4Z" fill="#E5DFD7" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M330 -26 H440 Q456 -2 440 24 H330Z" fill="#E0BC4F" stroke="${K}" stroke-width="8" stroke-linejoin="round"/></g>`:'';
  return `${pieza3d(c1,y1,R,ky,h,rgb(MIGA))}${moja(c1,p1,'mj1')}${cuchillo}${cupula(c2,y2,R,ky,ALTO,ab)}${moja(c2,p2,'mj2')}${br(c1,p1)}${br(c2,p2)}${txt(400,70,'Las dos caras de dentro',42,'middle',K,tramo(t,.5,.56))}${sello(400,170,lin(t,.92,.97))}`;
}
function montar(t,s){
  const cx=286,R=172,ky=.42,a=lin(t,.06,.32),b=tramo(t,.38,.5),g=lin(t,.58,.86),yT=mez(-90,316,b*b),mu=g>0&&g<1?Math.sin(s*14)*50:0,os=tramo(t,.54,.58)*(1-tramo(t,.87,.91)),x0=cx-190;
  const D=e=>rep(3,i=>`<path d="${flor(cx,330-i*6,R+5,ky)}" ${e}/>`);
  return `<g transform="translate(${cx} 356)">${bandeja(240,76)}</g>${pieza3d(cx,330,R,ky,44,rgb(MIGA))}
  ${a>0?`<clipPath id="dl"><rect x="${x0}" y="180" width="${380*a}" height="260"/></clipPath><g clip-path="url(#dl)">${D(`fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"`)}${D(`fill="${rgb(DDL)}"`)}<ellipse cx="${cx}" cy="318" rx="${R*HUECO}" ry="${R*HUECO*ky}" fill="#1E0E06"/></g>`:''}
  ${a>0&&a<1?`<g transform="translate(${mez(x0+20,cx+180,a)} 306) rotate(76) scale(1.75)">${TARTA.espatula}</g>`:''}${b>0?`<g opacity="${Math.min(1,b*6)}">${cupula(cx,yT,R,ky,ALTO)}</g>`:''}
  ${rep(Math.round(g*230),i=>{const q=i*2.4,th=mez(.32,.97,Math.sqrt((i*.755)%1))*Math.PI/2;if(!seVe(R,ky,ALTO,th,q))return '';const [x,y]=punto(cx,316,R*.95,ky,ALTO,th,q);return `<circle cx="${x}" cy="${y}" r="${2.6+i%4*1.2}" fill="#fff"/>`})}
  ${g>0&&g<1?rep(34,i=>{const v=(s*1.4+i*.137)%1;return `<circle cx="${cx+mu*.7+((i*37)%150)-75}" cy="${mez(140,236,v)}" r="${2.5+i%3}" fill="#fff" stroke="#b9a58c" stroke-width="1.2"/>`}):''}${os>0?`<g opacity="${os}" transform="translate(${cx+16+mu} 96) scale(1.7)">${IC.colador}</g>`:''}
  ${[['dulce','200 g',0],['glas','Azúcar glas',.54]].map(([n,c,m],i)=>{const o=mez(.28,1,tramo(t,m,m+.05));return ic(n,566,124+i*116,.9,0,o)+txt(620,138+i*116,c,i?26:46,'start',K,o)}).join('')}${sello(660,356,lin(t,.92,.97))}`;
}

// Porción: el corte sube en arco desde fuera hasta el hueco, con sus dos capas. Por detrás, dos gajos de la flor
const CORTE='M-112 24 V-44 C-112 -92 -92 -106 -58 -104 C10 -100 72 -62 84 -8 Q87 8 86 24Z', FONDO=[56,-36];
const PERFIL=[[-104,-74],[-92,-92],[-74,-102],[-50,-104],[-24,-98],[0,-88],[24,-74],[46,-55],[62,-36],[74,-16]];
const gajo=t=>Math.abs(Math.sin(t*Math.PI*2)), corre=t=>[FONDO[0]*t+gajo(t)*8,FONDO[1]*t-gajo(t)*7];
const fondo=e=>rep(19,i=>{const t=1-i/18,[x,y]=corre(t);return `<path transform="translate(${x} ${y})" d="${CORTE}" ${e(t)}/>`});
const porcion=`${fondo(()=>`fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"`)}${fondo(t=>`fill="${color(HECHO,CRESTA,gajo(t))}"`)}
  <clipPath id="po"><path d="${CORTE}"/></clipPath><path d="${CORTE}" fill="${rgb(MIGA)}"/><g clip-path="url(#po)"><path d="M-120 -34 H100 V-4 H-120Z" fill="${rgb(ALMIBAR)}"/><path d="M-120 -26 H100 V-12 H-120Z" fill="${rgb(DDL)}"/></g><path d="${CORTE}" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
  ${rep(60,i=>{const u=((i*.618)%1)*8.99,n=Math.floor(u),t=.14+.8*((i*.755)%1),[x,y]=corre(t);return `<circle cx="${mez(PERFIL[n][0],PERFIL[n+1][0],u-n)+x}" cy="${mez(PERFIL[n][1],PERFIL[n+1][1],u-n)+y}" r="${2.4+i%3}" fill="#fff"/>`})}`;
const servir=servirEn(`<g transform="scale(1.12)">${porcion}</g>`,1);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 engrasar:{f:conPausa(engrasar),seg:7,quieto:.75,a:'Un pincel unta con mantequilla un molde con forma de flor y un tubo en medio y después se espolvorea harina.'},
 huevos:{f:conPausa(huevos),seg:9,quieto:.92,a:'Caen al bol tres huevos y 220 gramos de azúcar. Se baten hasta que doblan su volumen.'},
 aceite:{f:conPausa(aceite),seg:8,quieto:.85,a:'Se añaden 180 mililitros de aceite y un yogur natural, y se sigue batiendo.'},
 harina:{f:conPausa(harina,1.06),seg:12,quieto:.7,a:'Caen 130 gramos de harina, 15 de levadura, una pizca de sal y 80 de chocolate. Primero se remueve con la batidora apagada y después se enciende.'},
 hornear:{f:alHorno({min:38,masa:NEGRA,hecho:HECHO,base:tubo,enHorno}),seg:9,quieto:.72,a:'La masa llena el molde y se hornea a 180 grados durante 38 minutos.'},
 almibar:{f:conPausa(almibar),seg:11,quieto:.45,a:'En un vaso se juntan 50 mililitros de brandy, 50 de agua y 50 gramos de azúcar, y se calienta un minuto y medio en el microondas, hasta que hierve y salen burbujas.'},
 mojar:{f:conPausa(mojar),seg:10,quieto:.98,a:'Un cuchillo abre por la mitad el bizcocho, que tiene forma de flor con un hueco en medio, y un pincel moja con el almíbar las dos caras de dentro.'},
 dulce:{f:conPausa(dulce),seg:10,quieto:.5,a:'El dulce de leche se calienta tapado en el microondas 30 segundos, se remueve y se calienta otros 30. Quema mucho.'},
 montar:{f:conPausa(montar),seg:8,quieto:.98,a:'Se extiende el dulce de leche, se tapa con la otra mitad y se espolvorea azúcar glas por encima.'},
 servir:{f:servir,seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una porción de bizcocho negro relleno de dulce de leche, una servilleta, un tenedor y un cuchillo.'}
};
