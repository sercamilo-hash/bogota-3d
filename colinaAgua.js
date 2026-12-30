// Canal Córdoba de la 134 a la 170, el caño del parque Iberia y los canales de la Carrera 15 en Cedritos. El mapa los traía como láminas de borde
// recto, con el pasto asomando en picos y árboles parados en el agua. Es el dibujo de norteAgua.js, que hace lo mismo alrededor del
// Portal del Norte: talud de concreto en los canales, barro y junco en lo demás, y pasto alrededor. Los contornos son los de la celda
// (OpenStreetMap, ODbL); no hay datos aparte. De la 134 al sur manda humedalCordoba.js.
import {tools} from './parquesSalitre.js'
import {dentro} from './almacenesMarcas.js'
import {cargarPagina} from './relieve.js'
const {hypot,min,max,floor,abs,sin,cos,PI}=Math
export const celdasAgua='-11_-17 -11_-18 -12_-13 -12_-15 -12_-16 -12_-17 -12_-18 -12_-19 -12_-20 -12_-21 -12_-23 -13_-13 -13_-21 -13_-22 -13_-23 -13_-24 -14_-13 -5_-19 -5_-20 -5_-21 -6_-15 -6_-16 -6_-21'.split(' ')
const mias=new Set(celdasAgua),aguas=new Map()
export const sustituye=()=>false
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const aSeg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const area=q=>q.reduce((s,[x,z],i)=>{const [a,b]=q[(i+1)%q.length];return s+x*b-a*z},0)/2
/** ¿El punto queda sobre el borde de su celda? Ahí la lámina sigue en la vecina: ni se suaviza ni lleva orilla. */
function costura(id){const [i,j]=id.split('_').map(Number),X=i*256,Z=j*256-115;return (a,b)=>[0,1].some(k=>{const c=k?Z:X;return [-128,128].some(d=>abs(a[k]-c-d)<.2&&abs(b[k]-c-d)<.2)})}
// Corta las esquinas dos veces, sin mover las puntas que pegan con la celda vecina.
function suavizar(q,borde,veces){
 for(let v=0;v<veces;v++){
  const o=[],n=q.length
  for(let i=0;i<n;i++){
   const p=q[(i+n-1)%n],a=q[i],b=q[(i+1)%n]
   if(borde(p,a)||borde(a,b)){o.push(a);continue}
   const u=min(.25,6/hypot(a[0]-p[0],a[1]-p[1])),w=min(.25,6/hypot(b[0]-a[0],b[1]-a[1]));o.push([a[0]+(p[0]-a[0])*u,a[1]+(p[1]-a[1])*u],[a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w])
  }
  q=o
 }
 return q
}
// Encoge el contorno k metros; por los bordes de la celda sólo corre a lo largo.
function encoger(q,borde,k){
 const n=q.length,E=q.map((a,i)=>{const b=q[(i+1)%n],l=hypot(b[0]-a[0],b[1]-a[1])||1,u=(b[0]-a[0])/l,v=(b[1]-a[1])/l;return {u,v,d:borde(a,b)?0:k}})
 return q.map((p,i)=>{
  const a=E[(i+n-1)%n],b=E[i],c=a.u*b.v-a.v*b.u
  if(abs(c)<.05){const d=max(a.d,b.d);return [p[0]-b.v*d,p[1]+b.u*d]}
  // Cruce de los dos bordes corridos hacia adentro (contorno en el sentido de área positiva).
  const x=(a.d*b.u-b.d*a.u)/c,z=(a.d*b.v-b.d*a.v)/c,l=hypot(x,z);return l>k*2.2?[p[0]+x*k*2.2/l,p[1]+z*k*2.2/l]:[p[0]+x,p[1]+z]
 })
}
const deLinea=(l,w)=>{const N=l.map((_,i)=>{const a=l[max(0,i-1)],b=l[min(l.length-1,i+1)],m=hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/m*w,(b[0]-a[0])/m*w]});return [...l.map((p,i)=>[p[0]+N[i][0],p[1]+N[i][1]]),...l.map((p,i)=>[p[0]-N[i][0],p[1]-N[i][1]]).reverse()]}
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.colinaAgua)return
 d.colinaAgua=true
 // Orilla del caño junto a la Calle 129B, que era una losa gris. En esa cuadra el canal grande es de humedalCordoba.js.
 if(id==='-12_-13')d[2].push([1,[[-3199.5,-3391],[-3183.6,-3396],[-3144.7,-3405.3],[-3104.6,-3416],[-3066.4,-3427.7],[-3009,-3445],[-2970.7,-3456.5],[-2964,-3452],[-2968,-3436],[-3001.4,-3424],[-3058.9,-3407],[-3078.1,-3401],[-3100.1,-3400.9],[-3121,-3394.5],[-3140.2,-3388.8],[-3157.2,-3379],[-3176.6,-3373.5],[-3199.5,-3368]],'prado','colinaAgua'])
 // El mapa cortaba el canal cuarenta metros antes de encontrarse con el de humedalCordoba.js: se alarga hasta dejar sólo un paso.
 if(id==='-12_-15')for(const z of d[2])if(z[0]===3&&z[1].some(([x,y])=>abs(x+2980.2)<.2&&abs(y+3870.3)<.2)){const p=z[1].filter(q=>q[1]< -3872);p.push([-2980.2,-3870.3],[-2983.3,-3829.5],[-2974.2,-3829.5],[-2972,-3870]);z[1]=p}
 const borde=costura(id),libres=z=>z[2]!=='canal'&&z[2]!=='humedal',l=[]
 for(const z of d[2])if(z[0]===3&&z[1].length>2&&libres(z)&&id!=='-12_-13'){
  let q=z[1].filter((p,i)=>hypot(p[0]-z[1][(i+1)%z[1].length][0],p[1]-z[1][(i+1)%z[1].length][1])>.3).map(p=>[...p]);z[2]='humedal'
  const A=abs(area(q)),P=q.reduce((s,a,i)=>s+hypot(a[0]-q[(i+1)%q.length][0],a[1]-q[(i+1)%q.length][1]),0);if(q.length<3||A<60)continue
  if(area(q)<0)q.reverse()
  const ancho=2*A/P,canal=P/2/ancho>4.5&&ancho<17
  q=suavizar(q,borde,canal?1:2);l.push({q,canal,k:canal?min(3.6,ancho*.22):0})
 }
 // La línea que corre dentro de una lámina, o pegada a ella, sobra; la que va sola en la ciudad pasa a ser canal con su talud.
 // Los pedazos que siguen uno a otro se unen, para que no quede un muro atravesado en cada empate.
 const lineas=[];for(const z of d[2])if((z[0]===9||z[0]===10)&&libres(z)&&z[1].length>1){
  const pega=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])<.6,o=lineas.find(q=>q[0]===z[0]&&(pega(q[1].at(-1),z[1][0])||pega(q[1][0],z[1].at(-1))))
  if(!o){lineas.push(z);continue}
  o[1]=pega(o[1].at(-1),z[1][0])?[...o[1],...z[1].slice(1)]:[...z[1],...o[1].slice(1)];z[2]='canal'
 }
 for(const z of lineas){
  const m=z[1].flatMap((a,i)=>i?[.25,.75].map(t=>[z[1][i-1][0]+(a[0]-z[1][i-1][0])*t,z[1][i-1][1]+(a[1]-z[1][i-1][1])*t]):[]),en=m.filter(p=>l.some(w=>(dentro(w.q,...p)||w.q.some((a,i)=>aSeg(...p,a,w.q[(i+1)%w.q.length])<9)))).length/m.length
  if(en>.5){z[2]='humedal';continue}
  // Al desembocar en otra lámina termina justo en su orilla.
  for(const punta of [0,-1]){
   const p=z[1]=z[1].map(q=>[...q]);if(p.length<2||!l.some(w=>dentro(w.q,...p.at(punta))))continue
   let a=p.at(punta?-2:1),b=p.at(punta);if(l.some(w=>dentro(w.q,...a)))continue
   for(let i=0;i<12;i++){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(l.some(w=>dentro(w.q,...m)))b=m;else a=m}
   p[punta?p.length-1:0]=b
  }
  // Las puntas que tocan el borde de la celda se cortan justo ahí, para que empaten con la vecina.
  const w=z[0]===10?5:2.1,q=deLinea(z[1],w),n=q.length,m1=n/2,C=id.split('_').map((v,k)=>v*256-(k?115:0));z[2]='canal'
  for(const [e,a,c] of [[z[1][0],0,n-1],[z[1].at(-1),m1-1,m1]])for(const k of [0,1])if(abs(abs(e[k]-C[k])-128)<.3)q[a][k]=q[c][k]=C[k]+128*Math.sign(e[k]-C[k])
  if(area(q)<0)q.reverse();if(abs(area(q))>20)l.push({q,canal:true,k:w===5?2.4:.8,angosta:w<5})
 }
 const vias=[];for(const v of d[0])for(let i=1;i<v[3].length;i++)vias.push([v[3][i-1],v[3][i],v[0]/200])
 // El pasto de la orilla tampoco pisa los senderos ni la ciclorruta.
 for(const z of d[2])if(z[0]>5&&z[0]<9)for(let i=1;i<z[1].length;i++)vias.push([z[1][i-1],z[1][i],-1.2])
 for(const w of l){
  const X=w.q.map(p=>p[0]),Z=w.q.map(p=>p[1]);w.caja=[min(...X),max(...X),min(...Z),max(...Z)];w.borde=borde
  w.vias=vias.filter(([a,b])=>max(a[0],b[0])>w.caja[0]-14&&min(a[0],b[0])<w.caja[1]+14&&max(a[1],b[1])>w.caja[2]-14&&min(a[1],b[1])<w.caja[3]+14)
  w.agua=w.k?encoger(w.q,borde,w.k):w.q
 }
 aguas.set(id,l)
 const orilla=(w,x,z)=>x<w.caja[0]-4||x>w.caja[1]+4||z<w.caja[2]-4||z>w.caja[3]+4?99:dentro(w.q,x,z)?0:w.q.reduce((m,a,i)=>min(m,aSeg(x,z,a,w.q[(i+1)%w.q.length])),99)
 d[3]=d[3].filter(([x,z])=>l.every(w=>orilla(w,x,z)>2.2))
}
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
/** Alrededor de las lagunas el suelo base es pasto y no concreto; los canales llevan su franja aparte. */
export function pradoBase(id){
 const l=aguas.get(id);if(!l?.length)return null
 const lagos=l.filter(w=>!w.canal);return lagos.length?(x,z)=>lagos.some(w=>x>w.caja[0]-12&&x<w.caja[1]+12&&z>w.caja[2]-12&&z<w.caja[3]+12&&(dentro(w.q,x,z)||w.q.some((a,i)=>aSeg(x,z,a,w.q[(i+1)%w.q.length])<8))):null
}
// ---------- Dibujo ----------
const BARRO=0x6a6648,MATA=0x6d8a52,PRADO=0x99d49d,TALUD='#a3a197',LAMA='#6d7060',LECHO='#2b352f'
const PUNTAS=[0x9db06a,0x8a9a58,0xb3a874,0x7f9450],PIES=[0x4d5434,0x434f2f,0x5a5238,0x3f4a2b],ARRIBA=Array(4).fill([0,1,0])
const HOJAS=[518,645].map(x=>{const a=x/1024,d=(x+119)/1024,e=1-986/1024,f=1-1018/1024;return [a,f,d,f,d,e,a,e]})
function junco(b,x,z,ancho,alto,hojas){
 const a=azar(x,z,2)*PI,c=floor(azar(x,z,3)*4),u=cos(a)*ancho/2,v=sin(a)*ancho/2
 if(hojas)b.face('follaje',[[x-u,.05,z-v],[x+u,.05,z+v],[x+u,alto,z+v],[x-u,alto*.9,z-v]],[PIES[c],PIES[c],PUNTAS[c],PUNTAS[(c+1)%4]],HOJAS[azar(x,z,8)<.7?0:1],ARRIBA)
 else for(let r=0;r<3;r++){const w=azar(x,z,2)*6.3+r*2.1,l=alto*.2;b.face('solid',[[x-sin(w)*.06,.05,z+cos(w)*.06],[x+sin(w)*.06,.05,z-cos(w)*.06],[x+cos(w)*l,alto*(.7+.3*azar(x,z,9+r)),z+sin(w)*l]],PUNTAS[c])}
}
let arbusto
const nadie={face(){},rod(){},box(){}}
export function* dibujar(b,t,n,_d,altura,T,mats){
 const l=aguas.get(t.id);if(!l?.length)return
 // El material de las hojas nace con el primer árbol: si la celda no tiene ninguno, se pide con un arbusto que no va a ningún lado.
 if(n&&mats&&!mats.follaje){arbusto??=(import('./arborizacion.js').then(m=>{arbusto=m.arbustoOnce}).catch(()=>{}),null);arbusto?.(nadie,0,0,1)}
 const s=tools(b,altura,T,n),cota=n===2?s.cota:()=>0,[ci,cj]=t.id.split('_').map(Number)
 for(const w of l){
  // Cerca de una calzada todo baja al ras: ahí el agua pasa por debajo del puente. Las quebradas angostas, también bajo los senderos.
  const suelta=(x,z)=>{let m=9;for(const [a,c,r] of w.vias){if(r<0&&!w.angosta)continue;m=min(m,aSeg(x,z,a,c)-r);if(m<2.4)return 0}return min(1,(m-2.4)/3)}
  // Los pedazos se afinan sólo donde un sendero cruza una quebrada angosta.
  const cruce=(x,z,e=0)=>w.angosta&&w.vias.some(([a,c,g])=>g<0&&aSeg(x,z,a,c)<5+e)
  const alza=n===2?.12:n?.24:.34,Y=(p,h)=>{const f=suelta(...p);return .1+h*.1+f*(.05+alza+cota(p))}
  function* lamina(q,h,c,m){
   const cola=T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(...p)),[]).map(t=>t.map(i=>q[i]));let k=0
   while(cola.length){
    const f=cola.pop(),L=f.map((p,i)=>hypot(p[0]-f[(i+1)%3][0],p[1]-f[(i+1)%3][1])),j=L.indexOf(max(...L)),paso=[60,30,L[j]>2.4&&L[j]<9&&cruce((f[0][0]+f[1][0]+f[2][0])/3,(f[0][1]+f[1][1]+f[2][1])/3,L[j]/3)?2.4:9][n]
    if(L[j]>paso){const a=f[j],b=f[(j+1)%3],d=f[(j+2)%3],o=[(a[0]+b[0])/2,(a[1]+b[1])/2];cola.push([a,o,d],[o,b,d]);continue}
    if(area(f)>0)f.reverse();b.face(m,f.map(p=>[p[0],Y(p,h),p[1]]),c,f.flatMap(([x,z])=>[(x%32)/2,(z%32)/2]));if(++k%60===0)yield
   }
  }
  yield* lamina(w.q,0,w.canal?TALUD:LECHO,'solid')
  if(w.canal&&n===2)yield* lamina(encoger(w.q,w.borde,w.k*.72),.1,LAMA,'solid')
  if(mats?.estanque)yield* lamina(w.agua,.25,0xffffff,'estanque');else yield* lamina(w.agua,.25,'#6f8f92','solid')
  if(!n)continue
  // Orilla: muro bajo en el canal, barro en lo demás, y un lomo de pasto que baja al prado.
  const ancho=(x,z)=>{let m=9;for(const [a,c,g] of w.vias)m=min(m,aSeg(x,z,a,c)-g-2.6);return max(2.6,m)}
  // En cada esquina la orilla sale por la bisectriz: con la normal de cada tramo quedaban cuñas abiertas.
  const lados=w.q.map((a,i)=>{const c=w.q[(i+1)%w.q.length],L=hypot(c[0]-a[0],c[1]-a[1])||1;return w.borde(a,c)?null:[(c[1]-a[1])/L,-(c[0]-a[0])/L]})
  const normal=lados.map((b,i)=>{const a=lados[(i+lados.length-1)%lados.length]??b;b??=a;if(!a)return [0,0];const x=a[0]+b[0],z=a[1]+b[1],l=x*x+z*z;return l<.5?b:[x*2/max(l,2.2),z*2/max(l,2.2)]})
  for(let i=0;i<w.q.length;i++){
   const a=w.q[i],c=w.q[(i+1)%w.q.length];if(!lados[i])continue
   const L=hypot(c[0]-a[0],c[1]-a[1]),N=max(1,Math.ceil(L/(n<2?20:cruce((a[0]+c[0])/2,(a[1]+c[1])/2,L/2)?2.4:5))),[nx,nz]=lados[i],nA=normal[i],nB=normal[(i+1)%w.q.length],en=t=>[nA[0]+(nB[0]-nA[0])*t,nA[1]+(nB[1]-nA[1])*t]
   for(let k=0;k<N;k++){
    const A=[a[0]+(c[0]-a[0])*k/N,a[1]+(c[1]-a[1])*k/N],B=[a[0]+(c[0]-a[0])*(k+1)/N,a[1]+(c[1]-a[1])*(k+1)/N],mA=en(k/N),mB=en((k+1)/N),fA=suelta(...A),fB=suelta(...B);if(fA+fB<.3||l.some(o=>o!==w&&dentro(o.q,(A[0]+B[0])/2+nx*1.2,(A[1]+B[1])/2+nz*1.2)))continue // al ras del puente, o dentro de la otra lámina
    const P=(p,f,o,y)=>{const m=p===A?mA:mB,e=[p[0]+m[0]*o,p[1]+m[1]*o];return [e[0],cota(e)+.15+(y-.15)*f,e[1]]},banda=(o,y,O,H,c0,c1,m)=>{const q=[P(A,fA,o,y),P(A,fA,O,H),P(B,fB,O,H),P(B,fB,o,y)],e=[c0,c1,c1,c0];if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0){q.reverse();e.reverse()}b.face(m,q,m==='solid'?c0:e,q.flatMap(p=>[p[0]/6.3,p[2]/6.3]))}
    // Pasto del borde hasta nueve metros, o hasta el andén de la calle si está más cerca.
    const franja=()=>{const a=ancho(...A),c=ancho(...B);if(a+c<6)return;const e=[[A,2.6],[A,a],[B,c],[B,2.6]].map(([p,o])=>{const m=p===A?mA:mB,q=[p[0]+m[0]*o,p[1]+m[1]*o];return [q[0],cota(q)+.168,q[1]]});if((e[1][0]-e[0][0])*(e[2][2]-e[0][2])-(e[1][2]-e[0][2])*(e[2][0]-e[0][0])>0)e.reverse();b.face('grass',e,PRADO,e.flatMap(p=>[p[0]/6.3,p[2]/6.3]))}
    if(w.canal){banda(-.05,.5,.35,.5,0xc4c1b5,0,'solid');if(n===2){const q=[P(A,fA,-.05,.2),P(A,fA,-.05,.5),P(B,fB,-.05,.5),P(B,fB,-.05,.2)];b.face('solid',q,0x9a978c);b.face('solid',[...q].reverse(),0x9a978c)}banda(.35,.46,2.6,.17,MATA,PRADO,'grass');franja()}
    else{banda(-.9,.25,.8,.46,BARRO,MATA,'grass');banda(.8,.46,3.2,.17,MATA,PRADO,'grass')}
    // Junco en manchones; en el canal, sólo alguna mata sobre el pasto.
    if(n<2&&k%2)continue
    for(let r=0;r<(n===2?w.canal?1:4:1);r++){const j=(r+azar(A[0],A[1],r))/(n===2&&!w.canal?4:1),x=A[0]+(B[0]-A[0])*j,z=A[1]+(B[1]-A[1])*j,g=.5+.5*sin(x*.09+1.7*sin(z*.06));if(g<(w.canal?.72:.34)||suelta(x,z)<.9)continue;const o=w.canal?1.2+azar(x,z,5):-.7+2.4*azar(x,z,5);junco(b,x+nx*o,z+nz*o,(n===2?1.6:5)*(.8+.5*azar(x,z,4)),(w.canal?.7:1.2)+.9*azar(x,z,6),!!mats?.follaje)}
   }
   if(i%6===5)yield
  }
  // Islas de junco dentro de las lagunas grandes.
  if(!w.canal){const g=n===2?5:14;for(let x=w.caja[0];x<w.caja[1];x+=g)for(let z=w.caja[2];z<w.caja[3];z+=g){const X=x+azar(x,z)*g,Z=z+azar(x,z,1)*g;if(sin(X*.055+2*sin(Z*.04))+sin(Z*.07)>1.05&&dentro(w.q,X,Z)&&suelta(X,Z)>.9)junco(b,X,Z,n===2?2.2:7,1+azar(X,Z,6),!!mats?.follaje)}}
  yield
 }
}
