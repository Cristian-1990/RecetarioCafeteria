// Tartas redondas de las presentaciones: la tarta entera vista desde arriba y su porción en triángulo.
import { lin, mez, rep } from './comun.js';
import { CAJA_MOSTRADOR } from './barra.js';
import { borde, cortar, marcas } from './bandeja-vertical.js';
import { G } from './tostada-pintada.js';
import { MOSTRADOR, presentarPintada } from './tarta-pintada.js';

// La porción ya servida, con la punta hacia abajo
const IZQ=[152,344], DER=[380,332], PUNTA=[280,566], ALTO=84;
// Cuchillo de cortar con los colores pintados
export const cortarPintado=(c,k,t)=>cortar(c,k,t).replaceAll('fill="#D9D5D0"',`fill="${G('acero')}"`).replaceAll('fill="#3A2A22"',`fill="${G('mango')}"`);
// La tarta entera
const CX=300, CY=430, R=214, RAD=Math.PI/180;
const en=(g,r=R)=>[CX+Math.sin(g*RAD)*r,CY-Math.cos(g*RAD)*r];

const contorno=`M${IZQ[0]} ${IZQ[1]} Q${IZQ[0]-3} 326 170 322 Q266 304 362 312 Q381 313 ${DER[0]} ${DER[1]} L${PUNTA[0]+7} ${PUNTA[1]-12} Q${PUNTA[0]} ${PUNTA[1]+4} ${PUNTA[0]-7} ${PUNTA[1]-12}Z`;
// Una franja del corte, de a hasta la punta. y0 e y1: de 0 (arriba) a 1 (abajo); alto: cuánto se ve del corte
const banda=(a,y0,y1,c,alto)=>`<path d="M${a[0]} ${a[1]+y0*alto} L${PUNTA[0]} ${PUNTA[1]+y0*alto} V${PUNTA[1]+y1*alto} L${a[0]} ${a[1]+y1*alto}Z" fill="${c}"/>`;
// Punto del corte: u, de fuera a la punta; w, de arriba a abajo
const punto=(a,u,w,alto)=>[mez(a[0],PUNTA[0],u),mez(a[1],PUNTA[1],u)+w*alto];

/* capas: [y0,y1,colorIzquierda,colorDerecha]. arriba: color de encima. adorno: dibujo de encima de la porción.
   migas(punto): lo que se ve en el corte. encima: pieza que lleva cada ración, como la nuez, dibujada en (0,0) */
export function tartaRedonda({raciones,lado,arriba,adorno,capas,migas,encima,adornoEntera}){
  // La ración que sale es la primera del cuarto de arriba a la derecha: uno de sus lados es la propia cruz
  const paso=360/raciones,medio=paso/2,porCuarto=raciones/4;
  const cruz=[[...en(0),...en(180)],[...en(270),...en(90)]],tercios=[...Array(porCuarto-1)].map((_,i)=>[CX,CY,...en((i+1)*paso)]);
  const porcion=alto=>`<path d="M${IZQ[0]+4} ${IZQ[1]+alto-8} L${PUNTA[0]+8} ${PUNTA[1]+alto+14} L${DER[0]+14} ${DER[1]+alto-4} V340Z" fill="#4A2A12" opacity=".28"/>
   ${[IZQ,DER].map((a,i)=>`${capas.map(c=>banda(a,c[0],c[1],c[2+i],alto)).join('')}${migas?migas((u,w)=>punto(a,u,w,alto)):''}<path d="M${a} L${PUNTA} v${alto} L${a[0]} ${a[1]+alto}Z" fill="none" ${borde()}/>`).join('')}
   <path d="${contorno}" fill="${arriba}" ${borde(4)}/>${adorno}`;

  const entero=({marca,corte,saca},t)=>{
    const [x1,y1]=en(0),[x2,y2]=en(paso);
    return `<ellipse cx="${CX}" cy="${CY+34}" rx="262" ry="262" fill="#A9B0B3" ${borde()}/><ellipse cx="${CX}" cy="${CY+24}" rx="262" ry="262" fill="${G('blancoDentro')}" ${borde()}/><ellipse cx="${CX}" cy="${CY+40}" rx="226" ry="224" fill="#4A2A12" opacity=".22"/>
    <circle cx="${CX}" cy="${CY+30}" r="${R}" fill="${lado}" ${borde()}/><circle cx="${CX}" cy="${CY}" r="${R}" fill="${arriba}" ${borde()}/>${adornoEntera??''}
    ${marcas(cruz,lin(marca,0,.5))}${marcas(tercios,lin(marca,.6,1))}${saca>0?`<path d="M${CX} ${CY} L${x1} ${y1} A${R} ${R} 0 0 1 ${x2} ${y2}Z" fill="#DDE1E2" ${borde()}/>`:''}
    ${encima?rep(raciones,i=>{if(!i&&saca>0)return '';const [x,y]=en(medio+i*paso,157);return `<g transform="translate(${x} ${y}) scale(.44)">${encima}</g>`}):''}
    ${saca>0?'':cortarPintado([[x1,y1,CX,CY],[x2,y2,CX,CY]],corte,t)}`;
  };
  // En la tarta la porción es más estrecha y no se le ve el corte: se abre al salir
  const racion=({saca,viaje:k})=>{
    const [sx,sy]=en(medio,48*saca),x=mez(sx,PUNTA[0],k),y=mez(sy,PUNTA[1],k),g=medio*(1-k),ex=mez(2*R*Math.sin(medio*RAD)/228,1,k),ey=mez(R/254,1,k);
    return `<g transform="translate(${x} ${y}) rotate(${g})"><g transform="scale(${ex} ${ey}) translate(${-PUNTA[0]} ${-PUNTA[1]})">${porcion(ALTO*Math.max(.35*saca,k))}</g>`
      +(encima?`<g transform="translate(${-10*ex*k} ${-186*ey}) rotate(${-g}) scale(${mez(.44,1,k)})">${encima}</g>`:'')+'</g>';
  };
  return conf=>presentarPintada({entero,racion,rotulo:t=>t<.115?'En cuartos':`Un cuarto, en ${porCuarto}`,centro:[270,470],ritmo:[[0,0],[.22,.15],[1,1]],...conf});
}

/* Para el mostrador: la tarta entera, vista de lado, y delante una porción con todo el corte a la vista */
export function tartaEnMostrador({raciones,lado,arriba,capas,migas,encima,adornoEntera}){
  const E=.76, PLANO=.46, H=78, X=172, Y=150, radio=R*E, corte={x:212,y:258,ancho:200,alto:98};
  const tarta=`<path d="M${X-radio} ${Y} V${Y+H} A${radio} ${R*PLANO} 0 0 0 ${X+radio} ${Y+H} V${Y}Z" fill="${lado}" ${borde(7)}/>
   <g transform="translate(${X} ${Y}) scale(${E} ${PLANO}) translate(${-CX} ${-CY})"><circle cx="${CX}" cy="${CY}" r="${R}" fill="${arriba}" ${borde(9)}/>${adornoEntera??''}</g>
   ${encima?rep(raciones,i=>{const [x,y]=en((i+.5)*360/raciones,157);return `<g transform="translate(${X+(x-CX)*E} ${Y+(y-CY)*PLANO-4}) scale(.36 .3)">${encima}</g>`}):''}`;
  // El corte va de fuera, a la derecha, hasta la punta
  const p=(u,w)=>[corte.x+corte.ancho*(1-u),corte.y+corte.alto*w];
  const porcion=`${capas.map(([y0,y1,c])=>`<rect x="${corte.x}" y="${corte.y+corte.alto*y0}" width="${corte.ancho}" height="${corte.alto*(y1-y0)}" fill="${c}"/>`).join('')}${migas?migas(p):''}
   <rect x="${corte.x}" y="${corte.y}" width="${corte.ancho}" height="${corte.alto}" fill="none" ${borde(7)}/>
   <path d="M${corte.x} ${corte.y} L${corte.x+148} ${corte.y-58} Q${corte.x+194} ${corte.y-44} ${corte.x+corte.ancho} ${corte.y}Z" fill="${arriba}" ${borde(7)}/>
   ${encima?`<g transform="translate(${corte.x+142} ${corte.y-34}) scale(.62 .55)">${encima}</g>`:''}`;
  return {f:()=>MOSTRADOR+tarta+porcion,seg:1,quieto:0,caja:CAJA_MOSTRADOR};
}
