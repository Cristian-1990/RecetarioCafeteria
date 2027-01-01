import { lin, tramo, mez, color, rep, txt } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { DEGRADADOS, D, G, o, etiqueta, listo, columna, enVuelo, tabla } from './tostada-pintada.js';
import { RELLENO } from './relleno-pintado.js';
import { P, TENEDOR, TERRON, suelto, pieza, raya, en, sombra, vapor, cuenco, colador, cristal, bolGrande, enElBol, lista, escena, conPausa, horno, rejaHorno, crono, nevera, EN_FRIO, servir as servirRacion } from './tarta-pintada.js';
import { azar, batirCon } from './bizcocho-pintado.js';
import { micro } from './microondas-pintado.js';

const SECO=[255,248,232], HUMEDA=[250,232,192], MASA=[248,226,172], DORADA=[222,150,72], CREMA='#FFFDF4', POMADA='#FBDD72', CANELA='#8A4B1F', PANELA='#B9793A', MANZANA='#FBF0B8';
const rgb=c=>`rgb(${c})`, varios=(n,f)=>[...Array(n)].map((_,i)=>f(i));
// Letrero ancho, para lo que no cabe en una etiqueta
const cartel=(x,y,texto,op=1,f=30)=>{const w=texto.length*f*.56+46;return op<=0?'':`<g opacity="${op}"><rect x="${x-w/2}" y="${y-26}" width="${w}" height="52" rx="26" fill="#FFF9EA" ${o(D,3)}/>${txt(x,y+f*.35,texto,f,'middle','#111')}</g>`};

/* ================= El rollo ================= */
const espiral=(R,v=2.6)=>{const n=R>70?90:46;return 'M'+varios(n+1,i=>{const a=i/n*v*2*Math.PI,r=R*(.06+.86*i/n);return `${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`}).join('L')};
// Visto desde arriba. h: lo hecho que está; b: brillo del huevo
const rollo=(x,y,R,h=0,b=0,e=1)=>`<g transform="translate(${x} ${y}) scale(${e})"><circle r="${R}" fill="${color(MASA,DORADA,h)}" ${o(D,Math.max(3,R*.045))}/>${h>0?`<circle r="${R*.97}" fill="${G('gajoArriba')}" opacity="${h}"/>`:''}${raya(espiral(R),color([150,92,46],[104,50,18],h),R*.17)}${raya(espiral(R),color([192,132,76],[150,82,36],h),R*.05)}${b>0?raya(`M${-R*.66} ${-R*.3}A${R*.74} ${R*.74} 0 0 1 ${-R*.1} ${-R*.73}`,'#fff',R*.1,.85*b):''}</g>`;
// El rollo hecho. i: de 0 (visto desde arriba, como en la bandeja) a 1 (de lado, como dentro del microondas)
export const rolloEntero=(x,y,e,i)=>{const ry=mez(1,.42,i),alto=mez(14,66,i);return `<g transform="translate(${x} ${y}) scale(${e})"><ellipse cx="${10*(1-i)}" cy="${alto+10*(1-i)}" rx="102" ry="${102*ry}" fill="#2A1206" opacity=".32"/>${pieza(`M-100 0V${alto}A100 ${100*ry} 0 0 0 100 ${alto}V0Z`,G('gajoCroissant'),4.5)}${i>.5?raya(`M-88 ${alto*.62}Q-60 ${alto*.62+34} 0 ${alto*.62+40}M36 ${alto*.62+38}Q72 ${alto*.62+28} 90 ${alto*.62-2}`,CANELA,5,.7*i):''}<g transform="scale(1 ${ry})">${rollo(0,0,100,1)}</g></g>`};
// El film que lo envuelve, en (0,0). k: de 0 (envuelto) a 1 (quitado); se va recogiendo de izquierda a derecha
export const film=k=>{
  if(k>=1)return '';
  const q=lin(k,0,.75),va=lin(k,.75,1),x=mez(-128,120,q);
  return `<clipPath id="film-rollo"><rect x="${x}" y="-160" width="320" height="340"/></clipPath>${q<1?`<g clip-path="url(#film-rollo)"><path d="M-122 -6Q-128 -70 -84 -98Q-40 -132 14 -122Q84 -122 108 -70Q132 -30 120 28Q116 88 62 114Q8 138 -50 122Q-108 104 -118 50Z" fill="#CBE8F4" fill-opacity=".62" ${o('#4F8CA8',4.5)}/>${raya('M-92 -40Q-60 -84 -18 -92M-70 6Q-40 -46 20 -58M-52 74Q10 58 48 6M20 92Q70 70 88 16M44 -84Q78 -66 86 -36','#fff',7,.9)}</g>`:''}
  ${k>0?`<g opacity="${1-va}" transform="translate(${x+va*110} ${-va*60}) rotate(${va*30})"><path d="M-10 ${mez(-60,-118,Math.sin(q*3.14))}q22 26 4 52q-20 26 4 54q20 28 0 56l-4 34q34 -8 32 -46q14 -30 -4 -58q16 -34 -4 -62q0 -26 -28 -30Z" fill="#DDF1F9" ${o('#4F8CA8',4.5)}/></g>`:''}`;
};
// Rejilla de crema: dos tandas de líneas cruzadas
export const rejilla=(R,k,g,n=5)=>{const l=[...varios(n,i=>[45,i]),...varios(n,i=>[-45,i])],q=k*n*2;return [['#A8865A',g+R*.034],[CREMA,g]].map(([c,w])=>l.map(([a,i],j)=>{const u=Math.min(1,q-j);if(u<=0)return '';const y=(i-(n-1)/2)*R*2/n,x=Math.sqrt(Math.max(0,R*R*.88-y*y));return `<path transform="rotate(${a})" d="M${-x} ${y}H${mez(-x,x,u)}" ${o(c,w)}/>`}).join('')).join('')};
// Dónde está la punta de la manga mientras se echa la rejilla
export const puntaRejilla=(R,k)=>{const j=Math.min(9,Math.floor(k*10)),a=(j<5?45:-45)*Math.PI/180,y=((j%5)-2)*R*.4,x=mez(-1,1,k*10-j)*Math.sqrt(R*R*.88-y*y);return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]};
export const polvoCanela=(R,k,e=1)=>rep(Math.round(k*70),i=>{const a=azar(i)*6.283,r=Math.sqrt(azar(i+70))*R*.9;return `<circle cx="${(Math.cos(a)*r).toFixed(1)}" cy="${(Math.sin(a)*r).toFixed(1)}" r="${((2+azar(i+140)*3)*e).toFixed(1)}" fill="${i%3?CANELA:'#B9703A'}"/>`});
// La manga pastelera, con la punta en (0,0)
export const MANGA=`${pieza('M-30 -136Q0 -150 30 -136L42 -176Q0 -190 -42 -176Z',G('tapa'),4.5)}${pieza('M-44 -130Q0 -156 44 -130L13 -30H-13Z',G('merengue'),4.5)}${raya('M-24 -122L-8 -46','#D9CBB0',6)}${pieza('M-13 -32H13L4 0H-4Z',G('acero'),4)}`;

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const huevo=pieza('M0 -46C24 -46 38 -10 38 10C38 34 22 48 0 48C-22 48 -38 34 -38 10C-38 -10 -24 -46 0 -46Z',G('cascara'))+raya('M-20 4Q-20 -16 -8 -28','#fff',5.5,.75)+raya('M12 -12h.1M20 16h.1M-4 26h.1','#B87A48',3.5,.6);
const BLOQUE=`${pieza('M-44 -14L-22 -34H46L26 -14Z','#F7EACB')}${pieza('M26 -14L46 -34V8L26 30Z','#C9AE7C')}${pieza('M-44 -14H26V30H-44Z','#E7D2A2')}${raya('M-30 2h7M-8 16h8M8 -2h7M-26 20h4','#A98C56',4)}`;
const manzana=`${pieza('M0 -26C-20 -44 -52 -30 -48 6C-46 36 -24 56 0 46C24 56 46 36 48 6C52 -30 20 -44 0 -26Z',G('tomate'),3.5)}${raya('M0 -26Q-2 -44 8 -56',D,6)}${pieza('M6 -40Q22 -58 40 -46Q28 -32 6 -40Z',G('rucula'),2.6)}${raya('M-33 0Q-35 -18 -21 -24','#fff',6,.75)}`;
const rodillo=(l=60,g=17)=>`<rect x="${-l}" y="${-g*.45}" width="${l*2}" height="${g*.9}" rx="${g*.45}" fill="${G('mango')}" ${o(D,Math.max(3,g*.17))}/><rect x="${-l*.72}" y="${-g}" width="${l*1.44}" height="${g*2}" rx="${g*.4}" fill="${G('tabla')}" ${o(D,Math.max(3,g*.2))}/>${raya(`M${-l*.62} ${-g*.45}H${l*.62}`,'#FFF0CC',g*.24)}${raya(`M${-l*.5} ${g*.4}H${l*.3}`,'#B9813E',g*.13,.8)}`;
const BROCHA=`${pieza('M-7 -58Q0 -64 7 -58V2H-7Z',G('negro'))}${pieza('M-20 16H20L23 52H15L13 36L10 55H2L0 36L-3 55H-11L-13 36L-15 52H-23Z',G('tomate'))}${pieza('M-22 0H22V17H-22Z',G('acero'))}`;
const CUCHILLO=`${pieza('M-60 -12H16V14H-26Q-52 12 -60 -12Z',G('acero'))}${raya('M-48 -5H8','#fff',4)}${pieza('M16 -13H54Q61 0 54 13H16Z',G('mango'))}${raya('M28 0h.1M44 0h.1','#F0D2A0',5)}`;
// Mano abierta, con los dedos hacia arriba. brazo: hasta dónde llega la manga
const DEDOS='M-27 0L-33 -58M-9 -4L-11 -76M10 -4L12 -74M28 0L34 -54M30 34L62 4', PALMA='M-36 -6H36V46Q36 66 14 66H-14Q-36 66 -36 46Z';
const mano=(x,y,r=0,e=1,op=1,brazo=420)=>en(x,y,`<path d="M0 40V${brazo}" ${o(D,64)}/><path d="${PALMA}" fill="${D}" ${o(D,10)}/><path d="${DEDOS}" ${o(D,28)}/><path d="M0 40V${brazo}" ${o('#EDB98E',54)}/><path d="${PALMA}" fill="#EDB98E"/><path d="${DEDOS}" ${o('#EDB98E',18)}/>${raya('M-31 -34L-29 -8M-10 -52L-9 -14M8 -50L8 -14','#FBDCC0',5,.8)}${brazo>128?raya(`M0 128V${brazo}`,D,82)+raya(`M0 132V${brazo}`,'#FFFDF6',71):''}`,e,r,op);
const IC={
 trigo:A.harinaTrigo, fuerza:A.harinaFuerza, azucar:A.azucar, sal:A.sal, leche:A.lecheTemplada, vainilla:A.vainilla,
 levadura:suelto(en(-8,-18,BLOQUE,.82)+en(10,24,BLOQUE,.82)),
 pomada:suelto(`<g transform="translate(0 2) scale(1.05)">${cuenco('#F9DC74','#FFF3B8')}${raya('M-16 -10Q2 -22 14 -12Q20 -4 8 -2','#C99A22',3.5)}</g>`),
 huevos:suelto(en(-24,-2,huevo,.88,-6)+en(24,6,huevo,.88,6)), huevo:suelto(huevo),
 aceite:T.aceite, chai:A.siropeChai, panela:A.panela, canela:A.canela, manzanas:A.manzanas, queso:A.quesoUntar, galleta:A.siropeGalleta,
 bol:RELLENO.bol, jarra:suelto(P.jarraVacia), espatula:suelto(P.espatula,30,.95),
 rodillo:suelto(rodillo(60,15),-35),
 micro:suelto(P.micro),
 film:suelto(`${pieza('M-44 6H44V46L34 40L23 47L12 40L0 47L-12 40L-23 47L-34 40L-44 46Z','#DDF1F9')}${raya('M-30 18L-20 32M14 16L26 32','#fff',4.5)}${pieza('M-54 -26H54V12H-54Z',G('tapa'))}<rect x="-32" y="-20" width="64" height="26" rx="13" fill="#FFF9EA" ${o(D,2.5)}/>${txt(0,1,'film',21,'middle','#111')}`,-8,1.02),
 rallador:suelto(P.rallador,0,.95),
 papel:suelto(`${pieza('M20 -34H50V44L42 38L34 45L26 38L20 43Z',G('tela'))}${raya('M28 -18H44M28 2H44M28 20H44','#CDBFA6',2.6)}${pieza('M-38 -38V38Q-9 54 20 38V-38Z',G('loza'))}${raya('M-28 -16V32','#fff',5)}<ellipse cx="-9" cy="-38" rx="29" ry="12" fill="#FFFDF6" ${o(D,3)}/><ellipse cx="-9" cy="-38" rx="10" ry="4.5" fill="#B9793C" ${o(D,2.5)}/>`),
 brocha:suelto(BROCHA,35,.95), colador:suelto(P.colador), cuchillo:suelto(CUCHILLO,-35),
 bandejaHorno:suelto(`<rect x="-58" y="-40" width="116" height="80" rx="11" fill="${G('chapa')}" ${o(D,3)}/><rect x="-47" y="-30" width="94" height="60" rx="5" fill="${G('papel')}" ${o(D,2.2)}/>${[-28,0,28].map(x=>[-14,14].map(y=>rollo(x,y,11.5,1)).join('')).join('')}`),
 batidora:suelto(P.batidora,0,.96), manga:suelto(P.manga), bascula:suelto(P.bascula),
 bandeja:RELLENO.bandeja, mantel:RELLENO.mantel, servilleta:RELLENO.servilleta, tenedor:TENEDOR, cuchilloMesa:RELLENO.cuchilloMesa
};
// Los que solo salen en las escenas
const E={...IC, mano:mano(-4,14,0,.68,1,48), harina:A.harinaTrigo};

/* ================= Día 1: la masa ================= */
// Echar cosas en el bol y, con pala, mezclar con la espátula. n y q: el dibujo y la etiqueta de cada cosa
const paleta=(s,g,y)=>g<=0?'':`<g transform="translate(${290+Math.sin(s*6)*76} ${mez(-160,y+Math.cos(s*6)*8,g)}) rotate(${Math.sin(s*6)*-9}) scale(2.7)">${P.espatula}</g>`;
const echar=(cosas,final,pala)=>{const f=enElBol(cosas,{...final,sube:0}),filas=cosas.map((c,i)=>[c.n,c.q,i?i*(pala?.62:.9)/cosas.length:.02]);
  return (t,s)=>escena(`${pala?paleta(s,tramo(t,.64,.7)*(1-tramo(t,.94,.99)),270):''}${f(lin(t,0,pala?.62:.9)*.57,s)}`,(filas.length>3?lista:columna)(E,filas,t),lin(t,.93,.98))};
const seco=echar([{k:'polvo',d:A.harinaTrigo,n:'trigo',q:'850 g',alto:44,c:SECO},{k:'polvo',d:A.harinaFuerza,n:'fuerza',q:'150 g',alto:12,c:SECO},{k:'polvo',d:cuenco(),n:'azucar',q:'300 g',alto:16,c:SECO},{k:'polvo',d:A.sal,n:'sal',q:'1 pizca',alto:2,c:SECO}],{c:SECO});
const JARRA='M-96 -112L-74 -96L-62 112H62L76 -100H-66Z', ASA='M74 -66Q138 -62 128 4Q120 56 66 50', LECHE='#FFF4DC';
const jarra=(x,y,a,e,nivel)=>`<g transform="translate(${x} ${y}) rotate(${-a}) scale(${e})">${raya(ASA,D,24)}${raya(ASA,'#DCEBF1',14)}</g>${cristal(JARRA,x,y,a,e,nivel,LECHE,'','ja')}`;
function levadura(t,s){
  let dentro;
  if(t<.3){const u=t/.3,l=lin(u,.08,.45),v=lin(u,.6,.88),n=440-l*128-v*10,op=tramo(u,.5,.58)*(1-tramo(u,.9,.97));
    dentro=`${sombra(294,450,88)}${jarra(290,334,0,1,l>0?n:null)}${raya('M250 262L258 412','#fff',8,.6)}${l>0&&l<1?raya(`M284 96V${n}`,'#D8C49C',26)+raya(`M284 96V${n}`,LECHE,19):''}${l<1?en(352,62,enVuelo(A.leche),1.35,-105*tramo(u,0,.1)):''}
    ${op>0?`<g opacity="${op}">${v>0&&v<1?raya(`M284 116V${n}`,'#7A4214',10):''}${en(364,78,enVuelo(A.vainilla),1.3,-108)}</g>`:''}${vapor(284,206,l>=1?.8*(1-tramo(u,.94,1)):0,s)}`}
  else{const u=(t-.3)/.7,c=lin(u,.02,.2),v=lin(u,.34,.6),m=lin(u,.66,.92),n=mez(366,346,v),an=tramo(u,.26,.36)*62*(1-tramo(u,.6,.66)),op=tramo(u,.24,.28)*(1-tramo(u,.62,.67)),r=an*Math.PI/180,px=388-69*Math.cos(r)-81*Math.sin(r),py=112+69*Math.sin(r)-81*Math.cos(r);
    dentro=`${c<1||v<1?[[232,0],[330,.35]].map(([x,d])=>{const q=lin(c,d,d+.6);return q<=0?'':en(x,mez(60,362,q*q),BLOQUE,1.15,0,1-tramo(v,.35,1))}).join(''):''}${paleta(s,tramo(u,.62,.68)*(1-tramo(u,.93,.98)),262)}
    ${bolGrande(290,n,color(SECO,HUMEDA,Math.max(v*.6,m)),v>0?rep(16,i=>`<circle cx="${190+azar(i)*200}" cy="${n+14+azar(i+30)*60}" r="${4+azar(i+9)*7}" fill="#E0CDA6" opacity="${lin(v,.3,1)*(1-m)}"/>`):'','b1')}
    ${op>0?`<g opacity="${op}">${v>0&&v<1?raya(`M${px+4} ${py+4}V${n+6}`,'#D8C49C',25)+raya(`M${px+4} ${py+4}V${n+8}`,LECHE,18):''}${jarra(388,112,an,.72,v<.94?Math.max(62,py+4)+v*62:null)}</g>`:''}`}
  return escena(dentro,columna(E,[['leche','400 ml',.02],['vainilla','30 ml',.15],['levadura','2 bloques',.31]],t),lin(t,.95,.985));
}
const mantequilla=echar([{k:'pieza',d:`${pieza('M-46 -8Q-44 -30 -20 -30Q-4 -46 16 -32Q44 -34 46 -8Q50 18 30 28Q0 38 -30 28Q-52 16 -46 -8Z',G('mantequilla'),3.5)}${raya('M-24 -12Q-4 -24 14 -12M-18 10Q4 -2 26 10','#C99A22',4)}`,n:'pomada',q:'300 g',alto:26,c:[252,230,170]},{k:'huevo',num:2,n:'huevos',q:'2',alto:12,c:MASA}],{base:{n:346,c:HUMEDA},c:MASA},1);

/* ================= La mesa metálica, vista desde arriba ================= */
// Con harina por encima. Lo que va encima se dibuja centrado en (300, 262). e: tamaño, para dejar sitio a la derecha
const sobreMesa=(dentro,lado,ok,e=1)=>`${DEGRADADOS}<g transform="translate(0 ${(1-e)*262}) scale(${e})"><rect x="52" y="42" width="556" height="476" rx="26" fill="#2A1206" opacity=".45"/><rect x="52" y="24" width="556" height="478" rx="26" fill="${G('chapa')}" ${o(D,6)}/><rect x="68" y="40" width="524" height="446" rx="16" fill="#DCE3E6" ${o('#9AA5AA',3)}/>${raya('M92 78L190 62M100 460Q260 446 380 462M470 66H566','#fff',5,.8)}<g transform="translate(30 0)">${dentro}</g></g>${lado}${listo(ok)}`;
const harinaMesa=(n,w=490,h=410)=>rep(n,i=>{const a=azar(i)*6.283,r=Math.sqrt(azar(i+400));return `<circle cx="${(300+Math.cos(a)*r*w/2).toFixed(1)}" cy="${(262+Math.sin(a)*r*h/2).toFixed(1)}" r="${(3+azar(i+800)*5).toFixed(1)}" fill="${i%4?'#fff':'#F3EAD6'}"/>`});
const bulto=(x,y,rx,ry,f)=>{const n=12,p=varios(n,i=>{const a=i/n*6.283,q=1+.05*Math.sin(i*2.4+f)+.03*Math.sin(i*4.1-f*1.7);return [x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q]}),m=(a,b)=>`${((a[0]+b[0])/2).toFixed(1)} ${((a[1]+b[1])/2).toFixed(1)}`,
  d=`M${m(p[n-1],p[0])}${p.map((q,i)=>`Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${m(q,p[(i+1)%n])}`).join('')}Z`;
  return `<path d="${d}" transform="translate(6 10)" fill="#2A1206" opacity=".3"/>${pieza(d,rgb(MASA),5)}<ellipse cx="${x-rx*.24}" cy="${y-ry*.3}" rx="${rx*.52}" ry="${ry*.4}" fill="#FFF6D8" opacity=".6"/>`};
const arrugas=(x,y,e,f)=>raya(`M${x-60*e} ${y-20*e}q${30*e} ${-24*e+f*4} ${62*e} 0M${x+4*e} ${y+34*e}q${26*e} ${18*e-f*4} ${56*e} ${-4*e}M${x-74*e} ${y+38*e}q${16*e} ${12*e} ${36*e} ${6*e}`,'#CFA85A',6);
function amasar(t,s){
  const h=lin(t,0,.1),c=lin(t,.1,.17),k=lin(t,.18,.58),om=tramo(t,.18,.22)*(1-tramo(t,.57,.61)),r=lin(t,.63,.78),or=tramo(t,.6,.64)*(1-tramo(t,.78,.82)),b=tramo(t,.81,.9),f=k>0&&k<1?s*5:2;
  const p=Math.sin(s*5),rx=k<1?168+p*16:mez(mez(168,206,Math.min(1,r*2)),124,b),ry=k<1?122-p*14:mez(mez(122,98,Math.min(1,r*2)),122,b);
  return sobreMesa(`${harinaMesa(Math.round(h*150+k*50))}${c>0?`<g transform="translate(300 262) scale(${mez(1.5,1,c)}) translate(-300 -262)" opacity="${Math.min(1,c*2)}">${bulto(300,262,rx,ry,f)}${arrugas(300,262,1-b*.5,k<1?p:0)}</g>`:''}
  ${k>.12&&k<.94?rep(20,i=>{const v=(s*1.1+i*.137)%1;return `<circle cx="${300+Math.cos(i*2.4)*(40+v*130)}" cy="${262+Math.sin(i*2.4)*(30+v*90)}" r="${3+i%3*2}" fill="#fff" opacity="${1-v*.6}"/>`}):''}
  ${om>0?mano(224+p*10,mez(560,312-p*16,om),14,1.02)+mano(376-p*10,mez(560,312+p*16,om),-14,1.02):''}
  ${or>0?en(300,mez(150,372,(1-Math.cos(r*2*Math.PI))/2),rodillo(258,30),1,0,or):''}`,columna(E,[['harina','Harina',.02],['mano','Amasa',.18],['rodillo','Rodillo',.6]],t),lin(t,.93,.98));
}
// Bol con la masa dentro. k: lo que ha subido (0 a 1); f: el film, de 0 a 1
const bolMasa=(k,f,gotas='')=>{const rx=mez(96,142,k),ry=mez(74,176,k),d=`M100 258Q190 ${242-k*8} ${mez(100,480,f)} 258`;
  return `${bolGrande(290,null,'',`<ellipse cx="290" cy="450" rx="${rx}" ry="${ry}" fill="${rgb(MASA)}" ${o('#B98A3E',4)}/><ellipse cx="${290-rx*.25}" cy="${450-ry*.55}" rx="${rx*.4}" ry="${ry*.24}" fill="#FFF6D8" opacity=".65"/>`,'b1')}${gotas}
  ${f>0?`${raya(d,'#4F8CA8',15)}${raya(d,'#CBE8F4',9)}${f>=1?`<path d="M98 262L108 302L124 268M482 262L472 302L456 268" fill="#DDF1F9" fill-opacity=".9" ${o('#4F8CA8',3.5)}/>`:''}`:''}`};
const minibol=(x,y,e)=>en(x,y,`${pieza('M-42 -22Q-32 -50 0 -50Q32 -50 42 -22Z',rgb(MASA),3)}${pieza('M-54 -24H54C52 20 28 42 14 42H-14C-28 42 -52 20 -54 -24Z',G('tapa'),3)}${raya('M-42 -12Q-36 14 -22 28','#fff',4.5,.8)}${raya('M-56 -25Q0 -34 56 -25','#4F8CA8',8)}${raya('M-55 -25Q0 -34 55 -25','#DDF1F9',4.5)}`,e);
const EN_NEVERA=nevera(minibol(260,302,1.65));
function reposar(t,s){
  if(t>=.64){const u=(t-.64)/.36,w=lin(u,.16,.78);return escena(`<g opacity="${tramo(u,0,.12)}">${EN_NEVERA}</g>`,crono(676,250,w,Math.round(24*w),'horas',1,1.2),lin(u,.86,.95))}
  const a=lin(t,.05,.16),op=tramo(t,.01,.04)*(1-tramo(t,.16,.2)),w=lin(t,.36,.6),r=tramo(t,.32,.36);
  return escena(`${bolMasa(w,tramo(t,.21,.31),a>0&&a<1?rep(4,i=>{const v=(a*3+i*.25)%1;return `<path transform="translate(${284+i%2*12} ${mez(120,372,v)})" d="M0 -12Q10 3 0 9Q-10 3 0 -12Z" fill="#E8C038" ${o('#8A6A10',2)}/>`}):'')}${en(366,76,enVuelo(T.aceite),1.4,-108,op)}${raya('M526 366V214m-15 17l15 -17l15 17','#fff',16,tramo(w,.1,.3))}${raya('M526 366V214m-15 17l15 -17l15 17',D,8,tramo(w,.1,.3))}`,
  `<g opacity="${1-r}">${columna(E,[['aceite','Una gota',.02],['film','Tapa',.2]],t)}</g>${r>0?crono(676,240,w,w<.5?1:2,w<.5?'hora':'horas',r,1.2)+cartel(676,400,'El doble',r):''}`,0);
}

/* ================= Día 2: formar, hornear y servir ================= */
function atemperar(t,s){
  const w=lin(t,.3,.84),d=tramo(t,.14,.28),f=1-tramo(w,.2,.8);
  return escena(`${d<1?`<g opacity="${1-d}">${EN_NEVERA}</g>`:''}${d>0?`<g opacity="${d}">${bolMasa(1,1)}${en(290,136,EN_FRIO,.72,0,f)}</g>`:''}`,`${d<1?`<g opacity="${1-lin(d,0,.5)}">${etiqueta(676,250,'Sácala')}</g>`:''}${crono(676,240,w,w<.5?1:2,w<.5?'hora':'horas',lin(d,.5,1),1.2)}`,lin(t,.9,.96));
}
const hebra=(x,y,r,e=1)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)}) scale(${e})">${raya('M-13 3Q0 -7 13 2','#A8853A',8.5)}${raya('M-13 3Q0 -7 13 2',MANZANA,5)}</g>`;
function manzanas(t,s){
  const lado=columna(E,[['manzanas','x 2',.02],['papel','Seca',.55]],t);
  if(t<.55){const u=t/.55,k=lin(u,.08,.9),raspa=k>0&&k<1,h=mez(446,336,k);
    return escena(`${bolGrande(290,null,'',k>0?`<path d="M140 470V${h+44}Q190 ${h} 290 ${h-6}Q390 ${h} 440 ${h+44}V470Z" fill="#F3E2A0" ${o('#A8853A',4)}/>${rep(46,i=>{const x=-1+2*azar(i);return hebra(290+x*112,h+12+x*x*34+azar(i+20)*(446-h)*.8,azar(i+40)*180)})}`:'','bm')}
    ${raspa?rep(10,i=>{const q=(s*1.3+i*.137)%1;return hebra(270+(i*29)%50,mez(190,h,q),q*200+i*40)}):''}${en(290,140,P.rallador,1.4,72)}${k<1?en(290+(raspa?Math.sin(s*9)*20:0),52,manzana,mez(1,.6,(k*2)%1)):''}`,lado,0)}
  const u=(t-.55)/.45,p=lin(u,.12,.72),b=(1-Math.cos(p*4*Math.PI))/2,hoja=`<rect x="100" y="54" width="400" height="370" rx="8" transform="translate(6 10)" fill="#2A1206" opacity=".35"/><rect x="100" y="54" width="400" height="370" rx="8" fill="${G('tela')}" ${o(D,4.5)}/>${raya('M126 114H474M126 184H474M126 254H474M126 324H474M126 386H474','#CDBFA6',3.5).replace('stroke-linecap="round"','stroke-linecap="round" stroke-dasharray="4 14"')}`;
  return escena(`${hoja}<ellipse cx="300" cy="240" rx="156" ry="130" fill="#CFE7F0" opacity="${p*.9}"/>${rep(56,i=>{const a=azar(i)*6.283,r=Math.sqrt(azar(i+60));return hebra(300+Math.cos(a)*r*126,240+Math.sin(a)*r*102,azar(i+120)*180,1.15)})}
  ${p>0&&p<1?`<g transform="translate(0 ${mez(-340,0,b)})">${hoja}<ellipse cx="300" cy="240" rx="${130*p}" ry="${106*p}" fill="#BFE0EC"/>${mano(300,300,0,1.25)}</g>`:''}`,lado,lin(u,.86,.95));
}
// La masa estirada: rectángulo centrado en (300, 262)
const placa=(w,h,r,extra='')=>`<rect x="${306-w/2}" y="${271-h/2}" width="${w}" height="${h}" rx="${r}" fill="#2A1206" opacity=".28"/><rect x="${300-w/2}" y="${262-h/2}" width="${w}" height="${h}" rx="${r}" fill="${rgb(MASA)}" ${o(D,5)}/>${raya(`M${300-w/2+18} ${262-h/2+13}H${300+w/2-60}`,'#FFF6D8',7,.85)}${extra}`;
function estirar(t,s){
  const g=lin(t,.1,.42),b=Math.abs(Math.sin(g*3*Math.PI)),pa=Math.min(1,Math.floor(g*3)/3+tramo((g*3)%1,.3,.6)/3),om=tramo(t,.07,.11)*(1-tramo(t,.42,.46)),q=tramo(t,.5,.88),r=lin(t,.5,.88),or=tramo(t,.47,.51)*(1-tramo(t,.88,.92)),px=[250,350,300][Math.min(2,Math.floor(g*3))];
  return sobreMesa(`${harinaMesa(150)}${placa(mez(mez(230,290,pa),480,q),mez(mez(230,250,pa),320,q),mez(115,26,q),rep(7,i=>{const z=lin(g,i/7,i/7+.12);return z>=1||q>0?'':`<circle cx="${225+(i*61)%150}" cy="${200+(i*47)%130}" r="${13+z*12}" fill="#FFF6D8" ${o('#CFA85A',3)} opacity="${1-z}"/>`}))}
  ${om>0?mano(px,mez(620,mez(330,300,b),om),0,mez(1.28,1.16,b)):''}${en(300,262-Math.cos(r*6*Math.PI)*mez(70,140,r),rodillo(268,30),1,0,or)}`,columna(E,[['mano','Sin aire',.03],['rodillo','No muy fina',.48]],t),lin(t,.93,.98));
}
const zigzag=(k,x0,x1,y0,paso,n)=>{const q=k*n,i=Math.min(n-1,Math.floor(q)),u=q-i;return {d:`M${x0} ${y0}`+rep(i+1,j=>`${j?`V${y0+j*paso}`:''}H${j<i?(j%2?x0:x1):(j%2?mez(x1,x0,u):mez(x0,x1,u))}`),x:i%2?mez(x1,x0,u):mez(x0,x1,u),y:y0+i*paso}};
// Relleno sobre la masa: m mantequilla, c panela y canela, z manzana (de 0 a 1)
const relleno=(m,c,z)=>`<clipPath id="re"><rect x="76" y="118" width="448" height="288" rx="16"/></clipPath><g clip-path="url(#re)">${m>0?`<path d="${zigzag(m,100,500,150,56,5).d}" fill="none" ${o('#F3CC6A',66)}/>`:''}${c>0?rep(Math.round(c*380),i=>`<circle cx="${(76+(i+azar(i))/380*448).toFixed(1)}" cy="${(118+azar(i+900)*288).toFixed(1)}" r="${(3+azar(i+50)*4).toFixed(1)}" fill="${i%3?PANELA:CANELA}"/>`):''}${z>0?rep(Math.round(z*64),i=>hebra(92+(i+azar(i))/64*416,136+azar(i+300)*252,azar(i+77)*180)):''}</g>`;
function rellenar(t,s){
  const a=lin(t,.03,.13),m=lin(t,.17,.42),c=lin(t,.5,.7),z=lin(t,.77,.9),Z=zigzag(m,100,500,150,56,5),C=zigzag(lin(a,.2,1),120,480,160,68,4);
  return sobreMesa(`${harinaMesa(60)}${placa(480,320,26)}${m<1?`<g opacity="${1-lin(m,.75,1)}">${rep(5,i=>a*5>i?pieza(`M${106+i*85} ${i%2?320:206}q4 -26 34 -25t34 25q-4 25 -34 25t-34 -25Z`,POMADA,3):'')}${a>.2?raya(C.d,'#A65A2A',8):''}</g>`:''}${relleno(m,c,z)}
  ${a>.2&&a<1?en(C.x+48,C.y-66,enVuelo(A.siropeChai),1.2,-125):''}${m>0&&m<1?en(Z.x+24,Z.y-76,BROCHA,1.6,18):''}
  ${c>0&&c<1?`${rep(26,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${mez(110,490,c)+((i*37)%90)-45}" cy="${mez(170,340,v)}" r="${3+i%3}" fill="${i%2?PANELA:CANELA}"/>`})}${en(mez(110,490,c)+Math.sin(s*15)*10,104,colador(46,PANELA),.72)}`:''}${z>0&&z<1?rep(14,i=>{const v=(s*1.3+i*.137)%1;return hebra(mez(106,494,z)+((i*37)%110)-55,mez(20,300,v),i*50+v*200)}):''}`,
  `<g transform="translate(16 0)">${lista(E,[['pomada','150 g',.02],['chai','40 ml',.05],['panela','220 g',.46],['canela','30 g',.47],['manzanas','2',.74]],t)}</g>`,lin(t,.94,.985),.9);
}
function enrollar(t,s){
  const k=lin(t,.05,.42),c=lin(t,.52,.86),N=16,W=480,gr=mez(30,92,Math.sqrt(k)),y=mez(422,262,k),n=Math.min(N-1,Math.floor(c*(N-1)+.001)),u=(c*(N-1))%1,an=W/N,x0=300-W/2-n*1.2,xc=x0+(n+1)*an+n*2.4,ve=tramo(c,.1,.35);
  const trozo=(x,y,w,h,r,g)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${rgb(MASA)}" ${o(D,g)}/>${raya(`M${x+r*.8} ${y+h*.24}H${x+w-r*.8}`,'#FFF6D8',h*.09)}${raya(`M${x+r*.8} ${y+h*.8}H${x+w-r*.8}`,'#CFA85A',h*.06)}`;
  const tronco=c<=0?trozo(300-W/2,y-gr/2,W,gr,gr*.3,5):rep(N,i=>i<=n?trozo(x0+i*(an+2.4),216,i<n?an-3:an*(N-n),92,9,3.5):'');
  return sobreMesa(`${harinaMesa(60)}<rect x="66" y="${y-gr/2+10}" width="480" height="${gr}" rx="20" fill="#2A1206" opacity=".28"/>${k<1?`<clipPath id="qu"><rect x="0" y="0" width="620" height="${y}"/></clipPath><g clip-path="url(#qu)">${placa(480,320,26)}${relleno(1,1,1)}</g>`:''}${tronco}
  ${k>0&&k<1?mano(190,y+70,4,.95)+mano(410,y+70,-4,.95):''}${c>0&&c<1?en(xc,mez(150,250,Math.abs(Math.sin(u*Math.PI))),`${pieza('M-9 -150V70Q9 60 9 30V-150Z',G('acero'),4)}${pieza('M-14 -250Q0 -262 14 -250V-150H-14Z',G('mango'),4)}`):''}`,
  `${etiqueta(704,70,k<1?'Enrolla':'Corta')}${ve>0?`<circle cx="708" cy="222" r="80" fill="#2A1206" opacity="${.3*ve}"/>`:''}${rollo(704,212,80,0,0,Math.max(.01,ve))}${etiqueta(704,336,'16 trozos',ve)}`,lin(t,.92,.97));
}
function congelar(t,s){
  const n=lin(t,.03,.3),h=lin(t,.36,.56),f=tramo(t,.62,.74),c=tramo(t,.78,.86),R=38,hx=mez(60,740,h),X=[208,592];
  return `${DEGRADADOS}${X.map(x=>`<rect x="${x-178}" y="164" width="368" height="250" rx="22" fill="#2A1206" opacity=".42"/><rect x="${x-184}" y="150" width="368" height="248" rx="22" fill="${G('chapa')}" ${o(D,5.5)}/><rect x="${x-166}" y="168" width="332" height="212" rx="8" fill="${G('papel')}" ${o(D,3)}/>`).join('')}
  ${rep(16,i=>{const v=lin(n*17,i,i+1.6),x=X[i>>3]-120+(i%4)*80;return v<=0?'':rollo(x,230+(i%8>>2)*88,R,0,h>0?lin(hx,x-20,x+20):0,mez(1.7,1,v))})}
  ${h>0&&h<1?en(hx+30,212+Math.sin(s*9)*56,BROCHA,1.6,18):''}
  ${f>0?X.map(x=>`<g opacity="${f}"><rect x="${x-190}" y="${mez(-100,144,f)}" width="380" height="260" rx="24" fill="#CBE8F4" fill-opacity=".5" ${o('#4F8CA8',4.5)}/>${raya(`M${x-150} ${mez(-60,350,f)}L${x-80} ${mez(-60,180,f)}M${x-110} ${mez(-60,370,f)}L${x-50} ${mez(-60,220,f)}`,'#fff',8,.8)}</g>`).join(''):''}
  ${[['Papel de horno',0,.33],['Pinta con huevo',.35,.59],['Tapa con film',.61,.76],['Al congelador',.78,2]].map(([q,i,j])=>cartel(400,82,q,tramo(t,i,i+.03)*(1-tramo(t,j-.03,j)),38)).join('')}${en(400,274,EN_FRIO,.8,0,c)}${listo(lin(t,.9,.96))}`;
}
// Rollo de lado, dentro del horno. a: lo que ha subido
const lateral=(x,h,a)=>`${pieza(`M${x-44} 384V${360-a}Q${x-42} ${332-a} ${x} ${330-a}Q${x+42} ${332-a} ${x+44} ${360-a}V384Z`,color(MASA,DORADA,h),4.5)}${raya(`M${x-28} ${350-a}Q${x} ${338-a} ${x+28} ${350-a}M${x-14} ${364-a}Q${x} ${358-a} ${x+14} ${364-a}`,CANELA,5.5)}${raya(`M${x-34} ${372}V${364-a*.7}`,'#FFF3CF',5,.6)}`;
// Se sacan uno o dos al día: media hora fuera y al horno
function descongelar(t){
  const k=lin(t,.2,.86);
  return escena(`${sombra(292,440,236,14)}<path d="M52 384H532L514 436H70Z" fill="${G('chapa')}" ${o(D,5)}/>${raya('M84 398H440','#fff',5,.9)}${[178,406].map(x=>`<ellipse cx="${x}" cy="398" rx="98" ry="11" fill="#2A1206" opacity=".3"/>${rollo(x,300,94,0,.8)}<circle cx="${x}" cy="300" r="94" fill="#BFE3F2" opacity="${.62*(1-k)}"/>`).join('')}${en(292,110,EN_FRIO,.8,0,1-tramo(k,.6,1))}
  ${rep(6,i=>{const v=lin(k,.2+i*.1,.5+i*.1);return v<=0||v>=1?'':`<path transform="translate(${130+i*66} ${mez(386,428,v)})" d="M0 -10Q8 2 0 7Q-8 2 0 -10Z" fill="#7CC3E0" ${o('#2F6F8C',2)}/>`})}`,
  `${cartel(676,96,'1 o 2 al día',1,28)}${crono(676,300,k,Math.round(30*k),'min',1,1.2)}`,0);
}
const cocer=conPausa((t,s)=>{const k=lin(t,.1,.86),a=mez(0,26,tramo(k,.05,.7));
  return escena(horno(60,1,`${rejaHorno(390)}${[184,336].map(x=>lateral(x,k,a)).join('')}${vapor(260,268,.5*k,s)}`,180),crono(660,270,k,Math.round(15*k),'min',1,1.25),lin(t,.92,.97))});
const hornear=(t,s)=>t<.36?descongelar(t/.36):cocer((t-.36)/.64,s);
const crema=batirCon(E,[{k:'pieza',d:TERRON,n:'queso',q:'150 g',alto:44,c:[255,252,244]},{k:'polvo',d:cuenco(),n:'azucar',q:'90 g',alto:16,c:[255,253,246]},{k:'chorro',d:A.siropeGalleta,col:'#C98B49',gr:12,n:'galleta',q:'20 ml',alto:8,c:[252,240,216]}],{c:[255,248,230],sube:10});
// Al servir: fuera el film y 30 segundos de microondas
function calentar(t,s){
  const entra=tramo(t,.38,.48),k=lin(t,.5,.84),on=k>0&&k<1?1:0;
  return escena(`${entra>0?`<g opacity="${entra}">${micro(on,'',Math.ceil(30*(1-k)),s)}</g>`:sombra(280,400,150,22,.2)}${rolloEntero(mez(270,221,entra),mez(250,302,entra),mez(1.35,.84,entra),entra)}
  ${t<.38?`<g transform="translate(270 250) scale(1.35)">${film(lin(t,.08,.36))}</g>`:''}${vapor(221,272,tramo(t,.86,.92),s)}`,`${columna(E,[['film','Quita film',.03],['micro','30 seg',.46]],t)}${cartel(310,118,'Al máximo',entra,34)}`,lin(t,.92,.97));
}
function decorar(t,s){
  const k=lin(t,.12,.62),c=lin(t,.72,.94),R=160,[x,y]=puntaRejilla(R,k);
  return `${tabla}<ellipse cx="340" cy="276" rx="166" ry="162" fill="#2A1206" opacity=".35"/>${rollo(330,262,R,1)}<g transform="translate(330 262)">${rejilla(R,k,15)}${polvoCanela(R,c,1.2)}</g>
  ${k>0&&k<1?en(330+x,262+y,MANGA,1,24):''}${c>0&&c<1?rep(20,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${330+((i*53)%220)-110}" cy="${mez(20,250,v)}" r="${3+i%2}" fill="${CANELA}"/>`}):''}
  ${columna(E,[['manga','Crema',.03],['canela','Un toque',.66]],t)}`;
}
// El rollo en la bandeja, visto de lado y un poco desde arriba. La crema escurre por delante
const RX=112, AP=.56, ALTO=58;
const servido=`${pieza(`M${-RX} ${-ALTO}V-6A${RX} ${RX*AP} 0 0 0 ${RX} -6V${-ALTO}Z`,G('gajoCroissant'),4.5)}${raya(`M${-RX+14} -20Q-60 32 0 38M34 36Q80 26 ${RX-12} -12`,CANELA,6,.75)}<g transform="translate(0 ${-ALTO}) scale(1 ${AP})">${rollo(0,0,RX,1)}${rejilla(RX,1,11,4)}${polvoCanela(RX,1)}</g>${[[-52,91,24],[15,104,34],[91,52,26]].map(([x,y,l])=>raya(`M${x} ${y*AP-ALTO}v${l}`,'#A8865A',15)).join('')}${[[-52,91,24],[15,104,34],[91,52,26]].map(([x,y,l])=>raya(`M${x} ${y*AP-ALTO-3}v${l+3}`,CREMA,11)).join('')}`;
export const racion=`<g transform="translate(0 -14) scale(1.04)">${servido}</g>`;
const plato=servirRacion(racion,1);
const servir=(t,s)=>t<.45?decorar(t/.45,s):plato((t-.45)/.55);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 seco:{f:seco,seg:8,quieto:.98,a:'Caen en un bol grande 850 gramos de harina de trigo, 150 de harina de fuerza, 300 de azúcar y un poco de sal.'},
 levadura:{f:levadura,seg:13,quieto:.99,a:'En una jarra se juntan 400 mililitros de leche templada y 30 de vainilla. En el bol caen dos bloques de levadura fresca, se echa la leche para deshacerlos y se mezcla con una espátula.'},
 mantequilla:{f:mantequilla,seg:9,quieto:.99,a:'Se añaden 300 gramos de mantequilla en pomada y dos huevos, y se mezcla hasta que todo se integra.'},
 amasar:{f:amasar,seg:14,quieto:.99,a:'En una mesa metálica con harina, dos manos amasan la masa mientras cae más harina poco a poco. Se pasa el rodillo una vez y se recoge en una bola.'},
 reposar:{f:reposar,seg:13,quieto:.99,a:'La masa vuelve al bol limpio con muy poco aceite y se tapa con film. En dos horas dobla su volumen y después pasa 24 horas en la nevera.'},
 atemperar:{f:atemperar,seg:7,quieto:.98,a:'El bol sale de la nevera y espera dos horas fuera.'},
 manzanas:{f:manzanas,seg:9,quieto:.99,a:'Se rallan dos manzanas y se secan con papel.'},
 estirar:{f:estirar,seg:10,quieto:.99,a:'En la mesa con harina, la palma de la mano aplasta la masa para quitarle el aire. Después el rodillo la estira en forma de rectángulo.'},
 rellenar:{f:rellenar,seg:13,quieto:.99,a:'Sobre la masa se extienden con una brocha 150 gramos de mantequilla en pomada y 40 mililitros de saborizante de chai. Se tamizan 220 gramos de panela con 30 de canela y se reparte la manzana rallada.'},
 enrollar:{f:enrollar,seg:11,quieto:.99,a:'La masa se enrolla como un canelón y un cuchillo la corta en 16 trozos.'},
 congelar:{f:congelar,seg:11,quieto:.98,a:'Los 16 rollos se reparten en dos bandejas metálicas con papel de horno, se pintan con huevo, se tapan con film y van al congelador, donde se guardan para irlos usando.'},
 hornear:{f:hornear,seg:11,quieto:.93,a:'Uno o dos rollos salen del congelador y se descongelan media hora. Después suben y se doran en el horno a 180 grados durante 15 minutos.'},
 crema:{f:conPausa(crema),seg:9,quieto:.88,a:'Se baten 150 gramos de queso de untar, 90 de azúcar blanco y 20 mililitros de saborizante de galleta.'},
 calentar:{f:calentar,seg:11,quieto:.7,a:'Se quita el film que envuelve un rollo y se calienta 30 segundos en el microondas a máxima potencia.'},
 servir:{f:servir,seg:15,quieto:.985,a:'Sobre el rollo se dibuja una rejilla de crema y cae un toque de canela. Se sirve en la bandeja ovalada de madera con mantel de papel de periódico, servilleta, tenedor y cuchillo.'}
};
