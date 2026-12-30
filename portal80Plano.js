// Planta del Portal de la 80: plazoleta, rotonda de taquillas, galería y paso entre las dos plataformas. Sólo números, sin mallas:
// la usan el piso de la estación (pisoTM.js), el choque, la gente y el dibujo (portal80Acceso.js).
// La planta de plataformas, rotonda y galería sale del esquema de TransMilenio S.A. y de © colaboradores de OpenStreetMap (ODbL).
// De verdad la galería baja a un túnel que pasa bajo las calzadas de buses. El juego no tiene túneles peatonales
// (source/transmilenio/README.md), así que aquí el mismo recorrido va a ras, con cebras, y las escaleras de cada plataforma suben
// desde ese paso en vez de subir desde el túnel. Quedan donde quedan las de verdad: en el codo de cada plataforma.
const {hypot,atan2}=Math
export const ESTACION=4000
const f=v=>+v.toFixed(3)
/** Marco local: origen, dirección a lo largo (s) y a la derecha de quien avanza (w). */
export function marco(o,hacia){
 const l=hypot(hacia[0]-o[0],hacia[1]-o[1]),u=[(hacia[0]-o[0])/l,(hacia[1]-o[1])/l],n=[-u[1],u[0]]
 return {o,u,n,largo:l,giro:atan2(u[1],u[0]),P:(s,w=0)=>[f(o[0]+u[0]*s+n[0]*w),f(o[1]+u[1]*s+n[1]*w)],de:([x,z])=>[(x-o[0])*u[0]+(z-o[1])*u[1],(x-o[0])*n[0]+(z-o[1])*n[1]]}
}
// ---------- Rotonda ----------
export const ROTONDA={c:[-7440.1,-234.4],r:10.9,muro:.42,alto:6.6,alero:3.1}
export const enRotonda=(g,r=ROTONDA.r)=>[f(ROTONDA.c[0]+r*Math.sin(g)),f(ROTONDA.c[1]-r*Math.cos(g))]
// ---------- Galería ----------
// s crece desde la rotonda hacia las plataformas; el ancho es el del esquema.
export const GALERIA={...marco([-7429.49,-242.51],[-7396.92,-278.55]),ancho:5.05}
// ---------- Paso a ras por cada plataforma ----------
export const PASO=4.4,ESCALERA={ancho:3.8,largo:2.75}
const bruto=[
 // La plataforma 2 va primero: recorridosTM.js guarda en cada parada el número de su pieza. [cierre o abordaje por lado]
 {planta:[[-7362.95,-208.94],[-7376.33,-215.9],[-7350.38,-265.85],[-7304.16,-299.95],[-7296.04,-288.69],[-7338.82,-257.24]],abordaje:[0,1,1,0,1,1],eje:marco([-7346.53,-268.69],[-7340,-259.82]),grupo:0},
 {planta:[[-7397.41,-214.63],[-7411.93,-221.71],[-7380.73,-282.89],[-7295.59,-345.57],[-7286.46,-333.05],[-7367.87,-272.82]],abordaje:[0,1,1,0,1,1],eje:marco([-7383.33,-277.79],[-7373.53,-272.79]),grupo:1}
]
// Corte del polígono por una recta del paso. Devuelve los vértices y el tipo de borde del lado que nace en cada uno.
function cortar(p,tipos,lado){
 const v=[],t=[],d=p.map(lado)
 for(let i=0;i<p.length;i++){
  const j=(i+1)%p.length,a=d[i],b=d[j]
  if(a>=0){v.push(p[i]);t.push(tipos[i])}
  if(a>=0!==b>=0){const k=a/(a-b),q=[f(p[i][0]+(p[j][0]-p[i][0])*k),f(p[i][1]+(p[j][1]-p[i][1])*k)];v.push(q);t.push(a>=0?'corte':tipos[i])}
 }
 return [v,t]
}
/** Un tramo recto de plataforma por cada lado del codo, con su escalera metida en el corte. */
export const tramos=[],pasos=bruto.map(b=>{
 const {eje}=b,s=b.planta.map(p=>eje.de(p)),h=PASO/2
 // Hasta dónde entra el paso: de borde a borde sobre su propio eje.
 let s0=1e9,s1=-1e9
 for(let i=0;i<s.length;i++){const [a,c]=s[i],[d,e]=s[(i+1)%s.length];if(c>0===e>0)continue;const k=a+(d-a)*c/(c-e);s0=Math.min(s0,k);s1=Math.max(s1,k)}
 for(const l of [1,-1]){
  const [v,t]=cortar(b.planta,b.abordaje.map(k=>k?2:0),p=>l*eje.de(p)[1]-h),i=t.indexOf('corte'),A=v[i],B=v[(i+1)%v.length]
  const a=eje.de(A)[0],c=eje.de(B)[0],m=(a+c)/2,d=Math.sign(c-a)*ESCALERA.ancho/2,en=(s,w)=>eje.P(s,l*w),q=[en(m-d,h),en(m-d,h+ESCALERA.largo),en(m+d,h+ESCALERA.largo),en(m+d,h)]
  const planta=[...v.slice(0,i+1),...q,...v.slice(i+1)],tipo=[...t.slice(0,i),0,0,null,0,0,...t.slice(i+1)]
  tramos.push({grupo:b.grupo,planta,tipo,lado:l,eje,escalera:q,boca:en(m,h),sube:atan2(-eje.n[0]*l,eje.n[1]*l),centro:m})
 }
 return {eje,s0,s1,grupo:b.grupo}
})
export const ESTE=pasos[0],OESTE=pasos[1]
/** Cebras: de la galería a la plataforma 1 y de ésta a la 2. [desde, hasta, ancho] */
export const cebras=[[GALERIA.P(GALERIA.largo+.4,0),OESTE.eje.P(OESTE.s0-.3),4.2],[OESTE.eje.P(OESTE.s1+.3),ESTE.eje.P(ESTE.s0-.3),4.2]]
export function ajustarPortal80(e){
 if(e.id!==ESTACION)return e
 const piezas=[],bordes=[],entradas=[]
 tramos.forEach((t,i)=>{
  piezas.push([5,t.planta,t.grupo])
  t.planta.forEach((p,k)=>{const q=t.planta[(k+1)%t.planta.length];if(t.tipo[k]!==null&&hypot(q[0]-p[0],q[1]-p[1])>.4)bordes.push([t.tipo[k],...p,...q,i])})
 })
 tramos.forEach((t,i)=>{
  const [a,b,c,d]=t.escalera,k=piezas.length
  piezas.push([3,[a,b,c,d],t.grupo])
  bordes.push([0,...a,...b,k],[0,...c,...d,k],[1,...d,...a,k])
  // El rumbo de una boca mira hacia afuera de la estación.
  entradas.push([...t.boca,+t.sube.toFixed(4),ESCALERA.ancho,0,k])
 })
 // Las rampas del dibujo corriente traen torniquetes; aquí el control está en la rotonda.
 return {...e,piezas,bordes,entradas,cruces:[],grupos:e.grupos.slice(0,2),sinControl:true}
}
// Puestos de la plazoleta: [x, z, hacia dónde mira, clase]. 0 fruta en carreta, 1 tinto y empanada, 2 mercancía en mesa, 3 jugos.
export const ventas=[[-7488.4,-216.6,2.9,1],[-7475.4,-217.4,3.2,0],[-7470.6,-212.4,2.6,2],[-7462.8,-208.9,2.7,3],[-7453.2,-213.4,.6,1],[-7446.6,-205.6,2.8,0],[-7440,-210.6,.4,2],[-7429.4,-208.6,-.5,1],[-7426,-203.2,2.5,3],[-7415,-200.6,2.9,0],[-7424.8,-215.4,-1.2,2],[-7479.8,-209.6,3,0]]
export const contiene=(q,x,z)=>{let s=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[c,d]=q[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
// Recorte de un contorno contra el cuadro de la celda: cada cuadra pinta sólo su parte.
export function recortar(p,id){const [i,j]=id.split('_').map(Number);return encuadrar(p,i*256-128,j*256-243,256)}
function encuadrar(p,x0,z0,lado){
 for(const [k,s,l] of [[0,1,x0],[0,-1,x0+lado],[1,1,z0],[1,-1,z0+lado]]){
  const q=[];p.forEach((a,n)=>{const b=p[(n+1)%p.length],A=(a[k]-l)*s,B=(b[k]-l)*s;if(A>=0)q.push(a);if(A>=0!==B>=0){const t=A/(A-B);q.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}})
  p=q
 }
 return p.length>2?p:null
}

/** Parte un contorno en cuadros de `lado` metros, para que una superficie grande siga el terreno. */
export function* cuadros(p,lado=6){
 const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 for(let x=Math.floor(Math.min(...xs)/lado)*lado;x<Math.max(...xs);x+=lado)for(let z=Math.floor(Math.min(...zs)/lado)*lado;z<Math.max(...zs);z+=lado){const q=encuadrar(p,x,z,lado);if(q)yield q}
}
