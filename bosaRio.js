// Río Tunjuelito por el centro de Bosa: lecho de doce metros, barrancos de pasto alto y la faja de matorral de sus orillas. El mapa
// lo traía como una cinta de seis metros y medio, con árboles parados en el agua. Eje: OpenStreetMap (ODbL).
import {entre} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {celdaDe} from './almacenesMarcas.js'
import {macolla,alistarHojas,pedirHojas} from './bosaTibanica.js'
const {hypot,min,max,ceil,floor,sin,PI}=Math
export const eje=[[-8576.0,13358.7],[-8598.4,13344.1],[-8617.5,13333.0],[-8629.7,13328.6],[-8645.5,13325.0],[-8663.8,13320.9],[-8690.3,13310.9],[-8699.5,13305.8],[-8708.4,13298.5],[-8715.4,13289.6],[-8730.7,13251.2],[-8738.9,13237.4],[-8749.2,13223.5],[-8771.8,13206.1],[-8808.7,13187.6],[-8825.1,13174.5],[-8832.0,13166.9],[-8838.0,13160.3],[-8845.5,13148.1],[-8849.8,13136.9],[-8856.9,13113.1],[-8858.0,13096.5],[-8857.0,13080.1],[-8853.7,13069.0],[-8846.1,13042.9],[-8842.8,13022.4],[-8844.2,13009.8],[-8849.8,12995.1],[-8858.3,12981.4],[-8872.2,12965.3],[-8886.9,12950.1],[-8902.7,12937.2],[-8920.7,12926.5],[-8934.4,12920.5],[-8949.1,12915.2],[-8982.1,12910.2],[-8999.5,12906.3],[-9013.1,12900.5],[-9037.0,12886.9],[-9087.8,12863.6],[-9105.3,12859.2],[-9143.9,12851.1],[-9344.0,12841.1],[-9372.0,12839.7],[-9408.4,12842.2],[-9423.5,12840.8],[-9437.8,12836.0],[-9449.2,12826.0],[-9457.9,12813.0],[-9470.0,12795.0],[-9483.6,12782.3],[-9493.7,12774.1],[-9506.5,12767.3],[-9536.4,12754.8],[-9559.1,12747.7],[-9580.1,12733.5],[-9600.0,12709.2],[-9600.4,12708.7],[-9618.6,12695.0],[-9636.9,12688.7],[-9657.2,12687.5],[-9684.7,12695.3],[-9703.0,12696.7],[-9748.4,12687.4],[-9772.3,12684.7],[-9801.1,12684.9],[-9818.7,12687.5],[-9838.2,12692.4],[-9856.0,12700.1],[-9860.3,12702.0],[-9881.6,12714.5],[-9893.9,12723.8],[-9903.7,12736.3],[-9908.7,12750.0],[-9908.0,12772.0],[-9915.1,12795.7],[-9926.6,12813.0],[-9929.0,12816.5],[-9971.4,12844.6],[-9981.2,12856.9],[-9987.7,12875.6],[-9983.0,12898.6],[-9943.2,12976.7],[-9942.3,12990.2],[-9947.3,13000.4],[-9961.9,13013.2],[-10008.0,13041.3],[-10031.1,13056.5],[-10046.9,13069.0],[-10056.6,13076.7],[-10066.3,13085.9],[-10074.2,13097.1],[-10079.9,13113.8],[-10086.6,13173.9],[-10090.2,13192.8],[-10096.4,13206.7],[-10104.3,13220.0],[-10112.0,13227.0],[-10112.9,13227.8],[-10131.7,13233.0],[-10156.6,13230.7],[-10180.9,13219.1],[-10197.8,13214.8],[-10228.4,13210.2],[-10266.4,13207.1],[-10356.4,13210.7],[-10368.0,13212.1],[-10381.9,13213.7],[-10407.6,13219.6],[-10425.5,13225.1],[-10441.1,13228.3],[-10501.1,13238.0],[-10534.4,13246.7],[-10552.0,13249.9],[-10564.2,13251.1],[-10573.6,13250.1],[-10582.2,13247.4],[-10588.2,13243.3],[-10593.9,13234.2],[-10596.4,13220.7],[-10593.5,13199.5],[-10576.5,13133.4],[-10576.4,13112.6],[-10579.0,13099.0],[-10585.3,13086.5],[-10596.3,13074.1],[-10603.0,13069.0],[-10624.0,13053.1]]
// Pasos de las avenidas: ahí el agua sigue por debajo, sin barranco ni matas.
export const puentes=[[-9055,12879],[-9894,12724],[-10051,13059],[-10603,13069]]
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const N=eje.map((_,i)=>{const a=eje[max(0,i-1)],b=eje[min(eje.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l,(b[0]-a[0])/l]})
const filas=[];{let s=0;for(let i=0;i<eje.length;i++){const a=eje[i],b=eje[i+1],l=b?hypot(b[0]-a[0],b[1]-a[1]):1,m=b?ceil(l/7):1;for(let j=0;j<m;j++)filas.push({p:b?entre(a,b,j/m):a,n:b?entre(N[i],N[i+1],j/m):N[i],s:s+l*j/m});s+=b?l:0}
 // Empalma con la cinta de las celdas vecinas, que sigue angosta.
 for(const f of filas){f.w=3.32+(6-3.32)*min(1,f.s/45,(s-f.s)/45);f.w*=.94+.12*sin(f.s*.05)*min(1,f.s/45,(s-f.s)/45);const l=hypot(...f.n)||1;f.n=[f.n[0]/l,f.n[1]/l];f.libre=puentes.every(q=>hypot(q[0]-f.p[0],q[1]-f.p[1])>19)}}
const tramos=new Map();for(let i=1;i<filas.length;i++){const id=celdaDe(entre(filas[i-1].p,filas[i].p,.5));if(!tramos.has(id))tramos.set(id,[]);tramos.get(id).push([filas[i-1],filas[i],i])}
export const celdasRio=[...tramos.keys()].sort()
export const sustituye=()=>false
export const aRio=(x,z)=>filas.reduce((m,f)=>min(m,hypot(f.p[0]-x,f.p[1]-z)-f.w),1e9)
let arbusto
export async function prepararCelda(){await alistarHojas();arbusto??=(await import('./arborizacion.js').catch(()=>null))?.arbustoOnce}
export function arboladoOnce(id,d){
 if(!tramos.has(id)||d.bosaRio)return
 d.bosaRio=true
 for(const z of d[2])if(z[0]===10)z[2]='canal'
 d[3]=d[3].filter(([x,z])=>aRio(x,z)>2.6)
}
// La ronda es de pasto y no de concreto, hasta 20 m del eje.
export function pradoBase(id){
 const [i,j]=id.split('_').map(Number),X=i*256,Z=j*256-115,cerca=tramos.has(id)?filas.filter(f=>hypot(f.p[0]-X,f.p[1]-Z)<215):null
 return cerca&&((x,z)=>cerca.some(f=>(f.p[0]-x)**2+(f.p[1]-z)**2<400))
}
const LECHO='#39443c',BARRO=0x6d6a4a,MATA=0x5f7d48,PRADO=0x99d49d
export function* dibujar(b,t,n,_d,altura,T,mats){
 const l=tramos.get(t.id);if(!l)return
 pedirHojas(n,mats)
 const s=tools(b,altura,T,n),k={b,s,T,n,hojas:!!mats?.follaje},cota=q=>n===2?s.cota(q):0
 const P=(f,o,y)=>{const q=[f.p[0]+f.n[0]*o,f.p[1]+f.n[1]*o];return [q[0],y+(f.libre?cota(q):0),q[1]]}
 for(const [A,B,i] of l){
  // El tramo se parte a lo ancho para seguir el relieve igual que el pasto.
  for(const [u,v] of n===2?[[-1,0],[0,1]]:[[-1,1]]){
   // En los puentes no hay lecho: el agua va por debajo de la calzada, que está a 18,5 cm.
   if(A.libre&&B.libre)b.face('solid',[P(A,A.w*v,.15),P(B,B.w*v,.15),P(B,B.w*u,.15),P(A,A.w*u,.15)],parseInt(LECHO.slice(1),16))
   if(mats?.corriente)b.face('corriente',[P(A,A.w*v,.166),P(B,B.w*v,.166),P(B,B.w*u,.166),P(A,A.w*u,.166)],0xffffff,[A.s,v,B.s,v,B.s,u,A.s,u])
  }
  if(!n||!A.libre||!B.libre)continue
  for(const g of [-1,1])for(const [o,y,O,Y,c,C] of [[-.5,.17,1.1,.62,BARRO,MATA],[1.1,.62,3.2,.17,MATA,PRADO]]){
   const q=[P(A,g*(A.w+o),y),P(A,g*(A.w+O),Y),P(B,g*(B.w+O),Y),P(B,g*(B.w+o),y)],e=[c,C,C,c];if(g<0)q.reverse(),e.reverse();b.face('grass',q,e,q.flatMap(p=>[p[0]/6.3,p[2]/6.3]))}
  for(const g of [-1,1])for(let r=0;r<(n===2?7:1);r++){
   const j=(r+azar(A.s,g,r))/(n===2?7:1),p=entre(A.p,B.p,j),o=g*(A.w+(n===2?.1+2.6*azar(A.s,r,g):1)),x=p[0]+A.n[0]*o,z=p[1]+A.n[1]*o;if(azar(x,z,11)<.2)continue
   // Matorral tupido con algo de junco entre medio.
   if(n===2&&arbusto&&r%7<3){arbusto(b,x+A.n[0]*g*.8,z+A.n[1]*g*.8,1.1+1.5*azar(x,z,7),.3);continue}
   macolla(k,x,z,azar(x,z,2)*PI,(n===2?1.7:6)*(.8+.6*azar(x,z,4)),(.8+1.2*azar(x,z,7))*(.7+.5*sin(A.s*.03)**2),-.3)
  }
  if(i%6===0)yield
 }
}
