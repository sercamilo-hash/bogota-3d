// Occidente de Bosa: los colegios grandes, la plaza San Juan Diego con su centro comercial y su parroquia, y los parques con
// pista de patinaje de El Recreo, Atalayas y La Esperanza. Los datos salen de source/bosaOccidente/colegios.mjs; los conjuntos
// cerrados van aparte, en casasPopulares.js (bosaOccidenteRecetas.js) y cerramientos.js.
import {crear,dibujarConjunto} from './colegiosNorte.js'
import {herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cancha} from './predioPolicia.js'
import {dibujarParques} from './parques.js'
import {campus,parques} from './bosaOccidenteDatos.js'
import {piezas,parque,pilar,retirado,fino} from './bosaOccidentePiezas.js'
const {floor,hypot}=Math
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const lotes=Object.assign(crear(campus,2999612001,'bosaOccidente'),{propias:piezas})
// De cerca y a media distancia los edificios curvos se dibujan con sus patios; de lejos basta el volumen.
const sueltos=new Set(lotes.edificios.filter(e=>e.propio)),cerca={...lotes,edificios:lotes.edificios.filter(e=>!sueltos.has(e))}
// De cerca las canchas se dibujan aquí, en paños más finos que los del motor de colegios.
const detalle={...cerca,colegios:campus.map(c=>({...c,canchas:[]}))}
export const {parqueaderos,sustituye,murosInstitucionales:murosLotes}=lotes,sitios=campus,edificios=lotes.edificios
// El Bicentenario va sobre pilotes: choca su vidrio retirado y cada columna, no el borde del voladizo.
const pilotes=campus.flatMap(c=>c.extras.filter(e=>e.t==='medialuna'&&e.base>1).map(e=>({id:lotes.edificios.find(q=>q.propio&&q.colegio===c.id).id,r:horario(e.ring)}))),huellas=new Map(pilotes.map(q=>[q.id,[retirado(q.r)]]))
export const huellasCentro=id=>huellas.get(id)
const columnas=pilotes.flatMap(({r})=>r.map((_,i)=>i).filter(i=>i%2===0&&hypot(r[(i+1)%r.length][0]-r[i][0],r[(i+1)%r.length][1]-r[i][1])<60).map(i=>pilar(r,i)))
const enCelda=new Map();for(const q of parques){const id=celdaDe(q.centro);(enCelda.get(id)??enCelda.set(id,[]).get(id)).push(q);for(const v of q.vecinas??[])if(!enCelda.has(v))enCelda.set(v,[])}
export const celdasOccidente=[...new Set([...lotes.celdasColegios,...enCelda.keys()])],suyas=new Set(celdasOccidente)
export const prepararCelda=id=>lotes.prepararCelda(id)
// Piso base de pasto en los colegios. En el borde, el bloque también va en pasto si lo de afuera es parque: en concreto, el
// lindero en diagonal dejaba una hilera de triángulos grises junto a la reja.
const verdes=new Map(),linderos=campus.map(c=>c.lindero)
export function pradoBase(id){
 const lleno=lotes.pradoBase(id);if(!lleno)return lleno
 const verde=verdes.get(id)??[]
 return (x,z,m)=>{
  if(lleno(x,z,m))return true
  const en=(u,v)=>linderos.some(r=>dentro(r,u,v)),q=[[x-m,z-m],[x+m,z-m],[x+m,z+m],[x-m,z+m]],n=q.filter(p=>en(...p)).length
  return n>0&&(en(x,z)||q.every(p=>en(...p)||verde.some(r=>dentro(r,...p))))
 }
}
// La plaza San Juan Diego es peatonal: sobra la vía de servicio que la partía en dos, con sus sardineles.
const sobra=[[-12378,11919],[-12328.4,11954.4]],dist=([x,z])=>{const [[a,b],[c,d]]=sobra,u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));return hypot(x-a-t*u,z-b-t*v)}
// Lo que se dibuja en cada parque: ahí no cae un árbol del censo.
const pisado=q=>[q.pista?.cordon??q.pista?.fuera,...(q.pisos??[]).map(p=>p[0]),...(q.canchas??[]).map(p=>p[1])].filter(Boolean)
const dentro=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const planos=parques.flatMap(pisado),trotes=parques.map(q=>q.trote).filter(Boolean)
const medio=r=>[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length),superficie=r=>Math.abs(r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0))/2
export function arboladoOnce(id,d){
 if(!suyas.has(id))return
 lotes.arboladoOnce(id,d)
 d[3]=d[3].filter(([x,z])=>!planos.some(r=>dentro(r,x,z)))
 // Las pistas venían como canchas de fútbol: su contorno queda en pasto y la pista la dibuja este módulo.
 for(const z of d[2])if(z[0]===4&&z[1].length>2){const m=medio(z[1]);if(planos.some(r=>dentro(r,...m))||trotes.some(r=>dentro(r,...m))&&superficie(z[1])>900)z[0]=1}
 if(lotes.celdasColegios.has(id))verdes.set(id,d[2].filter(z=>z[0]===1||z[0]===2).map(z=>z[1]))
 if(id!=='-48_47')return
 for(let i=d[0].length-1;i>=0;i--)if(d[0][i][2]==='Vía de servicio'&&d[0][i][3].every(p=>dist(p)<2))d[0].splice(i,1)
 // Los sardineles llegan en decímetros la primera vez que se lee la celda.
 const u=Math.abs(d[4]?.[0]?.[0]?.[0]??0)>30000?.1:1
 if(d[4])d[4]=d[4].flatMap(r=>{const l=[[]];for(const p of r){const m=[p[0]*u,p[1]*u];if(dist(m)<3.4){if(l.at(-1).length)l.push([])}else l.at(-1).push(p)}return l.filter(t=>t.length>1)})
}
export function murosInstitucionales(id,poner){
 murosLotes(id,poner)
 for(const p of columnas)if(celdaDe(p)===id)poner(...p,.6,.6,0,0,false)
 for(const q of enCelda.get(id)??[]){
  for(const [x,z,w,d,,a] of q.modulos??[])poner(x,z,w,d,a,0,false)
  for(const {p:[a,b]} of q.gradas??[])poner((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),3.4,Math.atan2(b[1]-a[1],b[0]-a[0]),0,false)
  for(const [x,z] of [...(q.juegos??[]),...(q.gym??[])])poner(x,z,1.4,1.4,0,0,false)
  for(const [x,z] of q.postes??[])poner(x,z,.25,.25,0,0,false)
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(lotes.celdasColegios.has(t.id))yield* dibujarConjunto(n===2?detalle:n?cerca:lotes,b,t,n,d,altura,T,mats)
 if(n===2){const s=fino({...tools(b,altura,T,n),T});for(const c of campus)for(const q of c.canchas)if(celdaDe(medio(q[1]))===t.id)yield* cancha(s,q)}
 for(const q of enCelda.get(t.id)??[]){
  const s=tools(b,altura,T,n),k={...herramientas(b,altura,T),...s,b,T,n,mats}
  yield* parque(k,q)
  for(const c of q.canchas??[]){yield* cancha(fino({...s,T}),c);yield}
  yield* dibujarParques(b,t.id,n,altura,[...(q.juegos??[]).map(j=>['juego',...j]),...(q.gym??[]).map(p=>['gym',...p,p[0]%3,1]),...(q.bancas??[]).map((p,i)=>['banca',...p,q.rumbo??i*1.3,i]),...(q.bici??[]).map(p=>['bici',...p,(q.rumbo??0)+Math.PI/2]),...(q.cestas??[]).map((p,i)=>['cesta',...p,i,i])])
 }
}
