// Los dibujos del juego de tostadas. Casi todos son los mismos de las recetas, para que cada alimento sea igual en
// toda la app; aquí solo se dibuja lo que no tiene ninguna receta.
import { st } from './comun.js';
import { TARTA } from './bizcocho.js';
import { TOSTADA_SUELTA } from './tostada.js';
import { RELLENO } from './relleno.js';
import { dibujos as AGUACATE } from './tostada-aguacate.js';
import { dibujos as BOMBAY } from './tostada-bombay.js';
import { dibujos as CAPRESE } from './relleno-caprese.js';
import { dibujos as JAMON } from './relleno-jamon-tomate.js';

export const dibujos={
 pan:TOSTADA_SUELTA,
 panmolde:`<path d="M-42 50 V-10 C-56 -14 -58 -46 -34 -48 H34 C58 -46 56 -14 42 -10 V50 Q42 54 36 54 H-36 Q-42 54 -42 50Z" fill="#C98A45" ${st}/><path d="M-34 46 V-16 C-48 -20 -46 -40 -31 -40 H31 C46 -40 48 -20 34 -16 V46Z" fill="#FFF3D6"/><path d="M26 -38 H31 C46 -40 48 -20 34 -16 V46 H22 Q30 10 26 -38Z" fill="#F3DDB0"/><path d="M-22 -24h.1M-6 -30h.1M12 -22h.1M-14 -8h.1M6 -4h.1M-22 10h.1M-4 16h.1M14 12h.1M-12 32h.1M8 34h.1" fill="none" stroke="#DFC08A" stroke-width="5" stroke-linecap="round"/>`,
 feta:AGUACATE.feta,
 mantequilla:`<path d="M-54 26 H54 L46 42 H-46Z" fill="#E8F1F4" ${st}/><path d="M-40 -8 L-22 -26 H46 L30 -8Z" fill="#FFF0A8" ${st}/><path d="M-40 -8 H30 V26 H-40Z" fill="#FBD95F" ${st}/><path d="M30 -8 L46 -26 V8 L30 26Z" fill="#E5B530" ${st}/><path d="M12 -8 V26 M12 -8 L29 -26" fill="none" ${st}/><path d="M-30 2 H-6" fill="none" stroke="#FFF6CF" stroke-width="6" stroke-linecap="round"/>`,
 aguacate:BOMBAY.aguacate,
 cherry:AGUACATE.cherry,
 queso:RELLENO.queso,
 jamon:JAMON.jamon,
 tomate:CAPRESE.tomate,
 aceite:TARTA.aceite,
 huevo:`<path d="M18 -50 C36 -50 50 -20 50 0 A32 30 0 0 1 -14 0 C-14 -20 0 -50 18 -50Z" fill="#E9B98A" ${st}/><path d="M2 -14 Q5 -30 14 -37" fill="none" stroke="#FBE3CB" stroke-width="6" stroke-linecap="round"/><path d="M-20 -26 C0 -26 16 0 16 18 A36 34 0 0 1 -56 18 C-56 0 -40 -26 -20 -26Z" fill="#fff" ${st}/><path d="M-50 22 A30 27 0 0 0 10 22 A33 24 0 0 1 -50 22Z" fill="#E3E6E4"/><circle cx="-20" cy="18" r="19" fill="#FFB52E" stroke="#E08A12" stroke-width="3"/><path d="M-31 13 Q-28 6 -21 5" fill="none" stroke="#FFE6A6" stroke-width="5" stroke-linecap="round"/>`,
 mermelada:`<path d="M-36 -30 H36 Q46 -24 46 -12 V42 Q46 54 34 54 H-34 Q-46 54 -46 42 V-12 Q-46 -24 -36 -30Z" fill="#fff" ${st}/><path d="M-42 -14 Q-20 -22 0 -14 T42 -14 V41 Q42 50 33 50 H-33 Q-42 50 -42 41Z" fill="#C4213F"/><path d="M-40 -54 H40 V-30 H-40Z" fill="#E2452A" ${st}/><path d="M-24 -52 V-32 M-8 -52 V-32 M8 -52 V-32 M24 -52 V-32" stroke="#fff" stroke-width="5"/><path d="M-26 -4 H26 V40 H-26Z" fill="#FFF6DC" ${st}/><path d="M0 34 C-14 26 -18 12 -12 8 Q0 2 12 8 C18 12 14 26 0 34Z" fill="#E2452A" ${st} stroke-width="3"/><path d="M-10 8 Q0 -4 10 8 Q0 13 -10 8Z" fill="#4E9A3B"/><path d="M-5 17h.1M5 17h.1M0 25h.1" stroke="#FFE9B8" stroke-width="4" stroke-linecap="round"/><path d="M-37 -2 V30" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>`
};
