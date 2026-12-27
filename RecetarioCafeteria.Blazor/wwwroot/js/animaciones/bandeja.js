// La bandeja de madera donde se sirve toda la comida, con mantel de papel, servilleta y cubiertos.
import { lin, tramo, mez, rep, K, sello } from './comun.js';

const MADERA='#EBCB96', PAPEL='#FBF6E9';
// Bandeja ovalada de madera clara, vista un poco desde arriba. (0,0) es el centro
export const bandeja=(rx,ry,g=8)=>`<path d="M${-rx} 0 V16 A${rx} ${ry} 0 0 0 ${rx} 16 V0Z" fill="#CFA468" stroke="${K}" stroke-width="${g}" stroke-linejoin="round"/><ellipse rx="${rx}" ry="${ry}" fill="${MADERA}" stroke="${K}" stroke-width="${g}"/><ellipse cy="2" rx="${rx*.92}" ry="${ry*.87}" fill="#F5DFB6" stroke="#CFA468" stroke-width="${g*.5}"/><path d="M${-rx*.84} -8 Q${-rx*.76} 4 ${-rx*.84} 18 M${-rx*.76} -22 Q${-rx*.66} 4 ${-rx*.74} 32 M${rx*.86} -6 Q${rx*.78} 6 ${rx*.84} 20 M${rx*.77} -24 Q${rx*.68} 2 ${rx*.76} 30" fill="none" stroke="#D9B47A" stroke-width="${g*.5}" stroke-linecap="round"/>`;
// Mantel de papel de periódico en plano: titular, foto y columnas de texto. Mide 300 x 210
const renglones=(x,y,w,n)=>rep(n,i=>`<path d="M${x} ${y+i*11} h${i===n-1?w*.6:w-(i*7)%9}" stroke="#77716A" stroke-width="4"/>`);
export const periodico=`<path d="M-150 -105 H150 V105 H-150Z" fill="${PAPEL}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><text y="-68" font-size="36" text-anchor="middle" fill="#3A3632">NOTICIAS</text><path d="M-138 -58 H138 M-138 -52 H138" stroke="#3A3632" stroke-width="3"/>${renglones(-138,-38,62,13)}${renglones(-66,-38,62,13)}<rect x="8" y="-42" width="130" height="58" fill="#C9C2B6" stroke="#77716A" stroke-width="3"/><path d="M14 12 L48 -20 L74 4 L96 -14 L132 12Z" fill="#8F877C"/>${renglones(8,30,60,7)}${renglones(78,30,60,7)}`;
export const servilleta=`<path d="M-46 -100 H46 V100 H-46Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-34 -88 H34 V88 H-34Z" fill="none" stroke="#D9574A" stroke-width="5"/><path d="M0 -100 V100" stroke="#D8D2CA" stroke-width="4"/>`;
export const tenedor=`<path d="M0 -4 V88" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M-31 -94 V-44 Q-31 -12 0 -10 Q31 -12 31 -44 V-94 H20 V-54 H6 V-94 H-6 V-54 H-20 V-94Z" fill="#D5D8DB" stroke="${K}" stroke-width="5.5" stroke-linejoin="round"/><path d="M0 -14 V88" stroke="#D5D8DB" stroke-width="11" stroke-linecap="round"/>`;
export const cuchillo=`<path d="M0 -4 V88" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M-13 0 V-84 Q-11 -100 4 -96 Q17 -70 14 0Z" fill="#D5D8DB" stroke="${K}" stroke-width="5.5" stroke-linejoin="round"/><path d="M0 -8 V88" stroke="#D5D8DB" stroke-width="11" stroke-linecap="round"/>`;
// Dibujos sueltos (caja de 120 x 120)
export const SERVICIO={
 bandeja:`<g transform="translate(0 -3) scale(.185)">${bandeja(300,150,22)}</g>`,
 mantel:`<g transform="rotate(-6) scale(.36)">${periodico}</g>`,
 servilleta:`<g transform="rotate(8) scale(.54)">${servilleta}</g>`,
 tenedor:`<g transform="rotate(18) scale(.58)">${tenedor}</g>`,
 cuchillo:`<g transform="rotate(18) scale(.58)">${cuchillo}</g>`
};
// Una cara de una porción cortada, de a hasta b. y0 e y1: de qué altura a qué altura, de 0 (arriba) a 1 (abajo)
export const cara=(a,b,y0,y1,c,alto=92)=>`<path d="M${a[0]} ${a[1]+y0*alto} L${b[0]} ${b[1]+y0*alto} V${b[1]+y1*alto} L${a[0]} ${a[1]+y1*alto}Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
// Algo que cae entre los momentos i y f: cuánto ha bajado y cuánto se ve
export const caida=(t,i,f)=>{const v=lin(t,i,f);return [v*v,Math.min(1,v*5)]};
// Lo que va tumbado en la bandeja se aplasta y se inclina un poco
export const tumbado=(x,y,v,o,d,e=1,g=0)=>o<=0?'':`<g opacity="${o}" transform="translate(${x} ${mez(y-300,y,v)}) matrix(1 0 -.3 .56 0 0) rotate(${g}) scale(${e})">${d}</g>`;
// Bandeja, papel, plato, servilleta y cubiertos, uno detrás de otro. plato: el dibujo, con (0,0) donde se apoya.
// cuch: lleva también cuchillo
export const servirEn=(plato,cuch)=>(t,s)=>{
  const cx=340,cy=352,a=tramo(t,.02,.14),cae=(i,f)=>caida(t,i,f);
  const [p,op]=cae(.17,.28),[c,oc]=cae(.33,.46),[n,on]=cae(.54,.64),[f,of]=cae(.68,.78),[q,oq]=cae(.74,.84);
  return `<g transform="translate(${mez(-420,cx,a)} ${cy})">${bandeja(310,82)}</g>${tumbado(cx-50,cy-2,p,op,periodico,1.12)}
  ${oc>0?`<g opacity="${oc}"><ellipse cx="${cx-62}" cy="${cy+10}" rx="${mez(60,122,c)}" ry="17" fill="#3A3632" opacity="${.22*c}"/><g transform="translate(${cx-62} ${mez(-40,cy+4,c)})">${plato}</g></g>`:''}
  ${tumbado(cx+200,cy+2,n,on,cuch?`<g transform="scale(1.25 1)">${servilleta}</g>`:servilleta,1.08)}${cuch?tumbado(cx+174,cy+2,f,of,tenedor,.92,4)+tumbado(cx+230,cy+2,q,oq,cuchillo,.92,4):tumbado(cx+200,cy+2,f,of,tenedor,1.12,4)}${sello(706,150,lin(t,cuch?.88:.84,cuch?.95:.91))}`;
};
