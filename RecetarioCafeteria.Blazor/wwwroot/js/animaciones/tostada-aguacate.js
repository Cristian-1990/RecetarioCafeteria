import { lin, tramo, mez, rep, K, st, pieza, txt, sello } from './comun.js';
import { SERVICIO } from './bandeja.js';
import { TOSTADA, rodaja, gajo, miga, mesa, tablero, pareja, plato, enPlato, abrir, tostar, untar, servirTostada } from './tostada.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 pan:TOSTADA.pan,
 aguacate:TOSTADA.aguacate,
 cherry:`<circle cx="-22" cy="-14" r="27" fill="#D8301F" ${st}/><path d="M-22 -40 l-9 -8 M-22 -40 l10 -7 M-22 -40 l-2 -12 M-22 -40 l-14 3 M-22 -40 l14 4" ${st} stroke="#4E8F2F" stroke-width="6"/><path d="M-38 -20 Q-36 -30 -28 -33" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${rodaja(22,22,10,1.05)}`,
 feta:`<path d="M-46 2 L-10 -22 L50 -6 L14 20Z" fill="#fff" ${st}/><path d="M-46 2 L14 20 V52 L-46 32Z" fill="#F7F3E8" ${st}/><path d="M50 -6 L14 20 V52 L50 24Z" fill="#E6DFCC" ${st}/><path d="M-30 18h.1M-12 32h.1M0 24h.1" ${st} stroke="#C9C0A8" stroke-width="6"/>`+miga(-34,-34,10)+miga(4,-44,40,.8)+miga(34,-34,5,.9),
 sesamo:TOSTADA.sesamo,
 sal:TOSTADA.sal,
 lima:TOSTADA.lima,
 cuenco:`<circle r="52" fill="#fff" ${st}/><circle r="38" fill="#F4F1EA" stroke="#C9C0A8" stroke-width="3"/><path d="M-42 -10 A43 43 0 0 1 -12 -41" fill="none" stroke="#C9C0A8" stroke-width="4" stroke-linecap="round"/>`,
 cuchillo:`<g transform="rotate(-35)"><path d="M-58 -10 H16 V12 H-30 Q-50 8 -58 -10Z" fill="#E5DFD7" ${st}/><path d="M16 -11 H54 Q60 0 54 13 H16Z" fill="#111" ${st}/></g>`,
 tabla:`<path d="M-54 -20 Q-54 -28 -46 -28 H34 Q42 -28 42 -20 V-8 H54 Q60 -8 60 0 V4 Q60 12 54 12 H42 V24 Q42 32 34 32 H-46 Q-54 32 -54 24Z" fill="#E9C98F" ${st}/><path d="M52 2h.1" ${st} stroke-width="7"/><path d="M-40 -10 H20 M-34 6 H28 M-40 20 H10" stroke="#C99A62" stroke-width="3" stroke-linecap="round"/>`,
 tostadora:TOSTADA.tostadora,
 cuchara:TOSTADA.cuchara,
 plato:TOSTADA.plato,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 tenedor:SERVICIO.tenedor
};
const ic=pieza(IC);


const lado=(n,q,l,o=1)=>ic(n,714,196,1.15,0,o)+txt(714,312,q,40,'middle',K,o)+(l?txt(714,346,l,24,'middle',K,o):'');
// Cosas que caen desde arriba sobre las dos tostadas
const lluvia=(k,s,n,f)=>k<=0||k>=1?'':rep(n,i=>{const v=(s*1.3+i*.137)%1,cy=k<.5?182:352;return f(343+((i*i*13+i*67)%250)-125,mez(-30,cy+((i*53)%80)-40,v),v*220+i*40)});

/* ================= Los 9 pasos ================= */
function cortar(t,s){
  const n=lin(t,.08,.82)*8,k=Math.floor(n+.001),an=n>0&&n<8,ent=k>=4,x=500;
  const dy=an?-Math.abs(Math.sin(n*Math.PI))*34:-44;
  return `${mesa}${tablero}${rep(Math.min(8,k),i=>rodaja(124+(i%4)*76,196+(i>3?1:0)*142+0,i*50,1.15))}
  ${n<8?`<g transform="translate(${x-20} 268)"><path d="M0 -40 A40 40 0 0 1 0 40 L${-mez(34,-20,(n%4)/4)} 26 V-26Z" fill="#D8301F" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M34 -8 l14 -10 M36 2 l18 0 M34 10 l14 10" stroke="#4E8F2F" stroke-width="7" stroke-linecap="round"/></g>`:''}
  <g transform="translate(${mez(478,452,(n%4)/4)} ${190+dy})"><path d="M-7 -90 H9 V96 Q-3 78 -7 40Z" fill="#E5DFD7" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-11 -166 Q0 -174 13 -166 V-88 H-11Z" fill="#111" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>
  ${txt(238,280,'4 + 4',34,'middle',K,k>=8?1:0)}${lado('cherry',k+' de 8','rodajas')}${sello(714,412,lin(t,.88,.95))}`;
}
function tomates(t,s){
  const n=lin(t,.08,.82)*8,A={crema:1,tomate:Math.min(4,n)},B={crema:1,tomate:Math.max(0,n-4)};
  return `${mesa}${tablero}${pareja(A,B)}${lado('cherry','4 + 4','rodajas')}${sello(714,412,lin(t,.88,.95))}`;
}
function feta(t,s){
  const k=lin(t,.1,.8),B={crema:1,tomate:4};
  return `${mesa}${tablero}${pareja({...B,feta:lin(k,0,.5)},{...B,feta:lin(k,.5,1)})}${lluvia(k,s,7,(x,y,r)=>miga(x,y,r,.8))}${lado('feta','feta','desmigado')}${sello(714,412,lin(t,.88,.95))}`;
}
function sesamo(t,s){
  const k=lin(t,.1,.8),cx=310,cy=258;
  return `${mesa}${plato(cx,cy)}${enPlato(cx,cy,1,1,{...LISTA,sesamo:lin(k,0,.5)},{...LISTA,sesamo:lin(k,.5,1)})}
  ${k>0&&k<1?rep(26,i=>{const v=(s*1.3+i*.137)%1;return `<ellipse transform="translate(${cx+((i*i*13+i*67)%260)-130} ${mez(-30,cy+(k<.5?-76:76)+((i*53)%80)-40,v)}) rotate(${v*220+i*40})" rx="7" ry="4" fill="#111" stroke="var(--animacion-fondo)" stroke-width="1.6"/>`}):''}
  ${ic('sesamo',676,180,1.3)}${txt(676,300,'sésamo',36,'middle')}${txt(676,332,'negro',26,'middle')}${sello(676,404,lin(t,.88,.95))}`;
}
const LISTA={crema:1,tomate:4,feta:1};
function emplatar(t,s){
  const a=tramo(t,.12,.4),b=tramo(t,.36,.64),cx=310,cy=258;
  return `${mesa}${plato(cx,cy)}${enPlato(cx,cy,a,b,LISTA)}${sello(676,258,lin(t,.74,.82))}`;
}
function aparte(t,s){
  const d=tramo(t,.06,.22),k=lin(t,.26,.54),l=tramo(t,.58,.72),cx=290,cy=258,X=mez(960,664,d),Y=270,B={...LISTA,sesamo:1};
  return `${mesa}${plato(cx,cy)}${enPlato(cx,cy,1,1,B)}
  <circle cx="${X+6}" cy="${Y+9}" r="104" fill="var(--animacion-sombra)"/><circle cx="${X}" cy="${Y}" r="104" fill="#fff" stroke="${K}" stroke-width="8"/><circle cx="${X}" cy="${Y}" r="82" fill="#F4F1EA" stroke="#C9C0A8" stroke-width="4"/>
  ${rep(Math.round(k*38),i=>{const q=Math.sqrt((i+.5)/38);return `<rect x="-6" y="-6" width="12" height="12" transform="translate(${X-34+Math.cos(i*2.4)*q*34} ${Y-28+Math.sin(i*2.4)*q*30}) rotate(${i*33})" fill="#F7A99C" stroke="#A8483A" stroke-width="2"/>`})}
  ${k>0&&k<1?rep(12,i=>{const v=(s*1.4+i*.137)%1;return `<rect x="-5" y="-5" width="10" height="10" transform="translate(${X-34+((i*37)%50)-25} ${mez(-20,Y-28,v)}) rotate(${v*300+i*30})" fill="#F7A99C" stroke="#A8483A" stroke-width="2"/>`}):''}
  ${l>0?gajo(X+mez(150,26,l),mez(460,Y+28,l),(1-l)*200-14,1.05):''}
  ${txt(664,118,'Aparte',44,'middle',K,d)}${sello(664,434,lin(t,.84,.92))}`;
}

const servir=servirTostada(enPlato(0,0,1,1,{...LISTA,sesamo:1}));

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:7,quieto:.95,a:'Se abren las tapas de tres tarrinas redondas de crema de aguacate.'},
 cortar:{f:cortar,seg:9,quieto:.96,a:'Un cuchillo corta tomates cherry en ocho rodajas.'},
 tostar:{f:tostar,seg:8,quieto:.95,a:'Dos rebanadas bajan en la tostadora y saltan doradas.'},
 untar:{f:untar,seg:9,quieto:.96,a:'Una cuchara extiende la crema de aguacate en las dos tostadas.'},
 tomates:{f:tomates,seg:9,quieto:.96,a:'Caen cuatro rodajas de tomate cherry sobre cada tostada.'},
 feta:{f:feta,seg:7,quieto:.96,a:'Caen migas de queso feta sobre las tostadas.'},
 emplatar:{f:emplatar,seg:7,quieto:.95,a:'Las dos tostadas se colocan en un plato negro redondo.'},
 sesamo:{f:sesamo,seg:7,quieto:.96,a:'Cae sésamo negro sobre las tostadas, ya en el plato.'},
 aparte:{f:aparte,seg:9,quieto:.96,a:'Junto al plato se coloca un recipiente pequeño con sal rosa y un tercio de lima.'},
 servir:{f:servir,seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, el plato negro con las dos tostadas, una servilleta y un tenedor.'}
};
