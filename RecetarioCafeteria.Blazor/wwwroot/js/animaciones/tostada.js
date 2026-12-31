// Lo que comparten las tostadas: el pan, las cremas, lo que llevan encima, el plato negro y los pasos iguales.
import { lin, tramo, mez, color, rep, K, st, pieza, txt, sello } from './comun.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
export const PAN='M-130 10 C-134 -24 -96 -50 -42 -56 C22 -63 88 -55 118 -27 C140 -5 132 31 94 46 C42 63 -54 62 -98 47 C-119 39 -129 27 -130 10Z';
export const rebanada=(miga='#E9C27C',corteza='#9A5B22')=>`<path d="${PAN}" fill="${corteza}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path transform="scale(.87)" d="${PAN}" fill="${miga}"/>${[[-78,-22,8],[-30,-36,6],[18,-24,9],[72,-26,6],[92,10,7],[-96,14,5],[-48,12,8],[4,14,6],[44,26,7],[-20,36,5]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.3}" ry="${r}" fill="#fff" opacity=".45"/>`).join('')}`;
export const rodaja=(x,y,r=0,e=1,o=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})" opacity="${o}"><circle r="28" fill="#C9281C" stroke="${K}" stroke-width="4.5"/><circle r="21" fill="#EE5A42"/>${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M-10 -5 Q0 -21 10 -5 Q0 1 -10 -5Z" fill="#F9A56B"/><path transform="rotate(${a})" d="M-4 -9h.1M4 -9h.1" stroke="#FFE9B8" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`;
export const gajo=(x,y,r=0,e=1,o=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})" opacity="${o}"><path d="M0 -26 L48 2 A56 56 0 0 1 -48 2Z" fill="#4E8F2F" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M0 -20 L41 4 A48 48 0 0 1 -41 4Z" fill="#EAF5C4"/>${[-39,0,39].map(a=>`<path transform="translate(0 -20) rotate(${a})" d="M0 9 L10 37 Q0 45 -10 37Z" fill="#9CC944" stroke="#9CC944" stroke-width="3" stroke-linejoin="round"/>`).join('')}</g>`;
export const miga=(x,y,r=0,e=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-12 -6 L-2 -12 L11 -7 L12 6 L2 12 L-11 7Z" fill="#fff" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`;
export const tarrina=(x,y,e=1,llena=1,tapa=0,dy=0,g=0)=>`<g transform="translate(${x} ${y}) scale(${e})"><path d="M-44 -16 L-35 34 Q0 46 35 34 L44 -16Z" fill="#fff" ${st}/><ellipse cy="-16" rx="44" ry="15" fill="#fff" ${st}/><ellipse cy="-14" rx="37" ry="11" fill="#E6DFCC"/>${llena>0?`<ellipse cy="${-15+(1-llena)*2}" rx="${37*Math.sqrt(llena)}" ry="${11*Math.sqrt(llena)}" fill="#A9C75C" stroke="#7E9C3A" stroke-width="2"/><path d="M-18 -15 Q-6 -22 4 -15 T22 -16" transform="scale(${Math.sqrt(llena)})" fill="none" stroke="#C7DD86" stroke-width="4" stroke-linecap="round"/>`:''}<text y="25" font-size="21" text-anchor="middle" fill="${K}">30 g</text>${tapa>0?`<g opacity="${tapa}" transform="translate(${g*.3} ${-dy}) rotate(${g} 0 -18)"><path d="M-47 -20 V-14 A47 16 0 0 0 47 -14 V-20Z" fill="#111" ${st}/><ellipse cy="-20" rx="47" ry="16" fill="#4A4A4A" ${st}/></g>`:''}</g>`;
// Frasco de especias con su etiqueta
export const frasco=(etiqueta,color,letra=21)=>`<path d="M-28 -28 H28 L32 -14 V44 Q32 54 22 54 H-22 Q-32 54 -32 44 V-14Z" fill="${color}" ${st}/><path d="M-26 -54 H26 V-28 H-26Z" fill="#A32D2D" ${st}/><path d="M-32 -4 H32 V30 H-32Z" fill="#fff" ${st}/><text y="20" font-size="${letra}" text-anchor="middle" fill="${K}">${etiqueta}</text>`;
// Hoja de rúcula
export const hoja=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M0 -28 C8 -26 11 -17 6 -12 C16 -13 18 -3 8 -1 C17 3 14 13 4 11 L2 26 H-2 L-4 11 C-14 13 -17 3 -8 -1 C-18 -3 -16 -13 -6 -12 C-11 -17 -8 -26 0 -28Z" fill="#4E9A3B" stroke="#1C4517" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 -20 V20" stroke="#A6D487" stroke-width="2.5" stroke-linecap="round"/></g>`;
// Biberón de cocina. (0,0) es la punta de la boquilla
export const biberon=`<path d="M-5 0 L-15 -48 H15 L5 0Z" fill="#fff" ${st}/><path d="M-36 -64 H36 V-172 Q36 -186 22 -186 H-22 Q-36 -186 -36 -172Z" fill="#D9662B" ${st}/>${rep(34,i=>`<circle cx="${-28+(i*23)%56}" cy="${-174+(i*37)%102}" r="${3.5+i%3}" fill="${['#3F8A34','#FFF0C2','#8E1F16','#F2B33D','#5FAE45'][i%5]}"/>`)}<path d="M-40 -66 H40 V-48 H-40Z" fill="#fff" ${st}/><path d="M-22 -164 V-92" stroke="#fff" opacity=".55" stroke-width="7" stroke-linecap="round"/>`;
// La rebanada de masa madre de frente: corteza tostada con harina y miga con sus agujeros
export const TOSTADA_SUELTA=`<path d="M-40 52 Q-50 52 -50 42 V2 C-66 -12 -56 -40 -34 -46 C-14 -54 14 -54 34 -46 C56 -40 66 -12 50 2 V42 Q50 52 40 52Z" fill="#A4602A" ${st}/><path d="M-41 38 V-3 C-54 -13 -46 -33 -30 -37 C-12 -44 12 -44 30 -37 C46 -33 54 -13 41 -3 V38 Q41 44 35 44 H-35 Q-41 44 -41 38Z" fill="#F4D9A4"/><path d="M41 -3 V38 Q41 44 35 44 H-35 Q-41 44 -41 38 V32 Q0 40 28 28 Q36 10 41 -3Z" fill="#E8C382"/>${[[-26,-20,7,5,-20],[4,-28,6,4,10],[28,-16,7,5,30],[-10,-6,9,6,15],[18,4,6,5,-10],[-30,10,5,6,0],[-4,20,8,5,-15],[24,24,5,4,20],[-24,30,6,4,10]].map(([x,y,a,b,r])=>`<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="${a}" ry="${b}" fill="#D9AE68"/><ellipse transform="translate(${x+1} ${y+1.5}) rotate(${r})" rx="${a*.7}" ry="${b*.6}" fill="#FBEBC8"/>`).join('')}<path d="M-46 -28 Q-40 -38 -30 -41 M-8 -47 H6 M34 -40 Q44 -35 48 -26" fill="none" stroke="#F6E3C4" stroke-width="4" stroke-linecap="round"/>`;
export const TOSTADA={
 pan:`<g transform="translate(17 -13) rotate(9) scale(.74)">${TOSTADA_SUELTA}</g><g transform="translate(-14 12) rotate(-6) scale(.8)">${TOSTADA_SUELTA}</g>`,
 aguacate:tarrina(-27,-22,.8)+tarrina(29,-20,.8)+tarrina(0,28,.86),
 sesamo:`<path d="M-50 0 H50 C48 34 26 46 0 46 C-26 46 -48 34 -50 0Z" fill="#fff" ${st}/><path d="M-44 0 Q-26 -26 0 -26 Q26 -26 44 0Z" fill="#111" ${st}/>${rep(10,i=>`<ellipse transform="translate(${-30+(i*23)%62} ${-6-(i*7)%13}) rotate(${i*40})" rx="5" ry="2.6" fill="#666"/>`)}${[[-26,-42],[0,-50],[24,-40]].map(([x,y],i)=>`<ellipse transform="translate(${x} ${y}) rotate(${i*50})" rx="7" ry="4" fill="#111"/>`).join('')}`,
 sal:`<path d="M-50 4 H50 C48 36 26 46 0 46 C-26 46 -48 36 -50 4Z" fill="#111" ${st}/><path d="M-44 4 L-30 -18 L-14 -10 L-2 -32 L14 -12 L30 -20 L44 4Z" fill="#F4B1A6" ${st}/><path d="M-20 -4 L-10 -2 M6 -14 L10 0" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${[[-28,-40],[8,-48],[32,-38]].map(([x,y],i)=>`<rect x="-6" y="-6" width="12" height="12" transform="translate(${x} ${y}) rotate(${i*30+15})" fill="#F4B1A6" stroke="${K}" stroke-width="3"/>`).join('')}`,
 lima:gajo(0,2,0,1.1),
 tostador:`<path d="M-44 -30 H-32 V34 H-44Z M32 -30 H44 V34 H32Z" fill="#B9C0C4" ${st} stroke-width="5"/><path d="M-32 -10 H32 V30 H-32Z" fill="#FFE2C4"/><path d="M-28 -7 H28" stroke="#F0501A" stroke-width="7" stroke-linecap="round"/><path d="M-34 24 H34" ${st} stroke-width="5"/><g transform="translate(-16 16) scale(.115 .1)">${rebanada()}</g><g transform="translate(16 16) scale(.115 .1)">${rebanada()}</g><path d="M-54 -50 H54 V-14 H-54Z M-54 32 H54 V50 H-54Z" fill="#D5DADD" ${st}/><path d="M-20 -30 H20" ${st} stroke-width="7"/><circle cx="-40" cy="-32" r="5" fill="#111"/><circle cx="40" cy="-32" r="5" fill="#E2452A"/>`,
 untador:`<g transform="rotate(35)"><path d="M-13 8 V-38 Q-13 -58 1 -58 Q14 -58 14 -38 V8Z" fill="#E5DFD7" ${st}/><path d="M-5 -36 Q-5 -48 1 -50" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M-10 8 H11 V48 Q11 58 0 58 Q-10 58 -10 48Z" fill="#111" ${st}/></g>`,
 plato:`<circle r="54" fill="#111" ${st}/><circle r="37" fill="none" stroke="#666" stroke-width="3"/><path d="M-44 -12 A46 46 0 0 1 -14 -44" fill="none" stroke="#999" stroke-width="4" stroke-linecap="round"/>`
};
const IC=TOSTADA, ic=pieza(TOSTADA);

/* ================= Piezas de la tostada ================= */
export const AZ=[...Array(60)].map((_,i)=>({x:(i*.57+.2)%1-.5,y:(i*.755+.1)%1-.5,r:(i*67)%180}));
export const mesa='<rect x="-2000" y="-2000" width="5000" height="5000" fill="var(--animacion-fondo)"/>';           // vista desde arriba
export const SITIO=[[-84,4],[-28,-8],[28,8],[84,-5]];
// Por dónde pasa el pesto, de lado a lado del pan
export const ZIGZAG=[...Array(17)].map((_,i)=>[-96+i*12,i%2?30:-30]);
// Pesto rosso: aceite rojizo con trocitos de albahaca, queso, piñón y pimiento. k va de 0 a 1
const TROZOS=['#3F8A34','#FFF0C2','#8E1F16','#F2B33D','#5FAE45','#E9672F'];
const enZigzag=u=>{const f=Math.min(15.999,u*16),i=Math.floor(f),v=f-i;return [mez(ZIGZAG[i][0],ZIGZAG[i+1][0],v),mez(ZIGZAG[i][1],ZIGZAG[i+1][1],v)]};
export const hiloPesto=k=>[['#8E3A12',6],['#D9662B',4]].map(([c,w])=>`<path d="M${ZIGZAG.map(q=>q.join(' ')).join(' L')}" pathLength="100" stroke-dasharray="${k*100} 200" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')
  +rep(110,i=>{const u=(i+.5)/110;if(u>k)return '';const [x,y]=enZigzag(u);return `<circle cx="${x+(i*7%5-2)*.9}" cy="${y}" r="${1.5+i%3*.4}" fill="${TROZOS[i%6]}"/>`});
// Tajín: polvo fino, con los granitos muy pequeños
export const TAJIN=['#C8401A','#E8702A','#A92F14','#F4A04A'];
const POLVO=[...Array(230)].map((_,i)=>{const q=Math.sqrt((i*.755+.1)%1),a=i*2.4;return [Math.cos(a)*q*106,Math.sin(a)*q*40]});
// Polvo fino sobre la tostada (tajín, pimentón, semillas). k va de 0 a 1; r: tamaño del grano
export const polvo=(k,tonos,r=1.3,n=POLVO.length)=>POLVO.slice(0,n).map(([x,y],i)=>k*n>i?`<circle cx="${x}" cy="${y}" r="${r+i%3*.45}" fill="${tonos[i%tonos.length]}"/>`:'').join('');
// Hilo fino en ondas (aceite, leche condensada). ondas: cuántas hace; k va de 0 a 1; trazos: [color, grosor]
export const enOnda=(ondas,u)=>[-98+196*u,28*Math.sin(u*ondas*2*Math.PI)];
export const hilo=(ondas,k,trazos)=>k<=0?'':trazos.map(([col,w])=>`<path d="${rep(Math.ceil(k*90)+1,i=>`${i?'L':'M'}${enOnda(ondas,Math.min(k,i/90)).map(v=>v.toFixed(1)).join(' ')} `)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
// Cremas para untar: color, borde y brillo
export const TONOS={quesoCrema:['#FFFDF5','#C9BE9E','#E9E0C6'],aguacate:['#A9C75C','#7E9C3A','#C7DD86'],hummus:['#E6CB94','#B28C4C','#F8EACB'],cacahuete:['#C4823C','#8A5520','#E0AC68']};
// Tostada vista desde arriba. capas y remate: dibujos propios de una receta, debajo y encima del queso. Cada capa va de 0 a 1 (tomate, de 0 a 4 rodajas)
export function tosta(cx,cy,e,rot,id,{crema=0,tomate=0,feta=0,sesamo=0,pesto=0,tajin=0,tono='aguacate',capas='',remate=''}={}){
  let o=rebanada();const [col,borde,brillo]=TONOS[tono];
  if(crema>0)o+=`<clipPath id="${id}"><rect x="-140" y="-80" width="${crema*285}" height="160"/></clipPath><g clip-path="url(#${id})"><path transform="scale(.8)" d="${PAN}" fill="${col}" stroke="${borde}" stroke-width="5"/><path d="M-88 -14 Q-52 -42 -16 -20 T48 -22 T92 -12 M-90 18 Q-50 -6 -10 16 T56 14 T92 18" fill="none" stroke="${brillo}" stroke-width="9" stroke-linecap="round"/></g>`;
  o+=capas;
  SITIO.forEach(([x,y],i)=>{const u=Math.min(1,Math.max(0,tomate-i));if(u>0)o+=rodaja(x,y,i*40,mez(2.2,.94,u*u),Math.min(1,u*2))});
  AZ.slice(0,15).forEach((a,i)=>{const u=Math.min(1,Math.max(0,feta*15-i));if(u>0)o+=miga(a.x*196,a.y*76,a.r,mez(1.8,.6+i%3*.12,u))});
  if(pesto>0)o+=hiloPesto(pesto);
  if(tajin>0)o+=polvo(tajin,TAJIN);
  AZ.slice(12,58).forEach((a,i)=>{if(sesamo*46>i)o+=`<ellipse transform="translate(${-a.x*206} ${a.y*80}) rotate(${a.r*2})" rx="5" ry="2.7" fill="#111"/>`});
  o+=remate;
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${e})">${o}</g>`;
}
export const pareja=(a,b=a)=>tosta(343,182,1.24,-2,'ta',a)+tosta(343,352,1.24,2,'tb',b);

// Cosas que caen desde arriba sobre las dos tostadas
export const lluvia=(k,s,n,f)=>k<=0||k>=1?'':rep(n,i=>{const v=(s*1.3+i*.137)%1,cy=k<.5?182:352;return f(343+((i*i*13+i*67)%250)-125,mez(-30,cy+((i*53)%80)-40,v),v*220+i*40)});
// Los dibujos de la derecha, uno debajo de otro. filas: [dibujo, texto, momento en que aparece, tamaño del texto]
export const columna=(ic,filas,t,hueco=122)=>filas.map(([d,l,m,letra=30],i)=>{const o=mez(.28,1,tramo(t,m,m+.05));return ic(d,704,76+i*hueco,.8,0,o)+txt(704,152+i*hueco,l,letra,'middle',K,o)}).join('');

/* ================= Los pasos comunes ================= */
export function abrir(t,s){
  return [150,326,502].map((x,i)=>{const a=lin(t,.12+i*.2,.34+i*.2),q=a*a*(3-2*a);return tarrina(x,372,1.9,1,1-lin(a,.7,1),q*92,q*50)}).join('')
  +txt(690,300,'x 3',84,'middle')+sello(690,392,lin(t,.84,.92));
}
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
export const tostar=tostarCon((i,c,b)=>rebanada(c,b),()=>ic('pan',664,196,1.5)+txt(664,322,'x 2',62,'middle'));
// Se unta la crema elegida. lado(gasto,t): lo que se ve a la derecha
export const untarCon=(tono,lado)=>(t,s)=>{
  const a=lin(t,.08,.4),b=lin(t,.48,.8),una=t<.45,k=una?a:b,o=tramo(t,.02,.08)*(1-tramo(t,.82,.88)),gasto=(a+b)*1.5;
  return `${mesa}${pareja({tono,crema:a},{tono,crema:b})}<g opacity="${o}" transform="translate(${mez(200,486,k)} ${(una?182:352)+Math.sin(s*7)*24}) rotate(-20) scale(1.7) translate(-17 25)">${IC.untador}<path transform="rotate(35)" d="M-9 -8 V-38 Q-9 -53 1 -53 Q10 -53 10 -38 V-8 Q2 -2 -9 -8Z" fill="${TONOS[tono][0]}"/></g>
  ${lado(gasto,t)}${sello(714,430,lin(t,.88,.95))}`;
};
export const untar=untarCon('aguacate',gasto=>[0,1,2].map(i=>tarrina(714,150+i*96,.98,Math.max(0,1-Math.min(1,Math.max(0,gasto-i))))).join(''));
export const plato=(cx,cy)=>`<ellipse cx="${cx+8}" cy="${cy+12}" rx="236" ry="236" fill="var(--animacion-sombra)"/><circle cx="${cx}" cy="${cy}" r="236" fill="#111"/><circle cx="${cx}" cy="${cy}" r="196" fill="#1E1E1E" stroke="#444" stroke-width="4"/><path d="M${cx-206} ${cy-60} A216 216 0 0 1 ${cx-70} ${cy-203}" fill="none" stroke="#666" stroke-width="8" stroke-linecap="round"/>`;
// Tarro pequeño de sal del Himalaya, visto desde arriba
export const tarro=(x,y,o=1)=>`<g opacity="${o}" transform="translate(${x} ${y})"><circle r="44" fill="#fff" stroke="${K}" stroke-width="7"/><circle r="33" fill="#F4B1A6" stroke="#C96A5C" stroke-width="3"/>${rep(16,i=>{const q=Math.sqrt((i+.5)/16)*27;return `<rect x="-5" y="-5" width="10" height="10" transform="translate(${Math.cos(i*2.4)*q} ${Math.sin(i*2.4)*q}) rotate(${i*33})" fill="#FBD0C8" stroke="#C96A5C" stroke-width="2"/>`})}</g>`;
// Lo que va en el plato negro: las dos tostadas (a y b), el tarro de sal (c) y la lima (d)
export const montado=(lista,cx,cy,a=1,b=1,c=1,d=1,lista2=lista)=>tosta(mez(-260,cx-44,a),cy-68,1.12,mez(-30,-5,a),'pa',lista)+tosta(mez(-260,cx-44,b),cy+72,1.12,mez(30,-5,b),'pb',lista2)
  +(c>0?tarro(cx+158,mez(-80,cy-52,c)):'')+(d>0?gajo(cx+158,mez(640,cy+50,d),mez(160,-12,d),.92):'');
// El plato terminado: entran las tostadas (a y b), la sal (c) y la lima (d), y sale el tic (ok)
export const conSalYLima=(lista,a,b,c,d,ok)=>`${mesa}${plato(290,258)}${montado(lista,290,258,a,b,c,d)}
  ${[['sal','Sal',c],['lima','Lima',d]].map(([n,l,k],i)=>{const o=mez(.28,1,k);return ic(n,660,110+i*150,1,0,o)+txt(660,196+i*150,l,36,'middle',K,o)}).join('')}${sello(660,416,ok)}`;
