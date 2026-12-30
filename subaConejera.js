// Humedal La Conejera: lagunas y caños de orilla suave, juncal en manchones, pantano rojizo al occidente, cinturón de monte y el
// sendero del borde sur. El mapa traía recortes cuadrados de bosque y ninguna laguna.
import {entre} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {dentro} from './colegiosNorte.js'
import {celdaDe} from './almacenesMarcas.js'
import {cargarPagina} from './relieve.js'
import {enCelda,tender,franja,aSegmento} from './subaOccidente.js'
import {contorno,espejos,monte,rojizo,senderos} from './subaConejeraDatos.js'
const {hypot,min,max,floor,ceil,round,sin,cos,PI}=Math
export {contorno,espejos,senderos}
const caja=p=>[min(...p.map(q=>q[0])),max(...p.map(q=>q[0])),min(...p.map(q=>q[1])),max(...p.map(q=>q[1]))],cajas=new Map([contorno,...espejos,...monte,...rojizo].map(p=>[p,caja(p)]))
const en=(p,x,z,m=0)=>{const [a,b,c,d]=cajas.get(p);return x>a-m&&x<b+m&&z>c-m&&z<d+m},cae=(p,x,z)=>en(p,x,z)&&dentro(p,x,z)
const aBorde=(x,z,p,tope=1e9)=>{let m=tope;for(let i=0,j=p.length-1;i<p.length;j=i++){if(min(p[i][0],p[j][0])-x>m||x-max(p[i][0],p[j][0])>m||min(p[i][1],p[j][1])-z>m||z-max(p[i][1],p[j][1])>m)continue;m=min(m,aSegmento(x,z,[p[j],p[i]]))}return m}
const aAgua=(x,z,tope=50)=>{let m=tope;for(const p of espejos)if(en(p,x,z,m)){if(dentro(p,x,z))return 0;m=aBorde(x,z,p,m)}return m}
const aPaso=(x,z)=>min(...senderos.map(l=>{let m=1e9;for(let i=1;i<l.length;i++)m=min(m,aSegmento(x,z,[l[i-1],l[i]]));return m}))
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const onda=(x,z)=>.5+.27*sin(x*.071+1.9*sin(z*.033))+.23*sin(z*.093-1.3*sin(x*.041))
const partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(hypot(q[0]-a[0],q[1]-a[1])/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const delPaso=new Map();for(const l of senderos)for(const q of partir(l,7)){const id=celdaDe(entre(...q,.5));if(!delPaso.has(id))delPaso.set(id,[]);delPaso.get(id).push(q)}
// Sólo las celdas del mapa que existen y son de esta zona.
export const celdasConejera='-31_-23 -32_-23 -33_-23 -34_-23 -35_-23 -36_-23 -37_-23 -38_-23 -33_-22 -34_-22 -35_-22 -36_-22 -37_-22 -38_-22 -36_-21 -37_-21 -38_-21 -36_-24 -37_-24 -38_-20 -39_-20 -40_-20 -41_-20 -37_-20 -41_-19 -40_-19 -39_-19 -36_-25 -38_-19'.split(' ').filter(id=>enCelda(contorno,id)||delPaso.has(id)).sort()
const mias=new Set(celdasConejera)
export const sustituye=()=>false
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.conejera)return
 d.conejera=true;d[0].tonoPasto=PRADO // el mismo de las zonas de pasto vecinas
 // Bosques, caños y sendero del mapa quedan sólo para el minimapa.
 for(const z of d[2])if(z[1].length){const f=z[1].filter(([x,q])=>cae(contorno,x,q)||aBorde(x,q,contorno,12)<12).length/z[1].length;if(z[0]===9&&f>.5||[1,2,5].includes(z[0])&&f>.6||z[0]===6&&z[1].every(([x,q])=>aPaso(x,q)<2.5))z[2]=z[0]===9?'humedal':'mapa'}
 d[3]=d[3].filter(([x,z])=>aPaso(x,z)>2.6&&(!cae(contorno,x,z)||aAgua(x,z,6)>5))
 // Cinturón de monte: cerrado en el borde y en las manchas de bosque, abierto hacia el juncal.
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,P=8.6;let n=0
 for(let a=X+P/2;a<X+256&&n<185;a+=P)for(let b=Z+P/2;b<Z+256&&n<185;b+=P){
  const x=a+(azar(a,b)-.5)*P*.9,z=b+(azar(a,b,1)-.5)*P*.9;if(!cae(contorno,x,z))continue
  const o=aBorde(x,z,contorno,40),m=monte.some(p=>cae(p,x,z));if(!(o>2&&o<30||m)||azar(a,b,2)>(m?.86:.78))continue
  if(aAgua(x,z,8)<5.5||aPaso(x,z)<3.2||d[1].some(p=>dentro(p[3],x,z))||d[3].some(q=>hypot(q[0]-x,q[1]-z)<3.6))continue
  d[3].push([x,z,6+floor(6*azar(x,z)),floor(5*azar(x,z,1))]);n++
 }
}
// El material de las hojas nace con el primer árbol: si no está, se pide con un arbusto que no va a ningún lado.
let arbustoOnce;const nadie={face(){},rod(){},box(){}}
export async function prepararCelda(id){
 arbustoOnce??=(await import('./arborizacion.js').catch(()=>null))?.arbustoOnce
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
const mezcla=(a,b,t)=>[16,8,0].reduce((s,k)=>s|round((a>>k&255)+((b>>k&255)-(a>>k&255))*t)<<k,0)
const PRADO=0x99d49d,MOJADO=0x9cc47a,OLIVA=0x93a865,JUNCO=0xa9bd62,FANGO=0x5b5a40,ROJO=0xa06a52
function tono(x,z){
 const o=aBorde(x,z,contorno,16),c=mezcla(MOJADO,OLIVA,onda(x,z)),r=rojizo.some(p=>cae(p,x,z))
 const w=aAgua(x,z,14);
 return mezcla(PRADO,mezcla(JUNCO,r?mezcla(c,ROJO,.7):c,min(1,w/14)),min(1,o/16))
}
// Macolla de junco: un paño con matas del atlas de hojas; donde no está, triángulos sueltos.
const TIRAS=[518,645].map(x=>{const a=x/1024,d=(x+119)/1024,e=1-986/1024,f=1-1018/1024;return [a,f,d,f,d,e,a,e]}),ARRIBA=[0,1,0],NORMALES=[ARRIBA,ARRIBA,ARRIBA,ARRIBA]
const PUNTAS=[0x9db06a,0x8a9a58,0xb3a874,0x7f9450,0xbda980],PIES=[0x4d5434,0x434f2f,0x5a5238,0x3f4a2b,0x625a3c]
function macolla(k,x,z,a,ancho,alto,rojo){
 const c=floor(azar(x,z,3)*5),u=cos(a)*ancho/2,v=sin(a)*ancho/2,A=[x-u,z-v],B=[x+u,z+v],y=.1,p1=rojo?0xa8705a:PUNTAS[c],p2=rojo?0x94604a:PUNTAS[(c+1)%5],pie=rojo?0x5a3c30:PIES[c]
 if(k.hojas)k.b.face('follaje',[[A[0],y,A[1]],[B[0],y,B[1]],[B[0],y+alto*(.8+.2*azar(x,z,5)),B[1]],[A[0],y+alto*(.8+.2*azar(x,z,6)),A[1]]],[pie,pie,p1,p2],TIRAS[azar(x,z,8)<.72?0:1],NORMALES)
 else for(let r=0;r<3;r++){const w=azar(x,z,2)*6.3+r*2.1,l=alto*.2,g=.05;k.b.face('solid',[[x-sin(w)*g,y,z+cos(w)*g],[x+sin(w)*g,y,z-cos(w)*g],[x+cos(w)*l,y+alto*(.7+.3*azar(x,z,9+r)),z+sin(w)*l]],p1)}
}
function* agua(k,id){
 const cerca=k.n===2
 for(const p of espejos){
  const q=enCelda(p,id);if(!q)continue
  const paso=[26,14,8][k.n];yield* tender(k,q,paso,[.4,.36,.25][k.n],'solid',0x26302a);if(k.agua)yield* tender(k,q,paso,[.5,.46,.31][k.n],'estanque',0xffffff)
 }
 if(!k.n)return
 for(const p of espejos){
  // Orilla de barro que sube al prado, con su franja de junco.
  const giro=p.reduce((t,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return t+x*v-z*u},0)>0?1:-1
  for(const [a,b] of partir([...p,p[0]],cerca?6:24)){
   const m=entre(a,b,.5);if(celdaDe(m)!==id)continue
   const l=hypot(b[0]-a[0],b[1]-a[1])||1,n=[(b[1]-a[1])/l*giro,-(b[0]-a[0])/l*giro]
   // Donde un caño entra a una laguna no hay orilla.
   if(espejos.some(o=>o!==p&&en(o,...m,3)&&(dentro(o,m[0]+n[0],m[1]+n[1])||dentro(o,m[0]-n[0],m[1]-n[1]))))continue
   if(cerca){const P=(e,o,y)=>{const r=[e[0]+n[0]*o,e[1]+n[1]*o];return [r[0],y+k.s.cota(r),r[1]]},q=[P(a,-.9,.26),P(a,1.3,.42),P(b,1.3,.42),P(b,-.9,.26)];if(giro>0)q.reverse();k.b.face('old',q,FANGO,q.flatMap(e=>[e[0]/5,e[2]/5]))}
   for(let s=azar(...a)*1.2;s<l;s+=cerca?1.5:6)for(const d0 of cerca?[-1.6,.7,2.6]:[.8]){const x=a[0]+(b[0]-a[0])*s/l,z=a[1]+(b[1]-a[1])*s/l;if(onda(x*2.3,z*2.3+d0*9)<.38)continue;const d=d0+1.5*azar(x,z,d0);macolla(k,x+n[0]*d,z+n[1]*d,azar(x,z,9)*PI,cerca?1.6+azar(x,z,4):6,1.2+1.2*azar(x,z,6))}
  }
  yield
 }
 // Matas flotantes de buchón en las lagunas.
 for(const p of espejos){const [a,b,e,f]=cajas.get(p);if(b-a<60&&f-e<60)continue;for(let i=0;i<26;i++){const x=a+(b-a)*azar(i,a,1),z=e+(f-e)*azar(i,e,2);if(celdaDe([x,z])!==id||!dentro(p,x,z)||onda(x,z)<.45)continue;const R=min(9,aBorde(x,z,p,12)-1);if(R<1.5)continue;const m=cerca?11:7;k.s.ground(Array.from({length:m},(_,g)=>{const t=g*2*PI/m,q=R*(.55+.45*azar(i,g,3));return [x+q*cos(t),z+q*sin(t)*.7]}),.56,[0x6f8f4a,0x7f9a50,0x8a7a4a][i%3],'solid',true)}yield}
 // Juncal en manchones.
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,paso=cerca?4.6:13;let c=0
 for(let x0=X+paso/2;x0<X+256;x0+=paso)for(let z0=Z+paso/2;z0<Z+256;z0+=paso){
  const w=onda(x0*1.35,z0*1.35),x=x0+(azar(x0,z0)-.5)*paso,z=z0+(azar(x0,z0,1)-.5)*paso;if(!cae(contorno,x,z))continue
  const r=rojizo.some(p=>cae(p,x,z));if(w<(r?.3:.52)||!r&&aBorde(x,z,contorno,26)<24||aAgua(x,z,2)<1.5&&w<.74||aPaso(x,z)<3)continue
  macolla(k,x,z,azar(x,z,2)*PI,(cerca?2.1:8)*(.8+.5*azar(x,z,4)),(r?.7:1.2)*(.7+.7*azar(x,z,7)),r);if(++c%120===0)yield
 }
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 if(n&&mats&&!mats.follaje)arbustoOnce?.(nadie,0,0,1)
 const s=tools(b,altura,T,n),k={b,s,T,n,hojas:!!mats?.follaje,agua:!!mats?.estanque},q=enCelda(contorno,id)
 if(q)yield* tender(k,q,[52,22,13][n],.19,'grass',tono,6.3)
 yield* agua(k,id)
 for(const [i,[a,c]] of (delPaso.get(id)??[]).entries()){
  yield* franja(k,a,c,3,.215+i%2*.003,0xbba888)
  if(n===2)yield* tender(k,Array.from({length:8},(_,g)=>[a[0]+1.5*cos(g*PI/4),a[1]+1.5*sin(g*PI/4)]),8,.212,'paving',0xbba888)
  if(i%8===7)yield
 }
}
