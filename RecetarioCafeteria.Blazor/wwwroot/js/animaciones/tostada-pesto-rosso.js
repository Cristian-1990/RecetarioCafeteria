import { lin, tramo, mez, rep, K, st, pieza, txt, sello } from './comun.js';
import { SERVICIO } from './bandeja.js';
import { TOSTADA, ZIGZAG, gajo, tosta, mesa, tablero, pareja, plato, abrir, tostar, untar, servirTostada } from './tostada.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const PESTO='#C2452A', TAJIN='#D9521E';
// Biberón de cocina. (0,0) es la punta de la boquilla
const biberon=`<path d="M-5 0 L-15 -48 H15 L5 0Z" fill="#fff" ${st}/><path d="M-36 -64 H36 V-172 Q36 -186 22 -186 H-22 Q-36 -186 -36 -172Z" fill="${PESTO}" ${st}/><path d="M-40 -66 H40 V-48 H-40Z" fill="#fff" ${st}/><path d="M-22 -164 V-92" stroke="#E88A6E" stroke-width="8" stroke-linecap="round"/>`;
const bote=`<path d="M-28 -28 H28 L32 -14 V44 Q32 54 22 54 H-22 Q-32 54 -32 44 V-14Z" fill="${TAJIN}" ${st}/><path d="M-26 -54 H26 V-28 H-26Z" fill="#A32D2D" ${st}/><path d="M-32 -4 H32 V30 H-32Z" fill="#fff" ${st}/><text y="20" font-size="21" text-anchor="middle" fill="${K}">tajín</text>`;
const IC={
 pan:TOSTADA.pan,
 aguacate:TOSTADA.aguacate,
 pesto:`<g transform="translate(0 56) scale(.6)">${biberon}</g>`,
 tajin:bote,
 sesamo:TOSTADA.sesamo,
 sal:TOSTADA.sal,
 lima:TOSTADA.lima,
 tabla:TOSTADA.tabla,
 tostadora:TOSTADA.tostadora,
 cuchara:TOSTADA.cuchara,
 biberon:`<g transform="rotate(24) translate(0 56) scale(.6)">${biberon}</g>`,
 plato:TOSTADA.plato,
 tarro:`<path d="M-34 -30 H34 Q42 -22 42 -12 V40 Q42 52 30 52 H-30 Q-42 52 -42 40 V-12 Q-42 -22 -34 -30Z" fill="#fff" ${st}/><path d="M-39 2 Q-20 -8 0 0 T39 -2 V38 Q39 49 28 49 H-28 Q-39 49 -39 38Z" fill="#F4B1A6"/><path d="M-24 18h.1M-4 30h.1M18 14h.1M24 36h.1M-18 38h.1" stroke="#C96A5C" stroke-width="7" stroke-linecap="round"/><path d="M-34 -30 H34 Q42 -22 42 -12 V40 Q42 52 30 52 H-30 Q-42 52 -42 40 V-12 Q-42 -22 -34 -30Z" fill="none" ${st}/><path d="M-38 -44 H38 V-30 H-38Z" fill="#E0BC4F" ${st}/>`,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 tenedor:SERVICIO.tenedor
};
const ic=pieza(IC);
const LISTA={crema:1,pesto:1,tajin:1,sesamo:1};

/* ================= Los pasos ================= */
// El biberón recorre cada tostada de lado a lado y deja el zigzag
function pesto(t,s){
  const a=lin(t,.08,.42),b=lin(t,.5,.84),una=t<.46,k=una?a:b,o=tramo(t,.02,.07)*(1-tramo(t,.85,.9)),f=Math.min(9.999,k*10),i=Math.floor(f),u=f-i;
  const x=343+1.24*mez(ZIGZAG[i][0],ZIGZAG[i+1][0],u),y=(una?182:352)+1.24*mez(ZIGZAG[i][1],ZIGZAG[i+1][1],u);
  return `${mesa}${tablero}${pareja({crema:1,pesto:a},{crema:1,pesto:b})}<g opacity="${o}" transform="translate(${x} ${y}) rotate(24) scale(.95)">${biberon}</g>
  ${ic('pesto',714,150,1.5)}${txt(714,286,'Pesto',42,'middle')}${txt(714,328,'en zigzag',28,'middle')}${sello(714,404,lin(t,.9,.96))}`;
}
// Primero el tajín y después el sésamo, por encima de las dos
function espolvorear(t,s){
  const a=lin(t,.06,.42),b=lin(t,.5,.86),caen=(k,n,f)=>k<=0||k>=1?'':rep(n,i=>{const v=(s*1.3+i*.137)%1,cy=k<.5?182:352;return f(343+((i*i*13+i*67)%250)-125,mez(-30,cy+((i*53)%80)-40,v),v*220+i*40)});
  const A={crema:1,pesto:1};
  return `${mesa}${tablero}${pareja({...A,tajin:lin(a,0,.5),sesamo:lin(b,0,.5)},{...A,tajin:lin(a,.5,1),sesamo:lin(b,.5,1)})}
  ${caen(a,26,(x,y)=>`<circle cx="${x}" cy="${y}" r="5" fill="${TAJIN}" stroke="#8E2F12" stroke-width="1.5"/>`)}${caen(b,26,(x,y,r)=>`<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="7" ry="4" fill="#111"/>`)}
  ${ic('tajin',714,104,1.05)}${txt(714,200,'Tajín',36,'middle')}${ic('sesamo',714,272,1,0,mez(.28,1,tramo(t,.44,.5)))}${txt(714,356,'Sésamo',34,'middle',K,mez(.28,1,tramo(t,.44,.5)))}${sello(714,424,lin(t,.9,.96))}`;
}
// Tarro pequeño de sal del Himalaya, visto desde arriba
const tarro=(x,y,o=1)=>`<g opacity="${o}" transform="translate(${x} ${y})"><circle r="44" fill="#fff" stroke="${K}" stroke-width="7"/><circle r="33" fill="#F4B1A6" stroke="#C96A5C" stroke-width="3"/>${rep(16,i=>{const q=Math.sqrt((i+.5)/16)*27;return `<rect x="-5" y="-5" width="10" height="10" transform="translate(${Math.cos(i*2.4)*q} ${Math.sin(i*2.4)*q}) rotate(${i*33})" fill="#FBD0C8" stroke="#C96A5C" stroke-width="2"/>`})}</g>`;
// Lo que va en el plato negro: las dos tostadas (a y b), el tarro de sal (c) y la lima (d)
const montado=(cx,cy,a=1,b=1,c=1,d=1)=>tosta(mez(-260,cx-44,a),cy-68,1.12,mez(-30,-5,a),'pa',LISTA)+tosta(mez(-260,cx-44,b),cy+72,1.12,mez(30,-5,b),'pb',LISTA)
  +(c>0?tarro(cx+158,mez(-80,cy-52,c)):'')+(d>0?gajo(cx+158,mez(640,cy+50,d),mez(160,-12,d),.92):'');
function emplatar(t,s){
  const cx=290,cy=258,c=tramo(t,.46,.6),d=tramo(t,.64,.78);
  return `${mesa}${plato(cx,cy)}${montado(cx,cy,tramo(t,.06,.26),tramo(t,.22,.42),c,d)}
  ${[['sal','Sal',c],['lima','Lima',d]].map(([n,l,k],i)=>{const o=mez(.28,1,k);return ic(n,660,110+i*150,1,0,o)+txt(660,196+i*150,l,36,'middle',K,o)}).join('')}${sello(660,416,lin(t,.86,.93))}`;
}
const servir=servirTostada(montado(0,0));

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:7,quieto:.95,a:'Se abren las tapas de tres tarrinas redondas de crema de aguacate.'},
 tostar:{f:tostar,seg:8,quieto:.95,a:'Dos rebanadas bajan en la tostadora y saltan doradas.'},
 untar:{f:untar,seg:9,quieto:.96,a:'Una cuchara extiende la crema de aguacate en las dos tostadas.'},
 pesto:{f:pesto,seg:8,quieto:.98,a:'Un biberón de cocina deja pesto rosso en zigzag sobre las dos tostadas.'},
 espolvorear:{f:espolvorear,seg:8,quieto:.98,a:'Cae tajín sobre las dos tostadas y después sésamo negro.'},
 emplatar:{f:emplatar,seg:8,quieto:.97,a:'Las dos tostadas se colocan en un plato negro redondo, con un tarro pequeño de sal del Himalaya y un trozo de lima al lado.'},
 servir:{f:servir,seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, el plato negro con las dos tostadas, una servilleta y un tenedor.'}
};
