// Las bebidas en estilo pintado: vasos, hielo, líquidos, pajita, botes y letreros que se repiten en todas.
import { mez, rep, txt, sello } from './comun.js';
import { D, G, o, DEGRADADOS, enVuelo, columna, listo, reloj } from './tostada-pintada.js';
import { cuchara } from './relleno-pintado.js';
import { dibujos as A } from './alimentos-pintados.js';

export const raya=(d,c,w,op=1)=>`<path d="${d}" fill="none" ${o(c,w)}${op<1?` opacity="${op}"`:''}/>`;
export const forma=(d,f,w=3.5)=>`<path d="${d}" fill="${f}" ${o(D,w)}/>`;
export const sombra=(x,y,rx,ry=9)=>`<ellipse cx="${x+4}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2A1206" opacity=".36"/>`;
// Dibujo de la lista de utensilios, con su sombra de apoyo
export const suelto=d=>`${DEGRADADOS}<ellipse cx="3" cy="56" rx="38" ry="6" fill="#5A2E0C" opacity=".28"/>${d}`;
// Chorro de líquido, con su borde y su brillo
export const chorro=(d,c,w)=>raya(d,'#4A2412',w+4,.35)+raya(d,c,w)+raya(d,'#fff',w*.2,.55);

/* ================= Escena ================= */
// dentro: lo que está sobre la mesa. lado: la columna de la derecha. ok: el tic, arriba a la izquierda
export const escena=(dentro,lado='',ok=0)=>`${DEGRADADOS}<g transform="translate(0 36)">${dentro}</g>${lado}${listo(ok)}`;
// Texto suelto en una etiqueta clara, tan ancha como haga falta
export const letrero=(x,y,texto,op=1,max=250,letra=36)=>{if(op<=0)return '';const f=Math.min(letra,(max-40)/(texto.length*.6)),w=texto.length*f*.6+44;
  return `<g opacity="${op}"><rect x="${x-w/2}" y="${y-f*.9}" width="${w}" height="${f*1.8}" rx="${f*.9}" fill="#FFF9EA" ${o(D,3)}/>${txt(x,y+f*.35,texto,f,'middle','#111')}</g>`};
// Lista de la derecha: [dibujo, texto, momento]. Con tres o menos va en columna; con más, el dibujo al lado de su texto
export const lista=(t,ic,cosas)=>{if(cosas.length<4)return columna(ic,cosas,t);const alto=480/cosas.length,e=Math.min(.92,alto/122);
  return cosas.map(([d,c,m=0],i)=>{const op=m?Math.min(1,Math.max(0,(t-m)/.05)):1,y=22+alto*(i+.5);return `<g transform="translate(574 ${y}) scale(${e})" opacity="${mez(.4,1,op)}">${ic[d]}</g>${letrero(706,y,c,mez(.75,1,op),172,26)}`}).join('')};
// Reloj con el tiempo que lleva
export const crono=(x,y,k,n,op=1)=>op<=0?'':`<g opacity="${op}" transform="translate(${x} ${y}) scale(1.2)">${reloj(k,n)}</g>`;
// Círculo de aumento con un consejo: no = todavía le falta
export const lupa=(y,op,col,dentro,l1,l2,no)=>op<=0?'':`<g opacity="${Math.min(1,op*2)}"><circle cx="534" cy="${y+6}" r="90" fill="#2A1206" opacity=".35"/><circle cx="530" cy="${y}" r="88" fill="${col}"/>${dentro}<circle cx="530" cy="${y}" r="88" fill="none" ${o(D,6)}/><rect x="628" y="${y-44}" width="164" height="88" rx="24" fill="#FFF9EA" ${o(D,3)}/>${txt(710,y-7,l1,29,'middle',no?'#A32D2D':'#1F5E14')}${txt(710,y+27,l2,29,'middle',no?'#A32D2D':'#1F5E14')}</g>${sello(452,y-60,op,no)}`;

/* ================= Vasos y líquidos ================= */
// Recipiente transparente: el líquido queda siempre horizontal aunque se incline
export function rec(d,cx,cy,ang,e,nivel,col,dentro,id){
  const T=`transform="translate(${cx} ${cy}) rotate(${-ang}) scale(${e})"`;
  return `<clipPath id="${id}"><path ${T} d="${d}"/></clipPath><path ${T} d="${d}" fill="#EEF8FC" fill-opacity=".7"/>
  <g clip-path="url(#${id})">${nivel==null?'':`<rect x="${cx-260}" y="${nivel}" width="520" height="500" fill="${col}"/><rect x="${cx-260}" y="${nivel}" width="520" height="6" fill="#fff" opacity=".5"/>`}${dentro||''}<path ${T} d="${d}" fill="${G('volumen')}"/></g>
  <path ${T} d="${d}" fill="none" ${o(D,5.5/e)}/>`;
}
// Brillo del cristal por dentro, a la izquierda
export const brillo=(d,w=8)=>raya(d,'#fff',w,.65);
// Vaso XL de 400 ml: con el centro en y=294, borde en 142 y fondo en 446
export const VASO_XL='M-74 -152 H74 L58 152 H-58Z';
export const vasoXL=(cx,nivel,col,dentro,id)=>sombra(cx,448,78)+rec(VASO_XL,cx,294,0,1,nivel,col,dentro,id)+brillo(`M${cx-58} 172 L${cx-48} 400`)+brillo(`M${cx+60} 166 L${cx+56} 236`,4);
// Verter de un recipiente a otro: el pico cae siempre sobre la x del chorro. Devuelve si sale
// líquido, el dibujo y dónde está el centro del recipiente
export function verter(d,pico,e,xc,Y,ang,col,colChorro,hasta,medio,id,grosor){
  const r=ang*Math.PI/180,lx=pico[0]*e,ly=pico[1]*e,dx=lx*Math.cos(r)+ly*Math.sin(r),dy=-lx*Math.sin(r)+ly*Math.cos(r);
  const X=xc-dx+4,py=Y+dy,ini=Y-medio,sale=py>ini&&ang<98,niv=ang>=98?null:Math.max(ini,py);
  return [sale,(sale?chorro(`M${xc+4} ${py} Q${xc-3} ${py+8} ${xc-3} ${py+28} V${hasta}`,colChorro,grosor):'')+rec(d,X,Y,ang,e,niv,col,'',id),X];
}
// Pajita negra. d: su recorrido
export const tubo=(d,w=20)=>raya(d,'#1D1A19',w)+raya(d,'#4A4643',w-7)+raya(d,'#A8A19B',3,.9);

/* ================= Hielo ================= */
export const cubo=(x,y,r=0,e=1,op=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})" opacity="${op}"><rect x="-25" y="-25" width="50" height="50" rx="9" fill="${G('cubito')}" fill-opacity=".94" ${o('#2F6E8C',3)}/><rect x="-16" y="-16" width="32" height="32" rx="6" fill="#fff" opacity=".28"/>${raya('M-16 -3V-13Q-16 -16 -13 -16H-3','#fff',4)}${raya('M16 5V12Q16 16 12 16H6','#5FA6C6',3,.8)}</g>`;

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const copo=(e,w)=>[0,60,120].map(a=>`<g transform="rotate(${a}) scale(${e})">${raya('M0 -62V62M-16 -50L0 -34L16 -50M-16 50L0 34L16 50','#2F86B0',w)}</g>`).join('');
export const VASO_FRIO=suelto(`${forma('M-33 -56H33L26 56H-26Z',G('tapa'),3)}${raya('M-24 -44L-18 38','#fff',5,.85)}<g transform="translate(3 2)">${copo(.38,14)}</g>`);
export const VASO_ALTO=suelto(`${forma('M-33 -56H33L26 56H-26Z','#EEF8FC',3)}<path d="M-31 -34H31L26 54H-26Z" fill="${G('tapa')}" opacity=".45"/>${raya('M-24 -44L-18 38','#fff',5,.9)}${txt(4,14,'XL',27,'middle',D)}`);
export const PAJITA=suelto(`<g transform="rotate(18)">${tubo('M0 -54V50',15)}</g>`);
export const CUCHARA=suelto(`<g transform="rotate(18)">${cuchara}</g>`);
export const vasoFrio=(x,y)=>`<g transform="translate(${x} ${y})"><circle cx="3" cy="5" r="80" fill="#2A1206" opacity=".35"/><circle r="78" fill="${G('blancoDentro')}" ${o(D,5)}/>${copo(.92,10)}</g>${letrero(x,y+122,'Vaso frío')}`;
export const CHOCO='#5A2E18', CACAO='#6E3B1E', ACERO=G('acero');
// Vasito medidor con las marcas de los mililitros, de pie o inclinado
export const MEDIDOR='M-32 -40 H32 L25 40 H-25Z';
export const marcasVasito=(x,y,ang)=>`<g transform="translate(${x} ${y}) rotate(${-ang}) scale(1.5)">${[[-28,30],[-12,20],[6,10]].map(([m,n])=>`${raya(`M${-31-(m+40)*-.0875} ${m} h${n===20?18:11}`,D,2.5)}<text x="9" y="${m+5}" font-size="14" text-anchor="middle" fill="${D}">${n}</text>`).join('')}</g>`;
export const vasitoMedidor=col=>suelto(`${forma('M-37 -32H37L29 52H-29Z','#EEF8FC',3)}<path d="M-34 -4H34L28.500 50H-28.500Z" fill="rgb(${col})"/><path d="M-34 -4H34" ${o('#fff',3)} opacity=".6"/><path d="M-37 -32H37L29 52H-29Z" fill="${G('volumen')}"/>${raya('M-34 -4h16M-32 20h11',D,3)}<rect x="-9" y="8" width="34" height="26" rx="8" fill="#FFF9EA" opacity=".92"/>${txt(8,28,'ml',20,'middle',D)}`);

/* ================= Botes y botellas para echar ================= */
// Con el pico arriba, en (0, -58): se inclinan sobre el vaso, así que no llevan sombra
export const BRIK_LECHE=enVuelo(A.leche);
export const BRIK_ZUMO=enVuelo(A.leche).replaceAll('ali-leche','ali-brik-zumo').replaceAll('#8CC4E8','#FFC24E').replaceAll('#3F82B8','#EE7A1E');
export const BOTE_CHOCOLATE=`${forma('M-5 -60H5L10 -34H-10Z',G('loza'),3)}${forma('M-16 -34H16V-24H-16Z',G('mango'),3)}${forma('M-22 -24H22Q28 -18 28 -8V46Q28 56 18 56H-18Q-28 56 -28 46V-8Q-28 -18 -22 -24Z','#6B3820',3)}<rect x="-27" y="-4" width="54" height="38" fill="#FBF1DC"/><path d="M0 -2Q14 16 0 28Q-14 16 0 -2Z" fill="${CHOCO}"/>${raya('M-20 -14V48','#fff',4,.45)}`;
export const boteEspecia=col=>`${forma('M-26 -26H26L30 52H-30Z',col,3)}${forma('M-26 -26Q-26 -50 0 -50Q26 -50 26 -26Z',G('chapa'),3)}${raya('M-12 -36h.1M0 -41h.1M12 -36h.1M0 -31h.1',D,5)}<path d="M-28 2H28L29 34H-29Z" fill="#FBF1DC"/>${rep(9,i=>`<circle cx="${-14+(i*11)%29}" cy="${10+(i*7)%17}" r="${2+i%3}" fill="${col}"/>`)}${raya('M-20 -18L-23 44','#fff',4,.4)}`;
export const botella=col=>`${forma('M-7 -56H7V-26Q22 -18 22 0V48Q22 56 14 56H-14Q-22 56 -22 48V0Q-22 -18 -7 -26Z',`rgb(${col})`,3)}${forma('M-10 -63H10V-49H-10Z',G('mango'),3)}<rect x="-21" y="4" width="42" height="32" fill="#FBF1DC"/><path d="M0 8Q10 20 0 30Q-10 20 0 8Z" fill="rgb(${col})"/>${raya('M-14 -6Q-13 -14 -6 -19M-14 42V48','#fff',4,.75)}`;
export const vapor=(x,y,op,s)=>op<=0?'':[-40,0,40].map((d,i)=>raya(`M${x+d} ${y} q${-16+Math.sin(s*2+i*2)*9} -24 0 -46 t0 -46`,'#FFF6E4',9,op*.85)).join('');
