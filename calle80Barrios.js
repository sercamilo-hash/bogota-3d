// Barrios de la Calle 80: Quirigua, Bachué, Garcés Navas, Villas de Granada, Boyacá Real y Las Cometas. Corrige lotes que
// eran un solo bloque, torres de apartamentos vestidas de oficina y lotes en concreto; y arma el almacén y las casetas de la
// Transversal 94, el CEFE Las Cometas, cuatro parroquias, el patio de buses de la 90A y los pabellones de Santa María del Lago.
// Datos en calle80BarriosDatos.js. Lo que no se alcanzó a ver de la calle va sobrio. Sin materiales nuevos.
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {celdaDe,dentro,lados,lote,dibujarLote} from './almacenesMarcas.js'
import {cargarPagina} from './relieve.js'
import {puestoSuelto} from './casasCalle.js'
import {ejesComercio} from './calle80Comercio.js'
import {casetas94,bolardos112} from './calle80Gente.js'
import {vivienda,casetas,quita,bloques,suelos,quietos,torre80} from './calle80BarriosDatos.js'
const {min,max,round,floor,ceil,hypot,atan2,cos,sin,PI,abs}=Math
const LAD='ladrilloFoto',ladrillo='#b0664a',oscuro='#7d5648',blanco='#e8e6df',vidrio='#4a5c62',teja='#a5483a'
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const aSeg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const aBorde=(x,z,p)=>p.reduce((m,a,i)=>min(m,aSeg(x,z,a,p[(i+1)%p.length])),1e9)
// ---------- Edificios propios: [número, pisos para el catastro, contorno, dibujo] ----------
const cefe=[[-5196.6,-1969.4],[-5271.1,-2011.7],[-5247.2,-2053.9],[-5172.6,-2011.6]],cefe2=[[-5229.4,-1938.3],[-5207.8,-1932.6],[-5213.5,-1911.4],[-5235.2,-1917.1]]
export const sitios=[
 {id:2207274496,n:'almacen',pisos:2,p:[[-6649.6,-427.1],[-6625.4,-414.5],[-6639.9,-388.2],[-6657.3,-401.4],[-6669.2,-407.5],[-6671.1,-404.2],[-6690.7,-414],[-6697.4,-411.7],[-6679.1,-444.8]],d:almacen},
 {id:426228751,n:'cefe',pisos:3,p:cefe,d:cometas},{id:1237365508,n:'cefeAcceso',pisos:2,p:cefe2,d:acceso},
 {id:2206828042,n:'todosLosSantos',pisos:3,p:[[-6904.9,-1214.2],[-6916.2,-1202.8],[-6908.9,-1190.3],[-6892.7,-1194.9],[-6897.2,-1179.1],[-6900.9,-1166],[-6939.1,-1177.1],[-6941.1,-1182.9],[-6930,-1221.5]],d:todosLosSantos},
 {id:2203834004,n:'sanFrancisco',pisos:2,p:[[-8927.5,-267.3],[-8944.7,-257],[-8958.6,-277.7],[-8934.3,-295.3],[-8919.2,-272.9]],d:sanFrancisco},
 {id:2209683139,n:'sanJuan',pisos:2,p:[[-5443,862.3],[-5410.4,868.9],[-5415,888.5],[-5417.4,895.7],[-5427.1,893.8],[-5426.1,889.7],[-5448.1,885.5]],d:sanJuan},
 {id:2998010103,n:'lestonnac',pisos:2,p:[[-7574.5,1451],[-7557.5,1449.3],[-7555,1481.5],[-7572.3,1480.8]],d:lestonnac},
 {id:2998010104,n:'pabellonLago',pisos:1,p:[[-4815.8,341.9],[-4810,339],[-4803.6,347],[-4809.4,350.7]],d:pabellon},{id:2998010105,n:'pabellonOccidente',pisos:1,p:[[-5125.6,517.6],[-5119.4,516.6],[-5117.9,532.6],[-5124.2,533.6]],d:pabellon}]
export const nuevos=bloques.map(([pisos,uso,p],i)=>[2998010001+i,pisos,uso,p])
const deCelda=new Map(),anota=(p,q)=>{const id=celdaDe(centro(p));(deCelda.get(id)??deCelda.set(id,[]).get(id)).push(q)}
for(const s of sitios)anota(s.p,[s.id,s.pisos,5,s.p,s])
for(const q of nuevos)anota(q[3],q)
const propios=new Set(sitios.map(s=>s.id)),fuera=new Set([...quita,...propios]),esVivienda=new Set(vivienda),esCaseta=new Set(casetas)
// ---------- Patio de buses, parqueaderos de recebo, casetas y bolardos ----------
export const buses=quietos.map(([x,z,f,azul])=>[x,z,f,azul?'#2557a5':'#3b8f55'])
const fila=(a,b,l,lleno)=>[a,b,l,lleno]
export const parqueaderos=[
 lote({id:'Lote de la Calle 72',pisos:[],suelo:.2,raya:'#d9cdb4',filas:[fila([-6700,741],[-6560,733],2,.38),fila([-6690,768],[-6560,762],2,.3)]}),
 lote({id:'Patio de la 63 con 96',pisos:[],suelo:.2,raya:'#d9cdb4',filas:[fila([-7408,1890],[-7360,1890],2,.9),fila([-7405,1906],[-7352,1906],2,.9),fila([-7392,1922],[-7350,1922],2,.85),fila([-7322,1968],[-7270,1990],2,.7)]}),
 lote({id:'Patio de Álamos',pisos:[],suelo:.2,raya:'#d9cdb4',filas:[fila([-7410,2130],[-7290,2130],2,.88),fila([-7410,2150],[-7285,2150],2,.88),fila([-7405,2192],[-7285,2192],2,.7),fila([-7405,2236],[-7290,2236],2,.85),fila([-7402,2256],[-7290,2260],2,.85)]})]
// Casetas de la Transversal 94: una fila contra el sardinel, con la mercancía hacia el andén.
const [t0,t1]=ejesComercio.tv94.find(l=>hypot(l[0][0]-l.at(-1)[0],l[0][1]-l.at(-1)[1])>200),tu=(()=>{const l=hypot(t1[0]-t0[0],t1[1]-t0[1]);return [(t1[0]-t0[0])/l,(t1[1]-t0[1])/l]})()
export const casetasTv=casetas94.map(([x,z,g,que,lona],i)=>({x,z,g,que,lona,semilla:i*37+11}))
export const bolardos=bolardos112
const agrupa=(l,f)=>{const m=new Map();for(const q of l){const id=celdaDe(f(q));(m.get(id)??m.set(id,[]).get(id)).push(q)}return m}
const delPatio=agrupa(buses,q=>q),deTv=agrupa(casetasTv,q=>[q.x,q.z]),deBol=agrupa(bolardos,q=>q)
// Trozo de un polígono que cae en la celda.
export function enCelda(p,id){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p
 for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[entre(a,b,v/(v-w))]:[])]})
 return q.length>2?q:null
}
const celdasDe=p=>{const X=p.map(q=>q[0]),Z=p.map(q=>q[1]),r=[];for(let i=floor((min(...X)+128)/256);i<=floor((max(...X)+128)/256);i++)for(let j=floor((min(...Z)+243)/256);j<=floor((max(...Z)+243)/256);j++)if(enCelda(p,i+'_'+j))r.push(i+'_'+j);return r}
// Celdas donde sólo se corrige el uso o la altura: van escritas porque aquí no se conocen los predios sin leer la celda.
export const celdasBarrios=[...new Set([...deCelda.keys(),...suelos.flatMap(s=>celdasDe(s[2])),...delPatio.keys(),...deTv.keys(),...deBol.keys(),...parqueaderos.flatMap(l=>l.cajones.map(c=>celdaDe([c.x,c.z]))),
 ...'-15_-2 -15_0 -15_1 -16_-1 -16_0 -16_1 -17_-5 -18_-5 -18_5 -24_11 -24_2 -24_3 -25_4 -26_1 -29_-6 -29_4 -30_4 -32_2 -33_-2 -36_-2 -36_-3 -37_-4'.split(' ')])].sort()
const mias=new Set(celdasBarrios)
export const sustituye=id=>propios.has(id)
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.barrios80)return
 d.barrios80=true
 d[1]=d[1].filter(p=>!fuera.has(p[0]))
 for(const p of d[1]){if(esVivienda.has(p[0]))p[2]=1;if(esCaseta.has(p[0]))p[1]=1;if(p[0]===2207282696){p[3]=horario(torre80).map(q=>[...q]);p[4]=[]}}
 for(const [n,pisos,uso,p] of deCelda.get(id)??[])d[1].push([n,pisos,uso,horario(p).map(q=>[...q]),[]])
 const duros=[]
 for(const [t,piso,p] of suelos){const q=enCelda(p,id);if(!q)continue;d[2].push(piso?[t,q,piso]:[t,q,'prado']);if(t===5)duros.push(p)}
 const cerca=[...(deCelda.get(id)??[]).map(q=>q[3])],puestos=deTv.get(id)??[]
 d[3]=d[3].filter(([x,z])=>!duros.some(p=>dentro(p,x,z))&&!cerca.some(p=>dentro(p,x,z)||aBorde(x,z,p)<1.4)&&!puestos.some(c=>hypot(c.x-x,c.z-z)<2))
 // Unos pocos árboles en los prados que estaban en concreto.
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243
 for(const [t,,p] of suelos)if(t===1&&enCelda(p,id))for(let x0=X+7;x0<X+256;x0+=16)for(let z0=Z+7;z0<Z+256;z0+=16){const x=x0+9*(azar(x0,z0)-.5),z=z0+9*(azar(x0,z0,1)-.5);if(azar(x,z,3)<.34&&dentro(p,x,z)&&aBorde(x,z,p)>4&&!duros.some(q=>dentro(q,x,z)||aBorde(x,z,q)<2)&&d[1].every(e=>!dentro(e[3],x,z)&&aBorde(x,z,e[3])>3.5)&&d[3].every(a=>hypot(a[0]-x,a[1]-z)>7))d[3].push([x,z,5+floor(5*azar(x,z,2)),floor(5*azar(x,z,4))])}
}
export function murosInstitucionales(id,rect){
 for(const [x,z,f] of delPatio.get(id)??[])rect(x,z,11.6,2.5,f)
 for(const c of deTv.get(id)??[])rect(c.x,c.z,c.semilla%3===1?1.3:2.4,c.semilla%3===1?.9:1.5,atan2(tu[1],tu[0]))
}
// ---------- Piezas ----------
const baseDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4
/** Muros rectos con zócalo y cubierta plana; fino(e,i) viste cada cara de cerca y de lejos. */
function* cuerpo(k,p,H,{m=LAD,c=ladrillo,techo='#a9a79f',ante=.7,fino,y}={}){
 const q=horario(p),y0=y??k.altura(...centro(q))+.15,pie=min(baseDe(k,q),y0-.4)
 for(const [i,e] of lados(q).entries()){k.paño(e,0,e.largo,pie,y0+H-pie,c,k.n===2?m:'solid');fino?.(e,i,y0);if(k.n===2){const a=desde(e,0,-.25),b=desde(e,e.largo,-.25);k.b.face('solid',[k.punto(a,y0+H-ante),k.punto(b,y0+H-ante),k.punto(b,y0+H),k.punto(a,y0+H)],'#b7b2a8');k.b.face('solid',[k.punto(e.q,y0+H),k.punto(e.a,y0+H),k.punto(a,y0+H),k.punto(b,y0+H)],'#cfcac0')}if(i%4===3)yield}
 k.piso(q,techo,()=>y0+H-(k.n===2?ante:0));yield
 return y0
}
/** Cuerpo de cubierta inclinada: alto(x,z) da la cota del techo en cada punto. */
function* casco(k,p,alto,{m=LAD,c=ladrillo,techo=teja,y,muro=()=>true,alero=.12}={}){
 const q=horario(p),pie=min(baseDe(k,q),y-.4)
 for(const [i,e] of lados(q).entries()){
  if(!muro(i,e))continue
  const A=y+alto(...e.a),Q=y+alto(...e.q),v=e.largo*.5,uv=[0,0,v,0,v,(Q-pie)*.5,0,(A-pie)*.5]
  k.b.face(k.n===2?m:'solid',[k.punto(e.q,pie),k.punto(e.a,pie),k.punto(e.a,A),k.punto(e.q,Q)],c,uv)
  if(k.n)k.b.face('solid',[k.punto(desde(e,e.largo,alero),Q-.22),k.punto(desde(e,0,alero),A-.22),k.punto(desde(e,0,alero),A+.08),k.punto(desde(e,e.largo,alero),Q+.08)],blanco)
 }
 yield;k.piso(q,techo,a=>y+alto(...a)+.05);yield
}
// Parte un polígono por la recta a→b: [lado izquierdo, lado derecho].
const partir=(p,a,b)=>[1,-1].map(s=>{const f=q=>s*((b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]));return p.flatMap((q,i)=>{const r=p[(i+1)%p.length],v=f(q),w=f(r);return [...(v>=-1e-6?[q]:[]),...(v*w<-1e-9?[entre(q,r,v/(v-w))]:[])]})}).filter(q=>q.length>2)
const enCorte=(e,a,b)=>[e.a,e.q].every(q=>abs((b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]))/hypot(b[0]-a[0],b[1]-a[1])<.05)
function* dosAguas(k,p,a,b,{alto,cae,...o}){for(const q of partir(p,a,b))yield* casco(k,q,(x,z)=>alto-cae*abs((b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]))/hypot(b[0]-a[0],b[1]-a[1]),{...o,muro:(_,e)=>!enCorte(e,a,b)})}
function cruz(k,p,y,h,c='#e9e7e0'){k.rod(p,p,y,y+h,.07,c);k.rod([p[0]-h*.24,p[1]],[p[0]+h*.24,p[1]],y+h*.7,y+h*.7,.07,c)}
// Ventanas en cuadrícula sobre una cara, con antepecho claro.
function ventanas(k,e,y,{u0=.8,u1=e.largo-.8,filas=1,dy=3.2,h0=1,paso=2.6,w=1.5,h=1.5}={}){if(u1-u0<w)return;const m=max(1,floor((u1-u0)/paso)),g=(u1-u0)/m;for(let j=0;j<filas;j++)for(let i=0;i<m;i++){const u=u0+(i+.5)*g,v=y+h0+j*dy;k.paño(e,u-w/2,u+w/2,v,h,vidrio,k.n?'glass':'solid',.05);if(k.n===2)k.paño(e,u-w/2-.08,u+w/2+.08,v-.13,.13,'#d9d6cc','solid',.1)}}
// ---------- Almacén de la Transversal 94 ----------
function* almacen(k,p){
 const y=yield* cuerpo(k,p,5.4,{c:'#d3d0c6',m:'solid',techo:'#8f908c',ante:.5,fino(e,i,y0){if(e.largo<4)return;k.paño(e,0,e.largo,y0-.3,1.5,ladrillo,k.n===2?LAD:'solid',.05);k.paño(e,0,e.largo,y0+4.3,.85,'#2c5f9e','solid',.08);if(k.n===2&&e.largo>14)for(let u=3;u<e.largo-3;u+=6.4){k.paño(e,u-1.7,u+1.7,y0+1.4,1.9,vidrio,'glass',.07);k.paño(e,u-1.75,u+1.75,y0+1.3,.1,'#e6e4dd','solid',.12)}}})
 if(!k.n)return
 // Dientes de sierra de la cubierta, a lo ancho de la nave, metidos para que ninguno se salga del borde.
 const [A,B,C,D]=[[-6677.5,-440.5],[-6627.8,-413.5],[-6640.8,-391.5],[-6691,-414.5]]
 for(let i=0;i<9;i++){const f=(a,b,t)=>entre(a,b,t),a=f(A,B,i/9+.008),b=f(A,B,(i+1)/9-.008),c=f(D,C,(i+1)/9-.008),d=f(D,C,i/9+.008),Y=y+5.05
  for(const q of [[d,a,b,c]]){const alto=[0,0,1.25,1.25],P=q.map((r,j)=>k.punto(r,Y+alto[j]));k.b.face('solid',[...P].reverse(),i&1?'#8d8e8a':'#97988f');k.b.face('solid',P,'#74756f');k.b.face('solid',[k.punto(b,Y),k.punto(c,Y),P[3],P[2]],'#6d7f86');k.b.face('solid',[P[2],P[3],k.punto(c,Y),k.punto(b,Y)],'#6d7f86')}
  if(i%3===2)yield}
}
// ---------- CEFE Las Cometas ----------
function* cometas(k,p){
 const H=10.6,y=yield* cuerpo(k,p,H,{m:'solid',c:'#41464b',techo:'#cbb8a0',ante:1.1,fino(e,i,y0){
  k.paño(e,1.5,e.largo-1.5,y0+.2,3.5,'#39474e',k.n?'glass':'solid',.05);k.paño(e,0,e.largo,y0+3.8,.35,'#6d7378','solid',.1)
  if(k.n===2){for(let u=.8;u<e.largo-.4;u+=1.25)k.paño(e,u-.07,u+.07,y0+4.2,5.9,i%2?'#70777d':'#5d646a','solid',.16);for(let u=1.5;u<e.largo-1;u+=4)k.paño(e,u-.09,u+.09,y0+.2,3.5,'#25292c','solid',.1)}
  if(i===0)k.paño(e,e.largo*.62,e.largo*.9,y0+4.4,5.2,'#56707c',k.n?'glass':'solid',.2)}})
 if(!k.n)return
 // Claraboyas de la terraza: cuatro cajas de vidrio y la grande en cuña, con la inclinación que se ve desde el aire.
 const U=borde(p[0],p[1]),en=(s,t)=>desde(U,s,(U.a[0]+U.uz-centro(p)[0])**2+(U.a[1]-U.ux-centro(p)[1])**2<(U.a[0]-U.uz-centro(p)[0])**2+(U.a[1]+U.ux-centro(p)[1])**2?t:-t),Y=y+H-1.1
 for(const [s,t,w,d,h,c] of [[70,12,8,7,2,'#44525a'],[60,28,5,8,1.6,'#44525a'],[50,17,5,8,1.6,'#44525a'],[30,24,26,11,3.4,'#3b4a52'],[12,12,8,5,2.4,'#7a7f82']]){const q=[[s-w/2,t-d/2],[s+w/2,t-d/2],[s+w/2,t+d/2],[s-w/2,t+d/2]].map(([a,b])=>en(a,b));k.prisma(horario(q),Y,h,c,k.n===2?'#5f7884':c,'solid');if(k.n===2&&w>20)for(let i=1;i<9;i++){const a=entre(q[0],q[1],i/9),b=entre(q[3],q[2],i/9);k.rod(a,b,Y+h+.06,Y+h+.06,.07,'#23282b')}}
 yield
 // Puente peatonal rojo entre el edificio y el acceso.
 const a=[-5219.5,-1981],b=[-5217.6,-1936.5],ya=y+4.2,yb=k.altura(...b)+4.6,g=borde(a,b),q=[desde(g,0,-1.6),desde(g,g.largo,-1.6),desde(g,g.largo,1.6),desde(g,0,1.6)],h=[ya,yb,yb,ya]
 for(const [o,c,r] of [[0,'#a5432f',1],[-.35,'#7a3325',0]]){const P=q.map((e,i)=>k.punto(e,h[i]+o)),n=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0]);k.b.face('solid',(n<0)===!!r?P:[...P].reverse(),c)}
 for(const s of [-1.6,1.6]){const A=desde(g,0,s),B=desde(g,g.largo,s);for(const cara of [0,1]){const P=[k.punto(A,ya-.35),k.punto(B,yb-.35),k.punto(B,yb+1.1),k.punto(A,ya+1.1)];k.b.face('solid',cara?P:P.reverse(),'#8f3a2b')}}
 for(const t of [.35,.68]){const m=desde(g,g.largo*t);k.rod(m,m,k.altura(...m)-.2,ya+(yb-ya)*t-.35,.28,'#54585b')}
 yield
}
function* acceso(k,p){
 const y=yield* cuerpo(k,p,7.4,{m:'solid',c:'#4a4f54',techo:'#6f8a4c',ante:.6,fino(e,i,y0){k.paño(e,.6,e.largo-.6,y0+.2,6.2,'#4b6069',k.n?'glass':'solid',.05);if(k.n===2){for(let u=.6;u<e.largo;u+=2.1)k.paño(e,u-.06,u+.06,y0+.2,6.2,'#2b2f32','solid',.1);k.paño(e,0,e.largo,y0+3.3,.5,'#8f3a2b','solid',.12)}}});return y
}
// ---------- Parroquias ----------
function* todosLosSantos(k,p){
 const y=k.altura(...centro(p))+.15,H=[7.2,11.4,11.4,9,7,5,4.6,4.8,6.4],alto=(x,z)=>{let m=0,s=0;for(const [i,q] of p.entries()){const w=1/max(.01,hypot(q[0]-x,q[1]-z))**3;m+=w*H[i];s+=w}return m/s}
 yield* casco(k,p,alto,{c:oscuro,y,techo:'#8f4436'})
 if(!k.n)return
 // Pilastras blancas con ventana en tira, como las de la fachada sobre la calle.
 for(const [i,e] of lados(horario(p)).entries()){if(e.largo<9)continue
  for(let u=3.4;u<e.largo-1;u+=6.6){const t=alto(...desde(e,u))-.5;k.paño(e,u-.62,u+.62,y-.1,t,blanco,'solid',.08);for(let v=.9;v<t-1.4;v+=2.1)k.paño(e,u-.34,u+.34,y+v,1.7,vidrio,'glass',.11)}
  if(e.largo>30&&k.n===2){k.paño(e,e.largo/2+.9,e.largo/2+4.6,y,3.1,blanco,'solid',.09);for(let u=1;u<4.6;u+=.34)k.paño(e,e.largo/2+u,e.largo/2+u+.14,y+.1,2.9,'#5a5f60','solid',.12)}}
 // Lomos de la cubierta plegada y cruz en el punto alto.
 for(const b of [[-6916.2,-1202.8],[-6908.9,-1190.3],[-6904.9,-1214.2]]){const a=[-6937.5,-1184.5];for(let i=0;i<4;i++){const s=entre(a,b,i/4),t=entre(a,b,(i+1)/4);k.rod(s,t,y+alto(...s)+.12,y+alto(...t)+.12,.16,'#a85a48')}}
 cruz(k,[-6913.4,-1199.4],y+11.2,3.2);yield
}
function* sanFrancisco(k,p){
 const y=k.altura(...centro(p))+.15,a=[-8944.7,-257],n=[-.829,-.56],alto=(x,z)=>9.2-.23*max(0,min(24,((x+8944.7)*.829+(z+257)*-.56)<0?0:0)+abs((x-a[0])*n[1]-(z-a[1])*n[0]))
 yield* casco(k,p,alto,{c:'#b9785e',y,techo:'#b5523f'})
 if(!k.n)return
 for(const e of lados(horario(p))){if(e.largo<12)continue;for(let u=2.6;u<e.largo-1.4;u+=4.2){const t=alto(...desde(e,u));k.paño(e,u-.5,u+.5,y+1.2,max(1.2,t-3),vidrio,'glass',.06);if(k.n===2)k.paño(e,u+.55,u+.95,y-.2,t,blanco,'solid',.14)}}
 cruz(k,[-8957,-277.2],y+alto(-8957,-277.2),2.6);yield
}
function* sanJuan(k,p){
 const y=k.altura(...centro(p))+.15;yield* dosAguas(k,p,[-5446,874.4],[-5411,880.4],{alto:9.4,cae:.3,c:'#c08a6a',y,techo:'#b9463a'})
 if(!k.n)return
 // Faja azul de la cubierta, cúpula de vidrio y puerta.
 const g=borde([-5445.4,871],[-5424.5,874.6]);k.b.face('solid',[k.punto(desde(g,g.largo,1.7),y+8.05),k.punto(desde(g,0,1.7),y+8.05),k.punto(desde(g,0,-1.7),y+9.1),k.punto(desde(g,g.largo,-1.7),y+9.1)].reverse(),'#2e4f94')
 const c=[-5421.7,877.4];for(let j=0;j<4;j++)for(let i=0;i<10;i++){const P=(a,b)=>{const t=a*PI/5,f=b*PI/8;return k.punto([c[0]+2.7*cos(f)*cos(t),c[1]+2.7*cos(f)*sin(t)],y+8.9+2.7*sin(f))};k.b.face('solid',j<3?[P(i+1,j),P(i,j),P(i,j+1),P(i+1,j+1)]:[P(i+1,j),P(i,j),P(i,j+1)],(i+j)&1?'#5c7480':'#6d8894')}
 cruz(k,c,y+11.4,2);for(const e of lados(horario(p)))if(e.largo>12)ventanas(k,e,y,{h0:1.6,paso:4.6,w:1,h:2.4});yield
}
function* lestonnac(k,p){
 const y=k.altura(...centro(p))+.15,a=[-7566,1450.1],b=[-7563.6,1481.2];yield* dosAguas(k,p,a,b,{alto:9.6,cae:.36,y,techo:'#e2e1dc',c:'#b8765a'})
 if(!k.n)return
 // Cruz de vidrio de la cubierta, frontón hacia la plaza con su puerta, y ventanas a los lados.
 const T=(x,z)=>y+9.6-.36*abs((b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]))/hypot(b[0]-a[0],b[1]-a[1])+.12
 for(const [z0,z1,w] of [[1455,1472,.8],[1459,1460.8,4]])for(const s of [-1,1]){const m=z=>a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]),q=[[m(z0),z0],[m(z0)+s*w,z0],[m(z1)+s*w,z1],[m(z1),z1]];const P=q.map(r=>k.punto(r,T(...r)));k.b.face('solid',s>0?P.reverse():P,'#3d4a50')}
 for(const e of lados(horario(p))){if(e.largo>25)ventanas(k,e,y,{h0:1.8,paso:4.4,w:1.2,h:2.2});else if(e.a[1]>1475){k.paño(e,e.largo/2-1.6,e.largo/2+1.6,y,3.2,'#5b4030','solid',.08);k.paño(e,e.largo/2-.16,e.largo/2+.16,y+4,3.6,blanco,'solid',.09);k.paño(e,e.largo/2-1.1,e.largo/2+1.1,y+6.1,.32,blanco,'solid',.09)}}
 yield
}
// Pabellones de cubierta turquesa a las entradas de Santa María del Lago.
function* pabellon(k,p){
 const y=k.altura(...centro(p))+.15,q=horario(p),c=centro(p),d=q.map(r=>entre(c,r,1.32));yield* cuerpo(k,p,2.6,{c:'#b9785e',ante:.1,y,fino(e,i,y0){if(e.largo>5)ventanas(k,e,y0,{h0:1,paso:2.4,w:1.4,h:1.1})}})
 for(let i=0;i<4;i++){const a=d[i],b=d[(i+1)%4];for(const r of [[b,a],[a,b]])k.b.face('solid',[k.punto(r[0],y+2.75),k.punto(r[1],y+2.75),k.punto(c,y+4.4)],r[0]===b?'#3fa39a':'#2f6f6a')}
 yield
}
// ---------- Patio, casetas y bolardos ----------
function bus(k,[x,z,f,c]){
 const y=k.altura(x,z)+.2,P=(u,v)=>[x+u*cos(f)-v*sin(f),z+u*sin(f)+v*cos(f)],B=(q,h,w,a,l,col)=>k.s.box(q,h,w,a,l,col,f)
 B([x,z],y+.38,11.4,1.1,2.42,c);B([x,z],y+1.48,11.3,.98,2.36,'#262c30');B([x,z],y+2.46,11.4,.46,2.42,c);if(k.n<2)return
 for(const u of [-3.6,3.7])B(P(u,0),y,.98,.94,2.46,'#1b1c1d');for(const v of [-1.2,1.2])for(let u=-4.6;u<5;u+=1.9)B(P(u,v),y+1.46,.12,1.02,.06,c)
 B([x,z],y+2.92,4.2,.2,1.5,'#d8dad8');B(P(5.7,0),y+2.5,.05,.3,1.7,'#e0a83a');B(P(5.7,0),y+.6,.05,.24,2,'#c9ccca')
}
// Una de cada tres es una mesa con sombrilla; las demás, armazón de tubo con lona, abierto por los dos lados sobre un tablón.
function caseta(k,c){
 const f=atan2(tu[1],tu[0]),n=[-tu[1]*c.g,tu[0]*c.g],y=k.altura(c.x,c.z)+.2,P=(s,o,h)=>k.punto([c.x+tu[0]*s+n[0]*o,c.z+tu[1]*s+n[1]*o],y+h),cara=(q,m,col)=>{k.b.face('solid',q,m);k.b.face('solid',[...q].reverse(),col??m)}
 const vende=(s,que,w)=>{if(k.n===2&&k.mats?.['carpinteria-calle'])for(const g of [1,-1])puestoSuelto(k.b,que,[c.x+tu[0]*s+n[0]*g*.12,c.z+tu[1]*s+n[1]*g*.12,-tu[0]*c.g*g,-tu[1]*c.g*g,1,c.semilla+g+3],.2,k.altura,k.T,undefined,que==='fruta'?'fruver':'moda',w)}
 if(c.semilla%3===1){
  k.b.rod('solid',0xd9d6cd,P(0,0,0),P(0,0,2.5),.03,.03,5)
  for(let j=0;j<8;j++){const a=j*PI/4,e=a+PI/4,A=P(1.35*cos(a),1.35*sin(a),2.12),B=P(1.35*cos(e),1.35*sin(e),2.12);cara([A,B,P(0,0,2.62)],j&1?'#ece7da':c.lona,'#6f6a62')}
  if(k.n<2)k.s.box([c.x,c.z],y,1.3,.8,.7,'#7a5f4a',f);else vende(0,c.que==='maniquies'?'ropa':c.que,1.3)
  return
 }
 for(const s of [-1.25,1.25])for(const o of [-.95,.95])k.b.rod('solid',0x6d7276,P(s,o,0),P(s,o,2.2),.028,.028,4)
 // Lona a dos aguas con su faldón corto.
 for(const g of [-1,1]){cara([P(-1.4,g*1.15,2.12),P(1.4,g*1.15,2.12),P(1.4,0,2.58),P(-1.4,0,2.58)],c.lona,'#8a867b');cara([P(-1.4,g*1.15,1.94),P(1.4,g*1.15,1.94),P(1.4,g*1.15,2.12),P(-1.4,g*1.15,2.12)],c.lona)}
 if(k.n<2){k.s.box([c.x,c.z],y,2.3,.95,.8,'#7a5f4a',f);return}
 vende(-.62,c.que,1.15);vende(.62,c.que==='zapatos'?'ropa':c.que,1.15)
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 const s=tools(b,altura,T,n),k={...herramientas(b,altura,T),b,s,T,n,altura,mats}
 for(const q of deCelda.get(id)??[])if(q[4]){yield* q[4].d(k,q[3]);yield}
 for(const [i,q] of (delPatio.get(id)??[]).entries()){if(n)bus(k,q);else s.box([q[0],q[1]],altura(q[0],q[1])+.4,11.4,2.6,2.42,q[3],q[2]);if(i%6===5)yield}
 if(n)for(const c of deTv.get(id)??[]){caseta(k,c);yield}
 if(n===2)for(const [i,[x,z]] of (deBol.get(id)??[]).entries()){b.rod('solid',0x2b2d30,[x,.1,z],[x,.92,z],.07,.06,6);b.rod('solid',0xd8c23a,[x,.72,z],[x,.8,z],.075,.075,6);if(i%30===29)yield}
 for(const l of parqueaderos)yield* dibujarLote(k,s,l,id,mats)
}
