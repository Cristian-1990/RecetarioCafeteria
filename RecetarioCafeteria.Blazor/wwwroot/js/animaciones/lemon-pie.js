import { lin, tramo, mez, color, rep } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G, o, etiqueta, columna, enVuelo } from './tostada-pintada.js';
import { RELLENO } from './relleno-pintado.js';
import { P, suelto, TENEDOR, AZAR, BOL, VASO, pieza, raya, en, sombra, escena, piel, yema, huevoAbierto, vapor, cristal, bolGrande, bolChico,
  enBol, horno, rejaHorno, crono, servir } from './tarta-pintada.js';

// Las raciones de esta receta cambian, así que ningún dibujo lleva cantidades
const CREMA=[253,226,120], CLARA=[238,226,172], BLANCO=[255,255,255];

/* ================= La tartaleta ================= */
// Merengue de manga: tres vueltas y la punta. k: cuánto hay; dor: cuánto se ha dorado. Apoya en y=0
const merengue=(k,dor=0)=>{
  if(k<=0)return '';
  const quemado=(d,x)=>dor>0?`<path d="${d}" fill="#D98A34" opacity="${dor*x}"/>`:'',PUNTA='M-17 -62Q-12 -84 5 -102Q10 -82 17 -62Z';
  return `<g transform="scale(${mez(.55,1,k)} ${k})">${pieza(PUNTA,G('merengue'))}${quemado(PUNTA,.6)}${[[27,-46,.2],[39,-24,.07],[51,0,.02]].map(([w,y,x])=>{const d=`M${-w+8} ${y}Q${-w-7} ${y-12} ${-w+7} ${y-23}Q0 ${y-32} ${w-7} ${y-23}Q${w+7} ${y-12} ${w-8} ${y}Z`;return pieza(d,G('merengue'))+quemado(d,x)+raya(`M${-w+12} ${y-6}Q0 ${y+1} ${w-14} ${y-7}`,'#DCCDAE',3,.8)+raya(`M${-w+9} ${y-14}Q${-w+16} ${y-20} ${-w*.3} ${y-23}`,'#fff',4)}).join('')}</g>`;
};
// Vista de frente y un poco desde arriba. (x,y) es el centro de la base; cruda: cuánto le falta de horno
const tartaleta=(x,y,e,{crema=0,mer=0,dor=0,cruda=0}={})=>{const BASE='M-62 -42A62 13 0 0 0 62 -42L49 0H-49Z',palida=cruda>0?`<path d="${BASE}" fill="#FBE8C0" opacity="${cruda*.75}"/><ellipse cy="-42" rx="62" ry="13" fill="#FBE8C0" opacity="${cruda*.75}"/>`:'';
  return `<g transform="translate(${x} ${y}) scale(${e})"><ellipse cx="3" cy="1" rx="54" ry="6" fill="#2A1206" opacity=".35"/>${pieza(BASE,G('tartaleta'))}${raya('M-42 -27L-34 -4M-21 -24L-17 -4M0 -23V-4M21 -24L17 -4M42 -27L34 -4','#8A5020',3)}${raya('M-52 -28L-44 -6','#FFE3B0',3,.7)}<ellipse cy="-42" rx="62" ry="13" fill="#E9B66E" ${o(D,3)}/>${palida}<ellipse cy="-41.5" rx="54" ry="9" fill="#9A5E2A"/>${crema>0?`<ellipse cy="${mez(-38,-41.5,crema)}" rx="${mez(30,54,crema)}" ry="${mez(4,9,crema)}" fill="${G('cremaLimon')}" ${o('#B98A1C',1.6)}/>`:''}<g transform="translate(0 -38) scale(.88 1)">${merengue(mer,dor)}</g></g>`};
export const HECHA=tartaleta(0,0,1.55,{crema:1,mer:1,dor:1});

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 tartaletas:A.tartaletas, leche:T.condensada, huevos:A.huevos, azucar:A.azucar, limones:A.limones,
 rallador:suelto(P.rallador,0,.95), exprimidor:suelto(P.exprimidor), bascula:suelto(P.bascula), bol:RELLENO.bol, batidora:suelto(P.batidora,0,.96), jarra:suelto(P.jarra), manga:suelto(P.manga),
 bandeja:RELLENO.bandeja, mantel:RELLENO.mantel, servilleta:RELLENO.servilleta, tenedor:TENEDOR, cuchilloMesa:RELLENO.cuchilloMesa
};
const E={...IC, crema:suelto(P.jarra), yemas:`${yema(-20,8,24)}${yema(22,-6,24)}${yema(6,32,24)}`, ralladura:`${rep(16,i=>piel(((i*.7549+.3)%1-.5)*84,8+((i*.5698+.1)%1)*30,i*47))}`};
const LIMON=`<path d="M-50 4Q-62 0 -50 -8C-42 -36 8 -42 32 -16Q48 -12 48 0Q46 10 34 12C14 40 -36 36 -50 4Z" fill="${G('limon')}" ${o(D,3.500)}/>${raya('M-34 -10Q-24 -26 -4 -28','#fff',6,.75)}${raya('M-10 6h.1M10 -6h.1M18 12h.1M-22 14h.1','#C08A0C',4)}`;
const medioLimon=`${pieza('M-44 6C-46 -34 -18 -46 -8 -46Q0 -58 8 -46C18 -46 46 -34 44 6Z',G('limon'),3.5)}<ellipse cy="6" rx="44" ry="10" fill="#FFF8CC" ${o(D,3)}/>${raya('M-28 -14Q-22 -30 -8 -34','#fff',6,.75)}`;
const gota=(x,y,e)=>`<path transform="translate(${x} ${y}) scale(${e})" d="M0 -14Q12 4 0 12Q-12 4 0 -14Z" fill="#FFE64A" ${o('#B98A1C',2.5)}/>`;
const motas=(cx,nivel,ancho,n,k)=>AZAR.slice(0,n).map(a=>piel(cx+a.x*ancho,nivel+14+a.y*mez(10,90,k),a.r,'#F2B21C')).join('');
// Claras montadas dentro del bol, con picos
const picos=(cx,nivel,h,s,col)=>{const d=`M${cx-200} 460V${nivel+8}${rep(8,i=>`q25 ${-h*(1.3+.5*Math.sin(i*2.1+s*3))} 50 0`)}V460Z`;return `<path d="${d}" fill="${col}" ${o('#C9B98E',3.5)}/><path d="${d}" fill="${G('hondo')}" opacity=".5"/>`};
// Jarra que se inclina y vierte. Devuelve el dibujo y por dónde cae el líquido
function vierte(X,Y,ang,e,nivel,col,id){
  const q=ang*Math.PI/180,px=X+e*(-53*Math.cos(q)-58*Math.sin(q)),py=Y+e*(53*Math.sin(q)-58*Math.cos(q));
  return {px,py,svg:cristal(VASO,X,Y,ang,e,nivel==null?null:Math.max(nivel,py),col,'',id)};
}
const chorro=(d,w)=>raya(d,'#B98A1C',w+4)+raya(d,'#FFE36A',w);
// Bandeja de horno con las tartaletas encima
const bandejaHorno=(x,w)=>`${sombra(x+w/2+5,454,w/2+4,12)}<rect x="${x}" y="432" width="${w}" height="18" rx="8" fill="${G('chapa')}" ${o(D,5)}/>${raya(`M${x+14} 438H${x+w-40}`,'#fff',3.5)}`;

/* ================= Los pasos ================= */
function hornearBases(t,s){
  const k=lin(t,.08,.84);
  return escena(horno(60,1,`${rejaHorno(394)}${[158,260,362].map(x=>tartaleta(x,389,.74,{cruda:1-k})).join('')}${vapor(260,322,.5*k,s)}`,180),crono(660,270,k,Math.round(17*k),'min',1,1.25),lin(t,.87,.94));
}
export function limones(t,s){
  const a=lin(t,.06,.44),b=lin(t,.54,.86),ra=a>0&&a<1,ex=b>0&&b<1,mx=ra?Math.sin(s*9)*26:0,gira=ex?Math.sin(s*5)*16:0,n=Math.round(a*34),nivel=mez(440,352,b);
  return escena(`${bolChico(215,384,.84,null,'',AZAR.slice(0,n).map((p,i)=>piel(215+p.x*mez(90,150,i/34),438-Math.max(0,1-Math.abs(p.x)*2)*p.y*58,p.r)).join(''),'l1')}
  ${ra?rep(8,i=>{const v=(s*1.5+i/8)%1;return piel(185+(i*37)%60,mez(230,430,v),v*200+i*50)}):''}${en(215,206,P.rallador,1.35,72)}${en(215+mx,118,LIMON,1,0,mez(1,.4,tramo(t,.44,.5)))}
  ${sombra(596,450,96)}${cristal('M-92 -50H92L78 60H-78Z',590,386,0,1,b>0?nivel:null,'#FFE05A','','l2')}${ex?rep(4,i=>{const v=(s*1.3+i/4)%1;return gota(540+i*33,mez(322,nivel,v),.8)}):''}
  ${pieza('M550 326Q554 250 590 236Q626 250 630 326Z',G('loza'),5)}${raya('M590 246V318M570 268L566 318M610 268L614 318','#A8977C',4)}${raya('M488 330H692',D,16)}${raya('M490 330H690','#F6EFE2',8)}
  ${en(590,mez(140,236,tramo(t,.46,.54))+(ex?Math.sin(s*5)*5:0),medioLimon,1.55,gira)}`,etiqueta(84,262,'Piel',tramo(t,.02,.08))+etiqueta(722,262,'Zumo',mez(.5,1,tramo(t,.46,.54))),lin(t,.9,.96));
}
function separar(t,s){
  const N=5,k=lin(t,.04,.86),i=Math.min(N-1,Math.floor(k*N)),v=k*N-i,vivo=k>0&&k<1,ab=vivo?tramo(v,.12,.3)*(1-tramo(v,.82,1)):0,hechas=k>=1?N:i+(v>.72?1:0),u=lin(v,.28,.72),niv=mez(440,362,k);
  return escena(`${bolChico(200,372,1.02,k>.06?niv:null,`rgb(${CLARA})`,k>.06?rep(5,j=>`<circle cx="${120+j*40+Math.sin(s*2+j)*5}" cy="${niv+18+(j%2)*18}" r="${5+j%3*2}" fill="#fff" opacity=".85"/>`):'','s1')}
  ${bolChico(600,372,1.02,null,'',rep(hechas,j=>yema(512+j*44,424-(j%2)*10)),'s2')}
  ${vivo&&u>0&&u<1?`<path d="M${mez(400,215,Math.min(1,u*1.6))} ${mez(150,380,Math.min(1,u*1.6)**2)}q-22 -34 6 -54q26 26 12 54q-6 12 -18 0Z" fill="${G('clara')}" ${o('#9C9470',3)}/>${yema(mez(400,600,u),150-Math.sin(u*Math.PI)*46+u*u*260,24)}`:''}
  ${vivo?huevoAbierto(400,104,ab,1.1,tramo(v,0,.1)*(1-tramo(v,.9,1))):''}`,etiqueta(200,294,'Claras')+etiqueta(600,294,'Yemas'),lin(t,.9,.96));
}
function batirYemas(t,s){
  const cx=290,u=lin(t,.04,.48),cae=lin(u,.22,.88),op=tramo(u,0,.12)*(1-tramo(u,.9,1)),g=tramo(t,.5,.58),m=tramo(t,.56,.88),nivel=mez(432,330,cae);
  const dentro=rep(5,i=>yema(cx-88+i*44,mez(424,350,cae)-(i%2)*10,22,1-tramo(m,.1,.5)))+(m>0&&m<1?rep(4,i=>raya(`M${cx-140+i*70+Math.sin(s*4+i)*16} ${nivel+34+(i%2)*30}q28 -16 56 0`,'#F7A81B',9,1-m)):'');
  return escena(`${enBol(cx,s,g,1)}${bolGrande(cx,cae>0?nivel:null,color([255,246,220],CREMA,m),dentro,'y1')}${op>0?`<g opacity="${op}">${cae>0&&cae<1?raya(`M${cx} 124V${nivel+8}`,'#C9B98E',28)+raya(`M${cx} 124V${nivel+8}`,'#FFF6DC',23):''}${en(cx+90,96,enVuelo(T.condensada),1.5,tramo(u,.06,.22)*-112)}</g>`:''}`,
  columna(E,[['yemas','Yemas'],['leche','Condensada',.04]],t),lin(t,.91,.97));
}
function echarLimon(t,s){
  const cx=290,u=lin(t,.04,.36),cae=lin(u,.3,.9),z=lin(t,.36,.54),g=tramo(t,.56,.64),m=tramo(t,.62,.9),op=tramo(u,0,.12)*(1-tramo(u,.92,1)),nivel=mez(330,312,cae),v=vierte(cx+76,110,tramo(u,.1,.3)*46+cae*48,1,86,'#FFE05A','e1'),oz=tramo(t,.36,.4)*(1-tramo(t,.53,.57));
  return escena(`${enBol(cx,s,g,1)}${bolGrande(cx,nivel,color(CREMA,[255,230,104],m),motas(cx,nivel,mez(170,250,m),Math.round(z*30),m)+(cae>0&&m<1?`<ellipse cx="${cx}" cy="${nivel+8}" rx="${cae*110}" ry="9" fill="#FFF8C0" opacity="${1-m}"/>`:''),'e2')}
  ${op>0?`<g opacity="${op}">${cae>0&&cae<.97?chorro(`M${v.px+3} ${v.py}Q${v.px-6} ${v.py+8} ${v.px-6} ${v.py+30}V${nivel+8}`,13):''}${v.svg}</g>`:''}
  ${oz>0?`<g opacity="${oz}">${rep(16,i=>{const q=(s*1.3+i*.137)%1;return piel(cx+((i*37)%130)-65,mez(150,nivel,q),q*220+i*40)})}${en(cx+Math.sin(s*9)*8,94,`${pieza('M-46 4Q-30 -26 0 -27Q30 -26 46 4Z','#F7B52C')}${rep(9,i=>piel(((i*.7549+.3)%1-.5)*62,-4-((i*.5698+.1)%1)*12,i*47,'#FFE08A'))}${pieza('M-54 2H54C52 34 28 48 14 48H-14C-28 48 -52 34 -54 2Z',G('tapa'))}${raya('M-42 12Q-38 30 -22 38','#fff',4,.8)}`,1.5)}</g>`:''}`,
  columna(E,[['limones','Zumo',.02],['ralladura','Ralladura',.36]],t),lin(t,.92,.98));
}
function repartir(t){
  const X=[118,246,374,502,630],k=lin(t,.06,.84),N=X.length,i=Math.min(N-1,Math.floor(k*N)),v=k*N-i,vivo=k>0&&k<1;
  const ang=mez(56,84,k),e=1.35,off=vierte(0,0,ang,e,null,'','x').px,tx=vivo?mez(X[i],X[Math.min(N-1,i+1)],tramo(v,.8,1)):X[k<1?0:N-1],j=vierte(tx-off,186,ang,e,0,`rgb(${CREMA})`,'r1'),fuera=tramo(t,.84,.9);
  return escena(`${bandejaHorno(40,668)}${X.map((x,n)=>tartaleta(x,434,1.02,{crema:lin(k*N-n,.08,.76)})).join('')}${vivo&&v>.04&&v<.78?chorro(`M${j.px} ${j.py}V388`,15):''}${fuera<1?`<g opacity="${1-fuera}">${j.svg}</g>`:''}`,'',lin(t,.9,.96));
}
function montarClaras(t,s){
  const cx=290,k=lin(t,.12,.84),nivel=mez(412,318,k);
  return escena(`${enBol(cx,s,tramo(t,.02,.12),1)}${bolGrande(cx,null,'',picos(cx,nivel,mez(0,17,k),k<1?s:0,color(CLARA,BLANCO,k))+rep(12,i=>`<circle cx="${cx-150+i*27+Math.sin(s*3+i)*7}" cy="${nivel+24+(i*31)%70}" r="${mez(9,4,k)+i%3*2}" fill="#fff" ${o('#D9CBA8',2)} opacity="${1-k*.7}"/>`),'c1')}`,crono(668,250,k,Math.round(45*k),'seg',1,1.2),lin(t,.88,.95));
}
function echarAzucar(t,s){
  const cx=290,k=lin(t,.08,.86),nivel=mez(318,292,k),cae=k>0&&k<1;
  const azucar=`<path d="M-37 ${mez(-20,30,k)}L29 ${mez(-44,-10,k)}L26 47H-32Z" fill="#fff" ${o('#CBB89F',2)}/>${rep(9,i=>`<circle cx="${-22+(i*17)%42}" cy="${mez(4,34,k)+(i*11)%mez(38,10,k)}" r="2.5" fill="#CBB89F"/>`)}`;
  return escena(`${enBol(cx,s,1,1)}${bolGrande(cx,null,'',picos(cx,nivel,mez(17,26,k),k<1?s:0,'#fff')+(cae?rep(12,i=>`<circle cx="${cx-120+(i*47)%260}" cy="${nivel+16+(i*29)%60}" r="3" fill="#CBB89F"/>`):''),'a1')}
  ${cae?rep(34,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${448+((i*29)%36)-18}" cy="${mez(150,nivel+6,v)}" r="${3+i%3}" fill="#fff" ${o('#B9A58C',1.6)}/>`}):''}
  <g opacity="${1-tramo(t,.84,.9)}" transform="translate(${530+Math.sin(s*8)*4} 102) rotate(${-78*tramo(t,.02,.08)}) scale(1.25)">${P.jarraVacia.replace('fill-opacity=".9"/>',`fill-opacity=".9"/>${azucar}`)}</g>`,crono(676,340,k,'20-30','min',1,1.15),lin(t,.9,.96));
}
function voltear(t,s){
  const g=tramo(t,.1,.36),cx=310,y=mez(352,236,tramo(t,.04,.2))+(t>.42&&t<.62?Math.sin(s*22)*7:0),gira=op=>{const d=`M${cx+216} 330A190 190 0 0 0 ${cx+190} 130m-6 34l4 -36l34 14`;return `<g opacity="${op}">${raya(d,'#fff',16)}${raya(d,D,8)}</g>`};
  return escena(`${sombra(cx+4,450,mez(118,190,g),14,mez(.38,.22,g))}<g transform="translate(${cx} ${y}) rotate(${-180*g}) scale(1.25)"><path d="${BOL}" fill="#EAF6FB" fill-opacity=".72"/><path d="M-138 -34q14 -34 34 -10q22 -42 46 -6q24 -56 58 -4q26 -46 52 0q24 -38 48 6q20 -16 38 14C124 34 88 71 56 71H-56C-88 71 -124 34 -138 -34Z" fill="${G('merengue')}" ${o('#C9B98E',3.5)}/><path d="${BOL}" fill="none" ${o(D,5)}/>${raya('M-158 -75H158',D,13)}${raya('M-156 -75H156','#F4FAFC',6)}${raya('M-126 -46Q-116 8 -82 40','#fff',8,.8)}</g>${g>0&&g<1?gira(Math.sin(g*Math.PI)):''}`,
  etiqueta(676,236,'No se cae',tramo(t,.6,.67))+etiqueta(676,292,'¡Listo!',tramo(t,.6,.67)),lin(t,.66,.73));
}
function decorar(t,s){
  const X=[160,400,640],e=1.45,k=lin(t,.05,.86),N=3,i=Math.min(N-1,Math.floor(k*N)),v=k*N-i,vivo=k>0&&k<1,mer=n=>lin(k*N-n,.1,.72);
  const x=vivo?mez(X[i],X[Math.min(N-1,i+1)],tramo(v,.82,1)):X[k<1?0:2],alto=n=>434-(38+102*n)*e,yp=vivo?mez(alto(mer(i))-4,alto(1)-16,tramo(v,.72,.84)):alto(k<1?0:1)-16,ap=vivo&&v>.1&&v<.72?Math.sin(s*7)*.05:0,op=1-tramo(t,.86,.91);
  return escena(`${bandejaHorno(40,720)}${X.map((c,n)=>tartaleta(c,434,e,{crema:1,mer:mer(n)})).join('')}
  ${op>0?`<g opacity="${op}" transform="translate(${x+(vivo&&v<.72?Math.sin(s*6)*8:0)} ${yp}) scale(1.05)">${pieza('M-11 -24H11L5 0H-5Z',G('acero'),4)}${pieza(`M${-52*(1-ap)} -128Q0 -146 ${52*(1-ap)} -128L11 -24H-11Z`,G('merengue'),4)}${raya('M-26 -112L-8 -38M22 -108L8 -40','#D9CBB0',4)}${pieza('M-52 -128Q-16 -142 -20 -168H20Q16 -142 52 -128Q0 -112 -52 -128Z',G('tapa'),4)}</g>`:''}`,'',lin(t,.91,.97));
}
function dorar(t){
  const k=lin(t,.08,.8),F='M752 150H700m18 -17l-20 17l20 17';
  return escena(`${horno(60,1,`${rejaHorno(400)}${[158,260,362].map(x=>tartaleta(x,395,.78,{crema:1,mer:1,dor:k})).join('')}`,160,205)}${tartaleta(640,446,1.85,{crema:1,mer:1,dor:k})}<g opacity="${tramo(k,.75,1)}">${raya(F,'#fff',16)}${raya(F,D,8)}</g>`,'',lin(t,.84,.91));
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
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
 servir:{f:servir(`<g transform="translate(0 8)">${HECHA}</g>`,1),seg:8,quieto:.97,a:'En la bandeja ovalada de madera se ponen un mantel de papel de periódico, una tartaleta de lemon pie, una servilleta, un tenedor y un cuchillo.'}
};
