import { dibujos as A } from './alimentos-pintados.js';
import { TAZA, PLATILLO, JARRA_ICONO } from './taza.js';
import { TONO_CAFE, PORTAFILTROS, espressos, siropes, leches, integrar, servir, presentar, enElPlato, TULIPA as ARTE } from './latte.js';

// Algo más dorado que los otros capuchinos, por el saborizante
const TONO={...TONO_CAFE,latte:[196,132,66],claro:[224,174,108]};
const IC={
 cafe:A.dobleEspresso,
 sirope:A.siropeVainilla,
 leche:A.leche,
 taza:TAZA,
 plato:PLATILLO,
 portafiltros:PORTAFILTROS,
 jarra:JARRA_ICONO
};

export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 cafe:{f:espressos,seg:9,quieto:.7,a:'La pantalla se parte en dos. A la izquierda, el simple: un espresso. A la derecha, el grande: dos espressos.'},
 sirope:{f:siropes([232,178,84],'10 ml','20 ml'),seg:8,quieto:.5,a:'La pantalla se parte en dos. En el simple se echan 10 mililitros del saborizante elegido; en el grande, 20.'},
 cremar:{f:leches(150,300),seg:11,quieto:.3,a:'Se echan 150 mililitros, para el simple, o 300, para el grande, de leche fresca en la jarra y se crema con el vaporizador. Está lista cuando la jarra quema en la mano, entre 60 y 70 grados.'},
 integrar:{f:integrar(TONO),seg:9,quieto:.5,a:'El chorro de leche cae desde arriba y da vueltas en círculos hasta que todo se integra.'},
 servir:{f:servir(TONO,ARTE),seg:12,quieto:.99,a:'En la crema aparece una tulipa de cinco capas. Al final se ve la taza terminada en su plato.'}
};
export const presentacion=presentar(TONO,ARTE);
export const portada=s=>enElPlato(TONO,ARTE)(0,s);
