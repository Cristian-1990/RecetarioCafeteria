import { lin, tramo, mez, rep } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { DEGRADADOS, UTENSILIOS, G, o, X, TAJIN, tabla, listo, columna, cuchilloDePie, untadorCon, platoBlanco, deUnoEnUno, motas, semillas, brote, enVuelo, tosta, tostarCon } from './tostada-pintada.js';
import { dibujos as H, huevo, biberonSalsa, enSalsa, salsa, hacerHuevo } from './huevo-bombay.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 pan:T.pan,
 crema:T.crema,
 huevo:H.huevo,
 aguacate:T.aguacate,
 salsa:H.salsa,
 sal:H.sal,
 tajin:H.tajin,
 sesamo:T.sesamo,
 brotes:T.brotes,
 aceite:T.aceite,
 recipiente:H.recipiente,
 microondas:H.microondas,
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
