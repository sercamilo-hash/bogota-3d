// Piezas comunes de los sitios de Suba oriental: pisos pegados a la ladera, terrazas redondas, peldaños, cercas, bancas y tableros.
// Todas reciben k, que reúne nacional.js y parquesSalitre.js. No crean materiales.
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {celdaDe,dentro} from './almacenesMarcas.js'
export {borde,centro,desde,entre,horario,celdaDe,dentro}
const {hypot,atan2,ceil,round,max,min,cos,sin,PI,floor,abs}=Math
export const LAD='ladrilloFoto',LADRILLO='#b0664a'
export const equipo=(b,altura,T,n,mats)=>({...herramientas(b,altura,T),...tools(b,altura,T,n),b,altura,T,n,mats})
export const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
export const rgb=c=>typeof c==='number'?c:parseInt(c.slice(1),16)
export const largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
export const aSegmento=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
export const aLinea=(x,z,l)=>{let m=1e9;for(let i=1;i<l.length;i++)m=min(m,aSegmento(x,z,l[i-1],l[i]));return m}
export const partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
export const porCelda=(lista,donde)=>{const m=new Map();for(const q of lista){const id=celdaDe(donde(q));if(!m.has(id))m.set(id,[]);m.get(id).push(q)}return m}
// Curva suave por los puntos dados, para que las trochas no quiebren.
export function curva(p,paso=5){
 const o=[p[0]]
 for(let i=0;i<p.length-1;i++){const a=p[max(0,i-1)],b=p[i],c=p[i+1],d=p[min(p.length-1,i+2)],n=max(1,round(largo(b,c)/paso));for(let j=1;j<=n;j++){const t=j/n,f=e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t*t+(3*b[e]-a[e]-3*c[e]+d[e])*t*t*t);o.push([+f(0).toFixed(2),+f(1).toFixed(2)])}}
 return o
}
// Bordes a inglete de una cinta de ancho w.
export function bordes(p,w){
 return p.map((q,i)=>{const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)],l=largo(a,b)||1,u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,W=(typeof w==='function'?w(i):w)/2;return [[q[0]+v*W,q[1]-u*W],[q[0]-v*W,q[1]+u*W]]})
}
const uvs=q=>{const x0=32*round(q[0][0]/32),z0=32*round(q[0][1]/32);return q.flatMap(([x,z])=>[(x-x0)/2,(z-z0)/2])}
// Un cuadro o triángulo mirando hacia arriba. h: metros sobre el terreno, o función de cada punto.
export function cuadro(k,q,h,c,m='paving'){
 if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])>0)q=[...q].reverse()
 k.b.face(m,q.map(p=>[p[0],typeof h==='function'?h(...p):h+k.cota(p),p[1]]),c,uvs(q))
}
/** Cinta pegada a la ladera, en tramos cortos. c puede ser función del tramo. */
export function* cinta(k,p,w,h,c,m='paving',paso=k.n===2?5:k.n?12:30){
 const l=[p[0]];for(const [,b] of partir(p,paso))l.push(b)
 const e=bordes(l,w),f=k.n===2&&w>3?2:1
 for(let i=1;i<l.length;i++){for(let j=0;j<f;j++)cuadro(k,[entre(...e[i-1],j/f),entre(...e[i-1],(j+1)/f),entre(...e[i],(j+1)/f),entre(...e[i],j/f)],h,typeof c==='function'?c(i):c,m);if(i%14===0)yield}
 yield
}
/** Polígono pegado a la ladera. */
export function* suelo(k,q,h,c,m='paving',paso=[26,14,6][k.n]){
 const cola=k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i]));let n=0
 while(cola.length){
  const t=cola.pop(),l=t.map((a,i)=>largo(a,t[(i+1)%3])),j=l.indexOf(max(...l))
  if(l[j]>paso){const a=t[j],b=t[(j+1)%3],d=t[(j+2)%3],o=entre(a,b,.5);cola.push([a,o,d],[o,b,d]);continue}
  cuadro(k,t,h,c,m);if(++n%60===0)yield
 }
 yield
}
export const enCirculo=(c,r,t)=>[c[0]+r*cos(t),c[1]+r*sin(t)]
/** Corona entre r0 y r1. */
export function* corona(k,c,r0,r1,h,col,m='paving',N=[10,20,36][k.n]){
 const f=max(1,k.n===2?ceil((r1-r0)/5):1)
 for(let j=0;j<f;j++){const a=r0+(r1-r0)*j/f,b=r0+(r1-r0)*(j+1)/f;for(let i=0;i<N;i++){const s=i*2*PI/N,t=(i+1)*2*PI/N,q=[enCirculo(c,b,s),enCirculo(c,b,t),enCirculo(c,a,t),enCirculo(c,a,s)];cuadro(k,a<.01?q.slice(0,3):q,h,typeof col==='function'?col(i):col,m)}yield}
}
/** Peldaños de adorno sobre una cinta en pendiente: el pie va por el terreno y cada uno sobresale unos centímetros. */
export function* peldaños(k,p,w,paso,c,alto=.1,hondo=.34){
 if(k.n<2)return
 let s=0,q=paso/2,n=0
 for(let i=1;i<p.length;i++){
  const a=p[i-1],b=p[i],l=largo(a,b),g=atan2(b[1]-a[1],b[0]-a[0]),pend=abs(k.altura(...a)-k.altura(...b))/(l||1)
  for(;q<s+l;q+=paso){if(pend<.1)continue;const [x,z]=entre(a,b,(q-s)/l);k.b.box('solid',rgb(c),x,.19+alto/2,z,hondo,alto,w,g);if(++n%24===0)yield}
  s+=l
 }
 yield
}
/** Cerca de reja o malla entre dos puntos, por tramos que siguen el terreno. */
export function reja(k,a,b,h,c,{zocalo=.25,muro='#a9a69c',t='reja'}={}){
 const n=k.n,m=max(1,ceil(largo(a,b)/(n===2?4:10)));if(!n)return
 for(let i=0;i<m;i++){
  const p=entre(a,b,i/m),q=entre(a,b,(i+1)/m),l=largo(p,q),P=(e,y)=>[e[0],y,e[1]],col=rgb(c)
  if(n===2&&zocalo)k.b.box('solid',rgb(muro),(p[0]+q[0])/2,zocalo/2-.2,(p[1]+q[1])/2,l,zocalo+.4,.16,atan2(q[1]-p[1],q[0]-p[0]))
  if(k.mats?.cerca){const w=t==='malla'?16:0;k.b.face('cerca',[P(p,zocalo),P(q,zocalo),P(q,h),P(p,h)],col,[32,w,l+32,w,l+32,w+h-zocalo,32,w+h-zocalo])}
  for(const y of n===2?[zocalo+.05,h-.04]:[h-.04])k.b.rod('solid',col,P(p,y),P(q,y),.03,.03,4)
  k.b.rod('solid',col,P(p,-.2),P(p,h+.03),.045,.045,4)
  if(n===2&&!k.mats?.cerca)for(let s=.5;s<l;s+=.5){const e=entre(p,q,s/l);k.b.rod('solid',col,P(e,zocalo),P(e,h),.015,.015,4)}
 }
}
/** Muro que baja con el terreno, con remate. */
export function muro(k,a,b,h,c,{m='solid',e=.24,remate='#8f8c84',zocalo,hz=.8,franja}={}){
 const n=max(1,ceil(largo(a,b)/(k.n===2?6:14))),g=atan2(b[1]-a[1],b[0]-a[0])
 for(let i=0;i<n;i++){
  const p=entre(a,b,i/n),q=entre(a,b,(i+1)/n),l=largo(p,q),[x,z]=entre(p,q,.5),u=(q[0]-p[0])/l,v=(q[1]-p[1])/l
  const P=(f,y,o)=>[f[0]-v*o,y,f[1]+u*o]
  for(const s of [1,-1]){const o=e/2*s,A=s>0?p:q,B=s>0?q:p;k.b.face(m,[P(A,-.6,o),P(B,-.6,o),P(B,h,o),P(A,h,o)],c,[0,0,l/2,0,l/2,(h+.6)/2,0,(h+.6)/2])
   if(k.n&&zocalo)k.b.face('solid',[P(A,-.5,o*1.12),P(B,-.5,o*1.12),P(B,hz,o*1.12),P(A,hz,o*1.12)],zocalo)
   if(k.n&&franja)k.b.face('solid',[P(A,h-.45,o*1.1),P(B,h-.45,o*1.1),P(B,h-.2,o*1.1),P(A,h-.2,o*1.1)],franja)}
  if(k.n)k.b.box('solid',rgb(remate),x,h+.05,z,l+.02,.1,e+.12,g)
 }
}
export function banca(k,x,z,f,c='#7a5a3c',pie='#8f8b81'){
 const P=(u,v)=>[x+u*cos(f)-v*sin(f),z+u*sin(f)+v*cos(f)],caja=(co,u,y,v,w,h,d)=>{const [X,Z]=P(u,v);k.b.box('solid',rgb(co),X,y,Z,w,h,d,f)}
 caja(c,0,.62,0,1.8,.08,.45);caja(c,0,.98,.24,1.8,.36,.06);for(const u of [-.7,.7])caja(pie,u,.3,0,.14,.6,.4)
}
export function farol(k,x,z,h=5){
 const b=k.b;b.rod('solid',0x54616a,[x,-.3,z],[x,h,z],.09,.06,k.n===2?7:4);if(k.n<2)return
 b.rod('solid',0x54616a,[x,h-.05,z],[x+.7,h+.12,z],.04,.04,4);b.box('solid',0x3b4247,x+.85,h+.13,z,.62,.12,.26);b.box('solid',0xe9e6d8,x+.85,h+.05,z,.5,.04,.2)
}
/** Tablero de madera con dos parales y techito; dibujo(P) pinta la cara, con u de -1 a 1 y v de 0 a 1. */
export function tablero(k,x,z,f,w,h,y,fondo,dibujo,parales='#6b4e34'){
 const b=k.b,u=cos(f),v=sin(f),P=(s,e,o=0)=>[x+u*s-v*o,e,z+v*s+u*o]
 for(const s of [-w/2-.06,w/2+.06])b.rod('solid',rgb(parales),P(s,-.4),P(s,y+h+.25),.07,.07,k.n===2?6:4)
 b.box('solid',rgb(parales),...P(0,y+h/2),w,h,.07,f)
 if(k.n<1)return
 for(const o of [.045,-.045]){const q=[P(-w/2+.05,y+.05,o),P(w/2-.05,y+.05,o),P(w/2-.05,y+h-.05,o),P(-w/2+.05,y+h-.05,o)];b.face('solid',o<0?q.reverse():q,fondo)}
 for(const o of [-.22,.22])b.face('solid',[P(-w/2-.2,y+h+.18,o),P(w/2+.2,y+h+.18,o),P(w/2+.2,y+h+.36,0),P(-w/2-.2,y+h+.36,0)],'#5b4130')
 if(k.n===2)dibujo?.((s,t,o=.06)=>P(s*w/2,y+t*h,o))
}
/** Figuras de almacenesMarcas.js sobre un tablero. */
export function pintar(k,P,lista,{x=0,y=.5,e=.1,o=.06}={}){
 for(const [c,p,capa=0] of lista){const q=p.map(([a,b])=>P(x+a*e,y+b*e,o+capa*.004));if(q.length===4||q.length===3)k.b.face('solid',q,c);else for(let i=1;i<q.length-1;i++)k.b.face('solid',[q[0],q[i],q[i+1]],c)}
}
// Cara vertical cuyo frente mira hacia d: los ladrillos sólo se ven por un lado.
export function hacia(b,m,q,c,[x,z],uv=[0,0,1,0,1,1,0,1]){
 const [A,B,,D]=q,nx=(B[1]-A[1])*(D[2]-A[2])-(B[2]-A[2])*(D[1]-A[1]),nz=(B[0]-A[0])*(D[1]-A[1])-(B[1]-A[1])*(D[0]-A[0])
 if(nx*x+nz*z<0){q=[q[1],q[0],q[3],q[2]];uv=[uv[2],uv[3],uv[0],uv[1],uv[6],uv[7],uv[4],uv[5]]}
 b.face(m,q,c,uv)
}
