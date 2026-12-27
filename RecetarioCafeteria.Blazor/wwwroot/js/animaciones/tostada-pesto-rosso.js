import { lin, tramo, mez, rep, K, st, pieza, txt, sello } from './comun.js';
import { TOSTADA, ZIGZAG, TAJIN, conSalYLima, frasco, lluvia, mesa, pareja, plato, abrir, tostar, untar } from './tostada.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
// Biberón de cocina. (0,0) es la punta de la boquilla
const biberon=`<path d="M-5 0 L-15 -48 H15 L5 0Z" fill="#fff" ${st}/><path d="M-36 -64 H36 V-172 Q36 -186 22 -186 H-22 Q-36 -186 -36 -172Z" fill="#D9662B" ${st}/>${rep(34,i=>`<circle cx="${-28+(i*23)%56}" cy="${-174+(i*37)%102}" r="${3.5+i%3}" fill="${['#3F8A34','#FFF0C2','#8E1F16','#F2B33D','#5FAE45'][i%5]}"/>`)}<path d="M-40 -66 H40 V-48 H-40Z" fill="#fff" ${st}/><path d="M-22 -164 V-92" stroke="#fff" opacity=".55" stroke-width="7" stroke-linecap="round"/>`;
const IC={
 pan:TOSTADA.pan,
 aguacate:TOSTADA.aguacate,
 pesto:`<g transform="translate(0 56) scale(.6)">${biberon}</g>`,
 tajin:frasco('tajín',TAJIN[1]),
 sesamo:TOSTADA.sesamo,
 sal:TOSTADA.sal,
 lima:TOSTADA.lima,
 tostador:TOSTADA.tostador,
 untador:TOSTADA.untador,
 plato:TOSTADA.plato
};
const ic=pieza(IC);
const LISTA={crema:1,pesto:1,tajin:1,sesamo:1};

/* ================= Los pasos ================= */
// El biberón recorre cada tostada de lado a lado y deja el zigzag
function pesto(t,s){
  const a=lin(t,.08,.42),b=lin(t,.5,.84),una=t<.46,k=una?a:b,o=tramo(t,.02,.07)*(1-tramo(t,.85,.9)),f=Math.min(15.999,k*16),i=Math.floor(f),u=f-i;
  const x=343+1.24*mez(ZIGZAG[i][0],ZIGZAG[i+1][0],u),y=(una?182:352)+1.24*mez(ZIGZAG[i][1],ZIGZAG[i+1][1],u);
  return `${mesa}${pareja({crema:1,pesto:a},{crema:1,pesto:b})}<g opacity="${o}" transform="translate(${x} ${y}) rotate(24) scale(.95)">${biberon}</g>
  ${ic('pesto',714,150,1.5)}${txt(714,286,'Pesto',42,'middle')}${txt(714,328,'en zigzag',28,'middle')}${sello(714,404,lin(t,.9,.96))}`;
}
// En la misma escena: primero se unta el aguacate y después va el pesto
const untarConPesto=(t,s)=>t<.5?untar(t*1.75,s):pesto(t*2-1,s);
// Primero el tajín y después el sésamo, por encima de las dos
function espolvorear(t,s){
  const a=lin(t,.06,.42),b=lin(t,.5,.86);
  const A={crema:1,pesto:1};
  return `${mesa}${pareja({...A,tajin:lin(a,0,.5),sesamo:lin(b,0,.5)},{...A,tajin:lin(a,.5,1),sesamo:lin(b,.5,1)})}
  ${lluvia(a,s,120,(x,y,r)=>`<circle cx="${x}" cy="${y}" r="2.2" fill="${TAJIN[Math.round(r)%4]}"/>`)}${lluvia(b,s,26,(x,y,r)=>`<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="7" ry="4" fill="#111"/>`)}
  ${ic('tajin',714,104,1.05)}${txt(714,200,'Tajín',36,'middle')}${ic('sesamo',714,272,1,0,mez(.28,1,tramo(t,.44,.5)))}${txt(714,356,'Sésamo',34,'middle',K,mez(.28,1,tramo(t,.44,.5)))}${sello(714,424,lin(t,.9,.96))}`;
}
const emplatar=(t,s)=>conSalYLima(LISTA,tramo(t,.06,.26),tramo(t,.22,.42),tramo(t,.46,.6),tramo(t,.64,.78),lin(t,.86,.93));

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:3.5,quieto:.95,a:'Se abren las tapas de tres tarrinas redondas de crema de aguacate.'},
 tostar:{f:tostar,seg:4,quieto:.95,a:'Dos rebanadas se tuestan en el tostador, con el calor por arriba, hasta que están doradas.'},
 untar:{f:untarConPesto,seg:8.5,quieto:.99,a:'Un cuchillo de punta redonda extiende la crema de aguacate en las dos tostadas. Después, un biberón de cocina deja pesto rosso en zigzag por encima.'},
 espolvorear:{f:espolvorear,seg:4,quieto:.98,a:'Cae tajín sobre las dos tostadas y después sésamo negro.'},
 emplatar:{f:emplatar,seg:4,quieto:.97,a:'Las dos tostadas se colocan en un plato negro redondo, con un tarro pequeño de sal del Himalaya y un trozo de lima al lado.'}
};
