// El microondas y el dulce de leche en estilo pintado, para las tartas y los bizcochos que lo llevan.
import { lin, tramo, mez, rep, txt } from './comun.js';
import { D, G, o, etiqueta } from './tostada-pintada.js';
import { cuchara } from './relleno-pintado.js';
import { pieza, raya, sombra, escena } from './tarta-pintada.js';

// Dulce de leche: 30 segundos, remover y otros 30, siempre tapado
const TAPA=`<path d="M-88 -2Q-80 -46 0 -50Q80 -46 88 -2Z" fill="${G('tapa')}" fill-opacity=".85" ${o(D,4)}/>${raya('M-58 -18Q-46 -34 -20 -39','#fff',5,.8)}<circle cy="-54" r="9" fill="${G('acero')}" ${o(D,4)}/>`;
export const CUENCO_DDL=ola=>`${pieza('M-80 -4H80C76 40 42 66 24 66H-24C-42 66 -76 40 -80 -4Z',G('loza'),4)}<ellipse cy="-4" rx="80" ry="15" fill="#FFFDF6" ${o(D,4)}/><ellipse cy="-2" rx="68" ry="10.500" fill="${G('dulceLeche')}" ${o('#7A3C10',2)}/>${raya(`M-46 -3q15 ${ola} 30 0t30 0t30 0`,'#F6C48A',4)}`;
// on enciende la luz; seg es lo que marca la pantalla y tam, su tamaño
export const micro=(on,dentro,seg,s,tam=40)=>`${sombra(272,452,226,14)}${raya('M96 444v6M444 444v6',D,18)}<rect x="50" y="130" width="440" height="312" rx="22" fill="${G('loza')}" ${o(D,6)}/>${raya('M76 143H330','#fff',6)}<rect x="76" y="160" width="290" height="256" rx="16" fill="#4A3A32" ${o(D,5)}/><rect x="76" y="160" width="290" height="256" rx="16" fill="${G('calor')}" opacity="${on*.8}"/><ellipse cx="221" cy="396" rx="116" ry="12" fill="#EAF6FB" fill-opacity=".85" ${o(D,4)}/>${dentro}${on?rep(3,i=>raya(`M${106+i*92} ${188+Math.sin(s*7+i)*5}q14 -18 28 0t28 0`,'#FFF3C4',7)):''}<path d="M96 380L186 164H224L96 416Z" fill="#fff" opacity=".12"/><rect x="386" y="162" width="86" height="58" rx="10" fill="${G('negro')}" ${o(D,4)}/>${txt(429,191+tam*.35,seg,tam,'middle','#FFD98A')}<circle cx="429" cy="276" r="24" fill="${G('acero')}" ${o(D,5)}/>${raya('M429 274V258',D,6)}<rect x="396" y="338" width="66" height="42" rx="12" fill="${G('tomate')}" ${o(D,4)}/>`;
export function dulce(t,s){
  const f1=lin(t,.1,.32),f2=lin(t,.68,.9),fuera=tramo(t,.35,.41)*(1-tramo(t,.6,.66)),on=(f1>0&&f1<1)||(f2>0&&f2<1)?1:0,rem=t>.42&&t<.59;
  const bol=(y,q,re)=>`<g transform="translate(221 ${y})">${CUENCO_DDL(re?Math.sin(s*7)*12:-7)}${re?`<clipPath id="cu"><path d="M-120 -200H120V-4H-120Z"/></clipPath><g clip-path="url(#cu)"><g transform="translate(${Math.sin(s*7)*34} -46) rotate(${Math.sin(s*7)*9}) scale(1.5)">${cuchara}</g></g>`:''}<g transform="translate(0 ${-q*120}) rotate(${q*8})" opacity="${1-q}">${TAPA}</g></g>`;
  const fila=([c,m,k],i)=>{const op=mez(.4,1,tramo(t,m,m+.04)),y=84+i*84;return `<g opacity="${op}"><circle cx="570" cy="${y}" r="26" fill="${k>=1?'#12923C':'#FFF9EA'}" ${o(k>=1?'#fff':D,4)}/>${k>=1?raya(`M558 ${y}l9 10l15 -19`,'#fff',7):txt(570,y+11,i+1,30,'middle','#111')}${etiqueta(694,y,c)}</g>`};
  return escena(`${fuera<1?`<g opacity="${1-fuera}">${micro(on,bol(326,0,false),on?Math.ceil(30*(1-(f1<1?f1:f2))):0,s)}</g>`:''}${fuera>0?`<g opacity="${fuera}" transform="translate(270 340) scale(1.6) translate(-221 -330)">${sombra(224,404,70,9)}${bol(338,tramo(t,.36,.42)*(1-tramo(t,.58,.63)),rem)}</g>`:''}`,
  `${[['30 seg',.06,f1],['Remueve',.38,lin(t,.42,.59)],['30 seg',.64,f2]].map(fila).join('')}<g><rect x="532" y="338" width="256" height="112" rx="22" fill="#A32D2D" ${o('#fff',4)}/>${txt(660,384,'Tapado siempre',28,'middle','#fff')}${txt(660,426,'¡Quema mucho!',28,'middle','#fff')}</g>`,lin(t,.93,.98));
}
