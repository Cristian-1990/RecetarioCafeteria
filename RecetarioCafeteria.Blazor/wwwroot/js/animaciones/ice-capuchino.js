import { lin, tramo, mez, color, rep, K, st, pieza, txt, sello, rec, verter, cubo, HIELOS, CHOCO, CACAO, ACERO, MEDIDOR, marcasVasito, BOTE_CHOCOLATE, BOTE_CACAO, botella, vasitoMedidor, CUCHARA, PAJITA } from './comun.js';
import { JARRA, marcas, licuadora, vetas, ola, ICONO_JARRA, iconoBlendtec } from './blendtec.js';

const CAFE=[84,48,26], SIROPE=[196,122,48], CAPU=[214,176,134], ESPUMA=[240,222,196];

/* ================= Copa de balón ================= */
// Centro del cáliz en y=250: borde en 145 y fondo en 350. El pie llega a la mesa
const CALIZ='M-74 -105 C-122 -30 -112 82 0 100 C112 82 122 -30 74 -105Z';
// Medio ancho del cáliz a la altura y: se busca en su curva
const ancho=y=>{let a=0,b=1;const c=(u,p)=>(1-u)**3*p[0]+3*(1-u)**2*u*p[1]+3*(1-u)*u*u*p[2]+u**3*p[3];for(let i=0;i<16;i++){const m=(a+b)/2;c(m,[-105,-30,82,100])<y-250?a=m:b=m}return c(a,[74,122,112,0])};
const pie=cx=>`<path d="M${cx-9} 346 H${cx+9} L${cx+7} 428 Q${cx+50} 434 ${cx+62} 446 H${cx-62} Q${cx-50} 434 ${cx-7} 428Z" fill="#E8F4F9" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`;
const espiral=(cx,k,o=1)=>{const n=Math.round(k*90);return n<1?'':`<path d="${rep(n+1,i=>{const q=i/90,y=162+q*160;return `${i?'L':'M'}${(cx+Math.sin(q*24)*(ancho(y)-8)).toFixed(1)} ${y.toFixed(1)}`})}" fill="none" stroke="${CHOCO}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`};
const NIVEL=176;
const copa=(cx,{ch=1,nivel=null,extra=''}={})=>pie(cx)+rec(CALIZ,cx,250,0,1,nivel,`rgb(${CAPU})`,(nivel==null?'':`<rect x="${cx-130}" y="${nivel}" width="260" height="22" fill="rgb(${ESPUMA})"/>`)+espiral(cx,ch,nivel==null?1:.8)+extra,'cb')+`<path d="M${cx-84} 200 Q${cx-98} 250 ${cx-76} 294" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>`;
const MOTAS=[...Array(60)].map((_,i)=>[((i*.618)%1-.5)*176,NIVEL-2+((i*.37)%1)*15]);
const cacao=(cx,k)=>MOTAS.slice(0,Math.round(k*60)).map(([x,y],i)=>`<circle cx="${cx+x}" cy="${y}" r="${3+i%3}" fill="${CACAO}"/>`).join('');

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const cucharada=`<path d="M22 -4 L58 -30" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M22 -4 L58 -30" stroke="${ACERO}" stroke-width="5" stroke-linecap="round"/><path d="M-44 6 Q-28 -30 2 -26 Q26 -24 30 -4Z" fill="#fff" ${st}/><path d="M-50 4 Q-10 -6 32 -6 Q30 28 -8 30 Q-42 30 -50 4Z" fill="${ACERO}" ${st}/>`;
const IC={
 hielo:HIELOS,
 azucar:`<path d="M-36 -30 H36 V46 Q36 56 26 56 H-26 Q-36 56 -36 46Z" fill="#fff" ${st}/><path d="M-40 -46 H40 V-30 H-40Z" fill="#B9B1A8" ${st}/><path d="M-36 -8 H36 V26 H-36Z" fill="${K}"/><text y="16" font-size="20" text-anchor="middle" fill="#fff">azúcar</text>`,
 sirope:botella('sirope',SIROPE),
 cafe:`<path d="M-40 -14 H30 V8 Q30 42 -5 42 Q-40 42 -40 8Z" fill="#fff" ${st}/><path d="M30 -6 Q54 -8 50 12 Q46 26 27 24" fill="none" ${st} stroke-width="9"/><ellipse cx="-5" cy="-14" rx="35" ry="10" fill="rgb(${CAFE})" ${st}/><path d="M-52 50 H42" ${st} stroke-width="8"/><path d="M-16 -32 q-7 -8 0 -15 t0 -13 M6 -32 q-7 -8 0 -15 t0 -13" fill="none" stroke="#A3956A" stroke-width="5" stroke-linecap="round"/>`,
 chocolate:BOTE_CHOCOLATE,
 cacao:BOTE_CACAO,
 jarra:ICONO_JARRA,
 batidora:iconoBlendtec(4),
 medidor:vasitoMedidor(CAFE),
 cuchara:CUCHARA,
 copa:`<g transform="translate(0 -83) scale(.29)">${pie(0)}<path transform="translate(0 250)" d="${CALIZ}" fill="#E8F4F9" stroke="${K}" stroke-width="13" stroke-linejoin="round"/><path d="M-78 200 Q-92 250 -70 294" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/></g>`,
 pajita:PAJITA
};
const ic=pieza(IC);

/* ================= Los 3 pasos ================= */
const HIELO=[[-33,293],[0,295],[33,292],[-34,259],[1,261],[34,258],[-14,227]];
// Todo dentro de la jarra, sin moverla de la base, y a batir
function batir(t,s){
  const x=190,nh=lin(t,.02,.2)*7,az=lin(t,.23,.38)*3,si=lin(t,.42,.48),ca=lin(t,.53,.6),baja=1-tramo(t,.64,.71),on=t>.73&&t<.93,m=tramo(t,.74,.88),vib=on?Math.sin(s*50)*1.5:0;
  const liq=si*10+ca*18,niv=liq<=0?null:mez(312-liq,196,m),base=color(SIROPE,CAFE,ca).match(/\d+/g).map(Number);
  // Hielos: caen uno a uno y se van picando al batir
  const hielos=HIELO.map(([dx,y],i)=>{const v=Math.min(1,Math.max(0,nh-i)),e=(1-lin(m,.1+i*.05,.55+i*.06))*.66,q=on?s*10+i*.9:0;return v<=0||e<=.02?null:[on?x+Math.cos(q)*34:x+dx,on?262+Math.sin(q*1.3)*30:mez(40,y,v*v),on?q*50:(1-v)*90+(i%3-1)*6,e]});
  const dib=f=>hielos.filter(h=>h&&f(h)).map(h=>cubo(...h)).join('');
  const n=Math.min(2,Math.floor(az)),va=az-n,echa=az>0&&az<3,monton=az*(1-m);
  const azucar=monton>0?`<path d="M${x-22-monton*7} ${214+4} Q${x-8} ${214-monton*9} ${x+2} ${212-monton*9} Q${x+16} ${214-monton*8} ${x+26+monton*7} 220 Q${x} 226 ${x-22-monton*7} 218Z" fill="#fff" stroke="#cbb89f" stroke-width="3"/>`:'';
  const grano=echa&&va>.35?rep(18,p=>{const q=(s*2.2+p*.137)%1;return `<circle cx="${x+((p*37)%26)-13}" cy="${mez(98,206,q)}" r="3" fill="#fff" stroke="#cbb89f" stroke-width="1.2"/>`}):'';
  const oc=tramo(t,.21,.235)*(1-tramo(t,.38,.41));
  // Vasito medidor: primero el sirope y después el café
  const vasito=(k,ap,fin,medio,col,id)=>{const o=tramo(t,ap,ap+.02)*(1-tramo(t,fin,fin+.025));if(o<=0)return '';const giro=k<1?tramo(t,ap+.01,ap+.04)*(medio>20?30:38)+k*60:99,[,j,X]=verter(MEDIDOR,[-32,-40],1.1,x,66,giro,`rgb(${col})`,`rgb(${col})`,206,medio,id,11);return `<g opacity="${o}">${j}<g transform="translate(${X} 66) scale(.733) translate(${-X} -66)">${marcasVasito(X,66,giro)}</g></g>`};
  const antes=1-tramo(t,.62,.66),luego=tramo(t,.66,.72),fila=(i,d,c,de)=>{const o=mez(.3,1,tramo(t,de,de+.03))*antes;return ic(d,440,70+i*98,.68,0,o)+txt(494,84+i*98,c,37,'start',K,o)};
  return `${licuadora(x,baja*330,niv,color(base,CAPU,m),vetas(x,niv,s,on,m,'#F3DFC4','#8A5A34')+dib(h=>h[1]>150)+azucar+ola(x,niv,s,on),'c1',vib,t>.62,4)}${dib(h=>h[1]<=150)}${grano}
  ${oc>0?`<g opacity="${oc}" transform="translate(${x+40} 74) rotate(${echa?-tramo(va,.1,.4)*38*(1-tramo(va,.85,1)):0})">${cucharada}</g>`:''}${vasito(si,.39,.49,13,SIROPE,'m1')}${vasito(ca,.5,.61,31,CAFE,'m2')}
  ${antes>0?fila(0,'hielo','7 hielos',0)+fila(1,'azucar','3 cucharadas',.2)+fila(2,'sirope','20 ml',.39)+fila(3,'cafe','30 ml',.5):''}
  ${luego>0?`<g opacity="${luego}"><rect x="482" y="92" width="196" height="170" rx="20" fill="#1F4FA3" stroke="${K}" stroke-width="9"/>${txt(580,226,'4',140,'middle','#fff')}${txt(580,332,'Potencia 4',50,'middle')}</g>`:''}${sello(580,396,lin(t,.94,.98))}`;
}
// Se pinta la copa de balón y se llena
function copaLlena(t,s){
  const cx=330,p=lin(t,.05,.4),an=p>0&&p<1,yb=162+p*160,px=cx+Math.sin(p*24)*48,o=tramo(t,.01,.05)*(1-tramo(t,.41,.45));
  const k=lin(t,.55,.87),niv=k>0?mez(346,NIVEL,Math.sqrt(k)*.35+k*.65):null,oj=tramo(t,.45,.49)*(1-tramo(t,.88,.92)),giro=t<.875?22+tramo(t,.48,.55)*12+k*61:99;
  const [,j,X]=verter(JARRA,[-62,-88],.82,cx,76,giro,`rgb(${CAPU})`,`rgb(${CAPU})`,Math.min(330,(niv??330)+8),40,'j4',30);
  return `${an?`<path d="M${px} 116 Q${px} ${mez(130,yb,.5)} ${cx+Math.sin(p*24)*(ancho(yb)-8)} ${yb}" fill="none" stroke="${CHOCO}" stroke-width="8" stroke-linecap="round"/>`:''}${copa(cx,{ch:p,nivel:niv})}
  ${o>0?`<g opacity="${o}" transform="translate(${px+47} 83) rotate(-125) scale(.95)">${BOTE_CHOCOLATE}</g>`:''}${oj>0?`<g opacity="${oj}">${j}${marcas(X,76,.82,giro)}</g>`:''}${sello(600,290,lin(t,.92,.97))}`;
}
// Cacao por encima y pajita
function acabar(t,s){
  const cx=310,c=lin(t,.1,.42),cae=c>0&&c<1,o=tramo(t,.02,.08)*(1-tramo(t,.44,.5)),mu=cae?Math.sin(s*16)*9:0,b=tramo(t,.52,.76),dy=mez(-420,0,b),P=`M${cx+52} ${40+dy} L${cx-10} ${322+dy}`;
  const linea=(w,col,op=1)=>`<path d="${P}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  return `${copa(cx,{nivel:NIVEL,extra:b>0?linea(18,K,.22):''})}${cacao(cx,c)}${b>0?`<clipPath id="fc"><rect y="-500" width="800" height="${NIVEL+508}"/></clipPath><g clip-path="url(#fc)">${linea(18,K)}${linea(4,'#777')}</g>`:''}
  ${cae?rep(26,p=>{const q=(s*1.4+p*.137)%1;return `<circle cx="${cx+mu*.6+((p*37)%110)-55}" cy="${mez(94,NIVEL,q)}" r="${2.4+p%3}" fill="${CACAO}"/>`}):''}${o>0?`<g opacity="${o}" transform="translate(${cx+48+mu} 66) rotate(-110)">${BOTE_CACAO}</g>`:''}
  ${ic('cacao',540,150,1,0,mez(.3,1,tramo(t,.02,.08)))}${txt(596,164,'Cacao',42,'start',K,mez(.3,1,tramo(t,.02,.08)))}${ic('pajita',540,284,1,0,mez(.3,1,tramo(t,.5,.56)))}${txt(596,298,'Pajita',42,'start',K,mez(.3,1,tramo(t,.5,.56)))}${sello(610,388,lin(t,.8,.88))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:12,quieto:.605,a:'En la jarra de la Blendtec caen 7 hielos, 3 cucharadas de azúcar, 20 mililitros de sirope y 30 mililitros de café. Baja la cúpula y bate a potencia 4.'},
 copa:{f:copaLlena,seg:8,quieto:.74,a:'Se pinta una copa de balón con sirope y se llena con la mezcla de la jarra.'},
 acabar:{f:acabar,seg:6,quieto:.96,a:'Cae cacao por encima y entra una pajita.'}
};
