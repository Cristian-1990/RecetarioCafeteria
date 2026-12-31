import { lin, tramo, mez, color, rep, txt } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G, o, etiqueta, columna } from './tostada-pintada.js';
import { RELLENO, cuchara } from './relleno-pintado.js';
import { P, suelto, TENEDOR, VASO_TR, cuchillas, motor, pieza, raya, en, sombra, escena, lista, conPausa, vapor,
  crono, encender, enElBol, alHorno, cara, servir, BOTELLA, TERRON } from './tarta-pintada.js';

const POLVO=[222,180,120], PASTA=[186,128,70], CREMA=[255,246,222];

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const galleta=(x,y,r=0,e=1,op=1)=>en(x,y,`<circle cx="1" cy="4" r="26" fill="#8A5320"/><circle r="26" fill="${G('galletaMasa')}" ${o(D,3)}/><circle r="20" fill="none" ${o('#F0C487',2)} opacity=".7"/>${raya('M-10 -8h.1M0 -12h.1M10 -8h.1M-10 7h.1M0 11h.1M10 7h.1M0 0h.1','#6E3E16',4.5)}${raya('M-18 -8Q-14 -18 -5 -20','#FFE7BE',3.5,.8)}`,e,r,op);
const IC={
 galletas:A.galletas, mantequilla:T.mantequilla, queso:A.quesoUntar, vainilla:A.vainilla, condensada:T.condensada, nata:A.nataLiquida, dulce:A.dulce, huevos:A.huevos,
 trituradora:suelto(P.trituradora), molde:suelto(P.moldeBajo), micro:suelto(P.micro), cuchara:RELLENO.cuchara, papel:suelto(P.papel), bol:RELLENO.bol,
 varillas:suelto(P.varillas,28,.98), espatula:suelto(P.espatula,30,.95), bascula:suelto(P.bascula), guante:suelto(P.guante),
 bandeja:RELLENO.bandeja, mantel:RELLENO.mantel, servilleta:RELLENO.servilleta, tenedor:TENEDOR
};

/* ================= Los pasos ================= */
const SITIO=[[-58,-28,10],[56,-28,-14],[-22,-30,30],[24,-34,8],[-50,-76,-20],[48,-78,12],[0,-84,-6]];
function triturar(t,s){
  const x=290,by=446,g=lin(t,.03,.32),baja=tramo(t,.36,.46),p=tramo(t,.5,.53)*(1-tramo(t,.84,.87)),on=t>.52&&t<.85,m=tramo(t,.54,.82),vib=on?Math.sin(s*50)*1.6:0,al=mez(0,72,m);
  const ga=m<1?SITIO.map(([dx,y,r],i)=>{const v=lin(g*7,i,i+1);return v<=0?'':galleta(x+dx+(on?Math.sin(s*30+i*2)*12:0),by+mez(-520,y,v*v)+(on?Math.cos(s*26+i*3)*14:0),r+(on?s*300:(1-v)*90),.92*(1-m))}).join(''):'';
  const polvo=m>0?`<path d="M${x-130} ${by}V${by-al+8}Q${x-50} ${by-al-8+(on?Math.sin(s*20)*6:0)} ${x} ${by-al-10}Q${x+50} ${by-al-6} ${x+130} ${by-al+8}V${by}Z" fill="rgb(${POLVO})" ${o('#9C6E34',3)} opacity=".95"/>${rep(34,i=>`<circle cx="${x-92+(i*.618%1)*184}" cy="${by-al+14+(i*.755%1)*54}" r="2.8" fill="${i%2?'#9C6E34':'#FBE0B0'}"/>`)}`:'';
  return escena(`${sombra(x+6,450,118,14)}<clipPath id="tz"><path transform="translate(${x} ${by})" d="${VASO_TR}"/></clipPath><g transform="translate(${vib} 0)"><path transform="translate(${x} ${by})" d="${VASO_TR}" fill="#EAF6FB" fill-opacity=".72"/><g transform="translate(${x} ${by})">${cuchillas(on?s*38:.2)}</g>${t>.36?`<g clip-path="url(#tz)">${ga}${polvo}</g>`:ga}<g transform="translate(${x} ${by})"><path d="${VASO_TR}" fill="none" ${o(D,5)}/>${raya('M-98 -112L-88 -28','#fff',8,.75)}</g>${baja>0?`<g transform="translate(${x} ${by-(1-baja)*380})">${motor(p,on)}</g>`:''}</g>
  ${on?raya(`M${x-104} 220l-20 -12M${x-108} 246h-24M${x+104} 220l20 -12M${x+108} 246h24`,D,7):''}`,
  columna(IC,[['galletas','200 g']])+etiqueta(704,404,'Como polvo',tramo(t,.54,.62)),lin(t,.9,.95));
}
// Molde bajo visto en corte: papel, galleta, mantequilla y la forma de la base
const CX=300, FON=440, ALTOM=128, SUELO=24, PARED=50;
const XS=[-150,-142,-133,-124.5,-123.5,...[...Array(23)].map((_,i)=>-110+i*10),123.5,124.5,133,142,150];
const perfil=(h,col)=>{const d=`M${CX-150} ${FON}${XS.map(x=>`L${CX+x} ${FON-h(x)}`).join('')}L${CX+150} ${FON}Z`;return pieza(d,col,3.5)+`<path d="${d}" fill="${G('hondo')}"/>`+rep(26,i=>{const x=((i*.7549+.3)%1-.5)*284;return `<circle cx="${CX+x}" cy="${FON-4-((i*.5698+.1)%1)*Math.max(0,h(x)-9)}" r="2.6" fill="${i%2?'#7A4A1C':'#F0CB90'}"/>`})};
const final=x=>Math.abs(x)>=124?PARED:SUELO, monton=k=>x=>k*(20+46*Math.cos(x/150*1.45));
const paredes=(()=>{const d=`M${CX-155} ${FON-ALTOM}V${FON+5}H${CX+155} V${FON-ALTOM}`;return raya(d,D,13)+raya(d,'#C9D1D5',6)})();
const mesa=sombra(CX+6,FON+12,172,13);
function base(t,s){
  const pa=tramo(t,.02,.1),ga=lin(t,.13,.29),ma=lin(t,.33,.43),mz=lin(t,.46,.62),fo=tramo(t,.66,.82),mueve=mz>0&&mz<1,op=tramo(t,.8,.86);
  const h=x=>mez(monton(ga)(x)+(mueve?Math.sin(x*.09+s*9)*6:0),final(x),fo);
  return escena(`${mesa}${ga>0&&ga<1?rep(36,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${CX+((i*37)%110)-55}" cy="${mez(60,410,v)}" r="${3+i%3}" fill="rgb(${POLVO})" ${o('#9C6E34',1.2)}/>`}):''}${ma>0&&ma<1?en(CX,mez(60,384,ma*ma),MANTECA,1.3,ma*20,1-lin(ma,.85,1)):''}${mueve?`<g transform="translate(${CX+Math.sin(s*6)*80} ${300+Math.cos(s*6)*6}) rotate(${Math.sin(s*6)*10}) scale(2.2)">${P.espatula}</g>`:''}
  <g transform="translate(0 ${(1-pa)*-260})" opacity="${pa}">${raya(`M${CX-144} ${FON-4}H${CX+144}`,D,12)}${raya(`M${CX-144} ${FON-4}H${CX+144}`,'#FBF4E2',7)}</g>${ga>0?perfil(h,color(POLVO,PASTA,mz)):''}${paredes}
  <g opacity="${tramo(t,.62,.68)}">${raya(`M${CX-140} ${FON-ALTOM/2}H${CX+140}`,'#fff',8,.9)}${raya(`M${CX-140} ${FON-ALTOM/2}H${CX+140}`,D,4).replace('/>',' stroke-dasharray="14 12"/>')}${etiqueta(CX-226,FON-ALTOM/2,'Mitad')}</g>
  ${op>0?`<g opacity="${op}">${raya(`M${CX-123} ${FON-SUELO-20}h20v20`,'#0E7A32',6)}${etiqueta(CX-44,FON-SUELO-28,'90°')}</g>`:''}`,
  columna(IC,[['papel','Papel',.02],['galletas','200 g',.12],['mantequilla','75 g',.32]],t),lin(t,.9,.95));
}
const MANTECA=`${pieza('M-50 2L-26 -24H52L30 2Z','#FFF0A0')}${pieza('M-50 2H30V38H-50Z','#F9D55A')}${pieza('M30 2L52 -24V12L30 38Z','#DDAE30')}${raya('M-42 11H20','#fff',4,.6)}`;
function congelar(t,s){
  const e=tramo(t,.06,.34),f=tramo(t,.38,.8);
  const molde=`<g transform="translate(${mez(720,280,e)} 300) scale(.72)">${pieza('M-150 90V42H-124V68H124V42H150V90Z',color(PASTA,[206,180,160],f),4)}${raya('M-156 -32V95H156V-32',D,14)}${raya('M-156 -32V95H156V-32','#C9D1D5',7)}</g>`;
  return escena(`<g transform="translate(60 0)">${sombra(288,452,206,16)}<rect x="90" y="56" width="380" height="394" rx="24" fill="${G('loza')}" ${o(D,6)}/><rect x="116" y="84" width="328" height="340" rx="14" fill="${color([222,238,245],[176,214,232],f)}" ${o(D,5)}/>${raya('M120 374H440',D,9)}${raya('M120 374H440','#EEF6FA',4)}<path d="M120 90H440V104q-14 26 -30 6q-16 24 -34 2q-18 26 -36 2q-20 22 -38 0q-18 26 -40 0q-20 24 -40 2q-16 20 -32 -2q-16 20 -34 0q-14 18 -36 -8Z" fill="#fff" opacity="${mez(.5,1,f)}"/>${raya('M136 130V340','#fff',8,.5)}
  ${molde}${rep(12,i=>{const v=(s*.35+i*.137)%1;return `<circle cx="${140+(i*71)%280}" cy="${mez(120,360,v)}" r="${3+i%3*1.5}" fill="#fff" opacity="${f}"/>`})}</g>`,
  `<g opacity="${tramo(t,.3,.38)}"><circle cx="690" cy="200" r="92" fill="${G('blancoDentro')}" ${o(D,5)}/><g transform="translate(690 200) scale(1.1)">${[0,60,120].map(a=>`<g transform="rotate(${a})">${raya('M0 -62V62M-16 -50L0 -34L16 -50M-16 50L0 34L16 50','#2F86B0',10)}</g>`).join('')}</g>${etiqueta(690,336,'Congelar')}</g>`,lin(t,.84,.9));
}
// Todo en el mismo bol: primero los cuatro ingredientes y, ya mezclados, los huevos
const CORTE=.66;
const COSAS=[['queso','600 g'],['vainilla','30 ml'],['condensada','100 g'],['nata','400 ml'],['huevos','3']].map(([n,q],i)=>[n,q,i<4?.02+i*.14*CORTE:CORTE]);
const mezcla=enElBol([{k:'pieza',d:TERRON,alto:58,c:[255,252,244]},{k:'chorro',d:BOTELLA,col:'#5E3416',gr:9,alto:6,c:[252,244,226]},{k:'chorro',d:T.condensada,col:'#FFF1CF',gr:22,alto:14,c:[255,247,226]},{k:'chorro',d:A.nataLiquida,col:'#FFFDF6',gr:22,alto:44,c:[255,249,234]}],{c:CREMA,sube:0,varillas:1,sigue:1});
const huevos=enElBol([{k:'huevo',num:3,alto:18,c:[254,238,190]}],{base:{n:318,c:CREMA},c:[255,240,198],sube:0,varillas:1});
const crema=(t,s)=>escena(t<CORTE?mezcla(t/CORTE,s):huevos((t-CORTE)/(1-CORTE),s),lista(IC,COSAS,t),lin((t-CORTE)/(1-CORTE),.92,.98));
const enMolde=`${pieza('M130 450V402H173L175 428H445L447 402H490V450Z',G('galletaMasa'),3.5)}`;

// La tarta ya cuajada dentro del molde
const YT=FON-ALTOM+34, cuajada=`${mesa}<path d="M${CX-150} ${FON}V${YT}H${CX+150}V${FON}Z" fill="${G('tarta')}"/><path d="M${CX-150} ${YT}H${CX+150}V${YT+14}H${CX-150}Z" fill="#E5AC5E"/>${raya(`M${CX-140} ${YT+4}H${CX+140}`,'#F7D08E',4)}${perfil(final,`rgb(${PASTA})`)}`;
// Recién horneada: 2 horas fuera, sobre la mesa, mientras se le va el vapor
function enfriar(t,s){
  const k=lin(t,.08,.82);
  return escena(`${cuajada}${paredes}${[-70,70].map(x=>vapor(CX+x,YT-30,1-tramo(k,.3,.95),s)).join('')}`,crono(668,210,k,Math.floor(2*k+.001),'horas',1,1.2)+etiqueta(668,358,'Temperatura')+etiqueta(668,412,'ambiente'),lin(t,.88,.94));
}
// Dulce de leche: 30 segundos, remover y otros 30, siempre tapado
const TAPA=`<path d="M-88 -2Q-80 -46 0 -50Q80 -46 88 -2Z" fill="${G('tapa')}" fill-opacity=".85" ${o(D,4)}/>${raya('M-58 -18Q-46 -34 -20 -39','#fff',5,.8)}<circle cy="-54" r="9" fill="${G('acero')}" ${o(D,4)}/>`;
const CUENCO_DDL=ola=>`${pieza('M-80 -4H80C76 40 42 66 24 66H-24C-42 66 -76 40 -80 -4Z',G('loza'),4)}<ellipse cy="-4" rx="80" ry="15" fill="#FFFDF6" ${o(D,4)}/><ellipse cy="-2" rx="68" ry="10.500" fill="${G('dulceLeche')}" ${o('#7A3C10',2)}/>${raya(`M-46 -3q15 ${ola} 30 0t30 0t30 0`,'#F6C48A',4)}`;
const micro=(on,dentro,seg,s)=>`${sombra(272,452,226,14)}${raya('M96 444v6M444 444v6',D,18)}<rect x="50" y="130" width="440" height="312" rx="22" fill="${G('loza')}" ${o(D,6)}/>${raya('M76 143H330','#fff',6)}<rect x="76" y="160" width="290" height="256" rx="16" fill="#4A3A32" ${o(D,5)}/><rect x="76" y="160" width="290" height="256" rx="16" fill="${G('calor')}" opacity="${on*.8}"/><ellipse cx="221" cy="396" rx="116" ry="12" fill="#EAF6FB" fill-opacity=".85" ${o(D,4)}/>${dentro}${on?rep(3,i=>raya(`M${106+i*92} ${188+Math.sin(s*7+i)*5}q14 -18 28 0t28 0`,'#FFF3C4',7)):''}<path d="M96 380L186 164H224L96 416Z" fill="#fff" opacity=".12"/><rect x="386" y="162" width="86" height="58" rx="10" fill="${G('negro')}" ${o(D,4)}/>${txt(429,205,seg,40,'middle','#FFD98A')}<circle cx="429" cy="276" r="24" fill="${G('acero')}" ${o(D,5)}/>${raya('M429 274V258',D,6)}<rect x="396" y="338" width="66" height="42" rx="12" fill="${G('tomate')}" ${o(D,4)}/>`;
function dulce(t,s){
  const f1=lin(t,.1,.32),f2=lin(t,.68,.9),fuera=tramo(t,.35,.41)*(1-tramo(t,.6,.66)),on=(f1>0&&f1<1)||(f2>0&&f2<1)?1:0,rem=t>.42&&t<.59;
  const bol=(y,q,re)=>`<g transform="translate(221 ${y})">${CUENCO_DDL(re?Math.sin(s*7)*12:-7)}${re?`<clipPath id="cu"><path d="M-120 -200H120V-4H-120Z"/></clipPath><g clip-path="url(#cu)"><g transform="translate(${Math.sin(s*7)*34} -46) rotate(${Math.sin(s*7)*9}) scale(1.5)">${cuchara}</g></g>`:''}<g transform="translate(0 ${-q*120}) rotate(${q*8})" opacity="${1-q}">${TAPA}</g></g>`;
  const fila=([c,m,k],i)=>{const op=mez(.4,1,tramo(t,m,m+.04)),y=84+i*84;return `<g opacity="${op}"><circle cx="570" cy="${y}" r="26" fill="${k>=1?'#12923C':'#FFF9EA'}" ${o(k>=1?'#fff':D,4)}/>${k>=1?raya(`M558 ${y}l9 10l15 -19`,'#fff',7):txt(570,y+11,i+1,30,'middle','#111')}${etiqueta(694,y,c)}</g>`};
  return escena(`${fuera<1?`<g opacity="${1-fuera}">${micro(on,bol(326,0,false),on?Math.ceil(30*(1-(f1<1?f1:f2))):0,s)}</g>`:''}${fuera>0?`<g opacity="${fuera}" transform="translate(270 340) scale(1.6) translate(-221 -330)">${sombra(224,404,70,9)}${bol(338,tramo(t,.36,.42)*(1-tramo(t,.58,.63)),rem)}</g>`:''}`,
  `${[['30 seg',.06,f1],['Remueve',.38,lin(t,.42,.59)],['30 seg',.64,f2]].map(fila).join('')}<g><rect x="532" y="338" width="256" height="112" rx="22" fill="#A32D2D" ${o('#fff',4)}/>${txt(660,384,'Tapado siempre',28,'middle','#fff')}${txt(660,426,'¡Quema mucho!',28,'middle','#fff')}</g>`,lin(t,.93,.98));
}
// Ya fría: el dulce de leche se echa y se extiende por encima
function cubrir(t,s){
  const e=lin(t,.05,.32),k=lin(t,.4,.8),ob=1-tramo(t,.34,.4),cae=e>.12&&e<1,x0=CX-149,w=mez(120,298,k),al=mez(0,20,e),L=CX-90;
  const manto=e>0?pieza(`M${k>0?x0:mez(L-20,x0,e)} ${YT+3}${k>0?`V${YT-20}H${x0+w-16}Q${x0+w} ${YT-18} ${x0+w} ${YT+3}`:`Q${L} ${YT-al*2.2} ${mez(L+20,x0+120,e)} ${YT+3}`}Z`,G('dulceLeche'),4)+(k>0?raya(`M${x0+14} ${YT-12}H${x0+w-24}`,'#F6C48A',5):''):'';
  return escena(`${cuajada}${cae?raya(`M${L} 160V${YT-8}`,'#7A3C10',26)+raya(`M${L} 160V${YT-8}`,'#C27230',20)+raya(`M${L-4} 170V${YT-14}`,'#F6C48A',4):''}${manto}${paredes}${ob>0?`<g opacity="${ob}" transform="translate(${L+78} 118) rotate(${-62*tramo(t,.02,.09)})">${CUENCO_DDL(-7)}</g>`:''}${k>0&&k<1?`<g transform="translate(${x0+w} ${YT-32}) rotate(70) scale(1.75)">${P.espatula}</g>`:''}`,
  columna(IC,[['dulce','300 g']]),lin(t,.88,.94));
}

/* ================= La porción servida ================= */
// Porción en triángulo: base de galleta con su pared, crema y dulce de leche
const PT=[-170,-150], PF=[70,-118], PB=[170,-184], AP=104;
export const porcion=`<g transform="translate(0 32) scale(.86)">${cara(PF,PB,0,1,'#E8CB90',AP)}${cara(PF,PB,.45,1,'#8E5722',AP)}${cara(PT,PF,0,1,G('tarta'),AP)}${raya(`M${PT[0]+30} ${PT[1]+52}h.1M-90 -92h.1M-40 -80h.1M10 -84h.1M-60 -104h.1`,'#E3C88E',5)}
  ${pieza(`M${PT[0]} ${PT[1]+.82*AP}L46 ${PF[1]-3+.82*AP}V${PF[1]-3+.45*AP}L${PF[0]} ${PF[1]+.45*AP}V${PF[1]+AP}L${PT[0]} ${PT[1]+AP}Z`,G('galletaMasa'),4)}${raya('M-140 -54h.1M-100 -48h.1M-60 -46h.1M-20 -38h.1M20 -34h.1M58 -40h.1M56 -58h.1','#F0CB90',5)}
  ${pieza(`M${PT}L${PF}L${PB}v18q-8 12 -18 8q-10 8 -20 8q-14 10 -24 6L${PF[0]} ${PF[1]+17}q-20 14 -40 0q-24 14 -46 -4q-26 12 -48 -4q-26 10 -50 -5q-30 8 -56 -10Z`,'#A85A20',4)}${pieza(`M${PT}L${PF}L${PB}Z`,G('dulceLeche'),4)}${raya('M-104 -150Q-20 -148 60 -134M-20 -160Q50 -164 116 -164','#F6C48A',5,.85)}</g>`;

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 encender:{f:conPausa(encender),seg:5,quieto:.9,a:'Un horno se enciende y sube hasta 180 grados.'},
 triturar:{f:conPausa(triturar),seg:7,quieto:.98,a:'Un paquete de 200 gramos de galletas digestive cae en la trituradora, se pone el motor encima y se pulsa el botón hasta que las galletas parecen polvo.'},
 base:{f:conPausa(base),seg:11,quieto:.98,a:'En un molde bajo con papel de horno en el fondo se mezclan la galleta y 75 gramos de mantequilla. La pasta forma una base plana y una pared que no llega a la mitad del molde, con la esquina en ángulo recto.'},
 congelar:{f:conPausa(congelar),seg:6,quieto:.98,a:'El molde con la base de galleta se mete en el congelador.'},
 crema:{f:conPausa(crema,1.05),seg:13,quieto:.98,a:'Caen al bol 600 gramos de queso, 30 mililitros de vainilla, 100 gramos de leche condensada y 400 mililitros de nata, y se mezclan con varillas de mano. En el mismo bol se añaden después 3 huevos y se bate otra vez.'},
 hornear:{f:alHorno({min:40,masa:[255,240,198],hecho:[226,160,84],alto:16,lleno:362,base:enMolde,forma:'M-165 -36H165L157 66H-157Z',altoMolde:46}),seg:9,quieto:.72,a:'La crema llena un molde bajo con la base de galleta y se hornea a 180 grados durante 40 minutos.'},
 enfriar:{f:conPausa(enfriar),seg:6,quieto:.98,a:'La tarta se enfría 2 horas a temperatura ambiente, dentro del molde. El vapor desaparece.'},
 dulce:{f:conPausa(dulce),seg:10,quieto:.5,a:'El dulce de leche se calienta tapado en el microondas 30 segundos, se remueve y se calienta otros 30. Quema mucho.'},
 cubrir:{f:conPausa(cubrir),seg:7,quieto:.98,a:'Los 300 gramos de dulce de leche caliente se echan sobre la tarta, dentro del molde, y se extienden con una espátula por encima.'},
 servir:{f:servir(porcion),seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una porción de cheesecake con dulce de leche, una servilleta y un tenedor.'}
};
