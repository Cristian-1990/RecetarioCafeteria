import { lin, tramo, mez, color, rep } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G, o, etiqueta, columna, enVuelo } from './tostada-pintada.js';
import { RELLENO } from './relleno-pintado.js';
import { P, suelto, TENEDOR, AZAR, BOTELLA, pieza, raya, en, trozoNuez, colador, cuenco, bolGrande, crono, escena, conPausa, alHorno, servir } from './tarta-pintada.js';
import { MOLDE_LARGO, PICADAS, azar, batirCon, copo, cresta, enElHorno, engrasarConAceite, lino, moldeArriba, picada, plano, semilla, tumbada } from './bizcocho-pintado.js';

const PURE=[242,218,150], MORENO=[214,170,108], ACEITADA=[210,162,94], MASA=[186,128,76], HECHO=[142,86,44], SECA=[192,134,82];
const AGUA='#A9DCEC', PULPA='#FBEBB8';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 platanos:A.platanos, moreno:A.azucarMoreno, lino:A.lino, amapola:T.amapola, avena:A.avena, aceite:T.aceite, vainilla:A.vainilla, harina:A.harina, canela:A.canela, levadura:A.levadura, sal:A.sal, nueces:A.nueces, picadas:suelto(PICADAS),
 bol:RELLENO.bol, plato:suelto(`<rect x="-52" y="-50" width="104" height="104" rx="14" fill="${G('blanco')}" ${o(D,3)}/><rect x="-36" y="-34" width="72" height="72" rx="9" fill="${G('blancoDentro')}" ${o('#B9C1C4',2)}/>${raya('M-42 -26V10','#fff',4)}`), batidora:suelto(P.batidora,0,.96),
 varillas:suelto(P.varillas,28,.98), colador:suelto(P.colador), molde:suelto(MOLDE_LARGO), pincel:suelto(P.pincel), bascula:suelto(P.bascula),
 bandeja:RELLENO.bandeja, mantel:RELLENO.mantel, servilleta:RELLENO.servilleta, tenedor:TENEDOR, cuchilloMesa:RELLENO.cuchilloMesa
};
// Los que solo salen en las escenas
const E={...IC, agua:A.agua};
const trozo=(x,y,r=0,e=1)=>trozoNuez(x,y,r,.72*e);

/* ================= Los pasos ================= */
// Grifo: el agua sale por la boca, en (290, 96)
const grifo=op=>{const d='M150 -30V26Q150 40 164 40H262Q290 40 290 68V80';return op<=0?'':`<g opacity="${op}">${raya(d,D,42)}${raya(d,'#C3CBCF',31)}${raya('M144 -30V24Q146 34 160 34H258','#fff',6,.85)}${raya('M264 90H316',D,20)}${raya('M266 90H314','#E8EDEF',11)}${raya('M206 18V2M180 0H232',D,19)}${raya('M206 18V2M182 0H230','#D9534A',10)}</g>`};
function remojo(t,s){
  const a=tramo(t,.06,.28),g=lin(t,.38,.6),op=tramo(t,.34,.39)*(1-tramo(t,.61,.65)),w=lin(t,.68,.92),re=tramo(t,.62,.67),nivel=mez(440,330,a),cae=a>0&&a<1;
  return escena(`${cae?raya(`M290 98V${nivel+6}`,'#4A93B8',25)+raya(`M290 98V${nivel+8}`,AGUA,19)+raya(`M285 104V${nivel}`,'#fff',4,.8):''}${bolGrande(290,a>0?nivel:null,AGUA,rep(Math.round(g*60),i=>lino(180+azar(i)*220,436-azar(i+70)*34,azar(i+9)*180,1.3)),'b1')}${grifo(1-tramo(t,.29,.34))}
  ${g>0&&g<1?rep(18,i=>{const v=(s*1.3+i*.137)%1;return lino(268+((i*29)%46),mez(140,420,v),i*50+v*200,1.3)}):''}${en(364,90,enVuelo(A.lino),1.6,-100,op)}`,
  (re<1?`<g opacity="${1-re}">${columna(E,[['agua','Agua',.02],['lino','30 g',.34]],t)}</g>`:'')+crono(690,232,w,Math.round(10*w),'min',re,1.25)+etiqueta(690,392,'En remojo',re),lin(t,.93,.98));
}
// Los plátanos se pisan en un plato cuadrado (visto desde arriba), se echan al bol, cae el azúcar moreno y reposan
const pelado=(x,y,r=0,e=1,op=1)=>en(x,y,`<path d="M-46 -26Q-40 -38 -30 -28Q-14 4 36 0Q50 2 44 14Q18 36 -14 22Q-40 8 -46 -26Z" transform="translate(2 5)" fill="#2A1206" opacity=".25"/>${pieza('M-46 -26Q-40 -38 -30 -28Q-14 4 36 0Q50 2 44 14Q18 36 -14 22Q-40 8 -46 -26Z',G('platano'),3)}${raya('M-34 -14Q-18 14 24 15','#D9B45E',3.5)}${raya('M-34 -24Q-20 2 6 6','#fff',3.5,.8)}`,e,r,op);
const CAEN=[[176,176,-8],[316,186,12],[178,316,6],[318,322,-14]];
const PISADO='M128 170Q150 122 214 138Q262 118 312 140Q372 142 368 206Q384 252 366 300Q366 366 300 362Q246 384 196 362Q128 366 130 300Q112 236 128 170Z';
function pisar(t){
  const p=lin(t,.34,.9),te=tramo(t,.3,.35)*(1-tramo(t,.92,.98)),j=Math.min(3,Math.floor(p*8)%4),[x,y]=CAEN[[0,1,3,2][j]],baja=Math.abs(Math.sin(p*Math.PI*8));
  return escena(`<g transform="translate(52 0)"><rect x="66" y="76" width="372" height="372" rx="36" fill="#2A1206" opacity=".4"/><rect x="62" y="62" width="372" height="372" rx="36" fill="${G('blanco')}" ${o(D,6)}/>${raya('M84 108V300M108 80H280','#fff',7)}<rect x="98" y="98" width="300" height="300" rx="24" fill="${G('blancoDentro')}" ${o('#A9B2B6',3.5)}/>
  ${p>0?`<g opacity="${tramo(p,.1,.7)}">${pieza(PISADO,G('platano'),4.5)}${rep(16,i=>raya(`M${150+azar(i)*170} ${160+azar(i+30)*170}q10 -7 22 0`,'#CFA54C',5))}${rep(12,i=>raya(`M${152+azar(i+60)*170} ${152+azar(i+80)*170}q8 -5 16 0`,'#fff',4,.8))}</g>`:''}
  ${CAEN.map(([a,b,r],i)=>{const u=lin(t,.03+i*.06,.1+i*.06);return u<=0?'':pelado(a,b,r,mez(2.1,1.35,u*u),Math.min(1,u*2)*(1-tramo(p,.15+i*.15,.45+i*.15)))}).join('')}
  ${te>0?en(x+10,y+34-(1-baja)*26,`<g transform="translate(0 -97) rotate(180)">${P.tenedor}</g>`,1.45,22,te):''}</g>`,columna(E,[['platanos','4 maduros']]),0);
}
function alBol(t,s){
  const p=lin(t,.08,.28),z=lin(t,.38,.56),op=tramo(t,.33,.37)*(1-tramo(t,.57,.6)),pl=1-tramo(t,.29,.33),w=lin(t,.68,.92),re=tramo(t,.63,.67),nivel=mez(mez(450,388,p),370,z),an=tramo(t,.01,.1)*52;
  const grumos=p>0?AZAR.slice(0,18).map(a=>`<ellipse cx="${290+a.x*220}" cy="${nivel+16+a.y*50}" rx="9" ry="6" fill="${PULPA}" ${o('#CFA54C',2)} opacity="${1-z*.6}"/>`).join(''):'';
  return escena(`${bolGrande(290,p>0?nivel:null,color(PURE,MORENO,z),grumos,'b1')}
  ${p>0&&p<1?rep(9,i=>{const v=(s*1.2+i*.137)%1;return `<ellipse cx="${276+(i*37)%44}" cy="${mez(172,nivel,v)}" rx="${15+i%3*4}" ry="${11+i%3*2}" fill="${G('platano')}" ${o('#9A7424',3)}/>`}):''}
  ${pl>0?`<g opacity="${pl}" transform="translate(400 96) rotate(${-an})">${pieza(`M-104 -6Q-90 ${-6-52*(1-p)} -20 ${-6-46*(1-p)}Q60 ${-6-56*(1-p)} 100 -6Z`,G('platano'),4)}${pieza('M-138 -16L-112 4H112L138 -16L118 18H-118Z',G('blanco'),5)}</g>`:''}
  ${z>0&&z<1?rep(26,i=>{const v=(s*1.6+i*.137)%1;return `<circle cx="${267+(i*29)%46}" cy="${mez(130,nivel,v)}" r="${4+i%3}" fill="#B9793A" ${o('#6E3F14',1.5)}/>`}):''}${en(364,90,cuenco('#B9793A','#E3B277'),1.6,-100,op)}`,
  (re<1?`<g opacity="${1-re}">${columna(E,[['platanos','Pisados',.02],['moreno','220 g',.34]],t)}</g>`:'')+crono(690,232,w,Math.round(10*w),'min',re,1.25)+etiqueta(690,392,'Reposar',re),lin(t,.93,.98));
}
const platanos=(t,s)=>t<.4?pisar(t/.4):alBol(Math.min(1,(t-.4)/.57),s);
// Lo que se va viendo dentro de la masa: cada cosa aparece cuando cae. t es el momento de la escena
const sale=(t,a,b,r)=>tramo(t,a+(r/180)*(b-a),a+(r/180)*(b-a)+.03);
const deLino=(x,y,r,t)=>{const e=sale(t,.07,.15,r);return e>0?lino(x,y,r,1.15*e):''};
const conSemillas=(x,y,r,t)=>r%3===0?lino(x,y,r,1.15):r%3===1?semilla(x,y,r,1.1*sale(t,.21,.26,r)):copo(x,y,r,.8*sale(t,.31,.35,r));
const conNueces=(x,y,r,t)=>r%3===0?lino(x,y,r,1.15):r%3===1?semilla(x,y,r,1.1):r%2?copo(x,y,r,.8):trozo(x,y+4,r,.85*sale(t,.2,.5,r));
function escurrir(t,s){
  const k=lin(t,.12,.9);
  return escena(`${bolGrande(290,mez(440,410,k),AGUA,'','b2')}${k<1?rep(9,i=>{const v=(s*1.2+i*.137)%1;return `<path transform="translate(${236+((i*41)%110)} ${mez(236,410,v)})" d="M0 -11Q9 2 0 8Q-9 2 0 -11Z" fill="#8CCFE6" ${o('#2F86B0',2)}/>`}):''}
  ${en(290+Math.sin(s*12)*6*(1-lin(t,.8,.9)),146,colador(58,'#C98B49')+rep(30,i=>lino((azar(i)-.5)*(170-(i%5)*22),-26+(i%5)*17+azar(i+50)*8,azar(i+20)*180,1.1)),1.05)}`,columna(E,[['lino','Escurrir']]),0);
}
const batirLino=batirCon(E,[{k:'polvo',d:enVuelo(A.lino),pc:'#BC7830',n:'lino',q:'Escurrido',alto:4,c:MORENO},{k:'chorro',d:T.aceite,n:'aceite',q:'180 ml',alto:14,c:ACEITADA},{k:'chorro',d:BOTELLA,col:'#5E3416',gr:9,n:'vainilla',q:'30 ml',alto:4,c:ACEITADA}],{base:{n:370,c:MORENO},c:ACEITADA,sube:0,trozo:deLino,desde:-9});
const semillas=(t,s)=>t<.27?escurrir(t/.27,s):batirLino(Math.min(1,(t-.27)/.69),s);
const harina=batirCon(E,[{k:'polvo',d:enVuelo(A.harina),n:'harina',q:'220 g',alto:16,c:[222,184,128]},{k:'polvo',d:cuenco('#A65A2A','#D9925A'),pc:'#A65A2A',n:'canela',q:'30 g',alto:4,c:SECA},{k:'polvo',d:T.amapola,pc:'#28304F',n:'amapola',q:'1 cda.',alto:2,c:SECA},{k:'polvo',d:A.avena,pc:'#F3E2BC',n:'avena',q:'1 cda.',alto:3,c:SECA},{k:'polvo',d:A.levadura,n:'levadura',q:'15 g',alto:2,c:SECA},{k:'polvo',d:A.sal,n:'sal',q:'Sal',alto:1,c:SECA}],{base:{n:348,c:ACEITADA},c:MASA,sube:0,sigue:1,trozo:conSemillas,desde:-9});
const nueces=batirCon(E,[{k:'lluvia',trozo,n:'nueces',q:'5 partidas',alto:8,c:MASA}],{base:{n:320,c:MASA},c:MASA,sube:0,varillas:1,trozo:conNueces,desde:-9});
// Primero lo seco, con la batidora; después las nueces, removiendo a mano
const seco=(t,s)=>t<.64?harina(t/.64,s):nueces(Math.min(1,(t-.64)/.33),s);

// La masa cae al molde y, visto desde arriba, se decora a lo largo: media tira de amapola y media de nuez picada
const deMasa=(x,y,r)=>conNueces(x,y,r,1);
const cocer=alHorno({min:48,masa:MASA,alto:58,lleno:358,trozo:deMasa,enHorno:enElHorno(k=>color(MASA,HECHO,k),(x,y,i)=>i%2?picada(x,y,i*40,.62):semilla(x,y+3,i*50,1.2))});
function decorar(t,s){
  const a=lin(t,.12,.45),n=lin(t,.52,.85),X0=74,L=482,x=k=>mez(X0+14,X0+L-14,k);
  const lluvia=(k,y,f)=>k>0&&k<1?rep(12,i=>{const v=(s*1.6+i*.137)%1;return f(x(k)+((i*37)%70)-35,mez(y-150,y,v),i*50+v*180)}):'';
  const vuelca=(d,k,y)=>k>0&&k<1?en(x(k)+52,y-186,d,1.2,-100):'';
  const masa=`<rect x="63" y="274" width="504" height="144" fill="rgb(${MASA})"/>${raya('M84 300Q300 288 540 302','#E0AE74',5,.7)}${AZAR.slice(0,30).map(q=>(q.r%2?copo:lino)(315+q.x*460,346+(q.y-.5)*120,q.r,.85)).join('')}${rep(Math.round(a*190),i=>semilla(X0+(i+azar(i))/190*L,286+azar(i+300)*58,azar(i+7)*180,1.2))}${rep(Math.round(n*300),i=>picada(X0+4+(i+azar(i+40))/300*(L-8),356+azar(i+500)*52,azar(i+3)*180,mez(.5,.8,azar(i+11))))}`;
  return escena(`${moldeArriba(masa,'dm')}${lluvia(a,314,(...q)=>semilla(...q,1.2))}${vuelca(enVuelo(T.amapola),a,300)}${lluvia(n,382,(...q)=>picada(...q,.62))}${vuelca(PICADAS,n,360)}`,columna(E,[['amapola','Amapola',.02],['picadas','Nuez picada',.48]],t),lin(t,.9,.97));
}
const molde=(t,s)=>t<.36?cocer(t/.36*.382,s):decorar(Math.min(1,(t-.36)/.6),s);
const hornear=(t,s)=>cocer(mez(.44,1,t),s);

/* ================= La rebanada servida ================= */
// Miga marrón con semillas y nuez. Arriba, media tira de cada adorno
const enCorte=rep(46,i=>{const x=-47+azar(i)*94,y=-9-azar(i+90)*(Math.abs(x)>34?74:96),[a,b]=plano(x,y);return i%9===0?trozo(a,b,i*47,.7):i%3?(i%2?lino(a,b,i*47,.85):semilla(a,b,i*47,.75)):copo(a,b,i*31,.6)});
const enBorde=rep(34,i=>{const x=-58+i*1.7,[a,b]=plano(x,cresta(x)+1+azar(i)*7);return semilla(a,b,i*50,.9)})+rep(38,i=>{const x=3+i*1.5,[a,b]=plano(x,cresta(x)+azar(i+60)*8);return picada(a,b-2,azar(i)*180,mez(.4,.62,azar(i+5)))});
export const racion=tumbada({lado:'#6E3F1C',corteza:G('cortezaPlatano'),miga:G('migaPlatano')},enCorte+enBorde);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 engrasar:{f:conPausa(engrasarConAceite),seg:7,quieto:.72,a:'Un pincel unta un molde rectangular y alargado con aceite y después se espolvorea harina.'},
 remojo:{f:conPausa(remojo),seg:9,quieto:.92,a:'Cae agua del grifo en un bol y después 30 gramos de semillas de lino, que se quedan en remojo unos 10 minutos.'},
 platanos:{f:platanos,seg:14,quieto:.98,a:'Un tenedor aplasta cuatro plátanos pelados y muy maduros en un plato cuadrado. Se echan al bol con 220 gramos de azúcar moreno y reposan 10 minutos para que queden más dulces.'},
 semillas:{f:semillas,seg:12,quieto:.98,a:'Las semillas de lino se escurren en un colador y se echan al bol. Se añaden 180 mililitros de aceite y 30 mililitros de vainilla, y se bate.'},
 harina:{f:seco,seg:15,quieto:.98,a:'Caen 220 gramos de harina, 30 gramos de canela, una cucharada de semillas de amapola, una de copos de avena, 15 gramos de levadura y sal, y se bate. Después caen cinco nueces, cada una picada en 4 o 5 trozos, y se remueve a mano.'},
 molde:{f:molde,seg:11,quieto:.98,a:'La masa llena el molde. Por encima, a lo largo, se cubre una mitad con semillas de amapola y la otra con nueces muy picadas.'},
 hornear:{f:hornear,seg:6,quieto:.6,a:'El bizcocho se hornea a 180 grados durante 48 minutos.'},
 servir:{f:servir(racion,1),seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una rebanada tumbada de banana bread, una servilleta, un tenedor y un cuchillo.'}
};
