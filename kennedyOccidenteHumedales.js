// Humedales El Burro, La Vaca y La Vaca Sur: espejos planos con orilla de barro, junco en las márgenes y en lo pando, árboles en el
// bosque de alrededor y la malla que los separa de la alameda y de las calles. Las orillas salen de
// source/kennedyOccidente/humedales.mjs. Las macollas siguen las del humedal Tibanica.
import {prepararCelda as prepararRejas} from './cerramientos.js'
import {espejos} from './kennedyOccidenteAgua.js'
const {hypot,min,max,floor,ceil,round,sin,cos,PI,atan2,abs}=Math
const entre=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],largo=(a,b)=>hypot(b[0]-a[0],b[1]-a[1])
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
const aLinea=(x,z,l,cierra)=>{let m=1e9;for(let i=cierra?0:1;i<l.length;i++){const [a,b]=l[(i+l.length-1)%l.length],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=min(m,hypot(x-a-u*t,z-b-v*t))}return m}
const cajas=espejos.map(({p})=>[min(...p.map(q=>q[0])),max(...p.map(q=>q[0])),min(...p.map(q=>q[1])),max(...p.map(q=>q[1]))])
// Espejo que toca un punto, con holgura.
const cerca=(x,z,m)=>espejos.filter((_,i)=>{const [a,b,c,d]=cajas[i];return x>a-m&&x<b+m&&z>c-m&&z<d+m})
export const enAgua=(x,z)=>cerca(x,z,0).some(e=>dentro(e.p,x,z))
export const aOrilla=(x,z)=>min(99,...cerca(x,z,60).map(e=>aLinea(x,z,e.p,true)))
// Alameda por el borde sur de El Burro, como viene en el mapa.
export const alameda=[[-8166,8461],[-8155,8468],[-8136,8474],[-8118,8475],[-8083,8461],[-8057,8451],[-8025,8442],[-7970,8436],[-7940,8441],[-7919,8449],[-7902,8461],[-7884,8479],[-7863,8509],[-7837,8536],[-7817,8549],[-7801,8553],[-7789,8552],[-7731,8545],[-7719,8548],[-7706,8560],[-7689,8585],[-7682,8602],[-7676,8631],[-7671,8641],[-7640,8667],[-7610,8717],[-7591,8748],[-7557,8789]]
const lado=(l,d)=>l.map((p,i)=>{const a=l[max(0,i-1)],b=l[min(l.length-1,i+1)],n=largo(a,b);return [p[0]-(b[1]-a[1])/n*d,p[1]+(b[0]-a[0])/n*d]})
const partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const medio=([a,b])=>entre(a,b,.5)
export const mallas=[...partir(lado(alameda,-5.2),5),...partir([[-8372,10338],[-8300,10362.4],[-8206,10394]],5),...partir(lado([[-8620,10866],[-8594,10878],[-8576,10885],[-8562,10890],[-8488,10925],[-8413,10970],[-8386,10985]],6.4),5)]
const celdasDe=p=>{const l=new Set();for(let i=0;i<p.length;i++)for(const t of [0,.5])l.add(celdaDe(entre(p[i],p[(i+1)%p.length],t)));return l}
export const celdas=[...new Set([...partir(alameda,60).map(q=>celdaDe(medio(q))),...espejos.flatMap(e=>[...celdasDe(e.p)]),...mallas.map(q=>celdaDe(medio(q))),'-31_41'])]
// Celdas con bosque de humedal donde se siembra.
const mias=new Set(celdas),porCelda=new Map();for(const q of mallas){const id=celdaDe(medio(q));if(!porCelda.has(id))porCelda.set(id,[]);porCelda.get(id).push(q)}
const recorte=(p,id)=>{
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p
 for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[entre(a,b,v/(v-w))]:[])]})
 return q.length>2?q:null
}
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const onda=(x,z)=>.5+.27*sin(x*.071+1.9*sin(z*.033))+.23*sin(z*.093-1.3*sin(x*.041))
export function arbolado(id,d){
 if(!mias.has(id)||d.humedales)return
 d.humedales=true
 // El agua del mapa que cae en estos humedales se cambia por el espejo; sirve al mapa y al choque, y la dibuja este módulo.
 // El bosque del mapa trae el hueco de esa agua: se rellena de lo mismo para que no asome el concreto.
 for(const q of d[2])if(q[0]===3&&(id==='-31_41'||q[1].some(([x,z])=>aOrilla(x,z)<45||enAgua(x,z))))q[0]=2
 // Entre la alameda y el bosque el mapa no traía nada y quedaba concreto: va pasto.
 for(let i=1;i<alameda.length;i++){const l=[alameda[i-1],alameda[i]],q=recorte([...lado(l,3),...lado(l,-15).toReversed()],id);if(q)d[2].push([1,q])}
 const bosque=d[2].filter(q=>q[0]===2&&q[1].length>2).map(q=>q[1])
 for(const e of espejos){const q=recorte(e.p,id);if(q)d[2].push([3,q,'humedal'])}
 d[3]=d[3].filter(([x,z])=>!enAgua(x,z)&&aOrilla(x,z)>2.2)
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,P=9,vias=d[0],casas=d[1],nuevos=[]
 const libre=(x,z)=>!casas.some(c=>dentro(c[3],x,z)||aLinea(x,z,c[3],true)<4)&&!vias.some(v=>aLinea(x,z,v[3])<v[0]/100+4)
 for(let a=X+P/2;a<X+256;a+=P)for(let b=Z+P/2;b<Z+256;b+=P){
  const x=a+(azar(a,b)-.5)*P*.9,z=b+(azar(a,b,1)-.5)*P*.9,o=aOrilla(x,z)
  // Junto al borde de la celda no se ve qué hay en la vecina: ahí no se siembra.
  if(min(x-X,X+256-x,z-Z,Z+256-z)<7||o<3||o>75||enAgua(x,z)||onda(x*.8,z*.8)<(o<22?.3:.56)||!bosque.some(r=>dentro(r,x,z)))continue
  if(aLinea(x,z,alameda)<7||(porCelda.get(id)??[]).some(q=>aLinea(x,z,q)<1.6)||!libre(x,z)||d[3].some(t=>hypot(t[0]-x,t[1]-z)<6))continue
  nuevos.push([o,[round(x*10)/10,round(z*10)/10,round(50+45*azar(x,z,2))/10,floor(azar(x,z,3)*6)]])
 }
 d[3].push(...nuevos.sort((p,q)=>p[0]-q[0]).slice(0,64).map(q=>q[1]))
}
export async function prepararCelda(id){if(mias.has(id))await prepararRejas(id).catch(e=>console.warn(e))}
export function muros(id,rect){
 for(const q of porCelda.get(id)??[]){const [a,b]=q;rect(...medio(q),largo(a,b),.16,atan2(b[1]-a[1],b[0]-a[0]),0,false)}
}
const TIRAS=[518,645].map(x=>{const a=x/1024,d=(x+119)/1024,e=1-986/1024,f=1-1018/1024;return [a,f,d,f,d,e,a,e]}),ARRIBA=[0,1,0],NORMALES=[ARRIBA,ARRIBA,ARRIBA,ARRIBA]
const PUNTAS=[0x9db06a,0x8a9a58,0xb3a874,0x7f9450,0xbda980],PIES=[0x4d5434,0x434f2f,0x5a5238,0x3f4a2b,0x625a3c]
function macolla(k,x,z,a,ancho,alto){
 const c=floor(azar(x,z,3)*5),u=cos(a)*ancho/2,v=sin(a)*ancho/2,A=[x-u,z-v],B=[x+u,z+v],y=.1
 if(k.hojas)k.b.face('follaje',[[A[0],y,A[1]],[B[0],y,B[1]],[B[0],y+alto*(.8+.2*azar(x,z,5)),B[1]],[A[0],y+alto*(.8+.2*azar(x,z,6)),A[1]]],[PIES[c],PIES[c],PUNTAS[c],PUNTAS[(c+1)%5]],TIRAS[azar(x,z,8)<.72?0:1],NORMALES)
 else for(let r=0;r<4;r++){const w=azar(x,z,2)*6.3+r*1.7,l=alto*.2,g=.05;k.b.face('solid',[[x-sin(w)*g,y,z+cos(w)*g],[x+sin(w)*g,y,z-cos(w)*g],[x+cos(w)*l,y+alto*(.7+.3*azar(x,z,9+r)),z+sin(w)*l]],PUNTAS[c])}
}
const FANGO=0x4f4d36,HUMEDO=0x6f7a48,PRADO=0x5f7d45
/** Cota de la cara de arriba del agua sobre el nivel guardado: tapa el pasto, que va 16 cm sobre el relieve. */
export const LAMINA=.2
export function* dibujar(b,t,n,_d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 const k={b,hojas:!!mats?.follaje}
 for(const {p,nivel} of espejos){
  const q=recorte(p,id);if(!q)continue
  const y=nivel+LAMINA,P=([x,z],h)=>[x,h-altura(x,z),z]
  for(const l of T.ShapeUtils.triangulateShape(q.map(e=>new T.Vector2(...e)),[])){
   let r=l.map(i=>q[i]);const s=(r[1][0]-r[0][0])*(r[2][1]-r[0][1])-(r[1][1]-r[0][1])*(r[2][0]-r[0][0]);if(abs(s)<.02)continue
   if(s>0)r=r.toReversed();const uv=r.flatMap(([x,z])=>[(x+8000)/2,(z-9000)/2])
   b.face('solid',r.map(e=>P(e,y-.07)),0x232d27,uv);if(mats?.estanque)b.face('estanque',r.map(e=>P(e,y)),0xffffff,uv)
  }
  yield
  // Orilla: del agua sube una franja de barro que muere en el suelo de afuera. Donde el suelo queda más bajo que el espejo, es un
  // borde de tierra tendido.
  const giro=p.reduce((s,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-z*u},0)>0?1:-1
  const pie=(e,m)=>{const h=max(0,y-altura(...e)-.2);return [e[0]+m[0]*(1.5+h*2.4),e[1]+m[1]*(1.5+h*2.4)]}
  const N=p.map((e,i)=>{const a=p[(i+p.length-1)%p.length],c=p[(i+1)%p.length],l=largo(a,c)||1;return [(c[1]-a[1])/l*giro,-(c[0]-a[0])/l*giro]})
  let c=0
  for(let i=0;i<p.length;i+=n===2?1:3){
   const j=(i+(n===2?1:3))%p.length,A=p[i],B=p[min(i+(n===2?1:3),p.length)%p.length],m=N[i],o=N[j<i&&j?0:j]
   if(celdaDe(entre(A,B,.5))!==id)continue
   const f=(e,m,v)=>v===0?P([e[0]-m[0]*1.1,e[1]-m[1]*1.1],y-.16):v===1?P([e[0]+m[0]*.25,e[1]+m[1]*.25],max(y+.07,altura(...e)+.21)):(g=>P(g,altura(...g)+.21))(pie(e,m))
   for(const [u,v,c0,c1] of [[0,1,FANGO,HUMEDO],[1,2,HUMEDO,PRADO]]){
    const r=[f(A,m,u),f(B,o,u),f(B,o,v),f(A,m,v)],C=[c0,c0,c1,c1];if(largo([r[0][0],r[0][2]],[r[1][0],r[1][2]])<.05)continue
    if(giro>0){r.reverse();C.reverse()}b.face('old',r,C,r.flatMap(e=>[e[0]/5,e[2]/5]))
   }
   if(!n)continue
   // Junco en la margen, por manchones.
   const l=largo(A,B),paso=n===2?1.05:4
   for(let s=azar(...A)*paso;s<l;s+=paso)for(const d of n===2?[-2.6,-1.3,-.2,1,2.2]:[-1,1.2]){
    const e=entre(A,B,s/l);if(onda(e[0]*2.1,e[1]*2.1)<.27)continue
    const w=d+1.1*azar(e[0],e[1],d),x=e[0]+m[0]*w,z=e[1]+m[1]*w,hondo=max(0,y-altura(x,z));if(hondo>1.3)continue
    macolla(k,x,z,azar(x,z,9)*PI,n===2?1.6+azar(x,z,4):4.6,hondo+1.1+1.2*azar(x,z,6));if(++c%110===0)yield
   }
  }
  yield
  if(!n)continue
  // Juncal en lo pando, lejos de la mitad del espejo.
  const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,D=n===2?3.4:11
  for(let a=X+D/2;a<X+256;a+=D)for(let e=Z+D/2;e<Z+256;e+=D){
   if(onda(a*1.3,e*1.3)<.62||!dentro(p,a,e))continue
   const x=a+(azar(a,e)-.5)*D,z=e+(azar(a,e,1)-.5)*D,hondo=y-altura(x,z);if(hondo<.05||hondo>1.15||!dentro(p,x,z))continue
   macolla(k,x,z,azar(x,z,2)*PI,(n===2?1.9:7)*(.8+.5*azar(x,z,4)),hondo+1.2+.8*azar(x,z,7));if(++c%110===0)yield
  }
 }
 if(!n)return
 const verde=0x59615c
 for(const [i,[a,c]] of (porCelda.get(id)??[]).entries()){
  const l=largo(a,c),P=(e,y)=>[e[0],y,e[1]]
  if(mats?.cerca)b.face('cerca',[P(a,.2),P(c,.2),P(c,2.15),P(a,2.15)],verde,[32,16,l+32,16,l+32,17.95,32,17.95])
  if(n===2)for(const e of [a,medio([a,c])])b.rod('solid',verde,P(e,-.2),P(e,2.3),.04,.04,4)
  b.rod('solid',verde,P(a,2.15),P(c,2.15),.025,.025,3)
  if(i%10===9)yield
 }
}
