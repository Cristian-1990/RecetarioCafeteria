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
export const sello=(x,y,k,no)=>k<=0?'':`<g transform="translate(${x} ${y}) scale(${k<.7?k/.7*1.15:mez(1.15,1,(k-.7)/.3)})"><circle r="46" fill="${no?'#A32D2D':'#12923C'}" stroke="#fff" stroke-width="6"/><path d="${no?'M-17 -17 L17 17 M17 -17 L-17 17':'M-21 1 L-6 17 L22 -15'}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>`;
// Recipiente transparente: el líquido queda siempre horizontal aunque se incline
export function rec(d,cx,cy,ang,e,nivel,col,dentro,id){
  const T=`translate(${cx} ${cy}) rotate(${-ang}) scale(${e})`;
  return `<clipPath id="${id}"><path transform="${T}" d="${d}"/></clipPath><path transform="${T}" d="${d}" fill="#fff" fill-opacity=".55"/>
  <g clip-path="url(#${id})">${nivel==null?'':`<rect x="${cx-260}" y="${nivel}" width="520" height="500" fill="${col}" opacity=".93"/><rect x="${cx-260}" y="${nivel}" width="520" height="7" fill="#fff" opacity=".5"/>`}${dentro||''}</g>
  <path transform="${T}" d="${d}" fill="none" stroke="${K}" stroke-width="${8/e}" stroke-linejoin="round"/>`;
}
// Vaso XL de 400 ml: con el centro en y=294, borde en 142 y fondo en 446
export const VASO_XL='M-74 -152 H74 L58 152 H-58Z';
// Verter de un recipiente a otro: el pico cae siempre sobre la x del chorro. Devuelve si sale
// líquido, el dibujo y dónde está el centro del recipiente
export function verter(d,pico,e,xc,Y,ang,col,colChorro,hasta,medio,id,grosor){
  const r=ang*Math.PI/180,lx=pico[0]*e,ly=pico[1]*e,dx=lx*Math.cos(r)+ly*Math.sin(r),dy=-lx*Math.sin(r)+ly*Math.cos(r);
  const X=xc-dx+4,py=Y+dy,ini=Y-medio,sale=py>ini&&ang<98,niv=ang>=98?null:Math.max(ini,py);
  return [sale,(sale?`<path d="M${xc+4} ${py} Q${xc-3} ${py+8} ${xc-3} ${py+28} V${hasta}" fill="none" stroke="${colChorro}" stroke-width="${grosor}" stroke-linecap="round"/>`:'')+rec(d,X,Y,ang,e,niv,col,'',id),X];
}
// Dibujos sueltos y letrero que se repiten en las bebidas
export const VASO_FRIO=`<path d="M-30 -56 H30 L23 56 H-23Z" fill="#E8F4F9" ${st}/><path d="M0 -24 V24 M-21 -12 L21 12 M-21 12 L21 -12" stroke="#3E8FB5" stroke-width="6" stroke-linecap="round"/>`;
export const PAJITA=`<g transform="rotate(18)"><path d="M0 -58 V58" stroke="${K}" stroke-width="17" stroke-linecap="round"/><path d="M-3 -52 V46" stroke="#777" stroke-width="3.5" stroke-linecap="round"/></g>`;
export const vasoFrio=(x,y)=>`<g transform="translate(${x} ${y})" stroke="#3E8FB5" stroke-width="11" stroke-linecap="round" fill="none">${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 -62 V62 M-16 -50 L0 -34 L16 -50 M-16 50 L0 34 L16 50"/>`).join('')}</g>${txt(x,y+116,'Vaso frío',44,'middle')}`;
