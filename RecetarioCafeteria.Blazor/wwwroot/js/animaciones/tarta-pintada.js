// Las tartas en estilo pintado: horno, reloj, boles, batidora, moldes, utensilios y los pasos que comparten.
// Los colores son los de las tostadas (tostada-pintada.js) y la bandeja, la de los rellenos (relleno-pintado.js).
// Los bizcochos usan también estas piezas (bizcocho-pintado.js). Las bebidas siguen con las suyas.
import { lin, tramo, mez, color, rep, txt } from './comun.js';
import { caida, tumbado } from './bandeja.js';
import { TABLA } from './barra.js';
import { mesaDe, presentar } from './bandeja-vertical.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { DEGRADADOS, D, G, o, etiqueta, listo, columna, enVuelo } from './tostada-pintada.js';
import { bol, enBandeja } from './relleno-pintado.js';

/* ================= Trazos y repartos ================= */
export const pieza=(d,relleno,w=3,mas='')=>`<path d="${d}" fill="${relleno}" ${o(D,w)} ${mas}/>`;
export const raya=(d,c='#fff',w=4,op=1)=>`<path d="${d}" fill="none" ${o(c,w)}${op<1?` opacity="${op}"`:''}/>`;
export const en=(x,y,d,e=1,g=0,op=1)=>op<=0?'':`<g transform="translate(${x} ${y}) rotate(${g}) scale(${e})"${op<1?` opacity="${op}"`:''}>${d}</g>`;
export const sombra=(x,y,rx,ry=12,op=.38)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2A1206" opacity="${op}"/>`;
// Sitios repartidos sin filas, siempre los mismos: x de -.5 a .5, y de 0 a 1 y un giro
export const AZAR=[...Array(40)].map((_,i)=>({x:(i*.57+.2)%1-.5,y:(i*.755+.1)%1,r:(i*67)%180}));
// Para que el final de la escena se quede un momento a la vista
export const conPausa=(f,x=1.1)=>(t,s)=>f(Math.min(1,t*x),s);
// Todo se apoya en y=450. dentro: la escena; lado: lo de la derecha, ya en su sitio; ok: el tic
export const escena=(dentro,lado,ok)=>`${DEGRADADOS}<g transform="translate(0 36)">${dentro}</g>${lado}${listo(ok)}`;
// Cuatro o cinco dibujos en fila hacia abajo, con su etiqueta al lado. filas: [dibujo, texto, momento en que aparece]
export const lista=(dibujos,filas,t)=>{const h=474/filas.length,e=h/132;return filas.map(([d,l,m=0],i)=>{const op=m?tramo(t,m,m+.05):1,y=30+h*(i+.5);return en(590,y,dibujos[d],e,0,mez(.4,1,op))+etiqueta(706,y,l,mez(.75,1,op))}).join('')};

/* ================= Trocitos ================= */
export const hebra=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})">${raya('M-11 0Q0 -7 11 0','#9A430A',8.5)}${raya('M-11 0Q0 -7 11 0','#FA9A3C',5)}</g>`;
export const piel=(x,y,r=0,c='#FFB52E')=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M-6 0Q0 -3 6 0" fill="none" ${o(c,5)}/>`;
const MEDIA='M-2 -33Q-11 -43 -21 -35Q-34 -34 -33 -21Q-42 -12 -36 -1Q-42 11 -32 19Q-31 33 -19 32Q-10 41 -2 31Z';
const mediaNuez=pieza(MEDIA,G('nuez'),3.5)+raya('M-9 -25Q-20 -28 -21 -18Q-31 -14 -25 -5M-9 -10Q-19 -9 -17 2Q-29 5 -25 14M-8 10Q-17 13 -14 23','#7A4214',4)+raya('M-27 -26Q-31 -23 -30 -18','#FFE3B0',4,.9);
// Media nuez vista por dentro
export const NUEZ=`<ellipse cx="3" cy="7" rx="38" ry="35" fill="#2A1206" opacity=".3"/>${mediaNuez}<g transform="scale(-1 1)">${mediaNuez}</g>${raya('M0 -28V27','#5A2C0E',5)}`;
export const nuez=(x,y,r=0,e=1)=>en(x,y,NUEZ,e,r);
// Nuez picada: cada nuez se parte en 4 o 5 trozos. Es lo que llevan las masas y los bizcochos por dentro
const TROZOS=[['M-20 -6L-9 -17L2 -13L13 -18L21 -4L15 10L3 9L-6 17L-18 9Z','M-11 -6Q-3 -10 1 -2T12 -4'],
 ['M-17 -13L-3 -17L8 -11L18 -9L19 6L9 16L-4 12L-15 15L-20 2Z','M-10 -3Q-2 2 4 -4T13 1'],
 ['M-19 2L-14 -12L-2 -10L7 -18L18 -8L14 4L18 12L4 17L-9 11Z','M-10 3Q-4 -4 3 0T11 -7']].map(([d,surco])=>pieza(d,G('nuez'),4)+raya(surco,'#7A4214',3.5));
export const trozoNuez=(x,y,r=0,e=1)=>en(x,y,TROZOS[Math.floor(Math.abs(r))%3],e,r);
export const pasa=(x,y,r=0,e=1)=>en(x,y,`${pieza('M-22 2Q-24 -14 -8 -15Q4 -20 14 -13Q26 -8 22 4Q20 16 4 15Q-10 19 -22 2Z',G('pasa'),3.5)}${raya('M-10 7Q2 1 12 6','#2C0F1C',3)}${raya('M-13 -5Q-6 -10 2 -9','#D9A6BC',3.5)}`,e,r);
const cascara=l=>`<g transform="scale(${l} 1)">${pieza('M-40 26C-40 -14 -24 -44 0 -44C24 -44 40 -14 40 26L26 14L12 28L-2 14L-16 28L-28 14Z',G('cascara'),5)}${raya('M-24 -6Q-20 -26 -8 -32','#fff',5,.7)}</g>`;
// Un huevo que se abre: ab va de 0 a 1
export const huevoAbierto=(x,y,ab,e=1,op=1)=>op<=0?'':`<g opacity="${op}">${[-1,1].map(l=>en(x+l*(26+ab*36)*e,y,cascara(l),e,l*(90+ab*24))).join('')}</g>`;
export const yema=(x,y,r=22,op=1)=>op<=0?'':`<g opacity="${op}"><circle cx="${x}" cy="${y}" r="${r}" fill="${G('yema')}" ${o('#A85A08',3)}/>${raya(`M${x-r*.5} ${y-r*.2}Q${x-r*.4} ${y-r*.55} ${x-r*.05} ${y-r*.6}`,'#fff',4,.8)}</g>`;
export const vapor=(x,y,op,s)=>op<=0?'':[-40,0,40].map((d,i)=>raya(`M${x+d} ${y}q${-16+Math.sin(s*2+i*2)*9} -24 0 -46t0 -46`,'#FFF6E4',9,op*.85)).join('');

/* ================= Recipientes ================= */
export const BOL='M-150 -75H150C146 25 90 75 58 75H-58C-90 75 -146 25 -150 -75Z', VASO='M-53 -58H53L44 58H-44Z';
// Lo que llena un recipiente: de y a base, más oscuro hacia el fondo
export const liquido=(cx,y,base,col)=>`<rect x="${cx-260}" y="${y}" width="520" height="${Math.max(4,base-y)}" fill="${col}"/><rect x="${cx-260}" y="${y}" width="520" height="${Math.max(4,base-y)}" fill="${G('hondo')}"/><rect x="${cx-260}" y="${y}" width="520" height="7" fill="#fff" opacity=".5"/>`;
// Recipiente de cristal: lo de dentro queda horizontal aunque se incline
export function cristal(d,cx,cy,ang,e,nivel,col,dentro='',id='cr'){
  const tr=`translate(${cx} ${cy}) rotate(${-ang}) scale(${e})`;
  return `<clipPath id="${id}"><path transform="${tr}" d="${d}"/></clipPath><path transform="${tr}" d="${d}" fill="#EAF6FB" fill-opacity=".72"/><g clip-path="url(#${id})">${nivel==null?'':liquido(cx,nivel,cy+90*e,col)}${dentro}</g><path transform="${tr}" d="${d}" fill="none" ${o(D,6/e)}/>`;
}
// Bol grande en la mesa: borde en y=258 y fondo en y=446
export const bolGrande=(cx,nivel,col,dentro='',id='bg')=>`${sombra(cx+6,448,120)}<g transform="translate(${cx} 352) scale(1.25)">${bol(`<g transform="scale(.8) translate(${-cx} -352)">${nivel==null?'':liquido(cx,nivel,448,col)}${dentro}</g>`,id)}</g>`;
export const bolChico=(cx,cy,e,nivel,col,dentro='',id='bc')=>`${sombra(cx+4,cy+77*e,86*e)}<g transform="translate(${cx} ${cy}) scale(${e})">${bol(`<g transform="scale(${1/e}) translate(${-cx} ${-cy})">${nivel==null?'':liquido(cx,nivel,cy+77*e,col)}${dentro}</g>`,id)}</g>`;
// Cuenco de loza con azúcar u otra cosa en polvo. Caja de 128 x 128
export const cuenco=(tono='#fff',canto='#CFC4B0')=>`${pieza('M-45 4Q-32 -24 -13 -29Q0 -44 14 -29Q34 -24 45 4Z',tono,3)}${raya('M-22 -14Q-12 -24 -2 -26',canto,3.5)}${pieza('M-54 2H54C52 34 28 48 14 48H-14C-28 48 -52 34 -54 2Z',G('tapa'),3)}${raya('M-42 12Q-38 30 -22 38','#fff',4,.8)}`;

// Lo que se echa en el bol: la botella de vainilla y un trozo de queso crema
export const BOTELLA=`${pieza('M-10 -44H10V-28Q26 -20 26 -2V46Q26 54 18 54H-18Q-26 54 -26 46V-2Q-26 -20 -10 -28Z','#6E3C1C')}${pieza('M-13 -58H13V-43H-13Z',G('mango'))}<path d="M-26 4H26V34H-26Z" fill="${G('papel')}" ${o(D,2.5)}/>${raya('M-17 -8Q-16 -16 -8 -20','#fff',4,.7)}`;
export const TERRON=`${pieza('M-46 -10Q-48 -30 -26 -32Q-8 -46 14 -34Q42 -36 46 -10Q54 16 34 28Q4 40 -30 30Q-52 18 -46 -10Z',G('quesoCrema'),3.5)}${raya('M-26 -14Q-6 -26 14 -14M-20 8Q4 -4 26 8','#CDBB92',4)}`;

/* ================= Batidora y varillas ================= */
const metal=(d,w=3)=>raya(d,D,w+2.6)+raya(d,'#EEF2F4',w);
export const batidora=g=>[-24,8].map((x,i)=>{const a=Math.abs(Math.cos(g+i*1.57))*8+3;return metal(`M${x} -16V6`,4)+metal(`M${x} 4C${x-17} 14 ${x-15} 54 ${x} 54C${x+15} 54 ${x+17} 14 ${x} 4M${x} 4C${x-a} 16 ${x-a} 54 ${x} 54C${x+a} 54 ${x+a} 16 ${x} 4`,2)}).join('')
 +raya('M-32 -40Q-28 -60 -5 -60H26Q44 -60 45 -38',D,13)+raya('M-32 -40Q-28 -60 -5 -60H26Q44 -60 45 -38','#6A625C',8)+pieza('M-52 -32Q-52 -44 -40 -44H40Q54 -44 54 -29Q54 -12 37 -12H-40Q-52 -12 -52 -24Z',G('loza'))+pieza('M-52 -29H-34V-12H-40Q-52 -12 -52 -24Z',G('tomate'))+raya('M-26 -36H28','#fff',5)+`<circle cx="30" cy="-27" r="6" fill="${G('tomate')}" ${o(D,2.5)}/>`;
// Batidora metida en el bol. g: cuánto ha bajado; on: si está encendida
export const enBol=(cx,s,g,on)=>g<=0?'':`<g transform="translate(${cx+(on>0&&on<1?mez(Math.sin(s*3.4)*44,Math.sin(s*2.6)*30,on):Math.sin(s*(on?2.6:3.4))*(on?30:44))*g} ${mez(-240,286,g)}) scale(2.7)">${raya('M50 -30C90 -30 70 -80 90 -150',D,5)}${raya('M50 -30C90 -30 70 -80 90 -150','#6A625C',2.4)}${batidora(on?s*17:.6)}</g>`;
const VARILLAS=metal('M-3 2C-34 22 -26 56 0 56C26 56 34 22 3 2M-2 2C-15 22 -13 56 0 56C13 56 15 22 2 2M0 2V56',2.4)+pieza('M-7 -56Q0 -62 7 -56V4H-7Z',G('mango'))+raya('M-2 -48V-10','#E9C79A',2.5,.8);
export const aMano=(cx,s,g,mueve)=>g<=0?'':`<g transform="translate(${cx+(mueve?Math.sin(s*9)*74:0)} ${mez(-240,268,g)+(mueve?Math.cos(s*9)*8:0)}) rotate(${mueve?Math.sin(s*9)*-9:0}) scale(2.7)">${VARILLAS}</g>`;
export const apagada=(cx,op)=>op<=0?'':`<g transform="translate(${cx-10} 24)" opacity="${op}"><rect x="-128" y="-29" width="256" height="58" rx="29" fill="#A32D2D" ${o('#fff',4)}/>${raya('M-104 -8A16 16 0 1 0 -83 -8M-93.500 -17V-2','#fff',5.5)}${txt(-60,11,'Apagada',31,'start','#fff')}</g>`;

export const encendida=(cx,op)=>op<=0?'':`<g transform="translate(${cx-10} 24)" opacity="${op}"><rect x="-136" y="-29" width="272" height="58" rx="29" fill="#0E7A32" ${o('#fff',4)}/>${raya('M-111 -8A16 16 0 1 0 -90 -8M-100.500 -17V-2','#fff',5.5)}${txt(-68,11,'Encendida',31,'start','#fff')}</g>`;

/* ================= Horno y reloj ================= */
export function horno(x,calor,dentro,temp,giro=230){
  const y=62,w=400,h=388;
  return `${sombra(x+w/2+8,y+h+2,w/2+6,16)}<path d="M${x+42} ${y+h}v8M${x+w-42} ${y+h}v8" ${o(D,20)}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${G('loza')}" ${o(D,6)}/><path d="M${x+22} ${y+14}H${x+w-120}" ${o('#fff',6)}/><path d="M${x+3} ${y+92}H${x+w-3}" ${o(D,5)}/>
  <rect x="${x+118}" y="${y+18}" width="164" height="58" rx="12" fill="${G('negro')}" ${o(D,4)}/>${txt(x+200,y+63,temp+'°',44,'middle','#FFD98A')}
  ${[62,338].map((d,i)=>`<g transform="translate(${x+d} ${y+47}) rotate(${i?0:giro})"><circle r="27" fill="${G('acero')}" ${o(D,4.5)}/>${raya('M0 -6V-20',D,7)}</g>`).join('')}
  <rect x="${x+62}" y="${y+110}" width="${w-124}" height="17" rx="8" fill="${G('chapa')}" ${o(D,4)}/>
  <clipPath id="hp"><rect x="${x+36}" y="${y+146}" width="${w-72}" height="212" rx="14"/></clipPath><g clip-path="url(#hp)"><rect x="${x+36}" y="${y+146}" width="${w-72}" height="212" fill="#4A3228"/><rect x="${x+36}" y="${y+146}" width="${w-72}" height="212" fill="${G('calor')}" opacity="${calor}"/>
  ${[y+164,y+344].map(v=>raya(`M${x+62} ${v}H${x+w-62}`,D,14)+raya(`M${x+62} ${v}H${x+w-62}`,color([110,96,88],[255,92,30],calor),8)).join('')}${dentro}<path d="M${x+60} ${y+300}L${x+190} ${y+146}H${x+236}L${x+60} ${y+352}Z" fill="#fff" opacity=".12"/></g><rect x="${x+36}" y="${y+146}" width="${w-72}" height="212" rx="14" fill="none" ${o(D,6)}/>`;
}
// Rejilla del horno donde se apoya lo que se hornea
export const rejaHorno=y=>raya(`M94 ${y}H426`,D,9)+raya(`M94 ${y}H426`,'#C9D1D5',4);
// Reloj de cocina. k: cuánto ha corrido, de 0 a 1; num y un: lo que marca
export const crono=(x,y,k,num,un,op=1,e=1.1)=>{const a=Math.min(k,.9999)*Math.PI*2;return en(x,y,`<ellipse cx="5" cy="9" rx="84" ry="84" fill="#2A1206" opacity=".35"/><rect x="-13" y="-104" width="26" height="22" rx="6" fill="${G('acero')}" ${o(D,4)}/><circle r="82" fill="${G('loza')}" ${o(D,6)}/><circle r="67" fill="#FFFDF6"/>${k<=0?'':k>=1?'<circle r="63" fill="#A9CF7C"/>':`<path d="M0 0V-63A63 63 0 ${k>.5?1:0} 1 ${63*Math.sin(a)} ${-63*Math.cos(a)}Z" fill="#F6C94A"/>`}${txt(0,14,num,String(num).length>3?38:52,'middle','#111')}${txt(0,40,un,25,'middle','#111')}`,e,0,op)};

/* ================= La nevera ================= */
// Abierta, con dos baldas (y=190 y y=376). dentro: lo que hay en ella
export const nevera=dentro=>`<g transform="translate(66 0)">${sombra(268,452,206,16)}${pieza('M96 40H424Q440 40 440 56V448H80V56Q80 40 96 40Z',G('loza'),6)}<rect x="106" y="66" width="308" height="356" rx="12" fill="#DDEEF5" ${o(D,5)}/>${raya('M122 84V400','#fff',7,.7)}<rect x="212" y="78" width="96" height="14" rx="7" fill="#FFFDF0" ${o('#A9CBDA',3)}/>${[190,376].map(y=>raya(`M110 ${y}H410`,D,10)+raya(`M110 ${y}H410`,'#F4FBFD',5)).join('')}
  ${dentro}</g>`;
export const EN_FRIO=`<circle r="92" fill="${G('blancoDentro')}" ${o(D,5)}/><g transform="scale(1.1)">${[0,60,120].map(g=>`<g transform="rotate(${g})">${raya('M0 -62V62M-16 -50L0 -34L16 -50M-16 50L0 34L16 50','#2F86B0',10)}</g>`).join('')}</g>`;

/* ================= Moldes ================= */
// Molde alto en corte, para ver lo que lleva: borde en cy-66 y fondo en cy+66
export const MOLDE='M-165 -66H165L154 66H-154Z';
export const enCorte=(forma,cx,nivel,col,dentro,id)=>`${sombra(cx+6,452,178)}${cristal(forma,cx,384,0,1,nivel,col,dentro,id)}`;
// Molde de metal visto de frente. alto: cuánto asoma la masa; col: su color; h: alto del molde
export const moldeFrente=(cx,by,e,alto,col,h=72)=>{const masa=`M-136 ${12-h}V${6-h-alto*.35}Q-120 ${-h-2-alto} 0 ${-h-6-alto}Q120 ${-h-2-alto} 136 ${6-h-alto*.35}V${12-h}Z`;
  return `<g transform="translate(${cx} ${by}) scale(${e})">${alto>-6?pieza(masa,col,5)+`<path d="${masa}" fill="${G('hondo')}"/>`+(alto>14?raya(`M-92 ${-h-alto*.62}Q-60 ${-h-alto*.9} -14 ${-h-alto*.95}`,'#fff',7,.4):''):''}${pieza(`M-136 ${-h}H136L128 0H-128Z`,G('molde'),5)}${pieza(`M-146 ${-h-7}H146V${11-h}H-146Z`,G('chapa'),5)}${raya(`M-112 ${26-h}L-107 -16`,'#fff',7,.75)}</g>`};
// Tabla de madera vista de lado, algo desde arriba. Lo que va encima se apoya en y=432
export const tablero=(cx,w)=>{const a=cx-w/2,b=cx+w/2;return `<path d="M${a} 402H${b}L${b+40} 452V470H${a-40}V452Z" transform="translate(5 9)" fill="#2A1206" opacity=".4"/>${pieza(`M${a-40} 452H${b+40}V462Q${b+40} 472 ${b+30} 472H${a-30}Q${a-40} 472 ${a-40} 462Z`,G('bandejaCanto'),5)}${pieza(`M${a} 402H${b}L${b+40} 452H${a-40}Z`,G('tabla'),5)}${raya(`M${a+24} 414H${b-40}M${a-8} 441H${b-6}`,'#CF9C58',3.5)}`};

/* ================= Utensilios (caja de 128 x 128) ================= */
const RALLA=`${raya('M-16 -44Q-16 -58 0 -58Q16 -58 16 -44',D,10)}${raya('M-16 -44Q-16 -58 0 -58Q16 -58 16 -44','#6A625C',5)}${pieza('M-24 -44H24L36 54H-36Z',G('acero'))}${rep(5,r=>rep(4,c=>raya(`M${-19.5+c*13+(r%2?3:-3)} ${-28+r*16}q5 6 0 9`,'#5E4A3C',3.6)))}`;
const COLADOR=`${pieza('M-50 -10Q-46 38 -8 38Q30 38 34 -10Z','#DCE4E8')}${raya('M-34 -8Q-30 22 -18 35M-20 -8Q-18 24 -12 37M-6 -8V38M8 -8Q6 24 0 37M22 -8Q18 22 6 35M-47 4H31M-42 16H26M-31 28H15','#8E9AA0',2)}${raya('M36 -10H58',D,12)}${raya('M38 -10H57','#B9793C',7)}${metal('M-54 -10H38',5)}`;
// Colador grande con polvo dentro. alto: cuánto queda; tono: su color. (0,0) es el centro del borde
export const colador=(alto,tono)=>`${raya('M112 0H206',D,24)}${raya('M116 0H204','#B9793C',15)}${raya('M122 -4H196','#E9B87C',4)}<path d="M-104 0Q-94 74 0 74Q94 74 104 0Z" fill="#E3EAED" fill-opacity=".85"/>${alto>1?`<path d="M${-60-alto*.6} ${66-alto*.75}Q0 ${10-alto} ${60+alto*.6} ${66-alto*.75}Q40 73 0 73Q-40 73 ${-60-alto*.6} ${66-alto*.75}Z" fill="${tono}" ${o('#B09A7C',3)}/>`:''}${raya('M-82 0Q-72 44 -50 62M-54 0Q-46 50 -28 70M-27 0Q-22 52 -10 73M0 0V74M27 0Q22 52 10 73M54 0Q46 50 28 70M82 0Q72 44 50 62M-100 18H100M-92 36H92M-76 53H76','#8E9AA0',2.6)}${raya('M-104 0Q-94 74 0 74Q94 74 104 0',D,5)}${metal('M-116 0H116',9)}`;
const espatula=`${pieza('M-6 -56Q0 -62 6 -56V6H-6Z',G('mango'))}${pieza('M-20 4Q-20 0 -16 0H16Q20 0 20 4V40Q20 56 2 56Q-20 56 -20 40Z',G('tomate'))}${raya('M-11 10V38','#fff',4.5,.65)}`;
const pincel=`<g transform="rotate(35)">${pieza('M-7 -54Q0 -62 7 -54V2H-7Z',G('mango'))}${pieza('M-16 16H16L18 50Q9 58 0 50Q-9 58 -18 50Z',G('cremaTarta'))}${raya('M-7 24V46M6 24V46','#B08A4A',2.6)}${pieza('M-16 0H16V17H-16Z',G('acero'))}</g>`;
// Rallador eléctrico. g: giro del tambor; centro: lo que baja por el tubo; emp: altura del empujador
export const ralladorE=(g,centro='',emp=-42)=>`<path d="M4 -46H36V-10H4Z" fill="#EAF6FB" fill-opacity=".8"/>${centro}${pieza(`M12 ${emp}H28V${emp-16}H34V${emp-24}H6V${emp-16}H12Z`,G('negro'),2.6)}${raya('M4 -40V-10M36 -40V-10',D,2.6)}${pieza('M-2 -50H42L36 -38H4Z','rgba(255,255,255,.35)',2.6)}
 ${pieza('M-8 -12H46Q54 -12 54 -4V12Q54 20 46 20H-8Z',G('chapa'),2.6)}${rep(4,i=>{const y=((i*7.5+g*9)%30);return y>2&&y<28?rep(5,c=>raya(`M${3+c*10+(i%2)*4} ${-11+y}h4`,'#4E3A2E',3)):''})}
 ${pieza('M-60 48H0V56H-60Z',G('negro'),2.6)}${pieza('M-56 -20Q-56 -32 -44 -32H-14Q-4 -32 -4 -22V49H-56Z',G('loza'),2.6)}${raya('M-49 -18V20','#fff',4)}<circle cx="-28" cy="-10" r="10" fill="${G('tomate')}" ${o(D,2.6)}/>${raya('M-40 20H-18M-40 30H-18','#8E7E6C',3)}`;
const jarraDe=(dentro='')=>`${raya('M29 -28Q58 -30 54 0Q50 24 27 26',D,11)}${raya('M29 -28Q58 -30 54 0Q50 24 27 26','#DCEBF1',6)}<path d="M-38 -44H30L26 48H-32Z" fill="#EAF6FB" fill-opacity=".9"/>${dentro}${raya('M-52 -52L-38 -44L-32 48H26L30 -44H-38',D,3)}${raya('M-28 -30L-24 34','#fff',5,.85)}`;
// Cuchillas y motor de la trituradora. (0,0) es el centro de la base
export const VASO_TR='M-116 -132H116L102 -12Q100 0 88 0H-88Q-100 0 -102 -12Z';
export const cuchillas=g=>[[-24,1],[-66,-1]].map(([y,l])=>{const c=Math.cos(g+(l>0?0:.9)),w=(c<0?-1:1)*(34+42*Math.abs(c));return pieza(`M${-w} ${y-13*l}Q${-w*.45} ${y-11*l} 0 ${y-8}L${w*.5} ${y-3*l}Q${w*.85} ${y+3*l} ${w} ${y+13*l}Q${w*.45} ${y+11*l} 0 ${y+8}L${-w*.5} ${y+3*l}Q${-w*.85} ${y-3*l} ${-w} ${y-13*l}Z`,G('acero'))}).join('')+metal('M0 -130V-10',9);
export const motor=(p=0,on=0)=>`${pieza(`M-24 -262V${-282+p*12}Q-24 ${-292+p*12} 0 ${-292+p*12}Q24 ${-292+p*12} 24 ${-282+p*12}V-262Z`,on?'#3FA04A':G('tomate'),5)}${pieza('M-72 -154V-206Q-72 -268 0 -268Q72 -268 72 -206V-154Z',G('loza'),5)}${raya('M-50 -172V-204Q-50 -240 -18 -248','#fff',9)}${pieza('M-124 -154H124V-134Q124 -130 118 -130H-118Q-124 -130 -124 -134Z',G('negro'),5)}`;
export const P={
 bascula:`${pieza('M-40 -22H40L57 18H-57Z',G('loza'))}${pieza('M-57 18H57V26Q57 33 50 33H-50Q-57 33 -57 26Z',G('negro'))}<ellipse cy="-13" rx="28" ry="5" fill="#fff" ${o('#B9AE9C',2)}/><path d="M-26 -4H26L30 13H-30Z" fill="#2A2422"/>${txt(0,10,'0 g',15,'middle','#FFD98A')}${raya('M-42 6h.1M42 6h.1',D,6)}`,
 batidora:batidora(.6), varillas:VARILLAS, espatula, pincel, rallador:RALLA, colador:COLADOR, ralladorE:ralladorE(.5),
 molde:`${pieza('M-54 -18L-48 30Q0 50 48 30L54 -18Z',G('molde'))}<ellipse cy="-18" rx="54" ry="17" fill="${G('chapa')}" ${o(D,3)}/><ellipse cy="-15" rx="43" ry="11" fill="#8C979D"/>${raya('M-40 4L-36 26','#fff',5,.75)}`,
 moldeBajo:`${pieza('M-54 -4L-49 24Q0 42 49 24L54 -4Z',G('molde'))}<ellipse cy="-4" rx="54" ry="17" fill="${G('chapa')}" ${o(D,3)}/><ellipse cy="-1" rx="43" ry="10" fill="#8C979D"/>${raya('M-40 14L-38 22','#fff',5,.75)}`,
 guante:`${pieza('M-22 50V4Q-46 -2 -44 -18Q-40 -30 -22 -18V-34Q-22 -56 6 -56Q32 -56 32 -30V50Z',G('tomate'))}${raya('M-10 -32Q-9 -44 4 -45','#fff',5,.7)}${pieza('M-26 32H36V54H-26Z',G('tela'))}<path d="M6 -20C0 -30 -12 -20 6 -4C24 -20 12 -30 6 -20Z" fill="#FFF1E4"/>`,
 palillos:[-26,0,26].map((x,i)=>`<g transform="rotate(${(i-1)*14} 0 40)">${pieza(`M${x*.4} -52L${x*.4+5} -44V36L${x*.4} 52L${x*.4-5} 36V-44Z`,G('palo'),2.6)}</g>`).join(''),
 trituradora:`<g transform="translate(0 56) scale(.39)"><path d="${VASO_TR}" fill="#EAF6FB" ${o(D,8)}/>${cuchillas(0)}${raya('M-98 -110L-88 -26','#fff',9,.8)}${motor()}</g>`,
 micro:`${sombra(3,44,54,6,.28)}<rect x="-58" y="-38" width="116" height="76" rx="9" fill="${G('loza')}" ${o(D,3)}/><rect x="-48" y="-28" width="68" height="56" rx="6" fill="${G('negro')}" ${o(D,3)}/><path d="M-40 -2q8 -10 16 0t16 0t16 0" fill="none" ${o('#FFC83A',5)}/><rect x="28" y="-28" width="22" height="15" rx="3" fill="#2A2422"/><circle cx="39" cy="2" r="7" fill="${G('acero')}" ${o(D,2.5)}/><circle cx="39" cy="21" r="5" fill="${G('tomate')}" ${o(D,2)}/>`,
 papel:`${pieza('M-46 -8V40Q0 58 46 40V-8',G('papel'))}${raya('M-30 16Q0 28 30 16M-30 30Q0 42 30 30','#CBB88F',3.500)}${pieza('M-54 -26H54V0H-54Z',G('tela'))}<ellipse cx="-54" cy="-13" rx="7" ry="13" fill="#C08A4C" ${o(D,3)}/><ellipse cx="-54" cy="-13" rx="2.5" ry="5" fill="#5A2C0E"/>`,
 exprimidor:`${pieza('M-54 4H54L42 48H-42Z','#EAF6FB')}<path d="M-46 26H46L41 46H-41Z" fill="${G('cremaLimon')}"/>${pieza('M-24 4Q-19 -46 0 -52Q19 -46 24 4Z',G('loza'))}${raya('M0 -46V0M-11 -32L-13 0M11 -32L13 0','#A8977C',3)}${raya('M-60 4H60',D,11)}${raya('M-59 4H59','#F6EFE2',5)}`,
 jarra:jarraDe(`<path d="M-35 -8H28L26 46H-32Z" fill="${G('cremaLimon')}"/>`), jarraVacia:jarraDe(),
 manga:`<g transform="rotate(24)">${pieza('M-9 32H9L4 56H-4Z',G('acero'))}${pieza('M-30 -38Q0 -52 30 -38L9 34H-9Z',G('merengue'))}${pieza('M-30 -38Q-10 -46 -14 -60H14Q10 -46 30 -38Q0 -28 -30 -38Z',G('tapa'))}${raya('M-14 -24L-6 18','#D9CBB0',3.5)}</g>`,
 // Tenedor de la bandeja en plano, con las púas arriba
 tenedor:`<path d="M-31 -90Q-31 -97 -25.5 -97Q-20 -97 -20 -90V-54H-5.500V-90Q-5.500 -97 0 -97Q5.500 -97 5.500 -90V-54H20V-90Q20 -97 25.500 -97Q31 -97 31 -90V-46Q31 -16 9 -8L10 82Q10 94 0 94Q-10 94 -10 82L-9 -8Q-31 -16 -31 -46Z" fill="${G('acero')}" ${o(D,4.5)}/>${raya('M-22 -42Q-21 -22 -5 -16M-3 0V80')}`
};
// Dibujo suelto para la lista de utensilios: con su sombra debajo y los degradados
export const suelto=(d,g=0,e=1)=>`${DEGRADADOS}<ellipse cx="3" cy="56" rx="44" ry="6" fill="#5A2E0C" opacity=".28"/>${g||e!==1?`<g transform="rotate(${g}) scale(${e})">${d}</g>`:d}`;
export const TENEDOR=`${DEGRADADOS}<g transform="rotate(18) scale(.6)">${P.tenedor}</g>`;

/* ================= Los pasos comunes ================= */
export function encender(t){
  const k=tramo(t,.15,.7);
  return escena(horno(200,k,'',Math.round(180*k/5)*5,k*230),'',lin(t,.74,.82));
}
export function engrasar(t,s){
  const k=lin(t,.05,.42),h=lin(t,.52,.84),cx=310,cy=290,va=tramo(t,.42,.49),so=tramo(t,.46,.52)*(1-tramo(t,.84,.9));
  const pt=q=>[cx+150*Math.cos(q),cy+22+38*Math.sin(q)],[px,py]=pt((k*400-200)*Math.PI/180);
  const arco=rep(41,i=>(i?'L':'M')+pt((i/40*k*400-200)*Math.PI/180).join(' '));
  const mota=(a,i)=>`<circle cx="${cx+Math.cos(i*2.4)*Math.sqrt(a.y)*158}" cy="${cy+18+Math.sin(i*2.4)*Math.sqrt(a.y)*42}" r="${4+i%4*1.6}" fill="${i%3?'#fff':'#EFE2C8'}"/>`;
  return escena(`${sombra(cx+6,450,196,18)}${pieza(`M${cx-200} ${cy}L${cx-184} 420Q${cx} 474 ${cx+184} 420L${cx+200} ${cy}Z`,G('molde'),6)}${raya(`M${cx-168} 356L${cx-160} 412`,'#fff',9,.7)}
  <ellipse cx="${cx}" cy="${cy}" rx="200" ry="66" fill="${G('chapa')}" ${o(D,6)}/><ellipse cx="${cx}" cy="${cy+14}" rx="174" ry="50" fill="#8C979D"/>
  ${k>0?`<path d="${arco}" fill="none" ${o('#F9D55A',42)}/>${raya(arco,'#FFF0A8',9,.6)}`:''}${k>.6?`<ellipse cx="${cx}" cy="${cy+22}" rx="130" ry="24" fill="#F9D55A" opacity="${lin(k,.6,.95)}"/>`:''}
  ${[...AZAR,...AZAR.map(a=>({y:(a.y+.37)%1})),...AZAR.map(a=>({y:(a.y+.71)%1}))].slice(0,Math.round(h*120)).map(mota).join('')}
  ${h>0&&h<1?rep(34,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${cx+((i*37)%130)-65}" cy="${mez(150,cy+20,v)}" r="${3+i%3}" fill="#fff" ${o('#B9A58C',1.2)}/>`}):''}
  ${raya(`M${cx-200} ${cy}A200 66 0 0 0 ${cx+200} ${cy}`,D,6)}
  ${va<1?`<g opacity="${1-va}" transform="translate(${px} ${py-va*90}) scale(2.1) rotate(8) translate(30 -46)">${pincel}</g>`:''}
  ${so>0?en(cx+Math.sin(s*15)*11,84,colador(50,'#FFFDF6'),.8,0,so):''}`,columna({m:T.mantequilla,h:A.harina},[['m','Mantequilla',.02],['h','Harina',.46]],t),lin(t,.9,.96));
}

/* Echar cosas en un bol y batir. cosas: k (cómo cae: huevo, polvo, chorro, pieza, ralla o vaso), alto (cuánto sube el
   nivel), c (color que queda), d (su dibujo), pc (color del polvo) y, si es un chorro, col y gr. final: c y sube (color y lo que crece al batir),
   base {n,c} (lo que ya había), vaso (se echa en un vaso alto), varillas (a mano), doble (marca que dobla), sigue (al
   final se saca la batidora), motas (ralladura a la vista), mano (primero
   con la batidora apagada), trozo (lo que se ve dentro; desde: cuándo, o negativo si ya venía mezclado). lluvia: caen trozos sueltos. filas: las de la derecha */
export const enElBol=(cosas,final)=>(t,s)=>{
  const cx=290,n=cosas.length,HU=cosas[0].num||4,V=final.vaso,fin=V?.9:.56,g=V?0:tramo(t,.58,.66)*(final.sigue?1-tramo(t,.92,.99):1),mix=V?0:final.mano?tramo(t,.64,.95):tramo(t,.6,.88),rep1=V?tramo(t,.68,1):mix;
  let nivel=final.base?final.base.n:440,col=final.base?final.base.c:cosas[0].c,arriba='',medio='',hay=!!final.base;
  cosas.forEach((c,i)=>{const u=lin(t,i*fin/n,(i+1)*fin/n);if(u<=0)return;
    const cae=lin(u,.28,.9);if(cae>0)hay=true;nivel-=c.alto*cae;if(i||final.base)col=col.map((v,j)=>mez(v,c.c[j],cae));
    if(u>=1)return;const op=tramo(u,0,.15)*(1-tramo(u,.88,1)),echando=cae>0&&cae<1;
    if(c.k==='huevo'){const j=Math.min(HU-1,Math.floor(cae*HU)),v=cae*HU-j,ab=echando?tramo(v,0,.25)*(1-tramo(v,.8,1)):0;
      arriba+=(v>.15&&v<.8&&cae<1?yema(cx,mez(100,420,(v-.15)/.65),22,op):'')+huevoAbierto(cx,90,ab,1,op)}
    else if(c.k==='lluvia')arriba+=echando?rep(12,p=>{const w=(s*1.3+p*.137)%1;return c.trozo(cx+((p*53)%190)-95,mez(20,nivel,w),w*240+p*40)}):'';
    else if(c.k==='pieza')medio+=en(cx,mez(100,430,cae*cae),c.d,1.5,cae*25,op*(1-lin(cae,.85,1)));
    else if(c.k==='vaso'){const an=tramo(u,.12,.28)*42+lin(u,.28,.88)*50,X=cx+66,Y=96,q=an*Math.PI/180,px=X-53*Math.cos(q)-58*Math.sin(q),py=Y+53*Math.sin(q)-58*Math.cos(q),nv=Math.max(Y-30,py),osc=lin(u,.66,.76),ve=py>Y-30&&u<.9;
      arriba+=`<g opacity="${op}">${ve?`${raya(`M${px+3} ${py}Q${px-6} ${py+8} ${px-6} ${py+30}V${nivel+10}`,color([240,185,43],[96,54,24],osc),16)}${rep(4,p=>{const w=(s*1.4+p/4)%1;return piel(px-6,mez(py+14,nivel,w),p*50,'#E8701A')})}`:''}${cristal(VASO,X,Y,an,1,u<.9?nv:null,'#F0B92B',u<.8?AZAR.slice(0,14).map(a=>piel(X+a.x*80,nv+10+a.y*60,a.r,'#E8701A')).join(''):'','bv')}</g>`}
    else if(c.k==='ralla'){const v=echando?Math.sin(s*9)*20:0;arriba+=`<g opacity="${op}">${echando?rep(12,p=>{const q=(s*1.3+p*.137)%1;return piel(cx+((p*29)%70)-35,mez(170,nivel,q),q*200+p*40,'#F58A1E')}):''}${en(cx,118,RALLA,1.25,72)}${en(cx+v,48,c.d,.95)}</g>`}
    else{const liq=c.k==='chorro',gi=tramo(u,.12,.3)*(liq?-112:-100);arriba+=`<g opacity="${op}">${cae>0&&cae<.98?(liq?raya(`M${cx} 124V${nivel+8}`,c.col||'#F0B92B',c.gr||18)+raya(`M${cx-(c.gr||18)*.2} 130V${nivel}`,'#fff',3,.5):rep(26,p=>{const v=(s*1.6+p*.137)%1;return `<circle cx="${cx+((p*29)%46)-23}" cy="${mez(130,nivel,v)}" r="${4+p%3}" fill="${c.pc||'#fff'}" ${o(c.pc?'#7A5430':'#CBB89F',1.5)}/>`})):''}${en(cx+(liq?92:74),90,enVuelo(c.d),1.6,gi)}</g>`}
  });
  const yemas=cosas[0].k==='huevo'?rep(HU,i=>{const c=lin(lin(t,0,fin/n),.28,.9);return c*HU>i+.8?yema(cx-(HU-1)*22+i*44,(final.base?nivel+30:418)-(i%2)*8,22,1-tramo(t,.6,.7)):''}):'';
  let fondo='';if(V){const cv=lin(lin(t,fin/3,2*fin/3),.28,.9),h=cv*46;if(cv>0)fondo=`<path d="M${cx-120} ${450-h}q30 -9 60 0t60 0t60 0t60 0V470H${cx-120}Z" fill="#5E3416"/>${cv<1?rep(9,i=>{const v=(s*.9+i/9)%1;return `<circle cx="${cx+Math.sin(i*4+v*5)*13}" cy="${mez(nivel+6,440-h,v)}" r="${5+i%3*2}" fill="#5E3416"/>`}):''}`}
  const sup=nivel-mix*final.sube,dentro=fondo+yemas+(final.trozo?AZAR.slice(0,Math.round(24*lin(t,final.desde??.1,fin))).map(a=>final.trozo(cx+a.x*mez(200,250,final.desde<0?1:mix),sup+18+a.y*mez(12,96,final.desde<0?1:mix),a.r,t)).join(''):'')+(final.motas?AZAR.slice(0,Math.round(24*lin(t,fin*(n-1)/n+.08,fin))).map(a=>piel(cx+a.x*(V?150:mez(200,250,mix)),sup+14+a.y*mez(12,V?112:96,rep1),a.r,'#F58A1E')).join(''):'')+(g>0?rep(5,i=>`<circle cx="${cx-120+i*60+Math.sin(s*5+i)*12}" cy="${nivel+34+(i%3)*22}" r="${7+i%3*3}" fill="#fff" opacity="${.5*g}"/>`):'');
  return `${medio}${final.varillas?aMano(cx,s,g,mix<1):enBol(cx,s,g,final.mano?tramo(t,.79,.82):1)}${V?sombra(cx+5,448,96)+cristal(VASO,cx,331,0,1.98,hay?sup:null,color(col,final.c,mix),dentro,'vt')+raya(`M${cx-84} 240L${cx-72} 420`,'#fff',8,.7):bolGrande(cx,hay?sup:null,color(col,final.c,mix),dentro,'bb')}${arriba}${final.mano?apagada(cx,tramo(g,.8,1)*(1-tramo(t,.78,.8)))+encendida(cx,tramo(t,.8,.82)*(1-tramo(t,.97,.99))):''}
  ${final.doble&&t>fin?`${raya(`M${cx-150} ${nivel}H${cx+186}`,D,5)}<g opacity="${tramo(mix,.05,.3)}">${raya(`M${cx+212} ${nivel+4}V${nivel-mix*final.sube}m-13 15l13 -15l13 15`,'#fff',15)}${raya(`M${cx+212} ${nivel+4}V${nivel-mix*final.sube}m-13 15l13 -15l13 15`,D,8)}${etiqueta(cx+240,nivel-110,'x 2')}</g>`:''}`;
};
export const batir=(cosas,final,filas)=>{const f=enElBol(cosas,final);return (t,s)=>escena(f(t,s),columna(filas.dibujos,filas.filas,t),lin(t,.94,.985))};

/* La masa pasa del bol al molde y va al horno. masa y hecho: colores antes y después; alto: cuánto sube; lleno: hasta dónde
   llega; base: lo que ya hay en el molde; altoMolde: el del molde en el horno; trozo: lo que lleva la masa; enHorno: dibujo
   propio dentro del horno, según lo hecho que está (k) */
export const alHorno=({min,masa,hecho,alto,lleno,base='',forma=MOLDE,altoMolde,trozo,enHorno})=>conPausa((t,s)=>{
  const u=lin(t,0,.42),d=tramo(t,.42,.48),k=lin(t,.5,.9);let dentro;
  if(d<.5)dentro=`<g opacity="${1-d*2}">${volcarBol(300,u,mez(442,lleno,lin(u,.2,.86)),masa,(trozo&&u>.22?AZAR.slice(0,22).map(a=>trozo(300+a.x*290,mez(442,lleno,lin(u,.2,.86))+16+a.y*66,a.r)).join(''):'')+base,forma)}</g>`;
  else dentro=`<g opacity="${d*2-1}">${horno(60,1,`${rejaHorno(390)}${enHorno?enHorno(k):moldeFrente(260,386,.86,mez(0,alto,tramo(k,.05,.75)),color(masa,hecho,k),altoMolde)}${vapor(260,264,.5*k,s)}`,180)}</g>`;
  return escena(dentro,d<.5?'':crono(660,270,k,Math.round(min*k),'min',d*2-1,1.25),lin(t,.92,.97));
});
// El bol se inclina y la masa cae en el molde, en corte. u: de 0 a 1
export function volcarBol(cx,u,sup,masa,dentro='',forma=MOLDE){
  const e=.82,ang=tramo(u,.06,.2)*32+lin(u,.2,.8)*62,X=cx+146,Y=136,r=ang*Math.PI/180,lx=-150*e,ly=-75*e,px=X+lx*Math.cos(r)+ly*Math.sin(r),py=Y-lx*Math.sin(r)+ly*Math.cos(r),ini=Y-22,cae=u>.1&&u<.84&&py>ini,M=`rgb(${masa})`;
  return `${enCorte(forma,cx,sup<441?sup:null,M,dentro,'vm')}${cae?raya(`M${px+4} ${py}Q${px-10} ${py+14} ${px-10} ${py+50}V${Math.min(424,sup+10)}`,M,34)+raya(`M${px-18} ${py+50}V${sup-6}`,'#fff',5,.45):''}${cristal(BOL,X,Y,ang,e,u<.84?Math.max(ini,py):null,M,'','vb')}`;
}

/* ================= La bandeja servida ================= */
// Una cara de una porción cortada, de a hasta b. y0 e y1: de 0 (arriba) a 1 (abajo)
export const cara=(a,b,y0,y1,c,alto)=>`<path d="M${a[0]} ${a[1]+y0*alto}L${b[0]} ${b[1]+y0*alto}V${b[1]+y1*alto}L${a[0]} ${a[1]+y1*alto}Z" fill="${c}" ${o(D,4)}/>`;
const YA=[1,1], NADA=[0,0];
// Bandeja con la ración en el centro y, al lado, servilleta y tenedor. conCuchillo: también cuchillo. Todo va de 0 a 1:
// b la bandeja, m el mantel, p la ración, n la servilleta, f el tenedor y q el cuchillo; (0,0) es el centro de la bandeja
export const enSuBandeja=(racion,{b=1,m=YA,p=YA,n=YA,f=YA,q=YA,conCuchillo}={})=>`${enBandeja('',{b,m,n,p:NADA,k:0,q:conCuchillo?q:NADA})}${tumbado(conCuchillo?178:222,2,...f,P.tenedor,conCuchillo?.84:.96,4)}
  ${p[1]>0?`<g opacity="${p[1]}">${sombra(-34,28,mez(60,136,p[0]),19,.38*p[0])}<g transform="translate(-40 ${mez(-392,26,p[0])})">${racion}</g></g>`:''}`;
export const servir=(racion,conCuchillo)=>t=>`${DEGRADADOS}<g transform="translate(400 330) scale(1.16)">${enSuBandeja(racion,{conCuchillo,b:tramo(t,.02,.14),m:caida(t,.17,.28),p:caida(t,.33,.46),n:caida(t,.54,.64),f:caida(t,.66,.76),q:caida(t,.76,.86)})}</g>${listo(lin(t,.9,.96))}`;

/* ================= Las presentaciones ================= */
const PUESTA={...mesaDe({canto:G('bandejaCanto'),madera:G('bandeja'),dentro:'#D2924A',papel:G('papel'),tela:G('tela'),acero:G('acero')}),acero:G('acero')};
export const presentarPintada=conf=>{const f=presentar({...conf,puesta:PUESTA});return t=>DEGRADADOS+f(t)};
// La tabla del mostrador, para el juego de El intruso
export const MOSTRADOR=DEGRADADOS+TABLA.replace('#A9602B',G('bandejaCanto')).replace('#E8BC7E',G('tabla'));
