import { lin, tramo, mez, rep, K, st, CUCHARA, pieza, txt, sello } from './comun.js';
import { TARTA } from './bizcocho.js';
import { RELLENO, MITAD, TAPA, BASE, abiertos, abrir, servirRelleno } from './relleno.js';
import { mesa, columna, enOnda, hilo } from './tostada.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
// Loncha fina de jamón vista desde arriba: alargada, con el tocino en un borde y vetas finas. Mide unos 210 x 70
const loncha=`<path d="M-104 -6 C-98 -30 -70 -36 -44 -30 C-20 -40 14 -38 36 -31 C62 -38 92 -28 104 -8 C108 8 96 20 80 20 C62 34 40 26 22 32 C-2 38 -20 26 -42 32 C-64 36 -76 24 -90 20 C-102 16 -108 6 -104 -6Z" fill="#A9332F" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-98 -10 C-90 -27 -68 -31 -44 -25 C-20 -35 14 -33 36 -26 C62 -33 88 -24 98 -10 C78 -22 60 -20 38 -14 C14 -22 -16 -22 -42 -13 C-64 -20 -84 -18 -98 -10Z" fill="#F8E4D2"/><path d="M-84 4 Q-64 -4 -46 4 M-30 -2 Q-10 -9 10 0 M28 4 Q50 -6 74 4 M-60 18 Q-40 10 -22 18 M0 16 Q20 8 42 16" fill="none" stroke="#E9A296" stroke-width="3" stroke-linecap="round"/><path d="M-70 10 Q-54 6 -40 12 M14 24 Q28 20 40 22 M50 12 Q64 8 78 12" fill="none" stroke="#7F1F20" stroke-width="3" stroke-linecap="round"/>`;
const IC={
 mollete:RELLENO.mollete,
 tomate:`<path d="M-52 -4 H52 C50 32 28 46 0 46 C-28 46 -50 32 -52 -4Z" fill="#fff" ${st}/><ellipse cy="-6" rx="52" ry="20" fill="#DB4630" ${st}/><path d="M-32 -8 Q-16 -16 0 -9 T30 -10 M-22 3 Q-4 -4 18 3" fill="none" stroke="#F58A6A" stroke-width="4" stroke-linecap="round"/><path d="M-12 -2h.1M8 -14h.1M26 -2h.1M-30 0h.1" stroke="#FFE3A8" stroke-width="5" stroke-linecap="round"/>`,
 jamon:`<g transform="translate(-2 -21) rotate(-10) scale(.52)">${loncha}</g><g transform="translate(2 21) rotate(-10) scale(.52)">${loncha}</g>`,
 aceite:TARTA.aceite,
 patatas:RELLENO.patatas,
 sierra:RELLENO.sierra,
 cuchara:CUCHARA,
 bandeja:RELLENO.bandeja,
 servilleta:RELLENO.servilleta,
 cuchilloMesa:RELLENO.cuchilloMesa
};
const ic=pieza(IC);

/* ================= Los pasos ================= */
const ORO=[['#B98516',5],['#F2C230',3]];
// Tomate rallado sobre la base. k va de 0 a 1
const tomate=k=>k<=0?'':`<clipPath id="tom"><rect x="-140" y="-80" width="${k*280}" height="160"/></clipPath><g clip-path="url(#tom)"><path transform="scale(.83 .77)" d="${MITAD}" fill="#DB4630" stroke="#A92C1C" stroke-width="5"/><path d="M-84 -18 Q-50 -42 -14 -22 T54 -26 T94 -10 M-88 16 Q-48 -4 -8 16 T58 14 T90 18 M-44 40 Q-10 28 24 40" fill="none" stroke="#F0745A" stroke-width="8" stroke-linecap="round"/>${rep(22,i=>`<ellipse transform="translate(${-90+(i*59)%181} ${-34+(i*37)%69}) rotate(${i*50})" rx="4.5" ry="2.5" fill="#FFE3A8"/>`)}</g>`;
// Las 2 lonchas: n va de 0 a 2
const lonchas=n=>[[-5,-25,-3],[5,23,3]].map(([x,y,r],i)=>{const u=lin(n,i,i+1);return u>0?`<g opacity="${Math.min(1,u*3)}" transform="translate(${x} ${mez(y-190,y,u*u)}) rotate(${r}) scale(${mez(1.15,1,u)})">${loncha}</g>`:''}).join('');
const aceite=(g,v)=>g>0&&v>0?`<g opacity="${v}">${hilo(3,g,ORO)}</g>`:'';

function echarTomate(t,s){
  const k=lin(t,.12,.78),o=tramo(t,.03,.1)*(1-tramo(t,.8,.87));
  return `${mesa}${abiertos(tomate(k))}<g opacity="${o}" transform="translate(${BASE[0]+mez(-104,104,k)} ${BASE[1]-70+Math.sin(s*7)*22}) scale(1.7)">${CUCHARA}</g>
  ${ic('tomate',704,170,1.4)}${txt(704,292,'Tomate',36,'middle')}${sello(704,392,lin(t,.88,.95))}`;
}
// Caen las 2 lonchas y después un chorro de aceite en cada mitad, que se empapa y deja de verse
function poner(t,s){
  const n=lin(t,.06,.4)*2,a=lin(t,.5,.64),b=lin(t,.67,.81),una=t<.655,[x,y]=enOnda(3,una?a:b),[px,py]=una?BASE:TAPA,o=tramo(t,.45,.5)*(1-tramo(t,.81,.85));
  return `${mesa}${abiertos(tomate(1)+lonchas(n)+aceite(a,1-tramo(t,.7,.8)),aceite(b,1-tramo(t,.83,.91)))}
  ${o>0?`<g opacity="${o}"><path d="M${px+x} ${py+y} V${py+y-60}" stroke="#F2C230" stroke-width="4" stroke-linecap="round"/><g transform="translate(${px+x+46} ${py+y-78}) rotate(-110) scale(.9)">${IC.aceite}</g></g>`:''}
  ${columna(ic,[['jamon','2 lonchas',.02],['aceite','Aceite',.45]],t,160)}${sello(704,408,lin(t,.92,.98))}`;
}
// Lo que asoma entre los panes: el tomate y los pliegues del jamón
const ASOMA=`<path d="M-112 -40 H112" stroke="#DB4630" stroke-width="10" stroke-linecap="round"/><path d="M-118 -44 Q-116 -20 -96 -28 Q-84 -14 -66 -28 Q-48 -16 -34 -29 Q-14 -12 2 -28 Q20 -14 38 -28 Q54 -16 70 -28 Q88 -12 100 -28 Q116 -22 118 -44Z" fill="#A9332F" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-100 -38 Q-60 -30 -20 -38 T60 -38 T104 -39" fill="none" stroke="#F6D9C8" stroke-width="5" stroke-linecap="round"/>`;
const servir=servirRelleno(ASOMA);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 abrir:{f:abrir,seg:4,quieto:.96,a:'Un cuchillo de sierra corta el mollete por la mitad y se levanta la tapa.'},
 tomate:{f:echarTomate,seg:4,quieto:.97,a:'Una cuchara extiende el tomate en la base del mollete.'},
 poner:{f:poner,seg:7.5,quieto:.99,a:'Caen dos lonchas de jamón sobre el tomate y después un chorro de aceite en el interior de las dos mitades del pan.'},
 servir:{f:servir,seg:7,quieto:.98,a:'En la bandeja ovalada de madera se ponen el mollete, que se cierra con su tapa, patatas fritas de bolsa, una servilleta y un cuchillo.'}
};
