// Conjuntos de Bochica y Bolivia, al norte del centro comercial Portal 80: prado y árboles entre los bloques, calles y parqueaderos en
// asfalto con carros, y porterías de un piso, que el catastro trae con la altura de la torre. Contornos: © colaboradores de
// OpenStreetMap (ODbL); parqueaderos, leídos en la aérea.
import {cupo} from './cupos.js'
import {contiene,marco,recortar} from './portal80Plano.js'
const {abs,atan2,floor,hypot,max,min}=Math
const celda=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const CELDAS=['-30_-1','-30_-2','-31_-1','-31_-2']
export const prados=[
 [[-7914,-614.4],[-7879.6,-684.5],[-7844.2,-758.2],[-7747.8,-728.4],[-7638.2,-696],[-7684.9,-545],[-7795.7,-578.5],[-7903.6,-611.3]],
 [[-7958.6,-490.7],[-7925.9,-593.9],[-7874,-578.4],[-7741,-537.1],[-7689.2,-521],[-7714.4,-440.4],[-7734.2,-376.9],[-7781.2,-391.1],[-7789.2,-363.7],[-7905.3,-400.1],[-7950.8,-414.4]],
 [[-7955.5,-551.2],[-7855.2,-755.2],[-7955.4,-787]]
]
// Calle interior y lotes: [contorno, filas de carros: [desde, hasta, rumbo respecto a la fila]].
export const lotes=[
 [[[-7921,-597.5],[-7906.5,-626],[-7683,-541.5],[-7690.5,-518.5]],[[[-7873.5,-605.8],[-7691.2,-537.1]],[[-7912,-599],[-7697,-524]]]],
 [[[-7923.5,-590.7],[-7847.8,-756],[-7833.1,-752],[-7901,-611]],[[[-7911,-612],[-7846,-748]]]],
 [[[-7814.5,-600.7],[-7795.6,-628.1],[-7742.2,-618.2],[-7757.5,-577]],[[[-7807,-604],[-7763,-588]],[[-7797,-621],[-7750,-611]]]],
 [[[-7774.4,-680.7],[-7756.5,-722.9],[-7727.6,-718],[-7746.4,-677.6]],[[[-7770,-687],[-7756,-718]],[[-7749,-682],[-7734,-713]]]],
 [[[-7902,-544.7],[-7885,-579.8],[-7869.2,-574.8],[-7881,-537.9]],[[[-7892.4,-547.7],[-7879.4,-573.7]]]],
 [[[-7918.1,-430.9],[-7896,-481.8],[-7876.7,-469.8],[-7895.4,-429.4]],[[[-7911,-436],[-7895,-474]],[[-7896,-434],[-7882,-466]]]],
 [[[-7759.7,-473],[-7747.9,-509.8],[-7726.8,-503.1],[-7738.6,-466.3]],[[[-7753,-476],[-7744,-504]],[[-7739.5,-473],[-7731,-499]]]],
 [[[-7800.5,-381.7],[-7773.2,-439.6],[-7752.2,-432.9],[-7777.7,-371.4]],[[[-7788.2,-386.7],[-7766.2,-432.7]],[[-7777.2,-387.2],[-7760.2,-428.9]]]],
 [[[-7912.3,-381.2],[-7901.2,-406],[-7791,-369],[-7804.6,-342.7]],[[[-7897,-394],[-7806,-364]]]]
]
/** Porterías, casetas de basura y salones de un piso. */
export const bajos=new Set([2205574666,2205574669,2205574672,2205574675,2205578760,2205189725,2205189729,2205189733,2205185582,2205185583,2205992448,2205992453,2205992454,2205992457,2205992458,2205992461,2205992462,2205992463,2205574678])
export const CELDAS_BAJOS=[...CELDAS,'-29_-2']
export const cupos=lotes.flatMap(([q,filas],i)=>filas.flatMap(([a,b],f)=>{const F=marco(a,b),r=[];for(let s=1.4;s<F.largo-1;s+=2.75){const p=F.P(s);if([-2.4,2.4].every(w=>contiene(q,...F.P(s,w))))r.push([+p[0].toFixed(2),+p[1].toFixed(2),atan2(F.n[0],-F.n[1])+(f?Math.PI:0)])}return r}))
export const parqueaderos=[{id:'portal80.conjuntos',suelo:.19,cupos:cupos.map(([x,z,a],i)=>cupo(x,z,a,{ocupado:(i*7+3)%11<8}))}]
const alSeg=([x,z],a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
export function arboladoOnce(id,d){
 if(CELDAS_BAJOS.includes(id))for(const p of d[1])if(bajos.has(p[0]))p[1]=1
 if(!CELDAS.includes(id)||d[2].some(z=>z[3]==='portal80Conjuntos'))return
 const verdes=[]
 for(const p of prados){const q=recortar(p,id);if(q)verdes.push([1,q,undefined,'portal80Conjuntos'])}
 // El prado va primero: las zonas que ya trae el mapa y los parqueaderos quedan encima.
 d[2].unshift(...verdes);d[3]=d[3].filter(([x,z])=>!lotes.some(([q])=>contiene(q,x,z)))
 for(const [p] of lotes){const q=recortar(p,id);if(q)d[2].push([5,q,'asfalto','portal80Conjuntos'])}
 // Árboles en los corredores verdes, lejos de fachadas, calles y carros.
 const [i,j]=id.split('_').map(Number)
 for(let a=0;a<24;a++)for(let b=0;b<24;b++){
  const h=Math.abs(Math.sin((i*31+a)*12.9898+(j*17+b)*78.233)*43758.5453)%1;if(h>.42)continue
  const x=i*256-128+(a+.2+h)*10.6,z=j*256-243+(b+.3+(h*7)%.6)*10.6
  if(!prados.some(q=>contiene(q,x,z)&&q.every((p,k)=>alSeg([x,z],p,q[(k+1)%q.length])>2.5))||lotes.some(([q])=>contiene(q,x,z)||q.some((p,k)=>alSeg([x,z],p,q[(k+1)%q.length])<2))||d[1].some(p=>Math.abs(p[3][0][0]-x)<80&&(contiene(p[3],x,z)||p[3].some((c,k)=>alSeg([x,z],c,p[3][(k+1)%p[3].length])<3.2)))||d[0].some(v=>v[3].some((c,k)=>k&&alSeg([x,z],v[3][k-1],c)<v[0]/100+2))||d[2].some(q=>q[0]===6&&q[1].some((c,k)=>k&&alSeg([x,z],q[1][k-1],c)<1.8))||d[3].some(q=>hypot(q[0]-x,q[1]-z)<6))continue
  d[3].push([+x.toFixed(1),+z.toFixed(1),+(5+h*9).toFixed(1),5])
 }
 d[2].push([5,[],'mapa','portal80Conjuntos'])
}
export function* dibujar(){}
