import { lin, tramo, mez, color, rep, K, st, pieza, txt, sello, rec, verter, HIELOS, BRIK_LECHE, CHOCO, CACAO, MEDIDOR, marcasVasito, BOTE_CHOCOLATE, BOTE_CACAO, vasitoMedidor, CUCHARA, PAJITA } from './comun.js';
import { reloj } from './reposteria.js';
import { CAFE, CAPU, masa, hielos, montonAzucar, granosAzucar, cucharada, verterGranizado, TAZA_CAFE, boteAzucar } from './granizado.js';
import { licuadora, ola, ICONO_JARRA, iconoBlendtec } from './blendtec.js';

const SIROPE=[90,46,24];

/* ================= Copa de balón ================= */
// Centro del cáliz en y=250: borde en 145 y fondo en 350. El pie llega a la mesa
const CALIZ='M-74 -105 C-122 -30 -112 82 0 100 C112 82 122 -30 74 -105Z';
// Medio ancho del cáliz a la altura y: se busca en su curva
const ancho=y=>{let a=0,b=1;const c=(u,p)=>(1-u)**3*p[0]+3*(1-u)**2*u*p[1]+3*(1-u)*u*u*p[2]+u**3*p[3];for(let i=0;i<16;i++){const m=(a+b)/2;c(m,[-105,-30,82,100])<y-250?a=m:b=m}return c(a,[74,122,112,0])};
const pie=cx=>`<path d="M${cx-9} 346 H${cx+9} L${cx+7} 428 Q${cx+50} 434 ${cx+62} 446 H${cx-62} Q${cx-50} 434 ${cx-7} 428Z" fill="#E8F4F9" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`;
const espiral=(cx,k,o=1)=>{const n=Math.round(k*90);return n<1?'':`<path d="${rep(n+1,i=>{const q=i/90,y=162+q*160;return `${i?'L':'M'}${(cx+Math.sin(q*24)*(ancho(y)-8)).toFixed(1)} ${y.toFixed(1)}`})}" fill="none" stroke="${CHOCO}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`};
// Lleno al ras: el borde de la copa recorta el granizado
const LLENA=152;
const copa=(cx,{ch=1,nivel=null,extra=''}={})=>pie(cx)+rec(CALIZ,cx,250,0,1,null,'',(nivel==null?'':masa(cx,116,nivel,352,14))+espiral(cx,ch,nivel==null?1:.8)+extra,'cb')+`<path d="M${cx-84} 200 Q${cx-98} 250 ${cx-76} 294" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>`;
const MOTAS=[...Array(46)].map((_,i)=>{return [((i*.618)%1-.5)*136,151+((i*.37)%1)*15]});
const cacao=(cx,k)=>MOTAS.slice(0,Math.round(k*46)).map(([x,y],i)=>`<circle cx="${cx+x}" cy="${y}" r="${3+i%3}" fill="${CACAO}"/>`).join('');

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 hielo:HIELOS,
 azucar:boteAzucar('#fff'),
 cafe:TAZA_CAFE,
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
  const dib=hielos(x,HIELO,nh,m,on,s);
  const oc=tramo(t,.17,.195)*(1-tramo(t,.31,.335));
  // Vasito medidor: primero el sirope y después el café
  const vasito=(k,ap,fin,medio,col,id)=>{const o=tramo(t,ap,ap+.02)*(1-tramo(t,fin,fin+.025));if(o<=0)return '';const giro=k<1?tramo(t,ap+.01,ap+.04)*(medio>20?30:38)+k*60:99,[,j,X]=verter(MEDIDOR,[-32,-40],1.1,x,66,giro,`rgb(${col})`,`rgb(${col})`,206,medio,id,11);return `<g opacity="${o}">${j}<g transform="translate(${X} 66) scale(.733) translate(${-X} -66)">${marcasVasito(X,66,giro)}</g></g>`};
  // El brik de leche se inclina con el pico siempre encima de la jarra
  const gb=-114*tramo(t,.54,.57),rb=gb*Math.PI/180,ob=tramo(t,.525,.545)*(1-tramo(t,.68,.705));
  const antes=1-tramo(t,.7,.735),luego=tramo(t,.735,.78),k=lin(t,.8,.945),fila=(i,d,c,de)=>{const o=mez(.3,1,tramo(t,de,de+.03))*antes;return ic(d,440,62+i*82,.58,0,o)+txt(490,75+i*82,c,36,'start',K,o)};
  return `${licuadora(x,baja*330,niv,color(base,CAPU,m),(m>0?masa(x,64,niv+6,316,on?0:12,color(base,CAPU,m),tramo(m,.25,.8)):'')+dib(h=>h[1]>150)+montonAzucar(x,218,az*(1-le)*(1-m))+(m<.9?ola(x,niv,s,on):''),'c1',vib,t>.7,4)}${dib(h=>h[1]<=150)}${granosAzucar(x,206,az,3,s)}
  ${cucharada(x,az,3,oc)}${vasito(si,.32,.41,13,SIROPE,'m1')}${vasito(ca,.42,.52,31,CAFE,'m2')}
  ${le>0&&le<1?`<path d="M${x} 84 V${Math.max(200,niv+6)}" stroke="#FFFDF7" stroke-width="15" stroke-linecap="round"/>`:''}${ob>0?`<g opacity="${ob}" transform="translate(${x-58*Math.sin(rb)} ${76+58*Math.cos(rb)}) rotate(${gb})">${BRIK_LECHE}</g>`:''}
  ${antes>0?fila(0,'hielo','7 hielos',0)+fila(1,'azucar','3 cucharadas',.17)+fila(2,'chocolate','20 ml',.32)+fila(3,'cafe','30 ml',.42)+fila(4,'leche','250 ml',.525):''}
  ${luego>0?reloj(600,196,k,Math.round(45*k),'seg',luego)+txt(600,384,'Potencia 4',48,'middle',K,luego):''}${sello(716,104,lin(t,.95,.985))}`;
}
// Primera mitad de servir: se pinta la copa de balón y se llena
function copaLlena(t,s){
  const cx=310,p=lin(t,.05,.4),an=p>0&&p<1,yb=162+p*160,px=cx+Math.sin(p*24)*48,o=tramo(t,.01,.05)*(1-tramo(t,.41,.45));
  const k=lin(t,.55,.87),niv=k>0?mez(346,LLENA,Math.sqrt(k)*.35+k*.65):null,Y=76-34*tramo(k,.5,1),oj=tramo(t,.45,.49)*(1-tramo(t,.86,.9)),giro=t<.875?22+tramo(t,.48,.55)*12+k*61:99;
  const letra=tramo(t,.5,.56)*(1-tramo(t,.93,1));
  const [jarra,trozos]=verterGranizado(cx,Y,giro,k,s,Math.min(330,niv-6),'j4');
  return `${an?`<path d="M${px} 116 Q${px} ${mez(130,yb,.5)} ${cx+Math.sin(p*24)*(ancho(yb)-8)} ${yb}" fill="none" stroke="${CHOCO}" stroke-width="8" stroke-linecap="round"/>`:''}${copa(cx,{ch:p,nivel:niv})}${trozos}
  ${o>0?`<g opacity="${o}" transform="translate(${px+47} 83) rotate(-125) scale(.95)">${BOTE_CHOCOLATE}</g>`:''}${oj>0?`<g opacity="${oj}">${jarra}</g>`:''}${txt(604,216,'Granizado',50,'middle',K,letra)}${txt(604,274,'espeso',50,'middle',K,letra)}`;
}
// Segunda mitad de servir: cacao por encima y pajita
function acabar(t,s){
  const cx=310,c=lin(t,.1,.42),cae=c>0&&c<1,o=tramo(t,.02,.08)*(1-tramo(t,.44,.5)),mu=cae?Math.sin(s*16)*9:0,b=tramo(t,.52,.76),dy=mez(-420,0,b),pa=tramo(t,0,.08)*mez(.3,1,tramo(t,.5,.56)),P=`M${cx+52} ${10+dy} L${cx-10} ${322+dy}`;
  const linea=(w,col,op=1)=>`<path d="${P}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  return `${copa(cx,{nivel:LLENA,extra:b>0?linea(18,K,.2):''})}${cacao(cx,c)}${b>0?`<clipPath id="fc"><rect y="-500" width="800" height="650"/></clipPath><g clip-path="url(#fc)">${linea(18,K)}${linea(4,'#777')}</g>`:''}
  ${cae?rep(26,p=>{const q=(s*1.4+p*.137)%1;return `<circle cx="${cx+mu*.6+((p*37)%110)-55}" cy="${mez(92,152,q)}" r="${2.4+p%3}" fill="${CACAO}"/>`}):''}${o>0?`<g opacity="${o}" transform="translate(${cx+48+mu} 64) rotate(-110) scale(.95)">${BOTE_CACAO}</g>`:''}
  ${ic('cacao',540,150,1,0,tramo(t,0,.08))}${txt(596,164,'Cacao',42,'start',K,tramo(t,0,.08))}${ic('pajita',540,284,1,0,pa)}${txt(596,298,'Pajita',42,'start',K,pa)}${sello(610,388,lin(t,.8,.88))}`;
}

const servir=(t,s)=>t<.6?copaLlena(t/.6,s):acabar((t-.6)/.4,s);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:13,quieto:.635,a:'En la jarra de la Blendtec caen 7 hielos, 3 cucharadas de azúcar, 20 mililitros de sirope de chocolate, 30 mililitros de café y 250 mililitros de leche. Baja la cúpula y bate a potencia 4 mientras el reloj llega a 45 segundos, hasta que queda un granizado.'},
 servir:{f:servir,seg:11,quieto:.97,a:'Se pinta una copa de balón con sirope de chocolate y se llena con un granizado espeso, al ras del borde. Después cae el cacao y entra una pajita.'}
};
