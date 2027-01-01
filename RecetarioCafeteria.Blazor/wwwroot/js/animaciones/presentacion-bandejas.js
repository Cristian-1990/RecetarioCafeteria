// Presentación de los rellenos y los croissants: en la bandeja, con el mollete que se cierra allí y lo que va al lado.
import { lin, mez } from './comun.js';
import { CAJA, borde, emplatar, mesaDe } from './bandeja-vertical.js';
import { DEGRADADOS, G } from './tostada-pintada.js';
import { deLado, patatas } from './relleno-pintado.js';
import { deLado as croissant } from './croissant-pintado.js';
import { ASOMA as JAMON } from './relleno-jamon-tomate.js';
import { ASOMA as YORK } from './relleno-york-queso.js';
import { ASOMA as PAVO } from './relleno-pavo-queso.js';
import { ASOMA as SALMON } from './relleno-salmon-queso.js';
import { ASOMA as CAPRESE } from './relleno-caprese.js';
import { ASOMA as ATUN } from './relleno-atun-mayonesa.js';
import { ASOMA as MIXTO } from './croissant-mixto.js';
import { abierto, untables } from './croissant-plancha.js';
import { abierto as mollete, acompanar } from './tostada-tomate.js';

// La misma mesa puesta, con los colores del estilo pintado
const PINTADA=mesaDe({canto:G('bandejaCanto'),madera:G('bandeja'),dentro:'#D2924A',papel:G('papel'),tela:G('tela'),acero:G('acero')});
// Cae la base con lo que lleva dentro y después baja la tapa. pan: su dibujo de lado
const encima=(pan,dentro,e,y=496)=>(cae,cierra)=>cae<=0?'':`<g opacity="${Math.min(1,cae*5)}"><ellipse cx="246" cy="${y}" rx="${mez(50,116,cae)}" ry="13" fill="#3A2A1A" opacity="${.3*cae}"/><g transform="translate(240 ${mez(y-330,y,cae*cae)}) scale(${e})">${pan(dentro,(1-cierra*cierra)*230,0,Math.min(1,cierra*5))}</g></g>`;
const conPatatas=k=>k<=0?'':`<g transform="translate(270 672) scale(1.1)">${patatas(k)}</g>`;
// Palillo largo que se pincha en el centro y lo sujeta todo. y: por dónde entra en el pan
const palillo=y=>k=>k<=0?'':`<g opacity="${lin(k,0,.2)}" transform="translate(240 ${y-(1-k*k)*150})"><path d="M-5 -128 H5 L4 ${mez(74,0,lin(k,.5,1))} H-4Z" fill="#E9C27C" ${borde(4)}/><circle cy="-134" r="13" fill="#C8412B" ${borde(4)}/><path d="M-5 -139 q3 -4 7 -3" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/></g>`;
const conUntables=k=>k<=0?'':`<g transform="translate(258 684) scale(1.12)">${untables(k)}</g>`;
const conTomate=k=>k<=0?'':`<g transform="translate(284 656) scale(1.14)">${acompanar(k)}</g>`;
const montar=que=>{const f=emplatar({...que,mesa:PINTADA});return t=>DEGRADADOS+f(t)};
const relleno=(dentro,que)=>({f:montar({comida:encima(deLado,dentro,1.16),junto:conPatatas,remate:palillo(332)}),seg:10,quieto:.97,caja:CAJA,a:`En la bandeja ovalada de madera, en vertical, están el mantel, la servilleta blanca en rombo y el cuchillo. Llega el mollete con ${que}, se cierra con su tapa y al lado caen las patatas fritas. Al final se pincha un palillo largo en el centro.`});

/* ================= Lo que usa la app ================= */
export const pasos={
 jamon:relleno(JAMON,'tomate y jamón'),
 york:relleno(YORK,'jamón york y queso fundido'),
 pavo:relleno(PAVO,'queso crema y pavo'),
 salmon:relleno(SALMON,'queso crema y salmón'),
 caprese:relleno(CAPRESE,'queso, tomate, rúcula y pesto rosso'),
 atun:relleno(ATUN,'atún con mayonesa'),
 mixto:{f:montar({comida:encima(croissant,MIXTO,.98),junto:conPatatas,remate:palillo(372),conTenedor:true}),seg:10,quieto:.97,caja:CAJA,a:'En la bandeja ovalada de madera, en vertical, están el mantel, la servilleta blanca en rombo, el tenedor y el cuchillo. Llega el croissant con jamón york y queso, se cierra y al lado caen las patatas fritas. Al final se pincha un palillo largo en el centro.'},
 tomate:{f:montar({comida:encima(mollete,'',1.16,512),junto:conTomate}),seg:9,quieto:.97,caja:CAJA,a:'En la bandeja ovalada de madera, en vertical, están el mantel, la servilleta blanca en rombo y el cuchillo. Llega el mollete tostado, abierto, y al lado un bol pequeño de tomate, una monodosis de aceite, otra de sal y un tarro pequeño de sal del Himalaya.'},
 plancha:{f:montar({comida:encima(abierto,'',1.08,484),junto:conUntables,conTenedor:true}),seg:9,quieto:.97,caja:CAJA,a:'En la bandeja ovalada de madera, en vertical, están el mantel, la servilleta blanca en rombo, el tenedor y el cuchillo. Llegan las dos mitades del croissant con la miga dorada hacia arriba y al lado una tarrina de mantequilla y otra de mermelada.'}
};
