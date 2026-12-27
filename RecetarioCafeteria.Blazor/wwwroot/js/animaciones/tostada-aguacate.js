import { lin, tramo, mez, rep, K, st, pieza, txt, sello } from './comun.js';
import { TOSTADA, rodaja, miga, mesa, pareja, plato, conSalYLima, abrir, tostar, untar } from './tostada.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 pan:TOSTADA.pan,
 aguacate:TOSTADA.aguacate,
 cherry:`<circle cx="-22" cy="-14" r="27" fill="#D8301F" ${st}/><path d="M-22 -40 l-9 -8 M-22 -40 l10 -7 M-22 -40 l-2 -12 M-22 -40 l-14 3 M-22 -40 l14 4" ${st} stroke="#4E8F2F" stroke-width="6"/><path d="M-38 -20 Q-36 -30 -28 -33" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${rodaja(22,22,10,1.05)}`,
 feta:`<path d="M-46 2 L-10 -22 L50 -6 L14 20Z" fill="#fff" ${st}/><path d="M-46 2 L14 20 V52 L-46 32Z" fill="#F7F3E8" ${st}/><path d="M50 -6 L14 20 V52 L50 24Z" fill="#E6DFCC" ${st}/><path d="M-30 18h.1M-12 32h.1M0 24h.1" ${st} stroke="#C9C0A8" stroke-width="6"/>`+miga(-34,-34,10)+miga(4,-44,40,.8)+miga(34,-34,5,.9),
 sesamo:TOSTADA.sesamo,
 sal:TOSTADA.sal,
 lima:TOSTADA.lima,
 cuchillo:`<g transform="rotate(-35)"><path d="M-58 -10 H16 V12 H-30 Q-50 8 -58 -10Z" fill="#E5DFD7" ${st}/><path d="M16 -11 H54 Q60 0 54 13 H16Z" fill="#111" ${st}/></g>`,
 tostador:TOSTADA.tostador,
 untador:TOSTADA.untador,
 plato:TOSTADA.plato
};
const ic=pieza(IC);


const lado=(n,q,l,o=1)=>ic(n,714,196,1.15,0,o)+txt(714,312,q,40,'middle',K,o)+(l?txt(714,346,l,24,'middle',K,o):'');
// Cosas que caen desde arriba sobre las dos tostadas
const lluvia=(k,s,n,f)=>k<=0||k>=1?'':rep(n,i=>{const v=(s*1.3+i*.137)%1,cy=k<.5?182:352;return f(343+((i*i*13+i*67)%250)-125,mez(-30,cy+((i*53)%80)-40,v),v*220+i*40)});

/* ================= Los 9 pasos ================= */
function cortar(t,s){
  const n=lin(t,.08,.82)*8,k=Math.floor(n+.001),an=n>0&&n<8,ent=k>=4,x=500;
  const dy=an?-Math.abs(Math.sin(n*Math.PI))*34:-44;
  return `${mesa}${rep(Math.min(8,k),i=>rodaja(124+(i%4)*76,196+(i>3?1:0)*142+0,i*50,1.15))}
  ${n<8?`<g transform="translate(${x-20} 268)"><path d="M0 -40 A40 40 0 0 1 0 40 L${-mez(34,-20,(n%4)/4)} 26 V-26Z" fill="#D8301F" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M34 -8 l14 -10 M36 2 l18 0 M34 10 l14 10" stroke="#4E8F2F" stroke-width="7" stroke-linecap="round"/></g>`:''}
  <g transform="translate(${mez(478,452,(n%4)/4)} ${190+dy})"><path d="M-7 -90 H9 V96 Q-3 78 -7 40Z" fill="#E5DFD7" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-11 -166 Q0 -174 13 -166 V-88 H-11Z" fill="#111" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>
  ${txt(238,280,'4 + 4',34,'middle',K,k>=8?1:0)}${lado('cherry',k+' de 8','rodajas')}${sello(714,412,lin(t,.88,.95))}`;
}
// En la misma escena: las rodajas de tomate, el queso feta y, por encima, el sésamo negro
function cubrir(t,s){
  const n=lin(t,.05,.4)*8,f=lin(t,.46,.66),e=lin(t,.71,.88);
  const A={crema:1,tomate:Math.min(4,n),feta:lin(f,0,.5),sesamo:lin(e,0,.5)},B={crema:1,tomate:Math.max(0,n-4),feta:lin(f,.5,1),sesamo:lin(e,.5,1)};
  return `${mesa}${pareja(A,B)}${lluvia(f,s,7,(x,y,r)=>miga(x,y,r,.8))}${lluvia(e,s,24,(x,y,r)=>`<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="7" ry="4" fill="#111"/>`)}
  ${[['cherry','4 + 4',.02],['feta','Feta',.42],['sesamo','Sésamo',.67]].map(([d,l,m],i)=>{const o=mez(.28,1,tramo(t,m,m+.05));return ic(d,704,76+i*122,.8,0,o)+txt(704,152+i*122,l,30,'middle',K,o)}).join('')}${sello(704,448,lin(t,.91,.97))}`;
}
const emplatar=(t,s)=>conSalYLima({crema:1,tomate:4,feta:1,sesamo:1},tramo(t,.06,.26),tramo(t,.22,.42),tramo(t,.46,.6),tramo(t,.64,.78),lin(t,.86,.93));

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:3.5,quieto:.95,a:'Se abren las tapas de tres tarrinas redondas de crema de aguacate.'},
 cortar:{f:cortar,seg:4.5,quieto:.96,a:'Un cuchillo corta tomates cherry en ocho rodajas.'},
 tostar:{f:tostar,seg:4,quieto:.95,a:'Dos rebanadas se tuestan en el tostador, con el calor por arriba, hasta que están doradas.'},
 untar:{f:untar,seg:4.5,quieto:.96,a:'Un cuchillo de punta redonda extiende la crema de aguacate en las dos tostadas.'},
 cubrir:{f:cubrir,seg:9,quieto:.99,a:'Caen cuatro rodajas de tomate cherry sobre cada tostada, después migas de queso feta y, por encima, sésamo negro.'},
 emplatar:{f:emplatar,seg:4,quieto:.97,a:'Las dos tostadas se colocan en un plato negro redondo, con un tarro pequeño de sal del Himalaya y un tercio de lima al lado.'}
};
