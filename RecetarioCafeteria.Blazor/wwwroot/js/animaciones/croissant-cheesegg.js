import { lin, tramo, mez, rep, K, st, pieza, txt, sello } from './comun.js';
import { reloj } from './reposteria.js';
import { TOSTADA, TAJIN, mesa, plato, tarrina, columna } from './tostada.js';
import { RELLENO } from './relleno.js';
import { dibujos as BOMBAY, huevo, biberonSalsa, enSalsa, salsa, hacerHuevo } from './tostada-bombay.js';
import { CROISSANT, LUNA, entero, mitad, abrirCon } from './croissant.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 croissant:CROISSANT,
 queso:RELLENO.queso,
 aguacate:tarrina(0,-6,1.15),
 huevo:BOMBAY.huevo,
 sal:RELLENO.sal,
 salsa:BOMBAY.salsa,
 tajin:BOMBAY.tajin,
 sesamo:TOSTADA.sesamo,
 grill:`<path d="M-50 -4 V20 M50 -4 V20" stroke="${K}" stroke-width="14"/><path d="M-54 -40 H54 V-8 H-54Z" fill="#D5DADD" ${st}/><path d="M-22 -54 H22 V-40 H-22Z" fill="#111" ${st}/><path d="M-46 -8 H46 V0 H-46Z M-46 14 H46 V22 H-46Z" fill="#4A4F52" ${st}/><path d="M-36 2 H36 V13 H-36Z" fill="#E0A048" ${st}/><path d="M-56 22 H56 V46 H-56Z" fill="#D5DADD" ${st}/><circle cx="-34" cy="34" r="5" fill="#111"/><circle cx="34" cy="34" r="5" fill="#E2452A"/>`,
 sierra:RELLENO.sierra,
 recipiente:BOMBAY.recipiente,
 microondas:BOMBAY.microondas,
 untador:TOSTADA.untador,
 plato:TOSTADA.plato
};
const ic=pieza(IC);

/* ================= El círculo ================= */
// Los dos croissants enfrentados, punta con punta, aplastados y unidos por el queso fundido, desde arriba. Radio, unos 128
const aplastado=`<path d="${LUNA}" fill="#DB9A42" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-116 10 Q-92 16 -82 44 M-88 -46 Q-60 -16 -58 26 M-32 -72 Q-18 -30 -20 20 M32 -72 Q18 -30 20 20 M88 -46 Q60 -16 58 26 M116 10 Q92 16 82 44" fill="none" stroke="#8A4E16" stroke-width="6" stroke-linecap="round"/><path d="M-106 -14 Q-102 -26 -94 -34 M-66 -56 Q-56 -61 -46 -64 M-14 -66 Q0 -69 14 -66 M46 -64 Q56 -61 66 -56 M94 -34 Q102 -26 106 -14" fill="none" stroke="#F8D592" stroke-width="7" stroke-linecap="round"/>`;
const circulo=`<path d="M-112 -8 C-116 -62 -58 -92 0 -92 C62 -92 118 -58 114 4 C120 60 62 94 0 92 C-60 94 -118 56 -112 -8Z" fill="#FFC43A" stroke="${K}" stroke-width="6"/><g transform="translate(0 -50)">${aplastado}</g><g transform="translate(0 50) rotate(180)">${aplastado}</g><path d="M-126 -5 Q-112 -14 -96 -6 T-66 -6 Q-30 -16 0 -8 T66 -6 T126 -5 Q136 4 124 9 Q108 3 94 10 T64 8 Q30 16 0 9 T-66 9 T-122 9 Q-136 4 -126 -5Z" fill="#FFC43A" stroke="#B87A14" stroke-width="4" stroke-linejoin="round"/>`;
// Crema de aguacate repartida en espiral, del centro hacia fuera. k va de 0 a 1
const enEspiral=u=>{const a=u*Math.PI*7,r=80*Math.sqrt(u);return [Math.cos(a)*r,Math.sin(a)*r]};
const espiral=(k,col,w)=>`<path d="${rep(Math.ceil(k*150)+1,i=>`${i?'L':'M'}${enEspiral(Math.min(k,i/150)).map(n=>n.toFixed(1)).join(' ')} `)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const crema=k=>k<=0?'':espiral(k,'#5F7A26',42)+espiral(k,'#A9C75C',35)+espiral(k,'#C7DD86',6);
// Tajín y sésamo por encima, repartidos en redondo
const enDisco=(i,n,r)=>{const q=Math.sqrt((i*.755+.1)%1)*r,a=i*2.4;return [Math.cos(a)*q,Math.sin(a)*q]};
const polvo=k=>rep(150,i=>{if(k*150<=i)return '';const [x,y]=enDisco(i,150,94);return `<circle cx="${x}" cy="${y}" r="${1.5+i%3*.5}" fill="${TAJIN[i%4]}"/>`});
const granos=k=>rep(40,i=>{if(k*40<=i)return '';const [x,y]=enDisco(i+7,40,96);return `<ellipse transform="translate(${x} ${y}) rotate(${i*67})" rx="4.6" ry="2.5" fill="#111"/>`});
// aguacate, h (caída del huevo), s (salsa), tajin y sesamo van de 0 a 1
export const cheesegg=(x,y,e,{aguacate=0,h=0,s=0,tajin=0,sesamo=0}={})=>`<g transform="translate(${x} ${y}) scale(${e})"><g transform="rotate(90)">${circulo}</g>${crema(aguacate)}${h>0?`<g transform="translate(0 ${mez(-190,0,h*h)}) scale(${mez(1.6,1.2,h)})">${huevo}</g>`:''}<g transform="scale(1.1)">${salsa(s)}</g>${polvo(tajin)}${granos(sesamo)}</g>`;

/* ================= Los pasos ================= */
// Se abren los dos croissants mientras se calienta el grill
const abrir=abrirCon(()=>ic('grill',694,104,1.05)+txt(694,196,'Al máximo',30,'middle')+txt(694,286,'x 2',62,'middle'),386);
// Media loncha: la mitad de un cuadrado de queso. Mide 48 x 96
const media=`<path d="M-24 -48 H24 V48 H-24Z" fill="#FAD45C" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-10 -34 V4 M10 -14 V32" stroke="#FFEFB0" stroke-width="6" stroke-linecap="round"/>`;
// El queso ya puesto: tapa toda la miga, con la forma del croissant. m: -1, la mitad izquierda; 1, la derecha
const cubre=m=>`<clipPath id="cq${m}"><rect x="${m<0?-140:0}" y="-90" width="140" height="190"/></clipPath><g clip-path="url(#cq${m})"><path transform="translate(0 -3) scale(.9 .84)" d="${LUNA}" fill="#FAD45C" stroke="#C98F1C" stroke-width="5" stroke-linejoin="round"/></g><path d="${m<0?'M-94 14 Q-86 -20 -58 -36 M-40 -44 Q-28 -49 -14 -50':'M22 -50 Q50 -46 70 -26 M82 -10 Q90 2 94 18'}" fill="none" stroke="#FFEFB0" stroke-width="7" stroke-linecap="round"/>`;
const CORTE='<path d="M0 -65 V14" stroke="#C98F1C" stroke-width="4" stroke-linecap="round"/>';
// Cada loncha cuadrada se corta por la mitad; cada mitad tapa medio croissant
function ponerQueso(t){
  const o=tramo(t,.02,.07)*(1-tramo(t,.3,.36)),k=lin(t,.08,.28),sep=tramo(t,.3,.36);
  const uno=(x,i)=>{const U=[0,1].map(j=>tramo(t,.4+i*.22+j*.11,.52+i*.22+j*.11));
    return `<g transform="translate(${x} 292) scale(1.02)">${mitad('',0)}${[-1,1].map((m,j)=>{const u=U[j],v=lin(u,.7,1);
      return `${v>0?`<g opacity="${v}">${cubre(m)}</g>`:''}${v<1?`<g opacity="${1-v}" transform="translate(${mez(m*(24+sep*8),m*62,u)} ${mez(-172,-16,u)}) rotate(${m*40*u}) scale(${mez(1,1.15,u)})">${media}</g>`:''}`}).join('')}${U[1]>=1?CORTE:''}</g>`};
  return `${mesa}${uno(180,0)}${uno(450,1)}${o>0?[180,450].map(x=>`<path d="M${x} 58 V176" stroke="${K}" stroke-width="4" stroke-dasharray="9 8" opacity="${o}"/><g opacity="${o}" transform="translate(${x} ${mez(66,168,k)}) rotate(-35) translate(0 -4)"><path d="M-6 6 L6 6 L44 -58 Q30 -66 24 -54Z" fill="#E5DFD7" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`).join(''):''}
  ${ic('queso',702,130,1.25)}${txt(702,236,'2 medias',32,'middle')}${txt(702,274,'en cada',32,'middle')}${txt(702,312,'croissant',32,'middle')}${sello(702,408,lin(t,.9,.96))}`;
}
// Grill visto desde arriba: entran enfrentados hasta que se tocan las puntas, la tapa se cierra encima y, al minuto,
// se abre con los dos unidos en un círculo
const rayas=rep(14,i=>`<path d="M${84+i*32} 132 V392" stroke="#5F666A" stroke-width="7" stroke-linecap="round"/>`);
const plancha=`<rect x="28" y="92" width="528" height="340" rx="22" fill="#D5DADD" stroke="${K}" stroke-width="8"/><rect x="52" y="116" width="480" height="292" rx="12" fill="#4A4F52" stroke="${K}" stroke-width="7"/>${rayas}`;
function grill(t,s){
  const cx=292,cy=262,e=.98,u=tramo(t,.04,.2),v=tramo(t,.22,.28)*(1-tramo(t,.38,.41)),p=.5+.5*Math.sin(s*6);
  const c=tramo(t,.4,.49)*(1-tramo(t,.81,.9)),k=lin(t,.5,.79),on=k>0&&k<1,g=mez(-.2,1,c),d=tramo(t,.4,.45),hecho=t>.65;
  const tapa=g<=0?`<rect x="28" width="528" height="340" rx="22" fill="#D5DADD" stroke="${K}" stroke-width="8"/><rect x="52" y="24" width="480" height="292" rx="12" fill="#4A4F52" stroke="${K}" stroke-width="7"/>`
    :`<rect x="28" width="528" height="340" rx="22" fill="#D5DADD" stroke="${K}" stroke-width="8"/><rect x="66" y="40" width="452" height="204" rx="16" fill="#C3CACE" stroke="${K}" stroke-width="6"/><path d="M90 66 H250" stroke="#fff" stroke-width="10" stroke-linecap="round"/><rect x="${cx-74}" y="108" width="148" height="66" rx="10" fill="#111"/>${txt(cx,155,'MÁX',42,'middle','#F2D98B')}<path d="M${cx-130} 292 H${cx+130}" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M${cx-122} 286 H${cx+60}" stroke="#5F666A" stroke-width="7" stroke-linecap="round"/><circle cx="500" cy="292" r="13" fill="${on?'#E2452A':'#7A6A62'}" stroke="${K}" stroke-width="5"/>`;
  return `${mesa}${on?`<rect x="16" y="80" width="552" height="364" rx="30" fill="#FF8A3C" opacity="${.3+.2*p}"/>`:''}${plancha}
  ${hecho?`<g transform="translate(${cx} ${cy}) scale(${e}) rotate(90)">${circulo}</g>`:[-1,1].map(m=>`<g transform="translate(${cx+m*mez(150,79*e,u)} ${cy}) rotate(${m*90}) scale(${e})">${entero}</g>`).join('')}
  ${v>0?[-1,1].map(m=>`<circle cx="${cx}" cy="${cy+m*104*e}" r="${38+p*4}" fill="none" stroke="${K}" stroke-width="13" opacity="${v}"/><circle cx="${cx}" cy="${cy+m*104*e}" r="${38+p*4}" fill="none" stroke="#fff" stroke-width="6" opacity="${v}"/>`).join(''):''}
  <g transform="translate(0 92) scale(1 ${Math.abs(g)<.02?.02:g})">${tapa}</g>
  ${on?rep(4,i=>{const w=(s*.5+i*.27)%1;return `<path d="M${112+i*120} ${84-w*30} q-12 -14 0 -28 t0 -28" fill="none" stroke="#A3956A" stroke-width="8" stroke-linecap="round" opacity="${.7*Math.sin(w*Math.PI)}"/>`}):''}
  ${d<1?`<g opacity="${1-d}">${ic('croissant',680,160,1.2,-90)}${txt(680,276,'Enfrentados',28,'middle')}${txt(680,324,'Punta con',30,'middle')}${txt(680,362,'punta',30,'middle')}</g>`:''}
  ${d>0?`<g opacity="${d}" transform="translate(680 214) scale(.88)">${reloj(0,0,k,Math.round(60*k),'seg')}</g>`:''}${sello(680,392,lin(t,.92,.97))}`;
}
// La crema de aguacate se reparte en redondo y el huevo va encima
function montar(t,s){
  const k=lin(t,.08,.56),h=lin(t,.66,.8),o=tramo(t,.02,.07)*(1-tramo(t,.57,.63)),e=1.6,[x,y]=enEspiral(k),X=300,Y=262;
  return `${mesa}${cheesegg(X,Y,e,{aguacate:k,h})}${o>0?`<g opacity="${o}" transform="translate(${X+e*x} ${Y+e*y}) rotate(-20) scale(1.7) translate(-17 25)">${IC.untador}<path transform="rotate(35)" d="M-9 -8 V-38 Q-9 -53 1 -53 Q10 -53 10 -38 V-8 Q2 -2 -9 -8Z" fill="#A9C75C"/></g>`:''}
  ${columna(ic,[['aguacate','1 tarrina',.02],['huevo','1 huevo',.6]],t,160)}${sello(704,424,lin(t,.88,.95))}`;
}
function alinar(t,s){
  const a=lin(t,.06,.34),b=lin(t,.42,.6),c=lin(t,.68,.84),[x,y]=enSalsa(a),o=tramo(t,.01,.06)*(1-tramo(t,.35,.4)),e=1.6,X=300,Y=262;
  const cae=(k,n,f)=>k<=0||k>=1?'':rep(n,i=>{const v=(s*1.4+i*.137)%1;return f(X+((i*i*13+i*67)%290)-145,mez(10,Y-90+(i*53)%180,v),v*220+i*40)});
  return `${mesa}${cheesegg(X,Y,e,{aguacate:1,h:1,s:a,tajin:b,sesamo:c})}${o>0?`<g opacity="${o}" transform="translate(${X+e*1.1*x} ${Y+e*1.1*y-4}) rotate(18) scale(1.1)">${biberonSalsa}</g>`:''}
  ${cae(b,60,(p,q,r)=>`<circle cx="${p}" cy="${q}" r="2.6" fill="${TAJIN[Math.round(r)%4]}"/>`)}${cae(c,24,(p,q,r)=>`<ellipse transform="translate(${p} ${q}) rotate(${r})" rx="7" ry="4" fill="#111"/>`)}
  ${columna(ic,[['salsa','Bombay',.02],['tajin','Tajín',.4],['sesamo','Sésamo',.66]],t)}${sello(704,448,lin(t,.91,.97))}`;
}
const emplatar=t=>{const p=tramo(t,.12,.62);return `${mesa}${plato(290,258)}${cheesegg(mez(-300,290,p),258,1.32,{aguacate:1,h:1,s:1,tajin:1,sesamo:1})}${ic('plato',674,190,1.4)}${txt(674,306,'Plato negro',30,'middle')}${sello(674,404,lin(t,.8,.9))}`};

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:4,quieto:.96,a:'Se calienta el grill al máximo y un cuchillo de sierra abre los dos croissants por la mitad.'},
 queso:{f:ponerQueso,seg:6,quieto:.98,a:'Las lonchas cuadradas de queso se cortan por la mitad y en cada croissant van dos medias lonchas, que tapan toda la miga.'},
 grill:{f:grill,seg:10,quieto:.34,a:'Los dos croissants se ponen enfrentados en el grill, con las puntas tocándose. La tapa se cierra encima 1 minuto y, al abrirla, el queso se ha fundido y están unidos en un círculo.'},
 huevo:{f:hacerHuevo,seg:9,quieto:.99,a:'Se casca un huevo en un recipiente de plástico, se le echa una pizca de sal, se tapa y pasa 30 segundos en el microondas a potencia 100 %.'},
 montar:{f:montar,seg:6,quieto:.98,a:'La crema de aguacate se reparte en redondo sobre los dos croissants unidos y el huevo va encima.'},
 alinar:{f:alinar,seg:8,quieto:.99,a:'Cae la salsa Bombay sobre el huevo, después el tajín y el sésamo negro.'},
 emplatar:{f:emplatar,seg:3.5,quieto:.97,a:'El Cheesegg se coloca en un plato negro redondo, sin nada más.'}
};
