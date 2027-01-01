import { lin, tramo, mez, rep } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { raya, escena, letrero, chorro, vapor } from './bebida-pintada.js';
import { ficha } from './bol.js';
import { FONDO, TAZA, PLATILLO, JARRA_ICONO, tazaCorte, tazaArriba, jarraCorte, jarraVierte } from './taza.js';
import { BASCULA, bascula, fundir, virutas, presentar, enElPlato } from './latte.js';

const IC={
 chocolate:A.chocolateRallado,
 leche:A.leche,
 taza:TAZA,
 plato:PLATILLO,
 bascula:BASCULA('30 g'),
 jarra:JARRA_ICONO
};
const TONO={base:[70,36,18],latte:[132,78,46],claro:[176,120,80]}, CX=250, rgb=c=>`rgb(${c})`;
const TROZOS=['#35160A','#4A2210','#2A1006','#5A2C14'];
const viruta=(x,y,i,e=1)=>raya(`M${x-7*e} ${y}q${7*e} ${(i%2?-8:7)*e} ${14*e} ${(i%3-1)*3*e}`,TROZOS[i%4],5*e);
// Tres líneas de chocolate rallado que cruzan la taza. k: por dónde van
const LINEA=Array.from({length:150},(_,i)=>{const fila=i%3-1,x=Math.floor(i/3)/49*2-1;return [x*(fila?62:80),fila*34+(i*37)%11-5]});
const ARTE={f:k=>`<g transform="rotate(-24)">${LINEA.map(([x,y],i)=>i<k*150?viruta(x,y,i,.95):'').join('')}</g>`};

// La jarra en la báscula, tara y 30 gramos de chocolate rallado
function pesar(t,s){
  const baja=tramo(t,.02,.12),k=lin(t,.36,.84),on=k>0&&k<1,e=1.65,y=392-74*e-(1-baja)*380;
  const texto=t<.27?(baja<1?'0 g':'– – –'):`${Math.round(k*30)} g`;
  return escena(`${bascula(CX,texto)}${jarraCorte(CX,y,e,65,virutas(k>0?1:0,k))}${on?rep(12,i=>{const v=(s*1.7+i*.31)%1;return viruta(CX-26+(i*19)%56,mez(20,360-k*45,v*v),i,1)}):''}`,
  `${letrero(664,250,'Tara a cero',tramo(t,.2,.25)*(1-tramo(t,.32,.36)))}${ficha(IC.chocolate,'30 g','Rallado',tramo(t,.36,.41))}`,lin(t,.92,.96));
}
// A la taza amarilla, bien caliente
function verter(t,s){
  const ap=tramo(t,.02,.12)*(1-tramo(t,.84,.92)),k=lin(t,.16,.8),on=k>0&&k<1,niv=k>0?mez(FONDO,284,k):null;
  return escena(`${tazaCorte(CX,niv,rgb(TONO.latte),niv==null?'':`<rect x="${CX-180}" y="${niv}" width="360" height="12" fill="${rgb(TONO.claro)}"/>`)}${on?chorro(`M${CX} 94V${niv+5}`,rgb(TONO.latte),17):''}${jarraVierte(CX,94,mez(34,62,k),1.15,ap)}${vapor(CX-10,232,tramo(t,.88,.95),s)}`,
  ficha(IC.taza,'Taza','Amarilla',tramo(t,.05,.12)),lin(t,.92,.96));
}
// Las líneas de virutas y la taza en su plato
function servir(t,s){
  const k=lin(t,.1,.62),on=k>0&&k<1,hecha=tramo(t,.76,.84),a=-24*Math.PI/180,X=-78+k*156,x=400+X*Math.cos(a)*1.8,y=222+X*Math.sin(a)*1.8;
  return `${escena(hecha>=1?'':`<g opacity="${1-hecha}">${tazaArriba(400,222,212,rgb(TONO.latte),`<circle r="99" fill="none" stroke="${rgb(TONO.claro)}" stroke-width="7" opacity=".6"/>${ARTE.f(k)}`)}${on?rep(12,i=>{const v=(s*2+i*.37)%1,f=(i%3-1)*61;return viruta(x-14+(i*11)%30+f*.41,mez(y-190,y+f*.91,v),i,1.3)}):''}</g>`,'',lin(t,.92,.96))}${hecha>0?`<g opacity="${hecha}" transform="translate(400 456)">${enElPlato(TONO,ARTE)(0,s)}</g>`:''}`;
}

export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 pesar:{f:pesar,seg:9,quieto:.9,a:'La jarra va sobre la báscula negra. Se pone a cero y se echan 30 gramos de chocolate rallado.'},
 fundir:{f:fundir(180,TONO.claro,TONO.latte),seg:11,quieto:.88,a:'Se añaden 180 mililitros de leche y el vaporizador funde el chocolate hasta que todo queda bien caliente.'},
 verter:{f:verter,seg:7,quieto:.6,a:'El chocolate caliente se vierte en la taza amarilla.'},
 servir:{f:servir,seg:9,quieto:.99,a:'Encima caen unas líneas de chocolate rallado. Al final se ve la taza terminada en su plato.'}
};
export const presentacion=presentar(TONO,ARTE);
export const portada=s=>enElPlato(TONO,ARTE)(0,s);
