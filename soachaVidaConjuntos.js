// Conjuntos residenciales que dan la silueta de Terreros, San Mateo y El Rincón de Santa Fe. Cada bloque conserva su huella y sus pisos;
// aquí van el ladrillo, los entrepaños, los balcones y los testeros de cada uno. Linderos © colaboradores de OpenStreetMap (ODbL).
import {cara} from './almacenesMarcas.js'
import {nivel,cuerpo,vidriera} from './hitosSoacha.js'
import {LAD,area,azar,bloque,borde,caja,centro,celdaDe,cuadro,dentro,desde,entre,horario,pareja,traerRelieve} from './soachaVida.js'
import {interiores} from './soachaInteriores.js'
import {cupo} from './cupos.js'
import {herramientas} from './nacional.js'
const {min,max,floor,abs}=Math
const BASE={alto:2.45,vano:2.9,ancho:1.7,hueco:[.9,1.2],mat:LAD,marco:'#e4e4df',techo:'#8d8a84'}
// zona: lindero. estilo: de los bloques; bajo: de porterías y salones comunales, hasta tres pisos.
export const conjuntos=[
 {nombre:'Torres del Parque',zona:[[-9566.1,16139.9],[-9500.3,16194.7],[-9444.5,16240.9],[-9435.5,16246.4],[-9359.4,16151.2],[-9502.5,16056.9],[-9508.6,16065.1]],
  estilo:{muro:'#a5a29b',mat:'solid',hundido:'#ad563c',lejos:'#a8a49c',faja:{w:2.6,desde:6,junto:true,color:'#ad563c',balcon:'#ad563c',reja:'#e8e8e4',alto:.42},vano:3.1,techo:'#a4553f',cuarto:'#8f9299',base:'#96938b'},bajo:{muro:'#b5674a',faja:'#c3c0b8'}},
 {nombre:'Loreto',zona:[[-9445.4,15983.5],[-9396.1,15923.9],[-9380.9,15935.6],[-9371.5,15924.1],[-9244.2,16005.1],[-9298.9,16074.5]],estilo:{muro:'#c4794f',base:'#cfc6b2',dintel:'#4a5f9a',columna:[1.2,1.2],sube:1.1},bajo:{muro:'#c4794f',faja:'#cfc6b2'}},
 {nombre:'Los Cerezos',zona:[[-9472.7,16296.7],[-9518.7,16264.3],[-9604.3,16187.4],[-9617.2,16203],[-9614.6,16205.9],[-9625.3,16219.2],[-9670.1,16273.5],[-9665,16291],[-9545.8,16387.9]],estilo:{muro:'#bb6f47',hundido:'#8a332e',hondoMax:3.4,ojos:true,columna:[1.1,1.2],sube:1.2},bajo:{muro:'#bb6f47',faja:'#8a2f2c'}},
 {nombre:'Terraluna',zona:[[-9432.2,16242.3],[-9421.5,16243.2],[-9361.9,16284],[-9311,16312],[-9286.4,16332.6],[-9215.6,16242.5],[-9359.4,16151.2]],estilo:{muro:'#c0693f',hundido:'#a3432f',testero:'#d9cba9',franjas:'#a9523a',sube:0},bajo:{muro:'#c0693f',faja:'#d9cba9'}},
 {nombre:'Los Ciruelos',zona:[[-9411.9,16490.7],[-9328.3,16383],[-9350.4,16369.6],[-9467,16300.3],[-9472.7,16296.7],[-9545.8,16387.9]],estilo:{muro:'#bd6d45',hundido:'#24272f',hondoMax:3.4,ojos:true,columna:[1.1,1.2],sube:1.1},bajo:{muro:'#bd6d45',faja:'#22252d'}},
 {nombre:'Terragrande 4',zona:[[-9123,16437.3],[-9167.3,16398.6],[-9253.9,16352.2],[-9256.1,16342.8],[-9188.5,16257],[-9082.7,16327.6],[-9052,16351.2]],hileras:3,estilo:{muro:'#c98a6c',hundido:'#8c2f2b',franja:'#a04a3c',sube:1.1,vano:2.7},bajo:{muro:'#c98a6c',faja:'#8c2f2b'}},
 {nombre:'Magnolios',zona:[[-9251.3,16616.6],[-9110.6,16721.8],[-9058.6,16654.5],[-9071.7,16631],[-9076.8,16599.7],[-9071.9,16568.6],[-9149.5,16493.3],[-9176.7,16526.4]],hileras:3,estilo:{muro:'#b9683f',franja:'#a99a86',losa:'#a99a86',sube:1.3},bajo:{muro:'#b9683f',faja:'#a99a86'}},
 {nombre:'Balcones de Mercurio',zona:[[-10678.6,16428.7],[-10711.3,16341],[-10744.4,16353.5],[-10749,16338.8],[-10780.4,16351.3],[-10864.2,16385.3],[-10876.6,16394.4],[-10868.8,16486.1],[-10842.6,16479.6]],estilo:{muro:'#bd6440',testero:'#8d9092',faja:{w:2.6,color:'#9c9d9b',balcon:'#aeb0ae',reja:'#6b6e70'},sube:1.2},bajo:{muro:'#bd6440',faja:'#8d4a34'}},
 {nombre:'Portal de Alcaparros',zona:[[-10932.4,15926.1],[-10867.8,15907],[-10901.8,15786.3],[-10940.3,15662.1],[-10960.9,15660.4],[-10996.8,15679.6],[-10962.8,15806.7]],estilo:{muro:'#b75f3f',testero:'#dccfae',faja:{w:4.6,color:'#dccfae',balcon:'#cfc2a2',reja:'#2b2c2e'},vano:2.6,techo:'#cfcec8',cuarto:'#dccfae'},bajo:{muro:'#b75f3f',faja:'#dccfae',columnas:'#b75f3f'},
  // El mapa trae sólo la primera torre de cada fila; en la aérea hay cuatro, cada 23,5 m.
  mas:[[-10980.8,15679.6],[-10950.2,15671.2],[-10941.1,15816.8],[-10910.7,15807.5]].flatMap(([x,z])=>[1,2,3].map(i=>({pisos:9,p:[[0,0],[11.1,-3.2],[17.1,17.5],[12.2,18.9],[8.2,5],[6.8,5.4],[10.9,19.3],[5.9,20.7]].map(([a,b])=>[x+a+6.55*i,z+b+22.6*i])})))},
 {nombre:'Parques de San Mateo II',zona:[[-10084.9,16502.5],[-9995.4,16388.2],[-9939.5,16431],[-9936.9,16428.3],[-9890.3,16463.4],[-9898.3,16472.3],[-9870.3,16493.8],[-9954.6,16601.5]],pisos:6,estilo:{muro:'#bb6b44',base:'#a9a69d',vano:3,ancho:1.9,ojos:true,sube:0,techo:'#a09c93'},bajo:{muro:'#bb6b44',faja:'#a9a69d'}},
 {nombre:'Parques de San Mateo I',zona:[[-10209.4,16952.1],[-10244.8,16952.4],[-10262.1,16938.2],[-10278.7,16924.1],[-10309,16898.8],[-10318.5,16883.4],[-10268.6,16821.8],[-10246.6,16838.3],[-10210.5,16788.9],[-10128.7,16852.2]],estilo:{muro:'#a5714f',hundido:'#3a63ad',franja:'#b9a58f',antepecho:'#3a63ad',vano:3.2,sube:0,techo:'#98948b'},bajo:{muro:'#a5714f',faja:'#3a63ad'},otros:[[(x,z)=>x>-10250&&z<16885,{muro:'#dcdcd6',mat:'solid',franja:'#c9c9c3'}]]},
 {nombre:'Cumbres de San Mateo I',zona:[[-9786.4,16724.2],[-9659.8,16822.9],[-9570.2,16708.8],[-9594,16691.8],[-9643.5,16650.9],[-9699.5,16608.3],[-9789.9,16721.4]],estilo:{muro:'#ad5a3c',hundido:'#c9ba97',vano:3.2,sube:0,techo:'#98948b'},bajo:{muro:'#ad5a3c',faja:'#c9ba97'}},
 {nombre:'El Rincón de Santa Fe',torre:3,zona:[[-10383.8,16135.4],[-10385.4,16108.6],[-10507,16112.6],[-10509.5,16085.9],[-10571,16092.1],[-10574.1,16122.1],[-10754.1,16136.6],[-10747.2,16160.5],[-10572.5,16150.6],[-10469,16141.4]],
  // Sacromonte: un color por módulo. Los demás son pares de barras (soachaVida.js, pareja).
  estilo:{muro:'#8a3a42',mat:'solid',vano:3.1,ancho:1.4,techo:'#a4483f',marco:'#efeeea'},bajo:{muro:'#b98d4a',faja:'#8a3a42'},
  otros:[[(x,z)=>x>-10480&&(z<16122.6&&x<-10440||x>-10415&&z<16123.5||x<-10455&&z>16127.5||x>-10455&&x<-10415&&z>16130.5),{muro:'#aa8650'}]],
  barras:[...[['#30509a',[[-10747,16140],[-10732.8,16138.9],[-10731.5,16156.4],[-10745.8,16157.5]],[[-10712.9,16141.7],[-10684,16139.6],[-10682.7,16157],[-10711.5,16159]]],
   ['#566d4d',[[-10670.9,16134],[-10656.6,16132.8],[-10655.3,16150.4],[-10669.8,16151.4]],[[-10642.4,16136.2],[-10613.6,16134],[-10612.3,16151.6],[-10641,16153.6]],[[-10600.4,16128.5],[-10586,16127.3],[-10584.8,16144.8],[-10599.2,16146]]],
   ['#87413a',[[-10571.5,16124.6],[-10557,16123.7],[-10556,16141.3],[-10570.7,16142.5]],[[-10543.2,16127],[-10514.2,16125.5],[-10513.2,16143.1],[-10542.2,16145]],[[-10500.9,16120],[-10486.6,16119.2],[-10485.5,16136.6],[-10500.1,16137.7]]],
   ['#a39b82',[[-10567.6,16093.4],[-10540.4,16091.4],[-10539.3,16107.9],[-10566.4,16110.6]],[[-10528.6,16091.6],[-10514.4,16090.5],[-10513.2,16107.6],[-10527.4,16108.8]]]].flatMap(([c,...l])=>l.map(p=>({c,p})))]}
]
// Locales de Terraluna sobre la Avenida Terreros: van de reja a reja, en tramos rectos.
const locales=[[-9422.6,16245],[-9406,16257.4],[-9384,16272.6],[-9361.8,16286.6],[-9338,16300.2],[-9315.6,16312],[-9296.4,16322]].map(q=>q)
export const LOC=locales.slice(1).map((b,i)=>{const e=borde(locales[i],b),f=(p,s)=>[p[0]+e.uz*s,p[1]-e.ux*s];return [2999400350+i,1,horario([locales[i],b,f(b,-4.6),f(locales[i],-4.6)]),[f(locales[i],-4.6),f(b,-4.6)]]})
const caja4=z=>{const x=z.map(p=>p[0]),y=z.map(p=>p[1]);return [min(...x),max(...x),min(...y),max(...y)]}
// El sol del juego enciende el ladrillo: se le baja el color hacia el gris de la foto.
const apagar=(h,q=.34,luz=1.02)=>{const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),g=v[0]*.3+v[1]*.59+v[2]*.11;return '#'+v.map(c=>Math.round((c+(g-c)*q)*luz).toString(16).padStart(2,'0')).join('')}
let serie=2999400370
for(const c of conjuntos){
 c.caja=caja4(c.zona);if(c.nombre!=='El Rincón de Santa Fe'&&c.nombre!=='Torres del Parque')c.estilo.muro=apagar(c.estilo.muro);c.bajo.muro=apagar(c.bajo.muro);if(c.bajo.columnas)c.bajo.columnas=c.bajo.muro
 for(const o of [...c.barras??[],...c.mas??[]])o.id=serie++
}
const BARRAS=conjuntos.flatMap(c=>c.barras??[]),barraDe=new Map(BARRAS.map(o=>[o.id,o])),MAS=conjuntos.flatMap(c=>c.mas??[])
// Cupos de los conjuntos, por el sistema de parqueaderos. Van cerrados: nadie entra ni sale solo. Los carros los pone la reserva común de
// parqueados.js, que llena los cupos más próximos y no crece: así 1.100 cupos no suman ni un triángulo a la celda.
export const parqueaderos=Object.entries(interiores).filter(([,d])=>d.cupos).map(([id,d])=>({id:'conjuntos.'+id,celda:id,suelo:.17,quieto:true,filas:d.cupos,
 cupos:d.cupos.map(([x,z,a,,o])=>cupo(x,z,a,{ocupado:!!o}))}))
const loteDe=new Map(parqueaderos.map(l=>[l.celda,l]))
export const conjuntoEn=(x,z)=>conjuntos.find(c=>x>c.caja[0]&&x<c.caja[1]&&z>c.caja[2]&&z<c.caja[3]&&dentro(c.zona,x,z))
export const celdas=[...new Set(conjuntos.flatMap(({caja:[a,b,c,d]})=>{const [i,j]=celdaDe([a,c]).split('_').map(Number),[m,n]=celdaDe([b,d]).split('_').map(Number),l=[];for(let x=i;x<=m;x++)for(let y=j;y<=n;y++)l.push(x+'_'+y);return l}))]
export const prepararCelda=traerRelieve
// Los predios se reconocen por el lindero al cargar la celda; así no importa qué número les toque.
const mios=new Map()
export const sustituye=id=>mios.has(id)
export function arboladoOnce(id,d){
 if(!celdas.includes(id)||d[2].some(z=>z[3]==='soachaVidaConjuntos'))return
 for(const p of d[1]){const c=conjuntoEn(...centro(p[3]));if(c){mios.set(p[0],c);if(c.pisos&&p[1]>3)p[1]=c.pisos;if(c.hileras&&abs(area(p[3]))>1100)p[1]=c.hileras}}
 d[1]=d[1].filter(p=>!LOC.some(l=>dentro(l[2],...centro(p[3])))&&!BARRAS.some(o=>dentro(o.p,...centro(p[3]))||dentro(p[3],...centro(o.p))))
 for(const [i,n,p] of LOC)if(celdaDe(centro(p))===id){d[1].push([i,n,6,p.map(q=>[...q]),[]]);mios.set(i,LOC)}
 for(const o of [...BARRAS,...MAS])if(celdaDe(centro(o.p))===id){d[1].push([o.id,o.pisos??5,6,horario(o.p).map(q=>[...q]),[]]);mios.set(o.id,conjuntoEn(...centro(o.p)))}
 for(const z of interiores[id]?.suelos??[])d[2].push([z[0],z[1].map(q=>[...q]),z[2],z[0]===1?2:1]) // el pasto, sólo de cerca; de lejos, nada
 for(const a of interiores[id]?.arboles??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
 d[3]=d[3].filter(([x,z])=>!loteDe.get(id)?.cupos.some(c=>(c.x-x)**2+(c.z-z)**2<8)&&![...BARRAS,...MAS].some(o=>dentro(o.p,x,z))&&!LOC.some(l=>dentro(l[2],x,z)))
 d[2].push([5,[],'mapa','soachaVidaConjuntos'])
}
/** Portería, salón comunal o cuarto de basuras: ladrillo, faja del color del conjunto y ventanas corridas. */
function* bajo(k,[,pisos,,p],o){
 const q=horario(p),c=centro(q),y=nivel(k,c),H=min(3,pisos)*2.8+.5;yield* cuerpo(k,{p:q,h:H,y,muro:o.muro,mat:LAD,techo:'#a39f96',remate:o.faja,ante:.4});if(!k.n)return
 for(const [i,a] of q.entries()){
  const f=cara(k,a,q[(i+1)%q.length],c,y);f.paño(0,f.W,H-.75,H-.05,o.faja,.06);if(f.W<3.4)continue
  for(let n=0;n<min(3,pisos);n++){
   if(o.columnas&&n)for(let u=.6;u<f.W-1;u+=2.6)f.paño(u,u+1.1,2.9,H,o.columnas,.1,LAD)
   if(k.n===2)vidriera(k,f,.8,f.W-.8,n*2.8+(n?.9:.7),n*2.8+2.2,1.7,0,.08);else f.vidrio(.8,f.W-.8,n*2.8+(n?.9:.7),n*2.8+2.2,.08)
  }
 }
 yield
}
function* tienda(k,[id,,p,[a,b]]){
 const c=centro(p),y=nivel(k,c),f=cara(k,b,a,c,y);yield* cuerpo(k,{p,h:3.9,y,muro:'#b8623c',mat:LAD,techo:'#b7b1a2',remate:'#d8c9a6',ante:.4});f.paño(0,f.W,2.75,3.9,'#d8c9a6',.16);if(!k.n)return
 const n=max(2,Math.round(f.W/4.6)),m=f.W/n,col=['#c03a30','#26282b','#8f959a','#c5822d','#7a2f38','#3f6f86']
 for(let i=0;i<n;i++){const u=i*m+.45,v=(i+1)*m-.45,s=azar(id,i,3);f.paño(u,v,-.2,2.65,s<.45?'#33393d':s<.75?'#8d9294':'#b4b1a9',.05);if(s<.45&&k.n===2)vidriera(k,f,u,v,.5,2.4,1.5,0,.08);else if(k.n===2)for(let h=.2;h<2.6;h+=.4)f.paño(u,v,h,h+.05,'#83898b',.07);if(s<.8)f.paño(u+.2,v-.2,2.95,3.6,col[floor(s*41)%6],.2)}
 yield
}
/** Rayas, canchas y juegos. De lejos no se dibuja nada de esto: queda sólo el piso. */
function* interior(k,id){
 const d=interiores[id],l=loteDe.get(id);if(!d||!k.n)return
 const plano=(p,h,c,m='solid')=>{const q=horario(p);k.b.face(m,[...q].reverse().map(([x,z])=>[x,h,z]),c)}
 for(const [c,filo,p] of d.canchas??[]){const o=centro(p);plano(p.map(q=>entre(o,q,1.09)),.18,filo);plano(p,.2,c);if(k.n<2)continue
  const [a,e,f,g]=p,L=(u,v,w=.08)=>{const n=borde(u,v);plano([desde(n,0,w),desde(n,n.largo,w),desde(n,n.largo,-w),desde(n,0,-w)],.215,'#e6e8e4')},q=[a,e,f,g].map(v=>entre(o,v,.95)),m=[entre(q[0],q[1],.5),entre(q[2],q[3],.5)],r=[entre(q[1],q[2],.5),entre(q[3],q[0],.5)],largo=borde(q[0],q[1]).largo>borde(q[1],q[2]).largo
  for(let i=0;i<4;i++)L(q[i],q[(i+1)%4]);L(...largo?m:r);for(const [v,w] of [largo?r:m][0].map(v=>[v,entre(v,o,.05)])){k.rod(v,v,k.altura(...v),k.altura(...v)+3,.07,'#c9cccb');caja(k,cuadro(w,borde(v,largo?q[1]:q[0]),1.5,.08),k.altura(...v)+2.6,1,'#e9ebea')}}
 yield
 for(const [x,z,r,...col] of d.discos??[])for(const [i,c] of col.entries()){const n=k.n===2?14:8,R=r*(1-i/col.length*.95);k.piso(Array.from({length:n},(_,j)=>[x+R*Math.cos(j*2*Math.PI/n),z+R*Math.sin(j*2*Math.PI/n)]),c,([u,v])=>k.altura(u,v)+.18+i*.012)
  if(k.n===2&&!i&&r>4){const o=[x+1,z],y=k.altura(x,z)+.2,e=borde([0,0],[1,.4]);for(const s of [-1,1])k.rod(desde(e,s*1.3+0,0).map((v,j)=>v+[x,z][j]),desde(e,s*1.3,0).map((v,j)=>v+[x,z][j]),y,y+2.1,.06,'#c4473a');caja(k,cuadro([x,z],e,2.8,1.3),y+1.1,.12,'#3f73b8');caja(k,cuadro(o,e,3,.5),y+.35,.1,'#e0b030')}}
 yield
 if(!l)return
 if(k.n===2){let i=0;for(const [x,z,,g,,cierra] of l.filas){
  const u=[Math.cos(g),Math.sin(g)],v=[-u[1],u[0]];for(const s of cierra?[-1.25,1.25]:[1.25]){const P=(a,b)=>{const q=[x+u[0]*(s+a)+v[0]*b,z+u[1]*(s+a)+v[1]*b];return [q[0],.185,q[1]]};k.b.face('solid',[P(-.05,2.4),P(.05,2.4),P(.05,-2.4),P(-.05,-2.4)],'#d9c97a')}
  if(++i%24===0)yield}}
}
export function* dibujar(b,t,n,d,altura,T){
 const k={...herramientas(b,altura,T),T,n};yield* interior(k,t.id)
 const lista=d[1].filter(p=>mios.has(p[0]));if(!lista.length)return
 const caj=lista.map(p=>caja4(p[3]))
 for(const [i,p] of lista.entries()){
  const c=mios.get(p[0]);if(c===LOC){yield* tienda(k,LOC.find(l=>l[0]===p[0]));continue}
  if(barraDe.has(p[0])){yield* pareja(k,barraDe.get(p[0]));continue}
  if(p[1]<(c.torre??4)&&!(c.hileras&&abs(area(p[3]))>1100)){yield* bajo(k,p,c.bajo);continue}
  const [x0,x1,z0,z1]=caj[i],junto=lista.filter((q,j)=>j!==i&&q[1]>=(c.torre??4)&&q[1]>=p[1]&&caj[j][0]<x1+2&&caj[j][1]>x0-2&&caj[j][2]<z1+2&&caj[j][3]>z0-2).map(q=>q[3])
  const o=centro(p[3]),e={...BASE,...c.estilo,...c.otros?.find(([f])=>f(...o))?.[1]}
  yield* bloque(k,p,e,junto)
 }
}
