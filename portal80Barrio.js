// Dos sitios del barrio junto al Portal de la 80: las casas de culata de ladrillo y teja verde de Villas del Madrigal, sobre la Carrera
// 96 A, y el CAI Quirigua, en la Transversal 94. Huellas: Catastro y © colaboradores de OpenStreetMap (ODbL). Formas y colores mirados
// en fotos de calle de 2025.
import {herramientas} from './nacional.js'
import {poner} from './almacenesMarcas.js'
import {letras} from './portal80Letras.js'
import {contiene,marco} from './portal80Plano.js'
const {abs,floor,hypot,max,min,sign}=Math
const celda=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const CELDAS=['-29_0','-29_1','-27_0']
const medio=q=>q.reduce(([a,b],[x,z])=>[a+x/q.length,b+z/q.length],[0,0])
const via=[[-7513,-81],[-7502,-70],[-7438,13],[-7413,46],[-7347,133]]
const aVia=([x,z])=>{let m=1e9;for(let i=1;i<via.length;i++){const a=via[i-1],b=via[i],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));m=min(m,hypot(x-a[0]-u*t,z-a[1]-v*t))}return m}
export const villas=[
 [2206000655,[[-7500.3,-88.3],[-7484.3,-106.1],[-7478.1,-98.1],[-7494.1,-80.4]]],[2206000656,[[-7474.4,-93.3],[-7462.1,-77.5],[-7476,-64.5],[-7488.4,-80.3]]],[2206000657,[[-7458.4,-72.8],[-7446.1,-57],[-7460,-44],[-7472.3,-59.8]]],
 [2206000659,[[-7433.4,-40.8],[-7421.6,-25.6],[-7435.5,-12.5],[-7447.4,-27.8]]],[2206000661,[[-7417.9,-20.8],[-7405.5,-5],[-7419.5,8],[-7431.8,-7.8]]],[2206004949,[[-7382.8,25.9],[-7370.6,41.6],[-7386.2,54.5],[-7398.7,39.1]]],
 [2206004950,[[-7366.8,46.6],[-7354.6,62.3],[-7370.5,74.8],[-7382.7,59.1]]],[2206004953,[[-7342,78.7],[-7329.9,94.4],[-7345.7,106.9],[-7357.9,91.2]]],[2206004955,[[-7310.8,123.7],[-7305.9,132.9],[-7327.7,144.4],[-7332.2,136.6]]]
]
const CAI={predio:2206844441,q:[[-6852.5,-94.3],[-6844.5,-91.7],[-6846.6,-84.7],[-6854.6,-87.3]],mira:[-6856,-76]}
const propios=new Set([...villas.map(v=>v[0]),CAI.predio])
export const sustituye=predio=>propios.has(predio)
// Marco de cada manzana: s a lo largo de la calle y w hacia el fondo.
const frentes=villas.map(([id,q])=>{let m=1e9,k=0;for(let i=0;i<4;i++){const d=aVia(medio([q[i],q[(i+1)%4]]));if(d<m){m=d;k=i}}const F=marco(q[k],q[(k+1)%4]),W=F.de(q[(k+2)%4])[1],D=abs(W),L=F.largo,[A,B,C,E]=[0,1,2,3].map(i=>q[(k+i)%4])
 // La huella es un poco sesgada: se interpola entre sus cuatro esquinas para que el muro quede donde choca.
 return {q,W,L,D,P:(s,w)=>[0,1].map(i=>{const a=A[i]+(B[i]-A[i])*s/L,b=E[i]+(C[i]-E[i])*s/L;return a+(b-a)*w/D})}})
function* casa(k,{q,W,L,D,P}){
 const {n,b}=k,y=min(...q.map(p=>k.altura(...p))),g=sign(W),alero=5.3,cumbre=8.1,N=max(1,Math.round(L/10)),l=L/N
 const cara=(m,p,c,uv)=>{const f=p.map(([s,w,h])=>k.punto(P(s,w),y+h));b.face(m,g>0?f:[...f].reverse(),c,uv&&(g>0?uv:[...Array(uv.length/2).keys()].reverse().flatMap(i=>[uv[2*i],uv[2*i+1]])))}
 for(let i=0;i<N;i++){
  const a=i*l,c=a+l,m=a+l/2
  // Culatas de ladrillo a la calle y al fondo, con su franja ocre.
  for(const w of [0,D]){
   // En dos piezas: el muro y el triángulo de la culata.
   for(const p of [[[a,w,-.5],[c,w,-.5],[c,w,alero],[a,w,alero]],[[a,w,alero],[c,w,alero],[m,w,cumbre]]]){const r=w?p:[...p].reverse();cara('ladrilloFoto',r,'#95523f',r.flatMap(([s,,h])=>[s/3,h/3]))}
   if(n){const o=w?D+.03:-.03,f=[[m-.45,o,0],[m+.45,o,0],[m+.45,o,cumbre-.4],[m-.45,o,cumbre-.4]];cara('solid',w?f:[...f].reverse(),'#a37a3c')
    for(const [s,h,v,t] of w?[[m-2.4,1,1.2,1.1],[m+2.4,1,1.2,1.1],[m-2.4,3.6,1.2,1.1],[m+2.4,3.6,1.2,1.1]]:[[m-2.6,.05,.95,2.15],[m+2.6,.9,1.5,1.2],[m-2.6,3.5,1.2,1.1],[m+2.6,3.5,1.2,1.1]]){const f=[[s-v/2,o,h],[s+v/2,o,h],[s+v/2,o,h+t],[s-v/2,o,h+t]];cara('solid',w?f:[...f].reverse(),h<.1?'#5a3d2c':'#3c4a52')}}
  }
  // Teja asfáltica verde a dos aguas.
  for(const [s0,s1,h0,h1] of [[a-.25,m,alero-.14,cumbre+.06],[m,c+.25,cumbre+.06,alero-.14]])cara('solid',[[s0,-.45,h0],[s0,D+.45,h0],[s1,D+.45,h1],[s1,-.45,h1]],i%2?'#55705a':'#4d6a55')
  yield
 }
 // Costados blancos con ventanas de dos pisos.
 for(const [s,d] of [[0,-1],[L,1]]){
  const f=[[s,0,-.5],[s,D,-.5],[s,D,alero],[s,0,alero]];cara('solid',d<0?f:[...f].reverse(),'#c4c1b8')
  if(n)for(let w=2;w<D-1.5;w+=n===2?4:8)for(const h of [1,3.6]){const o=s+d*.03,f=[[o,w,h],[o,w+1.5,h],[o,w+1.5,h+1.15],[o,w,h+1.15]];cara('solid',d<0?f:[...f].reverse(),'#3c4a52')}
 }
 yield
}
function* cai(k){
 const {n,b}=k,{q,mira}=CAI,c=medio(q),y=min(...q.map(p=>k.altura(...p)))+.2
 // El frente es el lado que mira a la Transversal.
 let e=0,d=1e9;for(let i=0;i<4;i++){const m=medio([q[i],q[(i+1)%4]]),v=hypot(m[0]-mira[0],m[1]-mira[1]);if(v<d){d=v;e=i}}
 const F=marco(q[e],q[(e+1)%4]),g=-sign(F.de(c)[1]),D=abs(F.de(q[(e+2)%4])[1]),L=F.largo,P=(s,o)=>F.P(s,g*o),caja=(s0,s1,o0,o1,h0,h1,col,t=col)=>k.prisma([P(s0,o0),P(s1,o0),P(s1,o1),P(s0,o1)],y+h0,h1-h0,col,t)
 k.piso([P(-2.6,7.6),P(L+2.6,7.6),P(L+2.6,-D-1.4),P(-2.6,-D-1.4)],'#9b978d',p=>k.altura(...p)+.2,'paving')
 caja(.6,L-.6,-D+.4,-.6,-.5,1,'#9fa09b');caja(.75,L-.75,-D+.5,-.75,1,2.65,'#40535a');caja(-1.1,L+1.1,-D-.6,1.5,2.65,3.05,'#a89f8c','#8f8878')
 if(!n)return
 for(let s=.75;s<L-.7;s+=(L-1.5)/5)caja(s-.04,s+.04,-.76,-.68,1,2.65,'#2f6d3f');caja(.6,L-.6,-.74,-.62,2.2,2.65,'#2f5c40')
 const en=(u,v,o)=>k.punto(P(L/2+(g>0?u:-u),-.6+.03+o),y+v);poner(b,letras('CAI QUIRIGUA','#e4e6e0'),en,0,2.3,.26)
 // Setos amarillos a los lados de la entrada y una mata de sombra.
 for(const [s0,s1] of [[-6.4,-2.9],[L+2.9,L+6.4]])for(const [o0,o1] of [[6.2,7.4],[2,3]])caja(s0,s1,o0,o1,-.1,.72,'#5f6128','#77762f')
 yield
}
export function murosInstitucionales(id,rect){
 if(id!=='-27_0')return
 const {q,mira}=CAI,c=medio(q);let e=0,d=1e9;for(let i=0;i<4;i++){const m=medio([q[i],q[(i+1)%4]]),v=hypot(m[0]-mira[0],m[1]-mira[1]);if(v<d){d=v;e=i}}
 const F=marco(q[e],q[(e+1)%4]),g=-sign(F.de(c)[1]),L=F.largo;for(const s of [-4.65,L+4.65])for(const o of [6.8,2.5])rect(...F.P(s,g*o),3.5,1.1,F.giro)
}
// Las dos araucarias que se ven detrás del CAI y la copa redonda del costado.
export function arboladoOnce(id,d){if(id==='-27_0')for(const a of [[-6843.2,-98.6,13,3],[-6838.6,-84.8,12,3],[-6858.6,-99.4,9,5]])if(!d[3].some(b=>hypot(a[0]-b[0],a[1]-b[1])<3.5)&&!d[1].some(p=>!propios.has(p[0])&&contiene(p[3],a[0],a[1])))d[3].push([...a])}
export function* dibujar(b,t,n,d,altura,T){
 if(!CELDAS.includes(t.id))return
 const h=herramientas(b,altura,T),k={...h,n,T}
 for(const f of frentes)if(celda(medio(f.q))===t.id)yield* casa(k,f)
 if(celda(medio(CAI.q))===t.id)yield* cai(k)
}
