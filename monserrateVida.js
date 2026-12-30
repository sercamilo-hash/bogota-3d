// Gente de los cerros: peregrinos y turistas en la cumbre de Monserrate, en la de Guadalupe y por el sendero, y quien
// atiende el corredor de ventas. Son las figuras de la sala (figurasSala.js), una instancia cada una: cuarenta personas
// cuestan nueve llamadas de dibujo. Las cinco más cercanas del sendero siguen siendo de monserrateGente.js.
// Los sitios se arman una sola vez, al acercarse; después sólo se mueven y se dibujan los más próximos.
import {mobile,horaLocal} from './render.js'
import {altura} from './relieve.js'
import {pisoCerro,pisoCerroCerca} from './pisosCerro.js'
import {figurasSala} from './figurasSala.js'
import {aMundo} from './santuarioMonserrate.js'
import * as senda from './monserrateSendero.js'
import {ligero} from './nivelGrafico.js'
const {abs,atan2,cos,floor,hypot,max,min,round,sin,PI}=Math
const PERSONAS=['mujer07','hombre17','mujer14','hombre07','mujer11','hombre04','obrero01'],TOPE=ligero?6:mobile?12:36,VISTA=mobile?42:75,ANDANTES=mobile?4:10
// La ropa se corre un poco de tono para que dos personas iguales no lo parezcan.
const TONOS=[[1,1,1],[.72,.78,.92],[1,.84,.78],[.8,.86,.74],[.66,.66,.7],[.95,.95,.72]]
const rumbo=(u,v)=>atan2(u,-v)
let serie=0
const quieto=(x,z,a,persona=serie)=>({x,z,y:pisoCerroCerca(x,z,altura(x,z)+.2)??altura(x,z)+.2,a,v:0,persona:PERSONAS[serie%6],tono:serie++*5%6,fase:serie*.37%1,d:0})
// Ruta muestreada cada medio metro sobre los pisos del cerro. Devuelve null si en algún punto no hay por dónde pasar.
export function ruta(puntos){
 const X=[],Z=[],Y=[];let y=null
 for(let i=1;i<puntos.length;i++){
  const [a,b]=puntos[i-1],[c,d]=puntos[i],n=max(1,round(hypot(c-a,d-b)/.5))
  for(let k=i>1?1:0;k<=n;k++){const x=a+(c-a)*k/n,z=b+(d-b)*k/n;y=y===null?pisoCerroCerca(x,z,altura(x,z)+.2):pisoCerro(x,z,y)??(abs(altura(x,z)+.2-y)<.5?altura(x,z)+.2:null);if(y===null)return null;X.push(x);Z.push(z);Y.push(y)}
 }
 return {X,Z,Y,n:X.length-1}
}
const anda=(r,s,d,v,sube=1)=>r&&{r,s:s*r.n,lado:d,paso:v,sube,x:r.X[0],z:r.Z[0],y:r.Y[0],a:0,v:0,pausa:0,persona:PERSONAS[serie%6],tono:serie++*5%6,fase:serie*.61%1,d:0}
const corro=(x,z,n,r,g)=>Array.from({length:n},(_,i)=>{const t=g+i*2*PI/n;return quieto(x+r*cos(t),z+r*sin(t),rumbo(-cos(t),-sin(t)))})
const W=(u,v)=>aMundo(u,v),hacia=(u,v,du,dv)=>{const [x,z]=W(u,v),[X,Z]=W(u+du,v+dv);return quieto(x,z,rumbo(X-x,Z-z))}
// --- Cumbre de Monserrate ---
export function monserrate(obra,datos){
 const g=[],via=id=>datos.caminos.find(c=>c.id===id).p
 // Quien atiende, detrás del mostrador, y quien mira o compra.
 obra.puestos.forEach((p,i)=>{
  const {A,B,D}=p,l=hypot(D[0]-A[0],D[1]-A[1]),u=(D[0]-A[0])/l,v=(D[1]-A[1])/l,en=(s,f)=>[A[0]+(B[0]-A[0])*s+u*f,A[1]+(B[1]-A[1])*s+v*f],y=p.tablado
  if(i%5!==3){const q=quieto(...en(.35+.3*(i*7%3)/2,1.05),rumbo(-u,-v));q.y=y;q.atiende=true;g.push(q)}
  if(i%3===1){const q=quieto(...en(.3+.1*(i%4),-.5),rumbo(u,v));q.y=p.yA+(p.yB-p.yA)*(.3+.1*(i%4));g.push(q)}
 })
 // Asomados al antepecho, mirando la ciudad, de a uno o en pareja.
 const at=datos.atrio,borde=(i,t)=>{const a=at[i],b=at[i+1],l=hypot(b[0]-a[0],b[1]-a[1]);let nx=(b[1]-a[1])/l,nz=(a[0]-b[0])/l;const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,[X,Z]=W(14,-30);if((X-x)*nx+(Z-z)*nz<0){nx=-nx;nz=-nz}return quieto(x+nx*.62,z+nz*.62,rumbo(-nx,-nz)+(i*3%5-2)*.12)}
 for(const [i,t] of [[1,.35],[1,.47],[2,.3],[3,.12],[3,.2],[3,.62],[4,.28],[4,.36],[4,.75],[5,.4],[6,.3],[6,.42],[7,.45]])g.push(borde(i,t))
 for(const [u,v,n,r,a] of [[13,-22,3,.62,.4],[8.5,-36,4,.75,1],[19.5,-41,2,.45,.2],[17,-52,3,.6,2],[29.5,-9,2,.46,1.4],[36,20,3,.62,.8]])g.push(...corro(...W(u,v),n,r,a))
 // Los que se toman la foto frente a la fachada, y los de adentro de la nave.
 for(const q of [[12,-12,0,-1],[12.8,-12,0,-1],[12.5,-15.4,0,1],[2.6,9,-1,0],[2.6,14,-1,0],[24.6,45,-1,.2],[10.4,44.1,.1,1],[15.9,44,-.1,1],[17.4,44.2,-.2,1],[2.4,49.3,.1,1],[3.5,49.1,-.1,1],[3,47.8,0,1],[23.4,30,.6,1],[12.4,8.4,.1,1]])g.push(hacia(...q))
 // Caminantes.
 const R=(...p)=>ruta(p),nave=R(W(14.5,-4),W(14.5,2.6),W(14.5,7.5),W(13.2,11),W(13.2,43.9),W(20,43.9),W(20.6,43.4),W(23.4,43.4),W(23.9,14),W(23.9,8),W(24.4,2.6),W(19,2.6),W(19,-4))
 const corredor=ruta([W(43,40.8),W(47.4,53),W(55.6,71.5),...via(360394834).slice(0,-1)]),subida=ruta([...via(86974057).slice(0,10).reverse(),W(14,-46),W(12.5,-20),W(14,-6)])
 const costado=ruta(via(30307496)),cruz=ruta(via(86499973)),patio=R(W(30,-6),W(33,6),W(36.5,18),W(38,34),W(43,40.8)),santaClara=ruta(via(1055550027).slice(0,-4))
 for(const [r,l] of [[nave,[[.02,.0,.8,1],[.3,.3,.75,1],[.62,0,.8,1],[.8,.2,.7,-1]]],[corredor,[[.1,.7,.9,1],[.22,-.7,.8,-1],[.35,.5,1,1],[.48,-.9,.85,-1],[.6,.8,.9,1],[.72,-.4,.95,-1],[.85,.6,.8,1],[.15,1,.75,1]]],[subida,[[.1,.5,.8,1],[.35,-.5,.95,-1],[.55,.4,.7,1],[.8,-.4,.9,-1],[.9,.8,.8,1]]],
  [costado,[[.05,.4,.8,1],[.3,-.4,.9,-1],[.5,.3,.7,1],[.75,-.3,.85,-1]]],[cruz,[[.1,.3,.7,1],[.3,-.3,.8,-1],[.5,.3,.65,1],[.75,-.3,.8,1]]],[patio,[[.2,.6,.8,1],[.7,-.6,.9,-1]]],[santaClara,[[.2,.3,.8,1],[.6,-.3,.8,-1]]]])for(const q of l){const a=anda(r,...q);if(a)g.push(a)}
 // Frente a las estaciones del viacrucis, quien reza.
 for(const i of [3,7,11,12]){const [x,z]=datos.viacrucis[i];let m=null;for(const [X,Z] of via(86499973).concat(via(86974057))){const d=hypot(X-x,Z-z);if(!m||d<m[0])m=[d,X,Z]}
  if(m[0]<7){const q=quieto(x+(m[1]-x)*.96,z+(m[2]-z)*.96,rumbo(x-m[1],z-m[2]));g.push(q)}}
 return g
}
// --- Cima de Guadalupe ---
export function guadalupe(){
 const g=[]
 for(const [x,z] of [[4146.9,8474.4],[4146.8,8475.5],[4148.5,8488.6],[4149,8496.8],[4149.2,8497.9],[4153,8511.4]])g.push(quieto(x,z,-PI/2+(z%1-.5)*.4))
 g.push(...corro(4158.6,8493,3,.6,.5),...corro(4155,8481,2,.45,1.2),...corro(4163,8503,3,.62,.1),...corro(4159,8439.5,2,.46,.7),quieto(4156.6,8487.8,rumbo(1,-.6)),quieto(4155.8,8488.7,rumbo(1,-.6)))
 for(const p of [[[4190,8487.6],[4181,8492.4],[4174,8496.4],[4160,8497],[4151,8497.4],[4148.9,8494],[4148.3,8486],[4147.1,8476],[4147.6,8469],[4149.7,8466],[4150.3,8464],[4151.6,8459.4],[4152,8458.2],[4154.1,8450.6],[4154.7,8446],[4158,8440]],[[4156.4,8513],[4155.6,8500],[4154,8492],[4153,8476],[4160,8468],[4164,8463],[4165,8456.6]]]){const r=ruta(p);for(const q of [[.1,.25,.8,1],[.45,-.25,.9,-1],[.8,.2,.75,1]]){const a=anda(r,...q);if(a)g.push(a)}}
 return g
}
// --- Quien atiende y quien descansa en el sendero ---
export function descansos(){
 const g=[],en=(s,d,mira)=>{const [x,z,u,v]=senda.punto(s),q={x:x-v*d,z:z+u*d,y:senda.losa(s),v:0,persona:PERSONAS[serie%6],tono:serie++*5%6,fase:serie*.37%1,d:0,atiende:true};const e=Math.sign(d)*mira;q.a=rumbo(-v*e,u*e);g.push(q)}
 // Al lado de su carrito, de cara al camino.
 for(const [s,lado,l,fondo,clase] of senda.puestos)if(clase===1&&![978,983.5].includes(s)&&s<1700||s===1900.6)en(s+l/2+.8,lado*(senda.MEDIO+1.35),-1)
 // Asomados a la ciudad en cada mirador.
 for(const [s,lado] of [[581.9,-1],[752,1],[753,1],[901.8,-1],[987,-1],[1132.2,-1],[1656,1],[1657.1,1],[1960.8,1]])en(s,lado*(senda.MEDIO+1.35),1)
 return g
}
// --- Estación de abajo: la fila de la taquilla, y quienes llegan y se van ---
export function abajo(){
 const g=[];for(let i=0;i<8;i++)g.push(quieto(2960.6+i*.78,7729.2+i*.52+(i%2)*.16,rumbo(-.83,-.56)+(i%3-1)*.25))
 g.push(...corro(2953.6,7732.6,3,.6,.7),...corro(2969.6,7734.2,2,.45,.3),quieto(2956.4,7730.6,rumbo(.2,-1)))
 for(const q of [[.1,.5,.9,1],[.5,-.5,1,-1],[.8,.3,.8,1]]){const a=anda(ruta([[2951.4,7734.6],[2958,7732.4],[2964.6,7733.6],[2972.6,7734.7]]),...q);if(a)g.push(a)}
 return g
}
const SITIOS=[{x:2960,z:7728,r:150,g:null,async traer(){return abajo()}},{x:3000,z:7000,r:900,g:null,async traer(){return descansos()}},{x:3385,z:7170,r:330,g:null,async traer(){const [m,d]=await Promise.all([import('./monserrate.js'),import('./monserrateDatos.js')]);await m.prepararCelda();return monserrate(m.cumbre(),d)}},
 {x:4160,z:8480,r:190,g:null,async traer(){const m=await import('./guadalupe.js');await m.prepararCelda();return guadalupe()}}]

export function vidaCerros(T,scene){
 const figuras=figurasSala({T,scene,cupo:TOPE}),cerca=[],camino=[],malla=new Map();let turno=0,reloj=0,vacio=true
 const orden=(a,b)=>a.l-b.l
 // De noche queda menos gente; el santuario y las dos líneas cierran tarde.
 const cuanta=()=>horaLocal<0||horaLocal>=6&&horaLocal<18?1:horaLocal>=18&&horaLocal<22.5?.6:.2
 function escoger(p){
  cerca.length=0;const parte=cuanta()
  for(const s of SITIOS){
   if(hypot(p.x-s.x,p.z-s.z)>s.r)continue
   if(!s.g){if(!s.pide){s.pide=true;s.traer().then(g=>{s.g=g}).catch(e=>{s.pide=false;console.warn('Gente de los cerros pendiente',e)})}continue}
   for(let i=0;i<s.g.length;i++){const q=s.g[i];q.l=hypot(q.x-p.x,q.z-p.z);if(q.l<VISTA&&i*.618%1<parte)cerca.push(q)}
  }
  const s0=senda.cercano(p.x,p.z)?.[0]??null
  if(s0!==null)for(let i=0;i<ANDANTES;i++){
   const q=camino[i]??={s:null,paso:i%5===4?2.9:.75+.09*i,sube:i%3?1:-1,x:0,z:0,y:0,a:0,v:0,persona:PERSONAS[(i*3+1)%6],tono:(i*5+2)%6,fase:i*.29%1,sendero:true}
   if(q.s===null||abs(q.s-s0)>95){const lado=q.s===null?(i%2?1:-1):q.s<s0?1:-1;q.s=s0+lado*(q.s===null?26+i*6:80+i*1.3);if(i%5!==4)q.sube=(i*7+floor(reloj))%3?1:-1}
   q.l=hypot(q.x-p.x,q.z-p.z);if(q.s>4&&q.s<senda.LARGO-4&&i/ANDANTES<parte+.2)cerca.push(q)
  }else for(const q of camino)q.s=null
  cerca.sort(orden);if(cerca.length>TOPE)cerca.length=TOPE
 }
 function mover(q,p,dt){
  const estorba=hypot(q.x-p.x,q.z-p.z)<.8
  if(q.sendero){
   if(!estorba)q.s+=q.sube*q.paso*dt
   q.s=max(1,min(senda.LARGO-1,q.s));const [x,z,u,v]=senda.punto(q.s),d=q.sube*(q.paso>2?.1:.62)
   q.x=x-v*d;q.z=z+u*d;q.y=senda.cotaSendero(q.s);q.a=atan2(u*q.sube,-v*q.sube);q.v=estorba?0:q.paso;return
  }
  const r=q.r
  if(q.pausa>0){q.pausa-=dt;q.v=0}
  else if(estorba)q.v=0
  else{q.v=q.paso;q.s+=q.sube*q.paso*dt*2;if(q.s<=0||q.s>=r.n){q.s=max(0,min(r.n,q.s));q.sube*=-1;q.pausa=2+q.fase*4}}
  const i=min(r.n-1,floor(q.s)),t=q.s-i,u=r.X[i+1]-r.X[i],v=r.Z[i+1]-r.Z[i],l=hypot(u,v)||1
  // El carril va a la derecha del que camina: al devolverse se pasa al otro lado poco a poco.
  const quiere=abs(q.lado)*q.sube;q.d+=max(-dt*.5,min(dt*.5,quiere-q.d));const A=atan2(u*q.sube,-v*q.sube);let e=A-q.a;e=atan2(sin(e),cos(e));q.a+=max(-3*dt,min(3*dt,e))
  q.x=r.X[i]+u*t-v/l*q.d;q.z=r.Z[i]+v*t+u/l*q.d;q.y=r.Y[i]+(r.Y[i+1]-r.Y[i])*t
 }
 return function(p,dt){
  reloj+=dt
  if((turno-=dt)<=0){turno=.3;escoger(p)}
  if(!cerca.length){if(!vacio&&figuras.armada){figuras.empezar(p.x,0,p.z);figuras.terminar();vacio=true}return}
  figuras.pedir();if(!figuras.armada)return
  vacio=false;figuras.empezar(p.x,cerca[0].y,p.z)
  for(let k=0;k<cerca.length;k++){
   const q=cerca[k];if(q.r||q.sendero)mover(q,p,min(dt,.1))
   // Quien está quieto y el jugador se le encima, no se dibuja adentro de él.
   if(!q.r&&!q.sendero&&!q.atiende&&hypot(q.x-p.x,q.z-p.z)<.3)continue
   if(figuras.poner(q,dt,q.x,q.y,q.z,q.a,q.v))teñir(q)
  }
  figuras.terminar()
 }
 // El tono de la figura recién puesta, que es la última de su malla.
 function teñir(q){
  let m=malla.get(q.persona)
  if(!m){m=figuras.mallas.find(m=>m.name==='Jugadores '+q.persona);if(!m)return;m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(TOPE*3).fill(1),3);malla.set(q.persona,m)}
  const i=m.count-1,t=TONOS[q.tono];if(i<0||m.instanceColor.getX(i)===Math.fround(t[0])&&m.instanceColor.getZ(i)===Math.fround(t[2]))return
  m.instanceColor.setXYZ(i,...t);m.instanceColor.needsUpdate=true
 }
}
