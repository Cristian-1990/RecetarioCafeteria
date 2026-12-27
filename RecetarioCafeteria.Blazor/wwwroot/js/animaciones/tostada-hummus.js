import { lin, tramo, mez, K, st, pieza, txt, sello } from './comun.js';
import { TARTA } from './bizcocho.js';
import { TOSTADA, miga, frasco, polvo, hilo, enOnda, conSalYLima, lluvia, columna, mesa, pareja, tostar, untarCon } from './tostada.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const PIMENTON=['#B3261A','#D8432A','#8C1A12','#E8643C'], ORO=[['#B98516',5],['#F2C230',3]];
const hoja=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M0 -28 C8 -26 11 -17 6 -12 C16 -13 18 -3 8 -1 C17 3 14 13 4 11 L2 26 H-2 L-4 11 C-14 13 -17 3 -8 -1 C-18 -3 -16 -13 -6 -12 C-11 -17 -8 -26 0 -28Z" fill="#4E9A3B" stroke="#1C4517" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 -20 V20" stroke="#A6D487" stroke-width="2.5" stroke-linecap="round"/></g>`;
const arandano=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><circle r="15" fill="#46589E" stroke="${K}" stroke-width="4"/><path d="M0 -7 L2 -2 L7 -2 L3 1.5 L5 7 L0 3.5 L-5 7 L-3 1.5 L-7 -2 L-2 -2Z" fill="#1E2852"/><path d="M-10 -4 Q-8 -10 -3 -11" fill="none" stroke="#A9B6E6" stroke-width="3" stroke-linecap="round"/></g>`;
const IC={
 pan:TOSTADA.pan,
 hummus:`<path d="M-52 -4 H52 C50 32 28 46 0 46 C-28 46 -50 32 -52 -4Z" fill="#fff" ${st}/><ellipse cy="-6" rx="52" ry="20" fill="#E6CB94" ${st}/><path d="M-32 -6 Q-28 -17 0 -17 Q30 -17 30 -6 Q28 3 4 3 Q-14 3 -14 -4 Q-12 -10 2 -10" fill="none" stroke="#B28C4C" stroke-width="4" stroke-linecap="round"/>`,
 arandanos:arandano(-22,-14,0,1.45)+arandano(22,-12,40,1.45)+arandano(0,22,80,1.45),
 feta:`<path d="M-46 2 L-10 -22 L50 -6 L14 20Z" fill="#fff" ${st}/><path d="M-46 2 L14 20 V52 L-46 32Z" fill="#F7F3E8" ${st}/><path d="M50 -6 L14 20 V52 L50 24Z" fill="#E6DFCC" ${st}/><path d="M-30 18h.1M-12 32h.1M0 24h.1" ${st} stroke="#C9C0A8" stroke-width="6"/>`+miga(-34,-34,10)+miga(4,-44,40,.8)+miga(34,-34,5,.9),
 rucula:hoja(-26,4,-28,1.35)+hoja(27,4,28,1.35)+hoja(0,-6,0,1.6),
 pimenton:frasco('pimentón',PIMENTON[1],11.5),
 aceite:TARTA.aceite,
 sal:TOSTADA.sal,
 lima:TOSTADA.lima,
 tostador:TOSTADA.tostador,
 untador:TOSTADA.untador,
 plato:TOSTADA.plato
};
const ic=pieza(IC);

/* ================= Los pasos ================= */
// Arándanos (n, de 0 a 5) en una tostada
const FILA=[[-86,2],[-44,-14],[-2,12],[42,-13],[84,6]];
const arandanos=n=>FILA.map(([x,y],i)=>{const u=Math.min(1,Math.max(0,n-i));return u>0?arandano(x,y,i*50,mez(2,1,u*u)):''}).join('');
// Hojas de rúcula, encima del queso y en los huecos para que se vean los arándanos. h va de 0 a 1
const HUECOS=[[-107,4,-70],[-66,24,60],[-68,-26,-50],[-22,-28,70],[-26,27,-60],[21,-27,-75],[24,29,75],[62,24,-55],[64,-27,50],[104,-12,20]];
const rucula=h=>HUECOS.map(([x,y,r],i)=>{const u=Math.min(1,Math.max(0,h*10-i));return u>0?hoja(x,y,r,mez(1.7,.78,u)):''}).join('');
// p: pimentón, g: hilo de aceite, v: cuánto se ve ese hilo
const con=(n,f,h,p=0,g=0,v=1)=>({tono:'hummus',crema:1,capas:arandanos(n),feta:f,remate:rucula(h)+polvo(p,PIMENTON)+(g>0&&v>0?`<g opacity="${v}">${hilo(3,g,ORO)}</g>`:'')});
const untar=untarCon('hummus',()=>ic('hummus',704,180,1.4)+txt(704,306,'Hummus',36,'middle'));
function cubrir(t,s){
  const n=lin(t,.05,.31)*10,f=lin(t,.37,.6),h=lin(t,.66,.88);
  return `${mesa}${pareja(con(Math.min(5,n),lin(f,0,.5),lin(h,0,.5)),con(Math.max(0,n-5),lin(f,.5,1),lin(h,.5,1)))}${lluvia(f,s,7,(x,y,r)=>miga(x,y,r,.8))}
  ${columna(ic,[['arandanos','5 + 5',.02],['feta','Feta',.34],['rucula','Rúcula',.63]],t)}${sello(704,448,lin(t,.91,.97))}`;
}
// Primero cae el pimentón y después un hilo fino de aceite, que se empapa y deja de verse
function alinar(t,s){
  const p=lin(t,.05,.4),a=lin(t,.48,.65),b=lin(t,.67,.84),una=t<.66,k=una?a:b,[x,y]=enOnda(3,k),X=343+1.24*x,Y=(una?182:352)+1.24*y,o=tramo(t,.45,.5)*(1-tramo(t,.84,.88));
  return `${mesa}${pareja(con(5,1,1,lin(p,0,.5),a,1-tramo(t,.7,.8)),con(5,1,1,lin(p,.5,1),b,1-tramo(t,.86,.94)))}${lluvia(p,s,110,(x,y,r)=>`<circle cx="${x}" cy="${y}" r="2.2" fill="${PIMENTON[Math.round(r)%4]}"/>`)}
  ${o>0?`<g opacity="${o}"><path d="M${X} ${Y} V${Y-60}" stroke="#F2C230" stroke-width="4" stroke-linecap="round"/><g transform="translate(${X+46} ${Y-78}) rotate(-110) scale(.9)">${IC.aceite}</g></g>`:''}
  ${ic('pimenton',714,104,1.05)}${txt(708,200,'Pimentón',28,'middle')}${ic('aceite',714,272,1,0,mez(.28,1,tramo(t,.44,.5)))}${txt(714,362,'Aceite',34,'middle',K,mez(.28,1,tramo(t,.44,.5)))}${sello(714,430,lin(t,.94,.98))}`;
}
const LISTA=con(5,1,1,1);
const emplatar=(t,s)=>conSalYLima(LISTA,tramo(t,.06,.26),tramo(t,.22,.42),tramo(t,.46,.6),tramo(t,.64,.78),lin(t,.86,.93));

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 tostar:{f:tostar,seg:4,quieto:.95,a:'Dos rebanadas se tuestan en el tostador, con el calor por arriba, hasta que están doradas.'},
 untar:{f:untar,seg:4.5,quieto:.96,a:'Un cuchillo de punta redonda extiende el hummus en las dos tostadas.'},
 cubrir:{f:cubrir,seg:8,quieto:.99,a:'Caen cinco arándanos en cada tostada, después migas de queso feta y, por encima, hojas de rúcula.'},
 alinar:{f:alinar,seg:6,quieto:.99,a:'Cae pimentón sobre las dos tostadas y después un hilo fino de aceite, que se empapa y deja de verse.'},
 emplatar:{f:emplatar,seg:4,quieto:.97,a:'Las dos tostadas se colocan en un plato negro redondo, con un tarro pequeño de sal del Himalaya y un trozo de lima al lado.'}
};
