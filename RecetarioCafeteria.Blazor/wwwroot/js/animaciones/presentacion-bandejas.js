// Presentación de los rellenos y los croissants: en la bandeja, con el mollete que se cierra allí y lo que va al lado.
import { mez } from './comun.js';
import { CAJA, emplatar } from './bandeja-vertical.js';
import { deLado, patatas } from './relleno.js';
import { deLado as croissant } from './croissant.js';
import { ASOMA as JAMON } from './relleno-jamon-tomate.js';
import { ASOMA as YORK } from './relleno-york-queso.js';
import { ASOMA as PAVO } from './relleno-pavo-queso.js';
import { ASOMA as SALMON } from './relleno-salmon-queso.js';
import { ASOMA as CAPRESE } from './relleno-caprese.js';
import { ASOMA as ATUN } from './relleno-atun-mayonesa.js';
import { ASOMA as MIXTO } from './croissant-mixto.js';
import { abierto, untables } from './croissant-plancha.js';

// Cae la base con lo que lleva dentro y después baja la tapa. pan: su dibujo de lado
const encima=(pan,dentro,e,y=496)=>(cae,cierra)=>cae<=0?'':`<g opacity="${Math.min(1,cae*5)}"><ellipse cx="246" cy="${y}" rx="${mez(50,116,cae)}" ry="13" fill="#3A2A1A" opacity="${.3*cae}"/><g transform="translate(240 ${mez(y-330,y,cae*cae)}) scale(${e})">${pan(dentro,(1-cierra*cierra)*230,0,Math.min(1,cierra*5))}</g></g>`;
const conPatatas=k=>k<=0?'':`<g transform="translate(270 672) scale(1.1)">${patatas(k)}</g>`;
const conUntables=k=>k<=0?'':`<g transform="translate(236 690) scale(1.25)">${untables(k)}</g>`;
const relleno=(dentro,que)=>({f:emplatar({comida:encima(deLado,dentro,1.16),junto:conPatatas}),seg:9,quieto:.97,caja:CAJA,a:`En la bandeja ovalada de madera, en vertical, están el mantel, la servilleta blanca en rombo y el cuchillo. Llega el mollete con ${que}, se cierra con su tapa y al lado caen las patatas fritas.`});

/* ================= Lo que usa la app ================= */
export const pasos={
 jamon:relleno(JAMON,'tomate y jamón'),
 york:relleno(YORK,'jamón york y queso fundido'),
 pavo:relleno(PAVO,'queso crema y pavo'),
 salmon:relleno(SALMON,'queso crema y salmón'),
 caprese:relleno(CAPRESE,'queso, tomate, rúcula y pesto rosso'),
 atun:relleno(ATUN,'atún con mayonesa'),
 mixto:{f:emplatar({comida:encima(croissant,MIXTO,.98),junto:conPatatas,conTenedor:true}),seg:9,quieto:.97,caja:CAJA,a:'En la bandeja ovalada de madera, en vertical, están el mantel, la servilleta blanca en rombo, el tenedor y el cuchillo. Llega el croissant con jamón york y queso, se cierra y al lado caen las patatas fritas.'},
 plancha:{f:emplatar({comida:encima(abierto,'',1.08,484),junto:conUntables,conTenedor:true}),seg:9,quieto:.97,caja:CAJA,a:'En la bandeja ovalada de madera, en vertical, están el mantel, la servilleta blanca en rombo, el tenedor y el cuchillo. Llegan las dos mitades del croissant con la miga dorada hacia arriba y al lado una tarrina de mantequilla y otra de mermelada.'}
};
