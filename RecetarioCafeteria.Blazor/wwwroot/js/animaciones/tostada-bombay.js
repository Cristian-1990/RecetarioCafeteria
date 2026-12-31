import { lin, tramo, mez, rep, txt } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { DEGRADADOS, UTENSILIOS, D, G, o, X, TAJIN, tabla, apoyo, etiqueta, listo, columna, cuchilloDePie, untadorCon, biberonDe, platoBlanco, deUnoEnUno, motas, semillas, brote, enVuelo, tosta, tostarCon } from './tostada-pintada.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const HUEVO='M-45 2C-47 -24 -26 -41 0 -41C27 -42 47 -23 45 2C46 26 25 41 -1 41C-27 41 -44 25 -45 2Z';
// Huevo hecho en su recipiente redondo, visto desde arriba
const huevo=`<ellipse cx="2" cy="10" rx="46" ry="40" fill="#2A1206" opacity=".35"/><path d="${HUEVO}" transform="translate(0 4)" fill="#CDBF9E" ${o(D,2.5)}/><path d="${HUEVO}" fill="${G('huevo')}" ${o(D,2.5)}/><circle cy="-1" r="19" fill="${G('yema')}" ${o('#A85A08',2.2)}/><ellipse cx="-7" cy="-8" rx="6" ry="4" transform="rotate(-30 -7 -8)" fill="#fff" opacity=".85"/>`;
// Recipiente redondo de plástico, de lado. dentro: lo que se ve a través; tapa: altura de la tapa, o nada
const TARRO='M-86 -46H86L72 46Q70 54 60 54H-60Q-70 54 -72 46Z';
const recipiente=(dentro='',tapa=null)=>`${apoyo(3,55,80,9)}<path d="${TARRO}" fill="#EAF6FB" fill-opacity=".72"/>${dentro}<path d="${TARRO}" fill="none" ${o(D,5)}/><path d="M-72 -30L-62 34" ${o('#fff',6)} opacity=".85"/>${tapa===null?'':`<g transform="translate(0 ${-tapa})"><rect x="-20" y="-76" width="40" height="16" rx="5" fill="${G('tapa')}" ${o(D,4)}/><rect x="-95" y="-63" width="190" height="22" rx="8" fill="${G('tapa')}" ${o(D,5)}/><path d="M-80 -56H20" ${o('#fff',4)}/></g>`}`;
// Huevo dentro del recipiente. q: de crudo (0) a hecho (1)
const enTarro=q=>`<path d="M-76 14Q-40 6 0 6T76 14L71 44Q70 50 60 50H-60Q-70 50 -71 44Z" fill="${G('clara')}" opacity="${1-q}"/><path d="M-76 10Q-40 0 0 0T76 10L71 44Q70 50 60 50H-60Q-70 50 -71 44Z" fill="${G('huevo')}" stroke="#D0C4A8" stroke-width="3" opacity="${q}"/><path d="M-30 12A30 25 0 0 1 30 12Q30 24 0 24Q-30 24 -30 12Z" fill="${G('yema')}" ${o('#A85A08',3)}/><path d="M-16 2Q-10 -6 0 -7" fill="none" ${o('#fff',4)} opacity=".8"/>`;
const IC={
 pan:T.pan,
 crema:T.crema,
 huevo:DEGRADADOS+`<ellipse cx="3" cy="52" rx="38" ry="8" fill="#5A2E0C" opacity=".28"/><path d="M0 -52C26 -52 41 -14 41 11C41 36 22 51 0 51C-22 51 -41 36 -41 11C-41 -14 -26 -52 0 -52Z" fill="${G('cascara')}" ${o(D,3)}/><path d="M-24 0Q-20 -22 -8 -34" fill="none" ${o('#fff',7)} opacity=".75"/><path d="M12 -8h.1M22 14h.1M4 30h.1M-10 18h.1M16 34h.1" ${o('#B67A48',3)}/>`,
 aguacate:T.aguacate,
 salsa:T.salsa,
 sal:A.sal,
 tajin:T.tajin,
 sesamo:T.sesamo,
 brotes:T.brotes,
 aceite:T.aceite,
 recipiente:DEGRADADOS+`<g transform="translate(0 10) scale(.6)">${recipiente(enTarro(1),0)}</g>`,
 microondas:DEGRADADOS+`<ellipse cx="3" cy="46" rx="56" ry="7" fill="#5A2E0C" opacity=".28"/><path d="M-42 36V44M42 36V44" ${o(D,9)}/><rect x="-58" y="-40" width="116" height="77" rx="9" fill="${G('chapa')}" ${o(D,3)}/><rect x="-48" y="-29" width="68" height="55" rx="7" fill="#33292A" ${o(D,3)}/><path d="M-37 14L-13 -18M-22 14L-6 -8" ${o('#fff',5)} opacity=".4"/><rect x="28" y="-29" width="22" height="13" rx="3" fill="#33292A"/><path d="M32 -22H45" ${o('#F6C94A',3)}/><circle cx="39" cy="3" r="9" fill="${G('loza')}" ${o(D,3)}/><rect x="30" y="18" width="18" height="9" rx="3" fill="${G('loza')}" ${o(D,2.5)}/>`,
 tostador:UTENSILIOS.tostador,
 cuchillo:UTENSILIOS.cuchillo,
 untador:UTENSILIOS.untador,
 plato:UTENSILIOS.platoBlanco
};

/* ================= Piezas de la tostada ================= */
// Lámina de aguacate: verde por fuera y amarilla por dentro
const LAMINA='M-3 -42C13 -36 17 -12 14 8C12 27 5 40 -4 43C-9 28 -7 12 -7 0C-7 -14 -8 -30 -3 -42Z';
const lamina=(x,y,g,e=1)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${.8*e} ${.86*e})"><path d="${LAMINA}" transform="translate(3 4)" fill="#2A1206" opacity=".35"/><path d="${LAMINA}" fill="#4C7C26" ${o('#28430F',2.2)}/><path d="M-3 -36C8 -30 12 -10 9 7C7 22 2 33 -3 36C-6 24 -4 10 -4 0C-4 -12 -5 -27 -3 -36Z" fill="${G('lamina')}"/><path d="M0 -24Q5 -8 3 8" fill="none" ${o('#fff',2.2)} opacity=".7"/></g>`;
const LAMINAS=[...Array(16)].map((_,i)=>[i<8?-96+i*10:27+(i-8)*9.6,i%2*3-1,12]);
// Salsa Bombay: una cucharada cremosa solo por encima del huevo. k va de 0 a 1
const enSalsa=u=>[Math.cos(u*14)*17*u,Math.sin(u*14)*13*u];
const MANCHA='M-31 -3C-33 -18 -18 -27 -3 -25C10 -31 29 -22 30 -7C36 2 30 15 21 16C17 28 4 25 -1 21C-10 29 -23 24 -23 14C-31 12 -34 4 -31 -3Z';
const salsa=k=>k<=0?'':`<g transform="scale(${mez(.28,1.12,Math.sqrt(k))})"><path d="${MANCHA}" transform="translate(1 4)" fill="#8A6A2A" opacity=".45"/><path d="${MANCHA}" fill="${G('salsa')}" ${o('#A07818',2.2)}/><path d="M-20 -4C-20 -18 0 -22 13 -16M-13 13Q-4 18 6 14" fill="none" ${o('#fff',4)} opacity=".85"/></g>`;
// Línea fina de tajín a lo largo de la tostada y sésamo negro repartido por toda ella
const enLinea=u=>[-100+202*u,3-6*u];
const azar=i=>Math.abs(Math.sin(i*12.9898)*43758.5453)%1;
const LINEA=[...Array(300)].map((_,i)=>{const u=i/300,[x,y]=enLinea(u);return [x.toFixed(1),(y+(azar(i)+azar(i+500)-1)*8).toFixed(1)]});
const GRANOS=[...Array(80)].map((_,i)=>[(.5+i*.7549)%1*2-1,(.5+i*.5698)%1*2-1]).filter(([x,y])=>x*x+y*y<1).slice(0,44).map(([x,y])=>[x*100,y*41]);
// crema, salsa, tajín y sésamo van de 0 a 1; aguacate, de 0 a 16 láminas; h: caída del huevo
export const bombay=(cx,cy,e,g,{crema=1,aguacate=0,h=0,s=0,tajin=0,sesamo=0}={})=>tosta(cx,cy,e,g,'bo',{tono:'quesoCrema',crema,remate:deUnoEnUno(LAMINAS,aguacate,([x,y,r],u)=>lamina(x,y,r,mez(1.8,1,u*u)))
  +(h>0?`<g transform="translate(0 ${mez(-190,0,h*h)}) scale(${mez(1.4,1,h)})">${huevo}</g>`:'')+salsa(s)+(tajin>0?motas(LINEA,tajin,['#D9501E','#A8300E','#F58A45'],2.9):'')+(sesamo>0?semillas(GRANOS,sesamo):'')});
const EU=1.86, YU=258, una=q=>bombay(X,YU,EU,-2,q);
export const TODO={aguacate:16,h:1,s:1,tajin:1,sesamo:1};

/* ================= Los pasos ================= */
// Primero se casca el huevo en el recipiente y se tapa; después, 30 segundos de microondas
function cascar(t){
  const a=tramo(t,.1,.26),c=lin(t,.26,.42),p=lin(t,.5,.66),cae=c*c,x=300,y=384;
  const mitad=m=>`<g transform="translate(${x+m*mez(0,62,a)} 118) rotate(${m*mez(0,38,a)})"><path d="M0 -58C${m*30} -58 ${m*46} -18 ${m*46} 12C${m*46} 40 ${m*24} 56 0 56L${m*9} 34L${m*-4} 14L${m*8} -6L${m*-4} -28L${m*6} -42Z" fill="${G('cascara')}" ${o(D,5)}/></g>`;
  return `${DEGRADADOS}${t<.5?`<g opacity="${1-tramo(t,.4,.48)}">${mitad(-1)}${mitad(1)}</g>`:''}
  ${c>0&&c<1?`<g transform="translate(${x} ${mez(130,y+8,cae)})"><ellipse rx="42" ry="34" fill="${G('clara')}" ${o('#A9B08E',3)}/><circle r="22" fill="${G('yema')}" ${o('#A85A08',3)}/></g>`:''}
  <g transform="translate(${x} ${y}) scale(1.4)">${recipiente(c>=1?enTarro(0):'',t>.68?mez(230,0,tramo(t,.7,.86)):null)}</g>
  ${p>0&&p<1?`<g transform="translate(${x+52} 176) rotate(-140) scale(1.3)">${enVuelo(A.sal)}</g>${rep(12,i=>{const v=(p*3+i*.137)%1;return `<rect x="${x-34+(i*29)%60}" y="${mez(250,y+6,v)}" width="6" height="6" fill="#fff" ${o('#8E8574',1.5)}/>`})}`:''}
  ${columna(IC,[['huevo','1 huevo'],['sal','Una pizca',.46],['recipiente','Tápalo',.68]],t)}`;
}
const reloj=(k,seg)=>{const a=k*Math.PI*2,x=62*Math.sin(a),y=-62*Math.cos(a);return `<ellipse cx="4" cy="8" rx="84" ry="84" fill="#2A1206" opacity=".35"/><circle r="82" fill="${G('loza')}" ${o(D,6)}/><circle r="66" fill="#FFFDF6"/>${k>=1?'<circle r="62" fill="#F6C94A"/>':k>0?`<path d="M0 0V-62A62 62 0 ${k>.5?1:0} 1 ${x} ${y}Z" fill="#F6C94A"/>`:''}${txt(0,12,seg,50,'middle','#111')}${txt(0,38,'seg',24,'middle','#111')}`};
function microondas(t,s){
  const k=lin(t,.12,.84),on=k>0&&k<1,x=52,y=124;
  return `${DEGRADADOS}${apoyo(x+246,450,250,18)}<path d="M${x+50} 432V446M${x+438} 432V446" ${o(D,20)}/><rect x="${x}" y="${y}" width="488" height="306" rx="24" fill="${G('chapa')}" ${o(D,6)}/><path d="M${x+28} ${y+17}H${x+300}" ${o('#fff',7)}/>
  <rect x="${x+30}" y="${y+34}" width="328" height="238" rx="18" fill="${on?'#FFD98A':'#5A4A44'}" ${o(D,6)}/><path d="M${x+36} ${y+212}H${x+352}V${y+256}Q${x+352} ${y+266} ${x+342} ${y+266}H${x+46}Q${x+36} ${y+266} ${x+36} ${y+256}Z" fill="#2A1206" opacity=".25"/><ellipse cx="${x+194}" cy="${y+246}" rx="136" ry="14" fill="${G('loza')}" ${o(D,4)}/>
  <g transform="translate(${x+194+(on?Math.sin(s*3)*5:0)} ${y+186}) scale(1.08)">${recipiente(enTarro(k),0)}</g>
  ${on?[0,1,2].map(i=>`<path d="M${x+82+i*92} ${y+62}q14 -12 28 0t28 0" fill="none" ${o('#E8702A',7)} opacity="${.55+.4*Math.sin(s*6+i*2)}"/>`).join(''):''}
  <rect x="${x+376}" y="${y+36}" width="92" height="50" rx="9" fill="#241A1A" ${o(D,4)}/>${txt(x+422,y+72,'0:30',32,'middle','#F6D98A')}<circle cx="${x+422}" cy="${y+136}" r="27" fill="${G('loza')}" ${o(D,5)}/><path d="M${x+422} ${y+132}V${y+118}" ${o(D,7)}/><rect x="${x+374}" y="${y+192}" width="96" height="56" rx="11" fill="${G('loza')}" ${o(D,5)}/>${txt(x+422,y+229,'100%',26,'middle','#111')}
  <g transform="translate(692 190)">${reloj(k,Math.round(30*k))}</g>${etiqueta(692,318,'Potencia')}${etiqueta(692,372,'100 %')}${listo(lin(t,.88,.95))}`;
}
const hacerHuevo=(t,s)=>t<.55?cascar(t/.55):microondas((t-.55)/.45,s);
const tostar=tostarCon(1,T.pan);
// Medio aguacate boca abajo, sin piel: el cuchillo lo corta y las láminas se abren
const ALTO=u=>98*Math.sqrt(Math.max(0,1-u*u))*(.8-.24*u), LADO=176, N=17;
const contorno=(desde,hasta)=>{const p=[...Array(9)].map((_,j)=>desde+(hasta-desde)*j/8);return `M${p.map(u=>`${(u*LADO).toFixed(1)} ${(-ALTO(u)).toFixed(1)}`).join('L')}L${p.reverse().map(u=>`${(u*LADO).toFixed(1)} ${ALTO(u).toFixed(1)}`).join('L')}Z`};
const trozo=i=>{const a=-1+2*i/N,m=a+1/N,d=contorno(a,a+2/N);return `<path d="${d}" transform="translate(3 9)" fill="#2A1206" opacity=".28"/><path d="${d}" fill="${G('aguacate')}" ${o('#4F7420',3.5)}/><path d="M${(m*LADO).toFixed(1)} ${(-ALTO(m)*.66).toFixed(1)}V${(ALTO(m)*.2).toFixed(1)}" ${o('#F4F8C8',5)} opacity=".8"/>`};
function cortar(t){
  const n=lin(t,.08,.68)*(N-1),k=Math.floor(n+.001),an=n>0&&n<N-1,ab=tramo(t,.76,.88),dy=an?-Math.abs(Math.sin(n*Math.PI))*40:-60;
  const x=X+(-1+2*Math.min(N-1,Math.ceil(n))/N)*LADO,op=1-tramo(t,.7,.76);
  return `${tabla}<g transform="translate(${X} 272)">${rep(N,i=>`<g transform="translate(${(i-(N-1)/2)*(7*ab)+(i<k?-5:i>=k&&k>0?3:0)*(1-ab)} 0) rotate(${10*ab} ${(-1+(2*i+1)/N)*LADO} 0)">${trozo(i)}</g>`)}</g>
  ${op>0?`<g opacity="${op}">${cuchilloDePie(x,270+dy,1.25)}</g>`:''}${columna(IC,[['aguacate','Medio']],t)}${listo(lin(t,.9,.96))}`;
}
function untar(t){
  const k=lin(t,.1,.78);
  return `${tabla}${una({crema:k})}${untadorCon('quesoCrema',mez(X-195,X+215,k),YU+Math.sin(k*28)*38,tramo(t,.02,.08)*(1-tramo(t,.8,.86)))}${columna(IC,[['crema','Queso']],t)}${listo(lin(t,.88,.95))}`;
}
const montar=t=>`${tabla}${una({aguacate:lin(t,.06,.52)*16,h:lin(t,.62,.78)})}${columna(IC,[['aguacate','Medio',.02],['huevo','1 huevo',.56]],t)}${listo(lin(t,.88,.95))}`;
// La salsa cae solo sobre el huevo; después, una línea fina de tajín y sésamo por toda la tostada
const biberonSalsa=biberonDe(G('salsa'));
function alinar(t,s){
  const a=lin(t,.06,.34),b=lin(t,.42,.6),c=lin(t,.68,.84),[x,y]=enSalsa(a),op=tramo(t,.01,.06)*(1-tramo(t,.35,.4)),[u,v]=enLinea(b);
  return `${tabla}${una({aguacate:16,h:1,s:a,tajin:b,sesamo:c})}${op>0?`<g opacity="${op}" transform="translate(${X+EU*x} ${YU+EU*y-4}) rotate(18) scale(1.1)">${biberonSalsa}</g>`:''}
  ${b>0&&b<1?rep(26,i=>{const w=(s*1.7+i*.137)%1;return `<circle cx="${X+EU*u+((i*29)%34)-17}" cy="${mez(60,YU+EU*v,w)}" r="2.8" fill="${TAJIN[i%3]}"/>`}):''}
  ${c>0&&c<1?rep(24,i=>{const w=(s*1.3+i*.137)%1;return `<ellipse transform="translate(${X+((i*i*13+i*67)%380)-190} ${mez(20,200+(i*53)%120,w)}) rotate(${w*220+i*40})" rx="7" ry="4" fill="#1E1B22"/>`}):''}
  ${columna(IC,[['salsa','Bombay',.02],['tajin','Tajín',.4],['sesamo','Sésamo',.66]],t)}${listo(lin(t,.91,.97))}`;
}
// En el plato blanco: primero el aceite, luego la tostada encima y los brotes alrededor. Todo va de 0 a 1
const enPlato=u=>[-134*Math.cos(u*Math.PI),6+48*Math.sin(u*Math.PI)];
const BROTES=[[-122,2,-25,0],[-94,42,10,1],[-42,56,-15,0],[14,60,20,0],[66,52,-20,1],[108,36,15,0],[128,-6,30,0]];
export const servidaBombay=(aceite=1,pan=1,brotes=1)=>{
  const [x,y]=enPlato(aceite),linea=(c,w)=>`<path d="${rep(Math.ceil(aceite*60)+1,i=>`${i?'L':'M'}${enPlato(Math.min(aceite,i/60)).map(n=>n.toFixed(1)).join(' ')}`)}" fill="none" ${o(c,w)}/>`;
  return `${platoBlanco}${aceite>0?linea('#B98A12',7)+linea('#F4CE45',4.6):''}${aceite>0&&aceite<1?`<g><path d="M${x} ${y}V${y-34}" ${o('#F2C530',3)}/><g transform="translate(${x+34} ${y-42}) rotate(-110) scale(.6)">${enVuelo(T.aceite)}</g></g>`:''}
  ${pan>0?bombay(mez(-420,0,pan),-26,.92,mez(-30,-2,pan),TODO):''}${deUnoEnUno(BROTES,brotes*BROTES.length,([bx,by,r,m],u)=>brote(bx,by,r+(1-u)*60,m,1.25*mez(1.8,1,u*u)))}`;
};
const emplatar=t=>`${DEGRADADOS}<g transform="translate(300 290) scale(1.95)">${servidaBombay(lin(t,.06,.34),tramo(t,.44,.62),lin(t,.66,.86))}</g>${columna(IC,[['aceite','Aceite',.02],['brotes','Brotes',.62]],t)}${listo(lin(t,.9,.96))}`;

/* ================= Lo que usa la app ================= */
export const dibujos=IC, fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 tostar:{f:tostar,seg:4,quieto:.95,a:'Una rebanada se tuesta en el tostador, con el calor por arriba, hasta que está dorada.'},
 huevo:{f:hacerHuevo,seg:9,quieto:.99,a:'Se casca un huevo en un recipiente de plástico, se le echa una pizca de sal, se tapa y pasa 30 segundos en el microondas a potencia 100 %.'},
 cortar:{f:cortar,seg:4.5,quieto:.98,a:'Un cuchillo corta medio aguacate en láminas.'},
 untar:{f:untar,seg:4,quieto:.96,a:'Un cuchillo de punta redonda extiende el queso crema en la tostada.'},
 montar:{f:montar,seg:5,quieto:.97,a:'Las láminas de aguacate se colocan sobre el queso crema y el huevo va encima.'},
 alinar:{f:alinar,seg:8,quieto:.99,a:'La salsa Bombay cae solo sobre el huevo. Después van una línea fina de tajín y sésamo negro por toda la tostada.'},
 emplatar:{f:emplatar,seg:7,quieto:.98,a:'Se riega un poco de aceite en un plato blanco y gris claro, se pone la tostada encima y se decora con brotes alrededor.'}
};
