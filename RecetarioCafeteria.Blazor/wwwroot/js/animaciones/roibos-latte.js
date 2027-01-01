import { lin, tramo, mez, rep } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G, o } from './tostada-pintada.js';
import { raya, escena, sombra, CUCHARA } from './bebida-pintada.js';
import { ficha } from './bol.js';
import { TAZA, PLATILLO, JARRA_ICONO } from './taza.js';
import { PORTAFILTROS, porta, extraer, cremar, integrar, servir, presentar, enElPlato, ROSETA as ARTE } from './latte.js';

const IC={
 roibos:A.roibos,
 leche:A.leche,
 taza:TAZA,
 plato:PLATILLO,
 portafiltros:PORTAFILTROS,
 cuchara:CUCHARA,
 jarra:JARRA_ICONO
};
const TONO={base:[150,50,20],latte:[214,136,88],crema:[206,116,62],claro:[236,178,134],giro:'#6E240C'};
const ROJOS=['#8E3214','#B4481E','#6A220C'];

// Dos cucharadas colmadas de roibos en el portafiltros
const monton=k=>k<=0?'':`<path d="M-66 2C-50 ${-4-k*10} -30 ${-k*44} 0 ${-k*44}S50 ${-4-k*10} 66 2Z" fill="#A23E1A" ${o('#5A1C08',3)}/>${rep(34,i=>{const x=-52+(i*29)%105,h=k*40*(1-(x/66)**2);return raya(`M${x} ${(-h*((i*7)%10)/10).toFixed(1)}l${i%2?6:-5} ${i%3-2}`,ROJOS[i%3],3)})}`;
function cargar(t,s){
  const u=lin(t,.08,.82),n=u*2,i=Math.min(1,Math.floor(n)),v=n-i,echa=tramo(v,.5,.68),k=u<=0?0:(i+echa)/2,va=tramo(v,.02,.42)*(1-tramo(v,.78,1)),x=mez(400,188,va),y=mez(20,150,va);
  return escena(`${sombra(200,420,140,10)}${`<g transform="translate(170 286) scale(1.7)">${monton(k)}</g>`}${porta(170,286,1.7)}
  ${echa>0&&echa<1&&u<1?rep(16,p=>{const q=(echa*1.6+p*.13)%1;return raya(`M${146+(p*13)%56} ${mez(172,262-k*50,q)}l5 3`,ROJOS[p%3],4.5)}):''}
  ${u>0&&u<1?`<g transform="translate(${x} ${y}) rotate(${-38*echa*(1-tramo(v,.84,1))})">${raya('M26 0L190 -58',D,17)}${raya('M26 0L190 -58','#DCE2E5',10)}<ellipse rx="42" ry="17" fill="${G('acero')}" ${o(D,4)}/>${echa<1?`<path d="M-38 -2C-26 -44 26 -44 38 -2Q0 12 -38 -2Z" fill="#A23E1A" ${o('#5A1C08',3)} opacity="${1-echa}"/>`:''}</g>`:''}`,
  ficha(IC.roibos,'2 cdas.','Colmadas',tramo(t,.04,.1)),lin(t,.9,.95));
}

export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 cargar:{f:cargar,seg:8,quieto:.9,a:'Una cuchara echa dos cucharadas colmadas de roibos en el portafiltros.'},
 extraer:{f:extraer(TONO,IC.roibos,'40 ml','De roibos'),seg:8,quieto:.7,a:'La cafetera extrae unos 40 mililitros de roibos en la taza amarilla.'},
 cremar:{f:cremar(300),seg:11,quieto:.88,a:'Se echan 300 mililitros de leche fresca en la jarra y se crema con el vaporizador. Está lista cuando la jarra quema en la mano, entre 60 y 70 grados.'},
 integrar:{f:integrar(TONO),seg:9,quieto:.5,a:'El chorro de leche cae desde arriba y da vueltas en círculos hasta que todo se integra.'},
 servir:{f:servir(TONO,ARTE),seg:12,quieto:.99,a:'En la crema aparece una roseta. Al final se ve la taza terminada en su plato.'}
};
export const presentacion=presentar(TONO,ARTE);
export const portada=s=>enElPlato(TONO,ARTE)(0,s);
