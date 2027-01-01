// Piezas que usan todas las recetas animadas. Cada dibujo es un texto SVG que calcula el navegador.
// t va de 0 a 1 dentro del bucle; s son los segundos que lleva en marcha.
export const lin=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
export const tramo=(t,a,b)=>{const x=lin(t,a,b);return x*x*(3-2*x)};
export const mez=(a,b,x)=>a+(b-a)*x;
export const color=(a,b,x)=>'rgb('+a.map((v,i)=>Math.round(mez(v,b[i],x)))+')';
export const rep=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');
export const K='#111111';
// Borde negro de los dibujos sueltos
export const st=`stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

// Dibuja una pieza suelta de la receta (n es su nombre en dibujos)
export const pieza=IC=>(n,x,y,e=1,r=0,o=1)=>o<=0?'':`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})" opacity="${o}">${IC[n]}</g>`;
export const txt=(x,y,c,f=44,a='start',col=K,o=1)=>`<text x="${x}" y="${y}" font-size="${f}" text-anchor="${a}" fill="${col}" opacity="${o}">${c}</text>`;
export const vapor=(x,y,o,s)=>o<=0?'':[-40,0,40].map((d,i)=>`<path d="M${x+d} ${y} q${-16+Math.sin(s*2+i*2)*9} -24 0 -46 t0 -46" fill="none" stroke="#A3956A" stroke-width="9" stroke-linecap="round" opacity="${o*.9}"/>`).join('');
// Tic verde, o cruz roja con no=1
export const sello=(x,y,k,no)=>k<=0?'':`<g class="sello" transform="translate(${x} ${y}) scale(${k<.7?k/.7*1.15:mez(1.15,1,(k-.7)/.3)})"><circle r="46" fill="${no?'#A32D2D':'#12923C'}" stroke="#fff" stroke-width="6"/><path d="${no?'M-17 -17 L17 17 M17 -17 L-17 17':'M-21 1 L-6 17 L22 -15'}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>`;
// Recipiente transparente: el líquido queda siempre horizontal aunque se incline
export function rec(d,cx,cy,ang,e,nivel,col,dentro,id){
  const T=`translate(${cx} ${cy}) rotate(${-ang}) scale(${e})`;
  return `<clipPath id="${id}"><path transform="${T}" d="${d}"/></clipPath><path transform="${T}" d="${d}" fill="#fff" fill-opacity=".55"/>
  <g clip-path="url(#${id})">${nivel==null?'':`<rect x="${cx-260}" y="${nivel}" width="520" height="500" fill="${col}" opacity=".93"/><rect x="${cx-260}" y="${nivel}" width="520" height="7" fill="#fff" opacity=".5"/>`}${dentro||''}</g>
  <path transform="${T}" d="${d}" fill="none" stroke="${K}" stroke-width="${8/e}" stroke-linejoin="round"/>`;
}
export const ACERO='#D5D8DB';
// Botella de sirope
export const botella=(nombre,col)=>`<path d="M-7 -56 H7 V-26 Q22 -18 22 0 V48 Q22 56 14 56 H-14 Q-22 56 -22 48 V0 Q-22 -18 -7 -26Z" fill="rgb(${col})" ${st}/><rect x="-10" y="-63" width="20" height="14" rx="3" fill="${K}"/><rect x="-22" y="4" width="44" height="32" fill="#fff" stroke="${K}" stroke-width="3"/><text y="25" font-size="10.5" text-anchor="middle" fill="${K}">${nombre}</text><path d="M-13 -8 Q-12 -16 -5 -20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
export const CUCHARA=`<g transform="rotate(18)"><path d="M0 -58 V26" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M0 -58 V26" stroke="${ACERO}" stroke-width="5" stroke-linecap="round"/><ellipse cy="40" rx="13" ry="20" fill="${ACERO}" ${st}/></g>`;
