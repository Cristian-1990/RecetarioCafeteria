import { lin, tramo, mez, color, rep, K, st, pieza, txt, sello, rec, verter, cubo, HIELOS, BRIK_LECHE, CHOCO, CACAO, ACERO, MEDIDOR, marcasVasito, BOTE_CHOCOLATE, BOTE_CACAO, botella, vasitoMedidor, CUCHARA, PAJITA } from './comun.js';
import { JARRA, marcas, licuadora, ola, ICONO_JARRA, iconoBlendtec } from './blendtec.js';

const CAFE=[84,48,26], SIROPE=[196,122,48], CAPU=[214,176,134], BORDE='#A87C50';

/* ================= Granizado ================= */
// Trocitos de hielo picado repartidos por una zona; el recipiente recorta lo que sobra
const hieloPicado=(x0,x1,y0,y1,n,o=1)=>y1<=y0||o<=0?'':`<g opacity="${o}">${rep(n,i=>{const x=x0+((i*.618)%1)*(x1-x0),y=y1-((i*.367)%1)*220,e=5+i%4*1.6;return y<y0?'':`<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${i*47%90})" d="M${-e} ${-e*.7} L${e*.6} ${-e} L${e} ${e*.6} L${-e*.5} ${e}Z" fill="${i%3?'#FFF8EC':'#C99B68'}" stroke="${BORDE}" stroke-width="1.4" stroke-linejoin="round"/>`})}</g>`;
// Masa espesa: la parte de arriba tiene bultos y hace montón en el centro
const masa=(cx,w,niv,fondo,monte,col=`rgb(${CAPU})`,o=1)=>`<path d="M${cx-w} ${fondo} ${rep(13,i=>{const d=(i-6)/6;return `L${(cx+d*w).toFixed(1)} ${(niv-monte*(1-d*d)+(i%2?-6:5)).toFixed(1)} `})}L${cx+w} ${fondo}Z" fill="${col}" stroke="${col}" stroke-width="12" stroke-linejoin="round"/>${hieloPicado(cx-w,cx+w,niv+4-monte*.5,fondo,110,o)}`;
// Pegotes que caen al verter, en lugar de un chorro
const pegotes=(x,y0,y1,s)=>rep(7,i=>{const v=(s*.9+i/7)%1,y=mez(y0,y1,v*v*.6+v*.4),e=15+i%3*4;return `<path transform="translate(${x+(i%2?5:-5)} ${y.toFixed(1)}) rotate(${i*50+v*60})" d="M${-e} -4 Q${-e*.8} ${-e} -2 ${-e} L${e*.7} ${-e*.8} Q${e*1.1} 0 ${e*.7} ${e*.7} L-3 ${e} Q${-e} ${e*.8} ${-e} -4Z" fill="rgb(${CAPU})" stroke="${BORDE}" stroke-width="2.5" stroke-linejoin="round"/>`})+hieloPicado(x-16,x+16,y0,y1,26);
// Montoncito que asoma por encima de la copa
const cima=(cx,k)=>k<=0?'':`<g transform="translate(${cx} 148) scale(${mez(.8,1,k)} ${k})"><path d="M-70 0 Q-82 -20 -58 -28 Q-58 -46 -34 -46 Q-24 -64 0 -58 Q20 -70 34 -50 Q56 -50 56 -30 Q80 -22 70 0 Q0 12 -70 0Z" fill="rgb(${CAPU})" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${rep(24,i=>{const x=((i*.618)%1-.5)*112,y=-6-((i*.37)%1)*(44-Math.abs(x)*.42),e=4.5+i%3*1.6;return `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${i*47%90})" d="M${-e} ${-e*.7} L${e*.6} ${-e} L${e} ${e*.6} L${-e*.5} ${e}Z" fill="${i%3?'#FFF8EC':'#C99B68'}" stroke="${BORDE}" stroke-width="1.4"/>`})}</g>`;

/* ================= Copa de balón ================= */
// Centro del cáliz en y=250: borde en 145 y fondo en 350. El pie llega a la mesa
const CALIZ='M-74 -105 C-122 -30 -112 82 0 100 C112 82 122 -30 74 -105Z';
// Medio ancho del cáliz a la altura y: se busca en su curva
const ancho=y=>{let a=0,b=1;const c=(u,p)=>(1-u)**3*p[0]+3*(1-u)**2*u*p[1]+3*(1-u)*u*u*p[2]+u**3*p[3];for(let i=0;i<16;i++){const m=(a+b)/2;c(m,[-105,-30,82,100])<y-250?a=m:b=m}return c(a,[74,122,112,0])};
const pie=cx=>`<path d="M${cx-9} 346 H${cx+9} L${cx+7} 428 Q${cx+50} 434 ${cx+62} 446 H${cx-62} Q${cx-50} 434 ${cx-7} 428Z" fill="#E8F4F9" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`;
const espiral=(cx,k,o=1)=>{const n=Math.round(k*90);return n<1?'':`<path d="${rep(n+1,i=>{const q=i/90,y=162+q*160;return `${i?'L':'M'}${(cx+Math.sin(q*24)*(ancho(y)-8)).toFixed(1)} ${y.toFixed(1)}`})}" fill="none" stroke="${CHOCO}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`};
const LLENA=152;
const copa=(cx,{ch=1,nivel=null,extra=''}={})=>pie(cx)+rec(CALIZ,cx,250,0,1,null,'',(nivel==null?'':masa(cx,116,nivel,352,14))+espiral(cx,ch,nivel==null?1:.8)+extra,'cb')+`<path d="M${cx-84} 200 Q${cx-98} 250 ${cx-76} 294" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>`;
const MOTAS=[...Array(46)].map((_,i)=>{const x=((i*.618)%1-.5)*108;return [x,100+x*x*.008+((i*.37)%1)*20]});
const cacao=(cx,k)=>MOTAS.slice(0,Math.round(k*46)).map(([x,y],i)=>`<circle cx="${cx+x}" cy="${y}" r="${3+i%3}" fill="${CACAO}"/>`).join('');

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const cucharada=`<path d="M22 -4 L58 -30" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M22 -4 L58 -30" stroke="${ACERO}" stroke-width="5" stroke-linecap="round"/><path d="M-44 6 Q-28 -30 2 -26 Q26 -24 30 -4Z" fill="#fff" ${st}/><path d="M-50 4 Q-10 -6 32 -6 Q30 28 -8 30 Q-42 30 -50 4Z" fill="${ACERO}" ${st}/>`;
const IC={
 hielo:HIELOS,
 azucar:`<path d="M-36 -30 H36 V46 Q36 56 26 56 H-26 Q-36 56 -36 46Z" fill="#fff" ${st}/><path d="M-40 -46 H40 V-30 H-40Z" fill="#B9B1A8" ${st}/><path d="M-36 -8 H36 V26 H-36Z" fill="${K}"/><text y="16" font-size="20" text-anchor="middle" fill="#fff">azúcar</text>`,
 sirope:botella('sirope',SIROPE),
 cafe:`<path d="M-40 -14 H30 V8 Q30 42 -5 42 Q-40 42 -40 8Z" fill="#fff" ${st}/><path d="M30 -6 Q54 -8 50 12 Q46 26 27 24" fill="none" ${st} stroke-width="9"/><ellipse cx="-5" cy="-14" rx="35" ry="10" fill="rgb(${CAFE})" ${st}/><path d="M-52 50 H42" ${st} stroke-width="8"/><path d="M-16 -32 q-7 -8 0 -15 t0 -13 M6 -32 q-7 -8 0 -15 t0 -13" fill="none" stroke="#A3956A" stroke-width="5" stroke-linecap="round"/>`,
 leche:BRIK_LECHE,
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

/* ================= Los 2 pasos ================= */
const HIELO=[[-33,293],[0,295],[33,292],[-34,259],[1,261],[34,258],[-14,227]];
// Todo dentro de la jarra, sin moverla de la base, y a batir
function batir(t,s){
  const x=190,nh=lin(t,.02,.16)*7,az=lin(t,.19,.31)*3,si=lin(t,.35,.4),ca=lin(t,.45,.51),le=lin(t,.57,.67),baja=1-tramo(t,.72,.78),on=t>.8&&t<.945,m=tramo(t,.81,.92),vib=on?Math.sin(s*50)*1.5:0;
  const liq=si*10+ca*18+le*80,niv=liq<=0?null:mez(312-liq,182,m),mezcla=(a,b,k)=>a.map((v,i)=>mez(v,b[i],k)),base=mezcla(mezcla(SIROPE,CAFE,ca),[196,152,112],Math.sqrt(le));
  // Hielos: caen uno a uno y se van picando al batir
  const hielos=HIELO.map(([dx,y],i)=>{const v=Math.min(1,Math.max(0,nh-i)),e=(1-lin(m,.1+i*.05,.55+i*.06))*.66,q=on?s*10+i*.9:0;return v<=0||e<=.02?null:[on?x+Math.cos(q)*34:x+dx,on?262+Math.sin(q*1.3)*30:mez(40,y,v*v),on?q*50:(1-v)*90+(i%3-1)*6,e]});
  const dib=f=>hielos.filter(h=>h&&f(h)).map(h=>cubo(...h)).join('');
  const n=Math.min(2,Math.floor(az)),va=az-n,echa=az>0&&az<3,monton=az*(1-le)*(1-m);
  const azucar=monton>0?`<path d="M${x-22-monton*7} ${214+4} Q${x-8} ${214-monton*9} ${x+2} ${212-monton*9} Q${x+16} ${214-monton*8} ${x+26+monton*7} 220 Q${x} 226 ${x-22-monton*7} 218Z" fill="#fff" stroke="#cbb89f" stroke-width="3"/>`:'';
  const grano=echa&&va>.35?rep(18,p=>{const q=(s*2.2+p*.137)%1;return `<circle cx="${x+((p*37)%26)-13}" cy="${mez(98,206,q)}" r="3" fill="#fff" stroke="#cbb89f" stroke-width="1.2"/>`}):'';
  const oc=tramo(t,.17,.195)*(1-tramo(t,.31,.335));
  // Vasito medidor: primero el sirope y después el café
  const vasito=(k,ap,fin,medio,col,id)=>{const o=tramo(t,ap,ap+.02)*(1-tramo(t,fin,fin+.025));if(o<=0)return '';const giro=k<1?tramo(t,ap+.01,ap+.04)*(medio>20?30:38)+k*60:99,[,j,X]=verter(MEDIDOR,[-32,-40],1.1,x,66,giro,`rgb(${col})`,`rgb(${col})`,206,medio,id,11);return `<g opacity="${o}">${j}<g transform="translate(${X} 66) scale(.733) translate(${-X} -66)">${marcasVasito(X,66,giro)}</g></g>`};
  // El brik de leche se inclina con el pico siempre encima de la jarra
  const gb=-114*tramo(t,.54,.57),rb=gb*Math.PI/180,ob=tramo(t,.525,.545)*(1-tramo(t,.68,.705));
  const antes=1-tramo(t,.7,.735),luego=tramo(t,.735,.78),fila=(i,d,c,de)=>{const o=mez(.3,1,tramo(t,de,de+.03))*antes;return ic(d,440,62+i*82,.58,0,o)+txt(490,75+i*82,c,36,'start',K,o)};
  return `${licuadora(x,baja*330,niv,color(base,CAPU,m),(m>0?masa(x,64,niv+6,316,on?0:12,color(base,CAPU,m),tramo(m,.25,.8)):'')+dib(h=>h[1]>150)+azucar+(m<.9?ola(x,niv,s,on):''),'c1',vib,t>.7,4)}${dib(h=>h[1]<=150)}${grano}
  ${oc>0?`<g opacity="${oc}" transform="translate(${x+40} 74) rotate(${echa?-tramo(va,.1,.4)*38*(1-tramo(va,.85,1)):0})">${cucharada}</g>`:''}${vasito(si,.32,.41,13,SIROPE,'m1')}${vasito(ca,.42,.52,31,CAFE,'m2')}
  ${le>0&&le<1?`<path d="M${x} 84 V${Math.max(200,niv+6)}" stroke="#FFFDF7" stroke-width="15" stroke-linecap="round"/>`:''}${ob>0?`<g opacity="${ob}" transform="translate(${x-58*Math.sin(rb)} ${76+58*Math.cos(rb)}) rotate(${gb})">${BRIK_LECHE}</g>`:''}
  ${antes>0?fila(0,'hielo','7 hielos',0)+fila(1,'azucar','3 cucharadas',.17)+fila(2,'sirope','20 ml',.32)+fila(3,'cafe','30 ml',.42)+fila(4,'leche','250 ml',.525):''}
  ${luego>0?`<g opacity="${luego}"><rect x="482" y="92" width="196" height="170" rx="20" fill="#1F4FA3" stroke="${K}" stroke-width="9"/>${txt(580,226,'4',140,'middle','#fff')}${txt(580,332,'Potencia 4',50,'middle')}</g>`:''}${sello(580,396,lin(t,.95,.985))}`;
}
// Primera mitad de servir: se pinta la copa de balón y se llena
function copaLlena(t,s){
  const cx=310,p=lin(t,.05,.4),an=p>0&&p<1,yb=162+p*160,px=cx+Math.sin(p*24)*48,o=tramo(t,.01,.05)*(1-tramo(t,.41,.45));
  const k=lin(t,.55,.87),niv=k>0?mez(346,LLENA,Math.sqrt(k)*.35+k*.65):null,Y=76-34*tramo(k,.5,1),oj=tramo(t,.45,.49)*(1-tramo(t,.86,.9)),giro=t<.875?22+tramo(t,.48,.55)*12+k*61:99;
  const letra=tramo(t,.5,.56)*(1-tramo(t,.93,1));
  // Jarra inclinada con la boca siempre encima de la copa
  const r=giro*Math.PI/180,lx=-62*.82,ly=-88*.82,X=cx-lx*Math.cos(r)-ly*Math.sin(r)+4,boca=Y-lx*Math.sin(r)+ly*Math.cos(r),dentro=k<1?masa(X,130,Math.max(Y-34,boca-8),Y+140,0):'';
  const jarra=rec(JARRA,X,Y,giro,.82,null,'',dentro,'j4');
  return `${an?`<path d="M${px} 116 Q${px} ${mez(130,yb,.5)} ${cx+Math.sin(p*24)*(ancho(yb)-8)} ${yb}" fill="none" stroke="${CHOCO}" stroke-width="8" stroke-linecap="round"/>`:''}${copa(cx,{ch:p,nivel:niv})}${k>.02&&k<1?pegotes(cx,boca+4,Math.max(boca+20,Math.min(330,niv-6)),s):''}${cima(cx,tramo(t,.84,.9))}
  ${o>0?`<g opacity="${o}" transform="translate(${px+47} 83) rotate(-125) scale(.95)">${BOTE_CHOCOLATE}</g>`:''}${oj>0?`<g opacity="${oj}">${jarra}${marcas(X,Y,.82,giro)}</g>`:''}${txt(604,216,'Granizado',50,'middle',K,letra)}${txt(604,274,'espeso',50,'middle',K,letra)}`;
}
// Segunda mitad de servir: cacao por encima y pajita
function acabar(t,s){
  const cx=310,c=lin(t,.1,.42),cae=c>0&&c<1,o=tramo(t,.02,.08)*(1-tramo(t,.44,.5)),mu=cae?Math.sin(s*16)*9:0,b=tramo(t,.52,.76),dy=mez(-420,0,b),pa=tramo(t,0,.08)*mez(.3,1,tramo(t,.5,.56)),P=`M${cx+52} ${10+dy} L${cx-10} ${322+dy}`;
  const linea=(w,col,op=1)=>`<path d="${P}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  return `${copa(cx,{nivel:LLENA,extra:b>0?linea(18,K,.2):''})}${cima(cx,1)}${cacao(cx,c)}${b>0?`<clipPath id="fc"><rect y="-500" width="800" height="612"/></clipPath><g clip-path="url(#fc)">${linea(18,K)}${linea(4,'#777')}</g>`:''}
  ${cae?rep(26,p=>{const q=(s*1.4+p*.137)%1;return `<circle cx="${cx+mu*.6+((p*37)%110)-55}" cy="${mez(72,112,q)}" r="${2.4+p%3}" fill="${CACAO}"/>`}):''}${o>0?`<g opacity="${o}" transform="translate(${cx+46+mu} 46) rotate(-110) scale(.85)">${BOTE_CACAO}</g>`:''}
  ${ic('cacao',540,150,1,0,tramo(t,0,.08))}${txt(596,164,'Cacao',42,'start',K,tramo(t,0,.08))}${ic('pajita',540,284,1,0,pa)}${txt(596,298,'Pajita',42,'start',K,pa)}${sello(610,388,lin(t,.8,.88))}`;
}

const servir=(t,s)=>t<.6?copaLlena(t/.6,s):acabar((t-.6)/.4,s);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:13,quieto:.635,a:'En la jarra de la Blendtec caen 7 hielos, 3 cucharadas de azúcar, 20 mililitros de sirope, 30 mililitros de café y 250 mililitros de leche. Baja la cúpula y bate a potencia 4 hasta que queda un granizado.'},
 servir:{f:servir,seg:11,quieto:.97,a:'Se pinta una copa de balón con sirope y se llena con un granizado espeso, que hace un montoncito por encima. Después cae el cacao y entra una pajita.'}
};
