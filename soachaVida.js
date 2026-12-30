// Piezas comunes de la vida de Soacha: iglesias (soachaVidaIglesias.js), comercio, industria y estaciones de servicio de la Autopista y
// las avenidas (soachaVidaAvenidas.js) y conjuntos residenciales (soachaVidaConjuntos.js).
//   vida({nombre,sitios})      arma los exportes que pide sedes.js. Un sitio es {id, p, pisos, mas, quita, limpia, muros, dibuja}:
//     p, pisos     huella que choca y pisos; mas: otras huellas del mismo sitio, [[id, pisos, huella], …]
//     quita        contornos cuyos predios viejos se retiran (por defecto, las huellas); limpia: patios sin árboles
//     concreto     contorno donde se quita el piso de tierra y queda el concreto
//     muros        columnas, surtidores y muretes que chocan: [x, z, ancho, largo, giro]
//   cuad, dosAguas, boveda, torre, cruz, ventanaArco   volúmenes que no trae hitosSoacha.js
//   bloque(k,predio,estilo,vecinos)   edificio de apartamentos en trama: una lámina de vidrio por paño, una franja por piso y machones
import {borde,desde,herramientas,horario,centro,entre,area} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import {cara,lados,celdaDe,dentro,dibujarLote} from './almacenesMarcas.js'
import {LAD,caja,losa,nivel} from './hitosSoacha.js'
const {min,max,abs,round,hypot,sin,cos,floor,PI}=Math
export const azar=(x,z,k=0)=>{const h=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return h-floor(h)}
const cerca=(x,z,r,m)=>r.some((a,i)=>{const b=r[(i+1)%r.length],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)<m})
const celdasDe=p=>{const x=p.map(q=>q[0]),z=p.map(q=>q[1]),[a,b]=celdaDe([min(...x),min(...z)]).split('_').map(Number),[c,d]=celdaDe([max(...x),max(...z)]).split('_').map(Number),l=[];for(let i=a;i<=c;i++)for(let j=b;j<=d;j++)l.push(i+'_'+j);return l}
export async function traerRelieve(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
export function vida({nombre,sitios}){
 const de=new Map(),solidos=new Map()
 for(const s of sitios){
  s.huellas=[...s.p?[[s.id,s.pisos??1,s.p]]:[],...s.mas??[]];s.quita??=s.huellas.map(h=>h[2]);s.limpia??=[]
  s.celda=celdaDe(s.en??centro(s.p));de.set(s.celda,[...de.get(s.celda)??[],s])
  for(const [i,n,p] of s.huellas){const c=celdaDe(centro(p));solidos.set(c,[...solidos.get(c)??[],[i,n,horario(p)]])}
 }
 const ids=new Set(sitios.flatMap(s=>s.huellas.map(h=>h[0])))
 const celdas=[...new Set([...de.keys(),...solidos.keys(),...sitios.flatMap(s=>[...s.quita,...s.limpia].flatMap(celdasDe)),...sitios.flatMap(s=>(s.muros??[]).map(celdaDe))])]
 return {
  celdas,prepararCelda:traerRelieve,sustituye:id=>ids.has(id),
  arboladoOnce(id,d){
   if(!celdas.includes(id)||d[2].some(z=>z[3]===nombre))return
   const fuera=sitios.flatMap(s=>s.quita),libre=sitios.flatMap(s=>s.limpia)
   d[1]=d[1].filter(p=>{const c=centro(p[3]);return !fuera.some(r=>dentro(r,...c))})
   for(const [i,n,p] of solidos.get(id)??[])d[1].push([i,n,6,p.map(q=>[...q]),[]])
   d[3]=d[3].filter(([x,z])=>!libre.some(r=>dentro(r,x,z))&&!sitios.some(s=>s.huellas.some(([,,p])=>dentro(p,x,z)||cerca(x,z,p,1.6))))
   const previo=d[0].sinAnden
   d[0].sinAnden=(x,z)=>previo?.(x,z)||libre.some(p=>dentro(p,x-5,z-5)&&dentro(p,x+5,z-5)&&dentro(p,x+5,z+5)&&dentro(p,x-5,z+5))
   // Patio de la estación: sin la tierra apisonada del mapa queda el concreto de la base, como en las demás.
   d[2]=d[2].filter(z=>!(z[2]==='recebo'&&sitios.some(s=>s.concreto&&dentro(s.concreto,...centro(z[1])))))
   d[2].push([5,[],'mapa',nombre])
  },
  murosInstitucionales(id,rect){for(const s of sitios)for(const o of s.muros??[])if(celdaDe(o)===id)rect(...o)},
  *dibujar(b,t,n,_d,altura,T,mats){
   const l=de.get(t.id);if(!l)return
   const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
   for(const q of l){
    if(q.patio){if(n<2)for(const p of q.patio.pisos)losa(k,p,q.patio.tono,'road');yield* dibujarLote(k,s,n===2?q.patio:{...q.patio,pisos:[],postes:[]},t.id,mats)}
    yield* q.dibuja(k,s);yield
   }
  }
 }
}

// ---------- Volúmenes ----------
/** Cara suelta de tres o cuatro puntos [x,z,y], vuelta hacia el lado contrario de `adentro` ([x,z,y]). */
export function cuad(k,p,c,adentro,m='solid'){
 const [a,b,d]=p,u=[b[0]-a[0],b[2]-a[2],b[1]-a[1]],v=[d[0]-a[0],d[2]-a[2],d[1]-a[1]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]
 if(n[0]*(a[0]-adentro[0])+n[1]*(a[2]-adentro[2])+n[2]*(a[1]-adentro[1])<0)p=[...p].reverse()
 const o=p[0],e=p.reduce((s,q)=>hypot(q[0]-o[0],q[1]-o[1])>hypot(s[0]-o[0],s[1]-o[1])?q:s,p[1]),l=hypot(e[0]-o[0],e[1]-o[1])||1
 k.b.face(m,p.map(([x,z,y])=>k.punto([x,z],y)),c,p.flatMap(([x,z,y])=>[((x-o[0])*(e[0]-o[0])+(z-o[1])*(e[1]-o[1]))/l*.5,(y-o[2])*.5]))
}
/** Cubierta a dos aguas sobre [a,b,c,d], con el caballete a lo largo de a→b. muro: color de los hastiales. */
export function dosAguas(k,[a,b,c,d],y,sube,techo,{muro,mat='solid',alero=0}={}){
 const L=hypot(b[0]-a[0],b[1]-a[1])||1,W=hypot(d[0]-a[0],d[1]-a[1])||1,u=[(b[0]-a[0])/L,(b[1]-a[1])/L],v=[(d[0]-a[0])/W,(d[1]-a[1])/W],m=[(a[0]+c[0])/2,(a[1]+c[1])/2,y-9]
 const P=(q,s,t,h)=>[q[0]+u[0]*s+v[0]*t,q[1]+u[1]*s+v[1]*t,h],r=entre(a,d,.5),t=entre(b,c,.5),e=alero,baja=sube*2*e/W
 cuad(k,[P(a,-e,-e,y-baja),P(b,e,-e,y-baja),P(t,e,0,y+sube),P(r,-e,0,y+sube)],techo,m);cuad(k,[P(d,-e,e,y-baja),P(c,e,e,y-baja),P(t,e,0,y+sube),P(r,-e,0,y+sube)],techo,m)
 if(muro)for(const [p,q,s] of [[a,d,r],[b,c,t]])cuad(k,[[...p,y],[...q,y],[...s,y+sube]],muro,m,mat)
}
/** Cubierta de cañón sobre [a,b,c,d], con el eje a lo largo de a→b. */
export function boveda(k,[a,b,c,d],y,flecha,techo,muro,pasos=k.n===2?10:k.n?6:4){
 const h=t=>y+flecha*sin(PI*t),m=[(a[0]+c[0])/2,(a[1]+c[1])/2,y-9]
 for(let i=0;i<pasos;i++){
  const s=i/pasos,t=(i+1)/pasos,p=entre(a,d,s),q=entre(a,d,t),r=entre(b,c,t),o=entre(b,c,s)
  cuad(k,[[...p,h(s)],[...o,h(s)],[...r,h(t)],[...q,h(t)]],techo,m)
  if(muro)for(const [g,j] of [[p,q],[o,r]])cuad(k,[[...g,y-.01],[...j,y-.01],[...j,h(t)],[...g,h(s)]].filter((w,x)=>x<2||w[2]>y+.01),muro,m)
 }
}
/** Rectángulo de lado w×l centrado en c y girado con el borde e: [adelante izquierda, …]. */
export const cuadro=(c,e,w,l=w)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[c[0]+e.ux*i*w/2+e.uz*j*l/2,c[1]+e.uz*i*w/2-e.ux*j*l/2])
/** Techo en punta sobre un cuadro. */
export function punta(k,p,y,h,c,alero=.25){
 const m=centro(p),q=p.map(a=>entre(m,a,1+alero/max(.1,hypot(a[0]-m[0],a[1]-m[1]))))
 for(let i=0;i<q.length;i++)cuad(k,[[...q[i],y],[...q[(i+1)%q.length],y],[...m,y+h]],c,[...m,y-9])
 if(k.n===2&&alero)k.piso(horario(q),'#8d7f70',()=>y,'solid',true)
}
export function cruz(k,p,y,h,c,e){
 k.rod(p,p,y,y+h,h*.035,c);const g=h*.24;k.rod([p[0]-e.ux*g,p[1]-e.uz*g],[p[0]+e.ux*g,p[1]+e.uz*g],y+h*.68,y+h*.68,h*.035,c)
}
/** Ventana con arco de medio punto centrada en u sobre una cara(): vano oscuro, marco y dos parales. */
export function ventanaArco(k,f,u,h,w,alto,{marco='#e9e5da',vidrio='#39454c',z=.1,g=.14,cruces=true}={}){
 if(!k.n){f.paño(u-w/2,u+w/2,h,h+alto,vidrio,z);return}
 const r=w/2,n=k.n===2?8:4,medio=(q,R,c,s)=>[c,Array.from({length:4},(_,i)=>{const t=PI*(q+i/3*2)/n;return [R*cos(t),alto-r+R*sin(t)]}),s]
 const pieza=(R,c,s)=>{const o=[[c,[[-R,-(R-r)],[R,-(R-r)],[R,alto-r],[-R,alto-r]],s]];for(let q=0;q<n/2;q++){const a=PI*q/n,b=PI*(q+1)/n,y=alto-r;o.push([c,[[-R*cos(a),y+R*sin(a)],[R*cos(a),y+R*sin(a)],[R*cos(b),y+R*sin(b)],[-R*cos(b),y+R*sin(b)]].filter((v,i,l)=>!i||hypot(v[0]-l[i-1][0],v[1]-l[i-1][1])>.01),s])}return o}
 f.logo(u,h,1,()=>[...g&&k.n===2?pieza(r+g,marco,0):[],...pieza(r,vidrio,1)],z)
 if(k.n===2&&cruces){f.paño(u-.04,u+.04,h,h+alto-.05,marco,z+.06);f.paño(u-r,u+r,h+alto-r-.04,h+alto-r+.04,marco,z+.06)}
}

// ---------- Apartamentos en trama ----------
/** Balcón entre u y v del borde e, a la cota h: losa o antepecho macizo de `alto` y, si hay reja, pasamanos y barrotes planos. */
function balcon(k,e,u,v,f,h,alto,color,reja,barras=0){
 const P=(s,z,y)=>[...desde(e,s,z),y],c=[...desde(e,(u+v)/2,f/2),h],R=(a,b,c0,d,col)=>cuad(k,[P(a[0],a[1],c0),P(b[0],b[1],c0),P(b[0],b[1],d),P(a[0],a[1],d)],col,c)
 const A=[u,.05],B=[u,f],C=[v,f],D=[v,.05];for(const [a,b] of [[A,B],[B,C],[C,D]])R(a,b,h-.12,h+alto,color);if(reja)R(B,C,h+.88,h+.97,reja)
 cuad(k,[A,B,C,D].map(q=>P(...q,h-.12)),color,[...c.slice(0,2),h+2]);cuad(k,[A,B,C,D].map(q=>P(...q,h+alto)),color,[...c.slice(0,2),h-2])
 for(let i=1;i<barras;i++){const s=u+(v-u)*i/barras;R([s-.02,f],[s+.02,f],h+alto,h+.9,reja)}
}
/** Rectángulo que envuelve el anillo, con su lado a→b a lo largo de la dirección u. */
export function envolvente(r,u){
 const v=[-u[1],u[0]],s=r.map(p=>p[0]*u[0]+p[1]*u[1]),t=r.map(p=>p[0]*v[0]+p[1]*v[1]),P=(a,b)=>[u[0]*a+v[0]*b,u[1]*a+v[1]*b],[a,b,c,d]=[min(...s),max(...s),min(...t),max(...t)]
 return [P(a,c),P(b,c),P(b,d),P(a,d)]
}
const limpiar=r=>{const o=r.filter((p,i)=>hypot(p[0]-r[(i+1)%r.length][0],p[1]-r[(i+1)%r.length][1])>.35);return horario(o.length>2?o:r)}
/** Dirección de la barra: hacia la unidad pegada o, si está sola, la de su lado más largo. */
function eje(r,vecinos){
 const c=centro(r);let m=1e9,q=null
 for(const v of vecinos){const o=centro(v);const h=hypot(o[0]-c[0],o[1]-c[1]);if(h>1&&h<30&&r.some(p=>cerca(...p,v,1.6))&&h<m){m=h;q=o}}
 const l=lados(r).reduce((a,b)=>b.largo>a.largo?b:a);if(!q)return [l.ux,l.uz]
 // Se ajusta al lado del edificio que mejor la sigue.
 const e=lados(r).filter(s=>s.largo>1.2).reduce((a,s)=>{const p=abs((s.ux*(q[0]-c[0])+s.uz*(q[1]-c[1]))/m);return p*min(4,s.largo)**.2>a[0]?[p*min(4,s.largo)**.2,s]:a},[0,l])[1];return [e.ux,e.uz]
}
/** Paño en trama entre u0 y u1 del borde e: vidrio, machones, franjas, parales y cortinas. */
function trama(k,e,u0,u1,y,pisos,o,muro,mat){
 const L=u1-u0,H=o.alto*pisos,n=max(1,round(L/o.vano)),m=L/n,w=min(o.ancho,m-.55),g=(m-w)/2,[ante,luz]=o.hueco
 if(w<.5){k.paño(e,u0,u1,y,H,muro,mat);return}
 k.paño(e,u0,u1,y,H,o.vidrio??'#4b5a63',k.n?'glass':'solid')
 for(let i=0;i<=n;i++)k.paño(e,max(u0,u0+i*m-g),min(u1,u0+i*m+g),y,H,muro,mat,.1)
 const f=[[0,ante]];for(let i=1;i<pisos;i++)f.push([(i-1)*o.alto+ante+luz,i*o.alto+ante]);f.push([(pisos-1)*o.alto+ante+luz,H])
 for(const [a,b] of f)k.paño(e,u0,u1,y+a,b-a,muro,mat,.115)
 if(k.n<2)return
 for(let i=0;i<n;i++){
  const c=u0+(i+.5)*m;k.paño(e,c-.035,c+.035,y+ante,H-ante,o.marco,'solid',.05)
  for(let q=0;q<pisos;q++){const s=azar(e.a[0]+i*3.1,e.a[1]+q*1.7,5);if(s<.24)k.paño(e,c-w/2+(s<.1?w/2:0),c+w/2-(s>.17?w/2:0),y+q*o.alto+ante,luz,['#d8d2c4','#c3c7c6','#a79a8c','#e6e3da'][floor(s*97)%4],'solid',.035)}
 }
 if(o.franja)for(let q=1;q<pisos;q++)k.paño(e,u0,u1,y+q*o.alto-.12,.16,o.franja,'solid',.13)
 if(o.dintel)for(let q=0;q<pisos;q++)for(let i=0;i<n;i++){const c=u0+(i+.5)*m;k.paño(e,c-w/2-.1,c+w/2+.1,y+q*o.alto+ante+luz,.16,o.dintel,'solid',.13)}
 if(o.antepecho&&n>1)k.paño(e,u0+g,u0+g+w,y+.2,H-.6,o.antepecho,'solid',.045)
}
/** Faja central de otro color con puerta de balcón en cada piso. */
function faja(k,e,y,pisos,o,m=e.largo/2){
 const {w,color,balcon:balconC,reja,alto=w<3?.85:.08}=o.faja,u=m-w/2,v=m+w/2,H=o.alto*pisos;k.paño(e,u,v,y,H,color,'solid',.14);if(!k.n)return
 k.paño(e,m-.9,m+.9,y+.1,H-.4,'#3d474d',k.n===2?'glass':'solid',.17)
 for(let q=0;q<pisos;q++){
  k.paño(e,m-.9,m+.9,y+q*o.alto+2.1,.55,color,'solid',.19);if(!q||k.n<2)continue
  balcon(k,e,u+.2,v-.2,.95,y+q*o.alto,alto,balconC,alto>.6?null:reja,w<3?0:8)
 }
}
/** Un edificio. o: {alto, vano, ancho, hueco:[antepecho,luz], muro, mat, hundido, testero, matTestero, marco, franja, techo, sube, base, faja} */
const sombra=(h,q)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*q).toString(16).padStart(2,'0')).join('')
/** Muro de cabecera: la losa marcada en cada piso, el bajante y, según el conjunto, dos ventanas chicas por piso (ojos). */
function testero(k,e,y,pisos,o,muro){
 for(let q=1;q<pisos;q++)k.paño(e,0,e.largo,y+q*o.alto-.09,.13,o.losa??sombra(muro,.8),'solid',.035)
 if(e.largo<5)return
 if(o.ojos)for(let q=0;q<pisos;q++)for(const u of [.36,.54])k.paño(e,e.largo*u,e.largo*u+.65,y+q*o.alto+1.35,.7,'#454f56','solid',.05)
 // Bajante de aguas lluvias.
 k.paño(e,e.largo-.55,e.largo-.43,y,pisos*o.alto,'#c9c6bd','solid',.09)
}
/** Dos barras paralelas de cinco pisos unidas por el punto fijo, con techo de teja a dos aguas: Altos del Pinar, del Nogal, de Santa Fe y del Trébol. */
export function* pareja(k,{p,c}){
 const [a,b,d,e]=p,o=centro(p),y=nivel(k,o),H=12.6,pie=min(y,...p.map(q=>k.altura(...q)))-.4,teja='#9c4a40',lad='#a07a63',barro='#4b5a63',f=.39
 for(const [q,afuera] of [[[a,b,entre(b,d,f),entre(a,e,f)],0],[[entre(a,e,1-f),entre(b,d,1-f),d,e],2]]){
  caja(k,q,pie,y+H-pie,c,teja);dosAguas(k,q,y+H,1.7,teja,{muro:c,alero:k.n===2?.25:0});if(!k.n){yield;continue}
  const m=cara(k,q[afuera],q[afuera+1],centro(q),y),W=m.W,N=max(1,round(W/14.4)),w=W/N
  for(let i=0;i<N;i++){
   const X=i*w,col=[[.9,2.7,1],[3.7,4.5,0],[w-4.5,w-3.7,0],[w-2.7,w-.9,1]]
   for(const [u,v,g] of col){m.paño(X+u,X+v,.1,H-.5,lad,.05,k.n===2?LAD:'solid');for(let s=0;s<5;s++)if(k.n===2)m.vidrio(X+u+.08,X+v-.08,s*2.5+(g?.95:1.5),s*2.5+2.2,.08,barro);if(k.n<2)m.vidrio(X+u+.08,X+v-.08,.9,H-.6,.08,barro)}
   if(k.n<2){m.vidrio(X+5.2,X+w-5.2,.2,H-.6,.06,barro);continue}
   for(let s=0;s<5;s++){m.vidrio(X+5.2,X+w-5.2,s*2.5+.15,s*2.5+2.2,.06,barro);m.paño(X+w/2-.06,X+w/2+.06,s*2.5+.15,s*2.5+2.2,'#e4e4df',.09)
    // Balcón de reja curva: tres tramos con pasamanos y barrotes.
    if(s){const h=y+s*2.5,P=[[5,.1],[5.7,.85],[w-5.7,.85],[w-5,.1]].map(([u,z])=>m.en(X+u,z)),t=centro(P);for(let j=0;j<3;j++){const A=P[j],B=P[j+1],R=(g,G,cc)=>cuad(k,[[...A,h+g],[...B,h+g],[...B,h+G],[...A,h+G]],cc,[...t,h]);R(-.12,.06,'#8d8a82');for(const g of [.3,.55,.8,1])R(g,g+.045,'#1f2123')}cuad(k,P.map(q=>[...q,h-.12]),'#77746d',[...t,h+2])}}
  }
  for(let s=1;s<5;s++)for(const j of [1,3]){const t=cara(k,q[j],q[(j+1)%4],centro(q),y);t.paño(0,t.W,s*2.5-.08,s*2.5+.05,sombra(c,.85),.03)}
  yield
  // Cara al patio: ventanas sencillas.
  const n=cara(k,q[2-afuera],q[(3-afuera)%4],centro(q),y);if(k.n===2)for(let u=1.6;u<n.W-1.8;u+=3.2)for(let s=0;s<5;s++)n.vidrio(u,u+1.3,s*2.5+1,s*2.5+2.1,.05,barro);yield
 }
 // Punto fijo blanco en cada par de módulos.
 const L=hypot(b[0]-a[0],b[1]-a[1]),N=max(1,round(L/14.4));for(let i=0;i<N;i++){const s=(i+.32)/N,t=(i+.68)/N,A=entre(a,b,s),B=entre(a,b,t),C=entre(e,d,t),D=entre(e,d,s);caja(k,[entre(A,D,.36),entre(B,C,.36),entre(B,C,.64),entre(A,D,.64)],pie,y+H+.6-pie,'#d9d7cf','#b9b6ae')}
 yield
}
export function* bloque(k,[,pisos,,anillo],o,vecinos=[]){
 const r=limpiar(anillo),c=centro(r),y=k.altura(...c)+.18,H=o.alto*pisos,u=eje(r,vecinos),q=envolvente(r,u),pie=min(y,...r.map(p=>k.altura(...p)))-.4
 if(k.n<2){
  const f=lados(horario(q))
  for(const e of f){
   const larga=abs(e.ux*u[0]+e.uz*u[1])>.7
   if(!larga||!k.n){k.paño(e,0,e.largo,pie,y+H-pie,larga?o.lejos??o.muro:o.testero??o.muro,'solid');if(larga&&e.largo>9)for(const i of [.3,.65])k.paño(e,.6,e.largo-.6,y+H*i-.6,1.2,'#59646a','solid',.06);continue}
   trama(k,e,0,e.largo,y,pisos,{...o,vano:max(3.4,o.vano)},o.muro,o.mat??'solid');k.paño(e,0,e.largo,pie,y-pie+.1,o.base??o.muro,'solid',.12)
   if(o.faja&&e.largo>9)faja(k,e,y,pisos,o)
   if(o.hundido){const m=max(1,round(e.largo/9));for(let i=0;i<m;i++)k.paño(e,(i+.5)*e.largo/m-.6,(i+.5)*e.largo/m+.6,y,H,o.hundido,'solid',.13)}
  }
 }else{
  const v=[-u[1],u[0]],s=r.map(p=>p[0]*u[0]+p[1]*u[1]),t=r.map(p=>p[0]*v[0]+p[1]*v[1]),[s0,s1,t0,t1]=[min(...s),max(...s),min(...t),max(...t)]
  for(const e of lados(r)){
   const m=desde(e,e.largo/2,.7);if(vecinos.some(w=>dentro(w,...m)))continue
   const n=[e.uz,-e.ux],a=n[0]*u[0]+n[1]*u[1],b=n[0]*v[0]+n[1]*v[1],h=desde(e,e.largo/2),S=h[0]*u[0]+h[1]*u[1],Q=h[0]*v[0]+h[1]*v[1]
   const extremo=abs(a)>.7&&(a>0?s1-S:S-s0)<1.6,hondo=abs(b)>.7&&(b>0?t1-Q:Q-t0)>.45&&e.largo<(o.hondoMax??99),muro=(hondo||!extremo&&abs(b)<.3&&e.largo<3)&&o.hundido?o.hundido:extremo&&o.testero?o.testero:o.muro,mat=(hondo||!extremo&&abs(b)<.3&&e.largo<3)&&o.hundido?'solid':extremo&&o.testero?o.matTestero??'solid':o.mat??'solid'
   k.paño(e,0,e.largo,pie,y-pie+.05,o.base??muro,'solid',.02)
   if(abs(b)>.7&&e.largo>1.7){
    if(o.faja&&!hondo&&e.largo>(o.faja.desde??9)){
     // Al centro del paño o, si va `junto` a la entrante, en la punta que mira al eje del edificio.
     const w=o.faja.w/2,m=!o.faja.junto?e.largo/2:abs(e.a[0]*u[0]+e.a[1]*u[1]-(s0+s1)/2)<abs(e.q[0]*u[0]+e.q[1]*u[1]-(s0+s1)/2)?w:e.largo-w
     for(const [a,b] of [[0,m-w],[m+w,e.largo]])if(b-a>.3)trama(k,e,a,b,y,pisos,o,muro,mat);faja(k,e,y,pisos,o,m)
    }else trama(k,e,0,e.largo,y,pisos,o,muro,mat)
   }else{k.paño(e,0,e.largo,y,H,muro,mat);if(extremo&&e.largo>3)testero(k,e,y,pisos,o,muro);
    // Entrante de la cabecera: una ventana por piso (columna: [ancho, alto]).
    if(o.columna&&abs(a)>.7&&(a>0?s1-S:S-s0)>.45&&e.largo>1.7){const w=min(o.columna[0],e.largo-.6),c=e.largo/2;for(let q=0;q<pisos;q++){k.paño(e,c-w/2,c+w/2,y+q*o.alto+.9,o.columna[1],'#4b5a63','glass',.07)}}if(o.franjas&&extremo&&e.largo>5)for(const s of [.18,.62])k.paño(e,e.largo*s,e.largo*(s+.2),y+2.4,H-2.4,o.franjas,'solid',.05)}
   yield
  }
 }
 // Con la planta muy recortada no cabe un techo a dos aguas: queda plano.
 if(o.sube&&(k.n<2||abs(area(r)/area(q))>.84)){
  // Remate a dos aguas, metido un poco detrás del borde para que no vuele sobre los entrantes.
  const d=q,L=hypot(d[1][0]-d[0][0],d[1][1]-d[0][1]),W=hypot(d[3][0]-d[0][0],d[3][1]-d[0][1]),g=k.n===2?.7:0
  const p=d.map((a,i)=>{const s=i===0||i===3?g*2.7:-g*2.7,t=i<2?g:-g;return [a[0]+(d[1][0]-d[0][0])/L*s+(d[3][0]-d[0][0])/W*t,a[1]+(d[1][1]-d[0][1])/L*s+(d[3][1]-d[0][1])/W*t]})
  if(k.n===2)k.piso(r,'#a39d92',()=>y+H);dosAguas(k,p,y+H,o.sube,o.techo,{muro:o.testero??o.muro,mat:k.n===2&&!o.testero?o.mat??'solid':'solid'})
 }
 else{
  k.piso(k.n===2?r:horario(q),o.techo,()=>y+H)
  if(k.n===2){for(const e of lados(r))if(e.largo>.8){k.paño(e,0,e.largo,y+H,.5,o.muro,'solid');const a=desde(e,0,-.01),b=desde(e,e.largo,-.01);k.b.face('solid',[k.punto(a,y+H),k.punto(b,y+H),k.punto(b,y+H+.5),k.punto(a,y+H+.5)],'#a9a59c')}
   if(o.cuarto){const e=borde(q[0],q[1]);caja(k,cuadro(c,e,5.5,4),y+H,2.6,o.cuarto,'#b7b3aa')}}
 }
 yield
}
export {borde,desde,horario,centro,entre,area,lados,celdaDe,dentro,LAD,caja}
