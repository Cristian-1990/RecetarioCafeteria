import { lin, tramo, mez, rep, K, st, pieza, txt, sello } from './comun.js';
import { PIEZAS } from './reposteria.js';
import { TOSTADA, tosta, polvo, hilo, enOnda, lluvia, columna, mesa, pareja, plato, tostar, untarCon } from './tostada.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const AMAPOLA=['#2C3350','#47507A','#1B1F33'], LECHE=[['#B79A62',7.5],['#FFF9E8',5]];
const platano=(x,y,r=0,e=1,o=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})" opacity="${o}"><circle r="26" fill="#F3D163" stroke="${K}" stroke-width="4.5"/><circle r="20" fill="#FDF0BE"/>${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M0 -3 V-11" stroke="#C79A3C" stroke-width="3.5" stroke-linecap="round"/><path transform="rotate(${a+60})" d="M0 -8h.1" stroke="#7A5320" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`;
const IC={
 pan:TOSTADA.pan,
 cacahuete:`<path d="M-34 -30 H34 Q42 -22 42 -12 V42 Q42 54 30 54 H-30 Q-42 54 -42 42 V-12 Q-42 -22 -34 -30Z" fill="#C4823C" ${st}/><path d="M-38 -50 H38 V-30 H-38Z" fill="#4E8F2F" ${st}/><path d="M-42 -8 H42 V38 H-42Z" fill="#FFF6DC" ${st}/><path d="M-26 15 C-26 2 -10 0 -3 8 C1 12 5 11 9 8 C18 1 28 6 27 16 C26 28 11 30 4 23 C0 20 -4 21 -8 24 C-16 30 -26 26 -26 15Z" fill="#E0AC68" stroke="${K}" stroke-width="4"/><path d="M-17 14h.1M-10 18h.1M14 14h.1M19 19h.1" stroke="#8A5520" stroke-width="4" stroke-linecap="round"/>`,
 platano:`<path d="M-50 -36 L-38 -44 Q-22 6 42 2 Q54 4 48 18 Q20 42 -14 26 Q-44 10 -50 -36Z" fill="#F7D23E" ${st}/><path d="M-40 -26 Q-24 14 30 14" fill="none" stroke="#C9A01E" stroke-width="4" stroke-linecap="round"/><path d="M-52 -36 L-38 -46" ${st} stroke-width="9"/>${platano(24,-26,0,.85)}`,
 condensada:PIEZAS.condensada,
 amapola:TOSTADA.sesamo.replace(/fill="#111"/g,`fill="${AMAPOLA[0]}"`).replace(/fill="#666"/g,'fill="#8791C2"'),
 tostador:TOSTADA.tostador,
 cuchillo:`<g transform="rotate(-35)"><path d="M-58 -10 H16 V12 H-30 Q-50 8 -58 -10Z" fill="#E5DFD7" ${st}/><path d="M16 -11 H54 Q60 0 54 13 H16Z" fill="#111" ${st}/></g>`,
 untador:TOSTADA.untador,
 plato:TOSTADA.plato
};
const ic=pieza(IC);

/* ================= Los pasos ================= */
function cortar(t,s){
  const n=lin(t,.08,.82)*10,k=Math.floor(n+.001),an=n>0&&n<10,L=mez(120,0,n/10),dy=an?-Math.abs(Math.sin(n*Math.PI))*34:-44;
  return `${mesa}${rep(Math.min(10,k),i=>platano(82+(i%5)*70,196+(i>4?142:0),i*50,1.15))}
  ${n<10?`<path d="M476 230 H${476+L} Q${476+L+52} 268 ${476+L} 306 H476Z" fill="#FDF0BE" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M486 252 H${476+L*.9} M486 284 H${476+L*.8}" stroke="#E3C878" stroke-width="5" stroke-linecap="round"/>`:''}
  <g transform="translate(470 ${190+dy})"><path d="M-7 -90 H9 V96 Q-3 78 -7 40Z" fill="#E5DFD7" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-11 -166 Q0 -174 13 -166 V-88 H-11Z" fill="#111" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>
  ${txt(222,280,'5 + 5',34,'middle',K,k>=10?1:0)}${ic('platano',714,186,1.1)}${txt(714,300,'Rodajas',32,'middle')}${sello(714,392,lin(t,.88,.95))}`;
}
const FILA=[[-86,3],[-43,-9],[0,8],[43,-9],[86,1]];
const rodajas=n=>FILA.map(([x,y],i)=>{const u=Math.min(1,Math.max(0,n-i));return u>0?platano(x,y,i*40,mez(2.1,.92,u*u),Math.min(1,u*2)):''}).join('');
const con=(n,l,a)=>({tono:'cacahuete',crema:1,capas:rodajas(n),remate:hilo(5,l,LECHE)+polvo(a,AMAPOLA,1.9,120)});
const untar=untarCon('cacahuete',()=>ic('cacahuete',714,170,1.4)+txt(714,300,'Crema de',28,'middle')+txt(714,338,'cacahuete',28,'middle'));
// Las rodajas, la leche condensada en hilo fino y las semillas de amapola
function cubrir(t,s){
  const n=lin(t,.05,.34)*10,a=lin(t,.42,.54),b=lin(t,.55,.67),m=lin(t,.73,.9),una=t<.545,[x,y]=enOnda(5,una?a:b),X=343+1.24*x,Y=(una?182:352)+1.24*y,o=tramo(t,.38,.42)*(1-tramo(t,.67,.71));
  return `${mesa}${pareja(con(Math.min(5,n),a,lin(m,0,.5)),con(Math.max(0,n-5),b,lin(m,.5,1)))}
  ${o>0?`<g opacity="${o}"><path d="M${X} ${Y} V${Y-60}" stroke="#B79A62" stroke-width="9" stroke-linecap="round"/><path d="M${X} ${Y} V${Y-60}" stroke="#FFF9E8" stroke-width="5" stroke-linecap="round"/><g transform="translate(${X+36} ${Y-73}) rotate(-110) scale(.9)">${IC.condensada}</g></g>`:''}
  ${lluvia(m,s,50,(x,y,r)=>`<circle cx="${x}" cy="${y}" r="3" fill="${AMAPOLA[Math.round(r)%3]}"/>`)}
  ${columna(ic,[['platano','Plátano',.02],['condensada','Leche cond.',.38,24],['amapola','Amapola',.7]],t)}${sello(704,448,lin(t,.92,.98))}`;
}
export const LISTA=con(5,1,1);
const emplatar=(t,s)=>{const a=tramo(t,.08,.36),b=tramo(t,.32,.6);
  return `${mesa}${plato(300,258)}${tosta(mez(-260,300,a),182,1.28,mez(-30,-5,a),'pa',LISTA)}${tosta(mez(-260,300,b),334,1.28,mez(30,-5,b),'pb',LISTA)}${sello(676,258,lin(t,.74,.84))}`};

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 cortar:{f:cortar,seg:4.5,quieto:.97,a:'Un cuchillo corta un plátano pelado en rodajas.'},
 tostar:{f:tostar,seg:4,quieto:.95,a:'Dos rebanadas se tuestan en el tostador, con el calor por arriba, hasta que están doradas.'},
 untar:{f:untar,seg:4.5,quieto:.96,a:'Un cuchillo de punta redonda extiende la crema de cacahuete en las dos tostadas.'},
 cubrir:{f:cubrir,seg:9,quieto:.99,a:'Caen las rodajas de plátano sobre cada tostada, después un hilo fino de leche condensada y, por encima, semillas de amapola.'},
 emplatar:{f:emplatar,seg:3.5,quieto:.95,a:'Las dos tostadas se colocan en un plato negro redondo.'}
};
