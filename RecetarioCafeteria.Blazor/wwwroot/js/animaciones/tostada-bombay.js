import { lin, tramo, mez, rep, K, st, pieza, txt, sello } from './comun.js';
import { TARTA } from './bizcocho.js';
import { reloj } from './reposteria.js';
import { RELLENO } from './relleno.js';
import { TOSTADA, TAJIN, AZ, rebanada, frasco, tosta, mesa, columna, tostarCon } from './tostada.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const SALSA=['#F7E58F','#C2A03A'];
// Huevo hecho en su recipiente redondo, visto desde arriba
const huevo=`<path d="M-45 2 C-47 -24 -26 -41 0 -41 C27 -42 47 -23 45 2 C46 26 25 41 -1 41 C-27 41 -44 25 -45 2Z" fill="#fff" stroke="${K}" stroke-width="5"/><path d="M-36 8 Q-32 28 -8 33" fill="none" stroke="#E4DDCF" stroke-width="5" stroke-linecap="round"/><circle cx="2" cy="-1" r="19" fill="#F7A81B" stroke="#C97A08" stroke-width="3.5"/><path d="M-8 -7 Q-5 -13 1 -14" fill="none" stroke="#FFE1A0" stroke-width="4.5" stroke-linecap="round"/>`;
// Lámina de aguacate: verde por fuera y amarilla por dentro
const lamina=`<path d="M-3 -42 C13 -36 17 -12 14 8 C12 27 5 40 -4 43 C-9 28 -7 12 -7 0 C-7 -14 -8 -30 -3 -42Z" fill="#5E8F2F" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M-1 -34 C8 -28 10 -10 8 7 C7 21 2 32 -2 35 C-4 24 -3 10 -3 0 C-3 -12 -4 -25 -1 -34Z" fill="#DDE68E"/>`;
const enTumbo=(x,y,r,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e*.8} ${e})">${lamina}</g>`;
// Brote suelto: tallo fino, algo torcido, con dos o tres hojitas (h), verde o morado
const VERDE='#5FAE45', CLARO='#8CC63F', MORADO='#8C4A86';
const HOJA='M0 0 C-9 -5 -10 -17 0 -23 C10 -17 9 -5 0 0Z';
const brote=(x,y,r,e=1,h=2,c=VERDE,t=6)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})">${[['#1C4517',6],['#CFE6B0',2.8]].map(([col,w])=>`<path d="M${t} 30 Q${-t} 14 0 0" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`).join('')}${(h>2?[[-68,.92],[62,1],[-4,1.08]]:[[-52,1.05],[48,.94]]).map(([g,k])=>`<path transform="rotate(${g}) scale(${k})" d="${HOJA}" fill="${c}" stroke="#1C2F17" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(${g}) scale(${k})" d="M0 -4 V-14" stroke="#fff" opacity=".45" stroke-width="2" stroke-linecap="round"/>`).join('')}</g>`;
const ramo=()=>brote(-17,2,-30,.85,2,MORADO)+brote(18,4,28,.85,3,VERDE,-5)+brote(0,-6,-4,1,3,CLARO)+brote(4,16,14,.75,2,VERDE);
// Biberón de la salsa. (0,0) es la punta de la boquilla
const biberonSalsa=`<path d="M-5 0 L-15 -48 H15 L5 0Z" fill="#fff" ${st}/><path d="M-36 -64 H36 V-162 Q36 -176 22 -176 H-22 Q-36 -176 -36 -162Z" fill="${SALSA[0]}" ${st}/><path d="M-40 -66 H40 V-48 H-40Z" fill="#fff" ${st}/><path d="M-22 -154 V-92" stroke="#fff" opacity=".8" stroke-width="7" stroke-linecap="round"/>`;
// Recipiente redondo de plástico, de lado. dentro: lo que se ve a través; tapa: altura de la tapa, o nada
const TARRO='M-86 -46 H86 L72 46 Q70 54 60 54 H-60 Q-70 54 -72 46Z';
const recipiente=(dentro='',tapa=null)=>`<path d="${TARRO}" fill="#fff" fill-opacity=".6"/>${dentro}<path d="${TARRO}" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${tapa===null?'':`<g transform="translate(0 ${-tapa})"><path d="M-94 -62 H94 V-42 H-94Z" fill="#BFDDEA" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-20 -74 H20 V-62 H-20Z" fill="#BFDDEA" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`}`;
// Huevo dentro del recipiente. q: de crudo (0) a hecho (1)
const enTarro=q=>`<path d="M-76 14 Q-40 6 0 6 T76 14 L71 44 Q70 50 60 50 H-60 Q-70 50 -71 44Z" fill="#EDF1E4" opacity="${1-q}"/><path d="M-76 10 Q-40 0 0 0 T76 10 L71 44 Q70 50 60 50 H-60 Q-70 50 -71 44Z" fill="#fff" stroke="#D9D2C2" stroke-width="3" opacity="${q}"/><path d="M-30 12 A30 25 0 0 1 30 12 Q30 24 0 24 Q-30 24 -30 12Z" fill="#F7A81B" stroke="#C97A08" stroke-width="4"/>`;
const IC={
 pan:`<g transform="translate(0 0) scale(.43)">${rebanada()}</g>`,
 crema:`<path d="M-50 -14 L-42 40 Q0 54 42 40 L50 -14Z" fill="#7FB2DC" ${st}/><ellipse cy="-16" rx="50" ry="17" fill="#fff" ${st}/><ellipse cy="-15" rx="40" ry="11" fill="#FFFDF5"/><path d="M-24 -16 Q-8 -24 4 -16 T28 -17" fill="none" stroke="#D9CEAE" stroke-width="4" stroke-linecap="round"/><path d="M-32 4 L32 4 L28 32 Q0 40 -28 32Z" fill="#fff" ${st}/><text y="26" font-size="19" text-anchor="middle" fill="${K}">queso</text>`,
 huevo:`<path d="M0 -50 C24 -50 38 -14 38 10 C38 34 21 48 0 48 C-21 48 -38 34 -38 10 C-38 -14 -24 -50 0 -50Z" fill="#F3D3AE" ${st}/><path d="M-22 -2 Q-19 -22 -8 -32" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
 aguacate:`<g transform="rotate(24)"><path d="M0 -54 C18 -54 22 -30 32 -10 C48 22 30 52 0 52 C-30 52 -48 22 -32 -10 C-22 -30 -18 -54 0 -54Z" fill="#3E6B26" ${st}/><path d="M0 -44 C12 -44 15 -24 24 -6 C37 20 23 43 0 43 C-23 43 -37 20 -24 -6 C-15 -24 -12 -44 0 -44Z" fill="#DDE68E"/><circle cy="16" r="16" fill="#8A5520" ${st}/><path d="M-7 12 Q-4 6 2 5" fill="none" stroke="#D9A66B" stroke-width="4" stroke-linecap="round"/></g>`,
 salsa:`<g transform="translate(0 56) scale(.63)">${biberonSalsa.replace(/stroke-width="4"/g,'stroke-width="6"')}</g>`,
 sal:RELLENO.sal,
 tajin:frasco('tajín',TAJIN[1]),
 sesamo:TOSTADA.sesamo,
 brotes:`<g transform="translate(0 6) scale(1.5)">${ramo()}</g>`,
 aceite:TARTA.aceite,
 recipiente:`<g transform="translate(0 6) scale(.56)">${recipiente(enTarro(1),0)}</g>`,
 microondas:`<rect x="-56" y="-38" width="112" height="72" rx="7" fill="#D5DADD" ${st}/><rect x="-46" y="-28" width="66" height="52" rx="5" fill="#3A3F42" ${st}/><path d="M-36 14 L-14 -18" stroke="#fff" opacity=".5" stroke-width="5" stroke-linecap="round"/><rect x="28" y="-28" width="20" height="13" fill="#111"/><circle cx="38" cy="4" r="8" fill="#fff" ${st}/><path d="M-42 34 V42 M42 34 V42" ${st} stroke-width="8"/>`,
 tostador:TOSTADA.tostador,
 cuchillo:`<g transform="rotate(-35)"><path d="M-58 -10 H16 V12 H-30 Q-50 8 -58 -10Z" fill="#E5DFD7" ${st}/><path d="M16 -11 H54 Q60 0 54 13 H16Z" fill="#111" ${st}/></g>`,
 untador:TOSTADA.untador,
 plato:`<circle r="54" fill="#fff" ${st}/><circle r="45" fill="#D9DDDF"/><circle r="35" fill="#F7F8F8" stroke="#BFC5C8" stroke-width="3"/>`
};
const ic=pieza(IC);

/* ================= Piezas de la tostada ================= */
const LAMINAS=[...Array(15)].map((_,i)=>[-95+i*13.4,i%2?2:-2,14]);
const laminas=n=>LAMINAS.map(([x,y,r],i)=>{const u=Math.min(1,Math.max(0,n-i));return u>0?enTumbo(x,y,r,mez(1.8,1.04,u*u)):''}).join('');
// Salsa Bombay: una cucharada cremosa solo por encima del huevo. k va de 0 a 1
const enSalsa=u=>[2+Math.cos(u*14)*15*u,-1+Math.sin(u*14)*12*u];
const salsa=k=>k<=0?'':`<g transform="translate(2 0) scale(${mez(.25,1,Math.sqrt(k))})"><path d="M-31 -3 C-33 -18 -18 -27 -3 -25 C10 -31 29 -22 30 -7 C36 2 30 15 21 16 C17 28 4 25 -1 21 C-10 29 -23 24 -23 14 C-31 12 -34 4 -31 -3Z" fill="${SALSA[0]}" stroke="${SALSA[1]}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-19 -6 Q-13 -17 0 -16 Q15 -16 17 -5 Q16 6 3 6 Q-7 5 -6 -3" fill="none" stroke="#FFF8D2" stroke-width="5" stroke-linecap="round"/></g>`;
// Línea fina de tajín a lo largo de la tostada
const enLinea=u=>[-104+208*u,Math.sin(u*Math.PI*2)*5];
const lineaTajin=k=>rep(170,i=>{const u=((i*.618)%1);if(u>k)return '';const [x,y]=enLinea(u);return `<circle cx="${x}" cy="${y+((i*37)%13)-6}" r="${1.5+i%3*.5}" fill="${TAJIN[i%4]}"/>`});
// Sésamo negro repartido por toda la tostada
const GRANOS=AZ.filter(a=>a.x*a.x+a.y*a.y<.3);
const todoSesamo=k=>GRANOS.map((a,i)=>k*GRANOS.length>i?`<ellipse transform="translate(${a.x*208} ${a.y*84}) rotate(${a.r*2})" rx="4.6" ry="2.5" fill="#111"/>`:'').join('');
// crema, salsa, tajín, y sésamo van de 0 a 1; aguacate, de 0 a 15 láminas; h: caída del huevo
const bombay=(cx,cy,e,rot,{crema=1,aguacate=0,h=0,s=0,tajin=0,sesamo=0}={})=>tosta(cx,cy,e,rot,'bo',{tono:'quesoCrema',crema,remate:laminas(aguacate)
  +(h>0?`<g transform="translate(2 ${mez(-190,0,h*h)}) scale(${mez(1.5,1.08,h)})">${huevo}</g>`:'')+salsa(s)+(tajin>0?lineaTajin(tajin):'')+(sesamo>0?todoSesamo(sesamo):'')});
const una=o=>bombay(322,262,1.95,-2,o);

/* ================= Los pasos ================= */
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
  <rect x="${x+378}" y="${y+38}" width="88" height="46" rx="6" fill="#111"/>${txt(x+422,y+72,'0:30',32,'middle','#F2D98B')}<circle cx="${x+422}" cy="${y+134}" r="25" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M${x+422} ${y+130} V${y+116}" stroke="${K}" stroke-width="7" stroke-linecap="round"/><rect x="${x+384}" y="${y+196}" width="76" height="52" rx="8" fill="#fff" stroke="${K}" stroke-width="7"/>
  <g transform="translate(664 214) scale(.92)">${reloj(0,0,k,Math.round(30*k),'seg')}</g>${sello(664,392,lin(t,.88,.95))}`;
}
const hacerHuevo=(t,s)=>t<.55?cascar(t/.55):microondas((t-.55)/.45,s);
const tostar=tostarCon((i,c,b)=>i?'':`<g transform="translate(140.6 0) scale(1.25)">${rebanada(c,b)}</g>`,()=>ic('pan',664,190,1.7)+txt(664,316,'x 1',62,'middle'));
// Medio aguacate boca abajo, sin piel: el cuchillo lo corta y las láminas se abren
const ALTO=u=>98*Math.sqrt(Math.max(0,1-u*u))*(.8-.24*u), LADO=170, N=17;
const trozo=i=>{const a=-1+2*i/N,p=[...Array(9)].map((_,j)=>a+2/N*j/8);return `<path d="M${p.map(u=>`${(u*LADO).toFixed(1)} ${(-ALTO(u)).toFixed(1)}`).join(' L')} L${p.reverse().map(u=>`${(u*LADO).toFixed(1)} ${ALTO(u).toFixed(1)}`).join(' L')}Z" fill="#A9C75C" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M${((a+1/N)*LADO).toFixed(1)} ${(-ALTO(a+1/N)*.62).toFixed(1)} V${(ALTO(a+1/N)*.3).toFixed(1)}" stroke="#DDE68E" stroke-width="5" stroke-linecap="round"/>`};
function cortar(t){
  const n=lin(t,.08,.68)*(N-1),k=Math.floor(n+.001),an=n>0&&n<N-1,ab=tramo(t,.76,.88),dy=an?-Math.abs(Math.sin(n*Math.PI))*40:-60;
  const X=292+(-1+2*Math.min(N-1,Math.ceil(n))/N)*LADO;
  return `${mesa}<g transform="translate(292 270)">${rep(N,i=>`<g transform="translate(${(i-(N-1)/2)*(8*ab)+(i<k?-5:i>=k&&k>0?3:0)*(1-ab)} 0) rotate(${10*ab} ${(-1+(2*i+1)/N)*LADO} 0)">${trozo(i)}</g>`)}</g>
  <g opacity="${1-tramo(t,.7,.76)}" transform="translate(${X} ${268+dy}) scale(1.25)"><path d="M-7 -90 H9 V96 Q-3 78 -7 40Z" fill="#E5DFD7" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-11 -166 Q0 -174 13 -166 V-88 H-11Z" fill="#111" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>
  ${ic('aguacate',694,180,1.4)}${txt(694,302,'Medio',42,'middle')}${sello(694,400,lin(t,.9,.96))}`;
}
function untar(t,s){
  const k=lin(t,.1,.78),o=tramo(t,.02,.08)*(1-tramo(t,.8,.86));
  return `${mesa}${una({crema:k})}<g opacity="${o}" transform="translate(${mez(96,548,k)} ${262+Math.sin(s*7)*40}) rotate(-20) scale(1.9) translate(-17 25)">${IC.untador}<path transform="rotate(35)" d="M-9 -8 V-38 Q-9 -53 1 -53 Q10 -53 10 -38 V-8 Q2 -2 -9 -8Z" fill="#FFFDF5"/></g>
  ${ic('crema',704,170,1.35)}${txt(704,286,'Queso',34,'middle')}${txt(704,322,'crema',34,'middle')}${sello(704,408,lin(t,.88,.95))}`;
}
const montar=(t,s)=>`${mesa}${una({aguacate:lin(t,.06,.52)*15,h:lin(t,.62,.78)})}${columna(ic,[['aguacate','Medio',.02],['huevo','1 huevo',.56]],t,160)}${sello(704,424,lin(t,.88,.95))}`;
// La salsa cae solo sobre el huevo; después, una línea fina de tajín y otra de sésamo
function alinar(t,s){
  const a=lin(t,.06,.34),b=lin(t,.42,.6),c=lin(t,.68,.84),[x,y]=enSalsa(a),o=tramo(t,.01,.06)*(1-tramo(t,.35,.4)),e=1.95;
  const cae=(k,n,f)=>k<=0||k>=1?'':rep(n,i=>{const v=(s*1.7+i*.137)%1,[lx,ly]=enLinea(k);return f(322+e*lx+((i*29)%34)-17,mez(60,262+e*ly,v),i*47)});
  return `${mesa}${una({aguacate:15,h:1,s:a,tajin:b,sesamo:c})}${o>0?`<g opacity="${o}" transform="translate(${322+e*x} ${262+e*y-4}) rotate(18) scale(1.1)">${biberonSalsa}</g>`:''}
  ${cae(b,26,(X,Y,r)=>`<circle cx="${X}" cy="${Y}" r="2.8" fill="${TAJIN[r%4]}"/>`)}${c<=0||c>=1?'':rep(24,i=>{const v=(s*1.3+i*.137)%1;return `<ellipse transform="translate(${322+((i*i*13+i*67)%380)-190} ${mez(20,200+(i*53)%120,v)}) rotate(${v*220+i*40})" rx="7" ry="4" fill="#111"/>`})}
  ${columna(ic,[['salsa','Bombay',.02],['tajin','Tajín',.4],['sesamo','Sésamo',.66]],t)}${sello(704,448,lin(t,.91,.97))}`;
}
// Plato blanco y gris claro
const plato=(cx,cy)=>`<ellipse cx="${cx+8}" cy="${cy+12}" rx="236" ry="236" fill="var(--animacion-sombra)"/><circle cx="${cx}" cy="${cy}" r="233" fill="#fff" stroke="${K}" stroke-width="7"/><circle cx="${cx}" cy="${cy}" r="212" fill="#D9DDDF"/><circle cx="${cx}" cy="${cy}" r="180" fill="#F7F8F8" stroke="#BFC5C8" stroke-width="4"/><path d="M${cx-196} ${cy-62} A206 206 0 0 1 ${cx-66} ${cy-195}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`;
// Brotes sueltos alrededor de la tostada, como caídos a mano: x, y, giro, tamaño, hojas, color y curva del tallo. k va de 0 a 1
const SUELTOS=[[-128,-118,-38,.95,3,VERDE,6],[-96,-150,64,.72,2,MORADO,-7],[-30,-168,12,.88,2,CLARO,8],[-6,-128,-96,.7,3,VERDE,-5],[74,-172,-24,.8,3,MORADO,6],[112,-128,48,1,2,VERDE,-8],[152,-104,130,.68,3,CLARO,5],
 [188,-62,20,.72,2,VERDE,7],[196,52,-70,.8,3,VERDE,-6],[146,112,165,.92,2,MORADO,6],[98,150,-142,.74,3,CLARO,-7],[52,118,82,.7,2,VERDE,5],[20,176,-160,.95,3,VERDE,8],[-52,142,118,.8,2,CLARO,-6],[-88,172,-58,.7,3,MORADO,6],[-138,122,-118,.98,2,VERDE,-8],[-186,82,36,.74,3,VERDE,6],[-198,-58,-14,.78,2,MORADO,-5]];
const corona=k=>SUELTOS.map(([x,y,r,e,...b],i)=>{const u=Math.min(1,Math.max(0,(k*SUELTOS.length-(i*7)%SUELTOS.length)));return u>0?brote(x,y,r+(1-u)*60,e*mez(1.8,1,u*u),...b):''}).join('');
// Primero el aceite en el plato, luego la tostada encima y los brotes alrededor
const enPlato=u=>{const a=u*Math.PI*5,r=mez(20,150,u);return [Math.cos(a)*r,Math.sin(a)*r*.86]};
function emplatar(t){
  const cx=290,cy=258,k=lin(t,.06,.34),o=tramo(t,.02,.07)*(1-tramo(t,.35,.4)),p=tramo(t,.44,.62),b=lin(t,.66,.86),[x,y]=enPlato(k),v=mez(1,.3,tramo(t,.42,.6));
  return `${mesa}${plato(cx,cy)}${k>0?`<path opacity="${v}" transform="translate(${cx} ${cy})" d="${rep(Math.ceil(k*120)+1,i=>`${i?'L':'M'}${enPlato(Math.min(k,i/120)).map(n=>n.toFixed(1)).join(' ')} `)}" fill="none" stroke="#EFC64A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`:''}
  ${o>0?`<g opacity="${o}"><path d="M${cx+x} ${cy+y} V${cy+y-60}" stroke="#F2C230" stroke-width="5" stroke-linecap="round"/><g transform="translate(${cx+x+52} ${cy+y-80}) rotate(-110) scale(1.1)">${IC.aceite}</g></g>`:''}
  ${p>0?bombay(mez(-330,cx,p),cy,1.42,mez(-30,-6,p),{aguacate:15,h:1,s:1,tajin:1,sesamo:1}):''}${b>0?`<g transform="translate(${cx} ${cy})">${corona(b)}</g>`:''}
  ${columna(ic,[['aceite','Aceite',.02],['brotes','Brotes',.62]],t,160)}${sello(704,424,lin(t,.9,.96))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 tostar:{f:tostar,seg:4,quieto:.95,a:'Una rebanada se tuesta en el tostador, con el calor por arriba, hasta que está dorada.'},
 huevo:{f:hacerHuevo,seg:9,quieto:.99,a:'Se casca un huevo en un recipiente de plástico, se le echa una pizca de sal, se tapa y pasa 30 segundos en el microondas.'},
 cortar:{f:cortar,seg:4.5,quieto:.98,a:'Un cuchillo corta medio aguacate en láminas.'},
 untar:{f:untar,seg:4,quieto:.96,a:'Un cuchillo de punta redonda extiende el queso crema en la tostada.'},
 montar:{f:montar,seg:5,quieto:.97,a:'Las láminas de aguacate se colocan sobre el queso crema y el huevo va encima.'},
 alinar:{f:alinar,seg:8,quieto:.99,a:'La salsa Bombay cae solo sobre el huevo. Después van una línea fina de tajín y sésamo negro por toda la tostada.'},
 emplatar:{f:emplatar,seg:7,quieto:.98,a:'Se riega un poco de aceite en un plato blanco y gris claro, se pone la tostada encima y se decora con brotes alrededor.'}
};
