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
// Hielo
export const cubo=(x,y,r=0,e=1,o=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})" opacity="${o}"><rect x="-25" y="-25" width="50" height="50" rx="9" fill="#D3ECF5" fill-opacity=".9" ${st}/><path d="M-14 -4 V-14 H-3 M15 6 V14 H8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
export const HIELOS=cubo(-25,-24,-8)+cubo(27,-26,7)+cubo(-27,28,5)+cubo(26,27,-9);
export const CHOCO='#5A2E18', CACAO='#6E3B1E', ACERO='#D5D8DB';
// Vasito medidor con las marcas de los mililitros, de pie o inclinado
export const MEDIDOR='M-32 -40 H32 L25 40 H-25Z';
export const marcasVasito=(x,y,ang)=>`<g transform="translate(${x} ${y}) rotate(${-ang}) scale(1.5)">${[[-28,30],[-12,20],[6,10]].map(([m,n])=>`<path d="M${-31-(m+40)*-.0875} ${m} h${n===20?18:11}" stroke="${K}" stroke-width="3.5"/><text x="9" y="${m+5}" font-size="14" text-anchor="middle" fill="${K}">${n}</text>`).join('')}</g>`;
// Botes y botellas
export const BRIK_LECHE=`<path d="M-30 -20 L-20 -46 H20 L30 -20 V54 H-30Z" fill="#fff" ${st}/><path d="M-30 -20 H30 M-20 -46 V-58 H20 V-46" fill="none" ${st}/><path d="M-30 2 H30 V34 H-30Z" fill="#111"/><text y="25" font-size="19" text-anchor="middle" fill="#fff">leche</text>`;
export const BOTE_CHOCOLATE=`<path d="M-5 -60 H5 L10 -34 H-10Z" fill="#fff" ${st}/><path d="M-16 -34 H16 V-24 H-16Z" fill="${K}" ${st}/><path d="M-22 -24 H22 Q28 -18 28 -8 V46 Q28 56 18 56 H-18 Q-28 56 -28 46 V-8 Q-28 -18 -22 -24Z" fill="${CHOCO}" ${st}/><path d="M0 -2 Q16 18 0 30 Q-16 18 0 -2Z" fill="#fff"/>`;
export const boteEspecia=(nombre,col)=>`<path d="M-26 -26 H26 L30 52 H-30Z" fill="${col}" ${st}/><path d="M-26 -26 Q-26 -50 0 -50 Q26 -50 26 -26Z" fill="${ACERO}" ${st}/><path d="M-12 -36h.1M0 -41h.1M12 -36h.1M0 -31h.1" ${st} stroke-width="5"/><path d="M-28 4 H28 L29 32 H-29Z" fill="#fff"/><text y="25" font-size="${nombre.length>5?14.5:17}" text-anchor="middle" fill="${K}">${nombre}</text>`;
export const BOTE_CACAO=boteEspecia('cacao',CACAO);
export const botella=(nombre,col)=>`<path d="M-7 -56 H7 V-26 Q22 -18 22 0 V48 Q22 56 14 56 H-14 Q-22 56 -22 48 V0 Q-22 -18 -7 -26Z" fill="rgb(${col})" ${st}/><rect x="-10" y="-63" width="20" height="14" rx="3" fill="${K}"/><rect x="-22" y="4" width="44" height="32" fill="#fff" stroke="${K}" stroke-width="3"/><text y="25" font-size="10.5" text-anchor="middle" fill="${K}">${nombre}</text><path d="M-13 -8 Q-12 -16 -5 -20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
export const vasitoMedidor=col=>`<path d="M-34 -26 H34 L26 44 H-26Z" fill="#fff" ${st}/><path d="M-31 -2 H31 L26 41 H-26Z" fill="rgb(${col})"/><path d="M-32 -2 h18 M-30 20 h12" stroke="${K}" stroke-width="4"/><text x="8" y="25" font-size="22" text-anchor="middle" fill="${K}">ml</text><path d="M-34 -26 H34 L26 44 H-26Z" fill="none" ${st}/>`;
export const CUCHARA=`<g transform="rotate(18)"><path d="M0 -58 V26" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M0 -58 V26" stroke="${ACERO}" stroke-width="5" stroke-linecap="round"/><ellipse cy="40" rx="13" ry="20" fill="${ACERO}" ${st}/></g>`;
