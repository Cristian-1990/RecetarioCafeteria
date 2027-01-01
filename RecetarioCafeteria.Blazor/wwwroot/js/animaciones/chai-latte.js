import { dibujos as A } from './alimentos-pintados.js';
import { TAZA, PLATILLO, JARRA_ICONO } from './taza.js';
import { echarSirope, espolvorear, cremar, integrar, servir, presentar, enElPlato, CORAZON as ARTE } from './latte.js';
import { ficha } from './bol.js';
import { tramo } from './comun.js';

const IC={
 sirope:A.siropeChai,
 canela:A.canela,
 leche:A.leche,
 taza:TAZA,
 plato:PLATILLO,
 jarra:JARRA_ICONO
};
const SIROPE=[168,92,36], TONO={base:[140,74,30],latte:[208,152,96],crema:[196,132,74],claro:[232,190,142],giro:'#5E2C0E'};

export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 sirope:{f:echarSirope(SIROPE,IC.sirope,'20 ml','De chai'),seg:8,quieto:.55,a:'Se echan 20 mililitros de saborizante de chai en la taza amarilla.'},
 canela:{f:espolvorear({liquido:SIROPE,cols:['#B5652B','#8E4A1C','#D08A4C'],n:30,lado:t=>ficha(IC.canela,'Canela','Un toque',tramo(t,.06,.12))}),seg:7,quieto:.6,a:'Cae un toque de canela sobre el saborizante.'},
 cremar:{f:cremar(300),seg:11,quieto:.88,a:'Se echan 300 mililitros de leche fresca en la jarra y se crema con el vaporizador. Está lista cuando la jarra quema en la mano, entre 60 y 70 grados.'},
 integrar:{f:integrar(TONO),seg:9,quieto:.5,a:'El chorro de leche cae desde arriba y da vueltas en círculos hasta que todo se integra.'},
 servir:{f:servir(TONO,ARTE),seg:10,quieto:.99,a:'En la crema aparece un corazón. Al final se ve la taza terminada en su plato.'}
};
export const presentacion=presentar(TONO,ARTE);
export const portada=s=>enElPlato(TONO,ARTE)(0,s);
