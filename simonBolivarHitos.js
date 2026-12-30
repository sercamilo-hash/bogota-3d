// Hitos de los barrios de Barrios Unidos, Engativá y La Esmeralda que rodean el Simón Bolívar: la iglesia de San Fernando Rey con su
// torre de reloj y su parque, la catedral de San Juan Bautista de La Estrada con el suyo, y la parroquia de Cristo Resucitado. También retira los avisos
// sueltos de los locales antiguos donde ahora hay casas con receta propia (casasSimonBolivar.js).
// Plantas: Catastro y OpenStreetMap; alturas y materiales, mirando la calle y la imagen aérea.
import {tools} from './parquesSalitre.js'
import {celdasCasas} from './casasIndice.js'
import {celdaDe,dentro} from './simonBolivarParque.js'
const {hypot,atan2,ceil,floor,round,min,max,sin,cos,PI,abs}=Math
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),rgb=c=>typeof c==='number'?c:parseInt(c.slice(1),16)
const marco=(o,s)=>{const l=hypot(...s),u=[s[0]/l,s[1]/l],d=[u[1],-u[0]];return {u,d,en:(a,b)=>[o[0]+u[0]*a+d[0]*b,o[1]+u[1]*a+d[1]*b],g:atan2(u[1],u[0])}}
// Marcos: el primer eje va a la derecha de quien mira la fachada y el segundo entra al edificio.
const SF=marco([-2249.8,1841.7],[22,4.3]),LE=marco([-4052.5,1807.2],[-27,-1]),CR=marco([-2388,4830.6],[8.5,-22])
export const iglesias={582401051:'-9_8',2212189822:'-16_8',2215212730:'-9_19'}
export const sustituye=(id,celda)=>iglesias[id]===celda
// Parques de barrio: contorno, pisos [color, polígono, malla], canchas [polígono, tipo] y mobiliario.
const parques=[
 {celda:'-9_8',borde:[[-2287,1864],[-2236,1871],[-2247,1931],[-2296,1923]],pisos:[['#bfa79c',[[-2280,1863],[-2263,1866],[-2262,1886],[-2252,1890],[-2248,1896],[-2250,1899],[-2284,1893],[-2286,1888],[-2276,1884]]],['#bfa79c',[[-2265,1896],[-2261,1897],[-2267,1929],[-2271,1928]]],['#8d6a9a',[[-2276,1869],[-2268,1877],[-2276,1880]]]],
  canchas:[[[[-2282,1894],[-2266.5,1897],[-2271,1924],[-2286,1921]],'#6f7073'],[[[-2260,1897],[-2249,1899],[-2253,1927],[-2265,1925]],'#6b6c72']],toldo:[[-2285.8,1893],[-2291,1929]],juegos:[[-2272,1875],[-2256,1889]],bancas:[[-2262,1870,.1],[-2254,1875,1.3],[-2245,1885,1.7],[-2247,1908,1.7],[-2275,1890,.2],[-2250,1893,.2]]},
 {celda:'-16_7',borde:[[-4074,1738],[-4022,1741],[-4028,1786],[-4076,1781]],pisos:[['#bfa79c',[[-4067.5,1752],[-4044,1753],[-4046,1778],[-4069.5,1777]]],['#d8c08e',[[-4066,1758],[-4059,1754],[-4051,1757],[-4051,1766],[-4060,1769],[-4066,1765]]],['#bfa79c',[[-4046,1777],[-4030,1780],[-4030,1784],[-4047,1782]]]],
  canchas:[[[[-4040,1746],[-4026,1747],[-4030,1772],[-4043,1770]],'#66676a']],juegos:[[-4061,1761],[-4055,1763]],bancas:[[-4066.4,1757,1.5],[-4067.6,1769,1.5],[-4062,1776,.1],[-4050,1774,.1],[-4046,1762,1.6]]}
]
// Torres de apartamentos que salían vestidas de oficina de vidrio (0) y porterías o parqueaderos con la altura de sus torres (1): Parque
// Central Salitre, Parques de San Nicolás, Salitre Living, Normandía, Reserva 67 y otras, según los conjuntos de OpenStreetMap.
const corregidos={'-10_11':{491494368:0},'-11_10':{270032456:0},'-17_7':{2211702411:0},'-17_8':{2211706590:0},'-17_9':{2211710620:0},'-18_11':{2211227338:0},'-18_23':{2211276298:0,2211276299:0},'-19_8':{2210707061:0},'-21_11':{2209711642:0,2209711643:0,2209711649:0,2209711651:0,2209711652:0,2209711655:0},'-21_12':{2209715862:0},'-21_22':{2209756678:1},'-22_16':{2209232443:0,2209232444:0},'-22_19':{2209244727:0,2209244750:0},'-8_12':{2215572993:0,2215572997:0,2215572999:0,2215573000:0,2215573002:1,2215573001:1},'-8_17':{2215593482:0},'-9_12':{2215183874:0,2215183877:0,2215183879:0,2215183880:0,2215183881:0},'-9_17':{2215204353:0}}
const nucleo=id=>/^sb(Doce|Modelo)$/.test(celdasCasas.get(id)?.[1]??'')
export const celdasHitos=[...new Set([...Object.values(iglesias),...parques.flatMap(p=>[p.celda,...p.borde.map(celdaDe)]),...Object.keys(corregidos),'-13_9','-19_17',...[...celdasCasas.keys()].filter(nucleo)])]
const mias=new Set(celdasHitos)
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.simonBolivarHitos)return
 d.simonBolivarHitos=true
 for(const p of d[1]){const c=corregidos[id]?.[p[0]];if(c===0)p[2]=1;else if(c)p[1]=1}
 // Los avisos de los locales del generador común flotaban delante de las casas nuevas.
 if(nucleo(id)&&d[6]?.length)d[6]=d[6].filter(([x,z])=>{let m=[9e9];for(const p of d[1])for(let i=0;i<p[3].length;i++){const [a,b]=p[3][i],[c,e]=p[3][(i+1)%p[3].length],u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m[0])m=[h,p[1]]}return m[0]<4&&m[1]>6})
 for(const q of parques){
  d[3]=d[3].filter(([x,z])=>!q.canchas.some(c=>dentro(c[0],x,z))&&!q.juegos.some(([a,b])=>hypot(a-x,b-z)<4)&&!q.pisos.slice(-1).some(p=>dentro(p[1],x,z)))
  if(q.celda===id)d[2]=d[2].filter(z=>!(z[0]===4&&z[1].every(p=>dentro(q.borde,...p))))
 }
}
/** Lo que choca es lo dibujado, no el contorno de Catastro. */
const CRUZ=[[-2433,4814.5],[-2385.5,4819.6],[-2387.4,4830],[-2391.6,4840.2]]
const huellas={582401051:[[[-11.8,-.5],[11.8,-.5],[11.5,39.6],[-11.5,39.6]].map(q=>SF.en(...q))],2212189822:[[[-14.3,.3],[14.3,.3],[14.3,51],[-14.3,51]].map(q=>LE.en(...q))],2215212730:[CRUZ],
 // Marquesinas de estaciones de servicio de la 68 y de la 26: se dibujan abiertas y tenían una pared invisible en todo el contorno.
 2213578341:[],2210743814:[]}
// Lo que sí hay debajo: surtidores y la tienda. [x, z, ancho, fondo, giro]
const surtidores={'-13_9':[[-3361.3,2159.3,1,4.1,.05],[-3369.3,2158.9,1,4.1,.05],[-3377.3,2158.5,1,4.1,.05],[-3385.3,2158.4,1,3.6,.05]],'-19_17':[[-4921.7,4178,12.4,4.5,.52],[-4912.5,4186.5,6.9,1,1.07],[-4935.7,4173.3,6,1,1.28]]}
export const huellasCentro=predio=>huellas[predio]
export function murosInstitucionales(id,rect){
 for(const q of surtidores[id]??[])rect(...q)
 if(id==='-9_8')rect(...SF.en(0,-.6),8,1.8,SF.g);if(id==='-16_7'||id==='-16_8'){const p=LE.en(11.8,-3.1);if(celdaDe(p)===id)rect(...p,5.2,3.4,LE.g)}
 for(const q of parques)if(q.celda===id){for(const [x,z] of q.juegos)rect(x,z,3.2,3.2,0);for(const [x,z,a] of q.bancas)rect(x,z,1.9,.6,a)
  if(q.toldo){const [a,b]=q.toldo,g=atan2(b[1]-a[1],b[0]-a[0]);for(let i=0;i<=8;i++)rect(...mezcla(a,b,i/8),.2,.2,g)}}
}
export function* dibujar(b,t,n,_d,altura,T){
 const id=t.id;if(!mias.has(id))return
 for(const q of parques)if(q.celda===id)yield* parque(b,altura,T,n,q)
 if(id==='-9_8')yield* sanFernando(piezas(b,altura,T,n,[-2246,1822]))
 if(id==='-16_8')yield* laEstrada(piezas(b,altura,T,n,[-4053,1834]))
 if(id==='-9_19')yield* cristoResucitado(piezas(b,altura,T,n,[-2397,4826]))
}
function piezas(b,altura,T,n,centro){
 const y0=altura(...centro)+.16,P=([x,z],y)=>[x,y0+y-altura(x,z),z],F='ladrilloFoto'
 // Muro de a a c, visto desde el lado derecho de quien camina de c a a; y1 puede cambiar de punta a punta.
 const muro=(a,c,l,h,color,m='solid',h2=h)=>{const w=largo(a,c)/2;b.face(m,[P(a,l),P(a,h),P(c,h2),P(c,l)],rgb(color),[0,l/2,0,h/2,w,h2/2,w,l/2])}
 const orden=p=>p.reduce((s,q,i)=>{const c=p[(i+1)%p.length];return s+q[0]*c[1]-c[0]*q[1]},0)>0?p:[...p].reverse()
 const tapa=(p,y,color,m='solid')=>{for(const f of T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(...q)),[])){const q=f.map(i=>p[i]);if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])>0)q.reverse();b.face(m,q.map(e=>P(e,typeof y==='function'?y(e):y)),rgb(color),q.flatMap(([x,z])=>[x/2%16,z/2%16]))}}
 const prisma=(p,l,h,color,techo=color,m='solid')=>{const q=orden(p);q.forEach((a,i)=>muro(a,q[(i+1)%q.length],l,h,color,m));tapa(q,h,techo)}
 const caja=(M,s0,s1,t0,t1,l,h,color,techo,m)=>prisma([M.en(s0,t0),M.en(s1,t0),M.en(s1,t1),M.en(s0,t1)],l,h,color,techo,m)
 // Pirámide sobre un cuadrado de medio lado r.
 const aguja=(M,s,q,r,l,h,color)=>{const e=[[-r,-r],[r,-r],[r,r],[-r,r]].map(([a,c])=>M.en(s+a,q+c)),o=orden(e),c=M.en(s,q);o.forEach((a,i)=>b.face('solid',[P(a,l),P(c,h),P(o[(i+1)%4],l)],rgb(color)))}
 // Paño sobre una fachada que mira a la calle: s hacia la derecha del que mira, f metros hacia afuera.
 const paño=(M,pts,f,color,m='solid',t0=0)=>b.face(m,pts.map(([s,y])=>P(M.en(s,t0-f),y)),rgb(color),m==='solid'?undefined:pts.flatMap(([s,y])=>[s/2,y/2]))
 const cuadro=(M,s0,s1,l,h,f,color,m,t0)=>paño(M,[[s0,l],[s1,l],[s1,h],[s0,h]],f,color,m,t0)
 // Arco de medio punto: s es el centro, r el radio, l el piso, i el arranque.
 const arco=(M,s,r,l,i,f,color,t0)=>{const k=n===2?8:4;cuadro(M,s-r,s+r,l,i,f,color,'solid',t0);for(let j=0;j<k;j++){const a=j*PI/k,c=(j+1)*PI/k;paño(M,[[s,i],[s+r*cos(a),i+r*sin(a)],[s+r*cos(c),i+r*sin(c)]],f,color,'solid',t0)}}
 return {b,n,T,y0,P,F,muro,tapa,prisma,caja,aguja,paño,cuadro,arco,altura}
}
// San Fernando Rey: torre de ladrillo con contrafuertes de piedra, reloj, tres ojivas altas y aguja; naves con techo de teja.
function* sanFernando(k){
 const {b,n,P,F,muro,caja,aguja,paño,cuadro,arco}=k,M=SF,LAD='#97604a',PIE='#8f8b80',ROJO='#7c2a27',TEJA='#c0603c',AGU='#6d6a66'
 // Naves laterales y crucero, más bajos; la central sobresale con su techo a dos aguas.
 caja(M,-11,11,.6,39.6,-1,8.6,LAD,'#8d8a82',F);yield
 caja(M,-5.6,5.6,1,39.4,8.6,12.4,LAD,TEJA,F)
 for(const s of [-1,1]){const p=[M.en(6.1*s,.8),M.en(6.1*s,39.6),M.en(0,39.6),M.en(0,.8)],h=[12.2,12.2,16.2,16.2],q=p.map((e,i)=>P(e,h[i]));b.face('solid',s>0?q:[...q].reverse(),rgb(TEJA));if(n)b.face('solid',s>0?[...q].reverse():q,rgb('#7d452f'))}
 {const A=M.en(-5.6,39.4),B=M.en(5.6,39.4),C=M.en(0,39.4);b.face(F,[P(A,12.4),P(C,16.1),P(B,12.4)].reverse(),rgb(LAD),[0,0,2.8,1.9,5.6,0]);b.face(F,[P(A,12.4),P(C,16.1),P(B,12.4)],rgb(LAD),[0,0,2.8,1.9,5.6,0])}
 // Crucero.
 for(const s of [-1,1]){const x0=5.6*s,x1=11.2*s,t0=27,t1=35,m=(t0+t1)/2;caja(M,min(x0,x1),max(x0,x1),t0,t1,-1,11,LAD,TEJA,F);const q=[M.en(x1,t0),M.en(x1,t1),M.en(x1,m),M.en(0,m)];for(const o of [[P(q[0],11),P(q[2],14.6),P(q[3],14.6),P(M.en(0,t0),11)],[P(q[1],11),P(q[2],14.6),P(q[3],14.6),P(M.en(0,t1),11)]]){b.face('solid',o,rgb(TEJA));b.face('solid',[...o].reverse(),rgb(TEJA))}
  const g=[P(q[0],11),P(q[2],14.6),P(q[1],11)];b.face('solid',g,rgb(LAD));b.face('solid',[...g].reverse(),rgb(LAD))}
 yield
 // Costados: contrafuertes y ventanas de arco cada cinco metros.
 for(const s of [-1,1])for(let i=0;i<7;i++){const t0=5+i*5;if(t0>25&&t0<37)continue;caja(M,s>0?11:-11.55,s>0?11.55:-11,t0-.45,t0+.45,-1,7.6,PIE,PIE)
  if(n){const e=t0+2.5;if(e>26)continue;const A=M.en(11.04*s,e-.6),B=M.en(11.04*s,e+.6),a=s>0?[B,A]:[A,B];muro(...a,2.8,6.2,'#33414a');const A2=M.en(5.64*s,e-.55),B2=M.en(5.64*s,e+.55);muro(...(s>0?[B2,A2]:[A2,B2]),9.6,11.6,'#33414a')}}
 yield
 // Cuerpos laterales de la fachada: piñón de ladrillo, esquinas de piedra y pináculos.
 for(const s of [-1,1]){
  const a=3.9*s,c=11.2*s,[l,h]=[min(a,c),max(a,c)],m=(l+h)/2;caja(M,l,h,0,1.4,-1,11.4,LAD,PIE,F)
  for(const f of [-.02]){paño(M,[[l+.9,11.4],[h-.9,11.4],[m,15]],f+.02,LAD,F);paño(M,[[h-.9,11.4],[l+.9,11.4],[m,15]],-1.4,LAD,F,0)}
  caja(M,s>0?10.4:-11.8,s>0?11.8:-10.4,-.5,1.8,-1,12.2,PIE,PIE);aguja(M,11.1*s,.6,.75,12.2,16.4,AGU);caja(M,s>0?3.9:-4.9,s>0?4.9:-3.9,-.3,.4,-1,11.8,PIE,PIE)
  aguja(M,m,.7,.4,14.8,17,AGU);cuadro(M,l+1,h-1,0,5.6,.06,PIE)
  if(n){arco(M,m,1.95,0,3.7,.1,PIE);arco(M,m,1.6,0,3.7,.16,ROJO);if(n===2){for(let i=-2;i<=2;i++)for(let j=0;j<4;j++)if(!i||j===2)cuadro(M,m+i*.55-.2,m+i*.55+.2,.7+j*.7,1.15+j*.7,.18,'#b99a4a');cuadro(M,m-.02,m+.02,0,3.7,.18,'#4e1a18')}}
  else cuadro(M,m-1.6,m+1.6,0,5,.1,ROJO)
  yield}
 // Torre.
 caja(M,-3.7,3.7,-1.1,6.2,-1,22,LAD,PIE,F);for(const s of [-1,1])for(const t0 of [-1.4,5.6])caja(M,s>0?3:-4,s>0?4:-3,t0,t0+.9,-1,20.6,PIE,PIE)
 for(const s of [-3.4,3.4])for(const t0 of [-.9,5.9]){caja(M,s-.45,s+.45,t0-.45,t0+.45,20.6,22.8,PIE,PIE);aguja(M,s,t0,.5,22.8,25.4,AGU)}
 cuadro(M,-3,3,0,7.6,1.16,PIE);yield
 if(n){arco(M,0,2.45,0,4.2,1.2,'#8a867a');arco(M,0,2.1,0,4.2,1.25,ROJO)
  if(n===2){for(let i=-2;i<=2;i++)for(let j=0;j<5;j++)if(!i||j===3)cuadro(M,i*.62-.23,i*.62+.23,.6+j*.75,1.1+j*.75,1.28,'#b99a4a');cuadro(M,-.025,.025,0,4.2,1.28,'#4e1a18')}
  for(const s of [-.95,0,.95]){const h=s?14:15;cuadro(M,s-.42,s+.42,8.6,h,1.13,PIE);cuadro(M,s-.24,s+.24,8.9,h-.5,1.16,'#2c353b')}
  // Reloj en las cuatro caras.
  const caras=[[M,1.12],[marco(M.en(3.7,2.55),M.d),.03],[marco(M.en(-3.7,2.55),[-M.d[0],-M.d[1]]),.03]]
  for(const [Q,f] of caras){const N=n===2?20:10,cy=17.9,disco=(r,c,z)=>{for(let i=0;i<N;i++){const a=i*2*PI/N,e=(i+1)*2*PI/N;paño(Q,[[0,cy],[r*cos(a),cy+r*sin(a)],[r*cos(e),cy+r*sin(e)]],z,c)}};disco(1.2,'#4a4a48',f);disco(1.05,'#ece9de',f+.03)
   if(n===2){for(let i=0;i<12;i++){const a=i*PI/6,c=.86;cuadro(Q,c*cos(a)-.04,c*cos(a)+.04,cy+c*sin(a)-.09,cy+c*sin(a)+.09,f+.05,'#2a2a2a')}cuadro(Q,-.035,.035,cy,cy+.72,f+.06,'#2a2a2a');paño(Q,[[0,cy-.04],[.5,cy+.2],[.48,cy+.26],[0,cy+.04]],f+.06,'#2a2a2a')}}
  // Vanos del campanario.
  for(const [Q,f] of caras)for(const s of [-1.3,0,1.3])cuadro(Q,s-.32,s+.32,19.6,21.3,f+.02,'#2c353b')}
 yield
 caja(M,-2.9,2.9,-.35,5.45,22,23.4,LAD,PIE,F);aguja(M,0,2.55,2.95,23.4,34,AGU);const c=M.en(0,2.55),k0=k.b.rod.bind(b);k0('solid',rgb('#55534f'),P(c,33.6),P(c,36.2),.07,.07,5);const [u,v]=[M.en(-.55,2.55),M.en(.55,2.55)];k0('solid',rgb('#55534f'),P(u,35.4),P(v,35.4),.06,.06,5)
}
// San Juan Bautista de La Estrada: nave de ladrillo con ritmo de pilastras de concreto, techo bajo y torre plana con celosía.
function* laEstrada(k){
 const {b,n,P,F,muro,caja,cuadro,paño,prisma,tapa}=k,M=LE,LAD='#ab7053',CON='#b9b5a9',O='#3b444a',W=13.8,D=51
 caja(M,-W,W,.4,D,-1,8.2,LAD,'#7d827f',F);yield
 // Cubierta de dos aguas muy tendidas, con alero de concreto.
 for(const s of [-1,1]){const q=[P(M.en((W+.9)*s,0),8.1),P(M.en((W+.9)*s,D+.3),8.1),P(M.en(0,D+.3),10.6),P(M.en(0,0),10.6)];b.face('solid',s>0?q:[...q].reverse(),rgb('#858a86'));b.face('solid',s>0?[...q].reverse():q,rgb('#6d6a62'))}
 for(const t0 of [.02,D+.02]){const g=[P(M.en(-W,t0),8.2),P(M.en(0,t0),10.5),P(M.en(W,t0),8.2)];for(const f of [g,[...g].reverse()])b.face(F,f,rgb(LAD),[0,0,6.9,1.2,13.8,0])}
 for(const s of [-1,1])for(let i=0;i<14;i++){const t0=2.4+i*3.6;if(t0>D-1)break;caja(M,s>0?W:-W-.5,s>0?W+.5:-W,t0-.22,t0+.22,-1,8.1,CON,CON);if(n&&t0+3.6<D){const A=M.en((W+.03)*s,t0+1.1),B=M.en((W+.03)*s,t0+2.6),a=s>0?[B,A]:[A,B];muro(...a,1.6,7.4,O);if(n===2)for(const h of [3.4,5.4])muro(...a.map(p=>[p[0]+M.u[0]*.03*s,p[1]+M.u[1]*.03*s]),h,h+.1,CON)}if(i%5===4)yield}
 // Atrio: gradas en abanico y puertas de madera bajo un dintel. La fachada al parque no se alcanzó a ver: queda sobria.
 for(let i=0;i<4;i++){const r=9-i*1.6;prisma([M.en(-r,0),M.en(-r*.62,-3.4+i*.8),M.en(r*.62,-3.4+i*.8),M.en(r,0)],-1,.05+i*.12,'#b8a890','#c4b49c')}
 cuadro(M,-6.4,6.4,.4,4.6,.05,CON);for(const s of [-3.6,0,3.6])cuadro(M,s-1.5,s+1.5,.45,3.9,.1,'#5c3d2a');if(n){for(const s of [-5.4,-2.7,0,2.7,5.4])cuadro(M,s-.5,s+.5,5.3,7.6+(s?0:.6),.05,O);cuadro(M,-.12,.12,8.2,10.2,.12,'#e4e0d4');cuadro(M,-.7,.7,9.2,9.45,.12,'#e4e0d4')}
 yield
 // Torre: losa de ladrillo de unos dieciséis metros, con aletas de concreto en el campanario.
 caja(M,9.4,14.2,-4.6,-1.6,-1,16,LAD,CON,F);caja(M,9.2,14.4,-4.8,-1.4,16,16.4,CON,CON)
 if(n)for(let i=0;i<6;i++)caja(M,9.7+i*.8,9.86+i*.8,-5,-4.6,9.6,15.8,CON,CON)
 if(n)for(let i=0;i<4;i++)caja(M,14.2,14.6,-4.4+i*.8,-4.24+i*.8,9.6,15.8,CON,CON)
 if(n){const S=marco(M.en(14.2,-3.1),M.d);cuadro(M,9.8,13.8,9.8,15.6,4.63,O);cuadro(S,-1.2,1.2,9.8,15.6,.03,O)}
 yield
}
// Cristo Resucitado: abanico de teja roja que sube hacia la fachada, con muros de ladrillo y ventanales blancos.
function* cristoResucitado(k){
 const {b,n,P,F,muro,cuadro,tapa}=k,p=CRUZ,o=p[0],h=q=>3.4+5.4*min(1,hypot(q[0]-o[0],q[1]-o[1])/47),L='#b0745a'
 const q=p.reduce((s,a,i)=>{const c=p[(i+1)%4];return s+a[0]*c[1]-c[0]*a[1]},0)>0?p:[...p].reverse()
 q.forEach((a,i)=>{const c=q[(i+1)%4];muro(a,c,-1,h(a),L,F,h(c))});yield
 const f=q.map(a=>{const m=mezcla(a,[-2402,4826],-.03);return m});tapa(f,a=>h(a)+.05,'#a83f3a');f.forEach((a,i)=>{const c=f[(i+1)%4];muro(a,c,h(a)-.35,h(a)+.05,'#e3ded2','solid',h(c)+.05)});b.face('solid',[...f].map(a=>P(a,h(a)-.3)),rgb('#8a8478'))
 if(n){const [A,B,C]=[p[3],p[2],p[1]];for(const [a,c] of [[A,B],[B,C]]){const S=marco(mezcla(a,c,.5),[a[0]-c[0],a[1]-c[1]].map(v=>-v)),w=largo(a,c)/2,M=S.d[0]<0?S:marco(mezcla(a,c,.5),[a[0]-c[0],a[1]-c[1]]);for(let i=-2;i<=2;i++){cuadro(M,i*w*.38-.62,i*w*.38+.62,3.2,h(mezcla(a,c,.5))-.9,.05,'#54707a');if(!i){cuadro(M,-1.3,1.3,.1,2.6,.05,'#5c3d2a');cuadro(M,-.03,.03,.1,2.6,.07,'#2e2019')}};cuadro(M,-w,w,2.75,3,.12,'#e3ded2')}}
 yield
}
// Parque de barrio: caminos de ladrillo, canchas, juegos, bancas y, en San Fernando, la hilera de casetas de toldo amarillo.
function* parque(b,altura,T,n,q){
 const k=tools(b,altura,T,n),P=(x,y,z)=>[x,y-altura(x,z),z],caja=(p,y,w,h,d,c,a=0)=>b.box('solid',rgb(c),p[0],y+h/2-altura(...p),p[1],w,h,d,a)
 for(const [i,[c,p]] of q.pisos.entries()){k.ground(p,i>1?.21:.2,rgb(c),c[1]!=='b'?'solid':'pavers',true);yield}
 for(const [p,c] of q.canchas){k.ground(p,.215,rgb(c),'paving',true);if(n){for(let i=0;i<4;i++)k.strip(mezcla(p[i],p[(i+2)%4],.04),mezcla(p[(i+1)%4],p[(i+3)%4],.04),.1,.235,0xe4e2d8,'solid',true)
   const a=mezcla(p[1],p[2],.5),e=mezcla(p[3],p[0],.5);k.strip(a,e,.1,.235,0xe4e2d8,'solid',true)
   for(const [m,s] of [[mezcla(p[0],p[1],.5),1],[mezcla(p[2],p[3],.5),-1]]){const c0=mezcla(...[m,mezcla(a,e,.5)],.05),y=altura(...c0),g=atan2(p[1][1]-p[0][1],p[1][0]-p[0][0]),u=[cos(g),sin(g)];for(const f of [-1.5,1.5]){const o=[c0[0]+u[0]*f,c0[1]+u[1]*f];k.segment(o,y+.1,o,y+2.2,.05,'#e6e4da')}k.segment([c0[0]-u[0]*1.5,c0[1]-u[1]*1.5],y+2.2,[c0[0]+u[0]*1.5,c0[1]+u[1]*1.5],y+2.2,.05,'#e6e4da');k.segment(c0,y+2.2,c0,y+3.2,.05,'#8c9194');caja(c0,y+2.75,1.7,1.05,.08,'#e9e7de',g);if(s)caja(c0,y+2.95,.6,.45,.12,'#b5423b',g)}}yield}
 if(n)for(const [i,[x,z]] of q.juegos.entries()){const y=altura(x,z)+.2,C=['#c94f45','#3f76ad','#d9a632','#4c8f5c'];for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.segment([x+u,z+v],y,[x+u,z+v],y+2.7,.06,C[(i+1)%4]);caja([x,z],y+1.2,2,.1,2,C[i%4]);caja([x,z],y+2.7,2.3,.12,2.3,C[(i+2)%4]);b.face('solid',[P(x+1,y+1.25,z+.4),P(x+1,y+1.25,z-.4),P(x+3.1,y+.15,z-.4),P(x+3.1,y+.15,z+.4)],rgb(C[(i+3)%4]));b.face('solid',[P(x+1,y+1.25,z-.4),P(x+1,y+1.25,z+.4),P(x+3.1,y+.15,z+.4),P(x+3.1,y+.15,z-.4)],rgb(C[(i+3)%4]));for(let h=.3;h<1.2;h+=.3)k.segment([x-1.05,z-.5],y+h,[x-1.05,z+.5],y+h,.035,'#d8d8d0');yield}
 if(n)for(const [x,z,a] of q.bancas){const y=altura(x,z)+.18;caja([x,z],y+.4,1.8,.08,.42,'#8a6243',a);caja([x-sin(a)*.2,z+cos(a)*.2],y+.62,1.8,.3,.06,'#8a6243',a);for(const s of [-.7,.7])caja([x+cos(a)*s,z+sin(a)*s],y,.08,.42,.4,'#3e4644',a)}
 yield
 if(q.toldo){const [a,e]=q.toldo,g=atan2(e[1]-a[1],e[0]-a[0]),m=mezcla(a,e,.5),l=largo(a,e),y=altura(...m)+.18;caja(m,y+2.35,l,.12,2.6,'#d9b13a',g);if(n){for(let i=0;i<=8;i++){const o=mezcla(a,e,i/8);k.segment(o,y,o,y+2.4,.05,'#5b6163')}for(let i=0;i<8;i++){const o=mezcla(a,e,(i+.5)/8);caja(o,y,l/8-1.1,.95,.9,['#b8574a','#4f7f8e','#6f8f56'][i%3],g);caja(o,y+.95,l/8-1.1,.06,1,'#d8d2c2',g)}}yield}
}
