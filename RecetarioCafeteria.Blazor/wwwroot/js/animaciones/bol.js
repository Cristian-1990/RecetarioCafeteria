// El bol, el batidor de bambú y el hervidor: lo que comparten el ice matcha y el ice choco.
import { lin, tramo, txt } from './comun.js';
import { D, G, o as trazo, etiqueta } from './tostada-pintada.js';
import { raya, forma, sombra, suelto, rec, verter } from './bebida-pintada.js';
import { LINEA, vaso } from './vaso-hielo.js';

// Dibujos sueltos
export const BOL=suelto(`${forma('M-19 34H19V46H-19Z',G('negro'),3)}${forma('M-56 -20C-56 18 -34 38 -20 38H20C34 38 56 18 56 -20Z',G('negro'),3)}<ellipse cy="-20" rx="56" ry="15" fill="${G('negroDentro')}" ${trazo(D,3)}/><ellipse cy="-17" rx="46" ry="10" fill="#1D1A19" opacity=".6"/>${raya('M-44 -2Q-39 16 -27 25','#fff',5,.45)}`);
const VARAS=`${forma('M-13 -4H13L31 52Q0 64 -31 52Z',G('bambu'),3)}${raya('M-8 2L-20 52M-3 2L-8 56M3 2L8 56M8 2L20 52','#8E6128',2.5)}${forma('M-13 -58H13V-4H-13Z',G('bambu'),3)}${raya('M-12 -38H12','#A9793A',3)}${raya('M-7 -52V-12','#fff',3.5,.7)}${raya('M-15 -2H15','#2A1206',7)}`;
export const BATIDOR=suelto(VARAS);
export const bascula=peso=>suelto(`${forma('M-40 -14H40L57 26H-57Z',G('blanco'),3)}${forma('M-57 26H57V38Q57 46 50 46H-50Q-57 46 -57 38Z',G('negro'),3)}<ellipse cy="-5" rx="29" ry="6" fill="${G('blancoDentro')}" ${trazo('#8C979D',2)}/>${forma('M-26 5H26L30 22H-30Z','#1D1A19',2)}${txt(0,19,peso,15,'middle','#F2D98B')}`);
export const removedor=(x,y,g,op)=>`<g opacity="${op}" transform="translate(${x} ${y}) rotate(${g}) scale(1.85)">${VARAS}</g>`;
// Lo que cae en el bol, a la derecha, con su cantidad
export const ficha=(dib,cantidad,nota,op)=>op<=0?'':`<g opacity="${op}"><g transform="translate(662 190) scale(1.5)">${dib}</g>${etiqueta(662,314,cantidad)}${etiqueta(662,374,nota)}</g>`;

// Piezas
const CUENCO='M-150 -62 H150 C150 24 100 62 58 62 H-58 C-100 62 -150 24 -150 -62Z';
export const cuenco=(cx,nivel,col,dentro)=>sombra(cx,449,118,10)+forma(`M${cx-52} 438H${cx+52}V450H${cx-52}Z`,G('tapa'),4)+rec(CUENCO,cx,378,0,1,nivel,col,dentro,'c1')+raya(`M${cx-134} 336Q${cx-122} 388 ${cx-84} 416`,'#fff',7,.7);
export const hervidor=(cx,e)=>e<=0?'':`<g opacity="${e}" transform="translate(${cx+4+(1-e)*160} 172) rotate(${-26*e})">${raya('M176 -46H206Q226 -46 224 -26L218 18Q216 38 196 38H182','#1D1A19',16)}${raya('M182 -48H204Q218 -47 217 -30','#7A746F',4)}${forma('M0 0Q26 -8 34 -44L64 -30Q58 30 30 34Z',G('chapa'),5)}${forma('M50 -78H168L182 62H36Z',G('acero'),5)}${raya('M66 -58L56 40','#fff',8)}${raya('M44 -80H174','#1D1A19',15)}${raya('M54 -83H140','#7A746F',4)}</g>`;
// Trozo de escena: lo del bol se vierte sobre la leche
export function verterBol(t,s,tono){
  const cx=310,ang=tramo(t,.06,.2)*24+lin(t,.2,.66)*66,k=lin(t,.2,.7),o=tramo(t,0,.06)*(1-tramo(t,.74,.82));
  const niv=LINEA-k*17,[,j]=verter(CUENCO,[-150,-62],.52,cx,84,t<.7?ang:99,`rgb(${tono.arriba})`,`rgb(${tono.arriba})`,niv+12,-2,'j2',15);
  return `${vaso(cx,s,{nivel:niv,mat:k,tono})}${o>0?`<g opacity="${o}">${j}</g>`:''}`;
}
