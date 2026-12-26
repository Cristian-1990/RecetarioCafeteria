import { lin, tramo, mez, color, rep, K, st, pieza, txt, vapor, sello } from './comun.js';
import { SERVICIO, bandeja, periodico, servilleta, tenedor } from './bandeja.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const PAN='M-130 10 C-134 -24 -96 -50 -42 -56 C22 -63 88 -55 118 -27 C140 -5 132 31 94 46 C42 63 -54 62 -98 47 C-119 39 -129 27 -130 10Z';
const rebanada=(miga='#E9C27C',corteza='#9A5B22')=>`<path d="${PAN}" fill="${corteza}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path transform="scale(.87)" d="${PAN}" fill="${miga}"/>${[[-78,-22,8],[-30,-36,6],[18,-24,9],[72,-26,6],[92,10,7],[-96,14,5],[-48,12,8],[4,14,6],[44,26,7],[-20,36,5]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.3}" ry="${r}" fill="#fff" opacity=".45"/>`).join('')}`;
const rodaja=(x,y,r=0,e=1,o=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})" opacity="${o}"><circle r="28" fill="#C9281C" stroke="${K}" stroke-width="4.5"/><circle r="21" fill="#EE5A42"/>${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M-10 -5 Q0 -21 10 -5 Q0 1 -10 -5Z" fill="#F9A56B"/><path transform="rotate(${a})" d="M-4 -9h.1M4 -9h.1" stroke="#FFE9B8" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`;
const gajo=(x,y,r=0,e=1,o=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})" opacity="${o}"><path d="M0 -26 L48 2 A56 56 0 0 1 -48 2Z" fill="#4E8F2F" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M0 -20 L41 4 A48 48 0 0 1 -41 4Z" fill="#EAF5C4"/>${[-39,0,39].map(a=>`<path transform="translate(0 -20) rotate(${a})" d="M0 9 L10 37 Q0 45 -10 37Z" fill="#9CC944" stroke="#9CC944" stroke-width="3" stroke-linejoin="round"/>`).join('')}</g>`;
const miga=(x,y,r=0,e=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-12 -6 L-2 -12 L11 -7 L12 6 L2 12 L-11 7Z" fill="#fff" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`;
const tarrina=(x,y,e=1,llena=1,tapa=0,dy=0,g=0)=>`<g transform="translate(${x} ${y}) scale(${e})"><path d="M-44 -16 L-35 34 Q0 46 35 34 L44 -16Z" fill="#fff" ${st}/><ellipse cy="-16" rx="44" ry="15" fill="#fff" ${st}/><ellipse cy="-14" rx="37" ry="11" fill="#E6DFCC"/>${llena>0?`<ellipse cy="${-15+(1-llena)*2}" rx="${37*Math.sqrt(llena)}" ry="${11*Math.sqrt(llena)}" fill="#A9C75C" stroke="#7E9C3A" stroke-width="2"/><path d="M-18 -15 Q-6 -22 4 -15 T22 -16" transform="scale(${Math.sqrt(llena)})" fill="none" stroke="#C7DD86" stroke-width="4" stroke-linecap="round"/>`:''}<text y="25" font-size="21" text-anchor="middle" fill="${K}">30 g</text>${tapa>0?`<g opacity="${tapa}" transform="translate(${g*.3} ${-dy}) rotate(${g} 0 -18)"><path d="M-47 -20 V-14 A47 16 0 0 0 47 -14 V-20Z" fill="#111" ${st}/><ellipse cy="-20" rx="47" ry="16" fill="#4A4A4A" ${st}/></g>`:''}</g>`;
const IC={
 pan:`<g transform="translate(5 -22) scale(.41)">${rebanada()}</g><g transform="translate(-5 18) scale(.41)">${rebanada()}</g>`,
 aguacate:tarrina(-27,-22,.8)+tarrina(29,-20,.8)+tarrina(0,28,.86),
 cherry:`<circle cx="-22" cy="-14" r="27" fill="#D8301F" ${st}/><path d="M-22 -40 l-9 -8 M-22 -40 l10 -7 M-22 -40 l-2 -12 M-22 -40 l-14 3 M-22 -40 l14 4" ${st} stroke="#4E8F2F" stroke-width="6"/><path d="M-38 -20 Q-36 -30 -28 -33" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${rodaja(22,22,10,1.05)}`,
 feta:`<path d="M-46 2 L-10 -22 L50 -6 L14 20Z" fill="#fff" ${st}/><path d="M-46 2 L14 20 V52 L-46 32Z" fill="#F7F3E8" ${st}/><path d="M50 -6 L14 20 V52 L50 24Z" fill="#E6DFCC" ${st}/><path d="M-30 18h.1M-12 32h.1M0 24h.1" ${st} stroke="#C9C0A8" stroke-width="6"/>`+miga(-34,-34,10)+miga(4,-44,40,.8)+miga(34,-34,5,.9),
 sesamo:`<path d="M-50 0 H50 C48 34 26 46 0 46 C-26 46 -48 34 -50 0Z" fill="#fff" ${st}/><path d="M-44 0 Q-26 -26 0 -26 Q26 -26 44 0Z" fill="#111" ${st}/>${rep(10,i=>`<ellipse transform="translate(${-30+(i*23)%62} ${-6-(i*7)%13}) rotate(${i*40})" rx="5" ry="2.6" fill="#666"/>`)}${[[-26,-42],[0,-50],[24,-40]].map(([x,y],i)=>`<ellipse transform="translate(${x} ${y}) rotate(${i*50})" rx="7" ry="4" fill="#111"/>`).join('')}`,
 sal:`<path d="M-50 4 H50 C48 36 26 46 0 46 C-26 46 -48 36 -50 4Z" fill="#111" ${st}/><path d="M-44 4 L-30 -18 L-14 -10 L-2 -32 L14 -12 L30 -20 L44 4Z" fill="#F4B1A6" ${st}/><path d="M-20 -4 L-10 -2 M6 -14 L10 0" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${[[-28,-40],[8,-48],[32,-38]].map(([x,y],i)=>`<rect x="-6" y="-6" width="12" height="12" transform="translate(${x} ${y}) rotate(${i*30+15})" fill="#F4B1A6" stroke="${K}" stroke-width="3"/>`).join('')}`,
 lima:gajo(0,2,0,1.1),
 cuenco:`<circle r="52" fill="#fff" ${st}/><circle r="38" fill="#F4F1EA" stroke="#C9C0A8" stroke-width="3"/><path d="M-42 -10 A43 43 0 0 1 -12 -41" fill="none" stroke="#C9C0A8" stroke-width="4" stroke-linecap="round"/>`,
 cuchillo:`<g transform="rotate(-35)"><path d="M-58 -10 H16 V12 H-30 Q-50 8 -58 -10Z" fill="#E5DFD7" ${st}/><path d="M16 -11 H54 Q60 0 54 13 H16Z" fill="#111" ${st}/></g>`,
 tabla:`<path d="M-54 -20 Q-54 -28 -46 -28 H34 Q42 -28 42 -20 V-8 H54 Q60 -8 60 0 V4 Q60 12 54 12 H42 V24 Q42 32 34 32 H-46 Q-54 32 -54 24Z" fill="#E9C98F" ${st}/><path d="M52 2h.1" ${st} stroke-width="7"/><path d="M-40 -10 H20 M-34 6 H28 M-40 20 H10" stroke="#C99A62" stroke-width="3" stroke-linecap="round"/>`,
 tostadora:`<g transform="translate(0 -22) scale(.35)">${rebanada()}</g><path d="M-50 -8 Q-50 -18 -40 -18 H40 Q50 -18 50 -8 V44 H-50Z" fill="#fff" ${st}/><path d="M-36 -18 H36" ${st} stroke-width="8"/><path d="M-40 44 V50 M40 44 V50" ${st} stroke-width="8"/><circle cx="24" cy="22" r="9" fill="#E0BC4F" ${st}/><path d="M50 2 H60" ${st} stroke-width="9"/>`,
 cuchara:`<g transform="rotate(35)"><path d="M0 -6 V56" ${st} stroke-width="13"/><path d="M0 -4 V54" stroke="#D8D2CA" stroke-width="5" stroke-linecap="round"/><ellipse cy="-30" rx="19" ry="27" fill="#E5DFD7" ${st}/><path d="M-9 -38 Q-8 -46 0 -49" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`,
 plato:`<circle r="54" fill="#111" ${st}/><circle r="37" fill="none" stroke="#666" stroke-width="3"/><path d="M-44 -12 A46 46 0 0 1 -14 -44" fill="none" stroke="#999" stroke-width="4" stroke-linecap="round"/>`,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 tenedor:SERVICIO.tenedor
};
const ic=pieza(IC);


/* ================= Piezas de la tostada ================= */
const AZ=[...Array(60)].map((_,i)=>({x:(i*.57+.2)%1-.5,y:(i*.755+.1)%1-.5,r:(i*67)%180}));
const mesa='<rect x="-2000" y="-2000" width="5000" height="5000" fill="var(--animacion-fondo)"/>';           // vista desde arriba
const tablero='<rect x="60" y="92" width="566" height="350" rx="26" fill="#E9C98F" stroke="#111" stroke-width="8"/><path d="M96 134 H400 M130 408 H560" stroke="#C99A62" stroke-width="5" stroke-linecap="round"/>';
const SITIO=[[-84,4],[-28,-8],[28,8],[84,-5]];
// Tostada vista desde arriba. Cada capa va de 0 a 1 (tomate, de 0 a 4 rodajas)
function tosta(cx,cy,e,rot,id,{crema=0,tomate=0,feta=0,sesamo=0}={}){
  let o=rebanada();
  if(crema>0)o+=`<clipPath id="${id}"><rect x="-140" y="-80" width="${crema*285}" height="160"/></clipPath><g clip-path="url(#${id})"><path transform="scale(.8)" d="${PAN}" fill="#A9C75C" stroke="#7E9C3A" stroke-width="5"/><path d="M-88 -14 Q-52 -42 -16 -20 T48 -22 T92 -12 M-90 18 Q-50 -6 -10 16 T56 14 T92 18" fill="none" stroke="#C7DD86" stroke-width="9" stroke-linecap="round"/></g>`;
  SITIO.forEach(([x,y],i)=>{const u=Math.min(1,Math.max(0,tomate-i));if(u>0)o+=rodaja(x,y,i*40,mez(2.2,.94,u*u),Math.min(1,u*2))});
  AZ.slice(0,15).forEach((a,i)=>{const u=Math.min(1,Math.max(0,feta*15-i));if(u>0)o+=miga(a.x*196,a.y*76,a.r,mez(1.8,.6+i%3*.12,u))});
  AZ.slice(12,58).forEach((a,i)=>{if(sesamo*46>i)o+=`<ellipse transform="translate(${-a.x*206} ${a.y*80}) rotate(${a.r*2})" rx="5" ry="2.7" fill="#111"/>`});
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${e})">${o}</g>`;
}
const pareja=(a,b=a)=>tosta(343,182,1.24,-2,'ta',a)+tosta(343,352,1.24,2,'tb',b);
const lado=(n,q,l,o=1)=>ic(n,714,196,1.15,0,o)+txt(714,312,q,40,'middle',K,o)+(l?txt(714,346,l,24,'middle',K,o):'');
// Cosas que caen desde arriba sobre las dos tostadas
const lluvia=(k,s,n,f)=>k<=0||k>=1?'':rep(n,i=>{const v=(s*1.3+i*.137)%1,cy=k<.5?182:352;return f(343+((i*i*13+i*67)%250)-125,mez(-30,cy+((i*53)%80)-40,v),v*220+i*40)});

/* ================= Los 9 pasos ================= */
function abrir(t,s){
  return [150,326,502].map((x,i)=>{const a=lin(t,.12+i*.2,.34+i*.2),q=a*a*(3-2*a);return tarrina(x,372,1.9,1,1-lin(a,.7,1),q*92,q*50)}).join('')
  +txt(690,300,'x 3',84,'middle')+sello(690,392,lin(t,.84,.92));
}
function cortar(t,s){
  const n=lin(t,.08,.82)*8,k=Math.floor(n+.001),an=n>0&&n<8,ent=k>=4,x=500;
  const dy=an?-Math.abs(Math.sin(n*Math.PI))*34:-44;
  return `${mesa}${tablero}${rep(Math.min(8,k),i=>rodaja(124+(i%4)*76,196+(i>3?1:0)*142+0,i*50,1.15))}
  ${n<8?`<g transform="translate(${x-20} 268)"><path d="M0 -40 A40 40 0 0 1 0 40 L${-mez(34,-20,(n%4)/4)} 26 V-26Z" fill="#D8301F" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M34 -8 l14 -10 M36 2 l18 0 M34 10 l14 10" stroke="#4E8F2F" stroke-width="7" stroke-linecap="round"/></g>`:''}
  <g transform="translate(${mez(478,452,(n%4)/4)} ${190+dy})"><path d="M-7 -90 H9 V96 Q-3 78 -7 40Z" fill="#E5DFD7" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-11 -166 Q0 -174 13 -166 V-88 H-11Z" fill="#111" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>
  ${txt(238,280,'4 + 4',34,'middle',K,k>=8?1:0)}${lado('cherry',k+' de 8','rodajas')}${sello(714,412,lin(t,.88,.95))}`;
}
function tostar(t,s){
  const cx=300,baja=tramo(t,.08,.2),salta=lin(t,.68,.76),q=tramo(t,.24,.68),y=mez(mez(206,304,baja),186,salta<1?Math.sin(salta*Math.PI/2):1);
  const c=color([250,232,196],[226,170,92],q),b=color([190,130,70],[140,80,30],q),cal=q>0&&salta<=0?1:0;
  return `<g transform="translate(${cx-14} ${y-20}) scale(1.12)">${rebanada(c,b)}</g><g transform="translate(${cx+12} ${y+8}) scale(1.12)">${rebanada(c,b)}</g>
  <path d="M${cx-192} 268 Q${cx-192} 240 ${cx-164} 240 H${cx+164} Q${cx+192} 240 ${cx+192} 268 V430 H${cx-192}Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M${cx-160} 242 H${cx+160}" stroke="${cal?color([240,80,20],[255,130,50],.5+.5*Math.sin(s*6)):K}" stroke-width="15" stroke-linecap="round"/>
  <path d="M${cx-150} 432 V446 M${cx+150} 432 V446" stroke="${K}" stroke-width="16" stroke-linecap="round"/><circle cx="${cx+118}" cy="370" r="25" fill="#E0BC4F" stroke="${K}" stroke-width="7"/><path d="M${cx+118} 366 V352" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
  <path d="M${cx+194} ${mez(282,378,baja*(1-salta))} H${cx+224}" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M${cx-146} 300 H${cx-30}" stroke="#E6DFCC" stroke-width="12" stroke-linecap="round"/>
  ${vapor(cx,mez(220,98,salta),tramo(t,.4,.6)*(salta>0?1:.7),s)}${ic('pan',664,196,1.5)}${txt(664,322,'x 2',62,'middle')}${sello(664,396,lin(t,.84,.92))}`;
}
function untar(t,s){
  const a=lin(t,.08,.4),b=lin(t,.48,.8),una=t<.45,k=una?a:b,o=tramo(t,.02,.08)*(1-tramo(t,.82,.88)),gasto=(a+b)*1.5;
  return `${mesa}${tablero}${pareja({crema:a},{crema:b})}<g opacity="${o}" transform="translate(${mez(200,486,k)} ${(una?182:352)+Math.sin(s*7)*24}) rotate(-20) scale(1.7) translate(-17 25)">${IC.cuchara}<ellipse cx="17" cy="-26" rx="13" ry="17" transform="rotate(35 17 -26)" fill="#A9C75C"/></g>
  ${[0,1,2].map(i=>tarrina(714,150+i*96,.98,Math.max(0,1-Math.min(1,Math.max(0,gasto-i))))).join('')}${sello(714,430,lin(t,.88,.95))}`;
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
const enPlato=(cx,cy,a,b,A,B=A)=>tosta(mez(-240,cx,a),cy-76,1.28,mez(-30,-5,a),'pa',A)+tosta(mez(1010,cx,b),cy+76,1.28,mez(30,-5,b),'pb',B);
const plato=(cx,cy)=>`<ellipse cx="${cx+8}" cy="${cy+12}" rx="236" ry="236" fill="var(--animacion-sombra)"/><circle cx="${cx}" cy="${cy}" r="236" fill="#111"/><circle cx="${cx}" cy="${cy}" r="196" fill="#1E1E1E" stroke="#444" stroke-width="4"/><path d="M${cx-206} ${cy-60} A216 216 0 0 1 ${cx-70} ${cy-203}" fill="none" stroke="#666" stroke-width="8" stroke-linecap="round"/>`;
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

// La misma bandeja, vista desde arriba como el plato
function servir(t,s){
  const a=tramo(t,.02,.14),cae=(i,f)=>{const v=lin(t,i,f);return [1+(1-v)*(1-v)*.5,Math.min(1,v*4)]},pon=([e,o],x,y,g,d,k)=>o<=0?'':`<g opacity="${o}" transform="translate(${x} ${y}) rotate(${g}) scale(${e*k})">${d}</g>`;
  return `${mesa}<g transform="translate(${mez(-440,392,a)} 252)">${bandeja(376,234)}</g>${pon(cae(.17,.28),300,254,-4,periodico,1.4)}
  ${pon(cae(.33,.46),290,254,0,plato(0,0)+enPlato(0,0,1,1,{...LISTA,sesamo:1}),.8)}${pon(cae(.54,.64),602,254,4,servilleta,1.25)}${pon(cae(.68,.78),602,254,8,tenedor,1.25)}${sello(740,66,lin(t,.84,.91))}`;
}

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
