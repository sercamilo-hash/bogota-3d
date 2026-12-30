// Humedal Tibanica: espejos de agua con su orilla, juncal en manchones, prado mojado, y la alameda de ladrillo con su reja
// alrededor. El agua del mapa seguía otra malla que el pasto y éste asomaba en triángulos, con árboles parados en ella.
// Contorno, agua y alameda: OpenStreetMap (ODbL). Lo demás, medido sobre la aérea.
import {entre,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {dentro} from './colegiosNorte.js'
import {celdaDe} from './almacenesMarcas.js'
import {cargarPagina} from './relieve.js'
import {prepararCelda as prepararRejas} from './cerramientos.js'
import {enCelda,tender,franja} from './bosaCentro.js'
const {hypot,min,max,floor,ceil,round,sin,cos,PI,atan2}=Math
export const contorno=[[-11729.3,14999.5],[-11753.9,14987],[-11732.7,14972.8],[-11708,14941.9],[-11692.5,14922.5],[-11620.8,14862],[-11594.4,14886],[-11549,14897],[-11523,14927],[-11496,14893],[-11366,14722],[-11359,14717.6],[-11309.5,14707.2],[-11285.2,14700.6],[-11266,14704.8],[-11241.3,14719.6],[-11156.9,14806.8],[-11064.6,14907.2],[-11001.2,14971.9],[-10986.3,14976.4],[-10873.2,14956.9],[-10850,14964.6],[-10836.1,14976.2],[-10788.3,15042.3],[-10782.3,15053.5],[-10784.7,15083.6],[-10800.4,15104],[-10820.9,15114.6],[-10992.5,15169.3],[-10970.9,15329.9],[-11508.2,15091.2],[-11627.5,15042],[-11709,15007.7]]
const trazados=[
 [[-11669.9,14978.8],[-11702.6,14970.8],[-11715.8,14987.3],[-11642,15014.9],[-11597.6,15038.7],[-11612.4,15021.7],[-11633.3,15004.5],[-11630.6,14979.6],[-11632.4,14967.2],[-11589.3,14937.7],[-11561.3,14949],[-11588.3,14925.5],[-11619.2,14953.8],[-11628.4,14949.3]],
 [[-11428,15044.2],[-11446.5,15059.9],[-11470,15053.4],[-11431,15015.3],[-11422.4,14966.4],[-11453.1,14999.2],[-11451.5,14984.7],[-11472.6,14993.9],[-11473.8,15008.8],[-11500,15019],[-11518.8,15029.3],[-11512.6,15012.8],[-11495.2,14994.6],[-11432,14968.6],[-11446.1,14941.2],[-11398.7,14947.4],[-11421.3,14924.5],[-11402.5,14902.9],[-11355.7,14934.7],[-11369.3,14980.9],[-11417.3,15030.3]],
 [[-11065.3,15281.3],[-11068.3,15208.8],[-11065.7,15182.5],[-11020.7,15158.3],[-10985.6,15151.3],[-10937.9,15130.8],[-10912.9,15122.6],[-10910.6,15108.6],[-10928.1,15099.4],[-10972.2,15038.5],[-10999.8,15024.8],[-11010,15013.5],[-11025.5,14995.9],[-11169.4,14920.4],[-11218.1,14946.8],[-11245,14929.3],[-11259.2,14945.8],[-11291.8,14950.9],[-11264.2,14958.5],[-11246.2,14977.8],[-11244.4,15004.2],[-11272.5,15023.6],[-11311.2,15050.6],[-11338.7,15052.8],[-11345.3,15032.9],[-11366.3,15030.5],[-11397.4,15073.9],[-11404.9,15095.7],[-11340.2,15134],[-11277.8,15154],[-11214.7,15184.4],[-11179,15198.2]]]
// El mapa trae el agua con esquinas de regla: cada una se abre en curva, con un recorte de hasta nueve metros por lado.
const redondear=p=>p.flatMap((b,i)=>{
 const a=p.at(i-1),c=p[(i+1)%p.length],l=hypot(a[0]-b[0],a[1]-b[1]),m=hypot(c[0]-b[0],c[1]-b[1])
 if(((b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1]))/(l*m)>.6)return [b]
 const A=entre(b,a,min(.42,9/l)),C=entre(b,c,min(.42,9/m));return [0,.5,1].map(t=>entre(entre(A,b,t),entre(b,C,t),t))
})
export const espejos=trazados.map(redondear)
// Alameda El Porvenir por el borde del humedal.
export const alameda=[[-10983.1,15165.9],[-10828.7,15122.7],[-10806.2,15112.7],[-10786.6,15096.6],[-10776.3,15067.6],[-10783.2,15042.8],[-10835.7,14970.4],[-10847.3,14961],[-10862.1,14954.9],[-10879.9,14954.5],[-10933.1,14965.3],[-10977.5,14973.6],[-10993.8,14969.6],[-11103.9,14855.7],[-11152.6,14804],[-11243.5,14711.5],[-11262.8,14701.1],[-11284.6,14696.4],[-11301,14698.4],[-11314,14705.9],[-11333,14730.2]]
// La reja va hacia el humedal, a 4,6 m del eje; quedan tres pasos abiertos.
const lado=(l,d)=>l.map((p,i)=>{const a=l[max(0,i-1)],b=l[min(l.length-1,i+1)],n=hypot(b[0]-a[0],b[1]-a[1]);return [p[0]-(b[1]-a[1])/n*d,p[1]+(b[0]-a[0])/n*d]})
export const pasos=[[-11207,14755],[-10984,14977],[-10803,15009]]
const partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(hypot(q[0]-a[0],q[1]-a[1])/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const medio=([a,b])=>entre(a,b,.5),porCelda=l=>{const m=new Map();for(const q of l){const id=celdaDe(medio(q));if(!m.has(id))m.set(id,[]);m.get(id).push(q)}return m}
const paseo=partir(alameda,6),reja=partir(lado(alameda,signo()*4.6),5).filter(q=>pasos.every(p=>hypot(medio(q)[0]-p[0],medio(q)[1]-p[1])>4.5))
function signo(){const [a,b]=alameda.slice(12,14),m=entre(a,b,.5),l=hypot(b[0]-a[0],b[1]-a[1]);return dentro(contorno,m[0]-(b[1]-a[1])/l*9,m[1]+(b[0]-a[0])/l*9)?1:-1}
const delPaseo=porCelda(paseo),deReja=porCelda(reja)
export const tramosReja=reja
export const celdasTibanica='-42_59 -43_58 -43_59 -43_60 -43_61 -44_57 -44_58 -44_59 -44_60 -45_58 -45_59 -45_60 -46_59'.split(' ').filter(id=>enCelda(contorno,id)||delPaseo.has(id)||deReja.has(id)).sort()
const mias=new Set(celdasTibanica)
const aLinea=(x,z,l)=>{let m=1e9;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=min(m,hypot(x-a-u*t,z-b-v*t))}return m}
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const onda=(x,z)=>.5+.27*sin(x*.071+1.9*sin(z*.033))+.23*sin(z*.093-1.3*sin(x*.041))
const mojado=(x,z)=>espejos.some(p=>dentro(p,x,z))
export const sustituye=()=>false
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.tibanica)return
 d.tibanica=true
 d[0].tonoPasto??=0x719177 // el de siempre; dicho aquí, los prados de la cuadra nacen en él y no en línea recta (ciudad.js)
 for(const z of d[2])if(z[0]===3)z[2]='humedal';else if(z[0]===7&&z[1].some(([x,q])=>aLinea(x,q,alameda)<2))z[2]='mapa'
 // Árboles sólo en la orilla seca: en el espejo y en el juncal venían sembrados al azar.
 d[3]=d[3].filter(([x,z])=>aLinea(x,z,alameda)>4.2&&!(reja.some(q=>aLinea(x,z,q)<.9))&&(!dentro(contorno,x,z)||!mojado(x,z)&&azar(x,z,5)<.3&&espejos.every(p=>aLinea(x,z,[...p,p[0]])>5)))
}
// El material de las hojas nace con el primer árbol: si no está, se pide con un arbusto que no va a ningún lado.
let arbustoOnce;const nadie={face(){},rod(){},box(){}}
export const alistarHojas=async()=>{arbustoOnce??=(await import('./arborizacion.js').catch(()=>null))?.arbustoOnce}
export const pedirHojas=(n,mats)=>{if(n&&mats&&!mats.follaje)arbustoOnce?.(nadie,0,0,1)}
export async function prepararCelda(id){
 await alistarHojas()
 const [i,j]=id.split('_').map(Number)
 await Promise.all([prepararRejas(id),...[-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{})))])
}
const mezcla=(a,b,t)=>[16,8,0].reduce((s,k)=>s|round((a>>k&255)+((b>>k&255)-(a>>k&255))*t)<<k,0)
const PRADO=0x99d49d,MOJADO=0x7a9a5c,OLIVA=0x8d8c5a,FANGO=0x5b5a40
function tono(x,z){
 if(!dentro(contorno,x,z))return PRADO
 const orilla=min(...espejos.map(p=>dentro(p,x,z)?0:aLinea(x,z,[...p,p[0]]))),c=mezcla(MOJADO,OLIVA,onda(x,z))
 return mezcla(c,PRADO,min(1,max(orilla/46,1-aLinea(x,z,[...contorno,contorno[0]])/9)))
}
// Macolla de junco: un paño con matas del atlas de hojas; donde no está, triángulos sueltos.
const TIRAS=[518,645].map(x=>{const a=x/1024,d=(x+119)/1024,e=1-986/1024,f=1-1018/1024;return [a,f,d,f,d,e,a,e]}),ARRIBA=[0,1,0],NORMALES=[ARRIBA,ARRIBA,ARRIBA,ARRIBA]
const PUNTAS=[0x9db06a,0x8a9a58,0xb3a874,0x7f9450,0xbda980],PIES=[0x4d5434,0x434f2f,0x5a5238,0x3f4a2b,0x625a3c]
export function macolla(k,x,z,a,ancho,alto,hundido=0){
 const c=floor(azar(x,z,3)*5),u=cos(a)*ancho/2,v=sin(a)*ancho/2,A=[x-u,z-v],B=[x+u,z+v],y=.1-hundido
 if(k.hojas)k.b.face('follaje',[[A[0],y,A[1]],[B[0],y,B[1]],[B[0],y+alto*(.8+.2*azar(x,z,5)),B[1]],[A[0],y+alto*(.8+.2*azar(x,z,6)),A[1]]],[PIES[c],PIES[c],PUNTAS[c],PUNTAS[(c+1)%5]],TIRAS[azar(x,z,8)<.72?0:1],NORMALES)
 else for(let r=0;r<4;r++){const w=azar(x,z,2)*6.3+r*1.7,l=alto*.2,g=.05;k.b.face('solid',[[x-sin(w)*g,y,z+cos(w)*g],[x+sin(w)*g,y,z-cos(w)*g],[x+cos(w)*l,y+alto*(.7+.3*azar(x,z,9+r)),z+sin(w)*l]],PUNTAS[c])}
}
function* agua(k,id){
 for(const p of espejos){
  const q=enCelda(p,id);if(!q)continue
  // El lecho oscuro queda por debajo; el espejo va encima y pegado al mismo suelo que el pasto.
  if(k.n===2){yield* explanada(k.s,horario(q),.23,'#26302a','solid');if(k.agua)yield* explanada(k.s,horario(q),.29,0xffffff,'estanque')}
  else{yield* tender(k,q,k.n?14:26,.4,'solid','#26302a');if(k.agua)yield* tender(k,q,k.n?14:26,.5,'estanque',0xffffff)}
 }
 if(!k.n)return
 const cerca=k.n===2
 for(const p of espejos){
  // Orilla de barro que sube al prado, con su franja de junco.
  const giro=p.reduce((t,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return t+x*v-z*u},0)>0?1:-1
  for(const [a,b] of partir([...p,p[0]],cerca?6:24)){
   if(celdaDe(entre(a,b,.5))!==id)continue
   const l=hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l*giro,-(b[0]-a[0])/l*giro]
   if(cerca){const P=(e,o,y)=>{const r=[e[0]+n[0]*o,e[1]+n[1]*o];return [r[0],y+k.s.cota(r),r[1]]},q=[P(a,-.9,.24),P(a,1.3,.4),P(b,1.3,.4),P(b,-.9,.24)];if(giro>0)q.reverse();k.b.face('old',q,FANGO,q.flatMap(e=>[e[0]/5,e[2]/5]))}
   for(let s=azar(...a)*1.2;s<l;s+=cerca?1.15:7)for(const d0 of cerca?[-.6,.9]:[0]){const x=a[0]+(b[0]-a[0])*s/l,z=a[1]+(b[1]-a[1])*s/l;if(onda(x*2.3,z*2.3)<.33)continue;const d=d0+1.2*azar(x,z,d0);macolla(k,x+n[0]*d,z+n[1]*d,azar(x,z,9)*PI,cerca?1.5+azar(x,z,4):6,1.1+1.1*azar(x,z,6))}
  }
  yield
 }
 // Juncal en manchones, dentro del agua y en el prado mojado.
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,paso=cerca?3.3:10;let c=0
 for(let x0=X+paso/2;x0<X+256;x0+=paso)for(let z0=Z+paso/2;z0<Z+256;z0+=paso){
  const w=onda(x0*1.35,z0*1.35);if(w<.43)continue
  const x=x0+(azar(x0,z0)-.5)*paso,z=z0+(azar(x0,z0,1)-.5)*paso;if(!dentro(contorno,x,z))continue
  const en=mojado(x,z);if(!en&&(w<.68||aLinea(x,z,alameda)<8))continue
  macolla(k,x,z,azar(x,z,2)*PI,(cerca?1.9:7)*(.8+.5*azar(x,z,4)),(en?1.5:.8)*(.7+.7*azar(x,z,7)));if(++c%120===0)yield
 }
}
export function murosInstitucionales(id,rect){for(const q of deReja.get(id)??[]){const [a,b]=q;rect(...medio(q),hypot(a[0]-b[0],a[1]-b[1]),.16,atan2(b[1]-a[1],b[0]-a[0]))}}
export function* dibujar(b,t,n,_d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 pedirHojas(n,mats)
 const s=tools(b,altura,T,n),k={b,s,T,n,hojas:!!mats?.follaje,agua:!!mats?.estanque},q=enCelda(contorno,id)
 if(q)yield* tender(k,q,[52,26,17][n],.19,'grass',tono,6.3)
 yield* agua(k,id)
 // Alameda de ladrillo con franjas claras y ciclorruta al centro.
 for(const [i,[a,c]] of (delPaseo.get(id)??[]).entries()){
  yield* franja(k,a,c,6.6,.2+i%2*.003,'#c98f78')
  if(n===2){const l=hypot(c[0]-a[0],c[1]-a[1]),u=[(c[0]-a[0])/l,(c[1]-a[1])/l];yield* tender(k,Array.from({length:8},(_,g)=>[a[0]+3.3*cos(g*PI/4),a[1]+3.3*sin(g*PI/4)]),8,.198,'paving','#c98f78')
   s.strip(a,[a[0]+u[0]*.5,a[1]+u[1]*.5],6.4,.214,'#d9d3c6','solid',true);if(i%2)s.strip(entre(a,c,.2),entre(a,c,.7),.1,.216,'#e6d9a8','solid',true)}
  if(i%8===7)yield
 }
 if(!n)return
 const verde=0x3f6a52
 for(const [i,[a,c]] of (deReja.get(id)??[]).entries()){
  const l=hypot(c[0]-a[0],c[1]-a[1]),P=(e,y)=>[e[0],y,e[1]]
  if(mats?.cerca)b.face('cerca',[P(a,.15),P(c,.15),P(c,2.2),P(a,2.2)],verde,[32,16,l+32,16,l+32,18.05,32,18.05]);else b.face('solid',[P(a,2.1),P(c,2.1),P(c,2.2),P(a,2.2)],verde)
  if(n===2){b.rod('solid',verde,P(a,-.2),P(a,2.25),.05,.05,4);const m=entre(a,c,.5);b.rod('solid',verde,P(m,-.2),P(m,2.25),.04,.04,4)}
  if(i%10===9)yield
 }
}
