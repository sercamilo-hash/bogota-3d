// Parques de los alrededores del Portal del Norte: las plazoletas redondas de Los Eliseos, el teatrino de gradas de La Vida, la
// cancha pintada, los juegos y la pista de patines de Villas de Aranjuez, el gimnasio y las torres de luz de Toberín, y los juegos de
// Mirandela. Trazos tomados de la aérea; alrededorPortal.js los dibuja con el resto de la zona. Sin materiales nuevos.
import {borde,centro,entre} from './nacional.js'
import {dibujarParques} from './parques.js'
import {celdaDe,dentro} from './almacenesMarcas.js'
const {cos,sin,PI,hypot,atan2,round}=Math
const polo=(c,r,t)=>[c[0]+r*cos(t),c[1]+r*sin(t)]
export const eliseos=[-3670.3,-6758.3],adoquinada=[-3697.2,-6755.6],ladrillada=[-3649.7,-6697],teatrino=[-1228.7,-6761.9],cancha=[-1731.5,-7584.9,-1.942,26.5,14.6],juegos=[-1711.5,-7576.8]
export const patines=[[-1700.6,-7611.3],[-1688.7,-7632.7],[-1682.6,-7630.1],[-1692.2,-7608],[-1697.1,-7606.4]]
export const azulToberin=[[-2159,-7225.6],[-2147.7,-7229.2],[-2143.7,-7219],[-2156.4,-7217.9]],senda=[[-2160.6,-7210.6],[-2131.8,-7221.4],[-2085,-7236.4],[-2083,-7231.6],[-2110.4,-7219.4],[-2135.2,-7216],[-2155.5,-7206.5]]
export const discoMirandela=[-3910.1,-9172]
// Torres de luz de la cancha sintética de Toberín, en sus cuatro esquinas.
export const luces=[[-2163.5,-7303.6],[-2114.6,-7318.6],[-2135.7,-7224],[-2087,-7239.4]]
// [tipo, x, z, giro, variante]
export const muebles=[
 ['juego',-1713,-7578.4,.6,1],['juego',-1709.4,-7574.8,2.4,0],['banca',-1717.6,-7580.6,.9,1],['banca',-1706,-7571.4,-2.2,2],['mesa',-1704.6,-7583.6,.4,1],
 ['gym',-2155.4,-7222.4,.4,0],['gym',-2151.6,-7223.6,.4,1],['gym',-2148.2,-7222.4,2,2],['gym',-2152.6,-7219.8,1.2,3],
 ['juego',-3912,-9173.6,.5,2],['juego',-3907.8,-9170,2.2,0],['banca',-3915.8,-9169.4,.8,1],['banca',-3905.4,-9176.2,-2.4,3],
 ['banca',-3699.4,-6750.8,.2,1],['banca',-3693.2,-6758.6,-1.9,2],['mesa',-3699.6,-6757.4,.7,0],['banca',-3655.6,-6699,1.4,1],['banca',-3645.2,-6692.8,-2.1,0]
]
const anclas=[eliseos,adoquinada,ladrillada,teatrino,cancha,juegos,centro(patines),centro(azulToberin),centro(senda),discoMirandela]
export const celdasParques=[...new Set([...anclas,...luces,...muebles.map(m=>[m[1],m[2]])].map(celdaDe))]
/** Árboles que quedaban encima de un piso duro. */
export const estorba=(x,z)=>[[eliseos,7.4],[adoquinada,5.6],[ladrillada,6],[teatrino,4],[juegos,5.4],[discoMirandela,5.6]].some(([c,r])=>hypot(x-c[0],z-c[1])<r)||[senda,azulToberin,patines].some(p=>dentro(p,x,z))||luces.some(q=>hypot(x-q[0],z-q[1])<1.6)||muebles.some(m=>hypot(x-m[1],z-m[2])<1.8)
// El murete de Los Eliseos deja tres pasos.
const muro=[];for(let i=0;i<18;i++)if(i%6)muro.push(i)
const tramo=(c,r,i,n)=>[polo(c,r,i*2*PI/n+.05),polo(c,r,(i+1)*2*PI/n-.05)]
export function murosParques(id,rect){
 for(const q of luces)if(celdaDe(q)===id)rect(...q,.5,.5,0)
 for(const [t,x,z,a] of muebles)if(celdaDe([x,z])===id){const [w,l]=t==='juego'?[1.5,1.6]:t==='mesa'?[1.5,1.5]:t==='gym'?[1.1,.6]:[1.7,.6];rect(x,z,w,l,a)}
 if(celdaDe(eliseos)===id)for(const i of muro){const [a,b]=tramo(eliseos,6.2,i,18),e=borde(a,b);rect(...entre(a,b,.5),e.largo,.4,atan2(e.uz,e.ux))}
}
export function* dibujarParquesPortal(b,id,n,altura,T,k,s){
 if(!celdasParques.includes(id))return
 const N=n===2?24:n?12:8,aqui=c=>celdaDe(c)===id
 const redondo=(c,r,h,col,m='solid',r0=0)=>{for(let i=0;i<N;i++){const a=i*2*PI/N,d=(i+1)*2*PI/N;s.ground(r0?[polo(c,r0,a),polo(c,r,a),polo(c,r,d),polo(c,r0,d)]:[c,polo(c,r,a),polo(c,r,d)],h,col,m,true)}}
 if(aqui(eliseos)){ // anillos de gres azul alrededor de una jardinera
  redondo(eliseos,6.1,.19,'#8fa9ae','paving',4.6);redondo(eliseos,4.6,.19,'#c9c4b4','paving',2.9);redondo(eliseos,2.9,.19,'#6d8f98','paving',1.5)
  if(n){const y=altura(...eliseos);k.prisma(Array.from({length:10},(_,i)=>polo(eliseos,1.5,i*PI/5)),y-.1,.6,'#9b9587','#5a4637');for(let i=0;i<5;i++){const q=polo(eliseos,.8,i*2.4);b.box('follaje','#6f7f4a',q[0],y+.85-altura(...q),q[1],.8,.7,.8,i)}
   for(const i of muro){const [a,d]=tramo(eliseos,6.2,i,18),e=borde(a,d),q=entre(a,d,.5);b.box('solid','#4f7178',q[0],altura(...eliseos)+.24-altura(...q),q[1],e.largo+.1,.5,.38,atan2(e.uz,e.ux))}}
  yield
 }
 if(aqui(adoquinada)){redondo(adoquinada,5.4,.19,'#b7a797','paving');yield}
 if(aqui(ladrillada)){redondo(ladrillada,6,.19,'#c07d5f','paving');yield}
 if(aqui(teatrino)){ // escenario claro y cinco gradas bajas de piedra en abanico
  redondo(teatrino,3.1,.2,'#cfc6b2','paving')
  const M=n===2?9:4;for(let j=0;j<5;j++)for(let i=0;i<M;i++){const r=4.6+j*1.75,a=-1.75+2.9*i/M,d=-1.75+2.9*(i+1)/M,h=.16+.03*j,p=[polo(teatrino,r,a),polo(teatrino,r+.55,a),polo(teatrino,r+.55,d),polo(teatrino,r,d)];s.ground(p,.17+h,'#8a8475','solid',true)
   if(n===2)b.face('solid',[[p[0][0],.1,p[0][1]],[p[0][0],.17+h,p[0][1]],[p[3][0],.17+h,p[3][1]],[p[3][0],.1,p[3][1]]],'#8b8577')}
  yield
 }
 if(aqui(cancha)){ // mural: llaves en arco y olas de color sobre la cancha
  const [x,z,g,L,W]=cancha,P=(p,q)=>[x+p*cos(g)-q*sin(g),z+p*sin(g)+q*cos(g)],h=.186,z1=(q,c,d=0)=>s.ground(q.map(v=>P(...v)),h+d,c,'solid',true)
  z1([[-L/2-1,-W/2-1],[L/2+1,-W/2-1],[L/2+1,W/2+1],[-L/2-1,W/2+1]],'#a56c58',-.01)
  z1([[-L/2,-W/2],[L/2,-W/2],[L/2,W/2],[-L/2,W/2]],'#ad7f3c')
  if(n){
   for(const [a,w,c] of [[-7.6,1.6,'#5f8440'],[-5.8,1.5,'#a99a44'],[-4,1.4,'#2f4c86'],[4,1.4,'#5f8440'],[5.8,1.5,'#2f4c86'],[7.6,1.6,'#a99a44']])for(let i=0;i<6;i++){const q=-W/2+W*i/6,r=-W/2+W*(i+1)/6,o=v=>a+1.5*sin(v*.62+a);z1([[o(q)-w/2,q],[o(q)+w/2,q],[o(r)+w/2,r],[o(r)-w/2,r]],c,.006)}
   for(const t of [-1,1])for(let i=0;i<8;i++){const a=PI*i/8,d=PI*(i+1)/8,f=(r,v)=>[t*(L/2-r*sin(v)),r*cos(v)];z1([f(0,a),f(5.4,a),f(5.4,d)],i%2?'#a95c40':'#b0883a',.012)}
   if(n===2)for(let i=0;i<20;i++){const a=2*PI*i/20,d=2*PI*(i+1)/20,f=(r,v)=>[r*cos(v),r*sin(v)];z1([f(1.7,a),f(1.8,a),f(1.8,d),f(1.7,d)],'#cfccc0',.018)}
  }
  yield
 }
 for(const [c,r] of [[juegos,4.7],[discoMirandela,4.9]])if(aqui(c)){ // caucho de colores bajo los juegos
  redondo(c,r,.19,c===juegos?'#a5913d':'#a06a67');if(n)for(let i=0;i<5;i++)for(let j=0;j<8;j++)s.ground([polo(c,r*.56,i*1.257),polo(polo(c,r*.56,i*1.257),1.25,j*PI/4),polo(polo(c,r*.56,i*1.257),1.25,(j+1)*PI/4)],.196,['#5f8440','#9c4130','#b5a97c','#5f8440','#2f4c86'][i],'solid',true);yield
 }
 if(aqui(centro(patines))){ // pista de patines: piso verde, borde claro y dos rampas bajas pintadas
  s.ground(patines,.19,'#56715a','solid',true);if(n)for(let i=0;i<patines.length;i++)s.strip(patines[i],patines[(i+1)%patines.length],.5,.2,'#a9a79c','solid',true)
  if(n)for(const t of [.3,.7]){const c=entre(entre(patines[0],patines[4],.5),entre(patines[1],patines[2],.5),t);for(let j=0;j<8;j++)s.ground([c,polo(c,1.7,j*PI/4),polo(c,1.7,(j+1)*PI/4)],.2,'#8fa184','solid',true)}
  yield
 }
 if(aqui(centro(azulToberin))){s.ground(azulToberin,.19,'#2f55a4','solid',true);yield}
 if(aqui(centro(senda))){s.ground(senda,.188,'#c07458','paving',true);yield}
 for(const q of luces)if(aqui(q)){ // mástil de 14 metros con cuatro reflectores
  const y=altura(...q);b.rod('solid','#a9afb0',[q[0],-.2,q[1]],[q[0],14,q[1]],.16,.09,n===2?8:4);const c=entre(luces[0],luces[3],.5),a=atan2(c[1]-q[1],c[0]-q[0])
  if(n)for(const u of [-1.2,-.4,.4,1.2]){const p=[q[0]-sin(a)*u,q[1]+cos(a)*u];b.box('solid','#d6dad8',p[0],y+13.9-altura(...p),p[1],.3,.5,.62,a)}
  yield
 }
 if(n===2){const m=muebles.filter(v=>celdaDe([v[1],v[2]])===id);if(m.length)yield* dibujarParques(b,id,n,altura,m)}
}
