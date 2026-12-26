import { lin, tramo, mez, color, rep, K, st, pieza, txt, sello, rec, VASO_XL, VASO_FRIO, PAJITA, vasoFrio, verter } from './comun.js';
import { reloj } from './reposteria.js';

const ZUMO=[255,178,52], SMOOTHIE=[243,124,112], ROJO='#DB3A3F', PLATA='#D5D8DB';
const JARRA='M-62 -88 H62 L52 88 H-52Z';                        // jarra cuadrada de la licuadora
// Marcas de medida de la jarra: la larga es la de 350 ml
const marcas=(x,y,e,ang=0)=>`<g transform="translate(${x} ${y}) rotate(${-ang}) scale(${e})">${[-50,-22,6,34,62].map(m=>`<path d="M${-58+(m+88)/17.6} ${m} h${m===6?30:15}" stroke="${K}" stroke-width="${m===6?6:4}"/>`).join('')}</g>`;

/* ================= Fruta ================= */
const fresa=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M0 20 C-18 8 -20 -10 -11 -14 Q0 -19 11 -14 C20 -10 18 8 0 20Z" fill="${ROJO}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-10 -15 L-3 -12 L0 -21 L3 -12 L10 -15 L4 -7 H-4Z" fill="#3E8A3A" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-6 0h.1M6 0h.1M0 8h.1" stroke="#FFE3A0" stroke-width="3.5" stroke-linecap="round"/></g>`;
const platano=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><ellipse rx="17" ry="14" fill="#FFF0B3" stroke="${K}" stroke-width="3.5"/><ellipse rx="11" ry="8.5" fill="none" stroke="#E9C95C" stroke-width="2.5"/><path d="M-4 0h.1M4 -2h.1M1 4h.1" stroke="#8A6A2A" stroke-width="3" stroke-linecap="round"/></g>`;
const TROZOS=[[-26,64],[8,68],[34,60],[-34,34],[-4,38],[26,32],[-16,8],[14,6]];
const trozo=(i,x,y,r=0,e=1)=>(i%2?platano:fresa)(x,y,r,e);
// Bolsa transparente de fruta ya preparada; abierta=1 le quita el cierre de arriba
const bolsa=abierta=>`<path d="M-38 -46 Q0 -40 38 -46 L42 50 Q0 58 -42 50Z" fill="#fff" fill-opacity=".3" ${st}/>${abierta?`<path d="M-38 -46 L-28 -40 L-18 -47 L-8 -40 L2 -47 L12 -40 L22 -47 L38 -46" fill="none" ${st}/>`:`<path d="M-40 -58 H40 V-44 H-40Z" fill="#fff" fill-opacity=".3" ${st}/><path d="M-33 -51 H33" stroke="#9DB4C0" stroke-width="3" stroke-linecap="round"/>`}${fresa(-14,2,-12,1.05)}${platano(16,8,10,1.05)}${fresa(14,34,14,.7)}${platano(-14,34,0,.75)}<path d="M-30 -34 L-31 -20 M22 -34 L31 -14" fill="none" stroke="#9DB4C0" stroke-width="4" stroke-linecap="round"/>`;

/* ================= Licuadora con cúpula ================= */
// (x,446) es el centro de la base. sube: cuánto le falta a la cúpula para cerrarse
const cupula=(x,sube)=>`<g transform="translate(${x} ${-sube})"><path d="M-94 316 V112 Q-94 66 -48 62 H48 Q94 66 94 112 V316Z" fill="#CFE0E8" fill-opacity=".34" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M-94 112 Q-94 66 -48 62 H48 Q94 66 94 112 Q0 92 -94 112Z" fill="#3A3A3A" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-78 134 V286" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"/></g>`;
function licuadora(x,sube,nivel,col,dentro,id,vib=0,cerrar=true){
  return `${rec(JARRA,x+vib,224,0,1,nivel,col,dentro,id)}${marcas(x+vib,224,1)}<path d="M${x-68+vib} 134 H${x+68+vib}" stroke="${K}" stroke-width="15" stroke-linecap="round"/>
  <path d="M${x-98} 318 H${x+98} L${x+106} 440 H${x-106}Z" fill="#3A3A3A" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M${x-50} 328 H${x+50} L${x+32} 434 H${x-32}Z" fill="${PLATA}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="${x-32}" y="337" width="64" height="46" rx="5" fill="#1F4FA3" stroke="${K}" stroke-width="4"/>${txt(x,375,'5',42,'middle','#fff')}<rect x="${x-13}" y="396" width="26" height="24" rx="5" fill="${K}"/>${cerrar?cupula(x,sube):''}`;
}

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 zumo:`<path d="M-32 -26 L-22 -46 H22 L32 -26 V56 H-32Z" fill="rgb(${ZUMO})" ${st}/><path d="M-32 -26 H32 M-22 -46 V-56 H22 V-46" fill="none" ${st}/><path d="M-32 -6 H32 V20 H-32Z" fill="#fff"/><text y="14" font-size="20" text-anchor="middle" fill="${K}">zumo</text><circle cx="-11" cy="37" r="11" fill="#F47C2C" stroke="${K}" stroke-width="3"/><path d="M4 45 Q2 28 17 26 Q25 40 4 45Z" fill="#FFE36B" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`,
 fruta:bolsa(0),
 jarra:`<path d="M-36 -44 H36 L29 44 H-29Z" fill="#E8F4F9" ${st}/><path d="M-42 -50 H42 V-42 H-42Z" fill="${K}" ${st}/><path d="M-20 44 H20 V56 H-20Z" fill="#4A4A4A" ${st}/><path d="M-14 38 L0 30 L14 38" fill="none" ${st}/><path d="M-34 -24 h12 M-33 -8 h12 M-32 8 h20 M-31 24 h11" stroke="${K}" stroke-width="4"/>`,
 licuadora:`<g transform="translate(0 -72) scale(.285)">${licuadora(0,0,null,'','','il')}</g>`,
 vaso:VASO_FRIO,
 pajita:PAJITA
};
const ic=pieza(IC);

/* ================= Los 2 pasos ================= */
// Zumo hasta la marca, fruta, cúpula y a batir, todo sin mover la jarra de la base
function batir(t,s){
  const x=270,zumo=lin(t,.07,.19),fr=lin(t,.27,.41),baja=1-tramo(t,.44,.52),on=t>.54&&t<.9,k=lin(t,.54,.89),m=tramo(t,.55,.76),vib=on?Math.sin(s*50)*1.5:0;
  const niv=zumo<=0?null:mez(mez(mez(312,230,zumo),204,fr),184,m);
  // El brik se inclina con el pico siempre encima de la jarra
  const oz=tramo(t,0,.03)*(1-tramo(t,.2,.23)),giro=-114*tramo(t,.03,.07),r=giro*Math.PI/180,ob=tramo(t,.22,.25)*(1-tramo(t,.41,.44));
  const trozos=TROZOS.map((p,i)=>{
    const v=lin(t,.265+i*.013,.305+i*.013),e=1-lin(m,.05+i*.06,.4+i*.06),q=on?s*9+i*.8:0;
    return v<=0||e<=0?null:on?[i,x+Math.cos(q)*36,258+Math.sin(q*1.3)*30,q*50,e]:[i,x+mez(4,p[0],v),mez(104,224+p[1],v*v),(1-v)*160+i*40,e]});
  const dib=f=>trozos.filter(p=>p&&f(p)).map(p=>trozo(...p)).join('');
  const gira=on?s*8:0,vetas=m<=0?'':rep(4,i=>{const y=niv+28+i*24,d=Math.sin(gira+i*1.4)*9;return `<path d="M${x-54} ${y+d} Q${x-20} ${y+17-d} ${x} ${y} T${x+54} ${y-d}" fill="none" stroke="${i%2?'#FFC9A8':'#E4574F'}" stroke-width="7" stroke-linecap="round" opacity="${mez(.7,.25,m)}"/>`});
  const ola=on?`<path d="M${x-62} ${niv-2} Q${x-22} ${niv+26} ${x} ${niv+30+Math.sin(s*12)*5} Q${x+22} ${niv+26} ${x+62} ${niv-2} V${niv-8} H${x-62}Z" fill="#fff" opacity=".65"/>`:'';
  const antes=1-tramo(t,.42,.46),luego=tramo(t,.46,.52),f=mez(.3,1,tramo(t,.2,.25))*antes;
  return `${licuadora(x,baja*330,niv,color(ZUMO,SMOOTHIE,m),vetas+dib(p=>p[2]>150)+ola,'b2',vib,t>.42)}
  ${zumo>0&&zumo<1?`<path d="M${x} 84 V${Math.min(296,niv+8)}" stroke="rgb(${ZUMO})" stroke-width="16" stroke-linecap="round"/>`:''}${dib(p=>p[2]<=150)}
  ${oz>0?`<g opacity="${oz}" transform="translate(${x-58*Math.sin(r)} ${76+58*Math.cos(r)}) rotate(${giro})">${IC.zumo}</g>`:''}${ob>0?`<g opacity="${ob}" transform="translate(${x+58} 64) rotate(${-112*tramo(t,.23,.265)})">${bolsa(1)}</g>`:''}
  ${antes>0?`<g opacity="${antes}"><path d="M${x-72} 230 l-22 -12 v24Z" fill="${K}"/>${txt(x-102,245,'350 ml',42,'end')}${ic('zumo',510,166,.95)}${txt(568,182,'Zumo',46)}</g>${ic('fruta',510,316,.95,0,f)}${txt(568,334,'1 bolsa',46,'start',K,f)}`:''}
  ${luego>0?reloj(600,196,k,Math.round(45*k),'seg',luego)+txt(600,384,'Potencia 5',48,'middle',K,luego):''}${sello(716,104,lin(t,.92,.97))}`;
}
const NIVEL=182;
// Queda espeso: la superficie hace un montoncito en vez de quedarse plana
const servido=(cx,niv,monte,extra='')=>rec(VASO_XL,cx,294,0,1,niv,`rgb(${SMOOTHIE})`,(niv==null?'':`<path d="M${cx-80} ${niv+7} Q${cx-34} ${niv+2-monte*.3} ${cx-14} ${niv-monte} Q${cx+6} ${niv-monte*1.2} ${cx+26} ${niv-monte*.4} Q${cx+44} ${niv+2} ${cx+80} ${niv+7}Z" fill="rgb(${SMOOTHIE})"/>${[[-44,60],[30,84],[-20,130],[42,170],[-38,204]].map(([a,b])=>niv+b<440?`<path d="M${cx+a} ${niv+b} h.1" stroke="#C9423F" stroke-width="7" stroke-linecap="round"/>`:'').join('')}`)+extra,'v3')+`<path d="M${cx-58} 172 L${cx-48} 400" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>`;
// Se llena el vaso y entra la pajita
function servir(t,s){
  const cx=310,k=lin(t,.1,.5),niv=k>0?mez(444,NIVEL,k):null,o=tramo(t,0,.03)*(1-tramo(t,.52,.57)),giro=t<.51?22+tramo(t,.02,.1)*12+k*61:99;
  const [,j,X]=verter(JARRA,[-62,-88],.9,cx,84,giro,`rgb(${SMOOTHIE})`,`rgb(${SMOOTHIE})`,Math.min(424,(niv??424)+6),44,'j3',34);
  const b=tramo(t,.58,.8),dy=mez(-450,0,b),P=`M${cx+44} ${44+dy} L${cx-18} ${420+dy}`;
  const linea=(w,c,op=1)=>`<path d="${P}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  return `${servido(cx,niv,k<1&&k>0?20+Math.sin(s*7)*3:mez(20,10,lin(t,.5,.6)),b>0?linea(20,K,.16):'')}${b>0?`<clipPath id="fp"><rect y="-500" width="800" height="${NIVEL+496}"/></clipPath><g clip-path="url(#fp)">${linea(20,K)}${linea(4,'#777')}</g>`:''}
  ${o>0?`<g opacity="${o}">${j}${marcas(X,84,.9,giro)}</g>`:''}${vasoFrio(600,120)}${txt(600,318,'Textura espesa',42,'middle',K,tramo(t,.5,.58))}${sello(600,390,lin(t,.84,.92))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:10,quieto:.895,a:'El zumo cae en la jarra de la licuadora hasta la marca de 350 mililitros, y después una bolsa de fresa y plátano. Baja la cúpula y bate a potencia 5 mientras el reloj llega a 45 segundos.'},
 servir:{f:servir,seg:7,quieto:.97,a:'El smoothie, espeso, llena un vaso frío y después entra una pajita.'}
};
