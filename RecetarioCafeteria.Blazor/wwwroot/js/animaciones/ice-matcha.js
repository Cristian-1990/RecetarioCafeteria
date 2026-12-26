import { lin, tramo, mez, color, rep, K, st, pieza, txt, vapor, sello, PAJITA, HIELOS, BRIK_LECHE } from './comun.js';
import { VASO_ALTO, hielo, leche, pajita } from './vaso-hielo.js';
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

/* ================= Los 7 pasos ================= */
function colar(t,s){
  const cx=280,k=lin(t,.1,.78),an=k>0&&k<1,mu=an?Math.sin(s*15)*11:0;
  return `${an?rep(44,p=>{const v=(s*1.3+p*.137)%1;return `<circle cx="${cx+mu*.5+((p*37)%120)-60}" cy="${mez(262,430-k*26,v)}" r="${2.5+p%3}" fill="#7FA63C"/>`}):''}
  ${cuenco(cx,null,'#fff',k>0?`<path d="M${cx-60-k*34} 446 Q${cx-34} ${436-k*18} ${cx} ${440-k*42} Q${cx+34} ${436-k*18} ${cx+60+k*34} 446Z" fill="#7FA63C" stroke="#55752A" stroke-width="3"/>`:'')}
  ${colador(cx+mu,198,mez(46,0,k),1)}${ic('matcha',632,170,1.5)}${txt(632,316,'1,2 g',58,'middle')}${sello(632,392,lin(t,.84,.92))}`;
}
function agua(t,s){
  const cx=270,e=tramo(t,.04,.16)*(1-tramo(t,.7,.8)),k=lin(t,.18,.68),niv=k>0?mez(444,404,k):null;
  return `${cuenco(cx,niv,color([143,205,226],VERDE,Math.min(1,k*1.6)),`<path d="M${cx-94} 446 Q${cx-34} 418 ${cx} 398 Q${cx+34} 418 ${cx+94} 446Z" fill="#7FA63C" stroke="#55752A" stroke-width="3" opacity="${1-tramo(t,.4,.68)}"/>${rep(9,i=>`<ellipse cx="${cx-86+i*22}" cy="${416+(i*7)%22}" rx="8" ry="4" fill="#55752A" opacity="${k*.7}"/>`)}`)}
  ${k>0&&k<1?`<path d="M${cx} 176 V${niv+6}" stroke="#8FCDE2" stroke-width="13" stroke-linecap="round"/>`:''}
  ${hervidor(cx,e)}
  ${txt(536,268,'20 ml',66)}${txt(536,316,'agua caliente',35)}${vapor(cx,302,tramo(t,.62,.8),s)}${sello(610,384,lin(t,.84,.92))}`;
}
function batir(t,s){
  const cx=212,g=tramo(t,.04,.14),k=lin(t,.14,.62),x=cx+Math.sin(s*17)*52*g,niv=404-k*8,a=lin(t,.46,.54),b=lin(t,.66,.74);
  return `<g transform="translate(${x} ${mez(-140,316,g)}) rotate(${Math.sin(s*17)*4*g}) scale(1.85)">${IC.batidor}</g>
  ${cuenco(cx,niv,color(VERDE,[134,168,60],k),`<rect x="${cx-160}" y="${niv}" width="320" height="${k*17}" fill="${color(ESPUMA,ESPUMA,0)}"/>${rep(12,i=>`<circle cx="${cx-118+i*21+Math.sin(s*6+i)*6}" cy="${niv+9+(i%3)*4}" r="${mez(9,2.5,k)}" fill="#DDEBB4" stroke="#7FA63C" stroke-width="${mez(2,.8,k)}"/>`)}`)}
  ${lupa(124,a,'rgb(150,180,78)',[[-34,-30,24],[22,-38,17],[40,8,26],[-8,18,20],[-46,30,15],[14,50,17],[-4,-8,9],[58,-26,9]].map(([X,Y,r])=>`<circle cx="${530+X}" cy="${124+Y}" r="${r}" fill="#DDEBB4" fill-opacity=".75" stroke="#4d6a22" stroke-width="4"/>`).join(''),'Burbujas','grandes',1)}
  ${lupa(344,b,'rgb(182,208,108)',rep(60,i=>{const q=Math.sqrt((i+.5)/60)*76;return `<circle cx="${530+Math.cos(i*2.4)*q}" cy="${344+Math.sin(i*2.4)*q}" r="2.6" fill="#E9F3C8"/>`}),'Crema','fina',0)}`;
}
/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 hielo:{f:hielo,seg:7,quieto:.95,a:'Cuatro hielos caen en un vaso alto de 400 mililitros.'},
 colar:{f:colar,seg:8,quieto:.5,a:'Un colador se agita sobre el bol y cae polvo verde de matcha.'},
 agua:{f:agua,seg:8,quieto:.45,a:'Un hervidor echa un poco de agua caliente sobre el matcha.'},
 batir:{f:batir,seg:11,quieto:.9,a:'Un batidor de bambú se mueve rápido en el bol. Con burbujas grandes hay que seguir; con crema fina está listo.'},
 leche:{f:leche,seg:9,quieto:.96,a:'La leche llena el vaso con hielos hasta la marca de cuatro quintos.'},
 verter:{f:(t,s)=>verterBol(t,s,TONO),seg:9,quieto:.96,a:'El matcha se vierte sobre la leche y forma una capa verde arriba.'},
 pajita:{f:(t,s)=>pajita(t,s,TONO),seg:7,quieto:.95,a:'Una pajita negra entra en el vaso de ice matcha terminado.'}
};
