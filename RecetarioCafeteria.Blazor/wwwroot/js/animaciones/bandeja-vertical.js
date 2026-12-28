// La bandeja de las presentaciones: vertical y vista desde arriba, para enseñar dónde va cada cosa.
// Todo se dibuja en una caja de 600 x 800.
import { lin, tramo, mez, rep, K, sello } from './comun.js';
import { tenedor } from './bandeja.js';

export const CAJA='0 0 600 800';

const CX=300, MX=294, CY=400, RX=236, RY=366;
const veta=(x,a)=>`M${x} ${-a} Q${x+9} ${-a/3} ${x-3} ${a/5} T${x+2} ${a}`;
const bandeja=`<ellipse cy="16" rx="${RX}" ry="${RY}" fill="#CFA468" stroke="${K}" stroke-width="8"/><ellipse rx="${RX}" ry="${RY}" fill="#EBCB96" stroke="${K}" stroke-width="8"/>
 <ellipse rx="${RX-24}" ry="${RY-24}" fill="#F5DFB6" stroke="#CFA468" stroke-width="5"/>
 <path d="${veta(-184,110)} ${veta(-162,190)} ${veta(162,190)} ${veta(184,110)} ${veta(-60,318)} ${veta(60,318)}" fill="none" stroke="#D9B47A" stroke-width="4" stroke-linecap="round"/>`;

// Mantel de papel de periódico, en vertical. Mide 256 x 336
const renglones=(x,y,n)=>rep(n,i=>`<path d="M${x} ${y+i*12} h${i===n-1?62:104-(i*7)%9}" stroke="#77716A" stroke-width="4"/>`);
const mantel=`<path d="M-128 -168 H128 V168 H-128Z" fill="#FBF6E9" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><text y="-124" font-size="38" text-anchor="middle" fill="#3A3632">NOTICIAS</text><path d="M-114 -112 H114 M-114 -105 H114" stroke="#3A3632" stroke-width="3"/>${renglones(-114,-86,20)}${renglones(10,-86,20)}`;

// Servilleta blanca y cuadrada, doblada en cuatro
const servilleta=`<path d="M-76 -76 H76 V76 H-76Z" fill="#fff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M0 -72 V72 M-72 0 H72" stroke="#DDD8D0" stroke-width="4"/>`;

// Lo que baja hasta la bandeja: llega más grande y se queda en su sitio. v: de 0 a 1
const posar=(v,x,y,giro,e,d)=>v<=0?'':`<g opacity="${Math.min(1,v*3)}" transform="translate(${x} ${mez(y-70,y,v)}) rotate(${giro}) scale(${e*mez(1.18,1,v)})">${d}</g>`;

// plato: el dibujo, con (0,0) donde se apoya. remate: lo que lleva encima, que cae al final
export const presentarEn=(plato,remate)=>t=>{
  const v=(a,b)=>tramo(t,a,b), p=v(.46,.55), sombra=p<=0?'':`<ellipse cx="${MX}" cy="586" rx="112" ry="22" fill="#3A3632" opacity="${.24*p}"/>`;
  return `<g opacity="${Math.min(1,v(0,.08)*2)}" transform="translate(${CX} ${mez(CY+120,CY,v(0,.08))})">${bandeja}</g>
  ${posar(v(.12,.2),MX,500,0,1,mantel)}${posar(v(.23,.31),302,190,0,1,servilleta)}${posar(v(.34,.43),366,274,-24,1.42,tenedor)}
  ${sombra}${posar(p,MX,570,0,.93,plato)}${posar(v(.6,.67),MX,570,0,.93,remate)}${sello(530,70,lin(t,.7,.75))}`;
};
