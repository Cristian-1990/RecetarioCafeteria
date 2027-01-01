// Los seis rellenos en estilo pintado: el mollete, lo que lleva dentro, las patatas, la bandeja y los pasos iguales.
// Los colores, la tabla y el tostador son los de las tostadas (tostada-pintada.js). Los croissants usan lo de dentro y la bandeja.
import { lin, tramo, mez, color, rep } from './comun.js';
import { caida, tumbado } from './bandeja.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { DEGRADADOS, UTENSILIOS, TONOS, D, G, o, tabla, etiqueta, listo, columna, untadorCon, enVuelo, tostarCon, reloj } from './tostada-pintada.js';

/* ================= El mollete ================= */
const PAN='#5E3510';
// Visto desde arriba, abierto: la miga de una mitad. Mide unos 250 x 220
const MITAD='M-125 2C-128 -64 -72 -110 2 -110C76 -109 128 -62 125 4C122 68 70 110 -2 110C-76 110 -122 66 -125 2Z';
const POROS=[[-81,-29,8],[-44,-64,6],[-7,-44,9],[35,-67,6],[76,-32,8],[92,20,5],[-92,23,6],[-55,20,9],[-18,29,6],[23,12,8],[58,38,7],[-35,70,6],[12,72,7],[51,75,5]];
// q: cuánto está tostada, de 0 a 1
export const mitad=(dentro='',q=1)=>`<path d="${MITAD}" transform="translate(4 20)" fill="#1E0C04" opacity=".38"/><path d="${MITAD}" transform="translate(0 12)" fill="${G('molleteBase')}" ${o(PAN,4)}/><path d="${MITAD}" fill="${color([232,190,126],[206,140,70],q)}" ${o(PAN,4)}/><path transform="scale(.91)" d="${MITAD}" fill="${color([253,243,218],[244,214,152],q)}"/><path transform="scale(.8)" d="${MITAD}" fill="${G('miga')}" opacity="${.25+.35*q}"/>
  ${POROS.map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.2}" ry="${r}" fill="${color([232,208,160],[205,146,72],q)}" opacity=".75"/>`).join('')}<path d="M-112 -28C-100 -66 -62 -94 -18 -100" fill="none" ${o('#FFF3D6',4)} opacity=".75"/>${dentro}`;
// Las dos mitades abiertas en la tabla: la base a la izquierda y la tapa a la derecha
export const BASE=[196,232], TAPA=[464,232];
export const abiertos=(base='',tapa='',q=1)=>`${tabla}<g transform="translate(${BASE})">${mitad(base,q)}</g><g transform="translate(${TAPA})">${mitad(tapa,q)}</g>${etiqueta(BASE[0],424,'Base')}${etiqueta(TAPA[0],424,'Tapa')}`;
// De lado, con (0,0) donde se apoya. dentro: lo que asoma entre los panes; sube y giro: cuánto se levanta la tapa
const HARINA=rep(34,i=>{const x=((i*.7549+.3)%1-.5)*150,y=-22-((i*.5698+.1)%1)*(58-Math.abs(x)*.45);return `M${x.toFixed(1)} ${y.toFixed(1)}h.1`});
export const deLado=(dentro='',sube=0,giro=0,tapa=1)=>`<path d="M-106 -46C-114 -14 -88 0 0 0C88 0 114 -14 106 -46Z" fill="${G('molleteBase')}" ${o(PAN,4)}/><path d="M-101 -45H101" ${o('#FBE9C4',6)}/>${dentro}
  ${tapa<=0?'':`<g opacity="${tapa}" transform="translate(0 ${-60-sube}) rotate(${giro})"><path d="M-109 0C-120 -52 -70 -92 0 -92C70 -92 120 -52 109 0Q0 13 -109 0Z" fill="${G('molleteTapa')}" ${o(PAN,4)}/><path d="M-101 -1Q0 11 101 -1" fill="none" ${o('#FFF6DC',5)}/><path d="M-72 -36Q-54 -64 -22 -70M14 -68Q54 -62 74 -32M-22 -36Q10 -50 40 -32" fill="none" ${o('#fff',8)} opacity=".7"/><path d="${HARINA}" ${o('#fff',3.4)} opacity=".9"/></g>`}`;

/* ================= Lo que va dentro ================= */
// Reparte n cosas por el pan sin que hagan filas: posición de la número i
export const suelto=(i,ancho=160,alto=140)=>[((i*.7549+.3)%1-.5)*ancho,((i*.5698+.1)%1-.5)*alto];
// Crema extendida en la miga. k va de 0 a 1; tono: su nombre en TONOS; granos: pepitas o trocitos por encima
const CREMA='M-98 4C-104 -28 -84 -48 -70 -60C-52 -84 -24 -78 0 -87C26 -88 44 -76 64 -66C88 -54 94 -30 98 -4C100 24 88 40 74 58C56 78 30 78 6 87C-20 90 -42 78 -62 66C-86 52 -96 32 -98 4Z';
export const extendido=(k,tono,granos='')=>{if(k<=0)return '';const [borde,som,luz]=TONOS[tono],ondas='M-70 -40Q-40 -68 -8 -44T46 -48T74 -30M-84 0Q-48 -24 -10 0T56 -4T86 4M-68 42Q-36 20 0 42T68 38M-30 70Q-6 58 26 68';
  return `<clipPath id="ext"><rect x="-140" y="-120" width="${k*280}" height="240"/></clipPath><g${k<1?' clip-path="url(#ext)"':''}><path d="${CREMA}" transform="translate(1 5)" fill="${som}" opacity=".55"/><path d="${CREMA}" fill="${G(tono)}" ${o(borde,3)}/><path d="${ondas}" transform="translate(0 5)" fill="none" ${o(som,6)} opacity=".5"/><path d="${ondas}" fill="none" ${o(luz,4)} opacity=".65"/>${granos}</g>`};
const PEPITAS=rep(30,i=>`<ellipse transform="translate(${suelto(i,150,140)}) rotate(${i*50})" rx="4.5" ry="2.6" fill="#FFE3A8" stroke="#C9742C" stroke-width="1"/>`);
export const tomate=k=>extendido(k,'tomate',PEPITAS), quesoCrema=k=>extendido(k,'quesoCrema');
// Toque de sal: granitos sueltos. k va de 0 a 1
const granito=(x,y,e=1)=>`<rect x="${x}" y="${y}" width="${5*e}" height="${5*e}" fill="#fff" ${o('#7E7468',1.4)}/>`;
export const sal=k=>rep(26,i=>k*26>i?granito(...suelto(i)):'');
// Lonchas que caen una a una, a lo largo del pan. n: cuántas han caído
export const lonchas=(dibujo,n,sitios=[[-3,-37,-3],[3,35,3]])=>sitios.map(([x,y,r],i)=>{const u=lin(n,i,i+1);return u>0?`<g opacity="${Math.min(1,u*3)}" transform="translate(${x} ${mez(y-190,y,u*u)}) rotate(${r}) scale(${mez(1.15,1,u)})">${dibujo}</g>`:''}).join('');
// Loncha tumbada, de unos 200 x 80. grad: su degradado; canto: el color del borde; dentro: sus vetas
const LONCHA='M-100 2C-106 -22 -80 -38 -52 -35C-32 -44 -8 -37 14 -40C44 -44 80 -36 95 -17C107 -2 99 18 82 27C60 39 36 33 14 39C-14 44 -40 37 -62 35C-86 32 -98 18 -100 2Z';
export const loncha=(grad,canto,borde,dentro)=>`<path d="${LONCHA}" transform="translate(3 6)" fill="#2A1206" opacity=".3"/><path d="${LONCHA}" fill="${canto}" ${o(borde,3.5)}/><path d="${LONCHA}" transform="scale(.94 .87)" fill="${G(grad)}"/>${dentro}<path d="M-82 -12Q-68 -28 -44 -27" fill="none" ${o('#fff',5)} opacity=".7"/>`;
export const york=loncha('york','#D96C68','#8A3436',`<path d="M-50 -4Q-28 -18 -6 -8M14 -20Q36 -28 56 -18M10 12Q34 2 58 12M-56 18Q-38 10 -22 20" fill="none" ${o('#FFE9E4',4.5)}/>`);
export const pavo=loncha('pavo','#C98A4C','#7A4A22',`<path d="M-54 -4h.1M-28 -18h.1M-8 2h.1M16 -16h.1M44 -8h.1M68 2h.1M28 14h.1M-30 18h.1M-66 12h.1M54 -24h.1M2 24h.1" ${o('#C9A074',6)}/>`);
export const jamon=loncha('jamon','#FBE6D0','#5C0F12',`<path d="M-78 4Q-58 -8 -38 4T2 2M-30 -18Q-8 -26 14 -16T58 -14M18 8Q42 -4 78 6M-52 20Q-30 12 -8 22T40 22" fill="none" ${o('#F0AE9C',3.6)}/>`);
export const salmon=loncha('salmon','#F9A577','#7A260C',`<path d="M-76 -18Q-58 0 -76 18M-48 -26Q-28 2 -46 27M-16 -30Q6 0 -12 30M18 -30Q40 0 22 28M50 -28Q70 -2 54 22M78 -16Q88 -2 78 14" fill="none" ${o('#FFDCC2',5.5)}/>`);
// Loncha de queso. q: cuánto se ha fundido, de 0 (recta) a 1 (blanda, con las puntas caídas)
export const queso=(q=0)=>{const v=(a,b)=>mez(a,b,q),d=`M${v(-86,-98)} ${v(-64,-50)}Q0 ${v(-64,-82)} ${v(86,96)} ${v(-64,-52)}Q${v(86,112)} 0 ${v(86,98)} ${v(64,58)}Q${v(43,60)} ${v(64,102)} ${v(30,30)} ${v(64,68)}Q0 ${v(64,56)} ${v(-30,-26)} ${v(64,74)}Q${v(-51,-58)} ${v(64,104)} ${v(-86,-96)} ${v(64,56)}Q${v(-86,-114)} 0 ${v(-86,-98)} ${v(-64,-50)}Z`;
  return `<path d="${d}" transform="translate(3 6)" fill="#2A1206" opacity=".3"/><path d="${d}" fill="${G('queso')}" ${o('#8A5E12',3.5)}/>${[[-50,-22,11],[8,-34,7],[46,6,13],[-18,22,9],[-60,34,6],[20,42,6]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.86}" fill="#D08C14"/><ellipse cx="${x+1.5}" cy="${y+2.5}" rx="${r*.8}" ry="${r*.62}" fill="#F3B62C"/>`).join('')}<path d="M-70 -48Q-30 -${v(52,62)} 14 -54" fill="none" ${o('#fff',5)} opacity=".7"/>`};

/* ================= Lo que asoma entre los panes, visto de lado ================= */
// Cada capa se dibuja a su altura (y) y tapa un poco la de debajo
const capa=(y,d,relleno,borde,mas='')=>`<g transform="translate(0 ${y})"><path d="${d}" fill="${relleno}" ${o(borde,3)}/>${mas}</g>`;
export const pliegues=(y,grad,borde,luz)=>capa(y,'M-112 -6C-122 8 -106 15 -94 7Q-76 24 -58 8Q-40 -2 -22 9Q-4 22 14 8Q32 -2 50 9Q68 24 86 8C102 16 122 8 112 -6Z',G(grad),borde,`<path d="M-104 -1Q-60 5 -20 -1T60 -1T104 -1" fill="none" ${o(luz,3.5)} opacity=".85"/>`);
export const picos=(y=-53)=>capa(y,'M-106 -6H106L92 9Q82 28 72 9L42 7Q30 27 18 7L-32 8Q-44 24 -56 8L-92 9Z',G('queso'),'#8A5E12');
export const cremaDeLado=(y,tono)=>capa(y,'M-106 -6H106Q114 9 96 10Q80 18 62 10Q40 5 20 11Q0 19 -20 10Q-44 5 -64 12Q-84 17 -98 10Q-114 7 -106 -6Z',G(tono),TONOS[tono][0]);

/* ================= Las patatas de bolsa ================= */
const patata=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(1.36)"><path d="M-22 -4C-20 -18 14 -20 22 -6C26 8 8 16 -6 14C-18 13 -24 6 -22 -4Z" fill="${G('patata')}" ${o('#7A5010',2.4)}/><path d="M-12 -4Q0 -11 13 -4" fill="none" ${o('#fff',3)} opacity=".75"/><path d="M-8 5h.1M4 7h.1M12 3h.1" ${o('#B87C1C',3)}/></g>`;
const MONTON=[[-52,-6,10],[52,-8,-14],[-18,-2,-8],[20,-4,20],[-36,-28,-24],[36,-30,30],[0,-26,4],[-14,-50,26],[18,-52,-18]];
export const patatas=(k=1)=>k<=0?'':`<ellipse cx="3" cy="14" rx="${82*lin(k,.2,.6)}" ry="13" fill="#2A1206" opacity=".35"/>${MONTON.map(([x,y,r],i)=>{const u=lin(k,i/MONTON.length*.6,.4+i/MONTON.length*.6);return u>0?patata(x,mez(y-230,y,u*u),r+(1-u)*120):''}).join('')}`;

/* ================= La bandeja ================= */
// Ovalada, de madera, vista un poco desde arriba. (0,0) es su centro y mide 620 de ancho
const bandeja=`<ellipse cx="6" cy="28" rx="314" ry="84" fill="#1E0C04" opacity=".35"/><path d="M-310 0V18A310 82 0 0 0 310 18V0Z" fill="${G('bandejaCanto')}" ${o(D,5)}/><ellipse rx="310" ry="82" fill="${G('bandeja')}" ${o(D,5)}/><ellipse cy="1" rx="284" ry="70" fill="none" ${o('#8E5420',3.5)} opacity=".7"/><path d="M-262 -14Q-160 -26 -40 -20T250 -20M-272 12Q-140 26 20 18T268 14M-206 42Q-90 54 40 48T200 42M-190 -46Q-60 -56 60 -50T190 -46" fill="none" ${o('#9A5E26',3)} opacity=".5"/><path d="M-292 -16C-270 -44 -200 -62 -130 -70" fill="none" ${o('#fff',5)} opacity=".45"/>`;
// Mantel de papel de periódico en plano. Mide 300 x 210
const renglones=(x,y,w,n)=>rep(n,i=>`M${x} ${y+i*11}h${i===n-1?w*.6:w-(i*7)%9}`);
const periodico=`<path d="M-150 -105H150V105H-150Z" fill="${G('papel')}" ${o(D,5)}/><text x="-134" y="-68" font-size="36" fill="#34302B">El Diario</text><path d="M-138 -56H138" ${o('#34302B',3)}/><path d="${renglones(-138,-38,62,13)}${renglones(-66,-38,62,13)}${renglones(8,30,60,7)}${renglones(78,30,60,7)}" ${o('#A89A80',4)}/><rect x="8" y="-42" width="130" height="58" fill="#D3C6AC" ${o('#A89A80',3)}/><path d="M14 12L48 -20L74 4L96 -14L132 12Z" fill="#8F8468"/>`;
const servilleta=`<path d="M-42 -94H52V106H-42Z" fill="#1E0C04" opacity=".25"/><path d="M-46 -100H46V100H-46Z" fill="${G('tela')}" ${o(D,5)}/><path d="M-34 -88H34V88H-34Z" fill="none" stroke="#D2404F" stroke-width="5"/>`;
const tenedor=`<path d="M-31 -90Q-31 -97 -25.5 -97Q-20 -97 -20 -90V-54H-5.500V-90Q-5.500 -97 0 -97Q5.500 -97 5.500 -90V-54H20V-90Q20 -97 25.500 -97Q31 -97 31 -90V-46Q31 -16 9 -8L10 82Q10 94 0 94Q-10 94 -10 82L-9 -8Q-31 -16 -31 -46Z" fill="${G('acero')}" ${o(D,4.5)}/><path d="M-22 -42Q-21 -22 -5 -16M-3 0V80" fill="none" ${o('#fff',4)}/>`;
const cuchillo=`<path d="M-13 0V-84Q-11 -100 4 -96Q17 -70 14 0L9 2V84Q9 94 0 94Q-9 94 -9 84V2Z" fill="${G('acero')}" ${o(D,4.5)}/><path d="M-5 -10V-78M-3 14V80" fill="none" ${o('#fff',4)}/>`;
// Bandeja con el mantel en el centro y el mollete encima, que se cierra allí. A un lado van las patatas y al otro la
// servilleta con el cuchillo. Todo va de 0 a 1: b la bandeja, m el mantel, p la base, c la tapa, k las patatas,
// n la servilleta y q los cubiertos; (0,0) es el centro de la bandeja
// pan: su dibujo de lado; junto: lo que va en vez de las patatas; conTenedor: lleva también tenedor
const YA=[1,1];
export const enBandeja=(dentro,{b=1,m=YA,p=YA,c=1,k=1,n=YA,q=YA,pan=deLado,junto=patatas,conTenedor}={})=>`<g transform="translate(${mez(-800,0,b)} 0)">${bandeja}</g>${tumbado(0,1,...m,`<g transform="scale(.94 1.14)">${periodico}</g>`)}
  ${k>0?`<g transform="translate(-222 24) scale(.94)">${junto(k)}</g>`:''}${tumbado(222,2,...n,conTenedor?`<g transform="scale(1.24 1)">${servilleta}</g>`:servilleta,.98)}${conTenedor?tumbado(200,2,...q,tenedor,.86,4):''}${tumbado(conTenedor?248:222,2,...q,cuchillo,conTenedor?.88:.96,4)}
  ${p[1]>0?`<g opacity="${p[1]}"><ellipse cx="5" cy="30" rx="${mez(60,134,p[0])}" ry="17" fill="#1E0C04" opacity="${.38*p[0]}"/><g transform="translate(0 ${mez(-392,30,p[0])}) scale(1.22)">${pan(dentro,(1-c*c)*230,0,Math.min(1,c*5))}</g></g>`:''}`;
export const servirRelleno=(dentro,extra)=>t=>`${DEGRADADOS}<g transform="translate(400 330) scale(1.16)">${enBandeja(dentro,{b:tramo(t,.02,.12),m:caida(t,.14,.24),p:caida(t,.27,.38),c:lin(t,.4,.51),k:lin(t,.54,.7),n:caida(t,.71,.79),q:caida(t,.79,.87),...extra})}</g>${listo(lin(t,.9,.96))}`;

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const suelo='<ellipse cx="3" cy="54" rx="46" ry="7" fill="#5A2E0C" opacity=".28"/>', util=d=>DEGRADADOS+d;
// Cuchillo de sierra tumbado, con la hoja hacia la izquierda. Mide unos 370 de largo
const sierra=`<path d="M-150 -13H104V13${rep(15,i=>`l-8 ${i%2?-7:7}`)}H-110Q-140 8 -150 -13Z" fill="${G('chapa')}" ${o(D,5)}/><path d="M-128 -5H84" ${o('#fff',5)}/><path d="M104 -18H214Q228 0 214 20H104Z" fill="${G('mango')}" ${o(D,5)}/><path d="M130 1h.1M160 1h.1M190 1h.1" ${o('#E9C79A',8)}/>`;
export const cuchara=`<path d="M-6 -58Q0 -64 6 -58L4 14H-4Z" fill="${G('acero')}" ${o(D,3)}/><ellipse cy="34" rx="17" ry="24" fill="${G('chapa')}" ${o(D,3)}/><ellipse cy="36" rx="10" ry="16" fill="#8E989E" opacity=".55"/><path d="M-9 24Q-8 16 -2 14" fill="none" ${o('#fff',4)}/>`;
// Bol de cristal: borde en y=-75 y fondo en y=75. dentro: lo que se ve a través; id: el de su recorte
const BOL='M-150 -75H150C146 25 90 75 58 75H-58C-90 75 -146 25 -150 -75Z';
export const bol=(dentro='',id='bol')=>`<clipPath id="${id}"><path d="${BOL}"/></clipPath><path d="${BOL}" fill="#EAF6FB" fill-opacity=".7"/><g clip-path="url(#${id})">${dentro}</g><path d="${BOL}" fill="none" ${o(D,5)}/><path d="M-158 -75H158" ${o(D,13)}/><path d="M-156 -75H156" ${o('#F4FAFC',6)}/><path d="M-126 -46Q-116 8 -82 40" fill="none" ${o('#fff',8)} opacity=".8"/>`;
export const RELLENO={
 mollete:A.mollete,
 patatas:A.patatas,
 sal:A.sal,
 aceite:T.aceite,
 untador:UTENSILIOS.untador,
 tostador:UTENSILIOS.tostador,
 cuchara:util(`<g transform="rotate(28) scale(.94)">${cuchara}</g>`),
 bol:util(`${suelo}<g transform="translate(0 14) scale(.36 .46)">${bol('','bolic')}</g>`),
 sierra:util(`<g transform="rotate(-35) translate(-9 0) scale(.31 .62)">${sierra}</g>`),
 bandeja:util(`<g transform="translate(0 0) scale(.19 .27)">${bandeja}</g>`),
 mantel:util(`<g transform="rotate(-6) scale(.37)">${periodico}</g>`),
 servilleta:util(`<g transform="rotate(8) scale(.54)">${servilleta}</g>`),
 tenedor:util(`<g transform="rotate(18) scale(.6)">${tenedor}</g>`),
 cuchilloMesa:util(`<g transform="rotate(35) scale(.62)">${cuchillo}</g>`)
};

/* ================= Los pasos comunes ================= */
// El cuchillo de sierra corta el pan por el medio y se levanta la tapa. pan: su dibujo de lado; cx y e: dónde va y su
// tamaño; lado(t): lo que se ve a la derecha
export const abrirCon=(pan,cx=400,e=1.95,lado=()=>'')=>(t,s)=>{
  const k=lin(t,.1,.56),q=tramo(t,.64,.82),va=k>0&&k<1?Math.sin(s*14)*16:0,op=tramo(t,.02,.08)*(1-tramo(t,.58,.64)),x=mez(cx+300,cx-70,k)+va;
  return `${DEGRADADOS}<path d="M120 420H680L742 482V500Q742 510 730 510H70Q58 510 58 500V482Z" transform="translate(6 10)" fill="#2A1206" opacity=".4"/><path d="M58 482H742V500Q742 510 730 510H70Q58 510 58 500Z" fill="${G('bandejaCanto')}" ${o(D,5)}/><path d="M120 420H680L742 482H58Z" fill="${G('tabla')}" ${o(D,5)}/><path d="M150 436H640M124 462H690" ${o('#CF9C58',4)}/>
  <ellipse cx="${cx+6}" cy="455" rx="222" ry="17" fill="#2A1206" opacity=".4"/><g transform="translate(${cx} 455) scale(${e})">${pan('',q*52,q*-8)}</g>
  ${k<1?`<path d="M${cx-210} 352H${cx+210}" ${o(D,5)} stroke-dasharray="14 14" opacity="${1-k}"/>`:''}${op>0?`<g opacity="${op}" transform="translate(${x} 352) scale(1.1)">${sierra}</g>`:''}${lado(t)}${listo(lin(t,.86,.94))}`;
};
export const abrir=abrirCon(deLado);
// Chorro de aceite en ondas por la miga. k va de 0 a 1; v: cuánto se ve
const onda=u=>[-86+172*u,50*Math.sin(u*6*Math.PI)];
const chorro=(k,v)=>{if(k<=0||v<=0)return '';const d=rep(Math.ceil(k*90)+1,i=>`${i?'L':'M'}${onda(Math.min(k,i/90)).map(n=>n.toFixed(1)).join(' ')}`);return `<g opacity="${v}"><path d="${d}" fill="none" ${o('#A8780E',7)}/><path d="${d}" fill="none" ${o('#F2C530',4)}/></g>`};
export const tostarPan=tostarCon(2,'',q=>mitad('',q),()=>`<g transform="translate(694 200) scale(1.4)">${A.mollete}</g>${etiqueta(694,310,'Abierto')}`);
// Aceite en las dos caras interiores, con el pan ya tostado: se empapa y deja de verse
function echarAceite(t){
  const a=lin(t,.1,.4),b=lin(t,.48,.78),una=t<.44,[x,y]=onda(una?a:b),[px,py]=una?BASE:TAPA,op=tramo(t,.04,.1)*(1-tramo(t,.79,.85));
  return `${abiertos(chorro(a,1-tramo(t,.5,.64)),chorro(b,1-tramo(t,.8,.92)))}
  ${op>0?`<g opacity="${op}"><path d="M${px+x} ${py+y}V${py+y-60}" ${o('#F2C530',5)}/><g transform="translate(${px+x+68} ${py+y-82}) rotate(-110) scale(1.2)">${enVuelo(T.aceite)}</g></g>`:''}
  ${columna(RELLENO,[['aceite','En las dos']],1)}${listo(lin(t,.9,.97))}`;
}
// En la misma escena: primero se tuesta y después va el aceite
export const tostar=(t,s)=>t<.5?tostarPan(t*1.75,s):echarAceite(t*2-1);
// Vuelve al tostador 30 segundos para que el queso quede elástico. base y tapa: q => lo que lleva cada mitad
export const gratinar=(base,tapa=()=>'')=>tostarCon(2,'',(q,i)=>mitad(i?tapa(q):base(q)),t=>`<g transform="translate(694 214)">${reloj(lin(t,.2,.72),Math.round(30*lin(t,.2,.72)))}</g>`);
// Se extiende una crema en la base y después cae el toque de sal. conCuchara: si no, con el cuchillo de punta redonda
export const untarBase=(crema,tono,IC,nombre,etiq,conCuchara)=>(t,s)=>{
  const k=lin(t,.1,.56),q=lin(t,.68,.86),op=tramo(t,.03,.08)*(1-tramo(t,.58,.64)),x=BASE[0]+mez(-90,90,k),y=BASE[1]+Math.sin(s*7)*46;
  return `${abiertos(crema(k)+sal(q))}${conCuchara?`<g opacity="${op}" transform="translate(${x} ${y-70}) rotate(12) scale(2)">${cuchara}</g>`:untadorCon(tono,x,y,op)}
  ${q>0&&q<1?rep(16,i=>{const v=(s*1.5+i*.137)%1,[a,b]=suelto(i);return granito(BASE[0]+a,mez(BASE[1]-190,BASE[1]+b,v),1.3)}):''}
  ${columna(IC,[[nombre,etiq,.02],['sal','Un toque',.62]],t)}${listo(lin(t,.9,.96))}`;
};
// Encima de la base cae lo demás. cae: k => lo que cae, de 0 a 1; filas: los dibujos de la derecha
export const poner=(fondo,cae,IC,filas)=>t=>`${abiertos(fondo+cae(lin(t,.08,.78)))}${columna(IC,filas,t)}${listo(lin(t,.87,.95))}`;

/* ================= Duración y lectura en voz alta de los pasos iguales ================= */
export const ABRIR={seg:4,quieto:.96,a:'Un cuchillo de sierra corta el mollete por la mitad y se levanta la tapa.'};
export const TOSTAR={seg:7.5,quieto:.99,a:'Las dos mitades del mollete se tuestan en el tostador y después cae un chorro de aceite en las dos caras interiores.'};
export const SERVIR={seg:7,quieto:.98,a:'En la bandeja ovalada de madera se pone un mantel de papel de periódico en el centro, con el mollete encima, que se cierra con su tapa. A un lado van las patatas fritas de bolsa y al otro una servilleta y un cuchillo.'};
