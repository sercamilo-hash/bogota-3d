// Rafael Uribe Uribe: Cementerio del Sur, iglesias del Claret, San Ignacio y San Judas Tadeo, glorietas del Claret y del Inglés, parque
// Villa Mayor, polideportivo de Quiroga, tanque y parque de Santa Lucía, cantera de Chircales, Alcaldía Local y los colegios grandes.
// Volúmenes, canchas y pisos los arma colegiosNorte.js con rafaelUribeDatos.js (source/rafaelUribe/datos.mjs); aquí van las piezas propias.
import {crear,dibujarConjunto,dentro,cercaDe} from './colegiosNorte.js'
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {celdaDe} from './almacenesMarcas.js'
import {juegos} from './colina.js'
import {catastroUribe} from './rafaelUribeCatastro.js'
import {conjuntos,alturas} from './rafaelUribeConjuntosDatos.js'
import {pradosUribe} from './rafaelUribePrados.js'
import {separadores,copas} from './rafaelUribeSeparadores.js'
import {sitios as crudos,infantiles,glorietas,arcos,portico,tapas,torres,portada,cantera,lapidas,rumboLapidas} from './rafaelUribeDatos.js'
const {hypot,atan2,ceil,round,max,min,cos,sin,PI,floor,abs}=Math,LAD='ladrilloFoto',LADRILLO='#a9583d',PORTADA='#8f4a33',BLANCO='#e6e3da'
// Una celda puede traer correcciones de las dos listas.
const catastro={...alturas};for(const c in catastroUribe)catastro[c]={...catastro[c],...catastroUribe[c]}
export const sitios=[...crudos,...conjuntos].map(c=>({ligero:true,techos:[],vias:[],buses:[],extras:[],...c}))
const S=Object.assign(crear(sitios,2999810001,'rafaelUribe'),{propias:{}})
export const {edificios,sustituye,parqueaderos,pradoBase}=S
const largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),medio=([a,b])=>entre(a,b,.5),P0=(q,h)=>[q[0],h,q[1]]
const partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const porCelda=(lista,donde)=>{const m=new Map();for(const q of lista){const id=celdaDe(donde(q));if(!m.has(id))m.set(id,[]);m.get(id).push(q)}return m}
const aSegmento=(x,z,[a,b])=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const senderos=porCelda(sitios.flatMap(s=>s.senderos).flatMap(([w,c,l])=>partir(l,7.5).map((p,i)=>({w,c,p,i}))),q=>medio(q.p))
const muros=porCelda(partir(portada.muro,6),medio),juegosDe=porCelda(infantiles,q=>q),porterias=porCelda(arcos,q=>q)
const terrazas=porCelda(cantera.terrazas.flatMap(l=>partir(l,7)),medio),caminos=porCelda(cantera.caminos.flatMap(l=>partir(l,7.5)),medio)
// Lo que queda de un polígono dentro de la caja de una celda.
function recortar(r,id){
 const [i,j]=id.split('_').map(Number),cajas=[[0,1,i*256-128],[0,-1,i*256+128],[1,1,j*256-243],[1,-1,j*256+13]];let q=r
 for(const [k,s,v] of cajas){const o=[];for(let n=0;n<q.length;n++){const a=q[n],b=q[(n+1)%q.length],d=s*(a[k]-v),e=s*(b[k]-v);if(d>=0)o.push(a);if(d>=0!==e>=0){const t=d/(d-e);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}q=o;if(q.length<3)return null}
 return q
}
const celdasDe=l=>{const o=new Set();for(const r of l){const X=r.map(p=>p[0]),Z=r.map(p=>p[1]);for(let x=min(...X);x<max(...X)+64;x+=64)for(let z=min(...Z);z<max(...Z)+64;z+=64){const id=celdaDe([x,z]);if(recortar(r,id))o.add(id)}}return [...o]}
const celdasCantera=celdasDe(cantera.suelos),celdasTapa=new Set(celdasDe(tapas))
// ---------- Piezas ----------
const lados=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length])),cota=(k,p)=>k.altura(...centro(p))+.18
// Vano en arco: de medio punto o, con `punta`, en ojiva baja como los del cementerio.
function vano(k,e,u,y,w,h,c,sale=.05,m='solid',punta=0){
 const N=k.n===2?6:2,r=w/2,H=punta||r,Q=(a,b)=>k.punto(desde(e,u+a,sale),y+b),f=t=>punta?[r-2*r*t,h-H+H*(1-abs(2*t-1))]:[r*cos(PI*t),h-r+r*sin(PI*t)],T=punta?2:N
 k.paño(e,u-r,u+r,y,h-H,c,m,sale);for(let i=0;i<T;i++)k.b.face(m,[Q(...f((i+1)/T)),Q(...f(i/T)),Q(0,h-H)].reverse(),c)
}
const cruz=(k,p,y,h,c,e)=>{k.rod(p,p,y,y+h,.07,c);const a=desde({...e,a:p},-h*.28),b=desde({...e,a:p},h*.28);k.rod(a,b,y+h*.68,y+h*.68,.06,c)}
const cuadro=(e,u,v,w,d)=>horario([desde(e,u-w/2,v-d/2),desde(e,u+w/2,v-d/2),desde(e,u+w/2,v+d/2),desde(e,u-w/2,v+d/2)])
const adorno={
 // Galerías de bóvedas del cementerio: columnas blancas y el vacío oscuro entre ellas, con el muro de nichos al fondo.
 *panteon(k,ed){
  if(!k.n)return
  const y=cota(k,ed.p);for(const f of lados(ed.p)){if(f.largo<6)continue;const N=round(f.largo/(k.n===2?3.2:9));k.paño(f,.4,f.largo-.4,y+.5,ed.h-1.7,'#6d6c66','solid',.04)
   if(k.n===2)for(let h=1.1;h<ed.h-1.4;h+=.85)k.paño(f,.4,f.largo-.4,y+h,.09,'#d9d6cc','solid',.06)
   for(let i=0;i<=N;i++){const u=.3+(f.largo-.6)*i/N;k.paño(f,u-.22,u+.22,y,ed.h-.3,'#efece3','solid',.16)}k.paño(f,0,f.largo,y+ed.h-1.1,.8,'#efece3','solid',.2);yield}
 },
 // Filas de nichos: tapas claras en cuadrícula, con flores en algunas.
 *nichos(k,ed){
  if(k.n<2)return
  const y=cota(k,ed.p),filas=ed.h>2.65?4:3,alto=(ed.h-.35)/filas;let t=0
  for(const f of lados(ed.p)){if(f.largo<4)continue;const N=max(1,round(f.largo/1.05)),w=f.largo/N
   k.paño(f,.1,f.largo-.1,y+.12,ed.h-.3,'#8c8a82','solid',.02)
   for(let i=0;i<N;i++)for(let j=0;j<filas;j++){const s=(i*7+j*3+round(f.a[0]))%9;k.paño(f,i*w+.09,(i+1)*w-.09,y+.18+j*alto,alto-.13,s<5?'#dcd9cf':s<7?'#c3bfb3':'#b3a48f','solid',.04);if(s===2||s===6)k.paño(f,(i+.5)*w-.13,(i+.5)*w+.13,y+.3+j*alto,.2,['#c0443c','#d9b23a','#b9557a','#e6e3da'][(i+j)%4],'solid',.09);if(++t%30===0)yield}}
 },
 *templo(k,ed){
  const y=cota(k,ed.p),n=k.n,L=lados(ed.p)
  if(ed.templo==='claret'){
   // Nave de ladrillo con celosía de concreto en el hastial, ventanas altas a los lados y la torre suelta de cuatro parales blancos.
   const o=centro(torres.claret),f=L.filter(q=>q.largo<34).reduce((a,q)=>largo(desde(q,q.largo/2),o)<largo(desde(a,a.largo/2),o)?q:a),m=f.largo/2
   k.paño(f,m-6.4,m+6.4,y+2.7,ed.h-3.2,'#b9b5a9','solid',.1);k.paño(f,m-1.7,m+1.7,y,2.6,'#5a3b28','solid',.12);yield
   if(n===2){for(let i=0;i<=8;i++)k.paño(f,m-6.4+i*1.6-.07,m-6.4+i*1.6+.07,y+2.7,ed.h-3.2,'#8f8b80','solid',.18);for(let h=1.2;h<ed.h-3.2;h+=1.2)k.paño(f,m-6.4,m+6.4,y+2.7+h,.1,'#8f8b80','solid',.16);yield}
   if(n)for(const e of L)if(e.largo>30){const N=round(e.largo/4.4);for(let i=0;i<N;i++){const u=(i+.5)*e.largo/N;k.paño(e,u-1.5,u+1.5,y+ed.h-3,1.9,'#56707c',n===2?'glass':'solid',.05);if(n===2)k.paño(e,u-1.95,u-1.7,y,ed.h,'#c9c4b6','solid',.14)}yield}
   const q=horario(torres.claret),T=25,c=centro(q)
   for(const p of q){const g=horario([[-.42,-.42],[.42,-.42],[.42,.42],[-.42,.42]].map(([a,b])=>[p[0]+(c[0]-p[0])*.12+a,p[1]+(c[1]-p[1])*.12+b]));k.prisma(g,y-1,T+1,'#e9e7df');yield}
   for(const [h,a,co] of [[0,3.2,'#d9d5ca'],[7,.4,BLANCO],[13,.4,BLANCO],[19.4,1.9,'#3f7fc0'],[T-.2,.5,BLANCO]]){k.prisma(horario(q.map(p=>entre(p,c,h===T-.2?-.06:.05))),y+h,a,co);yield}
   if(n)for(const e of lados(q))k.paño(e,e.largo*.38,e.largo*.62,y+3,16.4,'#c9c6bc','solid',-.4)
   cruz(k,c,y+T+.3,3,'#4a4a4c',f);yield
  }
  if(ed.templo==='judas'){
   // Torre lisa de ladrillo, delgada y alta, con el campanario calado; la nave baja sigue en abanico hacia la esquina.
   const q=horario(torres.judas),T=26,c=centro(q);k.prisma(q,y-1,T+1,LADRILLO,'#7a4030',LAD);yield
   if(n)for(const e of lados(q)){k.paño(e,e.largo*.3,e.largo*.7,y+T-4.6,3.4,'#2f2622','solid',.03);if(n===2)for(let h=3;h<T-6;h+=3)k.paño(e,0,e.largo,y+h,.08,'#8d4733','solid',.03)}
   cruz(k,c,y+T,2.6,'#e4e1d6',lados(q)[0]);yield
   for(const e of L){if(e.largo<9||!n)continue;const N=max(1,round(e.largo/3.4)),w=e.largo/N;for(let i=0;i<N;i++){const p=e===L.reduce((a,b)=>a.largo>b.largo?a:b)&&i===floor(N/2);k.paño(e,w*(i+.5)-(p?1.3:.32),w*(i+.5)+(p?1.3:.32),y+(p?0:1.6),p?3:ed.h-3,p?'#5a3b28':'#56707c',p||n<2?'solid':'glass',.05)}yield}
  }
  if(ed.templo==='ignacio'){
   if(!n)return
   for(const e of L){const N=max(1,round(e.largo/4.6)),w=e.largo/N,F=e.largo<22;for(let i=0;i<N;i++)vano(k,e,w*(i+.5),y+(F&&i===floor(N/2)?0:2.4),F&&i===floor(N/2)?2.6:1.5,F&&i===floor(N/2)?4:4.6,F&&i===floor(N/2)?'#5a3b28':'#56707c',.06);if(n===2)for(let i=0;i<=N;i++){const u=min(e.largo-.3,max(.3,w*i));k.paño(e,u-.28,u+.28,y,ed.h-.4,'#94492f',LAD,.2)}yield}
  }
 }
}
// Portada del cementerio: galería de arcos en punta de concreto sobre pilares de ladrillo, almenas y, en cada punta, un cuerpo con hastial.
function* galeria(k,a,q,puntas){
 let e=borde(a,q);const o=centro(sitios.find(s=>s.id==='cementerio').lindero);if(largo(desde(e,e.largo/2,3),o)<largo(desde(e,e.largo/2,-3),o))e=borde(q,a)
 const y=k.altura(...desde(e,e.largo/2))+.12,n=k.n,L=e.largo,A=3.5,caja=(u,v,d0,d1,h0,h,c,t=c,m=LAD)=>k.prisma(horario([desde(e,u,d0),desde(e,v,d0),desde(e,v,d1),desde(e,u,d1)]),y+h0,h,c,t,m)
 caja(0,L,-3.2,0,-1,A+1.6,PORTADA,'#94503a');yield
 for(const [i,[u,v]] of [[0,2.8],[L-2.8,L]].entries()){if(!puntas[e.a===a?i:1-i])continue
  caja(u,v,-3.4,.25,-1,A+2.1,PORTADA,'#8a4632');const m=(u+v)/2,P=(s,h,d)=>k.punto(desde(e,s,d),y+h);k.b.face(LAD,[P(v,A+1.1,.26),P(u,A+1.1,.26),P(m,A+2.6,.26)],PORTADA,[0,0,1.4,0,.7,.75]);if(n)vano(k,e,m,y,1.5,2.7,'#2f2622',.28);yield}
 if(!n)return
 // Donde dos tramos se juntan no hay cuerpo de remate: los arcos siguen hasta la esquina.
 const u0=puntas[e.a===a?0:1]?2.8:.5,u1=L-(puntas[e.a===a?1:0]?2.8:.5),N=max(2,round((u1-u0)/1.9)),w=(u1-u0)/N
 for(let i=0;i<N;i++){const u=u0+(i+.5)*w;vano(k,e,u,y+.75,w*.66,2.5,'#2a2320',.04,'solid',.75)
  if(n===2){const Q=(s,h)=>k.punto(desde(e,u+s,.09),y+h),g=w*.42;for(const [c,d] of [[[-g,2.35],[0,3.45]],[[0,3.45],[g,2.35]]])k.b.face('solid',[Q(d[0],d[1]),Q(c[0],c[1]),Q(c[0],c[1]+.24),Q(d[0],d[1]+.24)],'#d8cdb4');k.paño(e,u-w*.38,u+w*.38,y,.72,'#b9654a',LAD,.06);k.paño(e,u-.18,u+.18,y+A+.6,.34,PORTADA,LAD,.02)}
  if(i%4===3)yield}
}
function* murallas(k,l){
 const {n}=k;let c=0
 for(const [a,q] of l){const f=borde(a,q),y=min(k.altura(...a),k.altura(...q));if(f.largo<.2)continue
  k.prisma(horario([desde(f,0,-.14),desde(f,f.largo,-.14),desde(f,f.largo,.14),desde(f,0,.14)]),y-.8,3.4,'#dedbd1','#c4c0b4')
  if(n){k.prisma(cuadro(f,0,0,.5,.5),y-.8,3.8,'#c9c5b9');if(n===2)for(const s of [1,-1]){const g=s>0?f:borde(q,a);k.paño(g,0,g.largo,y,.5,'#a9a69c','solid',.15)}}
  if(++c%6===0)yield}
}
// Glorieta del Inglés: jardineras en espiral de ladrillo, setos y un mástil en la mitad.
function* espiral(k,s,[x,z]){
 const {b,n}=k,R=12.5,V=(t,r)=>[x+r*cos(t),z+r*sin(t)]
 for(const [g,c] of [[0,'#b9683f'],[PI*2/3,'#c98a45'],[PI*4/3,'#a9563a']])for(let i=0;i<(n===2?14:6);i++){const M=n===2?14:6,t=i/M*PI*1.15+g,u=(i+1)/M*PI*1.15+g,r=R*(1-.62*i/M),w=R*(1-.62*(i+1)/M),q=horario([V(t,r),V(u,w),V(u,w-1.1),V(t,r-1.1)]);k.prisma(q,k.altura(x,z)+.05,.55,c,'#5d7f45');if(i%5===4)yield}
 s.ground(Array.from({length:12},(_,i)=>V(-i*PI/6,3.4)),.215,'#5f86a8','solid',true);b.rod('solid','#8d9194',[x,0,z],[x,11,z],.13,.08,n===2?8:4);if(n)b.box('solid','#dcdad0',x,11.1,z,1.9,.3,.5,.4);yield
}
// Alcaldía Local: losa de concreto sobre cuatro machones de ladrillo que la atraviesan, y la reja negra a los lados.
const machones=[[.8,1,4.4],[3,-1,4.9],[5.6,1,5.6],[7.4,-1,4.6]]
function bordePortico(){
 const [p,q]=portico,c=centro(sitios.find(s=>s.id==='alcaldia').lindero),u=[q[0]-p[0],q[1]-p[1]],l=hypot(...u),a=[-u[1]/l,u[0]/l],e=borde([p[0]-a[0]*4,p[1]-a[1]*4],[p[0]+a[0]*4,p[1]+a[1]*4]);return largo(desde(e,4,2),c)<largo(desde(e,4,-2),c)?borde(e.q,e.a):e
}
function* porteria(k,[p]){
 const e=bordePortico(),y=k.altura(...p)+.15;k.prisma(cuadro(e,4,0,9.4,4),y+3,.45,'#a7a49a','#8f8c83');yield
 for(const [s,d,h] of machones){k.prisma(cuadro(e,s,d,.95,.95),y-1,h+1,'#b9623f','#a5543a',LAD);yield}
 if(k.n)k.paño(borde(desde(e,3.5,-.6),desde(e,6.9,-.6)),0,3.4,y,2.5,'#c9b98a','solid',0)
}
// ---------- Ganchos ----------
// Correcciones del catastro, [pisos, uso]: torres de vivienda que salían como oficina de vidrio y anexos con la altura de su torre.

// Avenida Carrera 50, con la ciclorruta sobre la calzada: la losa del barrio quedaba a su misma altura y se cruzaban en triángulos.
const prados=porCelda(separadores,centro),deCopa=porCelda(copas,q=>q)
const celdasCiclo=new Set(['-12_44','-12_45','-12_46','-12_47'])
const celdaHebreo=celdaDe(centro(sitios.find(s=>s.id==='hebreo').lindero))
const celdaIngles=celdaDe(glorietas[0]),celdaPortico=celdaDe(portico[0]),alas=portada.alas.flatMap(l=>l.slice(1).map((q,i)=>[l[i],q,[!i,i===l.length-2]])),celdaPuerta=celdaDe(medio(portada.puerta))
export const celdasUribe=[...new Set([...S.celdasColegios,...senderos.keys(),...muros.keys(),...juegosDe.keys(),...porterias.keys(),...terrazas.keys(),...caminos.keys(),...celdasCantera,...celdasTapa,...celdasCiclo,...Object.keys(pradosUribe),...prados.keys(),...deCopa.keys(),...Object.keys(catastro),celdaIngles,celdaPortico,celdaPuerta])].sort()
const mias=new Set(celdasUribe),clarosTodos=sitios.filter(s=>s.claro).map(s=>s.lindero),losas=porCelda(lapidas,q=>q),cajasTodas=sitios.map(({lindero:l})=>[l,min(...l.map(p=>p[0])),max(...l.map(p=>p[0])),min(...l.map(p=>p[1])),max(...l.map(p=>p[1]))])
export const prepararCelda=id=>S.prepararCelda(id)
const enCantera=(x,z)=>cantera.suelos.some(r=>dentro(r,x,z))
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.rafaelUribeZona)return
 const toca=cercaDe(id),claros=clarosTodos.filter(toca),deSitio=cercaDe(id,150),cajas=cajasTodas.filter(q=>deSitio(q[0])),tajo=cantera.suelos.filter(toca),enSitio=(x,z)=>cajas.some(([l,a,b,c,d])=>x>=a&&x<=b&&z>=c&&z<=d&&dentro(l,x,z))
 if(catastro[id])for(const p of d[1])if(p[0] in catastro[id])[p[1],p[2]]=catastro[id][p[0]]
 if(celdasCiclo.has(id)){const ciclos=d[2].filter(q=>q[0]===7).map(q=>q[1]);d[0].asfalto??=(x,z)=>ciclos.some(l=>l.some((q,i)=>i&&aSegmento(x,z,[l[i-1],q])<7))}
 // En los parques renovados las copas viejas del censo ya no están: quedan las que se ven en la aérea.
 d[3]=d[3].filter(([x,z])=>!claros.some(r=>dentro(r,x,z)))
 const previo=d[0].sinAnden;d.rafaelUribeZona=true;S.arboladoOnce(id,d)
 // El piso base se decide por el centro de cada cuadro: se entra 3 m en el lindero para que el pasto no salga en dientes al andén.
 d[0].sinAnden=(x,z)=>previo?.(x,z)&&!enSitio(x,z)||[[3,0],[-3,0],[0,3],[0,-3]].every(([u,v])=>enSitio(x+u,z+v))
 // Los senderos del mapa quedan sólo para el minimapa donde el sitio trae los suyos.
 for(const z of d[2])if(z[0]>=6&&z[0]<=8&&z[1].length&&z[1].every(q=>enSitio(...q)))z[2]='mapa'
 for(const q of prados.get(id)??[])d[2].push([1,q])
 for(const q of deCopa.get(id)??[])if(d[3].every(a=>hypot(a[0]-q[0],a[1]-q[1])>4))d[3].push([...q])
 // El prado de cada sitio llega liso hasta su lindero y los lotes que salían en concreto llevan su piso.
 for(const s of sitios){const q=recortar(s.lindero,id);if(q)d[2].unshift([1,q])}
 for(const [p,r] of pradosUribe[id]??[])d[2].push(p==='pasto'?[1,r]:[5,r,p])
 // Donde hay tajo, el pasto del mapa baja al piso base para que no asome entre la tierra.
 if(celdasCantera.includes(id)){const verdes=d[2].filter(z=>z[0]===1&&z[1].some(p=>enCantera(...p))||z[0]===1&&cantera.suelos.some(r=>r.some(p=>dentro(z[1],...p)))).map(z=>z[1]),b=d[0].sinAnden;d[2]=d[2].filter(z=>!verdes.includes(z[1]));d[0].sinAnden=(x,z)=>b(x,z)||verdes.some(r=>dentro(r,x,z))}
 // Cantera: la tierra clara va encima del pasto del mapa; ni árboles ni senderos sueltos en el tajo.
 for(const r of cantera.suelos){const q=recortar(r,id);if(q)d[2].push([5,q,'recebo'])}
 const paso=senderos.get(id)??[],vias=caminos.get(id)??[],pisos=sitios.flatMap(s=>[...s.pisos,...s.canchas].map(p=>p[1])).filter(toca),cuerpos=edificios.filter(e=>toca(e.p))
 d[3]=d[3].filter(([x,z])=>!tajo.some(r=>dentro(r,x,z))&&!paso.some(q=>aSegmento(x,z,q.p)<q.w/2+.6)&&!vias.some(q=>aSegmento(x,z,q)<2.6)&&!cuerpos.some(e=>dentro(e.p,x,z)||e.p.some((a,i)=>aSegmento(x,z,[a,e.p[(i+1)%e.p.length]])<1.2))&&!pisos.some(q=>dentro(q,x,z))&&!infantiles.some(q=>largo(q,[x,z])<7)&&!glorietas.some(q=>largo(q,[x,z])<14)&&!alas.some(q=>aSegmento(x,z,q)<4.5)&&![torres.claret,torres.judas].some(q=>largo(centro(q),[x,z])<4.5))
}
export function murosInstitucionales(id,rect){
 S.murosInstitucionales(id,rect)
 for(const [a,b] of muros.get(id)??[])rect(...medio([a,b]),largo(a,b)+.1,.4,atan2(b[1]-a[1],b[0]-a[0]))
 for(const [a,b] of alas)if(celdaDe(medio([a,b]))===id){let e=borde(a,b);const o=centro(sitios.find(s=>s.id==='cementerio').lindero);if(largo(desde(e,e.largo/2,3),o)<largo(desde(e,e.largo/2,-3),o))e=borde(b,a);rect(...desde(e,e.largo/2,-1.6),e.largo,3.5,atan2(e.uz,e.ux))}
 for(const q of [torres.claret,torres.judas])if(celdaDe(centro(q))===id){const e=borde(q[0],q[1]);rect(...centro(q),e.largo+.3,largo(q[1],q[2])+.3,atan2(e.uz,e.ux))}
 if(id===celdaIngles){const [x,z]=glorietas[0],V=(t,r)=>[x+r*cos(t),z+r*sin(t)];for(const g of [0,PI*2/3,PI*4/3])for(let i=0;i<14;i+=2){const p=V(i/14*PI*1.15+g,12.5*(1-.62*i/14)-.55),q=V((i+2)/14*PI*1.15+g,12.5*(1-.62*(i+2)/14)-.55);rect(...medio([p,q]),largo(p,q),1,atan2(q[1]-p[1],q[0]-p[0]))}rect(x,z,.4,.4,0)}
 if(id===celdaHebreo)for(const r of [sitios.find(s=>s.id==='hebreo').lindero])for(const [i,a] of r.entries()){const b=r[(i+1)%r.length];if(largo(a,b)>.3)rect(...medio([a,b]),largo(a,b),.3,atan2(b[1]-a[1],b[0]-a[0]))}
 if(id===celdaPortico){const e=bordePortico();for(const [s,d] of machones)rect(...desde(e,s,d),.95,.95,atan2(e.uz,e.ux))}
 for(const [x,z] of juegosDe.get(id)??[]){rect(x-2.9,z,1.8,1.8,0);rect(x+3,z,3,1.9,0);rect(x-3,z+4.4,1.8,.6,0);rect(x+2.6,z+4.4,1.8,.6,0)}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 yield* dibujarConjunto(S,b,t,n,d,altura,T,mats)
 const s=tools(b,altura,T,n),k={...herramientas(b,altura,T),box:s.box,n,T,mats,s}
 for(const ed of edificios)if(celdaDe(centro(ed.p))===id)for(const c in adorno)if(ed[c])yield* adorno[c](k,ed)
 for(const q of alas)if(celdaDe(medio(q))===id)yield* galeria(k,...q)
 if(muros.has(id))yield* murallas(k,muros.get(id))
 if(id===celdaHebreo){const r=sitios.find(s=>s.id==='hebreo').lindero;yield* murallas(k,partir([...r,r[0]],6))}
 {let i=0;for(const [x,z] of n?losas.get(id)??[]:[]){const f=(x*7+z*3)%1,h=.28+.25*abs(f);b.box('solid',['#d9d6cc','#c3bfb4','#e6e4dc','#a9a69c'][abs(round(x*3+z))%4],x,.12+h/2,z,1.05,h,1.9,rumboLapidas);if(n===2&&abs(round(x+z*5))%3===0)b.box('solid','#cfccc2',x+.8*sin(rumboLapidas),.12+h+.35,z-.8*cos(rumboLapidas),.8,.7,.14,rumboLapidas);if(++i%60===0)yield}}
 if(id===celdaIngles)yield* espiral(k,s,glorietas[0])
 if(id===celdaPortico)yield* porteria(k,portico)
 let i=0
 for(const q of senderos.get(id)??[]){
  if(!n&&q.w<3)continue
  s.strip(...q.p,q.w,.194+q.i%2*.003,q.c,'paving',n===2)
  if(n===2)s.ground(Array.from({length:8},(_,g)=>[q.p[0][0]+q.w/2*cos(g*PI/4),q.p[0][1]+q.w/2*sin(g*PI/4)]),.192,q.c,'paving',true)
  if(++i%8===0)yield
 }
 for(const [a,q] of caminos.get(id)??[]){if(n)s.strip(a,q,4,.2,'#d8c49c','old',n===2);if(++i%8===0)yield}
 // Escalones de la cantera: un corte de tierra más oscura a lo largo de cada terraza.
 if(n)for(const [a,q] of terrazas.get(id)??[]){const e=borde(a,q),y=[k.altura(...a),k.altura(...q)],H=n===2?.55:.45,Q=(p,v,h,j)=>k.punto(desde({...e,a:p},0,v),y[j]+h);for(const g of [1,-1]){const c=[Q(q,g*2.6,-.12,1),Q(a,g*2.6,-.2,0),Q(a,0,H,0),Q(q,0,H,1)];b.face('solid',g>0?c:c.reverse(),g>0?'#cdb68c':'#e3d2ab')}if(++i%8===0)yield}
 // Arcos de la cancha de pasto de Quiroga y rejilla sobre la tapa del tanque.
 for(const [x,z] of n?porterias.get(id)??[]:[])for(const [a,c,h0,h1] of [[-3.6,-3.6,0,2.4],[3.6,3.6,0,2.4],[-3.6,3.6,2.4,2.4]])b.rod('solid','#e8e6df',[x+a*.92,h0,z-a*.39],[x+c*.92,h1,z-c*.39],.06,.06,5)
 if(n===2)for(const [x,z] of juegosDe.get(id)??[]){juegos(b,x,z,0,T);yield}
}
