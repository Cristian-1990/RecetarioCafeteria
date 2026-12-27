import { lin, tramo, mez, color, rep, K, st, pieza, txt, vapor, sello, rec } from './comun.js';
import { PIEZAS, batidora, piel, BOL, VASO, enBol, bolGrande, reloj, horno } from './reposteria.js';
import { SERVICIO, servirEn } from './bandeja.js';

// Las raciones de esta receta cambian, así que ningún dibujo lleva cantidades
const YEMA=[247,168,27], CREMA=[253,226,120], CLARA=[238,224,160], BLANCO=[255,255,255];
const PUNTOS=[...Array(40)].map((_,i)=>({x:(i*.57+.2)%1-.5,y:(i*.755+.1)%1,r:(i*67)%180}));

// Merengue de manga: tres vueltas y la punta. k: cuánto hay; dor: cuánto se ha dorado. Apoya en y=0
const merengue=(k,dor=0)=>{
  if(k<=0)return '';
  const tono=x=>color(BLANCO,[245,222,178],dor*x);
  return `<g transform="scale(${mez(.55,1,k)} ${k})"><path d="M-17 -62 Q-12 -84 5 -102 Q10 -82 17 -62Z" fill="${color(BLANCO,[243,212,156],dor)}" ${st}/>${[[27,-46,.4],[39,-24,.18],[51,0,.05]].map(([w,y,x])=>`<path d="M${-w+8} ${y} Q${-w-7} ${y-12} ${-w+7} ${y-23} Q0 ${y-32} ${w-7} ${y-23} Q${w+7} ${y-12} ${w-8} ${y}Z" fill="${tono(x)}" ${st}/>`).join('')}</g>`;
};
// Tartaleta vista de frente y un poco desde arriba: la crema llena el hueco sin pasar del borde. (x,y) es el centro de la base
const tartaleta=(x,y,e,{crema=0,mer=0,dor=0,masa=[226,170,96]}={})=>`<g transform="translate(${x} ${y}) scale(${e})"><path d="M-62 -42 A62 13 0 0 0 62 -42 L49 0 H-49Z" fill="rgb(${masa})" ${st}/><path d="M-42 -29 L-34 -3 M-21 -26 L-17 -3 M0 -25 V-3 M21 -26 L17 -3 M42 -29 L34 -3" stroke="#8a5320" stroke-width="3" stroke-linecap="round"/><ellipse cy="-42" rx="62" ry="13" fill="rgb(${masa})" ${st}/><ellipse cy="-41.5" rx="54" ry="9" fill="#A8692F"/>${crema>0?`<ellipse cy="${mez(-38,-41.5,crema)}" rx="${mez(30,54,crema)}" ry="${mez(4,9,crema)}" fill="rgb(${CREMA})"/>`:''}<g transform="translate(0 -38) scale(.88 1)">${merengue(mer,dor)}</g></g>`;
const gota=(x,y,e,col)=>`<path transform="translate(${x} ${y}) scale(${e})" d="M0 -14 Q12 4 0 12 Q-12 4 0 -14Z" fill="${col}" stroke="${K}" stroke-width="3"/>`;
// Jarra vacía o con algo dentro. El pico queda a la izquierda
const jarra=(dentro='',vidrio='#fff')=>`<path d="M-38 -44 H30 L26 48 H-32Z" fill="${vidrio}" ${st}/>${dentro}<path d="M-38 -44 H30 L26 48 H-32Z M-38 -44 L-52 -52" fill="none" ${st}/><path d="M29 -28 Q58 -30 54 0 Q50 24 27 26" fill="none" ${st} stroke-width="9"/>`;
const medioLimon=`<path d="M-44 6 C-46 -34 -18 -46 -8 -46 Q0 -58 8 -46 C18 -46 46 -34 44 6Z" fill="#FFD21F" ${st}/><ellipse cy="6" rx="44" ry="10" fill="#FFF3A6" ${st}/>`;

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const IC={
 tartaletas:tartaleta(0,30,.92),
 leche:PIEZAS.condensada,
 huevos:PIEZAS.huevos,
 azucar:PIEZAS.azucar,
 limones:`<path d="M-50 10 Q-60 4 -48 -4 C-40 -34 10 -42 32 -14 Q46 -10 46 2 Q44 12 34 14 C14 44 -36 40 -50 10Z" fill="#FFD21F" ${st}/><path d="M-26 -8h.1M-10 6h.1M8 -10h.1M16 10h.1M-20 18h.1" ${st} stroke="#C99A00" stroke-width="5"/><path d="M34 -20 Q28 -48 56 -52 Q58 -26 34 -20Z" fill="#5E9438" ${st}/>`,
 rallador:PIEZAS.rallador,
 exprimidor:`<path d="M-54 4 H54 L42 48 H-42Z" fill="#fff" ${st}/><path d="M-22 4 Q-18 -44 0 -50 Q18 -44 22 4Z" fill="#FFE27A" ${st}/><path d="M0 -44 V2 M-10 -30 L-12 2 M10 -30 L12 2" ${st} stroke-width="3"/><path d="M-60 4 H60" ${st} stroke-width="8"/>`,
 bol:PIEZAS.bol,
 batidora:batidora(.6),
 jarra:jarra(`<path d="M-35 -8 H28 L26 48 H-32Z" fill="rgb(${CREMA})"/>`),
 manga:`<g transform="rotate(24)"><path d="M-30 -38 Q0 -52 30 -38 L9 34 H-9Z" fill="#fff" ${st}/><path d="M-30 -38 Q-10 -46 -14 -60 H14 Q10 -46 30 -38 Q0 -28 -30 -38Z" fill="#7FB2DC" ${st}/><path d="M-9 34 H9 L4 56 H-4Z" fill="#B9B1A8" ${st}/></g>`,
 bascula:PIEZAS.bascula,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 tenedor:SERVICIO.tenedor,
 cuchilloMesa:SERVICIO.cuchillo
};
const ic=pieza(IC);

const yemas=(cx,y,n,o=1)=>rep(n,i=>`<circle cx="${cx-88+i*44}" cy="${y-(i%2)*10}" r="22" fill="rgb(${YEMA})" stroke="#c97a08" stroke-width="4" opacity="${o}"/>`);
const motas=(cx,nivel,ancho,n,k)=>PUNTOS.slice(0,n).map(a=>`<g transform="translate(${cx+a.x*ancho} ${nivel+14+a.y*mez(10,90,k)}) scale(.8)">${piel(0,0,a.r)}</g>`).join('');
// Superficie con picos de las claras montadas, dentro del bol
const picos=(cx,nivel,h,s,col)=>`<path d="M${cx-200} 460 V${nivel+8} ${rep(8,i=>`q25 ${-h*(1.3+.5*Math.sin(i*2.1+s*3))} 50 0`)} V460Z" fill="${col}" stroke="#cbb89f" stroke-width="4"/>`;
// Vaso que se inclina y vierte. Devuelve el dibujo y por dónde cae el líquido
function vierte(X,Y,ang,e,nivel,col,id){
  const q=ang*Math.PI/180,px=X+e*(-53*Math.cos(q)-58*Math.sin(q)),py=Y+e*(53*Math.sin(q)-58*Math.cos(q));
  return {px,py,svg:rec(VASO,X,Y,ang,e,nivel==null?null:Math.max(nivel,py),col,'',id)};
}

/* ================= Los 11 pasos ================= */
function hornearBases(t,s){
  const k=lin(t,.08,.84),masa=color([247,222,170],[214,146,70],k).match(/\d+/g).map(Number);
  return horno(60,1,`<path d="M90 392 H430" stroke="${K}" stroke-width="7"/>${[158,260,362].map(x=>tartaleta(x,388,.74,{masa})).join('')}${vapor(260,320,.5*k,s)}`,180,230)
  +reloj(640,240,k,Math.round(17*k),'min')+sello(728,372,lin(t,.87,.94));
}
export function limones(t,s){
  const a=lin(t,.06,.44),b=lin(t,.54,.86),ra=a>0&&a<1,ex=b>0&&b<1,mx=ra?Math.sin(s*9)*26:0,gira=ex?Math.sin(s*5)*16:0;
  const n=Math.round(a*34),nivel=mez(440,352,b);
  return `${rec(BOL,205,390,0,.76,null,'',PUNTOS.slice(0,n).map((p,i)=>piel(205+p.x*mez(90,150,i/34),440-Math.max(0,1-Math.abs(p.x)*2)*p.y*58,p.r)).join(''),'l1')}
  ${ra?rep(8,i=>{const v=(s*1.5+i/8)%1;return piel(175+(i*37)%60,mez(230,430,v),v*200+i*50)}):''}
  <g transform="translate(205 206) rotate(72) scale(1.35)">${IC.rallador}</g>${ic('limones',205+mx,122,1,0,mez(1,.35,tramo(t,.44,.5)))}
  ${rec('M-92 -50 H92 L78 60 H-78Z',580,386,0,1,b>0?nivel:null,'#FFE873','','l2')}
  ${ex?rep(4,i=>{const v=(s*1.3+i/4)%1;return gota(530+i*33,mez(322,nivel,v),.8,'#FFE873')}):''}
  <path d="M480 330 H680" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M542 326 Q548 250 580 240 Q612 250 618 326Z" fill="#FFF3D6" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <g transform="translate(580 ${mez(150,238,tramo(t,.46,.54))+(ex?Math.sin(s*5)*5:0)}) rotate(${gira}) scale(1.55)">${medioLimon}</g>
  ${sello(393,300,lin(t,.9,.96))}`;
}
function separar(t,s){
  const N=5,k=lin(t,.04,.86),i=Math.min(N-1,Math.floor(k*N)),v=k*N-i,vivo=k>0&&k<1,ab=vivo?tramo(v,.12,.3)*(1-tramo(v,.82,1)):0;
  const cl=lin(k*N,0,N),hechas=k>=1?N:i+(v>.72?1:0),u=lin(v,.28,.72);
  const m=l=>`<g transform="translate(${400+l*(27+ab*34)} 130) rotate(${l*(90+ab*24)}) scale(1.1)"><path d="M-40 26 C-40 -14 -24 -44 0 -44 C24 -44 40 -14 40 26 L26 14 L12 28 L-2 14 L-16 28 L-28 14Z" fill="#E9B98A" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`;
  return `${rec(BOL,200,366,0,1.06,cl>.06?mez(440,362,cl):null,`rgb(${CLARA})`,cl>.06?rep(5,j=>`<circle cx="${120+j*40+Math.sin(s*2+j)*5}" cy="${mez(440,362,cl)+18+(j%2)*18}" r="${5+j%3*2}" fill="#fff"/>`):'','s1')}
  ${rec(BOL,600,366,0,1.06,null,'',yemas(600,420,hechas),'s2')}
  ${vivo&&u>0&&u<1?`<path d="M${mez(400,215,Math.min(1,u*1.6))} ${mez(150,380,Math.min(1,u*1.6)**2)} q-22 -34 6 -54 q26 26 12 54 q-6 12 -18 0Z" fill="rgb(${CLARA})" stroke="#b9a58c" stroke-width="4"/><circle cx="${mez(400,600,u)}" cy="${150-Math.sin(u*Math.PI)*46+u*u*260}" r="24" fill="rgb(${YEMA})" stroke="${K}" stroke-width="5"/>`:''}
  ${vivo?`<g opacity="${tramo(v,0,.1)*(1-tramo(v,.9,1))}">${m(-1)}${m(1)}</g>`:''}
  ${txt(200,252,'Claras',44,'middle')}${txt(600,252,'Yemas',44,'middle')}${sello(400,330,lin(t,.9,.96))}`;
}
function batirYemas(t,s){
  const cx=290,u=lin(t,.04,.48),cae=lin(u,.22,.88),o=tramo(u,0,.12)*(1-tramo(u,.9,1)),g=tramo(t,.5,.58),m=tramo(t,.56,.88),nivel=mez(432,330,cae);
  return `${enBol(cx,s,g,1)}${bolGrande(cx,cae>0?nivel:null,color([255,246,220],CREMA,m),yemas(cx,mez(424,350,cae),5,1-tramo(m,.1,.5))+(m>0&&m<1?rep(4,i=>`<path d="M${cx-140+i*70+Math.sin(s*4+i)*16} ${nivel+34+(i%2)*30} q28 -16 56 0" fill="none" stroke="rgb(${YEMA})" stroke-width="9" stroke-linecap="round" opacity="${1-m}"/>`):''),'y1')}
  ${o>0?`<g opacity="${o}">${cae>0&&cae<1?`<path d="M${cx} 128 Q${cx+Math.sin(s*4)*7} 220 ${cx} ${nivel+8}" fill="none" stroke="#FFF6DC" stroke-width="26" stroke-linecap="round"/><path d="M${cx-13} 140 V${nivel} M${cx+13} 140 V${nivel}" stroke="#cbb89f" stroke-width="3"/>`:''}<g transform="translate(${cx+88} 104) rotate(${tramo(u,.06,.22)*-112}) scale(1.5)">${IC.leche}</g></g>`:''}
  ${txt(630,196,'Yemas',42,'middle')}${txt(630,250,'+',50,'middle')}${txt(630,304,'leche',42,'middle')}${txt(630,348,'condensada',42,'middle')}${sello(630,412,lin(t,.91,.97))}`;
}
function echarLimon(t,s){
  const cx=290,u=lin(t,.04,.36),cae=lin(u,.3,.9),z=lin(t,.36,.54),g=tramo(t,.56,.64),m=tramo(t,.62,.9),o=tramo(u,0,.12)*(1-tramo(u,.92,1)),nivel=mez(330,312,cae);
  const v=vierte(cx+76,120,tramo(u,.1,.3)*46+cae*48,1,96,'#FFE873','e1'),oz=tramo(t,.36,.4)*(1-tramo(t,.53,.57));
  return `${enBol(cx,s,g,1)}${bolGrande(cx,nivel,color(CREMA,[255,232,110],m),motas(cx,nivel,mez(170,250,m),Math.round(z*30),m)+(cae>0&&m<1?`<ellipse cx="${cx}" cy="${nivel+8}" rx="${cae*110}" ry="9" fill="#FFF3A6" opacity="${1-m}"/>`:''),'e2')}
  ${o>0?`<g opacity="${o}">${cae>0&&cae<.97?`<path d="M${v.px+3} ${v.py} Q${v.px-6} ${v.py+8} ${v.px-6} ${v.py+30} V${nivel+8}" fill="none" stroke="#FFE25A" stroke-width="15" stroke-linecap="round"/>`:''}${v.svg}</g>`:''}
  ${oz>0?`<g opacity="${oz}">${rep(16,i=>{const q=(s*1.3+i*.137)%1;return piel(cx+((i*37)%130)-65,mez(150,nivel,q),q*220+i*40)})}<g transform="translate(${cx+Math.sin(s*9)*8} 104) scale(.62)"><path d="M-150 -40 H150 C146 40 90 75 58 75 H-58 C-90 75 -146 40 -150 -40Z" fill="#fff" stroke="${K}" stroke-width="12"/><path d="M-120 -40 Q-60 -96 0 -88 Q70 -96 120 -40Z" fill="#FFC23D" stroke="${K}" stroke-width="10"/></g></g>`:''}
  ${ic('limones',630,150,1.35)}${txt(630,268,'Zumo',44,'middle',K,mez(.35,1,tramo(t,.04,.1)))}${txt(630,320,'y ralladura',44,'middle',K,mez(.35,1,tramo(t,.36,.42)))}${sello(630,396,lin(t,.92,.98))}`;
}
function repartir(t,s){
  const X=[95,215,335,455,575],k=lin(t,.06,.84),N=X.length,i=Math.min(N-1,Math.floor(k*N)),v=k*N-i,vivo=k>0&&k<1;
  const ang=mez(56,84,k),e=1.35,off=vierte(0,0,ang,e,null,'','x').px,tx=vivo?mez(X[i],X[Math.min(N-1,i+1)],tramo(v,.8,1)):X[k<1?0:N-1],j=vierte(tx-off,176,ang,e,0,`rgb(${CREMA})`,'r1');
  const cr=n=>lin(k*N-n,.08,.76),cae=vivo&&v>.04&&v<.78,fuera=tramo(t,.84,.9);
  return `<rect x="25" y="434" width="620" height="16" rx="7" fill="#B9B1A8" stroke="${K}" stroke-width="6"/>
  ${X.map((x,n)=>tartaleta(x,432,1,{crema:cr(n)})).join('')}${cae?`<path d="M${j.px} ${j.py} V386" stroke="rgb(${CREMA})" stroke-width="18" stroke-linecap="round"/>`:''}${fuera<1?`<g opacity="${1-fuera}">${j.svg}</g>`:''}${sello(715,390,lin(t,.9,.96))}`;
}
function montarClaras(t,s){
  const cx=280,k=lin(t,.12,.84),g=tramo(t,.02,.12),nivel=mez(412,318,k);
  return `${enBol(cx,s,g,1)}${bolGrande(cx,null,'',picos(cx,nivel,mez(0,17,k),k<1?s:0,color(CLARA,BLANCO,k))+rep(12,i=>`<circle cx="${cx-150+i*27+Math.sin(s*3+i)*7}" cy="${nivel+24+(i*31)%70}" r="${mez(9,4,k)+i%3*2}" fill="#fff" stroke="#d9cba8" stroke-width="2" opacity="${1-k*.7}"/>`),'c1')}
  ${reloj(640,220,k,Math.round(45*k),'seg')}${sello(728,352,lin(t,.88,.95))}`;
}
function echarAzucar(t,s){
  const cx=280,k=lin(t,.08,.86),o=1-tramo(t,.84,.9),nivel=mez(318,292,k),cae=k>0&&k<1;
  return `${enBol(cx,s,1,1)}${bolGrande(cx,null,'',picos(cx,nivel,mez(17,26,k),k<1?s:0,'#fff')+(cae?rep(12,i=>`<circle cx="${cx-120+(i*47)%260}" cy="${nivel+16+(i*29)%60}" r="3" fill="#cbb89f"/>`):''),'a1')}
  ${cae?rep(34,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${438+((i*29)%36)-18}" cy="${mez(160,nivel+6,v)}" r="${3+i%3}" fill="#fff" stroke="#b9a58c" stroke-width="1.6"/>`}):''}
  <g opacity="${o}" transform="translate(${520+Math.sin(s*8)*4} 112) rotate(${-78*tramo(t,.02,.08)}) scale(1.25)">${jarra(`<path d="M-37 ${mez(-20,30,k)} L29 ${mez(-44,-10,k)} L26 48 H-32Z" fill="#fff" stroke="#cbb89f" stroke-width="3"/>${rep(9,i=>`<circle cx="${-22+(i*17)%42}" cy="${mez(4,34,k)+(i*11)%mez(38,10,k)}" r="2.5" fill="#cbb89f"/>`)}`,'#E3EEF5')}</g>
  ${reloj(672,310,k,'<tspan font-size="54">20-30</tspan>','min')}${sello(742,200,lin(t,.9,.96))}`;
}
function voltear(t,s){
  const g=tramo(t,.1,.36),ag=t>.42&&t<.62?Math.sin(s*22)*7:0,cx=300,y=mez(352,236,tramo(t,.04,.2))+ag;
  return `<g transform="translate(${cx} ${y}) rotate(${-180*g}) scale(1.25)"><path d="${BOL}" fill="#fff" fill-opacity=".55"/><path d="M-138 -34 q14 -34 34 -10 q22 -42 46 -6 q24 -56 58 -4 q26 -46 52 0 q24 -38 48 6 q20 -16 38 14 C124 34 88 71 56 71 H-56 C-88 71 -124 34 -138 -34Z" fill="#fff" stroke="#cbb89f" stroke-width="4" stroke-linejoin="round"/><path d="${BOL}" fill="none" stroke="${K}" stroke-width="6.4" stroke-linejoin="round"/></g>
  ${g>0&&g<1?`<path d="M${cx+216} 330 A190 190 0 0 0 ${cx+190} 130 m-6 34 l4 -36 l34 14" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="${Math.sin(g*Math.PI)}"/>`:''}
  ${txt(650,172,'No se cae:',42,'middle',K,tramo(t,.6,.67))}${txt(650,222,'¡listo!',50,'middle',K,tramo(t,.6,.67))}${sello(650,310,lin(t,.66,.73))}`;
}
function decorar(t,s){
  const X=[160,400,640],e=1.45,k=lin(t,.05,.86),N=3,i=Math.min(N-1,Math.floor(k*N)),v=k*N-i,vivo=k>0&&k<1,mer=n=>lin(k*N-n,.1,.72);
  const x=vivo?mez(X[i],X[Math.min(N-1,i+1)],tramo(v,.82,1)):X[k<1?0:2],alto=n=>434-(38+102*n)*e,yp=vivo?mez(alto(mer(i))-4,alto(1)-16,tramo(v,.72,.84)):alto(k<1?0:1)-16,ap=vivo&&v>.1&&v<.72?Math.sin(s*7)*.05:0,o=1-tramo(t,.86,.91);
  return `<rect x="40" y="434" width="720" height="16" rx="7" fill="#B9B1A8" stroke="${K}" stroke-width="6"/>${X.map((c,n)=>tartaleta(c,432,e,{crema:1,mer:mer(n)})).join('')}
  ${o>0?`<g opacity="${o}" transform="translate(${x+(vivo&&v<.72?Math.sin(s*6)*8:0)} ${yp}) scale(1.05)"><path d="M${-52*(1-ap)} -128 Q0 -146 ${52*(1-ap)} -128 L11 -24 H-11Z" fill="#fff" ${st} stroke-width="6"/><path d="M-52 -128 Q-16 -142 -20 -168 H20 Q16 -142 52 -128 Q0 -112 -52 -128Z" fill="#7FB2DC" ${st} stroke-width="6"/><path d="M-11 -24 H11 L5 0 H-5Z" fill="#B9B1A8" ${st}/></g>`:''}${sello(400,120,lin(t,.91,.97))}`;
}
function dorar(t,s){
  const k=lin(t,.08,.8);
  return horno(60,1,`<path d="M90 398 H430" stroke="${K}" stroke-width="7"/>${[158,260,362].map(x=>tartaleta(x,394,.78,{crema:1,mer:1,dor:k})).join('')}`,160,205)
  +`${tartaleta(630,446,1.75,{crema:1,mer:1,dor:k})}<g opacity="${tramo(k,.75,1)}"><path d="M724 176 H672 m18 -17 l-20 17 l20 17" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>${sello(560,128,lin(t,.84,.91))}`;
}

const servir=servirEn(tartaleta(0,24,1.55,{crema:1,mer:1,dor:1}),1);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 'hornear-bases':{f:hornearBases,seg:8,quieto:.7,a:'Las tartaletas vacías se doran en el horno a 180 grados mientras el reloj llega a 17 minutos.'},
 limones:{f:limones,seg:11,quieto:.8,a:'Se ralla la piel de los limones sobre un bol y después se exprimen para sacar el zumo.'},
 separar:{f:separar,seg:11,quieto:.6,a:'Se abren los huevos: las claras caen en un bol y las yemas en otro.'},
 'batir-yemas':{f:batirYemas,seg:11,quieto:.8,a:'La leche condensada cae sobre las yemas y la batidora las mezcla hasta formar una crema amarilla.'},
 'echar-limon':{f:echarLimon,seg:11,quieto:.47,a:'Se echan en la crema el zumo y la ralladura de limón, y la batidora los mezcla.'},
 repartir:{f:repartir,seg:11,quieto:.5,a:'Una jarra reparte la crema de limón en las tartaletas, una por una.'},
 'montar-claras':{f:montarClaras,seg:9,quieto:.8,a:'La batidora monta las claras durante 45 segundos, hasta que parecen espuma de afeitar.'},
 'echar-azucar':{f:echarAzucar,seg:11,quieto:.5,a:'El azúcar cae de una jarra en forma de lluvia sobre las claras sin parar la batidora, entre 20 y 30 minutos.'},
 voltear:{f:voltear,seg:8,quieto:.85,a:'Se le da la vuelta al bol y el merengue no se cae: está listo.'},
 decorar:{f:decorar,seg:11,quieto:.6,a:'Una manga pastelera pone merengue en punta encima de cada tartaleta.'},
 dorar:{f:dorar,seg:9,quieto:.82,a:'Las tartaletas se hornean a 160 grados hasta que la punta del merengue queda un poco dorada.'},
 servir:{f:servir,seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una tartaleta de lemon pie, una servilleta, un tenedor y un cuchillo.'}
};
