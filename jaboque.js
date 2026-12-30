// Humedal Jaboque: la laguna con su isla, los espejos del centro, el caño que rodea los barrios y el brazo de Villas del Dorado. Cada
// espejo lleva lecho, agua, orilla de barro y junco; entre uno y otro va el juncal, con manchas rojizas de barbasco, y en la ronda, la
// fila de árboles. Lleva también el lago de La Florida, al otro lado del río, que el mapa traía como una sola lámina con árboles adentro.
// Método de humedalesCalle80.js. Datos en jaboqueDatos.js; el relieve lo empareja source/engativa/relieve_jaboque.mjs.
import {entre} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {celdaDe} from './almacenesMarcas.js'
import {dentro} from './colegiosNorte.js'
import {cargarPagina} from './relieve.js'
import {humedal} from './jaboqueDatos.js'
const {hypot,min,max,floor,ceil,round,sin,cos,PI,abs}=Math
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const onda=(x,z)=>.5+.27*sin(x*.071+1.9*sin(z*.033))+.23*sin(z*.093-1.3*sin(x*.041))
const largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),medio=([a,b])=>entre(a,b,.5)
const aSeg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const aBorde=(x,z,l)=>{let m=1e9;for(let i=0;i<l.length;i++)m=min(m,aSeg(x,z,l[i?i-1:l.length-1],l[i]));return m}
const partir=(l,paso)=>l.flatMap((a,i)=>{const q=l[(i+1)%l.length],n=max(1,ceil(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const cajaDe=p=>{const X=p.map(q=>q[0]),Z=p.map(q=>q[1]);return [min(...X),max(...X),min(...Z),max(...Z)]}
const enCaja=([a,b,c,d],x,z,m=0)=>x>=a-m&&x<=b+m&&z>=c-m&&z<=d+m
// Trozo de un polígono que cae en la celda.
function enCelda(p,id){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p
 for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[entre(a,b,v/(v-w))]:[])]})
 return q.length>2?q:null
}
const L=humedal.map(h=>({...h,caja:cajaDe(h.contorno),espejos:h.espejos.map(e=>({...e,caja:cajaDe(e.p)})),islas:h.islas.map(p=>({p,caja:cajaDe(p)}))}))
const celdasDe=p=>{const [a,b,c,d]=cajaDe(p),r=[];for(let i=floor((a+128)/256);i<=floor((b+128)/256);i++)for(let j=floor((c+243)/256);j<=floor((d+243)/256);j++){const q=enCelda(p,i+'_'+j);if(q&&abs(q.reduce((s,[x,z],h)=>{const [u,v]=q[(h+1)%q.length];return s+x*v-u*z},0))>12)r.push(i+'_'+j)}return r}
export const celdasJaboque=[...new Set(L.flatMap(l=>celdasDe(l.contorno)))].sort()
const mias=new Set(celdasJaboque)
const enIsla=(l,x,z)=>l.islas.some(q=>enCaja(q.caja,x,z)&&dentro(q.p,x,z))
/** 2 si el punto cae en agua abierta, 1 en el juncal o en la isla, 0 en seco. */
export function mojado(x,z){
 for(const l of L)if(enCaja(l.caja,x,z)&&dentro(l.contorno,x,z))return enIsla(l,x,z)?1:l.espejos.some(e=>enCaja(e.caja,x,z)&&dentro(e.p,x,z))?2:1
 return 0
}
const alAgua=(l,x,z,m=30)=>{for(const e of l.espejos)if(enCaja(e.caja,x,z,m))m=min(m,aBorde(x,z,e.p));return m}
export const sustituye=()=>false
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.jaboque)return
 d.jaboque=true
 for(const z of d[2]){
  const c=z[1].reduce(([u,v],q)=>[u+q[0]/z[1].length,v+q[1]/z[1].length],[0,0])
  if(z[0]===3&&(mojado(...c)||z[1].some(q=>mojado(...q))))z[2]='humedal'
  // Los caños del mapa que aquí van con su ancho.
  else if((z[0]===9||z[0]===10)&&z[1].filter(q=>mojado(...q)).length*2>z[1].length)z[2]='canal'
 }
 // Donde casi toda la celda es humedal, el pasto de base va del verde del juncal: si asoma en una loma no se nota.
 {const [i,j]=id.split('_').map(Number);let m=0;for(let a=0;a<8;a++)for(let b=0;b<8;b++)if(mojado(i*256-112+a*32,j*256-227+b*32))m++;if(m>40)d[0].tonoPasto??=0x68966c}
 const cerca=L.filter(l=>celdasDe(l.contorno).includes(id))
 d[3]=d[3].filter(([x,z])=>mojado(x,z)!==2&&cerca.every(l=>alAgua(l,x,z,3)>2.4))
 // Fila de árboles en la ronda, por tramos, y unos pocos en la isla.
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,vias=d[0].flatMap(v=>v[3].slice(1).map((b,k)=>[v[3][k],b,v[0]/100])),sendas=d[2].filter(z=>z[0]>5&&z[0]<9).flatMap(z=>z[1].slice(1).map((b,k)=>[z[1][k],b]))
 for(const l of cerca)for(let x0=X+4;x0<X+256;x0+=8)for(let z0=Z+4;z0<Z+256;z0+=8){
  const x=x0+6*(azar(x0,z0)-.5),z=z0+6*(azar(x0,z0,1)-.5);if(mojado(x,z)!==1)continue
  const isla=enIsla(l,x,z),b=isla?9:aBorde(x,z,l.contorno)
  if(isla?azar(x,z,3)>.12:b<3.5||b>17||onda(x*.55,z*.55)<.47||azar(x,z,3)>.62)continue
  if(alAgua(l,x,z,5)<4.4||vias.some(q=>aSeg(x,z,q[0],q[1])<q[2]+3)||sendas.some(q=>aSeg(x,z,q[0],q[1])<2.6)||d[1].some(e=>e[3].some((q,k)=>aSeg(x,z,q,e[3][(k+1)%e[3].length])<4))||d[3].some(p=>hypot(p[0]-x,p[1]-z)<5))continue
  d[3].push([x,z,5+floor(6*azar(x,z,2)),floor(5*azar(x,z,1))])
 }
}
// Pasto y no concreto en el juncal y en su ronda.
export function pradoBase(id){
 if(!mias.has(id))return
 const [i,j]=id.split('_').map(Number),X=i*256,Z=j*256-115,cerca=L.filter(l=>enCaja(l.caja,X,Z,150))
 return (x,z)=>cerca.some(l=>enCaja(l.caja,x,z,5)&&(dentro(l.contorno,x,z)||aBorde(x,z,l.contorno)<5))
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
const PRADO=0x99d49d,JUNCAL=0x6f9a55,OLIVA=0x8c9a5c,ROJIZO=0x9a7a55,BARRO=0x6a6348,MATA=0x5f7d48,FLOTA=[0x4f7a35,0x5f8a3c,0x416b33]
// Tiende un polígono en triángulos de hasta «paso» metros: sobre el suelo o, si k.fondo está puesto, a esa sola cota.
function* tender(k,q,paso,h,m,tono,rep=6.3){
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
// Macolla de junco: un paño con matas del atlas de hojas; donde no está, triángulos sueltos.
function macolla(k,x,z,a,ancho,alto){
 const c=floor(azar(x,z,3)*5),u=cos(a)*ancho/2,v=sin(a)*ancho/2,A=[x-u,z-v],B=[x+u,z+v],y=.12
 if(k.hojas)k.b.face('follaje',[[A[0],y,A[1]],[B[0],y,B[1]],[B[0],y+alto*(.8+.2*azar(x,z,5)),B[1]],[A[0],y+alto*(.8+.2*azar(x,z,6)),A[1]]],[PIES[c],PIES[c],PUNTAS[c],PUNTAS[(c+1)%5]],TIRAS[azar(x,z,8)<.72?0:1],NORMALES)
 else for(let r=0;r<4;r++){const w=azar(x,z,2)*6.3+r*1.7,l=alto*.2,g=.05;k.b.face('solid',[[x-sin(w)*g,y,z+cos(w)*g],[x+sin(w)*g,y,z-cos(w)*g],[x+cos(w)*l,y+alto*(.7+.3*azar(x,z,9+r)),z+sin(w)*l]],PUNTAS[c])}
}
// Alturas por nivel: de lejos la malla del suelo es más gruesa y las capas van más separadas.
const ALTO=[{lecho:.42,agua:.5,isla:.62,flota:.6,piso:.3},{lecho:.27,agua:.33,isla:.4,flota:.38,piso:.24},{lecho:.19,agua:.22,isla:.255,flota:.24,piso:.18}]
// El juncal nace en el tono del pasto de base, igual que los prados de al lado (ciudad.js), y cambia hacia adentro: con un solo tono
// el lindero se leía como una regla.
const BASE=0x719177
const tonoJuncal=(x,z)=>{const o=onda(x*.6,z*.6),c=mezcla(JUNCAL,OLIVA,min(1,max(0,onda(x*1.4,z*1.4)*.95-.18)));return o>.78?mezcla(c,ROJIZO,min(1,(o-.78)*5)):c}
function* espejo(k,q,paso){
 const h=ALTO[k.n];yield* tender(k,q,paso,h.lecho,'solid',0x1f2b25)
 if(k.agua)yield* tender(k,q,paso,h.agua,'estanque',0xffffff,1)
}
// Barro que sube al juncal, con su franja de junco. «seco» es el lado de afuera: 1 hacia afuera del polígono, -1 hacia adentro.
function* orilla(k,id,p,seco){
 const giro=(p.reduce((t,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return t+x*v-z*u},0)>0?1:-1)*seco,cerca=k.n===2;let c=0
 for(const [a,b] of partir(p,cerca?6:26)){
  if(celdaDe(entre(a,b,.5))!==id)continue
  const l=largo(a,b)||1,n=[(b[1]-a[1])/l*giro,-(b[0]-a[0])/l*giro]
  if(cerca)for(const [o,y,O,Y,e,f] of [[-.8,.2,1,.42,BARRO,MATA],[1,.42,3.4,.15,MATA,PRADO]]){
   const P=(e,o,y)=>{const r=[e[0]+n[0]*o,e[1]+n[1]*o];return [r[0],y+k.s.cota(r),r[1]]},q=[P(a,o,y),P(a,O,Y),P(b,O,Y),P(b,o,y)],t=[e,f,f,e]
   if(giro>0)q.reverse(),t.reverse();k.b.face('grass',q,t,q.flatMap(r=>[r[0]/6.3,r[2]/6.3]))
  }
  for(let s=azar(...a)*.9;s<l;s+=cerca?.95:7)for(const d0 of cerca?[-1,.3,1.6]:[0]){
   const x=a[0]+(b[0]-a[0])*s/l,z=a[1]+(b[1]-a[1])*s/l;if(onda(x*2.3,z*2.3)<.34||cerca&&azar(x,z,d0+4)<.3)continue
   const d=d0+1.5*azar(x,z,d0),g=cerca?1.2*(azar(x,z,d0+7)-.5):0,ux=(b[0]-a[0])/l*g,uz=(b[1]-a[1])/l*g;macolla(k,x+n[0]*d+ux,z+n[1]*d+uz,azar(x,z,d0+9)*PI,cerca?1.3+1.3*azar(x,z,d0+3):6.5,(.9+1.2*azar(x,z,d0+6))*(d0>1?.7:1))
  }
  if(++c%14===0)yield
 }
}
function* juncos(k,id,p,umbral,alto){
 const cerca=k.n===2,paso=cerca?3.3:11,[a,b,c,d]=cajaDe(p),[i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let n=0
 for(let x0=floor(max(a,X)/paso)*paso;x0<min(b,X+256);x0+=paso)for(let z0=floor(max(c,Z)/paso)*paso;z0<min(d,Z+256);z0+=paso){
  if(onda(x0*1.35,z0*1.35)<umbral)continue
  const x=x0+(azar(x0,z0)-.5)*paso,z=z0+(azar(x0,z0,1)-.5)*paso;if(celdaDe([x,z])!==id||!dentro(p,x,z)||mojado(x,z)===2)continue
  macolla(k,x,z,azar(x,z,2)*PI,(cerca?2.2:8.5)*(.8+.5*azar(x,z,4)),alto*(.7+.7*azar(x,z,7)));if(++n%120===0)yield
 }
}
// Garza blanca, o tingua oscura de frente roja, parada en el agua baja.
function ave(k,x,z){
 const a=azar(x,z,3)*6.3,u=cos(a),v=sin(a),y=ALTO[2].agua+(k.fondo-k.altura(x,z))
 if(azar(x,z,5)<.45){k.b.rod('solid',0x23262b,[x-u*.16,y+.1,z-v*.16],[x+u*.12,y+.16,z+v*.12],.05,.1,5);k.b.rod('solid',0x23262b,[x+u*.1,y+.14,z+v*.1],[x+u*.17,y+.32,z+v*.17],.04,.04,4);k.b.rod('solid',0xb8352c,[x+u*.18,y+.33,z+v*.18],[x+u*.27,y+.3,z+v*.27],.025,.01,3);return}
 k.b.rod('solid',0x4a4a44,[x,y-.1,z],[x,y+.5,z],.02,.02,3);k.b.rod('solid',0xeceae2,[x-u*.24,y+.5,z-v*.24],[x+u*.16,y+.62,z+v*.16],.05,.1,5);k.b.rod('solid',0xeceae2,[x+u*.14,y+.6,z+v*.14],[x+u*.24,y+.98,z+v*.24],.045,.025,4);k.b.rod('solid',0xd9a43a,[x+u*.23,y+.97,z+v*.23],[x+u*.42,y+.93,z+v*.42],.022,.006,3)
}
function* lago(k,l,id){
 const n=k.n,h=ALTO[n],paso=[60,30,18][n]
 if(!enCelda(l.contorno,id))return
 for(const p of l.interior){const q=enCelda(p,id);if(q)yield* tender(k,q,[52,26,13][n],h.piso,'grass',(x,z)=>mezcla(BASE,tonoJuncal(x,z),min(1,aBorde(x,z,l.contorno)/(9+22*onda(x*1.7,z*1.7)))))}
 for(const e of l.espejos){const q=enCelda(e.p,id);if(!q)continue;k.fondo=e.f;yield* espejo(k,q,paso)
  // Manchas sueltas de buchón y aves en el agua baja.
  if(n){const [a,b,c,d]=cajaDe(q);let aves=0;for(let r=0;r<16;r++){const x=a+(b-a)*azar(a,c,r),z=c+(d-c)*azar(c,a,r+.5),R=1.1+3*azar(x,z)**2;if(mojado(x,z)!==2||aBorde(x,z,e.p)<R+.8)continue
   const N=7,P=g=>{const t=g*2*PI/N,s=R*(.75+.4*azar(x+g%N,z,2)),p=[x+s*cos(t),z+s*sin(t)];return [p[0],h.flota+.004+k.fondo-k.altura(...p),p[1]]},C=[x,h.flota+.004+k.fondo-k.altura(x,z),z];for(let g=0;g<N;g++)k.b.face('solid',[C,P(g+1),P(g)],FLOTA[(r+g)%3]);if(n===2&&aves++<3)ave(k,x+R+.5<b?x+R+.5:x,z)}}
  k.fondo=undefined;yield}
 for(const {p} of l.islas){const q=enCelda(p,id);if(q){k.fondo=l.espejos.find(e=>dentro(e.p,...p[0]))?.f;yield* tender(k,q,[40,20,12][n],h.isla,'grass',(x,z)=>mezcla(tonoJuncal(x,z),0x8f8456,.3*azar(round(x/9),round(z/9))));k.fondo=undefined}}
 for(const p of l.flotantes){const q=enCelda(p,id);if(q)yield* tender(k,q,[40,16,9][n],h.flota,'grass',(x,z)=>mezcla(0x7fae57,0x9cc06a,onda(x*2,z*2)))}
 if(!n)return
 for(const e of l.espejos)if(enCelda(e.p,id)||e.p.some(q=>celdaDe(q)===id))yield* orilla(k,id,e.p,1)
 yield* juncos(k,id,l.contorno,.42,1.3)
 for(const {p} of l.islas){if(!enCelda(p,id))continue;yield* orilla(k,id,p,-1);yield* juncos(k,id,p,.22,1.5)}
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 if(n&&mats&&!mats.follaje)arbustoOnce?.(nadie,0,0,1)
 const s=tools(b,altura,T,n),k={b,s,T,n,altura,hojas:!!mats?.follaje,agua:!!mats?.estanque}
 for(const l of L)if(enCaja(l.caja,(+id.split('_')[0])*256,(+id.split('_')[1])*256-115,130))yield* lago(k,l,id)
}
