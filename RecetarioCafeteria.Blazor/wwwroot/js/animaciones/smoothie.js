import { lin, tramo, mez, color, rep, K, st, pieza, txt, sello, rec, VASO_XL, VASO_FRIO, PAJITA, vasoFrio, verter } from './comun.js';
import { reloj } from './reposteria.js';

const ZUMO=[255,178,52], SMOOTHIE=[243,124,112], ROJO='#DB3A3F', PLATA='#D5D8DB';
const JARRA='M-62 -88 H62 L52 88 H-52Z';                        // jarra cuadrada de la licuadora
const MEDIDORA='M-52 -62 H52 L44 62 H-44Z';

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
function licuadora(x,sube,nivel,col,dentro,id,vib=0){
  return `${rec(JARRA,x+vib,224,0,1,nivel,col,dentro,id)}<path d="M${x-68+vib} 134 H${x+68+vib}" stroke="${K}" stroke-width="15" stroke-linecap="round"/>
  <path d="M${x-98} 318 H${x+98} L${x+106} 440 H${x-106}Z" fill="#3A3A3A" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M${x-50} 328 H${x+50} L${x+32} 434 H${x-32}Z" fill="${PLATA}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="${x-32}" y="337" width="64" height="46" rx="5" fill="#1F4FA3" stroke="${K}" stroke-width="4"/>${txt(x,375,'5',42,'middle','#fff')}<rect x="${x-13}" y="396" width="26" height="24" rx="5" fill="${K}"/>${cupula(x,sube)}`;
}

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 zumo:`<path d="M-32 -26 L-22 -46 H22 L32 -26 V56 H-32Z" fill="rgb(${ZUMO})" ${st}/><path d="M-32 -26 H32 M-22 -46 V-56 H22 V-46" fill="none" ${st}/><path d="M-32 -6 H32 V20 H-32Z" fill="#fff"/><text y="14" font-size="20" text-anchor="middle" fill="${K}">zumo</text><circle cx="-11" cy="37" r="11" fill="#F47C2C" stroke="${K}" stroke-width="3"/><path d="M4 45 Q2 28 17 26 Q25 40 4 45Z" fill="#FFE36B" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`,
 fruta:bolsa(0),
 medidora:`<path d="M-38 -44 H30 L26 48 H-32Z" fill="#fff" ${st}/><path d="M-36 -16 H28.5 L26 48 H-32Z" fill="rgb(${ZUMO})"/><path d="M-36 -16 h20 M-34 8 h13 M-33 30 h13" stroke="${K}" stroke-width="4"/><path d="M-38 -44 H30 L26 48 H-32Z M-38 -44 L-52 -52" fill="none" ${st}/><path d="M29 -28 Q58 -30 54 0 Q50 24 27 26" fill="none" ${st} stroke-width="9"/>`,
 jarra:`<path d="M-36 -44 H36 L29 44 H-29Z" fill="#E8F4F9" ${st}/><path d="M-42 -50 H42 V-42 H-42Z" fill="${K}" ${st}/><path d="M-20 44 H20 V56 H-20Z" fill="#4A4A4A" ${st}/><path d="M-14 38 L0 30 L14 38" fill="none" ${st}/><path d="M-22 -30 L-18 24" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
 licuadora:`<g transform="translate(0 -72) scale(.285)">${licuadora(0,0,null,'','','il')}</g>`,
 vaso:VASO_FRIO,
 pajita:PAJITA
};
const ic=pieza(IC);

/* ================= Los 4 pasos ================= */
function echar(t,s){
  const cx=290,cy=345,k=lin(t,.14,.42),o=tramo(t,.01,.05)*(1-tramo(t,.45,.5)),giro=t<.43?tramo(t,.05,.14)*37+k*58:99;
  const niv=k>0?mez(444,352,k):null,[,j,X]=verter(MEDIDORA,[-52,-62],1.1,cx,100,giro,`rgb(${ZUMO})`,`rgb(${ZUMO})`,Math.min(428,(niv??428)+8),24,'mz',18);
  const rayas=`<g transform="translate(${X} 100) rotate(${-giro}) scale(1.1)"><path d="M-49 -22 h28 M-47 4 h18 M-46 28 h18" stroke="${K}" stroke-width="5"/><path d="M48 -34 Q84 -36 80 0 Q76 28 46 30" fill="none" stroke="${K}" stroke-width="12"/></g>`;
  const ob=tramo(t,.48,.54)*(1-tramo(t,.84,.89));
  // Cada trozo cae de la bolsa y se queda en la jarra
  const cae=TROZOS.map((p,i)=>{const v=lin(t,.56+i*.027,.64+i*.027);return v<=0?null:[i,cx+mez(4,p[0],v),mez(172,cy+p[1]+Math.sin(s*2+i)*(v>=1?1.5:0),v*v),(1-v)*160+i*40,v]});
  const dib=f=>cae.filter(p=>p&&f(p)).map(([i,x,y,r])=>trozo(i,x,y,r,1.1)).join('');
  return `${rec(JARRA,cx,cy,0,1.15,niv,`rgb(${ZUMO})`,dib(p=>p[2]>262),'j1')}${dib(p=>p[2]<=262)}<path d="M${cx-52} 450 H${cx+52}" stroke="${K}" stroke-width="16"/>
  ${o>0?`<g opacity="${o}">${j}${rayas}</g>`:''}${ob>0?`<g opacity="${ob}" transform="translate(${cx+70} 104) rotate(${-112*tramo(t,.5,.57)}) scale(1.25)">${bolsa(1)}</g>`:''}
  ${ic('zumo',520,196,.95)}${txt(578,214,'350 ml',50)}${ic('fruta',520,346,.95,0,mez(.3,1,tramo(t,.46,.54)))}${txt(578,364,'1 bolsa',46,'start',K,mez(.3,1,tramo(t,.46,.54)))}${sello(cx-160,384,lin(t,.9,.96))}`;
}
function batir(t,s){
  const x=220,baja=1-tramo(t,.02,.13),on=t>.16&&t<.88,k=lin(t,.16,.86),m=tramo(t,.17,.6),vib=on?Math.sin(s*50)*1.5:0,niv=mez(204,184,m);
  const fruta=TROZOS.map((p,i)=>{const e=1-lin(m,.05+i*.06,.4+i*.06),q=on?s*9+i*.8:0;return e<=0?'':trozo(i,x+(on?Math.cos(q)*36:p[0]),(on?258+Math.sin(q*1.3)*30:224+p[1]),q*50,e)}).join('');
  const giro=on?s*8:0,vetas=m<=0?'':rep(4,i=>{const y=niv+28+i*24,d=Math.sin(giro+i*1.4)*9;return `<path d="M${x-54} ${y+d} Q${x-20} ${y+17-d} ${x} ${y} T${x+54} ${y-d}" fill="none" stroke="${i%2?'#FFC9A8':'#E4574F'}" stroke-width="7" stroke-linecap="round" opacity="${mez(.7,.25,m)}"/>`});
  const ola=on?`<path d="M${x-62} ${niv-2} Q${x-22} ${niv+26} ${x} ${niv+30+Math.sin(s*12)*5} Q${x+22} ${niv+26} ${x+62} ${niv-2} V${niv-8} H${x-62}Z" fill="#fff" opacity=".65"/>`:'';
  return `${licuadora(x,baja*330,niv,color(ZUMO,SMOOTHIE,m),vetas+fruta+ola,'b2',vib)}${reloj(570,196,k,Math.round(45*k),'seg')}${txt(570,384,'Potencia 5',48,'middle')}${sello(694,104,lin(t,.9,.96))}`;
}
const NIVEL=182;
// Queda espeso: la superficie hace un montoncito en vez de quedarse plana
const servido=(cx,niv,monte,extra='')=>rec(VASO_XL,cx,294,0,1,niv,`rgb(${SMOOTHIE})`,(niv==null?'':`<path d="M${cx-80} ${niv+7} Q${cx-34} ${niv+2-monte*.3} ${cx-14} ${niv-monte} Q${cx+6} ${niv-monte*1.2} ${cx+26} ${niv-monte*.4} Q${cx+44} ${niv+2} ${cx+80} ${niv+7}Z" fill="rgb(${SMOOTHIE})"/>${[[-44,60],[30,84],[-20,130],[42,170],[-38,204]].map(([a,b])=>niv+b<440?`<path d="M${cx+a} ${niv+b} h.1" stroke="#C9423F" stroke-width="7" stroke-linecap="round"/>`:'').join('')}`)+extra,'v3')+`<path d="M${cx-58} 172 L${cx-48} 400" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>`;
function servir(t,s){
  const cx=310,k=lin(t,.18,.78),niv=k>0?mez(444,NIVEL,k):null,o=tramo(t,0,.05)*(1-tramo(t,.82,.88)),giro=t<.8?22+tramo(t,.05,.18)*12+k*61:99;
  const [,j]=verter(JARRA,[-62,-88],.9,cx,84,giro,`rgb(${SMOOTHIE})`,`rgb(${SMOOTHIE})`,Math.min(424,(niv??424)+6),44,'j3',34);
  return `${servido(cx,niv,k<1&&k>0?20+Math.sin(s*7)*3:mez(20,10,lin(t,.78,.95)))}${o>0?`<g opacity="${o}">${j}</g>`:''}${vasoFrio(630,190)}${sello(630,378,lin(t,.89,.96))}`;
}
function pajita(t,s){
  const cx=310,b=tramo(t,.08,.46),dy=mez(-330,0,b),P=`M${cx+44} ${44+dy} L${cx-18} ${420+dy}`,corte=NIVEL-4;
  const linea=(w,c,o=1)=>`<path d="${P}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
  return `${servido(cx,NIVEL,10,linea(20,K,.16))}<clipPath id="fp"><rect y="-400" width="800" height="${corte+400}"/></clipPath><g clip-path="url(#fp)">${linea(20,K)}${linea(4,'#777')}</g>
  ${txt(470,250,'Textura',50)}${txt(470,306,'espesa',50)}${sello(570,380,lin(t,.52,.66))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 echar:{f:echar,seg:7,quieto:.72,a:'Una jarra medidora echa 350 mililitros de zumo en la jarra de la licuadora. Después cae una bolsa de fresa y plátano.'},
 batir:{f:batir,seg:6,quieto:.87,a:'Se cierra la cúpula y la licuadora bate a potencia 5 mientras el reloj llega a 45 segundos.'},
 servir:{f:servir,seg:5,quieto:.6,a:'El smoothie, espeso, llena un vaso frío.'},
 pajita:{f:pajita,seg:4,quieto:.95,a:'Una pajita entra en el smoothie terminado, que tiene una textura espesa.'}
};
