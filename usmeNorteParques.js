// Norte de Usme: patio de buses del Portal, parques de Ciudadela del Portal, Diana Turbay, Los Pinares y San Cayetano,
// y CAI Altamira. Trazos de la aérea; los buses del patio van donde se ven parqueados.
import {registro,redondo,recortar,celdaDe} from './hitosOccidentePiezas.js'
import {marco,NORTE,BRI,casa,cotaDe,pabellon,canchaPintada,postesCancha,camino,murete,trozos,baranda,juego,lados,hondo} from './usmeNortePiezas.js'
import {altura} from './relieve.js'
import {cupo} from './cupos.js'
const {round,cos,sin,PI,hypot,floor}=Math
const LAD='#a98879'
const postes=(lista,h=7.5)=>k=>{for(const [u,v] of lista){k.poste('solid','#8f9697',[u,v,.1],[u,v,h],.08,6,.05);if(k.n===2)k.mueble('solid','#d3d6d0',u,v,.95,.32,h,.12)}}

// ---------- Portal de Usme: patio ----------
const PO=NORTE(786,17690)
const contorno=[[-77.2,-157.9],[-57.4,-153.4],[-47.2,-102.6],[-44.2,-6.1],[-39.6,47.2],[-36.6,90.4],[-26.4,158.9],[-36.6,158.9],[-67,131],[-69.1,59.9],[-77.2,42.1],[-110.2,30.7],[-148.3,16.8],[-166.1,2],[-169.6,-11.2],[-163,-30.2],[-133,-60.7],[-106.4,-92.4],[-95,-125.4]]
// Calzada de las plataformas: asfalto de lado a lado, por debajo de los carriles y de los prados del portal.
const pista=[[-57.4,-153.4],[-36.6,-140.7],[-16.2,-125.4],[4.1,-110.2],[15.5,-84.8],[20.6,-46.7],[21.8,-36.6],[28.2,-6.1],[32.5,54.8],[33.5,95.5],[29.5,115.8],[10.4,136.1],[4.1,158.9],[-26.4,158.9],[-36.6,90.4],[-39.6,47.2],[-44.2,-6.1],[-47.2,-102.6]]
// [u, v, rumbo en planta, 0 rojo · 1 amarillo · 2 zonal azul]: articulados en espiga y zonales en su esquina.
const G=1.159,H=.716,buses=[]
for(let i=0;i<8;i++)for(let j=0;j<(i<5?2:3);j++)buses.push([-115.3+3.4*i+7.45*j,-38.6-3.94*i+17.05*j,G,i===1||i===2&&j?1:0])
for(let i=1;i<5;i++)for(let j=0;j<3;j++)buses.push([-87.3+4.45*i+7.45*j,-67+.8*i+17.05*j,G,0])
buses.push([-132,-27.4,G,0],[-124.6,-10.4,G,0],[-128.1,-29.2,G,1],[-120.6,-12.2,G,1],[-54.5,-68,G,1],[-55,56.4,H,0])
for(const v of [66.3,70.6,74.9,79.2,115.3,119.6,123.9,128.2])buses.push([v<100?-52.8:-49.6,v,H,0])
for(let i=0;i<5;i++)for(let j=0;j<3;j++)buses.push([-83.5+3.2*i+5.1*j,-110.9-i+11.55*j,G,2])
const PINTA=[['#b3202b','#c9303a'],['#d9a72a','#e4b844'],['#1f4a94','#2a5aa8']]
// Los dos vagones del articulado se apoyan cada uno en su terreno.
const cuerposBus=([u,v,g,t])=>t===2?[[u,v,11.6,g]]:[-4.6,4.5].map((s,i)=>[u+s*cos(g),v+s*sin(g),i?8.5:8.3,g])
function* patioBuses(k){
 const {n}=k
 for(let v=-158;v<159;v+=n?24:80){const q=recortar(contorno,-170,-26,v,v+(n?24:80));if(q.length>2)k.pisoLibre(q,'#a3a5a6','road',.196,n?8:20);yield}
 for(let v=-154;v<159;v+=n?24:80){const q=recortar(pista,-58,34,v,v+(n?24:80));if(q.length>2)k.pisoLibre(q,'#9b9d9e','road',.09,n?6:20);yield}
 // Rayas de los puestos en espiga.
 if(n===2)for(let i=0;i<15;i++){const u=-142+i*6.4,v=-3-i*1.1;k.pisoLibre([[u,v],[u+.14,v],[u+7.2+.14,v+16],[u+7.2,v+16]],'#dcdbd2','solid',.245,8);if(i%5===4)yield}
 yield
 for(const [i,q] of buses.entries()){
  const [c,d]=PINTA[q[3]]
  for(const [u,v,L,g] of cuerposBus(q)){
   if(!n){k.mueble('solid',c,u,v,L,2.55,.25,2.9,g);continue}
   k.mueble('solid',c,u,v,L,2.55,.36,.98,g);k.mueble('solid','#20282d',u,v,L-.06,2.5,1.34,1.02,g);k.mueble('solid',d,u,v,L,2.55,2.36,.7,g)
   if(n<2)continue
   k.mueble('solid','#17191a',u,v,L-1.6,2.3,.12,.26,g);k.mueble('solid','#d7d9d8',u,v,2.2,1.7,3.06,.22,g)
  }
  if(n===2&&q[3]!==2)k.mueble('solid','#2a2c2e',q[0]-.1*cos(q[2]),q[1]-.1*sin(q[2]),.75,2.3,.5,2.4,q[2])
  if(i%12===11)yield
 }
 yield
}
const caseta=(muro,plana)=>(k,c)=>pabellon(k,c,{H:2.9,pisos:1,mat:'cement',muro,plana,vano:3})

// ---------- Parque de Ciudadela del Portal ----------
const CP=NORTE(180,16740),giroCP=1.36
function* parqueCiudadela(k){
 yield* canchaPintada(k,79.6,-36.4,giroCP,29,17.5,{base:'#b04a3f',llave:'#d9ab35',centro:'#3f74ad',borde:1.4,franja:'#a9a79e'})
 k.pisoLibre(redondo(40,-35.6,7.4,14),'#4a78b4','solid',.205,4)
 if(k.n)for(const [u,v,r,c] of [[37.6,-37,2.4,'#d9ab35'],[42.8,-34.2,2.8,'#c9584a'],[40.4,-39.6,1.6,'#6fa86a']])k.pisoLibre(redondo(u,v,r,12),c,'solid',.22,4)
 yield
 yield* camino(k,[[16,-44],[32,-43],[50,-41],[66,-30],[82,-16],[91,-5]],2.4,'#c9bfae','cement');yield* camino(k,[[47,-28],[58,-34],[70,-45]],2,'#c9bfae','cement')
 juego(k,38,-37.4,.4,0);juego(k,43.4,-33,1.9,1);yield
 postes([[32,-41],[62,-31],[69,-49],[92,-24]])(k);yield
}

// ---------- Parque Diana Turbay ----------
const DT=NORTE(1556,15654)
const senda=[[29.6,-108.8],[24.9,-107.4],[16.7,-101.3],[12.1,-92.4],[10.7,-83.6],[10,-42.7],[10,-3.6],[16,7.1],[26.7,17.8],[30.9,32],[29.9,60.4],[26,88.9],[19.6,108.4]]
const gradaExt=[[-37.3,-66.8],[-40.2,-53.3],[-43.4,-35.6],[-45.5,-14.2],[-45.5,3.6],[-40.9,14.2]]
const gradaInt=[[4.3,-69.3],[-29.2,-66.8],[-33.1,-42.7],[-32.7,-21.3],[-29.2,-3.6],[-23.1,10.7],[-16,22],[-7.1,32]]
// Los muros de gradería se abren en dos pasos para poder cruzarlos.
const partir=(pts,a,b)=>{const t=trozos(pts);return t.filter((_,i)=>i<a||i>b)}
const filasDT=[...partir(gradaExt,12,13),...partir(gradaInt,9,10).filter((_,i)=>i!==24&&i!==25)]
function* parqueDiana(k){
 yield* camino(k,senda,3.1,LAD)
 yield* camino(k,[[10,-24],[-14,-26],[-30,-32],[-42,-33],[-49,-34]],2,'#b8ad98','cement')
 yield* canchaPintada(k,32.5,-57.1,1.386,33,16.6,{base:'#cf6236',llave:'#e2b93c',centro:'#a8323a',borde:1,franja:'#8f9291'})
 yield* canchaPintada(k,38.8,-22.4,1.405,32,17,{base:'#3f6fa8',llave:'#e3c33f',centro:'#b8423c',borde:1,franja:'#8f9291'})
 // Manchas de color de la cancha del norte y franja verde de la del sur.
 if(k.n){for(const [u,v,r,c] of [[30,-50,2.7,'#4f8f58'],[35.4,-60,3,'#3f74ad'],[33,-55.5,1.9,'#e8d9a0']])k.pisoLibre(redondo(u,v,r,12),c,'solid',.2225,4);k.pisoLibre([[32,-26],[44.6,-27.6],[45.8,-18.4],[33.4,-16.6]].reverse(),'#5d9a52','solid',.2115,4)}
 yield
 // Gradería de concreto en dos escalones que siguen la ladera.
 let i=0;for(const [u,v,l,g] of filasDT){k.mueble('cement','#d8d5cb',u,v,l,.55,-.5,.98,g);if(k.n)k.mueble('cement','#c7c3b7',u-.55*sin(g)*-1,v-.55*cos(g),l,.55,-.5,1.4,g);if(++i%20===0)yield}
 yield
 juego(k,20,-86,.6,0);juego(k,25.4,-83.4,2.2,1);yield
 postes([[6,-60],[6,-14],[24,-78],[46,-40],[20,26],[33,74]])(k);yield
}

// ---------- Parque Los Pinares y CAI Altamira ----------
const PI_=NORTE(3831,15461),giroPI=-.645
function* parquePinares(k){
 yield* canchaPintada(k,7,6,giroPI,27,18,{base:'#8d9294',llave:'#7a8a95',centro:'#b9b4a6',borde:.8,franja:'#9ea09c'})
 yield* canchaPintada(k,37.7,10.7,giroPI,26,17,{base:'#54585a',llave:'#6b7073',centro:'#7f8486',borde:.8,franja:'#85857f'})
 k.pisoLibre(redondo(-14.7,-15.7,9.2,18),'#9d7f73','pavers',.212,4);yield
 k.pisoLibre([[-32.7,-35],[-30,-29.3],[-1.3,-46],[-3.3,-51]].reverse(),LAD,'pavers',.205,4)
 yield* camino(k,[[-24,-32],[-20,-22]],2,'#bdb3a2','cement');yield* camino(k,[[-23.5,-5],[-15,-7],[-12,-7.4]],1.8,'#bdb3a2','cement')
 juego(k,-17.4,-17.6,.5,0);juego(k,-11.6,-13.6,2.1,1);yield
 postes([[-24,-20],[-4,-9],[20,14],[24,-3],[46,-4]])(k);yield
}
function* cai(k,c){
 yield* pabellon(k,c,{H:3.3,pisos:1,mat:'cement',muro:'#e6e5dd',pilastra:'#e6e5dd',plana:'#d7d9d4',vano:3.1,marcos:'#2f6b46',zocalo:'#2f6b46'})
 if(!k.n)return
 for(const [p,q] of lados(c)){const f=k.cara(p,q);f.pa('solid','#2f6b46',-.3,3.02,f.L+.6,.44,.4)}
 const f=k.cara([c[0],c[2]],[c[0],c[3]]);f.pa('solid','#2f6b46',1.6,3.5,3.4,1.15,.1);f.pa('solid','#26573a',1.6,3.5,3.4,1.15,.04);f.letrero('CAI',3.3,3.72,.7,.14,'#f2f1ea',{romano:false,grueso:.16});yield
}
const salonPinares=(k,c)=>pabellon(k,c,{H:4,pisos:1,muro:'#a65f42',pilastra:'#c5c1b5',teja:'#b9c9bd',clara:'#d3ddd5',vano:4})
// Paradero de taxis en la bahía de la esquina.
const taxis=[];for(let i=0;i<7;i++)taxis.push([-66.4-i*3.1+(i%2)*.3,-19.4+i*1.25,1.19+PI/2]);for(let i=0;i<5;i++)taxis.push([-78+i*3.2,9.6-i*4.1,.66])
export const parqueaderos=[{id:'pinares.taxis',suelo:.19,quieto:true,cupos:taxis.map(([u,v,g],i)=>cupo(...PI_.p(u,v),PI_.giro+g+PI/2,{modelo:i%2?'picanto3':'grandi10',color:0xf8ba00,taxi:true,publico:true,lejano:true}))}]

// ---------- Parque San Cayetano ----------
const SC=NORTE(4480,17560)
const anillo=Array.from({length:25},(_,i)=>[-43.3+29.3*cos(i*PI/12),-19+29.3*sin(i*PI/12)])
const orilla=[[-140.7,-70],[-135,-50],[-120,-33.3],[-103.3,-21.7],[-83.3,-6.7],[-68.3,10],[-53.3,21.7],[-33.3,28.3]]
const sur=orilla.slice(1).map(([u,v],i)=>{const [a,b]=orilla[i],L=hypot(u-a,v-b);return [[a-(v-b)/L*3.2,b+(u-a)/L*3.2],[u-(v-b)/L*3.2,v+(u-a)/L*3.2]]})
const barandaSC=[sur[1][0],...sur.slice(1,6).map(s=>s[1])],muralSC=[[-118.6,-36.6],[-101.6,-24.8],[-85.6,-12.4]]
const MURAL=['#d8d6cf','#5f7fa3','#d8d6cf','#b8564c','#e3e1da','#cfae4b','#6b9a78','#e3e1da']
function* parqueSanCayetano(k){
 yield* camino(k,anillo,3.2,LAD);yield* camino(k,orilla,3.2,LAD)
 yield* camino(k,[[-140.7,-70],[-113.3,-64],[-66.7,-53.3],[-40,-50],[-10,-44],[20,-38.3]],2.6,LAD);yield* camino(k,[[-130,-42.7],[-113.3,-41.7],[-90,-40.7],[-71.3,-36]],2.2,LAD);yield* camino(k,[[-15,-8.3],[-6,16.7],[-6.7,31.7]],3,LAD)
 yield* canchaPintada(k,-32.3,-28,.621,27.5,16.4,{base:'#4c5052',llave:'#5d6467',centro:'#8a7a45',borde:1.6,franja:'#b9b2a4'})
 yield* canchaPintada(k,-51,-6.7,.559,28.6,15,{base:'#6a6f71',llave:'#7b8284',centro:'#9aa0a1',borde:1.6,franja:'#b9b2a4'})
 for(const [u,v] of [[11.3,-29.3],[1.7,-14],[-4.3,4]]){const g=.44,q=(a,b)=>[u+a*cos(g)-b*sin(g),v+a*sin(g)+b*cos(g)];k.pisoLibre([q(-4.4,6),q(4.4,6),q(4.4,-6),q(-4.4,-6)],'#a48377','pavers',.206,4)}
 k.pisoLibre(redondo(-85,-51,7,8),'#b39f8f','pavers',.206,4);yield
 juego(k,-87.4,-52,.5,0);juego(k,-82,-49.4,1.9,1);yield
 yield* baranda(k,barandaSC,'#d2ab2f',.95);yield* murete(k,muralSC,.24,.75,MURAL,'solid')
 postes([[-112,-46],[-76,-26],[-20,-46],[-22,8],[-60,-44]])(k);yield
}

// ---------- Avenida Caracas, de Danubio al Portal ----------
// Obra nueva: ciclorruta verde de doble sentido. Los cortes son los cruces.
const LLANO=marco(0,0,1,0)
const verdes=[[[131.6,16680.6],[153.1,16719.6],[168.4,16744.8]],
 [[175.6,16756.6],[236.7,16857.2],[265.3,16909],[275.6,16927.6],[316,17007.2],[324.8,17023.3]],
 [[331.8,17036.2],[384,17131.7],[391.7,17145.8],[406.2,17165.9],[420.1,17180.1],[433.7,17192.3],[456.6,17209.5],[469.2,17218.3],[482.5,17233.1],[491.4,17245.1],[498.3,17256.6],[502.5,17266.7],[507.2,17282.2],[509.7,17296.9],[512.2,17383.7],[514.1,17413.4],[517.2,17429.7],[524.7,17450.2],[531.8,17461.4],[540.2,17469.8],[562.8,17487.7],[579,17496.4]]]
// Pedazos de 16 m como mucho, repartidos por la cuadra donde caen.
const caracas=new Map()
for(const r of verdes)for(let i=1;i<r.length;i++){
 const [a,b]=r[i-1],[p,q]=r[i],N=Math.ceil(hypot(p-a,q-b)/16)
 for(let j=0;j<N;j++){const A=[a+(p-a)*j/N,b+(q-b)*j/N],B=[a+(p-a)*(j+1)/N,b+(q-b)*(j+1)/N],c=celdaDe([(A[0]+B[0])/2,(A[1]+B[1])/2]);if(!caracas.has(c))caracas.set(c,[]);caracas.get(c).push([A,B])}
}
const cicloCaracas=tramos=>function*(k){
 let i=0;for(const [A,B] of tramos){
  const L=hypot(B[0]-A[0],B[1]-A[1]),u=(B[0]-A[0])/L,v=(B[1]-A[1])/L
  yield* camino(k,[A,B],2.36,'#6f9a68','cement',.19)
  if(k.n===2)for(let s=1;s<L-1;s+=4.4)k.pisoLibre([[A[0]+u*s-v*.05,A[1]+v*s+u*.05],[A[0]+u*(s+1.7)-v*.05,A[1]+v*(s+1.7)+u*.05],[A[0]+u*(s+1.7)+v*.05,A[1]+v*(s+1.7)-u*.05],[A[0]+u*s+v*.05,A[1]+v*s-u*.05]],'#e6e3d6','solid',.204,5)
  if(++i%4===0)yield
 }
 yield
}

const parque=(nombre,m,centro,celdas,arma,o={})=>({nombre,m,predios:[],celda:celdas[0],celdas,cota:()=>altura(...m.p(...centro))+.1,cuerpos:{},arma,piso:true,...o})
const enCancha=(u,v,g,L,W)=>[u-Math.abs(L/2*cos(g))-Math.abs(W/2*sin(g))-1,u+Math.abs(L/2*cos(g))+Math.abs(W/2*sin(g))+1,v-Math.abs(L/2*sin(g))-Math.abs(W/2*cos(g))-1,v+Math.abs(L/2*sin(g))+Math.abs(W/2*cos(g))+1]
const cCP=enCancha(79.6,-36.4,giroCP,29,17.5),cD1=enCancha(32.5,-57.1,1.386,33,16.6),cD2=enCancha(38.8,-22.4,1.405,32,17),cP1=enCancha(7,6,giroPI,27,18),cP2=enCancha(37.7,10.7,giroPI,26,17),cS1=enCancha(-32.3,-28,.621,27.5,16.4),cS2=enCancha(-51,-6.7,.559,28.6,15)
const pie=(l,r=.25)=>l.map(([u,v])=>[u,v,r,r])
export const sitios=[
 ...[...caracas].map(([c,t])=>parque('Ciclorruta de la Caracas',LLANO,t[0][0],[c],cicloCaracas(t))),
 parque('Patio del Portal de Usme',PO,[-90,-30],['2_69','2_70','3_69','3_70','2_68'],patioBuses,{muebles:buses.flatMap(q=>cuerposBus(q).map(([u,v,L,g])=>[u,v,L,2.55,g])),libres:[[-168,-48,-90,40],[-100,-50,-156,-60],[-70,-38,40,150]]}),
 casa('Caseta del patio',PO,[-73.4,-69.4,-144.4,-140.6],caseta('#5b79ad','#33589c')),
 parque('Parque de Ciudadela del Portal',CP,[60,-30],['1_66','0_66'],parqueCiudadela,{quitar:[[4,cCP]],libres:[cCP,[32,48,-43.5,-28]],muebles:[...postesCancha(79.6,-36.4,giroCP,29),...pie([[32,-41],[62,-31],[69,-49],[92,-24]]),[38,-37.4,1.6,1.6,.4]]}),
 parque('Parque Diana Turbay',DT,[20,-30],['6_61','6_62','6_60'],parqueDiana,{quitar:[[4,cD1],[4,cD2]],libres:[cD1,cD2,[16,29,-90,-80]],muebles:[...filasDT.map(([u,v,l,g])=>[u+.27*sin(g),v-.27*cos(g),l,1.1,g]),...postesCancha(32.5,-57.1,1.386,33),...postesCancha(38.8,-22.4,1.405,32),...pie([[6,-60],[6,-14],[24,-78],[46,-40],[20,26],[33,74]]),[20,-86,1.6,1.6,.6]]}),
 parque('Parque Los Pinares',PI_,[0,0],['15_61'],parquePinares,{quitar:[[4,cP1],[5,[-26,-4,-27,-4]]],libres:[cP1,cP2,[-25,-4,-26,-5]],muebles:[...postesCancha(7,6,giroPI,27),...postesCancha(37.7,10.7,giroPI,26),...pie([[-24,-20],[-4,-9],[20,14],[24,-3],[46,-4]]),[-17.4,-17.6,1.6,1.6,.5]]}),
 casa('CAI Altamira',marco(...PI_.p(-28.3,-1),.889*cos(.95)+.4579*sin(.95),-.4579*cos(.95)+.889*sin(.95)),[-4,4,-3.3,3.3],cai,{predios:[2222499450]}),
 casa('Salón comunal Los Pinares',marco(...PI_.p(-37.4,-23.4),.889*cos(-.42)+.4579*sin(-.42),-.4579*cos(-.42)+.889*sin(-.42)),[-7.6,7.6,-5,5],salonPinares,{predios:[2222499449]}),
 parque('Parque San Cayetano',SC,[-45,-20],['17_69','18_69'],parqueSanCayetano,{quitar:[[4,cS1],[4,cS2]],libres:[cS1,cS2,[-93,-77,-59,-43]],muebles:[...postesCancha(-32.3,-28,.621,27.5),...postesCancha(-51,-6.7,.559,28.6),...trozos(muralSC).map(([u,v,l,g])=>[u,v,l,.24,g]),...trozos(barandaSC,2.4).map(([u,v,l,g])=>[u,v,l,.12,g]),...pie([[-112,-46],[-76,-26],[-20,-46],[-22,8],[-60,-44]]),[-87.4,-52,1.6,1.6,.5]]}),
 casa('San Cayetano salón',SC,[-74.6,-67.4,-55.6,-39.8],(k,c)=>pabellon(k,c,{H:3.4,pisos:1,mat:'cement',muro:'#d9d5c8',plana:'#e4e4df',vano:4})),
 casa('San Cayetano caseta',SC,[-88.6,-80,-15.8,-7.8],(k,c)=>pabellon(k,c,{H:3.2,pisos:1,muro:'#a65f42',teja:'#8fa09a',vano:3.6}))
]
const base=registro(sitios)
export const celdasParquesUsme=[...base.celdasHitos]
export const {sustituye,huellasCentro,murosInstitucionales,arboladoOnce,prepararCelda,dibujar}=base
