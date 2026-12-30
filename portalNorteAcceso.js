// Dibujo del acceso al Portal del Norte: mástiles y tirantes del puente de la Calle 174, muros pintados con su óculo,
// mezanine de taquillas y torniquetes, y el núcleo de concreto que baja a cada plataforma.
// La planta y los pisos están en portalNortePlano.js. Volúmenes medidos sobre imagen aérea y fotos de calle.
import {herramientas} from './nacional.js'
import {disco,palabra,poner} from './almacenesMarcas.js'
import {P,ANCHO,CORREDOR,DESPEJE,ESCALERA,HALL,LARGO,NUCLEO,TABLERO_S,TORNOS,ESTACION,enTablero,lados,mastiles,pasarelaPortalNorte,puntas,rumbo} from './portalNortePlano.js'
import {cotaPiso,estacionesTM} from './pisoTM.js'
const {PI,cos,sin,hypot,max,min,ceil,round,abs,sqrt,atan2}=Math
const lerp=(a,b,t)=>a+(b-a)*t
const cemento='#a29f97',cementoOscuro='#86827a',tostado='#8f8878',acero='#7f888c',gris='#6a7276',carbon='#2b3033',amarillo='#e0a21c',rojo='#c01f2d',beige='#b9ae93',claro='#d9dbd6'
export const CELDA='-13_-31'
// Lo que mira al suelo sólo recibe el rebote cálido: un tono frío hace que se lea gris (igual que en estacionTM.js).
const raso='#bcd6ee'
const obra=n=>n===2?'concretoFoto':'solid'

// Marco local a lo largo del puente en cada bajada: d crece hacia el sur, l hacia afuera de la Autopista.
const marcoLado=L=>(d,l=0)=>L.q(d,l)
const alturaIda=(L,d)=>d<0?1:1-d/L.total

// ---------- Choque a ras de la calle ----------
const giro=(a,b)=>atan2(b[1]-a[1],b[0]-a[0])
function tramoRect(rect,a,b,ancho){rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),ancho,giro(a,b))}
export const OCULO={d:4.4,r:1.45,y:1.78}
export function choques(rect){
 for(const l of [-1,1]){
  const c=(NUCLEO.afuera+6.5)/2*l,A=NUCLEO.afuera-6.5
  for(const [a,b] of [NUCLEO.sur,NUCLEO.norte])tramoRect(rect,P(a,c),P(b,c),A)
 }
 for(const m of mastiles)for(const s of [-1,1]){const p=pataMastil(m.t,s,0);rect(p[0],p[1],.8,.8,rumbo)}
 for(const L of lados){
  const q=marcoLado(L),e=ANCHO/2
  // Escalera hasta donde se pasa por debajo, muro pintado con el óculo libre y reja bajo la rampa alta.
  tramoRect(rect,q(-e-12.4),q(-e-8.6),2.8)
  tramoRect(rect,q(-e-8.6),q(OCULO.d-OCULO.r),.5)
  tramoRect(rect,q(OCULO.d+OCULO.r),q(L.largoIda-.2),2.2)
  // Rampa de afuera: va sobre muros en todo su largo.
  tramoRect(rect,q(L.pie+4.2,L.separa),q(L.largoIda+1.2,L.separa),2.4)
 }
}

// ---------- Puente ----------
const dirT=[(puntas[1][0]-puntas[0][0])/LARGO,(puntas[1][1]-puntas[0][1])/LARGO],norT=[dirT[1],-dirT[0]] // norT mira al norte
const enP=(t,o)=>{const [x,z]=enTablero(t);return [x+norT[0]*o,z+norT[1]*o]}
const ALTO=13.4
const pataMastil=(t,s,h)=>enP(t,s*lerp(3.75,2.5,min(1,max(0,h/ALTO))))
function* puente(k,T,alto){
 const {n,b}=k,h=k.altura
 const barra=(p,y,q,g,r,c)=>k.rod(p,q,y,g,r,c)
 for(const m of mastiles){
  const base=h(...m.p)
  for(const s of [-1,1]){
   const A=pataMastil(m.t,s,0),B=pataMastil(m.t,s,ALTO)
   // Pata de cajón: cuatro caras, más ancha abajo.
   const w=[.42,.3],v=[.36,.28],V=(p,i,a,c)=>k.punto([p[0]+dirT[0]*a*v[i]+norT[0]*c*w[i],p[1]+dirT[1]*a*v[i]+norT[1]*c*w[i]],i?base+ALTO:base-.3)
   const cs=[[-1,-1],[1,-1],[1,1],[-1,1]]
   for(let i=0;i<4;i++){const p=cs[i],q=cs[(i+1)%4],F=[V(A,0,...p),V(A,0,...q),V(B,1,...q),V(B,1,...p)];b.face('solid',F,'#8b9296')}
   if(n){const z=.75;k.prisma([[-z,-z],[z,-z],[z,z],[-z,z]].map(([a,c])=>[A[0]+dirT[0]*a+norT[0]*c,A[1]+dirT[1]*a+norT[1]*c]),base-.3,.62,cementoOscuro,cemento)}
  }
  // Travesaños: uno carga el tablero y tres cierran la cabeza.
  for(const [y,g] of [[alto-.82-base,.34],[8.7,.26],[10.9,.26],[ALTO-.3,.3]]){
   const o=lerp(3.75,2.5,y/ALTO)
   k.prisma([enP(m.t-.22,-o),enP(m.t+.22,-o),enP(m.t+.22,o),enP(m.t-.22,o)],base+y-g,g*2,'#8b9296','#969da0')
  }
  // Tirantes en abanico, un plano por costado.
  const cuantos=n===2?4:n?3:2
  for(const s of [-1,1])for(const u of [-1,1])for(let i=0;i<cuantos;i++){
   const alcance=s>0&&u*(LARGO/2-m.t)>0?9.4:21,d=4+alcance*(i+1)/cuantos,y=base+lerp(9,ALTO-.5,(i+1)/cuantos)
   if(m.t+u*d<.5||m.t+u*d>LARGO-.5)continue
   barra(pataMastil(m.t,s,y-base),y,enP(m.t+u*d,s*(ANCHO/2+.05)),alto-.1,n===2?.035:.05,'#5d6568')
  }
  yield
 }
 // Borde redondo del tablero, color arena, y viguetas en voladizo.
 if(n)for(const s of [-1,1]){
  for(let t=0;t<LARGO;t+=14.8)barra(enP(t,s*(ANCHO/2+.02)),alto-.13,enP(min(LARGO,t+14.8),s*(ANCHO/2+.02)),alto-.13,.15,beige)
 }
 yield
}
// Pinturas propias, en discos y franjas: ni calcan ni firman ninguna obra real.
const pinturas=[
 {base:'#8b8882',franja:'#4d8fd0',discos:[[-9.6,.75,.5,'#79b7b4'],[-7.6,1.5,.75,'#6fa9c4'],[-6.7,.65,.35,'#e0954a'],[-4.7,2.2,.95,'#e8c34b'],[-4.7,2.2,.6,'#d9704c'],[-1.6,3.2,.7,'#79b7b4'],[-.2,1.2,.9,'#5a7fc0'],[1.6,3.9,.55,'#e0954a'],[7.6,2.5,.8,'#6fa9c4'],[8.2,1.1,.45,'#e8c34b']]},
 {base:'#4fb3d6',franja:'#e9eef0',discos:[[-9.4,.8,.45,'#e9eef0'],[-7.4,1.6,.85,'#d9544d'],[-7.4,1.6,.45,'#f0a59b'],[-5.6,2.7,.75,'#d9544d'],[-5.6,2.7,.38,'#f3d9a0'],[-3.2,1.4,1,'#8f7cc0'],[-1.2,3.3,.85,'#d9544d'],[-.4,1.2,.6,'#e9eef0'],[1.6,3.9,.5,'#8f7cc0'],[7.7,2.4,.85,'#d9544d'],[7.7,2.4,.42,'#f3d9a0']]}
]
function* bajada(k,L,idx,alto){
 const {n,b}=k,q=marcoLado(L),h=k.altura,e=ANCHO/2,piso0=h(...q(0)),sube=alto-piso0-.32
 // Cota por debajo de la estructura en cada punto del eje.
 const bajo=d=>{
  if(d<-e){const t=-d-e;const f=t<5.7?1-t/5.7*.5:t<7.4?.5:max(0,.5-(t-7.4)/5.8*.5);return h(...q(d))+.32+sube*f-.32}
  if(d<=e)return alto-.5
  return h(...q(d))+.32+sube*alturaIda(L,d)-.5
 }
 const pint=pinturas[idx],{d:od,r:or,y:oy}=OCULO,d0=-e-11.4,d1=9.4
 for(const s of [-1,1]){
  const o=s*.16,cara=(a,c,y0,y1,Y0,Y1,color,salto=0)=>{ // a→c a lo largo; alturas en cada extremo
   if(y1<=y0+.01&&Y1<=Y0+.01)return
   const p=q(a,o+s*salto),r=q(c,o+s*salto),F=[k.punto(p,y0),k.punto(r,Y0),k.punto(r,Y1),k.punto(p,y1)]
   // El orden depende del lado: se mira desde afuera del muro.
   const nx=(r[1]-p[1]),nz=-(r[0]-p[0]),fuera=(q(0,s)[0]-q(0)[0])*nx+(q(0,s)[1]-q(0)[1])*nz
   b.face('solid',fuera>0?F.reverse():F,color)
  }
  const paso=n===2?.29:n?.58:1.45
  const cortes=[]
  for(let d=d0;d<od-or-.01;d+=n?1.6:3)cortes.push(d)
  const m=ceil(2*or/paso);for(let i=0;i<=m;i++)cortes.push(od-or+2*or*i/m)
  cortes.push(od+or+.8,d1)
  for(let i=1;i<cortes.length;i++){
   const a=cortes[i-1],c=cortes[i];if(c-a<.01)continue
   const g=d=>h(...q(d))-.2,mm=(a+c)/2
   if(a>=od-or-.001&&c<=od+or+.001){
    const cu=d=>sqrt(max(0,or*or-(d-od)**2)),ya=h(...q(od))+oy
    cara(a,c,g(a),ya-cu(a),g(c),ya-cu(c),pint.base);cara(a,c,ya+cu(a),bajo(a),ya+cu(c),bajo(c),pint.base)
    // Canto del óculo.
    if(s>0)for(const u of [-1,1]){const A=q(a,-.16),B=q(a,.16),C=q(c,.16),D=q(c,-.16),F=[k.punto(A,ya+u*cu(a)),k.punto(B,ya+u*cu(a)),k.punto(C,ya+u*cu(c)),k.punto(D,ya+u*cu(c))];b.face('solid',F,pint.franja)}
   }else cara(a,c,g(a),bajo(a),g(c),bajo(c),pint.base)
   // Franja ondulada al pie.
   if(n&&(c<od-or+.01||a>od+or-.01)){const f=d=>h(...q(d))+.55+.42*sin(d*.9+idx*2);cara(a,c,g(a),min(f(a),bajo(a)-.05),g(c),min(f(c),bajo(c)-.05),pint.franja,.012)}
  }
  if(n)for(const [j,[d,y,r,c]] of pint.discos.entries()){
   const suelo=h(...q(d));if(suelo+y+r>bajo(d)-.12)continue
   for(const [col,pts,capa=0] of disco(c,0,0,r,n===2?14:8)){
    const F=pts.map(([u,v])=>k.punto(q(d+u,o+s*(.02+j*.006+capa*.002)),suelo+y+v)),[A,B,C]=F
    const u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[C[0]-A[0],C[1]-A[1],C[2]-A[2]],N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2]],w=[q(0,s)[0]-q(0)[0],q(0,s)[1]-q(0)[1]]
    b.face('solid',N[0]*w[0]+N[1]*w[1]>0?F:F.reverse(),col)
   }
  }
  yield
  // Reja de lamas bajo la rampa alta.
  if(n){
   const fin=L.largoIda-.3
   for(let d=d1;d<fin-.1;d+=2.2){
    const c=min(fin,d+2.2),A=q(d,s*1.05),C=q(c,s*1.05),y=max(h(...A),h(...C)),t=min(bajo(d),bajo(c))-.12
    if(t-y<.5)continue
    k.rod(A,A,y-.2,min(bajo(d)-.1,y+2.6),.045,gris)
    const cu=n===2?7:3,al=min(2.5,t-y)
    for(let i=0;i<cu;i++)k.rod(A,C,y+.15+al*i/cu,y+.15+al*i/cu,n===2?.03:.06,gris)
   }
  }
 }
 // La rampa de afuera va sobre muros de concreto en todo su largo.
 for(const s of [-1,1])for(let i=0;i<6;i++){
  const a=lerp(L.pie+.6,L.largoIda+1.2,i/6),c=lerp(L.pie+.6,L.largoIda+1.2,(i+1)/6),y=d=>h(...q(d,L.separa))+.32+sube*max(0,min(1,(min(d,L.largoIda)-L.pie)/L.total))-.12
  const A=q(a,L.separa+s*1.16),C=q(c,L.separa+s*1.16),F=[k.punto(A,h(...A)-.2),k.punto(C,h(...C)-.2),k.punto(C,y(c)),k.punto(A,y(a))]
  b.face('solid',F,cementoOscuro)
 }
 yield
}

// ---------- Mezanine ----------
function* mezanine(k,T,alto){
 const {n,b,altura}=k,est=estacionesTM.find(e=>e.id===ESTACION),D=alto+.008
 const andén=(l,s=-6)=>{const p=est.piezas[l>0?0:1],[x,z]=P(s,l*15);return cotaPiso(est,p,x,z,altura)}
 const suelo=altura(...P(0,0))
 const rect=(s0,s1,w0,w1)=>[P(s0,w0),P(s1,w0),P(s1,w1),P(s0,w1)]
 const caja=(s0,s1,w0,w1,y,g,c,t=c,m='solid')=>g>.005&&k.prisma(rect(s0,s1,w0,w1),y,g,c,t,m)
 // Cara vertical entre dos puntos con cotas distintas arriba; se dibuja por los dos lados.
 const muro=(a,c,y0,y1,Y0,Y1,color,m='solid')=>{
  const L=hypot(c[0]-a[0],c[1]-a[1]),F=[k.punto(a,y0),k.punto(c,Y0),k.punto(c,Y1),k.punto(a,y1)],uv=[0,y0*.5,L*.5,Y0*.5,L*.5,Y1*.5,0,y1*.5]
  b.face(m,F,color,uv);if(m!=='solid')b.face(m,[...F].reverse(),color,[6,7,4,5,2,3,0,1].map(i=>uv[i]))
 }
 const s0=HALL.s0,s1=ESCALERA.s0,cm=obra(n)
 // Letrero sobre un plano que mira al sur (sur=1) o a lo largo de w: P(s,w), y base, escala.
 const letrero=(txt,s,w,y,k0,color,dir='sur',o={w:.5,h:1,g:.19,r:.16,aire:.12})=>{
  if(!n)return
  // Quien mira hacia el norte tiene el oriente (w+) a la derecha; hacia el sur, al revés.
  const pos=dir==='sur'?(u,v,d)=>k.punto(P(s-d,w+u),v):dir==='norte'?(u,v,d)=>k.punto(P(s+d,w-u),v):dir==='oeste'?(u,v,d)=>k.punto(P(s-u,w-d),v):(u,v,d)=>k.punto(P(s+u,w+d),v)
  poner(b,palabra(txt,color,o),(u,v,d)=>pos(u,v,d+.02),0,y,k0)
 }
 // Losa del segundo piso y vigas hasta las plataformas.
 caja(s0,s1,-12.35,12.35,D-.5,.5,cementoOscuro,'#8f8b82')
 const cielo=(sa,sb,wa,wb,y)=>k.piso(rect(sa,sb,wa,wb),raso,()=>y,'solid',true)
 cielo(s0,s1,-6.4,6.4,D-.51);cielo(s0-.85,s1-.35,-5.7,5.7,D+2.985)
 for(const l of [-1,1])cielo(NUCLEO.sur[1],NUCLEO.norte[0],l*6.42,l*12.45,andén(l)+3.24)
 if(n)for(const s of [s0+.4,-8.5,-2.6,s1-.4])caja(s-.18,s+.18,-6.6,6.6,D-.95,.45,acero)
 if(n===2){
  // Juntas del piso.
  for(let s=s0+1.2;s<s1;s+=1.2)caja(s-.014,s+.014,-12,12,D,.012,'#64605a')
  for(let w=-11.4;w<12;w+=1.2)caja(s0,s1,w-.014,w+.014,D,.012,'#64605a')
 }
 yield
 for(const l of [-1,1]){
  const W=(a,c)=>l>0?[a,c]:[-c,-a],pb=andén(l),Dp=D-.5
  const c2=(sa,sb,wa,wb,y,g,c,t,m)=>caja(sa,sb,...W(wa,wb),y,g,c,t,m)
  // Cuartos técnicos del primer piso y dintel del paso a nivel.
  c2(NUCLEO.sur[0],NUCLEO.sur[1],6.42,NUCLEO.afuera+.14,suelo-.2,Dp-suelo+.2,cemento,cemento,cm)
  c2(NUCLEO.sur[1],NUCLEO.norte[0],6.42,NUCLEO.afuera+.14,pb+3.25,Dp-pb-3.25,cemento,cemento,cm)
  c2(NUCLEO.norte[0],s1,6.42,NUCLEO.afuera+.14,suelo-.2,Dp-suelo+.2,cemento,cemento,cm)
  yield
  if(n){
   // Marcos amarillos: el paso y dos puertas de servicio en la cara de la plataforma.
   const cara=NUCLEO.afuera+.14
   for(const [a,c,al,hueco] of [[NUCLEO.sur[1],NUCLEO.norte[0],3.25,false],[-9.8,-8.4,2.5,true],[-5.6,-4.2,2.5,true]]){
    if(hueco)c2(a,c,cara,cara+.02,pb,al,'#4a4a47')
    c2(a-.16,a,cara-.1,cara+.07,pb,al+.16,amarillo);c2(c,c+.16,cara-.1,cara+.07,pb,al+.16,amarillo);c2(a,c,cara-.1,cara+.07,pb+al,.16,amarillo)
   }
   // Columnas metálicas adosadas, viga y tubería roja contra incendio.
   for(let s=-11.6;s<13;s+=4.9){if(s>NUCLEO.sur[1]-.4&&s<NUCLEO.norte[0]+.4)continue;const p=P(s,l*(cara+.16));k.rod(p,p,pb,pb+3.55,.13,'#8c979c')}
   const v=P(-12.2,l*(cara+.22)),u=P(13.2,l*(cara+.22));k.rod(v,u,pb+3.42,pb+3.42,.07,'#b3262a')
   c2(-12.2,13.2,cara,cara+.12,pb+3.05,.24,'#79868c')
   if(n===2){
    // Gabinete de incendio y mapa de rutas sobre el muro.
    c2(-7.4,-6.7,cara,cara+.2,pb+.95,.95,'#bf2328');c2(5.2,7.4,cara,cara+.06,pb+.9,1.35,carbon);c2(5.3,7.3,cara+.06,cara+.075,pb+1,1.15,'#e9ebe6')
    for(let i=0;i<5;i++)c2(5.45+i*.36,5.72+i*.36,cara+.075,cara+.085,pb+1.12,.9-.13*i,[rojo,'#5fa832','#1f4f9e','#f2b61b','#e8752a'][i])
   }
  }
  yield
  // Caja de la escalera: dos muros con el borde inclinado, gradas, techo y pasamanos.
  const e=ESCALERA,m=(e.s0+e.s1)/2,piso=s=>s<=m-.65?lerp(D,lerp(D,pb,.5),(s-e.s0)/(m-.65-e.s0)):s<m+.65?lerp(D,pb,.5):lerp(lerp(D,pb,.5),pb,(s-m-.65)/(e.s1-m-.65))
  const techo=s=>lerp(D+3.05,pb+3.35,(s-e.s0)/(e.s1-e.s0))
  for(const [w,g] of [[6.42,.92],[11.86,.63]]){
   const a=w,c=w+g,y0=suelo-.2
   for(const x of [a,c])muro(P(e.s0,l*x),P(e.s1,l*x),y0,techo(e.s0)+.3,y0,techo(e.s1)+.3,cemento,cm)
   muro(P(e.s1,l*a),P(e.s1,l*c),y0,techo(e.s1)+.3,y0,techo(e.s1)+.3,cemento)
   muro(P(e.s0,l*a),P(e.s1,l*a),techo(e.s0)+.3,techo(e.s0)+.3,techo(e.s1)+.3,techo(e.s1)+.3,cemento)
  }
  // Cierres entre el corredor y la caja de la escalera.
  muro(P(e.s0,l*5.9),P(e.s0,l*7.34),D-.5,D+3.35,D-.5,D+3.35,cemento,cm);muro(P(e.s0,l*11.86),P(e.s0,l*12.4),D-.5,D+3.35,D-.5,D+3.35,cemento,cm)
  // Losa del techo de la escalera.
  const lam=(y,c)=>{const F=[[e.s0-.1,6.42],[e.s1+.5,6.42],[e.s1+.5,12.49],[e.s0-.1,12.49]].map(([s,w])=>k.punto(P(s,l*w),techo(s)+y));b.face('solid',c===raso?F.reverse():F,c)}
  lam(.02,raso);lam(.32,'#a7a9a6')
  muro(P(e.s1+.5,l*6.42),P(e.s1+.5,l*12.49),techo(e.s1+.5)+.02,techo(e.s1+.5)+.32,techo(e.s1+.5)+.02,techo(e.s1+.5)+.32,amarillo)
  const izq=7.34,der=11.86
  if(n){
   for(const [a,c] of [[e.s0,m-.65],[m+.65,e.s1]]){
    const ya=piso(a),yc=piso(c),q=n===2?max(1,round((ya-yc)/.155)):4
    for(let i=0;i<q;i++){
     const x0=lerp(a,c,i/q),x1=lerp(a,c,(i+1)/q),y=lerp(ya,yc,(i+1)/q)
     c2(x0,x1,izq,der,y-.35,.35,'#8f8b82','#9d998f')
     if(n===2)c2(x1-.06,x1,izq,der,y,.006,amarillo)
    }
   }
   c2(m-.65,m+.65,izq,der,piso(m)-.35,.35,'#8f8b82','#9d998f')
   for(const w of [izq+.1,der-.1])for(const [a,c] of [[e.s0,m-.65],[m-.65,m+.65],[m+.65,e.s1]])k.rod(P(a,l*w),P(c,l*w),piso(a)+.92,piso(c)+.92,.035,'#aab2b5')
  }
  c2(e.s1-.02,e.s1+.14,7.18,7.34,pb,3.1,amarillo);c2(e.s1-.02,e.s1+.14,11.86,12.02,pb,3.1,amarillo);c2(e.s1-.02,e.s1+.14,7.18,12.02,pb+2.9,.26,amarillo)
  yield
  // Corredor de arriba: muro exterior alto que baja hacia el norte, tabique con el paso de torniquetes y cubierta.
  const h0=4.6,h1=3.05,a=12.2,x=W(12.1,12.49)
  for(const w of [12.1,12.49])muro(P(s0,l*w),P(s1,l*w),D-.5,D+h0,D-.5,D+h1+.3,tostado,cm)
  muro(P(s0,l*6.0),P(s0,l*12.49),D-.5,D+h0-.4,D-.5,D+h0,tostado,cm)       // frente sur del bloque
  muro(P(s0,l*6.0),P(s1,l*6.0),D+3.0,D+h0-.4,D+3.0,D+h1+.3,tostado)          // sobre el techo del salón
  {const F=[[s0,6.0,h0-.4],[s1,6.0,h1+.3],[s1,12.49,h1+.3],[s0,12.49,h0]].map(([s,w,y])=>k.punto(P(s,l*w),D+y)),G=F.map(p=>[p[0],p[1]-.25,p[2]]);b.face('solid',F,'#a9a69c');b.face('solid',G.reverse(),raso)}
  // Tabique entre el salón y el corredor.
  const t0=TORNOS[0]-.75,t1=TORNOS.at(-1)+.75
  c2(s0,t0,5.7,6.0,D,3.0,cemento,cemento,cm);c2(t1,s1,5.7,6.0,D,3.0,cemento,cemento,cm);c2(t0,t1,5.7,6.0,D+2.55,.45,cemento)
  if(n){
   c2(t0-.14,t0,5.62,6.08,D,2.69,amarillo);c2(t1,t1+.14,5.62,6.08,D,2.69,amarillo);c2(t0,t1,5.62,6.08,D+2.55,.14,amarillo)
   // Torniquetes: gabinete, tapa roja, lector y brazos.
   for(let i=0;i<=TORNOS.length;i++){
    const s=i?i<TORNOS.length?(TORNOS[i-1]+TORNOS[i])/2:TORNOS.at(-1)+.575:TORNOS[0]-.575,g=.19
    c2(s-g,s+g,6.0,7.15,D,.96,'#c9cdcc','#b3b8b8');c2(s-g,s+g,6.0,7.15,D+.96,.05,rojo)
    if(n===2){
     c2(s-g+.05,s+g-.05,6.05,6.3,D+1.01,.12,carbon);c2(s-g+.08,s+g-.08,6.1,6.25,D+1.13,.012,'#58c06a')
     if(i<TORNOS.length)for(const [dw,dy] of [[0,.86],[.2,.52]])k.rod(P(s+g,l*6.6),P(s+g+.52,l*(6.6+dw)),D+dy,D+dy,.02,'#dfe3e3')
    }
   }
  }
  // Luces del corredor.
  if(n===2)for(let s=s0+2;s<s1;s+=3.6)c2(s,s+1.3,9.5,9.7,D+2.86,.06,'#f7f8f2')
  yield
 }
 // Salón: columnas de la portada, cenefa con el nombre, taquilla y cubierta acanalada.
 const alto2=D+3.0
 caja(s0-.9,s1,-6.0,6.0,alto2,.3,claro,'#c3c6c4')
 if(n)for(let w=-5.7;w<6;w+=n===2?.62:1.9)caja(s0-.85,s1-.05,w,w+.07,alto2+.3,.035,'#a9adac')
 caja(s1-.3,s1,-6,6,D-.5,3.6,cemento,cemento,cm)
 caja(s0-.1,s0+.12,-6,6,alto2-.72,.72,'#707a7e')
 if(n){
  for(const w of [-5.72,-1.83,1.83,5.72])caja(s0-.16,s0+.16,w-.17,w+.17,D,2.98,'#87929a')
  // Persianas recogidas y letrero del portal.
  for(const w of [-3.65,0,3.65])caja(s0+.13,s0+.32,w-1.6,w+1.6,D+2.38,.42,'#9aa1a3')
  caja(s0-.98,s0-.88,-5.9,5.9,alto2-.42,.86,rojo)
  letrero('PORTAL DEL NORTE',s0-.98,0,alto2-.27,.54,'#f6f4ee')
  for(const w of [-3.65,3.65]){caja(s0+.32,s0+.4,w-1.05,w+1.05,D+2.36,.46,'#1f7a45');letrero('SALIDA',s0+.4,w,D+2.47,.24,'#f2f3ee','norte')}
 }
 yield
 // Taquilla al fondo, blanca, con tres ventanillas.
 caja(-2.95,-.4,-3.6,3.6,D,2.62,'#e4e6e2','#d0d3cf')
 if(n){
  caja(-3.0,-2.95,-3.45,3.45,D+1.02,1.05,'#3f5158');caja(-3.35,-2.95,-3.6,3.6,D+.92,.08,'#c9cdcc')
  caja(-3.02,-2.95,-3.6,3.6,D+2.16,.4,amarillo);letrero('TAOUILLA',-3.02,0,D+2.24,.24,'#1f2426');caja(-3.075,-3.04,-.19,-.1,D+2.2,.075,'#1f2426')
  for(const w of [-3.5,-1.2,1.2,3.5])caja(-3.03,-2.95,w-.05,w+.05,D+.98,1.18,'#e4e6e2')
  // Máquinas de recarga y mapa de la red a los costados.
  for(const l of [-1,1]){const w=l*4.55;caja(-2.95,-2.3,w-.45,w+.45,D,1.85,'#1f5fa8');caja(-2.98,-2.95,w-.3,w+.3,D+1.05,.55,'#c8dbe4');caja(-2.98,-2.95,w-.2,w+.2,D+.72,.16,'#e8eceb')}
  if(n===2){for(let s=s0+2.2;s<-3;s+=3)for(const w of [-2.6,2.6])caja(s,s+1.3,w-.1,w+.1,alto2-.07,.06,'#f7f8f2')}
 }
 yield
 // Avisos grandes del bloque hacia cada calzada, donde de verdad va la publicidad: aquí, el nombre del portal.
 if(n)for(const l of [-1,1]){
  const w=l*12.49,W=[w,w+l*.08].sort((a,c)=>a-c);caja(s0+.9,s0+11.6,...W,D+.9,2.35,'#1d6fa5')
  letrero('PORTAL NORTE',s0+6.25,w+l*.08,D+1.6,.98,'#f4f5f1',l<0?'oeste':'este')
 }
 yield
}

export function* dibujarAcceso(b,n,altura,T){
 const h=herramientas(b,altura,T),k={...h,n,T,rod:(p,q,y,g,r,c)=>b.rod('solid',c,h.punto(p,y),h.punto(q,g),r,r,n===2?r>.1?10:6:r>.1?6:4)},[x,z]=pasarelaPortalNorte[2][0],alto=altura(x,z)+DESPEJE
 yield* puente(k,T,alto)
 for(const [i,L] of lados.entries())yield* bajada(k,L,i,alto)
 yield* mezanine(k,T,alto)
}
