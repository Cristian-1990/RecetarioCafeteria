import { lin, tramo, mez, color, rep, K, st, pieza, txt, sello, rec, VASO_XL, verter } from './comun.js';

// El batido sale rosa como ejemplo: el color de verdad depende del sirope
const HELADO=[255,246,224], SIROPE=[226,72,104], BATIDO=[248,190,202], CHOCO='#5A2E18', CACAO='#6E3B1E', ACERO='#D5D8DB';
const COPA='M-58 -80 H58 L43 80 H-43Z';
const RESTO=218;                                                // hasta aquí llega el batido: quedan dos dedos

/* ================= El batidor de hélices ================= */
// Vaso de acero, medio transparente para ver lo que pasa dentro
const acero=(cx,cy,e,ang=0)=>`<g transform="translate(${cx} ${cy}) rotate(${-ang}) scale(${e})"><path d="M-52 -76 H-36 L-28 76 H-40Z M30 -76 H40 L30 76 H24Z" fill="#8E979E" opacity=".35"/><path d="M-63 -80 H63" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M-60 -80 H60" stroke="${ACERO}" stroke-width="5" stroke-linecap="round"/></g>`;
const copa=(cx,cy,e,nivel,col,dentro,id)=>rec(COPA,cx,cy,0,e,nivel,col,dentro,id)+acero(cx,cy,e);
const helice=(x,y,s,on)=>{const a=on?Math.abs(Math.cos(s*23))*30+6:30;return `<path d="M${x-a} ${y} Q${x-a/2} ${y-13} ${x} ${y} Q${x+a/2} ${y+13} ${x+a} ${y}" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/>${on?`<ellipse cx="${x}" cy="${y}" rx="36" ry="9" fill="#fff" opacity=".35"/>`:''}`};
// (x,446) es el centro de la base. baja: cuánto falta para que el vaso esté encajado
function batidor(x,s,on,baja,nivel,col,dentro,id){
  const vib=on?Math.sin(s*50)*1.2:0,X=x+42;
  return `<path d="M${x-112} 420 L${x-92} 84 Q${x-90} 74 ${x-80} 74 H${x-52} Q${x-42} 74 ${x-42} 84 L${x-46} 420Z" fill="#8E979E" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M${x-82} 92 L${x-96} 408" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".65"/>
  <path d="M${x-50} 92 H${x+4} V150 H${x-48}Z" fill="${ACERO}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M${x-130} 418 H${x+116} V438 H${x-130}Z" fill="${ACERO}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M${x-104} 444 h16 M${x+76} 444 h16" stroke="${K}" stroke-width="10" stroke-linecap="round"/>
  <path d="M${X} 190 V352" stroke="${K}" stroke-width="14"/><path d="M${X} 190 V352" stroke="${ACERO}" stroke-width="6"/><path d="M${X-13} 236 H${X+13}" stroke="${K}" stroke-width="9" stroke-linecap="round"/>${helice(X,356,s,on)}
  <path d="M${x-48} 262 H${X-50}" stroke="${K}" stroke-width="15" stroke-linecap="round"/>${copa(X,338+baja,.95,nivel,col,dentro,id)}${helice(X,356,s,on).replace('<path','<path opacity=".35"')}
  <g transform="translate(${X+vib} 0)"><path d="M0 40 C46 40 64 72 64 112 C64 160 36 196 0 196 C-36 196 -64 160 -64 112 C-64 72 -46 40 0 40Z" fill="${ACERO}" stroke="${K}" stroke-width="7"/><path d="M-64 108 H64 L62 134 H-62Z" fill="${K}"/><path d="M-60 115 H60 M-59 127 H59" stroke="#E0BC4F" stroke-width="4"/><path d="M-38 90 Q-34 62 -12 56" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M-32 150 Q-24 172 -10 180" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/></g>`;
}

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const trozo=(x,y,r=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})"><path d="M-23 -50 L-9 -64 H37 L23 -50Z" fill="#fff" ${st}/><path d="M23 -50 L37 -64 V46 L23 60Z" fill="#E9D9B4" ${st}/><path d="M-23 -50 H23 V60 H-23Z" fill="rgb(${HELADO})" ${st}/></g>`;
const IC={
 helado:`<path d="M-54 -14 L-32 -34 H56 L34 -14Z" fill="#fff" ${st}/><path d="M34 -14 L56 -34 V14 L34 36Z" fill="#E9D9B4" ${st}/><path d="M-54 -14 H34 V36 H-54Z" fill="rgb(${HELADO})" ${st}/><path d="M12 -14 V36 M12 -14 L34 -34" ${st} stroke-dasharray="7 7"/>`,
 monin:`<path d="M-7 -56 H7 V-26 Q22 -18 22 0 V48 Q22 56 14 56 H-14 Q-22 56 -22 48 V0 Q-22 -18 -7 -26Z" fill="rgb(${SIROPE})" ${st}/><rect x="-10" y="-63" width="20" height="14" rx="3" fill="${K}"/><rect x="-22" y="4" width="44" height="32" fill="#fff" stroke="${K}" stroke-width="3"/><text y="25" font-size="14" text-anchor="middle" fill="${K}">sirope</text><path d="M-13 -8 Q-12 -16 -5 -20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
 chocolate:`<path d="M-5 -60 H5 L10 -34 H-10Z" fill="#fff" ${st}/><path d="M-16 -34 H16 V-24 H-16Z" fill="${K}" ${st}/><path d="M-22 -24 H22 Q28 -18 28 -8 V46 Q28 56 18 56 H-18 Q-28 56 -28 46 V-8 Q-28 -18 -22 -24Z" fill="${CHOCO}" ${st}/><path d="M0 -2 Q16 18 0 30 Q-16 18 0 -2Z" fill="#fff"/>`,
 nata:`<path d="M-5 -60 H5 L9 -40 H-9Z" fill="#fff" ${st}/><path d="M-15 -40 H15 V-28 H-15Z" fill="#B9B1A8" ${st}/><path d="M-24 -14 Q-24 -28 0 -28 Q24 -28 24 -14 V50 Q24 56 18 56 H-18 Q-24 56 -24 50Z" fill="#7FB2DC" ${st}/><path d="M-24 2 H24 V34 H-24Z" fill="#fff" ${st}/><text y="25" font-size="19" text-anchor="middle" fill="${K}">nata</text>`,
 cacao:`<path d="M-26 -26 H26 L30 52 H-30Z" fill="${CACAO}" ${st}/><path d="M-26 -26 Q-26 -50 0 -50 Q26 -50 26 -26Z" fill="${ACERO}" ${st}/><path d="M-12 -36h.1M0 -41h.1M12 -36h.1M0 -31h.1" ${st} stroke-width="5"/><path d="M-28 4 H28 L29 32 H-29Z" fill="#fff"/><text y="25" font-size="17" text-anchor="middle" fill="${K}">cacao</text>`,
 batidor:`<g transform="translate(2 -66) scale(.27)">${batidor(0,0,0,0,null,'','','ib')}</g>`,
 copa:`<path d="M-36 -48 H36 L27 52 H-27Z" fill="${ACERO}" ${st}/><path d="M-22 -38 L-16 42" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M-42 -48 H42" ${st} stroke-width="9"/>`,
 vaso:`<path d="M-30 -56 H30 L23 56 H-23Z" fill="#E8F4F9" ${st}/><path d="M0 -24 V24 M-21 -12 L21 12 M-21 12 L21 -12" stroke="#3E8FB5" stroke-width="6" stroke-linecap="round"/>`,
 pajita:`<g transform="rotate(18)"><path d="M0 -58 V58" stroke="${K}" stroke-width="17" stroke-linecap="round"/><path d="M-3 -52 V46" stroke="#777" stroke-width="3.5" stroke-linecap="round"/></g>`,
 cuchara:`<g transform="rotate(18)"><path d="M0 -58 V26" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M0 -58 V26" stroke="${ACERO}" stroke-width="5" stroke-linecap="round"/><ellipse cy="40" rx="13" ry="20" fill="${ACERO}" ${st}/></g>`
};
const ic=pieza(IC);

/* ================= Piezas del vaso ================= */
// Sirope de chocolate que baja en espiral por la pared. k: cuánto se ha pintado
const ZIG=k=>{const n=Math.round(k*90);return n<1?'':rep(n+1,i=>{const q=i/90;return `${i?'L':'M'}${(Math.sin(q*24)*mez(64,50,q)).toFixed(1)} ${(166+q*250).toFixed(1)}`})};
const choco=(cx,k,o=1)=>k<=0?'':`<g transform="translate(${cx} 0)" opacity="${o}"><path d="${ZIG(k)}" fill="none" stroke="${CHOCO}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>${[[-61,184,30],[58,206,38],[-55,250,34],[53,280,30]].map(([x,y,l])=>{const v=lin(k,(y-150)/290,(y-150)/290+.35);return v>0?`<path d="M${x} ${y} v${l*v}" stroke="${CHOCO}" stroke-width="10" stroke-linecap="round"/>`:''}).join('')}</g>`;
const vaso=(cx,{nivel=null,ch=1,extra=''}={})=>rec(VASO_XL,cx,294,0,1,nivel,`rgb(${BATIDO})`,choco(cx,ch,nivel==null?1:.8)+extra,'m1')+`<path d="M${cx-58} 172 L${cx-48} 400" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>`;
// Nata en espiral: tres vueltas y la punta, desde dentro del vaso hasta pasar el borde
const VUELTAS=[[64,220,38],[60,186,38],[44,152,34],[24,122,26]];
const nata=(cx,k)=>VUELTAS.map(([w,y,h],i)=>{const v=tramo(k,i*.25,i*.25+.25);return v<=0?'':`<g transform="translate(${cx} ${y}) scale(${v})">${i<3?`<path d="M${-w+8} 0 Q${-w-6} ${-h*.5} ${-w+10} ${-h*.95} Q0 ${-h*1.3} ${w-10} ${-h*.95} Q${w+6} ${-h*.5} ${w-8} 0 Q0 ${h*.3} ${-w+8} 0Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`:`<path d="M-24 4 Q-22 -16 6 -34 Q8 -14 24 4 Q0 12 -24 4Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`}</g>`}).join('');
const MOTAS=[...Array(34)].map((_,i)=>{const [w,y,h]=VUELTAS[i%7===6?3:i%3],q=((i*.618)%1-.5)*1.5;return {x:q*w*.92,y:y-h*(.45+.35*((i*.37)%1))}});
const cacao=(cx,k)=>MOTAS.slice(0,Math.round(k*34)).map((m,i)=>`<circle cx="${cx+m.x}" cy="${m.y}" r="${3.4+i%3}" fill="${CACAO}"/>`).join('');

/* ================= Los 8 pasos ================= */
function helado(t,s){
  const sube=tramo(t,.12,.3),va=tramo(t,.3,.52),cae=lin(t,.54,.66),cx=622,x=mez(395,cx-6,va),y=mez(386,190,sube)+(cae*cae)*mez(0,186,1);
  const corte=i=>`<path d="M${50+i*46} 336 L${64+i*46} 322 H${110+i*46} L${96+i*46} 336Z" fill="#fff" ${st}/><path d="M${50+i*46} 336 H${96+i*46} V446 H${50+i*46}Z" fill="rgb(${HELADO})" ${st}/>`;
  return `${rep(7,corte)}<path d="M372 336 L386 322 V432 L372 446Z" fill="#E9D9B4" ${st}/>${trozo(x,y)}${copa(cx,362,1.05,null,'',cae>0?trozo(x,y):'','h1')}
  ${txt(234,280,'1 bloque',46,'middle')}${txt(x+6,y-84,'1/8',56,'middle',K,1-lin(t,.5,.55))}${sello(cx+92,240,lin(t,.74,.82))}`;
}
function sirope(t,s){
  const cx=290,o=tramo(t,.04,.12)*(1-tramo(t,.74,.82)),k=lin(t,.22,.7),gi=tramo(t,.1,.22)*-112,niv=mez(444,402,k);
  return `${k>0&&k<1?`<path d="M${cx} 134 V300" stroke="rgb(${SIROPE})" stroke-width="13" stroke-linecap="round"/>`:''}${copa(cx,362,1.05,k>0?niv:null,`rgb(${SIROPE})`,`${trozo(cx-6,376)}${k>0?`<path d="M${cx-29} ${330} H${cx+17} V${mez(334,400,Math.min(1,k*2))} q-8 14 -14 0 q-8 -16 -16 2 q-8 10 -16 -6Z" fill="rgb(${SIROPE})"/><rect x="${cx-90}" y="${niv}" width="180" height="60" fill="rgb(${SIROPE})" opacity=".55"/>`:''}${k>0&&k<1?`<path d="M${cx} 250 V332" stroke="rgb(${SIROPE})" stroke-width="13"/>`:''}`,'s1')}
  ${o>0?`<g opacity="${o}" transform="translate(${cx+92} 98) rotate(${gi}) scale(1.6)">${IC.monin.replace(/<rect x="-10"[^>]*>/,'')}</g>`:''}
  ${txt(500,268,'20 ml',66)}${txt(500,318,'sirope Monin',38)}${sello(600,392,lin(t,.84,.92))}`;
}
function batir(t,s){
  const x=230,enc=tramo(t,.04,.16),on=t>.18&&t<.92,m=tramo(t,.2,.82),X=x+42,niv=mez(392,318,m),col=color([238,120,146],BATIDO,m);
  const trozos=(cx,cy,r,n)=>rep(n,i=>{const q=i*2.4+s*(on?5:0),d=r*(.25+.6*((i*.37)%1)),e=(1-m)*(.8+.4*((i*.61)%1));return e<.05?'':`<rect x="-13" y="-13" width="26" height="26" rx="6" transform="translate(${cx+Math.cos(q)*d} ${cy+Math.sin(q)*d*.75}) rotate(${q*57}) scale(${e*r/52})" fill="rgb(${HELADO})" stroke="${K}" stroke-width="3"/>`});
  return `${batidor(x,s,on,(1-enc)*46,niv,col,trozos(X,372,40,6)+(on?`<path d="M${X-52} ${niv+4} Q${X-20} ${niv+22+Math.sin(s*12)*4} ${X} ${niv+24} Q${X+20} ${niv+22-Math.sin(s*12)*4} ${X+52} ${niv+4} V${niv-6} H${X-52}Z" fill="#fff" opacity=".5"/>`:''),'b1')}
  <path d="M${X+66} 300 L500 170 M${X+66} 392 L520 330" stroke="${K}" stroke-width="4" stroke-dasharray="3 13" stroke-linecap="round"/><clipPath id="lu"><circle cx="600" cy="244" r="112"/></clipPath><circle cx="600" cy="244" r="112" fill="${col}"/><g clip-path="url(#lu)">${rep(5,i=>`<path d="M${470} ${160+i*42} q65 ${Math.sin(s*3+i)*26} 130 0 t130 0" fill="none" stroke="#fff" stroke-width="7" opacity="${.2+m*.35}"/>`)}${trozos(600,250,104,9)}</g><circle cx="600" cy="244" r="112" fill="none" stroke="${K}" stroke-width="9"/>${sello(690,346,lin(t,.88,.95))}`;
}
function pintar(t,s){
  const cx=310,k=lin(t,.1,.8),an=k>0&&k<1,px=cx+Math.sin(k*24)*46,o=tramo(t,.02,.08)*(1-tramo(t,.82,.88)),y=166+k*250;
  return `${an?`<path d="M${px} 116 Q${px} ${mez(130,y,.5)} ${cx+Math.sin(k*24)*mez(64,50,k)} ${y}" fill="none" stroke="${CHOCO}" stroke-width="8" stroke-linecap="round"/>`:''}${vaso(cx,{ch:k})}
  ${o>0?`<g opacity="${o}" transform="translate(${px+47} 83) rotate(-125) scale(.95)">${IC.chocolate}</g>`:''}
  <g transform="translate(620 190)" stroke="#3E8FB5" stroke-width="11" stroke-linecap="round" fill="none">${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 -62 V62 M-16 -50 L0 -34 L16 -50 M-16 50 L0 34 L16 50"/>`).join('')}</g>${txt(620,306,'Vaso frío',44,'middle')}${sello(620,378,lin(t,.88,.95))}`;
}
function verterBatido(t,s){
  const cx=400,ang=25+tramo(t,.06,.2)*10+lin(t,.2,.72)*59,k=lin(t,.2,.74),niv=k>0?mez(444,RESTO,k):null,o=tramo(t,0,.06)*(1-tramo(t,.76,.84)),d=tramo(t,.76,.86);
  const giro=t<.75?ang:99,[,j,X]=verter(COPA,[-58,-80],.95,cx,82,giro,`rgb(${BATIDO})`,`rgb(${BATIDO})`,Math.min(428,(niv??428)+8),40,'v2',26);
  const dedo=y=>`<path d="M96 ${y} H262 A17 17 0 0 1 262 ${y+34} H96Z" fill="#F0C9A8" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M250 ${y+8} H264 A9 9 0 0 1 264 ${y+26} H250Z" fill="#FFE9DA" stroke="${K}" stroke-width="3"/>`;
  return `${vaso(cx,{nivel:niv})}<path d="M${cx-104} ${RESTO} H${cx+96}" stroke="${K}" stroke-width="6" stroke-dasharray="13 10"/>
  <g opacity="${mez(.35,1,d)}">${dedo(145)}${dedo(181)}</g>${txt(180,264,'dos dedos',44,'middle')}${o>0?`<g opacity="${o}">${j}${acero(X,82,.95,giro)}</g>`:''}${sello(620,300,lin(t,.88,.95))}`;
}
function ponerNata(t,s){
  const cx=340,k=lin(t,.12,.8),an=k>0&&k<1,i=Math.min(3,Math.floor(k*4)),v=k*4-i,[w]=VUELTAS[i],o=tramo(t,.02,.1)*(1-tramo(t,.82,.89));
  const x=cx+(an?Math.cos(v*Math.PI*2)*w*.45:0),y=[176,140,110,80][i]+(an?0:t<.5?0:-6);
  return `${vaso(cx,{nivel:RESTO})}${nata(cx,k)}${an?`<path d="M${x} ${y-4} V${y+22}" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M${x} ${y-4} V${y+22}" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`:''}
  ${o>0?`<g opacity="${o}" transform="translate(${x+57} ${y-26}) rotate(-112) scale(1.05)">${IC.nata}</g>`:''}${sello(590,300,lin(t,.89,.95))}`;
}
function ponerCacao(t,s){
  const cx=340,k=lin(t,.14,.76),an=k>0&&k<1,o=tramo(t,.02,.1)*(1-tramo(t,.78,.86)),mu=an?Math.sin(s*16)*9:0;
  return `${vaso(cx,{nivel:RESTO})}${nata(cx,1)}${cacao(cx,k)}${an?rep(26,p=>{const v=(s*1.4+p*.137)%1;return `<circle cx="${cx+mu*.6+((p*37)%92)-46}" cy="${mez(66,172,v)}" r="${2.4+p%3}" fill="${CACAO}"/>`}):''}
  ${o>0?`<g opacity="${o}" transform="translate(${cx+44+mu} 46) rotate(-110) scale(.9)">${IC.cacao}</g>`:''}${sello(590,300,lin(t,.86,.93))}`;
}
function servir(t,s){
  const cx=310,a=tramo(t,.08,.32),b=tramo(t,.36,.6);
  const palo=(x1,x2,y2,dy,w,c1,w2,c2)=>`<path d="M${x1} ${26+dy} L${x2} ${y2+dy}" stroke="${c1}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x1} ${26+dy} L${x2} ${y2+dy}" stroke="${c2}" stroke-width="${w2}" stroke-linecap="round"/>`;
  const dc=mez(-420,0,b);
  return `${palo(cx+66,cx+22,250,mez(-330,0,a),20,K,4,'#777')}<g>${palo(cx-70,cx-26,300,dc,15,K,6,ACERO)}<ellipse transform="translate(${cx-22} ${322+dc}) rotate(-9)" rx="17" ry="28" fill="${ACERO}" stroke="${K}" stroke-width="6"/><ellipse transform="translate(${cx-70} ${28+dc}) rotate(-9)" rx="9" ry="14" fill="${ACERO}" stroke="${K}" stroke-width="5"/></g>
  ${vaso(cx,{nivel:RESTO})}${nata(cx,1)}${cacao(cx,1)}
  ${ic('pajita',540,170,1.2,0,mez(.3,1,a))}${txt(594,186,'Pajita',42,'start',K,mez(.3,1,a))}${ic('cuchara',540,300,1.2,0,mez(.3,1,b))}${txt(594,298,'Cuchara',42,'start',K,mez(.3,1,b))}${txt(594,342,'larga',42,'start',K,mez(.3,1,b))}${sello(610,404,lin(t,.68,.76))}`;
}

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 helado:{f:helado,seg:8,quieto:.4,a:'Un bloque de helado está partido en ocho trozos. Uno cae en el vaso de acero del batidor.'},
 sirope:{f:sirope,seg:8,quieto:.5,a:'Una botella echa 20 mililitros de sirope sobre el helado.'},
 batir:{f:batir,seg:10,quieto:.6,a:'El vaso de acero se encaja en el batidor de hélices, que mezcla el helado y el sirope hasta que quedan cremosos.'},
 pintar:{f:pintar,seg:9,quieto:.72,a:'Un bote pinta con sirope de chocolate la pared de un vaso frío.'},
 verter:{f:verterBatido,seg:9,quieto:.96,a:'El batido llena el vaso y quedan dos dedos libres arriba.'},
 nata:{f:ponerNata,seg:9,quieto:.6,a:'Un espray pone nata en espiral encima del batido.'},
 cacao:{f:ponerCacao,seg:8,quieto:.6,a:'Cae cacao espolvoreado sobre la nata.'},
 servir:{f:servir,seg:8,quieto:.95,a:'Una pajita y una cuchara larga entran en el batido terminado.'}
};
