// Humedales de la Calle 80: el lago de Juan Amarillo, que en el mapa era un hueco de 28 hectáreas, el juncal y los espejos de
// Tibabuyes, y Santa María del Lago. Cada uno lleva lecho, espejo, islas de junco, plantas flotantes, orilla de barro y matas; la
// alameda y la plaza de ladrillo del costado de Suba, el río Juan Amarillo con su ancho, y los senderos de Santa María.
// Datos y fuentes en humedalesCalle80Datos.js. El relieve bajo el agua va parejo (source/portal80/relieve_humedales.mjs).
import {entre} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {celdaDe} from './almacenesMarcas.js'
import {dentro} from './colegiosNorte.js'
import {cargarPagina} from './relieve.js'
import {lagos,parqueSM,alameda,plaza,senderoSM,ramalesSM,rio} from './humedalesCalle80Datos.js'
const {hypot,min,max,floor,ceil,round,sin,cos,PI,abs}=Math
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const onda=(x,z)=>.5+.27*sin(x*.071+1.9*sin(z*.033))+.23*sin(z*.093-1.3*sin(x*.041))
const largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),medio=([a,b])=>entre(a,b,.5)
const aSeg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const aLinea=(x,z,l,c)=>{let m=1e9;for(let i=c?0:1;i<l.length;i++)m=min(m,aSeg(x,z,l[i?i-1:l.length-1],l[i]));return m}
const partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const cajaDe=p=>{const X=p.map(q=>q[0]),Z=p.map(q=>q[1]);return [min(...X),max(...X),min(...Z),max(...Z)]}
const enCaja=([a,b,c,d],x,z,m=0)=>x>=a-m&&x<=b+m&&z>=c-m&&z<=d+m
// Trozo de un polígono que cae en la celda.
export function enCelda(p,id){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p
 for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[entre(a,b,v/(v-w))]:[])]})
 return q.length>2?q:null
}
// Celdas de Suba occidental que el espejo comparte: van aquí para que el agua no se corte en el borde.
const L=lagos.map(l=>({...l,caja:cajaDe(l.contorno),ronda:l.id==='tibabuyes'?42:16,dulces:[...(l.base==='agua'?[l.contorno]:l.espejos)]}))
const celdasDe=(p,m=0)=>{const [a,b,c,d]=cajaDe(p),r=[];for(let i=floor((a-m+128)/256);i<=floor((b+m+128)/256);i++)for(let j=floor((c-m+243)/256);j<=floor((d+m+243)/256);j++)if(enCelda(p,i+'_'+j)||m&&p.some(q=>{const [x,z]=q;return x>i*256-128-m&&x<i*256+128+m&&z>j*256-243-m&&z<j*256+13+m}))r.push(i+'_'+j);return r}
const porCelda=l=>{const m=new Map();for(const q of l){const id=celdaDe(medio(q));if(!m.has(id))m.set(id,[]);m.get(id).push(q)}return m}
const cerrar=p=>[...p,p[0]],paseos=porCelda(partir(alameda,6)),enSM=[...partir(senderoSM,5).map(q=>[...q,1]),...ramalesSM.flatMap(l=>partir(l,5).map(q=>[...q,0]))],sendas=porCelda(enSM)
// Río: filas a lo ancho, con la normal repartida; empalma con la cinta angosta de las celdas vecinas.
const filas=[];{const N=rio.map((_,i)=>{const a=rio[max(0,i-1)],b=rio[min(rio.length-1,i+1)],l=largo(a,b);return [-(b[1]-a[1])/l,(b[0]-a[0])/l]});let s=0
 for(let i=0;i<rio.length;i++){const a=rio[i],b=rio[i+1],l=b?largo(a,b):1,m=b?ceil(l/7):1;for(let j=0;j<m;j++)filas.push({p:b?entre(a,b,j/m):a,n:b?entre(N[i],N[i+1],j/m):N[i],s:s+l*j/m});s+=b?l:0}
 for(const f of filas){f.w=3.32+(6.3-3.32)*min(1,f.s/40,(s-f.s)/40);const l=hypot(...f.n)||1;f.n=[f.n[0]/l,f.n[1]/l]}}
const tramosRio=new Map();for(let i=1;i<filas.length;i++){const id=celdaDe(entre(filas[i-1].p,filas[i].p,.5));if(!tramosRio.has(id))tramosRio.set(id,[]);tramosRio.get(id).push([filas[i-1],filas[i]])}
const aRio=(x,z)=>{let m=1e9;for(let i=1;i<filas.length;i++){const a=filas[i-1];if(abs(a.p[0]-x)<30&&abs(a.p[1]-z)<30)m=min(m,aSeg(x,z,a.p,filas[i].p)-a.w)}return m}
export const celdasHumedales=[...new Set([...L.flatMap(l=>celdasDe(l.contorno)),...paseos.keys(),...sendas.keys(),...tramosRio.keys(),...celdasDe(plaza),...celdasDe(parqueSM)])].sort()
const mias=new Set(celdasHumedales),cajaSM=cajaDe(parqueSM),cajaPlaza=cajaDe(plaza)
/** 2 si el punto cae en agua abierta, 1 en juncal o isla, 0 en seco. */
export function mojado(x,z){
 for(const l of L)if(enCaja(l.caja,x,z)&&dentro(l.contorno,x,z))return l.islas.some(p=>dentro(p,x,z))?1:l.dulces.some(p=>dentro(p,x,z))?2:1
 return 0
}
const enPlaza=(x,z)=>enCaja(cajaPlaza,x,z)&&dentro(plaza,x,z)
export const sustituye=()=>false
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.humedales80)return
 d.humedales80=true
 for(const z of d[2]){
  const [x,y]=z[1][0]??[1e9,0],c=z[1].reduce(([u,v],q)=>[u+q[0]/z[1].length,v+q[1]/z[1].length],[0,0])
  if(z[0]===3&&(mojado(...c)||z[1].some(q=>mojado(...q))))z[2]='humedal'
  else if(z[0]===10&&z[1].some(q=>aRio(...q)<2)&&z[1].every(q=>q[0]>-7800))z[2]='canal'
  // Los senderos que aquí van con su ladrillo quedan sólo en el minimapa.
  else if((z[0]===6||z[0]===8)&&z[1].every(([u,v])=>aLinea(u,v,alameda)<4||enPlaza(u,v)||enCaja(cajaPlaza,u,v,12)&&aLinea(u,v,plaza,1)<7||enCaja(cajaSM,u,v)&&enSM.some(q=>aSeg(u,v,q[0],q[1])<2)))z[2]='mapa'
 }
 const paso=[...paseos.get(id)??[]],sm=sendas.get(id)??[]
 d[3]=d[3].filter(([x,z])=>!mojado(x,z)&&aRio(x,z)>2.4&&!enPlaza(x,z)&&paso.every(q=>aSeg(x,z,q[0],q[1])>4)&&sm.every(q=>aSeg(x,z,q[0],q[1])>2.6))
 // Bosque de Santa María: el parque es monte cerrado alrededor del agua. Y unos pocos árboles en las islas del lago.
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243
 const sembrar=(x,z,t)=>{if(d[3].every(p=>hypot(p[0]-x,p[1]-z)>5.2))d[3].push([x,z,t,floor(5*azar(x,z,1))])}
 for(let x0=X+4;x0<X+256;x0+=8.5)for(let z0=Z+4;z0<Z+256;z0+=8.5){
  const x=x0+5*(azar(x0,z0)-.5),z=z0+5*(azar(x0,z0,1)-.5)
  if(enCaja(cajaSM,x,z)&&dentro(parqueSM,x,z)&&!mojado(x,z)&&aLinea(x,z,parqueSM,1)>3&&aLinea(x,z,L[2].contorno,1)>3.5&&enSM.every(q=>aSeg(x,z,q[0],q[1])>3)&&azar(x,z,3)<.62)sembrar(x,z,6+floor(6*azar(x,z,2)))
  else if(enCaja(L[0].caja,x,z)&&L[0].islas.some(p=>dentro(p,x,z)&&aLinea(x,z,p,1)>4)&&azar(x,z,4)<.4)sembrar(x,z,4+floor(3*azar(x,z,2)))
 }
}
// Pasto y no concreto en el juncal, en las orillas, en el parque y en la ronda del río.
export function pradoBase(id){
 if(!mias.has(id))return
 const [i,j]=id.split('_').map(Number),X=i*256,Z=j*256-115,cerca=L.filter(l=>enCaja(l.caja,X,Z,190)),rios=filas.filter(f=>hypot(f.p[0]-X,f.p[1]-Z)<215),sm=enCaja(cajaSM,X,Z,130)
 return (x,z)=>cerca.some(l=>enCaja(l.caja,x,z,l.ronda)&&(dentro(l.contorno,x,z)||aLinea(x,z,l.contorno,1)<l.ronda))||rios.some(f=>(f.p[0]-x)**2+(f.p[1]-z)**2<484)||sm&&dentro(parqueSM,x,z)
}
// El material de las hojas nace con el primer árbol: si no está, se pide con un arbusto que no va a ningún lado.
let arbustoOnce;const nadie={face(){},rod(){},box(){}}
export async function prepararCelda(id){
 arbustoOnce??=(await import('./arborizacion.js').catch(()=>null))?.arbustoOnce
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
// ---------- Piezas ----------
const mezcla=(a,b,t)=>[16,8,0].reduce((s,k)=>s|round((a>>k&255)+((b>>k&255)-(a>>k&255))*t)<<k,0)
const PRADO=0x99d49d,JUNCAL=0x7fa65a,OLIVA=0x8c9a5c,BARRO=0x6a6348,MATA=0x5f7d48,FLOTA=[0x4f7a35,0x5f8a3c,0x416b33]
// Tiende un polígono en triángulos de hasta «paso» metros sobre el suelo o, dentro de un humedal, a una sola cota. tono: color o función del punto.
export function* tender(k,q,paso,h,m,tono,rep=6.3){
 const cola=k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i])),x0=64*rep*round(q[0][0]/64/rep),z0=64*rep*round(q[0][1]/64/rep);let n=0
 while(cola.length){
  const t=cola.pop(),l=t.map((a,i)=>largo(a,t[(i+1)%3])),j=l.indexOf(max(...l))
  if(l[j]>paso){const a=t[j],b=t[(j+1)%3],d=t[(j+2)%3],o=entre(a,b,.5);cola.push([a,o,d],[o,b,d]);continue}
  const giro=(t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0]);if(abs(giro)<1e-4)continue
  if(giro>0)t.reverse()
  k.b.face(m,t.map(p=>[p[0],k.fondo===undefined?h+k.s.cota(p):h+k.fondo-k.altura(...p),p[1]]),typeof tono==='function'?t.map(p=>tono(...p)):tono,t.flatMap(([x,z])=>[(x-x0)/rep,(z-z0)/rep]));if(++n%90===0)yield
 }
}
const TIRAS=[518,645].map(x=>{const a=x/1024,d=(x+119)/1024,e=1-986/1024,f=1-1018/1024;return [a,f,d,f,d,e,a,e]}),ARRIBA=[0,1,0],NORMALES=[ARRIBA,ARRIBA,ARRIBA,ARRIBA]
const PUNTAS=[0x9db06a,0x8a9a58,0xb3a874,0x7f9450,0xbda980],PIES=[0x4d5434,0x434f2f,0x5a5238,0x3f4a2b,0x625a3c]
/** Macolla de junco: un paño con matas del atlas de hojas; donde no está, triángulos sueltos. */
function macolla(k,x,z,a,ancho,alto){
 const c=floor(azar(x,z,3)*5),u=cos(a)*ancho/2,v=sin(a)*ancho/2,A=[x-u,z-v],B=[x+u,z+v],y=.12
 if(k.hojas)k.b.face('follaje',[[A[0],y,A[1]],[B[0],y,B[1]],[B[0],y+alto*(.8+.2*azar(x,z,5)),B[1]],[A[0],y+alto*(.8+.2*azar(x,z,6)),A[1]]],[PIES[c],PIES[c],PUNTAS[c],PUNTAS[(c+1)%5]],TIRAS[azar(x,z,8)<.72?0:1],NORMALES)
 else for(let r=0;r<4;r++){const w=azar(x,z,2)*6.3+r*1.7,l=alto*.2,g=.05;k.b.face('solid',[[x-sin(w)*g,y,z+cos(w)*g],[x+sin(w)*g,y,z-cos(w)*g],[x+cos(w)*l,y+alto*(.7+.3*azar(x,z,9+r)),z+sin(w)*l]],PUNTAS[c])}
}
// Alturas por nivel: de lejos la malla del suelo es más gruesa y las capas van más separadas.
const ALTO=[{lecho:.42,agua:.5,isla:.62,flota:.6,piso:.3},{lecho:.27,agua:.33,isla:.4,flota:.38,piso:.24},{lecho:.185,agua:.215,isla:.25,flota:.235,piso:.2}]
const tonoJuncal=(x,z)=>mezcla(JUNCAL,OLIVA,min(1,max(0,onda(x*1.4,z*1.4)*.95-.18)))
function* espejo(k,q,paso){
 const h=ALTO[k.n];yield* tender(k,q,paso,h.lecho,'solid',0x1f2b25)
 if(k.agua)yield* tender(k,q,paso,h.agua,'estanque',0xffffff,1)
}
function* orilla(k,id,p,seco){
 // Barro que sube al prado, con su franja de junco. «seco» es el lado de afuera: +1 hacia afuera del polígono, -1 hacia adentro.
 const giro=(p.reduce((t,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return t+x*v-z*u},0)>0?1:-1)*seco,cerca=k.n===2;let c=0
 for(const [a,b] of partir(cerrar(p),cerca?6:26)){
  if(celdaDe(entre(a,b,.5))!==id)continue
  const l=largo(a,b)||1,n=[(b[1]-a[1])/l*giro,-(b[0]-a[0])/l*giro],m=entre(a,b,.5),duro=enPlaza(m[0]+n[0]*2,m[1]+n[1]*2)||enPlaza(m[0]-n[0]*2,m[1]-n[1]*2),calle=aLinea(m[0],m[1],alameda)<5.4
  if(cerca)for(const [o,y,O,Y,e,f] of duro?[[-.1,.12,.25,.34,0x9b8f80,0x9b8f80]]:calle?[[-.6,.2,.9,.34,BARRO,MATA],[.9,.34,2,.16,MATA,PRADO]]:[[-.8,.2,1,.42,BARRO,MATA],[1,.42,3.4,.15,MATA,PRADO]]){
   const P=(e,o,y)=>{const r=[e[0]+n[0]*o,e[1]+n[1]*o];return [r[0],y+k.s.cota(r),r[1]]},q=[P(a,o,y),P(a,O,Y),P(b,O,Y),P(b,o,y)],t=[e,f,f,e]
   if(giro>0)q.reverse(),t.reverse();k.b.face('grass',q,t,q.flatMap(r=>[r[0]/6.3,r[2]/6.3]))
  }
  if(duro)continue
  for(let s=azar(...a)*.9;s<l;s+=cerca?.95:7)for(const d0 of cerca?[-1,.3,1.6]:[0]){
   const x=a[0]+(b[0]-a[0])*s/l,z=a[1]+(b[1]-a[1])*s/l;if(onda(x*2.3,z*2.3)<(calle?.55:.34)||cerca&&azar(x,z,d0+4)<.3)continue
   const d=d0+1.5*azar(x,z,d0),g=cerca?1.2*(azar(x,z,d0+7)-.5):0,ux=(b[0]-a[0])/l*g,uz=(b[1]-a[1])/l*g;macolla(k,x+n[0]*d+ux,z+n[1]*d+uz,azar(x,z,d0+9)*PI,cerca?1.3+1.3*azar(x,z,d0+3):6.5,((calle?.6:.9)+1.2*azar(x,z,d0+6))*(d0>1?.7:1))
  }
  if(++c%14===0)yield
 }
}
function* juncos(k,id,p,umbral,alto){
 const cerca=k.n===2,paso=cerca?2.9:10,[a,b,c,d]=cajaDe(p),[i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let n=0
 for(let x0=floor(max(a,X)/paso)*paso;x0<min(b,X+256);x0+=paso)for(let z0=floor(max(c,Z)/paso)*paso;z0<min(d,Z+256);z0+=paso){
  if(onda(x0*1.35,z0*1.35)<umbral)continue
  const x=x0+(azar(x0,z0)-.5)*paso,z=z0+(azar(x0,z0,1)-.5)*paso;if(celdaDe([x,z])!==id||!dentro(p,x,z)||mojado(x,z)===2)continue
  macolla(k,x,z,azar(x,z,2)*PI,(cerca?2:8)*(.8+.5*azar(x,z,4)),alto*(.7+.7*azar(x,z,7)));if(++n%120===0)yield
 }
}
// Garza blanca parada en el agua baja.
function garza(k,x,z){const a=azar(x,z,3)*6.3,u=cos(a),v=sin(a),y=ALTO[2].agua,c='#eceae2';k.b.rod('solid',0x4a4a44,[x,y-.1,z],[x,y+.5,z],.02,.02,3);k.b.rod('solid',0xeceae2,[x-u*.24,y+.5,z-v*.24],[x+u*.16,y+.62,z+v*.16],.05,.1,5);k.b.rod('solid',0xeceae2,[x+u*.14,y+.6,z+v*.14],[x+u*.24,y+.98,z+v*.24],.045,.025,4);k.b.rod('solid',0xd9a43a,[x+u*.23,y+.97,z+v*.23],[x+u*.42,y+.93,z+v*.42],.022,.006,3)}
function* lago(k,l,id){
 const n=k.n,q=enCelda(l.contorno,id);if(!q)return
 const h=ALTO[n],paso=[60,30,18][n]
 if(l.base==='agua')yield* espejo(k,q,paso)
 else yield* tender(k,q,[52,26,17][n],h.piso,'grass',tonoJuncal)
 for(const p of l.espejos){const e=enCelda(p,id);if(e)yield* espejo(k,e,paso)}
 for(const p of l.islas){const e=enCelda(p,id);if(e)yield* tender(k,e,[40,20,12][n],h.isla,'grass',(x,z)=>mezcla(tonoJuncal(x,z),0x8f8456,.3*azar(round(x/9),round(z/9))))}
 for(const p of l.flotantes){const e=enCelda(p,id);if(e)yield* tender(k,e,[40,16,8][n],h.flota,'solid',(x,z)=>mezcla(FLOTA[floor(azar(round(x/7),round(z/7))*3)],0x6d9a45,onda(x*2,z*2)*.6))}
 if(!n)return
 // Manchas sueltas de buchón sobre el espejo.
 if(l.base==='agua'){const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let c=0
  for(let r=0;r<(l.id==='oriente'?70:14);r++){const x=X+256*azar(X,Z,r),z=Z+256*azar(Z,X,r+.5),R=1.2+3.6*azar(x,z)**2;if(mojado(x,z)!==2||aLinea(x,z,l.contorno,1)<R+1||l.flotantes.some(p=>dentro(p,x,z)))continue
   const N=7,P=g=>{const a=g*2*PI/N,s=R*(.75+.4*azar(x+g%N,z,2));return [x+s*cos(a),h.flota+.004,z+s*sin(a)]};for(let g=0;g<N;g++)k.b.face('solid',[[x,h.flota+.004,z],P(g+1),P(g)],FLOTA[(r+g)%3]);if(n===2&&c++<4)garza(k,x,z)}
  yield}
 yield* orilla(k,id,l.contorno,1)
 if(l.base!=='agua'){for(const p of l.espejos)yield* orilla(k,id,p,1);yield* juncos(k,id,l.contorno,.44,1.3)}
 for(const p of l.islas){yield* orilla(k,id,p,-1);yield* juncos(k,id,p,.22,1.5)}
}
function* cauce(k,id,mats){
 let c=0
 for(const [A,B] of tramosRio.get(id)??[]){
  const P=(f,o,y)=>{const q=[f.p[0]+f.n[0]*o,f.p[1]+f.n[1]*o];return [q[0],y+(k.n===2?k.s.cota(q):0),q[1]]},h=k.n===2?0:.14
  for(const [u,v] of k.n===2?[[-1,0],[0,1]]:[[-1,1]]){
   k.b.face('solid',[P(A,A.w*v,.17+h),P(B,B.w*v,.17+h),P(B,B.w*u,.17+h),P(A,A.w*u,.17+h)],0x333f38)
   if(mats?.corriente)k.b.face('corriente',[P(A,A.w*v,.19+h),P(B,B.w*v,.19+h),P(B,B.w*u,.19+h),P(A,A.w*u,.19+h)],0xffffff,[A.s,v,B.s,v,B.s,u,A.s,u])
  }
  if(!k.n)continue
  for(const g of [-1,1]){
   for(const [o,y,O,Y,e,f] of [[-.5,.19,1.1,.6,BARRO,MATA],[1.1,.6,3.2,.16,MATA,PRADO]]){const q=[P(A,g*(A.w+o),y),P(A,g*(A.w+O),Y),P(B,g*(B.w+O),Y),P(B,g*(B.w+o),y)],t=[e,f,f,e];if(g<0)q.reverse(),t.reverse();k.b.face('grass',q,t,q.flatMap(p=>[p[0]/6.3,p[2]/6.3]))}
   for(let r=0;r<(k.n===2?4:1);r++){const p=entre(A.p,B.p,(r+azar(A.s,g,r))/4),o=g*(A.w+.3+2.4*azar(A.s,r,g)),x=p[0]+A.n[0]*o,z=p[1]+A.n[1]*o;if(azar(x,z,11)<.3)continue
    if(k.n===2&&arbustoOnce&&k.hojas&&r===1){arbustoOnce(k.b,x,z,1+1.3*azar(x,z,7),.3);continue}
    macolla(k,x,z,azar(x,z,2)*PI,k.n===2?1.8:6.5,1+.9*azar(x,z,7))}
  }
  if(++c%6===0)yield
 }
}
function* franja(k,a,c,w,h,color,m='paving'){const l=largo(a,c)||1,u=(a[1]-c[1])*w/l/2,v=(c[0]-a[0])*w/l/2;yield* tender(k,[[a[0]+u,a[1]+v],[c[0]+u,c[1]+v],[c[0]-u,c[1]-v],[a[0]-u,a[1]-v]],k.n===2?7.8:30,h,m,color,2)}
const nudo=(k,p,r,h,c)=>tender(k,Array.from({length:8},(_,g)=>[p[0]+r*cos(g*PI/4),p[1]+r*sin(g*PI/4)]),8,h,'paving',c,2)
const LADRILLO='#c98f78',ADOQUIN='#b3b1ab',MADERA='#6b5138'
function banca(k,p,f){const u=cos(f),v=sin(f);for(const s of [-.6,.6])k.s.box([p[0]+u*s,p[1]+v*s],k.altura(...p)+.2,.09,.42,.42,'#8d8a83',f);k.s.box(p,k.altura(...p)+.6,1.7,.07,.46,'#7a5a3e',f)}
function* caminos(k,id){
 let i=0
 for(const [a,c] of paseos.get(id)??[]){
  yield* franja(k,a,c,aLinea(...entre(a,c,.5),plaza,1)<16?12:5.2,ALTO[k.n].piso+.02+i%2*.003,LADRILLO)
  if(k.n===2){yield* nudo(k,a,2.6,.216,LADRILLO);const l=largo(a,c),u=(c[0]-a[0])/l,v=(c[1]-a[1])/l;k.s.strip(a,[a[0]+u*.4,a[1]+v*.4],5,.232,'#d9d3c6','solid',true)
   if(i%5===2)banca(k,[a[0]-v*3.4*(mojado(a[0]-v*9,a[1]+u*9)?-1:1),a[1]+u*3.4*(mojado(a[0]-v*9,a[1]+u*9)?-1:1)],Math.atan2(v,u))}
  if(++i%6===0)yield
 }
 // Santa María: ladrillo del lado del bosque, adoquín gris del lado del agua, y postes de madera con cuerda.
 for(const [a,c,vuelta] of sendas.get(id)??[]){
  if(!vuelta){yield* franja(k,a,c,2,ALTO[k.n].piso+.012,'#a8927a');if(k.n===2)yield* nudo(k,a,1,.21,'#a8927a');continue}
  yield* franja(k,a,c,3.6,ALTO[k.n].piso+.02+i%2*.003,LADRILLO);i++
  if(k.n<2)continue
  yield* nudo(k,a,1.8,.215,LADRILLO)
  const l=largo(a,c)||1,u=(c[0]-a[0])/l,v=(c[1]-a[1])/l,m=entre(a,c,.5),g=aLinea(m[0]-v*4,m[1]+u*4,L[2].contorno,1)<aLinea(m[0]+v*4,m[1]-u*4,L[2].contorno,1)?1:-1,P=(p,o)=>[p[0]-v*o*g,p[1]+u*o*g]
  k.s.strip(P(a,.95),P(c,.95),1.7,.236,ADOQUIN,'paving',true)
  if(aLinea(...m,L[2].contorno,1)>14)continue
  const A=P(a,2.15),C=P(c,2.15),y=[A,C].map(q=>k.s.cota(q)),t=(q,h,e)=>[q[0],h+y[e],q[1]],M=entre(A,C,.5)
  k.b.rod('solid',0x6b5138,t(A,0,0),t(A,1.05,0),.07,.06,6);k.b.rod('solid',0x6b5138,[M[0],k.s.cota(M),M[1]],[M[0],k.s.cota(M)+1.05,M[1]],.07,.06,6);for(const h of [.5,.92])k.b.rod('solid',0x9a8660,t(A,h,0),t(C,h,1),.018,.018,3)
  if(i%9===4)banca(k,P(a,-2.4),Math.atan2(v,u))
 }
 const q=enCelda(plaza,id);if(!q)return
 yield* tender(k,q,k.n===2?7.8:30,ALTO[k.n].agua+.05,'paving','#c4785f',2)
 if(k.n<2)return
 // Franjas claras de la plaza, en el sentido del agua, y bancas.
 const [x0,x1,z0,z1]=cajaPlaza;for(let x=ceil(x0/6)*6;x<x1;x+=6){let a=null;for(let z=z0;z<=z1;z+=1){const e=[x+(z-z0)*.34,z],si=enPlaza(...e)&&celdaDe(e)===id;if(si&&!a)a=e;if((!si||z+1>z1)&&a){if(largo(a,e)>3)k.s.strip(a,e,.16,.282,'#d3b8a4','solid',true);a=null}}yield}
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 if(n&&mats&&!mats.follaje)arbustoOnce?.(nadie,0,0,1)
 const s=tools(b,altura,T,n),k={b,s,T,n,altura,hojas:!!mats?.follaje,agua:!!mats?.estanque}
 for(const l of L)if(enCaja(l.caja,(+id.split('_')[0])*256,(+id.split('_')[1])*256-115,130)){k.fondo=l.fondo;yield* lago(k,l,id);k.fondo=undefined}
 yield* cauce(k,id,mats);yield* caminos(k,id)
}
