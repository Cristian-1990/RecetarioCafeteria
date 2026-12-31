import { lin, tramo, mez, rep } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { UTENSILIOS, X, E, AMAPOLA, o, altura, tabla, etiqueta, listo, columna, cuchilloDePie, deUnoEnUno, platano, polvo, hilo, enOnda, enVuelo, grano, pareja, lluvia, sinNada, tostar, untarCon } from './tostada-pintada.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 pan:T.pan,
 cacahuete:T.cacahuete,
 platano:T.platano,
 condensada:T.condensada,
 amapola:T.amapola,
 tostador:UTENSILIOS.tostador,
 cuchillo:UTENSILIOS.cuchillo,
 untador:UTENSILIOS.untador,
 plato:UTENSILIOS.plato
};

/* ================= Los pasos ================= */
function cortar(t){
  const n=lin(t,.08,.82)*10,k=Math.floor(n+.001),an=n>0&&n<10,L=mez(96,0,n/10),dy=an?-Math.abs(Math.sin(n*Math.PI))*34:-30;
  return `${tabla}${rep(Math.min(10,k),i=>platano(114+(i%5)*72,186+(i>4?150:0),i*50,1.35))}
  ${n<10?`<ellipse cx="${500+L/2}" cy="314" rx="${L/2+24}" ry="10" fill="#2A1206" opacity=".35"/><path d="M476 230H${476+L}Q${476+L+44} 268 ${476+L} 306H476Z" fill="#FFF3C4" ${o('#7A5210',5)}/><path d="M486 252H${476+L*.9}M486 286H${476+L*.8}" ${o('#E0BE6A',5)}/><path d="M486 240H${476+L*.7}" ${o('#fff',5)}/>`:''}
  ${cuchilloDePie(470,200+dy)}${k>=10?etiqueta(258,262,'5 + 5'):''}${columna(IC,[['platano','En rodajas']],t)}${listo(lin(t,.88,.95))}`;
}
const RODAJAS=[[-84,0,0],[-42,6,40],[0,-4,80],[42,6,20],[84,-2,60]], ONDAS=4.5;
const con=(n,l,a)=>({tono:'cacahuete',crema:1,capas:deUnoEnUno(RODAJAS,n,([x,y,r],u)=>platano(x,y,r,mez(2.1,1,u*u),Math.min(1,u*2))),remate:hilo(ONDAS,l,'#B08A48','#FFFAE8',5,30)+polvo(a,AMAPOLA,3.9)});
const untar=untarCon('cacahuete',()=>columna(IC,[['cacahuete','Cacahuete']],1));
// Las rodajas, la leche condensada en hilo fino y las semillas de amapola
function cubrir(t,s){
  const n=lin(t,.05,.34)*10,a=lin(t,.42,.54),b=lin(t,.55,.67),m=lin(t,.73,.9),una=t<.545,[u,v]=enOnda(ONDAS,una?a:b,30),x=X+E*u,y=altura(una)+E*v,op=tramo(t,.38,.42)*(1-tramo(t,.67,.71));
  return `${tabla}${pareja(con(Math.min(5,n),a,lin(m,0,.5)),con(Math.max(0,n-5),b,lin(m,.5,1)))}
  ${op>0?`<g opacity="${op}"><path d="M${x} ${y}V${y-50}" stroke="#B08A48" stroke-width="10" stroke-linecap="round"/><path d="M${x} ${y}V${y-50}" stroke="#FFFAE8" stroke-width="6" stroke-linecap="round"/><g transform="translate(${x+44} ${y-86}) rotate(-105)">${enVuelo(T.condensada)}</g></g>`:''}
  ${lluvia(m,s,50,grano(AMAPOLA))}${columna(IC,[['platano','Plátano',.02],['condensada','Condensada',.38],['amapola','Amapola',.7]],t)}${listo(lin(t,.92,.98))}`;
}
export const LISTA=con(5,1,1);
const emplatar=t=>sinNada(LISTA,tramo(t,.08,.36),tramo(t,.32,.6),lin(t,.74,.84));

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 cortar:{f:cortar,seg:4.5,quieto:.97,a:'Un cuchillo corta un plátano pelado en rodajas.'},
 tostar:{f:tostar,seg:4,quieto:.95,a:'Dos rebanadas se tuestan en el tostador, con el calor por arriba, hasta que están doradas.'},
 untar:{f:untar,seg:4.5,quieto:.96,a:'Un cuchillo de punta redonda extiende la crema de cacahuete en las dos tostadas.'},
 cubrir:{f:cubrir,seg:9,quieto:.99,a:'Caen las rodajas de plátano sobre cada tostada, después un hilo fino de leche condensada y, por encima, semillas de amapola.'},
 emplatar:{f:emplatar,seg:3.5,quieto:.95,a:'Las dos tostadas se colocan en un plato negro redondo.'}
};
