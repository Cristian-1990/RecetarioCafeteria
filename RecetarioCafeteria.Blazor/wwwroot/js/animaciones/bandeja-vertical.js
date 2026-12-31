// La bandeja de las presentaciones: vertical y vista desde arriba, para enseñar dónde va cada cosa.
// Todo se dibuja ya en su sitio, en una caja de 600 x 800.
import { lin, tramo, mez, rep, txt, sello } from './comun.js';

export const CAJA='0 0 600 800';
export const TINTA='#2A1A12';
export const borde=(g=5)=>`stroke="${TINTA}" stroke-width="${g}" stroke-linejoin="round" stroke-linecap="round"`;

const vetas=[[-150,190],[-118,250],[-84,290],[-48,318],[-14,326],[22,324],[58,312],[92,284],[124,240],[154,184]];
// Colores de la mesa puesta. Rellenos y croissants la pintan con degradados (presentacion-bandejas.js)
const LISA={canto:'#A9602B',madera:'#E2A05C',dentro:'#DB9450',papel:'#EBDCC6',tela:'#FFFCF6',acero:'#C6C0BA'};
const bandejaDe=c=>`<ellipse cx="300" cy="409" rx="226" ry="369" fill="${c.canto}" ${borde(6)}/><ellipse cx="300" cy="400" rx="226" ry="369" fill="${c.madera}" ${borde(6)}/>
 <ellipse cx="300" cy="400" rx="203" ry="344" fill="${c.dentro}" stroke="#B87033" stroke-width="5"/><path d="M104 470 A203 344 0 0 0 496 470" fill="none" stroke="#EDB677" stroke-width="5" stroke-linecap="round"/>
 <path d="${vetas.map(([x,a],i)=>`M${300+x} ${400-a} q${i%2?9:-9} ${a*.5} 0 ${a} t0 ${a}`).join(' ')}" fill="none" stroke="#C67F3F" stroke-width="2.5" stroke-linecap="round" opacity=".75"/>`;

// Mantel: papel de periódico apaisado, casi tan ancho como la bandeja
const renglones=(x,y,w,n)=>rep(n,i=>`<path d="M${x} ${y+i*12} h${i===n-1?w*.6:w-(i*7)%8}" stroke="#AD9C84" stroke-width="5"/>`);
const mantelDe=c=>`<path d="M96 264 H505 V552 H96Z" fill="#7A431C" opacity=".35"/><path d="M96 259 H505 V544 H96Z" fill="${c.papel}" ${borde()}/>
 <text x="114" y="306" font-size="36" fill="#34402F">El Diario</text><path d="M114 319 H290" stroke="#34402F" stroke-width="4"/>
 ${renglones(114,338,62,17)}${renglones(188,338,62,17)}${renglones(262,338,62,17)}${renglones(336,280,58,21)}${renglones(452,336,42,5)}${renglones(400,496,94,4)}
 <path d="M452 286 h32 q0 26 -16 26 q-16 0 -16 -26Z M484 291 q11 0 9 8 q-2 7 -12 6 M446 317 h44" fill="#34402F" stroke="#34402F" stroke-width="3" stroke-linecap="round"/>
 <path d="M400 404 H494 V482 H400Z" fill="#CDBFA6"/><path d="M400 482 V448 h14 v-14 h12 v14 h14 v10 h12 v-22 l9 -12 l9 12 v12 h12 v-14 h12 V482Z" fill="#8B8468"/>`;

// Servilleta blanca cuadrada, girada como un rombo
const servilletaDe=c=>`<path d="M300 34 L449 167 L300 302 L151 167Z" fill="#7A431C" opacity=".3"/><path d="M300 26 L449 159 L300 294 L151 159Z" fill="${c.tela}" ${borde()}/><path d="M168 161 L300 280 L432 161" fill="none" stroke="#EADFD0" stroke-width="4" stroke-linejoin="round"/>`;

// Tenedor recto, con las puntas arriba
const tenedor=`<path d="M393 152 Q393 146 398 146 Q402 146 403 152 L404 222 H411 L412 152 Q412 146 416.5 146 Q421 146 421 152 V222 H429 V152 Q429 146 433.5 146 Q438 146 438 152 L439 222 H446 L447 152 Q448 146 452 146 Q457 146 457 152 L458 238 Q458 268 440 281 Q433 288 434 304 L444 604 Q444 632 425 632 Q406 632 406 604 L416 304 Q417 288 410 281 Q392 268 392 238Z"`;
const tenedorDe=c=>`<g transform="translate(9 9)" opacity=".28">${tenedor} fill="#4A2A12"/></g>${tenedor} fill="${c.acero}" ${borde()}/><path d="M402 236 Q403 258 417 269 M424 306 L417 604" fill="none" stroke="#F4F1ED" stroke-width="6" stroke-linecap="round"/><path d="M448 240 Q447 258 437 268 M431 330 L435 602" fill="none" stroke="#98918B" stroke-width="5" stroke-linecap="round"/>`;

const cuchillo=`<path d="M437 330 V204 Q440 176 456 174 Q470 206 468 330 Q467 338 463 342 L470 606 Q470 630 453 630 Q436 630 436 606 L442 342 Q437 338 437 330Z"`;
const cuchilloDe=c=>`<g transform="translate(8 9)" opacity=".28">${cuchillo} fill="#4A2A12"/></g>${cuchillo} fill="${c.acero}" ${borde()}/><path d="M446 210 V322 M448 356 L445 604" fill="none" stroke="#F4F1ED" stroke-width="6" stroke-linecap="round"/><path d="M461 356 L463 602" fill="none" stroke="#98918B" stroke-width="5" stroke-linecap="round"/>`;
// tenedorJunto: con cuchillo, el tenedor se aparta un poco para que quepan los dos
export const mesaDe=c=>({bandeja:bandejaDe(c),mantel:mantelDe(c),servilleta:servilletaDe(c),cuchilloMesa:cuchilloDe(c),tenedorJunto:`<g transform="translate(395 404) scale(.86 .96) translate(-425 -390)">${tenedorDe(c)}</g>`});
const {bandeja,mantel,servilleta,cuchilloMesa,tenedorJunto}=mesaDe(LISA), cubierto=tenedorDe(LISA);

// Baja hasta la bandeja: llega más grande y se queda en su sitio. v: de 0 a 1; (x,y): su centro
const posar=(v,x,y,d)=>v<=0?'':`<g opacity="${Math.min(1,v*3)}" transform="translate(${x} ${mez(y-70,y,v)}) scale(${mez(1.18,1,v)}) translate(${-x} ${-y})">${d}</g>`;

// Cuchillo de cortar, con la punta en (0,0) y el mango hacia arriba
const DE_CORTAR=`<path d="M0 0 Q-26 -40 -24 -92 V-226 H8 V-20 Q6 -4 0 0Z" fill="#D9D5D0" ${borde()}/><path d="M-1 -30 V-216" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M-26 -226 H10 V-330 Q-8 -346 -26 -330Z" fill="#3A2A22" ${borde()}/><path d="M-8 -254 h.1 M-8 -304 h.1" stroke="#D9D5D0" stroke-width="9" stroke-linecap="round"/>`;
// El cuchillo hace cada corte, uno detrás de otro. c: [x,y,xFin,yFin]; k: de 0 a 1. El mango sale por (x,y)
export const cortar=(cortes,k,t)=>rep(cortes.length,i=>{
  const [x,y,X,Y]=cortes[i],q=lin(k*cortes.length,i,i+.85),vivo=k>0&&k*cortes.length>i&&k*cortes.length<i+1&&k<1;
  const raya=q<=0?'':`<path d="M${x} ${y} L${mez(x,X,q)} ${mez(y,Y,q)}" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/>`;
  if(!vivo)return raya;
  const vai=Math.sin(t*330)*13,a=Math.atan2(Y-y,X-x),g=a*180/Math.PI-90;
  return raya+`<g transform="translate(${X+Math.cos(a)*vai} ${Y+Math.sin(a)*vai}) rotate(${g})">${DE_CORTAR}</g>`;
});
// Marcas de las raciones: se trazan una tras otra. l: [[x,y,X,Y],...]; k: de 0 a 1
export const marcas=(l,k)=>rep(l.length,i=>{const [x,y,X,Y]=l[i],q=lin(k*l.length,i,i+1);return q<=0?'':`<path d="M${x} ${y} L${mez(x,X,q)} ${mez(y,Y,q)}" stroke="${TINTA}" stroke-width="4" stroke-dasharray="11 9"/>`});
// Pasa de un dibujo a otro como quien da la vuelta a una carta. eje: 'x' de lado, 'y' de abajo arriba
export const volcar=(k,a,b,eje)=>{const e=Math.max(.02,Math.abs(1-2*k));return `<g transform="scale(${eje==='x'?`${e} 1`:`1 ${e}`})">${k<.5?a:b}</g>`};

/* La presentación entera: sale la pieza completa, se marca, se corta y la ración pasa a la bandeja.
   entero({marca,corte,saca},t): la pieza completa, sin la ración cuando saca>0
   racion({saca,viaje},t): la ración, que va de su hueco (viaje=0) a la bandeja (viaje=1)
   rotulo: lo que se lee debajo de la pieza; si cambia, una función de t. remate(k,t): lo que se echa al final
   centro: dónde queda la ración. conCuchillo: lleva también cuchillo
   ritmo: para dar más tiempo a una parte, [[momento del bucle, momento de la escena],...]
   puesta: la mesa con otros colores (mesaDe), con el de los cubiertos en acero */
export const presentar=({entero,racion,rotulo,remate,centro:[X,Y],conCuchillo,ritmo=[[0,0],[1,1]],puesta})=>real=>{
  const n=Math.max(1,ritmo.findIndex(([r])=>r>=real)),[r0,e0]=ritmo[n-1],[r1,e1]=ritmo[n],t=mez(e0,e1,lin(real,r0,r1));
  const v=(a,b)=>tramo(t,a,b);
  const marca=lin(t,.05,.15),corte=lin(t,.17,.33),saca=v(.33,.38),viaje=v(.42,.53),posa=v(.65,.7),fuera=v(.38,.44),b=v(.41,.48);
  const alza=viaje*(1-posa),e=1+.09*alza,mesa=puesta||{bandeja,mantel,servilleta,cuchilloMesa},pinta=d=>puesta?d.replace('#C6C0BA',puesta.acero):d;
  return `${fuera<1?`<g opacity="${lin(t,0,.03)*(1-fuera)}" transform="translate(0 ${fuera*110})">${entero({marca,corte,saca},t)}${txt(300,780,typeof rotulo==='function'?rotulo(t):rotulo,40,'middle',TINTA,lin(t,.05,.1))}</g>`:''}
  ${b>0?`<g opacity="${Math.min(1,b*2)}" transform="translate(0 ${mez(200,0,b)})">${mesa.bandeja}</g>`:''}
  ${posar(v(.48,.53),300,400,mesa.mantel)}${posar(v(.53,.58),300,160,mesa.servilleta)}${conCuchillo?posar(v(.57,.62),395,404,pinta(tenedorJunto))+posar(v(.6,.65),453,404,mesa.cuchilloMesa):posar(v(.58,.64),425,390,pinta(cubierto))}
  ${saca>0?`<g transform="translate(${X} ${Y-16*alza}) scale(${e}) translate(${-X} ${-Y})">${racion({saca,viaje},t)}</g>`:''}${remate?remate(lin(t,.72,.8),t):''}${sello(536,74,v(.81,.85))}`;
};

/* La misma bandeja para lo que ya sale hecho: primero la mesa puesta, después la comida y al final el toque.
   comida(cae,cierra): de 0 a 1, cuánto ha llegado y cuánto se ha cerrado. junto(k): lo que va al lado
   remate(k): lo último, como el palillo
   conTenedor: lleva también tenedor. mesa: la bandeja y lo de alrededor, con sus colores (mesaDe) */
export const emplatar=({comida,junto,remate,conTenedor,mesa:{bandeja,mantel,servilleta,cuchilloMesa,tenedorJunto}})=>t=>{
  const v=(a,b)=>tramo(t,a,b),b=v(.01,.09);
  return `<g opacity="${Math.min(1,b*2)}" transform="translate(0 ${mez(200,0,b)})">${bandeja}</g>
  ${posar(v(.09,.16),300,400,mantel)}${posar(v(.15,.22),300,160,servilleta)}${conTenedor?posar(v(.21,.28),395,404,tenedorJunto)+posar(v(.25,.32),453,404,cuchilloMesa):posar(v(.21,.28),430,404,`<g transform="translate(-23 0)">${cuchilloMesa}</g>`)}
  ${comida(lin(t,.34,.44),lin(t,.5,.62))}${junto(lin(t,.63,.77))}${remate?remate(lin(t,.79,.87)):''}${sello(536,74,v(.9,.94))}`;
};
// Servilleta blanca doblada con el tenedor y el cuchillo encima, para poner al lado de un plato. (0,0) es su centro
export const cubiertosEnServilleta=`<g transform="translate(-424 -404)"><path d="M344 146 H516 V680 H344Z" fill="#7A431C" opacity=".25"/><path d="M336 134 H508 V670 H336Z" fill="#FFFCF6" ${borde()}/><path d="M352 150 V654 M492 150 V654" stroke="#EADFD0" stroke-width="4" stroke-linecap="round"/>${tenedorJunto}${cuchilloMesa}</g>`;
