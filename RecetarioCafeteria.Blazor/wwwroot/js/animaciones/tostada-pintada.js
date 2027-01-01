// Las tostadas en estilo pintado: el pan, lo que llevan encima, la tabla de madera, el plato y los pasos iguales.
// Los rellenos y los croissants usan también sus colores, la tabla y el tostador. Las demás recetas siguen con los suyos.
import { lin, tramo, mez, rep, txt, sello } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';

/* ================= Colores y trazos ================= */
export const D='#4A2412';                                                                     // borde marrón
export const o=(c=D,w=5)=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const G=n=>`url(#tp-${n})`;
const paradas=cs=>cs.map((c,i)=>`<stop offset="${i/(cs.length-1)}" stop-color="${c}"/>`).join('');
const lineal=(n,cs,v=1)=>`<linearGradient id="tp-${n}" ${v?'x2="0" y2="1"':''}>${paradas(cs)}</linearGradient>`;
const radial=(n,cs,x=.42,y=.3,r=.75)=>`<radialGradient id="tp-${n}" cx="${x}" cy="${y}" r="${r}">${paradas(cs)}</radialGradient>`;
// Todos los degradados juntos. Van una vez en cada escena, con fondo() o tabla
export const DEGRADADOS=`<defs>${lineal('canto',['#8A4A1C','#5A2C0E'])+lineal('corteza',['#D9964C','#A8622A'],0)+radial('miga',['#FBE2A8','#EDBE72','#D29A4C'],.45,.4,.7)
 +radial('aguacate',['#DDEB9A','#A9CB52','#7DA634'])+radial('hummus',['#FFF0C8','#EFD092','#D3A55C'])+radial('cacahuete',['#E2A860','#BF7C38','#8F5220'])+radial('quesoCrema',['#FFFFFF','#FFF9E8','#E6D6AE'])
 +radial('cherry',['#FFB08C','#F0583C','#D93A25'],.5,.5,.6)+radial('platano',['#F8E08E','#FBEBB0','#FFF6D2'],.5,.5,.6)+radial('arandano',['#A9BCF0','#5268B8','#26326E','#171D47'],.35)+lineal('rucula',['#A5D45E','#5C9E33','#2F6A20'])
 +lineal('hondo',['rgba(74,36,18,0)','rgba(74,36,18,.32)'])+lineal('molde',['#F1F4F5','#C3CBCF','#8C979D'],0)+radial('calor',['#FFF0B8','#FFBE58','#E8761E'],.5,.6,.7)+lineal('palo',['#F6DBA6','#C8934E'],0)
 +radial('nuez',['#F3C98C','#CC8E48','#8E5622'],.35)+radial('pasa',['#9C5A78','#5E2A42','#351324'],.35)+lineal('bizcocho',['#CC7C3C','#AE5E26','#8A4216'])+lineal('cremaTarta',['#FFFEF6','#FFF1CE','#EFD49C'])+radial('cremaArriba',['#FFFFFF','#FFF6DE','#F1DBAC'],.45,.35)
 +lineal('tarta',['#FFFAE8','#FFEFC6','#F2D9A0'])+radial('dulceLeche',['#E9A45C','#C27230','#934A18'],.4,.3)+lineal('galletaMasa',['#D9A05C','#B87B3A','#8E5722'])+lineal('tartaleta',['#EFC27E','#D29048','#9E5E26'])+radial('cremaLimon',['#FFF8BE','#FFE46E','#EFC032'])+radial('merengue',['#FFFFFF','#FFFDF6','#E9DDC6'],.38)
 +radial('limon',['#FFF7A8','#FFDC34','#E3A614'],.35)+lineal('zanahoria',['#FFAE55','#F07E1E','#BE520C'],0)+radial('naranja',['#FFC878','#F68C20','#D2620C'],.35)
 +lineal('cortezaPlatano',['#A96C3C','#8E562C','#6E3F1C'],0)+radial('migaPlatano',['#E2B67E','#CC9558','#AE783E'])+lineal('cortezaCookie',['#E0A45C','#C4843C','#9C6426'],0)+radial('migaCookie',['#FBE4B6','#F0CB8C','#DBAC64'])
 +lineal('cortezaLimon',['#F4CA70','#DDA748','#B47E2C'],0)+radial('migaLimon',['#FFF6C0','#FAE596','#E6C764'])+lineal('glasa',['#FFFFFF','#FFFCEC','#EBE0BC'])+lineal('chocolate',['#8E5632','#5E3219','#3C1C0A'])+radial('migaNegra',['#9C643C','#84502F','#683A20'])
 +lineal('lamina',['#F9F6BE','#DDE48A','#A5C64E'],0)+radial('huevo',['#FFFFFF','#FFFDF4','#E6DBC2'],.4,.35)+radial('yema',['#FFE27A','#FBB21C','#D9780A'],.35)+radial('salsa',['#FFF3A6','#F6D95E','#D9AC2E'],.4)
 +lineal('brote',['#C3E676','#7DBB3E','#3F8A2C'])+lineal('broteMorado',['#C77FBE','#7E3A80','#4F1F55'])+lineal('gajo',['#E9F5AE','#B4DA55'])+lineal('piel',['#6FAF33','#3F7A1C'])
 +lineal('tabla',['#F0C98E','#E0B06C'])+lineal('mango',['#8A5230','#4E2A12'],0)+lineal('acero',['#FFFFFF','#DCE2E5','#A9B2B7'],0)+lineal('chapa',['#F4F7F8','#D3DADD','#A7B0B5'])
 +lineal('volumen',['rgba(255,255,255,.42)','rgba(255,255,255,.06)','rgba(74,36,18,0)','rgba(74,36,18,.2)'],0)+lineal('cubito',['#F6FDFF','#D2EDF7','#9FD2E6'])+lineal('bambu',['#F7E4B8','#E2BB78','#B98744'],0)+lineal('bloque',['#FFFDF4','#FBEBC4'])+radial('natas',['#FFFFFF','#FFF9EC','#E3D2B0'],.35)
 +lineal('negro',['#5A5653','#35312F','#1D1A19'])+radial('negroDentro',['#4A4643','#332F2D','#242120'],.5,.4,.7)+lineal('blanco',['#FFFFFF','#EEF0EF','#C5CBCD'])+radial('blancoDentro',['#FFFFFF','#EDF0F0','#D3D9DB'],.5,.4,.7)
 +lineal('loza',['#FFFFFF','#F3EDE1','#CFC4B0'],0)+radial('salRosa',['#FFDCD0','#F2AE9A','#DB8670'],.45,.4,.7)+radial('cascara',['#FBE3C6','#EDBE90','#C98A58'],.35)+radial('clara',['#FBFBEF','#E9EDD8','#C9D0B4'],.4)+lineal('tapa',['#D9EEF7','#9CC6DB'])
 +lineal('molleteBase',['#E8B56A','#A9682A'])+radial('molleteTapa',['#FFF3D2','#EFC582','#BD7A34'],.35,.3)+radial('york',['#FFD9D2','#F6AFA6','#E28A84'],.5,.45,.6)+radial('pavo',['#FFF4E0','#F3D9B8','#DDB78A'],.5,.45,.6)+lineal('jamon',['#D9534A','#B22A2C','#8A161C'])+lineal('salmon',['#FFA070','#F06A38','#D2521F'])
 +lineal('queso',['#FFE485','#FBC63A','#F0AE22'])+radial('tomate',['#FF9A78','#E5452C','#B9200F'])+radial('atun',['#FBE8CC','#EBC9A0','#C99A68'])+radial('patata',['#FFEFA8','#F6CB4C','#D8982A'],.5,.45,.6)+lineal('bandeja',['#E8B066','#D2924A','#B06F2C'],0)+lineal('bandejaCanto',['#B87434','#6E3A14'])+lineal('papel',['#FBF4E2','#E6D8BC'])+lineal('tela',['#FFFFFF','#E9E2D6'])
 +lineal('gajoCroissant',['#F8C76E','#DB8C34','#A35A1C'])+radial('gajoArriba',['#F9CD7A','#DF9440','#AE6424'],.45,.35,.8)+lineal('croissantBase',['#D98F3C','#8E4A16'])+lineal('mantequilla',['#FFF3A8','#FBDD62','#E3B22E'])+lineal('mermelada',['#FFC06A','#F28A2C','#C95E12'])}</defs>`;
const sombra=(x,y,rx,ry)=>`<ellipse cx="${x+2}" cy="${y+4}" rx="${rx}" ry="${ry}" fill="#2A1206" opacity=".35"/>`;
// En vuelo (inclinado, vertiendo) un dibujo de la despensa no lleva su sombra de apoyo
export const enVuelo=d=>d.replace(/<ellipse[^>]*opacity="\.28"\/>/,'');

/* ================= Escena ================= */
export const X=330, Y1=158, Y2=366, E=1.42;                                                 // dónde van las dos tostadas y su tamaño
export const altura=una=>una?Y1:Y2;
// Tabla de cortar vista desde arriba. La mesa de madera del local la pone el CSS (paso.fondo)
export const tabla=`${DEGRADADOS}<rect x="52" y="42" width="556" height="476" rx="38" fill="#2A1206" opacity=".45"/><rect x="52" y="24" width="556" height="478" rx="38" fill="${G('tabla')}" ${o(D,6)}/><rect x="70" y="42" width="520" height="442" rx="26" fill="none" stroke="#B9813E" stroke-width="4"/><path d="M92 108Q320 88 568 114M88 262Q300 282 572 256M92 432Q314 414 568 438" fill="none" stroke="#CF9C58" stroke-width="4" stroke-linecap="round"/>`;
export const apoyo=(x,y,rx,ry=14)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2A1206" opacity=".38"/>`;
// Texto en una etiqueta clara, para que se lea sobre la madera
export const etiqueta=(x,y,texto,op=1)=>{const n=texto.length,f=Math.min(30,240/n),w=Math.min(184,Math.max(96,n*f*.6+42));
  return `<g opacity="${op}"><rect x="${x-w/2}" y="${y-24}" width="${w}" height="46" rx="23" fill="#FFF9EA" ${o(D,3)}/>${txt(x,y+f*.33,texto,f,'middle','#111')}</g>`};
export const listo=k=>sello(82,62,k);
// Los dibujos de la derecha con su etiqueta. filas: [dibujo, texto, momento en que aparece]
const REPARTO={1:[[214],1.5],2:[[134,366],1.18],3:[[78,242,406],.92]};
export const columna=(dibujos,filas,t)=>{const [ys,e]=REPARTO[filas.length];
  return filas.map(([d,l,m=0],i)=>{const op=m?tramo(t,m,m+.05):1;return `<g transform="translate(704 ${ys[i]}) scale(${e})" opacity="${mez(.4,1,op)}">${dibujos[d]}</g>${etiqueta(704,ys[i]+56*e+30,l,mez(.75,1,op))}`}).join('')};

/* ================= El pan ================= */
export const PAN='M-130 10C-134 -24 -96 -50 -42 -56C22 -63 88 -55 118 -27C140 -5 132 31 94 46C42 63 -54 62 -98 47C-119 39 -129 27 -130 10Z';
const UNTADO='M-108 8C-114 -14 -86 -20 -78 -34C-56 -48 -30 -38 -8 -46C20 -52 40 -40 66 -42C92 -40 98 -22 110 -14C120 4 104 14 98 28C76 44 52 34 28 44C2 50 -20 40 -48 45C-74 46 -84 32 -98 28C-108 22 -104 14 -108 8Z';
// Puntos repartidos por la rebanada sin amontonarse, siempre los mismos. m: hasta dónde llegan
const puntos=(n,m)=>{const l=[];for(let i=0;l.length<n;i++){const x=(.5+i*.7549)%1*2-1,y=(.5+i*.5698)%1*2-1;if(x*x+y*y<1)l.push([+(x*128*m).toFixed(1),+(y*54*m).toFixed(1)])}return l};
const MIGA=puntos(34,.84).map(([x,y],i)=>`M${x} ${y}h${2+i%4}`).join('');
// miga y corteza: colores, para cuando se está tostando
export const rebanada=(miga=G('miga'),corteza=G('corteza'))=>`<ellipse cx="6" cy="33" rx="126" ry="44" fill="#1E0C04" opacity=".4"/><path d="${PAN}" transform="translate(0 17)" fill="${G('canto')}" ${o(D,3.5)}/><path d="M-120 42Q-60 72 10 73T112 48" fill="none" ${o('#B87238',3)} opacity=".6"/><path d="${PAN}" fill="${corteza}" ${o(D,3.5)}/><path d="${PAN}" transform="scale(.91 .88)" fill="${miga}"/><path d="${MIGA}" fill="none" ${o('#BF8238',3.4)} opacity=".75"/><path d="M-120 -8C-114 -30 -82 -44 -44 -50" fill="none" ${o('#FFE3B0',4)} opacity=".7"/>`;
// Cremas: borde, sombra de las ondas y brillo. El relleno es el degradado con su nombre
export const TONOS={aguacate:['#4F7420','#5C8428','#fff'],hummus:['#8A5A22','#A8752C','#fff'],cacahuete:['#5E3210','#7A4314','#FFDDA8'],quesoCrema:['#A89468','#C9B78C','#fff'],tomate:['#7A160C','#9C1D10','#FFC2A8'],atun:['#7E5630','#A8784A','#fff']};
const untado=tono=>{const [borde,som,luz]=TONOS[tono];return `<path d="${UNTADO}" transform="translate(1 4)" fill="${som}" opacity=".55"/><path d="${UNTADO}" fill="${G(tono)}" ${o(borde,2.5)}/><path d="M-88 6C-66 -26 -46 22 -20 -6S22 -22 34 2S74 -16 94 2M-70 28C-44 12 -26 36 2 22S48 14 78 22M-58 -26C-34 -38 -10 -22 14 -32S56 -34 78 -24" fill="none" ${o(som,4.5)} opacity=".5"/><path d="M-88 2C-66 -30 -46 18 -20 -10S22 -26 34 -2S74 -20 94 -2M-70 24C-44 8 -26 32 2 18S48 10 78 18M-58 -30C-34 -42 -10 -26 14 -36S56 -38 78 -28" fill="none" ${o(luz,3)} opacity=".6"/>`};

/* ================= Lo que va encima ================= */
const en=(x,y,g,e,d,op=1)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${e})"${op<1?` opacity="${op}"`:''}>${d}</g>`;
// Cada pieza (x, y, giro, tamaño) con su sombra
export const rodaja=(x,y,g=0,e=1,op=1)=>`<g opacity="${op}">${sombra(x,y+3,24*e,20*e)}${en(x,y,g,e,`<ellipse cy="4" rx="24" ry="21" fill="#8E1A10" ${o('#5C0F0B',2.5)}/><ellipse rx="24" ry="21" fill="#D22A1B" ${o('#5C0F0B',2.5)}/><ellipse rx="19.5" ry="16.8" fill="${G('cherry')}"/><g transform="scale(1 .88)">${rep(3,i=>`<g transform="rotate(${i*120})"><path d="M0 -4C-10 -7 -9 -16.5 0 -16.5C9 -16.5 10 -7 0 -4Z" fill="#B9200F"/><path d="M-3.6 -11.5h.1M3.6 -11.5h.1M0 -7.5h.1" ${o('#FFE3A0',4)}/></g>`)}</g><path d="M-19 -8Q-14 -16 -5 -18" fill="none" ${o('#fff',3)} opacity=".7"/>`)}</g>`;
export const platano=(x,y,g=0,e=1,op=1)=>`<g opacity="${op}">${sombra(x,y+3,24*e,20*e)}${en(x,y,g,e,`<ellipse cy="4" rx="23" ry="20" fill="#CFA650" ${o('#7A5210',2.5)}/><ellipse rx="23" ry="20" fill="#FFF6D2" ${o('#7A5210',2.5)}/><ellipse rx="15" ry="12.5" fill="${G('platano')}"/>${rep(3,i=>`<path d="M0 -3V-9" transform="rotate(${i*120})" ${o('#8A5E12',3)}/>`)}${rep(9,i=>`<path d="M0 -13V-16" transform="scale(1 .87) rotate(${i*40})" ${o('#E0BE6A',2)}/>`)}`)}</g>`;
export const miga=(x,y,g=0,e=1)=>`${sombra(x,y+2*e,8*e,5*e)}${en(x,y,g,e,`<path d="M-8 -4L-2 -9L7 -6L9 3L2 8L-7 5Z" fill="#fff" ${o('#6B4A2C',2)}/><path d="M-7 5L-5 0L3 1L9 3L2 8Z" fill="#D9CCB0"/>`)}`;
export const arandano=(x,y,g=0,e=1)=>`${sombra(x,y+7,15*e,8*e)}${en(x,y,g,e*.62,`<circle r="24" fill="${G('arandano')}" ${o('#12163A',4)}/><path d="M0 -13L4 -6L12 -8L8 0L12 7L4 6L0 13L-4 6L-12 7L-8 0L-12 -8L-4 -6Z" fill="#1A2150" stroke="#8FA2DE" stroke-width="2"/>`)}${en(x,y,0,e,`<path d="M-10 -2Q-9 -9 -3 -11" fill="none" ${o('#fff',2.6)} opacity=".7"/>`)}`;
const RUCULA='M0 50C-3 36 -3 28 -3 22C-14 26 -20 18 -15 10C-24 10 -26 -2 -16 -6C-24 -12 -20 -22 -11 -22C-16 -40 -8 -54 0 -56C8 -54 16 -40 11 -22C20 -22 24 -12 16 -6C26 -2 24 10 15 10C20 18 14 26 3 22C3 28 3 36 0 50Z';
export const hoja=(x,y,g=0,e=.46)=>`${en(x+2,y+4,g,e,`<path d="${RUCULA}" fill="#2A1206" opacity=".35"/>`)}${en(x,y,g,e,`<path d="${RUCULA}" fill="${G('rucula')}" ${o('#1F4716',5)}/><path d="M0 46V-42M0 14L-9 8M0 14L9 8M0 -4L-10 -10M0 -4L10 -10M0 -20L-6 -28M0 -20L6 -28" fill="none" ${o('#DDF0AE',3)}/>`)}`;
export const brote=(x,y,g=0,morado=0,e=1.25)=>en(x,y,g,e,`<path d="M1 1Q-3 7 3 13" fill="none" ${o('#3A5218',4)}/><path d="M1 1Q-3 7 3 13" fill="none" ${o('#DCEFB0',1.8)}/><path d="M0 1C-9 2 -14 -5 -12 -11C-4 -11 1 -7 0 1ZM0 1C-1 -7 4 -12 11 -12C13 -5 8 1 0 1Z" fill="${G(morado?'broteMorado':'brote')}" ${o(morado?'#3E1644':'#2C5319',1.8)}/><path d="M-8 -8Q-4 -7 -2 -3M8 -9Q4 -7 2 -3" fill="none" ${o('#fff',1.2)} opacity=".6"/>`);

// Granitos de polvo: un solo trazo por color. k: cuánto ha caído, de 0 a 1
export const motas=(lista,k,tonos,w=2.8)=>{const g=tonos.map(()=>'');lista.forEach(([x,y],i)=>{if(k*lista.length>i)g[i%g.length]+=`M${x} ${y}h.1`});return `<g fill="none" stroke-linecap="round" stroke-width="${w}">${g.map((d,i)=>`<path d="${d}" stroke="${tonos[i]}"/>`).join('')}</g>`};
export const semillas=(lista,k)=>{let a='',b='';lista.forEach(([x,y],i)=>{if(k*lista.length<=i)return;const u=Math.cos(i*2.4),v=Math.sin(i*2.4);a+=`M${(x-u*2.4).toFixed(1)} ${(y-v*2.4).toFixed(1)}l${(u*4.8).toFixed(1)} ${(v*4.8).toFixed(1)}`;b+=`M${(x-u*1.4).toFixed(1)} ${(y-v*1.4-.7).toFixed(1)}l${(u*2).toFixed(1)} ${(v*2).toFixed(1)}`});return `<g fill="none" stroke-linecap="round"><path d="${a}" stroke="#1E1B22" stroke-width="5.4"/><path d="${b}" stroke="#8B8596" stroke-width="1.1"/></g>`};
export const TAJIN=['#D9501E','#8E2A0C','#F58A45'], PIMENTON=['#A81F10','#D23A1C','#7A0F0C'], AMAPOLA=['#3D4A72','#28335A','#6F7FB0'];
const POLVO=puntos(170,.82), SESAMO=puntos(40,.8);
export const polvo=(k,tonos,w)=>k>0?motas(POLVO,k,tonos,w):'';
// Hilo en ondas de lado a lado (pesto, leche condensada, aceite). ondas: cuántas hace; alto: lo que sube y baja
export const enOnda=(ondas,u,alto=34)=>{const x=-97+194*u;return [x,-alto*Math.cos(u*ondas*2*Math.PI)*Math.sqrt(Math.max(.1,1-(x/122)**2))]};
export const hilo=(ondas,k,borde,color,w,alto,puntitos=[])=>{if(k<=0)return '';
  const d=rep(Math.ceil(k*150)+1,i=>`${i?'L':'M'}${enOnda(ondas,Math.min(k,i/150),alto).map(v=>v.toFixed(1)).join(' ')}`),p=(c,a,mas='')=>`<path d="${d}" fill="none" ${o(c,a)} ${mas}/>`;
  return p('#3A1606',w+2,'transform="translate(1 4)" opacity=".38"')+p(borde,w+2.8)+p(color,w)+puntitos.map(([c,a,s])=>p(c,a,`transform="translate(-1 -.8)" stroke-dasharray="${s}"`)).join('')};
export const ONDAS_PESTO=5.5;
const pestoEn=k=>hilo(ONDAS_PESTO,k,'#7A2410','#D4532A',5.6,36,[['#8E1D0E',2.8,'.1 13'],['#FFDFA0',2.4,'.1 17'],['#4F7A28',2.4,'.1 23']]);

/* ================= La tostada ================= */
export const SITIO=[[-78,-2,-10],[-26,6,20],[28,-6,50],[80,2,85]];
const FETA=[[-54,-31,1,10],[52,28,1.05,140],[-2,-31,1.1,100],[-54,30,.95,60],[58,-31,.9,200],[0,36,.8,30],[-101,20,.7,80],[104,-14,.7,20],[-10,-8,.7,40],[72,8,.75,120],[14,22,.8,70],[-76,-10,.7,10],[30,4,.7,50],[-34,10,.75,0]];
// n elementos que van cayendo uno a uno: f recibe cuánto ha caído cada uno, de 0 a 1
export const deUnoEnUno=(lista,n,f)=>lista.map((q,i)=>{const u=Math.min(1,Math.max(0,n-i));return u>0?f(q,u,i):''}).join('');
// capas y remate: dibujos propios de una receta, debajo y encima del queso. Todo va de 0 a 1 (tomate, de 0 a 4 rodajas)
export function tosta(cx,cy,e,g,id,{crema=0,tomate=0,feta=0,sesamo=0,pesto=0,tajin=0,tono='aguacate',capas='',remate=''}={}){
  return `<g transform="translate(${cx} ${cy}) rotate(${g}) scale(${e})">${rebanada()}${crema>0?`<clipPath id="${id}"><rect x="-140" y="-80" width="${crema*280}" height="160"/></clipPath><g clip-path="url(#${id})">${untado(tono)}</g>`:''}${capas}${
    deUnoEnUno(SITIO,tomate,([x,y,r],u)=>rodaja(x,y,r,mez(2.2,1,u*u),Math.min(1,u*2)))}${deUnoEnUno(FETA,feta*FETA.length,([x,y,s,r],u)=>miga(x,y,r,s*mez(2,1,u)))}${
    pestoEn(pesto)}${polvo(tajin,TAJIN)}${sesamo>0?semillas(SESAMO,sesamo):''}${remate}</g>`;
}
export const pareja=(a,b=a)=>tosta(X,Y1,E,-2,'ta',a)+tosta(X,Y2,E,2,'tb',b);
// Cosas que caen desde arriba sobre las dos tostadas
export const lluvia=(k,s,n,f)=>k<=0||k>=1?'':rep(n,i=>{const v=(s*1.3+i*.137)%1,cy=altura(k<.5);return f(X+((i*i*13+i*67)%300)-150,mez(cy-190,cy+((i*53)%80)-40,v),v*220+i*40)});
export const grano=tonos=>(x,y,r)=>`<circle cx="${x}" cy="${y}" r="2.6" fill="${tonos[Math.round(r)%tonos.length]}"/>`;
export const semilla=(x,y,r)=>`<ellipse transform="translate(${x} ${y}) rotate(${r})" rx="7" ry="4" fill="#1E1B22"/>`;

/* ================= Herramientas ================= */
// Cuchillo de cocina de pie, con el filo en y=96
export const cuchilloDePie=(x,y,e=1)=>`<g transform="translate(${x} ${y}) scale(${e})"><path d="M-7 -90H9V96Q-3 78 -7 40Z" fill="${G('acero')}" ${o(D,5)}/><path d="M4 -80V70" ${o('#fff',2.5)} opacity=".8"/><path d="M-11 -166Q0 -174 13 -166V-88H-11Z" fill="${G('mango')}" ${o(D,5)}/><path d="M1 -148h.1M1 -112h.1" ${o('#E9C79A',5)}/></g>`;
const UNTADOR=`<path d="M-13 8V-38Q-13 -58 1 -58Q14 -58 14 -38V8Z" fill="${G('acero')}" ${o(D,3.5)}/><path d="M-6 -34Q-6 -47 0 -50" fill="none" ${o('#fff',4)}/><path d="M-10 8H11V48Q11 58 0 58Q-10 58 -10 48Z" fill="${G('mango')}" ${o(D,3.5)}/><path d="M0 22h.1M0 42h.1" ${o('#E9C79A',4)}/>`;
// Cuchillo de punta redonda con crema en la hoja. (x, y) es la hoja
export const untadorCon=(tono,x,y,op=1)=>op<=0?'':`<g opacity="${op}" transform="translate(${x} ${y}) rotate(15) scale(1.8) translate(0 30)">${UNTADOR}<path d="M-9 -8V-38Q-9 -53 1 -53Q10 -53 10 -38V-8Q2 -2 -9 -8Z" fill="${G(tono)}" ${o(TONOS[tono][0],1.5)}/></g>`;
// Biberón de cocina. (0,0) es la punta de la boquilla
export const biberonDe=(relleno,trocitos='')=>`<path d="M-5 0L-15 -48H15L5 0Z" fill="${G('loza')}" ${o(D,4)}/><path d="M-36 -64H36V-168Q36 -182 22 -182H-22Q-36 -182 -36 -168Z" fill="${relleno}" ${o(D,4)}/>${trocitos}<path d="M-40 -66H40V-48H-40Z" fill="${G('loza')}" ${o(D,4)}/><path d="M-23 -160V-92" ${o('#fff',7)} opacity=".6"/>`;
export const biberonPesto=biberonDe('#D4532A',rep(30,i=>`<circle cx="${-26+(i*23)%54}" cy="${-170+(i*37)%98}" r="${3+i%3}" fill="${['#4F7A28','#FFDFA0','#8E1D0E','#F79A62'][i%4]}"/>`));
// Tarrina de 30 g. llena: de 0 a 1; tapa: si la lleva; dy y g: cuánto se ha levantado
export const tarrina=(x,y,e=1,llena=1,tapa=0,dy=0,g=0)=>`<g transform="translate(${x} ${y}) scale(${e})"><ellipse cx="3" cy="40" rx="42" ry="8" fill="#2A1206" opacity=".35"/><path d="M-44 -16L-35 34Q0 46 35 34L44 -16Z" fill="${G('loza')}" ${o(D,3.5)}/><ellipse cy="-16" rx="44" ry="15" fill="#fff" ${o(D,3.5)}/><ellipse cy="-14" rx="37" ry="11" fill="#D9CDB6"/>${llena>0?`<g transform="translate(0 ${-15+(1-llena)*2}) scale(${Math.sqrt(llena)})"><ellipse rx="37" ry="11" fill="${G('aguacate')}" ${o('#4F7420',2)}/><path d="M-18 0Q-6 -7 4 0T22 -1" fill="none" ${o('#fff',3)} opacity=".6"/></g>`:''}${txt(0,25,'30 g',21,'middle','#111')}${tapa>0?`<g opacity="${tapa}" transform="translate(${g*.3} ${-dy}) rotate(${g} 0 -18)"><path d="M-47 -20V-14A47 16 0 0 0 47 -14V-20Z" fill="#8FB9CE" ${o(D,3.5)}/><ellipse cy="-20" rx="47" ry="16" fill="${G('tapa')}" ${o(D,3.5)}/><path d="M-30 -24Q-16 -31 4 -31" fill="none" ${o('#fff',3.5)}/></g>`:''}</g>`;
// Trozo de lima y tarro pequeño de sal del Himalaya
export const gajo=`<ellipse cx="2" cy="32" rx="46" ry="8" fill="#1E0C04" opacity=".3"/><path d="M0 -26L48 2A56 56 0 0 1 -48 2Z" fill="${G('piel')}" ${o('#24480F',3.5)}/><path d="M0 -19L40 4A48 48 0 0 1 -40 4Z" fill="#F4FAD8"/>${[-39,0,39].map(a=>`<path transform="translate(0 -20) rotate(${a})" d="M0 10L10 37Q0 44 -10 37Z" fill="${G('gajo')}" ${o('#9CC944',2)}/>`).join('')}<path d="M-26 4L-6 -9" ${o('#fff',3)} opacity=".8"/>`;
export const tarroSal=`<ellipse cx="3" cy="38" rx="42" ry="9" fill="#1E0C04" opacity=".35"/><path d="M-40 -10L-32 30Q0 44 32 30L40 -10Z" fill="${G('loza')}" ${o(D,3.5)}/><ellipse cy="-10" rx="40" ry="16" fill="#fff" ${o(D,3.5)}/><ellipse cy="-9" rx="32" ry="11" fill="${G('salRosa')}" ${o('#A85A48',2)}/>${rep(15,i=>{const q=Math.sqrt((i+.5)/15);return `<rect x="-4" y="-4" width="8" height="8" transform="translate(${(Math.cos(i*2.4)*q*25).toFixed(1)} ${(-12+Math.sin(i*2.4)*q*8).toFixed(1)}) rotate(${i*33})" fill="${i%3?'#FFD3C7':'#F7B9A8'}" ${o('#C4705C',1.4)}/>`})}<path d="M-30 6L-27 22" ${o('#fff',4)} opacity=".9"/>`;

// Reloj de cocina con (0,0) en su centro. k: cuánto ha corrido, de 0 a 1
export const reloj=(k,seg)=>{const a=k*Math.PI*2,x=62*Math.sin(a),y=-62*Math.cos(a);return `<ellipse cx="4" cy="8" rx="84" ry="84" fill="#2A1206" opacity=".35"/><circle r="82" fill="${G('loza')}" ${o(D,6)}/><circle r="66" fill="#FFFDF6"/>${k>=1?'<circle r="62" fill="#F6C94A"/>':k>0?`<path d="M0 0V-62A62 62 0 ${k>.5?1:0} 1 ${x} ${y}Z" fill="#F6C94A"/>`:''}${txt(0,12,seg,50,'middle','#111')}${txt(0,38,'seg',24,'middle','#111')}`};

/* ================= Platos ================= */
// Plato visto algo de lado, centrado en (0,0). Mide 294 de ancho
const plato=(n,canto,borde,filo,luz)=>`<ellipse cx="4" cy="17" rx="145" ry="68" fill="#1E0C04" opacity=".35"/><ellipse cy="7" rx="147" ry="70" fill="${canto}" ${o(borde,3)}/><ellipse rx="147" ry="70" fill="${G(n)}" ${o(borde,3)}/><ellipse cy="3" rx="122" ry="55" fill="${G(n+'Dentro')}" stroke="${filo}" stroke-width="2"/><path d="M-138 -14C-124 -42 -92 -56 -58 -62" fill="none" ${o('#fff',5)} opacity="${luz}"/>`;
export const platoNegro=plato('negro','#151211','#120F0E','#6A6460',.45), platoBlanco=plato('blanco','#A9B0B3','#7E7468','#B9C1C4',1);
// Lo que va en el plato negro: las dos tostadas (a y b), el tarro de sal (c) y la lima (d)
export const servido=(lista,a=1,b=1,c=1,d=1)=>platoNegro+(a>0?tosta(mez(-420,-36,a),-42,.66,mez(-30,-5,a),'pa',lista):'')+(b>0?tosta(mez(-420,-22,b),26,.66,mez(30,-5,b),'pb',lista):'')
  +(c>0?`<g transform="translate(95 ${mez(-190,-22,c)}) scale(.52)">${tarroSal}</g>`:'')+(d>0?`<g transform="translate(96 ${mez(200,24,d)}) rotate(${mez(160,-12,d)}) scale(.54)">${gajo}</g>`:'');
export const servidoSolo=(lista,a=1,b=1)=>platoNegro+(a>0?tosta(mez(-420,-8,a),-44,.72,mez(-30,-5,a),'pa',lista):'')+(b>0?tosta(mez(-420,8,b),21,.72,mez(30,-5,b),'pb',lista):'');

/* ================= Los pasos comunes ================= */
const GRANDE='translate(300 270) scale(1.95)';
// El plato terminado: entran las tostadas (a y b), la sal (c) y la lima (d), y sale el tic (ok)
export const conSalYLima=(lista,a,b,c,d,ok)=>`${DEGRADADOS}<g transform="${GRANDE}">${servido(lista,a,b,c,d)}</g>${[['Sal',tarroSal,c,150],['Lima',gajo,d,330]].map(([l,g,k,y])=>`<g transform="translate(704 ${y}) scale(1.15)" opacity="${mez(.4,1,k)}">${g}</g>${etiqueta(704,y+80,l,mez(.75,1,k))}`).join('')}${listo(ok)}`;
export const sinNada=(lista,a,b,ok)=>`${DEGRADADOS}<g transform="translate(400 270) scale(2.2)">${servidoSolo(lista,a,b)}</g>${listo(ok)}`;
export function abrir(t){
  return DEGRADADOS+[140,322,504].map((x,i)=>{const a=lin(t,.12+i*.2,.34+i*.2),q=a*a*(3-2*a);return tarrina(x,300,1.78,1,1-lin(a,.7,1),q*92,q*50)}).join('')+etiqueta(694,300,'x 3')+listo(lin(t,.84,.92));
}
// Tostador de tipo salamandra: la parte de arriba baja con las resistencias encendidas y tuesta el pan de la rejilla
const mezcla=(a,b,q)=>`rgb(${a.map((v,i)=>Math.round(mez(v,b[i],q)))})`;
// pan(q, i): la pieza de cada lado vista desde arriba, si no son rebanadas; lado(t): lo que se ve a la derecha
export const tostarCon=(cuantos,dibujo,otro,lado=()=>`<g transform="translate(694 200) scale(1.5)">${dibujo}</g>${etiqueta(694,320,'x '+cuantos)}`)=>(t,s)=>{
  const cx=300,baja=tramo(t,.06,.2)*(1-tramo(t,.72,.84)),q=tramo(t,.22,.7),h=mez(0,58,baja),on=baja>.5,late=.5+.5*Math.sin(s*6);
  const miga=mezcla([252,240,208],[232,178,98],q),corteza=mezcla([214,160,96],[168,98,42],q),pan=(x,ex,ey,i)=>`<g transform="translate(${x} 322) scale(${ex} ${ey})">${otro?otro(q,i):rebanada(miga,corteza)}</g>`;
  return `${DEGRADADOS}${apoyo(cx,452,262,20)}<rect x="${cx-226}" y="70" width="42" height="330" fill="${G('acero')}" ${o(D,6)}/><rect x="${cx+184}" y="70" width="42" height="330" fill="${G('acero')}" ${o(D,6)}/><rect x="${cx-184}" y="110" width="368" height="280" fill="#6E5648" ${o(D,6)}/><path d="M${cx-180} 114H${cx+180}V170H${cx-180}Z" fill="#2A1206" opacity=".35"/>
  <path d="M${cx-180} ${196+h}H${cx+180}V386H${cx-180}Z" fill="#FF8A3C" opacity="${on?.38+.1*late:0}"/>
  ${rep(12,i=>`<path d="M${cx-165+i*30} 346V362" ${o('#A9B2B7',5)}/>`)}<path d="M${cx-180} 346H${cx+180}" ${o('#D3DADD',7)}/>
  ${cuantos===1?pan(cx,.95,.5):pan(cx-90,.64,otro?.24:.42,0)+pan(cx+90,.64,otro?.24:.42,1)}
  <path d="M${cx-206} 440V450M${cx+206} 440V450" ${o('#2A1206',18)}/><rect x="${cx-240}" y="390" width="480" height="48" rx="8" fill="${G('chapa')}" ${o(D,6)}/>
  <g transform="translate(0 ${h})"><path d="M${cx-150} 192H${cx+150}" ${o(D,20)}/><path d="M${cx-150} 192H${cx+150}" ${o(on?mezcla([240,80,20],[255,150,60],late):'#8A7A70',13)}/><rect x="${cx-240}" y="60" width="480" height="120" rx="18" fill="${G('chapa')}" ${o(D,6)}/><path d="M${cx-212} 82H${cx+60}" ${o('#fff',8)}/><path d="M${cx-90} 142H${cx+90}" ${o(D,20)}/><path d="M${cx-86} 139H${cx+60}" ${o('#8A5230',7)}/><circle cx="${cx-184}" cy="136" r="17" fill="${G('negro')}" ${o(D,4)}/><circle cx="${cx+184}" cy="136" r="15" fill="${on?'#FF5A2C':'#6E2A1C'}" ${o(D,4)}/><path d="M${cx+178} 130h.1" ${o('#fff',6)} opacity=".7"/></g>
  ${lado(t)}${listo(lin(t,.88,.95))}`;
};
export const tostar=tostarCon(2,T.pan);
// Se unta la crema elegida en las dos. lado(gasto): lo que se ve a la derecha
export const untarCon=(tono,lado)=>t=>{
  const a=lin(t,.08,.4),b=lin(t,.48,.8),una=t<.45,k=una?a:b,op=tramo(t,.02,.08)*(1-tramo(t,.82,.88));
  return `${tabla}${pareja({tono,crema:a},{tono,crema:b})}${untadorCon(tono,mez(X-150,X+165,k),altura(una)+Math.sin(k*28)*24,op)}${lado((a+b)*1.5)}${listo(lin(t,.88,.95))}`;
};
export const untar=untarCon('aguacate',gasto=>[0,1,2].map(i=>tarrina(704,112+i*140,1.2,Math.max(0,1-Math.min(1,Math.max(0,gasto-i))))).join(''));

/* ================= Utensilios (caja de 128 x 128) ================= */
const suelo='<ellipse cx="3" cy="54" rx="46" ry="7" fill="#5A2E0C" opacity=".28"/>', util=d=>DEGRADADOS+d;
// Las tres tarrinas de crema de aguacate, para la lista de ingredientes
export const TARRINAS=util(tarrina(-28,-22,.72)+tarrina(28,-22,.72)+tarrina(0,24,.82));
export const UTENSILIOS={
 tostador:util(`${suelo}<path d="M-46 -30H-34V34H-46ZM34 -30H46V34H34Z" fill="${G('acero')}" ${o(D,3)}/><path d="M-34 -14H34V32H-34Z" fill="#7A4A30" ${o(D,3)}/><path d="M-32 -4H32V30H-32Z" fill="#FF8A3C" opacity=".45"/><path d="M-28 -7H28" ${o('#FF6A24',7)}/><path d="M-32 25H32" ${o('#D3DADD',4)}/><g transform="translate(-16 14) scale(.115 .13)">${rebanada()}</g><g transform="translate(16 14) scale(.115 .13)">${rebanada()}</g><rect x="-56" y="-50" width="112" height="36" rx="7" fill="${G('chapa')}" ${o(D,3)}/><path d="M-46 -42H8" ${o('#fff',4)}/><rect x="-56" y="32" width="112" height="19" rx="5" fill="${G('chapa')}" ${o(D,3)}/><path d="M-20 -28H20" ${o(D,8)}/><circle cx="-40" cy="-28" r="5" fill="#35312F"/><circle cx="40" cy="-28" r="5" fill="#FF5A2C" ${o(D,2)}/>`),
 untador:util(`<g transform="rotate(35)">${UNTADOR}</g>`),
 cuchillo:util(`<g transform="rotate(-35)"><path d="M-58 -10H16V12H-30Q-50 8 -58 -10Z" fill="${G('chapa')}" ${o(D,3)}/><path d="M-46 -4H8" ${o('#fff',3)}/><path d="M16 -11H54Q60 0 54 13H16Z" fill="${G('mango')}" ${o(D,3)}/><path d="M27 1h.1M43 1h.1" ${o('#E9C79A',5)}/></g>`),
 plato:util(`<g transform="translate(0 4) scale(.4 .5)">${platoNegro}</g>`),
 platoBlanco:util(`<g transform="translate(0 4) scale(.4 .5)">${platoBlanco}</g>`)
};
