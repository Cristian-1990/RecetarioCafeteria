// El bol, el batidor de bambú y el hervidor: lo que comparten el ice matcha y el ice choco.
import { lin, tramo, K, st, txt, sello, rec, verter } from './comun.js';
import { LINEA, vaso } from './vaso-hielo.js';

// Dibujos sueltos
export const GOTA_CALIENTE=`<path d="M0 -34 C24 -4 34 10 34 24 A34 32 0 0 1 -34 24 C-34 10 -24 -4 0 -34Z" fill="#8FCDE2" ${st}/><path d="M-18 24 Q-18 38 -5 42" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${[-26,26].map(x=>`<path d="M${x} -26 q-8 -10 0 -18 t0 -16" fill="none" stroke="#A3956A" stroke-width="5" stroke-linecap="round"/>`).join('')}`;
export const BOL=`<path d="M-54 -22 H54 C54 16 34 34 20 34 H-20 C-34 34 -54 16 -54 -22Z" fill="#4A4A4A" ${st}/><path d="M-19 34 H19 V42 H-19Z" fill="#4A4A4A" ${st}/><path d="M-42 -8 Q-38 10 -26 20" fill="none" stroke="#8a8a8a" stroke-width="5" stroke-linecap="round"/><path d="M-57 -22 H57" ${st} stroke-width="8"/>`;
export const BATIDOR=`<path d="M-13 -58 H13 V-6 H-13Z" fill="#E9C98F" ${st}/><path d="M-13 -40 H13" stroke="#C99A62" stroke-width="3"/><path d="M-13 -6 H13 L30 54 Q0 64 -30 54Z" fill="#F3DDB0" ${st}/><path d="M-8 0 L-20 54 M-3 0 L-8 57 M3 0 L8 57 M8 0 L20 54" stroke="#A97F45" stroke-width="3"/><path d="M-15 -2 H15" stroke="#111" stroke-width="7" stroke-linecap="round"/>`;
export const bascula=peso=>`<path d="M-40 -22 H40 L57 18 H-57Z" fill="#fff" ${st}/><path d="M-57 18 H57 V26 Q57 32 50 32 H-50 Q-57 32 -57 26Z" fill="#4A4A4A" ${st}/><ellipse cy="-13" rx="27" ry="5" fill="none" stroke="#b9b1a8" stroke-width="2.5"/><path d="M-25 -4 H25 L29 13 H-29Z" fill="#111"/><text y="10" font-size="15" text-anchor="middle" fill="#F2D98B">${peso}</text>`;

// Piezas
const CUENCO='M-150 -62 H150 C150 24 100 62 58 62 H-58 C-100 62 -150 24 -150 -62Z';
export const cuenco=(cx,nivel,col,dentro)=>`<path d="M${cx-52} 440 H${cx+52} V450 H${cx-52}Z" fill="${K}"/>`+rec(CUENCO,cx,378,0,1,nivel,col,dentro,'c1');
export const hervidor=(cx,e)=>e<=0?'':`<g opacity="${e}" transform="translate(${cx+4+(1-e)*160} 172) rotate(${-26*e})"><path d="M0 0 Q26 -8 34 -44 L64 -30 Q58 30 30 34 Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M50 -78 H168 L182 62 H36Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M44 -80 H174" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M176 -46 H206 Q226 -46 224 -26 L218 18 Q216 38 196 38 H182" fill="none" stroke="${K}" stroke-width="15"/></g>`;
// Círculo de aumento con un consejo: no = todavía le falta
export const lupa=(y,o,col,dentro,l1,l2,no)=>o<=0?'':`<g opacity="${Math.min(1,o*2)}"><circle cx="530" cy="${y}" r="88" fill="${col}" stroke="${K}" stroke-width="8"/>${dentro}${txt(634,y-2,l1,33,'start',no?'#A32D2D':'#2F6B1F')}${txt(634,y+36,l2,33,'start',no?'#A32D2D':'#2F6B1F')}</g>${sello(452,y-60,o,no)}`;

// Escena: lo del bol se vierte sobre la leche
export function verterBol(t,s,tono){
  const cx=310,ang=tramo(t,.06,.2)*24+lin(t,.2,.66)*66,k=lin(t,.2,.7),o=tramo(t,0,.06)*(1-tramo(t,.74,.82));
  const niv=LINEA-k*17,[,j]=verter(CUENCO,[-150,-62],.52,cx,84,t<.7?ang:99,`rgb(${tono.arriba})`,`rgb(${tono.arriba})`,niv+12,-2,'j2',15);
  return `${vaso(cx,s,{nivel:niv,mat:k,tono})}${o>0?`<g opacity="${o}">${j}</g>`:''}${sello(560,300,lin(t,.84,.92))}`;
}
