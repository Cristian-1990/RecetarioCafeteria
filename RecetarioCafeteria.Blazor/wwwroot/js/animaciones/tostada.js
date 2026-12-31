// Piezas que nacieron con las tostadas y siguen usando otras recetas: la tarrina, el tostador, el plato negro y la columna de dibujos.
// Las tostadas de ahora están en tostada-pintada.js.
import { lin, tramo, mez, color, rep, K, st, txt, sello } from './comun.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
export const PAN='M-130 10 C-134 -24 -96 -50 -42 -56 C22 -63 88 -55 118 -27 C140 -5 132 31 94 46 C42 63 -54 62 -98 47 C-119 39 -129 27 -130 10Z';
export const rebanada=(miga='#E9C27C',corteza='#9A5B22')=>`<path d="${PAN}" fill="${corteza}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path transform="scale(.87)" d="${PAN}" fill="${miga}"/>${[[-78,-22,8],[-30,-36,6],[18,-24,9],[72,-26,6],[92,10,7],[-96,14,5],[-48,12,8],[4,14,6],[44,26,7],[-20,36,5]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.3}" ry="${r}" fill="#fff" opacity=".45"/>`).join('')}`;
export const miga=(x,y,r=0,e=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-12 -6 L-2 -12 L11 -7 L12 6 L2 12 L-11 7Z" fill="#fff" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`;
export const tarrina=(x,y,e=1,llena=1,tapa=0,dy=0,g=0)=>`<g transform="translate(${x} ${y}) scale(${e})"><path d="M-44 -16 L-35 34 Q0 46 35 34 L44 -16Z" fill="#fff" ${st}/><ellipse cy="-16" rx="44" ry="15" fill="#fff" ${st}/><ellipse cy="-14" rx="37" ry="11" fill="#E6DFCC"/>${llena>0?`<ellipse cy="${-15+(1-llena)*2}" rx="${37*Math.sqrt(llena)}" ry="${11*Math.sqrt(llena)}" fill="#A9C75C" stroke="#7E9C3A" stroke-width="2"/><path d="M-18 -15 Q-6 -22 4 -15 T22 -16" transform="scale(${Math.sqrt(llena)})" fill="none" stroke="#C7DD86" stroke-width="4" stroke-linecap="round"/>`:''}<text y="25" font-size="21" text-anchor="middle" fill="${K}">30 g</text>${tapa>0?`<g opacity="${tapa}" transform="translate(${g*.3} ${-dy}) rotate(${g} 0 -18)"><path d="M-47 -20 V-14 A47 16 0 0 0 47 -14 V-20Z" fill="#111" ${st}/><ellipse cy="-20" rx="47" ry="16" fill="#4A4A4A" ${st}/></g>`:''}</g>`;
// Frasco de especias con su etiqueta
export const frasco=(etiqueta,color,letra=21)=>`<path d="M-28 -28 H28 L32 -14 V44 Q32 54 22 54 H-22 Q-32 54 -32 44 V-14Z" fill="${color}" ${st}/><path d="M-26 -54 H26 V-28 H-26Z" fill="#A32D2D" ${st}/><path d="M-32 -4 H32 V30 H-32Z" fill="#fff" ${st}/><text y="20" font-size="${letra}" text-anchor="middle" fill="${K}">${etiqueta}</text>`;
// La rebanada de masa madre de frente: corteza tostada con harina y miga con sus agujeros
export const TOSTADA_SUELTA=`<path d="M-40 52 Q-50 52 -50 42 V2 C-66 -12 -56 -40 -34 -46 C-14 -54 14 -54 34 -46 C56 -40 66 -12 50 2 V42 Q50 52 40 52Z" fill="#A4602A" ${st}/><path d="M-41 38 V-3 C-54 -13 -46 -33 -30 -37 C-12 -44 12 -44 30 -37 C46 -33 54 -13 41 -3 V38 Q41 44 35 44 H-35 Q-41 44 -41 38Z" fill="#F4D9A4"/><path d="M41 -3 V38 Q41 44 35 44 H-35 Q-41 44 -41 38 V32 Q0 40 28 28 Q36 10 41 -3Z" fill="#E8C382"/>${[[-26,-20,7,5,-20],[4,-28,6,4,10],[28,-16,7,5,30],[-10,-6,9,6,15],[18,4,6,5,-10],[-30,10,5,6,0],[-4,20,8,5,-15],[24,24,5,4,20],[-24,30,6,4,10]].map(([x,y,a,b,r])=>`<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="${a}" ry="${b}" fill="#D9AE68"/><ellipse transform="translate(${x+1} ${y+1.5}) rotate(${r})" rx="${a*.7}" ry="${b*.6}" fill="#FBEBC8"/>`).join('')}<path d="M-46 -28 Q-40 -38 -30 -41 M-8 -47 H6 M34 -40 Q44 -35 48 -26" fill="none" stroke="#F6E3C4" stroke-width="4" stroke-linecap="round"/>`;
export const TOSTADA={
 sesamo:`<path d="M-50 0 H50 C48 34 26 46 0 46 C-26 46 -48 34 -50 0Z" fill="#fff" ${st}/><path d="M-44 0 Q-26 -26 0 -26 Q26 -26 44 0Z" fill="#111" ${st}/>${rep(10,i=>`<ellipse transform="translate(${-30+(i*23)%62} ${-6-(i*7)%13}) rotate(${i*40})" rx="5" ry="2.6" fill="#666"/>`)}${[[-26,-42],[0,-50],[24,-40]].map(([x,y],i)=>`<ellipse transform="translate(${x} ${y}) rotate(${i*50})" rx="7" ry="4" fill="#111"/>`).join('')}`,
 tostador:`<path d="M-44 -30 H-32 V34 H-44Z M32 -30 H44 V34 H32Z" fill="#B9C0C4" ${st} stroke-width="5"/><path d="M-32 -10 H32 V30 H-32Z" fill="#FFE2C4"/><path d="M-28 -7 H28" stroke="#F0501A" stroke-width="7" stroke-linecap="round"/><path d="M-34 24 H34" ${st} stroke-width="5"/><g transform="translate(-16 16) scale(.115 .1)">${rebanada()}</g><g transform="translate(16 16) scale(.115 .1)">${rebanada()}</g><path d="M-54 -50 H54 V-14 H-54Z M-54 32 H54 V50 H-54Z" fill="#D5DADD" ${st}/><path d="M-20 -30 H20" ${st} stroke-width="7"/><circle cx="-40" cy="-32" r="5" fill="#111"/><circle cx="40" cy="-32" r="5" fill="#E2452A"/>`,
 untador:`<g transform="rotate(35)"><path d="M-13 8 V-38 Q-13 -58 1 -58 Q14 -58 14 -38 V8Z" fill="#E5DFD7" ${st}/><path d="M-5 -36 Q-5 -48 1 -50" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M-10 8 H11 V48 Q11 58 0 58 Q-10 58 -10 48Z" fill="#111" ${st}/></g>`,
 plato:`<circle r="54" fill="#111" ${st}/><circle r="37" fill="none" stroke="#666" stroke-width="3"/><path d="M-44 -12 A46 46 0 0 1 -14 -44" fill="none" stroke="#999" stroke-width="4" stroke-linecap="round"/>`
};

/* ================= Piezas de la tostada ================= */
export const mesa='<rect x="-2000" y="-2000" width="5000" height="5000" fill="var(--animacion-fondo)"/>';           // vista desde arriba
// Tajín: polvo fino, con los granitos muy pequeños
export const TAJIN=['#C8401A','#E8702A','#A92F14','#F4A04A'];

// Los dibujos de la derecha, uno debajo de otro. filas: [dibujo, texto, momento en que aparece, tamaño del texto]
export const columna=(ic,filas,t,hueco=122)=>filas.map(([d,l,m,letra=30],i)=>{const o=mez(.28,1,tramo(t,m,m+.05));return ic(d,704,76+i*hueco,.8,0,o)+txt(704,152+i*hueco,l,letra,'middle',K,o)}).join('');

/* ================= Los pasos comunes ================= */
// Tostador de tipo salamandra: la parte de arriba baja con las resistencias encendidas y tuesta el pan que está en la rejilla
// pan: lo que hay en la rejilla (colores de miga y corteza, y cuánto se ha tostado). lado: lo que se ve a la derecha
export const tostarCon=(pan,lado)=>(t,s)=>{
  const cx=300,baja=tramo(t,.06,.2)*(1-tramo(t,.72,.84)),q=tramo(t,.22,.7),h=mez(0,58,baja),on=baja>.5,c=color([250,232,196],[226,170,92],q),b=color([190,130,70],[140,80,30],q);
  const fuego=on?color([240,80,20],[255,140,60],.5+.5*Math.sin(s*6)):'#7A6A62';
  return `<rect x="${cx-226}" y="70" width="42" height="330" fill="#B9C0C4" stroke="${K}" stroke-width="8"/><rect x="${cx+184}" y="70" width="42" height="330" fill="#B9C0C4" stroke="${K}" stroke-width="8"/><rect x="${cx-184}" y="110" width="368" height="276" fill="#EEF1F2" stroke="${K}" stroke-width="8"/>
  <path d="M${cx-180} ${196+h} H${cx+180} V340 H${cx-180}Z" fill="#FF8A3C" opacity="${on?.22+.06*Math.sin(s*6):0}"/>
  <path d="M${cx-180} 348 H${cx+180}" stroke="${K}" stroke-width="7"/>${rep(12,i=>`<path d="M${cx-165+i*30} 348 V360" stroke="${K}" stroke-width="5"/>`)}
  <g transform="translate(${cx-90} 328) scale(.64 .4)">${pan(0,c,b,q,s)}</g><g transform="translate(${cx+90} 328) scale(.64 .4)">${pan(1,c,b,q,s)}</g>
  <path d="M${cx-240} 390 H${cx+240} V436 H${cx-240}Z" fill="#D5DADD" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M${cx-206} 440 V448 M${cx+206} 440 V448" stroke="${K}" stroke-width="18" stroke-linecap="round"/>
  <g transform="translate(0 ${h})"><path d="M${cx-150} 192 H${cx+150}" stroke="${fuego}" stroke-width="16" stroke-linecap="round"/><path d="M${cx-240} 76 Q${cx-240} 60 ${cx-224} 60 H${cx+224} Q${cx+240} 60 ${cx+240} 76 V180 H${cx-240}Z" fill="#D5DADD" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M${cx-210} 84 H${cx+60}" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M${cx-90} 146 H${cx+90}" stroke="${K}" stroke-width="17" stroke-linecap="round"/><circle cx="${cx-184}" cy="138" r="17" fill="#111"/><circle cx="${cx+184}" cy="138" r="17" fill="${on?'#E2452A':'#111'}"/></g>
  ${lado(t,s)}${sello(664,396,lin(t,.88,.95))}`;
};
export const plato=(cx,cy)=>`<ellipse cx="${cx+8}" cy="${cy+12}" rx="236" ry="236" fill="var(--animacion-sombra)"/><circle cx="${cx}" cy="${cy}" r="236" fill="#111"/><circle cx="${cx}" cy="${cy}" r="196" fill="#1E1E1E" stroke="#444" stroke-width="4"/><path d="M${cx-206} ${cy-60} A216 216 0 0 1 ${cx-70} ${cy-203}" fill="none" stroke="#666" stroke-width="8" stroke-linecap="round"/>`;
