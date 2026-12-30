// Lo que rodea al Portal del Norte a pie de calle: tótems, baños públicos del costado oriental, bancas, adoquín de color y
// los alimentadores que esperan en la calzada del medio. Sitios medidos sobre fotos de calle de noviembre de 2025.
import {borde,herramientas,recta} from './nacional.js'
import {caja,cara,palabra,placa,poner} from './almacenesMarcas.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal,prepararModeloAuto} from './autosReales.js'
import {P,lados,rumbo} from './portalNortePlano.js'
const {PI,hypot,floor}=Math
export const CELDAS=['-13_-31','-12_-31','-13_-30']
const celda=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const acero='#8d9599',oscuro='#25292c',naranja='#e2572b',verde='#2f7d57',cemento='#b9b5aa',ladrillo='#8d5546'
// Eje de los dos andenes, paralelo a la Autopista.
const u=[.2972,.9548],n=[u[1],-u[0]] // u baja hacia el sur; n mira al oriente
const Q=([x,z],a,b)=>[x+u[0]*a+n[0]*b,z+u[1]*a+n[1]*b]
export const totems=[[-3330.2,-7943.4],[-3211.4,-7985.6]]
// Baños del costado oriental: frente hacia la Autopista.
const BANO={a:[-3198.7,-7974.8],b:[-3196,-7965.6],fondo:4.6}
const frenteBano=borde(BANO.b,BANO.a)
export const bancas=[[-3329,-7953,0],[-3332.5,-7962,0],[-3202.5,-7986,0],[-3204.9,-7993.6,0],[-3187.2,-7957.5,0]]
// Alimentadores parqueados contra el borde de adentro de cada plataforma: [s, w, hacia el sur, malla cercana]. Sólo el que
// queda junto a la escalera occidental se dibuja con todo el detalle: son 17.500 triángulos.
export const prepararCelda=id=>id===CELDAS[0]?Promise.race([prepararModeloAuto('padron'),new Promise(r=>setTimeout(r,2500))]):null
const buses=[[36,4.8,0,0],[50.5,4.8,0,0],[-31,4.8,0,0],[24,-5.35,1,.001],[-33,-5.35,1,0]].map(([s,w,sur,fino])=>({p:P(s,w),a:rumbo+(sur?PI:0),fino}))

// Baranda de concreto que separa el patio de la Autopista: [w, desde, hasta] en el marco de las plataformas.
const barandas=[[-30.35,-88,88],[27.7,-88,88]]
// Control del patio, en la isla del retorno norte: oficina, dos casetas y piso.
const control={oficina:[[-3318.5,-8093.6],[-3315.6,-8099.2],[-3310.6,-8097.6],[-3313.9,-8091.8]],casetas:[[[-3313.3,-8084.7],[-3312.4,-8086.5],[-3307.0,-8084.2],[-3308.2,-8082.4]],[[-3303.7,-8085.9],[-3301.9,-8089.6],[-3299.2,-8088.5],[-3301.5,-8084.8]]],piso:[[-3310.8,-8096.9],[-3297.4,-8092.3],[-3299.1,-8088.3],[-3305.2,-8081.0],[-3315.9,-8086.6]],estar:[[-3322.3,-8119.2],[-3314.8,-8121.0],[-3305.2,-8106.3],[-3316.6,-8101.2]]}
// CAI de Villa del Prado, en el prado junto a la oreja de la 170: caseta y caminito hasta el andén.
const cai=[[-3298.0,-7780.3],[-3290.3,-7783.2],[-3286.9,-7772.7],[-3294.1,-7770.2]],caminoCai=[[-3289.6,-7783.4],[-3282.4,-7785.8],[-3281.4,-7783.0],[-3288.4,-7780.3]]
// Remate redondo del separador, al sur del retorno.
const remate=[-3201.5,-7735.4]

export function choquesPlaza(id,rect){
 const g=Math.atan2(u[1],u[0])
 for(const p of totems)if(celda(p)===id)rect(...p,.55,1.35,g)
 for(const [x,z] of bancas)if(celda([x,z])===id)rect(x,z,1.9,.55,g)
 for(const b of buses)if(id===CELDAS[0])rect(...b.p,2.6,11.8,b.a)
 if(id===CELDAS[0]){
  for(const [w,a,c] of barandas)for(let s=a;s<c-.1;s+=11){const p=P(s+5.5,w);rect(...p,.3,11,rumbo)}
  for(const q of [control.oficina,...control.casetas]){const [a,b2,c]=q;rect((a[0]+c[0])/2,(a[1]+c[1])/2,hypot(b2[0]-a[0],b2[1]-a[1]),hypot(c[0]-b2[0],c[1]-b2[1]),Math.atan2(b2[1]-a[1],b2[0]-a[0]))}
 }
 if(id===CELDAS[2]){const [a,b2,c]=cai;rect((a[0]+c[0])/2,(a[1]+c[1])/2,hypot(b2[0]-a[0],b2[1]-a[1]),hypot(c[0]-b2[0],c[1]-b2[1]),Math.atan2(b2[1]-a[1],b2[0]-a[0]))}
 const c=recta(frenteBano,frenteBano.largo/2,-BANO.fondo/2,frenteBano.largo,BANO.fondo),m=[(c[0][0]+c[2][0])/2,(c[0][1]+c[2][1])/2]
 if(celda(m)===id)rect(...m,frenteBano.largo,BANO.fondo,Math.atan2(frenteBano.uz,frenteBano.ux))
}
// Árboles que caen dentro de una obra nueva. Los del puente los quita despejeTM.js.
export function estorba(x,z){
 return hypot(x-cai[0][0]-(cai[2][0]-cai[0][0])/2,z-cai[0][1]-(cai[2][1]-cai[0][1])/2)<8||totems.some(p=>hypot(p[0]-x,p[1]-z)<3)||hypot(x+3194.6,z+7969.4)<6.4
}
const aro=(r,n=20)=>Array.from({length:n},(_,i)=>[remate[0]+r*Math.cos(i*2*PI/n),remate[1]+r*Math.sin(i*2*PI/n)])
function* patio(k){
 const {n:lod}=k,blanco='#dcdad2'
 for(const [w,a,c] of barandas){
  const paso=lod===2?.32:lod?1:11
  for(let s=a;s<c-.1;s+=11){
   const A=P(s,w),B=P(s+11,w),tira=(h0,h1,o=0)=>k.b.face('solid',[k.punto(P(s,w+o),k.altura(...A)+h0),k.punto(P(s+11,w+o),k.altura(...B)+h0),k.punto(P(s+11,w+o),k.altura(...B)+h1),k.punto(P(s,w+o),k.altura(...A)+h1)],blanco)
   if(!lod){tira(-.1,.95);continue}
   for(const o of [-.13,.13])tira(-.2,.36,o)
   tira(.88,1.02);const y=t=>k.altura(...A)+(k.altura(...B)-k.altura(...A))*t/11
   k.b.face('solid',[k.punto(P(s,w-.13),y(0)+.36),k.punto(P(s+11,w-.13),y(11)+.36),k.punto(P(s+11,w+.13),y(11)+.36),k.punto(P(s,w+.13),y(0)+.36)],blanco)
   for(let t=0;t<11-.01;t+=paso){const g=lod===2?.11:.3;k.b.face('solid',[k.punto(P(s+t,w),y(t)+.34),k.punto(P(s+t+g,w),y(t)+.34),k.punto(P(s+t+g,w),y(t)+.9),k.punto(P(s+t,w),y(t)+.9)],blanco)}
   if(lod===2)for(const t of [0,5.5]){const p=P(s+t,w),q=[[-.16,-.16],[.16,-.16],[.16,.16],[-.16,.16]].map(([a,b])=>P(s+t+a,w+b));caja(k,q,k.altura(...p)-.2,1.3,blanco)}
  }
  yield
 }
 const y=k.altura(...control.oficina[0])+.17
 k.piso(control.piso,'#a19e96',p=>k.altura(...p)+.19);k.piso(control.estar,'#c3b79d',p=>k.altura(...p)+.19)
 for(const [q,h,c] of [[control.oficina,3,'#d8dad6'],...control.casetas.map(q=>[q,2.6,'#cfd3d1'])]){
  caja(k,q,y-.5,h+.5,c,'#eceeea')
  if(!lod)continue
  for(let i=0;i<4;i++){const e=borde(q[i],q[(i+1)%4]),f=cara(k,e.a,e.q,[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2],y);f.paño(0,f.W,h-.25,h+.02,'#8a9296',.1);if(f.W>3)f.vidrio(.5,f.W-1.5,1,2.1);if(i===2)f.paño(f.W-1.2,f.W-.3,0,2.1,'#4a5359',.05)}
 }
 yield
}
function* puesto(k){
 const y=k.altura(...cai[1])+.17,c=[(cai[0][0]+cai[2][0])/2,(cai[0][1]+cai[2][1])/2],blanco='#e9e9e4',ver='#2f6d3f'
 caja(k,cai,y-.6,4,blanco,'#c9cbc7');k.piso(caminoCai,'#8d897f',p=>k.altura(...p)+.2);yield
 if(!k.n)return
 for(let i=0;i<4;i++){
  const f=cara(k,cai[i],cai[(i+1)%4],c,y);f.paño(0,f.W,0,.55,'#8d8f8c',.05);f.paño(0,f.W,2.75,3.05,ver,.06);f.paño(0,f.W,3.2,3.42,'#d8d9d3',.12)
  if(i===1){ // frente hacia la Autopista
   f.paño(1.2,2.35,0,2.2,'#39423d',.08);f.vidrio(3.2,f.W-1.2,1,2.3)
   if(k.n===2){f.logo(f.W/2,3.5,.95,()=>palabra('CAI',ver,{w:.6,h:1,g:.22,r:.18,aire:.14}),.02);f.logo(f.W*.62,2.42,.22,()=>palabra('VILLA DEL PRADO',ver,{w:.5,h:1,g:.18,r:.16,aire:.13}),.09)}
  }else if(i!==3)f.vidrio(1.4,3.2,1.1,2.2)
 }
 yield
}
function* totem(k,p){
 const y=k.altura(...p),H=9.2,b=[Q(p,-.25,-.65),Q(p,.25,-.65),Q(p,.25,.65),Q(p,-.25,.65)]
 caja(k,b,y-.3,.55,'#5e6467');caja(k,b.map(q=>[p[0]+(q[0]-p[0])*.94,p[1]+(q[1]-p[1])*.94]),y+.25,H-.25,acero,'#a4abae')
 caja(k,b,y+H,1.25,naranja);yield
 for(const s of [-1,1]){
  // Dos caras: la que ve quien viene del norte y la que ve quien viene del sur.
  const cara=(dv,dy,sal)=>k.punto(Q(p,s*(.25+sal),dv*s),y+dy)
  poner(k.b,[[oscuro,[[-.4,0],[.4,0],[.4,.85],[-.4,.85]],0]],(a,h,d)=>cara(a,h,.012+d),0,H+.2,1)
  if(k.n<2)continue
  // Rayo blanco del recuadro y nombre en vertical, de abajo hacia arriba.
  poner(k.b,[['#f4f4f0',[[-.05,.14],[.05,.14],[.17,.7],[.05,.7]],1]],(a,h,d)=>cara(a,h,.012+d),0,H+.2,1)
  poner(k.b,palabra('PORTAL NORTE',naranja,{w:.42,h:.86,g:.17,r:.15,aire:.12}),(a,h,d)=>cara(-(h-5.2),a+5.2,.03+d),0,5.02,.44)
 }
 yield
}
function* banos(k){
 const {n:lod}=k,e=frenteBano,W=e.largo,F=BANO.fondo,q=recta(e,W/2,-F/2,W,F),y=k.altura(...q[0])+.17
 caja(k,q,y-.5,3.45,'#a9c6d6','#8c9498')
 // Cubierta volada de lámina con pendiente hacia atrás.
 const al=[[-1.1,1.5,3.75],[W+1.1,1.5,3.75],[W+1.1,-F-.5,3.05],[-1.1,-F-.5,3.05]].map(([a,b,h])=>k.punto([e.a[0]+a*e.ux+b*e.uz,e.a[1]+a*e.uz-b*e.ux],y+h))
 k.b.face('solid',[...al].reverse(),'#a9bfd2');k.b.face('solid',al.map(p=>[p[0],p[1]+.14,p[2]]),'#8f979a')
 yield
 if(!lod)return
 const f=cara(k,e.a,e.q,[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2],y)
 // Mural de los cerros y la ciudad, puertas y aviso.
 f.paño(.1,W-2.6,0,.75,'#3b5c86',.02)
 for(const [a,c,h,col] of [[.2,3,1.9,'#7d8fb0'],[1.8,4.8,2.4,'#6c7fa3'],[3.8,W-2.7,1.8,'#7d8fb0']])k.b.face('solid',[[a,.75],[c,.75],[(a+c)/2,h]].map(([v,h])=>f.en(v,.03)).map((p,i)=>k.punto(p,y+[.75,.75,h][i])),col)
 if(lod===2)for(let i=0;i<9;i++){const a=.3+i*.72,h=.35+((i*37)%5)*.16;if(a+.5<W-2.7)f.paño(a,a+.5,.75,.75+h,'#c25348',.045)}
 f.paño(W-2.3,W-.5,0,2.35,'#33383b',.05);f.paño(W-2.5,W-.3,2.5,2.95,'#5a2a2c',.06)
 if(lod===2){f.logo(W-1.4,2.58,.32,()=>[...palabra('BANOS','#f0efe9',{w:.5,h:.95,g:.18,r:.16,aire:.1}),placa('#f0efe9',-.2,.2,1.06,1.2)],.08);for(let i=0;i<9;i++)f.paño(W-2.2+i*.2,W-2.16+i*.2,.05,2.3,'#8d9599',.07)}
 // Baranda verde del andén.
 for(const h of [.5,1])k.rod(Q(BANO.a,-.2,-1.9),Q(BANO.b,-3.4,-1.9),y+h,y+h,.035,verde)
 for(let i=0;i<5;i++){const p=Q(BANO.a,-.2-i*1.45,-1.9);k.rod(p,p,y-.15,y+1,.04,verde)}
 yield
}
export function* dibujarPlaza(b,id,n,altura,T,mats){
 const h=herramientas(b,altura,T),k={...h,n,T,rod:(p,q,y,g,r,c)=>b.rod('solid',c,h.punto(p,y),h.punto(q,g),r,r,n===2?6:4)}
 for(const p of totems)if(celda(p)===id)yield* totem(k,p)
 if(id==='-13_-31'||id==='-12_-31'){if(celda([-3194.6,-7969.4])===id)yield* banos(k)}
 if(id===CELDAS[0])yield* patio(k)
 if(id===CELDAS[2]){yield* puesto(k);k.piso(aro(8.4),'#9fa09a',p=>altura(...p)+.19);k.piso(aro(5),'#5f7a3f',p=>altura(...p)+.24);yield}
 if(n)for(const [x,z] of bancas)if(celda([x,z])===id){
  const y=altura(x,z)+.15,p=[x,z];caja(k,[Q(p,-.95,-.27),Q(p,.95,-.27),Q(p,.95,.27),Q(p,-.95,.27)],y-.3,.76,cemento,'#c9c5ba')
 }
 // Tablero de baldosa roja y gris junto a los locales de la 174 A, y franjas de ladrillo que cruzan los dos andenes.
 if(n&&id==='-13_-31'){
  const o=[-3331.4,-7934.4],suelo=c=>altura(...c)+.176,losa=(c,a,b2,l,w,col)=>k.piso([Q(c,a,b2),Q(c,a,b2+w),Q(c,a+l,b2+w),Q(c,a+l,b2)],col,suelo)
  if(n===2)for(let i=0;i<7;i++)for(let j=0;j<5;j++)if((i+j)%2)losa(o,-i*.62,j*.62,.62,.62,ladrillo)
  for(const L of lados)for(const d of [-17.2,-23])losa(L.q(d),0,-3.2,.55,6.4,ladrillo)
  yield
 }
 if(b.g&&mats&&n){
  const autos=buses.filter(()=>id===CELDAS[0]&&autoReal('padron',false)).map(q=>[...q.p,q.a,.188,'padron',0x2f8a3c,q.fino])
  if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,null,'Alimentadores del Portal del Norte')
 }
 yield
}
