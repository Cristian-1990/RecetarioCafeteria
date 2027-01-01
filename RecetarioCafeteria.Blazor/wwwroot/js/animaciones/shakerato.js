import { lin, tramo, mez, color, rep } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G } from './tostada-pintada.js';
import { raya, forma, sombra, suelto, escena, lista, letrero, rec, brillo, tubo, CACAO, boteEspecia, vasitoMedidor, CUCHARA, PAJITA } from './bebida-pintada.js';
import { masa, hielos, montonAzucar, granosAzucar, cucharada, verterGranizado } from './granizado.js';
import { licuadora, ola, ICONO_JARRA, iconoBlendtec, vasito } from './blendtec.js';

// El café más oscuro de la carta: aquí no hay leche
const CAFE=[74,42,24], GRANIZADO=[98,60,36];
const COL=`rgb(${GRANIZADO})`;
// Vaso de whisky: ancho, bajo y con el culo grueso. Con el centro en y=354, borde en 262 y fondo en 446
const VASO='M-98 -92 H98 L88 92 H-88Z', FONDO=408, LLENO=276;
const culo=cx=>`<path d="M${cx-100} ${FONDO} H${cx+100} V450 H${cx-100}Z" fill="${G('tapa')}"/>${raya(`M${cx-100} ${FONDO}H${cx+100}`,D,3,.5)}${raya(`M${cx-66} 426H${cx-18}M${cx+4} 426H${cx+20}`,'#fff',7)}`;

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 hielo:A.hielo,
 azucar:A.azucar,
 cafe:A.dobleEspresso,
 cacao:A.cacao,
 jarra:ICONO_JARRA,
 batidora:iconoBlendtec(''),
 medidor:vasitoMedidor([152,104,70]),
 cuchara:CUCHARA,
 vaso:suelto(`${forma('M-50 -44H50L44 52H-44Z',G('tapa'),3)}${forma('M-46 30H46L44 52H-44Z','#B5D8E6',3)}${raya('M-40 -32L-36 16','#fff',5,.85)}<g transform="translate(2 -6)">${raya('M0 -26V26M-22 -13L22 13M-22 13L22 -13','#2F86B0',6)}</g>`),
 pajita:PAJITA
};

/* ================= Los 2 pasos ================= */
const HIELO=[[-26,292],[10,295],[-8,258],[28,262]];
function batir(v,s){
  const t=Math.min(1,v*1.08);                                   // el final se queda un momento a la vista
  const x=190,nh=lin(t,.02,.16)*4,az=lin(t,.25,.38)*1.5,ca=lin(t,.49,.59),baja=1-tramo(t,.66,.72),on=t>.74&&t<.93,m=tramo(t,.75,.89),vib=on?Math.sin(s*50)*1.5:0;
  const niv=ca>0?mez(312-ca*26,222,m):null,dib=hielos(x,HIELO,nh,m,on,s),col=color(CAFE,GRANIZADO,m),antes=1-tramo(t,.64,.675),luego=tramo(t,.68,.73);
  return escena(`${licuadora(x,baja*330,niv,col,(m>0?masa(x,64,niv+6,316,on?0:12,col,tramo(m,.25,.8)):'')+dib(h=>h[1]>150)+montonAzucar(x,240,az*(1-ca)*(1-m))+(m<.9?ola(x,niv,s,on):''),'c6',vib,t>.63,'')}${dib(h=>h[1]<=150)}${az<1.5?granosAzucar(x,228,az,2,s):''}
  ${cucharada(x,az<1.5?az:2,2,tramo(t,.2,.225)*(1-tramo(t,.39,.415)))}${vasito(x,t,ca,.44,.6,31,CAFE,'m8',Math.max(236,(niv??300)))}`,
  `${antes>0?`<g opacity="${antes}">${lista(t,IC,[['hielo','4 hielos'],['azucar','1½ cdas.',.2],['cafe','30 ml',.44]])}</g>`:''}${letrero(640,240,'Hasta que quede',luego)}${letrero(640,312,'granizado',luego)}`,lin(t,.94,.98));
}
const MOTAS=[...Array(50)].map((_,i)=>[((i*.618)%1-.5)*176,267+((i*.37)%1)*16]);
// El granizado llena el vaso al ras, cae el cacao y entra la pajita
function servir(v,s){
  const t=Math.min(1,v*1.13);
  const cx=310,k=lin(t,.1,.44),niv=k>0?mez(402,LLENO,Math.sqrt(k)*.35+k*.65):null,o=tramo(t,0,.04)*(1-tramo(t,.45,.5)),giro=t<.45?22+tramo(t,.03,.1)*12+k*61:99;
  const [jarra,trozos]=verterGranizado(cx,mez(170,136,tramo(k,.5,1)),giro,k,s,(niv??396)-6,'j8',COL);
  const c=lin(t,.56,.72),cae=c>0&&c<1,oc=tramo(t,.51,.55)*(1-tramo(t,.73,.77)),mu=cae?Math.sin(s*16)*9:0,b=tramo(t,.77,.89),dy=mez(-420,0,b),P=`M${cx+74} ${120+dy} L${cx-22} ${392+dy}`;
  return escena(`${sombra(cx,447,112)}${rec(VASO,cx,354,0,1,null,'',(niv==null?'':masa(cx,112,niv,FONDO,8,COL))+(b>0?raya(P,'#1E0E06',18,.35):'')+culo(cx),'v9')}${brillo(`M${cx-80} 284L${cx-73} 388`)}${MOTAS.slice(0,Math.round(c*50)).map(([a,y],i)=>`<circle cx="${cx+a}" cy="${y}" r="${3+i%3}" fill="#B07A4E"/>`).join('')}
  ${b>0?`<clipPath id="fw"><rect y="-500" width="800" height="768"/></clipPath><g clip-path="url(#fw)">${tubo(P,18)}</g>`:''}${trozos}${o>0?`<g opacity="${o}">${jarra}</g>`:''}
  ${cae?rep(26,p=>{const q=(s*1.4+p*.137)%1;return `<circle cx="${cx+mu*.6+((p*37)%120)-60}" cy="${mez(196,266,q)}" r="${2.4+p%3}" fill="${CACAO}"/>`}):''}${oc>0?`<g opacity="${oc}" transform="translate(${cx+48+mu} 166) rotate(-110) scale(.95)">${boteEspecia(CACAO)}</g>`:''}`,
  lista(t,IC,[['vaso','Muy frío'],['cacao','Cacao',.51],['pajita','Pajita',.77]]),lin(t,.9,.95));
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:8,quieto:.55,a:'En la jarra de la Blendtec caen 4 hielos, una cucharada y media de azúcar blanco y un doble espresso de 30 mililitros. Baja la cúpula y bate hasta que queda un granizado oscuro.'},
 servir:{f:servir,seg:7,quieto:.98,a:'El granizado de café llena al ras un vaso de whisky muy frío, ancho y de culo grueso. Después cae cacao y entra una pajita.'}
};
