import { lin, tramo, mez, color, K, pieza, txt, sello, HIELOS, BRIK_LECHE, botella, boteEspecia, CUCHARA, PAJITA } from './comun.js';
import { masa, hielos, montonAzucar, granosAzucar, cucharada, verterGranizado, boteAzucar } from './granizado.js';
import { copa, LLENA, acabarCopa, ICONO_COPA } from './copa.js';
import { licuadora, ola, ICONO_JARRA, iconoBlendtec } from './blendtec.js';

const SIROPE=[176,98,40], LECHE=[240,217,184], CHAI=[228,194,150], CANELA='#9A4F22';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 hielo:HIELOS,
 azucar:boteAzucar('#fff'),
 sirope:botella('chai',SIROPE),
 leche:BRIK_LECHE,
 canela:boteEspecia('canela',CANELA),
 jarra:ICONO_JARRA,
 batidora:iconoBlendtec(4),
 cuchara:CUCHARA,
 copa:ICONO_COPA,
 pajita:PAJITA
};
const ic=pieza(IC);

/* ================= Los 2 pasos ================= */
const HIELO=[[-33,293],[0,295],[33,292],[-34,259],[1,261],[34,258],[-35,226],[0,228],[35,225]];
// Todo dentro de la jarra, sin moverla de la base, y a batir
function batir(t,s){
  const x=190,nh=lin(t,.02,.2)*9,az=lin(t,.24,.34)*2,si=lin(t,.41,.47),le=lin(t,.535,.64),baja=1-tramo(t,.69,.75),on=t>.77&&t<.93,m=tramo(t,.78,.9),vib=on?Math.sin(s*50)*1.5:0;
  const liq=si*9+le*85,niv=liq<=0?null:mez(312-liq,178,m),base=SIROPE.map((v,i)=>mez(v,LECHE[i],Math.sqrt(le))),col=color(base,CHAI,m),dib=hielos(x,HIELO,nh,m,on,s);
  // Botella de sirope y brik: se inclinan con el pico siempre encima de la jarra
  const echar=(d,ap,fin,k,chorro,gr)=>{const o=tramo(t,ap,ap+.02)*(1-tramo(t,fin,fin+.025)),g=-114*tramo(t,ap+.01,ap+.04),r=g*Math.PI/180;return o<=0?'':`${k>0&&k<1?`<path d="M${x} 84 V${le>0?Math.max(200,niv+6):208}" stroke="${chorro}" stroke-width="${gr}" stroke-linecap="round"/>`:''}<g opacity="${o}" transform="translate(${x-58*Math.sin(r)} ${76+58*Math.cos(r)}) rotate(${g})">${d}</g>`};
  const antes=1-tramo(t,.665,.7),luego=tramo(t,.7,.745),fila=(i,d,c,de)=>{const o=mez(.3,1,tramo(t,de,de+.03))*antes;return ic(d,440,70+i*98,.68,0,o)+txt(494,84+i*98,c,37,'start',K,o)};
  return `${licuadora(x,baja*330,niv,col,(m>0?masa(x,64,niv+6,316,on?0:12,col,tramo(m,.25,.8)):'')+dib(h=>h[1]>150)+montonAzucar(x,208,az*1.4*(1-le)*(1-m))+(m<.9?ola(x,niv,s,on):''),'c3',vib,t>.67,4)}${dib(h=>h[1]<=150)}${granosAzucar(x,196,az,2,s)}
  ${cucharada(x,az,2,tramo(t,.215,.24)*(1-tramo(t,.34,.365)))}${echar(IC.sirope,.37,.475,si,`rgb(${SIROPE})`,9)}${echar(BRIK_LECHE,.495,.65,le,'#FFFDF7',15)}
  ${antes>0?fila(0,'hielo','9 hielos',0)+fila(1,'azucar','2 cucharadas',.215)+fila(2,'sirope','Sirope chai',.37)+fila(3,'leche','250 ml',.495):''}
  ${luego>0?`<g opacity="${luego}"><rect x="482" y="92" width="196" height="170" rx="20" fill="#1F4FA3" stroke="${K}" stroke-width="9"/>${txt(580,226,'4',140,'middle','#fff')}${txt(580,332,'Potencia 4',50,'middle')}</g>`:''}${sello(580,396,lin(t,.945,.98))}`;
}
// Primera mitad de servir: el granizado llena la copa al ras
const COL=`rgb(${CHAI})`;
function llenar(t,s){
  const cx=310,k=lin(t,.18,.84),niv=k>0?mez(346,LLENA,Math.sqrt(k)*.35+k*.65):null,Y=76-34*tramo(k,.5,1),o=tramo(t,0,.07)*(1-tramo(t,.85,.93)),giro=t<.85?22+tramo(t,.04,.18)*12+k*61:99;
  const [jarra,trozos]=verterGranizado(cx,Y,giro,k,s,Math.min(330,(niv??330)-6),'j6',COL),letra=tramo(t,.1,.2)*(1-tramo(t,.9,1));
  return `${copa(cx,{nivel:niv,col:COL})}${trozos}${o>0?`<g opacity="${o}">${jarra}</g>`:''}${txt(604,216,'Granizado',50,'middle',K,letra)}${txt(604,274,'espeso',50,'middle',K,letra)}`;
}
const servir=(t,s)=>t<.5?llenar(t/.5,s):acabarCopa((t-.5)/.5,s,{col:COL},ic,'canela','Canela',IC.canela,CANELA);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:12,quieto:.6,a:'En la jarra de la Blendtec caen 9 hielos, 2 cucharadas de azúcar blanco, sirope de chai y 250 mililitros de leche. Baja la cúpula y bate a potencia 4 hasta que queda un granizado.'},
 servir:{f:servir,seg:10,quieto:.97,a:'El granizado llena una copa de balón al ras del borde. Después cae canela y entra una pajita.'}
};
