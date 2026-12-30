// Parques de Las Cruces, El Guavio y Eduardo Santos y Plaza España según la aérea: plazoletas de adoquín, islas de pasto, coliseos,
// canchas sintéticas y juegos. También abre tres calles que mueren contra la Séptima peatonal y el Parque Santander:
// el bordillo les daba la vuelta y las cerraba con una losa levantada.
import {tools} from './parquesSalitre.js'
import {cancha,explanada} from './predioPolicia.js'
import {dibujarParques} from './parques.js'
import {taller,P} from './centroHitos.js'
import {caras,orienta,serie} from './candelariaIglesias.js'
const {hypot,cos,sin,PI,abs,min,max}=Math
const LAD='ladrilloFoto',adoquin='#c8a693',claro='#cbbfac',pasto='#7faa5e'
const disco=(x,z,r,n=18)=>Array.from({length:n},(_,i)=>{const a=i*2*PI/n;return [x+cos(a)*r,z+sin(a)*r]})
// Franja de ancho w a lo largo de una línea, como polígonos sueltos.
const franja=(l,w)=>l.slice(1).map(([x,z],i)=>{const [a,c]=l[i],u=x-a,v=z-c,m=hypot(u,v),p=-v/m*w/2,q=u/m*w/2;return [[a+p,c+q],[x+p,z+q],[x-p,z-q],[a-p,c-q]]})
// Remates: la calle, el corte en x donde acaba su bordillo y el piso que empata con lo peatonal.
const remates={
 '7_36':[{cap:[1748.5,9135.8],corte:1763.4,piso:[[1744.8,9131.6],[1763.6,9133],[1763.6,9141.1],[1744.4,9139.6]],color:'#c8c8c6',m:'paving'}],
 '7_35':[{cap:[1750.5,8908.1],corte:1766,piso:[[1748.8,8904.2],[1766.2,8905.5],[1766.2,8913.2],[1748.4,8911.9]],color:'#c4c3c0',m:'paving'}],
 '7_33':[{cap:[1885.9,8361],corte:1901,piso:[[1883.6,8357],[1901.2,8357.8],[1901.2,8365.9],[1883.2,8365.2]],color:adoquin,m:'pavers'}]
}
const coliseos={'8_41':2220877409,'1_38':2218927699}
// El coliseo nuevo de Las Cruces quedó al norte del que trae el catastro.
const cruces=[[2003,10282],[2035.6,10288],[2028,10322],[1996,10314.8]],santos=[[275.9,9652.4],[311.7,9649.1],[314.8,9682.4],[279,9685.7]]
export const sustituye=(id,celda)=>coliseos[celda]===id
export const celdasParques=[...Object.keys(coliseos),'10_38','2_35',...Object.keys(remates)]
const parques={
 '8_41':{
  pisos:[
   [[[1981,10264],[2003,10259.4],[2021,10253.6],[2023,10246],[2027.4,10246],[2027,10262],[2020.5,10276.6],[1981,10271]],'pavers',adoquin],
   [[[2047.6,10271.6],[2079.4,10271.6],[2079.4,10319.4],[2047.6,10319.4]],'pavers',adoquin],
   ...franja([[2048,10321.8],[2027,10325.4],[1999,10323.6]],3).map(q=>[q,'pavers',adoquin]),
   ...franja([[2027.2,10262],[2040,10268],[2047.8,10274]],2.6).map(q=>[q,'pavers',adoquin]),
   [disco(2034.5,10272,8,24),'paving','#d8d4c8'],
   [disco(1992.4,10326.4,4.2),'solid','#6d83a3']
  ],
  canchas:[['sintetica',[[2050.4,10315.4],[2076.2,10315.4],[2076.4,10274.6],[2051.2,10274.6]]]],
  muebles:[...[0,1,2,3,4,5].map(i=>['gym',2034.5+cos(i*PI/3)*5.4,10272+sin(i*PI/3)*5.4,-i*PI/3,i]),['juego',1992.4,10326.4,.3],['banca',2006,10258.2,.25],['banca',2016,10275,.12,1],['banca',2023.8,10268,1.1],['luz',2024,10258.6,.8],['luz',2045.6,10296,0],['luz',2030,10327.6,.2],['cesta',2009.6,10257.2,0],['cesta',2045.6,10300,0]]
 },
 '10_38':{
  pisos:[
   [[[2597,9590],[2602,9590],[2602.6,9608.6],[2612.4,9610.4],[2622,9620],[2627,9634],[2635,9655],[2636.6,9671],[2612,9682.8],[2590,9690.4],[2580,9691.4],[2579.6,9680],[2576.4,9661],[2575.8,9640],[2570,9632],[2570,9622],[2578,9614],[2590,9612.6],[2597,9608.8]],'pavers',adoquin],
   [[[2572.4,9620.4],[2580,9619.6],[2586,9630],[2587.6,9635.4],[2576.4,9635.4]],'grass',pasto],
   [[[2577,9636.4],[2584,9636.4],[2585,9651],[2577.4,9651]],'solid','#47635c'],
   [[[2578.4,9653.2],[2590,9650.4],[2591,9661],[2586,9674.6],[2582.4,9675]],'grass',pasto],
   [[[2592,9619.6],[2602,9617],[2613,9629.6],[2613,9640],[2602,9652],[2597,9650.6],[2592.4,9637]],'grass',pasto],
   [[[2606,9611.6],[2613.6,9613],[2618.6,9621],[2612,9624]],'grass',pasto],
   [[[2618,9640],[2624,9650],[2627,9665],[2620,9673],[2610,9674],[2603.4,9665],[2608,9650]],'grass',pasto]
  ],
  encima:[[[[2593.6,9623.4],[2601,9622.6],[2610.6,9632],[2609.8,9637],[2601,9647.6],[2598.2,9646.6],[2597,9636]],'solid','#7c8ca8'],
   [[[2609.4,9652.4],[2619.4,9651.4],[2621,9664.6],[2611,9665.8]],'paving',claro],
   ...[[2580.4,9640.2,1.7,'#8fae9c'],[2582,9645,1.4,'#b9a25c'],[2580.2,9648.6,1.3,'#7e95ab']].map(([x,z,r,c])=>[disco(x,z,r,12),'solid',c])],
  canchas:[],
  // Jardineras redondas con árbol o estatua: [x, z, radio].
  redondas:[[2596,9674.4,4.4],[2615.2,9658.6,1.6]],
  muebles:[['juego',2581,9643.6,.1],['juego',2603.4,9634.6,.7,1],['banca',2589.4,9643,1.6],['banca',2592.6,9658,1.6,1],['banca',2604.4,9614.4,.7],['banca',2612.6,9650.4,.1],['luz',2588.8,9628,0],['luz',2593.8,9666,0],['luz',2625,9636,1.2],['luz',2601,9606,0],['cesta',2590.8,9654,0],['cesta',2606.6,9617.4,0]]
 },
 '1_38':{
  pisos:[
   [[[259.4,9589.4],[345,9589.4],[341,9596],[292.4,9596],[293,9638.6],[265.6,9641.6]],'pavers',adoquin],
   [[[313,9638],[340.6,9634],[344,9650],[333,9654],[327,9657.6],[315.6,9655]],'pavers',adoquin],
   ...franja([[293,9640],[313.4,9642]],3).map(q=>[q,'pavers',adoquin]),
   [[[241.4,9655],[243.4,9661.4],[250,9663.6],[262.6,9662.6],[264.2,9655],[263.4,9636.4],[259.6,9631.4],[253.4,9631.6],[249.4,9635.6]],'paving','#8f8b82']
  ],
  encima:[[[[243.4,9654.6],[245,9659.6],[250.6,9661.6],[261,9660.8],[262.2,9654.6],[261.6,9637.4],[258.6,9633.6],[254.2,9633.8],[251,9637]],'solid','#c9beb4']],
  canchas:[['sintetica',[[261.3,9594.6],[285.6,9591.3],[291.3,9634.2],[266.9,9637.5]]]],
  muebles:[['banca',322,9641.6,0],['banca',334,9640,.1,1],['banca',318,9652.6,1.4],['luz',328,9646,.4],['luz',296,9643.4,0],['cesta',325,9641.4,0],['gym',336,9647,.2],['gym',338.6,9643.6,1.4,2]]
 }
}
// Plaza España, del lado de la Carrera 18: el pasto del mapa quedaba a ras del adoquín y salía en astillas.
parques['2_35']={
 retirar:true,
 pisos:[
  [[[384,8757.2],[399,8758.4],[402,8760.4],[443.4,8763],[445.4,8727.4],[478.6,8730.4],[472.6,8794],[443.6,8791.4],[441,8772],[384,8767]],'paving','#c9b7a5'],
  [[[405,8724.6],[445.2,8730],[443.2,8760.4],[401.8,8757.8]],'paving','#a6a7a2'],
  [[[384,8725.5],[402.7,8727.6],[399.2,8756.6],[384,8754.9]],'grass',pasto],
  [[[384,8822.7],[389.7,8823.1],[387,8861],[384,8860.8]],'grass',pasto],
  [[[439.5,8794.1],[468.9,8796.1],[463.6,8868],[434.2,8866.1]],'grass',pasto]
 ],
 canchas:[],
 redondas:[[473.6,8834.6,1.8]],
 muebles:[...[0,1,2,3,4,5].flatMap(i=>[['banca',402.6-i*.5,8800+i*10,PI/2,i],['banca',428.4-i*.5,8802+i*10,-PI/2,i+1]]),['luz',398.6,8792,0],['luz',470.4,8798,0],['luz',431,8864,0],['luz',446.6,8764.6,0],['cesta',404.4,8806,0],['cesta',427.6,8848,0]]
}
const enRing=(r,x,z)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const medio=r=>[r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length]
// El bordillo que da la vuelta en la punta se parte en dos, uno por cada lado, y ambos acaban en el corte (d[4] llega en decímetros).
export function abrirRemate(lineas,{cap,corte}){
 const X=corte*10
 return lineas.flatMap(l=>{
  if(!l.some(([x,z])=>hypot(x/10-cap[0],z/10-cap[1])<1.5))return [l]
  const o=[];let q=[]
  l.forEach((p,i)=>{
   const a=l[i-1],cerca=abs(p[1]/10-cap[1])<9,dentro=p[0]>=X||!cerca
   if(a){const antes=a[0]>=X||abs(a[1]/10-cap[1])>=9;if(antes!==dentro){const f=(X-a[0])/(p[0]-a[0]);if(f>0&&f<1)q.push([X,a[1]+(p[1]-a[1])*f])
    if(!dentro){o.push(q);q=[]}}}
   if(dentro)q.push(p)
  })
  o.push(q)
  return o.filter(r=>r.length>1)
 })
}
export function arboladoOnce(id,d){
 for(const r of remates[id]??[])d[4]=abrirRemate(d[4],r)
 const p=parques[id];if(!p)return
 if(id==='8_41')for(const e of d[1])if(e[0]===coliseos[id]){e[3]=cruces.map(q=>[...q]);e[4]=[]}
 // Las canchas que se dibujan aquí salen del mapa, y los árboles dejan libres pisos duros, canchas y coliseo.
 if(p.retirar)d[2]=d[2].filter(([t,r])=>t!==1)
 d[2]=d[2].filter(([t,r])=>!(t===4&&p.canchas.some(([,q])=>enRing(q,...medio(r)))))
 const duros=[...p.pisos.filter(q=>q[1]!=='grass').map(q=>q[0]),...p.canchas.map(q=>q[1]),...(id==='8_41'?[cruces]:id==='1_38'?[santos]:[])]
 const verdes=[...p.pisos,...p.encima??[]].filter(q=>q[1]==='grass').map(q=>q[0])
 d[3]=d[3].filter(([x,z])=>!duros.some(r=>enRing(r,x,z))||verdes.some(r=>enRing(r,x,z)))
}
export async function prepararCelda(){}
// El piso base va 16 cm por debajo del asfalto: los tres lados libres bajan en chaflán, sin escalón.
function bisel(k,{piso:[a,b,c,d],color,m}){
 const u=[(b[0]-a[0]),(b[1]-a[1])],l=hypot(...u),e=[u[0]/l,u[1]/l],n=[-e[1],e[0]],mas=(p,s,t)=>[p[0]+e[0]*s+n[0]*t,p[1]+e[1]*s+n[1]*t]
 const A=mas(a,-1.1,-1.1),B=mas(b,0,-1.1),C=mas(c,0,1.1),D=mas(d,-1.1,1.1),alto=(p,h)=>[p[0],h+k.cota(p)*(h>.1),p[1]]
 for(const [p,q,Q,R] of [[a,b,B,A],[c,d,D,C],[d,a,A,D]]){
  const t=[alto(p,.2),alto(q,.2),alto(Q,.03),alto(R,.03)],s=(t[1][0]-t[0][0])*(t[2][2]-t[0][2])-(t[1][2]-t[0][2])*(t[2][0]-t[0][0])
  if(s>0)t.reverse()
  k.b.face(m,t,color,t.flatMap(([x,,z])=>[(x%32)/2,(z%32)/2]))
 }
}
// La planta es casi un rectángulo: el marco va por el centro de las cuatro esquinas.
function plantaColiseo(q){
 const F=orienta(q[0],q[0],q[1]),w=hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),d=hypot(q[3][0]-q[0][0],q[3][1]-q[0][1]),c=medio(q)
 return {F,w,d,u:(c[0]-F.o[0])*F.ax[0]+(c[1]-F.o[1])*F.ax[1],v:(c[0]-F.o[0])*F.ay[0]+(c[1]-F.o[1])*F.ay[1]}
}
const huellas=new Map([[coliseos['8_41'],cruces],[coliseos['1_38'],santos]].map(([id,q])=>{const {F,u,v,w,d}=plantaColiseo(q),a=(w-1)/2,b=(d-1)/2;return [id,[[P(F,u-a,v-b),P(F,u+a,v-b),P(F,u+a,v+b),P(F,u-a,v+b)]]]}))
export const huellasCentro=id=>huellas.get(id)
function coliseo(k,q,o){
 const {F,u,v,w,d}=plantaColiseo(q)
 const y=max(...q.map(p=>k.altura(...p)))+.1,yb=min(...q.map(p=>k.altura(...p)))-.5
 k.caja(F,u,v,w-1,d-1,yb,y+3.2,LAD,'#b06a4c',null);k.caja(F,u,v,w-1,d-1,y+3.2,y+7,'solid',o.lamina,null)
 // Cubierta blanca en arco de lado a lado, con alero.
 const N=k.n===2?10:k.n?6:4,f=o.flecha,p=i=>{const s=-1+2*i/N;return [u+s*w/2,y+7+f*(1-s*s)]},en=(a,b,h)=>{const r=P(F,a,b);return [r[0],h,r[1]]},centro=en(u,v,y)
 for(let i=0;i<N;i++){const [a,h]=p(i),[e,g]=p(i+1);k.poli('solid',i%2&&k.n===2?'#d8dad7':'#e2e4e1',[en(a,v-d/2,h),en(e,v-d/2,g),en(e,v+d/2,g),en(a,v+d/2,h)],centro)
  for(const s of [-1,1])k.poli('solid','#c4c9c8',[en(a,v+s*(d/2-.5),y+6.9),en(e,v+s*(d/2-.5),y+6.9),en(e,v+s*(d/2-.5),g),en(a,v+s*(d/2-.5),h)],centro)}
 if(!k.n)return
 const C=caras(F,u,v,w-1,d-1)
 for(const e of ['n','s','e','o']){
  const [g,l]=C[e]
  serie(g,l,4.6,(t,i)=>{if(e===o.puerta&&abs(t-l/2)<3)return;k.panel(g,t-.9,t+.9,y+1.5,y+2.6,.05,'glass','#3a464b');if(k.n===2&&i%1===0)k.bloque(g,t+2.1,t+2.4,yb,y+6.9,0,.22,'cement','#a9a79f')})
  if(k.n===2)for(let h=3.8;h<6.8;h+=.6)k.panel(g,0,l,y+h,y+h+.1,.04,'solid','#7d8588')
  if(e===o.puerta){k.panel(g,l/2-2,l/2+2,y,y+2.8,.06,'solid','#2f3a3a');k.bloque(g,l/2-2.8,l/2+2.8,y+2.9,y+3.15,0,1.6,'cement','#c6c2b8')}
 }
}
export function* dibujar(b,t,n,d,altura,T){
 const k=tools(b,altura,T,n)
 for(const r of remates[t.id]??[])if(n){yield* explanada(k,r.piso,.2,r.color,r.m);bisel(k,r)}
 const p=parques[t.id];if(!p)return
 // Cada piso va dos milímetros por encima del anterior: las islas de pasto quedan sobre el adoquín.
 for(const [i,[q,m,c]] of p.pisos.entries())if(n||!i)yield* explanada(k,q,.205+(m==='pavers'||i===0?0:.014),c,m)
 if(n)for(const [q,m,c] of p.encima??[])yield* explanada(k,q,.236,c,m)
 for(const [tipo,q] of p.canchas)yield* cancha({...k,ground:(a,h,...r)=>k.ground(a,h+.02,...r),strip:(a,e,w,h,...r)=>k.strip(a,e,w,h+.02,...r)},[tipo,q])
 yield
 const s=taller(b,altura,T,n)
 if(t.id==='8_41')coliseo(s,cruces,{lamina:'#8f989b',flecha:2,puerta:'o'})
 if(t.id==='1_38')coliseo(s,santos,{lamina:'#a7adae',flecha:2.8,puerta:'n'})
 yield
 if(n)for(const [x,z,r] of p.redondas??[]){
  const h=altura(x,z);s.tubo(x,z,[[h-.4,r],[h+.6,r],[h+.6,r-.3]],n===2?16:8,LAD,'#b0785c',0);s.tubo(x,z,[[h+.55,r-.3],[h+.75,.01]],n===2?16:8,'solid','#5d8446',0)
  for(let i=0;i<(r>2?5:1);i++){const a=i*1.257,e=r>2?r*.55:0;s.tubo(x+cos(a)*e,z+sin(a)*e,[[h+.6,.35],[h+1.3,.6],[h+1.9,.01]],6,'solid','#4a7238')}
 }
 yield* dibujarParques(b,t.id,n,altura,p.muebles)
}
export function murosInstitucionales(id,rect){
 for(const [x,z,r] of parques[id]?.redondas??[]){rect(x,z,r*1.9,r*1.05,0);rect(x,z,r*1.05,r*1.9,0)}
}
