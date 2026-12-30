// Conjuntos cerrados del oriente de Suba: reja, murete o seto por el lindero y portería abierta con su caseta, de Torreladera a
// Provenza y El Pinar. Las piezas son las de Colina Campestre (colina.js).
import {cerca,porteria,estilosCierre,prepararCelda as prepararColina} from './colina.js'
import {hayLamina,materialesFamilia} from './casasPopulares.js'
import {cercas,porterias,calles,bahias,carros} from './subaOrienteConjuntosDatos.js'
import {cupo} from './cupos.js'
import {aSegmento,aLinea,cinta,cuadro,equipo} from './subaPiezas.js'
const {hypot,atan2,cos,sin,floor}=Math
export const parqueaderos=[{id:'conjuntos.suba',suelo:.21,cupos:carros.map(([x,z,a])=>cupo(x,z,a,{ocupado:true}))}]
export const celdasConjuntos=[...new Set([...Object.keys(calles),...Object.keys(cercas),...Object.keys(porterias)])].sort()
// Calles internas y filas de bahías de la celda, en metros.
const callesDe=id=>(calles[id]??[]).map(([w,...v])=>[w/10,Array.from({length:v.length/2},(_,i)=>[v[2*i]/10,v[2*i+1]/10])])
const HONDO=4.85
function filasDe(id){const v=bahias[id]??[],l=[];for(let i=0;i<v.length;i+=5){const [x,z,X,Z]=v.slice(i,i+4).map(q=>q/10),w=hypot(X-x,Z-z),s=v[i+4]>0?1:-1,n=Math.abs(v[i+4]);l.push({a:[x,z],b:[X,Z],o:[-(Z-z)/w*s*HONDO,(X-x)/w*s*HONDO],n})}return l}
const tramos=new Map()
export function tramosDe(id){
 if(!tramos.has(id)){const l=[];for(const e in cercas[id]??{}){const v=cercas[id][e];for(let i=0;i<v.length;i+=4)l.push([e,v[i]/10,v[i+1]/10,v[i+2]/10,v[i+3]/10])}tramos.set(id,l)}
 return tramos.get(id)
}
export const prepararCelda=()=>prepararColina()
export const sustituye=()=>false
// La caseta va a la derecha del portón; adentro queda hacia (-v,u).
const en=([,x,z,u,v],s,o)=>[x+u*s-v*o,z+v*s+u*o]
export function arboladoOnce(id,d){
 if(d.subaOrienteConjuntos||!celdasConjuntos.includes(id))return
 d.subaOrienteConjuntos=true
 const l=tramosDe(id),p=porterias[id]??[]
 const m=callesDe(id),h=filasDe(id)
 d[3]=d[3].filter(([x,z])=>!m.some(([w,q])=>aLinea(x,z,q)<w/2+.6)&&!h.some(q=>aSegmento(x,z,[q.a[0]+q.o[0]/2,q.a[1]+q.o[1]/2],[q.b[0]+q.o[0]/2,q.b[1]+q.o[1]/2])<2.9)&&!l.some(([,a,b,c,e])=>x>Math.min(a,c)-1&&x<Math.max(a,c)+1&&z>Math.min(b,e)-1&&z<Math.max(b,e)+1&&aSegmento(x,z,[a,b],[c,e])<.8)&&!p.some(q=>hypot(q[1]-x,q[2]-z)<4||q[5]>0&&(([a,b])=>hypot(a-x,b-z)<2.6)(en(q,5,2.6))))
}
export function murosInstitucionales(id,rect){
 for(const [e,x,z,X,Z] of tramosDe(id)){const g=atan2(Z-z,X-x),l=hypot(X-x,Z-z),s=estilosCierre[e].s;rect((x+X)/2,(z+Z)/2,l,s?.5:.28,g)}
 for(const q of porterias[id]??[]){
  if(q[5]<0)continue // sólo el paso
  const g=atan2(q[4],q[3]);for(const s of [-3.05,3.05])rect(...en(q,s,0),.45,.45,g);rect(...en(q,-4.5,.28),3,.14,g)
  if(q[5]>0){rect(...en(q,5,2.6),2.6,2.6,g);rect(...en(q,2.6,1.4),.3,.3,g)}
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!n)return
 const k=equipo(b,altura,T,n,mats);let i=0
 // Calle interna de asfalto y bahías de adoquín a los lados, con su raya.
 for(const [w,p] of callesDe(t.id))yield* cinta(k,p,w,.206,'#8f9094','road',n===2?7:14)
 for(const {a,b:e,o,n:N} of filasDe(t.id)){
  const P=(s,h)=>[a[0]+(e[0]-a[0])*s+o[0]*h,a[1]+(e[1]-a[1])*s+o[1]*h],m=n===2?Math.ceil(N/2):Math.ceil(N/5)
  for(let j=0;j<m;j++)cuadro(k,[P(j/m,0),P((j+1)/m,0),P((j+1)/m,1),P(j/m,1)],.198,'#c9b08a','paving')
  if(n===2)for(let j=0;j<=N;j++)k.strip(P(j/N,.02),P(j/N,.98),.09,.212,'#e6e2d6','solid',true);if(++i%4===0)yield
 }
 if(!hayLamina('-media'))return
 materialesFamilia(T,mats)
 for(const q of tramosDe(t.id)){cerca(b,n,q,T,mats);if(++i%6===0)yield}
 for(const q of porterias[t.id]??[]){if(q[5]>=0)porteria(b,n,q,T,mats);yield}
}
