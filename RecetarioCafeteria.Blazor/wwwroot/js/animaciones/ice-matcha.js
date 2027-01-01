import { lin, tramo, mez, color, rep } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { o } from './tostada-pintada.js';
import { raya, forma, chorro, escena, lupa, suelto, vapor, PAJITA, VASO_ALTO } from './bebida-pintada.js';
import { montar } from './vaso-hielo.js';
import { BOL, BATIDOR, bascula, removedor, ficha, cuenco, hervidor, verterBol } from './bol.js';

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 matcha:A.matcha,
 agua:A.aguaCaliente,
 leche:A.leche,
 hielo:A.hielo,
 vaso:VASO_ALTO,
 bol:BOL,
 colador:suelto(`${raya('M36 -8H58','#4A2412',13)}${raya('M38 -8H58','#B97A3C',7)}${forma('M-52 -10Q-48 38 -8 38Q32 38 36 -10Z','#F4F7F8',3)}${raya('M-31 -8Q-27 24 -17 36M-8 -8V36M15 -8Q11 24 1 36M-46 8H30M-38 24H22','#8C979D',2.5)}${raya('M-55 -10H39','#4A2412',10)}${raya('M-54 -10H38','#DCE2E5',4.5)}`),
 batidor:BATIDOR,
 bascula:bascula('1,2 g'),
 pajita:PAJITA
};

/* ================= Piezas del ice matcha ================= */
const VERDE=[124,160,54], ESPUMA=[176,203,98], TONO={arriba:VERDE,medio:[140,172,74],espuma:ESPUMA};
export const colador=(x,y,alto,o)=>o<=0?'':`<g opacity="${o}" transform="translate(${x} ${y})"><path d="M-92 0 Q-84 66 0 66 Q84 66 92 0Z" fill="#F4F7F8" fill-opacity=".8"/>${alto>1?`<path d="M${-50-alto*.5} ${58-alto*.6} Q0 ${20-alto} ${50+alto*.5} ${58-alto*.6} Q36 65 0 65 Q-36 65 ${-50-alto*.5} ${58-alto*.6}Z" fill="#7FA63C" stroke="#4F7024" stroke-width="3"/>`:''}${raya('M-92 0 Q-84 66 0 66 Q84 66 92 0 M-54 0 Q-48 44 -28 62 M0 0 V66 M54 0 Q48 44 28 62 M-86 22 H86 M-70 43 H70','#8C979D',3)}${raya('M112 0H184','#4A2412',22)}${raya('M112 0H183','#B97A3C',14)}${raya('M114 -3H176','#E3B277',4)}${raya('M-104 0H108','#4A2412',14)}${raya('M-103 0H107','#DCE2E5',7)}</g>`;

/* ================= Los 2 pasos ================= */
// Todo en el bol: colar el matcha, agua caliente y a batir hasta que sale la crema
function batir(v,s){
  const t=Math.min(.92,v*1.1);                                  // el final se queda un momento a la vista
  const cx=212,c=lin(t,.05,.23),cae=c>0&&c<1,mu=cae?Math.sin(s*15)*11:0,e=tramo(t,.27,.32)*(1-tramo(t,.47,.51)),a=lin(t,.33,.47);
  const g=tramo(t,.52,.57),k=lin(t,.56,.86),niv=a>0?mez(444,404,a)-k*8:null,x=cx+Math.sin(s*17)*52*g;
  const gramos=tramo(t,0,.04)*(1-tramo(t,.26,.3)),agua=tramo(t,.29,.33)*(1-tramo(t,.49,.53));
  return escena(`${cae?rep(44,p=>{const w=(s*1.3+p*.137)%1;return `<circle cx="${cx+mu*.5+((p*37)%120)-60}" cy="${mez(262,430-c*26,w)}" r="${2.5+p%3}" fill="#7FA63C"/>`}):''}
  ${g>0?`${removedor(x,mez(-140,316,g),Math.sin(s*17)*4*g,Math.min(1,g*2))}`:''}
  ${cuenco(cx,niv,k>0?color(VERDE,[134,168,60],k):color([143,205,226],VERDE,Math.min(1,a*1.6)),`${c>0?`<path d="M${cx-60-c*34} 446 Q${cx-34} ${436-c*18} ${cx} ${440-c*42} Q${cx+34} ${436-c*18} ${cx+60+c*34} 446Z" fill="#7FA63C" stroke="#55752A" stroke-width="3" opacity="${1-tramo(a,.45,1)}"/>`:''}${k>0?`<rect x="${cx-160}" y="${niv}" width="320" height="${k*17}" fill="rgb(${ESPUMA})"/>${rep(12,i=>`<circle cx="${cx-118+i*21+Math.sin(s*6+i)*6}" cy="${niv+9+(i%3)*4}" r="${mez(9,2.5,k)}" fill="#DDEBB4" stroke="#7FA63C" stroke-width="${mez(2,.8,k)}"/>`)}`:''}`)}
  ${colador(cx+mu,198,mez(46,0,c),1-tramo(t,.24,.28))}${a>0&&a<1?`${chorro(`M${cx} 176 V${niv+6}`,'#8FCDE2',13)}`:''}${hervidor(cx,e)}
  ${vapor(cx,302,tramo(t,.44,.5)*(1-g),s)}`,
  `${ficha(IC.matcha,'1,2 g','Colado',gramos)}${ficha(IC.agua,'20 ml','Caliente',agua)}
  ${lupa(140,lin(t,.58,.63),'rgb(150,180,78)',[[-34,-30,24],[22,-38,17],[40,8,26],[-8,18,20],[-46,30,15],[14,50,17],[-4,-8,9],[58,-26,9]].map(([X,Y,r])=>`<circle cx="${530+X}" cy="${140+Y}" r="${r}" fill="#DDEBB4" fill-opacity=".75" stroke="#4d6a22" stroke-width="4"/>`).join(''),'Burbujas','grandes',1)}
  ${lupa(384,lin(t,.82,.88),'rgb(182,208,108)',rep(60,i=>{const q=Math.sqrt((i+.5)/60)*76;return `<circle cx="${530+Math.cos(i*2.4)*q}" cy="${384+Math.sin(i*2.4)*q}" r="2.6" fill="#E9F3C8"/>`}),'Crema','fina',0)}`);
}
const servir=(v,s)=>montar(v,s,IC,'matcha','Matcha',verterBol,TONO);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:7,quieto:.91,a:'Un colador deja caer 1,2 gramos de matcha en el bol, se añade un poco de agua caliente y el batidor de bambú lo bate rápido. Con burbujas grandes hay que seguir; con crema fina está listo.'},
 servir:{f:servir,seg:7,quieto:.98,a:'Cuatro hielos grandes llenan un vaso alto hasta el ras. Encima van la leche, hasta cuatro quintos, y el matcha. Al final entra una pajita.'}
};
