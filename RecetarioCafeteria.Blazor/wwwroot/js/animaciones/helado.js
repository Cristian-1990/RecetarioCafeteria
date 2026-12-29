// El helado de nata en bloque, para los batidos.
import { st } from './comun.js';

export const HELADO=[255,246,224];
export const trozo=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M-23 -50 L-9 -64 H37 L23 -50Z" fill="#fff" ${st}/><path d="M23 -50 L37 -64 V46 L23 60Z" fill="#E9D9B4" ${st}/><path d="M-23 -50 H23 V60 H-23Z" fill="rgb(${HELADO})" ${st}/></g>`;
export const HELADO_NATA=`<path d="M-54 -14 L-32 -34 H56 L34 -14Z" fill="#fff" ${st}/><path d="M34 -14 L56 -34 V14 L34 36Z" fill="#E9D9B4" ${st}/><path d="M-54 -14 H34 V36 H-54Z" fill="rgb(${HELADO})" ${st}/><path d="M12 -14 V36 M12 -14 L34 -34" ${st} stroke-dasharray="7 7"/><path d="M-50 -10 H8 V8 Q2 18 -4 8 T-16 10 T-30 8 T-42 12 Q-48 14 -50 6Z" fill="#fff"/><text x="-21" y="31" font-size="15" text-anchor="middle" fill="#111">nata</text>`;
