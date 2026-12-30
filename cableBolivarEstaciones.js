// Estaciones, pilonas, cables y cabinas del TransMiCable. Las medidas, los pisos y la marcha son los de cableBolivar.js.
import {palabra,anchoDe} from './salitreBTrazos.js'
import {estaciones,GRADA,LARGOGRADA,PARED,CARRIL,rampaAcceso,ESCALINATA,RELLANO,HUELLA,cotaEscalinata,tramos,colgado} from './cableBolivar.js'
const {abs,atan2,ceil,cos,floor,hypot,max,min,sin,PI}=Math
const ACERO='#585e62',GRIS='#a4a6a3',CLARO='#d1ccc4',OSCURO='#353b40',VIDRIO='#40535b',ROJO='#b82e30',HORMIGON='#b1aea6'
const TECHO={tunal:'#4c565b',juan:'#2e6e69',manitas:'#2e6e69',paraiso:'#3b4f58'}
const uv=p=>p.flatMap(([x,y,z])=>[x*.25+z*.16,z*.25+y*.23])

// ---------- Letras de trazo ----------
const glifos={
 A:[3,0,4,10,11],B:[0,1,2,3,4,5,6],C:[0,1,3,5],D:[0,1,2,3,5,6],
 E:[0,1,3,4,5],G:[0,1,2,3,4,5],I:[1,3,7,8],J:[1,2,6],L:[0,1,5],
 M:[0,2,5,6,12,13],N:[0,2,5,6,14,15],O:[0,1,2,3,5,6],P:[0,3,4,5,6],
 R:[0,3,4,5,6,15],S:[1,2,3,4,5],T:[3,7,8],U:[0,1,2,5,6],
 V:[5,6,16,17],Z:[1,3,18,19]
}
const trazos=[
 [0,0,0,.5],[0,0,1,0],[1,0,1,.5],[0,1,1,1],[0,.5,1,.5],[0,.5,0,1],[1,.5,1,1],
 [.5,0,.5,.5],[.5,.5,.5,1],[0,0,1,1],[1,0,1,.5],[1,.5,1,1],[0,1,.5,.5],
 [.5,.5,1,1],[0,1,.5,.5],[.5,.5,1,0],[0,.5,.5,0],[1,.5,.5,0],[0,0,.5,.5],[.5,.5,1,1]
]
export function texto(m,nombre,y,z,t,ancho,signo=1,color=CLARO){
 const inicio=min(ancho,nombre.length*.61*t)*.5
 for(const [i,letra] of [...nombre].entries()){
  const x=signo*(inicio-i*t*.61)
  for(const q of new Set(glifos[letra]??[])){
   const [ax,ay,bx,by]=trazos[q]
   m.tramo(color,x-signo*ax*t*.42,y+ay*t,z,x-signo*bx*t*.42,y+by*t,z,t*.031,t*.031,4)
  }
 }
}

// ---------- Nave ----------
// Piezas en (t, d): t entra desde la puerta. En el codo de Manitas las cajas largas se parten para seguir la curva.
// luz: cuánto brilla de noche lo que se ve por dentro (material calMonserrate, sin manchas de intemperie).
export function obra(k,e){
 const {altura}=k,W=(t,y,d)=>{const [x,z]=e.L.xz(e.s(t),d);return [x,y-altura(x,z),z]},signo=e.entra // el sentido de t voltea las caras
 const cara=(c,p,luz)=>luz===undefined?k.b.face('solid',p,c,uv(p)):k.b.face('calMonserrate',p,c,p.flatMap(()=>[luz,0]))
 const quad=(c,a,b,g,h,luz)=>cara(c,signo>0?[a,b,g,h]:[h,g,b,a],luz)
 const cortes=(t0,t1)=>{if(e.id!=='manitas')return [t0,t1];const l=[t0];for(let t=t0+2.6;t<t1-1;t+=2.6)if(abs(e.s(t))<11)l.push(t);l.push(t1);return l}
 function caja(c,t0,t1,y0,y1,d0,d1,luz){
  const l=cortes(t0,t1)
  for(let i=1;i<l.length;i++){
   const a=l[i-1],b=l[i]
   quad(c,W(a,y1,d0),W(b,y1,d0),W(b,y1,d1),W(a,y1,d1),luz)
   quad(c,W(a,y0,d1),W(b,y0,d1),W(b,y0,d0),W(a,y0,d0),luz)
   quad(c,W(a,y0,d0),W(b,y0,d0),W(b,y1,d0),W(a,y1,d0),luz)
   quad(c,W(b,y0,d1),W(a,y0,d1),W(a,y1,d1),W(b,y1,d1),luz)
  }
  quad(c,W(t0,y0,d1),W(t0,y0,d0),W(t0,y1,d0),W(t0,y1,d1),luz)
  quad(c,W(t1,y0,d0),W(t1,y0,d1),W(t1,y1,d1),W(t1,y1,d0),luz)
 }
 // Perfil [d,y,color?] corrido de t0 a t1, sin tapas.
 function corrido(p,t0,t1,c,luz,cierra=true){
  const l=cortes(t0,t1),n=p.length
  for(let i=1;i<l.length;i++)for(let j=0;j<n-(cierra?0:1);j++){const [d,y,co]=p[j],[D,Y]=p[(j+1)%n];quad(co??c,W(l[i-1],y,d),W(l[i],y,d),W(l[i],Y,D),W(l[i-1],Y,D),luz)}
 }
 const tubo=(c,a,b,r,s=r,l=5)=>k.b.rod('solid',c,W(...a),W(...b),r,s,l)
 // Mundo de un letrero: u a la derecha de quien lo mira parado en el lado `hacia` (−1 lo lee quien entra, 1 quien sale).
 const plano=(t,d,y,hacia=-1)=>(u,v,s=0)=>W(t+hacia*s,y+v,d+u*(hacia<0?1:-1)*signo*-1)
 return {W,quad,cara,caja,corrido,tubo,plano,signo,cortes}
}
const pie=(k,e)=>{let y=1e9;for(let i=0;i<=8;i++)for(const d of [-e.W,0,e.W])y=min(y,k.altura(...e.L.xz(e.s0+(e.s1-e.s0)*i/8,d)));return y-1}
export const FOSO=.42 // del andén al fondo del foso de las cabinas
// Carcasa roja de la máquina, de una sola pieza desde la media vuelta hasta la boca que sale a la línea. [d,y sobre el cable]
export const CASCO=[[-3.3,.5],[-3.95,.62],[-3.72,1.2],[-2.75,2.2],[2.75,2.2],[3.72,1.2],[3.95,.62],[3.3,.5]],FAJA=2.5
function* casco(k,e,n){
 const {W,quad,cara,caja,corrido}=obra(k,e),C=e.cable,p=CASCO.map(([d,y])=>[d,C+y]),t0=e.eje!==undefined?e.eje-CARRIL-1.2:-3.6,t1=e.fondo+6,L=1.1
 corrido(p,t0,t1,ROJO,L);yield
 for(const [t,s] of [[t0,-1],[t1,1]]){
  // Tapas con su ventanal oscuro de montantes.
  const f=(c,a,b,g,h)=>s<0?quad(c,a,b,g,h,L):quad(c,h,g,b,a,L),q=(d,y,o=0)=>W(t+s*o,C+y,d)
  f('#a8282a',q(-3.95,.62),q(3.95,.62),q(3.72,1.2),q(-3.72,1.2));f('#a8282a',q(-3.72,1.2),q(3.72,1.2),q(2.75,2.2),q(-2.75,2.2));f('#a8282a',q(-3.3,.5),q(3.3,.5),q(3.95,.62),q(-3.95,.62))
  f('#20262b',q(-2.75,.85,.02),q(2.75,.85,.02),q(2.35,2.02,.02),q(-2.35,2.02,.02))
  if(n===2)for(const d of [-1.6,-.53,.53,1.6])caja('#3b4348',min(t+s*.02,t+s*.07),max(t+s*.02,t+s*.07),C+.85,C+2.02,d-.03,d+.03,L)
 }
 yield
 // Faja de las llantas, por dentro de los colgantes; en las terminales da la vuelta.
 const g0=e.eje??-3,g1=e.fondo+5
 corrido([[-FAJA,C-.12],[-FAJA,C+.5],[FAJA,C+.5],[FAJA,C-.12]],g0,g1,'#c23234',L)
 if(e.eje!==undefined)for(let i=0,m=n===2?12:6;i<m;i++){const P=(j,y,r=FAJA)=>{const a=j*PI/m;return W(e.eje-r*sin(a),C+y,-r*cos(a))};quad('#c23234',P(i+1,-.12),P(i,-.12),P(i,.5),P(i+1,.5),L);cara('#a8282a',[P(i,-.12),P(i+1,-.12),W(e.eje,C-.12,0)],L)}
 yield
 // Rieles por donde corren las pinzas, y columnas de concreto en la mitad del foso.
 for(const d of [-CARRIL,CARRIL])caja(ACERO,g0,g1,C+.3,C+.5,d-.18,d+.18,L)
 for(const t of e.eje!==undefined?[e.eje+.6,e.fondo-5]:[e.fondo*.3+1.5,e.fondo-6])caja('#9d988d',t-.7,t+.7,e.anden-FOSO,C-.1,-.42,.42,L)
 yield
}
export function* estacion(k,e,n){
 const {caja,quad,W,tubo}=obra(k,e),F=e.fondo,A=e.anden,G=e.piso,w=e.W,H=e.cable+3.5,base=pie(k,e),i0=w-PARED,plana=!e.sube
 const O=BOCA+.1,techo=TECHO[e.id],piedra=e.id==='paraiso',muro=piedra?'#a39b88':HORMIGON,zoc=piedra?G+2.9:A+.85,D=plana?G+2.8:min(A-.5,G+2.75)
 if(!n){
  caja(muro,0,F,base,zoc,-w,w);caja(VIDRIO,0,F,zoc,H-.6,-w+.15,w-.15);caja(techo,-.8,F+.8,H-.6,H,-w-.6,w+.6)
  for(const t of e.bocas)caja(ROJO,...t,A-.8,e.cable+1.7,-O,O)
  return
 }
 // Zócalo: costados, fondo y el frente con sus puertas.
 for(const m of [-1,1])caja(muro,0,F,base,zoc,m>0?w-.3:-w,m>0?w:-w+.3)
 caja(muro,F-.3,F,base,A-FOSO,-w+.3,w-.3);for(const m of [-1,1])caja(muro,F-.3,F,A-FOSO,zoc,m>0?O+.35:-w+.3,m>0?w-.3:-O-.35)
 {
  let d=-w+.3;const tope=plana&&!piedra?G+3.2:zoc,tapa=(a,b)=>caja(muro,0,.3,base,tope,a,b)
  for(const [c,v] of e.puertas){tapa(d,c-v);d=c+v;caja(muro,0,.3,base,G-.03,c-v,c+v)}tapa(d,w-.3)
 }
 yield
 for(const [c,v] of e.puertas){
  const a=c-v,b=c+v,m=piedra?'#c98a35':OSCURO,s=piedra?-1.5:-.2
  const luz=piedra?1.2:undefined;caja(m,s,.32,D,D+(piedra?.55:.4),a-.3,b+.3,luz);for(const p of [a,b])caja(m,s,.32,base,D,p-.16,p+.16,luz)
  if(!plana&&A-FOSO-.01>D+.4)caja(muro,0,.3,D+.4,A-FOSO,a,b)
 }
 yield
 // Pisos: el acabado va encima y lo pone cableBolivarInterior.js.
 const P='#bcb8ae',alza=.03
 if(plana){
  caja(P,-1.1,e.eje-BOCA-.1,base,G-alza,-i0,i0,1)
  for(const m of [-1,1])caja(P,e.eje-BOCA-.1,F-.3,A-.6,A-alza,m>0?BOCA:-i0,m>0?i0:-BOCA,1)
  // Esquinas del andén que siguen la media vuelta.
  const N=n===2?8:4;for(const m of [-1,1])for(let i=0;i<N;i++){const q=j=>{const a=j*PI/2/N;return [e.eje-BOCA*sin(a),m*BOCA*cos(a)]},[t,d]=q(i),[u,f]=q(i+1),o=e.eje-BOCA-.1,l=[W(o,A-alza,d),W(t,A-alza,d),W(u,A-alza,f),W(o,A-alza,f)];quad(P,...(m>0?l.reverse():l),1)
   const v=[W(t,A-FOSO,d),W(u,A-FOSO,f),W(u,A-alza,f),W(t,A-alza,d)];quad(HORMIGON,...(m>0?v.reverse():v),1)}
  if(e.acceso){const v=e.vano+1.4,Y=(t,d)=>rampaAcceso(e,t,d)-.02;for(let i=0;i<4;i++){const a=-1.1-e.acceso+i*e.acceso/4,b=a+e.acceso/4;quad('#d3c5aa',W(a,Y(a,-v),-v),W(b,Y(b,-v),-v),W(b,Y(b,v),v),W(a,Y(a,v),v),.35);for(const d of [-v,v])caja(HORMIGON,a,b,base,Y(b,d)+.12,d<0?-v-.2:v,d<0?-v:v+.2)}}
 }else{
  const V=e.va,[g]=GRADA(e);caja(P,-1.1,V,base,G-alza,-i0,i0,1)
  for(const m of [-1,1]){
   const r=(c,t0,t1,y0,y1,d0,d1,luz=1)=>caja(c,t0,t1,y0,y1,m>0?d0:-d1,m>0?d1:-d0,luz),L=LARGOGRADA(e,m),R=V+L,[,h1]=GRADA(e,m)
   r(P,R,F-.3,A-.35,A-alza,BOCA,i0)
   const N=ceil(e.sube/.168),h=e.sube/N,q=L/N;yield
   if(n===2)for(let i=0;i<N;i++){r(i%2?'#cbc6ba':'#c2bdb1',V+i*q,V+(i+1)*q+.02,G+i*h-.14,G+(i+1)*h,g,h1,1.1);if(i%16===15)yield}
   else{const c=[W(V,G,m*g),W(R,A,m*g),W(R,A,m*h1),W(V,G,m*h1)];quad(P,...(m>0?c:c.reverse()),1.4)}
   // Muro que separa la grada de los cuartos técnicos, y el que cierra bajo el rellano.
   r(HORMIGON,V,R,base,A,g-.25,g-.02);r(HORMIGON,R-.02,R+.18,base,A-.3,g-.25,i0)
   // Donde la grada no llega al muro del costado, un murete y una losa cierran lo que sobra.
   if(h1<i0-.1){r(HORMIGON,V,R,base,A+.02,h1+.02,h1+.2);r(HORMIGON,V,V+.2,base,A-.03,h1+.2,i0);r(P,V+.2,R,A-.3,A-.03,h1+.2,i0)}
  }
  // Muro del fondo del vestíbulo: detrás quedan los cuartos técnicos, sin paso.
  // Le queda abierta la ventana de la taquilla.
  for(const m of [-1,1])caja(HORMIGON,V,V+.2,base,A-FOSO,m>0?2.4:-g+.02,m>0?g-.02:-2.4);caja(HORMIGON,V,V+.2,base,G+.98,-2.4,2.4);caja(HORMIGON,V,V+.2,G+2.4,A-FOSO,-2.4,2.4)
 }
 caja('#7a7b7a',plana?e.eje-BOCA:.3,F,A-FOSO-.13,A-FOSO,-BOCA,BOCA,.8)
 yield
 // Costados abiertos: en el Tunal, montantes de vidriera; en las demás, tabletas con aire entre ellas.
 const vidriera=e.id==='tunal',alto=H-.7-zoc,filas=vidriera?4:n===2?9:4,tab=vidriera?.07:n===2?.24:.5
 for(const m of [-1,1]){
  for(let i=0,N=n===2?18:7;i<=N;i++){const t=.15+(F-.3)*i/N,g=vidriera&&i%3===0?.16:.045;caja(vidriera&&i%3===0?'#a5a198':GRIS,t-g,t+g,zoc,H-.6,m>0?w-.16-g:-w+.04,m>0?w-.04:-w+.16+g)}
  yield
  for(let i=0;i<filas;i++){const y=zoc+.15+i*alto/filas;caja(i%3===1?'#8fa3a6':'#c3c9c8',.1,F-.1,y,y+tab,m>0?w+.02:-w-.06,m>0?w+.06:-w-.02);if(i%3===2)yield}
  yield
 }
 // Testeros: tabletas a los lados de la boca y cenefa con el nombre.
 for(const [t,s] of [[.12,-1],[F-.12,1]]){
  const y0=s<0&&plana&&!piedra?G+3.2:zoc,l=H-.7-y0
  for(const m of [-1,1])for(let i=0;i<filas;i++){const y=y0+.15+i*l/filas,a=s<0&&plana?0:O+.35,z=w-.2;caja('#c3c9c8',t-.03,t+.03,y,y+tab,m>0?a:-z,m>0?z:-a)}
  for(const d of s<0&&plana?[-w+.1,-O-.3,0,O+.3,w-.1]:[-w+.1,-O-.3,O+.3,w-.1])caja(OSCURO,t-.12,t+.12,s<0&&!plana?A+.85:y0,H-.6,d-.12,d+.12)
  caja(OSCURO,t-.14,t+.14,H-1.55,H-.6,-w,w);yield
 }
 // Cubierta. La del Mirador es facetada, con la cumbrera en diagonal.
 if(piedra){
  const L=[[-1.2,-w-1],[F+1.2,-w-1],[F+1.2,w+1],[-1.2,w+1]],c=[[9,2.4],[F-8,-2.4]],y=H-.55,Y=H+2.1,q=([t,d],h)=>W(t,h,d),tri=(co,a,b,g)=>{const p=signoCara(e,[a,b,g]);k.b.face('solid',p,co,uv(p))}
  caja(techo,-1.2,F+1.2,H-.65,H-.5,-w-1,w+1)
  tri('#33454e',q(L[0],y),q(c[0],Y),q(L[3],y));tri('#465d67',q(L[3],y),q(c[0],Y),q(c[1],Y));tri('#3b4f58',q(L[3],y),q(c[1],Y),q(L[2],y));tri('#2f4049',q(L[2],y),q(c[1],Y),q(L[1],y));tri('#435862',q(L[1],y),q(c[1],Y),q(c[0],Y));tri('#384b54',q(L[1],y),q(c[0],Y),q(L[0],y))
 }else{caja('#8e9496',-.9,F+.9,H-.6,H-.02,-w-.7,w+.7);caja(techo,-.8,F+.8,H-.03,H,-w-.6,w+.6);if(n===2)for(let t=2;t<F;t+=4)caja(techo,t-.05,t+.05,H,H+.09,-w-.6,w+.6)}
 yield
 yield* casco(k,e,n)
 // Bandeja con baranda bajo la boca, y la columna que la sostiene. En el Tunal la boca sale a ras de tierra, sobre gravilla cercada.
 for(const [t0,t1] of e.bocas)if(e.id!=='tunal'){
  yield
  caja(ACERO,t0,t1,A-.62,A-FOSO,-O,O)
  for(const m of [-1,1])for(const y of [.35,.8]){tubo(ACERO,[t0,A+y,m*O],[t1,A+y,m*O],.03);for(const t of [t0+.1,(t0+t1)/2,t1-.1])tubo(ACERO,[t,A-FOSO,m*O],[t,A+.8,m*O],.03)}
 }
 for(const [t,d,r] of e.columnas){const [x,z]=e.L.xz(e.s(t),d),y=k.altura(x,z);k.b.rod('solid','#9b978d',[x,-.6,z],[x,e.cable+.45-y,z],r*1.15,r*.85,8)}
 yield
 if(e.cerca){
  const [a,b,c]=e.cerca,Y=(t,d)=>k.altura(...e.L.xz(e.s(t),d)),paso=n===2?.3:1.2
  const lado=(t0,d0,t1,d1)=>{const N=ceil(hypot(t1-t0,d1-d0)/2.4);for(let i=0;i<N;i++){const q=j=>[t0+(t1-t0)*j/N,d0+(d1-d0)*j/N],[t,d]=q(i),[u,f]=q(i+1),y=Y(t,d),z=Y(u,f);for(const h of [.3,1.5])tubo('#8d9496',[t,y+h,d],[u,z+h,f],.03,.03,4);tubo('#747b7e',[t,y-.2,d],[t,y+1.6,d],.045,.045,5);for(let g=paso;g<2.3;g+=paso){const s=g/2.4;tubo('#8d9496',[t+(u-t)*s,y+(z-y)*s+.3,d+(f-d)*s],[t+(u-t)*s,y+(z-y)*s+1.5,d+(f-d)*s],.013,.013,4)}}}
  lado(a,-c,b,-c);yield;lado(b,-c,b,c);yield;lado(b,c,a,c);yield
  // Gravilla.
  for(let t=a;t<b-.1;t+=(b-a)/4)for(const d of [-c,0]){const u=t+(b-a)/4,h=(t,d)=>W(t,Y(t,d)+.235,d);quad('#a99c84',h(t,d),h(u,d),h(u,d+c),h(t,d+c))}
 }
 yield
 if(n===2)yield* nombres(k,e,H,D)
}
// Renglón en letras de trazo, palabra por palabra para no cargar un solo turno. Alineado a la izquierda desde x, o centrado.
export function* renglon(l,texto,{x=0,y=0,alto,peso=.15,color,d,centro=false}){
 let u=centro?x-anchoDe(texto)*alto/2:x
 for(const t of texto.split(' ')){palabra(l,t,{x:u,y,alto,peso,color,d,izq:true});u+=(anchoDe(t)+.1+.34+.1)*alto;yield}
}
// Nombre de la estación en la cenefa y sobre cada puerta, con el emblema de TransMilenio dibujado.
function* nombres(k,e,H,D){
 const {plano,quad}=obra(k,e)
 const lamina=q=>(pts,c,s)=>{const p=pts.map(([u,v])=>q(u,v,s));k.b.face('solid',p,'#'+(typeof c==='number'?c.toString(16).padStart(6,'0'):c.slice(1)),uv(p))}
 for(const [t,h] of [[-.05,-1],[e.fondo+.05,1]]){
  const q=lamina(plano(t,0,H-1.44,h));emblema(q,-3.6,.02,.7,'#f1efe9',.03);yield
  yield* renglon(q,e.nombre,{x:-2.7,y:.08,alto:.55,color:'#f1efe9',d:.03})
 }
 for(const [c] of e.puertas)yield* tablero(k,e,e.id==='paraiso'?-1.53:-.32,c,D-.02,-1,'Estación '+e.nombre,'calMonserrate')
}
// Tablero de la entrada: emblema en negro, nombre sobre gris y franja verde limón.
export function* tablero(k,e,t,d,y,hacia,texto,M='solid'){
 const {plano}=obra(k,e),q=plano(t,d,y,hacia),lamina=(pts,c,s)=>{const p=pts.map(([u,v])=>q(u,v,s));k.b.face(M,p,typeof c==='number'?'#'+c.toString(16).padStart(6,'0'):c,M==='solid'?uv(p):p.flatMap(()=>[2.2,0]))}
 const l=anchoDe(texto)*.3+.9,a=-l/2,b=l/2,r=(c,u,v,w,h,s)=>lamina([[u,v],[w,v],[w,h],[u,h]],c,s)
 r('#2a2d30',a-.05,-.03,b+.05,.63,0);r('#c9ccca',a+.62,.16,b,.6,.012);r('#a9c23a',a+.62,0,b,.16,.012);emblema(lamina,a+.31,.08,.44,'#f4f4f2',.02)
 yield
 yield* renglon(lamina,texto,{x:a+.76,y:.27,alto:.24,color:'#26292c',d:.026})
}
// Emblema de TransMilenio: marco abierto, travesaño que se sale en punta a los dos lados y el asta como una hoja.
export function emblema(l,x,y,h,c,s){
 const p=(q)=>l(q.map(([u,v])=>[x+(u-.5)*h,y+v*h]),c,s),g=.045
 p([[.08,0],[.92,0],[.92,g],[.08,g]]);p([[.08,g],[.08+g,g],[.08+g,.8],[.08,.8]]);p([[.92-g,g],[.92,g],[.92,.7],[.92-g,.7]])
 p([[-.06,.9],[.5,.86],[.5,.95],[-.04,1]]);p([[.5,.86],[1.08,.72],[1.0,.84],[.5,.95]]);p([[.47,.62],[.44,.4],[.47,.16],[.52,.4]]);p([[.47,.62],[.52,.4],[.6,.7]])
}
const signoCara=(e,p)=>e.entra>0?p:p.reverse()
// Media boca: hasta dónde llega el foso a cada lado.
export const BOCA=CARRIL+1.01
// Bocas rojas [t0,t1] y columnas [t,d,radio] que chocan afuera de la nave. cerca: [t0,t1,medio ancho] del cercado de gravilla.
for(const e of estaciones){
 const dentro=e.vuelta===undefined;e.bocas=[[e.fondo-.3,e.fondo+6]];e.columnas=[[e.fondo+3.2,0,.6]]
 if(dentro){e.bocas.push([-3.6,.3])}
 if(e.id==='tunal')e.cerca=[e.fondo,e.fondo+16.5,6]
}
export function murosEstacion(e,rect){
 const r=(t0,t1,d0,d1)=>{const L=Math.abs(t1-t0),n=e.id==='manitas'&&L>4?18:1;for(let i=0;i<n;i++){const a=e.s(t0+(t1-t0)*i/n),b=e.s(t0+(t1-t0)*(i+1)/n),[x,z]=e.L.xz(a,(d0+d1)/2),[X,Z]=e.L.xz(b,(d0+d1)/2);rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),abs(d1-d0),atan2(Z-z,X-x),0,false)}}
 r(0,e.fondo,e.W-.3,e.W);r(0,e.fondo,-e.W,-e.W+.3);r(e.fondo-.3,e.fondo,-e.W,e.W)
 let d=-e.W;for(const [c,v] of e.puertas){r(0,.3,d,c-v);d=c+v}r(0,.3,d,e.W)
 for(const [t,d,q] of e.columnas)r(t-q,t+q,d-q,d+q)
 if(e.cerca){const [a,b,c]=e.cerca;r(a,b,-c-.06,-c+.06);r(a,b,c-.06,c+.06);r(b-.06,b+.06,-c,c)}
 if(e.acceso){const v=e.vano+1.4;for(const m of [-1,1])r(-1.1-e.acceso,-1.1,m*v,m*(v+.2))}
}
export const enPlanta=(e,x,z,m=0)=>{const [s,d]=e.L.sd(x,z);return s>e.s0-m&&s<e.s1+m&&abs(d)<e.W+m}

// ---------- Escalinata pintada del Mirador ----------
const PINTURA=['#3f6f92','#4c8f80','#b0607a','#705a8a','#c08850','#5a96a6','#83a062','#a04f60']
// El rellano queda hasta 3 m sobre la ladera: murete a cada lado, de la última grada al muro de la estación. [z, hacia afuera, x final]
const MURETES=[[ESCALINATA[2],-1,-4042.9],[ESCALINATA[3],1,-4039.4]]
export function* escalinata(k,n){
 const [x0,x1,z0,z1]=ESCALINATA,A=k.altura,lados=n===2?8:4,q=(z1-z0)/lados,c=(co,p,m='solid')=>{const r=p.map(([x,y,z])=>[x,y-A(x,z),z]);k.b.face(m,r,co,uv(p))}
 const Y=(x,z)=>cotaEscalinata(x,z,A)
 for(let i=0;i<17;i++)for(let j=0;j<lados;j++){
  const a=x0+i*HUELLA,b=a+HUELLA,p=z0+j*q,r=p+q,y=[p,r].map(z=>Y(a+.01,z)),f=[p,r].map(z=>i?Y(a-.01,z):A(a,z)-.3)
  // Bandas diagonales: el color corre un puesto por grada.
  c((i+j)%3?'#b9a79c':'#a98274',[[a,y[0],p],[a,y[1],r],[b,y[1],r],[b,y[0],p]],'pavers')
  if(y[0]-f[0]>.02||y[1]-f[1]>.02)c(PINTURA[(i+j*2+(j>>1))%PINTURA.length],[[a,f[0],p],[a,f[1],r],[a,y[1],r],[a,y[0],p]])
  if(i%3===2&&j===lados-1)yield
 }
 const y=ESCALINATA[5]-.006;for(let j=0;j<4;j++){const p=z0+j*(z1-z0)/4,r=p+(z1-z0)/4;c('#b3796a',[[x1,y,p],[x1,y,r],[RELLANO-2.5,y,r],[RELLANO-2.5,y,p]],'pavers')}
 for(const [z,s,xf] of MURETES){
  const h=ESCALINATA[5]+.45,m=ceil((xf-x1)/3),o=z+s*.22;for(let i=0;i<m;i++){const a=x1+(xf-x1)*i/m,b=x1+(xf-x1)*(i+1)/m;for(const [e,f] of [[o,s],[z,-s]]){const p=[[a,min(A(a,e),y)-.4,e],[b,min(A(b,e),y)-.4,e],[b,h,e],[a,h,e]];c('#b9a88f',f>0?p:p.reverse())}const w=[[a,h,max(z,o)],[b,h,max(z,o)],[b,h,min(z,o)],[a,h,min(z,o)]];c('#cbbfae',w)}
 }
 yield
 // Costados: muro bajo hacia el museo y mural de casitas hacia la calle de arriba.
 for(const [z,s] of [[z0,-1],[z1,1]])for(let i=0;i<8;i++){
  if(i%4===0)yield
  const a=x0+i*2,b=a+2,f=x=>max(Y(x,z-s*.05),A(x,z)),g=s>0?1.5:.45,h=[f(a),f(b)]
  const lo=[A(a,z)-.4,A(b,z)-.4];for(const [e,m] of [[z+s*.22,s],[z,-s]]){const p=[[a,lo[0],e],[b,lo[1],e],[b,h[1]+g,e],[a,h[0]+g,e]];c(s>0&&m<0?'#d9c9a8':'#b9a88f',m>0?p:p.reverse())}
  c('#cbbfae',s>0?[[a,h[0]+g,z+.22],[b,h[1]+g,z+.22],[b,h[1]+g,z],[a,h[0]+g,z]]:[[a,h[0]+g,z],[b,h[1]+g,z],[b,h[1]+g,z-.22],[a,h[0]+g,z-.22]])
  // Casas del barrio en el mural, que mira a la escalinata.
  if(s>0&&n)for(let j=0;j<3;j++){const u=a+.08+j*.64,l=(h[0]+h[1])/2+.12,t=.5+((i*3+j*5)%4)*.2,e=z-.012-j*.002,co=PINTURA[(i*3+j)%8];c(co,[[u+.56,l,e],[u,l,e],[u,l+t,e],[u+.56,l+t,e]]);c('#f0e4c8',[[u+.36,l+t*.5,e-.006],[u+.2,l+t*.5,e-.006],[u+.2,l+t*.8,e-.006],[u+.36,l+t*.8,e-.006]])}
 }
 yield
}
export function murosEscalinata(rect){const [x0]=ESCALINATA;for(const [z,s,xf] of MURETES)rect((x0+xf)/2,z+s*.11,xf-x0,.22,0,0,false)}

// ---------- Línea ----------
const celda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const sectores=new Map(),en=(x,z)=>{const id=celda(x,z);if(!sectores.has(id))sectores.set(id,{cables:[],pilas:[]});return sectores.get(id)}
for(const t of tramos){
 const q=ceil(t.l/13);for(let j=0;j<q;j++){const [x,,z]=colgado(t,(j+.5)/q,0);en(x,z).cables.push([t,j/q,(j+1)/q])}
 if(!estaciones.some(e=>enPlanta(e,t.a[0],t.a[1],1)))en(t.a[0],t.a[1]).pilas.push(t)
}
export const celdasLinea=[...sectores.keys()]
export const pilonas=[...sectores.values()].flatMap(s=>s.pilas.map(t=>[t.a[0],t.a[1]]))
export function* linea(k,id,n){
 const q=sectores.get(id);if(!q)return
 const v=([x,y,z])=>[x,y-k.altura(x,z),z];let i=0
 for(const [t,a,b] of q.cables){
  for(const s of [-CARRIL,CARRIL])k.b.rod('solid',OSCURO,v(colgado(t,a,s)),v(colgado(t,b,s)),n?.036:.055,n?.036:.055,4)
  if(++i%9===0)yield
 }
 yield
 for(const t of q.pilas){pilona(k,t,n);yield}
}
// Base de la pilona: la de la Calle 67C Bis cabe apenas entre la calzada y la plaza.
const zapata=([x,z])=>abs(x+3201.7)<1&&abs(z-16846.3)<1?[1.5,1.5]:[3.5,3]
export function murosPilonas(id,rect){for(const {a,b} of sectores.get(id)?.pilas??[]){const [l,w]=zapata(a);rect(a[0],a[1],l,w,atan2(b[1]-a[1],b[0]-a[0]),0,false)}}
function pilona(k,{a,b},n){
 const [x,z,h]=a,m=k.marco(x,z,atan2(b[1]-z,b[0]-x)),y=k.altura(x,z)
 {const [l,w]=zapata(a);m.caja(GRIS,0,y-.5,0,l,1.44,w)}
 m.tramo(GRIS,0,y-.12,0,0,h-.35,0,.8,.325,8)
 m.caja(ACERO,0,h-1.1,0,1.68,.54,5.5)
 if(!n)return
 m.tramo(ACERO,0,h-4.6,0,0,h-1.1,2.5,.12)
 m.tramo(ACERO,0,h-4.6,0,0,h-1.1,-2.5,.12)
 for(const s of [-1,1]){
  // Balancín con sus poleas, por dentro del cable: las cabinas pasan por fuera.
  m.caja(ACERO,0,h-.5,s*(CARRIL-.28),6.3,.24,.2)
  for(let u=-2.65;u<2.7;u+=.87)m.tramo(OSCURO,u,h-.24,s*(CARRIL-.2),u,h-.24,s*(CARRIL-.02),.2,.2,8)
 }
 if(n===2)for(let j=y+.45;j<h-1.6;j+=.38)m.tramo(CLARO,-.18,j,.87,.24,j,.87,.027)
}
