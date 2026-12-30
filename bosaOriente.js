// Oriente de Bosa, La Estancia y Perdomo: Jardines del Apogeo, tanques de Cazucá, patio eléctrico de La Rolita, Wavin Pavco,
// Coca-Cola, la concretera y los tanques de aceite, el parque Altos de la Estancia, el polideportivo, la iglesia y el colegio de
// La Estancia y la plaza de Santo Domingo. Formas y colores, de la aérea y de la calle; la Autopista Sur va en autopistaSur.js.
import {borde,desde,entre,herramientas,horario,recta} from './nacional.js'
import {cargarPagina} from './relieve.js'
import {tools} from './parquesSalitre.js'
import {cancha,explanada} from './predioPolicia.js'
import {recortar} from './prediosGrandesPiezas.js'
import {celdaDe,cinta,dentro,dibujarLote,disco,lados,lote,mover as correr,palabra,ponerEnMuro,sede} from './almacenesMarcas.js'
import {seco} from './clinicasPiezas.js'
import {puestos} from './autopistaSurDatos.js'
import {dibujarParques} from './parques.js'
import {celdasTerminalSur,cuposTerminal,dibujarTerminal,patioSur} from './bosaOrienteTerminal.js'
import {contornos,copas,patioColegio,pisosDe,predios} from './bosaOrienteDatos.js'
import {LAD,arrume,azar,base,bus,cilindro,fajas,furgon,malla,mayor,medio,mezcladora,monton,muro,techada,tramos} from './bosaOrientePiezas.js'
const {hypot,cos,sin,PI,min,max,round,abs,atan2,floor}=Math
const TEJA=['#c4a184','#b7937a']
// ---------- Registro: cada pieza se dibuja en la celda de su centro, y ahí mismo choca ----------
const piezas=new Map(),solidos=new Map()
const poner=(p,f)=>{const c=celdaDe(p);piezas.has(c)?piezas.get(c).push(f):piezas.set(c,[f])}
const choca=(x,z,w,d,a=0)=>{const c=celdaDe([x,z]);solidos.has(c)?solidos.get(c).push([x,z,w,d,a]):solidos.set(c,[[x,z,w,d,a]])}
const chocaTramo=([a,b],g)=>choca((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),g,atan2(b[1]-a[1],b[0]-a[0]))
const tapia=(l,op)=>{for(const t of tramos(l)){poner(medio(t),k=>muro(k,t,op));chocaTramo(t,.3)}}
const reja=(l,op)=>{const T=tramos(l,op?.largo??9);for(const [i,t] of T.entries()){poner(medio(t),k=>malla(k,t,{...op,fin:i===T.length-1}));chocaTramo(t,.2)}}
const rumbo=(a,b)=>atan2(b[1]-a[1],b[0]-a[0]),mover=(p,g,s,d=0)=>[p[0]+cos(g)*s-sin(g)*d,p[1]+sin(g)*s+cos(g)*d]
// Cerco alrededor de una cancha con una puerta de tres metros en el lado `puerta`.
const cerco=(q,puerta,op)=>q.forEach((a,i)=>{
 const b=q[(i+1)%q.length];if(i!==puerta){reja([a,b],op);return}
 const l=hypot(b[0]-a[0],b[1]-a[1]);reja([a,entre(a,b,.5-1.6/l)],op);reja([entre(a,b,.5+1.6/l),b],op)
})
const crecer=(q,m)=>{const c=medio(q);return q.map(p=>{const l=hypot(p[0]-c[0],p[1]-c[1]);return [c[0]+(p[0]-c[0])*(l+m)/l,c[1]+(p[1]-c[1])*(l+m)/l]})}

// ---------- Suelos ----------
const losaRolita=[[-8556.6,14840.1],[-8546.6,14836.6],[-8405.1,14811.5],[-8384.9,14811],[-8308,14814],[-8307.5,14816.7],[-8316.6,14826],[-8333.4,14830.5],[-8349.5,14851],[-8370.2,14863.6],[-8375.8,14872],[-8390.7,14885],[-8406.4,14897.5],[-8462.2,14910],[-8468.8,14909.8],[-8556.8,14922.4],[-8566.8,14903.4],[-8572.6,14877.7],[-8562.9,14847.4]]
const islaRolita=[[-8559.1,14884.3],[-8521.2,14879.2],[-8523.5,14891.2],[-8531.4,14905.4],[-8543.6,14911],[-8554,14908.6],[-8561.7,14895.7]]
// Laderas de pasto alrededor del patio de La Rolita, que el mapa dejaba en concreto.
const prados=[[[-8574.4,14841.5],[-8503.4,14803.5],[-8488.3,14779],[-8482.2,14753],[-8460.9,14741.9],[-8430.6,14748.2],[-8406.5,14741.5],[-8396.7,14723],[-8378.5,14724],[-8369.6,14744.5],[-8352.9,14793.2],[-8328.7,14801],[-8303,14811.5],[-8308,14814.5],[-8384.9,14811.5],[-8405.1,14812],[-8546.6,14837],[-8556.6,14840.5]],
 [[-8573.7,14842.8],[-8561.9,14839.5],[-8574.1,14865],[-8572.5,14896.2],[-8566.1,14919.9],[-8575.6,14911.3],[-8581.2,14887.2],[-8585.6,14862.4]],islaRolita]
// Talud del Portal del Sur: el concreto de base asomaba por encima de su pasto.
const taludPortal=[[-7296,13787.6],[-7296,13837],[-7349.5,13837],[-7338.8,13832.6],[-7345.2,13817.1],[-7381.5,13832.1],[-7382.2,13830.6],[-7306.5,13800.5],[-7300.1,13796.5]]
const plazaDomingo=[[-7474.8,16216.2],[-7450.2,16196.6],[-7402.6,16157.8],[-7388,16175.5],[-7385.6,16184.5],[-7391.5,16190.5],[-7408.8,16204.6],[-7450.6,16238.6]]
const patios=[ // [contorno, material de ciudad.js]
 [losaRolita,'asfalto'],
 [[[-6906,13906.7],[-6890,13898.4],[-6812.6,13858],[-6742,13995],[-6812,14031.5],[-6830,13998],[-6854.2,14011],[-6897.3,13934.8]],'asfalto'],
 [[[-7319,13458.5],[-7280,13438.5],[-7246.6,13474.6],[-7221.4,13524],[-7288.5,13562.5]],'asfalto'],
 [[[-8490,14600.5],[-8371.8,14548],[-8344,14604],[-8386.7,14645.1],[-8380,14710],[-8405.3,14727],[-8428.5,14733],[-8398.4,14705],[-8424,14664],[-8450,14650],[-8450,14625],[-8488,14618]],'recebo'],
 [[[-8362,14729.6],[-8327.1,14709],[-8303.4,14753.7],[-8314.3,14768],[-8337.1,14771],[-8351.7,14780],[-8361.8,14754.4]],'recebo'],
 [[[-8488,14450],[-8462,14450],[-8460,14470],[-8476,14476],[-8490,14466]],'losa'],
 [[[-8098.3,13822],[-8072.3,13811.5],[-8078.8,13796.5],[-8071.6,13792.8],[-8061.2,13808.6],[-8026.8,13805.2],[-8027.2,13812.3],[-8060.4,13817.9],[-8042.3,13840.7],[-8048.6,13846.2],[-8069.9,13821.7],[-8092.6,13827.6]],undefined],
 [patioSur,'asfalto'],[plazaDomingo,undefined],[patioColegio,'losa'],
 [[[-7774.6,13914.9],[-7762.2,13905.5],[-7749,13916.3],[-7765.9,13930.3]],'losa']
]
// ---------- Parqueaderos ----------
const lotes=[
 lote({id:'bosa.apogeo',pisos:[[[-7795,13960.6],[-7771.2,13943.8],[-7754.3,13954.2],[-7750.5,13964.8],[-7755.3,13976]]],filas:[[[-7793.6,13960.5],[-7775.5,13947.7],1,.75],[[-7770,13945.4],[-7757,13953.4],1,.75]]}),
 lote({id:'bosa.apogeo2',pisos:[[[-7705,13948.4],[-7693.7,13939.5],[-7669.5,13950.8],[-7684,13964.6]]],filas:[[[-7692.6,13940.4],[-7672.5,13949.8],1,.6],[[-7684.4,13963.6],[-7699.5,13952.8],1,.6]]})
]
export const parqueaderos=[...lotes,{id:'terminal.sur',suelo:.19,quieto:true,cupos:cuposTerminal}]
const S=sede({predios,pisos:pisosDe,lotes,nombre:'bosaOriente'})
export const sustituye=S.sustituye
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 // En la punta sur el relieve se acaba: ahí faltan páginas vecinas y no importa.
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>null))))
}

// ---------- Jardines del Apogeo ----------
const plaquetas=new Map()
{ // Lápidas a ras del prado, en hileras, sólo cerca de las vías internas.
 const ejes=[[[-7841.6,13903.6],[-7841.4,13918.8],[-7830.5,13943.7],[-7810.5,13960.2],[-7789,13968.3]],[[-7841.6,13903.6],[-7775,13851],[-7690,13790]],[[-7841.6,13903.6],[-7945,13880]],[[-7660,13935],[-7626,13900]],[[-8060,13815],[-7935,13760],[-7850,13700]],[[-8072,13812],[-8200,13800]]]
 for(const l of ejes)for(const [a,b] of tramos(l,5)){const g=rumbo(a,b);for(const s of [-1,1])for(let d=8;d<30;d+=3.6)for(const u of [0,2.5]){const p=mover(a,g,u+(d%7)*.1,s*d);if(azar(...p)<.18||!dentro(contornos.apogeo,...p))continue;const c=celdaDe(p);plaquetas.has(c)||plaquetas.set(c,[]);plaquetas.get(c).push([p[0],p[1],g])}}
}
function* apogeo(k,id){
 const l=plaquetas.get(id);if(k.n<2||!l)return
 for(const [i,[x,z,g]] of l.entries()){if(k.ocupado(x,z))continue;const q=horario([[-.42,-.28],[.42,-.28],[.42,.28],[-.42,.28]].map(([s,d])=>mover([x,z],g,s,d)));k.b.face('solid',q.map(p=>[p[0],.185,p[1]]),i%5?'#b9b7ae':'#8f8d84');if(i%80===79)yield}
}
// Cuatro aguas o pabellón de teja sobre un rectángulo.
function* teja(k,q,Y,h,alza,vuelo=.9){
 const r=horario(q),l=lados(r),i=l[0].largo>=l[1].largo?0:1,e=l[i],W=l[1-i].largo,P=(u,v,y)=>k.punto(desde(e,u,-v),y),o=vuelo,m=min(W/2,e.largo/2),y=Y+h,b=y-o*alza/m,A=P(m,W/2,y+alza),B=P(e.largo-m,W/2,y+alza),L=e.largo
 const c=(p,t)=>k.b.face('clay',p,t,p.flatMap((_,j)=>[[0,0],[L*.3,0],[L*.3,W*.3],[0,W*.3]][j]))
 c([P(L+o,-o,b),P(-o,-o,b),A,B],TEJA[0]);c([P(-o,W+o,b),P(L+o,W+o,b),B,A],TEJA[1]);c([P(-o,-o,b),P(-o,W+o,b),A],TEJA[1]);c([P(L+o,W+o,b),P(L+o,-o,b),B],TEJA[0])
 if(k.n)k.b.face('solid',[P(-o,-o,b),P(L+o,-o,b),P(L+o,W+o,b),P(-o,W+o,b)],'#6b5140')
 yield
}
function* casaBlanca(k,p,h=3.2,alza=2.2){
 const q=horario(p),{y,pie}=base(k,q);for(const e of lados(q)){k.paño(e,0,e.largo,pie,y+h-pie,'#e9e6dc');if(k.n){k.paño(e,0,e.largo,pie,y+.7-pie,'#8d7c66','solid',.04);if(k.n===2)for(let s=2;s<e.largo-1.6;s+=3.6){k.paño(e,s,s+1.3,y+1,1.2,'#3f3a33','glass',.05);k.paño(e,s-.08,s+1.38,y+.9,.1,'#6b4a35','solid',.1)}}}
 yield* teja(k,q,y,h,alza)
}
const dibujos={
 *2999380001(k,p){ // pabellón de espera: teja en punta sobre columnas
  const q=horario(p),{y,pie}=base(k,q);k.prisma(q,pie,y-pie+.05,'#a89a86','#b7a894')
  for(const a of q)k.rod(a,a,y,y+3,.16,'#5b4334');k.prisma(crecer(q,-2.6),y,3,'#e9e6dc');yield* teja(k,q,y,3,3.2,1.2)
 },
 *2999380002(k,p){yield* casaBlanca(k,p)},*2999380003(k,p){yield* casaBlanca(k,p,4.2,3)},*2999380004(k,p){yield* casaBlanca(k,p,3.6,2.4)},
 *2999380005(k,p){ // cafetería: tambor blanco con zócalo de piedra
  const c=medio(p),{y,pie}=base(k,p);cilindro(k,c,5.5,pie,y+5.2-pie,'#eceae3','#b9b6ac');if(!k.n)return
  cilindro(k,c,5.58,pie,y+.9-pie,'#8a7358');const e=borde(...[[-7748.4,13974],[-7746.6,13977.2]]);yield
  if(k.n===2){const w=borde(p[4],p[5]);ponerEnMuro(k,w,w.largo*.5,y+3.4,.62,palabra('CAFETERIA','#4a4f52',{w:.5,h:1,g:.13}),.22)}
 },
 *2999380006(k,p){yield* techada(k,p,{h:4,w:12,alza:1,muro:'#cfccc0',m:'solid'})},*2999380007(k,p){yield* techada(k,p,{h:4,w:10,alza:1,muro:'#cfccc0',m:'solid',techo:['#6f7f8c','#64737f']})},*2205808130(k,p){yield* techada(k,p,{h:3.6,w:9,alza:.8,muro:'#cfccc0',m:'solid'})},*2205808131(k,p){yield* techada(k,p,{h:3.6,w:7.5,alza:.8,muro:'#cfccc0',m:'solid'})},
 *2205066752(k,p){yield* casaBlanca(k,p,4,2.4)},
 // ---------- Tanques de Cazucá ----------
 *2999380011(k){yield* tanque(k,[-8443.4,15206.6],68,5.5)},*2999380012(k){yield* tanque(k,[-8406.1,15182.4],74.4,5.5)},
 *2999380013(k,p){yield* techada(k,p,{h:5.2,w:13,alza:.8,muro:'#c9c6ba',m:'concretoFoto',techo:['#3f6fae','#38649f'],claros:'#6f97c4'})},
 *2999380014(k,p){yield* techada(k,p,{h:3.6,w:18,alza:1,muro:'#bfbbae',m:'solid'})},
 *2999380015(k,p){const q=horario(p),{y,pie}=base(k,q);k.prisma(q,pie,y+1.4-pie,'#b9b5a8','#9d998d')},
 // ---------- La Rolita ----------
 *2204747267(k,p){yield* techada(k,p,{h:6,w:7.4,alza:1.8,tipo:'diente',eje:borde([-8462.9,14917.4],[-8468.3,14925.2]),muro:'#d9d9d3',m:'solid',techo:['#eceae2','#e2e0d8'],claros:null})},
 *2204747266(k,p){yield* techada(k,p,{h:5.4,w:12,alza:.5,muro:'#dedfda',m:'solid',techo:['#eceae4','#e4e2dc'],claros:null})},
 *2999380021(k,p){yield* oficina(k,p)},*2999380022(k,p){yield* oficina(k,p)},*2999380023(k,p){yield* oficina(k,p,3)},*2204747264(k,p){yield* oficina(k,p,3.4)},*2204743171(k,p){yield* oficina(k,p,3.4)},
 // ---------- Wavin Pavco ----------
 ...Object.fromEntries([2207069700,2207069701,2207073908,2207073910].map(i=>[i,function*(k,p){
  const {L,Y}=yield* techada(k,p,{h:7.4,w:15,alza:1.7,muro:'#a35b42',techo:['#777872','#6b6c67'],zoc:[1.2,'#b3a084']})
  if(k.n)for(const e of L)if(e.largo>24){k.paño(e,2,e.largo-2,Y+5.4,1,'#59666b',k.n===2?'glass':'solid',.05);yield}
 }])),
 // ---------- Coca-Cola ----------
 *2206635591(k,p){
  const {L,Y}=yield* techada(k,p,{h:9,w:14,alza:1.3,muro:'#c9ced0',m:'solid',techo:['#3f6785','#38607c','#7f9db0','#dfe3e2','#e6e8e6','#cfd5d3','#a9b3b2','#9da8a6'],claros:'#c3ced3',zoc:[2.2,'#a8a49a'],remate:'#3f6785'})
  if(k.n)for(const e of L)if(e.largo>40)for(let s=5;s<e.largo-5;s+=8)k.paño(e,s,s+3.8,Y+.1,3.8,'#7f8a8e','solid',.08)
 },
 *2206635590(k,p){const {L,Y}=yield* techada(k,p,{h:6.4,w:11,alza:1,muro:'#d8d4c9',m:'solid',techo:['#b3342e','#a42f2a'],claros:null});for(const e of L)yield* fajas(k,e,{Y,pisos:2,piso:3.1})},
 *2206635588(k,p){yield* techada(k,p,{h:5.4,w:12,alza:1,muro:'#b3574a',m:'solid',techo:['#6b3a34','#5f342f']})},
 // ---------- Concretera ----------
 *2204739072(k,p){const {L,Y}=yield* techada(k,p,{h:7,w:30,alza:2.4,muro:'#d8d5c8',m:'solid',techo:['#e6dcc6','#ded4be'],claros:null,remate:'#2b4fa3'});if(k.n)for(const e of L)if(e.largo>25)k.paño(e,e.largo*.3,e.largo*.55,Y,5,'#3a4043','solid',.06)},
 *2204739073(k,p){yield* techada(k,p,{h:5.6,w:16,alza:1.6,muro:'#2f51a8',m:'solid',techo:['#2747a0','#223f90'],claros:null})},
 *2204739074(k,p){const {L,Y}=yield* techada(k,p,{h:9.5,w:19,alza:2.4,muro:'#7f93ad',m:'solid',techo:['#4d6fa6','#446398'],claros:'#cfd8e2'});if(!k.n)return
  for(const e of L){k.paño(e,0,e.largo,Y-.3,1.5,'#a7a598','solid',.05);if(e.largo>30)k.paño(e,0,e.largo,Y+7,.7,'#dfe3e4','solid',.05);if(e.largo>14)for(let s=4;s<e.largo-6;s+=15){k.paño(e,s,s+5,Y,4.8,'#5a6670','solid',.09);if(k.n===2)for(let h=.6;h<4.8;h+=.7)k.paño(e,s,s+5,Y+h,.06,'#3f4950','solid',.11)}
   if(k.n===2)for(let s=1;s<e.largo;s+=3)k.paño(e,s,s+.12,Y+1.2,8,'#6b7f9a','solid',.04);yield}
 },
 // ---------- La Estancia ----------
 *2205816665(k,p){ // coliseo: pórticos de concreto, ladrillo y una faja de luz bajo la cubierta
  const {L,Y,pie}=yield* techada(k,p,{h:8.4,w:29,alza:2.6,eje:borde([-7703.1,14372.8],[-7686.9,14403.4]),muro:'#9c6650',techo:['#a7aea6','#9aa29a'],claros:'#d5dad5'})
  if(!k.n)return
  for(const e of L){for(let s=.3;s<e.largo-.5;s+=5.7)k.paño(e,s,s+.6,pie,Y+8.3-pie,'#c2beb3','solid',.3);k.paño(e,.4,e.largo-.4,Y+6.3,1.3,'#5b686c',k.n===2?'glass':'solid',.06);yield}
  const e=L.find(e=>(e.a[0]+e.q[0])/2<-7718);if(e&&k.n===2)for(const u of [.35,.6])k.paño(e,e.largo*u,e.largo*u+2.6,Y,2.7,'#2f5e49','solid',.12)
 },
 *2999380031(k,p){yield* iglesia(k)},*2999380032(){},
 ...Object.fromEntries([2999380041,2999380042,2999380043,2999380044].map(i=>[i,function*(k,p){
  const q=horario(p),{y,pie}=base(k,q),H=9.9,L=lados(q);for(const e of L){k.paño(e,0,e.largo,pie,y+H-pie,'#d3c39c');if(e.largo>9)yield* fajas(k,e,{Y:y,pisos:3,piso:3.2,ante:1.05,alto:1.35,marco:'#e9e6da'});if(k.n)k.paño(e,0,e.largo,y+H-.5,.5,'#2f5fb0','solid',.1)}
  k.piso(q,'#e4e2da',()=>y+H);yield
 }])),
 *2205427801(k,p){const {L,Y}=yield* techada(k,p,{h:6,w:10,alza:1.2,muro:'#b8c89a',m:'solid',techo:['#8fae4f','#d9dfc6'],claros:'#e6ead9'});if(k.n)for(const e of L)k.paño(e,.3,e.largo-.3,Y+.1,2,'#4f6b3f','solid',.06)},
 // ---------- Bosa La Azucena: colegio y policía ----------
 ...Object.fromEntries([[2999380061,3],[2999380062,3],[2203719349,3],[2203719351,1]].map(([i,P])=>[i,function*(k,p){
  const {L,Y}=yield* techada(k,p,{h:P*3.1+.4,w:12,alza:1.1,muro:'#a06a55',techo:i===2203719349?['#8fa9bd','#86a0b4']:['#2c469c','#27408f'],claros:null,remate:'#d9d3c4'});for(const e of L)if(e.largo>8)yield* fajas(k,e,{Y,pisos:P,piso:3.1,ante:1.1,alto:1.3})
 }])),
 *2203723410(k,p){
  const {L,Y}=yield* techada(k,p,{h:9.6,w:26,alza:1.2,muro:'#a06c58',techo:['#8ba2b3','#8299ab'],claros:null,remate:'#d5d2c8'});for(const e of L)if(e.largo>9)yield* fajas(k,e,{Y,pisos:3,piso:3.1,ante:1.2,alto:1.2,marco:'#e3e1d8'})
  const e=L.reduce((a,b)=>b.largo>20&&b.a[0]+b.q[0]>(a?a.a[0]+a.q[0]:-1e9)?b:a,null);if(e&&k.n===2){k.paño(e,e.largo*.2,e.largo*.8,Y+2.75,.9,'#2f6b3c','solid',.14);ponerEnMuro(k,e,e.largo/2,Y+2.92,.56,palabra('POLICIA','#f0f2ee',{w:.62,h:1,g:.17}),.18)}
 },
 // ---------- Portal del Sur: Metrosur y SuperCADE ----------
 *2206643723(k,p){const {L,Y}=yield* techada(k,p,{h:8.2,w:15,alza:1,techo:['#6d6f6e','#636564'],muro:'#a3674f',remate:'#8f5642'});for(const e of L)if(e.largo>14)yield* fajas(k,e,{Y,pisos:2,piso:3.9,ante:1.3,alto:1.5,marco:'#6b5a4c',paso:2.8})},
 *2206221829(k,p){const {L,Y}=yield* techada(k,p,{h:5,w:22,alza:2.2,muro:'#dcdad2',m:'solid',techo:['#2f4ea3','#2a4796'],claros:null,zoc:[1,'#9aa0a0']});for(const e of L)if(e.largo>18)yield* fajas(k,e,{Y,ante:1.3,alto:1.8})},
 // ---------- Santo Domingo ----------
 ...Object.fromEntries([2206258768,2206258769].map(i=>[i,function*(k,p){const {L,Y}=yield* techada(k,p,{h:4,w:9,alza:1,techo:['#e9e8e2','#dddcd6'],claros:null,zoc:[.9,'#3f6d9c']});for(const e of L)if(e.largo>20)yield* fajas(k,e,{Y,ante:1.3,alto:1.2})}])),
 *2999380051(k,p){ // CAI: caseta blanca con franja verde
  const q=horario(p),{y,pie}=base(k,q);for(const e of lados(q)){k.paño(e,0,e.largo,pie,y+3.4-pie,'#eceeea');if(!k.n)continue;k.paño(e,.5,e.largo-.5,y+1,1.4,'#41525a','glass',.05);k.paño(e,0,e.largo,y+2.6,.8,'#3c7a3f','solid',.1)}
  k.piso(q,'#d9dcd6',()=>y+3.4);const e=mayor(lados(q));if(k.n===2)ponerEnMuro(k,e,e.largo/2,y+2.72,.56,palabra('CAI','#f2f4f0',{w:.7,h:1,g:.2}),.14);yield
 }
}
function* oficina(k,p,h=5.6){
 const q=horario(p),{y,pie}=base(k,q);for(const e of lados(q)){k.paño(e,0,e.largo,pie,y+h-pie,'#eeeeea');if(e.largo>6)yield* fajas(k,e,{Y:y,pisos:h>4?2:1,piso:2.7,ante:.9,alto:1.3,marco:'#4f9a45'});if(k.n)k.paño(e,0,e.largo,y+h-.35,.35,'#4aa03f','solid',.08)}
 k.piso(q,'#f0f0ec',()=>y+h);yield
}
// Tanque enterrado a medias en la ladera: muro de concreto, terraplén y domo de gajos blancos.
function* tanque(k,c,y,h){
 const r=21.4,N=k.n===2?28:k.n?16:10,pie=min(...Array.from({length:12},(_,i)=>k.altura(c[0]+r*cos(i*PI/6),c[1]+r*sin(i*PI/6))))-.6
 const A=Array.from({length:N},(_,i)=>[cos(i*2*PI/N),sin(i*2*PI/N)]),P=(i,s,Y)=>{const a=A[(i+N)%N];return k.punto([c[0]+a[0]*s,c[1]+a[1]*s],Y)}
 for(let i=0;i<N;i++){
  k.b.face('concretoFoto',[P(i,r,pie),P(i+1,r,pie),P(i+1,r,y+h),P(i,r,y+h)].reverse(),'#c4c0b4',[0,0,2.4,0,2.4,(y+h-pie)*.5,0,(y+h-pie)*.5])
  if(k.n)k.b.face('solid',[P(i,r+.35,y+h-.6),P(i+1,r+.35,y+h-.6),P(i+1,r+.35,y+h),P(i,r+.35,y+h)].reverse(),'#8f9a9c')
  // Domo: tres anillos, con gajos alternos.
  const f=[[1.016,0],[.74,2.3],[.4,3.7],[0,4.3]];for(let j=0;j<3;j++){const [s,a]=f[j],[t,b]=f[j+1];k.b.face('solid',(t?[P(i+1,r*s,y+h+a),P(i,r*s,y+h+a),P(i,r*t,y+h+b),P(i+1,r*t,y+h+b)]:[P(i+1,r*s,y+h+a),P(i,r*s,y+h+a),P(i,0,y+h+b)]),(i+j)%2?'#e2e0d6':'#d3d1c7')}
  if(k.n&&i%2===0){const a=A[i],q=[c[0]+a[0]*(r+1.6),c[1]+a[1]*(r+1.6)],g=k.altura(...q);if(y-g>1){const s=(y-g)*1.3,t=[A[i],A[(i+2)%N]].map(([u,v])=>[[c[0]+u*r,c[1]+v*r],[c[0]+u*(r+s),c[1]+v*(r+s)]]);k.b.face('grass',[k.punto(t[0][0],y),k.punto(t[1][0],y),k.punto(t[1][1],k.altura(...t[1][1])-.2),k.punto(t[0][1],k.altura(...t[0][1])-.2)],'#99d49d',[0,0,.8,0,.8,s/6,0,s/6])}}
  if(i%6===5)yield
 }
}
// Palabra centrada con las letras de palo seco de las clínicas, que traen la Q; la Z se dibuja aquí.
const abc={...seco,Z:[.66,[[.05,1],[.6,1],[.05,0],[.6,0]]]}
function rotulo(t,c,g){let x=0;const o=[];for(const l of t){const [w,...r]=abc[l];for(const p of r)o.push(...cinta(p.map(([u,v])=>[u+x,v]),g).map(q=>[c,q]));x+=w+.14}return correr(o,-(x-.14)/2,0)}
// San Ezequiel Moreno: frente de ladrillo claro con machones grises, torre con campanario y nave de bóveda blanca.
function* iglesia(k){
 const F=borde([-7672.7,14469.9],[-7650.8,14458.7]),W=F.largo,b=base(k,[desde(F,2,-4),desde(F,W-2,-4),desde(F,W/2,-30)]),{y,pie}=b,L='#b28b62',G='#858b92',n=k.n
 const R=(u0,u1,v0,v1)=>horario([desde(F,u0,v0),desde(F,u1,v0),desde(F,u1,v1),desde(F,u0,v1)]),V=y+5.4,vano=(e,s,h,w,a,c,z)=>{const r=w/2;k.paño(e,s-r,s+r,h,a,c,'solid',z);ponerEnMuro(k,e,s,h+a,r,[[c,[[-1,0],[1,0],[.71,.71],[-.71,.71]]],[c,[[-.71,.71],[.71,.71],[.38,.92],[-.38,.92]]]],z)},
  ventana=(e,s,h,w,a)=>{if(n===2)vano(e,s,h-.1,w+.24,a+.1,'#e6e6e2',.06);vano(e,s,h,w,a,'#4d6470',.09);if(n===2){k.paño(e,s-.04,s+.04,h,a+w*.45,'#e6e6e2','solid',.11);k.paño(e,s-w/2,s+w/2,h+a*.55,.07,'#e6e6e2','solid',.11)}}
 // Nave: muros bajos, viga gris y bóveda de zinc con la cruz negra.
 const nave=R(4,W-4,-9.6,-28);for(const e of lados(nave)){k.paño(e,0,e.largo,pie,V-pie,L,LAD);if(!n)continue;k.paño(e,0,e.largo,V-1,1,G,'solid',.12);if(e.largo>17.5&&e.largo<19)for(let s=1.6;s<e.largo;s+=3.1)ventana(e,s,y+1.2,1,1.9);yield}
 const M=n===2?12:n?8:4,u0=3.6,u1=W-3.6,rr=(u1-u0)/2,arco=t=>[(u0+u1)/2-rr*cos(PI*t/M),V+6.4*sin(PI*t/M)],tr=[[-9.4,-15,'#dedfdc'],[-15,-17.6,'#3a3d42'],[-17.6,-28.4,'#dedfdc']]
 for(let t=0;t<M;t++){const [a,c]=arco(t),[d,f]=arco(t+1);for(const [v0,v1,col] of n?tr:[[-9.4,-28.4,'#dedfdc']])k.b.face('solid',[k.punto(desde(F,a,v0),c),k.punto(desde(F,a,v1),c),k.punto(desde(F,d,v1),f),k.punto(desde(F,d,v0),f)].reverse(),n&&abs(t+.5-M/2)<1?'#3a3d42':col)
  // Tímpano del fondo: gajos azules y blancos.
  k.b.face('solid',[k.punto(desde(F,a,-28.4),c),k.punto(desde(F,(u0+u1)/2,-28.4),V),k.punto(desde(F,d,-28.4),f)].reverse(),t%2?'#33508f':'#dfe3e6')
 }
 yield
 // Ábside bajo, en medio tambor.
 {const c=desde(F,W/2,-28),r=6;const N=n===2?12:6,g=rumbo(F.a,F.q),A=Array.from({length:N+1},(_,i)=>mover(c,g,r*cos(PI*i/N),r*.75*sin(PI*i/N)));for(let i=0;i<N;i++){const e=borde(A[i],A[i+1]),o=(e.a[0]-c[0])*e.uz-(e.a[1]-c[1])*e.ux>0?e:borde(A[i+1],A[i]);k.paño(o,0,o.largo,pie,V-.6-pie,L,LAD)}k.piso(A,'#9a9c9c',()=>V-.6)}
 yield
 // Frente de dos pisos.
 const H=9.2,fr=R(0,W,0,-9.6);for(const e of lados(fr)){
  k.paño(e,0,e.largo,pie,y+H-pie,L,LAD);if(!n)continue
  k.paño(e,0,e.largo,y+H-.7,.7,G,'solid',.35);k.paño(e,0,e.largo,y+4.4,.35,G,'solid',.2);const m=round(e.largo/4.1);for(let i=0;i<=m;i++){const s=e.largo*i/m;k.paño(e,max(0,s-.28),min(e.largo,s+.28),pie,y+H-pie,G,'solid',.26)}
  if(abs(e.ux-F.ux)<.01||abs(e.ux+F.ux)>.99&&e.largo>20){
   if((e.a[1]+e.q[1])/2>14466){yield;continue}
   // Cara de la calle: dos paños blancos a la izquierda, reja gris alta bajo la torre y arcos en los demás.
   const w=e.largo/m,de=i=>[e.largo-(i+1)*w+.3,e.largo-i*w-.3] // i desde la izquierda de quien mira
   for(let i=0;i<m;i++){const [a,c]=de(i),s=(a+c)/2;if(i===1){k.paño(e,a,c,y+.2,3.9,'#e9eae8','solid',.1);k.paño(e,a,c,y+4.9,2.6,'#eef0ee','solid',.12);if(n===2){ponerEnMuro(k,e,s,y+6.45,.34,rotulo('PARROQUIA','#3d4247',.15),.16);ponerEnMuro(k,e,s,y+5.8,.34,rotulo('SAN EZEQUIEL','#3d4247',.15),.16);ponerEnMuro(k,e,s,y+5.2,.34,rotulo('MORENO','#3d4247',.15),.16)}}
    else if(i===m>>1){k.paño(e,a,c,y+.1,H-1.4,'#5d6468','solid',.1);if(n===2)for(let u=a;u<c;u+=.45)k.paño(e,u,u+.07,y+.1,H-1.4,'#c3c8ca','solid',.16);k.paño(e,a+.4,c-.4,y,2.9,'#4a3226','solid',.2)}
    else{ventana(e,s,y+1.5,1.1,1.9);ventana(e,s,y+5.4,1.1,1.9)}}
  }else if(e.largo<11)for(const s of [e.largo*.27,e.largo*.73]){ventana(e,s,y+1.5,1,1.9);ventana(e,s,y+5.4,1,1.9)}
  yield
 }
 k.piso(fr,'#8f9294',()=>y+H)
 // Torre.
 const T=R(W/2-3.9,W/2+3.9,-.6,-8.4),h=9.4;for(const e of lados(T)){
  k.paño(e,0,e.largo,y+H,h,L,LAD);if(!n)continue
  for(const s of [0,e.largo-.5])k.paño(e,s,s+.5,y+H,h,G,'solid',.1);k.paño(e,0,e.largo,y+H+h-.7,.7,G,'solid',.45);k.paño(e,.5,e.largo-.5,y+H+h-2.4,1.5,'#6d7378','solid',.05)
  for(const s of [e.largo*.32,e.largo*.68]){vano(e,s,y+H+4,1.3,1.4,'#22262a',.08)}
  if(n===2){ponerEnMuro(k,e,e.largo/2,y+H+1.9,1,[...disco('#d9dbd8',0,0,1.2,12),...disco('#46606a',0,0,1,12,1)],.08)}
  yield
 }
 k.piso(T,'#8b8f92',()=>y+H+h);const c=medio(T);cilindro(k,c,1.5,y+H+h,1.5,'#b9bdbf','#9da2a5',{domo:.8});k.prisma(recta(borde(c,mover(c,rumbo(F.a,F.q),1)),0,0,.34,.34),y+H+h+2,4,'#6f8fae');k.prisma(recta(borde(c,mover(c,rumbo(F.a,F.q),1)),0,0,2.6,.34),y+H+h+4.5,.36,'#6f8fae')
 yield
}

// ---------- Piezas sueltas ----------
{ // Apogeo: claustro de piedra, fuente, monumento, osario, portería y muros bajos.
 const cl=[[-7660,13896.1],[-7645.7,13879.2],[-7619.5,13902],[-7633.8,13920.8]]
 poner([-7640,13900],function*(k){if(!k.n)return;for(let i=0;i<4;i++)k.s.strip(cl[i],cl[(i+1)%4],2.4,.19,'#b9b5aa','paving',true);k.s.strip([-7674.6,13941.9],[-7648.1,13907.9],2,.19,'#b9b5aa','paving',true);yield})
 poner([-7797.6,13917.6],k=>{const y=k.altura(-7797.6,13917.6);cilindro(k,[-7797.6,13917.6],3.6,y-.4,.95,'#d9d7cf','#c9c6bd')});choca(-7797.6,13917.6,5.4,5.4)
 for(const [x,z] of [[-7927.4,13848.3],[-7853.1,13631],[-8152.8,13783.1]]){poner([x,z],k=>{const y=k.altura(x,z);cilindro(k,[x,z],3.2,y-.4,.6,'#c9c5ba','#b9b5aa');k.prisma([[x-.5,z-.5],[x+.5,z-.5],[x+.5,z+.5],[x-.5,z+.5]],y+.3,3.2,'#e3e1d9')});choca(x,z,1.1,1.1)}
 const os=[[-8116.9,13732.5],[-8106.5,13729.5],[-8099.4,13749.9],[-8108.5,13751.1]],eo=borde(os[1],os[2])
 for(let i=0;i<4;i++){const q=recta(eo,eo.largo/2,(i-1.5)*2.4-5,eo.largo-1,1);poner(medio(q),k=>{const {y,pie}=base(k,q);k.prisma(horario(q),pie,y+1.9-pie,'#dcdad2','#c5c2b8');if(k.n===2)for(const e of lados(horario(q)))if(e.largo>5)for(let s=.4;s<e.largo-1;s+=1.1)for(const h of [.2,1.05])k.paño(e,s,s+.9,y+h,.7,'#b3afa4','solid',.03)});const m=medio(q);choca(...m,eo.largo-1,1,atan2(eo.uz,eo.ux))}
 // Portería: caseta blanca bajo un toldo azul.
 const pt=[-7733.4,13981.4],e=borde(pt,mover(pt,.36,1));poner(pt,k=>{const y=k.altura(...pt);k.prisma(horario(recta(e,0,0,3.4,2.8)),y-.3,2.9,'#eceae2');k.prisma(horario(recta(e,0,0,8.4,4.2)),y+2.75,.35,'#3a4c94','#44579f');if(k.n){for(const [u,v] of [[-3.9,-1.8],[3.9,-1.8],[3.9,1.8],[-3.9,1.8]]){const q=desde(e,u,v);k.rod(q,q,y,y+2.8,.07,'#c9ccd2')}for(const f of lados(horario(recta(e,0,0,3.4,2.8))))k.paño(f,.4,f.largo-.4,y+1,1.1,'#47555b','glass',.04)}});choca(...pt,3.4,2.8,.36)
}
// Ventas de flores de la entrada: baldes con ramos frente a los puestos de autopistaSur.js.
for(const [x,z,g] of puestos)if(x>-7800&&x<-7700&&z>13980)poner([x,z],k=>{
 if(k.n<2)return;const e=borde([x,z],mover([x,z],g,1)),flor=['#d8383f','#f0c02c','#f2efe6','#d86aa0','#8a4fa0','#e8842c']
 for(let i=0;i<4;i++){const [X,Z]=desde(e,-1.05+i*.7,1.02);k.b.rod('solid','#3f5b50',[X,.17,Z],[X,.56,Z],.13,.18,6);k.b.rod('solid','#4f7d45',[X,.56,Z],[X,.8,Z],.1,.27,6);{const c=flor[floor(azar(x,i)*6)];k.b.rod('solid',c,[X,.76,Z],[X,.9,Z],.22,.3,6);k.b.rod('solid',c,[X,.9,Z],[X,1.1,Z],.3,.05,6)}}
})
// Cazucá: tapia por el lindero, con el portón en la punta norte, y la vía de servicio.
{const c=contornos.cazuca.map(p=>p[0]===-8390.2?[-8392.5,15086.4]:p),i=c.findIndex(p=>p[0]===-8488.4);tapia([...c.slice(i+1),...c.slice(0,i+1)],{h:2.3,c:'#b3ada0'})
 poner([-8493,15030],k=>{const a=c[i],b=c[i+1];malla(k,[a,b],{h:2.6,c:'#3a5f86',cada:1,rieles:[.1,.98]})});chocaTramo([c[i],c[i+1]],.2)}
// La Rolita: pórticos con los cargadores arriba, buses y reja.
const porticos=[[[-8550.6,14845.1],[-8397.3,14821.8],23.4],[[-8523.8,14884],[-8407.6,14862.6],25]]
for(const [a,b,w] of porticos){
 const e=borde(a,b),N=round(e.largo/9.7),H=5.6
 for(let i=0;i<=N;i++){
  const u=e.largo*i/N,p=desde(e,u,-w/2),q=[desde(e,u,0),desde(e,u,-w)];for(const z of q)choca(...z,.45,.45,atan2(e.uz,e.ux))
  poner(p,k=>{
   if(!k.n)return
   const y=k.altura(...p)+H,c='#aeb6b8';if(k.n===1&&i%2)return
   for(const z of q)k.rod(z,z,k.altura(...z)-.2,y,.2,c);k.rod(q[0],q[1],y,y,.17,c)
   if(i<N){const y1=k.altura(...desde(e,e.largo*(i+1)/N,-w/2))+H;for(const v of k.n===2?[0,-w/3,-w*2/3,-w]:[0,-w])k.rod(desde(e,u,v),desde(e,e.largo*min(N,i+(k.n===2?1:2))/N,v),y,k.n===2?y1:y,.13,c)}
   if(k.n===2&&i%2===0)for(const v of [-w*.25,-w*.72]){const [x,z]=desde(e,u+3,v);k.b.box('solid','#e8e9e6',x,y+.8-k.altura(x,z),z,2.8,1.5,2.2,atan2(e.uz,e.ux))}
  })
 }
}
{
 const e=borde(...porticos[0]),g=atan2(e.uz,e.ux),f=borde(...porticos[1]),B=[]
 for(let i=0;i<8;i++)B.push([...desde(e,112+i*4.1,-17.2),g+PI/2-.32]);for(let i=0;i<4;i++)B.push([...desde(e,124+i*4.1,-5.6),g+PI/2-.32]);for(let i=0;i<4;i++)B.push([...desde(f,8+i*4.2,-7),g+PI/2-.32]);B.push([...desde(f,34,-7),g+PI/2-.32],[...desde(e,8,-17.2),g+PI/2-.32])
 for(let i=0;i<4;i++)B.push([...desde(e,161.5+i*4,-8),g+PI/2-.32]);for(let i=0;i<3;i++)B.push([...desde(e,162+i*4,-21.6),g+PI/2-.32])
 for(const q of B){poner(q,k=>bus(k,q));choca(q[0],q[1],12,2.55,q[2])}
 reja([[-8309,14812],[-8351.4,14807.5],[-8386.3,14806],[-8430.5,14810.5],[-8541.6,14831],[-8560.5,14836.5],[-8575,14863],[-8574.5,14897],[-8560.5,14930]],{h:2.6,c:'#5b7a5c'})
 tapia([[-8464,14926.5],[-8416,14918.5],[-8377,14877.5]],{h:2.3,c:'#c9c6bb'})
}
// Pavco: arrumes de tubería, silo y muro de la Carrera 72.
{
 const AZ=['#3f739c','#3f739c','#4a80a6'],AM=['#d3bd55','#d3bd55','#d9cb86','#cf5a2b'],BL=['#e6e6e0','#e6e6e0','#c9cdcc'],TU=['#4f8f9b','#43808f','#d3d6d1']
 for(const p of [[[-6893.8,13911.5],[-6881.8,13934.8],13,AZ],[[-6875.5,13945.2],[-6848.6,13999.5],6,[...AM,'#5fae9c']],[[-6857.6,13935.5],[-6823.8,14001.6],5,AM],[[-6850.5,13931.8],[-6817.8,13994.6],5,AM],[[-6834,13915.8],[-6802.3,13977],2.6,BL],[[-6823.4,13911.8],[-6792,13973],4.4,[...BL,'#c9a24a']],[[-6817.5,13908.5],[-6784.5,13973],5,['#d3bd55','#9a7a4a','#2f7fb8']],[[-6802.5,13899.5],[-6777.5,13948],11,TU]]){
  const l=hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]);for(let i=0,n=round(l/31)||1;i<n;i++){const a=entre(p[0],p[1],i/n),b=entre(p[0],p[1],(i+1)/n);poner(medio([a,b]),k=>arrume(k,[a,b,p[2],p[3]]));const m=medio([a,b]);choca(...m,l/n,p[2],rumbo(a,b))}
 }
 poner([-6896.7,14071.2],k=>{const y=k.altura(-6896.7,14071.2);cilindro(k,[-6896.7,14071.2],3,y-.4,13,'#e9eae6','#d5d7d3',{domo:1})});choca(-6896.7,14071.2,5.4,5.4)
}
// Coca-Cola: tractomulas en el patio y muro rosado.
{
 const e=borde([-7313.3,13499.1],[-7278.7,13542]),g=rumbo([-7325.4,13458],[-7290.5,13568.3])
 for(let i=0;i<6;i++){const p=mover([-7311,13474],g,i*13.5,-1.5),q=[...p,g+1.05,i%3===1?'#b9342e':'#e6e6e1'];if(i===2)continue;poner(p,k=>furgon(k,q));choca(...p,12.4,2.5,q[2])}
 for(let i=0;i<3;i++){const p=[-7281+i*4.2,13474+i*2],q=[...p,rumbo([-7285,13462],[-7291,13474]),['#3a4340','#3f6b46','#2f3a38'][i]];poner(p,k=>furgon(k,q));choca(...p,12.4,2.5,q[2])}
 tapia([[-7229.5,13408],[-7318,13453.6]],{h:3,c:'#b8705c',banda:[.8,'#8f5548']});tapia([[-7319.5,13456],[-7287.6,13566]],{h:3,c:'#b8705c',banda:[.8,'#8f5548']});tapia([[-7287.6,13566],[-7222,13533]],{h:3,c:'#b8705c',banda:[.8,'#8f5548']})
}
// Concretera: silos, banda, montones y mezcladoras.
for(const [i,p] of [[-8371,14626],[-8366.2,14623],[-8379,14629.5],[-8385.5,14626.5]].entries()){poner(p,k=>{const y=k.altura(...p);for(let j=0;j<4;j++){const q=mover(p,j*PI/2+.4,1.4);if(k.n)k.rod(q,q,y-.3,y+4,.14,'#7f8a92')}cilindro(k,p,1.35,y-.4,3.9,'#8d979c');cilindro(k,p,1.9,y+3.4,10.5,i%2?'#e3e6e6':'#d3d9dc','#2f5fa8',{domo:1.1})});choca(...p,3.4,3.4)}
for(const [x,z,r,h,c] of [[-8354.8,14750.3,7,5,'#9a9a97'],[-8340,14741,8,5.6,'#8d8f8f'],[-8325.4,14737,7,4.6,'#a5a39b'],[-8322,14755,6,3.6,'#b3a88f'],[-8391.5,14633.5,4,3,'#a3a19a'],[-8400.5,14630,4,2.6,'#b5ab94']]){poner([x,z],k=>monton(k,[x,z],r,h,c));choca(x,z,r*1.3,r*1.3,.4)}
for(const q of [[-8462,14637,-.35],[-8461,14641.5,-.35],[-8403,14653,2.2],[-8408,14657.5,2.2],[-8413,14662,2.2]]){poner(q,k=>mezcladora(k,q));choca(q[0],q[1],9,2.5,q[2])}
// Altos de la Estancia: tres canchas con malla, gaviones, juegos y módulos azules.
const canchasAltos=[['sintetica',[[-7494.7,15643.1],[-7465.5,15634.3],[-7458.4,15655],[-7486.9,15663.4]]],['sintetica',[[-7485.1,15666.9],[-7457.3,15658],[-7450.4,15678.3],[-7478.2,15687.3]]],['azul',[[-7476,15693.6],[-7443.1,15683],[-7434.9,15704.6],[-7468.6,15715.4]]]]
for(const [t,q] of canchasAltos){poner(medio(q),k=>cancha(k.s,[t,q]));cerco(crecer(q,.8),3,{h:3.6,c:'#7d8a8c',cada:4})}
{
 const gv=[[-7498.2,15563.9],[-7479.8,15573.3],[-7460,15581.1],[-7438.3,15605.9],[-7421.9,15629],[-7392.8,15663.5],[-7372,15686.5]]
 for(const t of tramos(gv,7)){poner(medio(t),k=>{muro(k,t,{h:1.1,g:2.2,c:'#a5a298',tapa:'#b3b0a5',m:'concretoFoto'});if(k.n===2)for(const s of [.02,.5]){const p=entre(...t,s);k.b.box('solid','#8d8a80',p[0],.55,p[1],.08,1.12,2.26,rumbo(...t))}});chocaTramo(t,2.2)}
 const m=[[-7509,15758.2],[-7502.6,15754.5]],a=[[-7472.8,15739.8],[-7463.4,15733.6],[-7454.3,15746.9],[-7463,15753.6]]
 {const e=borde(...m),q=horario(recta(e,e.largo/2,0,12,5));poner(m[0],k=>{const {y,pie}=base(k,q);k.prisma(q,pie,y+3-pie,'#e6e5df','#a9a59a');if(k.n)for(const f of lados(q)){k.paño(f,0,f.largo,y+2.5,.5,'#3a6fb0','solid',.08);k.paño(f,1,f.largo-1,y+1,1.1,'#4a585e','glass',.04)}});choca(...medio(q),12,5,atan2(e.uz,e.ux))}
 {const e=borde(a[0],a[1]),q=horario(a);poner(medio(a),k=>{const {y}=base(k,q);for(const p of q)k.rod(p,p,k.altura(...p)-.2,y+3.4,.1,'#cfd3d4');k.prisma(q,y+3.3,.3,'#2f5fae','#3568b8')})
  for(const p of a)choca(...p,.3,.3)}
 poner([-7482,15758],k=>explanada(k.s,[[-7481.4,15737.5],[-7457.1,15765.3],[-7473.7,15780],[-7496,15775],[-7506,15764]],.19,'#c3cad2','paving'))
 juegos([-7476.5,15752],2.2)
 // Vida de la plazoleta: franjas de color en el piso, jardineras con árbol, sombrillas con mesas, dos casetas de venta y luces.
 poner([-7486,15764],function*(k){if(k.n)for(const [a,b,w,c] of [[[-7502,15765],[-7476,15777],1.6,'#b8674f'],[[-7484,15741],[-7463,15764],1.6,'#b8674f'],[[-7497,15760],[-7472,15771.5],.5,'#d9b23a']])k.s.strip(a,b,w,.21,c,'solid',true);yield})
 for(const [x,z] of [[-7494.5,15756.5],[-7490,15774.3],[-7465.5,15771.5],[-7461,15759.5]]){poner([x,z],k=>{const y=k.altura(x,z);cilindro(k,[x,z],1.25,y-.6,1.15,'#b9a68c','#5a4a38');if(k.n)for(let i=0;i<(k.n===2?7:3);i++){const p=mover([x,z],i*.9,.75);k.b.rod('grass','#8fc27f',[p[0],.5,p[1]],[p[0],.95,p[1]],.34,.12,5)}});choca(x,z,2.1,2.1)}
 for(const [i,[x,z]] of [[-7482,15774.5],[-7477.5,15773],[-7470.5,15764.5],[-7467,15762.5]].entries()){poner([x,z],k=>{if(!k.n)return;const y=k.altura(x,z)+.19,c=['#c8483c','#d9a23a','#3f7fb0','#4f8a58'][i];k.rod([x,z],[x,z],y,y+2.5,.035,'#c9cccd');k.b.rod('solid',c,k.punto([x,z],y+2.12),k.punto([x,z],y+2.62),1.35,.05,k.n===2?8:5);if(k.n<2)return;k.b.rod('solid','#e9e8e2',k.punto([x,z],y+.7),k.punto([x,z],y+.76),.48,.48,8);for(const g of [.4,2.5,4.6]){const p=mover([x,z],g,.85);k.b.box('solid','#e4e2da',p[0],.42+.19,p[1],.4,.06,.4,g);k.b.box('solid','#e4e2da',p[0]+cos(g)*.2,.85,p[1]+sin(g)*.2,.05,.46,.4,g);k.b.box('solid','#c9c6bc',p[0],.38,p[1],.3,.4,.3,g)}});choca(x,z,.9,.9)}
 for(const [x,z,g,c,t] of [[-7500.5,15773,-.52,'#c8483c','EMPANADAS'],[-7495.5,15776,-.52,'#46714f','FRUTA Y JUGOS']]){const e=borde([x,z],mover([x,z],g,1));poner([x,z],k=>{
   const y=k.altura(x,z)+.15,q=horario(recta(e,0,0,3,1.9));k.prisma(q,y-.6,1.6,c);k.prisma(horario(recta(e,0,0,3.7,2.7)),y+2.5,.16,'#e9e6da',c);if(!k.n)return
   for(const [u,v] of [[-1.4,-.85],[1.4,-.85],[1.4,.85],[-1.4,.85]]){const p=desde(e,u,v);k.rod(p,p,y+1,y+2.55,.045,'#8f9598')}
   for(const f of lados(q)){k.paño(f,0,f.largo,y+.96,.07,'#e4e1d6','solid',.12);if(f.largo>2.5){k.paño(f,.1,f.largo-.1,y+2.62,.4,c,'solid',.36);if(k.n===2)ponerEnMuro(k,f,f.largo/2,y+2.7,.24,palabra(t,'#f4f1e6',{w:.6,h:1,g:.16}),.4)}}
   if(k.n===2)for(let i=0;i<7;i++){const p=desde(e,-1.2+i*.4,.55);k.b.box('solid',['#e8842c','#d8b24a','#b8443c','#6f9a3a'][i%4],p[0],y+1.14-k.altura(...p),p[1],.32,.22,.3,g)}
  });choca(x,z,3,1.9,g)}
}
function juegos([x,z],g,c=['#d8453a','#e0b030','#3a78b8']){
 poner([x,z],function*(k){
  if(!k.n)return;const P=(s,d)=>mover([x,z],g,s,d),y=(s,d)=>k.altura(...P(s,d));k.s.ground([P(-6,-4),P(6,-4),P(6,4),P(-6,4)],.2,'#b8674f','solid',true);if(k.n<2)return;k.s.ground([P(-2,-3),P(3,-3),P(4,2),P(-1,3)],.215,'#5f9a8f','solid',true)
  // Torre con rodadero y columpio.
  for(const [s,d] of [[-3.8,-1],[-2.2,-1],[-2.2,1],[-3.8,1]])k.rod(P(s,d),P(s,d),y(s,d),y(s,d)+2.9,.06,c[2]);const e=borde(P(-3,0),P(-2,0));k.prisma(horario(recta(e,0,0,1.7,2.1)),y(-3,0)+1.3,.12,c[1]);k.prisma(horario(recta(e,0,0,2.1,2.5)),y(-3,0)+2.8,.18,c[0]);yield
  const a=P(-2.1,-.45),b=P(.8,-.45),r=P(-2.1,.45),t=P(.8,.45),h=y(-2,0)+1.4,l=y(.8,0)+.4;for(const o of [0,1]){const f=[k.punto(a,h),k.punto(b,l),k.punto(t,l),k.punto(r,h)];k.b.face('solid',o?f.reverse():f,c[1])}
  for(const s of [2.4,5])for(const d of [-1,1])k.rod(P(s,d),P(s,0),y(s,d),y(s,0)+2.3,.05,c[0]);k.rod(P(2.4,0),P(5,0),y(2.4,0)+2.3,y(5,0)+2.3,.05,c[0]);for(const s of [3.2,4.2]){for(const d of [-.18,.18])k.rod(P(s+d,0),P(s+d,0),y(s,0)+.5,y(s,0)+2.28,.014,'#6d7275');k.b.box('solid','#2f3436',...[P(s,0)].flatMap(([u,v])=>[u,.68,v]),.42,.05,.2,g)}
 })
 const p=mover([x,z],g,-3);choca(...p,1.8,2.2,g)
 // El rodadero hasta donde baja de la rodilla, y las dos patas del columpio: entre ellas se pasa.
 choca(...mover([x,z],g,-.85),2.6,.94,g);for(const s of [2.4,5])choca(...mover([x,z],g,s),.14,2.1,g)
}
// Polideportivo La Estancia: mallas verdes, patinódromo, kiosco redondo y juegos.
{
 const V={h:4.6,c:'#2f5e49',cada:4,rieles:[.05,.5,.98]}
 cerco(crecer([[-7771.7,14405],[-7748.8,14393.5],[-7729.4,14432.1],[-7752.3,14443.6]],.5),0,V)
 cerco([[-7736.6,14438.2],[-7720.6,14430.1],[-7706.2,14459],[-7722.4,14467.2]],0,V)
 poner([-7750.5,14418.7],k=>cancha(k.s,['sintetica',[[-7771.7,14405],[-7748.8,14393.5],[-7729.4,14432.1],[-7752.3,14443.6]]]))
 const a=[-7787.4,14346.6],b=[-7775.1,14370.4],g=rumbo(a,b),r=7.6,ov=(R,N=10)=>[...Array.from({length:N+1},(_,i)=>mover(b,g-PI/2+PI*i/N,R)),...Array.from({length:N+1},(_,i)=>mover(a,g+PI/2+PI*i/N,R))]
 poner(medio([a,b]),function*(k){yield* explanada(k.s,ov(r,k.n===2?10:5),.21,'#d3d0c6','solid');if(k.n<2)return;yield* explanada(k.s,ov(r-4.4,8),.235,'#93a77d','grass');const o=ov(r+.3);for(let i=0;i<o.length;i+=1)k.s.strip(o[i],o[(i+1)%o.length],.3,.27,'#a8a59b','solid',true)})
 const kc=[-7683.4,14362.2];poner(kc,k=>{const y=k.altura(...kc);cilindro(k,kc,7.6,y+3.2,.35,'#e6e4dc','#e9e7df',{domo:1.6});if(k.n)for(let i=0;i<8;i++){const p=mover(kc,i*PI/4,6.6);k.rod(p,p,y-.2,y+3.3,.14,'#8f9598')}k.piso(horario(Array.from({length:14},(_,i)=>mover(kc,i*PI/7,7.5))),'#9a958a',()=>y+3.18,'solid',true)})
 for(let i=0;i<8;i++)choca(...mover(kc,i*PI/4,6.6),.35,.35)
 juegos([-7663.3,14366.5],.47)
}
// Reja blanca del atrio y muro de piedra curvo del colegio.
reja([[-7649.3,14461.5],[-7631,14493.2]],{h:2.1,c:'#dfe1e0',cada:1.5,rieles:[.12,.5,.98]})
{const c=[-7889.2,14560.2];poner(c,k=>{const y=k.altura(...c);cilindro(k,c,3.9,y-.6,11.6,'#a89e8c','#cfcdc5',{m:'concretoFoto',N:k.n===2?18:10});if(k.n)cilindro(k,c,3.98,y+10,.9,'#2f5fb0','#2f5fb0',{N:18})});choca(c[0],c[1],6.6,6.6,.48)}
{const c=[-7878.6,14533.5];poner(c,k=>{const y=k.altura(...c);cilindro(k,c,4.4,y+9,2.6,'#d9d7ce','#e9e7df',{domo:.6})})}
poner(medio(patioColegio),function*(k){const e=borde(patioColegio[0],patioColegio[1]),R=(u0,u1,v0,v1)=>[desde(e,u0,v0),desde(e,u1,v0),desde(e,u1,v1),desde(e,u0,v1)],s=((patioColegio[2][0]-e.a[0])*e.uz-(patioColegio[2][1]-e.a[1])*e.ux)>0?1:-1;yield* explanada(k.s,R(9,38,s*1.2,s*12.3),.2,'#5f9a4f','solid');if(!k.n)return;yield* cancha(k.s,['futsalRoja',R(13,35,s*1.8,s*11.7)]);yield* explanada(k.s,R(38.5,43,s*1.2,s*12.3),.2,'#d9b23a','solid')})
// Plaza de Santo Domingo: cancha, gimnasio azul, jardinera y postes.
poner([-7441.5,16206.5],k=>cancha(k.s,['asfalto',[[-7456.6,16215.8],[-7441.9,16188.2],[-7426.5,16196.3],[-7441.2,16223.9]]]))
poner([-7399.5,16183],function*(k){if(!k.n)return;yield* explanada(k.s,[[-7404.5,16182.5],[-7397.8,16176.8],[-7391.9,16183.6],[-7398.6,16189.4]],.2,'#3f6fae','solid');if(k.n===2)for(const [x,z] of [[-7400.5,16181.5],[-7396.5,16184]]){const y=k.altura(x,z);k.rod([x,z],[x,z],y,y+1.9,.07,'#d9a02f');k.rod([x-.8,z],[x+.8,z],y+1.8,y+1.8,.05,'#d9a02f');k.rod([x-.7,z],[x-.7,z],y+.4,y+1.8,.04,'#2f4f8a')}})
juegos([-7419.5,16177.5],.7)
for(const p of [[-7458.5,16200],[-7421,16171],[-7396,16196],[-7431,16222]]){poner(p,k=>{if(!k.n)return;const y=k.altura(...p);k.rod(p,p,y,y+9,.1,'#a9adab');const q=mover(p,.7,1.2);k.rod(p,q,y+8.8,y+9.1,.05,'#a9adab');k.b.box('solid','#dfe2e0',q[0],y+9.1-k.altura(...q),q[1],.7,.12,.3,.7)});choca(...p,.3,.3)}

// Bancas, mesas, canecas y luces: [tipo, x, z, ángulo, variante], con las piezas de parques.js. Chocan las bancas y las mesas.
const muebles={}
for(const q of [['banca',-7488,15768.5,.42,1],['banca',-7476,15778.6,.42,3],['banca',-7469.5,15775,-.75,1],['banca',-7458.8,15765,1.9,3],['banca',-7497.5,15752.5,.9,1],['mesa',-7489.5,15757.5,.4,2],['cesta',-7492.5,15770,0,1],['cesta',-7463,15767.5,0,0],['luz',-7499,15760.5,.4],['luz',-7480.5,15777.2,.4],['luz',-7460.5,15763.2,2],
 ['banca',-7780.5,14385.5,-.45,1],['banca',-7762.5,14381,-.45,3],['banca',-7737,14442.5,.5,1],['banca',-7690.5,14411,.5,3],['cesta',-7741,14441,0,1],['luz',-7760,14388,.5],['luz',-7700,14424,.5],
 ['banca',-7792.5,13935,.6,1],['banca',-7755,13935,.7,3],['banca',-7637,13918,.8,1],['banca',-7655,13903,-.8,3],['banca',-8066,13826,-.9,1],['banca',-8053,13802,.1,3],['cesta',-7751,13940,0,0],
 ['banca',-7455,16229.5,.7,1],['banca',-7463.5,16203.5,.7,3],['banca',-7414,16202,.7,1],['banca',-7396.5,16172,.75,3],['cesta',-7450,16200,0,1],['luz',-7437,16229,.7]]){(muebles[celdaDe(q.slice(1))]??=[]).push(q);if(q[0]==='banca')choca(q[1],q[2],1.7,.55,q[3]);if(q[0]==='mesa')choca(q[1],q[2],1.6,1.9,q[3])}

// ---------- Celda ----------
const suelosDe=id=>{const [i,j]=id.split('_').map(Number),c=[i*256-128,i*256+128,j*256-243,j*256+13];return patios.map(([r,m])=>[recortar(r,c),m]).filter(([r])=>r.length>2)}
const conCopas=[['apogeo',contornos.apogeo,9,5],['altos',contornos.altos,5,3.5],['cazuca',contornos.cazuca,6,4],['rolita',null,9,6]]
const limites=r=>[0,1].flatMap(i=>[min(...r.map(p=>p[i])),max(...r.map(p=>p[i]))])
const enCaja=(id,[a,b,c,d])=>{const [i,j]=id.split('_').map(Number);return i*256+128>=a&&i*256-128<=b&&j*256+13>=c&&j*256-243<=d}
const celdasDe=r=>{const [a,b,c,d]=limites(r),o=[];for(let i=round(a/256);i<=round(b/256);i++)for(let j=round((c+115)/256);j<=round((d+115)/256);j++){const id=i+'_'+j,q=recortar(r,[i*256-128,i*256+128,j*256-243,j*256+13]);if(q.length>2&&abs(q.reduce((s,p,n)=>{const w=q[(n+1)%q.length];return s+p[0]*w[1]-w[0]*p[1]},0))>200)o.push(id)}return o}
// Sólo las celdas de esta zona: el borde del parque y del cementerio que cae en otra lo pone su módulo.
const fabricas=[[[-7325,13457],[-7226,13404.5],[-7196,13446],[-7215,13534],[-7289,13568]],[[-6914,13901],[-6892,13885],[-6812,13852],[-6737,13996],[-6812,14037],[-6832,13999],[-6898,13942]]]
for(const c of celdasTerminalSur)if(!piezas.has(c))piezas.set(c,[])
const ajenas=new Set(['-26_62','-26_63'])
export const celdasBosaOriente=[...new Set([...S.celdas,...piezas.keys(),...solidos.keys(),...plaquetas.keys(),...Object.keys(muebles),...[...patios.map(p=>p[0]),...prados,taludPortal].flatMap(celdasDe),...Object.values(copas).flatMap(Object.keys),...celdasDe(contornos.apogeo),...celdasDe(contornos.altos),...celdasDe(contornos.cazuca)])].filter(c=>!ajenas.has(c)).sort()
const verdes=[contornos.apogeo,contornos.altos,contornos.cazuca],duros=[...Object.values(predios).filter(Boolean),...patios.map(q=>q[0]),...lotes.flatMap(l=>l.pisos),...canchasAltos.map(q=>q[1])]
export function arboladoOnce(id,d){
 if(!celdasBosaOriente.includes(id)||d[2].some(z=>z[3]==='bosaOriente.suelo'))return
 S.arboladoOnce(id,d)
 // Canchas y prados sueltos que aquí se dibujan con su forma.
 const vieja=r=>{const [x,z]=medio(r);return canchasAltos.some(q=>dentro(q[1],x,z))||hypot(x+7781,z-14358)<22||hypot(x+7750.5,z-14418.7)<8||dentro(plazaDomingo,x,z)}
 d[2]=d[2].filter(([t,r])=>!((t===4||t===1)&&r.length>2&&vieja(r)))
 for(const [r,m] of suelosDe(id))d[2].push([5,r,m,'bosaOriente'])
 {const [i,j]=id.split('_').map(Number),c=[i*256-128,i*256+128,j*256-243,j*256+13];for(const r of prados){const q=recortar(r,c);if(q.length>2)d[2].push([1,q,undefined,'bosaOriente'])}}
 d[2].push([1,[],'mapa','bosaOriente.suelo'])
 // Las vías de servicio del mapa llenaban de andenes los patios de las fábricas: ahí sólo hay asfalto.
 const adentro=(x,z)=>fabricas.some(r=>dentro(r,x,z));for(let i=d[0].length-1;i>=0;i--){const v=d[0][i];if(v[2]==='Vía de servicio'&&v[3].filter(q=>adentro(...q)).length*2>v[3].length)d[0].splice(i,1)}
 if(d[4])d[4]=d[4].flatMap(l=>{const r=[];let q=[];for(const p of l)if(adentro(p[0]/10,p[1]/10)){if(q.length>1)r.push(q);q=[]}else q.push(p);if(q.length>1)r.push(q);return q.length===l.length?[l]:r})
 // Pasto continuo en el cementerio, el parque y los tanques.
 const mios=verdes.filter(r=>enCaja(id,limites(r))),fondo=[...mios,...[...prados,taludPortal].filter(r=>enCaja(id,limites(r)))];if(fondo.length){const previo=d[0].sinAnden;d[0].sinAnden=(x,z)=>previo?.(x,z)||fondo.some(r=>dentro(r,x,z));d[0].tonoPasto=0x99d49d}
 const vias=d[0].map(v=>[v[0]/100+1.1,v[3]]),libre=(x,z)=>!duros.some(r=>dentro(r,x,z))&&!(solidos.get(id)??[]).some(s=>hypot(s[0]-x,s[1]-z)<max(s[2],s[3])*.5+.6)&&!vias.some(([w,l])=>l.some((p,i)=>i&&aSeg(x,z,l[i-1],p)<w))
 d[3]=d[3].filter(([x,z])=>!mios.some(r=>dentro(r,x,z))&&libre(x,z))
 for(const [n,,h,v] of conCopas){const l=copas[n][id];if(!l)continue
  for(let i=0;i<l.length;i+=2){const x=l[i],z=l[i+1],a=azar(x,z);if(!libre(x,z)||d[3].some(q=>(q[0]-x)**2+(q[1]-z)**2<16))continue
   // En el cementerio y el patio mandan cipreses, pinos y eucaliptos; en el cerro, matorral bajo.
   d[3].push(n==='altos'?[x,z,2.6+a*v,floor(a*6)]:a<.45?[x,z,h+a*v,7,13+(i&2)/2]:[x,z,h+a*v,floor(a*60)%6])}}
}
const aSeg=(x,z,[a,b],[c,e])=>{const u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-b-v*t)}
export function murosInstitucionales(id,rect){for(const s of solidos.get(id)??[])rect(...s);for(const c of cuposTerminal)if(celdaDe([c.x,c.z])===id)rect(c.x,c.z,c.ancho,c.largo,c.a,0,false,c)}
// Del pabellón de espera sólo choca el cuarto del centro: se pasa bajo el alero, entre las columnas.
export const huellasCentro=id=>id===2999380001?[crecer(horario(predios[id]),-2.6)]:undefined
const porCelda=new Map();for(const [id,c] of S.deId)porCelda.has(c)?porCelda.get(c).push(id):porCelda.set(c,[id])
const aceite=new Set([2204739096,2204739097,2204739098,2204739099,2204739100,2204739101,2204739102,2204739103])
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasBosaOriente.includes(t.id))return
 const vias=d[0].map(v=>[v[0]/100+.8,v[3]]),k={...herramientas(b,altura,T),T,n,s:tools(b,altura,T,n),ocupado:(x,z)=>vias.some(([w,l])=>l.some((p,i)=>i&&aSeg(x,z,l[i-1],p)<w))||duros.some(r=>dentro(r,x,z))}
 for(const id of porCelda.get(t.id)??[]){
  const p=predios[id]
  if(aceite.has(id)){const c=medio(p),r=hypot(p[0][0]-c[0],p[0][1]-c[1]),{y,pie}=base(k,p);cilindro(k,c,r,pie,y+7.4-pie,id%2?'#d99a2b':'#d2602c',id%2?'#e0a938':'#d96f3a',{domo:.7});if(n===2){const q=mover(c,2.4,r+.12);for(const s of [-.22,.22])k.rod(mover(q,2.4+PI/2,s),mover(q,2.4+PI/2,s),y,y+8,.03,'#6d5a3a')}}
  else yield* dibujos[id](k,p)
  yield
 }
 for(const f of piezas.get(t.id)??[]){const g=f(k);if(g?.next)yield* g;yield}
 yield* apogeo(k,t.id)
 yield* dibujarTerminal(k,t.id,mats)
 if(muebles[t.id])yield* dibujarParques(b,t.id,n,altura,muebles[t.id])
 for(const l of lotes)yield* dibujarLote(k,k.s,l,t.id,mats)
}
