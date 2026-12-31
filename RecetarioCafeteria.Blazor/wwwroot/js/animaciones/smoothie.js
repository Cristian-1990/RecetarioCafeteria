import { lin, tramo, mez, color } from './comun.js';
import { D, G, o as trazo } from './tostada-pintada.js';
import { raya, forma, chorro, suelto, escena, lista, letrero, crono, vasoXL, vasoFrio, verter, tubo, BRIK_ZUMO, VASO_FRIO, PAJITA } from './bebida-pintada.js';
import { JARRA, marcas, licuadora, vetas, ola, ICONO_JARRA, iconoBlendtec } from './blendtec.js';

const ZUMO=[255,178,52], SMOOTHIE=[243,124,112];

/* ================= Fruta ================= */
const fresa=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})">${forma('M0 20C-18 8 -20 -10 -11 -14Q0 -19 11 -14C20 -10 18 8 0 20Z',G('cherry'),2.8)}${raya('M-11 -6Q-10 -11 -6 -12','#fff',3,.7)}${raya('M-6 0h.1M6 0h.1M0 8h.1M1 -7h.1','#FFE7A6',3)}${forma('M-11 -15L-3 -12L0 -22L3 -12L11 -15L4 -7H-4Z',G('rucula'),2)}</g>`;
const platano=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><ellipse cy="3" rx="17" ry="14" fill="#CFA650" ${trazo('#7A5210',2.5)}/><ellipse rx="17" ry="14" fill="#FFF6D2" ${trazo('#7A5210',2.5)}/><ellipse rx="11" ry="8.5" fill="${G('platano')}"/>${raya('M-4 0h.1M4 -2h.1M1 4h.1','#8A5E12',3)}</g>`;
const TROZOS=[[-26,64],[8,68],[34,60],[-34,34],[-4,38],[26,32],[-16,8],[14,6]];
const trozo=(i,x,y,r=0,e=1)=>(i%2?platano:fresa)(x,y,r,e);
// Bolsa transparente de fruta ya preparada; abierta=1 le quita el cierre de arriba
const bolsa=abierta=>`${abierta?forma('M-38 -46L-28 -40L-18 -47L-8 -40L2 -47L12 -40L22 -47L38 -46L42 50Q0 58 -42 50Z','#EAF6FB',3):forma('M-38 -46Q0 -40 38 -46L42 50Q0 58 -42 50Z','#EAF6FB',3)+forma('M-40 -58H40V-44H-40Z',G('tapa'),3)+raya('M-33 -51H33','#5FA6C6',3)}${fresa(-14,2,-12,1.05)}${platano(16,8,10,1.05)}${fresa(14,34,14,.7)}${platano(-14,34,0,.75)}${raya('M-30 -32L-32 -8M24 -32L31 -14','#fff',5,.9)}${raya('M-34 20L-35 40','#fff',4,.7)}`;


/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 zumo:suelto(BRIK_ZUMO),
 fruta:suelto(bolsa(0)),
 jarra:ICONO_JARRA,
 licuadora:iconoBlendtec(5),
 vaso:VASO_FRIO,
 pajita:PAJITA
};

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
  const antes=1-tramo(t,.42,.46),luego=tramo(t,.46,.52);
  return escena(`${licuadora(x,baja*330,niv,color(ZUMO,SMOOTHIE,m),vetas(x,niv,s,on,m,'#FFC9A8','#E4574F')+dib(p=>p[2]>150)+ola(x,niv,s,on),'b2',vib,t>.42)}
  ${zumo>0&&zumo<1?chorro(`M${x} 84 V${Math.min(296,niv+8)}`,`rgb(${ZUMO})`,16):''}${dib(p=>p[2]<=150)}
  ${oz>0?`<g opacity="${oz}" transform="translate(${x-58*Math.sin(r)} ${76+58*Math.cos(r)}) rotate(${giro})">${BRIK_ZUMO}</g>`:''}${ob>0?`<g opacity="${ob}" transform="translate(${x+58} 64) rotate(${-112*tramo(t,.23,.265)})">${bolsa(1)}</g>`:''}${antes>0?`<g opacity="${antes}"><path d="M${x-72} 230l-22 -12v24Z" fill="${D}"/>${letrero(x-168,230,'350 ml')}</g>`:''}`,
  `${antes>0?`<g opacity="${antes}">${lista(t,IC,[['zumo','Zumo'],['fruta','1 bolsa',.2]])}</g>`:''}${luego>0?crono(650,210,k,Math.round(45*k),luego)+letrero(650,366,'Potencia 5',luego):''}`,lin(t,.92,.97));
}
const NIVEL=182;
// Queda espeso: la superficie hace un montoncito en vez de quedarse plana
const servido=(cx,niv,monte,extra,col,pepitas)=>vasoXL(cx,niv,col,(niv==null?'':`<path d="M${cx-80} ${niv+7} Q${cx-34} ${niv+2-monte*.3} ${cx-14} ${niv-monte} Q${cx+6} ${niv-monte*1.2} ${cx+26} ${niv-monte*.4} Q${cx+44} ${niv+2} ${cx+80} ${niv+7}Z" fill="${col}"/>${[[-44,60],[30,84],[-20,130],[42,170],[-38,204]].map(([a,b])=>niv+b<440?`<path d="M${cx+a} ${niv+b} h.1" stroke="${pepitas}" stroke-width="6" stroke-linecap="round"/>`:'').join('')}`)+extra,'v3');
// Se llena el vaso y entra la pajita. col y pepitas: los colores del sabor
export function servir(t,s,col=`rgb(${SMOOTHIE})`,pepitas='#C9423F'){
  const cx=310,k=lin(t,.1,.5),niv=k>0?mez(444,NIVEL,k):null,o=tramo(t,0,.03)*(1-tramo(t,.52,.57)),giro=t<.51?22+tramo(t,.02,.1)*12+k*61:99;
  const [,j,X]=verter(JARRA,[-62,-88],.9,cx,84,giro,col,col,Math.min(424,(niv??424)+6),44,'j3',34);
  const b=tramo(t,.58,.8),dy=mez(-450,0,b),P=`M${cx+44} ${44+dy} L${cx-18} ${420+dy}`;
  return escena(`${servido(cx,niv,k<1&&k>0?20+Math.sin(s*7)*3:mez(20,10,lin(t,.5,.6)),b>0?raya(P,D,20,.18):'',col,pepitas)}${b>0?`<clipPath id="fp"><rect y="-500" width="800" height="${NIVEL+496}"/></clipPath><g clip-path="url(#fp)">${tubo(P)}</g>`:''}
  ${o>0?`<g opacity="${o}">${j}${marcas(X,84,.9,giro)}</g>`:''}`,vasoFrio(664,180)+letrero(664,380,'Textura espesa',tramo(t,.5,.58)),lin(t,.84,.92));
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:10,quieto:.895,a:'El zumo cae en la jarra de la licuadora hasta la marca de 350 mililitros, y después una bolsa de fresa y plátano. Baja la cúpula y bate a potencia 5 mientras el reloj llega a 45 segundos.'},
 servir:{f:(t,s)=>servir(t,s),seg:7,quieto:.97,a:'El smoothie, espeso, llena un vaso frío y después entra una pajita.'}
};
