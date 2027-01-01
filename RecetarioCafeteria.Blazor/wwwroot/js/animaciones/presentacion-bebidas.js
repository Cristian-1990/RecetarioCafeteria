// Presentación de las bebidas: cómo se llena el vaso y el toque final. Es lo ya dibujado en cada receta, sin los rótulos.
import { lin, tramo, mez, txt, sello } from './comun.js';
import { pasos as iceMatcha } from './ice-matcha.js';
import { pasos as iceLatte } from './ice-latte.js';
import { pasos as iceChoco } from './ice-choco.js';
import { pasos as iceCaramel } from './ice-caramel-latte.js';
import { pasos as tonic } from './espresso-tonic.js';
import { pasos as shakerato } from './shakerato.js';
import { pasos as frappe } from './frappe-latte.js';
import { pasos as matchashake } from './matchashake.js';
import { pasos as colacao } from './colacao-frio.js';
import { pasos as capuchino } from './ice-capuchino.js';
import { pasos as chai } from './chai-latte-frio.js';
import { presentacion as matchaLatte } from './matcha-latte.js';
import { presentacion as roibosLatte } from './roibos-latte.js';
import { presentacion as chaiLatte } from './chai-latte.js';
import { presentacion as capuchinoCanela } from './capuchino-canela.js';
import { presentacion as capuchinoChocolate } from './capuchino-chocolate.js';
import { presentacion as capuchinoSappore } from './capuchino-sappore.js';
import { presentacion as chocolateCaliente } from './chocolate-caliente.js';
import { pasos as milkshake } from './milkshake.js';
import { servir as smoothie } from './smoothie.js';

const K='#2A1B12';

// El vaso está siempre en x=310. Los rótulos de la receta quedan a la derecha: se recortan. Se quita su tic, que va en otro sitio,
// y se deshace lo que la receta baja el dibujo (36), para que el vaso se apoye en el suelo.
// hasta: dónde se corta; con JARRA cabe la jarra al volcar y con DIBUJOS no asoman los de la derecha. arriba: desde qué altura se ve
const CAJA='70 -30 440 480';
const JARRA=530, DIBUJOS=475;
const recorte=(dibujo,hasta,arriba=-900)=>`<clipPath id="pb"><rect x="-400" y="${arriba}" width="${hasta+400}" height="1500"/></clipPath><g clip-path="url(#pb)">${dibujo.replace(/<g class="sello".*?<\/g>/g,'').replace('translate(0 36)','translate(0 0)')}</g>`;
const suelo=(o=1)=>`<rect x="-1200" y="450" width="3000" height="600" fill="var(--animacion-suelo, #111)" opacity="${o}"/>`;
const tic=k=>sello(458,30,k);
// El último paso de la receta, sin prisa al final para que se vea terminado
// llena: hasta qué momento se está volcando la jarra
const solo=({servir:{f,seg,a}},llena=0)=>({f:(t,s)=>`${suelo()}${recorte(f(Math.min(.999,t*1.1),s),t*1.1<llena?JARRA:DIBUJOS)}${tic(lin(t,.92,.96))}`,seg:seg*1.15,quieto:.98,caja:CAJA,a});

// El milkshake: pintar y llenar, nata y cacao, y pajita con cuchara. La nata está dibujada 30 más a la derecha
const PARTES=[[0,.42,milkshake.llenar,.9,0,JARRA],[.42,.74,milkshake.nata,.92,-30,DIBUJOS],[.74,1,milkshake.servir,.68,0,DIBUJOS]];
const conNata=(t,s)=>{const [a,b,{f},fin,dx,hasta]=PARTES.find(p=>t<p[1])??PARTES[2];
  return `${suelo()}${recorte(`<g transform="translate(${dx} 0)">${f(Math.min(fin,(t-a)/(b-a)*fin*(b===1?1.25:1)),s)}</g>`,hasta)}${tic(lin(t,.95,.98))}`};

// Los cuatro sabores del smoothie: [nombre, color, pepitas, columna, fila]. El primero que se ve es el de fresa
const SABORES=[['Arándanos','rgb(134,92,164)','#4B2F6B',0,0],['Piña-mango','rgb(250,176,58)','#D98412',0,1],['Piña-coco','rgb(251,234,166)','#D9B84A',1,1],['Fresa-plátano','rgb(243,124,112)','#C9423F',1,0]];
// Empieza un solo vaso y, a medio llenar, se divide en cuatro
function cuatroSabores(real,s){
  const t=Math.min(.999,real*1.08),d=tramo(t,.24,.38),e=mez(1,.43,d);
  return `${suelo(1-d)}${d>0?`<path d="M290 ${mez(210,-20,d)} V${mez(210,440,d)} M${mez(290,84,d)} 210 H${mez(290,496,d)}" stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 12" opacity="${.45*d}"/>`:''}
  ${SABORES.map(([nombre,col,pepitas,c,f])=>d<=0&&nombre!=='Fresa-plátano'?'':`<g transform="translate(${mez(0,(c?400:180)-310*.43,d)} ${mez(0,(f?410:170)-446*.43,d)}) scale(${e})">${d>0?`<path d="M170 446 H450" stroke="${K}" stroke-width="7" stroke-linecap="round" opacity="${d}"/>`:''}${recorte(smoothie(Math.min(t,.83),s,col,pepitas),JARRA,mez(-900,-14,d))}</g>${txt(c?400:180,f?437:197,nombre,25,'middle',K,tramo(t,.34,.42))}`).join('')}
  <g transform="translate(290 14) scale(.75)">${sello(0,0,lin(t,.86,.92))}</g>`;
}

/* ================= Lo que usa la app ================= */
export const pasos={
 icematcha:solo(iceMatcha),
 icelatte:solo(iceLatte),
 icechoco:solo(iceChoco),
 icecaramel:solo(iceCaramel),
 tonic:solo(tonic),
 shakerato:solo(shakerato,1),
 frappe:solo(frappe,1),
 matchalatte:matchaLatte,
 roiboslatte:roibosLatte,
 chailatte:chaiLatte,
 capuchinocanela:capuchinoCanela,
 capuchinochocolate:capuchinoChocolate,
 capuchinosappore:capuchinoSappore,
 chocolatecaliente:chocolateCaliente,
 matchashake:solo(matchashake,1),
 colacao:solo(colacao,1),
 capuchino:solo(capuchino,.6),
 chai:solo(chai,.5),
 milkshake:{f:conNata,seg:18,quieto:.99,caja:CAJA,a:'Se pinta el vaso frío con sirope de chocolate y se llena de batido. Encima van la nata en espiral y el cacao. Al final entran la pajita y una cuchara larga.'},
 smoothie:{f:cuatroSabores,seg:10,quieto:.98,caja:CAJA,a:'El smoothie cae de la jarra en un vaso muy frío. A medio llenar la imagen se divide en cuatro vasos, uno por sabor: arándanos, fresa y plátano, piña y mango, y piña y coco. En cada uno entra una pajita.'}
};
