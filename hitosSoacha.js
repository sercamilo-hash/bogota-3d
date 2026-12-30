// Piezas comunes de los centros comerciales de Soacha: venturaTerreros.js, granPlazaSoacha.js, mercurioSoacha.js y unisur.js.
// Cada módulo trae su huella, su fachada y su logo. Las huellas se midieron sobre la aérea; de adentro no hay nada.
import {desde,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import {sede,caja as cajaFina,dibujarLote,lados,celdaDe} from './almacenesMarcas.js'
const {min,max,hypot}=Math
export const LAD='ladrilloFoto'
export const nivel=(k,p)=>k.altura(...p)+.18
/** Volumen suelto; de lejos no lleva la cara de abajo. */
export function caja(k,p,y,h,c,t=c,m='solid'){
 if(k.n===2)return cajaFina(k,p,y,h,c,t,m)
 const q=horario(p);for(const e of lados(q))k.paño(e,0,e.largo,y,h,c,m);k.piso(q,t,()=>y+h)
}
/** Cuerpo de un predio: muros hasta el punto más hondo del borde y cubierta; de cerca, con antepecho. */
export function* cuerpo(k,{p,h,y,muro,mat='solid',techo='#e4e3de',remate=muro,ante=.8}){
 const q=horario(p),pie=min(y,...q.map(c=>k.altura(...c)))-.4
 for(const e of lados(q)){
  k.paño(e,0,e.largo,pie,y+h-pie,muro,mat)
  if(k.n===2&&e.largo>1.2){const a=desde(e,0,-.3),c=desde(e,e.largo,-.3);k.b.face('solid',[k.punto(a,y+h-ante),k.punto(c,y+h-ante),k.punto(c,y+h),k.punto(a,y+h)],'#b9bbb9');k.b.face('solid',[k.punto(e.q,y+h),k.punto(e.a,y+h),k.punto(a,y+h),k.punto(c,y+h)],remate)}
 }
 yield
 k.piso(q,techo,()=>y+h-(k.n===2?ante:0));yield
}
/** Vidriera de una fachada: de cerca con montantes; de lejos, un solo paño. */
export const vidriera=(k,f,u,v,h0,h1,paso=2.4,cruces=2,z=.12)=>k.n===2?f.vitrina(u,v,h0,h1,{paso,cruces,salida:z}):f.vidrio(u,v,h0,h1,z)
// Piso visto de lejos: pocos triángulos, un poco más arriba para que el pasto no lo atraviese.
export function losa(k,p,c,m){
 const cola=k.T.ShapeUtils.triangulateShape(p.map(q=>new k.T.Vector2(...q)),[]).map(t=>t.map(i=>p[i])),tope=k.n?64:120,h=k.n?.34:.5
 while(cola.length){
  const t=cola.pop(),l=t.map((a,i)=>hypot(a[0]-t[(i+1)%3][0],a[1]-t[(i+1)%3][1])),j=l.indexOf(max(...l)),[a,b,d]=[t[j],t[(j+1)%3],t[(j+2)%3]],o=[(a[0]+b[0])/2,(a[1]+b[1])/2]
  if(l[j]>tope)cola.push([a,o,d],[o,b,d])
  else k.b.face(m,(((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])>0)?[a,d,b]:[a,b,d]).map(([x,z])=>[x,h,z]),c,[a,b,d].flatMap(([x,z])=>[(x%32)/2,(z%32)/2]))
 }
}
const medio=p=>p.reduce((s,q)=>[s[0]+q[0]/p.length,s[1]+q[1]/p.length],[0,0])
/** Arma los exportes que pide sedes.js. dibujos: {id:function*(k)}; obstaculos: [x,z,ancho,largo,giro]. */
export function hito({nombre,predios,pisos,lotes=[],dibujos,obstaculos=[]}){
 const S=sede({predios,pisos,lotes,nombre})
 return {
  celdas:S.celdas,sustituye:S.sustituye,arboladoOnce:S.arboladoOnce,parqueaderos:lotes,
  async prepararCelda(id){
   if(!S.celdas.includes(id))return
   const [i,j]=id.split('_').map(Number)
   await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
  },
  murosInstitucionales(id,rect){for(const o of obstaculos)if(celdaDe(o)===id)rect(...o)},
  *dibujar(b,t,n,_d,altura,T,mats){
   if(!S.celdas.includes(t.id))return
   const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
   for(const [id,celda] of S.deId)if(celda===t.id){yield* dibujos[id](k);yield}
   for(const l of lotes){
    if(n<2)for(const p of l.pisos)if(celdaDe(medio(p))===t.id)losa(k,p,l.tono,'road')
    yield* dibujarLote(k,s,n===2?l:{...l,pisos:[],postes:[]},t.id,mats);yield
   }
  }
 }
}
