// Patios de los conjuntos cerrados del occidente de Bosa: pasillo de adoquín, cajones pintados y los carros de los vecinos.
// Los trazados salen de source/bosaOccidente/parqueos.mjs; la reja y la portería las dibuja cerramientos.js.
import {pasillos} from './bosaOccidenteParqueosDatos.js'
import {cupo,registrarLote} from './cupos.js'
import {tools} from './parquesSalitre.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
import {cargarPagina} from './relieve.js'
const {hypot,sin,floor,round,max,min,atan2}=Math
const PISO=.2,RAYA=.222,CAJON=2.6,HONDO=4.6,MEDIO=2.7
// Pocos carros y pocos modelos por cuadra: cada modelo es otro dibujo.
const TOPE=34,modelos=['logan2','picanto3','twingo','grandi10','swift','corsa','symbol','duster1','spin'],colores=[0xe9e9e6,0xd9dadb,0xa5a9ac,0x5b6064,0x2a2c2f,0x17181a,0x8e1f1f,0x27405f,0x7c1f27]
const tonos=['#c49a86','#b98f7c','#bfb3a4','#c9a08a']
const azar=(x,z,k)=>{const h=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return h-floor(h)}
// Eje del pasillo: origen, dirección, largo y sus cajones [centro, rumbo, lado, puesto].
function eje([x,z,X,Z,d='',i='']){
 const l=hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l,P=(s,o)=>[x+u*s-v*o,z+v*s+u*o],m=floor((l-1)/CAJON),borde=(l-m*CAJON)/2
 return {l,u,v,P,borde,filas:[[d,1],[i,-1]].map(([t,k])=>({k,corridas:[...t.matchAll(/1+/g)].map(r=>[r.index,r[0].length])})),rumbo:k=>atan2(-v*k,-u*k)}
}
const cuposDe=new Map()
export function cuposEn(id){
 if(!cuposDe.has(id)){
  const [a,b]=id.split('_').map(Number),primero=floor(azar(a,b,8)*modelos.length),todos=[]
  for(const p of pasillos[id]??[]){
   const e=eje(p)
   for(const {k,corridas} of e.filas)for(const [i0,n] of corridas)for(let i=i0;i<i0+n;i++){
    const [x,z]=e.P(e.borde+(i+.5)*CAJON,k*(MEDIO+HONDO/2)),frente=azar(x,z,5)<.7?1:-1
    todos.push({x,z,a:atan2(-e.v*k*frente,-e.u*k*frente),s:azar(x,z,1)})
   }
  }
  // Los primeros del sorteo amanecen con carro; los demás quedan libres para parquear.
  const orden=todos.map((q,i)=>[q.s,i]).sort((p,q)=>p[0]-q[0]),con=new Set(orden.slice(0,min(TOPE,round(todos.length*.42))).map(q=>q[1]))
  cuposDe.set(id,todos.map((q,i)=>cupo(q.x,q.z,q.a,{ocupado:con.has(i),modelo:modelos[(primero+3*floor(azar(q.x,q.z,2)*3))%modelos.length],color:colores[floor(azar(q.x,q.z,3)*colores.length)]})))
 }
 return cuposDe.get(id)
}
export async function prepararCelda(id){
 if(!pasillos[id])return
 const cupos=cuposEn(id);if(cupos.length)registrarLote({id:'conjuntos.'+id,suelo:PISO,quieto:true,cupos})
 const [i,j]=id.split('_').map(Number);await Promise.all([[-150,-150],[150,-150],[-150,150],[150,150]].map(([a,b])=>cargarPagina(i*256+a,j*256-115+b).catch(()=>{})))
}
// Ningún árbol del censo ni del relleno queda en medio del patio.
export function arboladoOnce(id,d){
 const l=pasillos[id];if(!l)return
 const ejes=l.map(p=>[eje(p),p[4]||p[5]])
 d[3]=d[3].filter(([x,z])=>!ejes.some(([e,cajones])=>{const [a,b]=e.P(0,0),s=(x-a)*e.u+(z-b)*e.v,o=(z-b)*e.u-(x-a)*e.v;return s>-1&&s<e.l+1&&Math.abs(o)<(cajones?MEDIO+HONDO+.3:MEDIO+.6)}))
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 const lista=pasillos[t.id];if(!lista||!n)return // de lejos basta el piso base
 const k=tools(b,altura,T,n);let cuenta=0
 for(const p of lista){
  const e=eje(p),tono=tonos[floor(azar(round(p[0]/90),round(p[1]/90),4)*tonos.length)]
  const banda=(s0,s1,o0,o1,y,c,m)=>{const q=[e.P(s0,o0),e.P(s1,o0),e.P(s1,o1),e.P(s0,o1)];k.ground(q,y,c,m,true)}
  banda(-.3,e.l+.3,-MEDIO,MEDIO,PISO,tono,'paving')
  for(const {k:g,corridas} of e.filas)for(const [i0,m] of corridas){
   const s0=e.borde+i0*CAJON,s1=s0+m*CAJON,o=[g*MEDIO,g*(MEDIO+HONDO)].sort((a,b)=>a-b)
   banda(s0,s1,...o,PISO+.002,tono,'paving')
   if(n===2)for(let i=0;i<=m;i++)k.strip(e.P(s0+i*CAJON,g*(MEDIO+.1)),e.P(s0+i*CAJON,g*(MEDIO+HONDO)),.09,RAYA,'#ddd9cc','solid',true)
  }
  if(++cuenta%4===0)yield
 }
 yield
 // Los carros, sólo de cerca: de lejos los tapan los bloques.
 if(n===2){const autos=cuposEn(t.id).filter(q=>q.ocupado&&autoReal(q.modelo,false)).map(q=>[q.x,q.z,q.a,PISO,q.modelo,q.color,0,q]);if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,null,'Patio de conjunto')}
}
