import { lin, tramo, mez, color, rep, K, st, pieza, txt, sello } from './comun.js';
import { PIEZAS } from './reposteria.js';
import { TARTA, encender, batir, conPausa, alHorno } from './bizcocho.js';
import { licuadora, iconoBlendtec } from './blendtec.js';

const POLVO=[222,180,120], PASTA=[186,128,70], CREMA=[255,246,222], PAPEL='#F4EBD8';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const galleta=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><circle r="26" fill="#DDA45E" ${st}/><path d="M-12 -9h.1M0 -13h.1M12 -9h.1M-12 7h.1M0 12h.1M12 7h.1M0 0h.1" stroke="#8a5320" stroke-width="5" stroke-linecap="round"/></g>`;
const papel=(w=1)=>`<path d="M${-46*w} -8 V40 Q0 58 ${46*w} 40 V-8" fill="${PAPEL}" ${st}/>`;
const IC={
 galletas:galleta(-22,-20)+galleta(24,-14)+galleta(0,24),
 mantequilla:TARTA.mantequilla,
 queso:TARTA.queso,
 vainilla:TARTA.vainilla,
 condensada:PIEZAS.condensada,
 huevos:TARTA.huevos,
 batidora:iconoBlendtec(''),
 espatula:TARTA.espatula,
 molde:TARTA.molde,
 papel:`${papel()}<path d="M-54 -24 H54 V0 H-54Z" fill="#fff" ${st}/><ellipse cx="-54" cy="-12" rx="7" ry="12" fill="#C9A877" ${st}/><path d="M-30 14 Q0 26 30 14 M-30 28 Q0 40 30 28" fill="none" stroke="#CDBE9F" stroke-width="4"/>`,
 bol:PIEZAS.bol,
 varillas:PIEZAS.varillas,
 bascula:PIEZAS.bascula,
 guante:PIEZAS.guante
};
const ic=pieza(IC);

/* ================= Los 7 pasos ================= */
function triturar(t,s){
  const x=230,g=lin(t,.04,.36),baja=1-tramo(t,.4,.48),on=t>.52&&t<.84,m=tramo(t,.54,.8),vib=on?Math.sin(s*50)*1.5:0;
  const SITIO=[[-26,290,10],[20,288,-14],[-10,262,30],[30,258,8],[-30,236,-20],[8,232,12]];
  const ga=SITIO.map(([dx,y,r],i)=>{const v=lin(g*6,i,i+1);return v<=0?'':galleta(x+dx+(on?Math.sin(s*30+i*2)*9:0),mez(-40,y,v*v)+(on?Math.cos(s*26+i*3)*12:0),r+(on?s*300:(1-v)*90),.86*(1-m))}).join('');
  const altura=mez(312,246,m),polvo=m>0?`<path d="M${x-90} 330 V${altura+8} Q${x-30} ${altura-6+(on?Math.sin(s*20)*5:0)} ${x} ${altura-10} Q${x+34} ${altura-4} ${x+90} ${altura+8} V330Z" fill="rgb(${POLVO})" stroke="#B98A4C" stroke-width="3"/>${rep(26,i=>`<circle cx="${x-60+(i*37)%120}" cy="${altura+10+(i*23)%52}" r="2.6" fill="#B98A4C"/>`)}`:'';
  const dentro=t>.38;
  return `${licuadora(x,baja*330,null,'#fff',polvo+(dentro?ga:''),'q1',vib,t>.4,'')}${dentro?'':ga}
  ${ic('galletas',590,110,1.25)}${txt(590,232,'200 g',56,'middle')}${txt(590,290,'Como polvo',44,'middle',K,tramo(t,.52,.6))}${sello(590,370,lin(t,.88,.94))}`;
}
// Molde visto en corte: papel, galleta, mantequilla y la forma de la base
const CX=270, FON=440, ALTOM=220, SUELO=30, PARED=26, MEDIA=88;
const XS=[-150,-142,-133,-124.5,-123.5,...[...Array(23)].map((_,i)=>-110+i*10),123.5,124.5,133,142,150];
const perfil=(h,col)=>`<path d="M${CX-150} ${FON} ${XS.map(x=>`L${CX+x} ${FON-h(x)}`).join(' ')} L${CX+150} ${FON}Z" fill="${col}" stroke="#7E4F20" stroke-width="4" stroke-linejoin="round"/>`;
const final=x=>Math.abs(x)>=124?MEDIA:SUELO, monton=(k)=>x=>k*(26+52*Math.cos(x/150*1.45));
function base(t,s){
  const pa=tramo(t,.02,.1),ga=lin(t,.13,.29),ma=lin(t,.33,.43),mz=lin(t,.46,.62),fo=tramo(t,.66,.82),mueve=mz>0&&mz<1;
  const h=x=>mez(monton(ga)(x)+(mueve?Math.sin(x*.09+s*9)*7:0),final(x),fo),col=color(POLVO,PASTA,mz);
  const cae=ga>0&&ga<1?rep(36,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${CX+((i*37)%110)-55}" cy="${mez(120,410,v)}" r="${3+i%3}" fill="rgb(${POLVO})" stroke="#B98A4C" stroke-width="1.2"/>`}):'';
  const cu=mueve?`<g transform="translate(${CX+Math.sin(s*6)*80} ${296+Math.cos(s*6)*8}) rotate(${Math.sin(s*6)*10}) scale(2.2)">${TARTA.espatula}</g>`:'';
  const o=tramo(t,.8,.86);
  return `${cae}${ma>0&&ma<1?ic('mantequilla',CX,mez(110,380,ma*ma),1.5,ma*20,1-lin(ma,.85,1)):''}${cu}
  <g transform="translate(0 ${(1-pa)*-260})" opacity="${pa}"><path d="M${CX-146} ${FON-4} H${CX+146}" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M${CX-146} ${FON-4} H${CX+146}" stroke="${PAPEL}" stroke-width="8" stroke-linecap="round"/></g>
  ${ga>0?perfil(h,col):''}<path d="M${CX-154} ${FON-ALTOM} V${FON+4} H${CX+154} V${FON-ALTOM}" fill="none" stroke="${K}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
  <g opacity="${tramo(t,.62,.68)}"><path d="M${CX-176} ${FON-ALTOM/2} H${CX+172}" stroke="${K}" stroke-width="5" stroke-dasharray="14 11"/>${txt(CX-184,FON-ALTOM/2+14,'½',44,'end')}</g>
  ${o>0?`<g opacity="${o}"><path d="M${CX-123} ${FON-SUELO-34} h34 v34" fill="none" stroke="#0E7A32" stroke-width="7"/>${txt(CX-78,FON-SUELO-14,'90°',40,'start','#0E7A32')}</g>`:''}
  ${[['papel','Papel',.02],['galletas','Galleta',.12],['mantequilla','Mantequilla',.32]].map(([n,c,m],i)=>{const q=mez(.28,1,tramo(t,m,m+.05));return ic(n,506,80+i*92,.68,0,q)+txt(552,92+i*92,c,33,'start',K,q)}).join('')}${sello(600,372,lin(t,.9,.95))}`;
}
function congelar(t,s){
  const e=tramo(t,.06,.34),f=tramo(t,.38,.8);
  const M=`<g transform="translate(${mez(640,250,e)} 300) scale(.72)"><path d="M-150 90 V6 H-124 V60 H124 V6 H150 V90Z" fill="${color(PASTA,[214,190,170],f)}" stroke="#7E4F20" stroke-width="5" stroke-linejoin="round"/><path d="M-156 -120 V95 H156 V-120" fill="none" stroke="${K}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/></g>`;
  return `<rect x="60" y="66" width="380" height="384" rx="20" fill="#fff" stroke="${K}" stroke-width="9"/><rect x="86" y="92" width="328" height="332" rx="12" fill="${color([222,238,245],[190,222,236],f)}" stroke="${K}" stroke-width="6"/><path d="M90 374 H410" stroke="${K}" stroke-width="7"/><path d="M92 98 q14 26 30 6 q16 24 34 2 q18 26 36 2 q20 22 38 0 q18 26 40 0 q20 24 40 2 q16 20 32 -2 q16 20 34 0 q14 18 34 -8Z" fill="#fff" opacity="${mez(.4,1,f)}"/>
  ${M}${rep(12,i=>{const v=(s*.35+i*.137)%1;return `<circle cx="${110+(i*71)%280}" cy="${mez(120,360,v)}" r="${3+i%3*1.5}" fill="#fff" opacity="${f}"/>`})}
  <g opacity="${tramo(t,.3,.38)}"><g transform="translate(610 170) scale(1.3)" stroke="#3E8FB5" stroke-width="11" stroke-linecap="round" fill="none">${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 -62 V62 M-16 -50 L0 -34 L16 -50 M-16 50 L0 34 L16 50"/>`).join('')}</g>${txt(610,312,'Al congelador',42,'middle')}</g>${sello(610,384,lin(t,.84,.9))}`;
}
const crema=batir([{k:'pieza',i:'queso',q:'600 g',n:'queso crema',alto:70,c:[255,252,244]},{k:'chorro',i:'vainilla',col:'#6b4420',gr:9,q:'30 ml',n:'vainilla',alto:8,c:[252,244,226]},{k:'chorro',d:PIEZAS.condensada,col:'#FFF1CF',gr:24,q:'100 g',n:'condensada',alto:18,c:[255,247,226]}],{c:CREMA,sube:0,varillas:1});
const huevos=batir([{k:'huevo',num:3,q:'3',n:'huevos',alto:24,c:[254,238,190]}],{base:{n:340,c:CREMA},c:[255,240,198],sube:8,varillas:1});
const enMolde=`<path d="M100 450 V392 H164 L168 424 H432 L436 392 H500 V450Z" fill="rgb(${PASTA})" stroke="#7E4F20" stroke-width="4" stroke-linejoin="round"/>`;

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 encender:{f:conPausa(encender),seg:5,quieto:.9,a:'Un horno se enciende y sube hasta 180 grados.'},
 triturar:{f:conPausa(triturar),seg:7,quieto:.98,a:'200 gramos de galletas digestive se trituran hasta que parecen polvo.'},
 base:{f:conPausa(base),seg:11,quieto:.98,a:'En el molde con papel de horno en el fondo se mezclan la galleta y la mantequilla. La pasta forma una base plana y una pared que no llega a la mitad del molde, con la esquina en ángulo recto.'},
 congelar:{f:conPausa(congelar),seg:6,quieto:.98,a:'El molde con la base de galleta se mete en el congelador.'},
 crema:{f:conPausa(crema),seg:11,quieto:.85,a:'Caen al bol 600 gramos de queso crema, 30 mililitros de vainilla y 100 gramos de leche condensada, y se mezclan con varillas de mano.'},
 huevos:{f:conPausa(huevos),seg:7,quieto:.8,a:'Se añaden tres huevos a la crema y se baten con las varillas de mano.'},
 hornear:{f:alHorno({min:40,masa:[255,240,198],hecho:[226,160,84],alto:8,lleno:346,base:enMolde}),seg:9,quieto:.72,a:'La crema llena el molde con la base de galleta y se hornea a 180 grados durante 40 minutos.'}
};
