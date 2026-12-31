import { lin, tramo, mez, color, rep, K, st, pieza, txt, sello } from './comun.js';
import { mesa } from './tostada.js';
import { PIEZAS, bolGrande, reloj } from './reposteria.js';
import { TARTA, AZ, batir, conPausa, alHorno, moldeFrente } from './bizcocho.js';
import { SERVICIO, servirEn } from './bandeja.js';
import { MOLDE_ALARGADO, engrasarConAceite, plano, tumbada } from './bizcocho-alargado.js';
import { dibujos as LIMON, cuencoCon, semilla, azar } from './juan-limon.js';

const nuez=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M0 -21 C14 -26 28 -16 26 -2 C32 10 18 24 0 20 C-18 24 -32 10 -26 -2 C-28 -16 -14 -26 0 -21Z" fill="#C08A4E" ${st}/><path d="M0 -19 V18 M-15 -13 Q-6 -6 -14 1 Q-6 7 -13 13 M15 -13 Q6 -6 14 1 Q6 7 13 13" fill="none" stroke="#6b4420" stroke-width="3" stroke-linecap="round"/></g>`;
const CANELA=`<g transform="rotate(-28)">${[-20,2,24].map(y=>`<path d="M-50 ${y-10} H46 V${y+10} H-50Z" fill="#A65A2A" ${st}/><path d="M46 ${y-10} q10 10 0 20 q-10 -10 0 -20" fill="#7a3d18" ${st}/><path d="M-38 ${y} H30" stroke="#7a3d18" stroke-width="3"/>`).join('')}<path d="M-6 -34 V38" stroke="#E9C98F" stroke-width="10"/></g>`, NUECES=nuez(-24,-16,-15)+nuez(26,-12,20)+nuez(0,26,0,1.1);

const PURE=[242,218,150], MORENO=[214,170,108], ACEITADA=[210,162,94], MASA=[186,128,76], HECHO=[142,86,44];
const LINO='#A5672A', AVENA='#F3E2BC', PULPA='#FBEBB8';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
// Plátano muy maduro: amarillo oscuro, casi todo con manchas negras
const maduro=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M-50 -36 L-38 -44 Q-22 6 42 2 Q54 4 48 18 Q20 42 -14 26 Q-44 10 -50 -36Z" fill="#D9A62A" ${st}/><path d="M-41 -20 Q-32 2 -20 10 M-6 14 Q8 20 24 14 M-22 20 Q-10 26 0 25 M32 8 H40" fill="none" stroke="#3B2412" stroke-width="7" stroke-linecap="round"/><path d="M-50 -36 L-38 -44" stroke="#3B2412" stroke-width="9" stroke-linecap="round"/></g>`;
const pelado=(x,y,r=0,e=1,o=1)=>o<=0?'':`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})" opacity="${o}"><path d="M-46 -26 Q-40 -38 -30 -28 Q-14 4 36 0 Q50 2 44 14 Q18 36 -14 22 Q-40 8 -46 -26Z" fill="${PULPA}" ${st}/><path d="M-32 -12 Q-18 14 24 14" fill="none" stroke="#DDBF72" stroke-width="4" stroke-linecap="round"/></g>`;
const lino=(x,y,r=0,e=1)=>`<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="${6.4*e}" ry="${3.6*e}" fill="${LINO}" stroke="#6E3F14" stroke-width="1.2"/>`;
const copo=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><ellipse rx="10" ry="7" fill="${AVENA}" stroke="#A98A4E" stroke-width="2.2"/><path d="M-6 0 H6" stroke="#A98A4E" stroke-width="2"/></g>`;
const media=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M0 -21 C14 -26 28 -16 26 -2 C32 10 18 24 0 20Z" fill="#E2B57C" ${st}/><path d="M15 -13 Q6 -6 14 1 Q6 7 13 13" fill="none" stroke="#6b4420" stroke-width="3.5" stroke-linecap="round"/></g>`;
const picada=(x,y,r=0,e=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-8 -3 L-1 -8 L8 -4 L6 6 L-5 7Z" fill="#D29A5B" stroke="#5B3817" stroke-width="2.6" stroke-linejoin="round"/>`;
const MONTON='M-44 2 Q-30 -26 -10 -28 Q2 -36 14 -28 Q32 -22 44 2Z';
const enMonton=[[-26,-8,20],[-12,-19,-30],[2,-9,60],[14,-20,10],[27,-8,-40],[-2,-25,0]];
const IC={
 platanos:maduro(-2,-24,0,.86)+maduro(2,22,0,.86),
 moreno:cuencoCon(`<path d="${MONTON}" fill="#B9793A" ${st}/><path d="M-24 -10h.1M-10 -18h.1M4 -8h.1M16 -20h.1M26 -8h.1" stroke="#E3B277" stroke-width="5" stroke-linecap="round"/>`),
 lino:cuencoCon(`<path d="${MONTON}" fill="#C98B49" ${st}/>${enMonton.map(p=>lino(...p,1.1)).join('')}`),
 amapola:LIMON.amapola,
 avena:cuencoCon(`<path d="${MONTON}" fill="#E8D09C" ${st}/>${enMonton.map(p=>copo(...p,.8)).join('')}`),
 aceite:TARTA.aceite,
 vainilla:TARTA.vainilla,
 harina:TARTA.harina,
 canela:CANELA,
 levadura:TARTA.levadura,
 sal:TARTA.sal,
 nueces:NUECES,
 bol:PIEZAS.bol,
 plato:`<rect x="-50" y="-50" width="100" height="100" rx="13" fill="#fff" ${st}/><rect x="-35" y="-35" width="70" height="70" rx="8" fill="#F7F4EE" stroke="#CFC8BC" stroke-width="3"/>`,
 batidora:TARTA.batidora,
 varillas:PIEZAS.varillas,
 colador:TARTA.colador,
 molde:MOLDE_ALARGADO,
 pincel:TARTA.pincel,
 bascula:PIEZAS.bascula,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 tenedor:SERVICIO.tenedor,
 cuchilloMesa:SERVICIO.cuchillo
};
const ic=pieza(IC);
const picadas=cuencoCon(`<path d="${MONTON}" fill="#C08A4E" ${st}/>${enMonton.map(p=>picada(...p,.9)).join('')}`);

/* ================= Los pasos ================= */
// Grifo: el agua sale por la boca, en (290, 96)
const grifo=o=>o<=0?'':`<g opacity="${o}"><path d="M150 -10 V26 Q150 40 164 40 H262 Q290 40 290 68 V84" fill="none" stroke="${K}" stroke-width="44" stroke-linejoin="round"/><path d="M150 -10 V26 Q150 40 164 40 H262 Q290 40 290 68 V80" fill="none" stroke="#C9CED2" stroke-width="30" stroke-linejoin="round"/><path d="M264 88 H316" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M206 22 V8 M184 6 H228" stroke="${K}" stroke-width="16" stroke-linecap="round"/></g>`;
function remojo(t,s){
  const a=tramo(t,.06,.28),g=lin(t,.38,.6),o=tramo(t,.34,.39)*(1-tramo(t,.61,.65)),w=lin(t,.68,.92),nivel=mez(440,330,a),cae=a>0&&a<1,q=tramo(t,.35,.4);
  return `${bolGrande(290,a>0?nivel:null,'#BFE3F2',rep(Math.round(g*60),i=>lino(180+azar(i)*220,436-azar(i+70)*34,azar(i+9)*180,1.25)),'b1')}
  ${cae?`<path d="M290 96 V${nivel+6}" stroke="${K}" stroke-width="30"/><path d="M290 92 V${nivel+8}" stroke="#BFE3F2" stroke-width="20"/>`:''}${grifo(1-tramo(t,.29,.34))}
  ${g>0&&g<1?rep(18,i=>{const v=(s*1.3+i*.137)%1;return lino(268+((i*29)%46),mez(140,420,v),i*50+v*200,1.25)}):''}${o>0?`<g opacity="${o}" transform="translate(364 98) rotate(-100) scale(1.6)">${IC.lino}</g>`:''}
  ${txt(478,96,'Agua',54,'start',K,tramo(t,.02,.06)*(1-tramo(t,.3,.34)))}${txt(478,140,'del grifo',36,'start',K,tramo(t,.02,.06)*(1-tramo(t,.3,.34)))}${txt(478,86,'30 g',54,'start',K,q)}${txt(478,130,'lino en remojo',36,'start',K,q)}
  ${reloj(634,312,w,Math.round(10*w),'min',tramo(t,.62,.67))}${sello(738,420,lin(t,.93,.98))}`;
}
// Los plátanos se pisan en un plato cuadrado (visto desde arriba), se echan al bol, cae el azúcar moreno y reposan
const CAEN=[[176,176,-8],[316,186,12],[178,316,6],[318,322,-14]];
const TENEDOR=[['#111111',1],['#D5D8DB',0]].map(([c,b])=>`<path d="M0 -70 V-250" stroke="${c}" stroke-width="${b?30:17}" stroke-linecap="round"/><path d="M-30 0 V-46 Q-30 -76 0 -76 Q30 -76 30 -46 V0 M-10 0 V-70 M10 0 V-70" fill="none" stroke="${c}" stroke-width="${b?20:9}" stroke-linecap="round"/>`).join('');
const PLATO=`<rect x="62" y="66" width="372" height="372" rx="34" fill="#fff" stroke="${K}" stroke-width="9"/><rect x="98" y="102" width="300" height="300" rx="22" fill="#F7F4EE" stroke="#CFC8BC" stroke-width="5"/>`;
const PISADO='M128 170 Q150 122 214 138 Q262 118 312 140 Q372 142 368 206 Q384 252 366 300 Q366 366 300 362 Q246 384 196 362 Q128 366 130 300 Q112 236 128 170Z';
function pisar(t,s){
  const p=lin(t,.34,.9),te=tramo(t,.3,.35)*(1-tramo(t,.92,.98)),j=Math.min(3,Math.floor(p*8)%4),[x,y]=CAEN[[0,1,3,2][j]],baja=Math.abs(Math.sin(p*Math.PI*8));
  return `${mesa}${PLATO}${p>0?`<g opacity="${tramo(p,.1,.7)}"><path d="${PISADO}" fill="${PULPA}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${rep(16,i=>`<path d="M${150+azar(i)*170} ${160+azar(i+30)*170} q10 -7 22 0" fill="none" stroke="#D2AE5C" stroke-width="6" stroke-linecap="round"/>`)}</g>`:''}
  ${CAEN.map(([a,b,r],i)=>{const u=lin(t,.03+i*.06,.1+i*.06);return u<=0?'':pelado(a,b,r,mez(2.1,1.35,u*u),Math.min(1,u*2)*(1-tramo(p,.15+i*.15,.45+i*.15)))}).join('')}
  ${te>0?`<g opacity="${te}" transform="translate(${x+18} ${y+34-(1-baja)*26}) rotate(22) scale(1.05)">${TENEDOR}</g>`:''}
  ${txt(478,96,'4 plátanos',46)}${txt(478,142,'muy maduros',38)}${ic('platanos',622,262,1.4)}`;
}
function alBol(t,s){
  const p=lin(t,.08,.28),z=lin(t,.38,.56),o=tramo(t,.33,.37)*(1-tramo(t,.57,.6)),op=1-tramo(t,.29,.33),w=lin(t,.68,.92),az=tramo(t,.34,.38)*(1-tramo(t,.6,.63)),re=tramo(t,.63,.67),nivel=mez(mez(450,388,p),370,z),an=tramo(t,.01,.1)*52;
  const grumos=p>0?AZ.slice(0,18).map(a=>`<ellipse cx="${290+a.x*220}" cy="${nivel+16+a.y*50}" rx="8" ry="6" fill="${PULPA}" stroke="#D2AE5C" stroke-width="2.5" opacity="${1-z*.6}"/>`).join(''):'';
  return `${bolGrande(290,p>0?nivel:null,color(PURE,MORENO,z),grumos,'b1')}
  ${p>0&&p<1?rep(9,i=>{const v=(s*1.2+i*.137)%1;return `<ellipse cx="${276+(i*37)%44}" cy="${mez(172,nivel,v)}" rx="${15+i%3*4}" ry="${11+i%3*2}" fill="${PULPA}" stroke="${K}" stroke-width="4"/>`}):''}
  ${op>0?`<g opacity="${op}" transform="translate(400 96) rotate(${-an})"><path d="M-104 -6 Q-90 ${-6-52*(1-p)} -20 ${-6-46*(1-p)} Q60 ${-6-56*(1-p)} 100 -6Z" fill="${PULPA}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-138 -16 L-112 4 H112 L138 -16 L118 18 H-118Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`:''}
  ${z>0&&z<1?rep(26,i=>{const v=(s*1.6+i*.137)%1;return `<circle cx="${267+(i*29)%46}" cy="${mez(130,nivel,v)}" r="${4+i%3}" fill="#B9793A" stroke="#7d4d1f" stroke-width="1.5"/>`}):''}${o>0?`<g opacity="${o}" transform="translate(364 98) rotate(-100) scale(1.6)">${IC.moreno}</g>`:''}
  ${txt(478,104,'220 g',58,'start',K,az)}${txt(478,150,'azúcar moreno',38,'start',K,az)}${txt(478,86,'Reposar',54,'start',K,re)}${txt(478,130,'queda más dulce',34,'start',K,re)}${reloj(634,312,w,Math.round(10*w),'min',re)}${sello(738,420,lin(t,.93,.98))}`;
}
const platanos=(t,s)=>t<.4?pisar(t/.4,s):alBol(Math.min(1,(t-.4)/.57),s);
// Lo que se va viendo dentro de la masa. T guarda por dónde va la escena para que cada cosa aparezca cuando cae
let T=0;
const con=f=>(t,s)=>{T=t;return f(t,s)};
const sale=(a,b,r)=>tramo(T,a+(r/180)*(b-a),a+(r/180)*(b-a)+.03);
const deLino=(a,b)=>(x,y,r)=>{const e=sale(a,b,r);return e>0?lino(x,y,r,1.1*e):''};
const mezclada=nue=>(x,y,r)=>r%3===0?lino(x,y,r,1.1):r%3===1?semilla(x,y,r,1.05*(nue==null?sale(.21,.26,r):1)):(nue==null?copo(x,y,r,.75*sale(.31,.35,r)):r%2?copo(x,y,r,.75):media(x,y+4,r,.55*sale(...nue,r)));
const batirLino=con(batir([{k:'polvo',d:IC.lino,pc:LINO,q:'Lino',n:'escurrido',alto:4,c:MORENO},{k:'chorro',q:'180 ml',n:'aceite',alto:14,c:ACEITADA},{k:'chorro',d:IC.vainilla,col:'#6b4420',gr:12,q:'30 ml',n:'vainilla',alto:4,c:ACEITADA}],{base:{n:370,c:MORENO},c:ACEITADA,sube:0,trozo:deLino(.07,.15),desde:-9}));
function escurrir(t,s){
  const k=lin(t,.12,.9);
  return `${bolGrande(290,mez(440,410,k),'#BFE3F2','','b2')}${rep(9,i=>{const v=(s*1.2+i*.137)%1,x=236+((i*41)%90);return k>=1?'':`<path transform="translate(${x} ${mez(262,410,v)})" d="M0 -10 Q8 2 0 7 Q-8 2 0 -10Z" fill="#7CC3E0" stroke="${K}" stroke-width="2"/>`})}
  <g transform="translate(${304+Math.sin(s*12)*6*(1-lin(t,.8,.9))} 160) scale(2.3)">${`<ellipse cx="-8" cy="-9" rx="40" ry="10" fill="#C98B49" ${st}/>`}${rep(34,i=>lino(-8+(azar(i)-.5)*66,-10+(azar(i+50)-.5)*11,azar(i+20)*180,.5))}<g transform="translate(0 2)">${IC.colador}</g></g>
  ${txt(500,196,'Escurrir',52)}`;
}
const semillas=(t,s)=>t<.27?escurrir(t/.27,s):batirLino(Math.min(1,(t-.27)/.69),s);
const harina=con(batir([{k:'polvo',d:IC.harina,pc:'#FFF8EC',q:'220 g',n:'harina',alto:16,c:[222,184,128]},{k:'polvo',d:IC.canela,pc:'#A65A2A',q:'30 g',n:'canela',alto:4,c:[192,134,82]},{k:'polvo',d:IC.amapola,pc:'#2B2F3A',q:'1',n:'cda. amapola',alto:2,c:[192,134,82]},{k:'polvo',d:IC.avena,pc:AVENA,q:'1',n:'cda. avena',alto:3,c:[192,134,82]},{k:'polvo',d:IC.levadura,q:'15 g',n:'levadura',alto:2,c:[192,134,82]},{k:'polvo',d:IC.sal,q:'Sal',n:'',alto:1,c:[192,134,82]}],{base:{n:348,c:ACEITADA},c:MASA,sube:0,sigue:1,sinTic:1,trozo:mezclada(),desde:-9}));
const caeNuez=(x,y,r)=>y<319?media(x,y,r,1):mezclada([.2,.5])(x,y,r);
const nueces=con(batir([{k:'lluvia',q:'5 nueces',n:'partidas',alto:8,c:MASA}],{base:{n:320,c:MASA},c:MASA,sube:0,varillas:1,trozo:caeNuez,desde:-9}));
// Primero lo seco, con la batidora; después las nueces, removiendo a mano
const seco=(t,s)=>t<.64?harina(t/.64,s):nueces(Math.min(1,(t-.64)/.33),s);

// La masa cae al molde y, visto desde arriba, se decora a lo largo: media tira de amapola y media de nuez picada
const deMasa=(x,y,r)=>r%3===2?(r%2?copo(x,y,r,.75):media(x,y,r,.55)):r%3?semilla(x,y,r):lino(x,y,r,1.1);
const cocer=alHorno({min:48,masa:MASA,hecho:HECHO,trozo:deMasa,enHorno:k=>{
  const a=mez(-6,58,tramo(k,.05,.75)),arr=x=>-78-a+Math.pow(Math.abs(x)/136,2.6)*(a*.65+12);
  return moldeFrente(260,384,.86,a,color(MASA,HECHO,k))+`<g transform="translate(260 384) scale(.86)">${rep(22,i=>{const x=-116+i*11,y=arr(x)+7+azar(i)*8;return i%2?picada(x,y,i*40,1):semilla(x,y+3,i*50,1.1)})}</g>`}});
function decorar(t,s){
  const a=lin(t,.12,.45),n=lin(t,.52,.85),X0=74,L=482;
  const lluvia=(k,y,f)=>k>0&&k<1?rep(12,i=>{const v=(s*1.6+i*.137)%1;return f(mez(X0+14,X0+L-14,k)+((i*37)%70)-35,mez(y-150,y,v),i*50+v*180)}):'';
  const cuenco=(d,k,y)=>k>0&&k<1?`<g transform="translate(${mez(X0+14,X0+L-14,k)+52} ${y-186}) rotate(-100) scale(1.2)">${d}</g>`:'';
  return `<rect x="35" y="196" width="560" height="250" rx="24" fill="#D8D2CA" stroke="${K}" stroke-width="9"/><rect x="63" y="222" width="504" height="196" rx="14" fill="rgb(${MASA})" stroke="${K}" stroke-width="6"/>
  ${AZ.slice(0,30).map(p=>(p.r%2?copo:lino)(315+p.x*460,320+(p.y-.5)*160,p.r,.8)).join('')}
  ${rep(Math.round(a*190),i=>semilla(X0+(i+azar(i))/190*L,234+azar(i+300)*76,azar(i+7)*180,1.15))}${rep(Math.round(n*120),i=>picada(X0+4+(i+azar(i+40))/120*(L-8),334+azar(i+500)*70,azar(i+3)*180,mez(.9,1.4,azar(i+11))))}
  ${lluvia(a,270,(x,y,r)=>semilla(x,y,r,1.15))}${cuenco(IC.amapola,a,270)}${lluvia(n,366,(x,y,r)=>picada(x,y,r,1.1))}${cuenco(picadas,n,340)}
  ${[[IC.amapola,'Amapola',0],[picadas,'Nuez picada',.48]].map(([d,c,m],i)=>{const q=mez(.28,1,tramo(t,m,m+.08));return `<g transform="translate(696 ${88+i*146}) scale(.95)" opacity="${q}">${d}</g>`+txt(696,168+i*146,c,26,'middle',K,q)}).join('')}${sello(696,400,lin(t,.9,.97))}`;
}
const molde=(t,s)=>t<.36?cocer(t/.36*.382,s):decorar(Math.min(1,(t-.36)/.6),s);
const hornear=(t,s)=>cocer(mez(.44,1,t),s);

// Rebanada tumbada: miga marrón con semillas y nuez. Arriba, media tira de cada adorno
const ARCO=x=>-84-38*Math.pow(1-Math.pow(Math.abs(x)/61,2.6),.6);
const en=(x,y,f)=>{const [a,b]=plano(x,y).split(' ');return f(+a,+b)};
const enCorte=rep(46,i=>{const x=-47+azar(i)*94,y=-9-azar(i+90)*(Math.abs(x)>34?74:96);return en(x,y,(a,b)=>i%9===0?media(a,b,i*47,.5):i%3?(i%2?lino(a,b,i*47,.8):semilla(a,b,i*47,.72)):copo(a,b,i*31,.55))});
const enBorde=rep(34,i=>{const x=-58+i*1.7;return en(x,ARCO(x)+1+azar(i)*7,(a,b)=>semilla(a,b,i*50,.85))})+rep(17,i=>{const x=3+i*3.4;return en(x,ARCO(x)-1+azar(i+60)*7,(a,b)=>picada(a,b-2,azar(i)*180,mez(.8,1.2,azar(i+5))))});
const servir=servirEn(tumbada({lado:'#6E3F1C',corteza:'#8E562C',miga:'#CC9558'},enCorte+enBorde),1);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 engrasar:{f:conPausa(engrasarConAceite),seg:7,quieto:.72,a:'Un pincel unta un molde rectangular y alargado con aceite y después se espolvorea harina.'},
 remojo:{f:conPausa(remojo),seg:9,quieto:.92,a:'Cae agua del grifo en un bol y después 30 gramos de semillas de lino, que se quedan en remojo unos 10 minutos.'},
 platanos:{f:platanos,seg:14,quieto:.98,a:'Un tenedor aplasta cuatro plátanos pelados y muy maduros en un plato cuadrado. Se echan al bol con 220 gramos de azúcar moreno y reposan 10 minutos para que queden más dulces.'},
 semillas:{f:semillas,seg:12,quieto:.98,a:'Las semillas de lino se escurren en un colador y se echan al bol. Se añaden 180 mililitros de aceite y 30 mililitros de vainilla, y se bate.'},
 harina:{f:seco,seg:15,quieto:.98,a:'Caen 220 gramos de harina, 30 gramos de canela, una cucharada de semillas de amapola, una de copos de avena, 15 gramos de levadura y sal, y se bate. Después caen cinco nueces partidas y se remueve a mano.'},
 molde:{f:molde,seg:11,quieto:.98,a:'La masa llena el molde. Por encima, a lo largo, se cubre una mitad con semillas de amapola y la otra con nueces muy picadas.'},
 hornear:{f:hornear,seg:6,quieto:.6,a:'El bizcocho se hornea a 180 grados durante 48 minutos.'},
 servir:{f:servir,seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una rebanada tumbada de banana bread, una servilleta, un tenedor y un cuchillo.'}
};
