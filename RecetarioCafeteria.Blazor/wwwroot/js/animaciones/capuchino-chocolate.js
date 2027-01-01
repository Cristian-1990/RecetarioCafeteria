import { dibujos as A } from './alimentos-pintados.js';
import { TAZA, PLATILLO, JARRA_ICONO } from './taza.js';
import { TONO_CAFE as TONO, PORTAFILTROS, espressos, espolvorear, motas, borde, leches, integrar, servir, presentar, enElPlato, CISNE as ARTE } from './latte.js';
import { columna } from './tostada-pintada.js';

const IC={
 cafe:A.dobleEspresso,
 chocolate:A.chocolate70,
 colacao:A.colacao,
 leche:A.leche,
 taza:TAZA,
 plato:PLATILLO,
 portafiltros:PORTAFILTROS,
 jarra:JARRA_ICONO
};
const POLVO=['#4A2210','#6E3B1E','#2E1408'];
// El chocolate se queda arriba, alrededor de la leche, y en el borde de la taza
const QUE={encima:k=>motas(k,POLVO,150,58),canto:(k,r)=>borde(k,POLVO,r)};

export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 cafe:{f:espressos,seg:9,quieto:.7,a:'La pantalla se parte en dos. A la izquierda, el simple: un espresso. A la derecha, el grande: dos espressos.'},
 chocolate:{f:espolvorear({liquido:[150,92,46],cols:POLVO,n:150,alBorde:1,lado:t=>columna(IC,[['chocolate','½ negro'],['colacao','½ ColaCao']],t)}),seg:10,quieto:.9,a:'Cae bastante chocolate sobre el café y después por todo el borde de la taza. Es mitad chocolate negro del 70 por ciento y mitad ColaCao.'},
 cremar:{f:leches(150,300),seg:11,quieto:.3,a:'Se echan 150 mililitros, para el simple, o 300, para el grande, de leche fresca en la jarra y se crema con el vaporizador. Está lista cuando la jarra quema en la mano, entre 60 y 70 grados.'},
 integrar:{f:integrar(TONO,{fijo:POLVO,encima:k=>motas(k,POLVO)}),seg:9,quieto:.5,a:'El chorro de leche cae siempre en el mismo punto, sin moverse, para que el chocolate se quede arriba.'},
 servir:{f:servir(TONO,ARTE,QUE),seg:12,quieto:.99,a:'En la crema aparece un cisne, con el chocolate alrededor y en el borde. Al final se ve la taza terminada en su plato.'}
};
export const presentacion=presentar(TONO,ARTE,QUE);
export const portada=s=>enElPlato(TONO,ARTE,QUE)(0,s);
