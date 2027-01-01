import { lin, tramo } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { UTENSILIOS, TARRINAS, X, E, ONDAS_PESTO, TAJIN, altura, tabla, listo, columna, enOnda, biberonPesto, grano, semilla, pareja, lluvia, conSalYLima, abrir, tostar, untar } from './tostada-pintada.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 pan:T.pan,
 aguacate:TARRINAS,
 pesto:T.pesto,
 tajin:T.tajin,
 sesamo:T.sesamo,
 sal:A.salHimalaya,
 lima:A.lima,
 tostador:UTENSILIOS.tostador,
 untador:UTENSILIOS.untador,
 plato:UTENSILIOS.plato
};
export const LISTA={crema:1,pesto:1,tajin:1,sesamo:1};

/* ================= Los pasos ================= */
// El biberón recorre cada tostada de lado a lado y deja el zigzag
function pesto(t){
  const a=lin(t,.08,.42),b=lin(t,.5,.84),una=t<.46,op=tramo(t,.02,.07)*(1-tramo(t,.85,.9)),[x,y]=enOnda(ONDAS_PESTO,una?a:b,36);
  return `${tabla}${pareja({crema:1,pesto:a},{crema:1,pesto:b})}<g opacity="${op}" transform="translate(${X+E*x} ${altura(una)+E*y}) rotate(24) scale(.95)">${biberonPesto}</g>
  ${columna(IC,[['pesto','En zigzag']],t)}${listo(lin(t,.9,.96))}`;
}
// En la misma escena: primero se unta el aguacate y después va el pesto
const untarConPesto=(t,s)=>t<.5?untar(t*1.75,s):pesto(t*2-1);
// Primero el tajín y después el sésamo, por encima de las dos
function espolvorear(t,s){
  const a=lin(t,.06,.42),b=lin(t,.5,.86),antes={crema:1,pesto:1};
  return `${tabla}${pareja({...antes,tajin:lin(a,0,.5),sesamo:lin(b,0,.5)},{...antes,tajin:lin(a,.5,1),sesamo:lin(b,.5,1)})}
  ${lluvia(a,s,90,grano(TAJIN))}${lluvia(b,s,26,semilla)}${columna(IC,[['tajin','Tajín',.01],['sesamo','Sésamo',.45]],t)}${listo(lin(t,.9,.96))}`;
}
const emplatar=t=>conSalYLima(LISTA,tramo(t,.06,.26),tramo(t,.22,.42),tramo(t,.46,.6),tramo(t,.64,.78),lin(t,.86,.93));

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:3.5,quieto:.95,a:'Se abren las tapas de tres tarrinas redondas de crema de aguacate.'},
 tostar:{f:tostar,seg:4,quieto:.95,a:'Dos rebanadas se tuestan en el tostador, con el calor por arriba, hasta que están doradas.'},
 untar:{f:untarConPesto,seg:8.5,quieto:.99,a:'Un cuchillo de punta redonda extiende la crema de aguacate en las dos tostadas. Después, un biberón de cocina deja pesto rosso en zigzag por encima.'},
 espolvorear:{f:espolvorear,seg:4,quieto:.98,a:'Cae tajín sobre las dos tostadas y después sésamo negro.'},
 emplatar:{f:emplatar,seg:4,quieto:.97,a:'Las dos tostadas se colocan en un plato negro redondo, con un tarro pequeño de sal del Himalaya y un trozo de lima al lado.'}
};
