import { lin, tramo, mez, rep } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { UTENSILIOS, TARRINAS, o, tabla, etiqueta, listo, columna, cuchilloDePie, rodaja, miga, semilla, pareja, lluvia, conSalYLima, abrir, tostar, untar } from './tostada-pintada.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 pan:T.pan,
 aguacate:TARRINAS,
 cherry:T.cherry,
 feta:T.feta,
 sesamo:T.sesamo,
 sal:A.salHimalaya,
 lima:A.lima,
 cuchillo:UTENSILIOS.cuchillo,
 tostador:UTENSILIOS.tostador,
 untador:UTENSILIOS.untador,
 plato:UTENSILIOS.plato
};

/* ================= Los pasos ================= */
function cortar(t){
  const n=lin(t,.08,.82)*8,k=Math.floor(n+.001),an=n>0&&n<8,dy=an?-Math.abs(Math.sin(n*Math.PI))*34:-30;
  return `${tabla}${rep(Math.min(8,k),i=>rodaja(132+(i%4)*84,186+(i>3?150:0),i*50,1.45))}
  ${n<8?`<ellipse cx="506" cy="316" rx="40" ry="10" fill="#2A1206" opacity=".35"/><g transform="translate(494 268)"><path d="M0 -42A42 42 0 0 1 0 42L${-mez(34,-20,(n%4)/4)} 28V-28Z" fill="#D22A1B" ${o('#5C0F0B',5)}/><path d="M4 -30Q24 -24 28 -6" fill="none" ${o('#fff',6)} opacity=".7"/><path d="M36 -8L52 -18M38 2H58M36 10L52 20" ${o('#2F6A20',10)}/><path d="M36 -8L52 -18M38 2H58M36 10L52 20" ${o('#6FAF33',5)}/></g>`:''}
  ${cuchilloDePie(mez(478,452,(n%4)/4),200+dy)}${k>=8?etiqueta(258,262,'4 + 4'):''}${columna(IC,[['cherry',k+' de 8']],t)}${listo(lin(t,.88,.95))}`;
}
// En la misma escena: las rodajas de tomate, el queso feta y, por encima, el sésamo negro
function cubrir(t,s){
  const n=lin(t,.05,.4)*8,f=lin(t,.46,.66),e=lin(t,.71,.88);
  const uno={crema:1,tomate:Math.min(4,n),feta:lin(f,0,.5),sesamo:lin(e,0,.5)},otro={crema:1,tomate:Math.max(0,n-4),feta:lin(f,.5,1),sesamo:lin(e,.5,1)};
  return `${tabla}${pareja(uno,otro)}${lluvia(f,s,7,(x,y,r)=>miga(x,y,r,1.3))}${lluvia(e,s,24,semilla)}
  ${columna(IC,[['cherry','4 + 4',.02],['feta','Feta',.42],['sesamo','Sésamo',.67]],t)}${listo(lin(t,.91,.97))}`;
}
export const LISTA={crema:1,tomate:4,feta:1,sesamo:1};
const emplatar=t=>conSalYLima(LISTA,tramo(t,.06,.26),tramo(t,.22,.42),tramo(t,.46,.6),tramo(t,.64,.78),lin(t,.86,.93));

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:3.5,quieto:.95,a:'Se abren las tapas de tres tarrinas redondas de crema de aguacate.'},
 cortar:{f:cortar,seg:4.5,quieto:.96,a:'Un cuchillo corta tomates cherry en ocho rodajas.'},
 tostar:{f:tostar,seg:4,quieto:.95,a:'Dos rebanadas se tuestan en el tostador, con el calor por arriba, hasta que están doradas.'},
 untar:{f:untar,seg:4.5,quieto:.96,a:'Un cuchillo de punta redonda extiende la crema de aguacate en las dos tostadas.'},
 cubrir:{f:cubrir,seg:9,quieto:.99,a:'Caen cuatro rodajas de tomate cherry sobre cada tostada, después migas de queso feta y, por encima, sésamo negro.'},
 emplatar:{f:emplatar,seg:4,quieto:.97,a:'Las dos tostadas se colocan en un plato negro redondo, con un tarro pequeño de sal del Himalaya y un tercio de lima al lado.'}
};
