// Servir una bebida batida en el vaso frío: se llena desde la jarra y entra la pajita. Nada más.
import { lin, tramo, mez, rep, K, sello, rec, VASO_XL, vasoFrio, verter } from './comun.js';
import { JARRA, marcas } from './blendtec.js';

const NIVEL=172;
// col: color de la bebida. espuma: color de la capa de arriba
export function servirFrio(v,s,col,espuma){
  const t=Math.min(1,v*1.13);                                   // el final se queda un momento a la vista
  const cx=310,k=lin(t,.1,.54),niv=k>0?mez(444,NIVEL,k):null,o=tramo(t,0,.04)*(1-tramo(t,.56,.61)),giro=t<.55?22+tramo(t,.03,.1)*12+k*61:99;
  const [,j,X]=verter(JARRA,[-62,-88],.9,cx,84,giro,col,col,Math.min(424,(niv??424)+6),44,'j7',26);
  const b=tramo(t,.62,.84),dy=mez(-450,0,b),P=`M${cx+44} ${34+dy} L${cx-18} ${420+dy}`;
  const linea=(w,c,op=1)=>`<path d="${P}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  const capa=niv==null?'':`<rect x="${cx-80}" y="${niv}" width="160" height="${6+k*14}" fill="${espuma}"/>${rep(9,i=>`<circle cx="${cx-62+i*15.5}" cy="${niv+9+k*8+(i%3)*4}" r="${3+i%3*1.5}" fill="${espuma}"/>`)}`;
  return `${rec(VASO_XL,cx,294,0,1,niv,col,capa+(b>0?linea(20,K,.18):''),'v7')}<path d="M${cx-58} 172 L${cx-48} 400" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>
  ${b>0?`<clipPath id="fv"><rect y="-500" width="800" height="${NIVEL+500}"/></clipPath><g clip-path="url(#fv)">${linea(20,K)}${linea(4,'#777')}</g>`:''}${o>0?`<g opacity="${o}">${j}${marcas(X,84,.9,giro)}</g>`:''}
  ${vasoFrio(600,150)}${sello(600,364,lin(t,.87,.93))}`;
}
