import { lin, tramo, mez, color, rep } from './comun.js';
import { dibujos as A } from './alimentos-pintados.js';
import { D, G, o as trazo } from './tostada-pintada.js';
import { raya, forma, sombra, suelto, escena, lista, letrero, crono, rec, verter, vasoXL, vasoFrio, tubo, CHOCO, CACAO, MEDIDOR, marcasVasito, BOTE_CHOCOLATE, boteEspecia, vasitoMedidor, CUCHARA, VASO_FRIO, PAJITA } from './bebida-pintada.js';
import { HELADO_NATA, trozo } from './helado.js';

const SIROPE=[222,152,48], BATIDO=[250,222,156];
const COPA='M-58 -80 H58 L43 80 H-43Z';
const RESTO=218;                                                // hasta aquí llega el batido: encima va la nata

/* ================= El batidor de hélices ================= */
// Vaso de acero, medio transparente para ver lo que pasa dentro
const acero=(cx,cy,e,ang=0)=>`<g transform="translate(${cx} ${cy}) rotate(${-ang}) scale(${e})"><path d="M-52 -76 H-36 L-28 76 H-40Z M30 -76 H40 L30 76 H24Z" fill="#7E8A91" opacity=".4"/>${raya('M-63 -80H63',D,14)}${raya('M-62 -80H62','#DCE2E5',8)}${raya('M-54 -82H20','#fff',3)}</g>`;
const copa=(cx,cy,e,nivel,col,dentro,id)=>rec(COPA,cx,cy,0,e,nivel,col,dentro,id)+acero(cx,cy,e);
const helice=(x,y,s,on)=>{const a=on?Math.abs(Math.cos(s*23))*30+6:30;const d=`M${x-a} ${y} Q${x-a/2} ${y-13} ${x} ${y} Q${x+a/2} ${y+13} ${x+a} ${y}`;return `${raya(d,D,11)}${raya(d,'#C3CBCF',5)}${on?`<ellipse cx="${x}" cy="${y}" rx="36" ry="9" fill="#fff" opacity=".35"/>`:''}`};
// (x,446) es el centro de la base. baja: cuánto falta para que el vaso esté encajado
function batidor(x,s,on,baja,nivel,col,dentro,id){
  const vib=on?Math.sin(s*50)*1.2:0,X=x+42;
  return `${sombra(x-4,448,132,10)}<path d="M${x-112} 420 L${x-92} 84 Q${x-90} 74 ${x-80} 74 H${x-52} Q${x-42} 74 ${x-42} 84 L${x-46} 420Z" fill="${G('chapa')}" ${trazo(D,5)}/>${raya(`M${x-82} 92 L${x-96} 408`,'#fff',8,.8)}${raya(`M${x-52} 100L${x-56} 408`,'#7E8A91',5,.5)}
  <path d="M${x-50} 92 H${x+4} V150 H${x-48}Z" fill="${G('chapa')}" ${trazo(D,5)}/>
  <path d="M${x-130} 418 H${x+116} V438 H${x-130}Z" fill="${G('chapa')}" ${trazo(D,5)}/>${raya(`M${x-104} 444h16M${x+76} 444h16`,'#1D1A19',10)}
  ${raya(`M${X} 190V352`,D,14)}${raya(`M${X} 190V352`,'#DCE2E5',7)}${raya(`M${X-13} 236H${X+13}`,D,9)}${helice(X,356,s,on)}
  ${raya(`M${x-48} 262H${X-50}`,D,15)}${raya(`M${x-48} 262H${X-50}`,'#A7B0B5',8)}${copa(X,338+baja,.95,nivel,col,dentro,id)}${helice(X,356,s,on).replaceAll('<path','<path opacity=".35"')}
  <g transform="translate(${X+vib} 0)"><path d="M0 40 C46 40 64 72 64 112 C64 160 36 196 0 196 C-36 196 -64 160 -64 112 C-64 72 -46 40 0 40Z" fill="${G('acero')}" ${trazo(D,5)}/><path d="M-64 108 H64 L62 134 H-62Z" fill="#B3352B" ${trazo(D,4)}/>${raya('M-56 116H20','#fff',4,.45)}<path d="M-38 90 Q-34 62 -12 56" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M-32 150 Q-24 172 -10 180" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/></g>`;
}

/* ================= Dibujos sueltos (caja de 128 x 128) ================= */
const IC={
 helado:HELADO_NATA,
 sirope:A.siropeVainilla,
 chocolate:A.siropeChocolate,
 nata:A.nata,
 cacao:A.cacao,
 batidor:suelto(`<g transform="translate(2 -66) scale(.27)">${batidor(0,0,0,0,null,'','','ib').replace(/<ellipse[^>]*>/,'').replace(/stroke-width="([\d.]+)"/g,(m,w)=>`stroke-width="${w*1.7}"`)}</g>`),
 medidor:vasitoMedidor(SIROPE),
 copa:suelto(`${forma('M-38 -48H38L28 54H-28Z',G('acero'),3)}${raya('M-24 -38L-18 42','#fff',7)}${raya('M22 -36L17 42','#7E8A91',5,.5)}${raya('M-43 -48H43',D,11)}${raya('M-42 -48H42','#DCE2E5',5.5)}`),
 vaso:VASO_FRIO,
 pajita:PAJITA,
 cuchara:CUCHARA
};

/* ================= Piezas del vaso ================= */
// Sirope de chocolate que baja en espiral por la pared. k: cuánto se ha pintado
const ZIG=k=>{const n=Math.round(k*90);return n<1?'':rep(n+1,i=>{const q=i/90;return `${i?'L':'M'}${(Math.sin(q*24)*mez(64,50,q)).toFixed(1)} ${(166+q*250).toFixed(1)}`})};
const choco=(cx,k,o=1)=>k<=0?'':`<g transform="translate(${cx} 0)" opacity="${o}"><path d="${ZIG(k)}" fill="none" stroke="${CHOCO}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>${[[-61,184,30],[58,206,38],[-55,250,34],[53,280,30]].map(([x,y,l])=>{const v=lin(k,(y-150)/290,(y-150)/290+.35);return v>0?`<path d="M${x} ${y} v${l*v}" stroke="${CHOCO}" stroke-width="10" stroke-linecap="round"/>`:''}).join('')}</g>`;
const vaso=(cx,{nivel=null,ch=1,extra=''}={})=>vasoXL(cx,nivel,`rgb(${BATIDO})`,choco(cx,ch,nivel==null?1:.85)+extra,'m1'+cx);
// Nata en espiral: tres vueltas y la punta, desde dentro del vaso hasta pasar el borde
// Espray para ponerla, con la boquilla en (0, -60)
const ESPRAY=`${forma('M-5 -60H5L9 -40H-9Z',G('loza'),3)}${forma('M-15 -40H15V-28H-15Z',G('chapa'),3)}${forma('M-24 -14Q-24 -28 0 -28Q24 -28 24 -14V50Q24 56 18 56H-18Q-24 56 -24 50Z',G('acero'),3)}<path d="M-23 0H23V36H-23Z" fill="#C43A28"/><path d="M-13 26Q-15 15 -4 16Q-3 6 3 6Q9 12 6 16Q16 16 13 26Z" fill="#fff"/>${raya('M-15 -14V46','#fff',4,.7)}`;
const VUELTAS=[[64,220,38],[60,186,38],[44,152,34],[24,122,26]];
const nata=(cx,k)=>VUELTAS.map(([w,y,h],i)=>{const v=tramo(k,i*.25,i*.25+.25);return v<=0?'':`<g transform="translate(${cx} ${y}) scale(${v})">${i<3?`<path d="M${-w+8} 0 Q${-w-6} ${-h*.5} ${-w+10} ${-h*.95} Q0 ${-h*1.3} ${w-10} ${-h*.95} Q${w+6} ${-h*.5} ${w-8} 0 Q0 ${h*.3} ${-w+8} 0Z" fill="${G('natas')}" ${trazo(D,3.5)}/>${raya(`M${-w+14} ${-h*.42}Q${-w*.4} ${-h*.05} ${w*.2} ${-h*.12}`,'#D9C49C',4,.8)}${raya(`M${-w+16} ${-h*.72}Q${-w*.6} ${-h*.98} ${-w*.1} ${-h}`,'#fff',5)}`:`<path d="M-24 4 Q-22 -16 6 -34 Q8 -14 24 4 Q0 12 -24 4Z" fill="${G('natas')}" ${trazo(D,3.5)}/>`}</g>`}).join('');
const MOTAS=[...Array(34)].map((_,i)=>{const [w,y,h]=VUELTAS[i%7===6?3:i%3],q=((i*.618)%1-.5)*1.5;return {x:q*w*.92,y:y-h*(.45+.35*((i*.37)%1))}});
const cacao=(cx,k)=>MOTAS.slice(0,Math.round(k*34)).map((m,i)=>`<circle cx="${cx+m.x}" cy="${m.y}" r="${3.4+i%3}" fill="${CACAO}"/>`).join('');

/* ================= Los 5 pasos ================= */
function helado(t,s){
  const cx=505,cae=lin(t,.26,.32),x=mez(395,cx-6,tramo(t,.12,.25)),y=mez(386,180,tramo(t,.04,.14))+cae*cae*196;
  const corte=i=>`<path d="M${50+i*46} 336 L${64+i*46} 322 H${110+i*46} L${96+i*46} 336Z" fill="#fff" ${trazo(D,3)}/><path d="M${50+i*46} 336 H${96+i*46} V446 H${50+i*46}Z" fill="${G('bloque')}" ${trazo(D,3)}/>${raya(`M${59+i*46} 350V410`,'#fff',4)}`;
  const o=tramo(t,.34,.42)*(1-tramo(t,.86,.92)),k=lin(t,.54,.8),ang=tramo(t,.46,.54)*35+lin(t,.54,.8)*61,giro=t<.81?ang:99,Y=150;
  const [,j,X]=verter(MEDIDOR,[-32,-40],1.5,cx,Y,giro,`rgb(${SIROPE})`,`rgb(${SIROPE})`,322,18,'md',12);
  const kb=lin(k,.1,1),bano=kb>0?`<path d="M${cx-29} 330 H${cx+17} V${mez(334,400,Math.min(1,kb*1.6))} q-8 14 -14 0 q-8 -16 -16 2 q-8 10 -16 -6Z" fill="rgb(${SIROPE})"/><rect x="${cx-90}" y="${mez(446,420,kb)}" width="180" height="60" fill="rgb(${SIROPE})" opacity=".6"/>`:'';
  return escena(`<g transform="translate(-34 0)">${sombra(212,448,176)}${sombra(cx,448,66)}${rep(7,corte)}${forma('M372 336L386 322V432L372 446Z','#E6CF9C',3)}${cae>0?'':trozo(x,y)}${cae>0&&cae<1?trozo(x,y):''}${copa(cx,362,1.05,null,'',cae>0?trozo(x,y)+bano:'','h1')}${letrero(212,276,'1 bloque')}${letrero(x+6,y-92,'1/8',1-lin(t,.24,.28))}
  ${o>0?`<g opacity="${o}">${j}${marcasVasito(X,Y,giro)}</g>`:''}</g>`,
  lista(t,IC,[['helado','1/8'],['sirope','20 ml',.36]]),lin(t,.9,.96));
}
function batir(t,s){
  const x=230,enc=tramo(t,.02,.12),on=t>.14&&t<.9,m=tramo(t,.16,.7),k=lin(t,.14,.86),X=x+42,niv=mez(372,318,m);
  // Remolino con vetas de sirope, que se van mezclando hasta quedar todo igual
  const giro=on?s*7:0,vetas=rep(5,i=>{const y=niv+22+i*24,w=46-i*5,d=Math.sin(giro+i*1.3)*9;return y<410?`<path d="M${X-w} ${y+d} Q${X-w/3} ${y+16-d} ${X} ${y} T${X+w} ${y-d}" fill="none" stroke="${i%2?'#fff':`rgb(${SIROPE})`}" stroke-width="${mez(9,5,m)}" stroke-linecap="round" opacity="${i%2?.75:mez(.8,.12,m)}"/>`:''});
  const ola=on?`<path d="M${X-52} ${niv+4} Q${X-20} ${niv+22+Math.sin(s*12)*4} ${X} ${niv+24} Q${X+20} ${niv+22-Math.sin(s*12)*4} ${X+52} ${niv+4} V${niv-6} H${X-52}Z" fill="#fff" opacity=".6"/>`:'';
  return escena(batidor(x,s,on,(1-enc)*46,niv,color([252,236,200],BATIDO,m),vetas+ola,'b1'),crono(620,260,k,Math.round(60*k)),lin(t,.89,.95));
}
function llenar(t,s){
  const cx=310,p=lin(t,.06,.4),an=p>0&&p<1,px=cx+Math.sin(p*24)*46,o=tramo(t,.01,.05)*(1-tramo(t,.41,.45)),y=166+p*250;
  const k=lin(t,.56,.86),niv=k>0?mez(444,RESTO,k):null,ov=tramo(t,.45,.5)*(1-tramo(t,.88,.92)),giro=t<.87?25+tramo(t,.49,.56)*10+k*59:99;
  const [,j,X]=verter(COPA,[-58,-80],.95,cx,82,giro,`rgb(${BATIDO})`,`rgb(${BATIDO})`,Math.min(428,(niv??428)+8),40,'v2',26);
  return escena(`${an?raya(`M${px} 116 Q${px} ${mez(130,y,.5)} ${cx+Math.sin(p*24)*mez(64,50,p)} ${y}`,CHOCO,8):''}${vaso(cx,{ch:p,nivel:niv})}
  ${o>0?`<g opacity="${o}" transform="translate(${px+47} 83) rotate(-125) scale(.95)">${BOTE_CHOCOLATE}</g>`:''}
  <path d="M${cx-104} ${RESTO} H${cx+104}" ${trazo(D,5)} stroke-dasharray="13 10" opacity="${tramo(t,.42,.48)}"/>${ov>0?`<g opacity="${ov}">${j}${acero(X,82,.95,giro)}</g>`:''}`,vasoFrio(664,190),lin(t,.92,.97));
}
function ponerNata(t,s){
  const cx=340,k=lin(t,.05,.46),an=k>0&&k<1,i=Math.min(3,Math.floor(k*4)),v=k*4-i,[w]=VUELTAS[i],o=tramo(t,.01,.05)*(1-tramo(t,.47,.51));
  const x=cx+(an?Math.cos(v*Math.PI*2)*w*.45:0),y=[176,140,110,80][i]-(k>=1?6:0);
  const c=lin(t,.58,.86),cayendo=c>0&&c<1,oc=tramo(t,.51,.57)*(1-tramo(t,.87,.91)),mu=cayendo?Math.sin(s*16)*9:0;
  return escena(`${vaso(cx,{nivel:RESTO})}${nata(cx,k)}${an?raya(`M${x} ${y-4}V${y+22}`,D,19)+raya(`M${x} ${y-4}V${y+22}`,'#FFFDF6',13):''}
  ${o>0?`<g opacity="${o}" transform="translate(${x+57} ${y-26}) rotate(-112) scale(1.05)">${ESPRAY}</g>`:''}
  ${cacao(cx,c)}${cayendo?rep(26,p=>{const q=(s*1.4+p*.137)%1;return `<circle cx="${cx+mu*.6+((p*37)%92)-46}" cy="${mez(66,172,q)}" r="${2.4+p%3}" fill="${CACAO}"/>`}):''}
  ${oc>0?`<g opacity="${oc}" transform="translate(${cx+44+mu} 46) rotate(-110) scale(.9)">${boteEspecia(CACAO)}</g>`:''}`,
  lista(t,IC,[['nata','Nata'],['cacao','Cacao',.5]]),lin(t,.92,.97));
}
function servir(t,s){
  const cx=310,a=tramo(t,.08,.32),b=tramo(t,.36,.6);
  const dc=mez(-420,0,b);
  const da=mez(-330,0,a),mango=`M${cx-70} ${26+dc}L${cx-26} ${300+dc}`;
  return escena(`${tubo(`M${cx+66} ${26+da}L${cx+22} ${250+da}`)}${raya(mango,D,14)}${raya(mango,'#DCE2E5',8)}${raya(mango,'#fff',2.5)}<ellipse transform="translate(${cx-22} ${322+dc}) rotate(-9)" rx="17" ry="28" fill="${G('acero')}" ${trazo(D,4)}/><ellipse transform="translate(${cx-70} ${28+dc}) rotate(-9)" rx="9" ry="14" fill="${G('acero')}" ${trazo(D,4)}/>
  ${vaso(cx,{nivel:RESTO})}${nata(cx,1)}${cacao(cx,1)}`,lista(t,IC,[['pajita','Pajita',.08],['cuchara','Larga',.36]]),lin(t,.68,.76));
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
export const fondo='madera';
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 helado:{f:helado,seg:7,quieto:.68,a:'Un octavo del bloque de helado cae en el vaso de acero. Después, un vasito medidor echa 20 mililitros de saborizante de vainilla.'},
 batir:{f:batir,seg:6,quieto:.88,a:'El batidor de hélices mezcla el helado y el saborizante mientras el reloj llega a 60 segundos.'},
 llenar:{f:llenar,seg:7,quieto:.72,a:'Se pinta un vaso frío con sirope de chocolate y después se llena de batido hasta la línea de puntos.'},
 nata:{f:ponerNata,seg:6,quieto:.8,a:'Un espray pone nata en espiral y después cae cacao espolvoreado por encima.'},
 servir:{f:servir,seg:4,quieto:.95,a:'Una pajita y una cuchara larga entran en el batido terminado.'}
};
