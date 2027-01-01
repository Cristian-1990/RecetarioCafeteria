import { dibujos as A } from './alimentos-pintados.js';
import { TAZA, PLATILLO, JARRA_ICONO } from './taza.js';
import { TONO_CAFE as TONO, PORTAFILTROS, espressos, espolvorear, motas, leches, integrar, servir, presentar, enElPlato, TULIPA as ARTE } from './latte.js';
import { ficha } from './bol.js';
import { tramo } from './comun.js';

const IC={
 cafe:A.dobleEspresso,
 canela:A.canela,
 leche:A.leche,
 taza:TAZA,
 plato:PLATILLO,
 portafiltros:PORTAFILTROS,
 jarra:JARRA_ICONO
};
// Algo de canela asoma alrededor del dibujo
const QUE={encima:k=>motas(k,['#E8A860','#F0C088'],60,66)};

export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 cafe:{f:espressos,seg:9,quieto:.7,a:'La pantalla se parte en dos. A la izquierda, el simple: un espresso. A la derecha, el grande: dos espressos.'},
 canela:{f:espolvorear({liquido:[150,92,46],cols:['#D9944E','#B5652B','#F0B878'],n:34,lado:t=>ficha(IC.canela,'Canela','Un toque',tramo(t,.06,.12))}),seg:7,quieto:.6,a:'Cae un toque de canela sobre el café.'},
 cremar:{f:leches(150,300),seg:11,quieto:.3,a:'Se echan 150 mililitros, para el simple, o 300, para el grande, de leche fresca en la jarra y se crema con el vaporizador. Está lista cuando la jarra quema en la mano, entre 60 y 70 grados.'},
 integrar:{f:integrar(TONO),seg:9,quieto:.5,a:'El chorro de leche cae desde arriba y da vueltas en círculos hasta que todo se integra.'},
 servir:{f:servir(TONO,ARTE,QUE),seg:12,quieto:.99,a:'En la crema aparece una tulipa de cinco capas. Al final se ve la taza terminada en su plato.'}
};
export const presentacion=presentar(TONO,ARTE,QUE);
export const portada=s=>enElPlato(TONO,ARTE,QUE)(0,s);
