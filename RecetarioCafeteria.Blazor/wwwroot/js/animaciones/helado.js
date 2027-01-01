// El helado de nata en bloque, para los batidos.
import { G } from './tostada-pintada.js';
import { forma, raya, suelto } from './bebida-pintada.js';

const LADO='#E6CF9C';
export const trozo=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})">${forma('M-23 -50L-9 -64H37L23 -50Z','#fff',3)}${forma('M23 -50L37 -64V46L23 60Z',LADO,3)}${forma('M-23 -50H23V60H-23Z',G('bloque'),3)}${raya('M-14 -38V18','#fff',4)}${raya('M-6 30h14M4 -12h10M-2 44h8','#E3CB94',3)}</g>`;
// Bloque entero, con la raya por donde se corta el trozo
export const HELADO_NATA=suelto(`${forma('M-56 -10L-34 -34H58L36 -10Z','#fff',3)}${forma('M36 -10L58 -34V26L36 52Z',LADO,3)}${forma('M-56 -10H36V52H-56Z',G('bloque'),3)}<path d="M12 -10V52M12 -10L34 -34" fill="none" stroke="#4A2412" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 7"/>${raya('M-46 2V36','#fff',5)}${raya('M-28 34h14M-10 12h10M-22 -2h8','#E3CB94',3)}`);
