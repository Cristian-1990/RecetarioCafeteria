import { lin, tramo, mez, color, rep, K, st, pieza, txt, sello, rec, VASO_XL, VASO_FRIO, PAJITA, vasoFrio, verter } from './comun.js';
import { reloj } from './reposteria.js';
import { JARRA, marcas, licuadora, vetas, ola, ICONO_JARRA, iconoBlendtec } from './blendtec.js';

const ZUMO=[255,178,52], SMOOTHIE=[243,124,112], ROJO='#DB3A3F';

/* ================= Fruta ================= */
const fresa=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M0 20 C-18 8 -20 -10 -11 -14 Q0 -19 11 -14 C20 -10 18 8 0 20Z" fill="${ROJO}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-10 -15 L-3 -12 L0 -21 L3 -12 L10 -15 L4 -7 H-4Z" fill="#3E8A3A" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-6 0h.1M6 0h.1M0 8h.1" stroke="#FFE3A0" stroke-width="3.5" stroke-linecap="round"/></g>`;
const platano=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><ellipse rx="17" ry="14" fill="#FFF0B3" stroke="${K}" stroke-width="3.5"/><ellipse rx="11" ry="8.5" fill="none" stroke="#E9C95C" stroke-width="2.5"/><path d="M-4 0h.1M4 -2h.1M1 4h.1" stroke="#8A6A2A" stroke-width="3" stroke-linecap="round"/></g>`;
const TROZOS=[[-26,64],[8,68],[34,60],[-34,34],[-4,38],[26,32],[-16,8],[14,6]];
const trozo=(i,x,y,r=0,e=1)=>(i%2?platano:fresa)(x,y,r,e);
// Bolsa transparente de fruta ya preparada; abierta=1 le quita el cierre de arriba
const bolsa=abierta=>`<path d="M-38 -46 Q0 -40 38 -46 L42 50 Q0 58 -42 50Z" fill="#fff" fill-opacity=".3" ${st}/>${abierta?`<path d="M-38 -46 L-28 -40 L-18 -47 L-8 -40 L2 -47 L12 -40 L22 -47 L38 -46" fill="none" ${st}/>`:`<path d="M-40 -58 H40 V-44 H-40Z" fill="#fff" fill-opacity=".3" ${st}/><path d="M-33 -51 H33" stroke="#9DB4C0" stroke-width="3" stroke-linecap="round"/>`}${fresa(-14,2,-12,1.05)}${platano(16,8,10,1.05)}${fresa(14,34,14,.7)}${platano(-14,34,0,.75)}<path d="M-30 -34 L-31 -20 M22 -34 L31 -14" fill="none" stroke="#9DB4C0" stroke-width="4" stroke-linecap="round"/>`;


/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 zumo:`<path d="M-32 -26 L-22 -46 H22 L32 -26 V56 H-32Z" fill="rgb(${ZUMO})" ${st}/><path d="M-32 -26 H32 M-22 -46 V-56 H22 V-46" fill="none" ${st}/><path d="M-32 -6 H32 V20 H-32Z" fill="#fff"/><text y="14" font-size="20" text-anchor="middle" fill="${K}">zumo</text><circle cx="-11" cy="37" r="11" fill="#F47C2C" stroke="${K}" stroke-width="3"/><path d="M4 45 Q2 28 17 26 Q25 40 4 45Z" fill="#FFE36B" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`,
 fruta:bolsa(0),
 jarra:ICONO_JARRA,
 licuadora:iconoBlendtec(5),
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
  const antes=1-tramo(t,.42,.46),luego=tramo(t,.46,.52),f=mez(.3,1,tramo(t,.2,.25))*antes;
  return `${licuadora(x,baja*330,niv,color(ZUMO,SMOOTHIE,m),vetas(x,niv,s,on,m,'#FFC9A8','#E4574F')+dib(p=>p[2]>150)+ola(x,niv,s,on),'b2',vib,t>.42)}
  ${zumo>0&&zumo<1?`<path d="M${x} 84 V${Math.min(296,niv+8)}" stroke="rgb(${ZUMO})" stroke-width="16" stroke-linecap="round"/>`:''}${dib(p=>p[2]<=150)}
  ${oz>0?`<g opacity="${oz}" transform="translate(${x-58*Math.sin(r)} ${76+58*Math.cos(r)}) rotate(${giro})">${IC.zumo}</g>`:''}${ob>0?`<g opacity="${ob}" transform="translate(${x+58} 64) rotate(${-112*tramo(t,.23,.265)})">${bolsa(1)}</g>`:''}
  ${antes>0?`<g opacity="${antes}"><path d="M${x-72} 230 l-22 -12 v24Z" fill="${K}"/>${txt(x-102,245,'350 ml',42,'end')}${ic('zumo',510,166,.95)}${txt(568,182,'Zumo',46)}</g>${ic('fruta',510,316,.95,0,f)}${txt(568,334,'1 bolsa',46,'start',K,f)}`:''}
  ${luego>0?reloj(600,196,k,Math.round(45*k),'seg',luego)+txt(600,384,'Potencia 5',48,'middle',K,luego):''}${sello(716,104,lin(t,.92,.97))}`;
}
const NIVEL=182;
// Queda espeso: la superficie hace un montoncito en vez de quedarse plana
const servido=(cx,niv,monte,extra,col,pepitas)=>rec(VASO_XL,cx,294,0,1,niv,col,(niv==null?'':`<path d="M${cx-80} ${niv+7} Q${cx-34} ${niv+2-monte*.3} ${cx-14} ${niv-monte} Q${cx+6} ${niv-monte*1.2} ${cx+26} ${niv-monte*.4} Q${cx+44} ${niv+2} ${cx+80} ${niv+7}Z" fill="${col}"/>${[[-44,60],[30,84],[-20,130],[42,170],[-38,204]].map(([a,b])=>niv+b<440?`<path d="M${cx+a} ${niv+b} h.1" stroke="${pepitas}" stroke-width="7" stroke-linecap="round"/>`:'').join('')}`)+extra,'v3')+`<path d="M${cx-58} 172 L${cx-48} 400" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>`;
// Se llena el vaso y entra la pajita. col y pepitas: los colores del sabor
export function servir(t,s,col=`rgb(${SMOOTHIE})`,pepitas='#C9423F'){
  const cx=310,k=lin(t,.1,.5),niv=k>0?mez(444,NIVEL,k):null,o=tramo(t,0,.03)*(1-tramo(t,.52,.57)),giro=t<.51?22+tramo(t,.02,.1)*12+k*61:99;
  const [,j,X]=verter(JARRA,[-62,-88],.9,cx,84,giro,col,col,Math.min(424,(niv??424)+6),44,'j3',34);
  const b=tramo(t,.58,.8),dy=mez(-450,0,b),P=`M${cx+44} ${44+dy} L${cx-18} ${420+dy}`;
  const linea=(w,c,op=1)=>`<path d="${P}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  return `${servido(cx,niv,k<1&&k>0?20+Math.sin(s*7)*3:mez(20,10,lin(t,.5,.6)),b>0?linea(20,K,.16):'',col,pepitas)}${b>0?`<clipPath id="fp"><rect y="-500" width="800" height="${NIVEL+496}"/></clipPath><g clip-path="url(#fp)">${linea(20,K)}${linea(4,'#777')}</g>`:''}
  ${o>0?`<g opacity="${o}">${j}${marcas(X,84,.9,giro)}</g>`:''}${vasoFrio(600,120)}${txt(600,318,'Textura espesa',42,'middle',K,tramo(t,.5,.58))}${sello(600,390,lin(t,.84,.92))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:10,quieto:.895,a:'El zumo cae en la jarra de la licuadora hasta la marca de 350 mililitros, y después una bolsa de fresa y plátano. Baja la cúpula y bate a potencia 5 mientras el reloj llega a 45 segundos.'},
 servir:{f:(t,s)=>servir(t,s),seg:7,quieto:.97,a:'El smoothie, espeso, llena un vaso frío y después entra una pajita.'}
};
