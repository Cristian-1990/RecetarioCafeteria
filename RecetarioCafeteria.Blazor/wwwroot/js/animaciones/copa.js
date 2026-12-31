// La copa de balón de las bebidas granizadas: se llena, se espolvorea y se le pone la pajita.
import { lin, tramo, mez, rep } from './comun.js';
import { D, G, o } from './tostada-pintada.js';
import { CHOCO, raya, sombra, suelto, escena, lista, rec, brillo, tubo } from './bebida-pintada.js';
import { masa } from './granizado.js';

// Centro del cáliz en y=250: borde en 145 y fondo en 350. El pie llega a la mesa
export const CALIZ='M-74 -105 C-122 -30 -112 82 0 100 C112 82 122 -30 74 -105Z';
// Medio ancho del cáliz a la altura y: se busca en su curva
export const ancho=y=>{let a=0,b=1;const c=(u,p)=>(1-u)**3*p[0]+3*(1-u)**2*u*p[1]+3*(1-u)*u*u*p[2]+u**3*p[3];for(let i=0;i<16;i++){const m=(a+b)/2;c(m,[-105,-30,82,100])<y-250?a=m:b=m}return c(a,[74,122,112,0])};
export const pie=cx=>`${sombra(cx,446,70)}<path d="M${cx-9} 346 H${cx+9} L${cx+7} 428 Q${cx+50} 434 ${cx+62} 446 H${cx-62} Q${cx-50} 434 ${cx-7} 428Z" fill="${G('tapa')}" ${o(D,5)}/>${raya(`M${cx-2} 354V426`,'#fff',4,.8)}`;
export const espiral=(cx,k,o=1)=>{const n=Math.round(k*90);return n<1?'':`<path d="${rep(n+1,i=>{const q=i/90,y=162+q*160;return `${i?'L':'M'}${(cx+Math.sin(q*24)*(ancho(y)-8)).toFixed(1)} ${y.toFixed(1)}`})}" fill="none" stroke="${CHOCO}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`};
// Lleno al ras: el borde de la copa recorta el granizado
export const LLENA=152;
export const copa=(cx,{ch=0,nivel=null,extra='',col}={})=>pie(cx)+rec(CALIZ,cx,250,0,1,null,'',(nivel==null?'':masa(cx,116,nivel,352,14,col))+espiral(cx,ch,nivel==null?1:.8)+extra,'cb')+brillo(`M${cx-84} 200 Q${cx-98} 250 ${cx-76} 294`)+brillo(`M${cx+88} 214 Q${cx+92} 240 ${cx+86} 262`,4);
export const MOTAS=[...Array(46)].map((_,i)=>{return [((i*.618)%1-.5)*136,151+((i*.37)%1)*15]});
export const polvo=(cx,k,col)=>MOTAS.slice(0,Math.round(k*46)).map(([x,y],i)=>`<circle cx="${cx+x}" cy="${y}" r="${3+i%3}" fill="${col}"/>`).join('');
export const ICONO_COPA=suelto(`<g transform="translate(0 -76) scale(.292)">${pie(0).replace(/<ellipse[^>]*>/,'').replace('stroke-width="5"','stroke-width="10"')}<path transform="translate(0 250)" d="${CALIZ}" fill="${G('tapa')}" ${o(D,10)}/><path d="M-78 200 Q-92 250 -70 294" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/></g>`);
// Final: cae un polvo (cacao o canela) por encima y entra la pajita. que: opciones de la copa
export function acabarCopa(t,s,que,ic,clave,nombre,bote,col){
  const cx=310,c=lin(t,.1,.42),cae=c>0&&c<1,o=tramo(t,.02,.08)*(1-tramo(t,.44,.5)),mu=cae?Math.sin(s*16)*9:0,b=tramo(t,.52,.76),dy=mez(-420,0,b),P=`M${cx+52} ${10+dy} L${cx-10} ${322+dy}`;
  return escena(`${copa(cx,{...que,nivel:LLENA,extra:b>0?raya(P,D,18,.22):''})}${polvo(cx,c,col)}${b>0?`<clipPath id="fc"><rect y="-500" width="800" height="650"/></clipPath><g clip-path="url(#fc)">${tubo(P,18)}</g>`:''}
  ${cae?rep(26,p=>{const q=(s*1.4+p*.137)%1;return `<circle cx="${cx+mu*.6+((p*37)%110)-55}" cy="${mez(92,152,q)}" r="${2.4+p%3}" fill="${col}"/>`}):''}${o>0?`<g opacity="${o}" transform="translate(${cx+48+mu} 64) rotate(-110) scale(.95)">${bote}</g>`:''}`,
  lista(t,ic,[[clave,nombre],['pajita','Pajita',.5]]),lin(t,.8,.88));
}
