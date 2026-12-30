// TransMiCable de San Cristóbal: estaciones 20 de Julio, La Victoria y Altamira, pilonas, cables y cabinas. La obra terminó en 2026.
// Trazado, pilonas y plantas de estación: OpenStreetMap (ODbL). Las pilonas miden 25 m en promedio (IDU). Los detalles de las estaciones
// que no se alcanzan a ver desde la calle van sobrios.
import {cargarPagina} from './relieve.js'
import {arco,cinta,palabra,poner,mover} from './almacenesMarcas.js'
const {atan2,cos,sin,hypot,ceil,max,min,floor,round,abs,PI}=Math
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const gris='#a9aba8',acero='#8d9396',oscuro='#353b40',vidrio='#40535b',rojo='#b4302c',concreto='#bdb9ae'
// [x, z, terreno, cable, 1 si hay pilona]. Cotas del juego: así el cable no se corta donde aún no cargó la página vecina del relieve.
export const linea=[
 [1412.8,13091.5,67.7,83.6],[1428,13115.5,68.7,85.4,1],[1496.9,13224,75.8,101.5,1],[1563.6,13329,91.1,118,1],[1632.6,13437.7,112.7,138.5,1],[1701.6,13546.5,120.8,149.2,1],
 [1810.1,13711.3,123.6,157.5,1],[1963.4,13950.5,158.2,184.5,1],[2054,14091.9,191.6,212.5,1],[2114.6,14186.5,190.2,213.8,1],[2237.4,14378.1,179.7,205.5,1],[2331,14524,188.9,203.4],
 [2373,14530.4,192.8,206.2,1],[2405.2,14535.3,195.4,212.5,1],[2528.1,14553.9,207.7,230.5,1],[2705.9,14580.9,228.1,253,1],[2868.5,14605.6,251.5,275.5,1],[3028.4,14629.8,273.9,298,1],
 [3269.3,14666.4,296.2,322,1],[3370.3,14681.7,305.6,330.4,1],[3469,14696.7,316.9,339.2,1],[3499.7,14701.3,321.9,340.4,1],[3549.7,14708.9,329.3,340.6]]
// y: piso de la calle; cable: cota del cable en el andén. Largo sobre el eje del cable.
export const estaciones=[
 {nombre:'20 DE JULIO',x:1412.8,z:13091.5,a:1.006,largo:32,ancho:19,y:67.6,cable:83.6,predios:[]},
 {nombre:'LA VICTORIA',x:2334,z:14524.5,a:.151,largo:44,ancho:25,y:189.4,cable:203.4,
  predios:[2221147785,2221147786,2221147789,2221147790,2221147788,2221147787,2221147806,2221147807,2221147808,2221147809,2221147810,2221147811,2221147798,2221147799,2221147797,2221147795]},
 {nombre:'ALTAMIRA',x:3541,z:14707.6,a:.151,largo:36,ancho:21,y:326,cable:340.6,predios:[2222319172,2222319173,2222319174,2222319175,2222319176,2222319177,2222319178,2222319179,2222319180,2222319181,2222319182,2222319183,2222319184]}]
// Lotes donde cae una pilona: quedan libres, con adoquín alrededor del pie.
const pies=new Set([2220459707,2220701558,2220701559,2220705429,2220705430,2221147863,2221573866,2221831704,2222081732,2222081759,2222319132])
const propios=new Set([...estaciones.flatMap(e=>e.predios),...pies])
export const sustituye=id=>propios.has(id)
export const huellasCentro=id=>propios.has(id)?[]:null
const marco=(x,z,a)=>{const c=cos(a),s=sin(a);return {a,p:(u,w)=>[x+c*u-s*w,z+s*u+c*w]}}
for(const e of estaciones){e.m=marco(e.x,e.z,e.a);e.celda=celdaDe(e.x,e.z)}
// Núcleos que llegan al piso; el resto de la planta baja queda abierto entre columnas.
const nucleos=e=>[[-e.largo*.34,0,e.largo*.2,e.ancho*.62],[e.largo*.33,0,e.largo*.22,e.ancho*.62]]
const columnas=e=>{const l=[];for(const s of [-1,1])for(let u=-e.largo/2+1.2;u<=e.largo/2-1;u+=(e.largo-2.4)/5)l.push([u,s*(e.ancho/2-1.1)]);return l}
// ---------- Reparto por celda ----------
const mezcla=(a,b,t)=>a+(b-a)*t,normales=new Map(linea.map((p,i)=>{const a=linea[max(0,i-1)],b=linea[min(linea.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz);return [p,[-dz/l,dx/l]]}))
function perfil(a,b,t,s){
 const l=hypot(b[0]-a[0],b[1]-a[1]),flecha=min(4,l*l*.000085),[ax,az]=normales.get(a),[bx,bz]=normales.get(b)
 return [mezcla(a[0]+ax*s,b[0]+bx*s,t),mezcla(a[3],b[3],t)-4*flecha*t*(1-t),mezcla(a[1]+az*s,b[1]+bz*s,t)]
}
const sectores=new Map(),guardar=(x,z,que,v)=>{const id=celdaDe(x,z);if(!sectores.has(id))sectores.set(id,{cables:[],cabinas:[],pilonas:[],estaciones:[]});sectores.get(id)[que].push(v)}
const SEP=3.2
{let recorrido=0
 for(let i=1;i<linea.length;i++){
  const a=linea[i-1],b=linea[i],l=hypot(b[0]-a[0],b[1]-a[1]),q=ceil(l/14)
  if(a[4])guardar(a[0],a[1],'pilonas',[a,b])
  for(let j=0;j<q;j++){const [x,,z]=perfil(a,b,(j+.5)/q,0);guardar(x,z,'cables',[a,b,j/q,(j+1)/q])}
  for(const lado of [-1,1]){const fase=lado>0?21:3;for(let c=ceil((recorrido+fase)/40)*40-fase;c<recorrido+l;c+=40){const t=(c-recorrido)/l;if(t*l<5||(1-t)*l<5)continue;const p=perfil(a,b,t,lado*SEP);if(estaciones.some(e=>hypot(p[0]-e.x,p[2]-e.z)<e.largo*.5))continue;guardar(p[0],p[2],'cabinas',[p,atan2(b[1]-a[1],b[0]-a[0])])}}
  recorrido+=l
 }
 for(const e of estaciones){guardar(e.x,e.z,'estaciones',e);for(const [u,w] of [...columnas(e),...nucleos(e)]){const id=celdaDe(...e.m.p(u,w));if(!sectores.has(id))sectores.set(id,{cables:[],cabinas:[],pilonas:[],estaciones:[]})}}
}
export const celdasCable=[...sectores.keys()].sort()
export async function prepararCelda(id){const [i,j]=id.split('_').map(Number);await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*150,j*256-115+b*150).catch(()=>{}))))}
export function murosInstitucionales(id,rect){
 const s=sectores.get(id);if(!s)return
 for(const [a] of s.pilonas)rect(a[0],a[1],2.2,2.2,0)
 const poner=(e,u,w,l,d)=>{const p=e.m.p(u,w);if(celdaDe(...p)===id)rect(...p,l,d,e.a)}
 for(const e of estaciones){for(const q of nucleos(e))poner(e,...q);for(const [u,w] of columnas(e))poner(e,u,w,.8,.8)}
}
export const plazoletas=[['14_58',[[3500,14665.5],[3532.5,14659],[3546,14659.5],[3561,14697.5],[3557.5,14721.5],[3521,14733.5],[3515,14712],[3507,14689]]],
 ['9_57',[[2298.5,14527.5],[2368,14516.5],[2370.5,14546],[2345,14560.5],[2319,14563.5],[2318.5,14545],[2301,14547]]],['9_57',[[2280.5,14509],[2308.5,14504],[2308.5,14474.5],[2343,14469.5],[2355,14487.5],[2358,14508],[2282,14518.5]]]]
const copas=[[3511,14672,8,3],[3522,14669,7,0],[3533,14667,9,3],[3545,14668,7,1],[3553,14682,8,3],[2316,14480,8,3],[2327,14478,7,0],[2338,14476,9,1],[2288,14512,7,3]]
const cercaPilona=(x,z)=>linea.some(p=>p[4]&&hypot(p[0]-x,p[1]-z)<4.5),enEstacion=(x,z,m=0)=>estaciones.some(e=>{const c=cos(e.a),s=sin(e.a),u=(x-e.x)*c+(z-e.z)*s,w=(z-e.z)*c-(x-e.x)*s;return abs(u)<e.largo/2+m&&abs(w)<e.ancho/2+m})
const ESPACIO=9 // plazoleta alrededor de cada estación
export function arboladoOnce(id,d){
 if(!sectores.has(id)||d.cableSanCristobal)return
 d.cableSanCristobal=true
 // Las casas que se compraron para la obra quedan como plazoleta de adoquín alrededor de la estación.
 for(const p of d[1])if(pies.has(p[0]))d[2].push([5,p[3].map(q=>[...q])])
 for(const [c,q] of plazoletas)if(c===id)d[2].push([5,q.map(p=>[...p])])
 for(const q of copas)if(celdaDe(q[0],q[1])===id)d[3].push([...q])
 d[3]=d[3].filter(([x,z])=>!cercaPilona(x,z)&&!enEstacion(x,z,3))
}
// ---------- Dibujo ----------
function taller(b,altura,T,n){
 const v=([x,y,z])=>[x,y-altura(x,z),z],cara=(c,pts,m='solid')=>b.face(m,pts.map(v),c),tubo=(c,p,q,r,r2=r,N=5)=>b.rod('solid',c,v(p),v(q),r,r2,N)
 const local=m=>{
  const P=(u,y,w)=>{const [x,z]=m.p(u,w);return [x,y,z]}
  const caja=(c,u,y,w,l,h,d,mat)=>{const X=l/2,Z=d/2,Y=y+h,[A,B,C,D,E,F,G,H]=[[u-X,y,w+Z],[u+X,y,w+Z],[u+X,Y,w+Z],[u-X,Y,w+Z],[u-X,y,w-Z],[u+X,y,w-Z],[u+X,Y,w-Z],[u-X,Y,w-Z]].map(q=>P(...q));for(const f of [[A,B,C,D],[F,E,H,G],[B,F,G,C],[E,A,D,H],[D,C,G,H],[E,F,B,A]])cara(c,f,mat)}
  const tramo=(c,p,q,r,r2=r,N=5)=>tubo(c,P(...p),P(...q),r,r2,N)
  return {P,caja,tramo,cara:(c,l,mat)=>cara(c,l.map(q=>P(...q)),mat)}
 }
 return {b,n,altura,T,cara,tubo,local}
}
/** «20» en vector, centrado en x=0 y apoyado en y=0: la letra común no trae números. */
export function veinte(color,{w,h,g}){
 const e=w+g*.9,dos=[...arco(w/2,h-w/2-g/2,w/2-g/2,w/2-g/2,165,-38,8),[g/2,g/2],[w-g*.2,g/2]],cero=arco(w/2,h/2,w/2-g/2,h/2-g/2,0,337.5,15)
 return [...cinta(dos,g).map(p=>[color,p.map(([x,y])=>[x-e+g*.45,y])]),...cinta(cero,g,true).map(p=>[color,p.map(([x,y])=>[x+g*.45,y])])]
}
// Estación elevada: planta baja abierta entre columnas, andén de vidrio y cubierta de lámina en bóveda baja con filo rojo.
function* estacion(k,e){
 const {n}=k,q=k.local(e.m),L=e.largo,W=e.ancho,piso=e.cable-4.1,alero=e.cable+2.4,flecha=3,hondo=5
 for(const [u,w,l,d] of nucleos(e)){q.caja(concreto,u,e.y-hondo,w,l,piso-e.y+hondo-.4,d);if(n)for(const s of [-1,1])q.caja(vidrio,u,e.y+.4,w+s*(d/2+.03),l*.7,2.7,.08,'solid')}
 yield
 for(const [u,w] of columnas(e)){q.caja(gris,u,e.y-hondo,w,.7,piso-e.y+hondo-.4,.7);if(n<1)break}
 yield
 q.caja('#cfccc3',0,piso-.5,0,L+.6,.55,W+.6)
 if(piso-e.y>7&&n){q.caja('#cfccc3',0,e.y+(piso-e.y)*.5,0,L*.86,.35,W*.8);for(const s of [-1,1])q.caja(vidrio,0,e.y+(piso-e.y)*.5+.35,s*W*.39,L*.8,(piso-e.y)*.5-1,.1,n?'glass':'solid')}
 yield
 // Vidrio de los costados del andén, con su perfilería.
 for(const s of [-1,1]){
  const w=s*(W/2-.5),h=alero-piso-.9;q.caja(vidrio,0,piso+.05,w,L-1,h,.12,n?'glass':'solid')
  if(n===2)for(let u=-L/2+.6;u<=L/2-.5;u+=(L-1.2)/round(L/2.6))q.caja('#d5d7d3',u,piso+.05,w+s*.1,.09,h,.12)
  q.caja(rojo,0,alero-.9,s*(W/2+.55),L+7,.9,.35);yield
 }
 // Bóveda: seis u ocho gajos, por encima en lámina y por debajo en rojo. Vuela cuatro metros a cada punta.
 const N=n===2?10:4,A=L/2+4,B=W/2+.7,f=i=>[-B+2*B*i/N,alero+flecha*sin(PI*i/N)]
 for(let i=0;i<N;i++){
  const [w0,h0]=f(i),[w1,h1]=f(i+1)
  for(const [u0,u1,c] of n===2?[[-A,-A/3,'#a6aaac'],[-A/3,A/3,'#b2b6b7'],[A/3,A,'#a6aaac']]:[[-A,A,'#acb0b1']])q.cara(c,[[u0,h1,w1],[u0,h0,w0],[u1,h0,w0],[u1,h1,w1]].reverse())
  if(n)q.cara('#8f2a27',[[-A,h1-.18,w1],[-A,h0-.18,w0],[A,h0-.18,w0],[A,h1-.18,w1]])
  if(n===2)for(const g of [-1,1])q.cara(rojo,g>0?[[A,h0-.7,w0],[A,h1-.7,w1],[A,h1+.06,w1],[A,h0+.06,w0]].reverse():[[-A,h0-.7,w0],[-A,h1-.7,w1],[-A,h1+.06,w1],[-A,h0+.06,w0]])
  if(i%3===2)yield
 }
 yield
 // Maquinaria roja entre las dos vías y las cabinas que esperan en el andén.
 q.caja(rojo,0,e.cable-.3,0,L-3,1.5,5.2)
 if(n){for(const s of [-1,1])for(let u=-L/2+4;u<L/2-2;u+=7.5)cabina(k,q.P(u,e.cable-.2,s*SEP),e.a,n===2?1:0);yield}
 // Escalera fija desde la plazoleta y el nombre a los dos costados.
 if(n===2)for(const s of [-1,1]){
  const letra={w:.42,h:.62,g:.12},pl=e.nombre==='20 DE JULIO'?[...mover(veinte('#f2f0ea',letra),-2.35,0),...mover(palabra('DE JULIO','#f2f0ea',letra),.75,0)]:palabra(e.nombre,'#f2f0ea',letra),P=(a,y,d)=>{const [x,z]=e.m.p(s*a,s*(W/2+.74+d));return [x,y-k.altura(x,z),z]};poner(k.b,mover(pl,0,0),P,0,alero-.76,1);yield
 }
}
function pilona(k,a,b){
 const [x,z,y,h]=a,q=k.local(marco(x,z,atan2(b[1]-z,b[0]-x))),{n}=k
 q.caja(concreto,0,y-1,0,2.2,1.5,2.2);q.tramo(acero,[0,y+.3,0],[0,h-.2,0],.78,.42,n===2?12:6);q.caja(acero,0,h-.75,0,1.1,.5,SEP*2+1.6)
 if(!n)return
 for(const s of [-1,1]){q.caja('#6d7376',0,h-.42,s*SEP,n===2?5.6:5,.26,.5);if(n===2){for(let u=-2.4;u<2.5;u+=.8)q.tramo(oscuro,[u,h-.14,s*SEP-.2],[u,h-.14,s*SEP+.2],.2,.2,8);q.caja('#c9b13a',0,h-1.35,s*(SEP+1),4.6,.05,.7);q.tramo('#c9b13a',[-2.3,h-.4,s*(SEP+1.35)],[2.3,h-.4,s*(SEP+1.35)],.03,.03,4)}}
 if(n===2){q.tramo(acero,[0,h-3.4,0],[0,h-.6,3.2],.12);q.tramo(acero,[0,h-3.4,0],[0,h-.6,-3.2],.12);for(let j=y+3;j<h-1;j+=.6)q.tramo('#d8d9d6',[-.24,j,.86-(j-y)/(h-y)*.36],[.24,j,.86-(j-y)/(h-y)*.36],.025,.025,3)}
}
const OCHO=[[-.8,-1.02],[.8,-1.02],[1.16,-.62],[1.16,.62],[.8,1.02],[-.8,1.02],[-1.16,.62],[-1.16,-.62]]
function cabina(k,[x,h,z],a,n){
 const q=k.local(marco(x,z,a)),aro=(j,y,r)=>[OCHO[j][0]*r,h+y,OCHO[j][1]*r]
 q.tramo(acero,[0,h,0],[0,h-1.5,0],.06,.06,4)
 for(let j=0;j<8;j++){const s=(j+1)%8;for(const [y0,r0,y1,r1,c] of [[-3.6,.8,-3.05,1,rojo],[-3.05,1,-1.95,1,vidrio],[-1.95,1,-1.55,.74,rojo]])q.cara(c,[aro(j,y0,r0),aro(s,y0,r0),aro(s,y1,r1),aro(j,y1,r1)].reverse());if(n)q.tramo('#d9dad6',aro(j,-3.05,1.012),aro(j,-1.95,1.012),.03,.03,3)}
 q.caja(rojo,0,h-1.6,0,1.5,.12,1.44);if(n)q.caja('#7a2320',0,h-3.62,0,1.3,.06,1.6)
}
export function* dibujar(b,t,n,d,altura,T){
 const s=sectores.get(t.id);if(!s)return
 const k=taller(b,altura,T,n)
 for(const [i,[a,q,t0,t1]] of s.cables.entries()){for(const w of [-SEP,SEP])k.tubo(oscuro,perfil(a,q,t0,w),perfil(a,q,t1,w),n?.045:.07,n?.045:.07,n===2?5:3);if(i%9===8)yield}
 yield
 for(const [a,q] of s.pilonas){pilona(k,a,q);yield}
 for(const [i,[p,a]] of s.cabinas.entries()){if(n||i%2===0)cabina(k,p,a,n===2?1:0);if(i%4===3)yield}
 yield
 for(const e of s.estaciones){
  // Plazoleta de adoquín alrededor, pegada al terreno.
  if(n){const u=e.largo/2+ESPACIO*.4,w=e.ancho/2+ESPACIO*.35,q=[];for(let i=0;i<8;i++)for(let j=0;j<5;j++){const f=(a,c)=>{const [x,z]=e.m.p(-u+2*u*a/8,-w+2*w*c/5);return [x,.2,z]};q.push([f(i,j),f(i,j+1),f(i+1,j+1),f(i+1,j)])}
   for(const c of q){b.face('paving',c,'#c98f78',c.flatMap(([x,,z])=>[(x%32)/2,(z%32)/2]))}yield}
  yield* estacion(k,e)
 }
}
