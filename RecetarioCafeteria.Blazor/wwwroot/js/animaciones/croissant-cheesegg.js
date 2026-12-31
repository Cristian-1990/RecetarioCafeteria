import { lin, tramo, mez, rep, txt } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { DEGRADADOS, UTENSILIOS, TAJIN, D, G, o, X, tabla, apoyo, etiqueta, listo, columna, cuchilloDePie, untadorCon, tarrina, motas, semillas, platoNegro, reloj } from './tostada-pintada.js';
import { RELLENO, abrirCon } from './relleno-pintado.js';
import { dibujos as H, huevo, biberonSalsa, enSalsa, salsa, hacerHuevo } from './huevo-bombay.js';
import { CROISSANT, LUNA, MIGA, deLado, entero, mitad } from './croissant-pintado.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 croissant:CROISSANT,
 queso:T.queso,
 aguacate:DEGRADADOS+tarrina(0,-8,1.2),
 huevo:H.huevo,
 sal:H.sal,
 salsa:H.salsa,
 tajin:H.tajin,
 sesamo:T.sesamo,
 grill:DEGRADADOS+`<ellipse cx="3" cy="54" rx="56" ry="7" fill="#5A2E0C" opacity=".28"/><path d="M-50 -14V22M50 -14V22" ${o(D,13)}/><path d="M-50 -14V22M50 -14V22" ${o('#A9B2B7',7)}/><path d="M-24 -40V-54H24V-40" fill="none" ${o(D,11)}/><path d="M-24 -40V-54H24V-40" fill="none" ${o('#5A5653',5)}/><path d="M-46 -10H46V1H-46Z" fill="${G('negro')}" ${o(D,3)}/><rect x="-56" y="-42" width="112" height="33" rx="9" fill="${G('chapa')}" ${o(D,3)}/><path d="M-45 -33H12" ${o('#fff',4)}/><path d="M-38 2C-40 14 -28 15 0 15S40 14 38 2Z" fill="${G('gajoCroissant')}" ${o('#5E2A08',3)}/><path d="M-20 4Q-18 9 -20 13M0 4V13M20 4Q18 9 20 13" ${o('#8A4614',2.5)}/><path d="M-46 15H46V24H-46Z" fill="${G('negro')}" ${o(D,3)}/><rect x="-58" y="23" width="116" height="28" rx="8" fill="${G('chapa')}" ${o(D,3)}/><circle cx="-36" cy="37" r="6.500" fill="${G('negro')}" ${o(D,2)}/><circle cx="36" cy="37" r="5.500" fill="#FF5A2C" ${o(D,2)}/>`,
 sierra:RELLENO.sierra,
 recipiente:H.recipiente,
 microondas:H.microondas,
 untador:UTENSILIOS.untador,
 plato:UTENSILIOS.plato
};

/* ================= El círculo ================= */
// Los dos croissants enfrentados, punta con punta, unidos por el queso fundido. Desde arriba; radio, unos 136
const dosLunas=d=>`<g transform="translate(0 -60)">${d}</g><g transform="translate(0 60) rotate(180)">${d}</g>`;
const circulo=`<path d="M-108 -8C-112 -62 -58 -88 0 -88C62 -88 114 -58 110 4C114 60 62 90 0 88C-60 90 -114 56 -108 -8Z" fill="${G('queso')}" ${o('#8A5E12',4)}/>${dosLunas(entero)}${[-1,1].map(m=>`<path transform="scale(${m} 1)" d="M62 -8Q82 -16 98 -9T126 -9Q140 -2 134 8Q122 15 108 9T80 11Q68 15 60 6Q56 -4 62 -8Z" fill="${G('queso')}" ${o('#8A5E12',3)}/><path transform="scale(${m} 1)" d="M74 -6Q92 -11 112 -5" fill="none" ${o('#fff',3.500)} opacity=".7"/>`).join('')}`;
// Fuera del grill se ve algo de lado, como las tostadas: P es cuánto se aplasta el círculo
const P=.64, canto=dosLunas(`<path d="${LUNA}"/>`), deLadito=d=>`<g transform="scale(1 ${P})">${d}</g>`;
const base=`<ellipse cx="6" cy="24" rx="134" ry="${134*P}" fill="#1E0C04" opacity=".4"/>${[18,12,6].map(y=>`<g transform="translate(0 ${y})" fill="#96501A" ${o('#5E2A08',4)}>${deLadito(`<g transform="rotate(90)">${canto}</g>`)}</g>`).join('')}<g fill="#96501A">${[15,9,3].map(y=>`<g transform="translate(0 ${y})">${deLadito(`<g transform="rotate(90)">${canto}</g>`)}</g>`).join('')}</g>${deLadito(`<g transform="rotate(90)">${circulo}</g>`)}`;
// Crema de aguacate repartida en espiral, del centro hacia fuera; la última vuelta cierra el borde. k va de 0 a 1
const enEspiral=u=>{const a=u*Math.PI*7,r=79*Math.sqrt(Math.min(1,u*1.4));return [Math.cos(a)*r,Math.sin(a)*r*P]};
const crema=k=>{if(k<=0)return '';const d=rep(Math.ceil(k*150)+1,i=>`${i?'L':'M'}${enEspiral(Math.min(k,i/150)).map(n=>n.toFixed(1)).join(' ')}`),p=(c,w,mas='')=>`<path d="${d}" fill="none" ${o(c,w)} ${mas}/>`;
  return p('#3A5A14',42,'transform="translate(1 5)" opacity=".5"')+p('#4F7420',42)+p('#A9CB52',37)+p('#5C8428',4.500,'transform="translate(0 5)" opacity=".45"')+p('#EFF8C4',3.500,'opacity=".75"')};
// Tajín y sésamo por encima, repartidos en redondo
const enDisco=(n,r,de)=>[...Array(n)].map((_,i)=>{const q=Math.sqrt(((i+de)*.755+.1)%1)*r,a=(i+de)*2.4;return [+(Math.cos(a)*q).toFixed(1),+(Math.sin(a)*q*P).toFixed(1)]});
const POLVO=enDisco(190,92,0), GRANOS=enDisco(46,92,7);
// aguacate, h (caída del huevo), s (salsa), tajin y sesamo van de 0 a 1
export const cheesegg=(x,y,e,{aguacate=0,h=0,s=0,tajin=0,sesamo=0}={})=>`<g transform="translate(${x} ${y}) scale(${e})">${base}${crema(aguacate)}${h>0?`<g transform="translate(0 ${mez(-190,-4,h*h)}) scale(${mez(1.35,1,h)} ${mez(1.2,.86,h)})">${huevo}${salsa(s)}</g>`:''}${tajin>0?motas(POLVO,tajin,TAJIN):''}${sesamo>0?semillas(GRANOS,sesamo):''}</g>`;
export const TODO={aguacate:1,h:1,s:1,tajin:1,sesamo:1};
// En su plato, que mide 294 de ancho. p: cuánto ha llegado, de 0 a 1
export const servidoCheesegg=(p=1)=>platoNegro+cheesegg(mez(-480,0,p),-8,.76,TODO);

/* ================= Los pasos ================= */
// Se abren los dos croissants mientras se calienta el grill
const abrir=abrirCon(deLado,324,1.8,()=>`<g transform="translate(696 146) scale(1.35)">${IC.grill}</g>${etiqueta(696,252,'Al máximo')}${etiqueta(696,304,'x 2')}`);
// Media loncha: la mitad de un cuadrado de queso. Mide 48 x 96
const media=m=>`<path d="M-24 -48H24V48H-24Z" transform="translate(3 6)" fill="#2A1206" opacity=".3"/><path d="M-24 -48H24V48H-24Z" fill="${G('queso')}" ${o('#8A5E12',3.500)}/><path d="${m<0?'M-6 -22h.1M8 24h.1':'M2 -4h.1M-10 32h.1'}" ${o('#D08C14',13)}/><path d="M-15 -38V-8" ${o('#fff',4)} opacity=".7"/>`;
// El queso ya puesto: tapa toda la miga, con la forma del croissant. m: -1, la mitad izquierda; 1, la derecha
const cubre=m=>`<clipPath id="cq${m}"><rect x="${m<0?-140:0}" y="-90" width="140" height="190"/></clipPath><g clip-path="url(#cq${m})"><path transform="${MIGA}" d="${LUNA}" fill="${G('queso')}" ${o('#8A5E12',4)}/></g><path d="${m<0?'M-86 8h.1M-44 -20h.1M-100 46h.1M-20 -36h.1':'M34 -34h.1M70 -8h.1M98 30h.1M22 0h.1'}" ${o('#D08C14',12)}/><path d="${m<0?'M-98 12Q-88 -22 -58 -40':'M22 -53Q50 -48 68 -32'}" fill="none" ${o('#fff',5)} opacity=".7"/>`;
const CORTE=`<path d="M0 -65V14" ${o('#8A5E12',3.500)}/>`;
// Cada loncha cuadrada se corta por la mitad; cada mitad tapa medio croissant
function ponerQueso(t){
  const op=tramo(t,.02,.07)*(1-tramo(t,.3,.36)),k=lin(t,.08,.28),sep=tramo(t,.3,.36),XS=[196,464];
  const uno=(x,i)=>{const U=[0,1].map(j=>tramo(t,.4+i*.22+j*.11,.52+i*.22+j*.11));
    return `<g transform="translate(${x} 352) scale(.94)">${mitad('',0)}${[-1,1].map((m,j)=>{const u=U[j],v=lin(u,.7,1);
      return `${v>0?`<g opacity="${v}">${cubre(m)}</g>`:''}${v<1?`<g opacity="${1-v}" transform="translate(${mez(m*(24+sep*8),m*62,u)} ${mez(-196,-16,u)}) rotate(${m*40*u}) scale(${mez(1,1.15,u)})">${media(m)}</g>`:''}`}).join('')}${U[1]>=1?CORTE:''}</g>`};
  return `${tabla}${XS.map(uno).join('')}${op>0?XS.map(x=>`<g opacity="${op}">${cuchilloDePie(x,mez(60,158,k),.62)}</g>`).join(''):''}
  ${columna(IC,[['queso','2 medias']],t)}${etiqueta(704,392,'En cada uno')}${listo(lin(t,.9,.96))}`;
}
// Grill visto desde arriba: entran enfrentados hasta que se tocan las puntas, la tapa se cierra encima y, al minuto,
// se abre con los dos unidos en un círculo
const rayas=rep(14,i=>`M${84+i*32} 134V390`), placa=(y,alto)=>`<rect x="28" y="${y}" width="528" height="340" rx="24" fill="${G('chapa')}" ${o(D,6)}/><rect x="52" y="${y+24}" width="480" height="${alto}" rx="14" fill="${G('negroDentro')}" ${o(D,5)}/>`;
const plancha=`${placa(92,292)}<path d="${rayas}" transform="translate(4 0)" fill="none" ${o('#151110',6)}/><path d="${rayas}" fill="none" ${o('#6E6762',6)}/><path d="M44 112V150M60 104H200" fill="none" ${o('#fff',5)} opacity=".8"/>`;
function grill(t,s){
  const cx=292,cy=262,e=.98,u=tramo(t,.04,.2),v=tramo(t,.22,.28)*(1-tramo(t,.38,.41)),p=.5+.5*Math.sin(s*6);
  const c=tramo(t,.4,.49)*(1-tramo(t,.81,.9)),k=lin(t,.5,.79),on=k>0&&k<1,g=mez(-.2,1,c),d=tramo(t,.4,.45),hecho=t>.65;
  const tapa=g<=0?placa(0,292)
    :`<rect x="28" width="528" height="340" rx="24" fill="${G('chapa')}" ${o(D,6)}/><rect x="66" y="40" width="452" height="204" rx="18" fill="${G('acero')}" ${o(D,4)}/><path d="M90 64H250" ${o('#fff',8)}/><rect x="${cx-74}" y="108" width="148" height="66" rx="12" fill="#241A1A" ${o(D,4)}/>${txt(cx,155,'MÁX',42,'middle','#F6D98A')}<path d="M${cx-130} 292H${cx+130}" ${o(D,34)}/><path d="M${cx-130} 291H${cx+130}" ${o('#6B3D20',24)}/><path d="M${cx-122} 285H${cx+60}" ${o('#B07A4E',6)}/><circle cx="500" cy="292" r="13" fill="${on?'#FF5A2C':'#6E2A1C'}" ${o(D,4)}/>`;
  return `${DEGRADADOS}<rect x="34" y="106" width="528" height="340" rx="24" fill="#2A1206" opacity=".4"/>${on?`<rect x="14" y="78" width="556" height="368" rx="34" fill="#FF7A2C" opacity="${.35+.25*p}"/>`:''}${plancha}
  ${hecho?`<g transform="translate(${cx} ${cy}) scale(${e}) rotate(90)">${circulo}</g>`:[-1,1].map(m=>`<g transform="translate(${cx+m*mez(150,79*e,u)} ${cy}) rotate(${m*90}) scale(${e})">${entero}</g>`).join('')}
  ${v>0?[-1,1].map(m=>`<g opacity="${v}" transform="translate(${cx} ${cy+m*104*e})"><circle r="${38+p*4}" fill="none" ${o(D,13)}/><circle r="${38+p*4}" fill="none" ${o('#FFF9EA',6)}/></g>`).join(''):''}
  <g transform="translate(0 92) scale(1 ${Math.abs(g)<.02?.02:g})">${tapa}</g>
  ${on?rep(4,i=>{const w=(s*.5+i*.27)%1;return `<path d="M${112+i*120} ${84-w*30}q-12 -14 0 -28t0 -28" fill="none" ${o('#FFF9EA',8)} opacity="${.8*Math.sin(w*Math.PI)}"/>`}):''}
  ${d<1?`<g opacity="${1-d}"><g transform="translate(690 170) scale(.44)"><g transform="translate(-82 0) rotate(-90)">${entero}</g><g transform="translate(82 0) rotate(90)">${entero}</g></g>${etiqueta(690,286,'Punta')}${etiqueta(690,340,'con punta')}</g>`:''}
  ${d>0?`<g opacity="${d}"><g transform="translate(690 214)">${reloj(k,Math.round(60*k))}</g>${etiqueta(690,340,'1 minuto')}</g>`:''}${listo(lin(t,.92,.97))}`;
}
const Y=262, E=1.62, uno=q=>cheesegg(X,Y,E,q);
// La crema de aguacate se reparte en redondo y el huevo va encima
function montar(t){
  const k=lin(t,.08,.56),[x,y]=enEspiral(k);
  return `${tabla}${uno({aguacate:k,h:lin(t,.66,.8)})}${untadorCon('aguacate',X+E*x,Y+E*y,tramo(t,.02,.07)*(1-tramo(t,.57,.63)))}${columna(IC,[['aguacate','1 tarrina',.02],['huevo','1 huevo',.6]],t)}${listo(lin(t,.88,.95))}`;
}
function alinar(t,s){
  const a=lin(t,.06,.34),b=lin(t,.42,.6),c=lin(t,.68,.84),[x,y]=enSalsa(a),op=tramo(t,.01,.06)*(1-tramo(t,.35,.4));
  const cae=(k,n,f)=>k<=0||k>=1?'':rep(n,i=>{const v=(s*1.4+i*.137)%1;return f(X+((i*i*13+i*67)%290)-145,mez(20,Y-80+(i*53)%160,v),v*220+i*40)});
  return `${tabla}${uno({aguacate:1,h:1,s:a,tajin:b,sesamo:c})}${op>0?`<g opacity="${op}" transform="translate(${X+E*x} ${Y+E*(y*.86-4)}) rotate(18) scale(1.1)">${biberonSalsa}</g>`:''}
  ${cae(b,60,(p,q,r)=>`<circle cx="${p}" cy="${q}" r="2.8" fill="${TAJIN[Math.round(r)%3]}"/>`)}${cae(c,24,(p,q,r)=>`<ellipse transform="translate(${p} ${q}) rotate(${r})" rx="7" ry="4" fill="#1E1B22"/>`)}
  ${columna(IC,[['salsa','Bombay',.02],['tajin','Tajín',.4],['sesamo','Sésamo',.66]],t)}${listo(lin(t,.91,.97))}`;
}
const emplatar=t=>`${DEGRADADOS}<g transform="translate(310 280) scale(1.95)">${servidoCheesegg(tramo(t,.12,.62))}</g>${columna(IC,[['plato','Plato negro']],t)}${listo(lin(t,.8,.9))}`;

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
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
