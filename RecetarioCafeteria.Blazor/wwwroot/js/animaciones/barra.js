// Lo que comparten los dibujos del mostrador, para el juego de El intruso.
import { borde } from './bandeja-vertical.js';

// Números repartidos, siempre los mismos
export const azar=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};

// La tabla de madera del mostrador.
export const TABLA=`<path d="M26 338 H414 Q428 338 428 352 V366 Q428 380 414 380 H26 Q12 380 12 366 V352 Q12 338 26 338Z" fill="#A9602B" ${borde(7)}/><path d="M84 236 H400 L428 350 H12Z" fill="#E8BC7E" ${borde(7)}/>`;
export const CAJA_MOSTRADOR='0 0 440 390';
