import { lin, tramo, mez, color, rep, txt, sello } from './comun.js';
import { dibujos as T } from './tostadas-pintadas.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G, o, etiqueta, columna } from './tostada-pintada.js';
import { RELLENO } from './relleno-pintado.js';
import { P, suelto, TENEDOR, AZAR, MOLDE, pieza, raya, en, sombra, escena, lista, hebra, nuez, trozoNuez, pasa, vapor, cuenco, colador, ralladorE,
  bolGrande, enBol, apagada, enCorte, moldeFrente, tablero, horno, rejaHorno, crono, encender, engrasar, batir, volcarBol, cara, servir, BOTELLA, TERRON } from './tarta-pintada.js';

const MASA=[226,160,84];
/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const VASO=`${pieza('M-36 -44H36L29 50H-29Z','#EAF6FB')}<path d="M-33 -14H33L28.500 48H-28.500Z" fill="#F0B92B"/><path d="M-30 28H30L28.500 48H-28.500Z" fill="#5E3416"/>${raya('M-24 -34L-19 38','#fff',5,.8)}${raya('M-8 2h.1M8 -4h.1M16 12h.1M0 16h.1','#E8701A',5)}`;
const IC={
 harina:A.harina, azucar:A.azucar, aceite:T.aceite, huevos:A.huevos, levadura:A.levadura, sal:A.sal, queso:A.quesoUntar,
 glas:suelto(cuenco()), vainilla:A.vainilla, naranja:A.naranja, zanahoria:A.zanahoria, canela:A.canela, nueces:A.nueces, mitades:suelto(nuez(-22,-14,-14,.72)+nuez(24,-4,16,.72)+nuez(-6,30,-6,.72)), pasas:A.pasas,
 bascula:suelto(P.bascula), bol:RELLENO.bol, batidora:suelto(P.batidora,0,.96), espatula:suelto(P.espatula,30,.95),
 ralladorE:suelto(P.ralladorE,0,.95), rallador:suelto(P.rallador,0,.95), colador:suelto(P.colador), molde:suelto(P.molde), pincel:suelto(P.pincel),
 guante:suelto(P.guante), palillos:suelto(P.palillos), cuchillo:RELLENO.sierra,
 bandeja:RELLENO.bandeja, mantel:RELLENO.mantel, servilleta:RELLENO.servilleta, tenedor:TENEDOR
};
// Los que solo salen en las escenas
const E={...IC, vaso:VASO, mediaNuez:nuez(0,0,0,1.25)};

// Capa de bizcocho vista de lado, con zanahoria, pasas y nuez
const capa=(cx,y,w,h)=>`<rect x="${cx-w/2}" y="${y}" width="${w}" height="${h}" rx="13" fill="${G('bizcocho')}" ${o(D,5)}/>${raya(`M${cx-w/2+16} ${y+9}H${cx+w/2-16}`,'#F0B070',5,.6)}${AZAR.slice(0,Math.round(w*h/1500)).map((a,i)=>{const X=cx+a.x*(w-44),Y=y+18+a.y*(h-34);return i%5===1?trozoNuez(X,Y,a.r,.36):i%5===3?pasa(X,Y,a.r,.36):hebra(X,Y,a.r,.72)}).join('')}`;

/* ================= Los 17 pasos ================= */
function rallar(t,s){
  const k=lin(t,.05,.84),an=k>0&&k<1,v=(k*5)%1,n=Math.round(k*40),pc=350,y=mez(-86,30,lin(v,0,.8)),emp=an?mez(-74,-24,tramo(v,.25,.85))-(v>.85?tramo(v,.85,1)*50:0):-52;
  const zan=an?`<clipPath id="cz"><rect x="-20" y="-120" width="90" height="109"/></clipPath><g clip-path="url(#cz)"><g transform="translate(20 ${y-14})">${pieza('M0 34Q-14 8 -13 -12Q0 -24 13 -12Q14 8 0 34Z',G('zanahoria'),2.4)}${raya('M-10 -4H-2M10 4H3M-7 14H-1','#A8480C',2)}${pieza('M-3 -18Q-12 -28 -9 -36Q-1 -30 0 -22Q2 -34 8 -36Q10 -26 4 -18Z',G('rucula'),2)}</g></g>`:'';
  return escena(`${sombra(pc+6,446,158,16)}<ellipse cx="${pc}" cy="436" rx="152" ry="15" fill="${G('blanco')}" ${o(D,5)}/><ellipse cx="${pc}" cy="433" rx="118" ry="8" fill="#DDE2E3"/>
  <g transform="translate(270 282) scale(2.9)">${ralladorE(an?s*3:.5,zan,emp)}</g>
  ${an?rep(9,i=>{const q=(s*1.6+i/9)%1;return hebra(272+(i*53)%140,mez(346,424,q),q*200+i*50)}):''}
  ${AZAR.slice(0,n).map((a,i)=>hebra(pc+a.x*mez(110,230,i/40),428-Math.max(0,1-Math.abs(a.x)*2)*a.y*56,a.r)).join('')}`,columna(E,[['zanahoria','500 g']]),lin(t,.88,.95));
}
function tamizar(t,s){
  const cx=290,k=lin(t,.05,.5),va=tramo(t,.52,.59),g=tramo(t,.57,.66),m=tramo(t,.66,.92),mueve=k>0&&k<1?Math.sin(s*15)*13:0,NIV=304,tono=color([255,250,240],[214,164,116],tramo(k,.55,.8)),alto=mez(62,0,k),sub=(1-m)*(20*k),pun=(1-m)*(14+k*40);
  const polvo=k>0&&m<1?`<path d="M${cx-200} ${NIV+6}Q${cx-90} ${NIV-sub} ${cx} ${NIV-pun}Q${cx+90} ${NIV-sub} ${cx+200} ${NIV+6}Z" fill="${color([255,250,240],[232,200,164],tramo(k,.55,1))}" ${o('#B09A7C',3)}/>${m>0?AZAR.slice(0,30).map((a,i)=>`<ellipse cx="${cx+a.x*230+Math.sin(s*2+i)*10}" cy="${NIV+12+a.y*100*Math.min(1,m*2)}" rx="15" ry="6" fill="#F6E3CC" opacity="${1-m}"/>`).join(''):''}`:'';
  return escena(`${enBol(cx,s,g,0)}${bolGrande(cx,NIV,color([249,222,130],[240,205,150],m),polvo,'b2')}${apagada(cx,tramo(g,.8,1))}
  ${k>0&&k<1?rep(46,p=>{const v=(s*1.3+p*.137)%1;return `<circle cx="${cx+mueve*.5+((p*37)%150)-75}" cy="${mez(196,NIV-30*k,v)}" r="${3+p%3}" fill="${tono}" ${o('#B09A7C',1.2)}/>`}):''}
  ${en(cx+mueve,118-va*120,colador(alto,tono),.86,0,1-va)}`,
  lista(E,[['harina','300 g',.02],['levadura','15 g',.24],['canela','13 g',.32],['sal','3 g',.4]],t),lin(t,.94,.985));
}
// Cae algo en la masa y la batidora, ya encendida, lo reparte. frutos: pasas y nueces, con la zanahoria ya dentro
const mezclar=frutos=>(t,s)=>{
  const cx=290,NIV=304,z=lin(t,.06,.38),g=tramo(t,.42,.5),m=tramo(t,.45,.86),mc=frutos?1:m;
  const cosa=(i,x,y,r)=>!frutos?hebra(x,y,r):i%2?pasa(x,y,r,.52):trozoNuez(x,y,r,.56);
  const sitio=(a,mm,i)=>[cx+a.x*mez(210,250,mm)+Math.sin(s*2.4+i)*16*g,mez(NIV+8+a.y*20,NIV+16+a.y*100,mm)+Math.cos(s*2.4+i)*9*g];
  let den=AZAR.map((a,i)=>!frutos&&i/40>z?'':hebra(...sitio(a,mc,i),a.r)).join('');
  if(frutos)den+=AZAR.slice(0,18).map((a,i)=>i/18>=z?'':cosa(i,...sitio({x:(a.x+.81)%1-.5,y:(a.y+.43)%1},m,i),a.r)).join('');
  return escena(`${enBol(cx,s,g,1)}${bolGrande(cx,NIV,frutos?`rgb(${MASA})`:color([240,205,150],MASA,m),den,'b3')}${z>0&&z<1?rep(14,i=>{const v=(s*1.4+i/14)%1;return cosa(i,cx+Math.sin(i*7)*70,mez(0,NIV,v),v*260+i*40)}):''}`,
  columna(E,frutos?[['pasas','20 g'],['nueces','25 g']]:[['zanahoria','500 g']]),lin(t,.92,.98));
};
function llenar(t,s){
  const cx=310,sup=mez(442,360,lin(t,.2,.74)),mig=sup<441?AZAR.slice(0,26).map((a,i)=>{const y=sup+16+a.y*68,x=cx+a.x*290;return i%5===1?trozoNuez(x,y,a.r,.44):i%5===3?pasa(x,y,a.r,.42):hebra(x,y,a.r)}).join(''):'';
  return escena(`${volcarBol(cx,lin(t,0,.86),sup,MASA,mig)}${raya(`M${cx-156} 357H${cx+156}`,'#fff',9)}${raya(`M${cx-156} 357H${cx+156}`,D,4.5).replace('/>',' stroke-dasharray="14 12"/>')}`,etiqueta(74,393,'2/3'),lin(t,.88,.95));
}
function hornear(t,s){
  const k=lin(t,.08,.84);
  return escena(horno(60,1,`${rejaHorno(390)}${moldeFrente(260,386,.86,mez(0,58,tramo(k,.05,.75)),color(MASA,[176,100,46],k))}${vapor(260,264,.5*k,s)}`,180),crono(660,270,k,Math.round(90*k),'min',1,1.25),lin(t,.87,.94));
}
function pinchar(t){
  return escena([0,1].map(j=>{const cx=j?590:210,baja=tramo(t,.08,.24)*(1-tramo(t,.38,.54)),y=mez(140,262,baja),k=lin(t,.58,.68);
    return `${en(cx,y,`${pieza('M0 -92L9 -78V72L0 100L-9 72V-78Z',G('palo'),4)}${t>.36&&!j?pieza('M-10 34Q-24 48 -14 62Q-22 84 0 96Q22 84 13 60Q24 44 10 32Z','#E2A054',3.5)+raya('M-8 52Q-10 66 -4 80','#FFE0B0',4,.8):''}`)}${sombra(cx+5,452,150,14)}${moldeFrente(cx,450,1,56,'rgb(180,104,50)')}${sello(cx+96,150,k,!j)}`}).join(''),
    [0,1].map(j=>etiqueta(j?686:306,262,j?'¡Listo!':'+10 min',tramo(t,.58,.66))).join(''),0);
}
function enfriar(t,s){
  const sube=tramo(t,.06,.24),k=lin(t,.28,.84),cx=290;
  return escena(`${tablero(cx,390)}${sombra(cx+5,434,156,12)}${capa(cx,312,280,120)}${vapor(cx,294,sube*(1-k),s)}${sube<1?`<g transform="translate(0 ${mez(0,-470,sube)})">${pieza(`M${cx-150} 294H${cx+150}L${cx+158} 432H${cx-158}Z`,G('molde'),5)}${raya(`M${cx-128} 316L${cx-134} 408`,'#fff',9,.75)}</g>`:''}`,crono(664,270,k,Math.round(60*k),'min',mez(.4,1,tramo(t,.24,.3)),1.2),lin(t,.87,.94));
}
function cortar(t,s){
  const cx=340,w=350,k=lin(t,.1,.7),sube=tramo(t,.78,.9),va=k>0&&k<1?Math.sin(s*11)*26:0,fuera=tramo(t,.7,.78),kx=mez(cx+140,cx-180,k)+va+fuera*640,cor=cx+w/2-k*w;
  const sierra=`${pieza(`M0 -4Q14 -22 40 -22H330V14${rep(20,i=>`l-14 ${i%2?-8:8}`)}H40Q10 14 0 -4Z`,G('chapa'),4.5)}${raya('M36 -12H312','#fff',5)}${pieza('M330 -28H440Q456 -2 440 26H330Z',G('mango'),4.5)}${raya('M358 -1h.1M392 -1h.1M424 -1h.1','#E9C79A',8)}`;
  return escena(`${tablero(cx,470)}${sombra(cx+5,434,190,13)}${k<1?capa(cx,296,w,136)+(k>0?raya(`M${cor} 364H${cx+w/2}`,D,6):''):`${capa(cx,366,w,66)}<g transform="translate(0 ${-sube*88}) rotate(${-sube*4} ${cx} 330)">${capa(cx,296,w,68)}</g>`}${fuera<1?en(kx,364,sierra):''}`,'',lin(t,.9,.97));
}
const RELIEVE=(x,w)=>`M${x-8} 282Q${x-8} 260 ${x+14} 260H${x+w-14}Q${x+w+8} 260 ${x+w+8} 282V306q-14 16 -28 0q-16 -12 -32 4q-20 20 -40 0q-18 -14 -38 0q-22 22 -44 0q-18 -14 -40 2q-20 20 -42 -2q-18 -14 -36 2q-18 18 -34 0q-14 -10 -26 0Z`;
function montar(t){
  const cx=310,w=350,x0=cx-w/2,a=lin(t,.05,.22),b=tramo(t,.25,.35),c=lin(t,.39,.58);
  const pala=(x,y,op)=>en(x+20,y-4,P.espatula,1.75,76,op);
  let d=tablero(cx,470)+sombra(cx+5,434,188,13)+capa(cx,370,w,62);
  if(a>0)d+=`<rect x="${x0-6}" y="345" width="${mez(20,w+12,a)}" height="31" rx="15" fill="${G('cremaTarta')}" ${o(D,4)}/>`;
  if(b>0)d+=`<g opacity="${Math.min(1,b*5)}">${capa(cx,mez(90,290,b*b),w,60)}</g>`;
  if(c>0)d+=`<clipPath id="ct"><rect x="${x0-20}" y="200" width="${mez(30,w+34,c)+12}" height="200"/></clipPath><g clip-path="url(#ct)">${pieza(RELIEVE(x0,w),G('cremaTarta'),4)}${raya(`M${x0+16} 272H${x0+w-60}`,'#fff',6)}</g>`;
  for(let i=0;i<6;i++){const u=lin(t,.62+i*.038,.7+i*.038);if(u>0)d+=nuez(cx-137+i*55,mez(-20,246,u*u),(1-u)*160+(i%2?8:-8),.8)}
  d+=pala(mez(x0+40,cx+w/2+10,a),330,(a>0?1:0)*(1-lin(t,.22,.26)))+pala(mez(x0+40,cx+w/2+10,c),240,(c>0?1:0)*(1-lin(t,.58,.62)));
  return escena(d,columna(E,[['mediaNuez','x 12',.6]],t),lin(t,.91,.97));
}

/* ================= La porción servida ================= */
// Porción en triángulo: se ven el corte con sus capas, el borde de fuera y la crema de arriba
const PT=[-128,-86], PF=[74,-66], PB=[128,-116], ALTO=92;
const migas=(y0,n,sem)=>rep(n,i=>{const u=(i+.5)/n,x=mez(PT[0]+18,PF[0]-10,u),y=mez(PT[1],PF[1],u)+(y0+.1+((i*.618+sem)%1)*.18)*ALTO;return i%3===2?`<circle cx="${x}" cy="${y}" r="4.5" fill="${i%2?'#5E2A42':'#F0C487'}"/>`:hebra(x,y,i*67%180,.5)});
export const porcion=`<g transform="scale(1.12)">${cara(PF,PB,0,1,'#8E4A1E',ALTO)}${cara(PF,PB,.5,.62,'#EFD49C',ALTO)}${cara(PT,PF,0,1,G('bizcocho'),ALTO)}${cara(PT,PF,.5,.62,G('cremaTarta'),ALTO)}${migas(.14,9,.1)}${migas(.64,9,.5)}
  ${pieza(`M${PT[0]} ${PT[1]}L${PB[0]} ${PB[1]}V${PB[1]+15}q-9 13 -18 9q-8 -3 -17 11q-10 9 -19 3L${PF[0]} ${PF[1]+16}q-15 16 -29 1q-13 -11 -27 2q-18 17 -35 -3q-14 -12 -30 1q-17 14 -31 -5q-13 -10 -26 0q-14 9 -24 -14Z`,G('cremaTarta'),4)}${pieza(`M${PT[0]} ${PT[1]}L${PF[0]} ${PF[1]}L${PB[0]} ${PB[1]}Z`,G('cremaArriba'),3.5)}${raya('M-70 -86L30 -76M-20 -92L40 -88','#E3CB96',4)}${nuez(66,-100,8,.78)}</g>`;

const ESP=[250,226,142], NARANJA=`<circle r="42" cy="4" fill="${G('naranja')}" ${o(D,3.5)}/>${raya('M-26 -8Q-22 -24 -6 -28','#fff',6,.7)}${raya('M-8 14h.1M10 0h.1M20 18h.1M0 30h.1','#B8500A',4)}`;
const batirMasa=batir([{k:'huevo',alto:32,c:[252,226,140]},{k:'polvo',d:cuenco(),alto:36,c:[253,232,165]}],{c:ESP,sube:68,doble:1},{dibujos:E,filas:[['huevos','4',.02],['azucar','465 g',.28]]});
const llenarVaso=batir([{k:'chorro',d:T.aceite,alto:150,c:[240,185,43]},{k:'chorro',d:BOTELLA,col:'#5E3416',gr:9,alto:10,c:[240,185,43]},{k:'ralla',d:NARANJA,alto:3,c:[240,185,43]}],{vaso:1,c:[240,185,43],sube:0,motas:1},{dibujos:E,filas:[['aceite','180 g',.02],['vainilla','15 ml',.3],['naranja','½ piel',.6]]});
const echarVaso=batir([{k:'vaso',alto:12,c:[249,220,118]}],{base:{n:304,c:ESP},c:[249,222,130],sube:0},{dibujos:E,filas:[['vaso','Todo']]});
const batirCrema=batir([{k:'pieza',d:TERRON,alto:52,c:[255,252,244]},{k:'polvo',d:cuenco(),alto:26,c:[255,251,240]},{k:'ralla',d:NARANJA,alto:4,c:[255,246,224]}],{c:[255,244,216],sube:16,motas:1},{dibujos:E,filas:[['queso','300 g',.02],['glas','100 g',.18],['naranja','½ piel',.37]]});

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 encender:{f:encender,seg:6,quieto:.9,a:'Un horno se enciende y sube hasta 180 grados.'},
 engrasar:{f:engrasar,seg:9,quieto:.75,a:'Un pincel unta el molde con mantequilla y después un colador espolvorea harina.'},
 rallar:{f:rallar,seg:10,quieto:.6,a:'Las zanahorias bajan por el tubo del rallador eléctrico y caen ralladas en un plato.'},
 'llenar-vaso':{f:llenarVaso,seg:12,quieto:.98,a:'En un vaso se echan aceite, vainilla líquida, que baja oscura al fondo, y ralladura de naranja.'},
 'batir-masa':{f:batirMasa,seg:13,quieto:.92,a:'Caen al bol cuatro huevos y azúcar. La batidora eléctrica los mezcla y la masa sube hasta el doble.'},
 'echar-vaso':{f:echarVaso,seg:10,quieto:.3,a:'El vaso con aceite, vainilla y ralladura se vierte en el bol y la batidora eléctrica lo mezcla.'},
 tamizar:{f:tamizar,seg:13,quieto:.85,a:'Un colador deja caer harina, levadura, canela y sal. Después se mezcla moviendo a mano la batidora apagada.'},
 zanahoria:{f:mezclar(0),seg:10,quieto:.75,a:'Cae la zanahoria rallada en la masa y la batidora encendida la mezcla.'},
 frutos:{f:mezclar(1),seg:10,quieto:.75,a:'Caen pasas y nueces picadas en la masa y la batidora encendida las reparte.'},
 llenar:{f:llenar,seg:8,quieto:.5,a:'El bol se inclina y la masa llena el molde hasta la marca de dos tercios.'},
 hornear:{f:hornear,seg:9,quieto:.7,a:'La tarta sube y se dora dentro del horno mientras el reloj llega a 90 minutos.'},
 pinchar:{f:pinchar,seg:8,quieto:.8,a:'Dos tartas pinchadas: con el palillo manchado falta horno, con el palillo limpio está lista.'},
 enfriar:{f:enfriar,seg:10,quieto:.6,a:'El molde se levanta y la tarta se enfría durante una hora.'},
 'batir-crema':{f:batirCrema,seg:14,quieto:.88,a:'Caen al bol queso de untar, azúcar blanco y ralladura de naranja, y se baten con batidora eléctrica hasta formar una crema.'},
 cortar:{f:cortar,seg:8,quieto:.89,a:'Un cuchillo de sierra corta la tarta por la mitad en horizontal.'},
 montar:{f:montar,seg:12,quieto:.98,a:'Se extiende crema, se pone la segunda capa, se cubre con más crema y caen 12 medias nueces.'},
 servir:{f:servir(porcion),seg:8,quieto:.97,a:'En una bandeja ovalada de madera clara se ponen un mantel de papel de periódico, una porción de carrot cake con una nuez, una servilleta y un tenedor.'}
};
