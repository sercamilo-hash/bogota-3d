// Canchas, juegos, pistas y ventas del andén en el occidente de Kennedy (kennedyOccidente.js).
// Las rayas y el piso de las canchas los pone canchas.js; aquí van arcos, tableros, mallas y postes de luz.
import {marco,celdaDe,piezas,recortar} from './hitosOccidentePiezas.js'
import {canchas} from './canchasDatos.js'
import {arbolesFuera,ventas,sinArcos} from './kennedyOccidenteDatos.js'
const {max,min,round,cos,sin,hypot,PI,abs,floor}=Math
const concreto='#b4b0a4'
const suerte=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}

// Reja sobre un antepecho, por tramos que siguen el terreno. tipo: 0 barrotes, 1 malla. «puertas»: [desde, hasta] sin reja.
export function reja(k,r,{alto=2.2,c='#2c4f8c',base=.4,muro=concreto,tipo=0,puertas=[],postes=3}={}){
 for(let i=1;i<r.length;i++){
  const [a,b]=[r[i-1],r[i]],L=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,round(L/(k.n===2?postes:postes*2))),en=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
  for(let j=0;j<n;j++){
   const t0=j/n,t1=(j+1)/n;if(i===1&&puertas.some(([p,q])=>(t0+t1)/2*L>p&&(t0+t1)/2*L<q))continue
   const [p,q]=[en(t0),en(t1)],w=L/n
   if(base)k.b.face('solid',[k.S(...p,-.3),k.S(...q,-.3),k.S(...q,.2+base),k.S(...p,.2+base)],muro)
   if(k.n){const v=tipo*16;k.b.face('cerca',[k.S(...p,.2+base),k.S(...q,.2+base),k.S(...q,.2+alto),k.S(...p,.2+alto)],c,[0,v,w,v,w,v+alto-base,0,v+alto-base])}
   if(k.n===2){k.poste('solid',c,[...p,0],[...p,.25+alto],.035,4);const y=[.25+alto,.3+base];for(const h of y)k.poste('solid',c,[...p,h],[...q,h],.022,3)}
  }
 }
}
// Choque de una reja: los mismos tramos, sin las puertas.
export const chocaReja=(r,puertas=[])=>r.slice(1).flatMap((b,i)=>{
 const a=r[i],L=hypot(b[0]-a[0],b[1]-a[1]),g=Math.atan2(b[1]-a[1],b[0]-a[0]),cortes=[0,...(i?[]:puertas.flat()),L],s=[]
 for(let j=0;j<cortes.length;j+=2){const [p,q]=[cortes[j],cortes[j+1]];if(q-p>.2)s.push([a[0]+(b[0]-a[0])*(p+q)/2/L,a[1]+(b[1]-a[1])*(p+q)/2/L,q-p,.25,g])}
 return s
})

// ---------- Canchas ----------
// Occidente de Kennedy por filas de celdas: [i, desde j, hasta j].
export const zona=[[-25,33,35],[-26,31,36],[-27,31,37],[-28,31,38],[-29,31,39],[-30,32,41],[-31,32,42],[-32,32,43],[-33,33,44],[-34,33,45],[-35,33,44],[-36,33,43],[-37,34,42],[-38,34,41],[-39,34,40],[-40,35,39],[-41,35,38],[-42,35,37],[-43,36,36]]
const enZona=new Set(zona.flatMap(([i,a,b])=>Array.from({length:b-a+1},(_,k)=>i+'_'+(a+k))))
// La pista de patinaje llega en el mapa como cancha: se arma aparte.
const PATINES=marco(-8076,10715.6,cos(1.097),sin(1.097)),patines=[36.5,14.1]
const enPatines=(x,z)=>{const [u,v]=PATINES.local([x,z]);return abs(u)<38&&abs(v)<15.6}
const porCelda={},malas=new Set(sinArcos.map(p=>p.join()))
export const todas=[]
for(const id of enZona)for(const [x,z,a,L,W] of canchas[id]??[]){
 if(celdaDe([x,z])!==id||enPatines(x,z)||L<17||W<9)continue
 const c={m:marco(x,z,cos(a),sin(a)),x,z,L,W,grande:L>=45&&W>=30};todas.push(c)
 if(!malas.has(x+','+z))(porCelda[id]??=[]).push(c)
}
// Las sintéticas con malla y luces: por su centro.
const enMalla=c=>c.grande&&[[-8153.5,10907.9],[-10437.5,9447.9],[-6588.9,8108.1]].some(([x,z])=>hypot(c.x-x,c.z-z)<4)
const mallaDe=c=>{const u=c.L/2+1.6,v=c.W/2+1.6;return [[-4,-v],[-u,-v],[-u,v],[u,v],[u,-v],[0,-v]]}
const mastiles=c=>[-1,1].flatMap(s=>[-.3,.3].map(t=>[c.L*t,s*(c.W/2+2.6)]))
const colores=['#d9dbd8','#c9a22e','#d9dbd8','#b8452f','#3b6ea5']
function* cancha(k,c){
 const {n}=k,{L,W}=c
 if(c.grande){
  for(const s of [-1,1]){
   const u=s*(L/2-1.5),w=3.66*min(1,W/60),t=s*1.7
   for(const v of [-w,w]){k.poste('solid','#ecece8',[u,v,.1],[u,v,2.5],.06,5);if(n===2)k.poste('solid','#ecece8',[u,v,2.5],[u+t,v,.15],.035,3)}
   k.poste('solid','#ecece8',[u,-w,2.5],[u,w,2.5],.06,5)
   if(n===2)k.b.face('cerca',[k.S(u,-w,2.45),k.S(u,w,2.45),k.S(u+t,w,.2),k.S(u+t,-w,.2)],'#c9ccca',[0,16,2*w,16,2*w,19,0,19])
  }
  if(enMalla(c)){
   reja(k,mallaDe(c),{alto:5,c:'#2f4a3c',base:.12,tipo:1,postes:5})
   for(const [u,v] of mastiles(c)){
    k.poste('solid','#8f9698',[u,v,-.2],[u,v,13],.14,6,.09);const d=v>0?-1:1
    for(const q of [-.8,0,.8])k.mueble('solid','#dfe3e2',u+q,v+d*.35,.6,.35,12.7,.45);if(n===2)for(const q of [-.8,0,.8])k.mueble('warm','#f3f4f0',u+q,v+d*.56,.5,.06,12.74,.36)
   }
  }
  yield;return
 }
 // Arco de microfútbol con el tablero de baloncesto encima, como en casi todos los parques de barrio.
 // En las lomas del Cañizares el pasto asomaba por el asfalto del mapa: va otra carpeta de paños cortos, bajo las rayas.
 if(n===2&&c.x>-8200&&c.x<-7990&&c.z>10420&&c.z<10870)k.piso(-L/2,L/2,-W/2,W/2,'#bcbcbf','road',.168,3.2)
 const color=colores[floor(suerte(c.x,c.z)*5)],r=.045
 for(const s of [-1,1]){
  const u=s*(L/2-.45),d=u-s*1.15,w=1.5
  for(const v of [-w,w]){k.poste('solid',color,[u,v,.1],[u,v,2.1],r,4);if(n===2)k.poste('solid',color,[u,v,2.1],[u+s*.8,v,.15],.03,3)}
  k.poste('solid',color,[u,-w,2.1],[u,w,2.1],r,4)
  for(const v of [-.45,.45])k.poste('solid',color,[u,v,2.1],[d,v,3.25],.04,4)
  const q=[[d,-.9,2.9],[d,.9,2.9],[d,.9,3.95],[d,-.9,3.95]].map(p=>k.S(...p));k.b.face('solid',q,'#e6e7e4')
  if(n<2)continue
  const e=d-s*.02,R=(v0,v1,y0,y1,c)=>k.b.face('solid',[[e,v0,y0],[e,v1,y0],[e,v1,y1],[e,v0,y1]].map(p=>k.S(...p)),c)
  R(-.3,.3,3.1,3.16,'#b8452f');R(-.3,.3,3.5,3.56,'#b8452f');R(-.3,-.24,3.1,3.56,'#b8452f');R(.24,.3,3.1,3.56,'#b8452f')
  for(let i=0;i<6;i++){const p=t=>[d-s*(.38+.23*cos(t)),.23*sin(t),3.05];k.poste('solid','#c4562e',p(i*PI/3),p((i+1)*PI/3),.015,3)}
 }
 yield
}

// ---------- Patinódromo y pista de bicicross del Cayetano Cañizares ----------
// Dos medios círculos y dos rectas partidas en R tramos: de un solo paño, el pasto se le salía por encima.
const R=6,ovalo=(a,r,N)=>[1,-1].flatMap(s=>[...Array.from({length:N+1},(_,i)=>{const t=-PI/2+i/N*PI;return [s*(a-r+r*cos(t)),s*r*sin(t)]}),...Array.from({length:R-1},(_,i)=>[s*(a-r)*(1-2*(i+1)/R),s*r])])
function* patinodromo(k){
 const {n}=k,N=n===2?12:6,[a,r]=patines,E=ovalo(a,r,N),I=ovalo(a-5,r-5,N)
 for(let i=0;i<E.length;i++){const j=(i+1)%E.length;k.b.face('cement',[E[i],I[i],I[j],E[j]].map(p=>k.S(...p,.27)),'#c9c4b5',[...E[i],...I[i],...I[j],...E[j]].map(v=>v*.25))}
 yield
 k.pisoLibre([...I].reverse(),'#7ea065','grass',.245,8);yield
 k.piso(-20.5,20.5,-8,8,'#d6d2c4','cement',.262,7);yield
 if(!n)return
 const L=(p,q)=>k.poste('solid','#e2e4e1',[...p,.9],[...q,.9],.03,3)
 for(let i=0;i<I.length;i++){const p=I[i],q=I[(i+1)%I.length];L(p,q);if(n===2)k.poste('solid','#e2e4e1',[...p,.2],[...p,.9],.03,3)}
 // Gradería con cubierta azul en la curva norte.
 const [u,v]=PATINES.local([-8064,10689.5]);for(let i=0;i<3;i++)k.mueble('cement','#bdb8aa',u,v-i*.7,9,.7,.2+0,.4*(i+1))
 for(const s of [-4.2,4.2])k.poste('solid','#5d6b78',[u+s,v-2.3,.2],[u+s,v-2.3,3.4],.06,5)
 k.b.face('solid',[k.S(u-4.8,v+.9,3.1),k.S(u+4.8,v+.9,3.1),k.S(u+4.8,v-2.6,3.6),k.S(u-4.8,v-2.6,3.6)],'#2f5f9c')
}
// Eje de la pista, corrido unos metros al oriente de donde se ve en la aérea: ahí el mapa trae la calle vecina.
export const biciclos=[[-8162,10778],[-8162,10757],[-8164,10744],[-8170,10739],[-8175,10746],[-8175,10765],[-8178,10787],[-8181,10800],[-8178,10809],[-8170,10811],[-8159,10802],[-8149,10791],[-8143,10787],[-8138,10792],[-8143,10801],[-8155,10812],[-8164,10821],[-8168,10829],[-8161,10833],[-8150,10826],[-8136,10813],[-8126,10802]]
function* bicicross(b,h,n){
 const A=biciclos,N=A.length,g=2.4,lado=A.map((p,i)=>{const a=A[max(0,i-1)],c=A[min(N-1,i+1)],l=hypot(c[0]-a[0],c[1]-a[1]);return [-(c[1]-a[1])/l,(c[0]-a[0])/l]})
 const P=(i,d,y)=>[A[i][0]+lado[i][0]*d,y,A[i][1]+lado[i][1]*d]
 for(let i=1;i<N;i++){
  // Arcilla compactada a los lados y asfalto al centro.
  for(const [d,e,c,m,y] of [[-g-.7,g+.7,'#a98d63','paving',.235],[-g,g,'#a5a5a8','road',.25]])b.face(m,[P(i-1,d,y),P(i-1,e,y),P(i,e,y),P(i,d,y)],c,[d,i*3,e,i*3,e,i*3+3,d,i*3+3].map(v=>v*.2))
  if(i%6===0)yield
 }
 yield
}

// ---------- Juegos: piso de caucho de colores, torre con rodadero, columpios y trepador ----------
const juegos=[
 {p:[-7998,10447],r:7,a:.3,c:['#58658b','#904c6b','#728ca0','#a07286']},{p:[-6888,8858],r:7,a:-.3,c:['#a06e23','#ac8a32','#874425','#b39954']},
 {p:[-6859,8954],r:6.5,a:-.3,c:['#a06e23','#ac8a32','#874425','#b39954']},{p:[-6826,8944],r:6,a:.5,c:['#32577c','#487593','#6e486b','#658f9c']},
 {p:[-10343,9356],r:6.5,a:-.6,c:['#874425','#a06e23','#32577c','#658048']}
].map(j=>({...j,m:marco(...j.p,cos(j.a),sin(j.a)),celda:celdaDe(j.p)}))
function* juego(k,{r,c}){
 const {n}=k,N=n===2?18:9
 for(const [i,[u,v,q]] of [[0,0,1],[-.95,.55,.62],[.95,.5,.68],[.1,-.95,.55]].entries()){const y=.242+i*.006;k.tapa(Array.from({length:N},(_,j)=>[u*r+q*r*cos(-j*2*PI/N),v*r+q*r*sin(-j*2*PI/N)]),y,'solid',c[i],false,k.S)}
 yield
 if(!n)return
 // Torre, techo a dos aguas y rodadero.
 for(const u of [-.7,.7])for(const v of [-.7,.7])k.poste('solid','#d9a92c',[u,v,.2],[u,v,3],.06,5)
 k.mueble('solid','#3f6d9c',0,0,1.5,1.5,1.35,.1)
 for(const s of [-1,1])k.b.face('solid',[k.S(-1,s,2.9),k.S(1,s,2.9),k.S(1,0,3.6),k.S(-1,0,3.6)],'#b8452f')
 k.b.face('solid',[k.S(.75,-.35,1.45),k.S(.75,.35,1.45),k.S(3.4,.35,.35),k.S(3.4,-.35,.35)],'#c9a22e')
 for(const v of [-.35,.35])k.b.face('solid',[k.S(.75,v,1.45),k.S(3.4,v,.35),k.S(3.4,v,.6),k.S(.75,v,1.75)],'#a9552f')
 if(n===2)for(let i=0;i<4;i++)k.poste('solid','#8d9698',[-.75,-.35,.45+i*.27],[-.75,.35,.45+i*.27],.025,3)
 // Columpios.
 const U=-.95*r,V=.55*r;for(const u of [-1.7,1.7])for(const v of [-.8,.8])k.poste('solid','#3f7d4c',[U+u,V+v,.2],[U+u,V,2.5],.045,4)
 k.poste('solid','#3f7d4c',[U-1.7,V,2.5],[U+1.7,V,2.5],.045,4)
 if(n===2)for(const u of [-.8,.8]){for(const q of [-.22,.22])k.poste('solid','#4a4f51',[U+u+q,V,2.5],[U+u+q,V,.75],.012,3);k.mueble('solid','#26292b',U+u,V,.5,.2,.7,.05)}
 // Trepador de media esfera.
 const X=.95*r,Z=.5*r,R=1.6;for(let i=0;i<8;i++){const t=i*PI/4,p=q=>[X+R*cos(q)*cos(t),Z+R*cos(q)*sin(t),.2+R*sin(q)];k.poste('solid','#b8452f',p(0),p(PI/4),.03,3);k.poste('solid','#b8452f',p(PI/4),p(PI/2),.03,3);if(n===2){const o=[X+R*.707*cos(t+PI/4),Z+R*.707*sin(t+PI/4),.2+R*.707];k.poste('solid','#c9a22e',p(PI/4),o,.03,3)}}
 yield
}
const chocaJuego=j=>[[0,0,1.6,1.6],[2.1,0,2.6,.7],[-.95*j.r-1.7,.55*j.r,.3,1.6],[-.95*j.r+1.7,.55*j.r,.3,1.6],[.95*j.r,.5*j.r,2.6,2.6]]

// ---------- Ventas de Las Flores: parasoles sobre mesas de fruta, verdura y pescado ----------
// [x, z, rumbo, qué vende]; la mesa mira hacia -v, el lado por donde pasa la gente.
const parasol=['#b8323a','#c4565a','#a62c35','#d07a78','#b8323a','#3c5f9a','#c9cbc7'],mercancia=[['#c2602c','#c8a33a','#5f8a3a','#b23c30'],['#7c9a4c','#d6cfae','#a3502e','#8fae5a'],['#aab4b8','#c58f86','#8f9ba1','#d2b0a4']]
function* venta(k,[x,z,,que],i){
 const {n}=k,c=parasol[floor(suerte(x,z)*7)],R=1.35,N=n===2?8:6,g=suerte(z,x)*.6,a=2.25+suerte(x+3,z)*.25,p=t=>[R*cos(t+g),R*sin(t+g)]
 for(let j=0;j<N;j++){const A=p(j*2*PI/N),B=p((j+1)*2*PI/N);k.b.face('solid',[k.S(...B,a),k.S(...A,a),k.S(0,0,a+.55)],c)}
 if(!n)return
 k.mueble('solid',['#6d5a3e','#48525a','#7a3a34'][i%3],0,0,1.9,.95,.2,.72)
 k.poste('solid','#d8d9d5',[0,.3,.9],[0,0,a+.5],.025,4)
 if(n<2)return
 const l=mercancia[que]??mercancia[0]
 for(let u=0;u<4;u++)for(const v of [-.24,.22])k.mueble('solid',l[(u+(v>0)+i)%4],-.71+u*.47,v,.42,.4,.92,.1+suerte(u+x,v)*.12)
 // Canastillas vacías al lado y un butaco.
 for(let q=0;q<2+i%2;q++)k.mueble('solid',['#2f6f9e','#3f7d4c','#c9a22e'][(q+i)%3],1.25,.1,.5,.36,.2+q*.27,.25)
 k.mueble('solid','#4c8052',-.4,.95,.34,.34,.2,.42)
}

// ---------- Losa sobre la calzada ----------
// En la Ciudad de Cali con Las Américas el conector va pegado a la avenida y su andén caía sobre el borde de ella
// (source/auditar_andenes.mjs, «encima»). Se quitan esos tramos de bordillo; entre los dos queda la franja de concreto.
const aEje=(x,z,r)=>{let m=99;for(let i=1;i<r.length;i++){const [a,b]=r[i-1],u=r[i][0]-a,w=r[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*w)/(u*u+w*w||1)));m=min(m,hypot(x-a-u*t,z-b-w*t))}return m}
function despejarCali(id,d){
 if(id!=='-33_36'||d[4].despejado)return
 const de=n=>d[0].filter(v=>v[2]===n),cali=de('Avenida Carrera 86'),conector=de('Conector')
 // Aquí los bordillos todavía vienen en decímetros.
 const D=abs(d[4][0][0][0])>2e4?10:1,sobra=(X,Z,x=X/D,z=Z/D)=>aEje(x,z,[[-8433,8973],[-8456,9040]])<4&&conector.some(v=>abs(aEje(x,z,v[3])-v[0]/100)<.5)&&cali.some(v=>{const e=aEje(x,z,v[3])-v[0]/100;return e>.2&&e<2.7})
 d[4]=d[4].flatMap(r=>{const l=[];let t=[r[0]];for(let i=1;i<r.length;i++){const a=r[i-1],b=r[i],n=max(1,round(hypot(b[0]-a[0],b[1]-a[1])/3/D));for(let k=0;k<n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],q=[a[0]+(b[0]-a[0])*(k+1)/n,a[1]+(b[1]-a[1])*(k+1)/n];if(sobra((p[0]+q[0])/2,(p[1]+q[1])/2)){if(t.length>1)l.push(t);t=[q]}else t.push(q)}}if(t.length>1)l.push(t);return l.length===1&&l[0].length>=r.length&&!r.some(p=>sobra(...p))?[r]:l})
 d[4].despejado=true
}

// Taludes de Banderas donde el concreto de base salía entre el pasto: va otra capa de paños cortos, pegada al suelo.
const taludes=[[[-7246,9322],[-7226,9319],[-7208,9312],[-7206,9290],[-7215,9288],[-7231,9305]],[[-7286,9351],[-7252,9350],[-7232,9345],[-7213,9338],[-7213,9346],[-7219,9357],[-7229,9368],[-7243,9377],[-7262,9385],[-7277,9374]],[[-7198,9330],[-7170,9322],[-7146,9316],[-7146,9334],[-7172,9344],[-7197,9348]]]
const SUELO=marco(0,0,1,0),celdaTalud='-28_37'

// ---------- Parque El Tintal ----------
// Al lado de la biblioteca: anillo ancho de adoquín alrededor del prado, la rotonda del oriente y las entradas de ladrillo.
const ANILLO=[-8411.5,8449.5,47.6,43.6],arco=(x,z,r,a,e)=>[x+r*cos(a),z+r*sin(a)]
const gris='#aaa8a1',ladrilloTintal='#a9705c'
const pisosTintal=[
 ...Array.from({length:36},(_,i)=>{const [x,z,R,q]=ANILLO,a=i*PI/18,e=a+PI/18;return [gris,[arco(x,z,q,a),arco(x,z,R,a),arco(x,z,R,e),arco(x,z,q,e)]]}),
 [gris,Array.from({length:20},(_,i)=>arco(-8377,8440,10.5,i*PI/10))],
 [ladrilloTintal,[[-8428,8363],[-8415,8367],[-8394,8366],[-8380,8374],[-8380,8380],[-8406,8378],[-8408,8402],[-8415,8402],[-8416,8378],[-8437,8380]]],
 [ladrilloTintal,[[-8378,8478],[-8364,8470],[-8360,8476],[-8371,8488],[-8380,8484]]],
 [ladrilloTintal,[[-8488,8474],[-8479,8457],[-8471,8463],[-8458,8463],[-8457,8475],[-8471,8475],[-8481,8481]]],
 [ladrilloTintal,[[-8477,8322],[-8442,8338],[-8455,8360],[-8483,8351]]]
]
const farosTintal=Array.from({length:10},(_,i)=>arco(ANILLO[0],ANILLO[1],49.4,i*PI/5+.31)),celdasTintal=['-33_33','-33_34']
const enTintal=(x,z)=>{const d=hypot(x-ANILLO[0],z-ANILLO[1]);return d>ANILLO[3]-.6&&d<ANILLO[2]+.6||hypot(x+8377,z-8440)<11||farosTintal.some(p=>hypot(p[0]-x,p[1]-z)<1.5)}
function* parqueTintal(k,id){
 const [i,j]=id.split('_').map(Number)
 for(const [c,p] of pisosTintal){const q=recortar(p,i*256-128,i*256+128,j*256-243,j*256+13);if(q.length>2)k.pisoLibre(q,c,'pavers',c===gris?.225:.235,4)}
 yield
 if(k.n)for(const p of farosTintal)if(celdaDe(p)===id){k.poste('solid','#3b4246',[...p,.1],[...p,5.6],.07,5,.05);const [x,z]=ANILLO,d=hypot(p[0]-x,p[1]-z),e=[p[0]-(p[0]-x)/d*.8,p[1]-(p[1]-z)/d*.8];k.poste('solid','#3b4246',[...p,5.5],[...e,5.7],.04,4);k.poste('warm','#fff0cf',[...e,5.55],[...e,5.66],.16,6)}
}

// ---------- Ganchos ----------
const casa=(lista,id)=>lista.filter(q=>q.celda===id)
const celdaPista=celdaDe(biciclos[8]),celdaPatines=celdaDe([-8076,10715.6]),puestos=ventas.map((v,i)=>({v,i,celda:celdaDe(v),m:marco(v[0],v[1],cos(v[2]),sin(v[2]))}))
const conArboles=new Set(Object.keys(arbolesFuera))
export const celdas=[...new Set([...Object.keys(porCelda),...juegos.map(j=>j.celda),celdaPista,celdaPatines,'-32_41','-32_42','-31_42',...puestos.map(p=>p.celda),...conArboles,'-33_36',celdaTalud,...celdasTintal])].filter(c=>enZona.has(c))
export function muros(id,rect){
 const pon=(m,[u,v,w,d,g=0])=>{const q=m.p(u,v);if(celdaDe(q)===id)rect(...q,w,d,m.giro+g,0,false)}
 for(const c of vecinas(id)){
  if(!c.grande)for(const s of [-1,1])for(const v of [-1.5,1.5])pon(c.m,[s*(c.L/2-.45),v,.2,.2])
  else{for(const s of [-1,1])for(const v of [-1,1])pon(c.m,[s*(c.L/2-1.5),v*3.66*min(1,c.W/60),.2,.2]);if(enMalla(c)){for(const q of chocaReja(mallaDe(c)))pon(c.m,q);for(const [u,v] of mastiles(c))pon(c.m,[u,v,.35,.35])}}
 }
 for(const j of juegos)for(const q of chocaJuego(j))pon(j.m,q)
 {const [u,v]=PATINES.local([-8064,10689.5]);pon(PATINES,[u,v-.7,9,2.2])}
 for(const p of puestos)pon(p.m,[0,0,1.9,.95])
 for(const [x,z] of farosTintal)pon(SUELO,[x,z,.2,.2])
}
// Las canchas de la celda y las de al lado: un arco puede quedar del otro lado del borde.
const vecinas=id=>{const [i,j]=id.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].flatMap(b=>porCelda[(i+a)+'_'+(j+b)]??[]))}
const aPista=(x,z)=>{let m=99;for(let i=1;i<biciclos.length;i++){const [a,b]=biciclos[i-1],u=biciclos[i][0]-a,v=biciclos[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));m=min(m,hypot(x-a-u*t,z-b-v*t))}return m}
export function arbolado(id,d){
 despejarCali(id,d)
 // Árboles de una cuadra que salían por el techo de un edificio de la vecina.
 const fuera=arbolesFuera[id];if(fuera)d[3]=d[3].filter(([x,z])=>!fuera.some(([a,b])=>abs(a-x)<.3&&abs(b-z)<.3))
 if(id==='-32_41'||id==='-32_42'||id==='-31_42'){
  d[2]=d[2].filter(([t,r])=>t!==4||!r.every(([x,z])=>enPatines(x,z)))
  d[3]=d[3].filter(([x,z])=>aPista(x,z)>4.2&&!enPatines(x,z))
 }
 if(celdasTintal.includes(id))d[3]=d[3].filter(([x,z])=>!enTintal(x,z))
 const cerca=[...juegos.map(j=>[j.p,j.r*1.5]),...puestos.map(p=>[p.v,2])].filter(([p])=>{const [i,j]=id.split('_').map(Number);return abs(p[0]-i*256)<140&&abs(p[1]+115-j*256)<140})
 if(cerca.length)d[3]=d[3].filter(([x,z])=>!cerca.some(([p,r])=>hypot(p[0]-x,p[1]-z)<r))
}
export function* dibujar(b,t,n,d,h,T,mats){
 const k=(m)=>piezas(b,h,T,n,m,h(...m.p(0,0))+.2)
 if(t.id===celdaPatines)yield* patinodromo(k(PATINES))
 if(t.id===celdaTalud&&n===2)for(const p of taludes){k(SUELO).pisoLibre(p,'#99d49d','grass',.2,3.2);yield}
 if(celdasTintal.includes(t.id))yield* parqueTintal(k(SUELO),t.id)
 if(t.id===celdaPista)yield* bicicross(b,h,n)
 for(const j of casa(juegos,t.id))yield* juego(k(j.m),j)
 if(n||casa(puestos,t.id).length)for(const p of casa(puestos,t.id)){yield* venta(k(p.m),p.v,p.i);if(p.i%8===7)yield}
 if(n)for(const c of porCelda[t.id]??[]){if(d[2].some(([t,r])=>t===4&&r.some(q=>hypot(q[0]-c.x,q[1]-c.z)<c.L)))yield* cancha(k(c.m),c)}
}
