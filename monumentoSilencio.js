// Monumento al Silencio, o «16 Torres»: Eduardo Ramírez Villamizar, 1973, en la parte alta del Parque Nacional.
// Dieciséis torres de concreto en cuadrícula de cuatro por cuatro. Se camina por los pasillos entre ellas.
// Medidas, vía, senderos y árboles en monumentoSilencioDatos.js; el tanque vecino, en monumentoSilencioTanque.js; la cima, en source/monumentoSilencio/relieve.mjs.
import {altura,cargarPagina} from './relieve.js'
import {pisosCerro} from './pisosCerro.js'
import {CENTRO,EJE_L,EJE_R,aMundo,aLocal,TORRE,LOSA,PISO,torres,vias,sendas,parches,trazo,cerca,dentro,ANILLO,arboles,vistas,TANQUE} from './monumentoSilencioDatos.js'
import {dibujarTanque,murosTanque,enExplanada,junto} from './monumentoSilencioTanque.js'
const {abs,min,max,hypot,ceil,floor,sin,atan2}=Math
export const celdasSilencio=['9_24','9_25']
const celda=(x,z)=>Math.round(x/256)+'_'+floor((z+243)/256)
const {paso,lado,pilar,alto,umbral,dintel}=TORRE,M=lado/2

// Desde el borde de la vía hacia afuera: al norte y al sur del portón.
const REJA=[[[2196.1,6268],[2196.4,6261],[2197.7,6253.8]],[[2201.4,6269],[2200.8,6276.2]]]
// --- Piso y choques --------------------------------------------------------------------------------
const enLosa=(x,z,m=0)=>{const [l,r]=aLocal(x,z);return abs(l)<LOSA[0]/2+m&&abs(r)<LOSA[1]/2+m}
// Las ranuras de cada torre miden 37 cm: nadie cabe, así que choca la torre entera.
function choca(x,z,r,y){
 if(y>PISO+alto)return false
 const [l,e]=aLocal(x,z)
 return torres.some(([a,b])=>hypot(max(0,abs(l-a)-M),max(0,abs(e-b)-M))<r)
}
const MEDIO=hypot(...LOSA)/2
pisosCerro.push({x0:CENTRO[0]-MEDIO,x1:CENTRO[0]+MEDIO,z0:CENTRO[1]-MEDIO,z1:CENTRO[1]+MEDIO,
 piso:(x,z,y)=>enLosa(x,z)&&abs(y-PISO)<.6?PISO:null,choca,camara:(x,z,r,ojos)=>choca(x,z,r,ojos)})
export const sustituye=id=>id===TANQUE
export const prepararCelda=()=>cargarPagina(...CENTRO)
export function murosMonumento(id,rect){
 if(id===celda(...CENTRO))for(const [l,r] of torres){const [x,z]=aMundo(l,r);rect(x,z,lado,lado,atan2(EJE_L[1],EJE_L[0]),0,false)}
 if(id==='9_24')murosTanque(rect)
 if(id==='9_25')for(const q of REJA)for(let i=1;i<q.length;i++){const [a,b]=[q[i-1],q[i]];rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),.12,atan2(b[1]-a[1],b[0]-a[0]))}
}
// La cima es un prado abierto. Dentro del anillo de la vía, los árboles del relleno se cambian por los de la ortofoto.
export function arboladoOnce(id,d){
 if(!celdasSilencio.includes(id))return
 const estorba=(x,z)=>cerca(vias,x,z,1.2)||cerca(sendas,x,z,.8)||enExplanada(x,z)||junto(x,z)||cerca(vistas,x,z)
 d[3]=d[3].filter(([x,z])=>!dentro(ANILLO,x,z)&&!estorba(x,z)&&!arboles.some(a=>hypot(a[0]-x,a[1]-z)<5))
 for(const a of arboles)if(celda(a[0],a[1])===id)d[3].push([...a])
 const previo=d[0].sinAnden
 d[0].sinAnden=(x,z)=>previo?.(x,z)||enLosa(x,z,.1)||cerca(vias,x,z,.2)||cerca(sendas,x,z,-.1)||enExplanada(x,z)
}

// --- Dibujo ----------------------------------------------------------------------------------------
const azar=(a,b)=>{const v=sin(a*127.1+b*311.7)*43758.5453;return v-floor(v)}
const hex=(r,g,b)=>[r,g,b].reduce((s,v)=>s*256+max(0,min(255,Math.round(v))),0)
// Concreto abujardado: gris, con verdín abajo, chorreado oscuro y algo de liquen arriba. La lámina tira a oliva: el azul la compensa.
const CAPAS=[[0,74,81,75],[.3,90,95,92],[1,115,118,125],[3,127,130,139],[4.8,115,118,125],[5.8,91,93,97],[6.2,87,88,84],[6.5,101,98,86]]
// Franja de la lámina sin juntas de formaleta, en vaivén cada metro para que no se note la costura.
const VAIVEN=1.02,franja=y=>{const t=(y/VAIVEN)%2;return .4+.21*(t>1?2-t:t)}
function concreto(y,s,sombra=1){
 let k=1;while(k<CAPAS.length-1&&y>CAPAS[k][0])k++
 const a=CAPAS[k-1],b=CAPAS[k],t=max(0,min(1,(y-a[0])/(b[0]-a[0]))),f=(.93+.13*s)*sombra
 return hex(...[1,2,3].map(i=>(a[i]+(b[i]-a[i])*t)*f))
}
const DIR=[[1,0],[0,1],[-1,0],[0,-1]]
// k recibe puntos [l, r, y] con y desde la losa.
function torre(k,[a,b,i,j],n){
 const s=azar(i+1,j+5),c=M-pilar/2,p=pilar/2,cortes=n>1?[0,.3,...[1,2,3,4,5,6].map(i=>i*VAIVEN),alto]:n?[0,1,5.2,alto]:[0,alto],tono=(u,v)=>s+(n?azar(a*9+u*3,b*7+v*5)*.9-.45:0)
 const cara=(l,r,u,v,w,y0,y1,som)=>{// Paño vertical centrado en (l,r), con normal (u,v) y ancho w.
  const P=(e,y)=>[l-v*e*w/2,r+u*e*w/2,y];k([P(-1,y0),P(1,y0),P(1,y1),P(-1,y1)],[y0,y0,y1,y1].map(y=>concreto(n?y:y?5.4:1.6,tono(u+l,v+r),som)),[u,v,0],n>1)
 }
 const tapa=(l,r,wl,wr,y,som=1,arriba=1)=>k([[l-wl/2,r-wr/2,y],[l+wl/2,r-wr/2,y],[l+wl/2,r+wr/2,y],[l-wl/2,r+wr/2,y]],Array(4).fill(concreto(y,s,som)),[0,0,arriba],n>1)
 for(const e of [-1,1])for(const f of [-1,1]){
  for(const [u,v] of DIR){
   const adentro=u*e+v*f<0
   // Hacia el dintel y el umbral el pilar sólo se ve en la ranura.
   const y0=adentro&&u?umbral:0,y1=adentro&&v?alto-dintel:alto
   for(let h=1;h<cortes.length;h++){const A=max(y0,cortes[h-1]),B=min(y1,cortes[h]);if(B>A+.001)cara(a+e*c+u*p,b+f*c+v*p,u,v,pilar,A,B,adentro?.74:1)}
  }
  tapa(a+e*c,b+f*c,pilar,pilar,alto)
 }
 const hueco=lado-2*pilar
 for(const e of [-1,1]){
  for(const u of [-1,1])cara(a+e*c+u*p,b,u,0,hueco,alto-dintel,alto,u===e?1:.74)
  tapa(a+e*c,b,pilar,hueco,alto)
  for(const v of [-1,1])cara(a,b+e*c+v*p,0,v,hueco,0,umbral,v===e?1:.74)
  tapa(a,b+e*c,hueco,pilar,umbral,.9)
  if(n)tapa(a+e*c,b,pilar,hueco,alto-dintel,.5,-1)
 }
 if(n<2)return
 // Junta de vaciado en las caras de afuera y sombra en el arranque.
 const linea=(l,r,u,v,w,y,g,c)=>{const P=(e,y)=>[l+u*.004-v*e*w/2,r+v*.004+u*e*w/2,y];k([P(-1,y),P(1,y),P(1,y+g),P(-1,y+g)],Array(4).fill(c),[u,v,0])}
 for(const [u,v] of DIR){
  linea(a+u*M,b+v*M,u,v,v?lado:pilar,0,.025,0x3d3e36)
  for(const e of [-1,1]){
   const q=u?[a+u*M,b+e*c]:[a+e*c,b+v*M]
   if(u)linea(...q,u,v,pilar,0,.025,0x3d3e36)
   linea(...q,u,v,pilar,2.2+azar(i*3+e,j*7+u*2+v)*1.6,.011,0x77756c)
  }
 }
}
// La firma, en bajorrelieve sobre el umbral de la esquina sur, mirando a la ciudad. Trazos en una casilla de 2 × 3.
const LETRA={E:[[2,0,0,0],[0,0,0,3],[0,3,2,3],[0,1.5,1.6,1.5]],R:[[0,0,0,3],[0,3,1.8,3],[1.8,3,1.8,1.5],[1.8,1.5,0,1.5],[.8,1.5,2,0]],A:[[0,0,1,3],[1,3,2,0],[.4,1.1,1.6,1.1]],M:[[0,0,0,3],[0,3,1,1.2],[1,1.2,2,3],[2,3,2,0]],
 I:[[1,0,1,3]],Z:[[0,3,2,3],[2,3,0,0],[0,0,2,0]],V:[[0,3,1,0],[1,0,2,3]],L:[[0,3,0,0],[0,0,1.8,0]],1:[[1,0,1,3],[1,3,.4,2.3]],9:[[2,0,2,3],[2,3,0,3],[0,3,0,1.5],[0,1.5,2,1.5]],7:[[0,3,2,3],[2,3,.8,0]],3:[[0,3,2,3],[2,3,2,0],[2,0,0,0],[.5,1.5,2,1.5]]}
function firma(k){
 const [a,b]=torres.find(t=>t[2]===3&&t[3]===0),texto='E RAMIREZ VILLAMIZAR 1973',w=1.02/texto.length,e=w*.3,h=.024,g=.0045,r=b-M-.006
 ;[...texto].forEach((q,i)=>{for(const [x0,y0,x1,y1] of LETRA[q]??[]){
  const X=v=>a-.51+i*w+v*e,Y=v=>.13+v*h,dx=X(x1)-X(x0),dy=Y(y1)-Y(y0),l=hypot(dx,dy),u=-dy/l*g,v=dx/l*g,s=dx/l*g*.6,t=dy/l*g*.6
  k([[X(x0)+u-s,r,Y(y0)+v-t],[X(x1)+u+s,r,Y(y1)+v+t],[X(x1)-u+s,r,Y(y1)-v+t],[X(x0)-u-s,r,Y(y0)-v-t]],Array(4).fill(0x2f302b),[0,-1,0])
 }})
}
// Losa de gravilla lavada: paños de una torre cada uno, con pasto en las juntas.
function losa(k,plano,n){
 const [A,B]=[LOSA[0]/2,LOSA[1]/2],corta=t=>[-t,...[-2,-1,0,1,2].map(i=>i*paso).filter(v=>abs(v)<t-.05),t],L=n?corta(A):[-A,A],R=n?corta(B):[-B,B],g=n>1?.018:0
 for(let i=1;i<L.length;i++)for(let j=1;j<R.length;j++){const c=[0x9b9994,0x93918c,0xa19e98][floor(azar(i,j)*3)],[a,b,d,e]=[L[i-1]+g,L[i]-g,R[j-1]+g,R[j]-g];plano('cement',[[a,d,0],[b,d,0],[b,e,0],[a,e,0]],c)}
 if(g){for(const v of L.slice(1,-1))plano('grass',[[v-g,-B,-.004],[v+g,-B,-.004],[v+g,B,-.004],[v-g,B,-.004]],0x8fb487);for(const v of R.slice(1,-1))plano('grass',[[-A,v-g,-.005],[A,v-g,-.005],[A,v+g,-.005],[-A,v+g,-.005]],0x8fb487)}
 for(const [l,r,u,v,w] of [[A,0,1,0,2*B],[-A,0,-1,0,2*B],[0,B,0,1,2*A],[0,-B,0,-1,2*A]]){const P=(e,y)=>[l-v*e*w/2,r+u*e*w/2,y];k([P(-1,-.6),P(1,-.6),P(1,0),P(-1,0)],[0x64675f,0x64675f,0x8b8983,0x8b8983],[u,v,0])}
}
// Cinta de un solo color sobre el terreno.
function* cinta(b,t,q,m,h,rep,tiras,largo,color){
 const p=[];(q.eje??=trazo(q)).forEach((a,i,e)=>{if(!i){p.push(a);return}const o=e[i-1],s=max(1,ceil(hypot(a[0]-o[0],a[1]-o[1])/largo));for(let j=1;j<=s;j++)p.push([o[0]+(a[0]-o[0])*j/s,o[1]+(a[1]-o[1])*j/s])})
 const w=q.ancho/2,P=(i,g)=>{const a=p[max(0,i-1)],e=p[min(p.length-1,i+1)],l=hypot(e[0]-a[0],e[1]-a[1]),o=w*g;return [p[i][0]-(e[1]-a[1])/l*o,h,p[i][1]+(e[0]-a[0])/l*o]}
 for(let i=1;i<p.length;i++){
  if(celda((p[i][0]+p[i-1][0])/2,(p[i][1]+p[i-1][1])/2)!==t.id)continue
  for(let j=1;j<tiras.length;j++){const c=[P(i-1,tiras[j-1]),P(i-1,tiras[j]),P(i,tiras[j]),P(i,tiras[j-1])];b.face(m,c,color,c.flatMap(v=>[v[0]/rep,v[2]/rep]),c.map(()=>[0,1,0]))}
  if(i%24===0)yield
 }
}
// Tierra que se va perdiendo en el prado: el color pasa de arena a oliva hacia la orilla.
const ARENA=0xc9ab84,BORDE=0x8b9558
const tierra=(b,p,c)=>b.face('old',p,c,p.flatMap(q=>[q[0]/5.3,q[2]/5.3-32768]),p.map(()=>[0,1,0]))
function* senda(b,t,v,i,n){
 const q=[],e=v.eje??=trazo(v),paso=n>1?1:4,hierba=i>1;let c=0
 e.forEach((a,j)=>{if(!j){q.push(a);return}const o=e[j-1],s=max(1,ceil(hypot(a[0]-o[0],a[1]-o[1])/paso));for(let k=1;k<=s;k++)q.push([o[0]+(a[0]-o[0])*k/s,o[1]+(a[1]-o[1])*k/s])})
 // Orilla ondulada: ruido suave a lo largo, distinto a cada lado.
 const onda=(k,g)=>{const x=k*paso/2.6,j=floor(x),f=x-j,s=f*f*(3-2*f);return azar(j,g+i)*(1-s)+azar(j+1,g+i)*s}
 const P=(k,g)=>{const a=q[max(0,k-1)],d=q[min(q.length-1,k+1)],l=hypot(d[0]-a[0],d[1]-a[1]),m=abs(g),o=v.ancho/2*Math.sign(g)*(m<.5?0:m<1.5?.45+.4*onda(k,g):.95+.55*onda(k,g));return [q[k][0]-(d[1]-a[1])/l*o,.185+i*.003,q[k][1]+(d[0]-a[0])/l*o]}
 const centro=hierba?0xb3a672:ARENA,medio=hierba?0x9fa066:0xbda27c,tono=[BORDE,medio,centro,medio,BORDE]
 for(let k=1;k<q.length;k++){
  if(celda((q[k][0]+q[k-1][0])/2,(q[k][1]+q[k-1][1])/2)!==t.id)continue
  for(let j=1;j<5;j++)tierra(b,[P(k-1,j-3),P(k-1,j-2),P(k,j-2),P(k,j-3)],[tono[j-1],tono[j],tono[j],tono[j-1]])
  if(++c%24===0)yield
 }
}
// Mancha de tierra pelada, de orilla irregular.
function parche(b,[x,z,A,B,g],i,n){
 const t=n>1?20:10,u=Math.cos(g),v=sin(g)
 const P=(f,j)=>{const a=(j%t)*2*Math.PI/t,r=f*(1+.16*sin(2*a+i)+.12*sin(3*a+i*2.3)+.07*sin(5*a+i*4)),p=A*r*Math.cos(a),q=B*r*sin(a);return [x+p*u-q*v,.176,z+p*v+q*u]}
 for(let j=0;j<t;j++){tierra(b,[P(0,0),P(.45,j+1),P(.45,j)],[ARENA,ARENA,ARENA]);tierra(b,[P(.45,j),P(.45,j+1),P(.78,j+1),P(.78,j)],[ARENA,ARENA,0xb39d74,0xb39d74]);tierra(b,[P(.78,j),P(.78,j+1),P(1,j+1),P(1,j)],[0xb39d74,0xb39d74,BORDE,BORDE])}
}
// Reja celeste del Acueducto a los dos lados de la entrada; el portón queda abierto.
function reja(b,n){
 const tubo=(a,c,y,Y,g)=>{const l=hypot(c[0]-a[0],c[1]-a[1])||1,p=-(c[1]-a[1])/l*g,q=(c[0]-a[0])/l*g;for(const e of [-1,1]){const [u,v]=e<0?[a,c]:[c,a];b.face('solid',[[u[0]+p*e,y,u[1]+q*e],[u[0]+p*e,Y,u[1]+q*e],[v[0]+p*e,Y,v[1]+q*e],[v[0]+p*e,y,v[1]+q*e]],0x4f9fb4,[0,0,0,1,1,1,1,0],Array(4).fill([p/g*e,0,q/g*e]))}}
 for(const tramo of REJA)for(let i=1;i<tramo.length;i++){
  const [a,c]=[tramo[i-1],tramo[i]],m=max(1,ceil(hypot(c[0]-a[0],c[1]-a[1])/(n>1?.16:.6)))
  for(const y of [.35,1.95])tubo(a,c,y,y+.06,.025)
  for(let j=0;j<=m;j++){const f=j/m,x=a[0]+(c[0]-a[0])*f,z=a[1]+(c[1]-a[1])*f,g=j%m?.012:.05;tubo([x-g,z],[x+g,z],.1,2.05,g);if(!(j%m))tubo([x,z-g],[x,z+g],.1,2.1,g)}
 }
}
export function* dibujar(b,t,n){
 if(!celdasSilencio.includes(t.id))return
 const tiras=n>1?[-1,-.5,0,.5,1]:[-1,0,1]
 for(const v of vias)yield* cinta(b,t,v,'road',.2,6.3,tiras,n>1?2:n?4:8,0xb3b1aa)
 if(n>1)for(const v of vias)for(const g of [-1,1])yield* cinta(b,t,{ancho:.34,eje:orilla(v,g*(v.ancho/2+.14))},'cement',.225,2.4,[-1,1],2,0x9f9c94)
 if(n)for(const [i,v] of sendas.entries())yield* senda(b,t,v,i,n)
 if(n)for(const [i,q] of parches.entries())if(celda(q[0],q[1])===t.id)parche(b,q,i,n)
 if(n&&t.id==='9_25')reja(b,n)
 if(t.id==='9_24')yield* dibujarTanque(b,n)
 if(t.id!==celda(...CENTRO))return
 // Las celdas suman altura(x,z) a cada vértice al asentarse: aquí las cotas son absolutas.
 const pone=(m,p,c,N,uv)=>{
  const v=p.map(([l,r,y])=>[...aMundo(l,r),PISO+y]),W=[EJE_L[0]*N[0]+EJE_R[0]*N[1],N[2],EJE_L[1]*N[0]+EJE_R[1]*N[1]]
  const [e,f]=[1,2].map(i=>[v[i][0]-v[0][0],v[i][2]-v[0][2],v[i][1]-v[0][1]]),giro=(e[1]*f[2]-e[2]*f[1])*W[0]+(e[2]*f[0]-e[0]*f[2])*W[1]+(e[0]*f[1]-e[1]*f[0])*W[2]
  const q=v.map(([x,z,y],i)=>[[x,y-altura(x,z),z],uv[i],Array.isArray(c)?c[i]:c]);if(giro<0)q.reverse()
  b.face(m,q.map(a=>a[0]),Array.isArray(c)?q.map(a=>a[2]):c,q.flatMap(a=>a[1]),q.map(()=>W))
 }
 // De cerca, la lámina a escala; de lejos, una sola pasada estirada. El ancho nunca cruza sus juntas verticales.
 const ancho=(p,e)=>{const m=min(...p.map(q=>q[e])),o=.28+.2*azar(m,p[0][1-e]);return q=>o+(q[e]-m)*.4}
 const k=(p,c,N,cerca)=>{const plana=abs(N[2])>.6,u=ancho(p,plana||abs(N[0])<.6?0:1),v=plana?ancho(p,1):null;pone('cement',p,c,N,p.map(q=>[u(q),plana?.4+(v(q)-.28)*.4:cerca?franja(max(0,q[2])):.4+.21*max(0,q[2])/alto]))}
 losa(k,(m,p,c)=>pone(m,p,c,[0,0,1],p.map(([l,r])=>[.28+.4*(abs(l/paso)%1),.4+.2*(abs(r/paso)%1)])),n)
 yield
 for(const [i,q] of torres.entries()){torre(k,q,n);if(i%4===3)yield}
 if(n>1)firma(k)
}
// Las dos orillas de un trazo.
const orillas=new Map()
function orilla(v,o){
 const clave=vias.indexOf(v)+','+o;if(orillas.has(clave))return orillas.get(clave)
 const q=trazo(v).map((p,i,e)=>{const a=e[max(0,i-1)],c=e[min(e.length-1,i+1)],l=hypot(c[0]-a[0],c[1]-a[1]);return [p[0]-(c[1]-a[1])/l*o,p[1]+(c[0]-a[0])/l*o]});orillas.set(clave,q);return q
}
