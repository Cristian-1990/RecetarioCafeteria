// Lo que comparten los granizados de la Blendtec: hielos que se pican, azúcar, masa espesa y pegotes.
import { lin, tramo, mez, rep, K, st, rec, cubo, ACERO } from './comun.js';
import { JARRA, marcas } from './blendtec.js';

export const CAFE=[152,98,54], CAPU=[222,187,147], BORDE='#A87C50';

// Trocitos de hielo picado repartidos por una zona; el recipiente recorta lo que sobra
export const hieloPicado=(x0,x1,y0,y1,n,o=1)=>y1<=y0||o<=0?'':`<g opacity="${o}">${rep(n,i=>{const x=x0+((i*.618)%1)*(x1-x0),y=y1-((i*.367)%1)*220,e=5+i%4*1.6;return y<y0?'':`<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${i*47%90})" d="M${-e} ${-e*.7} L${e*.6} ${-e} L${e} ${e*.6} L${-e*.5} ${e}Z" fill="${i%3?'#FFF8EC':'#C99B68'}" stroke="${BORDE}" stroke-width="1.4" stroke-linejoin="round"/>`})}</g>`;
// Masa espesa: la parte de arriba tiene bultos y hace montón en el centro
export const masa=(cx,w,niv,fondo,monte,col=`rgb(${CAPU})`,o=1)=>`<path d="M${cx-w} ${fondo} ${rep(13,i=>{const d=(i-6)/6;return `L${(cx+d*w).toFixed(1)} ${(niv-monte*(1-d*d)+(i%2?-6:5)).toFixed(1)} `})}L${cx+w} ${fondo}Z" fill="${col}" stroke="${col}" stroke-width="12" stroke-linejoin="round"/>${hieloPicado(cx-w,cx+w,niv+4-monte*.5,fondo,110,o)}`;
// Pegotes que caen al verter, en lugar de un chorro
export const pegotes=(x,y0,y1,s,col=`rgb(${CAPU})`)=>rep(7,i=>{const v=(s*.9+i/7)%1,y=mez(y0,y1,v*v*.6+v*.4),e=15+i%3*4;return `<path transform="translate(${x+(i%2?5:-5)} ${y.toFixed(1)}) rotate(${i*50+v*60})" d="M${-e} -4 Q${-e*.8} ${-e} -2 ${-e} L${e*.7} ${-e*.8} Q${e*1.1} 0 ${e*.7} ${e*.7} L-3 ${e} Q${-e} ${e*.8} ${-e} -4Z" fill="${col}" stroke="${BORDE}" stroke-width="2.5" stroke-linejoin="round"/>`})+hieloPicado(x-16,x+16,y0,y1,26);
// Hielos que caen uno a uno en la jarra y se van picando al batir (m de 0 a 1). pos: dónde queda cada uno.
// Devuelve una función para dibujar solo los que cumplan una condición
export function hielos(x,pos,nh,m,on,s){
  const h=pos.map(([dx,y],i)=>{const v=Math.min(1,Math.max(0,nh-i)),e=(1-lin(m,.1+i*.05,.55+i*.06))*.66,q=on?s*10+i*.9:0;return v<=0||e<=.02?null:[on?x+Math.cos(q)*34:x+dx,on?262+Math.sin(q*1.3)*30:mez(40,y,v*v),on?q*50:(1-v)*90+(i%3-1)*6,e]});
  return f=>h.filter(c=>c&&f(c)).map(c=>cubo(...c)).join('');
}
// Azúcar: el montón de la jarra (y es su base), los granos que caen y la cuchara (n cucharadas, az lleva la cuenta)
export const montonAzucar=(x,y,monton,col='#fff',borde='#cbb89f')=>monton>0?`<path d="M${x-22-monton*7} ${y} Q${x-8} ${y-4-monton*9} ${x+2} ${y-6-monton*9} Q${x+16} ${y-4-monton*8} ${x+26+monton*7} ${y+2} Q${x} ${y+8} ${x-22-monton*7} ${y}Z" fill="${col}" stroke="${borde}" stroke-width="3"/>`:'';
const vuelta=(az,n)=>az-Math.min(n-1,Math.floor(az));
export const granosAzucar=(x,y,az,n,s,col='#fff',borde='#cbb89f')=>az>0&&az<n&&vuelta(az,n)>.35?rep(18,p=>{const q=(s*2.2+p*.137)%1;return `<circle cx="${x+((p*37)%26)-13}" cy="${mez(98,y,q)}" r="3" fill="${col}" stroke="${borde}" stroke-width="1.2"/>`}):'';
export const cucharada=(x,az,n,o,col='#fff',punta=false)=>o>0?`<g opacity="${o}" transform="translate(${x+40} 74) rotate(${az>0&&az<n?-tramo(vuelta(az,n),.1,.4)*38*(1-tramo(vuelta(az,n),.85,1)):0})"><path d="M22 -4 L58 -30" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M22 -4 L58 -30" stroke="${ACERO}" stroke-width="5" stroke-linecap="round"/><path${punta?' transform="translate(-20 4) scale(.45)"':''} d="M-44 6 Q-28 -30 2 -26 Q26 -24 30 -4Z" fill="${col}" ${st}/><path d="M-50 4 Q-10 -6 32 -6 Q30 28 -8 30 Q-42 30 -50 4Z" fill="${ACERO}" ${st}/></g>`:'';
// Verter el granizado: la jarra se inclina con la boca siempre encima de cx. Devuelve la jarra y los pegotes
export function verterGranizado(cx,Y,giro,k,s,hasta,id,col){
  const r=giro*Math.PI/180,lx=-62*.82,ly=-88*.82,X=cx-lx*Math.cos(r)-ly*Math.sin(r)+4,boca=Y-lx*Math.sin(r)+ly*Math.cos(r),dentro=k<1?masa(X,130,Math.max(Y-34,boca-8),Y+140,0,col):'';
  return [rec(JARRA,X,Y,giro,.82,null,'',dentro,id)+marcas(X,Y,.82,giro),k>.02&&k<1?pegotes(cx,boca+4,Math.max(boca+20,hasta),s,col):''];
}
// Dibujos sueltos
export const tazaCafe=col=>`<path d="M-40 -14 H30 V8 Q30 42 -5 42 Q-40 42 -40 8Z" fill="#fff" ${st}/><path d="M30 -6 Q54 -8 50 12 Q46 26 27 24" fill="none" ${st} stroke-width="9"/><ellipse cx="-5" cy="-14" rx="35" ry="10" fill="rgb(${col})" ${st}/><path d="M-52 50 H42" ${st} stroke-width="8"/><path d="M-16 -32 q-7 -8 0 -15 t0 -13 M6 -32 q-7 -8 0 -15 t0 -13" fill="none" stroke="#A3956A" stroke-width="5" stroke-linecap="round"/>`;
export const TAZA_CAFE=tazaCafe(CAFE);
export const boteAzucar=col=>`<path d="M-36 -30 H36 V46 Q36 56 26 56 H-26 Q-36 56 -36 46Z" fill="${col}" ${st}/><path d="M-40 -46 H40 V-30 H-40Z" fill="#B9B1A8" ${st}/><path d="M-36 -8 H36 V26 H-36Z" fill="${K}"/><text y="16" font-size="20" text-anchor="middle" fill="#fff">azúcar</text>`;
