// Piezas que comparten las recetas de repostería: horno, reloj, boles y batidora.
import { mez, tramo, color, rep, K, st, txt, rec } from './comun.js';

const huevo=(x,y,r=0,e=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M0 -26 C14 -26 22 -4 22 7 A22 20 0 0 1 -22 7 C-22 -4 -14 -26 0 -26Z" fill="#E9B98A" ${st}/><path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-12 2 Q-11 -11 -4 -17" fill="none" stroke="#FBE3CB" stroke-width="5" stroke-linecap="round"/>`;
// Dibujos sueltos (caja de 120 x 120)
export const PIEZAS={
 azucar:[[-24,14],[24,14],[0,-22]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-22 -10 L0 -20 L22 -10 V14 L0 26 L-22 14Z" fill="#fff" ${st}/><path d="M0 2 L22 -10 V14 L0 26Z" fill="#D3DAE0"/><path d="M0 2 L-22 -10 V14 L0 26Z" fill="#EEF1F3"/><path d="M-22 -10 L0 2 L22 -10 M0 2 V26" fill="none" ${st}/></g>`).join(''),
 huevos:huevo(-24,-22)+huevo(24,-22)+huevo(-24,28)+huevo(24,28),
 bol:`<path d="M-54 -24 H54 C52 20 28 42 14 42 H-14 C-28 42 -52 20 -54 -24Z" fill="#fff" ${st}/><path d="M-58 -24 H58" ${st} stroke-width="8"/>`,
 rallador:`<path d="M-16 -44 Q-16 -58 0 -58 Q16 -58 16 -44" fill="none" ${st} stroke-width="7"/><path d="M-24 -44 H24 L36 54 H-36Z" fill="#D8D2CA" ${st}/>${rep(5,r=>rep(4,c=>`<path d="M${-19.5+c*13+(r%2?3:-3)} ${-28+r*16} q5 6 0 9" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`))}`,
 bascula:`<path d="M-40 -22 H40 L57 18 H-57Z" fill="#fff" ${st}/><path d="M-57 18 H57 V26 Q57 32 50 32 H-50 Q-57 32 -57 26Z" fill="#4A4A4A" ${st}/><ellipse cy="-13" rx="27" ry="5" fill="none" stroke="#b9b1a8" stroke-width="2.5"/><path d="M-25 -4 H25 L29 13 H-29Z" fill="#111"/><text y="10" font-size="15" text-anchor="middle" fill="#F2D98B">0 g</text><path d="M-41 6h.1M41 6h.1" ${st} stroke-width="6"/>`,
 condensada:`<path d="M-36 -42 V44 Q0 62 36 44 V-42Z" fill="#fff" ${st}/><path d="M-36 -18 Q0 -2 36 -18 V26 Q0 42 -36 26Z" fill="#7FB2DC" ${st}/><ellipse cy="-42" rx="36" ry="12" fill="#D8D2CA" ${st}/><ellipse cy="-42" rx="24" ry="6" fill="#FFF6DC" stroke="${K}" stroke-width="2.5"/><path d="M0 -4 Q16 14 0 24 Q-16 14 0 -4Z" fill="#fff"/>`,
 varillas:`<path d="M0 -58 V4" stroke="${K}" stroke-width="17" stroke-linecap="round"/><path d="M0 -56 V0" stroke="#E0BC4F" stroke-width="9" stroke-linecap="round"/><path d="M-3 2 C-34 22 -26 56 0 56 C26 56 34 22 3 2 M-2 2 C-15 22 -13 56 0 56 C13 56 15 22 2 2 M0 2 V56" fill="none" stroke="${K}" stroke-width="4"/>`,
 guante:`<path d="M-22 50 V4 Q-46 -2 -44 -18 Q-40 -30 -22 -18 V-34 Q-22 -56 6 -56 Q32 -56 32 -30 V50Z" fill="#4A4A4A" ${st}/><path d="M-26 32 H36 V54 H-26Z" fill="#fff" ${st}/><path d="M6 -20 C0 -30 -12 -20 6 -4 C24 -20 12 -30 6 -20Z" fill="#fff"/>`,
};
export const batidora=g=>[-24,8].map((x,i)=>{const a=Math.abs(Math.cos(g+i*1.57))*8+3;return `<path d="M${x} -16 V6" stroke="${K}" stroke-width="6"/><path d="M${x} 4 C${x-17} 14 ${x-15} 54 ${x} 54 C${x+15} 54 ${x+17} 14 ${x} 4 M${x} 4 C${x-a} 16 ${x-a} 54 ${x} 54 C${x+a} 54 ${x+a} 16 ${x} 4" fill="none" stroke="${K}" stroke-width="3.5"/>`}).join('')+`<path d="M-30 -40 Q-26 -60 -4 -60 H26 Q44 -60 44 -36" fill="none" stroke="${K}" stroke-width="10"/><path d="M-50 -32 Q-50 -42 -40 -42 H40 Q52 -42 52 -30 Q52 -14 36 -14 H-40 Q-50 -14 -50 -24Z" fill="#fff" ${st}/><path d="M-50 -28 H-34 V-14 H-40 Q-50 -14 -50 -24Z" fill="#E0BC4F" ${st}/><circle cx="26" cy="-28" r="5" fill="#E0BC4F" stroke="${K}" stroke-width="3"/>`;

export const piel=(x,y,r)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M-6 0 H6" stroke="#FFC23D" stroke-width="6" stroke-linecap="round"/>`;
export const BOL='M-150 -75 H150 C146 25 90 75 58 75 H-58 C-90 75 -146 25 -150 -75Z';
export const VASO='M-53 -58 H53 L44 58 H-44Z';
export const enBol=(cx,s,g,on)=>g<=0?'':`<g transform="translate(${cx+(on>0&&on<1?mez(Math.sin(s*3.4)*44,Math.sin(s*2.6)*30,on):Math.sin(s*(on?2.6:3.4))*(on?30:44))*g} ${mez(-200,286,g)}) scale(2.7)"><path d="M50 -30 C90 -30 70 -80 90 -140" fill="none" stroke="${K}" stroke-width="4"/>${batidora(on?s*17:.6)}</g>`;
// Varillas de mano dentro del bol
export const aMano=(cx,s,g,mueve)=>g<=0?'':`<g transform="translate(${cx+(mueve?Math.sin(s*9)*74:0)} ${mez(-200,268,g)+(mueve?Math.cos(s*9)*8:0)}) rotate(${mueve?Math.sin(s*9)*-9:0}) scale(2.7)">${PIEZAS.varillas}</g>`;
// Letreros para cuando se mezcla con la batidora apagada, moviéndola a mano, y para cuando se enciende
const letrero=(cx,o,texto,col)=>o<=0?'':`<g transform="translate(${cx-10} 52)" opacity="${o}"><rect x="-134" y="-31" width="268" height="62" rx="31" fill="${col}"/><path d="M-109 -9 A17 17 0 1 0 -87 -9 M-98 -19 V-2" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${txt(-66,12,texto,texto.length>8?29:33,'start','#fff')}</g>`;
export const apagada=(cx,g,o=tramo(g,.8,1))=>letrero(cx,o,'Apagada','#A32D2D');
export const encendida=(cx,o)=>letrero(cx,o,'Encendida','#0E7A32');
const BY=352, BE=1.25;               // bol grande sobre la mesa: borde en 258, fondo en 446
export const bolGrande=(cx,nivel,col,dentro,id)=>rec(BOL,cx,BY,0,BE,nivel,col,dentro,id);
export function reloj(cx,cy,frac,num,un,op=1){
  const a=Math.min(frac,.9999)*360, rad=(a-90)*Math.PI/180, R=92;
  return `<g transform="translate(${cx} ${cy})" opacity="${op}"><rect x="-16" y="-138" width="32" height="26" rx="6" fill="${K}"/><circle r="114" fill="#fff" stroke="${K}" stroke-width="10"/><path d="M0 0 V${-R} A${R} ${R} 0 ${a>180?1:0} 1 ${R*Math.cos(rad)} ${R*Math.sin(rad)}Z" fill="${frac>=1?'#A9CB92':'#F0B95E'}"/>${txt(0,10,num,70,'middle')}${txt(0,48,un,34,'middle')}</g>`;
}
export function horno(x,calor,dentro,temp,giro){
  const y=62,w=400,h=388;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#fff" stroke="${K}" stroke-width="8"/><path d="M${x} ${y+92} H${x+w}" stroke="${K}" stroke-width="8"/>
  <rect x="${x+118}" y="${y+18}" width="164" height="58" rx="10" fill="${K}"/>${txt(x+200,y+63,temp+'°',46,'middle','#F2D98B')}
  ${[62,338].map((d,i)=>`<g transform="translate(${x+d} ${y+47}) rotate(${i?0:giro})"><circle r="29" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M0 -6 V-22" stroke="#111" stroke-width="9" stroke-linecap="round"/></g>`).join('')}
  <rect x="${x+62}" y="${y+112}" width="${w-124}" height="15" rx="7" fill="${K}"/>
  <clipPath id="hv"><rect x="${x+36}" y="${y+146}" width="${w-72}" height="212" rx="12"/></clipPath>
  <g clip-path="url(#hv)"><rect x="${x+36}" y="${y+146}" width="${w-72}" height="212" fill="${color([70,70,70],[255,196,120],calor)}"/>
  ${[y+164,y+342].map(v=>`<path d="M${x+62} ${v} H${x+w-62}" stroke="${color([30,30,30],[240,80,20],calor)}" stroke-width="11" stroke-linecap="round"/>`).join('')}${dentro}</g>
  <rect x="${x+36}" y="${y+146}" width="${w-72}" height="212" rx="12" fill="none" stroke="${K}" stroke-width="8"/>`;
}
