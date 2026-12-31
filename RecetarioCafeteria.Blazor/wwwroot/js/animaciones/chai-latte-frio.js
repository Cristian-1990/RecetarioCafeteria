import { lin, tramo, mez, color } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { escena, lista, letrero, BRIK_LECHE, botella, boteEspecia, CUCHARA, PAJITA } from './bebida-pintada.js';
import { masa, hielos, montonAzucar, granosAzucar, cucharada, verterGranizado } from './granizado.js';
import { copa, LLENA, acabarCopa, ICONO_COPA } from './copa.js';
import { licuadora, ola, ICONO_JARRA, iconoBlendtec, echar, cartel } from './blendtec.js';

const SIROPE=[176,98,40], LECHE=[240,217,184], CHAI=[228,194,150], CANELA='#9A4F22';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 hielo:A.hielo,
 azucar:A.azucar,
 sirope:A.siropeChai,
 leche:A.leche,
 canela:A.canela,
 jarra:ICONO_JARRA,
 batidora:iconoBlendtec(4),
 cuchara:CUCHARA,
 copa:ICONO_COPA,
 pajita:PAJITA
};

/* ================= Los 2 pasos ================= */
const HIELO=[[-33,293],[0,295],[33,292],[-34,259],[1,261],[34,258],[-35,226],[0,228],[35,225]];
// Todo dentro de la jarra, sin moverla de la base, y a batir
function batir(t,s){
  const x=190,nh=lin(t,.02,.2)*9,az=lin(t,.24,.34)*2,si=lin(t,.41,.47),le=lin(t,.535,.64),baja=1-tramo(t,.69,.75),on=t>.77&&t<.93,m=tramo(t,.78,.9),vib=on?Math.sin(s*50)*1.5:0;
  const liq=si*9+le*85,niv=liq<=0?null:mez(312-liq,178,m),base=SIROPE.map((v,i)=>mez(v,LECHE[i],Math.sqrt(le))),col=color(base,CHAI,m),dib=hielos(x,HIELO,nh,m,on,s);
  const hasta=le>0?Math.max(200,niv+6):208;
  const antes=1-tramo(t,.665,.7),luego=tramo(t,.7,.745);
  return escena(`${licuadora(x,baja*330,niv,col,(m>0?masa(x,64,niv+6,316,on?0:12,col,tramo(m,.25,.8)):'')+dib(h=>h[1]>150)+montonAzucar(x,208,az*1.4*(1-le)*(1-m))+(m<.9?ola(x,niv,s,on):''),'c3',vib,t>.67,4)}${dib(h=>h[1]<=150)}${granosAzucar(x,196,az,2,s)}
  ${cucharada(x,az,2,tramo(t,.215,.24)*(1-tramo(t,.34,.365)))}${echar(x,t,botella(SIROPE),.37,.475,si,hasta,`rgb(${SIROPE})`,9)}${echar(x,t,BRIK_LECHE,.495,.65,le,hasta,'#FFFDF7',15)}`,
  `${antes>0?`<g opacity="${antes}">${lista(t,IC,[['hielo','9 hielos'],['azucar','2 cdas.',.215],['sirope','Chai',.37],['leche','250 ml',.495]])}</g>`:''}${cartel('4',luego)}`,lin(t,.945,.98));
}
// Primera mitad de servir: el granizado llena la copa al ras
const COL=`rgb(${CHAI})`;
function llenar(t,s){
  const cx=310,k=lin(t,.18,.84),niv=k>0?mez(346,LLENA,Math.sqrt(k)*.35+k*.65):null,Y=76-34*tramo(k,.5,1),o=tramo(t,0,.07)*(1-tramo(t,.85,.93)),giro=t<.85?22+tramo(t,.04,.18)*12+k*61:99;
  const [jarra,trozos]=verterGranizado(cx,Y,giro,k,s,Math.min(330,(niv??330)-6),'j6',COL),letra=tramo(t,.1,.2)*(1-tramo(t,.9,1));
  return escena(`${copa(cx,{nivel:niv,col:COL})}${trozos}${o>0?`<g opacity="${o}">${jarra}</g>`:''}`,letrero(664,250,'Granizado',letra)+letrero(664,322,'espeso',letra));
}
const servir=(t,s)=>t<.5?llenar(t/.5,s):acabarCopa((t-.5)/.5,s,{col:COL},IC,'canela','Canela',boteEspecia(CANELA),CANELA);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:12,quieto:.6,a:'En la jarra de la Blendtec caen 9 hielos, 2 cucharadas de azúcar blanco, saborizante de chai y 250 mililitros de leche. Baja la cúpula y bate a potencia 4 hasta que queda un granizado.'},
 servir:{f:servir,seg:10,quieto:.97,a:'El granizado llena una copa de balón al ras del borde. Después cae canela y entra una pajita.'}
};
