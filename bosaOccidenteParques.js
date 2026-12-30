// Alameda El Porvenir, de la Avenida Las Américas a El Recreo, y los parques de su recorrido: franjas de ladrillo, faroles, bancas y
// palmas a los lados de la ciclorruta; pista de patinaje, plaza en damero, canchas, juegos y circuito de bicicrós. También el
// canal de El Recreo y los bolardos de las calles comerciales. Los datos salen de source/bosaOccidente/parques.mjs y comercio.mjs.
import {herramientas} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cancha} from './predioPolicia.js'
import {dibujarParques} from './parques.js'
import {parques,alameda,canales} from './bosaOccidenteParquesDatos.js'
import {bolardos} from './bosaOccidenteComercioDatos.js'
import {alEje} from './caliEje.js'
import {parque,fino} from './bosaOccidentePiezas.js'
const {floor,hypot,atan2,cos,sin,PI,min,max}=Math
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const dentro=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const por=(l,de)=>{const m=new Map();for(const q of l){const k=celdaDe(de(q));(m.get(k)??m.set(k,[]).get(k)).push(q)}return m}
const deParque=por(parques,q=>q.centro),deBolardo=por(bolardos,q=>q)
// Cada juego, cancha o piso es de la celda donde cae su parque; la cancha, de la suya, para que se vea al llegar por cualquier lado.
const medio=r=>[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length),deCancha=por(parques.flatMap(q=>q.canchas??[]),c=>medio(c[1]))
// Celdas donde el prado del separador de la Ciudad de Cali asomaba en astillas entre las losas de la estación.
const SEPARADOR=['-44_55','-45_55']
// El canal, en pasos de 12 m repartidos por celda.
const tramosCanal=por(canales.flatMap(({p,w})=>p.slice(1).flatMap((b,i)=>{const a=p[i],n=Math.ceil(hypot(b[0]-a[0],b[1]-a[1])/12),q=t=>[a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n];return Array.from({length:n},(_,j)=>[q(j),q(j+1),w])})),q=>[(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2])
const alCanal=([x,z])=>{let m=1e9;for(const {p} of canales)for(let i=1;i<p.length;i++){const [a,b]=[p[i-1],p[i]],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));m=min(m,hypot(x-a[0]-u*t,z-a[1]-v*t))}return m}
export const celdasParques=[...new Set([...['fajas','bordes','faroles','bancas','arboles'].flatMap(k=>Object.keys(alameda[k])),...deParque.keys(),...deBolardo.keys(),...deCancha.keys(),...tramosCanal.keys(),...SEPARADOR])]
const planos=parques.flatMap(q=>[q.pista?.fuera,q.damero?.ring,...(q.pisos??[]).map(p=>p[0]),...(q.canchas??[]).map(c=>c[1]),...(q.lomas??[])]).filter(Boolean)
export function arboladoOnce(id,d){
 d[3]=d[3].filter(([x,z])=>!planos.some(r=>dentro(r,x,z)))
 // La pista y las canchas venían en pasto de fútbol: su contorno queda en prado y encima va el piso de verdad.
 for(const z of d[2])if(z[0]===4&&z[1].length>2&&planos.some(r=>dentro(r,...medio(z[1]))))z[0]=1
 if(SEPARADOR.includes(id))d[2]=d[2].filter(z=>!(z[0]===1&&z.length<3&&alEje(...medio(z[1]))[0]<15))
 // El agua del canal era una lámina de borde recto por la que asomaba el pasto.
 if(tramosCanal.has(id)){d[2]=d[2].filter(z=>!((z[0]===3||z[0]===9)&&z[1].every(p=>alCanal(p)<14)));d[3]=d[3].filter(p=>alCanal(p)>9)}
 for(const [i,q] of (alameda.arboles[id]??[]).entries())if(!d[3].some(([x,z])=>(x-q[0])**2+(z-q[1])**2<12))d[3].push([...q,i%4?2:1])
}
export function murosInstitucionales(id,poner){
 for(const [x,z] of alameda.faroles[id]??[])poner(x,z,.26,.26,0,0,false)
 for(const [x,z,a] of alameda.bancas[id]??[])poner(x,z,1.7,.6,a,0,false)
 for(const [x,z] of deBolardo.get(id)??[])poner(x,z,.24,.24,0,0,false)
 for(const q of deParque.get(id)??[]){for(const [x,z] of [...(q.juegos??[]),...(q.gym??[])])poner(x,z,1.4,1.4,0,0,false);for(const [x,z] of q.postes??[])poner(x,z,.25,.25,0,0,false)}
}
const ladrillo='#ab7b69',canto='#cdc8bb'
// Farol de alameda: poste gris, dos brazos cortos y luminarias planas.
function farol(k,[x,z,a]){
 const y=k.altura(x,z),u=-sin(a),v=cos(a);k.rod([x,z],[x,z],y-.2,y+5.6,.075,'#5d6362')
 if(k.n<2)return
 k.box([x,z],y,.34,.35,.34,'#8b8f8c',a)
 for(const s of [-1,1]){k.rod([x,z],[x+u*s*.8,z+v*s*.8],y+5.35,y+5.6,.04,'#5d6362');k.box([x+u*s*1.05,z+v*s*1.05],y+5.56,.26,.09,.66,'#d9d6c4',a)}
}
// Losas de la plaza: cuadros de concreto claro y oscuro con un cuadro amarillento al centro, alineados con las calles.
function* damero(k,{ring,lado}){
 k.ground(ring,.2,'#aeac9c','solid',true);yield
 if(k.n<2)return
 const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]),x0=min(...xs),z0=min(...zs),cuadro=(x,z,r,h,c)=>k.ground([[x-r,z-r],[x+r,z-r],[x+r,z+r],[x-r,z+r]],h,c,'solid')
 for(let i=0;x0+i*lado<max(...xs);i++){for(let j=0;z0+j*lado<max(...zs);j++){
  const x=x0+(i+.5)*lado,z=z0+(j+.5)*lado,r=lado/2
  if(![[-r,-r],[r,-r],[r,r],[-r,r]].every(([a,b])=>dentro(ring,x+a,z+b)))continue
  if((i+j)%2){cuadro(x,z,r*.94,.214,'#8b8c80');cuadro(x,z,r*.42,.226,'#b9b18a')}else cuadro(x,z,r*.5,.214,'#c2ba92')
 }yield}
}
// Escalones largos de concreto que bordean la plaza.
function* escalas(k,{p,lado}){
 for(let i=1;i<p.length;i++){
  const [a,b]=[p[i-1],p[i]],h=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/h,v=(b[1]-a[1])/h
  for(let j=0;j<(k.n===2?6:2);j++){const d=lado*(k.n===2?.45+j*.9:1.4+j*2.7),w=k.n===2?.9:2.7,m=q=>[q[0]-v*d,q[1]+u*d];k.strip(m(a),m(b),w,.21+j*.012,j%2?'#b9b5a8':'#dedbd0','solid',true)}yield
 }
}
// Circuito de bicicrós: dos óvalos azules con lomo amarillo, unidos por un paso.
function* circuito(k,q){
 const ovalo=([a,b],r,h,c)=>{const g=atan2(b[1]-a[1],b[0]-a[0]),n=k.n===2?8:4,p=[];for(const [o,s] of [[b,-PI/2],[a,PI/2]])for(let i=0;i<=n;i++){const t=g+s+PI*i/n;p.push([o[0]+cos(t)*r,o[1]+sin(t)*r])}k.ground(p,h,c,'solid',true)}
 k.strip(...q.puente,5,.225,'#4a86b4','solid',true)
 for(const e of q.circuito){ovalo(e,4.6,.225,'#4a86b4');if(k.n){ovalo(e,3.3,.238,'#7fb0cf');ovalo(e,2.7,.25,'#4a86b4');k.strip(...e,1.5,.262,'#d8b650','solid',true)}yield}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id,s=tools(b,altura,T,n),k=fino({...herramientas(b,altura,T),...s,b,T,n,mats})
 // Los dos bordes de la ciclorruta van a 1,18 m del eje.
 for(const [i,[x,z,X,Z,g]] of (alameda.fajas[id]??[]).entries()){
  const h=hypot(X-x,Z-z)||1,u=(X-x)/h,v=(Z-z)/h,m=q=>[[x-v*g*q,z+u*g*q],[X-v*g*q,Z+u*g*q]]
  k.strip(...m(2.32),2.28,.171,ladrillo,n?'pavers':'solid',true)
  if(i%8===7)yield
 }yield
 if(n===2){for(const [x,z,X,Z,g] of alameda.bordes[id]??[]){const h=hypot(X-x,Z-z)||1,u=(X-x)/h*g*3.52,v=(Z-z)/h*g*3.52;k.strip([x-v,z+u],[X-v,Z+u],.16,.185,canto,'solid',true)}yield}
 for(const [a,c,w] of tramosCanal.get(id)??[]){k.strip(a,c,w,.175,'#cbc6b8','solid',true);k.strip(a,c,w-2.2,.19,'#98958a','solid',true);k.strip(a,c,w*.5,.205,'#4a5650','solid',true)}yield
 if(n){for(const [i,q] of (alameda.faroles[id]??[]).entries()){farol(k,q);if(i%6===5)yield}}
 if(n===2)yield* dibujarParques(b,id,n,altura,(alameda.bancas[id]??[]).map(([x,z,a],i)=>['banca',x,z,a,i]))
 for(const c of deCancha.get(id)??[]){yield* cancha(fino({...s,T}),c);yield}
 for(const q of deParque.get(id)??[]){
  if(q.damero)yield* damero(k,q.damero)
  for(const e of q.escalas??[])yield* escalas(k,e)
  yield* parque({...k,n},{...q,rumbo:0})
  if(q.circuito)yield* circuito(k,q)
  yield* dibujarParques(b,id,n,altura,[...(q.juegos??[]).map(j=>['juego',...j]),...(q.gym??[]).map((p,i)=>['gym',...p,i%3,1]),...(q.bancas??[]).map((p,i)=>['banca',...p,i*1.3,i]),...(q.cestas??[]).map((p,i)=>['cesta',...p,i,i])])
 }
 if(n)for(const p of deBolardo.get(id)??[]){const y=altura(...p);k.rod(p,p,y,y+.82,.11,'#b9b4a6');if(n===2)k.rod(p,p,y+.6,y+.7,.118,'#d8b24a')}
}
