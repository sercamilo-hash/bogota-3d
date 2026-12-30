// Occidente de Suba: parques Fontanar del Río (con su Centro Felicidad), La Gaitana, Los Gavilanes y Nueva Tibabuyes, colegios
// Gerardo Paredes y Gerardo Molina, y la franja peatonal pintada de la Carrera 126A.
// Volúmenes, canchas y pisos los arma colegiosNorte.js con los datos de subaOccidenteDatos.js; aquí van las piezas propias.
import {crear,dibujarConjunto,dentro} from './colegiosNorte.js'
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {celdaDe} from './almacenesMarcas.js'
import {juegos} from './colina.js'
import {prepararCelda as prepararRejas} from './cerramientos.js'
import {sitios as crudos,cierres,senderos,pintadas,discos,infantiles,gimnasios,bancas,reflectores,rampas,espejos} from './subaOccidenteDatos.js'
import {pintura,bolardos} from './subaGente.js'
const {hypot,atan2,ceil,round,max,min,cos,sin,PI,floor}=Math
export const sitios=crudos.map(c=>({ligero:true,quita:[],puertas:[],calles:[],edificios:[],pisos:[],anillos:[],canchas:[],vias:[],techos:[],buses:[],bahias:[],arboles:[],extras:[],...c}))
// Los pisos con textura se tienden aquí, para que no salgan rayas donde las piezas comunes cortan la textura.
const lisos=sitios.map(c=>({...c,pisos:c.pisos.filter(q=>q[0]==='solid')})),texturas=sitios.flatMap(c=>c.pisos.filter(q=>q[0]!=='solid').map((q,i)=>[...q,i]))
const S=Object.assign(crear(lisos,2999720001,'subaOccidente'),{propias:{}})
export const {edificios,sustituye,parqueaderos}=S
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const rgb=c=>typeof c==='number'?c:parseInt(c.slice(1),16),largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),medio=([a,b])=>entre(a,b,.5)
const partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const porCelda=(lista,donde)=>{const m=new Map();for(const q of lista){const id=celdaDe(donde(q));if(!m.has(id))m.set(id,[]);m.get(id).push(q)}return m}
const tramosCierre=porCelda(cierres.flatMap(([t,h,c,ls])=>ls.flatMap(l=>partir(l,10).map(p=>({t,h,c,p})))),q=>medio(q.p))
const tramosSendero=porCelda(senderos.flatMap(([w,c,l],s)=>partir(l,7.5).map((p,i)=>({w,c,p,i,s}))),q=>medio(q.p))
const en=l=>porCelda(l,q=>[q[0],q[1]]),suyos={discos:en(discos),infantiles:en(infantiles),gimnasios:en(gimnasios),bancas:en(bancas),reflectores:en(reflectores),rampas:en(rampas),pintura:en(pintura),bolardos:en(bolardos)}
/** Trozo de un polígono que cae en la celda. */
export const enCelda=(p,id)=>{
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p
 for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[entre(a,b,v/(v-w))]:[])]})
 return q.length>2?q:null
}
/** Tiende un polígono en triángulos de hasta «paso» metros, pegados al relieve que dibuja el piso de base. */
export function* tender(k,q,paso,h,m,color,rep=2){
 const cola=k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i])),x0=32*rep*round(q[0][0]/32/rep),z0=32*rep*round(q[0][1]/32/rep);let n=0
 while(cola.length){
  const t=cola.pop(),l=t.map((a,i)=>largo(a,t[(i+1)%3])),j=l.indexOf(max(...l))
  if(l[j]>paso){const a=t[j],b=t[(j+1)%3],d=t[(j+2)%3],o=entre(a,b,.5);cola.push([a,o,d],[o,b,d]);continue}
  if((t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0])>0)t.reverse()
  k.b.face(m,t.map(p=>[p[0],h+k.s.cota(p),p[1]]),typeof color==='function'?t.map(p=>color(...p)):color,t.flatMap(([x,z])=>[(x-x0)/rep,(z-z0)/rep]));if(++n%80===0)yield
 }
}
export function* franja(k,a,c,w,h,color,m='paving'){const l=largo(a,c)||1,u=(a[1]-c[1])*w/l/2,v=(c[0]-a[0])*w/l/2;yield* tender(k,[[a[0]+u,a[1]+v],[c[0]+u,c[1]+v],[c[0]-u,c[1]-v],[a[0]-u,a[1]-v]],k.n===2?7.8:30,h,m,color)}
export const celdasSubaOccidente=[...new Set([...S.celdasColegios,...tramosCierre.keys(),...tramosSendero.keys(),...suyos.pintura.keys()])].sort()
const mias=new Set(celdasSubaOccidente),cajas=sitios.map(({lindero:l})=>[l,min(...l.map(p=>p[0])),max(...l.map(p=>p[0])),min(...l.map(p=>p[1])),max(...l.map(p=>p[1]))])
const enSitio=(x,z)=>cajas.some(([l,a,b,c,d])=>x>=a&&x<=b&&z>=c&&z<=d&&dentro(l,x,z))
export const pradoBase=id=>S.pradoBase(id)
export async function prepararCelda(id){await Promise.all([S.prepararCelda(id),prepararRejas(id)])}
export const aSegmento=(x,z,[a,b])=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const anillos=sitios.flatMap(c=>c.anillos),duros=[...texturas.map(q=>q[1]),...pintadas.map(q=>q[2]),...espejos.map(q=>q[1])]
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.subaOccidenteHecho)return
 const previo=d[0].sinAnden
 d.subaOccidenteHecho=true;S.arboladoOnce(id,d)
 // El piso base se decide por el centro de cada cuadro: se entra 3 m en el lindero para que el pasto no salga en dientes al andén.
 d[0].sinAnden=(x,z)=>previo?.(x,z)||[[3,0],[-3,0],[0,3],[0,-3]].every(([u,v])=>enSitio(x+u,z+v))
 // Senderos y espejo del mapa quedan sólo para el minimapa: aquí van con su ancho, su piso y su orilla.
 for(const z of d[2])if((z[0]>=6&&z[0]<=8||z[0]===3)&&z[1].every(q=>enSitio(...q)||z[0]!==3&&pasea(...q)))z[2]='mapa'
 if(id==='-39_-18'||id==='-38_-18'||id==='-39_-17'||id==='-38_-17'){const q=enCelda(RECEBO,id);if(q)d[2].push([5,q,'recebo'])}
 const paso=tramosSendero.get(id)??[],muros=tramosCierre.get(id)??[]
 d[3]=d[3].filter(([x,z])=>!paso.some(q=>aSegmento(x,z,q.p)<q.w/2+.7)&&!muros.some(q=>aSegmento(x,z,q.p)<.9)&&!duros.some(q=>dentro(q,x,z))&&!anillos.some(([l,w])=>l.some((p,i)=>aSegmento(x,z,[p,l[(i+1)%l.length]])<w/2+.8))&&!discos.some(q=>hypot(q[0]-x,q[1]-z)<q[2]+.6))
}
// Franja de recebo entre el Centro Felicidad y la calle, donde parquean.
const RECEBO=[[-9952,-4539],[-9831,-4567.5],[-9755,-4585],[-9612,-4618],[-9609,-4603],[-9742,-4569],[-9850,-4543],[-9944,-4522]]
// Ciclorruta de borde de Fontanar: corre unos metros por fuera del lindero.
const pasea=(x,z)=>senderos.some(([w,,l])=>w===5&&l.some((p,i)=>i&&aSegmento(x,z,[l[i-1],p])<w/2+.5))
const caja=(k,e,u,v,s,t,y,h,c,tc=c,m)=>k.prisma(horario([desde(e,u,s),desde(e,v,s),desde(e,v,t),desde(e,u,t)]),y,h,c,tc,m)
Object.assign(S.propias,{
 // Centro Felicidad: cubierta blanca de costillas, ventanal alto corrido y aletas claras en la fachada.
 *nervios(k,e){
  for(const p of e.b){
   const y=k.altura(...centro(p))+.18,q=horario(p),L=q.map((a,i)=>borde(a,q[(i+1)%q.length])),l=L.reduce((a,b)=>b.largo>a.largo?b:a),W=min(...L.map(g=>g.largo)),n=round(l.largo/(k.n===2?5.2:14)),hacia=dentro(p,...desde(l,l.largo/2,1))?1:-1
   for(let i=1;i<n;i++){const u=l.largo*i/n;caja(k,l,u-.35,u+.35,.6*hacia,(W-.6)*hacia,y+e.h,.32,'#c9cdcd','#d3d7d7')}
   yield
   for(const g of L){
    k.paño(g,0,g.largo,y+e.h-.5,.9,'#f0f1ef','solid',.12)
    if(!k.n)continue
    k.paño(g,.6,g.largo-.6,y+.4,3,'#54666d','glass',.05);k.paño(g,.6,g.largo-.6,y+5.4,4.6,'#7c8f96','glass',.05)
    if(k.n===2){const m=round(g.largo/1.9);for(let i=0;i<=m;i++){const u=.6+(g.largo-1.2)*i/m;k.paño(g,max(0,u-.09),min(g.largo,u+.09),y+3.4,e.h-3.9,'#e9ebe8','solid',.42)}}
    yield
   }
   // Puerta principal hacia la alameda del sur.
   const f=L.reduce((a,b)=>desde(b,b.largo/2)[1]>desde(a,a.largo/2)[1]?b:a);if(k.n){k.paño(f,f.largo/2-3,f.largo/2+3,y+.02,3.2,'#2b3134','solid',.16);caja(k,f,f.largo/2-4,f.largo/2+4,0,3.2,y+3.5,.25,'#c25a3c');yield}
  }
 },
 // Carpas de los vendedores de la plazoleta.
 *carpas(k,e){
  const f=borde(...e.p);if(!k.n)return
  for(let i=0;i<e.n;i++){
   const u=f.largo*(i+.5)/e.n,y=k.altura(...desde(f,u))+.19,c=['#2f62a8','#d9dad4','#2f62a8','#a8433d','#2f7f63'][i%5],P=(s,t,h)=>k.punto(desde(f,u+s,t),y+h)
   for(const s of [-1.35,1.35])for(const t of [-1.35,1.35]){const o=desde(f,u+s,t);k.rod(o,o,y,y+2.2,.035,'#9ea3a4')}
   const q=[[-1.5,-1.5],[1.5,-1.5],[1.5,1.5],[-1.5,1.5]];for(let j=0;j<4;j++){const a=q[j],b=q[(j+1)%4];for(const l of [[P(...a,2.15),P(...b,2.15),P(0,0,2.95)],[P(...b,2.15),P(...a,2.15),P(0,0,2.95)]])k.b.face('solid',l,c)}
   if(k.n===2){caja(k,f,u-1.1,u+1.1,.2,.95,y,.85,'#b9a27c','#cfc2a4');for(let j=0;j<5;j++)caja(k,f,u-1+j*.42,u-.68+j*.42,.32,.84,y+.85,.14+.1*azar(i,j),['#c2572e','#d0a636','#3f7a5c','#7f5a9a','#c4454f'][(i+j)%5])}
   yield
  }
 }
})
// ---------- Cerramientos y mobiliario ----------
function pared(k,mats,{t,h,c,p:[a,q]}){
 const n=k.n;if(!n)return
 const l=largo(a,q),u=(q[0]-a[0])/l,v=(q[1]-a[1])/l,P=(s,y,o=0)=>[a[0]+u*s-v*o,y,a[1]+v*s+u*o],col=rgb(c),z=t==='reja'?.25:.12
 if(n===2){for(const s of [1,-1]){const F=[P(0,-.4,.08*s),P(l,-.4,.08*s),P(l,z,.08*s),P(0,z,.08*s)];k.b.face('solid',s<0?F.reverse():F,rgb('#a9a69c'))}k.b.face('solid',[P(0,z,.08),P(l,z,.08),P(l,z,-.08),P(0,z,-.08)],rgb('#a9a69c'))}
 if(mats?.cerca){const w=t==='malla'?16:0;k.b.face('cerca',[P(0,z),P(l,z),P(l,h),P(0,h)],col,[32,w,l+32,w,l+32,w+h-z,32,w+h-z]);if(n===2)for(const y of [h-.06,z+.05])k.b.face('cerca',[P(0,y,.01),P(l,y,.01),P(l,y+.1,.01),P(0,y+.1,.01)],col,[32,32,l+32,32,l+32,32.25,32,32.25])}
 else k.b.face('solid',[P(0,h-.1),P(l,h-.1),P(l,h),P(0,h)],col)
 const m=n===2?round(l/2.6):1;for(let i=0;i<m;i++){const o=P(l*i/m,0);k.b.rod('solid',col,[o[0],-.2,o[2]],[o[0],h+.04,o[2]],.045,.045,4)}
}
const banca=(k,[x,z,f])=>{const P=(u,v)=>[x+u*cos(f)-v*sin(f),z+u*sin(f)+v*cos(f)],s=k.b,c=(co,u,y,v,w,h,d)=>{const [X,Z]=P(u,v);s.box('solid',rgb(co),X,y,Z,w,h,d,f)};c('#b9b4a8',0,.5,0,1.8,.12,.48);for(const u of [-.7,.7])c('#8f8b81',u,.25,0,.16,.5,.4)}
const aparato=(k,[x,z,f])=>{const P=(u,y,v)=>[x+u*cos(f)-v*sin(f),y,z+u*sin(f)+v*cos(f)],r=(c,a,b,g=.045)=>k.b.rod('solid',rgb(c),P(...a),P(...b),g,g,5);for(const u of [-2,0,2]){r('#e0a63a',[u,0,-.6],[u,2.1,-.6],.06);r('#e0a63a',[u,0,.6],[u,2.1,.6],.06);r('#3a5f8c',[u,2.05,-.6],[u,2.05,.6]);r('#3a5f8c',[u,.75,-.6],[u,.75,.6])}r('#3a5f8c',[-2,2.05,-.6],[2,2.05,-.6])}
const poste=(k,[x,z,f,h])=>{const b=k.b,P=(u,y)=>[x+u*cos(f),y,z+u*sin(f)];b.rod('solid',rgb('#9ea3a4'),[x,-.3,z],[x,h,z],.14,.08,6);b.rod('solid',rgb('#7d8283'),P(-1,h-.2),P(1,h-.2),.05,.05,4);for(const u of [-.8,-.27,.27,.8]){const [X,,Z]=P(u,0);b.box('solid',rgb('#dfe2df'),X,h-.02,Z,.4,.3,.22,f)}}
// Módulo de patinaje: mesa al centro y una rampa a cada lado.
const rampa=(k,[x,z,w,d,h,f])=>{
 const P=(u,y,v)=>[x+u*cos(f)-v*sin(f),y+.2,z+u*sin(f)+v*cos(f)],W=w/2,D=d/2,m=W*.35,c=(q,co)=>k.b.face('solid',q,rgb(co))
 c([P(-m,h,D),P(m,h,D),P(m,h,-D),P(-m,h,-D)],'#c3bfb5');c([P(m,h,D),P(W,0,D),P(W,0,-D),P(m,h,-D)],'#aeb0ae');c([P(-W,0,D),P(-m,h,D),P(-m,h,-D),P(-W,0,-D)],'#aeb0ae')
 c([P(-W,0,D),P(W,0,D),P(m,h,D),P(-m,h,D)],'#8f918f');c([P(W,0,-D),P(-W,0,-D),P(-m,h,-D),P(m,h,-D)],'#8f918f')
 if(k.n===2)for(const v of [-D,D])k.b.rod('solid',rgb('#b0453f'),P(-m,h+.02,v),P(m,h+.02,v),.04,.04,4)
}
export function murosInstitucionales(id,rect){
 S.murosInstitucionales(id,rect)
 for(const {p:[a,b]} of tramosCierre.get(id)??[])rect(...entre(a,b,.5),largo(a,b),.16,atan2(b[1]-a[1],b[0]-a[0]))
 for(const [x,z] of suyos.reflectores.get(id)??[])rect(x,z,.3,.3,0)
 for(const [x,z,f] of suyos.bancas.get(id)??[])rect(x,z,1.8,.5,f)
 for(const [x,z] of suyos.bolardos.get(id)??[])rect(x,z,.3,.3,0)
 for(const [x,z,w,d,,f] of suyos.rampas.get(id)??[])rect(x,z,w*.8,d,f)
 // Torre, tobogán y columpio de cada parque infantil.
 for(const [x,z,f] of suyos.infantiles.get(id)??[])for(const [u,w,d] of [[-2.9,1.6,1.6],[-.85,2.5,.8],[1.6,.2,1.8],[4.4,.2,1.8]])rect(x+cos(f)*u,z+sin(f)*u,w,d,f)
 for(const c of sitios)for(const e of c.extras)if(e.t==='carpas'){const f=borde(...e.p);for(let i=0;i<e.n;i++){const m=desde(f,f.largo*(i+.5)/e.n,.57);if(celdaDe(m)===id)rect(...m,2.2,.75,atan2(f.uz,f.ux))}}
}
// Franja peatonal de la 126A: ocres, terracota y azul en triángulos, con borde blanco hacia la calzada.
const TACTICA=['#c98a4a','#b9654f','#d3a65a','#7f9fc4','#c07a5a']
function* tactica(k,id){
 for(const [i,[x,z]] of (suyos.pintura.get(id)??[]).entries()){
  const u=[.1073,.9942],v=[u[1],-u[0]],P=(s,o)=>[x+u[0]*s+v[0]*o,z+u[1]*s+v[1]*o],y=.335,g=(q,c,h)=>k.s.ground(horario(q),h,c,'solid',true),c=TACTICA[floor(azar(x,z)*5)],c2=TACTICA[floor(azar(x,z,1)*4+1+TACTICA.indexOf(c))%5]
  g([P(-1.5,-1),P(1.5,-1),P(1.5,1),P(-1.5,1)],c,y)
  if(k.n===2){g(azar(x,z,2)<.5?[P(-1.5,-1),P(1.5,-1),P(1.5,1)]:[P(-1.5,-1),P(1.5,1),P(-1.5,1)],c2,y+.004);g([P(-1.5,-1.12),P(1.5,-1.12),P(1.5,-1),P(-1.5,-1)],'#e6e3da',y+.004)}
  if(i%10===9)yield
 }
 for(const [x,z] of suyos.bolardos.get(id)??[]){k.b.rod('solid',0xd0a93a,[x,-.1,z],[x,.62,z],.11,.1,k.n===2?7:4);if(k.n===2)k.b.rod('solid',0xe6e3da,[x,.44,z],[x,.52,z],.115,.115,7)}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 yield* dibujarConjunto(S,b,t,n,d,altura,T,mats)
 const s=tools(b,altura,T,n),k={...herramientas(b,altura,T),n,T,mats,s}
 for(const [m,q,co,i] of texturas)if(celdaDe(centro(q))===id)yield* tender(k,q,[26,15,7.8][n],(m==='paving'?.186:.214)+i*.002,m,co,m==='paving'?2:4)
 for(const c of sitios)for(const ed of c.edificios)if(ed.luces&&n&&celdaDe(centro(ed.p))===id){
  // Lucernarios azules sobre la losa.
  const [A,B,C,D]=ed.p,y=altura(...centro(ed.p))+.18+ed.h
  for(const [u,v] of ed.luces){const q=[entre(entre(A,D,u),entre(B,C,u),.18),entre(entre(A,D,v),entre(B,C,v),.18),entre(entre(A,D,v),entre(B,C,v),.82),entre(entre(A,D,u),entre(B,C,u),.82)];k.prisma(horario(q),y,.6,'#3a64ad','#3f6fc0')}yield
 }
 // Nivel con decimales: placa grande de concreto, con juntas.
 for(const [e,c,q] of pintadas)if(celdaDe(centro(q))===id){const h=.2+e*.028;if(e%1&&n)yield* tender(k,q,n===2?8:16,h,'paving',c,6);else if(n===2)yield* explanada(s,horario(q),h,c,'solid');else yield* tender(k,q,n?16:30,h+.018,'solid',rgb(c));yield}
 for(const [,q] of espejos){const p=enCelda(q,id);if(p){yield* tender(k,p,n===2?8:26,.23,'solid','#26302a');if(mats?.estanque)yield* tender(k,p,n===2?8:26,.28,'estanque',0xffffff);if(n===2)for(const [a,c] of partir([...q,q[0]],7))if(celdaDe(entre(a,c,.5))===id)yield* franja(k,a,c,.5,.3,'#b9b5aa','solid')}}
 let i=0
 for(const q of tramosSendero.get(id)??[]){
  if(!n&&q.w<4)continue
  const h=.194+q.s%5*.004;yield* franja(k,...q.p,q.w,h,q.c);if(n===2)yield* tender(k,Array.from({length:8},(_,g)=>[q.p[0][0]+q.w/2*cos(g*PI/4),q.p[0][1]+q.w/2*sin(g*PI/4)]),8,h-.002,'paving',q.c)
  if(++i%8===0)yield
 }
 for(const q of tramosCierre.get(id)??[]){pared(k,mats,q);if(++i%8===0)yield}
 yield
 if(n){
  for(const [x,z,r,c] of suyos.discos.get(id)??[]){const m=n===2?18:10;s.ground(Array.from({length:m},(_,g)=>[x+r*cos(g*2*PI/m),z+r*sin(g*2*PI/m)]),.33+r*.002,c,'solid',true)}
  for(const q of suyos.reflectores.get(id)??[])poste(k,q)
  for(const q of suyos.rampas.get(id)??[])rampa(k,q)
  yield* tactica(k,id)
 }
 if(n===2){
  for(const q of suyos.infantiles.get(id)??[]){juegos(b,...q,T);yield}
  for(const q of suyos.gimnasios.get(id)??[])aparato(k,q)
  for(const q of suyos.bancas.get(id)??[])banca(k,q)
 }
}
