import { lin, tramo, mez } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { UTENSILIOS, X, E, PIMENTON, altura, tabla, listo, columna, deUnoEnUno, arandano, hoja, miga, polvo, hilo, enOnda, enVuelo, grano, pareja, lluvia, conSalYLima, tostar, untarCon } from './tostada-pintada.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 pan:T.pan,
 hummus:T.hummus,
 arandanos:T.arandanos,
 feta:T.feta,
 rucula:T.rucula,
 pimenton:T.pimenton,
 aceite:T.aceite,
 sal:A.salHimalaya,
 lima:A.lima,
 tostador:UTENSILIOS.tostador,
 untador:UTENSILIOS.untador,
 plato:UTENSILIOS.plato
};

/* ================= Los pasos ================= */
// Arándanos (n, de 0 a 5) en una tostada
const ARANDANOS=[[-62,14,0],[-34,-18,30],[8,8,60],[50,-8,20],[94,0,45]];
// Hojas de rúcula, encima del queso y en los huecos para que se vean los arándanos. h va de 0 a 1
const RUCULA=[[-84,-14,-70,.46],[74,24,70,.46],[24,-28,-95,.46],[-30,26,80,.46],[-8,-34,65,.34],[54,12,-120,.34]];
// p: pimentón, g: hilo de aceite, v: cuánto se ve ese hilo
const con=(n,f,h,p=0,g=0,v=1)=>({tono:'hummus',crema:1,feta:f,capas:deUnoEnUno(ARANDANOS,n,([x,y,r],u)=>arandano(x,y,r,mez(2,1,u*u))),
  remate:deUnoEnUno(RUCULA,h*RUCULA.length,([x,y,r,e],u)=>hoja(x,y,r,e*mez(2,1,u)))+polvo(p,PIMENTON)+(g>0&&v>0?`<g opacity="${v}">${hilo(3,g,'#A8780E','#F2C530',3,28)}</g>`:'')});
const untar=untarCon('hummus',()=>columna(IC,[['hummus','Hummus']],1));
function cubrir(t,s){
  const n=lin(t,.05,.31)*10,f=lin(t,.37,.6),h=lin(t,.66,.88);
  return `${tabla}${pareja(con(Math.min(5,n),lin(f,0,.5),lin(h,0,.5)),con(Math.max(0,n-5),lin(f,.5,1),lin(h,.5,1)))}${lluvia(f,s,7,(x,y,r)=>miga(x,y,r,1.3))}
  ${columna(IC,[['arandanos','5 + 5',.02],['feta','Feta',.34],['rucula','Rúcula',.63]],t)}${listo(lin(t,.91,.97))}`;
}
// Primero cae el pimentón y después un hilo fino de aceite, que se empapa y deja de verse
function alinar(t,s){
  const p=lin(t,.05,.4),a=lin(t,.48,.65),b=lin(t,.67,.84),una=t<.66,[u,v]=enOnda(3,una?a:b,28),x=X+E*u,y=altura(una)+E*v,op=tramo(t,.45,.5)*(1-tramo(t,.84,.88));
  return `${tabla}${pareja(con(5,1,1,lin(p,0,.5),a,1-tramo(t,.7,.8)),con(5,1,1,lin(p,.5,1),b,1-tramo(t,.86,.94)))}${lluvia(p,s,90,grano(PIMENTON))}
  ${op>0?`<g opacity="${op}"><path d="M${x} ${y}V${y-60}" stroke="#F2C530" stroke-width="5" stroke-linecap="round"/><g transform="translate(${x+68} ${y-82}) rotate(-110) scale(1.2)">${enVuelo(T.aceite)}</g></g>`:''}
  ${columna(IC,[['pimenton','Pimentón',.01],['aceite','Aceite',.44]],t)}${listo(lin(t,.94,.98))}`;
}
export const LISTA=con(5,1,1,1);
const emplatar=t=>conSalYLima(LISTA,tramo(t,.06,.26),tramo(t,.22,.42),tramo(t,.46,.6),tramo(t,.64,.78),lin(t,.86,.93));

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 tostar:{f:tostar,seg:4,quieto:.95,a:'Dos rebanadas se tuestan en el tostador, con el calor por arriba, hasta que están doradas.'},
 untar:{f:untar,seg:4.5,quieto:.96,a:'Un cuchillo de punta redonda extiende el hummus en las dos tostadas.'},
 cubrir:{f:cubrir,seg:8,quieto:.99,a:'Caen cinco arándanos en cada tostada, después migas de queso feta y, por encima, hojas de rúcula.'},
 alinar:{f:alinar,seg:6,quieto:.99,a:'Cae pimentón sobre las dos tostadas y después un hilo fino de aceite, que se empapa y deja de verse.'},
 emplatar:{f:emplatar,seg:4,quieto:.97,a:'Las dos tostadas se colocan en un plato negro redondo, con un tarro pequeño de sal del Himalaya y un trozo de lima al lado.'}
};
