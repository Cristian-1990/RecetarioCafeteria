import { lin, tramo, mez, color, rep, K, st, pieza, txt, vapor, sello, HIELOS, BRIK_LECHE, CHOCO, PAJITA } from './comun.js';
import { VASO_ALTO, caen, leche, pajita } from './vaso-hielo.js';
import { GOTA_CALIENTE, BOL, BATIDOR, bascula, cuenco, hervidor, lupa, verterBol } from './bol.js';

// Igual que el ice matcha, con chocolate rallado y fundido en lugar del matcha
const FUNDIDO=[90,46,24], AGUA=[143,205,226], TONO={arriba:FUNDIDO,medio:[128,80,52],espuma:[156,104,70]};
const CLARO='#8A5233';
// Una viruta de chocolate rallado
const viruta=(x,y,r,e=1,col=CHOCO)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-11 4 Q-6 -8 4 -5 Q11 -2 9 5" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"/>`;
// Montón de virutas: ancho w, alto h, apoyado en y
const monton=(x,y,w,h)=>h<=1?'':`<path d="M${x-w} ${y} Q${x-w*.45} ${y-h*.45} ${x} ${y-h} Q${x+w*.45} ${y-h*.45} ${x+w} ${y}Z" fill="${CHOCO}"/>${rep(22,i=>{const u=((i*13)%22)/21*2-1,v=((i*7)%5)/5;return viruta(x+u*w*.86,y-h*(1-Math.abs(u))*(1-v*.8)-3,i*47,.8,i%3?CHOCO:CLARO)})}`;

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 hielo:HIELOS,
 chocolate:`<g transform="rotate(-10 0 -20)"><rect x="-30" y="-56" width="60" height="70" rx="6" fill="${CHOCO}" ${st}/><path d="M0 -54 V12 M-28 -32 H28 M-28 -9 H28" stroke="${CLARO}" stroke-width="4"/></g>${monton(0,50,54,50)}`,
 agua:GOTA_CALIENTE,
 leche:BRIK_LECHE,
 vaso:VASO_ALTO,
 bol:BOL,
 batidor:BATIDOR,
 bascula:bascula('30 g'),
 pajita:PAJITA
};
const ic=pieza(IC);

/* ================= Los 2 pasos ================= */
// Todo en el bol: chocolate rallado, agua caliente y a remover con el bambú hasta que se funde
const COL=k=>color(AGUA,FUNDIDO,Math.min(1,k*1.5));
function fundir(v,s){
  const t=Math.min(.92,v*1.1);                                  // el final se queda un momento a la vista
  const cx=212,c=lin(t,.06,.24),cae=c>0&&c<1,o=tramo(t,0,.04)*(1-tramo(t,.25,.29)),giro=-112*tramo(t,.02,.07);
  const e=tramo(t,.27,.32)*(1-tramo(t,.47,.51)),a=lin(t,.33,.47),g=tramo(t,.52,.57)*(1-tramo(t,.93,.97)),k=lin(t,.56,.88),niv=a>0?mez(444,402,a):null,x=cx+Math.sin(s*11)*52*g;
  const gramos=tramo(t,0,.04)*(1-tramo(t,.26,.3)),agua=tramo(t,.29,.33)*(1-tramo(t,.49,.53));
  return `${cae?rep(16,i=>{const v=(s*1.2+i*.137)%1;return viruta(cx-26+((i*37)%52),mez(150,430-c*50,v*v),s*200+i*60,.9,i%3?CHOCO:CLARO)}):''}
  ${g>0?`<g opacity="${Math.min(1,g*2)}" transform="translate(${x} ${mez(-140,316,g)}) rotate(${Math.sin(s*11)*4*g}) scale(1.85)">${BATIDOR}</g>`:''}
  ${cuenco(cx,niv,COL(Math.max(a*.45,k)),`<g opacity="${1-tramo(k,.45,.95)}">${monton(cx,446,60+c*46,mez(c*84,34,k))}</g>${k>0&&k<1?rep(9,i=>`<g opacity="${1-tramo(k,.5,1)}">${viruta(cx-92+i*23+Math.sin(s*5+i)*9,414+(i*7)%20,s*90+i*50,.7)}</g>`):''}`)}
  ${o>0?`<g opacity="${o}" transform="translate(${cx+44} 100) rotate(${giro})"><path d="M-46 -40 H46 L36 46 H-36Z" fill="#fff" ${st}/>${monton(0,42,34,(1-c)*62)}</g>`:''}
  ${a>0&&a<1?`<path d="M${cx} 176 V${niv+6}" stroke="#8FCDE2" stroke-width="13" stroke-linecap="round"/>`:''}${hervidor(cx,e)}
  ${gramos>0?`<g opacity="${gramos}">${txt(478,268,'30 g',66)}${txt(478,316,'chocolate rallado',29)}</g>`:''}${agua>0?`<g opacity="${agua}">${txt(478,268,'20 ml',66)}${txt(478,316,'agua caliente',35)}</g>`:''}${vapor(cx,302,tramo(t,.44,.5)*(1-g),s)}
  ${lupa(124,lin(t,.58,.63),`rgb(${TONO.medio})`,[[-34,-30,20],[22,-38,80],[40,8,140],[-8,18,40],[-46,30,100],[14,50,10],[-4,-10,60]].map(([X,Y,r])=>viruta(530+X,124+Y,r,1.9)).join(''),'Trozos','sueltos',1)}
  ${lupa(344,lin(t,.83,.89),`rgb(${FUNDIDO})`,`<path d="M484 330 Q510 296 548 300" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="M500 384 Q536 402 570 372" fill="none" stroke="${CLARO}" stroke-width="9" stroke-linecap="round"/>`,'Fundido','y liso',0)}`;
}
// Todo en el vaso, sin cortes: hielos, leche, chocolate y pajita
function servir(v,s){
  const t=Math.min(1,v*1.13);                                   // el final se queda un momento a la vista
  const cx=310,fila=(i,d,c,de)=>{const o=mez(.3,1,tramo(t,de,de+.03));return ic(d,532,64+i*82,.6,0,o)+txt(580,77+i*82,c,33,'start',K,o)};
  const vasoLleno=t<.24?caen(cx,s,lin(t,.02,.21)*4):t<.5?leche((t-.24)/.26*.875,s,false):t<.77?verterBol((t-.5)/.27*.835,s,TONO):pajita((t-.77)/.23,s,TONO,cx,false);
  return `${vasoLleno}${fila(0,'hielo','4 hielos',0)}${fila(1,'leche','Leche',.24)}${fila(2,'chocolate','Chocolate',.5)}${fila(3,'pajita','Pajita',.77)}${sello(600,396,lin(t,.91,.95))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 fundir:{f:fundir,seg:7,quieto:.91,a:'En el bol caen 30 gramos de chocolate rallado y un poco de agua caliente, y el batidor de bambú lo remueve. Con trozos sueltos hay que seguir; fundido y liso está listo.'},
 servir:{f:servir,seg:7,quieto:.98,a:'Cuatro hielos grandes llenan un vaso alto hasta el ras. Encima van la leche, hasta cuatro quintos, y el chocolate fundido. Al final entra una pajita.'}
};
