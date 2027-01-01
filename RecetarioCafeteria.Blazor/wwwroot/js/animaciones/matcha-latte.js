import { lin, tramo, mez, color, rep, txt, sello } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G, o } from './tostada-pintada.js';
import { raya, forma, sombra, escena, letrero, lupa, crono, suelto, vapor, chorro, BRIK_LECHE } from './bebida-pintada.js';
import { BATIDOR, removedor, ficha, cuenco, hervidor } from './bol.js';
import { dibujos as ICE, colador } from './ice-matcha.js';
import { BORDE, FONDO, tazaCorte, tazaArriba, servida, cisne, jarraCorte, jarraVierte, TAZA, PLATILLO, JARRA_ICONO } from './taza.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const BAMBU=`${raya('M-34 44Q-44 30 -30 20L40 -50',D,15)}${raya('M-34 44Q-44 30 -30 20L40 -50','#E2BB78',9)}${raya('M-26 14L38 -50','#F9EBC8',2.5)}${raya('M2 -18l8 8','#8E6128',3)}`;
const BASCULA_NEGRA=suelto(`${forma('M-46 4H46L57 30H-57Z',G('negro'),3)}${forma('M-57 30H57V42Q57 50 50 50H-50Q-57 50 -57 42Z','#1D1A19',3)}${forma('M-44 -6H44V4H-44Z',G('chapa'),3)}<rect x="-28" y="11" width="56" height="25" rx="5" fill="#0E0D0C" ${o('#6F6964',2)}/>${txt(0,30,'1,2 g',17,'middle','#BFF26B')}`);
const IC={
 matcha:A.matcha,
 agua:A.aguaCaliente,
 leche:A.leche,
 taza:TAZA,
 plato:PLATILLO,
 bascula:BASCULA_NEGRA,
 colador:ICE.colador,
 palito:suelto(BAMBU),
 batidor:BATIDOR,
 jarra:JARRA_ICONO
};

/* ================= Piezas del matcha latte ================= */
// Matcha ceremonial: un verde más vivo que el del ice matcha
const POLVO='#6FA81C', BORDE_POLVO='#3F6A0E', VERDE=[92,152,24], CREMA=[150,196,62], LATTE=[136,186,50], AGUA=[143,205,226];
const CX=250, rgb=c=>`rgb(${c})`;
// Báscula negra debajo de la taza
const ALTO=58;
const bascula=(cx,texto,op=1)=>`<g opacity="${op}">${sombra(cx,449,176,10)}${forma(`M${cx-112} 392H${cx+112}V404H${cx-112}Z`,G('chapa'),4)}${forma(`M${cx-150} 404H${cx+150}L${cx+170} 440Q${cx+170} 450 ${cx+160} 450H${cx-160}Q${cx-170} 450 ${cx-170} 440Z`,G('negro'),5)}<rect x="${cx-62}" y="409" width="124" height="36" rx="8" fill="#0E0D0C" ${o('#6F6964',2.5)}/>${txt(cx,437,texto,29,'middle','#BFF26B')}</g>`;
const montoncito=(cx,k,op=1)=>k<=0||op<=0?'':`<path d="M${cx-30-k*44} ${FONDO+3}C${cx-34} ${FONDO-k*6} ${cx-26} ${FONDO-4-k*36} ${cx} ${FONDO-4-k*36}S${cx+34} ${FONDO-k*6} ${cx+30+k*44} ${FONDO+3}Z" fill="${POLVO}" stroke="${BORDE_POLVO}" stroke-width="3" opacity="${op}"/>`;
const tamiz=(x,y,alto,op)=>op<=0?'':`<g transform="translate(${x} ${y}) scale(1.58 1.1)">${colador(0,0,alto,op).replaceAll('#7FA63C',POLVO).replaceAll('#4F7024',BORDE_POLVO)}</g>`;
const palito=(x,y,g,lleno,op)=>op<=0?'':`<g opacity="${op}" transform="translate(${x} ${y}) rotate(${g})">${raya('M0 0Q16 12 34 2L210 -96',D,20)}${raya('M0 0Q16 12 34 2L210 -96','#E2BB78',13)}${raya('M40 -5L204 -96','#F9EBC8',3.5)}${raya('M118 -50l8 13','#8E6128',4)}${lleno>0?`<path d="M-10 2Q4 -26 32 -2Q16 12 -10 2Z" fill="${POLVO}" stroke="${BORDE_POLVO}" stroke-width="3" opacity="${lleno}"/>`:''}</g>`;
// Flecha que da la vuelta: los movimientos circulares
const giro=(x,y,rx,ry,s,c=D)=>`<g fill="none"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${o(c,5)} stroke-dasharray="16 12" stroke-dashoffset="${-s*50}" opacity=".8"/></g>`;
// Burbujas de la superficie, de radio r
const burbujas=(cx,y,ancho,r,s,n=14)=>rep(n,i=>`<circle cx="${cx-ancho+i*ancho*2/(n-1)+Math.sin(s*6+i)*4}" cy="${y+(i%3)*4}" r="${r*(.7+i%3*.2)}" fill="#DDF0A4" stroke="${BORDE_POLVO}" stroke-width="${Math.min(2.2,r*.3)}"/>`);

/* ================= Los 7 pasos ================= */
// El batidor se queda en agua caliente para que las varillas se ablanden
function remojar(t,s){
  const cx=300,a=lin(t,.12,.38),e=tramo(t,.02,.1)*(1-tramo(t,.4,.48)),b=tramo(t,.48,.66),niv=a>0?mez(440,372,a)-b*16:null;
  return escena(`${b>0?removedor(cx,mez(-160,322,b),Math.sin(s*1.5)*1.5*b,1):''}${cuenco(cx,niv,rgb(AGUA),`${b>0?removedor(cx,mez(-160,322,b),Math.sin(s*1.5)*1.5*b,.8):''}${b>.8?rep(5,i=>{const v=(s*.5+i*.21)%1;return `<circle cx="${cx-60+i*30}" cy="${mez(430,niv+8,v)}" r="${3+i%3}" fill="none" stroke="#fff" stroke-width="2.5" opacity="${1-v}"/>`}):''}`)}
  ${a>0&&a<1?chorro(`M${cx} 176 V${niv+6}`,'#8FCDE2',13):''}${hervidor(cx,e)}${vapor(cx-92,300,tramo(t,.5,.6),s)}`,
  `${ficha(IC.agua,'Caliente','Para remojar',1-tramo(t,.5,.56))}${ficha(IC.batidor,'En remojo','Se ablanda',tramo(t,.58,.66))}`,lin(t,.9,.95));
}
// Taza y colador en la báscula, tara, 1,2 g con el palito y a colar
function pesar(t,s){
  const baja=tramo(t,.02,.1),col=tramo(t,.1,.18),tara=t>=.27,u=lin(t,.34,.6),n=u*2,i=Math.min(1,Math.floor(n)),v=n-i,echa=tramo(v,.45,.65);
  const masa=u<=0?0:i+echa,cuela=lin(t,.66,.9),mu=cuela>0&&cuela<1?Math.sin(s*15)*10:0;
  // Lo que pesa la taza no importa: la pantalla enseña rayas hasta que se pone a cero
  const texto=!tara?(baja<1?'0,0 g':'– – –'):`${(masa*.6).toFixed(1).replace('.',',')} g`;
  const px=mez(470,CX+8,tramo(v,0,.4)*(1-tramo(v,.72,1))),py=mez(40,138,tramo(v,.1,.42)*(1-tramo(v,.72,1)));
  return escena(`${bascula(CX,texto)}${tazaCorte(CX,null,'',montoncito(CX,cuela),ALTO+(1-baja)*380)}
  ${cuela>0&&cuela<1?rep(46,p=>{const w=(s*1.3+p*.137)%1;return `<circle cx="${CX+mu*.5+((p*37)%150)-75}" cy="${mez(256,FONDO-ALTO-cuela*26,w)}" r="${2.5+p%3}" fill="${POLVO}"/>`}):''}
  ${tamiz(CX+mu,mez(-260,BORDE-ALTO-4,col),masa>0?mez(4+masa*17,0,cuela):0,col)}
  ${u>0&&u<1?palito(px,py,-34*echa*(1-tramo(v,.85,1)),1-echa,1):''}${echa>0&&echa<1&&u<1?rep(8,p=>`<circle cx="${CX-14+(p*11)%40}" cy="${mez(146,214,(echa+p*.12)%1)}" r="${3+p%3}" fill="${POLVO}"/>`):''}`,
  `${letrero(664,250,'Tara a cero',tramo(t,.2,.25)*(1-tramo(t,.31,.35)))}${ficha(IC.matcha,'1,2 g','Con el palito',tramo(t,.35,.39)*(1-tramo(t,.62,.66)))}${ficha(IC.colador,'Colado','Sin grumos',tramo(t,.67,.71))}`,lin(t,.94,.98));
}
// Fuera el colador, 20 ml de agua bien caliente y a mezclar sin prisa
function agua(t,s){
  const sube=tramo(t,.02,.14),e=tramo(t,.15,.22)*(1-tramo(t,.42,.48)),a=lin(t,.23,.42),b=tramo(t,.5,.58),k=lin(t,.56,.9),niv=a>0?mez(FONDO,384,a):null,x=CX+Math.sin(s*3)*38*b;
  return escena(`${tazaCorte(CX,niv,color(AGUA,VERDE,Math.min(1,a*.45+k)),`${montoncito(CX,1,1-tramo(k,.1,.7))}${b>0?removedor(x,mez(-150,315,b),Math.sin(s*3)*4*b,1):''}${niv!=null&&b>0?`<rect x="${CX-170}" y="${niv}" width="340" height="60" fill="${color(AGUA,VERDE,Math.min(1,.45+k))}" opacity=".55"/>`:''}`)}
  ${b>0?`<clipPath id="ml-fuera"><rect x="0" y="-500" width="800" height="${BORDE+500}"/></clipPath><g clip-path="url(#ml-fuera)">${removedor(x,mez(-150,315,b),Math.sin(s*3)*4*b,1)}</g>`:''}
  ${a>0&&a<1?chorro(`M${CX} 176 V${niv+4}`,'#8FCDE2',11):''}${hervidor(CX,e)}${tamiz(CX+sube*40,BORDE-4-sube*330,0,1-tramo(t,.1,.15))}${vapor(CX-84,232,tramo(t,.44,.5)*.8,s)}`,
  `${ficha(IC.agua,'20 ml','Bien caliente',tramo(t,.16,.22)*(1-tramo(t,.48,.53)))}${ficha(IC.batidor,'Suave','Sin grumos',tramo(t,.55,.61))}`,lin(t,.93,.97));
}
// 30 segundos rápido, rozando el fondo, y otros 30 suave hasta que queda una crema espesa
function batir(t,s){
  const r=lin(t,.04,.46),l=lin(t,.54,.92),rapido=t<.5,g=1-tramo(t,.93,.97),x=CX+(rapido?Math.sin(s*19)*46:Math.sin(s*3.2)*40)*g,y=mez(-150,315,g),niv=384-r*10-l*4,alta=6+r*20+l*6;
  const tinte=color(VERDE,[112,168,34],r),dentro=`${g>0?removedor(x,y,0,1):''}<rect x="${CX-170}" y="${niv}" width="340" height="70" fill="${tinte}" opacity=".55"/><rect x="${CX-170}" y="${niv-alta*.4}" width="340" height="${alta}" fill="${rgb(CREMA)}"/>${l<1?burbujas(CX,niv,118,mez(mez(3,10,r),1,l),s):''}`;
  return escena(`${tazaCorte(CX,niv,tinte,dentro)}${g>0?`<clipPath id="ml-fuera"><rect x="0" y="-500" width="800" height="${BORDE+500}"/></clipPath><g clip-path="url(#ml-fuera)">${removedor(x,y,0,g)}</g>`:''}`,
  `${crono(536,116,rapido?r:l,Math.round((rapido?r:l)*30))}${letrero(718,116,rapido?'Rápido':'Suave',1,150,32)}
  ${rapido?lupa(384,lin(t,.1,.15),'#FFF6D0',`<clipPath id="ml-lupa"><circle cx="530" cy="384" r="86"/></clipPath><g clip-path="url(#ml-lupa)"><rect x="430" y="352" width="200" height="74" fill="${tinte}"/>${rep(7,i=>raya(`M${500+i*10+Math.sin(s*19)*12} 290L${482+i*16+Math.sin(s*19)*16} 423`,i%2?'#B98744':'#F0CF92',8))}<rect x="430" y="426" width="200" height="60" fill="#F7C51E"/><path d="M430 426H630" ${o('#A86F08',4)}/></g>`,'Sin apretar','el fondo',0)
  :lupa(384,lin(t,.84,.89),rgb(CREMA),rep(60,i=>{const q=Math.sqrt((i+.5)/60)*76;return `<circle cx="${530+Math.cos(i*2.4)*q}" cy="${384+Math.sin(i*2.4)*q}" r="2.2" fill="#E3F3B4"/>`}),'Crema','espesa',0)}`);
}
// La mano en la jarra: cuando quema, está
const MANO=`${raya('M-214 96L-122 50','#F0BE96',62)}${[[-30,0],[-6,10],[18,10],[41,0]].map(([y,x])=>raya(`M-112 ${y+10}Q-70 ${y-6} ${-22+x} ${y}`,'#9A5A34',29)+raya(`M-112 ${y+10}Q-70 ${y-6} ${-22+x} ${y}`,'#F6CBA6',22)).join('')}<path d="M-144 20Q-132 -34 -100 -30L-88 62Q-118 84 -146 62Z" fill="#F6CBA6"/>${raya('M-146 18Q-132 -38 -98 -36','#9A5A34',4)}${raya('M-240 72L-150 24M-206 128L-140 84Q-116 82 -96 66','#9A5A34',4)}`;
function cremar(t,s){
  const cx=330,y=322,e=1.7,echa=tramo(t,.02,.08)*(1-tramo(t,.3,.36)),a=lin(t,.1,.3),w=tramo(t,.36,.44)*(1-tramo(t,.86,.92)),c=lin(t,.45,.86),on=c>0&&c<1;
  const niv=a>0?mez(65,4,a)-c*36:65,m=tramo(t,.58,.66),q=tramo(t,.78,.86);
  const espuma=c>0?`<rect x="-80" y="${niv}" width="160" height="${4+c*18}" fill="#FFFFFF"/>${on?rep(9,i=>`<circle cx="${-46+i*11+Math.sin(s*9+i)*3}" cy="${niv+5+(i%3)*4}" r="${mez(5,1.2,c)}" fill="#fff" stroke="#D9C79C" stroke-width="1.2"/>`):''}${on?[0,1].map(i=>`<ellipse cx="${Math.sin(s*5)*3}" cy="${34+i*12}" rx="${30-i*8}" ry="7" fill="none" ${o('#DCC48E',3)} stroke-dasharray="24 16" stroke-dashoffset="${-s*90}"/>`).join(''):''}`:'';
  const ty=mez(-330,0,w),tubo=`M${cx+30} ${-140+ty}V${150+ty}Q${cx+30} ${190+ty} ${cx+14} ${y+18+ty}`;
  const lanza=w>0?raya(tubo,D,20)+raya(tubo,'#C9D1D5',13)+raya(tubo,'#fff',3.5,.8):'';
  return escena(`${sombra(cx,449,116,10)}${jarraCorte(cx,y,e,niv,espuma)}${lanza}${on?rep(4,i=>{const v=(s*1.6+i*.25)%1;return `<circle cx="${cx+12+Math.sin(i*3+s*4)*20}" cy="${y+22+v*50}" r="${5-v*3}" fill="#fff" opacity="${1-v}"/>`}):''}
  ${a>0&&a<1?chorro(`M${cx} 158V${y+niv*e}`,'#FFFDF4',15):''}${echa>0?`<g opacity="${echa}" transform="translate(${cx+96} 92) rotate(-78) scale(1.75)">${BRIK_LECHE}</g>`:''}
  ${m>0?`<g opacity="${m}" transform="translate(${cx-8-(1-m)*120} ${y+20}) scale(1.02)">${MANO}</g>`:''}${vapor(cx-20,178,tramo(t,.7,.8),s)}`,
  `${ficha(IC.leche,'250 ml','Fresca',tramo(t,.03,.09)*(1-tramo(t,.36,.42)))}${letrero(654,150,'Crema la leche',tramo(t,.44,.5)*(1-tramo(t,.7,.75)),270,30)}${letrero(654,214,'La jarra quema',q,270,30)}${letrero(654,284,'60-70 °C',q,250,38)}`,lin(t,.93,.97));
}
// El primer chorro cae desde arriba para romper la crema y da vueltas para que todo se integre.
function integrar(t,s){
  const ap=tramo(t,.02,.1),k=lin(t,.14,.86),on=k>0&&k<1,fin=tramo(t,.88,.94),vuelta=s*3.4,x=CX+4+Math.cos(vuelta)*46*(on?1:0),sy=mez(46,104,tramo(t,.55,.86)),niv=mez(374,288,k),tinte=color(VERDE,LATTE,Math.min(1,k*1.15));
  const remolino=on?[0,1,2].map(i=>raya(`M${x-70+i*20} ${niv+34+i*22}q${40+Math.sin(s*4+i)*14} ${22-i*4} ${92-i*10} ${-4+i*6}`,'#FFFBEF',13-i*3,.5*(1-k*.6))).join(''):'';
  const crema=`<rect x="${CX-180}" y="${niv}" width="360" height="${mez(20,15,k)}" fill="${color(CREMA,[178,212,104],k)}"/>${on?`<ellipse cx="${x}" cy="${niv+6}" rx="26" ry="11" fill="#FFFBEF"/>`:''}`;
  return escena(`${tazaCorte(CX,niv,tinte,remolino+crema)}${on?chorro(`M${x} ${sy+4}V${niv+4}`,'#FFFBEF',mez(9,13,k)):''}${jarraVierte(x,sy+4,mez(30,58,k)*(1-fin),1.12,ap*(1-fin))}`,
  `<g opacity="${ap}">${tazaArriba(656,330,104,tinte,`${on?rep(16,i=>{const a=vuelta-i*.2;return `<circle cx="${Math.cos(a)*48}" cy="${Math.sin(a)*48}" r="${14-i*.7}" fill="#FFFBEF" opacity="${(1-i/16)*.6}"/>`}):''}${giro(0,0,72,72,s,'#3F6A0E')}`,mez(.3,.85,k))}</g>${letrero(656,82,'Desde arriba',ap,260,32)}${letrero(656,150,'En círculos',ap,260,32)}`,lin(t,.93,.97));
}
// El cisne aparece en la crema, sin rótulos, y al final se ve la taza terminada en su plato
function servir(v,s){
  const t=Math.min(1,v/.78),k=lin(t,.1,.88),ap=tramo(t,0,.07)*(1-tramo(t,.9,.96)),hecha=tramo(v,.8,.87);
  // Por dónde va el pico: las plumas, el cuerpo, el cuello y la cabeza
  const RUTA=[[0,8,10],[.5,70,-4],[.6,0,58],[.66,-38,40],[.76,-64,-8],[.84,-38,-44],[.9,-48,-74],[1,-84,-52]],i=Math.max(1,RUTA.findIndex(([m])=>m>=k)),[a,b]=[RUTA[i-1],RUTA[i]],q=lin(k,a[0],b[0]);
  const esc=212/118*.86,x=400+(mez(a[1],b[1],q)+(k<.5&&k>0?Math.sin(s*13)*9:0))*esc,y=222+mez(a[2],b[2],q)*esc;
  return `${escena(hecha>=1?'':`<g opacity="${1-hecha}">${tazaArriba(400,222,212,rgb(LATTE),`<circle r="99" fill="none" stroke="${rgb(VERDE)}" stroke-width="9" opacity=".55"/>${cisne(k)}`)}
  ${ap>0?`<g opacity="${ap}"><circle cx="${x}" cy="${y}" r="13" fill="#FFFBEF"/>${raya(`M${x+5} ${y-22}Q${x} ${y-12} ${x} ${y}`,'#FFFBEF',13)}</g>`:''}${jarraVierte(x+6,y-24,38,1,ap)}</g>`,'',lin(v,.93,.97))}${hecha>0?`<g opacity="${hecha}" transform="translate(400 456)">${enElPlato(0,s)}</g>`:''}`;
}

/* ================= Presentación ================= */
// La taza se apoya en su plato. También es la portada
export const enElPlato=(cae,s,humo=1,op=1)=>`${servida(rgb(LATTE),cae,op)}${vapor(-10,-262-cae,humo,s)}`;
const presentar=(t,s)=>{const op=tramo(t,.14,.24),cae=(1-tramo(t,.16,.46))*190;
  return `<rect x="-1200" y="450" width="3000" height="600" fill="var(--animacion-suelo, #111)"/><g transform="translate(290 428)">${enElPlato(cae,s,tramo(t,.5,.6),op)}</g>${sello(458,30,lin(t,.9,.94))}`};

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 remojar:{f:remojar,seg:8,quieto:.98,a:'Se llena un bol de agua caliente y el batidor de bambú se queda dentro, en remojo.'},
 pesar:{f:pesar,seg:12,quieto:.8,a:'La taza amarilla va sobre la báscula negra, con el colador encima. Se pone a cero. Con el palito de bambú se echan 1,2 gramos de matcha y se cuelan moviendo el colador.'},
 agua:{f:agua,seg:10,quieto:.85,a:'Se quita el colador y se añaden 20 mililitros de agua bien caliente. El batidor mezcla despacio hasta que no quedan grumos.'},
 batir:{f:batir,seg:12,quieto:.9,a:'El batidor se mueve rápido durante 30 segundos, rozando el fondo de la taza sin apretar. Después, otros 30 segundos despacio, hasta que las burbujas desaparecen y queda una crema espesa.'},
 cremar:{f:cremar,seg:11,quieto:.88,a:'Se echan 250 mililitros de leche fresca en la jarra y se crema con el vaporizador. Está lista cuando la jarra quema en la mano, entre 60 y 70 grados.'},
 integrar:{f:integrar,seg:9,quieto:.5,a:'El chorro de leche cae desde arriba para romper la crema y da vueltas en círculos hasta que todo se integra.'},
 servir:{f:servir,seg:12,quieto:.99,a:'En la crema aparece un cisne. Al final se ve la taza terminada en su plato.'}
};
export const presentacion={f:presentar,seg:7,quieto:.98,caja:'70 -30 440 480',a:'La taza amarilla, ya terminada, se apoya en su plato amarillo.'};
