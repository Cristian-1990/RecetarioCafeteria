import { lin, tramo, mez, color, rep, K, st, pieza, txt, vapor, sello, rec } from './comun.js';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const cubo=(x,y,r=0,e=1,o=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})" opacity="${o}"><rect x="-25" y="-25" width="50" height="50" rx="9" fill="#D3ECF5" fill-opacity=".9" ${st}/><path d="M-14 -4 V-14 H-3 M15 6 V14 H8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const IC={
 matcha:`<path d="M-38 -26 H38 V44 Q0 58 -38 44Z" fill="#111" ${st}/><ellipse cy="-26" rx="38" ry="13" fill="#F6E7B4" ${st}/><path d="M-26 -27 Q-12 -50 2 -46 Q18 -48 26 -27 Q0 -18 -26 -27Z" fill="#7FA63C" ${st}/><rect x="-26" y="-2" width="52" height="34" rx="5" fill="#F6E7B4"/><path d="M-14 24 Q-14 4 14 4 Q14 24 -14 24Z M-14 24 L4 12" fill="#7FA63C" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`,
 agua:`<path d="M0 -34 C24 -4 34 10 34 24 A34 32 0 0 1 -34 24 C-34 10 -24 -4 0 -34Z" fill="#8FCDE2" ${st}/><path d="M-18 24 Q-18 38 -5 42" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${[-26,26].map(x=>`<path d="M${x} -26 q-8 -10 0 -18 t0 -16" fill="none" stroke="#A3956A" stroke-width="5" stroke-linecap="round"/>`).join('')}`,
 leche:`<path d="M-30 -20 L-20 -46 H20 L30 -20 V54 H-30Z" fill="#fff" ${st}/><path d="M-30 -20 H30 M-20 -46 V-58 H20 V-46" fill="none" ${st}/><path d="M-30 2 H30 V34 H-30Z" fill="#111"/><text y="25" font-size="19" text-anchor="middle" fill="#fff">leche</text>`,
 hielo:cubo(-25,-24,-8)+cubo(27,-26,7)+cubo(-27,28,5)+cubo(26,27,-9),
 vaso:`<path d="M-30 -56 H30 L23 56 H-23Z" fill="#fff" ${st}/><path d="M-22 -40 L-17 40" stroke="#D9D3C6" stroke-width="5" stroke-linecap="round"/><text x="3" y="10" font-size="27" text-anchor="middle" fill="${K}">XL</text>`,
 bol:`<path d="M-54 -22 H54 C54 16 34 34 20 34 H-20 C-34 34 -54 16 -54 -22Z" fill="#4A4A4A" ${st}/><path d="M-19 34 H19 V42 H-19Z" fill="#4A4A4A" ${st}/><path d="M-42 -8 Q-38 10 -26 20" fill="none" stroke="#8a8a8a" stroke-width="5" stroke-linecap="round"/><path d="M-57 -22 H57" ${st} stroke-width="8"/>`,
 colador:`<path d="M-50 -10 Q-46 38 -8 38 Q30 38 34 -10Z" fill="#fff" ${st}/><path d="M-30 -8 Q-26 24 -16 36 M-8 -8 V36 M14 -8 Q10 24 0 36 M-46 10 H30 M-36 26 H20" stroke="#8a8078" stroke-width="3" fill="none"/><path d="M-54 -10 H38" ${st} stroke-width="8"/><path d="M40 -10 H58" stroke="#E0BC4F" stroke-width="11" stroke-linecap="round"/>`,
 batidor:`<path d="M-13 -58 H13 V-6 H-13Z" fill="#E9C98F" ${st}/><path d="M-13 -40 H13" stroke="#C99A62" stroke-width="3"/><path d="M-13 -6 H13 L30 54 Q0 64 -30 54Z" fill="#F3DDB0" ${st}/><path d="M-8 0 L-20 54 M-3 0 L-8 57 M3 0 L8 57 M8 0 L20 54" stroke="#A97F45" stroke-width="3"/><path d="M-15 -2 H15" stroke="#111" stroke-width="7" stroke-linecap="round"/>`,
 bascula:`<path d="M-40 -22 H40 L57 18 H-57Z" fill="#fff" ${st}/><path d="M-57 18 H57 V26 Q57 32 50 32 H-50 Q-57 32 -57 26Z" fill="#4A4A4A" ${st}/><ellipse cy="-13" rx="27" ry="5" fill="none" stroke="#b9b1a8" stroke-width="2.5"/><path d="M-25 -4 H25 L29 13 H-29Z" fill="#111"/><text y="10" font-size="15" text-anchor="middle" fill="#F2D98B">1,2 g</text>`,
 pajita:`<g transform="rotate(18)"><path d="M0 -58 V58" stroke="${K}" stroke-width="17" stroke-linecap="round"/><path d="M-3 -52 V46" stroke="#777" stroke-width="3.5" stroke-linecap="round"/></g>`
};
const ic=pieza(IC);

/* ================= Piezas del ice matcha ================= */
const VERDE=[124,160,54], ESPUMA=[176,203,98];
const VASO='M-74 -152 H74 L58 152 H-58Z';                       // vaso XL: borde en 142, fondo en 446
const CUENCO='M-150 -62 H150 C150 24 100 62 58 62 H-58 C-100 62 -150 24 -150 -62Z';
const LINEA=203;                                                // cuatro quintos del vaso
// Vaso con cuatro hielos: suben flotando cuando hay leche. mat = capa de matcha (0 a 1)
function vaso(cx,s,{hielos=4,nivel=null,mat=0,extra=''}={}){
  const R=[[-26,415,-4],[27,412,5],[-24,360,7],[28,357,-6]],F=[14,10,68,64];
  const h=R.map(([dx,y,r],i)=>{const u=Math.min(1,Math.max(0,hielos-i));if(u<=0)return '';
    const fy=nivel==null?y:Math.min(y,nivel+F[i]+Math.sin(s*1.6+i*2)*3), sube=lin(y-fy,0,60);
    return cubo(cx+dx*mez(1,1.16,sube),u<1?mez(-40,y,u*u):fy,u<1?r+(1-u)*90:r,1,nivel!=null&&fy>nivel+20?.5:.95)}).join('');
  const d=mez(0,150,mat);
  const capa=mat>0?`<defs><linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color(VERDE,VERDE,0)}"/><stop offset=".45" stop-color="rgb(140,172,74)"/><stop offset="1" stop-color="rgb(140,172,74)" stop-opacity="0"/></linearGradient></defs><rect x="${cx-90}" y="${nivel}" width="180" height="${d}" fill="url(#gm)"/><rect x="${cx-90}" y="${nivel}" width="180" height="${mat*11}" fill="${color(ESPUMA,ESPUMA,0)}"/>
   ${[-44,-14,20,48].map((x,i)=>`<path d="M${cx+x} ${nivel+d*.35} q${Math.sin(s+i)*16} ${d*.3} ${Math.sin(s*.8+i*2)*12} ${d*(.45+i%2*.25)}" fill="none" stroke="rgb(140,172,74)" stroke-width="${13-i%2*4}" stroke-linecap="round" opacity=".55"/>`).join('')}`:'';
  return rec(VASO,cx,294,0,1,nivel,'#FFFDF7',capa+h+extra,'v1')+`<path d="M${cx-58} 172 L${cx-48} 400" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>`;
}
const cuenco=(cx,nivel,col,dentro)=>`<path d="M${cx-52} 440 H${cx+52} V450 H${cx-52}Z" fill="${K}"/>`+rec(CUENCO,cx,378,0,1,nivel,col,dentro,'c1');
const colador=(x,y,alto,o)=>o<=0?'':`<g opacity="${o}" transform="translate(${x} ${y})"><path d="M-92 0 Q-84 66 0 66 Q84 66 92 0Z" fill="#fff" fill-opacity=".75"/>${alto>1?`<path d="M${-50-alto*.5} ${58-alto*.6} Q0 ${20-alto} ${50+alto*.5} ${58-alto*.6} Q36 65 0 65 Q-36 65 ${-50-alto*.5} ${58-alto*.6}Z" fill="#7FA63C" stroke="#55752A" stroke-width="3"/>`:''}<path d="M-92 0 Q-84 66 0 66 Q84 66 92 0 M-54 0 Q-48 44 -28 62 M0 0 V66 M54 0 Q48 44 28 62 M-86 22 H86 M-70 43 H70" fill="none" stroke="#8a8078" stroke-width="3.5"/><path d="M-104 0 H104" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M104 0 H184" stroke="#E0BC4F" stroke-width="18" stroke-linecap="round"/></g>`;
// Verter de un recipiente a otro: el pico cae siempre sobre la x del chorro
function verter(d,pico,e,xc,Y,ang,col,colChorro,hasta,medio,id,grosor){
  const r=ang*Math.PI/180,lx=pico[0]*e,ly=pico[1]*e,dx=lx*Math.cos(r)+ly*Math.sin(r),dy=-lx*Math.sin(r)+ly*Math.cos(r);
  const X=xc-dx+4,py=Y+dy,ini=Y-medio,sale=py>ini&&ang<98,niv=ang>=98?null:Math.max(ini,py);
  return [sale,(sale?`<path d="M${xc+4} ${py} Q${xc-3} ${py+8} ${xc-3} ${py+28} V${hasta}" fill="none" stroke="${colChorro}" stroke-width="${grosor}" stroke-linecap="round"/>`:'')+rec(d,X,Y,ang,e,niv,col,'',id)];
}

/* ================= Los 7 pasos ================= */
function hielo(t,s){
  const cx=330,n=lin(t,.12,.72)*4,hechos=Math.floor(n+.001),h=hechos>=4?4:hechos+Math.min(1,(n-hechos)/.8);
  return `${n>0&&hechos<4&&n-hechos<.8?cubo(cx+[-26,27,-24,28][hechos],mez(-40,[415,412,360,357][hechos],((n-hechos)/.8)**2),(1-(n-hechos)/.8)*90):''}${vaso(cx,s,{hielos:hechos+(n-hechos>=.8?1:0)})}
  <path d="M${cx-108} 146 V444 M${cx-122} 146 H${cx-94} M${cx-122} 444 H${cx-94}" stroke="${K}" stroke-width="6" stroke-linecap="round"/>${txt(cx-134,310,'400 ml',46,'end')}
  ${cubo(570,250,-6,1.7)}${txt(632,272,'x '+Math.min(4,hechos+(n-hechos>=.8?1:0)),62)}${sello(620,382,lin(t,.8,.88))}`;
}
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
  ${e>0?`<g opacity="${e}" transform="translate(${cx+4+(1-e)*160} 172) rotate(${-26*e})"><path d="M0 0 Q26 -8 34 -44 L64 -30 Q58 30 30 34 Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M50 -78 H168 L182 62 H36Z" fill="#fff" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M44 -80 H174" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M176 -46 H206 Q226 -46 224 -26 L218 18 Q216 38 196 38 H182" fill="none" stroke="${K}" stroke-width="15"/></g>`:''}
  ${txt(536,268,'20 ml',66)}${txt(536,316,'agua caliente',35)}${vapor(cx,302,tramo(t,.62,.8),s)}${sello(610,384,lin(t,.84,.92))}`;
}
function batir(t,s){
  const cx=212,g=tramo(t,.04,.14),k=lin(t,.14,.62),x=cx+Math.sin(s*17)*52*g,niv=404-k*8,a=lin(t,.46,.54),b=lin(t,.66,.74);
  const lupa=(y,o,col,dentro,l1,l2,no)=>o<=0?'':`<g opacity="${Math.min(1,o*2)}"><circle cx="530" cy="${y}" r="88" fill="${col}" stroke="${K}" stroke-width="8"/>${dentro}${txt(634,y-2,l1,33,'start',no?'#A32D2D':'#2F6B1F')}${txt(634,y+36,l2,33,'start',no?'#A32D2D':'#2F6B1F')}</g>${sello(452,y-60,o,no)}`;
  return `<g transform="translate(${x} ${mez(-140,316,g)}) rotate(${Math.sin(s*17)*4*g}) scale(1.85)">${IC.batidor}</g>
  ${cuenco(cx,niv,color(VERDE,[134,168,60],k),`<rect x="${cx-160}" y="${niv}" width="320" height="${k*17}" fill="${color(ESPUMA,ESPUMA,0)}"/>${rep(12,i=>`<circle cx="${cx-118+i*21+Math.sin(s*6+i)*6}" cy="${niv+9+(i%3)*4}" r="${mez(9,2.5,k)}" fill="#DDEBB4" stroke="#7FA63C" stroke-width="${mez(2,.8,k)}"/>`)}`)}
  ${lupa(124,a,'rgb(150,180,78)',[[-34,-30,24],[22,-38,17],[40,8,26],[-8,18,20],[-46,30,15],[14,50,17],[-4,-8,9],[58,-26,9]].map(([X,Y,r])=>`<circle cx="${530+X}" cy="${124+Y}" r="${r}" fill="#DDEBB4" fill-opacity=".75" stroke="#4d6a22" stroke-width="4"/>`).join(''),'Burbujas','grandes',1)}
  ${lupa(344,b,'rgb(182,208,108)',rep(60,i=>{const q=Math.sqrt((i+.5)/60)*76;return `<circle cx="${530+Math.cos(i*2.4)*q}" cy="${344+Math.sin(i*2.4)*q}" r="2.6" fill="#E9F3C8"/>`}),'Crema','fina',0)}`;
}
function leche(t,s){
  const cx=310,ang=tramo(t,.06,.2)*40+lin(t,.2,.72)*50-tramo(t,.78,.88)*90,k=lin(t,.2,.74),niv=k>0?mez(444,LINEA,k):null,o=tramo(t,0,.06)*(1-tramo(t,.8,.88));
  const [,j]=verter('M-58 -52 H46 L54 56 H-54Z',[-58,-52],1,cx,82,t<.76?ang:99,'#FFFDF7','#FFFDF7',(niv??440)+8,22,'j1',20);
  return `${vaso(cx,s,{nivel:niv})}<path d="M${cx-104} ${LINEA} H${cx+92}" stroke="${K}" stroke-width="6" stroke-dasharray="13 10"/><path d="M${cx-110} ${LINEA} l-26 -14 v28Z" fill="${K}"/>${txt(cx-146,LINEA+17,'4/5',52,'end')}
  ${o>0&&t<.88?`<g opacity="${o}">${j}</g>`:''}${ic('leche',620,226,1.7)}${sello(620,384,lin(t,.88,.95))}`;
}
function verterMatcha(t,s){
  const cx=310,ang=tramo(t,.06,.2)*24+lin(t,.2,.66)*66,k=lin(t,.2,.7),o=tramo(t,0,.06)*(1-tramo(t,.74,.82));
  const niv=LINEA-k*17,[,j]=verter(CUENCO,[-150,-62],.52,cx,84,t<.7?ang:99,color(VERDE,VERDE,0),color(VERDE,VERDE,0),niv+12,-2,'j2',15);
  return `${vaso(cx,s,{nivel:niv,mat:k})}${o>0?`<g opacity="${o}">${j}</g>`:''}${sello(560,300,lin(t,.84,.92))}`;
}
function pajita(t,s){
  const cx=350,b=tramo(t,.12,.4),niv=LINEA-17,dy=mez(-330,0,b),P=`M${cx+38} ${64+dy} L${cx-26} ${432+dy}`;
  const linea=(w,c,o=1)=>`<path d="${P}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
  return `<clipPath id="fuera"><rect x="0" y="-400" width="800" height="${niv+400}"/></clipPath>${linea(20,K).replace('<path','<path clip-path="url(#fuera)"')}${linea(4,'#777').replace('<path','<path clip-path="url(#fuera)"')}
  ${vaso(cx,s,{nivel:niv,mat:1,extra:b>.4?linea(20,K,.28):''})}
  ${[[-52,262],[-46,330],[54,300],[47,372],[-40,392]].map(([x,y],i)=>{const v=lin(t,.45+i*.05,.6+i*.05);return v>0?`<path transform="translate(${cx+x} ${y+Math.max(0,t-.6)*30}) scale(${v})" d="M0 -9 C6 -1 8 3 8 7 A8 8 0 0 1 -8 7 C-8 3 -6 -1 0 -9Z" fill="#fff" stroke="#8fb7c6" stroke-width="2"/>`:''}).join('')}${sello(580,290,lin(t,.62,.72))}`;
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
 verter:{f:verterMatcha,seg:9,quieto:.96,a:'El matcha se vierte sobre la leche y forma una capa verde arriba.'},
 pajita:{f:pajita,seg:7,quieto:.95,a:'Una pajita negra entra en el vaso de ice matcha terminado.'}
};
