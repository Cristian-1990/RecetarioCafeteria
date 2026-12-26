import { lin, tramo, pieza, txt, sello, verter, HIELOS, BRIK_LECHE, MEDIDOR, marcasVasito, vasitoMedidor, PAJITA } from './comun.js';
import { CAFE, TAZA_CAFE } from './granizado.js';
import { LINEA, vaso, VASO_ALTO, hielo, leche, pajita } from './vaso-hielo.js';

// Igual que el ice matcha, con un doble espresso en lugar del matcha
const TONO={arriba:CAFE,medio:[142,92,56],espuma:[201,154,104]};
const IC={
 hielo:HIELOS,
 leche:BRIK_LECHE,
 cafe:TAZA_CAFE,
 vaso:VASO_ALTO,
 medidor:vasitoMedidor(CAFE),
 pajita:PAJITA
};
const ic=pieza(IC);

function espresso(t,s){
  const cx=310,k=lin(t,.2,.7),o=tramo(t,0,.06)*(1-tramo(t,.74,.82)),giro=t<.7?tramo(t,.06,.2)*30+k*60:99,niv=LINEA-k*17;
  const [,j,X]=verter(MEDIDOR,[-32,-40],1.3,cx,72,giro,`rgb(${CAFE})`,`rgb(${CAFE})`,niv+12,37,'j2',13);
  return `${vaso(cx,s,{nivel:niv,mat:k,tono:TONO})}${o>0?`<g opacity="${o}">${j}<g transform="translate(${X} 72) scale(.867) translate(${-X} -72)">${marcasVasito(X,72,giro)}</g></g>`:''}
  ${ic('cafe',600,180,1.6)}${txt(594,316,'30 ml',58,'middle')}${sello(594,388,lin(t,.84,.92))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 hielo:{f:hielo,seg:7,quieto:.95,a:'Cuatro hielos caen en un vaso alto de 400 mililitros.'},
 leche:{f:leche,seg:9,quieto:.96,a:'La leche llena el vaso con hielos hasta la marca de cuatro quintos.'},
 espresso:{f:espresso,seg:9,quieto:.96,a:'El doble espresso se vierte sobre la leche y forma una capa oscura arriba.'},
 pajita:{f:(t,s)=>pajita(t,s,TONO),seg:7,quieto:.95,a:'Una pajita negra entra en el vaso de ice latte terminado.'}
};
