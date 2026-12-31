import { lin, tramo, mez, color } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G } from './tostada-pintada.js';
import { raya, forma, sombra, chorro, suelto, escena, lista, verter, vasoXL, vasoFrio, tubo, BRIK_LECHE, MEDIDOR, marcasVasito, vasitoMedidor, CUCHARA, VASO_FRIO, PAJITA } from './bebida-pintada.js';
import { CAFE, masa, hielos, montonAzucar, granosAzucar, cucharada, verterGranizado } from './granizado.js';
import { licuadora, ola, ICONO_JARRA, iconoBlendtec, cartel } from './blendtec.js';

const LATTE=[196,148,104], FRAPPE=[222,188,146], MORENO='#B9783F', BORDE_MORENO='#7A4A22';
// Vaso donde se juntan el café y la leche
const MEZCLA='M-46 -62 H46 L38 62 H-38Z';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 cafe:A.dobleEspresso,
 leche:A.leche,
 hielo:A.hielo,
 azucar:A.azucarMoreno,
 jarra:ICONO_JARRA,
 batidora:iconoBlendtec(4),
 mezcla:suelto(`${forma('M-40 -48H40L33 54H-33Z','#EEF8FC',3)}<path d="M-37 -6H37L31.500 52H-31.500Z" fill="rgb(${LATTE})"/><path d="M-37 -6H37V2H-36Z" fill="#E9CBA4"/>${forma('M-40 -48H40L33 54H-33Z',G('volumen'),3)}${raya('M-31 -38L-26 34','#fff',5,.8)}`),
 medidor:vasitoMedidor(CAFE),
 cuchara:CUCHARA,
 vaso:VASO_FRIO,
 pajita:PAJITA
};

/* ================= Los 2 pasos ================= */
const HIELO=[[-32,293],[2,295],[34,291],[-16,260],[19,258]];
// Café y leche en un vaso, hielo y azúcar en la jarra, se junta todo y a batir
function batir(t,s){
  const x=190,xv=430,ca=lin(t,.055,.125),le=lin(t,.2,.27),nh=lin(t,.32,.42)*5,az=lin(t,.46,.58)*3,ve=lin(t,.67,.74),baja=1-tramo(t,.77,.83),on=t>.84&&t<.95,m=tramo(t,.85,.935),vib=on?Math.sin(s*50)*1.5:0;
  const niv=ve>0?mez(mez(312,226,ve),196,m):null,dib=hielos(x,HIELO,nh,m,on,s);
  // El vaso se llena en la mesa y después se levanta y se vuelca en la jarra
  const sube=tramo(t,.6,.65),ov=1-tramo(t,.745,.77),giro=ve<1?tramo(t,.645,.675)*42+ve*50:99,medio=mez(mez(-72,-46,ca),18,le),mezclado=color(CAFE,LATTE,Math.sqrt(le));
  const [,vaso]=verter(MEZCLA,[-46,-62],1.15,mez(xv-57,x,sube),mez(371,84,sube),giro,mezclado,mezclado,Math.min(296,(niv??296)+6),medio,'m4',16);
  const nivVaso=371-medio;
  // Vasito medidor con el doble espresso
  const oc=tramo(t,.005,.025)*(1-tramo(t,.135,.16)),gc=ca<1?tramo(t,.03,.055)*30+ca*60:99,[,cafe,X]=verter(MEDIDOR,[-32,-40],1.1,xv,186,gc,`rgb(${CAFE})`,`rgb(${CAFE})`,Math.min(436,nivVaso+6),31,'m5',11);
  // El brik se inclina con el pico siempre encima del vaso
  const gb=-114*tramo(t,.165,.195),r=gb*Math.PI/180,ob=tramo(t,.145,.17)*(1-tramo(t,.28,.305));
  const f1=1-tramo(t,.285,.31),f2=tramo(t,.305,.33)*(1-tramo(t,.6,.63)),luego=tramo(t,.78,.83),apoyo=ov*(1-sube);
  return escena(`${licuadora(x,baja*330,niv,color(LATTE,FRAPPE,m),(m>0?masa(x,64,niv+6,316,on?0:12,color(LATTE,FRAPPE,m),tramo(m,.25,.8)):'')+dib(h=>h[1]>150)+montonAzucar(x,246,az*(1-ve)*(1-m),MORENO,BORDE_MORENO)+(m<.9&&on?ola(x,niv,s,on):''),'c2',vib,t>.75,4)}${dib(h=>h[1]<=150)}${granosAzucar(x,234,az,3,s,MORENO,BORDE_MORENO)}${cucharada(x,az,3,tramo(t,.435,.46)*(1-tramo(t,.58,.605)),MORENO)}
  ${le>0&&le<1?chorro(`M${xv} 200 V${nivVaso+4}`,'#FFFDF7',15):''}${ov>0?`${apoyo>0?`<g opacity="${apoyo}">${sombra(xv,445,62)}</g>`:''}<g opacity="${ov}">${vaso}</g>`:''}
  ${oc>0?`<g opacity="${oc}">${cafe}<g transform="translate(${X} 186) scale(.733) translate(${-X} -186)">${marcasVasito(X,186,gc)}</g></g>`:''}${ob>0?`<g opacity="${ob}" transform="translate(${xv-58*Math.sin(r)} ${192+58*Math.cos(r)}) rotate(${gb})">${BRIK_LECHE}</g>`:''}`,
  `${f1>0?`<g opacity="${f1}">${lista(t,IC,[['cafe','30 ml'],['leche','80 ml',.145]])}</g>`:''}${f2>0?`<g opacity="${f2}">${lista(t,IC,[['hielo','5 hielos'],['azucar','3 cdas.',.435]])}</g>`:''}${cartel('4',luego)}`,lin(t,.955,.99));
}
const NIVEL=172;
// Vaso grande y frío, el frappe y la pajita. Nada más
function servir(t,s){
  const cx=310,col=`rgb(${FRAPPE})`,k=lin(t,.12,.52),niv=k>0?mez(444,NIVEL,k):null,o=tramo(t,0,.04)*(1-tramo(t,.53,.58)),giro=t<.525?22+tramo(t,.03,.12)*12+k*61:99;
  const [jarra,trozos]=verterGranizado(cx,mez(78,52,tramo(k,.5,1)),giro,k,s,Math.min(420,(niv??420)-6),'j5',col);
  const b=tramo(t,.6,.82),dy=mez(-450,0,b),P=`M${cx+44} ${34+dy} L${cx-18} ${420+dy}`;
  return escena(`${vasoXL(cx,null,'',(niv==null?'':masa(cx,84,niv,452,12,col))+(b>0?raya(P,D,20,.2):''),'v4')}${trozos}
  ${b>0?`<clipPath id="fq"><rect y="-500" width="800" height="${NIVEL+492}"/></clipPath><g clip-path="url(#fq)">${tubo(P)}</g>`:''}${o>0?`<g opacity="${o}">${jarra}</g>`:''}`,vasoFrio(664,190),lin(t,.86,.94));
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:13,quieto:.56,a:'En un vaso se juntan 30 mililitros de doble espresso y 80 mililitros de leche. En la jarra de la Blendtec caen 5 hielos y 3 cucharadas de azúcar moreno. Se echa el café con leche, baja la cúpula y bate a potencia 4.'},
 servir:{f:servir,seg:8,quieto:.97,a:'El frappe, espeso, llena un vaso grande y frío, y después entra una pajita.'}
};
