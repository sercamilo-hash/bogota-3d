// Occidente de Kennedy: Parque Cayetano Cañizares, Metro Banderas, la iglesia roja y el coliseo de Castilla, la parroquia
// Santa Bernardita, los colegios Gabriel Betancourt Mejía, Rodrigo de Triana y Saludcoop Calandaima, y la plaza Las Flores.
// Plantas de Construcción (Catastro) y OSM cotejadas con la aérea; fachadas de fotos. Lo que no se alcanza a ver va liso.
// Las canchas, los parques y las ventas del andén están en kennedyOccidenteParques.js.
import {marco,registro,piezas,rect,redondo,BRI,CON} from './hitosOccidentePiezas.js'
import {logoMetro,poner} from './almacenesMarcas.js'
import {altura} from './relieve.js'
import * as parques from './kennedyOccidenteParques.js'
import {reja,chocaReja} from './kennedyOccidenteParques.js'
import * as humedales from './kennedyOccidenteHumedales.js'
import {torres,porterias,vestirTorres} from './kennedyOccidenteTorres.js'
const {max,min,round,cos,sin,hypot,PI}=Math
const ladrillo='#a9604a',claro='#cda06c',concreto='#b4b0a4',vidrio=0x33424a,blanco='#e6e8e5',gris='#8d9092',negro='#22272a',teja='#8f4f3c'

// ---------- Piezas ----------
const cota=(m,puntos,mas=.22)=>()=>max(...puntos.map(p=>altura(...m.p(...p))))+mas
// El suelo baja varios metros de una punta a otra de estos edificios: lo que arranca en ZOC sigue hasta el piso más bajo.
const ZOC=-1.6
function hondo(k,cuerpos){
 const bajo=min(ZOC,...Object.values(cuerpos).flatMap(([a,b,c,d])=>[0,.5,1].flatMap(i=>[0,.5,1].map(j=>altura(...k.m.p(a+(b-a)*i,c+(d-c)*j))-k.base-.5))))
 const largo=(y,a)=>y<=ZOC?[bajo,a+y-bajo]:[y,a],{cara,prisma}=k
 k.cara=(p,q)=>{
  const f=cara(p,q),{pa,saliente}=f
  f.pa=(m,c,s,y,w,a,d,uv)=>pa(m,c,s,largo(y,a)[0],w,largo(y,a)[1],d,uv)
  f.saliente=(m,c,s,y,w,a,d,d0)=>saliente(m,c,s,largo(y,a)[0],w,largo(y,a)[1],d,d0)
  // Altura del andén frente a un punto de la cara.
  f.pie=(s,d=.5)=>.2-f.Q(s,0,d)[1]
  return f
 }
 k.prisma=(r,y0,...o)=>prisma(r,y0<=ZOC?bajo:y0,...o)
 return k
}
const esquinas=([a,b,c,d])=>[[a,c],[b,c],[b,d],[a,d]]
// Las cuatro caras de una caja, de la que mira al sur en adelante: sur, oriente, norte y occidente.
const caras=(k,[a,b,c,d])=>[k.cara([a,d],[b,d]),k.cara([b,d],[b,c]),k.cara([b,c],[a,c]),k.cara([a,c],[a,d])]
// Ventanas iguales repartidas en un tramo: hueco oscuro con marco. Lejos, una sola franja.
function ventanas(k,f,s0,s1,y,h,paso,w,marcoC='#cfd2cf',tono=vidrio){
 const n=max(1,round((s1-s0)/paso)),p=(s1-s0)/n
 if(!k.n)return f.pa('solid','#4c565b',s0,y,s1-s0,h,.03)
 for(let i=0;i<n;i++)f.vidriera(s0+p*i+(p-w)/2,y,w,h,.04,1.4,1.5,marcoC,tono)
}
// Pilastras y vigas a la vista, el esqueleto de concreto de estos edificios.
function esqueleto(k,f,H,paso,c=concreto,w=.4,vigas=[]){
 if(!k.n)return
 const n=max(1,round(f.L/paso))
 for(let i=0;i<=n;i++)f.pa(CON,c,min(f.L-w,max(0,f.L*i/n-w/2)),ZOC,w,H-ZOC,.05)
 for(const y of vigas)f.pa(CON,c,0,y,f.L,w,.055)
}
function disco(k,f,s,y,r,c,d,mat='solid'){
 const N=k.n===2?18:k.n?10:6;for(let i=1;i<N-1;i++)k.b.face(mat,[0,i,i+1].map(j=>f.Q(s+r*cos(j*2*PI/N),y+r*sin(j*2*PI/N),d)),c)
}
// Cubierta a dos aguas con la cumbrera a lo largo de u o de v, y sus dos hastiales.
function dosAguas(k,[a,b,c,d],y,sube,aLoLargo,techo,muro,mat='solid',alero=.5,hastial=BRI){
 const q=k.P,m=aLoLargo==='v'?(a+b)/2:(c+d)/2
 const [A,B,C,D]=[a-alero,b+alero,c-alero,d+alero]
 const planos=aLoLargo==='v'?[[[A,C,y],[m,C,y+sube],[m,D,y+sube],[A,D,y]],[[m,C,y+sube],[B,C,y],[B,D,y],[m,D,y+sube]]]
  :[[[A,C,y],[B,C,y],[B,m,y+sube],[A,m,y+sube]],[[A,m,y+sube],[B,m,y+sube],[B,D,y],[A,D,y]]]
 for(const p of planos)k.b.face(mat,p.map(t=>q(...t)).reverse(),techo)
 const tri=aLoLargo==='v'?[[[a,d],[b,d],[m,d]],[[b,c],[a,c],[m,c]]]:[[[b,d],[b,c],[b,m]],[[a,c],[a,d],[a,m]]]
 for(const [p,r,t] of tri){const w=hypot(r[0]-p[0],r[1]-p[1])/3;k.b.face(hastial,[q(...p,y),q(...r,y),q(...t,y+sube)],muro,[0,y/3,w,y/3,w/2,(y+sube)/3])}
}
// Cubierta a cuatro aguas.
function cuatroAguas(k,[a,b,c,d],y,sube,techo,alero=.6){
 a-=alero;b+=alero;c-=alero;d+=alero
 const w=min(b-a,d-c)/2,ancho=b-a>d-c,M=ancho?[[a+w,(c+d)/2],[b-w,(c+d)/2]]:[[(a+b)/2,c+w],[(a+b)/2,d-w]],[m,n]=M,P=(p,h)=>k.P(...p,h)
 const E=[[a,c],[b,c],[b,d],[a,d]].map(p=>P(p,y)),R=M.map(p=>P(p,y+sube))
 const g=ancho?[[E[1],E[0],R[0],R[1]],[E[2],E[1],R[1]],[E[3],E[2],R[1],R[0]],[E[0],E[3],R[0]]]:[[E[1],E[0],R[0]],[E[2],E[1],R[0],R[1]],[E[3],E[2],R[1]],[E[0],E[3],R[1],R[0]]]
 for(const f of g)k.b.face('solid',f,techo)
 return [m,n]
}
// Franjas de teja translúcida sobre un plano inclinado: u0→u1 es la caída, de y0 a y1.
function claraboyas(k,u0,u1,y0,y1,v0,v1,n,c='#8e999c'){
 if(k.n<2)return
 for(let i=0;i<n;i++){const v=v0+(v1-v0)*i/n,w=(v1-v0)/n*.3;k.b.face('solid',[k.P(u0,v,y0+.05),k.P(u0,v+w,y0+.05),k.P(u1,v+w,y1+.05),k.P(u1,v,y1+.05)],c)}
}
// Logo de almacenesMarcas en una cara de frente a la calle.
const logo=(k,f,dibujo,s,y,escala,d)=>poner(k.b,dibujo,(u,v,z)=>f.Q(u,v,d+z),s,y,escala)

// ---------- Coliseo Cayetano Cañizares ----------
// u hacia la Carrera 80 y v hacia el sur, desde la esquina noroccidental.
export const COLISEO=marco(-8032,10460.6,.9563,.2924)
const cuerposColiseo={nave:[0,46,0,67],taquilla:[46,49,13,21]}
// Se pasa por debajo de la arcada y hasta la puerta del coliseo, entre las columnas.
const chocaColiseo={nave:[0,43.8,0,67],locales:[43.8,44.45,11.8,67],medio:[43.8,46,11.8,21.4],norte:[43.8,46,0,1.2],taquilla:[46,49,13,21]},columnasColiseo=Array.from({length:9},(_,i)=>[45.3,67-min(45,i*5.7)-.3,1.65,.6])
function* coliseo(k){
 const H=10.2,N=cuerposColiseo.nave,[S,O,No,W]=caras(k,N)
 for(const f of [S,No,W]){
  f.pa(BRI,ladrillo,0,ZOC,f.L,H-ZOC);esqueleto(k,f,H,f===W?11.2:9.2,concreto,.45,[H-.5])
  if(k.n)ventanas(k,f,2,f.L-2,7.2,1.3,f===W?11.2:9.2,6.4)
 }
 // El hastial sigue el techo a dos aguas.
 dosAguas(k,N,H,2.5,'v',blanco,ladrillo)
 claraboyas(k,3.5,19,H+.35,H+2.05,14,52,20);claraboyas(k,27,42.5,H+2.05,H+.35,14,52,20)
 yield
 // Fachada a la avenida: locales entre columnas, franja verde azul, y al norte el muro ciego con el ojo de buey y la entrada.
 O.pa(BRI,ladrillo,0,5.7,55.2,H-5.7);O.pa(BRI,ladrillo,45.6,ZOC,9.6,5.7-ZOC);O.pa(BRI,ladrillo,55.2,4,O.L-55.2,H-4);O.pa(BRI,ladrillo,65.8,ZOC,O.L-65.8,4-ZOC)
 O.vano(CON,concreto,0,-2.4,45.6,8.1,1.6);O.pa('solid','#5c6a6c',0,ZOC,45.6,3.1-ZOC,-1.55);O.pa(CON,concreto,0,3.1,45.6,.7,-1.4)
 O.vidriera(0,3.8,45.6,1.9,-1.5,2.8,1.9,'#d6d9d6',0x3f8f8c)
 if(k.n){
  for(let i=0;i<=8;i++)O.saliente(CON,concreto,min(45,i*5.7),ZOC,.6,5.7-ZOC,.12,-1.5)
  if(k.n===2)for(let i=0;i<8;i++)O.puerta(i*5.7+1.3,O.pie(i*5.7+3),3.6,2.5,-1.45,i%3?2:4)
  ventanas(k,O,3,45,7.7,1.1,5.7,1.1)
  for(const s of [45.9,54.6,66.4])O.pa(CON,concreto,s,ZOC,.5,H-ZOC,.06)
  O.pa(CON,concreto,0,H-.4,O.L,.4,.07)
 }
 O.vano(BRI,ladrillo,55.2,-1,10.6,5,2.2,'#6d6a62');O.pa('solid','#52231f',55.2,ZOC,10.6,4-ZOC,-2.15)
 if(k.n===2)for(let i=1;i<6;i++)O.pa('solid','#3a1815',55.2+i*1.77,-.4,.07,4.4,-2.1)
 O.saliente(CON,concreto,54.6,4,12.3,.9,2.4)
 disco(k,O,60.5,7.4,1.75,'#1d2428',.05);if(k.n)O.pa('solid','#8b9498',58.8,7.15,3.4,.5,.07)
 yield
 // Taquilla: cubo de ladrillo con remate de concreto y ventana redonda.
 const T=cuerposColiseo.taquilla;k.prisma(rect(...T),ZOC,6.6,BRI,ladrillo,'#a7a398')
 const f=k.cara([49,21],[49,13]);f.pa(CON,'#c4bfb0',0,5,8,1.6,.04);disco(k,f,4,5.7,.62,'#1d2428',.07);if(k.n)for(let i=0;i<3;i++)f.vidriera(1+i*2.4,1.3,.8,.8,.05,1,1)
}

// ---------- Centro comunitario del parque ----------
export const COMUNAL=marco(-8057,10543,.9563,.2924)
const cuerposComunal={norte:[1.7,21.3,.6,25.6],nave:[-1.8,26,35,70],oriente:[32,54,27.8,47.5],pabellon:[32.5,54,50.8,70.5],sur:[1.4,20.5,76,97],salon:[25.6,54.4,76.4,114],puente:[2,54,25.6,35],patio:[26,32.5,35,76.4],paso:[1.4,54,70,76.4]}
function* comunal(k){
 const muro=(caja,h,pasos)=>{
  for(const f of caras(k,caja)){
   f.pa(BRI,ladrillo,0,ZOC,f.L,h-ZOC);f.pa(CON,concreto,0,h-.45,f.L,.45,.05)
   if(!k.n)continue
   f.pa(CON,concreto,0,3.1,f.L,.35,.05);if(f.L>8){ventanas(k,f,1.2,f.L-1.2,1,1.6,pasos,2.6);if(h>5.5)ventanas(k,f,1.2,f.L-1.2,4.1,1.1,pasos,2.6)}
  }
 }
 const C=cuerposComunal
 for(const n of ['puente','patio','paso']){k.prisma(rect(...C[n]),ZOC,3.6,BRI,ladrillo,'#9b9a93')}
 // Pérgolas sobre los pasillos.
 if(k.n===2)for(let i=0;i<14;i++)k.caja('solid','#d3d4cf',29.2,37+i*2.7,6.2,.22,3.6,.25)
 yield
 for(const [n,h,eje] of [['norte',5.4,'v'],['nave',6.2,'v'],['salon',6.8,'v']]){muro(C[n],h,5.6);dosAguas(k,C[n],h,1.5,eje,blanco,ladrillo);yield}
 for(const [n,h] of [['oriente',6],['pabellon',6],['sur',5.4]]){muro(C[n],h,5.2);cuatroAguas(k,C[n],h,1.9,blanco,.4);yield}
 // Parqueadero entre el edificio y la Carrera 80, con sus cupos en amarillo.
 k.piso(56.5,68.5,31,108,'#a3a3a6','road',.205)
 if(k.n===2)for(let v=32;v<108;v+=2.55)k.b.face('solid',[k.S(63.4,v,.212),k.S(63.4,v+.12,.212),k.S(68.2,v+.12,.212),k.S(68.2,v,.212)],'#c9a23a')
 // Entrada hacia el parqueadero.
 const f=k.cara([54,76.4],[54,70.5]),y=f.pie(3);f.pa('solid','#30383b',.8,y,4.3,2.8,.05);if(k.n===2)f.puerta(1,y,3.9,2.6,.08,4);f.saliente(CON,concreto,.2,2.9,5.5,.4,1.6)
}

// ---------- Metro Banderas ----------
// u sigue la fachada norte hacia el oriente; el frente de la Avenida de Las Américas es v=56.
export const METRO=marco(-6947.5,9119.5,.9373,-.3486)
const cuerposMetro={nave:[0,60.5,0,56],anexo:[-17.5,-1.4,13,34]}
function* metro(k){
 const bloque='#a9aaa6',rojo='#b3262c',H=9.6,N=cuerposMetro.nave
 for(const [i,f] of caras(k,N).entries()){
  f.pa(CON,i>1?'#c9cac6':bloque,0,ZOC,f.L,H-ZOC)
  // Banda metálica inclinada en el remate, al frente y al oriente.
  if(i<2){k.b.face('solid',[f.Q(-.3,7.6,.25),f.Q(f.L+.3,7.6,.25),f.Q(f.L+.3,H+.7,.9),f.Q(-.3,H+.7,.9)],rojo);k.b.face('solid',[f.Q(-.3,H+.7,.9),f.Q(f.L+.3,H+.7,.9),f.Q(f.L+.3,H+.7,0),f.Q(-.3,H+.7,0)],'#8e1f24');k.b.face('solid',[f.Q(-.3,7.6,0),f.Q(f.L+.3,7.6,0),f.Q(f.L+.3,7.6,.25),f.Q(-.3,7.6,.25)],'#7d1b20')}
  if(!k.n||i>1)continue
  f.saliente(CON,'#bcbdb8',0,3.35,f.L,.75,.18)
  const n=round(f.L/7)
  for(let j=0;j<=n;j++)f.pa(CON,'#bcbdb8',min(f.L-.45,j*f.L/n),ZOC,.45,5,.12)
  // Persianas de ventilación bajo la viga, menos donde va la entrada.
  for(let j=0;j<n;j++){
   const s=j*f.L/n+.6,w=f.L/n-.75;if(!i&&(j===0||j===1))continue
   f.pa('solid','#3a4043',s,2.2,w,1.1,.05);if(k.n===2)for(let q=0;q<5;q++)f.saliente('solid','#7d8386',s,2.28+q*.21,w,.05,.13,.05)
  }
  yield
 }
 const f=k.cara([0,56],[60.5,56])
 // Entrada al parqueadero en la esquina, con su letrero naranja; al centro, el ventanal alto.
 f.pa('solid','#26292b',1,ZOC,6.2,2.9-ZOC,.06);if(k.n===2)for(let i=0;i<14;i++)f.pa('solid','#8b9093',1.1+i*.44,0,.04,2.9,.1)
 if(k.n)f.saliente('solid','#d98330',.6,2.95,11,1,.4)
 f.pa('solid','#2b3135',30,4.7,14,2.8,.05);if(k.n)f.vidriera(30,4.7,14,2.8,.06,2.3,.95,'#c7cac8')
 // Puertas del almacén bajo una marquesina roja.
 f.pa('solid','#23282b',46,ZOC,8,3-ZOC,.07);if(k.n)f.puerta(46.4,f.pie(50),7.2,2.6,.1,6);f.saliente('solid',rojo,45.2,3.05,9.6,.5,2.2)
 if(k.n)logo(k,f,logoMetro(k.n),50,5.1,1.25,.12)
 const e=k.cara([60.5,56],[60.5,0]);if(k.n)logo(k,e,logoMetro(k.n),8,4.9,1.3,.12)
 yield
 dosAguas(k,N,H,1.1,'u','#b9bcba',bloque,'solid',0,CON)
 if(k.n===2)for(let i=0;i<7;i++)for(const v of [9,19,37,47])k.b.face('solid',[[0,0],[1,0],[1,3],[0,3]].map(([a,b])=>k.P(5+i*8+a,v+b,H+1.1*(1-Math.abs(v+b-28)/28)+.05)).reverse(),'#e9eeee')
 k.prisma(rect(...cuerposMetro.anexo),ZOC,5.2,CON,'#c9cac6','#a5a8a6')
 // Tanque de agua blanco junto al anexo.
 k.barra('solid','#dcdedb',[-6,8,-.6],[-6,8,4.6],4,k.n===2?16:8);k.tapa(redondo(-6,8,4,k.n===2?16:8),4.6,'solid','#eceeeb')
}

// ---------- Iglesia Jesús Amor Misericordioso, en Castilla: muros rojos sobre la Carrera 78 ----------
export const ROJA=marco(-6801,8373,.9912,-.1323)
const cuerposRoja={norte:[2,40,0,15.6],oeste:[-1,14,17,38.4],centro:[14,26,18.5,36],este:[26,39.6,17,39.4],union:[2,40,15.6,18.5]}
function* roja(k){
 const rojo='#75302d',techo='#743029',C=cuerposRoja
 const caja=(n,h)=>{for(const f of caras(k,C[n])){f.pa('solid',rojo,0,ZOC,f.L,h-ZOC)}}
 caja('norte',5);dosAguas(k,C.norte,5,2.6,'u','#7d5f56',rojo,'solid',.5,'solid')
 caja('union',3.6);k.tapa(rect(...C.union),3.6,'solid','#a2796a');yield
 // Ala de dos pisos con ventanas blancas arriba y alero de teja a media altura.
 caja('oeste',6.4);cuatroAguas(k,C.oeste,6.4,2.2,techo)
 caja('centro',5.6);k.tapa(rect(...C.centro),5.6,'solid','#b07a62');yield
 // Salón grande: la culata lisa que se ve desde la Calle 7F.
 caja('este',8.2);cuatroAguas(k,C.este,8.2,2.4,'#833730',.4)
 if(!k.n)return
 const [S,,,W]=caras(k,C.oeste),V=(f,s0,s1)=>{
  ventanas(k,f,s0,s1,3.9,1.5,3.8,2.3,'#e4e2da')
  k.b.face('solid',[f.Q(0,3,1.5),f.Q(f.L,3,1.5),f.Q(f.L,3.65,0),f.Q(0,3.65,0)],techo);k.b.face('solid',[f.Q(0,3,0),f.Q(f.L,3,0),f.Q(f.L,3,1.5),f.Q(0,3,1.5)],'#5e2c28')
  f.pa('solid','#e2ded2',.5,1.25,f.L-1,1.4,.05);if(k.n===2)for(let s=1.6;s<f.L-.6;s+=1.1)f.pa('solid',rojo,s,1.25,.14,1.4,.07)
 }
 V(S,.6,S.L-.6);V(W,.6,W.L-.6);yield
 const c=k.cara([14,36],[26,36]);c.pa('solid','#4a2622',4.2,0,3.6,2.9,.05);if(k.n===2)for(let i=0;i<4;i++)c.pa('solid','#6d3a33',4.3+i*.88,.1,.76,2.7,.08);ventanas(k,c,.6,11.4,3.7,1.2,4,2)
 // Dos torres delgadas y la cúpula oscura sobre el ala.
 for(const [u,v,h] of [[1.2,17.8,9.6],[25,18.2,9]]){k.prisma(rect(u-.7,u+.7,v-.7,v+.7),4,h,'solid',rojo,rojo);k.prisma(rect(u-.95,u+.95,v-.95,v+.95),h,h+.35,'solid','#6e2d29','#6e2d29')}
 const N=8,r=2.3,y=7.6,p=redondo(6.6,27.6,r,N);k.prisma(p,6.6,y,'solid','#3f4547',null);for(let i=0;i<N;i++)k.b.face('solid',[k.P(...p[i],y),k.P(...p[(i+1)%N],y),k.P(6.6,27.6,y+1.9)],'#33393b')
}

// ---------- Coliseo del Polideportivo Castilla ----------
export const CASTILLA=marco(-6653,8100.5,1,0)
const cuerposCastilla={nave:[0,31,0,34.5]}
function* coliseoCastilla(k){
 const ocre='#ab7d24',verde='#2f6b41',c='#9b9d99',H=7.4,N=cuerposCastilla.nave
 for(const [i,f] of caras(k,N).entries()){
  const hastial=i%2===0
  f.pa(CON,ocre,0,ZOC,f.L,H-ZOC);f.pa('solid',verde,hastial?f.L*.42:0,.05,hastial?f.L*.42:f.L,2.7,.03)
  esqueleto(k,f,H,hastial?5.2:5.75,c,.4,[2.75,5.1,H-.35])
  if(!hastial&&k.n)ventanas(k,f,.6,f.L-.6,5.6,1.2,5.75,4.4)
  yield
 }
 dosAguas(k,N,H,3.3,'v',blanco,ocre,'solid',.5,CON);claraboyas(k,2,15,H+.3,H+3.1,2,33,6,'#cfd4d3')
 // Puertas al oriente, bajo el pórtico amarillo.
 const f=k.cara([31,34.5],[31,0]),y=f.pie(17);f.pa('solid','#2a2f31',15,y,4.5,2.6,.06);if(k.n===2)f.puerta(15.2,y,4.1,2.4,.1,4);f.saliente('solid','#d5a62f',14,2.7,6.5,.35,1.6)
}

// ---------- Parroquia Santa Bernardita ----------
// u sigue la Calle 6 hacia el oriente.
export const BERNARDITA=marco(-8703,8775,.9426,.3338)
const cuerposBernardita={templo:[8,31,.5,26],ala:[15,31.5,-6.5,.5],salon:[33.2,47.8,6.6,28.5],aulas:[53,64.5,-2.5,36],enlace:[47.8,53,6.6,18]}
function* bernardita(k){
 const b='#a8745a',C=cuerposBernardita,puertaC='#a08c55'
 // Templo de muro bajo y cubierta grande, con linterna.
 k.prisma([[8,19],[8,7],[14,.5],[31,.5],[31,26],[15,26]],ZOC,4.4,BRI,b,null)
 const c=[19.5,13],R=[[7.4,19.4],[7.4,6.6],[13.6,-.1],[31.6,-.1],[31.6,26.6],[14.6,26.6]],y=4.4
 for(let i=0;i<6;i++)k.b.face('solid',[k.P(...R[(i+1)%6],y),k.P(...R[i],y),k.P(...c,9.2)].reverse(),i%2?'#62676a':'#6b7073')
 if(k.n)k.tapa([[8,19],[8,7],[14,.5],[31,.5],[31,26],[15,26]],4.4,'solid','#3a3f41',true)
 const W=k.cara([8,7],[8,19]);if(k.n)ventanas(k,W,1,11,1.4,1.9,3.4,1.5,'#e6e4dc')
 yield
 // Cuerpo de dos pisos a la calle, con el hastial del óculo y la cruz.
 for(const f of caras(k,C.ala))f.pa(BRI,b,0,ZOC,f.L,7.6)
 const f=k.cara([31.5,-6.5],[15,-6.5]);dosAguas(k,C.ala,6,.9,'u','#75594e',b,'solid',.4)
 k.b.face('solid',[f.Q(9.5,6,.06),f.Q(16.5,6,.06),f.Q(13,8.7,.06)],b);for(const [p,q] of [[[9.3,6],[13,8.85]],[[13,8.85],[16.7,6]]])k.b.rod('solid','#e9e6dc',f.Q(...p,.1),f.Q(...q,.1),.13,.13,4)
 disco(k,f,13,7.1,.62,'#2b3235',.1);if(k.n){disco(k,f,13,7.1,.75,'#e2ddd0',.08)
  ventanas(k,f,.6,9,3.5,1.6,2.8,2.2,'#e6e4dc');ventanas(k,f,9.6,16.2,3.5,1.6,3.3,2.2,'#e6e4dc')
  for(let i=0;i<5;i++)if(i!==2)f.vidriera(1+i*3.2,1,1.3,1.1,.05,.45,.6,'#f0efe9')
  f.pa('solid','#e9e8e2',7.2,0,1.3,2.3,.05);k.b.rod('solid','#6b4a34',f.Q(7.4,6,.25),f.Q(7.4,9.4,.25),.1,.1,4);k.b.rod('solid','#6b4a34',f.Q(6.5,8.5,.25),f.Q(8.3,8.5,.25),.1,.1,4)}
 yield
 for(const f of caras(k,C.salon)){f.pa(BRI,b,0,ZOC,f.L,7.2);if(k.n)ventanas(k,f,1,f.L-1,2.6,1.5,3.6,2)}
 dosAguas(k,C.salon,5.6,1.3,'v','#dfe1dc',b)
 for(const f of caras(k,C.aulas)){f.pa(BRI,'#a9674c',0,ZOC,f.L,7.4);if(k.n){f.pa(CON,concreto,0,2.75,f.L,.3,.04);for(const y of [.9,3.6])ventanas(k,f,.8,f.L-.8,y,1.4,3.4,2.2)}}
 k.tapa(rect(...C.aulas),5.8,'solid','#8c8f8e');k.prisma(rect(...C.enlace),ZOC,3,BRI,b,'#8f928f')
 // Tapia del atrio con el portón, por la Calle 6.
 const t=k.cara([53,-6],[31.5,-6]);t.pa(BRI,b,0,ZOC,12,4);t.pa('solid',puertaC,12.2,-.2,4,2.9,-.02);t.pa(BRI,b,16.4,ZOC,t.L-16.4,4)
 const u=k.cara([31.5,-5.8],[53,-5.8]);u.pa(BRI,b,0,ZOC,u.L-16.4,4);u.pa('solid',puertaC,u.L-16.2,-.2,4,2.9);u.pa(BRI,b,u.L-12,ZOC,12,4);k.tapa(rect(31.5,53,-6,-5.8),2.4,'solid',concreto)
}

// ---------- IED Gabriel Betancourt Mejía ----------
// u sigue la Calle 6A hacia el suroriente; la calle queda en v positivo.
export const BETANCOURT=marco(-8703,8448,.8988,.4384)
const cuerposBetancourt={primaria:[2.5,34,-8.2,3],bisagra:[34,47,-13,-1.5],aulas:[47,107.5,-8,5.4],norte:[4.3,44,-53,-41],medio:[33,45,-41,-31],oriente:[105,134,-38,-25],plataforma:[108.5,140,-23,5.8],torre:[-4.8,.8,-9.3,-3.7]}
function* betancourt(k){
 const b='#a87d60',C=cuerposBetancourt,H=7.2
 // Dos pisos de aulas entre pórticos de concreto: antepecho calado abajo y corredor abierto arriba.
 const aulas=(caja,abiertas)=>{
  for(const [i,f] of caras(k,caja).entries()){
   if(i%2){f.pa(BRI,b,0,ZOC,f.L,H-ZOC);esqueleto(k,f,H,f.L,concreto,.45,[3.4,H-.45]);continue}
   f.pa(BRI,b,0,ZOC,f.L,H-ZOC)
   if(abiertas.includes(i)){f.pa('solid','#343a3c',0,4.6,f.L,2.1,.02);f.pa('solid','#4b5053',0,1.1,f.L,1.7,.02)}else if(k.n)for(const y of [1.1,4.6])ventanas(k,f,.5,f.L-.5,y,1.7,5.4,4.2)
   esqueleto(k,f,H,5.4,concreto,.5,[3.1,H-.5])
   // Celosía de bloque calado en la planta baja.
   if(k.n===2&&abiertas.includes(i))for(let s=.6;s<f.L-.5;s+=.9)f.pa(CON,'#a49f92',s,1.1,.42,1.7,.045)
  }
 }
 aulas(C.primaria,[0]);k.tapa(rect(...C.primaria),H,'solid','#c9d2d1');yield
 aulas(C.aulas,[0]);dosAguas(k,C.aulas,H,1.1,'u','#d3dad9',concreto,'solid',.2,CON);yield
 aulas(C.bisagra,[]);k.tapa(rect(...C.bisagra),H,'solid','#a5a49c')
 aulas(C.norte,[2]);dosAguas(k,C.norte,H,1,'u','#5d9db0',concreto,'solid',.3,CON);yield
 aulas(C.medio,[]);k.tapa(rect(...C.medio),H,'solid','#6ba3b3')
 aulas(C.oriente,[0]);dosAguas(k,C.oriente,H,1,'u','#cfd8d8',concreto,'solid',.3,CON);yield
 // Torre redonda de ladrillo en la esquina.
 const N=k.n===2?18:9;k.prisma(redondo(-2,-6.5,2.8,N),ZOC,9.2,BRI,b,'#a5a49c')
 // Plataforma de ladrillo y muro pintado hacia la calle: manchas de color, no la obra de nadie.
 k.prisma(rect(...C.plataforma),ZOC,.95,BRI,b,'#b0573f')
 const f=k.cara([-4.8,-9.3],[2.5,-9.3]);f.pa('solid','#2b3a45',0,0,7.2,4.6,.02)
 const m=k.cara([2.5,3],[14,3]);m.pa('solid','#26323b',.2,.05,11,2.9,.08)
 if(k.n)for(const [s,y,r,c] of [[1.8,1.4,1,'#3f8f8a'],[4.3,1.9,.8,'#d0803a'],[6.4,1.2,.95,'#7b4a86'],[8.7,1.8,1,'#4f9a58'],[10.2,1,.7,'#c9a33a']])disco(k,m,s,y,r,c,.1)
}
// Auditorio redondo, al oriente de la plataforma.
function* auditorio(k){
 hondo(k,{r:[-11,11,-11,11]})
 const N=k.n===2?28:14,R=11.2;for(let i=0,p=redondo(0,0,R,N);i<N;i++){
  const f=k.cara(p[i],p[(i+1)%N]);f.pa(BRI,'#a87d60',0,ZOC,f.L,6.6);f.pa(CON,concreto,0,4.6,f.L,.6,.04);if(k.n&&i%2)f.vidriera(.3,2.6,f.L-.6,1.6,.04,2,1.6)
  k.b.face('solid',[k.P(...p[i],5.2),k.P(...p[(i+1)%N],5.2),k.P(0,0,7.6)],i%2?'#dfe5e4':'#d3dad9')
 }
}

// ---------- IED Rodrigo de Triana ----------
// u hacia la Avenida Ciudad de Cali y v hacia el sur.
export const TRIANA=marco(-9478,9453,.9026,.4305)
const cuerposTriana={norte:[5.6,33.8,-.4,12],occidente:[5.6,15,12,57.7],patio:[15,38.6,12,57.7],medio:[38.6,52.2,9.5,27.8],frente:[47.6,57,27.8,55.6],sur:[40.5,56.8,55.6,78.4],anexo:[37,40.5,68.7,78.4]}
function* triana(k){
 const franja='#d9942c',H=6.8,C=cuerposTriana
 const piso=(caja,techo)=>{
  for(const f of caras(k,caja)){
   f.pa(BRI,claro,0,ZOC,f.L,H-ZOC)
   f.pa('solid',franja,0,0,f.L,.75,.03);f.pa('solid',franja,0,3.15,f.L,.45,.03);f.pa('solid','#b57a28',0,H-.35,f.L,.35,.05)
   if(k.n&&f.L>6)for(const y of [1.2,4])ventanas(k,f,.7,f.L-.7,y,1.5,6.2,4.3,'#23282a')
  }
  if(techo)k.tapa(rect(...caja),H,'solid',techo)
 }
 piso(C.norte,'#6e7274');yield
 piso(C.occidente);dosAguas(k,C.occidente,H,1,'v','#2f62b4',claro,'solid',.3);yield
 piso(C.medio,'#6e7274');piso(C.frente,'#777b7d');yield
 piso(C.sur,'#777b7d');k.prisma(rect(...C.anexo),ZOC,3.4,BRI,claro,'#59b7a8')
 // Cubierta oscura sobre el patio.
 k.prisma(rect(...C.patio),ZOC,3.2,BRI,claro,null);k.tapa(rect(...C.patio),H-.4,'solid','#4d5052');if(k.n)k.tapa(rect(...C.patio),3.2,'solid','#8b8d8a')
 yield
 // Entrada adelantada en el frente, con el nombre.
 const f=k.cara([57,55.6],[57,27.8]);const y=f.pie(13.7,1.6);f.saliente(BRI,claro,9,ZOC,9.5,H+.6-ZOC,1.2);f.pa('solid','#23282a',11.6,y,4.2,2.7,1.24);if(k.n===2)f.puerta(11.9,y,3.6,2.5,1.28,4)
 if(k.n){f.vidriera(9.8,4,7.9,1.3,1.24,1.6,1.3,'#23282a');if(k.n===2)f.letrero('IED RODRIGO DE TRIANA',13.75,5.75,.42,1.25,'#26313c',{romano:false,mayor:1})}
}

// ---------- IED Saludcoop Calandaima ----------
// u hacia la Avenida Ciudad de Cali y v hacia el sur.
export const CALANDAIMA=marco(-9282,9035,.9135,.4067)
const cuerposCalandaima={norte:[6.4,30.5,6.4,22],entrada:[30.5,40.5,6.4,21.5],aulas:[7,23.4,22,81.5],bajas:[23.4,36,22,76],terraza:[38.2,59,14.5,40]}
function* calandaima(k){
 const b='#a9613f',C=cuerposCalandaima
 const cuerpo=(caja,h,techo,y=[1.1,4.3])=>{
  for(const f of caras(k,caja)){f.pa(BRI,b,0,ZOC,f.L,h-ZOC);if(k.n){f.pa(CON,concreto,0,h-.4,f.L,.4,.04);if(f.L>6)for(const a of y)if(a+1.7<h)ventanas(k,f,1,f.L-1,a,1.7,7,5.2,'#cfd2cf')}}
  if(techo)k.tapa(rect(...caja),h,'solid',techo)
 }
 cuerpo(C.norte,8.6);dosAguas(k,C.norte,8.6,1.1,'u',blanco,b,'solid',.3);yield
 cuerpo(C.aulas,7.4,'#a9aba7');for(const v of [26,46,66]){k.prisma(rect(6.6,17,v,v+13),7.4,8.5,'solid',blanco,blanco)}yield
 cuerpo(C.bajas,4.2,'#a3a5a1',[1.1]);cuerpo(C.entrada,4.6,'#9d4c39',[1.1]);yield
 // Bloque de la avenida: la cancha va en la terraza, detrás de una malla verde alta.
 const T=C.terraza,H=7,[a,c,d,e]=T;cuerpo(T,H,'#7f979d',[4.1]);const verde='#1f5a43'
 if(!k.n)return
 const r=[[a,d],[c,d],[c,e],[a,e],[a,d]],alto=3.4
 for(let i=1;i<5;i++){
  const p=r[i-1],q=r[i],L=hypot(q[0]-p[0],q[1]-p[1]),n=round(L/3.6),en=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
  k.b.face('cerca',[k.P(...p,H),k.P(...q,H),k.P(...q,H+alto),k.P(...p,H+alto)],verde,[0,16,L,16,L,16+alto,0,16+alto])
  for(let j=0;j<n;j++){k.barra('solid',verde,[...en(j/n),H],[...en(j/n),H+alto],.07,4)}
  for(const y of k.n===2?[.1,1.2,2.3,alto]:[alto])k.barra('solid',verde,[...p,H+y],[...q,H+y],.045,3)
 }
}

// ---------- Colegio Cafam Bellavista ----------
// Tres alas de aulas en peine sobre un corredor y, a la Calle 40 Sur, un muro de ladrillo con ventanas redondas y remate
// en diente de sierra. u hacia el suroriente y v hacia la calle.
export const CAFAM=marco(-10274,9243,.8387,.5446)
const cuerposCafam={sur:[0,33,-15,-1],salon:[34.5,53,-16.5,-3],espina:[43.5,54,-45,-17],medio:[48,57,-66,-53],norte:[49,56,-86,-73],ala1:[14.6,43.5,-44.5,-36.5],punta1:[9.5,16,-35,-21.5],ala2:[18,48,-74,-66.4],punta2:[11.5,18.5,-61,-48],ala3:[28,49,-98,-90],punta3:[19.5,25.5,-88,-76]}
function* cafam(k){
 const b='#ab6547',techo='#8d3f36',C=cuerposCafam
 const S=caras(k,C.sur);for(const [i,f] of S.entries()){
  f.pa(BRI,b,0,ZOC,f.L,5.4-ZOC)
  // Dientes: una punta de ladrillo por cada módulo, con su filo claro.
  const n=max(1,round(f.L/4.1)),w=f.L/n;for(let j=0;j<n;j++){const y=5.4,q=(x,h)=>f.Q(j*w+x,y+h,0);k.b.face(BRI,[q(0,0),q(w,0),q(w/2,.75)],b,[0,1.8,w/3,1.8,w/6,2.05]);if(k.n===2)for(const [x,X] of [[0,w/2],[w/2,w]])k.b.rod('solid','#d9d6cb',f.Q(j*w+x,y+(x?.75:0),.03),f.Q(j*w+X,y+(x?0:.75),.03),.05,.05,3)}
  if(i%2&&k.n){ventanas(k,f,1,f.L-1,1.2,1.6,4,2.6);continue}
  for(let j=0;j<n;j++){const s=(j+.5)*w;disco(k,f,s,3.3,1.02,'#d9d6cb',.03);disco(k,f,s,3.3,.9,'#26302f',.05);if(k.n===2){f.pa('solid','#d9d6cb',s-.9,3.27,1.8,.06,.07);f.pa('solid','#d9d6cb',s-.03,2.4,.06,1.8,.07)}}
 }
 k.tapa(rect(...C.sur),5.4,'solid','#c9cbc6');if(k.n)for(let j=0;j<4;j++)k.prisma(rect(3+j*5,6.6+j*5,-13.5,-5),5.4,6.3,'solid',techo,techo)
 yield
 for(const f of caras(k,C.salon)){f.pa(BRI,b,0,ZOC,f.L,5-ZOC);if(k.n)ventanas(k,f,1,f.L-1,2.6,1.4,4,2.6)}
 dosAguas(k,C.salon,5,1.2,'u','#595e60',b);yield
 for(const [n,eje] of [['espina','v'],['medio','v'],['norte','v'],['ala1','u'],['ala2','u'],['ala3','u']]){
  for(const f of caras(k,C[n])){f.pa(BRI,b,0,ZOC,f.L,6.2-ZOC);if(k.n){f.pa(CON,concreto,0,2.95,f.L,.3,.04);if(f.L>7.4)for(const y of [.9,3.7])ventanas(k,f,.6,f.L-.6,y,1.5,4.2,3)}}
  dosAguas(k,C[n],6.2,1.7,eje,techo,b,'solid',.7);yield
 }
 for(const n of ['punta1','punta2','punta3']){for(const f of caras(k,C[n])){f.pa(BRI,b,0,ZOC,f.L,3.4-ZOC);if(k.n&&f.L>6)ventanas(k,f,.8,f.L-.8,1,1.5,3.6,2.4)}cuatroAguas(k,C[n],3.4,1.8,techo);yield}
 if(k.n)k.fenix(-6,-4)
}

// ---------- Plaza de mercado Las Flores ----------
// Techos de lámina de todos los colores sobre los puestos. u hacia la Carrera 80G y v hacia el sur.
export const FLORES=marco(-8086,9414.5,.9615,.2748)
const contornoFlores=[[-8085.5,9415],[-8002.6,9440.7],[-8005.4,9446.5],[-8012.4,9443],[-8020,9446.8],[-8015,9474],[-8019,9479.5],[-8062,9490.5],[-8065.5,9488],[-8069,9497]].map(p=>FLORES.local(p))
const dentro=(r,u,v)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>v)!==(e>v)&&u<(c-a)*(v-b)/(e-b)+a)d=!d}return d}
const suerte=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-Math.floor(h)}
export const puestosFlores=[]
for(let i=0;i<14;i++)for(let j=0;j<15;j++){const u=1+i*6,v=-2+j*6;if([[.4,.4],[5.6,.4],[5.6,5.6],[.4,5.6]].every(([a,b])=>dentro(contornoFlores,u+a,v+b)))puestosFlores.push([u,v,i,j])}
const cuerposFlores={}
{// Los puestos seguidos de una fila chocan juntos.
 const filas=new Map();for(const [u,v,,j] of puestosFlores){if(!filas.has(j))filas.set(j,[]);filas.get(j).push([u,v])}
 for(const [j,l] of filas){let a=l[0][0],b=a+6;for(const [u] of l.slice(1))if(u-b<.1)b=u+6;else{cuerposFlores[j+'_'+a]=[a,b,l[0][1],l[0][1]+6];a=u;b=u+6}cuerposFlores[j+'_'+a]=[a,b,l[0][1],l[0][1]+6]}
}
function* flores({b,n:nivel,T}){
 const laminas=['#a83a34','#c9ccca','#b7bab8','#3e6fa8','#9aa0a0','#c4524a','#d6d8d4','#7d8a90','#b2433c','#8fa7b3'],hay=new Set(puestosFlores.map(p=>p[2]+','+p[3]))
 let n=0
 for(const [u,v,i,j] of puestosFlores){
  // Cada puesto se apoya en su propio suelo.
  const k=hondo(piezas(b,altura,T,nivel,FLORES,altura(...FLORES.p(u+3,v+3))+.2),{p:[u,u+6,v,v+6]})
  const h=3.1+suerte(i,j)*1.1,c=laminas[Math.floor(suerte(j,i+3)*10)],g=.35+suerte(i+7,j)*.5
  // Lámina inclinada con su tapa bajo el ala.
  const q=[[u-.15,v-.15,h+g],[u+6.15,v-.15,h+g],[u+6.15,v+6.15,h],[u-.15,v+6.15,h]].map(p=>k.P(...p));k.b.face('solid',q.toReversed(),c)
  for(const [a,b,di,dj] of [[[u,v+6],[u+6,v+6],0,1],[[u+6,v+6],[u+6,v],1,0],[[u+6,v],[u,v],0,-1],[[u,v],[u,v+6],-1,0]]){
   if(hay.has((i+di)+','+(j+dj)))continue
   const f=k.cara(a,b),abierto=suerte(i*3+di,j*5+dj)>.3
   f.pa('solid',['#c8c2b2','#a5695a','#8fa39a','#b9b4a8'][Math.floor(suerte(i+dj,j+di)*4)],0,ZOC,6,h+.4-ZOC)
   f.pa('solid',abierto?'#2b2825':['#7d8385','#3f6d96','#8c3a34'][(i+j)%3],.5,.05,5,2.35,.03)
   if(!k.n)continue
   // Alero de lona y, si está abierto, la mercancía en el mostrador.
   const t=['#b03a36','#2f6f9e','#d5d2c6','#4c8052'][(i*3+j)%4];k.b.face('solid',[f.Q(.2,2.45,1.5),f.Q(5.8,2.45,1.5),f.Q(5.8,2.95,.02),f.Q(.2,2.95,.02)],t)
   if(abierto&&k.n===2){f.saliente('solid','#8a7a5e',.7,0,4.6,.75,.75);for(let s=0;s<6;s++)f.saliente('solid',['#c2602c','#5f8a3a','#c8a33a','#8f3431','#7c9a4c','#d6cfae'][Math.floor(suerte(s+i,j)*6)],.8+s*.75,.75,.62,.22,.68,.1)}
  }
  if(++n%12===0)yield
 }
}

// ---------- Registro ----------
const verdeReja={alto:2.6,c:'#1f5a43',base:.35}
const rejaBetancourt=[[2,8.6],[105,8.6]],rejaTriana=[[62.5,24],[62.5,79]],rejaCalandaima=[[63.4,14],[63.4,78]]
const rejaCafam=[[-10245.5,9262.5],[-10298.5,9237.6],[-10222.8,9152]].map(p=>CAFAM.local(p)),puertaCafam=[[2,7]]
const puertaBetancourt=[[34.5,42]],puertaTriana=[[24,30]]
const sitios=[
 {nombre:'Coliseo Cayetano Cañizares',m:COLISEO,predios:[2205361749],celda:'-31_41',celdas:['-31_41','-32_41','-31_42','-32_42'],cota:cota(COLISEO,esquinas(cuerposColiseo.nave)),cuerpos:chocaColiseo,muebles:columnasColiseo,
  arma:function*(k){yield* coliseo(k);k.piso(49,56,13,21,'#a5764f');k.piso(46,56,0,13,'#a5764f');k.piso(46,56,21,67,'#a5764f')}},
 {nombre:'Centro comunitario Cayetano Cañizares',m:COMUNAL,predios:[2205365991],celda:'-31_42',celdas:['-31_42','-32_42'],cota:cota(COMUNAL,[[54,72],[54,114]],.2),cuerpos:cuerposComunal,libres:[[56,69,30,109]],arma:comunal},
 {nombre:'Metro Banderas',m:METRO,predios:[2206991878],celda:'-27_36',celdas:['-27_36','-27_37'],cota:cota(METRO,esquinas([-17,60.5,0,56])),cuerpos:cuerposMetro,muebles:[[-6,8,6.4,6.4,.6]],arma:metro},
 {nombre:'Iglesia Jesús Amor Misericordioso',m:ROJA,predios:[2207413929,2207413930],celda:'-26_33',celdas:['-26_33','-27_33'],cota:cota(ROJA,esquinas([-1,40,0,39])),cuerpos:cuerposRoja,
  zonas:[[1,[[-6800.5,8415],[-6783.5,8412.8],[-6782.5,8429.5],[-6799.5,8432]].map(p=>ROJA.local(p))]],arma:roja},
 {nombre:'Polideportivo Castilla',m:CASTILLA,predios:[2207409835],celda:'-26_32',cota:cota(CASTILLA,[[31.5,17],[31,34],[24,0]],.2),cuerpos:cuerposCastilla,arma:coliseoCastilla},
 {nombre:'Parroquia Santa Bernardita',m:BERNARDITA,predios:[2204313280],celda:'-34_35',cota:cota(BERNARDITA,esquinas([8,64,-6,36])),
  // El templo es de seis lados: chocan su nave, el costado y los dos chaflanes.
  cuerpos:{...Object.fromEntries(Object.entries(cuerposBernardita).filter(([n])=>n!=='templo')),nave:[14,31,.5,26],cuna:[8,14,7,19],tapia:[31.5,53,-6,-5.8]},muebles:[...chocaReja([[8,7],[14,.5]]),...chocaReja([[8,19],[15,26]])],arma:bernardita},
 {nombre:'IED Gabriel Betancourt Mejía',m:BETANCOURT,predios:[2204308997,2204308998,2204308999,2204304912,2204644868],celda:'-34_34',celdas:['-34_34','-34_33','-33_34'],
  cota:cota(BETANCOURT,esquinas([0,140,-53,5])),cuerpos:cuerposBetancourt,muebles:chocaReja(rejaBetancourt,puertaBetancourt),
  arma:function*(k){yield* betancourt(k);reja(k,rejaBetancourt,{alto:2.6,c:'#2b51a0',puertas:puertaBetancourt});yield},
  partes:[{p:BETANCOURT.local([-8557,8498.5]),choca:[0,PI/4].flatMap(g=>[[0,0,22.4,9.3,g],[0,0,9.3,22.4,g]]),arma:auditorio}]},
 {nombre:'IED Rodrigo de Triana',m:TRIANA,predios:[2203305533],celda:'-37_38',celdas:['-37_38','-37_37'],cota:cota(TRIANA,[[57,52],[40,52]],.3),cuerpos:cuerposTriana,muebles:[...chocaReja(rejaTriana,puertaTriana),[57.6,41.85,1.2,9.5,0]],
  zonas:[[1,rect(63,69.5,14,47)],[1,rect(63,69.5,55,79)]],
  arma:function*(k){yield* triana(k);reja(k,rejaTriana,{alto:2.4,c:'#262b2d',puertas:puertaTriana});yield}},
 {nombre:'IED Saludcoop Calandaima',m:CALANDAIMA,predios:[2203637487],celda:'-36_36',celdas:['-36_36','-36_37'],cota:cota(CALANDAIMA,esquinas([6,59,6,81])),cuerpos:cuerposCalandaima,muebles:chocaReja(rejaCalandaima),
  arma:function*(k){yield* calandaima(k);reja(k,rejaCalandaima,verdeReja);yield}},
 {nombre:'Colegio Cafam Bellavista',m:CAFAM,predios:[2202339025,2202339026,2202339027,2202339028,2202339029,2202339030,2202339031],celda:'-40_36',celdas:['-40_36','-40_37'],cota:cota(CAFAM,[[0,-1],[33,-1],[16,-15],[50,-40]]),cuerpos:cuerposCafam,muebles:chocaReja(rejaCafam,puertaCafam),
  zonas:[[1,rect(17,48,-65.5,-45.5)],[1,rect(27,49,-89,-75)],[1,rect(-14,12,-46,-37)]],
  arma:function*(k){yield* cafam(k);reja(k,rejaCafam,{alto:2.5,c:'#27499a',puertas:puertaCafam});yield}},
 {nombre:'Plaza Las Flores',m:FLORES,predios:[2205345302],celda:'-31_37',celdas:['-31_37','-32_37','-32_38','-31_38'],cota:cota(FLORES,esquinas([4,70,4,70]),.2),cuerpos:cuerposFlores,arma:flores}
]
for(const s of sitios)if(s.m!==FLORES){const {arma}=s;s.arma=k=>arma(hondo(k,s.cuerpos))}
const base=registro(sitios)
export {sitios}
export const celdasKennedyOccidente=[...new Set([...base.celdasHitos,...parques.celdas,...humedales.celdas,...Object.keys(torres),...Object.keys(porterias)])]
export const {sustituye,huellasCentro}=base
export function murosInstitucionales(id,rect){base.murosInstitucionales(id,rect);parques.muros(id,rect);humedales.muros(id,rect)}
export function arboladoOnce(id,d){vestirTorres(id,d);base.arboladoOnce(id,d);parques.arbolado(id,d);humedales.arbolado(id,d)}
export async function prepararCelda(id){
 await Promise.all([base.prepararCelda(id),import('./cerramientos.js').then(m=>m.prepararCelda(id)).catch(e=>console.warn(e))])
}
export function* dibujar(b,t,n,d,h,T,mats){yield* base.dibujar(b,t,n,d,h,T,mats);yield* parques.dibujar(b,t,n,d,h,T,mats);yield* humedales.dibujar(b,t,n,d,h,T,mats)}
