import { lin, tramo, mez, color, rep, K, st, pieza, txt, vapor, sello } from './comun.js';
import { mesa } from './tostada.js';
import { PIEZAS, bolGrande, horno, reloj } from './reposteria.js';
import { TARTA, batir, conPausa } from './bizcocho.js';
import { SERVICIO, servirEn } from './bandeja.js';
import { MICRO, micro } from './microondas.js';

const cuencoCon=(monton,adorno='')=>`${monton}<path d="M-50 0 H50 C48 34 26 46 0 46 C-26 46 -48 34 -50 0Z" fill="#fff" ${st}/>${adorno}`;
const azar=i=>{const v=Math.sin(i*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const FRIGO=`<path d="M96 40 H424 Q440 40 440 56 V446 H80 V56 Q80 40 96 40Z" fill="#D5DADD" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><rect x="108" y="68" width="304" height="352" rx="10" fill="#E3F1F7" stroke="${K}" stroke-width="7"/><path d="M112 190 H408 M112 366 H408" stroke="${K}" stroke-width="7"/><path d="M118 180 H402 M118 356 H402" stroke="#A9CBDA" stroke-width="6"/><rect x="214" y="80" width="92" height="12" rx="6" fill="#fff" stroke="#A9CBDA" stroke-width="3"/>`;

const SECO=[255,248,232], HUMEDA=[250,232,192], MASA=[248,226,172], DORADA=[214,146,70], CREMA='#FFFDF4';
const rgb=c=>`rgb(${c})`, POMADA='#FFE08A', CANELA='#8A4B1F', PANELA='#B9793A', MANZANA='#FBF0B8';

/* ================= Dibujos sueltos (caja de 120 x 120) ================= */
const saco=(letra,col)=>`<path d="M-36 -40 L-30 -54 H30 L36 -40 L38 54 H-38Z" fill="#FFF8EC" ${st}/><path d="M-36 -40 H36" ${st}/><rect x="-28" y="-20" width="56" height="54" rx="8" fill="${col}" ${st}/><text y="20" font-size="${letra.length>1?20:34}" text-anchor="middle" fill="#fff">${letra}</text>`;
const botella=(col,tapa,dibujo)=>`<path d="M-9 -50 H9 V-32 Q28 -24 28 -4 V46 Q28 54 20 54 H-20 Q-28 54 -28 46 V-4 Q-28 -24 -9 -32Z" fill="${col}" ${st}/><rect x="-13" y="-60" width="26" height="14" rx="4" fill="${tapa}" ${st}/><rect x="-28" y="-6" width="56" height="42" fill="#FFF3D9" ${st}/>${dibujo}`;
const MONTON='M-44 2 Q-30 -26 -10 -28 Q2 -36 14 -28 Q32 -22 44 2Z';
const manzana=`<path d="M0 -26 C-20 -44 -52 -30 -48 6 C-46 36 -24 56 0 46 C24 56 46 36 48 6 C52 -30 20 -44 0 -26Z" fill="#D8392B" ${st}/><path d="M0 -26 Q-2 -44 8 -56" fill="none" ${st} stroke-width="6"/><path d="M6 -40 Q22 -58 40 -46 Q28 -32 6 -40Z" fill="#5E9438" ${st}/><path d="M-32 -4 Q-34 -18 -22 -22" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>`;
const bloque=`<path d="M-44 -14 L-24 -34 H44 L24 -14Z" fill="#EFE0C4" ${st}/><path d="M24 -14 L44 -34 V10 L24 30Z" fill="#C9B48C" ${st}/><path d="M-44 -14 H24 V30 H-44Z" fill="#E0CDA6" ${st}/><path d="M-30 4 h8 M-10 16 h8 M6 0 h8" stroke="#A58E62" stroke-width="4" stroke-linecap="round"/>`;
const rodillo=(l=60,g=17)=>`<path d="M${-l} 0 H${l}" stroke="${K}" stroke-width="${g*.95}" stroke-linecap="round"/><path d="M${-l} 0 H${l}" stroke="#8A5A2B" stroke-width="${g*.5}" stroke-linecap="round"/><rect x="${-l*.72}" y="${-g}" width="${l*1.44}" height="${g*2}" rx="${g*.45}" fill="#DDA862" stroke="${K}" stroke-width="${Math.max(4,g*.2)}"/><path d="M${-l*.6} ${-g*.4} H${l*.6}" stroke="#F3CF97" stroke-width="${g*.22}" stroke-linecap="round"/>`;
const espiral=(R,v=2.6)=>{const n=46;return 'M'+[...Array(n+1)].map((_,i)=>{const a=i/n*v*2*Math.PI,r=R*(.06+.86*i/n);return `${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`}).join(' L')};
// Rollo visto desde arriba. h: lo hecho que está; b: brillo del huevo
export const rollo=(x,y,R,h=0,b=0,e=1)=>`<g transform="translate(${x} ${y}) scale(${e})"><circle r="${R}" fill="${color(MASA,DORADA,h)}" stroke="${K}" stroke-width="${Math.max(3.5,R*.05)}"/><path d="${espiral(R)}" fill="none" stroke="${color([150,92,46],[112,56,22],h)}" stroke-width="${R*.15}" stroke-linecap="round" stroke-linejoin="round"/>${b>0?`<path d="M${-R*.66} ${-R*.3} A${R*.74} ${R*.74} 0 0 1 ${-R*.1} ${-R*.73}" fill="none" stroke="#fff" stroke-width="${R*.1}" stroke-linecap="round" opacity="${.85*b}"/>`:''}</g>`;
const IC={
 trigo:TARTA.harina,
 fuerza:saco('F','#B5482A'),
 azucar:TARTA.azucar,
 sal:TARTA.sal,
 leche:`<path d="M-30 -30 L-18 -54 H18 L30 -30 V54 H-30Z" fill="#fff" ${st}/><path d="M-30 -30 H30" ${st}/><path d="M-30 4 Q-15 -8 0 4 T30 4 V54 H-30Z" fill="#7FB2DC" ${st}/>`,
 vainilla:TARTA.vainilla,
 levadura:`<g transform="translate(-6 -16) scale(.86)">${bloque}</g><g transform="translate(8 24) scale(.86)">${bloque}</g>`,
 pomada:cuencoCon(`<path d="M-44 2 Q-40 -18 -20 -20 Q-22 -38 0 -40 Q22 -38 18 -20 Q40 -18 44 2Z" fill="${POMADA}" ${st}/><path d="M-20 -20 Q0 -10 18 -20" fill="none" stroke="#D9A93A" stroke-width="4" stroke-linecap="round"/>`),
 huevos:`<g transform="translate(-22 4)"><path d="M0 -40 C22 -40 32 -8 32 8 C32 28 18 40 0 40 C-18 40 -32 28 -32 8 C-32 -8 -22 -40 0 -40Z" fill="#E9B98A" ${st}/></g><g transform="translate(26 8)"><path d="M0 -40 C22 -40 32 -8 32 8 C32 28 18 40 0 40 C-18 40 -32 28 -32 8 C-32 -8 -22 -40 0 -40Z" fill="#F3CBA2" ${st}/></g>`,
 huevo:`<path d="M0 -52 C28 -52 42 -10 42 10 C42 36 24 52 0 52 C-24 52 -42 36 -42 10 C-42 -10 -28 -52 0 -52Z" fill="#E9B98A" ${st}/><path d="M-22 6 Q-22 -18 -8 -32" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`,
 aceite:TARTA.aceite,
 chai:botella('#B8702E','#6b4420',`<path d="M0 -2 L5 9 L17 9 L8 17 L11 29 L0 22 L-11 29 L-8 17 L-17 9 L-5 9Z" fill="${CANELA}"/>`),
 panela:cuencoCon(`<path d="${MONTON}" fill="${PANELA}" ${st}/><path d="M-24 -10h.1M-10 -18h.1M4 -8h.1M16 -20h.1M26 -8h.1" stroke="#E3B277" stroke-width="5" stroke-linecap="round"/>`),
 canela:`<g transform="rotate(-28)">${[-20,2,24].map(y=>`<path d="M-50 ${y-10} H46 V${y+10} H-50Z" fill="#A65A2A" ${st}/><path d="M46 ${y-10} q10 10 0 20 q-10 -10 0 -20" fill="#7a3d18" ${st}/>`).join('')}</g>`,
 manzanas:`<g transform="translate(-20 -8) scale(.72)">${manzana}</g><g transform="translate(24 16) scale(.72)">${manzana}</g>`,
 queso:TARTA.queso,
 galleta:botella('#D9A25A','#6b4420',`<circle cy="15" r="15" fill="#C98B49" stroke="${K}" stroke-width="3"/><path d="M-6 11h.1M5 9h.1M0 20h.1M8 19h.1" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/>`),
 bol:PIEZAS.bol,
 jarra:`<path d="M-34 -44 L-44 -50 M-34 -44 H30 L24 50 H-28Z" fill="#fff" ${st}/><path d="M-31 -8 H27.500 L24 50 H-28Z" fill="#FFF6E2" ${st}/><path d="M29 -28 Q56 -26 52 4 Q48 26 26 26" fill="none" ${st} stroke-width="7"/>`,
 espatula:TARTA.espatula,
 rodillo:`<g transform="rotate(-35)">${rodillo(58,15)}</g>`,
 micro:MICRO,
 film:`<g transform="rotate(-12)"><rect x="-52" y="-22" width="104" height="34" rx="6" fill="#4A8CB5" ${st}/><path d="M-46 12 H46 V46 L36 40 L24 47 L12 40 L0 47 L-12 40 L-24 47 L-36 40 L-46 46Z" fill="#DDF0F8" fill-opacity=".85" ${st}/><text y="3" font-size="21" text-anchor="middle" fill="#fff">film</text></g>`,
 rallador:PIEZAS.rallador,
 papel:`<path d="M-44 -46 H34 L46 -34 V48 H-44Z" fill="#fff" ${st}/><path d="M34 -46 V-34 H46" fill="#E4DED3" ${st}/><path d="M-28 -18 H28 M-28 4 H28 M-28 26 H28" stroke="#C9C2B4" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>`,
 brocha:`<g transform="rotate(35)"><path d="M0 -58 V2" ${st} stroke-width="17"/><path d="M0 -56 V0" stroke="#4A4A4A" stroke-width="8" stroke-linecap="round"/><rect x="-22" y="0" width="44" height="17" rx="4" fill="#C9CED2" ${st}/><path d="M-20 17 H20 L23 52 H15 L13 36 L10 54 H2 L0 36 L-3 54 H-11 L-13 36 L-15 52 H-23Z" fill="#D8392B" ${st}/></g>`,
 colador:TARTA.colador,
 cuchillo:TARTA.cuchillo,
 bandejaHorno:`<rect x="-54" y="-38" width="108" height="76" rx="10" fill="#C2C8CC" ${st}/><rect x="-42" y="-27" width="84" height="54" rx="4" fill="#F4EBD8" ${st}/>${[-21,0,21].map(x=>[-12,12].map(y=>`<circle cx="${x}" cy="${y}" r="8" fill="${rgb(DORADA)}" stroke="${K}" stroke-width="2.5"/>`).join('')).join('')}`,
 batidora:TARTA.batidora,
 manga:`<g transform="rotate(20)"><path d="M0 56 L-9 34 L-34 -34 Q0 -50 34 -34 L9 34Z" fill="#FFF8E8" ${st}/><path d="M-26 -39 Q0 -60 26 -39 L18 -58 H-18Z" fill="#DDF0F8" ${st}/><path d="M-9 34 H9 L0 56Z" fill="#C9CED2" ${st}/></g>`,
 bascula:PIEZAS.bascula,
 bandeja:SERVICIO.bandeja,
 mantel:SERVICIO.mantel,
 servilleta:SERVICIO.servilleta,
 tenedor:SERVICIO.tenedor,
 cuchilloMesa:SERVICIO.cuchillo
};
const ic=pieza(IC);
const cartel=(q,n,o,y=104)=>o<=0?'':txt(478,y,q,q.length>8?44:56,'start',K,o)+txt(478,y+44,n,34,'start',K,o);

/* ================= Día 1: la masa ================= */
// Echar cosas en el bol y, con pala=1, mezclar con la espátula
const echar=(cosas,final,pala)=>{const f=batir(cosas,{...final,sube:0,sinTic:1});return (t,s)=>{
  const g=pala?tramo(t,.64,.7)*(1-tramo(t,.94,.99)):0;
  return `${g>0?`<g transform="translate(${290+Math.sin(s*6)*76} ${mez(-160,270+Math.cos(s*6)*8,g)}) rotate(${Math.sin(s*6)*-9}) scale(2.7)">${IC.espatula}</g>`:''}${f(lin(t,0,pala?.62:.9)*.57,s)}${sello(610,330,lin(t,.93,.98))}`}};
const seco=echar([{k:'polvo',d:IC.trigo,pc:'#FFF8EC',q:'850 g',n:'harina trigo',alto:44,c:SECO},{k:'polvo',d:IC.fuerza,pc:'#FFF8EC',q:'150 g',n:'harina fuerza',alto:12,c:SECO},{k:'polvo',q:'300 g',n:'azúcar',alto:16,c:SECO},{k:'polvo',d:IC.sal,q:'Sal',n:'un poco',alto:2,c:SECO}],{c:SECO});
const JARRA='M-96 -112 L-74 -96 L-62 112 H62 L76 -100 H-66Z';
const jarra=(x,y,a,e,n,op=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${e})" opacity="${op}"><path d="M74 -66 Q138 -62 128 4 Q120 56 66 50" fill="none" stroke="${K}" stroke-width="24"/><path d="M74 -66 Q138 -62 128 4 Q120 56 66 50" fill="none" stroke="#fff" stroke-width="9"/><path d="${JARRA}" fill="#fff" fill-opacity=".6"/>${n>0?`<clipPath id="ja"><path d="${JARRA}"/></clipPath><rect clip-path="url(#ja)" x="-100" y="${112-n*170}" width="200" height="200" fill="#FFF4DC"/>`:''}<path d="${JARRA}" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/></g>`;
function levadura(t,s){
  if(t<.3){const u=t/.3,l=lin(u,.08,.45),v=lin(u,.6,.88),o=tramo(u,.5,.58)*(1-tramo(u,.9,.97));
    return `${jarra(290,334,0,1,l*.82+v*.06)}${l>0&&l<1?`<path d="M270 40 V${440-l*140}" stroke="${K}" stroke-width="28" stroke-linecap="round"/><path d="M270 36 V${440-l*140}" stroke="#FFF8E8" stroke-width="18" stroke-linecap="round"/>`:''}${l>0&&l<1?`<g transform="translate(330 66) rotate(-105) scale(1.5)">${IC.leche}</g>`:''}
    ${o>0?`<g opacity="${o}">${v>0&&v<1?`<path d="M282 130 V300" stroke="#6b4420" stroke-width="10" stroke-linecap="round"/>`:''}<g transform="translate(364 96) rotate(-112) scale(1.4)">${IC.vainilla}</g></g>`:''}${l>=1&&u<.98?[0,1,2].map(i=>`<path d="M${250+i*36} 210 q${-10+Math.sin(s*2+i)*6} -16 0 -30 t0 -30" fill="none" stroke="#A3956A" stroke-width="7" stroke-linecap="round" opacity=".6"/>`).join(''):''}
    ${cartel('400 ml','leche templada',tramo(u,.02,.08)*(1-tramo(u,.48,.52)))}${cartel('30 ml','vainilla',tramo(u,.53,.58))}`}
  const u=(t-.3)/.7,c=lin(u,.02,.2),v=lin(u,.34,.6),g=tramo(u,.62,.68)*(1-tramo(u,.93,.98)),m=lin(u,.66,.92),nivel=mez(366,346,v),an=tramo(u,.26,.36)*62*(1-tramo(u,.6,.66)),oj=tramo(u,.24,.28)*(1-tramo(u,.62,.67));
  const b=[[232,0],[330,.35]].map(([x,d])=>{const q=lin(c,d,d+.6);return q<=0?'':`<g transform="translate(${x} ${mez(60,362,q*q)}) scale(1.15)" opacity="${1-tramo(v,.35,1)}">${bloque}</g>`}).join('');
  return `${g>0?`<g transform="translate(${290+Math.sin(s*6)*76} ${mez(-160,262,g)}) rotate(${Math.sin(s*6)*-9}) scale(2.7)">${IC.espatula}</g>`:''}${bolGrande(290,nivel,color(SECO,HUMEDA,Math.max(v*.6,m)),v>0?rep(16,i=>`<circle cx="${190+azar(i)*200}" cy="${nivel+14+azar(i+30)*60}" r="${4+azar(i+9)*7}" fill="#E0CDA6" opacity="${lin(v,.3,1)*(1-m)}"/>`):'','b1')}${c<1||v<1?b:''}
  ${oj>0?`${v>0&&v<1?`<path d="M300 150 V${nivel+6}" stroke="${K}" stroke-width="26"/><path d="M300 140 V${nivel+8}" stroke="#FFF8E8" stroke-width="17"/>`:''}${jarra(388,112,-an,.72,.86-v*.7,oj)}`:''}
  ${cartel('2 bloques','levadura fresca',tramo(u,.02,.06)*(1-tramo(u,.22,.26)))}${v>=1?cartel('Mezclar','sin grumos',tramo(u,.68,.72)):''}${sello(610,330,lin(u,.94,.985))}`;
}
const mantequilla=echar([{k:'chorro',d:IC.pomada,col:POMADA,gr:40,q:'300 g',n:'en pomada',alto:26,c:[252,230,170]},{k:'huevo',num:2,q:'2',n:'huevos',alto:12,c:MASA}],{base:{n:346,c:HUMEDA},c:MASA},1);

// Mesa metálica vista desde arriba, con harina
const METAL=`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#D3DADE"/><path d="M-600 70 H1400 M-600 210 H1400 M-600 350 H1400 M-600 490 H1400" stroke="#C3CCD1" stroke-width="5"/>`;
const harinaMesa=(n,x=290,y=262,w=470,h=400)=>rep(n,i=>{const a=azar(i)*6.283,r=Math.sqrt(azar(i+400));return `<circle cx="${x+Math.cos(a)*r*w/2}" cy="${y+Math.sin(a)*r*h/2}" r="${3+azar(i+800)*5}" fill="#fff"/>`});
// Mano abierta, con los dedos hacia arriba y el brazo desde abajo
const DEDOS='M-27 0 L-33 -58 M-9 -4 L-11 -76 M10 -4 L12 -74 M28 0 L34 -54 M30 34 L62 4';
const mano=(x,y,r=0,e=1,o=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})" opacity="${o}"><path d="M0 40 V420" stroke="${K}" stroke-width="68"/><path d="M-36 -6 H36 V46 Q36 66 14 66 H-14 Q-36 66 -36 46Z" fill="${K}" stroke="${K}" stroke-width="12" stroke-linejoin="round"/><path d="${DEDOS}" stroke="${K}" stroke-width="29" stroke-linecap="round"/><path d="M0 40 V420" stroke="#F0BE94" stroke-width="54"/><path d="M-36 -6 H36 V46 Q36 66 14 66 H-14 Q-36 66 -36 46Z" fill="#F0BE94"/><path d="${DEDOS}" stroke="#F0BE94" stroke-width="17" stroke-linecap="round"/><path d="M0 128 V420" stroke="${K}" stroke-width="84"/><path d="M0 134 V420" stroke="#fff" stroke-width="70"/></g>`;
const blob=(x,y,rx,ry,f,col)=>{const n=12,p=rep2(n,i=>{const a=i/n*6.283,q=1+.05*Math.sin(i*2.4+f)+.03*Math.sin(i*4.1-f*1.7);return [x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q]}),m=(a,b)=>`${((a[0]+b[0])/2).toFixed(1)} ${((a[1]+b[1])/2).toFixed(1)}`;
  return `<path d="M${m(p[n-1],p[0])} ${p.map((q,i)=>`Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${m(q,p[(i+1)%n])}`).join(' ')}Z" fill="${col||rgb(MASA)}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`};
const rep2=(n,f)=>[...Array(n)].map((_,i)=>f(i));
const arrugas=(x,y,e,f)=>`<path d="M${x-60*e} ${y-20*e} q${30*e} ${-24*e+f*4} ${62*e} 0 M${x+4*e} ${y+34*e} q${26*e} ${18*e-f*4} ${56*e} ${-4*e} M${x-74*e} ${y+38*e} q${16*e} ${12*e} ${36*e} ${6*e}" fill="none" stroke="#D9BC78" stroke-width="7" stroke-linecap="round"/>`;
function amasar(t,s){
  const h=lin(t,0,.1),c=lin(t,.1,.17),k=lin(t,.18,.58),om=tramo(t,.18,.22)*(1-tramo(t,.57,.61)),r=lin(t,.63,.78),or=tramo(t,.6,.64)*(1-tramo(t,.78,.82)),b=tramo(t,.81,.9),f=k>0&&k<1?s*5:2;
  const p=Math.sin(s*5),rx=k<1?168+p*16:mez(mez(168,206,Math.min(1,r*2)),124,b),ry=k<1?122-p*14:mez(mez(122,98,Math.min(1,r*2)),122,b);
  const lluvia=k>.12&&k<.94?rep(20,i=>{const v=(s*1.1+i*.137)%1;return `<circle cx="${290+Math.cos(i*2.4)*(40+v*130)}" cy="${262+Math.sin(i*2.4)*(30+v*90)}" r="${3+i%3*2}" fill="#fff" opacity="${1-v*.6}"/>`}):'';
  return `${METAL}${harinaMesa(Math.round(h*150+k*50))}${c>0?`<g transform="translate(290 262) scale(${mez(1.5,1,c)}) translate(-290 -262)" opacity="${Math.min(1,c*2)}">${blob(290,262,rx,ry,f)}${arrugas(290,262,1-b*.5,k<1?p:0)}</g>`:''}${lluvia}
  ${om>0?mano(214+p*10,mez(560,312-p*16,om),14,1.02)+mano(366-p*10,mez(560,312+p*16,om),-14,1.02):''}
  ${or>0?`<g transform="translate(290 ${mez(150,372,(1-Math.cos(r*2*Math.PI))/2)})" opacity="${or}">${rodillo(258,30)}</g>`:''}
  ${[['Harina en la mesa','',0,.17],['Amasar','con poca harina',.19,.6],['Rodillo','una vez',.62,.79],['Una bola','y al bol limpio',.82,2]].map(([q,n,i,j])=>{const o=tramo(t,i,i+.03)*(1-tramo(t,j-.02,j));return o<=0?'':n?txt(652,216,q,40,'middle',K,o)+txt(652,256,n,28,'middle',K,o):txt(652,200,'Harina',40,'middle',K,o)+txt(652,240,'en la mesa',28,'middle',K,o)}).join('')}${sello(652,340,lin(t,.93,.98))}`;
}
// Bol con la masa dentro. k: lo que ha subido (0 a 1); f: el film, de 0 a 1
const bolMasa=(k,f,gotas='')=>{const rx=mez(96,142,k),ry=mez(74,176,k);return `${bolGrande(290,null,'',`<ellipse cx="290" cy="${450}" rx="${rx}" ry="${ry}" fill="${rgb(MASA)}" stroke="${K}" stroke-width="7"/><path d="M${290-rx*.5} ${450-ry*.6} Q${290-rx*.3} ${450-ry*.8} ${290-rx*.05} ${450-ry*.82}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>`,'b1')}${gotas}${f>0?`<path d="M92 258 Q190 ${242-k*8} ${mez(92,488,f)} 258" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M92 258 Q190 ${242-k*8} ${mez(92,488,f)} 258" fill="none" stroke="#BFE3F2" stroke-width="8" stroke-linecap="round"/>${f>=1?`<path d="M94 262 L104 300 L120 268 M486 262 L476 300 L460 268" fill="#DDF0F8" fill-opacity=".85" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`:''}`:''}`};
const minibol=(x,y,e)=>`<g transform="translate(${x} ${y}) scale(${e})"><path d="M-40 -24 Q-30 -50 0 -50 Q30 -50 40 -24Z" fill="${rgb(MASA)}" ${st}/>${IC.bol}<path d="M-54 -26 Q0 -34 54 -26" stroke="#9FD3E8" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const copoFrio=(x,y,e=1,o=1)=>o<=0?'':`<g transform="translate(${x} ${y}) scale(${e})" opacity="${o}" stroke="#2F7FA5" stroke-width="11" stroke-linecap="round" fill="none">${[0,60,120].map(g=>`<path transform="rotate(${g})" d="M0 -62 V62 M-16 -50 L0 -34 L16 -50 M-16 50 L0 34 L16 50"/>`).join('')}</g>`;
function reposar(t,s){
  if(t>=.64){const u=(t-.64)/.36,w=lin(u,.16,.78);return `${FRIGO}<g opacity="${tramo(u,0,.12)}">${minibol(260,290,1.75)}</g>${txt(630,96,'En la nevera',36,'middle')}${reloj(630,268,w,Math.round(24*w),'horas')}${sello(738,400,lin(u,.86,.95))}`}
  const a=lin(t,.04,.16),o=tramo(t,.01,.04)*(1-tramo(t,.16,.2)),f=tramo(t,.21,.31),w=lin(t,.36,.6);
  return `${bolMasa(w,f,a>0&&a<1?rep(4,i=>{const v=(a*3+i*.25)%1;return `<path transform="translate(${276+i%2*16} ${mez(130,372,v)})" d="M0 -12 Q10 3 0 9 Q-10 3 0 -12Z" fill="#F0B92B" stroke="${K}" stroke-width="2.5"/>`}):'')}
  ${o>0?`<g opacity="${o}" transform="translate(372 92) rotate(-108) scale(1.5)">${IC.aceite}</g>`:''}${cartel('Aceite','muy poco',o)}${cartel('Film','bien tapada',tramo(t,.2,.23)*(1-tramo(t,.32,.35)))}
  ${w>0?txt(634,96,'Fuera',46,'middle')+txt(634,136,'dobla su volumen',30,'middle')+reloj(640,308,w,w<.5?1:2,w<.5?'hora':'horas'):''}`;
}

/* ================= Día 2: formar, hornear y servir ================= */
function atemperar(t,s){
  const w=lin(t,.3,.84),d=tramo(t,.14,.28);
  return d<1?`<g opacity="${1-d}">${FRIGO}${minibol(260,290,1.75)}${txt(630,240,'Sácala',46,'middle')}${txt(630,284,'de la nevera',34,'middle')}</g>`+(d>0?`<g opacity="${d}">${bolMasa(1,1)}</g>`:''):`${bolMasa(1,1)}${copoFrio(290,150,.9,1-tramo(w,.2,.8))}${txt(634,96,'Atemperar',44,'middle')}${reloj(634,268,w,w<.5?1:2,w<.5?'hora':'horas')}${sello(738,400,lin(t,.9,.96))}`;
}
const hebra=(x,y,r,e=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-13 3 Q0 -7 13 2" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path transform="translate(${x} ${y}) rotate(${r}) scale(${e})" d="M-13 3 Q0 -7 13 2" fill="none" stroke="${MANZANA}" stroke-width="5" stroke-linecap="round"/>`;
function manzanas(t,s){
  if(t<.55){const u=t/.55,k=lin(u,.08,.9),v=k>0&&k<1?Math.sin(s*9)*20:0,seg=k>=.5;
    return `<g transform="translate(290 392) scale(2.1 1.35)"><path d="M-46 8 Q-40 ${mez(8,-40,k)} 0 ${mez(8,-44,k)} Q40 ${mez(8,-40,k)} 46 8Z" fill="${MANZANA}" ${st}/>${IC.bol.replace('fill="#fff"','fill="#fff"')}</g>${rep(Math.round(k*16),i=>hebra(222+azar(i)*136,356-azar(i+20)*34*k,azar(i+40)*180))}
    ${k>0&&k<1?rep(10,i=>{const q=(s*1.3+i*.137)%1;return hebra(270+(i*29)%50,mez(220,340,q),q*200+i*40)}):''}
    <g transform="translate(290 168) rotate(72) scale(1.45)">${IC.rallador}</g>${k<1?`<g transform="translate(${290+v} 78) scale(${mez(1.05,.6,seg?k*2-1:k*2)})">${manzana}</g>`:''}${txt(620,120,'2',62,'middle')}${txt(620,166,'manzanas',38,'middle')}<g transform="translate(620 262) scale(1.3)">${IC.manzanas}</g>`}
  const u=(t-.55)/.45,p=lin(u,.12,.72),b=(1-Math.cos(p*4*Math.PI))/2;
  return `${mesa}<rect x="70" y="70" width="400" height="370" rx="8" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M96 130 H444 M96 200 H444 M96 270 H444 M96 340 H444 M96 400 H444" stroke="#DAD4C8" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"/>
  <ellipse cx="270" cy="256" rx="156" ry="130" fill="#D9EEF6" opacity="${p*.95}"/>${rep(56,i=>{const a=azar(i)*6.283,r=Math.sqrt(azar(i+60));return hebra(270+Math.cos(a)*r*126,256+Math.sin(a)*r*102,azar(i+120)*180,1.15)})}
  ${p>0&&p<1?`<g transform="translate(${mez(330,0,Math.max(b,.0))*.0} ${mez(-300,0,b)})"><rect x="84" y="84" width="372" height="342" rx="8" fill="#fff" stroke="${K}" stroke-width="7"/><ellipse cx="270" cy="256" rx="${130*p}" ry="${106*p}" fill="#CBE7F2"/>${mano(270,300,0,1.25)}</g>`:''}
  ${txt(634,200,'Secar',50,'middle')}${txt(634,244,'con papel',34,'middle')}${sello(634,340,lin(u,.86,.95))}`;
}
// La masa estirada: rectángulo de 500 x 320 centrado en (300, 262)
const placa=(w,h,r,extra='')=>`<rect x="${300-w/2}" y="${262-h/2}" width="${w}" height="${h}" rx="${r}" fill="${rgb(MASA)}" stroke="${K}" stroke-width="8"/>${extra}`;
function estirar(t,s){
  const g=lin(t,.1,.42),b=Math.abs(Math.sin(g*3*Math.PI)),pa=Math.floor(g*3)/3+tramo((g*3)%1,.3,.6)/3,om=tramo(t,.07,.11)*(1-tramo(t,.42,.46)),r=lin(t,.5,.88),or=tramo(t,.47,.51)*(1-tramo(t,.88,.92)),q=tramo(r,0,1),px=[250,350,300][Math.min(2,Math.floor(g*3))];
  return `${METAL}${harinaMesa(150,290,262,500,440)}${placa(mez(mez(230,290,Math.min(1,pa)),500,q),mez(mez(230,250,Math.min(1,pa)),320,q),mez(115,26,q),rep(7,i=>{const z=lin(g,i/7,i/7+.12);return z>=1||q>0?'':`<circle cx="${225+(i*61)%150}" cy="${200+(i*47)%130}" r="${13+z*12}" fill="#FFF3CF" stroke="#D9BC78" stroke-width="4" opacity="${1-z}"/>`}))}
  ${om>0?mano(px,mez(620,mez(330,300,b),om),0,mez(1.28,1.16,b)):''}${or>0?`<g transform="translate(300 ${262-Math.cos(r*6*Math.PI)*mez(70,140,r)})" opacity="${or}">${rodillo(290,30)}</g>`:''}
  ${[['Quita el aire','con la palma',.03,.46],['Rectángulo','no muy fina',.49,2]].map(([a,c,i,j])=>{const o=tramo(t,i,i+.03)*(1-tramo(t,j-.03,j));return o<=0?'':txt(678,196,a,j>1?33:29,'middle',K,o)+txt(678,234,c,28,'middle',K,o)}).join('')}${sello(678,330,lin(t,.93,.98))}`;
}
const zigzag=(k,x0,x1,y0,paso,n)=>{const q=k*n,i=Math.min(n-1,Math.floor(q)),u=q-i;return {d:`M${x0} ${y0} `+rep(i+1,j=>`${j?`V${y0+j*paso} `:''}H${j<i?(j%2?x0:x1):(j%2?mez(x1,x0,u):mez(x0,x1,u))} `),x:i%2?mez(x1,x0,u):mez(x0,x1,u),y:y0+i*paso}};
// Relleno sobre la masa: m mantequilla, c panela y canela, z manzana (de 0 a 1)
const relleno=(m,c,z,y1=428)=>`<clipPath id="re"><rect x="66" y="118" width="468" height="288" rx="16"/></clipPath><g clip-path="url(#re)">${m>0?`<path d="${zigzag(m,90,510,150,56,5).d}" fill="none" stroke="#F3CC78" stroke-width="66" stroke-linecap="round" stroke-linejoin="round"/>`:''}${c>0?rep(Math.round(c*420),i=>`<circle cx="${66+(i+azar(i))/420*468}" cy="${118+azar(i+900)*288}" r="${3+azar(i+50)*4}" fill="${i%3?PANELA:CANELA}"/>`):''}${z>0?rep(Math.round(z*70),i=>hebra(82+(i+azar(i))/70*436,136+azar(i+300)*252,azar(i+77)*180,1)):''}</g>`;
function rellenar(t,s){
  const a=lin(t,.03,.13),m=lin(t,.17,.42),c=lin(t,.5,.7),z=lin(t,.77,.9),Z=zigzag(m,90,510,150,56,5),D=zigzag(a,110,490,160,68,4);
  const col=[['pomada','150 g',0],['chai','40 ml',.02],['panela','220 g',.46],['canela','30 g',.47],['manzanas','2',.74]];
  return `${METAL}${harinaMesa(60,300,262,640,460)}${placa(500,320,26)}${m<1?`<g opacity="${1-lin(m,.75,1)}">${rep(5,i=>a*5>i?`<ellipse cx="${130+i*85}" cy="${i%2?320:206}" rx="34" ry="25" fill="${POMADA}" stroke="#D9A93A" stroke-width="5"/>`:'')}${a>.2?`<path d="${zigzag(lin(a,.2,1),110,490,160,68,4).d}" fill="none" stroke="#A65A2A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`:''}</g>`:''}${relleno(m,c,z)}
  ${a>.2&&a<1?`<g transform="translate(${zigzag(lin(a,.2,1),110,490,160,68,4).x+44} ${zigzag(lin(a,.2,1),110,490,160,68,4).y-62}) rotate(-130) scale(1.15)">${IC.chai}</g>`:''}${m>0&&m<1?`<g transform="translate(${Z.x+36} ${Z.y-66}) scale(1.7)">${IC.brocha}</g>`:''}
  ${c>0&&c<1?`${rep(26,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${mez(96,504,c)+((i*37)%90)-45}" cy="${mez(150,330,v)}" r="${3+i%3}" fill="${i%2?PANELA:CANELA}"/>`})}<g transform="translate(${mez(96,504,c)+Math.sin(s*15)*10} 116) scale(1.7)">${IC.colador}</g>`:''}${z>0&&z<1?rep(14,i=>{const v=(s*1.3+i*.137)%1;return hebra(mez(96,504,z)+((i*37)%110)-55,mez(20,300,v),i*50+v*200)}):''}
  ${col.map(([n,q,i],j)=>{const o=mez(.28,1,tramo(t,i,i+.05));return ic(n,628,52+j*82,.64,0,o)+txt(676,65+j*82,q,34,'start',K,o)}).join('')}${sello(684,464,lin(t,.94,.985))}`;
}
function enrollar(t,s){
  const k=lin(t,.05,.42),c=lin(t,.52,.86),N=16,W=mez(500,516,tramo(k,.8,1)),gr=mez(30,92,Math.sqrt(k)),y=mez(422,262,k),ya=tramo(t,.42,.47),corte=Math.min(N-1,Math.floor(c*(N-1)+.001)),u=(c*(N-1))%1,an=W/N;
  const x0=300-W/2-(c>0?corte*1.2:0);
  const tronco=c<=0?`<rect x="${300-W/2}" y="${y-gr/2}" width="${W}" height="${gr}" rx="${gr*.32}" fill="${rgb(MASA)}" stroke="${K}" stroke-width="8"/><path d="M${300-W/2+20} ${y-gr*.18} H${300+W/2-20}" stroke="#FFF3CF" stroke-width="9" stroke-linecap="round"/><path d="M${300-W/2+20} ${y+gr*.28} H${300+W/2-20}" stroke="#D9BC78" stroke-width="6" stroke-linecap="round"/>`
   :rep(N,i=>{const x=x0+i*an+(Math.min(i,corte))*2.4;return i<=corte?`<rect x="${x}" y="216" width="${i<corte?an-3:an*(N-corte)}" height="92" rx="${9}" fill="${rgb(MASA)}" stroke="${K}" stroke-width="5"/><path d="M${x+7} 236 H${x+(i<corte?an-10:an*(N-corte)-10)}" stroke="#FFF3CF" stroke-width="7" stroke-linecap="round"/>`:''});
  const xc=x0+(corte+1)*an+corte*2.4;
  return `${METAL}${harinaMesa(60,300,262,640,460)}${k<1?`<clipPath id="qu"><rect x="0" y="0" width="620" height="${y}"/></clipPath><g clip-path="url(#qu)">${placa(500,320,26)}${relleno(1,1,1)}</g>`:''}${tronco}
  ${k>0&&k<1?mano(190,y+70,4,.95)+mano(410,y+70,-4,.95):''}${c>0&&c<1?`<g transform="translate(${xc} ${mez(150,250,Math.abs(Math.sin(u*Math.PI)))})"><path d="M-9 -150 V70 Q9 60 9 30 V-150Z" fill="#E4E8EA" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M0 -150 V-250" stroke="${K}" stroke-width="28" stroke-linecap="round"/></g>`:''}
  ${txt(682,96,k<1?'Enrollar':'Cortar',42,'middle',K,k<1?1:ya)}${c>.1?`${rollo(682,234,72,0,0,tramo(c,.1,.3))}${txt(682,356,'16 trozos',36,'middle',K,tramo(c,.2,.4))}`:''}${sello(682,430,lin(t,.92,.97))}`;
}
function congelar(t,s){
  const n=lin(t,.03,.3),h=lin(t,.36,.56),f=tramo(t,.62,.74),c=tramo(t,.78,.86),R=39;
  const pos=rep2(16,i=>{const b=i>>3,j=i%8;return [(b?598:202)-126+(j%4)*84,238+(j>>2)*88-0]});
  const hx=mez(60,740,h);
  return `${METAL}${[202,598].map(x=>`<rect x="${x-188}" y="164" width="376" height="236" rx="22" fill="#AEB6BB" stroke="${K}" stroke-width="8"/><rect x="${x-170}" y="182" width="340" height="200" rx="8" fill="#F4EBD8" stroke="${K}" stroke-width="4"/>`).join('')}
  ${pos.map(([x,y],i)=>{const u=lin(n*17,i,i+1.6);return u<=0?'':rollo(x,y,R,0,h>0?lin(hx,x-20,x+20):0,mez(1.7,1,u))}).join('')}
  ${h>0&&h<1?`<g transform="translate(${hx+30} ${282+Math.sin(s*9)*56-70}) scale(1.7)">${IC.brocha}</g>`:''}
  ${f>0?[202,598].map(x=>`<g opacity="${f}"><rect x="${x-194}" y="${mez(-100,158,f)}" width="388" height="248" rx="24" fill="#CBE8F4" fill-opacity=".5" stroke="#6FA9C2" stroke-width="5"/><path d="M${x-160} ${mez(-60,350,f)} L${x-90} ${mez(-60,180,f)} M${x-120} ${mez(-60,370,f)} L${x-60} ${mez(-60,220,f)}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8"/></g>`).join(''):''}
  ${[['2 bandejas con papel de horno',0,.33],['Pintar con huevo',.35,.59],['Tapar con film',.61,.76],['Al congelador',.78,2]].map(([q,i,j])=>txt(400,100,q,42,'middle',K,tramo(t,i,i+.03)*(1-tramo(t,j-.03,j)))).join('')}${copoFrio(400,282,1.05,c)}${sello(720,84,lin(t,.9,.96))}`;
}
const lateral=(x,h,a)=>`<path d="M${x-40} 372 V${352-a} Q${x-38} ${326-a} ${x} ${324-a} Q${x+38} ${326-a} ${x+40} ${352-a} V372Z" fill="${color(MASA,DORADA,h)}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M${x-24} ${342-a} Q${x} ${332-a} ${x+24} ${342-a} M${x-12} ${354-a} Q${x} ${349-a} ${x+12} ${354-a}" fill="none" stroke="${CANELA}" stroke-width="6" stroke-linecap="round"/>`;
const cocer=conPausa((t,s)=>{const k=lin(t,.1,.86),a=mez(0,24,tramo(k,.05,.7));
  return `${horno(60,1,`<path d="M90 390 H430" stroke="${K}" stroke-width="7"/>${[190,330].map(x=>lateral(x,k,a)).join('')}<path d="M92 370 H428 L420 384 H100Z" fill="#AEB6BB" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`,180,230)}${reloj(640,240,k,Math.round(17*k),'min')}${sello(728,372,lin(t,.92,.97))}`});
// Se sacan uno o dos al día: unos minutos fuera y al horno
function descongelar(t){
  const k=lin(t,.22,.8),a=tramo(t,0,.14);
  return `<g opacity="${a}">${[180,400].map(x=>rollo(x,300,92,0,.8)+`<circle cx="${x}" cy="300" r="92" fill="#BFE3F2" opacity="${.62*(1-k)}"/>`).join('')}<path d="M70 402 H510 L494 432 H86Z" fill="#AEB6BB" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>${copoFrio(290,130,.95,1-k)}</g>
  ${rep(6,i=>{const v=lin(k,.2+i*.1,.5+i*.1);return v<=0||v>=1?'':`<path transform="translate(${130+i*66} ${mez(376,428,v)})" d="M0 -10 Q8 2 0 7 Q-8 2 0 -10Z" fill="#7CC3E0" stroke="${K}" stroke-width="2"/>`})}
  ${txt(646,170,'1 o 2',56,'middle')}${txt(646,212,'al día',34,'middle')}${txt(646,306,'Descongelar',34,'middle',K,tramo(t,.16,.24))}${txt(646,346,'unos minutos',30,'middle',K,tramo(t,.16,.24))}`;
}
const hornear=(t,s)=>t<.36?descongelar(t/.36):cocer((t-.36)/.64,s);
const crema=batir([{k:'pieza',i:'queso',q:'150 g',n:'queso de untar',alto:44,c:[255,252,244]},{k:'polvo',q:'90 g',n:'azúcar blanco',alto:16,c:[255,253,246]},{k:'chorro',d:IC.galleta,col:'#C98B49',gr:12,q:'20 ml',n:'saborizante',alto:8,c:[252,240,216]}],{c:[255,248,230],sube:10});

// El rollo. i: de 0 (visto desde arriba, como en la bandeja) a 1 (de lado, como dentro del microondas)
export const rolloEntero=(x,y,e,i)=>{const ry=mez(1,.42,i),alto=mez(14,66,i);return `<g transform="translate(${x} ${y}) scale(${e})"><ellipse cx="${10*(1-i)}" cy="${alto+10*(1-i)}" rx="100" ry="${100*ry}" fill="#4A2A12" opacity=".28"/><path d="M-100 0 V${alto} A100 ${100*ry} 0 0 0 100 ${alto} V0Z" fill="#A8642A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><g transform="scale(1 ${ry})">${rollo(0,0,100,1)}</g></g>`};

// El film que lo envuelve, en (0,0). k: de 0 (envuelto) a 1 (quitado); se va recogiendo de izquierda a derecha
export const film=k=>{
  if(k>=1)return '';
  const q=lin(k,0,.75),va=lin(k,.75,1),x=mez(-128,120,q);
  return `<clipPath id="film-rollo"><rect x="${x}" y="-160" width="320" height="340"/></clipPath>${q<1?`<g clip-path="url(#film-rollo)"><path d="M-122 -6 Q-128 -70 -84 -98 Q-40 -132 14 -122 Q84 -122 108 -70 Q132 -30 120 28 Q116 88 62 114 Q8 138 -50 122 Q-108 104 -118 50Z" fill="#CBE8F4" fill-opacity=".62" stroke="#5F9DB8" stroke-width="5" stroke-linejoin="round"/><path d="M-92 -40 Q-60 -84 -18 -92 M-70 6 Q-40 -46 20 -58 M-52 74 Q10 58 48 6 M20 92 Q70 70 88 16 M44 -84 Q78 -66 86 -36" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".9"/></g>`:''}
  ${k>0?`<g opacity="${1-va}" transform="translate(${x+va*110} ${-va*60}) rotate(${va*30})"><path d="M-10 ${mez(-60,-118,Math.sin(q*3.14))} q22 26 4 52 q-20 26 4 54 q20 28 0 56 l-4 34 q34 -8 32 -46 q14 -30 -4 -58 q16 -34 -4 -62 q0 -26 -28 -30Z" fill="#DDF1F9" stroke="#5F9DB8" stroke-width="5" stroke-linejoin="round"/></g>`:''}`;
};
// Al servir: fuera el film y 30 segundos de microondas
function calentar(t,s){
  const entra=tramo(t,.38,.48),k=lin(t,.5,.84),on=k>0&&k<1?1:0,a=tramo(t,.02,.07),b=tramo(t,.46,.52);
  return `${entra>0?`<g opacity="${entra}">${micro(on,'',Math.ceil(30*(1-k)),s)}</g>`:''}${rolloEntero(mez(270,212,entra),mez(270,324,entra),mez(1.35,.88,entra),entra)}
  ${t<.38?`<g transform="translate(270 270) scale(1.35)">${film(lin(t,.08,.36))}</g>`:''}${vapor(212,268,tramo(t,.86,.92),s)}
  ${txt(646,196,'Quitar',44,'middle',K,mez(.28,1,a))}${txt(646,240,'el film',36,'middle',K,mez(.28,1,a))}${txt(646,330,'30 seg',48,'middle',K,mez(.28,1,b))}${txt(646,372,'al máximo',34,'middle',K,mez(.28,1,b))}${sello(740,84,lin(t,.92,.97))}`;
}
// Rejilla de crema sobre el rollo: dos tandas de líneas cruzadas
export const rejilla=(R,k,g,n=5)=>{const l=[...rep2(n,i=>[45,i]),...rep2(n,i=>[-45,i])],q=k*n*2;return [[K,g+R*.036],[CREMA,g]].map(([c,w])=>l.map(([a,i],j)=>{const u=Math.min(1,q-j);if(u<=0)return '';const y=(i-(n-1)/2)*R*2/n,x=Math.sqrt(Math.max(0,R*R*.88-y*y));return `<path transform="rotate(${a})" d="M${-x} ${y} H${mez(-x,x,u)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`}).join('')).join('')};
export const polvoCanela=(R,k,e=1)=>rep(Math.round(k*70),i=>{const a=azar(i)*6.283,r=Math.sqrt(azar(i+70))*R*.9;return `<circle cx="${(Math.cos(a)*r).toFixed(1)}" cy="${(Math.sin(a)*r).toFixed(1)}" r="${(2+azar(i+140)*3)*e}" fill="${CANELA}"/>`});
function decorar(t,s){
  const k=lin(t,.12,.62),c=lin(t,.72,.94),R=160,n=5,j=Math.min(9,Math.floor(k*10)),u=k*10-j,a=(j<5?45:-45)*Math.PI/180,y=((j%5)-2)*R*.4,x=mez(-1,1,u)*Math.sqrt(R*R*.88-y*y),px=280+x*Math.cos(a)-y*Math.sin(a),py=264+x*Math.sin(a)+y*Math.cos(a);
  return `${mesa}${rollo(280,264,R,1)}<g transform="translate(280 264)">${rejilla(R,k,15)}${polvoCanela(R,c,1.2)}</g>
  ${k>0&&k<1?`<g transform="translate(${px} ${py}) rotate(24)"><path d="M0 0 L-12 -30 L-44 -130 Q0 -156 44 -130 L12 -30Z" fill="#FFF8E8" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-34 -136 Q0 -170 34 -136 L24 -176 H-24Z" fill="#DDF0F8" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`:''}
  ${c>0&&c<1?rep(20,i=>{const v=(s*1.5+i*.137)%1;return `<circle cx="${280+((i*53)%220)-110}" cy="${mez(20,250,v)}" r="${3+i%2}" fill="${CANELA}"/>`}):''}
  ${txt(640,170,'Crema',46,'middle',K,mez(.28,1,tramo(t,.04,.1)))}${txt(640,212,'en rejilla',32,'middle',K,mez(.28,1,tramo(t,.04,.1)))}${txt(640,318,'Canela',46,'middle',K,mez(.28,1,tramo(t,.66,.72)))}${txt(640,360,'un toque',32,'middle',K,mez(.28,1,tramo(t,.66,.72)))}`;
}
// El rollo en la bandeja, visto de lado y un poco desde arriba
const RX=112, AP=.56, ALTO=58;
const enPlato=`<path d="M${-RX} ${-ALTO} V${-6} A${RX} ${RX*AP} 0 0 0 ${RX} ${-6} V${-ALTO}Z" fill="#B8722F" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M${-RX+16} -22 Q-60 30 0 36 M34 34 Q80 24 ${RX-14} -14" fill="none" stroke="${CANELA}" stroke-width="7" stroke-linecap="round"/><g transform="translate(0 ${-ALTO}) scale(1 ${AP})">${rollo(0,0,RX,1)}${rejilla(RX,1,11,4)}${polvoCanela(RX,1)}</g>${[[-74,20],[8,34],[70,18]].map(([x,l])=>{const y=-ALTO+Math.sqrt(1-(x/RX)**2)*RX*AP-4;return `<path d="M${x} ${y} v${l}" stroke="${K}" stroke-width="19" stroke-linecap="round"/><path d="M${x} ${y-3} v${l+3}" stroke="${CREMA}" stroke-width="11.500" stroke-linecap="round"/>`}).join('')}`;
const plato=servirEn(`<g transform="translate(0 -8)">${enPlato}</g>`,1);
const servir=(t,s)=>t<.45?decorar(t/.45,s):plato((t-.45)/.55,s);

/* ================= Lo que usa la app ================= */
export const dibujos=IC;
// seg: duración del bucle. quieto: momento de la imagen fija. a: lo que oye el lector de pantalla
export const pasos={
 seco:{f:seco,seg:8,quieto:.98,a:'Caen en un bol grande 850 gramos de harina de trigo, 150 de harina de fuerza, 300 de azúcar y un poco de sal.'},
 levadura:{f:levadura,seg:13,quieto:.99,a:'En una jarra se juntan 400 mililitros de leche templada y 30 de vainilla. En el bol caen dos bloques de levadura fresca, se echa la leche para deshacerlos y se mezcla con una espátula.'},
 mantequilla:{f:mantequilla,seg:9,quieto:.99,a:'Se añaden 300 gramos de mantequilla en pomada y dos huevos, y se mezcla hasta que todo se integra.'},
 amasar:{f:amasar,seg:14,quieto:.99,a:'En una mesa metálica con harina, dos manos amasan la masa mientras cae más harina poco a poco. Se pasa el rodillo una vez y se recoge en una bola.'},
 reposar:{f:reposar,seg:13,quieto:.99,a:'La masa vuelve al bol limpio con muy poco aceite y se tapa con film. En dos horas dobla su volumen y después pasa 24 horas en la nevera.'},
 atemperar:{f:atemperar,seg:7,quieto:.98,a:'El bol sale de la nevera y espera dos horas fuera.'},
 manzanas:{f:manzanas,seg:9,quieto:.99,a:'Se rallan dos manzanas y se secan con papel.'},
 estirar:{f:estirar,seg:10,quieto:.99,a:'En la mesa con harina, la palma de la mano aplasta la masa para quitarle el aire. Después el rodillo la estira en forma de rectángulo.'},
 rellenar:{f:rellenar,seg:13,quieto:.99,a:'Sobre la masa se extienden con una brocha 150 gramos de mantequilla en pomada y 40 mililitros de saborizante de chai. Se tamizan 220 gramos de panela con 30 de canela y se reparte la manzana rallada.'},
 enrollar:{f:enrollar,seg:11,quieto:.99,a:'La masa se enrolla como un canelón y un cuchillo la corta en 16 trozos.'},
 congelar:{f:congelar,seg:11,quieto:.98,a:'Los 16 rollos se reparten en dos bandejas metálicas con papel de horno, se pintan con huevo, se tapan con film y van al congelador, donde se guardan para irlos usando.'},
 hornear:{f:hornear,seg:11,quieto:.93,a:'Uno o dos rollos salen del congelador y se descongelan unos minutos. Después suben y se doran en el horno a 180 grados durante 17 minutos.'},
 crema:{f:conPausa(crema),seg:9,quieto:.88,a:'Se baten 150 gramos de queso de untar, 90 de azúcar blanco y 20 mililitros de saborizante de galleta.'},
 calentar:{f:calentar,seg:11,quieto:.7,a:'Se quita el film que envuelve un rollo y se calienta 30 segundos en el microondas a máxima potencia.'},
 servir:{f:servir,seg:15,quieto:.985,a:'Sobre el rollo se dibuja una rejilla de crema y cae un toque de canela. Se sirve en la bandeja ovalada de madera con mantel de papel de periódico, servilleta, tenedor y cuchillo.'}
};
