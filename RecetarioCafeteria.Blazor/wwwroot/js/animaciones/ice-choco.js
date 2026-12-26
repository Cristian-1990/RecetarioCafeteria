import { lin, tramo, mez, color, rep, K, st, txt, vapor, sello, HIELOS, BRIK_LECHE, CHOCO, PAJITA } from './comun.js';
import { VASO_ALTO, caen, puestos, leche, pajita } from './vaso-hielo.js';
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

/* ================= Los 5 pasos ================= */
// Los hielos en el vaso y, al lado, el chocolate rallado en el bol
function preparar(t,s){
  const vx=150,bx=560,n=lin(t,.05,.42)*4,k=lin(t,.52,.82),cae=k>0&&k<1,o=tramo(t,.45,.5)*(1-tramo(t,.84,.89)),g=-112*tramo(t,.48,.54);
  return `${caen(vx,s,n)}${txt(246,268,'x '+puestos(n),60)}
  ${cae?rep(16,i=>{const v=(s*1.2+i*.137)%1;return viruta(bx-26+((i*37)%52),mez(150,430-k*50,v*v),s*200+i*60,.9,i%3?CHOCO:CLARO)}):''}
  ${cuenco(bx,null,'#fff',monton(bx,446,60+k*46,k*84))}
  ${o>0?`<g opacity="${o}" transform="translate(${bx+44} 100) rotate(${g})"><path d="M-46 -40 H46 L36 46 H-36Z" fill="#fff" ${st}/>${monton(0,42,34,(1-k)*62)}</g>`:''}
  ${txt(bx-60,140,'30 g',62,'end',K,mez(.3,1,tramo(t,.45,.5)))}${sello(336,372,lin(t,.88,.94))}`;
}
// Agua caliente encima y a remover con el bambú hasta que se funde
const COL=(k)=>color(AGUA,FUNDIDO,Math.min(1,k*1.5));
function fundir(t,s){
  const cx=212,e=tramo(t,.02,.08)*(1-tramo(t,.3,.35)),a=lin(t,.09,.29),g=tramo(t,.37,.43)*(1-tramo(t,.9,.95)),k=lin(t,.42,.86),niv=a>0?mez(444,402,a):null,x=cx+Math.sin(s*11)*52*g;
  const agua=tramo(t,.03,.08)*(1-tramo(t,.33,.38)),mal=lin(t,.46,.52),bien=lin(t,.8,.87);
  return `${g>0?`<g opacity="${Math.min(1,g*2)}" transform="translate(${x} ${mez(-140,316,g)}) rotate(${Math.sin(s*11)*4*g}) scale(1.85)">${BATIDOR}</g>`:''}
  ${cuenco(cx,niv,COL(Math.max(a*.45,k)),`<g opacity="${1-tramo(k,.45,.95)}">${monton(cx,446,106,mez(84,34,k))}</g>${k>0&&k<1?rep(9,i=>`<g opacity="${1-tramo(k,.5,1)}">${viruta(cx-92+i*23+Math.sin(s*5+i)*9,414+(i*7)%20,s*90+i*50,.7)}</g>`):''}`)}
  ${a>0&&a<1?`<path d="M${cx} 176 V${niv+6}" stroke="#8FCDE2" stroke-width="13" stroke-linecap="round"/>`:''}${hervidor(cx,e)}
  ${agua>0?`<g opacity="${agua}">${txt(478,268,'20 ml',66)}${txt(478,316,'agua caliente',35)}</g>`:''}${vapor(cx,302,tramo(t,.26,.34)*(1-g),s)}
  ${lupa(124,mal,`rgb(${TONO.medio})`,[[-34,-30,20],[22,-38,80],[40,8,140],[-8,18,40],[-46,30,100],[14,50,10],[-4,-10,60]].map(([X,Y,r])=>viruta(530+X,124+Y,r,1.9)).join(''),'Trozos','sueltos',1)}
  ${lupa(344,bien,`rgb(${FUNDIDO})`,`<path d="M484 330 Q510 296 548 300" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="M500 384 Q536 402 570 372" fill="none" stroke="${CLARO}" stroke-width="9" stroke-linecap="round"/>`,'Fundido','y liso',0)}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 preparar:{f:preparar,seg:9,quieto:.97,a:'Cuatro hielos grandes llenan un vaso alto hasta el ras. Al lado, 30 gramos de chocolate rallado caen en el bol.'},
 fundir:{f:fundir,seg:12,quieto:.89,a:'Un hervidor echa agua caliente sobre el chocolate y el batidor de bambú lo remueve. Con trozos sueltos hay que seguir; fundido y liso está listo.'},
 leche:{f:leche,seg:9,quieto:.96,a:'La leche llena el vaso con hielos hasta la marca de cuatro quintos.'},
 verter:{f:(t,s)=>verterBol(t,s,TONO),seg:9,quieto:.96,a:'El chocolate fundido se vierte sobre la leche y forma una capa oscura arriba.'},
 pajita:{f:(t,s)=>pajita(t,s,TONO),seg:7,quieto:.95,a:'Una pajita negra entra en el vaso de ice choco terminado.'}
};
