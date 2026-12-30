// Venecia, Madelena y la ladera de Ciudad Bolívar: el parque y la iglesia de Venecia, los colegios grandes, la planta de
// Colmotores, los patios de buses, la estación de policía y los parques con sus canchas. Los arma colegiosNorte.js con los
// datos de source/tunjuelitoOccidente/predios.py; aquí van las piezas propias.
import {borde,desde} from './nacional.js'
import {crear,dibujarConjunto,dentro} from './colegiosNorte.js'
import {dibujarParques} from './parques.js'
import {seto} from './pinceles.js'
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {sitios,prados,hileras} from './tunjuelitoOccidenteDatos.js'
const {hypot,cos,sin,PI,ceil,floor,round,max,min,abs,atan2}=Math
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
// Triángulo o cuadro que mira hacia dir: el juego no dibuja la espalda.
function cara(k,p,c,[u,v,w],m='solid'){
 const [a,b,d]=p,A=b.map((x,i)=>x-a[i]),B=d.map((x,i)=>x-a[i])
 if((A[1]*B[2]-A[2]*B[1])*u+(A[2]*B[0]-A[0]*B[2])*v+(A[0]*B[1]-A[1]*B[0])*w<0)p.reverse()
 k.b.face(m,p,c)
}
// Caja girada sin fondo: cuatro lados y tapa. q: centro; l a lo largo de f; y desde el terreno en q.
function bloque(k,q,l,w,y,h,c,f=0,tapa=c,m='solid'){
 const u=cos(f),v=sin(f),y0=k.altura(...q),P=(a,b,t)=>{const x=q[0]+a*u-b*v,z=q[1]+a*v+b*u;return [x,y0+t-k.altura(x,z),z]}
 for(const [a,b,A,B,d] of [[-l,w,l,w,[-v,0,u]],[l,-w,-l,-w,[v,0,-u]],[l,w,l,-w,[u,0,v]],[-l,-w,-l,w,[-u,0,-v]]])cara(k,[P(a/2,b/2,y),P(A/2,B/2,y),P(A/2,B/2,y+h),P(a/2,b/2,y+h)],c,d,m)
 cara(k,[P(-l/2,-w/2,y+h),P(l/2,-w/2,y+h),P(l/2,w/2,y+h),P(-l/2,w/2,y+h)],tapa,[0,1,0])
}
const ROJO='#c0281f',TECHO='#d8463a',VIDRIO='#23292d'
const piezas={
 *muebles(k,e){yield* dibujarParques(k.b,'',k.n,k.altura,e.lista)},
 // Poste alto con cuatro reflectores.
 *torreLuz(k,e){
  const q=e.p[0],y=k.altura(...q);k.rod(q,q,y-.3,y+e.h,.09,'#8f9698')
  if(k.n===2){bloque(k,q,1.9,.12,e.h-.25,.14,'#6d7476');for(const s of [-.72,-.24,.24,.72])bloque(k,[q[0]+s,q[1]+.16],.36,.22,e.h-.12,.34,'#d6d8d2')}
  yield
 },
 *seto(k,e){for(let i=1;i<e.linea.length;i++){const f=borde(e.linea[i-1],e.linea[i]),n=ceil(f.largo/7);for(let j=0;j<n;j++){const a=desde(f,f.largo*j/n),b=desde(f,f.largo*(j+1)/n);seto(k.b,k.T,k.mats??{},...a,...b,1.1,.85+.12*((j*5)%3),j%3?'#8a9a3e':'#7d9440')}yield}},
 // Rayas blancas de los cajones, atravesadas a la fila.
 *rayas(k,e){
  if(k.n<2)return
  const f=borde(...e.p),n=floor(f.largo/e.paso);for(let i=0;i<=n;i++){k.strip(desde(f,i*e.paso,-e.m/2),desde(f,i*e.paso,e.m/2),.11,.245,'#d9d8d0','solid',true);if(i%8===7)yield}
 },
 // Articulados y biarticulados estacionados, todos con el frente al oriente.
 *articulados(k,e){
  for(const [i,[x,z,l]] of e.lista.entries()){
   const N=l>20?3:2,t=l/N
   if(k.n<2){bloque(k,[x,z],l,2.5,.45,2.75,ROJO,0,TECHO);continue}
   for(let j=0;j<N;j++){
    const q=[x-l/2+t*(j+.5),z],L=t-.55;bloque(k,q,L,2.5,.42,1,ROJO);bloque(k,q,L-.06,2.44,1.42,1.05,VIDRIO);bloque(k,q,L,2.5,2.47,.66,ROJO,0,TECHO);bloque(k,q,2.6,1.5,3.13,.2,'#d9d6cf')
    if(j)bloque(k,[x-l/2+t*j,z],.6,2.3,.6,2.4,'#2b2d2f')
    bloque(k,[q[0]-L*.22,z],1.1,2.52,.05,.5,'#1b1c1d')
   }
   if(i%3===2)yield
  }
  yield
 },
 // Escudo redondo de la Policía sobre el antepecho: aro, campo verde y estrella.
 *escudoPolicia(k,e,c){
  if(k.n<2)return
  // El edificio se apoya a la cota de su centro, tres metros adentro.
  const {m,n}=k.util.haciaCalle(e,c),y=k.altura(m[0]-n[0]*2.9,m[1]-n[1]*2.9)-k.altura(...m)+.18,pl=k.util.plano(k,m,n,.14,h=>y+e.h+h),disco=(r,co,d)=>{for(let i=0;i<20;i+=2){const p=t=>[r*cos(t*PI/10),r*sin(t*PI/10)];pl.cara([[0,0],p(i),p(i+1),p(i+2)],co,d)}}
  disco(1.15,'#e9ebe6',0);disco(1.02,'#1f6b45',.006);disco(.66,'#e9ebe6',.012);disco(.58,'#1f6b45',.018);yield
  for(let i=0;i<5;i++){const t=PI/2+i*2*PI/5,p=(r,a)=>[r*cos(a),r*sin(a)];pl.cara([[0,0],p(.2,t-PI/5),p(.5,t),p(.2,t+PI/5)],'#e3c04a',.024)}
  yield
 },
 // Santa Cecilia: cuña blanca que sube a la esquina de la Carrera 54 con la Diagonal 49 Sur, con teja y una cruz por costado.
 *iglesiaCecilia(k,e){yield* iglesia(k,e)}
}
function* iglesia(k,{o,a,b,c}){
 const y=k.altura(...o)+.1,alto=11.6,bajo=3.4,H=q=>q===o?alto:bajo,P=(q,h)=>k.punto(q,y+h),m=[(o[0]+c[0])/2,(o[1]+c[1])/2],BL='#efeee8'
 const fuera=(p,q)=>{const x=(p[0]+q[0])/2-m[0],z=(p[1]+q[1])/2-m[1],l=hypot(q[0]-p[0],q[1]-p[1]),n=[(q[1]-p[1])/l,-(q[0]-p[0])/l],s=n[0]*x+n[1]*z>0?1:-1;return [n[0]*s,0,n[1]*s]}
 for(const [p,q] of [[o,a],[o,b],[a,c],[b,c]]){const d=fuera(p,q);cara(k,[P(p,-1.2),P(q,-1.2),P(q,H(q)),P(p,H(p))],BL,d);cara(k,[P([p[0]+d[0]*.05,p[1]+d[2]*.05],-1.2),P([q[0]+d[0]*.05,q[1]+d[2]*.05],-1.2),P([q[0]+d[0]*.05,q[1]+d[2]*.05],.9),P([p[0]+d[0]*.05,p[1]+d[2]*.05],.9)],'#b9a98c',d)}
 for(const q of [a,b])cara(k,[P(o,alto),P(q,bajo),P(c,bajo)],q===a?'#b35443':'#a64b3c',[0,1,0])
 yield
 if(k.n<2)return
 // Remate de la cumbrera y franja de vidrio del lomo.
 const l=mix(o,c,.04),r=mix(o,c,.96),w=.32,n=borde(o,c),L=(q,s)=>[q[0]-n.uz*s,q[1]+n.ux*s],Y=q=>alto+(bajo-alto)*hypot(q[0]-o[0],q[1]-o[1])/n.largo
 cara(k,[L(l,w),L(r,w),L(r,-w),L(l,-w)].map((q,i)=>P(q,Y(i%3?r:l)+.12)),'#3f474b',[0,1,0]);yield
 for(const q of [a,b]){
  const f=borde(o,q),d=fuera(o,q),S=(u,h,s=.07)=>{const p=desde(f,u);return P([p[0]+d[0]*s,p[1]+d[2]*s],h)},tabla=(u,U,h,G,co,m='solid')=>cara(k,[S(u,h),S(U,h),S(U,G),S(u,G)],co,d,m)
  if(q===a){tabla(4.15,4.37,6.2,8.9,'#2c2b29');tabla(3.5,5.02,7.75,7.97,'#2c2b29')}
  else for(const h of [3.4,5.6,7.8]){tabla(2.3,3.5,h,h+1.25,'#3f484d','glass');tabla(2.88,2.94,h,h+1.25,'#8d918f')}
  // Puerta de madera en el costado bajo.
  const u=f.largo*.62;tabla(u-1.1,u+1.1,-.05,2.35,'#5b3a29');tabla(u-.03,u+.03,-.05,2.35,'#3d271c');yield
 }
}
const lotes=Object.assign(crear(sitios,2999260001,'tunjuelitoOccidente'),{propias:piezas})
export {sitios}
export const {edificios,sustituye,prepararCelda,parqueaderos}=lotes
// Laderas y rondas sin construir: la cuadra las traía en concreto.
const praderas=new Map()
for(const r of prados){const X=r.map(p=>p[0]),Z=r.map(p=>p[1]);for(let x=min(...X);x<max(...X)+16;x+=16)for(let z=min(...Z);z<max(...Z)+16;z+=16){const q=[min(x,max(...X)),min(z,max(...Z))],id=celdaDe(...q);if(dentro(r,...q)&&!praderas.get(id)?.includes(r))praderas.set(id,[...praderas.get(id)??[],r])}}
// Conjuntos de Madelena y El Ensueño. El catastro les pone a los parqueaderos, los salones comunales y las porterías los pisos de su
// torre, y a varias torres de apartamentos las trae como oficinas de vidrio. Mirado en la aérea: [predio, pisos].
const bajos=new Map([[2208417347,5],[2208421383,5],[2208421381,2],[2208421386,2],[2209400323,2],[2209400331,2],[2208908831,2],[2209396226,2],[2209895949,2],[2209895951,2],
 ...[2209396236,2209400324,2209400325,2208908836,2208908833,2208908835,2208904749,2209900043,2209900046].map(p=>[p,1])])
const celdasConjuntos=['-21_56','-21_57','-21_58','-22_56','-22_57','-23_56','-23_57','-24_56','-24_57']
export const celdasZona=[...new Set([...lotes.celdasColegios,...praderas.keys(),...celdasConjuntos])]
export function pradoBase(id){
 const lote=lotes.pradoBase(id),r=praderas.get(id);if(!r)return lote
 const monte=(x,z,m)=>r.some(q=>[-m,m].every(u=>[-m,m].every(v=>dentro(q,x+u,z+v))))
 return lote?(x,z,m)=>lote(x,z,m)||monte(x,z,m):monte
}
export function arboladoOnce(id,d){
 lotes.arboladoOnce(id,d)
 if(celdasConjuntos.includes(id))for(const p of d[1]){if(bajos.has(p[0]))p[1]=bajos.get(p[0]);else if(p[1]>=12&&p[2]===2)p[2]=1}
 if(praderas.has(id))d[0].tonoPasto??=0x99d49d
 for(const a of hileras)if(celdaDe(...a)===id&&!d[3].some(b=>hypot(a[0]-b[0],a[1]-b[1])<4))d[3].push([...a])
}
const templo=sitios.find(s=>s.id==='manzanaVenecia').extras.find(e=>e.t==='iglesiaCecilia')
// Cuerpos salidos del centro comercial de El Ensueño (centrosRestantes.js), que se dibujaban sin choque: centro, largo, grueso y giro.
const salientes=[[-5524.4,14549.2,26,2.2,1.796],[-5518,14519.8,9,2.6,1.794],[-5339.7,14649.3,25,.5,2.483]]
export function murosInstitucionales(id,poner){
 for(const m of salientes)if(celdaDe(m[0],m[1])===id)poner(...m)
 lotes.murosInstitucionales(id,poner)
 const {o,a,b,c}=templo;if(celdaDe(...o)===id){const f=borde(o,a),m=mix(o,c,.5);poner(...m,hypot(o[0]-a[0],o[1]-a[1]),hypot(o[0]-b[0],o[1]-b[1]),atan2(f.uz,f.ux))}
 for(const s of sitios)for(const e of s.extras){
  if(e.t==='torreLuz'&&celdaDe(...e.p[0])===id)poner(...e.p[0],.3,.3,0)
  if(e.t==='muebles')for(const [m,x,z,g] of e.lista)if(m==='juego'&&celdaDe(x,z)===id)poner(x,z,1.7,1.5,g)
  if(e.t==='articulados')for(const [x,z,l] of e.lista)if(celdaDe(x,z)===id)poner(x,z,l,2.5,0)
  if(e.t==='seto')for(let i=1;i<e.linea.length;i++){const f=borde(e.linea[i-1],e.linea[i]),m=mix(e.linea[i-1],e.linea[i],.5);if(celdaDe(...m)===id)poner(...m,f.largo,.9,atan2(f.uz,f.ux))}
 }
}
// En los taludes, un piso en paños de 8 m levantado para librar la malla de 16 quedaba hasta metro y medio en el aire. De cerca
// la cuadra va cada 4 m (2 en lo alto): aquí esos paños se parten y se posan sobre ella. Lo plano pasa igual.
const SUELOS=new Set(['solid','paving','road','grass'])
function alRas(b,altura){
 const dem=new Map(),cota=(x,z)=>{const k=x*65536+z;let h=dem.get(k);if(h===undefined)dem.set(k,h=altura(x,z));return h}
 const malla=(x,z,p)=>{const u=floor((x+128)/p)*p-128,v=floor((z+243)/p)*p-243,a=(x-u)/p,d=(z-v)/p,h=cota(u,v),q=cota(u+p,v+p);return a>d?h*(1-a)+cota(u+p,v)*(a-d)+q*d:h*(1-d)+cota(u,v+p)*(d-a)+q*a}
 const sobre=(x,z,l)=>{const y=altura(x,z);return max(0,...l.map(p=>malla(x,z,p)-y))},viejo=[16,8,4],fino=[4,2]
 const parte=(m,p,c,h,uv)=>{
  const cola=[p.map((q,i)=>[q[0],q[2],uv[i*2],uv[i*2+1]])]
  while(cola.length){
   const f=cola.pop(),L=f.map((q,i)=>hypot(q[0]-f[(i+1)%3][0],q[1]-f[(i+1)%3][1])),j=L.indexOf(max(...L))
   if(L[j]>3.2){const A=f[j],B=f[(j+1)%3],C=f[(j+2)%3],M=A.map((v,i)=>(v+B[i])/2);cola.push([A,M,C],[M,B,C]);continue}
   b.face(m,f.map(q=>[q[0],h+sobre(q[0],q[1],fino),q[1]]),c,f.flatMap(q=>[q[2],q[3]]))
  }
 }
 return {box:(...a)=>b.box(...a),rod:(...a)=>b.rod(...a),face(m,p,c,uv){
  if(SUELOS.has(m)&&p.every(q=>q[1]>.05&&q[1]<4)){
   const v=p.map(q=>sobre(q[0],q[2],viejo)),h=p[0][1]-v[0]
   if(h>.05&&h<.3&&p.every((q,i)=>abs(q[1]-v[i]-h)<.003)){
    const x=p.reduce((t,q)=>t+q[0],0)/p.length,z=p.reduce((t,q)=>t+q[2],0)/p.length,y=p.reduce((t,q)=>t+q[1]+altura(q[0],q[2]),0)/p.length-h
    if(p.some((q,i)=>v[i]>.12)||abs(y-malla(x,z,4))>.08){
     const w=uv??p.flatMap(()=>[0,0]);for(let i=2;i<p.length;i++)parte(m,[p[0],p[i-1],p[i]],c,h,[w[0],w[1],w[i*2-2],w[i*2-1],w[i*2],w[i*2+1]]);return
    }
   }
  }
  b.face(m,p,c,uv)
 }}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(n===2)b=alRas(b,altura)
 yield* dibujarConjunto(lotes,b,t,n,d,altura,T,mats)
 // Borde de concreto entre el cerco y el andén, por encima de los cuadros de pasto del lote y por debajo de las losas.
 if(n===2){const k={...tools({face:(m,p,c)=>b.face(m,p,c,p.flatMap(q=>[q[0]/4.15,q[2]/4.15]))},altura,T,n),T};for(const s of sitios)for(const q of s.bordes)if(celdaDe(q.reduce((m,p)=>m+p[0],0)/q.length,q.reduce((m,p)=>m+p[1],0)/q.length)===t.id)yield* explanada(k,q,.108,'#c5dcf7','paving')}
 // Canto de los pisos de caucho: en ladera su orilla queda unos centímetros sobre el pasto y sin él parecían una lámina en el aire.
 if(n===2)for(const s of sitios)for(const [m,q] of s.pisos)if(m==='solid'&&celdaDe(q.reduce((v,p)=>v+p[0],0)/q.length,q.reduce((v,p)=>v+p[1],0)/q.length)===t.id){
  const giro=q.reduce((v,[x,z],i)=>{const [X,Z]=q[(i+1)%q.length];return v+x*Z-X*z},0)
  for(let i=0;i<q.length;i++){const f=borde(q[i],q[(i+1)%q.length]),m=max(1,round(f.largo/3));for(let k=0;k<m;k++){const [A,B]=[k,k+1].map(j=>mix(q[i],q[(i+1)%q.length],j/m)),c=[[...A,-.3],[...A,.2],[...B,.2],[...B,-.3]].map(([x,z,y])=>[x,y,z]);b.face('solid',giro>0?c:c.reverse(),new T.Color('#8f8a7e'))}}
 }
 // Las piezas no salen de lejos; la cuña de la iglesia sí, porque remata la avenida.
 if(!n&&celdaDe(...templo.o)===t.id)yield* iglesia({b,n,altura,punto:([x,z],y)=>[x,y-altura(x,z),z]},templo)
}
