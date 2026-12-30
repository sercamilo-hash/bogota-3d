// Sur de Usme, de La Aurora al pueblo: el hospital, el colegio Gabriel García Márquez, el Planetario del Sur, las parroquias de La
// Aurora, Santa Librada y El Virrey, el centro comunitario, los colegios, los patios de buses y el parque Villa Alemania.
// Huellas y correcciones en usmeSurDatos.js; piezas en usmeSurPiezas.js; el comercio de la calle en usmeSurCalle.js.
// Lo que no se alcanza a ver desde la calle va sobrio. Ni un material nuevo.
import {borde,centro,desde,entre,horario} from './nacional.js'
import {sede,celdaDe,dibujarLote,lados,lote,dentro} from './almacenesMarcas.js'
import {cargarPagina} from './relieve.js'
import {instanciarAutos} from './autosQuietos.js'
import {dibujarParques} from './parques.js'
import {prepararFamilias,materialesFamilia} from './casasPopulares.js'
import {LAD,CON,armar,cuerpo,cruz,envolvente,dosAguas,explanada,galpon,graderia,hilera,manzana,sintetica,losa,mastil,polo,puerta,redondo,suelo} from './usmeSurPiezas.js'
import {predios,pisosDe,vivienda,pisosMal,conHuella,losas,andenes,parqueos,marquesinas,redondos,glorieta,abanico,juegos,pintadas,hileras,manzanas,sinteticas,patioYomasa} from './usmeSurDatos.js'
import {celdasCalle,arbolesCalle,chocaCalle,dibujarCalle} from './usmeSurCalle.js'
const {min,max,round,floor,hypot,atan2,atan,abs,cos,sin,PI}=Math
const ocre='#b88d5c',ladrillo='#a9604a',blanco='#dcdeda',gris='#a7a59c',teja='#8c4634'

export const parqueaderos=parqueos.map(lote)
const deHilera=new Set(Object.values(hileras).flat())
const deManzana=new Set(Object.values(manzanas).flat())
const inmovil=new Map(Object.entries(conHuella).flatMap(([c,o])=>Object.entries(o).map(([i,v])=>[+i,v])))
// Vuelta de cemento alrededor de los edificios nuevos: el contorno corrido hacia afuera.
export const corrido=(p,m)=>{const q=horario(p),L=lados(q);return q.map((a,i)=>{const e=L[(i+q.length-1)%q.length],f=L[i],A=desde(e,e.largo,m),x=(e.uz+f.uz)/2,z=-(e.ux+f.ux)/2,k=m/max(.5,x*x+z*z),B=[a[0]+x*k,a[1]+z*k];return dentro(q,...B)?A:B})}
export const vueltas=andenes.map(([id,m])=>corrido(predios[id],m))
const discos=[...redondos.map(c=>[c,5.4]),[glorieta,8.4],[abanico,4.4],[[2968.4,20852.4],6.6],[[2976.1,20862.5],5]]
const grada=[[1151.6,18825.5],[1155,18820.3],[1202.1,18911.7],[1197.2,18914.2]]
const luces=[[1100.5,18862.5],[1143.6,18946.5],[1149,18822.8],[1194,18917.4]],campo=[1147,18886]
const quitar=[...losas.map(l=>l[0]),...vueltas,...discos.map(([c,r])=>polo(c,r,12)),...pintadas.map(p=>corrido(p[0],2.2)),...sinteticas.map(([x,z,a,L,W])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,q])=>[x+p*(L/2+4)*cos(a)-q*(W/2+4)*sin(a),z+p*(L/2+4)*sin(a)+q*(W/2+4)*cos(a)])),grada]
const otras=['19_75','20_75','14_93','14_94','8_78','12_75','13_74','13_75','2_73','3_73','14_84','10_81','10_83','10_84','11_94','12_92','14_83',...Object.keys(conHuella),...Object.keys(hileras),...Object.keys(manzanas)]
const S=sede({predios,pisos:pisosDe,lotes:parqueaderos,nombre:'usmeSur',quitar,otras})
// Patio de Yomasa: tramos del cerramiento y lo que estorba adentro.
const cercoYomasa=(()=>{const r=losas[7][0],[a,b]=patioYomasa.puerta,l=[];for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length],L=hypot(q[0]-p[0],q[1]-p[1]),n=max(1,round(L/6));for(let j=0;j<n;j++){const A=entre(p,q,j/n),B=entre(p,q,(j+1)/n),m=entre(A,B,.5),e=borde(a,b),s=(m[0]-a[0])*e.ux+(m[1]-a[1])*e.uz,t=abs((m[0]-a[0])*e.uz-(m[1]-a[1])*e.ux);if(!(s>10&&s<26&&t<3))l.push([A,B])}}return l})()
const muebleYomasa=[...patioYomasa.contenedores.map(([x,z,a])=>[x,z,6.1,2.44,a]),...patioYomasa.material.map(([x,z,a,q])=>[x,z,...[[6,2.2],[3.6,2.4],[5,4]][q],a])]
const celdasYomasa=new Set([...cercoYomasa.map(([a,b])=>entre(a,b,.5)),...patioYomasa.mastiles,...muebleYomasa].map(celdaDe))
// El norte del colegio cae en una cuadra que el mapa no tiene (19_74, ya en el cerro): lo carga y lo dibuja la de al lado.
const VACIA='19_74',VECINA='19_75'
for(const [i,c] of S.deId)if(c===VACIA)S.deId.set(i,VECINA)
const puntos=[...juegos.map(j=>[j[0],j[1]]),...luces,...marquesinas.flatMap(([a,b])=>[a,b,entre(a,b,.5)]),...quitar.map(centro)]
export const celdasUsmeSur=[...new Set([...S.celdas,...puntos.map(celdaDe),...celdasCalle,...celdasYomasa])].filter(c=>c!==VACIA)
const mias=new Set(celdasUsmeSur)
// Con huella de Catastro y acabado propio: sigue siendo su predio, sólo cambia quién lo dibuja.
export const sustituye=id=>S.sustituye(id)||inmovil.has(id)||deHilera.has(id)||deManzana.has(id)
// Las hileras se dibujan rectas: chocan con ese mismo rectángulo y no con los quiebres del contorno.
const rectas=new Map()
export const huellasCentro=id=>rectas.get(id)??null
export function arboladoOnce(id,d){
 S.arboladoOnce(id,d)
 if(hileras[id])for(const p of d[1])if(deHilera.has(p[0])&&!rectas.has(p[0])){const {largo,fondo,G}=envolvente(horario(p[3]));rectas.set(p[0],[horario([G(0,0),G(largo,0),G(largo,fondo),G(0,fondo)])])}
 for(const p of d[1]){if(vivienda.has(p[0]))p[2]=1;if(pisosMal.has(p[0]))p[1]=pisosMal.get(p[0])}
 d[3]=arbolesCalle(id,d[3].filter(([x,z])=>!luces.some(q=>hypot(q[0]-x,q[1]-z)<1.5)&&!marquesinas.some(([a,b])=>{const e=borde(a,b);return hypot(x-(a[0]+b[0])/2,z-(a[1]+b[1])/2)<e.largo/2+4&&Math.abs((x-a[0])*e.uz-(z-a[1])*e.ux)<18})))
}
export async function prepararCelda(id){
 if(!mias.has(id))return
 const [i,j]=id.split('_').map(Number)
 await Promise.all([manzanas[id]&&prepararFamilias(['']).catch(()=>{}),...[-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{})))])
}

// ---------- Hospital de Usme ----------
// Ladrillo ocre con ventanas en cuadrícula, como se ve desde la vía al Llano; cubierta con paneles solares y helipuerto.
const paneles=(k,a,b,c,d,y,m,f)=>{if(k.n)for(let i=0;i<m;i++)for(let j=0;j<f;j++){const G=(u,v)=>entre(entre(a,b,u),entre(d,c,u),v),q=[[i+.06,j+.08],[i+.94,j+.08],[i+.94,j+.92],[i+.06,j+.92]].map(([u,v])=>G(u/m,v/f));k.piso(q,'#26344a',()=>y)}}
function* hospital(k,id){
 const p=predios[id]
 if(id===2999786001){
  const c=yield* cuerpo(k,p,{H:21,filas:5,muro:ocre,techo:'#a9aaa6',ante:.9,nivel:.8,paso:3.6,w:1.7,h:2,h0:1,marco:'#e0dccf',remate:'#c8a271'}),y=c.y+21
  paneles(k,...[[.08,.15],[.42,.15],[.42,.45],[.08,.45]].map(([u,v])=>entre(entre(p[0],p[1],u*2),entre(p[7],p[6],u*2),v)),y+.15,8,1)
  paneles(k,...[[.08,.6],[.8,.6],[.8,.9],[.08,.9]].map(([u,v])=>entre(entre(p[0],p[1],u),entre(p[7],p[6],u),v)),y+.15,9,1)
  paneles(k,...[[.1,.12],[.92,.12],[.92,.44],[.1,.44]].map(([u,v])=>entre(entre(p[2],p[3],u),entre(p[5],p[4],u),v)),y+.15,12,1)
  paneles(k,...[[.1,.56],[.92,.56],[.92,.88],[.1,.88]].map(([u,v])=>entre(entre(p[2],p[3],u),entre(p[5],p[4],u),v)),y+.15,12,1);yield
  // Helipuerto redondo sobre su propio tambor.
  const o=[3877,21385],N=k.n===2?28:k.n?16:10,D=polo(o,12.6,N),h=y+3.2
  k.prisma(polo(o,5.4,k.n?10:6),y-1,h-y+1,'#b4b2a9');k.prisma(D,h,.55,'#9aa0a2','#8b9296');yield
  if(k.n){
   const F=polo(o,9.4,N),G=polo(o,8.9,N);for(let i=0;i<N;i++)k.piso([G[i],F[i],F[(i+1)%N],G[(i+1)%N]],'#e4e2da',()=>h+.58)
   const e=borde(p[2],p[3]),R=(u0,u1,v0,v1)=>k.piso([[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(([u,v])=>[o[0]+e.ux*u-e.uz*v,o[1]+e.uz*u+e.ux*v]),'#f0efe9',()=>h+.6)
   R(-2.6,-1.7,-3.4,3.4);R(1.7,2.6,-3.4,3.4);R(-1.7,1.7,-.45,.45)
  }
  if(k.n)puerta(k,c.L[c.L.length-2],5,3.2,2.7);yield;return
 }
 if(id===2999786002){
  const c=yield* cuerpo(k,p,{H:13,filas:3,muro:ocre,techo:'#bcb6a8',ante:.8,nivel:.85,paso:3.8,w:2,h:1.9,marco:'#e0dccf',remate:'#c8a271'}),y=c.y+13,G=(u,v)=>entre(entre(p[0],p[1],u),entre(p[3],p[2],u),v)
  paneles(k,G(.06,.06),G(.94,.06),G(.94,.28),G(.06,.28),y+.1,9,2)
  // Patios de luz: huecos oscuros con su pretil.
  if(k.n)for(const [u0,u1,v0,v1] of [[.08,.58,.4,.48],[.72,.92,.4,.48],[.1,.55,.82,.9],[.66,.93,.7,.78]]){const q=[G(u0,v0),G(u1,v0),G(u1,v1),G(u0,v1)];k.prisma(q,y-.75,.9,'#b8895c','#2b2f31');yield}
  puerta(k,c.L.reduce((a,e)=>desde(e,e.largo/2,1)[0]-desde(e,e.largo/2,1)[1]>desde(a,a.largo/2,1)[0]-desde(a,a.largo/2,1)[1]?e:a),14,9,3,'#3a474d',{hojas:6});yield;return
 }
 if(id===2999786003){yield* cuerpo(k,p,{H:5,filas:1,muro:'#c2b9a4',mat:CON,techo:'#cfcabd',nivel:1,ciegos:[]});return}
 const c=yield* cuerpo(k,p,{H:10,filas:2,muro:'#c0a27a',techo:blanco,ante:.7,nivel:.8,paso:4.4,w:2.6,h:2,h0:1.5,marco:'#e0dccf',remate:'#cdb38c'}),y=c.y+10,G=(u,v)=>entre(entre(p[0],p[1],u),entre(p[3],p[2],u),v)
 // Cubierta plegada en acordeón sobre la mitad del sur y un patio largo.
 if(k.n){k.prisma([G(.06,.4),G(.94,.4),G(.94,.46),G(.06,.46)],y-.65,.8,'#b8a078','#2b2f31');for(let i=0;i<4;i++){const [a,b]=[.05+i*.225,.05+(i+1)*.225];dosAguas(k,[G(a,.55),G(a,.93),G(b,.93),G(b,.55)],y-.2,1.5,'#e6e7e3','#c9cac5',{alero:0});yield}}
 puerta(k,c.L[2],18,6,3,'#3a474d',{hojas:4});yield
}

// ---------- Colegio Gabriel García Márquez ----------
const altas=new Set([11,13,15,17,18,20,22,24,25,28,29,30,32,34].map(i=>2999786000+i))
function* gabo(k,id){
 const p=predios[id],q=horario(p)
 if(id===2999786035){ // coliseo
  const c=yield* cuerpo(k,p,{H:9.5,filas:1,muro:ladrillo,techo:null,nivel:.6,h0:6.4,h:1.5,paso:5,w:3.6,marco:'#c9c7be'});dosAguas(k,p,c.y+9.5,1.6,blanco,ladrillo,{mat:LAD});puerta(k,c.L[0],c.L[0].largo/2,3,2.6);yield;return
 }
 if(id===2999786036){ // barra de la entrada: frontera de ladrillo con ventanas corridas y techo metálico
  const c=yield* cuerpo(k,p,{H:8,filas:2,muro:'#ad6a4c',techo:'#9ba3a7',ante:.3,nivel:.7,paso:3.2,w:2.7,h:1.3,h0:1.5,marco:'#c9c7be',remate:'#8b9296'});if(k.n)for(let i=0;i<7;i++){const a=.55+i*.055,G=(u,v)=>entre(entre(p[0],p[1],u),entre(p[3],p[2],u),v);k.piso([G(a,.35),G(a+.04,.35),G(a+.04,.75),G(a,.75)],'#dfe5e6',()=>c.y+7.8)};yield;return
 }
 if(altas.has(id)){
  const c=yield* cuerpo(k,p,{H:7.4,filas:2,muro:ladrillo,techo:'#aeb0ac',ante:.4,nivel:.75,paso:3.2,w:2.3,h:1.4,marco:'#c9c7be',franja:'#b9b4a8'})
  // Lucernas blancas en fila sobre cada aula.
  if(k.n){const L=[...c.L].sort((a,b)=>b.largo-a.largo),e=L[0],o=L.find(f=>f!==e&&Math.abs(f.ux*e.ux+f.uz*e.uz)<.5)??L[1],w=min(o.largo,14),m=max(1,round(e.largo/8));for(let i=0;i<m;i++){const a=(i+.16)*e.largo/m,b=(i+.84)*e.largo/m,r=[desde(e,a,-w*.22),desde(e,b,-w*.22),desde(e,b,-w*.72),desde(e,a,-w*.72)];if(r.every(v=>dentro(q,...v)))k.prisma(horario(r),c.y+6.9,.75,blanco,'#eceeeb')}}
  yield;return
 }
 const c=yield* cuerpo(k,p,{H:3.6,filas:1,muro:ladrillo,techo:'#a7603f',ante:0,nivel:.8,paso:3,w:2.2,h:1.4,marco:'#c9c7be'}),e=[...c.L].sort((a,b)=>b.largo-a.largo)[0],o=min(...c.L.map(f=>f.largo))
 if(k.n===2)for(let i=1;i<5;i++){const s=-o*i/5;const r=[desde(e,.4,s-.1),desde(e,e.largo-.4,s-.1),desde(e,e.largo-.4,s+.1),desde(e,.4,s+.1)];k.piso(horario(r),'#7f4730',()=>c.y+3.63)}
 yield
}

// ---------- Centro comunitario de El Virrey ----------
function* comunitario(k,id){
 const p=predios[id]
 if(id===2222167624){const c=yield* cuerpo(k,p,{H:7,filas:2,muro:ladrillo,techo:null,nivel:.6,paso:4.2,w:2.6,h:1.2,h0:1.3,marco:'#c9c7be',franja:'#8e4a37'}),y=c.y+7;losa(k,[[...p[0],y+.2],[...p[1],y+.2],[...p[2],y+.2],[...p[3],y+.2]],'#6f7577')
  // Lucernario corrido a todo lo largo.
  dosAguas(k,[entre(p[0],p[1],.4),entre(p[3],p[2],.4),entre(p[3],p[2],.6),entre(p[0],p[1],.6)],y+.9,.9,'#c9cfcd','#8d9294',{alero:0});if(k.n)for(const t of [.4,.6]){const a=entre(p[0],p[1],t),b=entre(p[3],p[2],t);k.b.face('solid',[k.punto(a,y+.2),k.punto(b,y+.2),k.punto(b,y+.9),k.punto(a,y+.9)],'#8d9294');k.b.face('solid',[k.punto(b,y+.2),k.punto(a,y+.2),k.punto(a,y+.9),k.punto(b,y+.9)],'#8d9294')}
  yield;return}
 if(id===2999786041){const c=yield* cuerpo(k,p,{H:5.6,filas:1,muro:ladrillo,techo:null,nivel:.5,paso:3.6,w:2.6,h:2.6,h0:1.6,marco:'#c9c7be'});dosAguas(k,p,c.y+5.6,1.8,'#86a59d',ladrillo,{mat:LAD,alero:.3});yield;return}
 if(id===2999786042){yield* cuerpo(k,p,{H:6,filas:1,muro:ladrillo,techo:'#5d6263',nivel:.5,paso:4,w:2,h:1.2,h0:3.2,marco:'#c9c7be',remate:'#8e4a37'});return}
 if(id===2999786044){ // tambor de la entrada: vidrio entre machones y corona de ladrillo
  const c=yield* cuerpo(k,p,{H:6.4,filas:1,muro:ladrillo,techo:'#b9705a',nivel:.9,paso:4.6,w:3.6,h:2.4,h0:.5,marco:'#8e4a37'});if(k.n){k.prisma(polo([3351.2,20169],4.6,k.n===2?16:10),c.y+5.9,.9,'#a5a79f','#59706f');for(const e of c.L)k.paño(e,.2,e.largo-.2,c.y+4.6,.5,'#c9c4b4','solid',.09)}
  puerta(k,c.L.reduce((a,e)=>{const s=f=>-desde(f,f.largo/2,1)[0]+desde(f,f.largo/2,1)[1];return s(e)>s(a)?e:a}),2.3,3,2.5,'#2f3d42');yield;return
 }
 const c=yield* cuerpo(k,p,{H:4.4,filas:1,muro:ladrillo,techo:'#b9705a',nivel:.8,paso:3.6,w:2.4,h:1.5,marco:'#c9c7be',remate:'#8e4a37'})
 // Franjas claras de la terraza.
 if(k.n&&id===2999786043)for(let i=1;i<4;i++)k.piso([entre(p[0],p[3],i/4-.03),entre(p[0],p[3],i/4+.03),entre(p[1],p[2],i/4+.03),entre(p[1],p[2],i/4-.03)],'#d3b08f',()=>c.y+4.45);yield
}

// ---------- Parroquias ----------
// Nave de teja, ladrillo con ventanas altas y angostas enmarcadas en relieve, escalonadas de a tres.
function* esperanza(k,id){
 const p=predios[id]
 if(id===2999786051){const c=yield* cuerpo(k,p,{H:13.5,filas:4,muro:'#9c4a38',techo:gris,ante:0,nivel:1,ciegos:[0,1,2,3],franja:null});if(k.n)for(const e of c.L){for(const y of [4.4,8.8,13.1])k.paño(e,0,e.largo,c.y+y,.45,'#b9b3a5',CON,.08);k.paño(e,.6,e.largo-.6,c.y+10,2,'#2a2d2e','solid',.05)};cruz(k,centro(p),c.y+13.5,2);yield;return}
 const c=yield* cuerpo(k,p,{H:6.2,filas:1,muro:'#ab6a45',techo:null,nivel:.7,ciegos:[0,1,2,3]})
 // El crucero es más alto que la nave.
 const N=[entre(p[0],p[3],.34),entre(p[1],p[2],.34)];dosAguas(k,[p[0],p[3],p[2],p[1]],c.y+6.2,2.9,teja,'#ab6a45',{mat:LAD,alero:.2});yield
 const [m,n2]=N,Q=[m,n2,entre(p[1],p[2],.02),entre(p[0],p[3],.02)];if(k.n)k.prisma(polo(centro(Q),2.6,8,PI/8),c.y+7.4,2.6,'#9c4a38','#4a4d4e')
 if(k.n===2)for(const e of c.L)if(e.largo>30)for(let s=4,i=0;s<e.largo-3;s+=2.3,i++){
  if(i%7===3){puerta(k,e,s,3,2.7,'#a9aeb0',{marco:'#8e5338',hojas:3});continue}
  const y=c.y+(i%2?2.5:1.7);if(k.altura(...desde(e,s,.3))>y-.3)continue;k.paño(e,s-.62,s+.62,y-.2,2.5,'#8e5338',LAD,.12);k.paño(e,s-.34,s+.34,y,2.05,'#2c3a44','glass',.16)
 }
 yield
}
// Santo Tomás de Aquino: nave larga de dos techos verdes y campanario de ladrillo con cúpula verde.
function* campanario(k,id){
 const p=predios[id],c=yield* cuerpo(k,p,{H:15,filas:5,muro:'#b57f5c',techo:gris,ante:0,nivel:1,ciegos:[0,1,2,3]}),o=centro(p),y=c.y+15
 if(k.n)for(const e of c.L){for(const h of [5.4,10.8,14.5])k.paño(e,-.12,e.largo+.12,c.y+h,.4,'#d1bfa0',CON,.12);k.paño(e,.9,e.largo-.9,c.y+11.7,2.2,'#2a2d2e','solid',.05)
  if(k.n===2){k.paño(e,e.largo/2-.75,e.largo/2+.75,c.y+8.2,1.5,'#e5e1d4','solid',.1);k.paño(e,e.largo/2-.04,e.largo/2+.04,c.y+8.95,.6,'#2a2d2e','solid',.13);k.paño(e,e.largo/2,e.largo/2+.45,c.y+8.9,.08,'#2a2d2e','solid',.13)}}
 yield
 k.prisma(polo(o,1.5,8,PI/8),y,1.3,'#cdb995','#cdb995');const N=k.n===2?12:8
 for(let j=0;j<3;j++){const a=j*PI/6,b=(j+1)*PI/6,A=polo(o,1.75*cos(a),N),B=polo(o,max(.02,1.75*cos(b)),N),h0=y+1.3+1.9*sin(a),h1=y+1.3+1.9*sin(b);for(let i=0;i<N;i++){const m=(i+1)%N;k.b.face('solid',j===2?[k.punto(A[m],h0),k.punto(A[i],h0),k.punto(o,h1)]:[k.punto(A[m],h0),k.punto(A[i],h0),k.punto(B[i],h1),k.punto(B[m],h1)],'#5f9a7c')}}
 cruz(k,o,y+3.2,1.6);yield
}

// ---------- Edificios que conservan su huella ----------
const acabados={
 alcaldia:{muro:'#b48a6a',techo:'#a5a59f',franja:'#c9c2b0',zocalo:'#8d887c'},
 encalado:{muro:'#cbc5b6',mat:CON,techo:'#a9aaa5',zocalo:'#8d887c'},aurora:{muro:'#a9694f',techo:'#7d9258',ante:0,remate:'#6e8050'},
 azul:{muro:'#a9604a',techo:'#3463ae',ante:0,franja:'#b9b4a8',columnas:'#b9b4a8',remate:'#2f569a'},celeste:{muro:'#a9604a',techo:'#7ea9c4',ante:0,franja:'#b9b4a8',remate:'#6b94ae'},
 verde:{muro:'#c4b89e',mat:CON,techo:'#4c9473',ante:0,remate:'#417f63',franja:'#a99f88'},concreto:{muro:'#b8b1a1',mat:CON,techo:'#a19a8c'},
 crema:{muro:'#a9604a',techo:'#c6bfac',ante:0,franja:'#b9b4a8',remate:'#b3ad9c'},blanco:{muro:'#b98a63',techo:blanco,ante:0,franja:'#c9c2b0',remate:'#cfd1cc'},
 gris:{muro:'#a15c47',techo:'#8b8d8a',franja:'#b9b4a8',columnas:'#b9b4a8'},cervantes:{muro:'#b0694b',techo:blanco,ante:0,franja:'#c9c2b0',columnas:'#c9c2b0',remate:'#cfd1cc'},
 bomberos:{muro:'#b9b2a2',mat:CON,techo:'#a9aaa5',remate:'#a2342c'},caseta:{muro:'#a9694f',techo:'#8d9092',paso:3,w:1.4,h:1.2},casetaAzul:{muro:'#c9bb98',mat:CON,techo:'#3b5c98',ante:0,remate:'#33508a',paso:3,w:1.4,h:1.1},
 tanque:{muro:'#b3ada0',mat:CON,techo:'#4576ae',ante:0,remate:'#8f958f',paso:9,w:1.2,h:.7,h0:4.6},taller:{muro:'#bfc2c0',mat:'solid',techo:'#e2e3e0',ante:0,remate:'#9da3a4',paso:7,w:4.4,h:3.2,h0:.4,vidrio:'#5b6266',nivel:.5},
 torreAzul:{muro:'#b48963',techo:'#2f55a8',ante:0,remate:'#29498f',uso:1,paso:3,w:1.7,h:1.35,marco:'#d9d2c0',nivel:.6}
}
function* templo(k,q,H){
 const e=[...lados(horario(q))].sort((a,b)=>b.largo-a.largo),c=yield* cuerpo(k,q,{H,filas:1,muro:'#ad7354',techo:null,nivel:.6,paso:4.2,w:1.6,h:1.9,h0:2.2,marco:'#8e5a40'}),a=e[0],w=15,m=a.largo/2
 // Dos cubiertas a dos aguas, una detrás de otra, y entre ellas la entrada en alto.
 for(const [s,t] of [[.2,m-2.4],[m+2.4,a.largo-.2]])dosAguas(k,[desde(a,s),desde(a,t),desde(a,t,-w),desde(a,s,-w)],c.y+H,2.6,'#6f9c7e','#ad7354',{mat:LAD,alero:.7});yield
 const p=[desde(a,m-2.4,.1),desde(a,m+2.4,.1),desde(a,m+2.4,-w),desde(a,m-2.4,-w)];k.prisma(horario(p),c.y+H-.2,3.6,'#a1583f','#5f8a6e',LAD);puerta(k,a,m,2.6,2.7,'#6a4a36');yield
}
function* virrey(k,q,H){
 const c=yield* cuerpo(k,q,{H,filas:1,muro:'#ad7149',techo:null,nivel:.7,paso:2.2,w:.5,h:2.6,h0:1.1,marco:null,columnas:'#8a3d30'}),o=centro(q),y=c.y+H,r=horario(q),P=t=>r.map(v=>entre(v,o,t))
 // Cubierta en pirámide con una linterna de vidrio y otra pirámide encima.
 const B=P(-.05),D=P(.62);for(let i=0;i<r.length;i++){const j=(i+1)%r.length;losa(k,[[...B[i],y-.1],[...B[j],y-.1],[...D[j],y+2.6],[...D[i],y+2.6]],i%2?'#8f4d3a':'#99543f')}
 yield
 const F=P(.58);for(let i=0;i<r.length;i++){const j=(i+1)%r.length;k.b.face(k.n?'glass':'solid',[k.punto(D[j],y+2.4),k.punto(D[i],y+2.4),k.punto(D[i],y+3.7),k.punto(D[j],y+3.7)],'#4b5a60');losa(k,[[...F[i],y+3.7],[...F[j],y+3.7],[...o,y+5.4]],'#8a3d30')}
 k.prisma([[o[0]+1,o[1]+1],[o[0]+2,o[1]+1],[o[0]+2,o[1]+2],[o[0]+1,o[1]+2]],y+3.4,3,'#ad7149','#8a3d30',LAD);cruz(k,o,y+5.3,1.5);yield
}
// Planetario del Sur: media esfera blanca sobre un muro bajo.
function* domo(k,q,H){
 const o=[2608,20706.5],y=max(...q.map(v=>k.altura(...v)))+.15,N=k.n===2?28:k.n?16:10,V=k.n===2?6:k.n?4:3,R=11.9,pie=suelo(k,q)[0]-.4
 k.prisma(polo(o,R,N),pie,y+H-pie,'#cfccc2','#cfccc2');yield
 for(let j=0;j<V;j++){const a=j*PI/2/V,b=(j+1)*PI/2/V,A=polo(o,(R-.1)*cos(a),N),B=polo(o,(R-.1)*cos(b),N),h0=y+H+7.6*sin(a),h1=y+H+7.6*sin(b)
  for(let i=0;i<N;i++){const m=(i+1)%N,c=['#e4e4df','#e9e9e4'][(i+j)%2];k.b.face('solid',j===V-1?[k.punto(A[m],h0),k.punto(A[i],h0),k.punto(o,h1)]:[k.punto(A[m],h0),k.punto(A[i],h0),k.punto(B[i],h1),k.punto(B[m],h1)],c)};if(j%2)yield}
 const L=lados(horario(polo(o,R,N))),e=L.reduce((a,f)=>desde(f,0,1)[1]<desde(a,0,1)[1]?f:a);puerta(k,e,e.largo/2,2,2.2,'#3a4a5c');yield
}
function* conservado(k,id,anillo,[que,H,filas]){
 if(que==='templo')return yield* templo(k,anillo,H)
 if(que==='virrey')return yield* virrey(k,anillo,H)
 if(que==='naveTeja')return yield* galpon(k,anillo,H,{techo:'#9a4a36',alza:2.8})
 if(que==='naveVerde')return yield* galpon(k,anillo,H,{techo:'#64806a'})
 if(que==='naveGris')return yield* galpon(k,anillo,H,{techo:'#85878a',claras:'#c9cdca',alza:2.8})
 if(que==='domo')return yield* domo(k,anillo,H)
 const c=yield* cuerpo(k,anillo,{H,filas,...acabados[que]})
 const L=[...c.L].sort((a,b)=>b.largo-a.largo)
 if(que==='bomberos'){const e=c.L.reduce((a,f)=>desde(f,f.largo/2,1)[1]+f.largo*.3>desde(a,a.largo/2,1)[1]+a.largo*.3?f:a);for(const t of [.3,.7])if(e.largo>7)puerta(k,e,e.largo*t,3.2,3.4,'#a2342c',{hojas:1})}
 else if(!['tanque'].includes(que))puerta(k,L[0],min(L[0].largo-1.6,L[0].largo*.5+1.6),que==='torreAzul'?2:que==='taller'?4:2.4,2.4)
 // El tanque no se sube: su cubierta azul lleva las juntas de la lámina.
 if(que==='tanque'&&k.n){const e=L[0];for(let i=1;i<8;i++){const s=e.largo*i/8;k.piso(horario([desde(e,s-.08,-1),desde(e,s+.08,-1),desde(e,s+.08,-40),desde(e,s-.08,-40)].filter(v=>dentro(c.q,...v)).length===4?[desde(e,s-.08,-1),desde(e,s+.08,-1),desde(e,s+.08,-40),desde(e,s-.08,-40)]:[desde(e,0,0),desde(e,.1,0),desde(e,.1,-.1),desde(e,0,-.1)]),'#38618f',()=>c.y+H+.03)}}
 yield
}

// ---------- Patio eléctrico de Usme pueblo ----------
// Buses padrones verdes en batería a los dos lados de cada marquesina. Con el patio en ladera, cada bus lleva la inclinación del piso.
export const buses=marquesinas.flatMap(([a,b,w],f)=>{
 const e=borde(a,b),l=[];for(const g of [1,-1])for(let s=5,i=0;s<e.largo-4;s+=3.5,i++){
  // Queda sin buses más o menos la mitad: salen y entran todo el día.
  if(((i*7+f*5+(g>0?3:0))%11)>4)continue
  const [x,z]=desde(e,s,g*(w/2+7.4));l.push([x,z,atan2(-g*e.uz,-g*e.ux)])
 }
 return l
}).filter(([x,z])=>dentro(losas[8][0],x,z)).map(([x,z,a])=>[x,z,+(a%(2*PI)).toFixed(3)])
const enPatio=(b,x,z)=>marquesinas.some(([a,c])=>{const e=borde(a,c),s=(x-a[0])*e.ux+(z-a[1])*e.uz,t=(x-a[0])*e.uz-(z-a[1])*e.ux;return s>-8&&s<e.largo+8&&Math.abs(t)<3.4})
export const quietos=buses.filter(([x,z,a],i)=>{
 // Ninguno encima de otro ni metido bajo la marquesina de al lado.
 for(const t of [-6.6,0,6.6])if(enPatio(null,x+sin(a)*t,z-cos(a)*t))return false
 return !buses.slice(0,i).some(([X,Z])=>hypot(X-x,Z-z)<3.3)
})
const columnasDe=([a,b])=>{const e=borde(a,b),m=round(e.largo/11);return Array.from({length:m+1},(_,i)=>desde(e,1+(e.largo-2)*i/m))}
function* marquesina(k,m){
 const [a,b,w]=m,e=borde(a,b),N=k.n?round(e.largo/9):4
 for(let i=0;i<N;i++){
  const s=e.largo*i/N,t=e.largo*(i+1)/N,h=max(k.altura(...desde(e,s)),k.altura(...desde(e,t)))+5.2,h1=h,q=[desde(e,s,w/2),desde(e,t,w/2),desde(e,t,-w/2),desde(e,s,-w/2)]
  k.prisma(horario(q),h1,.45,'#d9dad6','#eceeeb')
  if(k.n)for(const g of [1,-1]){const f=g>0?borde(q[1],q[0]):borde(q[3],q[2]);k.paño(f,0,f.largo,h1+.05,.32,'#3f8f55','solid',.04)}
  if(i%4===3)yield
 }
 if(k.n)for(const [i,p] of columnasDe(m).entries()){const y=k.altura(...p);k.rod(p,p,y-.2,y+5.4,.16,'#c9ccca');if(k.n===2&&i%2){const c=desde(borde(a,b),1+(e.largo-2)*i/round(e.largo/11)+1.4);k.b.box('solid','#e6e7e4',c[0],1.05,c[1],.8,1.8,.6,atan2(e.uz,e.ux));k.b.box('solid','#3f8f55',c[0],1.75,c[1],.84,.25,.64,atan2(e.uz,e.ux))}}
 yield
}
function respaldo(b,[x,z,a],y){b.box('solid','#3f8f55',x,y+1.7,z,2.5,2.9,12,a)}
function* flota(k,id){
 const l=quietos.filter(([x,z])=>celdaDe([x,z])===id);if(!l.length)return
 const autos=l.map(([x,z,a])=>[x,z,a,.2,'padron',0x3a8a4c,0])
 if(!k.b.g||!k.mats){for(const q of autos)k.b.box('solid','#3f8f55',q[0],1.9,q[1],2.5,2.9,12,q[2]);yield;return}
 const antes=k.b.g.children.length;yield* instanciarAutos(k.b,k.T,k.mats,k.altura,autos,k.n,(b,q)=>respaldo(b,q,.2),'Patio de Usme')
 const {T}=k,M=new T.Matrix4(),E=new T.Euler(),P=new T.Vector3()
 for(const o of k.b.g.children.slice(antes))if(o.isInstancedMesh&&o.count===autos.length)for(let i=0;i<o.count;i++){
  const [x,z,a]=autos[i],en=(u,v)=>k.altura(x+sin(a)*u+cos(a)*v,z-cos(a)*u+sin(a)*v),A=en(5,0),B=en(-5,0),C=en(0,1.1),D=en(0,-1.1),s=o.name.endsWith('sombra')
  if(s)continue
  o.setMatrixAt(i,M.makeRotationFromEuler(E.set(atan((A-B)/10),-a,atan((C-D)/2.2),'YXZ')).setPosition(P.set(x,(A+B)/2+.2,z)))
 }
}

// ---------- Patio de Yomasa ----------
// En obra, como está en la aérea: cerramiento de lámina con su puerta, mástiles de luz, contenedores y material apilado.
function* yomasa(k,id){
 const aqui=q=>celdaDe(q)===id
 for(const [i,[a,b]] of cercoYomasa.entries())if(aqui(entre(a,b,.5))){
  const A=k.altura(...a),B=k.altura(...b),q=[k.punto(a,A-.2),k.punto(b,B-.2),k.punto(b,B+2.4),k.punto(a,A+2.4)],c=i%5===2?'#c9ccc8':'#4d6f8a';k.b.face('solid',q,c);k.b.face('solid',[...q].reverse(),'#8f9698')
  if(k.n===2){k.rod(a,a,A-.2,A+2.5,.05,'#7e8583');k.rod(a,b,A+2.4,B+2.4,.035,'#7e8583')};if(i%16===15)yield
 }
 for(const p of patioYomasa.mastiles)if(aqui(p))mastil(k,p,[3812,19880],15)
 for(const [x,z,a,c] of patioYomasa.contenedores)if(aqui([x,z])){k.b.box('solid',c,x,1.45,z,6.1,2.6,2.44,a);if(k.n===2){k.b.box('solid','#3a4043',x+cos(a)*3.02-sin(a)*0,1.5,z+sin(a)*3.02,.08,2.2,2.1,a);for(const s of [-1.6,1.4])k.b.box('glass','#4c5a60',x+cos(a)*s+sin(a)*1.23,1.75,z+sin(a)*s-cos(a)*1.23,1,.7,.05,a)}}
 yield
 for(const [x,z,a,q] of patioYomasa.material)if(aqui([x,z])&&k.n){
  const P=(u,v)=>[x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a)],caja=(u,v,w,l,h,y,c)=>{const [X,Z]=P(u,v);k.b.box('solid',c,X,y+h/2,Z,w,h,l,a)}
  if(q===0)for(let i=0;i<4;i++)for(let j=0;j<2;j++)caja(0,-.8+i*.52,6,.3,.3,.2+j*.36,j%2?'#7a4a3a':'#6a6f70')
  else if(q===1)for(const u of [-1.1,.1,1.2])for(const v of [-.6,.6])caja(u,v,1,1,.9,.2,'#b9a58a')
  else{const c=k.altura(x,z),o=[x,z],B=[0,1,2,3,4,5,6].map(i=>P(2.5*cos(i*2*PI/7),2*sin(i*2*PI/7)));for(let i=0;i<7;i++)k.b.face('solid',[k.punto(B[(i+1)%7],k.altura(...B[(i+1)%7])+.15),k.punto(B[i],k.altura(...B[i])+.15),k.punto(o,c+1.7)],'#c2ad84')}
 }
 yield
}

// ---------- Parque Villa Alemania, canchas pintadas y gradería de La Aurora ----------
function* parques(k,id){
 const aqui=c=>celdaDe(c)===id
 for(const [i,c] of redondos.entries())if(aqui(c)){redondo(k,c,5.2,.2,'#9d9f9c','paving');redondo(k,c,5.4,.215,'#c2866c','paving',4.7);if(k.n)redondo(k,c,1.5,.215,['#4f6f9c','#b8743c','#5f8440','#9c4a44','#4f6f9c'][i]);yield}
 if(aqui(glorieta)){redondo(k,glorieta,8.2,.2,'#b96a50','paving');redondo(k,glorieta,5.6,.21,'#d0a884','paving',4.9);redondo(k,glorieta,2.7,.215,'#cfc8b6','cement');yield}
 if(aqui(abanico)){redondo(k,abanico,4.2,.2,'#c2866c','paving');yield}
 // Plazoleta del colegio Monteblanco: anillos en gradas bajas.
 for(const [c,r] of [[[2968.4,20852.4],6.4],[[2976.1,20862.5],4.8]])if(aqui(c)){redondo(k,c,r,.2,'#b98d70','paving');if(k.n)for(let j=0;j<3;j++)redondo(k,c,r-.6-j*1.3,.215+j*.012,j%2?'#b98d70':'#d3c7b0','paving',r-1-j*1.3);yield}
 for(const [p,orilla,campo] of pintadas)if(aqui(centro(p))){
  const o=centro(p);k.s.ground(p,.2,orilla,'solid',true);k.s.ground(p.map(v=>entre(o,v,.86)),.215,campo,'solid',true)
  if(k.n){redondo(k,o,2.6,.228,'#e4e2da','solid',2.4);redondo(k,o,1.9,.228,orilla);const e=[entre(p[0],p.at(-1),.5),entre(p[1],p[2],.5)].map(v=>entre(o,v,.84));if(p.length===4)for(const t of [0,1])k.s.strip(entre(e[0],e[1],.5),e[t],.12,.226,'#e4e2da','solid',true)};yield
 }
 if(aqui(centro(grada)))yield* graderia(k,[grada[0],grada[3],grada[2],grada[1]],5,.42)
 for(const q of luces)if(aqui(q)){mastil(k,q,campo,14);yield}
 if(k.n===2){const m=juegos.filter(j=>aqui(j)).flatMap(([x,z,a],i)=>[['juego',x-1.6,z-1.2,a,i%3],['juego',x+1.9,z+1.4,a+2.2,(i+1)%3],['banca',x-4.2,z+2.6,a+.8,i%3]]);if(m.length)yield* dibujarParques(k.b,id,k.n,k.altura,m)}
}
export const muebles=juegos.flatMap(([x,z,a])=>[[x-1.6,z-1.2,1.5,1.6,a],[x+1.9,z+1.4,1.5,1.6,a+2.2],[x-4.2,z+2.6,1.7,.6,a+.8]])

// ---------- Ganchos ----------
const dibujos={}
for(const i in predios)if(predios[i])dibujos[i]=i<2999786010&&i>2999786000?hospital:i>2999786010&&i<2999786040?gabo:[2222167624,2999786041,2999786042,2999786043,2999786044,2999786045].includes(+i)?comunitario:+i===2999786052?campanario:esperanza
export function murosInstitucionales(id,rect){
 const pon=(x,z,w,l,g)=>{if(celdaDe([x,z])===id)rect(x,z,w,l,g)}
 for(const m of marquesinas)for(const p of columnasDe(m))pon(...p,.36,.36,0)
 for(const [x,z,a] of quietos)pon(x,z,2.55,12.4,a)
 for(const q of luces)pon(...q,.4,.4,0)
 for(const [x,z,w,l,a] of muebles)pon(x,z,w,l,a)
 // La gradería es un paralelogramo: tramos que siguen su sesgo, para que no choque nada en las puntas.
 for(let i=0;i<14;i++){const P=(t,k)=>entre(entre(grada[0],grada[3],t),entre(grada[1],grada[2],t),k),e=borde(P(i/14,.5),P((i+1)/14,.5)),n=abs((grada[1][0]-grada[0][0])*e.uz-(grada[1][1]-grada[0][1])*e.ux);for(const k of [1/6,.5,5/6]){const c=P((i+.5)/14,k);pon(...c,e.largo,n/3,atan2(e.uz,e.ux))}}
 for(const [a,b] of cercoYomasa){const e=borde(a,b);pon(...entre(a,b,.5),e.largo,.14,atan2(e.uz,e.ux))}
 for(const p of patioYomasa.mastiles)pon(...p,.4,.4,0)
 for(const [x,z,w,l,a] of muebleYomasa)pon(x,z,w,l,a)
 chocaCalle(id,pon)
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!mias.has(t.id))return
 const k=armar(b,altura,T,n,mats)
 for(const [id,celda] of S.deId)if(celda===t.id){yield* dibujos[id](k,id);yield}
 const c=conHuella[t.id];if(c&&d)for(const p of d[1])if(c[p[0]]){yield* conservado(k,p[0],p[3],c[p[0]]);yield}
 if(hileras[t.id]&&d){const h=new Set(hileras[t.id]);for(const p of d[1])if(h.has(p[0]))yield* hilera(k,p[3],p[1],p[0])}
 if(manzanas[t.id]&&d){if(mats)try{materialesFamilia(T,mats)}catch{};const h=new Set(manzanas[t.id]);for(const p of d[1])if(h.has(p[0]))yield* manzana(k,p[3],p[1],p[0])}
 for(const [p,color,m] of losas)if(celdaDe(centro(p))===t.id){explanada(k,p,.2,color,m);yield}
 for(const p of vueltas)if(celdaDe(centro(p))===t.id){explanada(k,p,.19,'#bdb7a9','cement');yield}
 for(const m of marquesinas)if(celdaDe(entre(m[0],m[1],.5))===t.id)yield* marquesina(k,m)
 yield* flota(k,t.id)
 if(celdasYomasa.has(t.id))yield* yomasa(k,t.id)
 for(const c of sinteticas)if(celdaDe(c)===t.id)yield* sintetica(k,c)
 yield* parques(k,t.id)
 for(const l of parqueaderos){for(const p of l.pisos)if(celdaDe(centro(p))===t.id){explanada(k,p,l.suelo,l.tono,'road');yield}yield* dibujarLote(k,k.s,{...l,pisos:[]},t.id,n===2?mats:null)}
 yield* dibujarCalle(k,t.id)
}
