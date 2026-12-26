import { lin, tramo, mez, color, rep, K, st, pieza, txt, sello, CUCHARA } from './comun.js';
import { PIEZAS, reloj } from './reposteria.js';
import { TARTA, encender, batir, conPausa, alHorno } from './bizcocho.js';
import { DDL, DULCE, MICRO, dulce } from './microondas.js';
import { SERVICIO, cara, servirEn } from './bandeja.js';

const POLVO=[222,180,120], PASTA=[186,128,70], CREMA=[255,246,222], PAPEL='#F4EBD8';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const galleta=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><circle r="26" fill="#DDA45E" ${st}/><path d="M-12 -9h.1M0 -13h.1M12 -9h.1M-12 7h.1M0 12h.1M12 7h.1M0 0h.1" stroke="#8a5320" stroke-width="5" stroke-linecap="round"/></g>`;
const papel=(w=1)=>`<path d="M${-46*w} -8 V40 Q0 58 ${46*w} 40 V-8" fill="${PAPEL}" ${st}/>`;
const NATA=`<path d="M-30 -20 L-20 -46 H20 L30 -20 V54 H-30Z" fill="#fff" ${st}/><path d="M-30 -20 H30 M-20 -46 V-58 H20 V-46" fill="none" ${st}/><path d="M-30 2 H30 V34 H-30Z" fill="#B3261E"/><text y="25" font-size="20" text-anchor="middle" fill="#fff">nata</text>`;
const IC={
 galletas:galleta(-22,-20)+galleta(24,-14)+galleta(0,24),
 mantequilla:TARTA.mantequilla,
 queso:TARTA.queso,
 vainilla:TARTA.vainilla,
 condensada:PIEZAS.condensada,
 nata:NATA,
 dulce:DULCE,
 huevos:TARTA.huevos,
 trituradora:'',
 espatula:TARTA.espatula,
 molde:`<path d="M-54 -4 L-49 24 Q0 42 49 24 L54 -4Z" fill="#B9B1A8" ${st}/><ellipse cy="-4" rx="54" ry="17" fill="#E5DFD7" ${st}/><ellipse cy="-1" rx="43" ry="10" fill="#B9B1A8"/>`,
 micro:MICRO,
 cuchara:CUCHARA,
 papel:`${papel()}<path d="M-54 -24 H54 V0 H-54Z" fill="#fff" ${st}/><ellipse cx="-54" cy="-12" rx="7" ry="12" fill="#C9A877" ${st}/><path d="M-30 14 Q0 26 30 14 M-30 28 Q0 40 30 28" fill="none" stroke="#CDBE9F" stroke-width="4"/>`,
 bol:PIEZAS.bol,
 varillas:PIEZAS.varillas,
 bascula:PIEZAS.bascula,
 guante:PIEZAS.guante,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 tenedor:SERVICIO.tenedor
};
const ic=pieza(IC);

/* ================= Los 9 pasos ================= */
// Trituradora: recipiente redondo y bajo con cuchillas y, encima, el motor con su botón. (0,0) es el centro de la base
const VASO_TR='M-116 -132 H116 L102 -12 Q100 0 88 0 H-88 Q-100 0 -102 -12Z';
const cuchillas=g=>[[-24,1],[-66,-1]].map(([y,l])=>{const c=Math.cos(g+(l>0?0:.9)),w=(c<0?-1:1)*(34+42*Math.abs(c));return `<path d="M${-w} ${y-13*l} Q${-w*.45} ${y-11*l} 0 ${y-8} L${w*.5} ${y-3*l} Q${w*.85} ${y+3*l} ${w} ${y+13*l} Q${w*.45} ${y+11*l} 0 ${y+8} L${-w*.5} ${y+3*l} Q${-w*.85} ${y-3*l} ${-w} ${y-13*l}Z" fill="#D5D8DB" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`}).join('')+`<path d="M0 -130 V-10" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M0 -128 V-12" stroke="#B9B1A8" stroke-width="6" stroke-linecap="round"/>`;
const motor=(p=0,on=0)=>`<path d="M-124 -154 H124 V-134 Q124 -130 118 -130 H-118 Q-124 -130 -124 -134Z" fill="#4A4A4A" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-24 -266 V${-282+p*12} Q-24 ${-292+p*12} 0 ${-292+p*12} Q24 ${-292+p*12} 24 ${-282+p*12} V-262Z" fill="${on?'#12923C':'#A32D2D'}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-72 -154 V-206 Q-72 -268 0 -268 Q72 -268 72 -206 V-154Z" fill="#E5DFD7" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M-50 -172 V-204 Q-50 -240 -18 -248" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`;
IC.trituradora=`<g transform="translate(0 56) scale(.39)"><path d="${VASO_TR}" fill="#fff" stroke="${K}" stroke-width="11" stroke-linejoin="round"/>${cuchillas(0)}${motor()}</g>`;
function triturar(t,s){
  const x=230,by=446,g=lin(t,.03,.32),baja=tramo(t,.36,.46),p=tramo(t,.5,.53)*(1-tramo(t,.84,.87)),on=t>.52&&t<.85,m=tramo(t,.54,.82),vib=on?Math.sin(s*50)*1.6:0;
  const SITIO=[[-58,-28,10],[56,-28,-14],[-22,-30,30],[24,-34,8],[-50,-76,-20],[48,-78,12],[0,-84,-6]];
  const ga=SITIO.map(([dx,y,r],i)=>{const v=lin(g*7,i,i+1);return v<=0?'':galleta(x+dx+(on?Math.sin(s*30+i*2)*12:0),by+mez(-480,y,v*v)+(on?Math.cos(s*26+i*3)*14:0),r+(on?s*300:(1-v)*90),.92*(1-m))}).join('');
  const al=mez(0,72,m),polvo=m>0?`<path d="M${x-130} ${by} V${by-al+8} Q${x-50} ${by-al-8+(on?Math.sin(s*20)*6:0)} ${x} ${by-al-10} Q${x+50} ${by-al-6} ${x+130} ${by-al+8} V${by}Z" fill="rgb(${POLVO})" stroke="#B98A4C" stroke-width="3" opacity=".94"/>${rep(34,i=>`<circle cx="${x-92+(i*.618%1)*184}" cy="${by-al+14+(i*.755%1)*54}" r="2.8" fill="#B98A4C"/>`)}`:'';
  return `<clipPath id="tz"><path transform="translate(${x} ${by})" d="${VASO_TR}"/></clipPath><g transform="translate(${vib} 0)"><path transform="translate(${x} ${by})" d="${VASO_TR}" fill="#fff" fill-opacity=".6"/><g transform="translate(${x} ${by})">${cuchillas(on?s*38:.2)}</g>${t>.36?`<g clip-path="url(#tz)">${ga}${polvo}</g>`:ga}<path transform="translate(${x} ${by})" d="${VASO_TR}" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>${baja>0?`<g transform="translate(${x} ${by-(1-baja)*330})">${motor(p,on)}</g>`:''}</g>
  ${on?`<path d="M${x-104} 220 l-20 -12 M${x-108} 246 h-24 M${x+104} 220 l20 -12 M${x+108} 246 h24" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`:''}
  ${ic('galletas',596,92,1.1)}${txt(596,200,'200 g',54,'middle')}${txt(596,248,'1 paquete',38,'middle')}${txt(596,308,'Como polvo',42,'middle',K,tramo(t,.54,.62))}${sello(596,378,lin(t,.9,.95))}`;
}
// Molde bajo visto en corte: papel, galleta, mantequilla y la forma de la base
const CX=270, FON=440, ALTOM=128, SUELO=24, PARED=26, MEDIA=50;
const XS=[-150,-142,-133,-124.5,-123.5,...[...Array(23)].map((_,i)=>-110+i*10),123.5,124.5,133,142,150];
const perfil=(h,col)=>`<path d="M${CX-150} ${FON} ${XS.map(x=>`L${CX+x} ${FON-h(x)}`).join(' ')} L${CX+150} ${FON}Z" fill="${col}" stroke="#7E4F20" stroke-width="4" stroke-linejoin="round"/>`;
const final=x=>Math.abs(x)>=124?MEDIA:SUELO, monton=k=>x=>k*(20+46*Math.cos(x/150*1.45));
const paredes=`<path d="M${CX-154} ${FON-ALTOM} V${FON+4} H${CX+154} V${FON-ALTOM}" fill="none" stroke="${K}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`;
function base(t,s){
  const pa=tramo(t,.02,.1),ga=lin(t,.13,.29),ma=lin(t,.33,.43),mz=lin(t,.46,.62),fo=tramo(t,.66,.82),mueve=mz>0&&mz<1;
  const h=x=>mez(monton(ga)(x)+(mueve?Math.sin(x*.09+s*9)*6:0),final(x),fo),col=color(POLVO,PASTA,mz);
  const cae=ga>0&&ga<1?rep(36,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${CX+((i*37)%110)-55}" cy="${mez(120,410,v)}" r="${3+i%3}" fill="rgb(${POLVO})" stroke="#B98A4C" stroke-width="1.2"/>`}):'';
  const cu=mueve?`<g transform="translate(${CX+Math.sin(s*6)*80} ${300+Math.cos(s*6)*6}) rotate(${Math.sin(s*6)*10}) scale(2.2)">${TARTA.espatula}</g>`:'';
  const o=tramo(t,.8,.86);
  return `${cae}${ma>0&&ma<1?ic('mantequilla',CX,mez(110,384,ma*ma),1.4,ma*20,1-lin(ma,.85,1)):''}${cu}
  <g transform="translate(0 ${(1-pa)*-260})" opacity="${pa}"><path d="M${CX-146} ${FON-4} H${CX+146}" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M${CX-146} ${FON-4} H${CX+146}" stroke="${PAPEL}" stroke-width="8" stroke-linecap="round"/></g>
  ${ga>0?perfil(h,col):''}${paredes}
  <g opacity="${tramo(t,.62,.68)}"><path d="M${CX-176} ${FON-ALTOM/2} H${CX+172}" stroke="${K}" stroke-width="5" stroke-dasharray="14 11"/>${txt(CX-184,FON-ALTOM/2+14,'½',44,'end')}</g>
  ${o>0?`<g opacity="${o}"><path d="M${CX-123} ${FON-SUELO-20} h20 v20" fill="none" stroke="#0E7A32" stroke-width="6"/>${txt(CX-94,FON-SUELO-8,'90°',32,'start','#0E7A32')}</g>`:''}
  ${[['papel','Papel',.02],['galletas','200 g',.12],['mantequilla','75 g',.32]].map(([n,c,m],i)=>{const q=mez(.28,1,tramo(t,m,m+.05));return ic(n,512,76+i*94,.76,0,q)+txt(568,91+i*94,c,42,'start',K,q)}).join('')}${sello(600,372,lin(t,.9,.95))}`;
}
function congelar(t,s){
  const e=tramo(t,.06,.34),f=tramo(t,.38,.8);
  const M=`<g transform="translate(${mez(640,250,e)} 300) scale(.72)"><path d="M-150 90 V42 H-124 V68 H124 V42 H150 V90Z" fill="${color(PASTA,[214,190,170],f)}" stroke="#7E4F20" stroke-width="5" stroke-linejoin="round"/><path d="M-156 -32 V95 H156 V-32" fill="none" stroke="${K}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/></g>`;
  return `<rect x="60" y="66" width="380" height="384" rx="20" fill="#fff" stroke="${K}" stroke-width="9"/><rect x="86" y="92" width="328" height="332" rx="12" fill="${color([222,238,245],[190,222,236],f)}" stroke="${K}" stroke-width="6"/><path d="M90 374 H410" stroke="${K}" stroke-width="7"/><path d="M92 98 q14 26 30 6 q16 24 34 2 q18 26 36 2 q20 22 38 0 q18 26 40 0 q20 24 40 2 q16 20 32 -2 q16 20 34 0 q14 18 34 -8Z" fill="#fff" opacity="${mez(.4,1,f)}"/>
  ${M}${rep(12,i=>{const v=(s*.35+i*.137)%1;return `<circle cx="${110+(i*71)%280}" cy="${mez(120,360,v)}" r="${3+i%3*1.5}" fill="#fff" opacity="${f}"/>`})}
  <g opacity="${tramo(t,.3,.38)}"><g transform="translate(610 170) scale(1.3)" stroke="#3E8FB5" stroke-width="11" stroke-linecap="round" fill="none">${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 -62 V62 M-16 -50 L0 -34 L16 -50 M-16 50 L0 34 L16 50"/>`).join('')}</g>${txt(610,312,'Al congelador',42,'middle')}</g>${sello(610,384,lin(t,.84,.9))}`;
}
// Todo en el mismo bol: primero los cuatro ingredientes y, ya mezclados, los huevos
const COSAS=[['queso','600 g'],['vainilla','30 ml'],['condensada','100 g'],['nata','400 ml'],['huevos','3']], CORTE=.66;
const mezcla=batir([{k:'pieza',i:'queso',alto:58,c:[255,252,244]},{k:'chorro',i:'vainilla',col:'#6b4420',gr:9,alto:6,c:[252,244,226]},{k:'chorro',d:PIEZAS.condensada,col:'#FFF1CF',gr:24,alto:14,c:[255,247,226]},{k:'chorro',d:NATA,col:'#fff',gr:24,alto:44,c:[255,249,234]}],{c:CREMA,sube:0,varillas:1,sigue:1,lista:1});
const huevos=batir([{k:'huevo',num:3,alto:18,c:[254,238,190]}],{base:{n:318,c:CREMA},c:[255,240,198],sube:0,varillas:1,lista:1});
function crema(t,s){
  const u=t/CORTE,w=(t-CORTE)/(1-CORTE);
  return (t<CORTE?mezcla(u,s):huevos(w,s))+COSAS.map(([n,q],i)=>{const m=i<4?i*.14*CORTE:CORTE,o=mez(.28,1,tramo(t,m,m+.03));return ic(n,530,60+i*82,.66,0,o)+txt(580,75+i*82,q,42,'start',K,o)}).join('')+sello(724,388,lin(w,.92,.98));
}
const enMolde=`<path d="M100 450 V402 H163 L165 428 H435 L437 402 H500 V450Z" fill="rgb(${PASTA})" stroke="#7E4F20" stroke-width="4" stroke-linejoin="round"/>`;
// Recién horneada: 2 horas fuera, sobre la mesa, mientras se le va el vapor. Después, a la nevera
function enfriar(t,s){
  const k=lin(t,.06,.5),d=tramo(t,.56,.62),e=tramo(t,.64,.82),v=1-tramo(k,.3,.95),Y=FON-ALTOM+34;
  const vapor=v>.02?[-80,0,80].map((x,i)=>{const o=Math.sin(s*2.4+i*1.7)*10,y=Y-34-((s*16+i*13)%22);return `<path d="M${CX+x} ${y} q${-22+o} -28 0 -56 q${22-o} -28 0 -56" fill="none" stroke="#8C7F72" stroke-width="9" stroke-linecap="round" opacity="${v*.8}"/>`}).join(''):'';
  const tarta=`<path d="M${CX-150} ${FON} V${Y} H${CX+150} V${FON}Z" fill="#FFF0C8"/><path d="M${CX-150} ${Y} H${CX+150} V${Y+13} H${CX-150}Z" fill="#E9B467"/>${perfil(final,`rgb(${PASTA})`)}${paredes}`;
  if(d<.5)return `<g opacity="${1-d*2}">${tarta}${vapor}${reloj(626,206,k,Math.floor(2*k+.001),'horas')}${txt(626,388,'Fuera',46,'middle')}</g>`;
  return `<g opacity="${d*2-1}"><rect x="60" y="50" width="380" height="400" rx="20" fill="#fff" stroke="${K}" stroke-width="9"/><rect x="86" y="76" width="328" height="348" rx="12" fill="#E3F1F7" stroke="${K}" stroke-width="6"/><path d="M96 86 H404 L360 128 H140Z" fill="#FFF6CF"/><path d="M90 206 H410 M90 382 H410" stroke="${K}" stroke-width="7"/>
  ${ic('nata',150,166,.58)}${ic('huevos',250,168,.6)}${ic('queso',350,170,.62)}<g transform="translate(${mez(690,250,e)} 376) scale(.72) translate(${-CX} ${-FON})">${tarta}</g>
  <g opacity="${tramo(t,.74,.8)}">${txt(622,130,'2 horas fuera',38,'middle')}<path d="M622 156 V206 m-18 -18 l18 18 l18 -18" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>${txt(622,262,'A la nevera',42,'middle')}</g></g>${sello(622,340,lin(t,.9,.95))}`;
}
// Ya fría: el dulce de leche se echa y se extiende por encima
function cubrir(t,s){
  const e=lin(t,.05,.32),k=lin(t,.4,.8),Y=FON-ALTOM+34,ob=1-tramo(t,.34,.4),cae=e>.12&&e<1,x0=CX-149,w=mez(120,298,k),al=mez(0,20,e),L=CX-90;
  const capa=e>0?`<path d="M${k>0?x0:mez(L-20,x0,e)} ${Y+3} ${k>0?`V${Y-20} H${x0+w-16} Q${x0+w} ${Y-18} ${x0+w} ${Y+3}`:`Q${L} ${Y-al*2.200} ${mez(L+20,x0+120,e)} ${Y+3}`}Z" fill="rgb(${DDL})" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${k>0?`<path d="M${x0+14} ${Y-11} H${x0+w-24}" stroke="#D08A48" stroke-width="5" stroke-linecap="round"/>`:''}`:'';
  return `<path d="M${CX-150} ${FON} V${Y} H${CX+150} V${FON}Z" fill="#FFF0C8"/><path d="M${CX-150} ${Y} H${CX+150} V${Y+13} H${CX-150}Z" fill="#E9B467"/>${perfil(final,`rgb(${PASTA})`)}${cae?`<path d="M${L} 176 V${Y-8}" stroke="rgb(${DDL})" stroke-width="22" stroke-linecap="round"/>`:''}${capa}${paredes}
  ${ob>0?`<g opacity="${ob}" transform="translate(${L+74} 132) rotate(${-62*tramo(t,.02,.09)})"><path d="M-80 -30 H80 C76 14 42 40 24 40 H-24 C-42 40 -76 14 -80 -30Z" fill="rgb(${DDL})" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`:''}
  ${k>0&&k<1?`<g transform="translate(${x0+w} ${Y-32}) rotate(70) scale(1.75)">${TARTA.espatula}</g>`:''}
  ${ic('dulce',620,120,1.35)}${txt(620,248,'300 g',54,'middle')}${txt(620,300,'Por encima',40,'middle')}${sello(620,374,lin(t,.88,.94))}`;
}

// Porción en triángulo: base de galleta con su pared, crema y dulce de leche
const PT=[-170,-150], PF=[70,-118], PB=[170,-184], AP=104, cp=(a,b,y0,y1,c)=>cara(a,b,y0,y1,c,AP);
const porcion=`${cp(PF,PB,0,1,'#F3D9A0')}${cp(PF,PB,.45,1,'#A86F3A')}${cp(PT,PF,0,1,'#FFF3D2')}<path d="M${PT[0]} ${PT[1]+.82*AP} L46 ${PF[1]-3+.82*AP} V${PF[1]-3+.45*AP} L${PF[0]} ${PF[1]+.45*AP} V${PF[1]+AP} L${PT[0]} ${PT[1]+AP}Z" fill="rgb(${PASTA})" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M${PT} L${PF} L${PB} v18 q-8 12 -18 8 q-10 8 -20 8 q-14 10 -24 6 L${PF[0]} ${PF[1]+17} q-20 14 -40 0 q-24 14 -46 -4 q-26 12 -48 -4 q-26 10 -50 -5 q-30 8 -56 -10Z" fill="rgb(${DDL})" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M${PT} L${PF} L${PB}Z" fill="#C47834" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
const servir=servirEn(`<g transform="translate(0 40) scale(.84)">${porcion}</g>`);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 encender:{f:conPausa(encender),seg:5,quieto:.9,a:'Un horno se enciende y sube hasta 180 grados.'},
 triturar:{f:conPausa(triturar),seg:7,quieto:.98,a:'Un paquete de 200 gramos de galletas digestive cae en la trituradora, se pone el motor encima y se pulsa el botón hasta que las galletas parecen polvo.'},
 base:{f:conPausa(base),seg:11,quieto:.98,a:'En un molde bajo con papel de horno en el fondo se mezclan la galleta y 75 gramos de mantequilla. La pasta forma una base plana y una pared que no llega a la mitad del molde, con la esquina en ángulo recto.'},
 congelar:{f:conPausa(congelar),seg:6,quieto:.98,a:'El molde con la base de galleta se mete en el congelador.'},
 crema:{f:conPausa(crema,1.05),seg:13,quieto:.98,a:'Caen al bol 600 gramos de queso, 30 mililitros de vainilla, 100 gramos de leche condensada y 400 mililitros de nata, y se mezclan con varillas de mano. En el mismo bol se añaden después 3 huevos y se bate otra vez.'},
 hornear:{f:alHorno({min:40,masa:[255,240,198],hecho:[226,160,84],alto:6,lleno:362,base:enMolde,forma:'M-165 -36 H165 L157 66 H-157Z',altoMolde:46}),seg:9,quieto:.72,a:'La crema llena un molde bajo con la base de galleta y se hornea a 180 grados durante 40 minutos.'},
 enfriar:{f:conPausa(enfriar),seg:9,quieto:.98,a:'La tarta se enfría 2 horas fuera, a temperatura ambiente y dentro del molde. Después se mete en la nevera.'},
 dulce:{f:conPausa(dulce),seg:10,quieto:.5,a:'El dulce de leche se calienta tapado en el microondas 30 segundos, se remueve y se calienta otros 30. Quema mucho.'},
 cubrir:{f:conPausa(cubrir),seg:7,quieto:.98,a:'Los 300 gramos de dulce de leche caliente se echan sobre la tarta, dentro del molde, y se extienden con una espátula por encima.'},
 servir:{f:servir,seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una porción de cheesecake con dulce de leche, una servilleta y un tenedor.'}
};
