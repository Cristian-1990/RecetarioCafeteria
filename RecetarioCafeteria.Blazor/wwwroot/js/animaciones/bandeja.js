// Cómo cae y se tumba lo que va en la bandeja de madera. Los dibujos están en relleno-pintado.js y tarta-pintada.js.
import { lin, mez } from './comun.js';

// Algo que cae entre los momentos i y f: cuánto ha bajado y cuánto se ve
export const caida=(t,i,f)=>{const v=lin(t,i,f);return [v*v,Math.min(1,v*5)]};
// Lo que va tumbado en la bandeja se aplasta y se inclina un poco
export const tumbado=(x,y,v,o,d,e=1,g=0)=>o<=0?'':`<g opacity="${o}" transform="translate(${x} ${mez(y-300,y,v)}) matrix(1 0 -.3 .56 0 0) rotate(${g}) scale(${e})">${d}</g>`;
