// El huevo en el microondas y la salsa Bombay, como los usa el Cheesegg.
import { lin, tramo, mez, rep, K, st, pieza, txt, sello } from './comun.js';
import { reloj } from './reposteria.js';
import { RELLENO } from './relleno.js';
import { TAJIN, frasco } from './tostada.js';

export const SALSA=['#F7E58F','#C2A03A'];
// Huevo hecho en su recipiente redondo, visto desde arriba
export const huevo=`<path d="M-45 2 C-47 -24 -26 -41 0 -41 C27 -42 47 -23 45 2 C46 26 25 41 -1 41 C-27 41 -44 25 -45 2Z" fill="#fff" stroke="${K}" stroke-width="5"/><path d="M-36 8 Q-32 28 -8 33" fill="none" stroke="#E4DDCF" stroke-width="5" stroke-linecap="round"/><circle cx="2" cy="-1" r="19" fill="#F7A81B" stroke="#C97A08" stroke-width="3.5"/><path d="M-8 -7 Q-5 -13 1 -14" fill="none" stroke="#FFE1A0" stroke-width="4.5" stroke-linecap="round"/>`;
// Biberón de la salsa. (0,0) es la punta de la boquilla
export const biberonSalsa=`<path d="M-5 0 L-15 -48 H15 L5 0Z" fill="#fff" ${st}/><path d="M-36 -64 H36 V-162 Q36 -176 22 -176 H-22 Q-36 -176 -36 -162Z" fill="${SALSA[0]}" ${st}/><path d="M-40 -66 H40 V-48 H-40Z" fill="#fff" ${st}/><path d="M-22 -154 V-92" stroke="#fff" opacity=".8" stroke-width="7" stroke-linecap="round"/>`;
// Recipiente redondo de plástico, de lado. dentro: lo que se ve a través; tapa: altura de la tapa, o nada
const TARRO='M-86 -46 H86 L72 46 Q70 54 60 54 H-60 Q-70 54 -72 46Z';
const recipiente=(dentro='',tapa=null)=>`<path d="${TARRO}" fill="#fff" fill-opacity=".6"/>${dentro}<path d="${TARRO}" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${tapa===null?'':`<g transform="translate(0 ${-tapa})"><path d="M-94 -62 H94 V-42 H-94Z" fill="#BFDDEA" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-20 -74 H20 V-62 H-20Z" fill="#BFDDEA" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`}`;
// Huevo dentro del recipiente. q: de crudo (0) a hecho (1)
const enTarro=q=>`<path d="M-76 14 Q-40 6 0 6 T76 14 L71 44 Q70 50 60 50 H-60 Q-70 50 -71 44Z" fill="#EDF1E4" opacity="${1-q}"/><path d="M-76 10 Q-40 0 0 0 T76 10 L71 44 Q70 50 60 50 H-60 Q-70 50 -71 44Z" fill="#fff" stroke="#D9D2C2" stroke-width="3" opacity="${q}"/><path d="M-30 12 A30 25 0 0 1 30 12 Q30 24 0 24 Q-30 24 -30 12Z" fill="#F7A81B" stroke="#C97A08" stroke-width="4"/>`;
export const dibujos={
 huevo:`<path d="M0 -50 C24 -50 38 -14 38 10 C38 34 21 48 0 48 C-21 48 -38 34 -38 10 C-38 -14 -24 -50 0 -50Z" fill="#F3D3AE" ${st}/><path d="M-22 -2 Q-19 -22 -8 -32" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
 salsa:`<g transform="translate(0 56) scale(.63)">${biberonSalsa.replace(/stroke-width="4"/g,'stroke-width="6"')}</g>`,
 tajin:frasco('tajín',TAJIN[1]),
 recipiente:`<g transform="translate(0 6) scale(.56)">${recipiente(enTarro(1),0)}</g>`,
 microondas:`<rect x="-56" y="-38" width="112" height="72" rx="7" fill="#D5DADD" ${st}/><rect x="-46" y="-28" width="66" height="52" rx="5" fill="#3A3F42" ${st}/><path d="M-36 14 L-14 -18" stroke="#fff" opacity=".5" stroke-width="5" stroke-linecap="round"/><rect x="28" y="-28" width="20" height="13" fill="#111"/><circle cx="38" cy="4" r="8" fill="#fff" ${st}/><path d="M-42 34 V42 M42 34 V42" ${st} stroke-width="8"/>`,
 sal:RELLENO.sal
};
const ic=pieza(dibujos);

// Salsa Bombay: una cucharada cremosa solo por encima del huevo. k va de 0 a 1
export const enSalsa=u=>[2+Math.cos(u*14)*15*u,-1+Math.sin(u*14)*12*u];
export const salsa=k=>k<=0?'':`<g transform="translate(2 0) scale(${mez(.25,1,Math.sqrt(k))})"><path d="M-31 -3 C-33 -18 -18 -27 -3 -25 C10 -31 29 -22 30 -7 C36 2 30 15 21 16 C17 28 4 25 -1 21 C-10 29 -23 24 -23 14 C-31 12 -34 4 -31 -3Z" fill="${SALSA[0]}" stroke="${SALSA[1]}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-19 -6 Q-13 -17 0 -16 Q15 -16 17 -5 Q16 6 3 6 Q-7 5 -6 -3" fill="none" stroke="#FFF8D2" stroke-width="5" stroke-linecap="round"/></g>`;
// Primero se casca el huevo en el recipiente y se tapa; después, 30 segundos de microondas
function cascar(t){
  const a=tramo(t,.1,.26),c=lin(t,.26,.42),p=lin(t,.5,.66),tapa=tramo(t,.7,.86),x=300,y=384;
  const cascara=m=>`<g transform="translate(${x+m*mez(0,62,a)} 118) rotate(${m*mez(0,38,a)})"><path d="M0 -58 C${m*30} -58 ${m*46} -18 ${m*46} 12 C${m*46} 40 ${m*24} 56 0 56 L${m*9} 34 L${m*-4} 14 L${m*8} -6 L${m*-4} -28 L${m*6} -42Z" fill="#F3D3AE" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`;
  const v=c*c;
  return `${t<.5?`<g opacity="${1-tramo(t,.4,.48)}">${cascara(-1)}${cascara(1)}</g>`:''}
  ${c>0&&c<1?`<g transform="translate(${x} ${mez(130,y+8,v)})"><ellipse rx="42" ry="34" fill="#EDF1E4" stroke="#BFC5B0" stroke-width="4"/><circle r="22" fill="#F7A81B" stroke="#C97A08" stroke-width="4"/></g>`:''}
  <g transform="translate(${x} ${y}) scale(1.12)">${recipiente(c>=1?enTarro(0):'',t>.68?mez(250,0,tapa):null)}</g>
  ${p>0&&p<1?`<g transform="translate(${x+36} 200) rotate(-140) scale(1.3)">${RELLENO.sal}</g>${rep(12,i=>{const v=(p*3+i*.137)%1;return `<rect x="${x-34+(i*29)%60}" y="${mez(262,y+6,v)}" width="6" height="6" fill="#fff" stroke="#8E8574" stroke-width="1.5"/>`})}`:''}
  ${ic('huevo',664,112,1.05)}${txt(664,206,'1 huevo',34,'middle')}${ic('sal',664,276,.95,0,mez(.28,1,tramo(t,.46,.52)))}${txt(664,366,'Una pizca',34,'middle',K,mez(.28,1,tramo(t,.46,.52)))}${txt(664,424,'Tápalo',34,'middle',K,mez(.28,1,tramo(t,.68,.74)))}`;
}
function microondas(t,s){
  const k=lin(t,.12,.84),on=k>0&&k<1,x=36,y=124;
  return `<rect x="${x}" y="${y}" width="488" height="306" rx="20" fill="#D5DADD" stroke="${K}" stroke-width="8"/><path d="M${x+50} 432 V448 M${x+438} 432 V448" stroke="${K}" stroke-width="20" stroke-linecap="round"/>
  <rect x="${x+30}" y="${y+34}" width="328" height="238" rx="14" fill="${on?'#FFE9B0':'#EEF1F2'}" stroke="${K}" stroke-width="8"/><ellipse cx="${x+194}" cy="${y+246}" rx="132" ry="13" fill="#fff" stroke="${K}" stroke-width="5"/>
  <g transform="translate(${x+194+(on?Math.sin(s*3)*5:0)} ${y+190}) scale(.98)">${recipiente(enTarro(k),0)}</g>
  ${on?[0,1,2].map(i=>`<path d="M${x+72+i*92} ${y+58} q14 -12 28 0 t28 0" fill="none" stroke="#E8702A" stroke-width="6" stroke-linecap="round" opacity="${.45+.45*Math.sin(s*6+i*2)}"/>`).join(''):''}
  <rect x="${x+378}" y="${y+38}" width="88" height="46" rx="6" fill="#111"/>${txt(x+422,y+72,'0:30',32,'middle','#F2D98B')}<circle cx="${x+422}" cy="${y+134}" r="25" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M${x+422} ${y+130} V${y+116}" stroke="${K}" stroke-width="7" stroke-linecap="round"/><rect x="${x+376}" y="${y+192}" width="92" height="56" rx="8" fill="#fff" stroke="${K}" stroke-width="7"/>${txt(x+422,y+229,'100%',26,'middle')}
  <g transform="translate(664 156) scale(.88)">${reloj(0,0,k,Math.round(30*k),'seg')}</g>${txt(664,306,'Potencia',32,'middle')}${txt(664,346,'100 %',38,'middle')}${sello(664,398,lin(t,.88,.95))}`;
}
export const hacerHuevo=(t,s)=>t<.55?cascar(t/.55):microondas((t-.55)/.45,s);
