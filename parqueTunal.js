// Parque Metropolitano El Tunal: senderos, canchas, pista, patines, prados del templete, juegos, porterías,
// coliseo y Centro de Felicidad. Trazos de source/parqueTunal/datos.mjs (OpenStreetMap, ODbL) y de la aérea;
// el prado, los lagos y los árboles van en los datos de cada celda.
import {marco,piezas,registro,celdaDe,BRI} from './hitosOccidentePiezas.js'
import {altura} from './relieve.js'
import {caminos,canchas,atletismo,beisbol,patines,lotes,juegos,ovalo,juegosChicos,bmx} from './parqueTunalDatos.js'
const {hypot,cos,sin,PI,ceil,round,max,min,atan2,abs,floor}=Math
const ROJO='#bf2f2c',GRIS='#a9a69c',CLARO='#d9d8d0',NEGRO='#2c3032',ACERO='#8d9496',VIDRIO='#45545b',LINEA='#dfe0d8',LADRILLO='#a9604a'
const medio=r=>[r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length]
const celdas='-9_55 -9_56 -9_57 -10_55 -10_56 -10_57 -10_58 -11_56 -11_57 -11_58 -11_59 -12_57 -12_58 -12_59 -13_57 -13_58'.split(' ')

// ---------- Pisos ----------
// Cada pedazo pertenece a la celda de su centro. Todos llevan alto propio para que un cruce no parpadee.
const pisos=new Map(celdas.map(c=>[c,[]]))
const poner=(q,...e)=>pisos.get(celdaDe(q))?.push(e)
const ALTO=[.205,.212,.226,.198]
for(const [t,w,l] of caminos){
 // Bordes a inglete: cada nudo guarda su perpendicular media.
 const N=l.map((p,i)=>{
  const a=l[max(0,i-1)],b=l[min(l.length-1,i+1)],L=hypot(b[0]-a[0],b[1]-a[1])||1;let u=(b[0]-a[0])/L,v=(b[1]-a[1])/L,k=1
  if(i&&i<l.length-1){const c=hypot(p[0]-a[0],p[1]-a[1])||1;k=min(1.35,1/max(.5,abs(u*(p[0]-a[0])/c+v*(p[1]-a[1])/c)))}
  return [-v*w/2*k,u*w/2*k]})
 let s=0
 for(let i=1;i<l.length;i++){
  const a=l[i-1],b=l[i],L=hypot(b[0]-a[0],b[1]-a[1]);if(L<.05)continue
  const n=ceil(L/5.5),en=(f,k)=>[a[0]+(b[0]-a[0])*f+k*(N[i-1][0]+(N[i][0]-N[i-1][0])*f),a[1]+(b[1]-a[1])*f+k*(N[i-1][1]+(N[i][1]-N[i-1][1])*f)]
  for(let j=0;j<n;j++){
   const f=j/n,g=(j+1)/n
   poner(en((f+g)/2,0),'camino',t,w,[en(f,-1),en(f,1),en(g,1),en(g,-1)],s+L*f,L/n)
  }
  s+=L
 }
}
// Cara horizontal que mira arriba, sin importar el giro de sus puntas.
function plana(b,m,q,y,c,e=.25){
 const s=q.reduce((t,[a,c],i)=>{const [d,f]=q[(i+1)%q.length];return t+a*f-d*c},0)
 if(abs(s)<.002)return
 // En una curva más cerrada que el ancho el paño se cruza: va en dos triángulos, cada uno mirando arriba.
 if(q.length===4){const g=(a,c,d)=>(c[0]-a[0])*(d[1]-a[1])-(c[1]-a[1])*(d[0]-a[0]);if(g(q[0],q[1],q[2])*g(q[0],q[2],q[3])<0){plana(b,m,[q[0],q[1],q[2]],y,c,e);return plana(b,m,[q[0],q[2],q[3]],y,c,e)}}
 if(s>0)q=[...q].reverse()
 b.face(m,q.map(([x,z])=>[x,y,z]),c,q.flatMap(([x,z])=>[(x%64)*e,(z%64)*e]))
}
// 'pavers' ya es ladrillo: el tono sólo lo aclara. Lo gris va en 'paving'.
const PISO=[['paving','#b9b8ae',.3],['paving','#cfccc1',.3],['pavers','#dcab98',.42],['road','#a4a7a9',.25]]
function camino(b,n,[,t,w,q,s,l]){
 const [m,c,e]=PISO[t];plana(b,m,q,ALTO[t],c,e)
 if(!n)return
 const r=(f,k)=>[0,1].map(i=>(q[0][i]*(1-f)+q[3][i]*f)*(1-k)+(q[1][i]*(1-f)+q[2][i]*f)*k)
 const lista=(f0,f1,k0,k1,y,col,mat='solid')=>plana(b,mat,[r(f0,k0),r(f0,k1),r(f1,k1),r(f1,k0)],y,col)
 // El paseo rojo lleva bordes y fajas de concreto; la ciclovía, su eje a trazos.
 if(t===2&&w>4){
  const a=.28/w;lista(0,1,0,a,ALTO[2]+.012,'#bdb9ae');lista(0,1,1-a,1,ALTO[2]+.012,'#bdb9ae')
  if(w>7&&floor((s+l)/11)>floor(s/11))lista(.45,.45+.55/l,a,1-a,ALTO[2]+.012,'#bdb9ae')
 }
 if(t===3&&w>5.1&&w<5.3&&n===2&&floor(s/5.5)%2)lista(.15,.75,.488,.512,ALTO[3]+.014,LINEA)
}
// El prado se dibuja con triángulos de 4 a 16 m según la distancia: en una hondonada quedan por encima del relieve y se
// comían las rayas. Cuánto sube, como mucho, el prado en un punto.
const nudos=new Map(),nudo=(x,z)=>{const k=x*65536+z;let h=nudos.get(k);if(h===undefined){if(nudos.size>60000)nudos.clear();nudos.set(k,h=altura(x,z))}return h}
function realce(x,z){
 const y=altura(x,z);let m=0
 for(const e of [16,8,4]){const u=floor((x+128)/e)*e-128,v=floor((z+243)/e)*e-243,a=(x-u)/e,d=(z-v)/e,h=nudo(u,v),q=nudo(u+e,v+e),t=a>d?h*(1-a)+nudo(u+e,v)*(a-d)+q*d:h*(1-d)+nudo(u,v+e)*(d-a)+q*a;m=max(m,t-y)}
 return min(.6,m)
}
// Cara plana levantada lo que suba el prado en cada punta.
const alzada=b=>({...b,face:(m,p,...o)=>b.face(m,p.map(([x,y,z])=>[x,y+realce(x,z),z]),...o),rod:(...a)=>b.rod(...a),box:(...a)=>b.box(...a)})
// Taller de un sitio plano que sigue el terreno: rayas, anillos y postes en su marco local.
export function llano(b,n,T,x,z,a){
 const m=marco(x,z,cos(a),sin(a)),k=piezas(b,altura,T,n,m,altura(x,z))
 // A lo ancho real (12 cm) una raya mide menos de un píxel y sale cortada: mismo grosor que las canchas de canchas.js.
 const raya=(u,v,U,V,w=.1,c=LINEA,y=.345)=>{
  w=max(w,n===2?.18:.32)
  const L=hypot(U-u,V-v),N=max(1,ceil(L/4)),i=-(V-v)/L*w/2,j=(U-u)/L*w/2
  for(let t=0;t<N;t++){const f=t/N,g=(t+1)/N,A=[u+(U-u)*f,v+(V-v)*f],B=[u+(U-u)*g,v+(V-v)*g];plana(b,'paint',[m.p(A[0]+i,A[1]+j),m.p(B[0]+i,B[1]+j),m.p(B[0]-i,B[1]-j),m.p(A[0]-i,A[1]-j)],y,c)}
 }
 const marca=(u0,u1,v0,v1,w,c)=>{raya(u0,v0,u1,v0,w,c);raya(u1,v0,u1,v1,w,c);raya(u1,v1,u0,v1,w,c);raya(u0,v1,u0,v0,w,c)}
 const arco=(u,v,r,d,h,N,w,c)=>{for(let i=0;i<N;i++){const f=d+(h-d)*i/N,g=d+(h-d)*(i+1)/N;raya(u+r*cos(f),v+r*sin(f),u+r*cos(g),v+r*sin(g),w,c)}}
 return {...k,raya,marca,arco}
}
function porteria(k,u,s,w,h,c='#e8e8e2'){
 for(const v of [-w/2,w/2])k.poste('solid',c,[u,v,.1],[u,v,h],.06,5)
 k.b.rod('solid',c,k.S(u,-w/2,h),k.S(u,w/2,h),.06,.06,5)
 for(const v of [-w/2,w/2]){k.poste('solid',ACERO,[u,v,h],[u+s*h*.45,v,.1],.03,4)}
}
export function tablero(k,u,s){
 k.poste('solid','#3d5fa6',[u+s*1.3,0,.1],[u+s*1.1,0,3],.09,6)
 k.b.rod('solid','#3d5fa6',k.S(u+s*1.1,0,3),k.S(u-s*.1,0,3.3),.06,.06,4)
 k.mueble('solid','#eceded',u-s*.12,0,.06,1.8,2.85,1.05)
 for(let i=0;i<8;i++){const a=i*PI/4,b=a+PI/4;k.b.rod('solid','#d2622c',k.S(u-s*.4+.22*cos(a),.22*sin(a),3.05),k.S(u-s*.4+.22*cos(b),.22*sin(b),3.05),.018,.018,3)}
}
function mastil(k,u,v,h,g=0){
 k.poste('solid','#a3a8a8',[u,v,.1],[u,v,h],.13,n8(k),.07);if(!k.n)return
 k.mueble('solid','#5a6062',u,v,2.2,.12,h-.1,.12,g);for(const d of [-.8,0,.8])k.mueble('solid','#dfe3e0',u+d*cos(g),v+d*sin(g),.5,.3,h+.02,.3,g)
}
const n8=k=>k.n===2?8:5
function* cancha(b0,n,T,[tipo,x,z,a,L,W]){
 const b=alzada(b0)
 const k=llano(b,n,T,x,z,a),A=L/2,B=W/2,verde=tipo==='sintetica',tenis=tipo==='tenis'
 if(!verde){k.piso(-A-1.1,A+1.1,-B-1.1,B+1.1,'#b7b4aa','cement',.2,6)}
 if(verde){const N=max(2,round(L/11));for(let i=0;i<N;i++){k.piso(-A+L*i/N,-A+L*(i+1)/N,-B,B,i%2?'#4f7d53':'#466f4b','grass',.215,6);if(i%3===2)yield}}
 else k.piso(-A,A,-B,B,tenis?'#5a7fae':tipo==='triple'?'#7d8486':'#85898c',tenis?'cement':'road',.216,6)
 yield
 if(!n)return
 const w=verde?.12:.07,m=verde?2.2:.9,U=A-m,V=B-m
 if(tenis||tipo==='triple'){
  k.marca(-U,U,-V,V,w);k.raya(-U,V*.75,U,V*.75,w);k.raya(-U,-V*.75,U,-V*.75,w)
  for(const s of [-1,1])k.raya(s*U*.54,-V*.75,s*U*.54,V*.75,w);k.raya(-U*.54,0,U*.54,0,w)
  for(const s of [-1,1])k.poste('solid',NEGRO,[0,s*(V+.4),.1],[0,s*(V+.4),1.15],.05,5)
  k.b.rod('solid','#eef0ec',k.S(0,-V-.4,1.05),k.S(0,V+.4,1.05),.035,.035,4)
  if(n===2)for(const y of [.35,.6,.82])k.b.rod('solid','#474d4c',k.S(0,-V-.4,y),k.S(0,V+.4,y),.012,.012,3)
  return
 }
 k.marca(-U,U,-V,V,w);k.raya(0,-V,0,V,w);k.arco(0,0,verde?min(9.15,W*.16):1.8,0,2*PI,n===2?22:12,w)
 yield
 for(const s of [-1,1]){
  if(verde){
   const e=W/60;for(const [f,h] of [[16.5*e,min(V-1,20*e)],[5.5*e,9.2*e]]){k.raya(s*U,-h,s*(U-f),-h,w);k.raya(s*(U-f),-h,s*(U-f),h,w);k.raya(s*(U-f),h,s*U,h,w)}
   porteria(k,s*(U+.1),s,L>80?7.3:5,L>80?2.44:2.1)
  }else{
   if(tipo==='azul'){k.piso(min(s*U,s*(U-5.6)),max(s*U,s*(U-5.6)),-2.4,2.4,'#5470ab','cement',.236,6);k.arco(s*(U-1.4),0,min(V-.4,6.2),s>0?PI/2:-PI/2,s>0?PI*1.5:PI/2,12,w)}
   k.raya(s*U,-2.4,s*(U-5.6),-2.4,w);k.raya(s*(U-5.6),-2.4,s*(U-5.6),2.4,w);k.raya(s*(U-5.6),2.4,s*U,2.4,w)
   if(tipo==='azul')tablero(k,s*U,s);else{porteria(k,s*U,s,3,2.05);tablero(k,s*(U+.2),s)}
  }
  yield
 }
}
for(const c of canchas)poner([c[1],c[2]],'cancha',c)

// Pista atlética de seis carriles; la cancha de fútbol va adentro, corrida hacia el norte.
const PISTA=[-2479.6,14194.6,atletismo[2]],RADIO=36.5,CARRIL=1.22,RECTA=84.39
function lazo(r,recta,paso){
 const p=[],h=recta/2,N=max(2,ceil(recta/paso)),K=max(8,ceil(PI*r/paso))
 for(const s of [1,-1]){for(let i=0;i<K;i++){const a=s*-PI/2+PI*i/K;p.push([s*h+r*cos(a),r*sin(a)])}for(let i=0;i<N;i++)p.push([s*(h-recta*i/N),s*r])}
 return p
}
function* anilloPiso(k,dentro,fuera,mat,c,y){
 for(let i=0;i<dentro.length;i++){const j=(i+1)%dentro.length;plana(k.b,mat,[dentro[i],dentro[j],fuera[j],fuera[i]].map(q=>k.m.p(...q)),y,c);if(i%16===15)yield}
}
function* pistaAtletica(b0,n,T){
 const b=alzada(b0)
 const k=llano(b,n,T,...PISTA),p=n===2?6:9,D=lazo(RADIO,RECTA,p),F=D.map(([u,v])=>{const e=abs(u)>RECTA/2?(u>0?1:-1)*RECTA/2:u,l=hypot(u-e,v);return [e+(u-e)*(1+6*CARRIL/l),v*(1+6*CARRIL/l)]})
 yield* anilloPiso(k,D,F,'cement','#b0604a',.215)
 if(n)for(let c=0;c<=6;c+=n===2?1:3)for(let i=0;i<D.length;i++){const j=(i+1)%D.length,f=c/6,q=t=>[D[t][0]+(F[t][0]-D[t][0])*f,D[t][1]+(F[t][1]-D[t][1])*f];k.raya(...q(i),...q(j),.07,LINEA,.33);if(i%20===19)yield}
 yield
 // Fosos y zonas de saltos en la media luna del sur; pasto segado en franjas para el fútbol.
 const c=llano(b,n,T,...atletismo.slice(0,3)),L=atletismo[3]-8,W=atletismo[4]-4
 for(let i=0;i<8;i++){c.piso(-L/2+L*i/8,-L/2+L*(i+1)/8,-W/2,W/2,i%2?'#b2dba4':'#a2cc95','grass',.205,4.2);if(i%2)yield}
 if(!n)return
 const G=n===2?.34:.5
 c.marca(-L/2+1,L/2-1,-W/2+1,W/2-1,G);c.raya(0,-W/2+1,0,W/2-1,G);c.arco(0,0,9.15,0,2*PI,20,G);yield
 for(const s of [-1,1]){const u=L/2-1;for(const [f,h] of [[16.5,20.15],[5.5,9.16]]){c.raya(s*u,-h,s*(u-f),-h,G);c.raya(s*(u-f),-h,s*(u-f),h,G);c.raya(s*(u-f),h,s*u,h,G)}porteria(c,s*u,s,7.32,2.44)}
 yield
 for(const [u,v] of [[-34,-50],[34,-50],[-34,50],[34,50]])mastil(k,u,v,16,v>0?0:PI)
}
poner(PISTA,'atletismo')
// Contorno libre sobre el terreno, en coordenadas del juego.
const CERO=marco(0,0,1,0)
const libre=(b,n,T)=>piezas(b,altura,T,n,CERO,0)
function* patinodromo(b0,n,T){
 const b=alzada(b0)
 const k=libre(b,n,T);k.pisoLibre(patines.pista,'#a5505a','cement',.21,8);yield
 k.pisoLibre(patines.blanco,'#cdcdc6','cement',.3,8);yield
 if(!n)return
 const borde=(r,w,c,y)=>{for(let i=0;i<r.length;i++){const a=r[i],e=r[(i+1)%r.length],L=hypot(e[0]-a[0],e[1]-a[1]);if(L<.1)continue;const N=ceil(L/8),x=-(e[1]-a[1])/L*w/2,z=(e[0]-a[0])/L*w/2
  for(let t=0;t<N;t++){const P=f=>[a[0]+(e[0]-a[0])*f,a[1]+(e[1]-a[1])*f],A=P(t/N),B=P((t+1)/N);plana(b,'solid',[[A[0]+x,A[1]+z],[B[0]+x,B[1]+z],[B[0]-x,B[1]-z],[A[0]-x,A[1]-z]],y,c)}}}
 borde(patines.pista,.5,'#e2e1da',.25);borde(patines.blanco,.6,'#e6d9b0',.33);yield
}
poner(medio(patines.pista),'patines')
function* circuito(b,n,T){
 for(let i=1;i<bmx.length;i++){
  const a=bmx[i-1],c=bmx[i],L=hypot(c[0]-a[0],c[1]-a[1]),N=ceil(L/6),x=-(c[1]-a[1])/L*3,z=(c[0]-a[0])/L*3
  for(let t=0;t<N;t++){const P=f=>[a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f],A=P(t/N),B=P((t+1)/N);plana(b,'road',[[A[0]+x,A[1]+z],[B[0]+x,B[1]+z],[B[0]-x,B[1]-z],[A[0]-x,A[1]-z]],.21+(i%2)*.006,i<3?'#c9c4b8':'#7f8386')}
  if(n)for(const p of [a])plana(b,'road',Array.from({length:4},(_,j)=>[p[0]+3*cos(j*PI/2+i),p[1]+3*sin(j*PI/2+i)]),.206,'#7f8386')
  if(i%4===3)yield
 }
}
poner(medio(bmx),'bmx')
function* diamante(b,n,T){
 const k=libre(b,n,T),[x,z]=[-2901.5,14905.5]
 k.pisoLibre(Array.from({length:18},(_,i)=>[x+13.5*cos(i*PI/9),z+13.5*sin(i*PI/9)]),'#c3a47c','cement',.206,7);yield
 if(n)for(let i=0;i<4;i++){const a=i*PI/2+.5;plana(b,'solid',Array.from({length:4},(_,j)=>[x+9*cos(a)+.4*cos(j*PI/2),z+9*sin(a)+.4*sin(j*PI/2)]),.24,'#ecebe4')}
 yield
}
poner([-2901.5,14905.5],'beisbol')
// Plazoleta redonda al norte del circuito.
function* plazoleta(b,n,T){
 const k=llano(b,n,T,-2962,14635,.3),d=r=>Array.from({length:22},(_,i)=>[r*cos(i*PI/11),r*sin(i*PI/11)])
 for(const [r,c,y] of [[10.8,'#d2d0c7',.206],[8.4,'#6d7375',.24],[5.2,'#d2d0c7',.274],[2.6,'#6d7375',.308]]){k.pisoLibre(d(r),c,'cement',y,7);yield}
}
poner([-2962,14635],'plazoleta')
// Prados en abanico: plaza de ladrillo junto a la tarima, faja de ladrillo de la mitad y rueda del eje.
const FOCO=[-2693,14470.5]
const sector=(r0,r1,a0,a1,paso)=>{const N=ceil((a1-a0)*r1/paso),q=[];for(let i=0;i<N;i++){const f=a0+(a1-a0)*i/N,g=a0+(a1-a0)*(i+1)/N,P=(r,a)=>[FOCO[0]+r*cos(a),FOCO[1]+r*sin(a)];q.push([P(r0,f),P(r1,f),P(r1,g),P(r0,g)])}return q}
const A0=atan2(165.2,45.1)+.03,A1=atan2(7.7,-168)+0
{for(let r=11;r<52;r+=6.85)for(const q of sector(r,r+6.85,A0,A1,6.5))poner(medio(q),'ladrillo',q)
 for(const q of sector(84,93,A0+.16,A1-.13,6.5))poner(medio(q),'ladrillo',q)}
// Flores pintadas del Parque: tres hexágonos amarillos y tres rojos frente a la tarima.
function* flores(b,n,T){
 if(!n)return
 const a=(A0+A1)/2
 for(let i=0;i<6;i++){
  const r=30+(i%3)*4.6,g=a+(i<3?.1:-.07),c=[FOCO[0]+r*cos(g),FOCO[1]+r*sin(g)],P=(R,k)=>[c[0]+R*cos(k*PI/3),c[1]+R*sin(k*PI/3)]
  for(let k=0;k<6;k++)plana(b,'solid',[P(1.1,k),P(2.5,k),P(2.5,k+1),P(1.1,k+1)],.25,i<3?'#d9b13c':'#c9574a')
 }
 yield
}
poner([FOCO[0]+30*cos((A0+A1)/2),FOCO[1]+30*sin((A0+A1)/2)],'flores')

// ---------- Juegos ----------
const TINTES=['#4f87b0','#c9707f','#d8b04c','#6f9f6a','#8a76a8','#cf8450']
export function torreJuego(k,u,v,g,i){
 const c=cos(g),s=sin(g),p=(a,b)=>[u+a*c-b*s,v+a*s+b*c],q=(a,b,y)=>[...p(a,b),y],T1=TINTES[i%6],T2=TINTES[(i+2)%6]
 for(const a of [-.8,.8])for(const e of [-.8,.8])k.poste('solid',T1,q(a,e,.1),q(a,e,2.9),.06,5)
 k.mueble('solid','#8c6b4a',...p(0,0),1.7,1.7,1.35,.1,g)
 const o=k.S(...p(0,0),3.7),e=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>k.S(...p(a,b),2.8))
 for(let j=0;j<4;j++)k.b.face('solid',[e[j],e[(j+1)%4],o].reverse(),T2)
 const cara=(m,l,c)=>{k.b.face(m,l,c);k.b.face(m,[...l].reverse(),c)}
 cara('solid',[k.S(...p(.85,-.35),1.42),k.S(...p(.85,.35),1.42),k.S(...p(3.4,.35),.3),k.S(...p(3.4,-.35),.3)],T2)
 for(const b of [-.36,.36])k.b.rod('solid',T1,k.S(...p(.85,b),1.6),k.S(...p(3.4,b),.46),.04,.04,4)
 for(let j=0;j<4;j++)k.b.rod('solid',ACERO,k.S(...p(-1.1-.0*j,-.4),.35+j*.33),k.S(...p(-1.1,.4),.35+j*.33),.025,.025,4)
 for(const b of [-.4,.4])k.poste('solid',ACERO,q(-1.1,b,.1),q(-.85,b,1.9),.03,4)
}
export function columpio(k,u,v,g,i){
 const c=cos(g),s=sin(g),S=(a,b,y)=>k.S(u+a*c-b*s,v+a*s+b*c,y),r=(A,B,w,t)=>k.b.rod('solid',t,A,B,w,w,4),t=TINTES[i%6]
 for(const a of [-1.9,1.9])for(const b of [-.8,.8])r(S(a,b,.1),S(a,0,2.4),.05,t)
 r(S(-1.9,0,2.4),S(1.9,0,2.4),.05,t)
 for(const a of [-.9,.9]){for(const d of [-.2,.2])r(S(a+d,0,2.4),S(a+d,0,.62),.012,NEGRO);k.mueble('solid',NEGRO,u+a*c,v+a*s,.5,.22,.55,.05,g)}
}
const muebles=[]
for(const [i,r] of juegosChicos.entries()){const c=medio(r);poner(c,'manchon',r,i);muebles.push([c[0]-1.6,c[1],2.2,2.2,i])}
const grupos=[]
{const c=medio(juegos);for(const [i,[u,v]] of [[0,14],[9,20],[-7,24],[13,-20],[8,-28]].entries()){const p=[c[0]+u,c[1]+v];grupos.push([p,i]);muebles.push([...p,2.4,2.4,i])}}
function* manchon(b,n,T,r,i){
 const k=libre(b,n,T);k.pisoLibre(r,TINTES[i%6],'cement',.215,7);yield
 if(!n)return
 const c=medio(r),f=llano(b,n,T,...c,i);f.pisoLibre(Array.from({length:8},(_,j)=>[1.9*cos(j*PI/4),1.9*sin(j*PI/4)]),TINTES[(i+3)%6],'cement',.23,7)
 const [u,v]=f.m.local([c[0]-1.6,c[1]]);if(i%3===2)columpio(f,u,v,0,i);else torreJuego(f,u,v,0,i);yield
}
// Arenero grande con sus caucheras: se dibuja por pedazos del contorno.
function* arenero(b,n,T){
 const k=libre(b,n,T);k.pisoLibre(juegos,'#cbb894','cement',.206,7);yield
 const C=(x,z,r)=>Array.from({length:14},(_,i)=>[x+r*cos(i*PI/7),z+r*sin(i*PI/7)])
 k.pisoLibre(C(-2763.5,14410.5,8.6),'#5a86bd','cement',.25,7);k.pisoLibre(C(-2789,14371,6),'#7fa9c4','cement',.25,7);yield
 if(n)for(const [p,i] of grupos){const f=llano(b,n,T,...p,i);if(i%3===2)columpio(f,0,0,0,i);else torreJuego(f,0,0,0,i);yield}
}
poner(medio(juegos),'arenero')
// Canal azul y caminos blancos del óvalo.
const canal=[[-2603.5,14300],[-2617,14312],[-2627,14322],[-2640,14322],[-2652,14330]]
function* ovalado(b,n,T){
 const k=libre(b,n,T),tira=(l,w,c,y)=>{for(let i=1;i<l.length;i++){const a=l[i-1],e=l[i],L=hypot(e[0]-a[0],e[1]-a[1]),x=-(e[1]-a[1])/L*w/2,z=(e[0]-a[0])/L*w/2;for(let t=0,N=ceil(L/6);t<N;t++){const P=f=>[a[0]+(e[0]-a[0])*f,a[1]+(e[1]-a[1])*f],A=P(t/N),B=P((t+1)/N);plana(b,'cement',[[A[0]+x,A[1]+z],[B[0]+x,B[1]+z],[B[0]-x,B[1]-z],[A[0]-x,A[1]-z]],y,c)}}}
 tira(canal,3.4,'#5b9ac0',.208);k.pisoLibre(Array.from({length:14},(_,i)=>[-2603.5+4.6*cos(i*PI/7),14300+4.6*sin(i*PI/7)]),'#5b9ac0','cement',.211,7);yield
}
poner([-2627,14322],'ovalado')

// ---------- Parqueaderos ----------
function* parqueadero(b,n,T,r){
 const k=libre(b,n,T);k.pisoLibre(r,'#8b8e91','road',.196,9);yield
 if(!n)return
 // Bahías a lado y lado, sobre los dos bordes largos.
 const L=r.map((p,i)=>{const q=r[(i+1)%r.length];return [hypot(q[0]-p[0],q[1]-p[1]),p,q]}).sort((a,b)=>b[0]-a[0]).slice(0,2),c=medio(r)
 for(const [l,p,q] of L){
  const u=(q[0]-p[0])/l,v=(q[1]-p[1])/l,s=(c[0]-p[0])*-v+(c[1]-p[1])*u>0?1:-1,N=[-v*s,u*s]
  for(let t=6,j=0;t<l-6;t+=2.6,j++){const A=[p[0]+u*t+N[0]*1,p[1]+v*t+N[1]*1],B=[A[0]+N[0]*4.8,A[1]+N[1]*4.8];plana(b,'solid',[[A[0]-u*.05,A[1]-v*.05],[A[0]+u*.05,A[1]+v*.05],[B[0]+u*.05,B[1]+v*.05],[B[0]-u*.05,B[1]-v*.05]],.222,LINEA);if(j%30===29)yield}
 }
 yield
}
for(const r of lotes)poner(medio(r),'lote',r)

// Andén ancho de tableta roja frente a la biblioteca, sobre la Calle 48B Sur, con fajas grises.
const FRENTE=[[-2256,14246],[-2243,14250],[-2196,14294],[-2199,14299],[-2214,14288],[-2246,14262]]
function* frenteBiblioteca(b,n,T){
 const k=piezas(b,altura,T,n,CERO,0);k.pisoLibre(FRENTE,'#dcab98','pavers',.2,6);yield
 if(n)for(let i=1;i<6;i++){const f=i/6,P=(a,c)=>[a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f],A=P(FRENTE[1],FRENTE[2]),B=P(FRENTE[5],FRENTE[4]);plana(b,'paving',[[A[0]-.4,A[1]-.4],[A[0]+.4,A[1]+.4],[B[0]+.4,B[1]+.4],[B[0]-.4,B[1]-.4]],.215,'#b9b8ae')}
 yield
}
poner([-2226,14272],'frenteBib')
// ---------- Luminarias del paseo ----------
const faroles=[]
{const l=caminos.filter(c=>c[0]===2&&c[1]>7).map(c=>c[2]);for(const r of l){let s=20;for(let i=1;i<r.length;i++){const a=r[i-1],e=r[i],L=hypot(e[0]-a[0],e[1]-a[1]);for(;s<L;s+=38){const f=s/L,p=[a[0]+(e[0]-a[0])*f-(e[1]-a[1])/L*4.9,a[1]+(e[1]-a[1])*f+(e[0]-a[0])/L*4.9];if(caminos.some(([,w,q])=>q.some((t,j)=>{if(!j)return false;const [c,d]=q[j-1],x=t[0]-c,z=t[1]-d,g=max(0,min(1,((p[0]-c)*x+(p[1]-d)*z)/(x*x+z*z||1)));return hypot(p[0]-c-g*x,p[1]-d-g*z)<w/2+.5})))continue;faroles.push([...p,atan2(e[1]-a[1],e[0]-a[0])])}s-=L}}}
for(const f of faroles)poner(f,'farol',f)
function farol(b,n,T,[x,z,a]){
 const k=llano(b,n,T,x,z,a);k.poste('solid','#8f9697',[0,0,.1],[0,0,8.2],.09,n===2?7:4,.055);if(!n)return
 for(const s of [-1,1]){k.b.rod('solid','#8f9697',k.S(0,0,8),k.S(0,s*1.1,8.35),.035,.035,4);k.mueble('solid','#cfd2cd',0,s*1.3,.26,.6,8.3,.12)}
}

// ---------- Edificios ----------
const cotaMedia=(m,q)=>max(...q.map(p=>altura(...m.p(...p))))+.18
// Centro de Felicidad: cubierta blanca muy plana sobre pórticos altos, vidrio retirado y dos patios.
// u va de la Avenida 24 al sur; v=0 es el lado de la Boyacá.
const CEFE=marco(-3207.3,14645.5,.668,.743),LC=241.9,WC=61.9,TC=11.6,PATIOS=[[93,118,-41,-16],[188,206,-41,-14]],VC=[-50,-12]
function* cefe(k){
 const {n}=k,blanco='#efeee8',som='#c9cac4',B=-4,vs=[-WC+.6,-.6]
 // Cubierta en tramos que dejan libres los patios.
 const losa=(u0,u1,v0,v1)=>k.caja('solid','#eceae4',(u0+u1)/2,(v0+v1)/2,u1-u0,v1-v0,TC,.7)
 let u=6;for(const [a,b,c,d] of PATIOS){losa(u,a,...VC);losa(a,b,VC[0],c);losa(a,b,d,VC[1]);u=b}losa(u,LC-6,...VC);yield
 if(n===2)for(let u=12;u<LC-8;u+=7.6)if(!PATIOS.some(p=>u>p[0]-1&&u<p[1]+1))k.caja('solid','#cfcec7',u,-31,.16,37,TC+.7,.09)
 yield
 // Cuerpo de vidrio de dos pisos con losa intermedia y testeros macizos.
 const cuerpo=[[8,VC[1]-1.5],[LC-8,VC[1]-1.5],[LC-8,VC[0]+1.5],[8,VC[0]+1.5]]
 for(let j=0;j<4;j++){
  const f=k.cara(cuerpo[j],cuerpo[(j+1)%4])
  f.pa('cement',som,0,B,f.L,4.6);f.pa('solid',blanco,0,5.3,f.L,.9,.16);f.pa('solid',blanco,0,TC-1.1,f.L,1.1,.1)
  if(!n){f.pa('solid','#4d5b62',0,.6,f.L,4.7,.02);f.pa('solid','#4d5b62',0,6.2,f.L,TC-7.3,.02);continue}
  // Paños ciegos blancos intercalados con el vidrio.
  const N=round(f.L/7.8),w=f.L/N
  for(let i=0;i<N;i++){
   for(const [y,h] of [[.6,4.7],[6.2,TC-7.3]])if((i*5+(y>5?2:0))%7===0)f.pa('solid',blanco,i*w,y,w,h,.05);else f.vidriera(i*w,y,w,h,.04,2.6,h/2,'#d9dbd8',0x4b5a62)
   if(i%8===7)yield
  }
  yield
 }
 for(const [a,b,c,d] of PATIOS){k.prisma([[a,c],[a,d],[b,d],[b,c]],1,TC+.7,'solid','#56656c',null);if(n)k.caja('grass','#8fae7d',(a+b)/2,(c+d)/2,b-a-.4,d-c-.4,TC-6,.1);yield}
 // Pórticos: columna, viga de borde y viguetas de la pérgola.
 const N=30,p=(LC-1.2)/N
 for(const [j,v] of vs.entries()){
  k.caja('solid',blanco,LC/2,v,LC,.55,TC-.1,.75)
  const pie=(u,v)=>altura(...k.m.p(u,v))-k.base-.2
  for(let i=0;i<=N;i++){
   const x=.6+p*i,y=pie(x,v);k.caja('solid',blanco,x,v,.5,.75,y,TC-y)
   if(n){const o=j?VC[1]:VC[0];k.caja('solid',blanco,x,(v+o)/2,.32,abs(v-o),TC,.5);if(n===2&&i<N)for(const f of [.33,.66])k.caja('solid','#d8d8d1',x+p*f,(v+o)/2,.12,abs(v-o),TC+.22,.2)}
   if(i%6===5)yield
  }
  if(n)for(const f of [.33,.66])k.caja('solid','#d8d8d1',LC/2,v+(j?-1:1)*11*f,LC-1,.14,TC+.4,.2)
  yield
 }
 for(const x of [.6,LC-.6]){
  k.caja('solid',blanco,x,-WC/2,.55,WC,TC-.1,.75)
  for(let v=-WC+9;v<-6;v+=8.7){const y=altura(...k.m.p(x,v))-k.base-.2;k.caja('solid',blanco,x,v,.75,.5,y,TC-y);if(n)k.caja('solid',blanco,x<9?x+2.7:x-2.7,v,5.4,.32,TC,.5)}
 }
 yield
 // Piso de ladrillo bajo la pérgola y en la entrada del parque.
 for(const [a,b,c,d] of [[1,LC-1,-11.8,-1.2],[1,LC-1,-WC+1.2,-50.2],[1,7.6,-50,-12],[LC-7.6,LC-1,-50,-12]]){k.piso(a,b,c,d,'#c39482','pavers',.2,7);yield}
}
// Templete de la fiesta del parque: losa blanca, dos muros sueltos a los lados y tarima.
const TARIMA=marco(-2695.7,14472.5,.79,.612)
function* tarima(k){
 const c='#dedcd4';k.caja('cement','#b7b3a8',0,0,18.6,16.6,-2.2,3.2);k.caja('pavers','#c7a493',0,-.2,18.2,16,1,.06);yield
 k.caja('cement',c,0,-7.4,17.2,.4,1,6.4);k.caja('solid','#eceae3',0,-.2,19.4,17.6,7.4,.55);k.caja('solid',NEGRO,0,.2,17,15.4,7.3,.1)
 for(const s of [-1,1]){k.caja('cement','#eceae3',s*10.7,-1.4,.45,16.1,-2,9.4);k.caja('cement',c,s*8.6,6.9,.5,.5,1,6.4)}
 yield
 if(!k.n)return
 for(let i=0;i<6;i++)k.caja('cement','#a9a59a',0,8.5+i*.36,7,.38,-2,3.05-i*.17)
 // Jardinera roja en media luna por detrás.
 for(let i=0;i<14;i++){const a=PI+.15+i*(PI-.3)/14,b=PI+.15+(i+1)*(PI-.3)/14,r=14.6,q=(t,R)=>[R*cos(t),R*sin(t)];const p=[q(a,r),q(b,r),q(b,r+.5),q(a,r+.5)];k.prisma(p,-1.6,.55,'cement',ROJO,ROJO);k.tapa([q(a,11.2),q(a,r),q(b,r),q(b,11.2)],.22,'grass','#7f9a62',false,k.S)}
 yield
}
// Coliseo: ladrillo entre columnas de concreto, franja alta de ventanas y cubierta amarilla a dos aguas desiguales.
const COLISEO=marco(-2516.5,14511.35,.4665,.8845)
function* coliseo(k){
 const {n}=k,U=17.45,V=14.6,cum=-4.5,H=7.2,X=10.4,ama='#dca23a'
 const y=v=>v<cum?X-(X-H)*(cum-v)/(V+cum+0):X-(X-H)*(v-cum)/(V-cum)
 k.prisma([[-U,V],[U,V],[U,-V],[-U,-V]],-1.6,H,BRI,'#b06a50',null,(f)=>{
  f.pa(BRI,'#b06a50',0,-1.6,f.L,H+1.6);if(!n){f.pa('solid','#39444a',1,4.9,f.L-2,1.6,.03);return true}
  const N=round(f.L/5.8),w=f.L/N
  for(let i=0;i<N;i++){if(f.L>32||i%2===0)f.vidriera(i*w+.5,4.8,w-1,1.7,.04,1.3,.85,'#4d5a52',0x3a464c);else f.pa('solid','#8f523f',i*w+.5,4.8,w-1,.12,.03)}
  for(let i=0;i<=N;i++)f.saliente('cement','#c2beb2',min(f.L-.5,max(0,i*w-.25)),-1.6,.5,H+1.6,.22)
  return true});yield
 for(const u of [-U,U]){const q=[[u,-V],[u,cum],[u,V]].map(p=>k.P(...p,p[1]===cum?X:H)),l=u>0?[k.P(u,V,H),k.P(u,-V,H),k.P(u,cum,X)]:[k.P(u,-V,H),k.P(u,V,H),k.P(u,cum,X)];k.b.face(BRI,l,'#b06a50',[0,0,9,0,4,1])}
 const a=.8,t=(v0,y0,v1,y1,u0,u1,c)=>{const l=[k.P(u0,v1,y1),k.P(u1,v1,y1),k.P(u1,v0,y0),k.P(u0,v0,y0)];k.b.face('solid',l,c);k.b.face('solid',[...l].reverse().map(([x,y,z])=>[x,y-.12,z]),'#8d8a80')}
 const bajo=(v,s)=>y(v)-(X-H)/(s>0?V-cum:V+cum)*a+.15,N=n===2?12:3
 for(let i=0;i<N;i++){const u0=-U-a+(2*U+2*a)*i/N,u1=-U-a+(2*U+2*a)*(i+1)/N,c=i%2?ama:'#d59a33';t(-V-a,bajo(-V,-1),cum,X+.15,u0,u1,c);t(cum,X+.15,V+a,bajo(V,1),u0,u1,c)}
 yield
 if(!n)return
 // Entrada por la vía de servicio, con su marquesina.
 const f=k.cara([U,V],[U,-V]);f.vidriera(11,-.1,7,3,.06,1.75,3,'#3e4a45',0x2e383d);k.caja('solid','#7d8a5a',U+1.6,0,3.2,9,3.2,.22);for(const v of [-4,4])k.caja('cement','#c2beb2',U+2.9,v,.3,.3,-1.6,4.8)
 yield
}
// Portería del parque: torre roja, muro rojo con su ventana cuadrada y caseta de concreto con reja; el paso queda en medio.
function* entrada(k){
 const {n}=k,con='#a7a498',B=-1.2
 k.piso(-8.6,10.8,2.9,6.6,'#dcab98','pavers',.2,5);k.piso(-1,4.4,-6.4,2.9,'#dcab98','pavers',.2,5);yield
 k.caja('cement',con,-4.7,0,7.2,5.6,B,4.6);k.caja('cement','#bcb9ad',-1.2,0,16,6.6,3.4,.35);yield
 if(n){const f=k.cara([-8.3,2.8],[-1.1,2.8]);f.pa('solid',NEGRO,3.6,.3,3.2,2.5,.03);for(let s=3.65;s<6.8;s+=n===2?.2:.5)f.pa('solid','#565d5e',s,.3,.05,2.5,.07);f.letrero('PARQUE EL TUNAL',1.9,2.35,.21,.05,ROJO,{romano:false,grueso:.17})}
 for(const z of [-2.8,2.8])k.caja('cement',con,6.3,z,.4,.4,B,4.6)
 // El muro rojo mira a la calle, con el hueco cuadrado cerca de la torre.
 {const v=2.95,m=(u,w,y,a)=>k.caja('solid',ROJO,u,v,w,.4,y,a);m(5.2,1.6,B,5.5);m(8.3,1.2,B,5.5);m(6.85,1.7,B,2.4);m(6.85,1.7,2.9,1.4)}
 k.caja('solid',ROJO,9.7,2.4,1.9,1.9,B,1.4)
 k.barra('solid',ROJO,[9.7,2.4,B],[9.7,2.4,7.6],1,n===2?16:8);k.tapa(Array.from({length:n===2?16:8},(_,i,)=>[9.7+cos(-i*PI/(n===2?8:4)),2.4+sin(-i*PI/(n===2?8:4))]),7.6,'solid','#a22826')
 yield
 if(n===2)for(const u of [.6,2.2,3.8])k.mueble('solid','#7b8284',u,-1.2,.16,1.1,.2,1)
}
// Caseta corriente del parque: muro rojo o ladrillo, puerta y cubierta plana.
const caseta=(L,W,H,muro,techo,o={})=>function*(k){
 k.prisma([[-L/2,W/2],[L/2,W/2],[L/2,-W/2],[-L/2,-W/2]],-1.2,H,o.mat??'cement',muro,null,o.abierta?()=>true:null)
 if(o.abierta){const N=max(2,round(L/6));for(let i=0;i<=N;i++)for(const v of [-W/2+.3,W/2-.3])k.caja('cement','#c9c6bb',-L/2+.3+(L-.6)*i/N,v,.35,.35,-1.2,H+1.2);k.caja('cement',muro,0,-W/2+.3,L-.8,.25,-1.2,3.4)}
 k.caja('solid',techo,0,0,L+.9,W+.9,H,.25)
 if(k.n&&!o.abierta){const f=k.cara([-L/2,W/2],[L/2,W/2]);const N=max(1,floor(L/4));for(let i=0;i<N;i++){const s=L/N*i;f.pa('solid','#59605f',s+.5,.05,1,2.15,.04);if(L/N>3.3)f.vidriera(s+2,1.1,min(1.6,L/N-2.4),1,.04,.8,1,'#e0dfd8')}}
 yield
}
// Kiosco de cuatro ventanillas con cortina metálica y alero.
function* kiosco(k){
 k.prisma([[-2.35,2.35],[2.35,2.35],[2.35,-2.35],[-2.35,-2.35]],-1,2.7,'cement',ROJO,null,f=>{f.pa('cement',ROJO,0,-1,f.L,3.7);if(k.n){f.pa('solid','#b9bcb8',.7,1,f.L-1.4,1.35,.04);if(k.n===2)for(let y=1.15;y<2.3;y+=.2)f.pa('solid','#969a97',.7,y,f.L-1.4,.04,.06);f.pa('solid','#dedcd4',.5,.9,f.L-1,.1,.22)}return true})
 k.caja('solid','#c4c6c1',0,0,5.5,5.5,2.7,.18);k.caja('solid','#8f9492',0,0,1.6,1.6,2.88,.5);yield
}
// Capilla del Templete Juan Pablo II: cubierta a cuatro aguas sobre columnas.
function* templete(k){
 const e=6.4;k.caja('pavers','#b9877a',0,0,13.6,13.6,-1.4,1.55)
 for(const u of [-1,1])for(const v of [-1,1])k.caja(BRI,LADRILLO,u*5,v*5,.7,.7,0,3.2)
 const p=[[-e,e],[e,e],[e,-e],[-e,-e]];for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4];k.b.face('solid',[k.P(...a,3.1),k.P(...b,3.1),k.P(0,0,5.6)],i%2?'#53595c':'#474d50')}
 k.tapa(rectan(e),3.1,'solid','#8a867b',true);yield
 if(k.n){k.caja('cement','#d6d3c8',0,-2.6,2.2,1,.15,1);k.caja('solid','#e8e6de',0,-3.4,.14,.14,.15,2.6);k.caja('solid','#e8e6de',0,-3.4,.9,.14,2,.14)}
 yield
}
const rectan=e=>[[-e,e],[e,e],[e,-e],[-e,-e]]
const casa=(nombre,x,z,c,s,L,W,arma,o={})=>{const m=marco(x,z,c,s);return {nombre,m,predios:[],celda:celdaDe([x,z]),cota:()=>cotaMedia(m,[[0,0],[L/2,W/2],[-L/2,-W/2]]),cuerpos:{a:[-L/2,L/2,-W/2,W/2]},arma,...o}}
// Porterías: +v sale a la calle. Los cuerpos dejan libre el paso de cuatro metros y medio.
const puerta=(nombre,x,z,c,s,predios=[])=>casa(nombre,x,z,c,s,17,7,entrada,{predios,cuerpos:{caseta:[-8.3,-1.1,-2.8,2.8],muro:[4.4,8.9,2.7,3.2],torre:[8.7,10.7,1.4,3.4]},paso:[1.4,9,-9],alto:7.6})
// Casetas de comidas y servicios: predio, centro y rumbo de su planta. Las tres del óvalo van donde están en la
// aérea: Catastro las trae sobre el sendero.
const kioscos=[[2214594054,-2926.5,14280,0.89,-0.455],[2214594055,-2923.9,14285.2,-0.455,-0.89],[2214594056,-2920.5,14292.1,-0.455,-0.89],[2214594057,-2918,14297,0.89,-0.455],[2214974989,-2478.2,14032.1,-0.5,-0.866],[2214974990,-2482.7,14035.3,-0.514,-0.857],[2214974993,-2467.1,14025,-0.5,-0.866],[2214974994,-2471.7,14028.2,-0.509,-0.861],[2214979072,-2561.6,14245.8,-0.927,0.375],[2214979073,-2559.6,14250.9,-0.927,0.375],[2214979074,-2556.6,14258.5,-0.358,-0.934],[2214979075,-2554.5,14263.5,-0.375,-0.927],[2214979076,-2607.7,14276.8,0.364,0.931],[2214979077,-2547.2,14284.8,0.934,-0.358],[2214979078,-2603.7,14281.8,0.358,0.934],[2214979079,-2545.2,14289.9,-0.927,0.375],[2214979080,-2599.7,14287,0.927,-0.375],[2214979081,-2542.4,14297.1,0.358,0.934],[2214979082,-2540.3,14302.1,-0.375,-0.927],[2214987264,-2625.6,14767.7,0.902,-0.431],[2214987265,-2623.1,14772.6,0.898,-0.439],[2214987266,-2619.7,14779.4,0.89,-0.455],[2214987269,-2617.2,14784.4,0.894,-0.447]]
const menores=[[2214594052,-2931.5,14263,.888,-.46,6.2,6.2],[2214606336,-2804,14889.6,-.882,.472,9.6,6.9],[2214974991,-2524.9,14059.2,-.807,.591,10.1,8.9],[2214974992,-2575.7,14079.9,-.882,.472,9.6,6.9],[2214974996,-2439.6,14052.4,.466,.885,6.3,6.3],[2214974997,-2436.2,14060.1,.466,.885,6.3,6.3],[2214987268,-2654.2,14820.2,.453,.891,6.3,5.8],[2215364101,-2410.7,14185.7,.854,-.521,8.9,6],[2215368192,-2298.8,14401.6,.886,-.463,9.6,6.8]]
export const sitios=[
 {nombre:'Centro de Felicidad El Tunal',m:CEFE,predios:[2214225408],celda:celdaDe(CEFE.p(121,-31)),celdas:['-12_58','-13_57','-13_58','-12_57'],cota:()=>max(...[[8,-13],[121,-13],[234,-13],[8,-49],[121,-49],[234,-49]].map(q=>altura(...CEFE.p(...q))))+.25,
  cuerpos:{vidrio:[8,LC-8,VC[0]+1.5,VC[1]-1.5]},muebles:[...[-WC+.6,-.6].flatMap(v=>Array.from({length:31},(_,i)=>[.6+(LC-1.2)/30*i,v,.5,.75])),...[.6,LC-.6].flatMap(u=>[-52.9,-44.2,-35.5,-26.8,-18.1,-9.4].map(v=>[u,v,.75,.5]))],
  libres:[[-2,LC+2,-WC-2,2]],arma:cefe},
 {nombre:'Tarima del parque El Tunal',m:TARIMA,predios:[],celda:celdaDe([-2695.7,14472.5]),cota:()=>altura(-2695.7,14472.5)+.1,cuerpos:{tarima:[-10.9,10.9,-9.5,8.3]},arma:tarima},
 {nombre:'Coliseo El Tunal',m:COLISEO,predios:[2214983168],celda:celdaDe([-2516.5,14511.35]),cota:()=>cotaMedia(COLISEO,[[-17,-14],[17,-14],[17,14],[-17,14]]),cuerpos:{sala:[-17.5,17.5,-14.7,14.7]},muebles:[[20.35,-4,.3,.3],[20.35,4,.3,.3]],arma:coliseo,puertas:[[[24,-1],[18,-1]]]},
 puerta('Entrada 1, Avenida 24',-2912.4,14252.1,-.898,.44,[2214594050]),
 puerta('Entrada 2, Calle 48B Sur',-2446.1,14040.4,-.472,-.882,[2214974995]),
 puerta('Entrada 4, Avenida 19C',-2273.2,14407.7,.898,-.44,[2215368193]),
 puerta('Entrada 5, Avenida 58A Sur',-2641.6,14814.6,.89,-.456,[2214987267]),
 casa('Entrada 3, Biblioteca',-2260.3,14236.1,-.49,-.872,8.8,6.8,caseta(8.4,6.4,3.3,ROJO,'#a7a498',{abierta:true}),{predios:[2215364103],cuerpos:{muro:[-4.2,4.2,-3.2,-2.7]}}),
 casa('Baños de la entrada 1',-2790.4,14269.2,.636,-.771,17,9,caseta(16.4,8.4,3.2,ROJO,'#7e4a3d'),{predios:[2214594053]}),
 casa('Administración del parque',-2804,14252.2,.79,.61,16,12.4,caseta(15.6,12,3.6,'#d6d3c8','#eae8e0'),{predios:[2214594051]}),
 casa('Baños del óvalo',-2631.4,14396,.992,.126,23.9,6.6,caseta(23.6,6.2,3.2,'#c7c4b8','#d8d6cc')),
 casa('Graderías de la pista',-2433.5,14154.4,.55,.835,26.6,12.2,caseta(26,11.6,4.6,'#c9c6bb','#ecebe5',{abierta:true}),{predios:[2215364100],cuerpos:{muro:[-13,13,-6,-5.3]}}),
 casa('Aula ambiental',-2416,14460.5,1,0,28,12.6,caseta(28,12.6,4,ROJO,'#8f9ba0'),{predios:[2215368194]}),
 casa('Tienda del óvalo',-2609.5,14350.1,.9,-.443,9.8,6.5,caseta(9.4,6.1,3,ROJO,'#cfd0ca')),
 {...casa('Templete Juan Pablo II',-2731.7,14235.7,.988,.154,13.6,13.6,templete),cuerpos:{a:[-5.35,-4.65,-5.35,-4.65],b:[4.65,5.35,-5.35,-4.65],c:[-5.35,-4.65,4.65,5.35],d:[4.65,5.35,4.65,5.35]}},
 {...casa('Cancha de hockey',-2770,14669.4,.469,-.883,22.2,39.7,hockey),cuerpos:{a:[-11.1,-10.9,-19.8,19.8],b:[10.9,11.1,-19.8,19.8],c:[-11.1,11.1,-19.9,-19.7],d:[-11.1,-2,19.7,19.9],e:[2,11.1,19.7,19.9]}},
 casa('Caseta del patinódromo',-2863.6,14588.3,.886,.465,12,5.4,caseta(12,5.2,3,'#dcdad2','#efeee8')),
 ...kioscos.map(([id,x,z,c,s],i)=>casa('Kiosco '+(i+1),x,z,c,s,4.9,4.9,kiosco,{predios:[id]})),
 ...menores.map(([id,x,z,c,s,L,W],i)=>casa('Caseta '+(i+1),x,z,c,s,L,W,caseta(L-.2,W-.2,3,i%3?'#c7c4b8':ROJO,'#a9aba6'),{predios:[id]}))
]
// Cancha de hockey sobre patines: placa clara con valla baja.
function* hockey(k){
 k.piso(-11,11,-19.8,19.8,'#dcdad2','cement',.21,7);yield
 for(const [u,v,w,d] of [[-11,0,.12,39.6],[11,0,.12,39.6],[0,-19.8,22,.12],[-6.5,19.8,9,.12],[6.5,19.8,9,.12]])for(let N=ceil(max(w,d)/6),i=0;i<N;i++){const f=(i+.5)/N-.5;k.mueble('solid','#e9e8e1',u+(w>d?w*f:0),v+(d>w?d*f:0),w>d?w/N:w,d>w?d/N:d,.1,1.1)}
 yield
}
const base=registro(sitios)
export const celdasParqueTunal=[...new Set([...celdas,...sitios.flatMap(s=>s.celdas??[s.celda])])]
export const {sustituye,huellasCentro,arboladoOnce,prepararCelda}=base
export const estorbos=[...muebles.map(([x,z,w,d])=>[x,z,w,d,0]),...faroles.map(([x,z,a])=>[x,z,.2,.2,a])]
for(const [u,v] of [[-34,-50],[34,-50],[-34,50],[34,50]])estorbos.push([...marco(PISTA[0],PISTA[1],cos(PISTA[2]),sin(PISTA[2])).p(u,v),.3,.3,0])
export function murosInstitucionales(id,rect){
 base.murosInstitucionales(id,rect)
 for(const [x,z,w,d,a] of estorbos)if(celdaDe([x,z])===id)rect(x,z,w,d,a,0,false)
}
// La vía de servicio del parque es de asfalto.
export const pisoVia=(nombre,x,z)=>nombre==='Vía de servicio'&&x>-2740&&x<-2380&&z<14640?['road',0xa4a7a9,6.3]:null
const taller={camino,cancha,atletismo:pistaAtletica,patines:patinodromo,bmx:circuito,beisbol:diamante,plazoleta,flores,manchon,arenero,ovalado,lote:parqueadero,farol,frenteBib:frenteBiblioteca}
export function* dibujar(b,t,n,d,h,T,mats){
 yield* base.dibujar(b,t,n,d,h,T,mats)
 let i=0
 for(const e of pisos.get(t.id)??[]){
  if(e[0]==='camino'){camino(b,n,e);if(++i%24===0)yield;continue}
  if(e[0]==='ladrillo'){plana(b,'pavers',e[1],.198,'#dcab98',.42);if(++i%24===0)yield;continue}
  if(e[0]==='farol'){farol(b,n,T,e[1]);if(++i%8===0)yield;continue}
  yield* taller[e[0]](b,n,T,...e.slice(1));yield
 }
}
