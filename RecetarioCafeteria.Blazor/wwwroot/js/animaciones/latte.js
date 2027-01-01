// Lo que comparten las bebidas con leche cremada: la báscula, el café, la leche, el latte art y la taza en su plato.
import { lin, tramo, mez, color, rep, txt, sello } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G, o } from './tostada-pintada.js';
import { raya, forma, sombra, escena, letrero, suelto, vapor, chorro, boteEspecia, botella, BRIK_LECHE } from './bebida-pintada.js';
import { ficha } from './bol.js';
import { BORDE, FONDO, tazaCorte, tazaArriba, servida, CAPAS, tulipa, RUTA_CISNE, cisne, corazon, HOJAS, roseta, jarraCorte, jarraVierte } from './taza.js';

const CX=250, rgb=c=>`rgb(${c})`;
// Colores: base (lo que hay en la taza), latte (ya con la leche), crema (lo de encima al empezar) y claro (al acabar)
export const TONO_CAFE={base:[88,48,24],latte:[172,106,54],crema:[176,112,56],claro:[206,150,92],giro:'#3A1C0C'};

/* ================= Piezas ================= */
export const BASCULA=peso=>suelto(`${forma('M-46 4H46L57 30H-57Z',G('negro'),3)}${forma('M-57 30H57V42Q57 50 50 50H-50Q-57 50 -57 42Z','#1D1A19',3)}${forma('M-44 -6H44V4H-44Z',G('chapa'),3)}<rect x="-28" y="11" width="56" height="25" rx="5" fill="#0E0D0C" ${o('#6F6964',2)}/>${txt(0,30,peso,17,'middle','#BFF26B')}`);
// Báscula negra debajo de la taza
export const ALTO=58;
export const bascula=(cx,texto,op=1)=>`<g opacity="${op}">${sombra(cx,449,176,10)}${forma(`M${cx-112} 392H${cx+112}V404H${cx-112}Z`,G('chapa'),4)}${forma(`M${cx-150} 404H${cx+150}L${cx+170} 440Q${cx+170} 450 ${cx+160} 450H${cx-160}Q${cx-170} 450 ${cx-170} 440Z`,G('negro'),5)}<rect x="${cx-62}" y="409" width="124" height="36" rx="8" fill="#0E0D0C" ${o('#6F6964',2.5)}/>${txt(cx,437,texto,29,'middle','#BFF26B')}</g>`;
// Flecha que da la vuelta: los movimientos circulares
const giro=(x,y,rx,ry,s,c=D)=>`<g fill="none"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${o(c,5)} stroke-dasharray="16 12" stroke-dashoffset="${-s*50}" opacity=".8"/></g>`;
// Portafiltros: cazo de acero, dos picos y mango negro. Con el borde del cazo en y=0
export const porta=(x,y,e=1)=>`<g transform="translate(${x} ${y}) scale(${e})">${raya('M70 14H196',D,34)}${raya('M70 14H194','#35312F',25)}${raya('M84 8H186','#7A746F',5)}${forma('M-30 40H30L24 58H-24Z',G('chapa'),4)}${raya('M-15 58V70M15 58V70',D,17)}${raya('M-15 58V70M15 58V70','#C3CBCF',9)}${forma('M-72 0H72V28Q72 42 56 42H-56Q-72 42 -72 28Z',G('molde'),5)}${raya('M-56 10V26','#fff',6,.8)}</g>`;
export const PORTAFILTROS=suelto(`<g transform="translate(-25 0) scale(.39)">${porta(0,0)}</g>`);
// Grupo de la cafetera, que baja desde arriba, con el portafiltros puesto
const grupo=cx=>`${forma(`M${cx-64} -520H${cx+64}V44H${cx-64}Z`,G('molde'),5)}${raya(`M${cx-44} -500V30`,'#fff',7,.7)}${forma(`M${cx-88} 38H${cx+88}V82H${cx-88}Z`,G('negro'),5)}${raya(`M${cx-72} 52H${cx+40}`,'#7A746F',5)}${porta(cx,84)}`;
// Lo que sale de la cafetera: uno o dos chorros, y la crema encima. niv: hasta dónde llega
const cafe=(t,s,{base,crema},dos,hasta)=>{const a=lin(t,.14,.78),on=a>0&&a<1,niv=a>0?mez(FONDO,hasta,a):null;
  return `${tazaCorte(CX,niv,rgb(base),niv==null?'':`<rect x="${CX-170}" y="${niv}" width="340" height="${4+a*9}" fill="${rgb(crema)}"/>`)}${on?(dos?[-15,15]:[0]).map(x=>chorro(`M${CX+x} ${dos?152:156}Q${CX+x+Math.sin(s*9+x)*1.5} 220 ${CX+x*.8} ${niv+4}`,rgb(base),dos?8:9)).join(''):''}${grupo(CX)}${vapor(CX-96,232,tramo(t,.5,.62)*.8,s)}`};

/* ================= Pantalla partida: simple y grande ================= */
// Cada lado dibuja la escena entera en pequeño. base: dónde se apoya; cx: el centro de lo que se ve
const lado=(x,e,cx,dentro,id)=>`<clipPath id="${id}"><rect x="${x-200}" y="-400" width="398" height="1300"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x-cx*e} ${404-450*e}) scale(${e})">${dentro}</g></g>`;
const partida=(simple,grande,abajo,t,cx=CX+14)=>`${lado(200,.68,cx,simple,'lt-izq')}${lado(600,.8,cx,grande,'lt-der')}<path d="M400 -300V820" stroke="${D}" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 16"/>
  <g transform="translate(0 36)">${letrero(200,10,'Simple',1,190,31)}${letrero(600,10,'Grande',1,190,31)}</g>${abajo}`;
const pies=(a,b,op=1)=>`${letrero(200,478,a,op,330,34)}${letrero(600,478,b,op,330,34)}`;
const enPartida=(dibujo,pie,ok)=>`${escena('','',0)}${dibujo}${pie}${ok>0?sello(400,246,ok):''}`;

/* ================= Café ================= */
export const extraer=(tono,dib,cantidad,nota)=>(t,s)=>escena(cafe(t,s,tono,1,360),ficha(dib,cantidad,nota,tramo(t,.06,.12)),lin(t,.9,.95));
export const espressos=(t,s)=>enPartida(partida(cafe(t,s,TONO_CAFE,0,392),cafe(t,s,TONO_CAFE,1,360),pies('1 espresso','2 espressos'),t),'',lin(t,.9,.95));

/* ================= Sirope, canela y chocolate ================= */
const GOTEO=.18, FIN=.6;
// Botella que se inclina y echa el sirope. tiene: lo que ya había en la taza, [nivel, color] o nada
const sirope=(t,s,col,sube,tiene)=>{const ap=tramo(t,.02,.1)*(1-tramo(t,.68,.76)),g=-112*tramo(t,.08,.16)*(1-tramo(t,.62,.68)),a=lin(t,GOTEO,FIN),on=a>0&&a<1,r=g*Math.PI/180,e=1.9,y0=tiene?tiene[0]:FONDO,niv=a>0||tiene?y0-sube*a:null;
  return `${tazaCorte(CX,niv,tiene?tiene[1]:rgb(col),tiene?`<rect x="${CX-170}" y="${niv}" width="340" height="12" fill="${rgb(TONO_CAFE.crema)}"/>`:'')}${on?chorro(`M${CX} 132V${niv+6}`,rgb(col),9):''}${ap>0?`<g opacity="${ap}" transform="translate(${CX-63*e*Math.sin(r)} ${130+63*e*Math.cos(r)}) rotate(${g}) scale(${e})">${botella(col)}</g>`:''}`};
export const echarSirope=(col,dib,cantidad,nota)=>(t,s)=>escena(sirope(t,s,col,26),ficha(dib,cantidad,nota,tramo(t,.06,.12)),lin(t,.9,.95));
export const siropes=(col,a,b)=>(t,s)=>enPartida(partida(sirope(t,s,col,9,[392,rgb(TONO_CAFE.base)]),sirope(t,s,col,18,[360,rgb(TONO_CAFE.base)]),pies(a,b),t),'',lin(t,.9,.95));
// Motas de polvo repartidas por la taza (círculo de radio 100) y por el borde. k: cuánto ha caído
const azar=n=>{const v=Math.sin(n*127.1+31.7)*43758.5;return v-Math.floor(v)};
const MOTAS=Array.from({length:150},(_,i)=>{const q=Math.sqrt(azar(i))*93,a=azar(i+500)*Math.PI*2;return [+(Math.cos(a)*q).toFixed(1),+(Math.sin(a)*q).toFixed(1)]});
const punto=(x,y,i,cols)=>`<circle cx="${x}" cy="${y}" r="${1.7+i%3*.8}" fill="${cols[i%cols.length]}"/>`;
export const motas=(k,cols,n=150,desde=0)=>MOTAS.slice(0,n).map(([x,y],i)=>i<k*n&&Math.hypot(x,y)>=desde?punto(x,y,i,cols):'').join('');
export const borde=(k,cols,r=111)=>rep(96,i=>{const a=i*2.4+azar(i)*.5,q=r+azar(i+90)*9-4;return i<k*96?punto((Math.cos(a)*q).toFixed(1),(Math.sin(a)*q).toFixed(1),i,cols):''});
// Bote boca abajo sobre la taza vista desde arriba. cols: colores del polvo. alBorde: también cae en el borde
export const espolvorear=({liquido,cols,n=34,alBorde=0,lado:derecha})=>(t,s)=>{
  const ap=tramo(t,.04,.12)*(1-tramo(t,.72,.8)),k=lin(t,.14,alBorde?.46:.68),b=alBorde?lin(t,.44,.7):0,on=ap>0&&(b>0?b<1:k>0&&k<1),vuelta=b*Math.PI*2-1.2,bx=b>0?Math.cos(vuelta)*188:Math.sin(s*2)*70,by=b>0?Math.sin(vuelta)*188:Math.cos(s*1.4)*50,tiembla=on?Math.sin(s*24)*5:0;
  const x=268+bx,y=222+by;
  return escena(`${tazaArriba(268,222,206,rgb(liquido),motas(k,cols,n)+borde(b,cols))}${on?rep(12,i=>{const v=(s*2.4+i*.37)%1;return punto(x-14+(i*17)%32,y-46+v*46,i,cols)}):''}${ap>0?`<g opacity="${ap}" transform="translate(${x+30} ${y-112+tiembla}) rotate(-158) scale(1.25)">${boteEspecia(cols[0])}</g>`:''}`,derecha(t),lin(t,.9,.95));
};

/* ================= Leche ================= */
// La mano en la jarra: cuando quema, está
const MANO=`${raya('M-214 96L-122 50','#F0BE96',62)}${[[-30,0],[-6,10],[18,10],[41,0]].map(([y,x])=>raya(`M-112 ${y+10}Q-70 ${y-6} ${-22+x} ${y}`,'#9A5A34',29)+raya(`M-112 ${y+10}Q-70 ${y-6} ${-22+x} ${y}`,'#F6CBA6',22)).join('')}<path d="M-144 20Q-132 -34 -100 -30L-88 62Q-118 84 -146 62Z" fill="#F6CBA6"/>${raya('M-146 18Q-132 -38 -98 -36','#9A5A34',4)}${raya('M-240 72L-150 24M-206 128L-140 84Q-116 82 -96 66','#9A5A34',4)}`;
// La jarra, de principio a fin: entra la leche, baja el vaporizador y la mano nota el calor.
// lleno: hasta dónde llega la leche; menos es más. tinte y poso: color de la leche y lo que hay en el fondo, según lo fundido
const vaporizar=(t,s,lleno=4,{tinte=()=>'#FFF3D6',poso=()=>'',espumoso='#FFFFFF'}={})=>{
  const cx=330,y=322,e=1.7,echa=tramo(t,.02,.08)*(1-tramo(t,.3,.36)),a=lin(t,.1,.3),w=tramo(t,.36,.44)*(1-tramo(t,.86,.92)),c=lin(t,.45,.86),on=c>0&&c<1;
  const niv=a>0?mez(65,lleno,a)-c*36:65,m=tramo(t,.58,.66);
  const blanco=typeof espumoso==='string'?espumoso:espumoso(c);
  const espuma=c>0?`<rect x="-80" y="${niv}" width="160" height="${4+c*18}" fill="${blanco}"/>${on?rep(9,i=>`<circle cx="${-46+i*11+Math.sin(s*9+i)*3}" cy="${niv+5+(i%3)*4}" r="${mez(5,1.2,c)}" fill="${blanco==='#FFFFFF'?'#fff':blanco}" stroke="#D9C79C" stroke-width="1.2"/>`):''}${on?[0,1].map(i=>`<ellipse cx="${Math.sin(s*5)*3}" cy="${34+i*12}" rx="${30-i*8}" ry="7" fill="none" ${o('#DCC48E',3)} stroke-dasharray="24 16" stroke-dashoffset="${-s*90}"/>`).join(''):''}`:'';
  const ty=mez(-330,0,w),tubo=`M${cx+30} ${-140+ty}V${150+ty}Q${cx+30} ${190+ty} ${cx+14} ${y+18+ty}`;
  const lanza=w>0?raya(tubo,D,20)+raya(tubo,'#C9D1D5',13)+raya(tubo,'#fff',3.5,.8):'';
  return `${sombra(cx,449,116,10)}${jarraCorte(cx,y,e,niv,poso(c)+espuma,tinte(c))}${lanza}${on?rep(4,i=>{const v=(s*1.6+i*.25)%1;return `<circle cx="${cx+12+Math.sin(i*3+s*4)*20}" cy="${y+22+v*50}" r="${5-v*3}" fill="#fff" opacity="${1-v}"/>`}):''}
  ${a>0&&a<1?chorro(`M${cx} 158V${y+niv*e}`,'#FFFDF4',15):''}${echa>0?`<g opacity="${echa}" transform="translate(${cx+96} 92) rotate(-78) scale(1.75)">${BRIK_LECHE}</g>`:''}
  ${m>0?`<g opacity="${m}" transform="translate(${cx-8-(1-m)*120} ${y+20}) scale(1.02)">${MANO}</g>`:''}${vapor(cx-20,178,tramo(t,.7,.8),s)}`;
};
export const cremar=ml=>(t,s)=>{const q=tramo(t,.78,.86);
  return escena(vaporizar(t,s,ml>260?-8:4),
  `${ficha(A.leche,`${ml} ml`,'Fresca',tramo(t,.03,.09)*(1-tramo(t,.36,.42)))}${letrero(654,150,'Crema la leche',tramo(t,.44,.5)*(1-tramo(t,.7,.75)),270,30)}${letrero(654,214,'La jarra quema',q,270,30)}${letrero(654,284,'60-70 °C',q,250,38)}`,lin(t,.93,.97))};
export const leches=(a,b)=>(t,s)=>{const q=tramo(t,.78,.86);
  return enPartida(partida(vaporizar(t,s,34),vaporizar(t,s,-8),`${pies(`${a} ml`,`${b} ml`,1-q)}${pies('60-70 °C','60-70 °C',q)}`,t,330),'',lin(t,.93,.97))};
// El chocolate rallado se funde en la leche con el vaporizador
export const fundir=(ml,claro,oscuro)=>(t,s)=>{const q=tramo(t,.78,.86),c=lin(t,.45,.82);
  return escena(vaporizar(t,s,14,{tinte:()=>c>0?color([255,243,214],oscuro,c):'#FFF3D6',espumoso:()=>color([255,250,240],claro,c),poso:()=>virutas(1-tramo(c,.1,.9))}),
  `${ficha(A.leche,`${ml} ml`,'Leche',tramo(t,.03,.09)*(1-tramo(t,.36,.42)))}${letrero(654,150,'Funde todo',tramo(t,.44,.5)*(1-tramo(t,.7,.75)),270,30)}${letrero(654,214,'Bien caliente',q,270,30)}`,lin(t,.93,.97))};
// Montón de virutas en el fondo de la jarra (coordenadas de la jarra). op: cuánto se ve
export const virutas=(op,k=1)=>op<=0?'':`<g opacity="${op}">${rep(46,i=>{if(i/46>=k)return '';const x=((i*37)%97-48)*(1-(i/46)*.55),y=60-(i/46)*32;return raya(`M${(x-5).toFixed(1)} ${y.toFixed(1)}q5 ${i%2?-6:5} 10 ${i%3-1}`,['#5A2E18','#7A4322','#3E1D0D'][i%3],4.5)})}</g>`;

// El primer chorro cae desde arriba. En círculos, para que todo se integre; o fijo en un punto, para no mover lo de arriba
// encima: motas que se quedan en la superficie, para la taza de la derecha
export const integrar=(tono,{fijo=0,encima=()=>''}={})=>(t,s)=>{
  const {base,latte,crema:oscura,claro}=tono;
  const ap=tramo(t,.02,.1),k=lin(t,.14,.86),on=k>0&&k<1,fin=tramo(t,.88,.94),vuelta=s*3.4,x=CX+4+(fijo?0:Math.cos(vuelta)*46*(on?1:0)),sy=mez(46,104,tramo(t,.55,.86)),niv=mez(374,288,k),tinte=color(base,latte,Math.min(1,k*1.15));
  const remolino=on&&!fijo?[0,1,2].map(i=>raya(`M${x-70+i*20} ${niv+34+i*22}q${40+Math.sin(s*4+i)*14} ${22-i*4} ${92-i*10} ${-4+i*6}`,'#FFFBEF',13-i*3,.5*(1-k*.6))).join(''):'';
  const capa=`<rect x="${CX-180}" y="${niv}" width="360" height="${mez(20,15,k)}" fill="${color(oscura,claro,k)}"/>${on?`<ellipse cx="${x}" cy="${niv+6}" rx="26" ry="11" fill="#FFFBEF"/>`:''}${fijo?rep(44,i=>{const X=CX-150+i*7;return Math.abs(X-x)<30?'':punto(X,niv+2+(i%3)*3,i,fijo)}):''}`;
  const mancha=fijo?`${encima(1)}${on||k>=1?`<circle r="${mez(12,34,k)}" fill="#FFFBEF"/>`:''}`:`${on?rep(16,i=>{const a=vuelta-i*.2;return `<circle cx="${Math.cos(a)*48}" cy="${Math.sin(a)*48}" r="${14-i*.7}" fill="#FFFBEF" opacity="${(1-i/16)*.6}"/>`}):''}${giro(0,0,72,72,s,tono.giro)}`;
  return escena(`${tazaCorte(CX,niv,tinte,remolino+capa)}${on?chorro(`M${x} ${sy+4}V${niv+4}`,'#FFFBEF',mez(9,13,k)):''}${jarraVierte(x,sy+4,mez(30,58,k)*(1-fin),1.12,ap*(1-fin))}`,
  `<g opacity="${ap}">${tazaArriba(656,330,104,tinte,mancha,mez(.3,.85,k))}</g>${letrero(656,82,fijo?'Punto fijo':'Desde arriba',ap,260,32)}${letrero(656,150,fijo?'Sin moverlo':'En círculos',ap,260,32)}`,lin(t,.93,.97));
};

/* ================= Latte art ================= */
// Cada dibujo: cómo se ve cuando lleva k (0 a 1) y por dónde va el pico de la jarra
const ruta=pts=>k=>{const i=Math.max(1,pts.findIndex(([m])=>m>=k)),[a,b]=[pts[i-1],pts[i]],v=lin(k,a[0],b[0]);return [mez(a[1],b[1],v),mez(a[2],b[2],v)]};
export const TULIPA={f:tulipa,punta:k=>{const n=Math.min(4,Math.floor(k/.19)),sig=Math.min(4,n+1),q=tramo(k,n*.19+.13,n*.19+.19);return [0,mez(CAPAS[n][0],CAPAS[sig][0],q)]},vaiven:5};
export const CORAZON={f:corazon,punta:ruta([[0,0,10],[.75,0,-8],[1,0,72]]),vaiven:6};
export const CISNE={f:cisne,punta:ruta(RUTA_CISNE),vaiven:9};
export const ROSETA={f:roseta,punta:ruta([[0,0,HOJAS[0][0]],[.8,0,HOJAS.at(-1)[0]],[.86,0,-74],[1,0,82]]),vaiven:22};
// El dibujo aparece en la crema, sin rótulos, y al final se ve la taza terminada en su plato
// encima y canto: el polvo que queda en la bebida y en el borde de la taza
export const servir=(tono,arte,que={})=>(v,s)=>{
  const t=Math.min(1,v/.78),k=lin(t,.1,.88),ap=tramo(t,0,.07)*(1-tramo(t,.9,.96)),hecha=tramo(v,.8,.87),{encima=()=>'',canto=()=>''}=que;
  const esc=212/118,[px,py]=arte.punta(k),x=400+px*esc+(k>0&&k<1?Math.sin(s*13)*arte.vaiven:0),y=222+py*esc;
  return `${escena(hecha>=1?'':`<g opacity="${1-hecha}">${tazaArriba(400,222,212,rgb(tono.latte),`<circle r="99" fill="none" stroke="${rgb(tono.base)}" stroke-width="9" opacity=".55"/>${encima(1)}${arte.f(k)}${canto(1)}`)}
  ${ap>0?`<g opacity="${ap}"><circle cx="${x}" cy="${y}" r="13" fill="#FFFBEF"/>${raya(`M${x+5} ${y-22}Q${x} ${y-12} ${x} ${y}`,'#FFFBEF',13)}</g>`:''}${jarraVierte(x+6,y-24,38,1,ap)}</g>`,'',lin(v,.93,.97))}${hecha>0?`<g opacity="${hecha}" transform="translate(400 456)">${enElPlato(tono,arte,que)(0,s)}</g>`:''}`;
};

/* ================= Presentación ================= */
// La taza se apoya en su plato. También es la portada
export const enElPlato=(tono,arte,{encima=()=>'',canto=()=>''}={})=>(cae,s,humo=1,op=1)=>`${servida(rgb(tono.latte),cae,op,`${encima(1)}${arte.f(1)}`,canto(1,118))}${vapor(-10,-262-cae,humo,s)}`;
export const presentar=(tono,arte,que)=>({f:(t,s)=>{const op=tramo(t,.14,.24),cae=(1-tramo(t,.16,.46))*190;
  return `<rect x="-1200" y="450" width="3000" height="600" fill="var(--animacion-suelo, #111)"/><g transform="translate(290 428)">${enElPlato(tono,arte,que)(cae,s,tramo(t,.5,.6),op)}</g>${sello(458,30,lin(t,.9,.94))}`},
  seg:7,quieto:.98,caja:'70 -30 440 480',a:'La taza amarilla, ya terminada, se apoya en su plato amarillo.'});
