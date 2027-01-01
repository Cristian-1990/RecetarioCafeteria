// Lo que comparten las bebidas con hielo en vaso alto (los ice y el espresso tonic): el vaso, los hielos, la leche y la pajita.
import { lin, tramo, mez } from './comun.js';
import { D, o as trazo } from './tostada-pintada.js';
import { raya, escena, letrero, lista, vasoXL, verter, tubo, cubo, MEDIDOR, marcasVasito } from './bebida-pintada.js';
import { CAFE } from './granizado.js';

export const LINEA=203;                                                // cuatro quintos del vaso
// Cuatro hielos grandes, uno encima de otro: entre los cuatro llegan al ras del borde
const PILA=[[-14,404,-5],[14,331,6],[-19,257,-6],[17,184,5]], GRANDE=1.34;
// Vaso con cuatro hielos: se mecen un poco cuando hay leche. mat = capa de arriba (0 a 1), con los colores de tono
// base: color de lo que llena el vaso. dentro: algo detrás de los hielos, como una rodaja o burbujas (recibe el nivel)
export function vaso(cx,s,{hielos=4,nivel=null,mat=0,extra='',tono,base='#FFFDF7',dentro=()=>''}={}){
  const h=PILA.map(([dx,y,r],i)=>{const u=Math.min(1,Math.max(0,hielos-i));if(u<=0)return '';
    return cubo(cx+dx,u<1?mez(-40,y,u*u):y,u<1?r+(1-u)*90:r+(nivel!=null&&y>nivel?Math.sin(s*1.6+i*2)*2:0),GRANDE,nivel!=null&&y>nivel+20?.5:.95)}).join('');
  const d=mez(0,150,mat);
  const gm=tono&&'gm'+tono.medio.join('-'),capa=mat>0?`<defs><linearGradient id="${gm}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(${tono.arriba})"/><stop offset=".45" stop-color="rgb(${tono.medio})"/><stop offset="1" stop-color="rgb(${tono.medio})" stop-opacity="0"/></linearGradient></defs><rect x="${cx-90}" y="${nivel}" width="180" height="${d}" fill="url(#${gm})"/><rect x="${cx-90}" y="${nivel}" width="180" height="${mat*11}" fill="rgb(${tono.espuma})"/>
   ${[-44,-14,20,48].map((x,i)=>`<path d="M${cx+x} ${nivel+d*.35} q${Math.sin(s+i)*16} ${d*.3} ${Math.sin(s*.8+i*2)*12} ${d*(.45+i%2*.25)}" fill="none" stroke="rgb(${tono.medio})" stroke-width="${13-i%2*4}" stroke-linecap="round" opacity=".55"/>`).join('')}`:'';
  return vasoXL(cx,nivel,base,capa+dentro(nivel)+h+extra,'v1');
}

// n hielos (0 a 4) cayendo de uno en uno en el vaso
export function caen(cx,s,n,o={}){
  const hechos=Math.floor(n+.001);
  return `${n>0&&hechos<4&&n-hechos<.8?cubo(cx+PILA[hechos][0],mez(-60,PILA[hechos][1],((n-hechos)/.8)**2),PILA[hechos][2]+(1-(n-hechos)/.8)*90,GRANDE):''}${vaso(cx,s,{...o,hielos:Math.floor(n+.201)})}`;
}

// Trozos de escena, todos con el vaso en el mismo sitio (cx=310) para poder encadenarlos sin cortes
// Llena el vaso hasta la marca con leche o con lo que diga que.base. que.envase: [forma, pico, medio] de lo que se vierte
const JARRITA=['M-58 -52 H46 L54 56 H-54Z',[-58,-52],22];
export function leche(t,s,que={}){
  const {base='#FFFDF7',envase:[forma,pico,medio]=JARRITA}=que,cx=310,ang=tramo(t,.06,.2)*40+lin(t,.2,.72)*50-tramo(t,.78,.88)*90,k=lin(t,.2,.74),niv=k>0?mez(444,LINEA,k):null,o=tramo(t,0,.06)*(1-tramo(t,.8,.88));
  const [,j]=verter(forma,pico,1,cx,82,t<.76?ang:99,base,base,(niv??440)+8,medio,'j1',20);
  return `${vaso(cx,s,{...que,nivel:niv})}<path d="M${cx-104} ${LINEA} H${cx+92}" ${trazo(D,5)} stroke-dasharray="13 10"/><path d="M${cx-106} ${LINEA} l-24 -13 v26Z" fill="${D}"/>${letrero(cx-184,LINEA,'4/5')}
  ${o>0&&t<.88?`<g opacity="${o}">${j}</g>`:''}`;
}
export function pajita(t,s,tono,que={}){
  const cx=310,b=tramo(t,.12,.4),niv=LINEA-17,dy=mez(-330,0,b),P=`M${cx+38} ${64+dy} L${cx-26} ${432+dy}`;
  return `<clipPath id="fuera"><rect x="0" y="-400" width="800" height="${niv+400}"/></clipPath><g clip-path="url(#fuera)">${tubo(P)}</g>
  ${vaso(cx,s,{...que,nivel:niv,mat:1,tono,extra:b>.4?raya(P,D,20,.3):''})}
  ${[[-52,262],[-46,330],[54,300],[47,372],[-40,392]].map(([x,y],i)=>{const v=lin(t,.45+i*.05,.6+i*.05);return v>0?`<path transform="translate(${cx+x} ${y+Math.max(0,t-.6)*30}) scale(${v})" d="M0 -9 C6 -1 8 3 8 7 A8 8 0 0 1 -8 7 C-8 3 -6 -1 0 -9Z" fill="#F4FCFF" stroke="#5FA6C6" stroke-width="2"/>`:''}).join('')}`;
}
// Doble espresso con el vasito medidor: se queda arriba y se va fundiendo con lo de abajo
export const TONO_CAFE={arriba:CAFE,medio:[188,142,98],espuma:[228,194,150]};
export function espresso(t,s,tono=TONO_CAFE,que={}){
  const cx=310,k=lin(t,.2,.7),o=tramo(t,0,.06)*(1-tramo(t,.74,.82)),giro=t<.7?tramo(t,.06,.2)*30+k*60:99,niv=LINEA-k*17;
  const [,j,X]=verter(MEDIDOR,[-32,-40],1.3,cx,72,giro,`rgb(${CAFE})`,`rgb(${CAFE})`,niv+12,37,'j2',13);
  return `${vaso(cx,s,{...que,nivel:niv,mat:k,tono})}${o>0?`<g opacity="${o}">${j}<g transform="translate(${X} 72) scale(.867) translate(${-X} -72)">${marcasVasito(X,72,giro)}</g></g>`:''}`;
}
// Todo en el vaso: hielos, leche, lo que se echa encima (clave y nombre, con la función echar) y pajita
export function montar(v,s,IC,clave,nombre,echar,tono,que={},leches=['leche','Leche']){
  const t=Math.min(1,v*1.13);                                   // el final se queda un momento a la vista
  const dibujo=t<.24?caen(310,s,lin(t,.02,.21)*4,que):t<.5?leche((t-.24)/.26*.875,s,que):t<.77?echar((t-.5)/.27*.835,s,tono,que):pajita((t-.77)/.23,s,tono,que);
  return escena(dibujo,lista(t,IC,[['hielo','4 hielos'],[...leches,.24],[clave,nombre,.5],['pajita','Pajita',.77]]),lin(t,.91,.95));
}
