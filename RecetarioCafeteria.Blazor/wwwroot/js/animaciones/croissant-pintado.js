// Lo que comparten los tres croissants en estilo pintado: de lado, desde arriba y abierto.
// Los colores, la tabla y el tostador son los de las tostadas (tostada-pintada.js).
import { color } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { G, o, tabla, etiqueta, tostarCon } from './tostada-pintada.js';

/* ================= El croissant ================= */
const PAN='#5E2A08', VETA='#8A4614';
const espejo=d=>`${d}<g transform="scale(-1 1)">${d}</g>`;
const gajo=(d,grad)=>`<path d="${d}" fill="${G(grad)}" ${o(PAN,4)}/>`;
const vetas=(d,w=3)=>`<path d="${d}" fill="none" ${o(VETA,w)} opacity=".55"/>`;
const brillos=(d,op=.6)=>`<path d="${d}" fill="none" ${o('#FFF3D0',6)} opacity="${op}"/>`;
// La tapa, de lado, con el corte en y=0
const TAPA_DE_LADO=espejo(gajo('M-128 1C-142 -16 -118 -38 -88 -42C-72 -32 -68 -12 -76 1Z','gajoCroissant')+vetas('M-120 -8Q-108 -20 -92 -26')+gajo('M-92 1C-102 -22 -86 -64 -40 -78C-22 -58 -18 -22 -26 1Z','gajoCroissant')+vetas('M-78 -6Q-76 -34 -56 -54M-56 -4Q-56 -30 -42 -48'))
 +gajo('M-44 1C-54 -28 -50 -64 -36 -80C-16 -92 16 -92 36 -80C50 -64 54 -28 44 1Z','gajoCroissant')+vetas('M-24 -8Q-32 -40 -22 -66M2 -8Q-2 -40 4 -68M26 -8Q32 -38 24 -62')+brillos('M-26 -76Q-6 -85 14 -81M-80 -44Q-72 -58 -58 -64M-116 -24Q-110 -31 -100 -33',.75)+brillos('M62 -62Q72 -56 78 -46',.4);
// De lado, con (0,0) donde se apoya. dentro: lo que asoma; sube y giro: cuánto se levanta la tapa
export const deLado=(dentro='',sube=0,giro=0,tapa=1)=>`<path d="M-124 -43H124C126 -16 98 0 62 0H-62C-98 0 -126 -16 -124 -43Z" fill="${G('croissantBase')}" ${o(PAN,4)}/>${vetas('M-78 -34Q-66 -18 -74 -5M-28 -34Q-20 -18 -26 -4M28 -34Q20 -18 26 -4M78 -34Q66 -18 74 -5',4)}<path d="M-118 -42H118" ${o('#FBE6B4',6)}/>${dentro}
  ${tapa<=0?'':`<g opacity="${tapa}" transform="translate(0 ${-52-sube}) rotate(${giro})">${TAPA_DE_LADO}<path d="M-120 0H120" ${o('#FBE6B4',6)}/></g>`}`;
// Media luna, desde arriba. Mide unos 264 x 160
export const LUNA='M-126 62C-138 4 -92 -76 0 -76C92 -76 138 4 126 62C122 86 92 82 84 58C74 34 42 22 0 22C-42 22 -74 34 -84 58C-92 82 -122 86 -126 62Z';
// Por fuera, con sus gajos
export const entero=espejo(gajo('M-112 -8C-132 10 -138 40 -126 62C-122 86 -92 82 -84 58C-80 46 -74 40 -66 34C-72 14 -90 -2 -112 -8Z','gajoArriba')+vetas('M-116 14Q-102 34 -104 60')+gajo('M-60 -64C-92 -52 -114 -28 -120 -2C-104 8 -90 26 -80 48C-68 34 -50 26 -30 24C-28 -8 -38 -42 -60 -64Z','gajoArriba')+vetas('M-98 -20Q-76 0 -66 26M-76 -40Q-54 -14 -48 18'))
 +gajo('M-66 -62C-46 -80 46 -80 66 -62C52 -40 42 -8 42 26C20 20 -20 20 -42 26C-42 -8 -52 -40 -66 -62Z','gajoArriba')+vetas('M-30 -58Q-22 -20 -22 12M2 -60V12M34 -58Q24 -20 24 12')+brillos('M-34 -67Q-8 -72 18 -69M-104 -24Q-96 -38 -82 -47M-122 34Q-124 22 -119 10M88 -40Q98 -32 103 -22');
// Abierto: la miga de una mitad. q: cuánto está tostada, de 0 a 1; canto: su grosor
const POROS=[[-104,30,7],[-88,-2,9],[-60,-26,8],[-28,-44,9],[4,-28,10],[36,-46,7],[62,-20,9],[92,2,8],[104,34,6],[-40,0,6],[30,2,7],[-108,56,5],[106,58,5],[-6,-56,5]];
export const MIGA='translate(0 -3) scale(.9 .84)';
export const mitad=(dentro='',q=1,canto=12)=>`<path d="${LUNA}" transform="translate(4 ${canto+7})" fill="#1E0C04" opacity=".35"/><path d="${LUNA}" transform="translate(0 ${canto})" fill="${G('croissantBase')}" ${o(PAN,4)}/><path d="${LUNA}" fill="${color([222,156,78],[192,116,44],q)}" ${o(PAN,4)}/><path transform="${MIGA}" d="${LUNA}" fill="${color([254,241,206],[246,208,136],q)}"/><path transform="translate(0 -4) scale(.78 .7)" d="${LUNA}" fill="${G('miga')}" opacity="${.2+.35*q}"/>
  ${POROS.map(([x,y,r])=>`<ellipse transform="rotate(${x*.5} ${x} ${y})" cx="${x*.94}" cy="${y*.9}" rx="${r*1.4}" ry="${r*.7}" fill="${color([236,206,146],[206,144,62],q)}" opacity=".8"/>`).join('')}<path d="M-112 6C-104 -30 -72 -56 -34 -64" fill="none" ${o('#FFF3D6',4)} opacity=".7"/>${dentro}`;

/* ================= En la tabla y en el tostador ================= */
export const CROISSANT=A.croissant;
// Las dos mitades abiertas: la base a la izquierda y la tapa a la derecha
export const abiertos=(base='')=>`${tabla}<g transform="translate(196 236) scale(.92)">${mitad(base)}</g><g transform="translate(464 236) scale(.92)">${mitad()}</g>${etiqueta(196,400,'Base')}${etiqueta(464,400,'Tapa')}`;
// La rejilla se ve muy de lado: la media luna se estira un poco para que no quede aplastada.
// dentro(q, i): lo que lleva cada mitad; miga: cuánto está ya tostada; dibujo y texto: lo que se ve a la derecha
export const alTostador=(dibujo,texto,dentro=()=>'',miga=q=>q)=>tostarCon(2,'',(q,i)=>`<g transform="translate(0 -14) scale(1 1.35)">${mitad(dentro(q,i),miga(q))}</g>`,()=>`<g transform="translate(694 200) scale(1.4)">${dibujo}</g>${etiqueta(694,320,texto)}`);
export const ABRIR={seg:4,quieto:.96,a:'Un cuchillo de sierra corta el croissant por la mitad y se levanta la tapa.'};
