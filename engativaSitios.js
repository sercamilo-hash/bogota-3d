// Engativá occidental: colegio Abel Rodríguez Céspedes, parque Mirador del Jaboque, parque Los Cerezos con sus parqueaderos, Hospital
// Emaús, las dos sedes del colegio General Santander, el patio de buses del pueblo, el colegio Lucila Rubio y el de la pista atlética.
// Volúmenes, canchas y pisos los arma colegiosNorte.js con engativaSitiosDatos.js; aquí van senderos, juegos, bancas y franjas.
import {crear,dibujarConjunto} from './colegiosNorte.js'
import {centro,entre,herramientas} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {celdaDe,lados} from './almacenesMarcas.js'
import {juegos} from './colina.js'
import {sitios as crudos,senderos,discos,infantiles,bancas,postes} from './engativaSitiosDatos.js'
const {hypot,atan2,ceil,round,max,min,cos,sin,PI,floor}=Math
export const sitios=crudos.map(c=>({ligero:true,quita:[],puertas:[],calles:[],edificios:[],pisos:[],anillos:[],canchas:[],vias:[],techos:[],buses:[],bahias:[],arboles:[],extras:[],...c}))
// Los pisos con textura se tienden aquí, para que no salgan rayas donde las piezas comunes cortan la textura.
const lisos=sitios.map(c=>({...c,pisos:c.pisos.filter(q=>q[0]==='solid')})),texturas=sitios.flatMap(c=>c.pisos.filter(q=>q[0]!=='solid').map((q,i)=>[...q,i]))
const S=Object.assign(crear(lisos,2999760001,'engativaSitios'),{propias:{}})
export const {edificios,sustituye,parqueaderos}=S
const rgb=c=>parseInt(c.slice(1),16),largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),medio=([a,b])=>entre(a,b,.5)
const partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const porCelda=(lista,donde)=>{const m=new Map();for(const q of lista){const id=celdaDe(donde(q));if(!m.has(id))m.set(id,[]);m.get(id).push(q)}return m}
const tramos=porCelda(senderos.flatMap(([w,c,l],s)=>partir(l,7.5).map((p,i)=>({w,c,p,i,s}))),q=>medio(q.p)),en=l=>porCelda(l,q=>[q[0],q[1]])
const suyos={discos:en(discos),infantiles:en(infantiles),bancas:en(bancas),postes:en(postes)}
export const celdasSitios=[...new Set([...S.celdasColegios,...tramos.keys()])].sort()
const mias=new Set(celdasSitios)
const aSegmento=(x,z,[a,b])=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
const cajas=sitios.map(({lindero:l})=>[l,min(...l.map(p=>p[0])),max(...l.map(p=>p[0])),min(...l.map(p=>p[1])),max(...l.map(p=>p[1]))])
const enSitio=(x,z)=>cajas.some(([l,a,b,c,d])=>x>=a&&x<=b&&z>=c&&z<=d&&dentro(l,x,z)),sembrables=sitios.filter(c=>c.id==='cerezos'||c.id==='mirador'||c.id==='emaus'||c.id==='abel')
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
export const pradoBase=id=>S.pradoBase(id)
export const prepararCelda=id=>S.prepararCelda(id)
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.engativaSitiosHecho)return
 const previo=d[0].sinAnden
 S.arboladoOnce(id,d);d.engativaSitiosHecho=true
 // El piso base se decide por el centro de cada cuadro: se entra 3 m en el lindero para que el pasto no salga en dientes al andén.
 d[0].sinAnden=(x,z)=>previo?.(x,z)||[[3,0],[-3,0],[0,3],[0,-3]].every(([u,v])=>enSitio(x+u,z+v))
 // Los senderos del mapa quedan sólo para el minimapa: aquí van con su ancho y su piso.
 for(const z of d[2])if(z[0]>=6&&z[0]<=8&&z[1].every(q=>enSitio(...q)))z[2]='mapa'
 const paso=tramos.get(id)??[],cosas=[...suyos.bancas.get(id)??[],...suyos.postes.get(id)??[],...suyos.infantiles.get(id)??[]]
 const libre=(x,z,m)=>!paso.some(q=>aSegmento(x,z,q.p)<q.w/2+m)&&!texturas.some(q=>dentro(q[1],x,z))&&!cosas.some(q=>hypot(q[0]-x,q[1]-z)<3)&&!discos.some(q=>hypot(q[0]-x,q[1]-z)<q[2]+1.5)
 d[3]=d[3].filter(([x,z])=>!enSitio(x,z)||libre(x,z,.7))
 // Árboles sueltos en los prados que el censo trae vacíos.
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243
 for(const c of sembrables)for(let x0=X+6;x0<X+256;x0+=13)for(let z0=Z+6;z0<Z+256;z0+=13){
  const x=x0+8*(azar(x0,z0)-.5),z=z0+8*(azar(x0,z0,1)-.5);if(azar(x,z,3)>(c.id==='emaus'?.6:.2)||!dentro(c.lindero,x,z)||c.lindero.some((a,k)=>aSegmento(x,z,[a,c.lindero[(k+1)%c.lindero.length]])<3)||!libre(x,z,2))continue
  if([...c.edificios.map(e=>e.p),...c.pisos.map(q=>q[1]),...c.canchas.map(q=>q[1]),...c.anillos.map(q=>q[0])].some(r=>dentro(r,x,z)||r.some((a,k)=>aSegmento(x,z,[a,r[(k+1)%r.length]])<3.2))||d[3].some(a=>hypot(a[0]-x,a[1]-z)<6))continue
  d[3].push([x,z,4+floor(5*azar(x,z,2)),floor(5*azar(x,z,4))])}
}
function* tender(k,q,paso,h,m,color,rep=2){
 const cola=k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i])),x0=32*rep*round(q[0][0]/32/rep),z0=32*rep*round(q[0][1]/32/rep);let n=0
 while(cola.length){
  const t=cola.pop(),l=t.map((a,i)=>largo(a,t[(i+1)%3])),j=l.indexOf(max(...l))
  if(l[j]>paso){const a=t[j],b=t[(j+1)%3],d=t[(j+2)%3],o=entre(a,b,.5);cola.push([a,o,d],[o,b,d]);continue}
  if((t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0])>0)t.reverse()
  k.b.face(m,t.map(p=>[p[0],h+k.s.cota(p),p[1]]),color,t.flatMap(([x,z])=>[(x-x0)/rep,(z-z0)/rep]));if(++n%80===0)yield
 }
}
function* franja(k,a,c,w,h,color,m='paving'){const l=largo(a,c)||1,u=(a[1]-c[1])*w/l/2,v=(c[0]-a[0])*w/l/2;yield* tender(k,[[a[0]+u,a[1]+v],[c[0]+u,c[1]+v],[c[0]-u,c[1]-v],[a[0]-u,a[1]-v]],k.n===2?7.8:30,h,m,color)}
const banca=(k,[x,z,f])=>{const c=(co,u,y,w,h,d)=>k.b.box('solid',rgb(co),x+u*cos(f),y,z+u*sin(f),w,h,d,f);c('#8a6443',0,.5,1.8,.08,.46);c('#8a6443',0,.82,1.8,.34,.06);for(const u of [-.7,.7])c('#4b4f52',u,.24,.1,.48,.42)}
const poste=(k,[x,z,f,h])=>{const b=k.b;b.rod('solid',0x8f9598,[x,-.3,z],[x,h,z],.11,.07,6);for(const s of [-1,1]){b.rod('solid',0x8f9598,[x,h-.1,z],[x+s*1.1*cos(f),h+.12,z+s*1.1*sin(f)],.04,.04,4);b.box('solid',0xdfe2df,x+s*1.3*cos(f),h+.12,z+s*1.3*sin(f),.6,.1,.26,f)}}
export function murosInstitucionales(id,rect){
 S.murosInstitucionales(id,rect)
 for(const [x,z] of suyos.postes.get(id)??[])rect(x,z,.25,.25,0)
 for(const [x,z,f] of suyos.bancas.get(id)??[])rect(x,z,1.8,.5,f)
 for(const [x,z,f] of suyos.infantiles.get(id)??[])for(const [u,w,d] of [[-2.9,1.6,1.6],[-.85,2.5,.8],[1.6,.2,1.8],[4.4,.2,1.8]])rect(x+cos(f)*u,z+sin(f)*u,w,d,f)
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 yield* dibujarConjunto(S,b,t,n,d,altura,T,mats)
 const s=tools(b,altura,T,n),k={...herramientas(b,altura,T),b,n,T,mats,s}
 for(const [m,q,co,i] of texturas)if(celdaDe(centro(q))===id)yield* tender(k,q,[26,15,7.8][n],(m==='paving'?.2:.222)+i*.002,m,co,m==='paving'?2:4)
 // Franja de color bajo el alero, zócalo del mismo tono y remate claro de las sedes que los tienen.
 if(n)for(const c of sitios)for(const e of c.edificios)if(e.franja&&celdaDe(centro(e.p))===id){const y=altura(...centro(e.p))+.18;for(const l of lados(e.p))if(l.largo>4){k.paño(l,0,l.largo,y+e.h-.75,.4,e.franja,'solid',.07);if(n===2)k.paño(l,0,l.largo,y-.1,.55,e.franja,'solid',.06)}yield}
 let i=0
 for(const q of tramos.get(id)??[]){
  const h=.2+q.s%5*.004;yield* franja(k,...q.p,q.w,h,q.c);if(n===2)yield* tender(k,Array.from({length:8},(_,g)=>[q.p[0][0]+q.w/2*cos(g*PI/4),q.p[0][1]+q.w/2*sin(g*PI/4)]),8,h-.002,'paving',q.c)
  if(++i%8===0)yield
 }
 if(!n)return
 for(const [x,z,r,c] of suyos.discos.get(id)??[]){const m=n===2?18:10;s.ground(Array.from({length:m},(_,g)=>[x+r*cos(g*2*PI/m),z+r*sin(g*2*PI/m)]),.25+r*.002,c,'solid',true)}
 for(const q of suyos.postes.get(id)??[])poste(k,q)
 if(n<2)return
 yield
 for(const q of suyos.bancas.get(id)??[])banca(k,q)
 for(const q of suyos.infantiles.get(id)??[]){juegos(b,...q,T);yield}
}
