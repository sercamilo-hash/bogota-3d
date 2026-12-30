// Conjuntos cerrados de Gran Granada, Bochica Compartir, el pueblo y Villa Gladys. Corrige el catastro: torres de apartamentos vestidas
// de oficina, porterías con la altura de su torre y dos lotes que eran un solo bloque. El patio de cada conjunto va en adoquín de
// ladrillo, sin más geometría que el piso base, con los cajones pintados y los carros de los vecinos. Datos: engativaBarriosDatos.js y
// engativaPatiosDatos.js (source/engativa/parqueos.mjs). La reja, el seto y la portería los dibuja cerramientos.js.
import {torres,casetas,partidos,alturas,suelos,conjuntos} from './engativaBarriosDatos.js'
import {pasillos} from './engativaPatiosDatos.js'
import {bolardos} from './engativaGente.js'
import {cupo,registrarLote} from './cupos.js'
import {tools} from './parquesSalitre.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
import {cargarPagina} from './relieve.js'
import {celdaDe} from './almacenesMarcas.js'
import {horario,centro,entre,area} from './nacional.js'
const {hypot,sin,floor,round,max,min,atan2,abs}=Math
const PISO=.2,RAYA=.216,CAJON=2.6,HONDO=4.6,MEDIO=2.7
// Pocos carros y pocos modelos por cuadra: cada modelo es otro dibujo.
const TOPE=30,modelos=['logan2','picanto3','twingo','grandi10','swift','corsa','symbol','duster1','spin'],colores=[0xe9e9e6,0xd9dadb,0xa5a9ac,0x5b6064,0x2a2c2f,0x17181a,0x8e1f1f,0x27405f,0x7c1f27]
const azar=(x,z,k)=>{const h=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return h-floor(h)}
const L=conjuntos.map(l=>{const p=[];for(let i=0;i<l.length;i+=2)p.push([l[i],l[i+1]]);const X=p.map(q=>q[0]),Z=p.map(q=>q[1]);return {p,a:min(...X),b:max(...X),c:min(...Z),d:max(...Z)}})
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
const deCelda=new Map();for(const l of L)for(let i=floor((l.a+128)/256);i<=floor((l.b+128)/256);i++)for(let j=floor((l.c+243)/256);j<=floor((l.d+243)/256);j++){const id=i+'_'+j;(deCelda.get(id)??deCelda.set(id,[]).get(id)).push(l)}
const nuevos=new Map();for(const [n,[id,pisos,l]] of partidos.entries())for(const [i,p] of l.entries()){const c=celdaDe(centro(p));(nuevos.get(c)??nuevos.set(c,[]).get(c)).push([2999770001+n*10+i,pisos,1,horario(p),[]])}
const fuera=new Set(partidos.map(q=>q[0])),esTorre=new Set(Object.values(torres).flat()),esCaseta=new Set(Object.values(casetas).flat())
const conBolardos=new Map();for(const q of bolardos){const c=celdaDe(q);(conBolardos.get(c)??conBolardos.set(c,[]).get(c)).push(q)}
// Celdas vecinas donde asoma la punta de un conjunto: son de otros módulos.
const ajenas=new Set('-35_2 -36_-1 -36_-2 -37_-4 -37_6 -38_7 -39_7'.split(' '))
// Trozo de un polígono que cae en la celda.
function enCelda(p,id){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p
 for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[entre(a,b,v/(v-w))]:[])]})
 return q.length>2&&abs(area(q))>6?q:null
}
const pisos=new Map();for(const [t,p] of suelos){const X=p.map(q=>q[0]),Z=p.map(q=>q[1]);for(let i=floor((min(...X)+128)/256);i<=floor((max(...X)+128)/256);i++)for(let j=floor((min(...Z)+243)/256);j<=floor((max(...Z)+243)/256);j++){const id=i+'_'+j,q=enCelda(p,id);if(q)(pisos.get(id)??pisos.set(id,[]).get(id)).push([t,q])}}
export const celdasBarrios=[...new Set([...Object.keys(alturas),...pisos.keys(),...Object.keys(torres),...Object.keys(casetas),...nuevos.keys(),...deCelda.keys(),...Object.keys(pasillos),...conBolardos.keys()])].filter(c=>!ajenas.has(c)).sort()
const mias=new Set(celdasBarrios)
export const sustituye=()=>false
// Piso de cada conjunto: cambia sólo el material de la base, así que no pesa. Dos tonos de ladrillo, según el conjunto.
const tonos=[0xc79a86,0xb98c7a,0xcfa892]
export function pisoLotes(i,j){
 const l=deCelda.get(i+'_'+j);if(!l)return null
 return {*preparar(){},suelo(x,z){for(const q of l)if(x>q.a&&x<q.b&&z>q.c&&z<q.d&&dentro(q.p,x,z)){const t=abs(round(q.a+q.c))%3;return ['pavers',tonos[t],3.4,'conjunto'+t]}return undefined}}
}
// Eje del pasillo: origen, dirección, largo y sus cajones.
function eje([x,z,X,Z,d='',i='']){
 const l=hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l,P=(s,o)=>[x+u*s-v*o,z+v*s+u*o],m=floor((l-1)/CAJON),borde=(l-m*CAJON)/2
 return {l,u,v,P,borde,filas:[[d,1],[i,-1]].map(([t,k])=>({k,corridas:[...t.matchAll(/1+/g)].map(r=>[r.index,r[0].length])}))}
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
  const orden=todos.map((q,i)=>[q.s,i]).sort((p,q)=>p[0]-q[0]),con=new Set(orden.slice(0,min(TOPE,round(todos.length*.5))).map(q=>q[1]))
  cuposDe.set(id,todos.map((q,i)=>cupo(q.x,q.z,q.a,{ocupado:con.has(i),modelo:modelos[(primero+3*floor(azar(q.x,q.z,2)*3))%modelos.length],color:colores[floor(azar(q.x,q.z,3)*colores.length)]})))
 }
 return cuposDe.get(id)
}
export async function prepararCelda(id){
 if(!mias.has(id))return
 const cupos=cuposEn(id);if(cupos.length)registrarLote({id:'conjuntos.'+id,suelo:PISO,quieto:true,cupos})
 const [i,j]=id.split('_').map(Number);await Promise.all([[-150,-150],[150,-150],[-150,150],[150,150]].map(([a,b])=>cargarPagina(i*256+a,j*256-115+b).catch(()=>{})))
}
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.engativaBarrios)return
 d.engativaBarrios=true
 d[1]=d[1].filter(p=>!fuera.has(p[0]));for(const p of nuevos.get(id)??[])d[1].push([p[0],p[1],p[2],p[3].map(q=>[...q]),[]])
 for(const p of d[1]){if(esTorre.has(p[0]))p[2]=1;if(esCaseta.has(p[0])){p[1]=1;p[2]=1}const h=alturas[id]?.[p[0]];if(h)p[1]=h}
 for(const [t,q] of pisos.get(id)??[]){d[2].push(t==='prado'?[1,q,'prado']:[5,q,t]);if(t!=='prado')d[3]=d[3].filter(([x,z])=>!dentro(q,x,z))}
 // Ningún árbol del censo queda en medio de un pasillo o de sus cajones.
 const ejes=(pasillos[id]??[]).map(p=>[eje(p),p[4]||p[5]])
 if(ejes.length)d[3]=d[3].filter(([x,z])=>!ejes.some(([e,cajones])=>{const [a,b]=e.P(0,0),s=(x-a)*e.u+(z-b)*e.v,o=(z-b)*e.u-(x-a)*e.v;return s>-1&&s<e.l+1&&abs(o)<(cajones?MEDIO+HONDO+.3:MEDIO+.6)}))
}
export function murosInstitucionales(id,rect){for(const [x,z] of conBolardos.get(id)??[])rect(x,z,.22,.22,0)}
export function* dibujar(b,t,n,_d,altura,T,mats){
 const id=t.id;if(n<2||!mias.has(id))return // de media distancia para allá basta el piso base
 const k=tools(b,altura,T,n);let cuenta=0
 for(const p of pasillos[id]??[]){
  const e=eje(p)
  for(const {k:g,corridas} of e.filas)for(const [i0,m] of corridas){
   const s0=e.borde+i0*CAJON;for(let i=0;i<=m;i++)k.strip(e.P(s0+i*CAJON,g*(MEDIO+.1)),e.P(s0+i*CAJON,g*(MEDIO+HONDO)),.1,RAYA,'#ddd9cc','solid',true)
  }
  if(++cuenta%4===0)yield
 }
 for(const [i,[x,z]] of (conBolardos.get(id)??[]).entries()){b.rod('solid',0x2b2d30,[x,.1,z],[x,.92,z],.07,.06,6);b.rod('solid',0xd8c23a,[x,.72,z],[x,.8,z],.075,.075,6);if(i%30===29)yield}
 yield
 const autos=cuposEn(id).filter(q=>q.ocupado&&autoReal(q.modelo,false)).map(q=>[q.x,q.z,q.a,PISO,q.modelo,q.color,0,q]);if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,null,'Patio de conjunto')
}
