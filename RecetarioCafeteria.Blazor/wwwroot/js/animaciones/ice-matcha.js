import { lin, tramo, mez, color, rep, K, st, pieza, txt, vapor, PAJITA, HIELOS, BRIK_LECHE } from './comun.js';
import { VASO_ALTO, montar } from './vaso-hielo.js';
import { GOTA_CALIENTE, BOL, BATIDOR, bascula, cuenco, hervidor, lupa, verterBol } from './bol.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 matcha:`<path d="M-38 -26 H38 V44 Q0 58 -38 44Z" fill="#111" ${st}/><ellipse cy="-26" rx="38" ry="13" fill="#F6E7B4" ${st}/><path d="M-26 -27 Q-12 -50 2 -46 Q18 -48 26 -27 Q0 -18 -26 -27Z" fill="#7FA63C" ${st}/><rect x="-26" y="-2" width="52" height="34" rx="5" fill="#F6E7B4"/><path d="M-14 24 Q-14 4 14 4 Q14 24 -14 24Z M-14 24 L4 12" fill="#7FA63C" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`,
 agua:GOTA_CALIENTE,
 leche:BRIK_LECHE,
 hielo:HIELOS,
 vaso:VASO_ALTO,
 bol:BOL,
 colador:`<path d="M-50 -10 Q-46 38 -8 38 Q30 38 34 -10Z" fill="#fff" ${st}/><path d="M-30 -8 Q-26 24 -16 36 M-8 -8 V36 M14 -8 Q10 24 0 36 M-46 10 H30 M-36 26 H20" stroke="#8a8078" stroke-width="3" fill="none"/><path d="M-54 -10 H38" ${st} stroke-width="8"/><path d="M40 -10 H58" stroke="#E0BC4F" stroke-width="11" stroke-linecap="round"/>`,
 batidor:BATIDOR,
 bascula:bascula('1,2 g'),
 pajita:PAJITA
};
const ic=pieza(IC);

/* ================= Piezas del ice matcha ================= */
const VERDE=[124,160,54], ESPUMA=[176,203,98], TONO={arriba:VERDE,medio:[140,172,74],espuma:ESPUMA};
const colador=(x,y,alto,o)=>o<=0?'':`<g opacity="${o}" transform="translate(${x} ${y})"><path d="M-92 0 Q-84 66 0 66 Q84 66 92 0Z" fill="#fff" fill-opacity=".75"/>${alto>1?`<path d="M${-50-alto*.5} ${58-alto*.6} Q0 ${20-alto} ${50+alto*.5} ${58-alto*.6} Q36 65 0 65 Q-36 65 ${-50-alto*.5} ${58-alto*.6}Z" fill="#7FA63C" stroke="#55752A" stroke-width="3"/>`:''}<path d="M-92 0 Q-84 66 0 66 Q84 66 92 0 M-54 0 Q-48 44 -28 62 M0 0 V66 M54 0 Q48 44 28 62 M-86 22 H86 M-70 43 H70" fill="none" stroke="#8a8078" stroke-width="3.5"/><path d="M-104 0 H104" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M104 0 H184" stroke="#E0BC4F" stroke-width="18" stroke-linecap="round"/></g>`;

/* ================= Los 2 pasos ================= */
// Todo en el bol: colar el matcha, agua caliente y a batir hasta que sale la crema
function batir(v,s){
  const t=Math.min(.92,v*1.1);                                  // el final se queda un momento a la vista
  const cx=212,c=lin(t,.05,.23),cae=c>0&&c<1,mu=cae?Math.sin(s*15)*11:0,e=tramo(t,.27,.32)*(1-tramo(t,.47,.51)),a=lin(t,.33,.47);
  const g=tramo(t,.52,.57),k=lin(t,.56,.86),niv=a>0?mez(444,404,a)-k*8:null,x=cx+Math.sin(s*17)*52*g;
  const gramos=tramo(t,0,.04)*(1-tramo(t,.26,.3)),agua=tramo(t,.29,.33)*(1-tramo(t,.49,.53));
  return `${cae?rep(44,p=>{const w=(s*1.3+p*.137)%1;return `<circle cx="${cx+mu*.5+((p*37)%120)-60}" cy="${mez(262,430-c*26,w)}" r="${2.5+p%3}" fill="#7FA63C"/>`}):''}
  ${g>0?`<g opacity="${Math.min(1,g*2)}" transform="translate(${x} ${mez(-140,316,g)}) rotate(${Math.sin(s*17)*4*g}) scale(1.85)">${BATIDOR}</g>`:''}
  ${cuenco(cx,niv,k>0?color(VERDE,[134,168,60],k):color([143,205,226],VERDE,Math.min(1,a*1.6)),`${c>0?`<path d="M${cx-60-c*34} 446 Q${cx-34} ${436-c*18} ${cx} ${440-c*42} Q${cx+34} ${436-c*18} ${cx+60+c*34} 446Z" fill="#7FA63C" stroke="#55752A" stroke-width="3" opacity="${1-tramo(a,.45,1)}"/>`:''}${k>0?`<rect x="${cx-160}" y="${niv}" width="320" height="${k*17}" fill="rgb(${ESPUMA})"/>${rep(12,i=>`<circle cx="${cx-118+i*21+Math.sin(s*6+i)*6}" cy="${niv+9+(i%3)*4}" r="${mez(9,2.5,k)}" fill="#DDEBB4" stroke="#7FA63C" stroke-width="${mez(2,.8,k)}"/>`)}`:''}`)}
  ${colador(cx+mu,198,mez(46,0,c),1-tramo(t,.24,.28))}${a>0&&a<1?`<path d="M${cx} 176 V${niv+6}" stroke="#8FCDE2" stroke-width="13" stroke-linecap="round"/>`:''}${hervidor(cx,e)}
  ${gramos>0?`<g opacity="${gramos}">${txt(478,268,'1,2 g',66)}${txt(478,316,'matcha colado',33)}</g>`:''}${agua>0?`<g opacity="${agua}">${txt(478,268,'20 ml',66)}${txt(478,316,'agua caliente',35)}</g>`:''}${vapor(cx,302,tramo(t,.44,.5)*(1-g),s)}
  ${lupa(124,lin(t,.58,.63),'rgb(150,180,78)',[[-34,-30,24],[22,-38,17],[40,8,26],[-8,18,20],[-46,30,15],[14,50,17],[-4,-8,9],[58,-26,9]].map(([X,Y,r])=>`<circle cx="${530+X}" cy="${124+Y}" r="${r}" fill="#DDEBB4" fill-opacity=".75" stroke="#4d6a22" stroke-width="4"/>`).join(''),'Burbujas','grandes',1)}
  ${lupa(344,lin(t,.82,.88),'rgb(182,208,108)',rep(60,i=>{const q=Math.sqrt((i+.5)/60)*76;return `<circle cx="${530+Math.cos(i*2.4)*q}" cy="${344+Math.sin(i*2.4)*q}" r="2.6" fill="#E9F3C8"/>`}),'Crema','fina',0)}`;
}
const servir=(v,s)=>montar(v,s,ic,'matcha','Matcha',verterBol,TONO);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 batir:{f:batir,seg:7,quieto:.91,a:'Un colador deja caer 1,2 gramos de matcha en el bol, se añade un poco de agua caliente y el batidor de bambú lo bate rápido. Con burbujas grandes hay que seguir; con crema fina está listo.'},
 servir:{f:servir,seg:7,quieto:.98,a:'Cuatro hielos grandes llenan un vaso alto hasta el ras. Encima van la leche, hasta cuatro quintos, y el matcha. Al final entra una pajita.'}
};
