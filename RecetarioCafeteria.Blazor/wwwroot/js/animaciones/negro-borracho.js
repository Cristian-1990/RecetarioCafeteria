import { lin, tramo, mez, color, rep } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G, o, etiqueta, columna, enVuelo } from './tostada-pintada.js';
import { RELLENO } from './relleno-pintado.js';
import { P, VASO, suelto, TENEDOR, pieza, raya, en, sombra, vapor, cristal, colador, cuenco, escena, conPausa, alHorno, servir } from './tarta-pintada.js';
import { azar, batirCon } from './bizcocho-pintado.js';
import { dulce, micro } from './microondas-pintado.js';

const HUEVO=[250,226,142], AMARILLA=[249,222,130], NEGRA=[104,60,34], HECHO=[74,40,21], BRANDY=[178,94,30], ALMIBAR=[214,146,60], SECA=[250,228,160];
const rgb=c=>`rgb(${c})`;

// Forma del bizcocho: semicírculos en círculo, como una flor, y un hueco en medio. ky aplasta el dibujo para verlo inclinado
const PETALOS=10, HUECO=.3;
function flor(cx,cy,R,ky=1,hueco=0){
  const m=Math.PI/PETALOS,r0=R/(Math.cos(m)+Math.sin(m)),a=r0*Math.sin(m)*1.001,P=i=>`${cx+r0*Math.cos((2*i+1)*m)} ${cy+r0*Math.sin((2*i+1)*m)*ky}`,h=R*hueco;
  return `M${P(0)} ${rep(PETALOS,i=>`A${a} ${a*ky} 0 0 1 ${P(i+1)} `)}Z${h?` M${cx+h} ${cy} A${h} ${h*ky} 0 1 0 ${cx-h} ${cy} A${h} ${h*ky} 0 1 0 ${cx+h} ${cy}Z`:''}`;
}

// Medio bizcocho con forma de flor. cy: su cara de arriba; h: lo que tiene de alto
const CORTEZA=[106,62,36], MIGA=[140,86,52];
function pieza3d(cx,cy,R,ky,h,cara=rgb(CORTEZA),lado=rgb(HECHO),surco='#2E1609'){
  const n=Math.ceil(h/6),y=i=>cy+h*i/Math.max(1,n),m=Math.PI/PETALOS,r0=R/(Math.cos(m)+Math.sin(m)),cp=e=>rep(n+1,i=>`<path d="${flor(cx,y(n-i),R,ky,HUECO)}" ${e}/>`);
  const surcos=h>8?`<path d="${rep(PETALOS,i=>{const a=(2*i+1)*m;return Math.sin(a)>.1?`M${cx+r0*Math.cos(a)} ${cy+r0*Math.sin(a)*ky+5} v${h-6} `:''})}" stroke="${surco}" stroke-width="5" stroke-linecap="round"/>`:'';
  return `${cp(`fill="none" stroke="${D}" stroke-width="10" stroke-linejoin="round"`)}${cp(`fill="${lado}" fill-rule="evenodd"`)}${surcos}<path d="${flor(cx,cy,R,ky,HUECO)}" fill="${cara}" fill-rule="evenodd" stroke="${D}" stroke-width="5" stroke-linejoin="round"/>${h>1?`<ellipse cx="${cx}" cy="${cy}" rx="${R*HUECO}" ry="${R*HUECO*ky}" fill="#1E0E06" opacity="${Math.min(1,h/20)}"/>`:''}`;
}
// La mitad de arriba: cada gajo sube en arco hacia el centro, como un gorro, y el centro sigue hueco.
// cy: su base; H: lo que sube; p: de 0 (abombada) a 1 (vuelta del revés, con la cara del corte a la vista)
const LABIO=.46, SUBE=1-LABIO, CRESTA=[134,82,48];
const punto=(cx,cy,R,ky,H,th,a)=>{const r=R*(LABIO+SUBE*Math.cos(th)**.85);return [cx+r*Math.cos(a),cy-H*Math.sin(th)+r*Math.sin(a)*ky]};
const seVe=(R,ky,H,th,a)=>Math.cos(th)*Math.sin(a)*Math.sqrt(1-ky*ky)/(SUBE*R)+Math.sin(th)*ky/H>.0004;
// Colores: abajo, cresta, brillo, surco, borde del hueco, fondo del hueco y grosor de la línea de fuera
const PASTEL=[HECHO,CRESTA,'#B87C50','#2E1609','#43230F','#1E0E06',10], METAL=[[140,151,157],[241,244,245],'#fff','#6E7A80','#8C979D','#4E565A',18];
function cupula(cx,cy,R,ky,H,p=0,[bajo,alta,brillo,surco,boca1,boca2,linea1]=PASTEL){
  const N=12,m=Math.PI/PETALOS,h=H*(1-p),va=Math.max(0,1-p*2.5),q=tramo(p,.35,.65);
  const capa=(i,e)=>{const th=i/N*Math.PI/2,r=mez(LABIO+SUBE*Math.cos(th)**.85,1,p);return `<path d="${flor(cx,cy-h*Math.sin(th),R*r,ky,HUECO/r)}" ${e}/>`};
  const linea=(a,k,t0,t1)=>{let d='',ab=0;for(let i=0;i<=12;i++){const th=mez(t0,t1,i/12)*Math.PI/2;if(seVe(R,ky,H,th,a)){const [x,y]=punto(cx,cy,R*k,ky,h,th,a);d+=`${ab?'L':'M'}${x.toFixed(1)} ${y.toFixed(1)} `;ab=1}else ab=0}return d};
  const boca=`cx="${cx}" rx="${R*HUECO}" ry="${R*HUECO*ky}"`;
  return `${rep(N+1,i=>capa(i,`fill="none" stroke="${D}" stroke-width="${linea1}" stroke-linejoin="round"`))}${rep(N+1,i=>capa(i,`fill="${color(bajo.map((v,j)=>mez(v,alta[j],i/N)),MIGA,q)}" fill-rule="evenodd"`))}
  ${va>0?`<g opacity="${va}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${rep(PETALOS,i=>linea(2*i*m,.97,.2,.72))}" stroke="${brillo}" stroke-width="${R*.06}"/><path d="${rep(PETALOS,i=>linea((2*i+1)*m,.87,.03,1))}" stroke="${surco}" stroke-width="${linea1*.4}"/></g>
  <ellipse ${boca} cy="${cy-h}" fill="${boca1}" stroke="${D}" stroke-width="6" opacity="${va}"/><clipPath id="bo${Math.round(cx)}"><ellipse ${boca} cy="${cy-h}"/></clipPath><ellipse ${boca} cy="${cy-h+R*.09}" fill="${boca2}" clip-path="url(#bo${Math.round(cx)})" opacity="${va}"/>`:''}
  ${q>0?capa(0,`fill="none" stroke="${D}" stroke-width="5" opacity="${q}"`):''}`;
}
const MOLDE_FLOR=`<g transform="translate(0 26) scale(.3)">${cupula(0,0,172,.42,120,0,METAL)}</g>`;

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const VASITO=`${pieza('M-36 -44H36L29 50H-29Z','#EAF6FB')}<path d="M-33 -4H33L28.500 48H-28.500Z" fill="${rgb(ALMIBAR)}"/><path d="M-33 -4H33" ${o('#F6CF94',4)}/>${raya('M-24 -34L-19 38','#fff',5,.8)}`;
const IC={
 chocolate:A.chocolate, harina:A.harina, levadura:A.levadura, sal:A.sal, aceite:T.aceite, yogur:A.yogur, huevos:A.huevos, azucar:A.azucar, mantequilla:T.mantequilla,
 brandy:A.brandy, agua:A.agua, dulce:A.dulce, glas:A.azucarGlas,
 bol:RELLENO.bol, batidora:suelto(P.batidora,0,.96), molde:suelto(MOLDE_FLOR), pincel:suelto(P.pincel), micro:suelto(P.micro), vasito:suelto(VASITO), cuchillo:RELLENO.sierra, espatula:suelto(P.espatula,30,.95),
 colador:suelto(P.colador), bascula:suelto(P.bascula),
 bandeja:RELLENO.bandeja, mantel:RELLENO.mantel, servilleta:RELLENO.servilleta, tenedor:TENEDOR, cuchilloMesa:RELLENO.cuchilloMesa
};
// Vuelta alrededor del hueco, para pintar la cara poco a poco (p de 0 a 1)
const vuelta=(cx,cy,r,p)=>rep(41,i=>{const a=(p*i/40*363-90)*Math.PI/180;return `${i?'L':'M'}${cx+r*Math.cos(a)} ${cy+r*Math.sin(a)}`});
const pincelEn=(x,y,op=1)=>`<g opacity="${op}" transform="translate(${x} ${y}) scale(2) rotate(8) translate(30 -46)">${P.pincel}</g>`;

/* ================= Los pasos ================= */
// Molde con forma de flor y tubo en medio, visto desde arriba
function engrasar(t,s){
  const cx=300,cy=274,k=lin(t,.05,.42),h=lin(t,.52,.84),va=tramo(t,.42,.49),so=tramo(t,.46,.52)*(1-tramo(t,.84,.9)),a=(k*360-90)*Math.PI/180,px=cx+92*Math.cos(a),py=cy+92*Math.sin(a),mu=Math.sin(s*3)*80;
  return escena(`<path d="${flor(cx+6,cy+12,172)}" fill="#2A1206" opacity=".4"/>${pieza(flor(cx,cy,172),G('chapa'),6)}${pieza(flor(cx,cy,150),'#8C979D',4)}<clipPath id="fl"><path d="${flor(cx,cy,148)}"/></clipPath>
  <g clip-path="url(#fl)">${k>0?`<path d="${vuelta(cx,cy,96,k)}" fill="none" stroke="#F9D55A" stroke-width="124" stroke-linejoin="round"/>${raya(vuelta(cx,cy,118,k),'#FFF0A8',7,.6)}`:''}${rep(Math.round(h*120),i=>{const q=i*2.4,d=48+96*Math.sqrt((i*.755)%1);return `<circle cx="${cx+d*Math.cos(q)}" cy="${cy+d*Math.sin(q)}" r="${4+i%4*1.5}" fill="${i%3?'#fff':'#EFE2C8'}"/>`})}</g>
  ${raya(rep(PETALOS,i=>{const a=(2*i+1)*Math.PI/PETALOS;return `M${cx+58*Math.cos(a)} ${cy+58*Math.sin(a)}L${cx+122*Math.cos(a)} ${cy+122*Math.sin(a)}`}),'#5E6A70',5,.5)}
  <circle cx="${cx}" cy="${cy}" r="43" fill="${G('chapa')}" ${o(D,5)}/><circle cx="${cx}" cy="${cy}" r="21" fill="#4E565A" ${o(D,3)}/>
  ${h>0&&h<1?rep(30,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${cx+mu+((i*37)%110)-55}" cy="${mez(110,320,v)}" r="${3+i%3}" fill="#fff" ${o('#B9A58C',1.2)}/>`}):''}
  ${va<1?pincelEn(px,py-va*90,1-va):''}${so>0?en(cx+mu+Math.sin(s*15)*11,52,colador(50,'#FFFDF6'),.8,0,so):''}`,columna({m:T.mantequilla,h:A.harina},[['m','Mantequilla',.02],['h','Harina',.46]],t),lin(t,.9,.96));
}
// En el horno: la masa sube por encima del molde hasta coger la forma de gorro
const mezcla=(a,b,k)=>a.map((v,i)=>mez(v,b[i],k));
const enHorno=k=>`${pieza3d(260,326,128,.28,32,'#A7B0B5','#C3CBCF','#6E7A80')}${cupula(260,328,119,.28,mez(8,70,tramo(k,.05,.75)),0,[mezcla(NEGRA,HECHO,k),mezcla(NEGRA,CRESTA,k),...PASTEL.slice(2)])}`;
// Tubo del molde, en medio de la masa
const tubo=`${pieza('M284 334Q300 322 316 334L328 456H272Z',G('molde'),4.5)}${raya('M170 344L182 438M222 344L228 438M378 344L372 438M430 344L418 438',D,4,.25)}`;
const huevos=batirCon(IC,[{k:'huevo',num:3,n:'huevos',q:'3',alto:26,c:[252,226,140]},{k:'polvo',d:cuenco(),n:'azucar',q:'220 g',alto:32,c:[253,232,165]}],{c:HUEVO,sube:62,doble:1});
const aceite=batirCon(IC,[{k:'chorro',d:T.aceite,n:'aceite',q:'180 ml',alto:14,c:[249,220,118]},{k:'chorro',d:A.yogur,col:'#FFFDF6',gr:26,n:'yogur',q:'1',alto:12,c:[252,230,160]}],{base:{n:322,c:HUEVO},c:AMARILLA,sube:0});
const harina=batirCon(IC,[{k:'polvo',d:enVuelo(A.harina),n:'harina',q:'130 g',alto:14,c:SECA},{k:'polvo',d:A.levadura,n:'levadura',q:'15 g',alto:2,c:SECA},{k:'polvo',d:A.sal,n:'sal',q:'1 pizca',alto:1,c:SECA},{k:'polvo',d:cuenco('#5E3219','#A8714A'),pc:'#5E3219',n:'chocolate',q:'80 g',alto:7,c:[196,150,96]}],{base:{n:310,c:AMARILLA},c:NEGRA,sube:0,mano:1});
// Brandy, agua y azúcar en un vaso, y al microondas
function almibar(t,s){
  const d=tramo(t,.52,.58),cx=290,cosas=[['brandy','50 ml',.02],['agua','50 ml',.17],['azucar','50 g',.34]];
  const [b,a,z]=[0,.17,.34].map(m=>lin(t,m+.05,m+.15)),niv=mez(436,350,b*.45+a*.45+z*.1),col=color(BRANDY,ALMIBAR,a),on=lin(t,.62,.66)>0&&t<.92?1:0,ev=lin(t,.64,.9);
  const cae=(k,c,w)=>k>0&&k<1?raya(`M${cx} 130V${niv+6}`,c,w)+raya(`M${cx-w*.2} 136V${niv}`,'#fff',2.5,.6):'';
  const vierte=(dib,i,gi=-112)=>{const m=[0,.17,.34][i],op=tramo(t,m+.01,m+.04)*(1-tramo(t,m+.15,m+.17));return en(cx+90,96,dib,1.4,gi*tramo(t,m+.02,m+.05),op)};
  const queda=Math.ceil(90*(1-ev)),hi=tramo(ev,.45,.6),hervir=hi>0&&ev<1?rep(16,i=>{const v=(s*(.9+i%3*.25)+i*.137)%1;return `<circle cx="${221+((i*37)%84)-42}" cy="${mez(382,304,v)}" r="${(5+i%4*2.4)*hi}" fill="#FFF3DC" fill-opacity=".8" ${o('#8A5220',1.8)}/>`}):'';
  if(d<.5)return escena(`<g opacity="${1-d*2}">${cae(b,rgb(BRANDY),12)}${cae(a,'#8CCFE6',14)}${z>0&&z<1?rep(20,i=>{const v=(s*1.6+i*.137)%1;return `<circle cx="${cx+((i*29)%34)-17}" cy="${mez(130,niv,v)}" r="${3+i%3}" fill="#fff" ${o('#B9A58C',1.5)}/>`}):''}
  ${sombra(cx+5,448,92)}${cristal(VASO,cx,346,0,1.75,b>0?niv:null,col,'','m1')}${raya(`M${cx-74} 266L${cx-64} 420`,'#fff',7,.7)}${vierte(enVuelo(A.brandy),0)}${vierte(enVuelo(A.agua).replace(/^/,'<g transform="scale(-1 1)">')+'</g>',1,-70)}${vierte(cuenco(),2,-100)}</g>`,`<g opacity="${1-d*2}">${columna(IC,cosas,t)}</g>`,0);
  return escena(`<g opacity="${d*2-1}">${micro(on,cristal(VASO,221,330,0,1.05,mez(308,316,ev),color(ALMIBAR,[190,112,36],ev),hervir,'m2'),`${Math.floor(queda/60)}:${String(queda%60).padStart(2,'0')}`,s,30)}${vapor(221,254,hi*on,s)}</g>`,
  `<g opacity="${d*2-1}">${en(660,150,IC.vasito,1.2)}${etiqueta(660,252,'Almíbar')}${etiqueta(660,314,'1:30 min')}${etiqueta(660,376,'Que hierva',hi)}</g>`,lin(t,.94,.98));
}
const ALTO=84;
// Se abre por la mitad y se moja por las dos caras de dentro
function mojar(t,s){
  const k=lin(t,.05,.3),fuera=tramo(t,.3,.36),ab=tramo(t,.36,.52),ky=mez(.42,1,ab),h=mez(46,0,ab),R=mez(172,150,ab),kx=mez(600,230,k)+(k>0&&k<1?Math.sin(s*11)*20:0)+fuera*620,p1=lin(t,.56,.72),p2=lin(t,.75,.9);
  const c1=mez(400,216,ab),c2=mez(400,584,ab),y1=mez(330,286,ab),y2=mez(330,286,ab)-Math.sin(ab*Math.PI)*70;
  const moja=(cx,p,id)=>p<=0?'':`<clipPath id="${id}"><path clip-rule="evenodd" d="${flor(cx,286,147,1,HUECO+.02)}"/></clipPath><g clip-path="url(#${id})"><path d="${vuelta(cx,286,94,p)}" fill="none" stroke="${rgb(ALMIBAR)}" stroke-width="116" stroke-linejoin="round" opacity=".88"/>${raya(vuelta(cx,286,112,p),'#FFDC9C',5,.75)}</g>`;
  const br=(cx,p)=>{const a=(p*360-90)*Math.PI/180;return p>0&&p<1?pincelEn(cx+94*Math.cos(a),286+94*Math.sin(a)):''};
  const apoyo=ab>.02?[c1,c2].map(c=>`<path d="${flor(c+6,300,150)}" fill="#2A1206" opacity="${.35*ab}"/>`).join(''):'';
  const cuchillo=fuera<1?`<g transform="translate(${kx} 392)">${pieza(`M0 -4Q14 -20 40 -20H330V12${rep(20,i=>`l-14 ${i%2?-7:7}`)}H40Q10 12 0 -4Z`,G('chapa'),4.5)}${raya('M36 -11H312','#fff',4.5)}${pieza('M330 -26H440Q456 -2 440 24H330Z',G('mango'),4.5)}${raya('M358 -1h.1M392 -1h.1M424 -1h.1','#E9C79A',7)}</g>`:'';
  return escena(`${ab<1?sombra(406,mez(436,300,ab),190,mez(24,60,ab),.36*(1-ab)):''}${apoyo}${pieza3d(c1,y1,R,ky,h,rgb(MIGA))}${moja(c1,p1,'mj1')}${cuchillo}${cupula(c2,y2,R,ky,ALTO,ab)}${moja(c2,p2,'mj2')}${br(c1,p1)}${br(c2,p2)}`,etiqueta(400,92,'Por dentro',tramo(t,.5,.56)),lin(t,.92,.97));
}
function montar(t,s){
  const cx=300,R=172,ky=.42,a=lin(t,.06,.32),b=tramo(t,.38,.5),g=lin(t,.58,.86),yT=mez(-90,318,b*b),mu=g>0&&g<1?Math.sin(s*14)*50:0,os=tramo(t,.54,.58)*(1-tramo(t,.87,.91)),x0=cx-190;
  const DU=e=>rep(3,i=>`<path d="${flor(cx,332-i*6,R+5,ky)}" ${e}/>`);
  return escena(`<ellipse cx="${cx+6}" cy="378" rx="246" ry="78" fill="#2A1206" opacity=".4"/><ellipse cx="${cx}" cy="370" rx="246" ry="78" fill="${G('bandejaCanto')}" ${o(D,5)}/><ellipse cx="${cx}" cy="358" rx="246" ry="78" fill="${G('bandeja')}" ${o(D,5)}/><ellipse cx="${cx}" cy="358" rx="224" ry="66" fill="none" ${o('#A9682E',3)}/>${raya(`M${cx-216} 334Q${cx-150} 298 ${cx-60} 288`,'#FFE3B0',5,.7)}${pieza3d(cx,332,R,ky,44,rgb(MIGA))}
  ${a>0?`<clipPath id="dl"><rect x="${x0}" y="180" width="${380*a}" height="260"/></clipPath><g clip-path="url(#dl)">${DU(`fill="none" ${o('#7A3C10',9)}`)}${DU('fill="#C27230"')}${raya(`M${cx-130} 304Q${cx-60} 268 ${cx+40} 272M${cx-90} 348Q${cx} 372 ${cx+100} 344`,'#F6C48A',6,.85)}<ellipse cx="${cx}" cy="320" rx="${R*HUECO}" ry="${R*HUECO*ky}" fill="#1E0E06"/></g>`:''}
  ${a>0&&a<1?en(mez(x0+20,cx+180,a),306,P.espatula,1.75,76):''}${b>0?`<g opacity="${Math.min(1,b*6)}">${cupula(cx,yT,R,ky,ALTO)}</g>`:''}
  ${rep(Math.round(g*230),i=>{const q=i*2.4,th=mez(.32,.97,Math.sqrt((i*.755)%1))*Math.PI/2;if(!seVe(R,ky,ALTO,th,q))return '';const [x,y]=punto(cx,318,R*.95,ky,ALTO,th,q);return `<circle cx="${x}" cy="${y}" r="${2.6+i%4*1.2}" fill="#fff"/>`})}
  ${g>0&&g<1?rep(34,i=>{const v=(s*1.4+i*.137)%1;return `<circle cx="${cx+mu*.7+((i*37)%150)-75}" cy="${mez(140,236,v)}" r="${2.5+i%3}" fill="#fff" ${o('#B9A58C',1.2)}/>`}):''}${os>0?en(cx+mu,82,colador(50,'#FFFDF6'),.8,0,os):''}`,columna(IC,[['dulce','200 g',.02],['glas','Azúcar glas',.54]],t),lin(t,.92,.97));
}

/* ================= La porción servida ================= */
// El corte sube en arco desde fuera hasta el hueco, con sus dos capas. Por detrás, dos gajos de la flor
const CORTE='M-112 24V-44C-112 -92 -92 -106 -58 -104C10 -100 72 -62 84 -8Q87 8 86 24Z', FONDO=[56,-36];
const PERFIL=[[-104,-74],[-92,-92],[-74,-102],[-50,-104],[-24,-98],[0,-88],[24,-74],[46,-55],[62,-36],[74,-16]];
const gajo=t=>Math.abs(Math.sin(t*Math.PI*2)), corre=t=>[FONDO[0]*t+gajo(t)*8,FONDO[1]*t-gajo(t)*7];
const atras=e=>rep(19,i=>{const t=1-i/18,[x,y]=corre(t);return `<path transform="translate(${x} ${y})" d="${CORTE}" ${e(t)}/>`});
export const porcion=`<g transform="scale(1.12)">${atras(()=>`fill="none" ${o(D,8)}`)}${atras(t=>`fill="${color(HECHO,CRESTA,gajo(t))}"`)}
  <clipPath id="po"><path d="${CORTE}"/></clipPath><path d="${CORTE}" fill="${G('migaNegra')}"/><g clip-path="url(#po)"><path d="M-120 -36H100V-2H-120Z" fill="${rgb(ALMIBAR)}" opacity=".85"/><path d="M-120 -28H100V-10H-120Z" fill="${G('dulceLeche')}" ${o('#7A3C10',2)}/>${raya('M-100 -23H70','#F6C48A',3,.8)}${rep(26,i=>{const y=-94+azar(i)*112;return y>-42&&y<4?'':`<circle cx="${-104+azar(i+40)*180}" cy="${y}" r="2.6" fill="${i%3?'#4E2812':'#B87C50'}"/>`})}</g><path d="${CORTE}" fill="none" ${o(D,4.5)}/>
  ${rep(60,i=>{const u=((i*.618)%1)*8.99,n=Math.floor(u),t=.14+.8*((i*.755)%1),[x,y]=corre(t);return `<circle cx="${mez(PERFIL[n][0],PERFIL[n+1][0],u-n)+x}" cy="${mez(PERFIL[n][1],PERFIL[n+1][1],u-n)+y}" r="${2.4+i%3}" fill="#fff"/>`})}</g>`;

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 engrasar:{f:conPausa(engrasar),seg:7,quieto:.75,a:'Un pincel unta con mantequilla un molde con forma de flor y un tubo en medio y después se espolvorea harina.'},
 huevos:{f:conPausa(huevos),seg:9,quieto:.92,a:'Caen al bol tres huevos y 220 gramos de azúcar. Se baten hasta que doblan su volumen.'},
 aceite:{f:conPausa(aceite),seg:8,quieto:.85,a:'Se añaden 180 mililitros de aceite y un yogur natural, y se sigue batiendo.'},
 harina:{f:conPausa(harina,1.06),seg:12,quieto:.7,a:'Caen 130 gramos de harina, 15 de levadura, una pizca de sal y 80 de chocolate. Primero se remueve con la batidora apagada y después se enciende.'},
 hornear:{f:alHorno({min:38,masa:NEGRA,hecho:HECHO,lleno:358,base:tubo,enHorno}),seg:9,quieto:.72,a:'La masa llena el molde y se hornea a 180 grados durante 38 minutos.'},
 almibar:{f:conPausa(almibar),seg:11,quieto:.45,a:'En un vaso se juntan 50 mililitros de brandy, 50 de agua y 50 gramos de azúcar, y se calienta un minuto y medio en el microondas, hasta que hierve y salen burbujas.'},
 mojar:{f:conPausa(mojar),seg:10,quieto:.98,a:'Un cuchillo abre por la mitad el bizcocho, que tiene forma de flor con un hueco en medio, y un pincel moja con el almíbar las dos caras de dentro.'},
 dulce:{f:conPausa(dulce),seg:10,quieto:.5,a:'El dulce de leche se calienta tapado en el microondas 30 segundos, se remueve y se calienta otros 30. Quema mucho.'},
 montar:{f:conPausa(montar),seg:8,quieto:.98,a:'Se extiende el dulce de leche, se tapa con la otra mitad y se espolvorea azúcar glas por encima.'},
 servir:{f:servir(porcion,1),seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una porción de bizcocho negro relleno de dulce de leche, una servilleta, un tenedor y un cuchillo.'}
};
