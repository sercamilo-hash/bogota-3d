// Torres del Portal de Usme y de la Caracas: conjuntos de ladrillo y blanco que marcan el horizonte del sur.
// La planta y los pisos son de Catastro; las franjas y los remates, de la aérea y de lo que se alcanza a ver desde la avenida.
import {marco,piezas,BRI} from './hitosOccidentePiezas.js'
import {altura,cargarPagina} from './relieve.js'
const {max,min,hypot,round}=Math
const LLANO=marco(0,0,1,0)
// c: Ciudadela del Portal (17 pisos). p: conjunto junto al patio de buses (12 pisos).
const ESTILO={
 c:{lad:'#b5654a',claro:'#ded9cc',techo:'#e4e3dd',vidrio:'#4d6068',remate:'#ebe9e2',zocalo:'#8d8a82',franja:.56},
 p:{lad:'#b46a4b',claro:'#d9cdb6',techo:'#a9aba9',vidrio:'#4a565c',remate:'#cfc6b3',zocalo:'#8d8a82',franja:.5}
}
export const torres=new Map([
 ...[376,377,378,379,380,381,382,383,384,385,386,387].map(i=>[2219042000+i,'c']),
 ...[2219046400,2219046401,2219046402,2219046403,2219378645,2219378646].map(i=>[i,'c']),
 ...Array.from({length:14},(_,i)=>[2219382272+i,'c']),
 ...[55,56,57,58,59,60,61,62,63,64,65,66].map(i=>[2219714000+i,'p'])
])
const P=2.55
// De lejos sobran los entrantes de la planta: se quitan los quiebres pequeños.
function sencilla(r,m){
 r=[...r];for(let i=0;r.length>4&&i<r.length;){const a=r[(i+r.length-1)%r.length],b=r[i],c=r[(i+1)%r.length],L=hypot(c[0]-a[0],c[1]-a[1])||1,d=Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))/L;if(d<m){r.splice(i,1);i=max(0,i-1)}else i++}
 return r
}
function* torre(k,ring,pisos,e){
 const {n}=k;if(n<2)ring=sencilla(ring,n?1.3:2.2)
 const H=pisos*P+.9,B=-(max(...ring.map(q=>altura(...q)))-min(...ring.map(q=>altura(...q))))-.8
 // La cara se arma por tramo de la planta: machón de ladrillo a los lados y franja clara con la ventana de cada piso.
 const giro=ring.reduce((s,[a,b],i)=>{const [c,d]=ring[(i+1)%ring.length];return s+a*d-c*b},0)>0?[...ring].reverse():ring
 for(const [i,q] of giro.entries()){
  const f=k.cara(q,giro[(i+1)%giro.length]),L=f.L
  f.pa(BRI,e.lad,0,B,L,H-B)
  if(L<(n?1.5:3.6))continue
  const N=L>7?round(L/(n?4.4:9)):1,m=L/N
  for(let j=0;j<N;j++){
   const w=min(m-.5,max(.95,m*e.franja)),s=j*m+(m-w)/2
   f.pa('cement',e.claro,s,.9,w,H-1.5,.05)
   if(!n){f.pa('solid',e.vidrio,s+w*.14,1.4,w*.72,H-2.6,.07);continue}
   for(let y=0;y<pisos;y++)f.pa('solid',e.vidrio,s+.1,y*P+1.12,w-.2,y?1.32:1.5,.08)
  }
  if(n)f.pa('cement',e.remate,0,H-.45,L,.62,.07)
  if(n===2)f.pa('cement',e.zocalo,0,B,L,.8-B,.06)
  if(i%4===3)yield
 }
 k.tapa(giro,H,'solid',e.techo);yield
 if(!n)return
 // Tanque y cuarto de ascensores en el centro de la cubierta.
 const c=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0]),r=[...ring].sort((a,b)=>hypot(a[0]-c[0],a[1]-c[1])-hypot(b[0]-c[0],b[1]-c[1]))[0],w=min(4.4,hypot(r[0]-c[0],r[1]-c[1])*1.1)
 if(w>1.4){const q=ring[1],p=ring[0];k.caja('cement',e.remate,...c,w,w*.8,H-.2,2.5,Math.atan2(q[1]-p[1],q[0]-p[0]))}
 yield
}
export const celdasTorresUsme=['1_66','1_67','2_66','2_67','2_70','3_70']
export const sitios=[]
export const sustituye=id=>torres.has(id)
export const huellasCentro=()=>null
export const murosInstitucionales=()=>{}
export const arboladoOnce=()=>{}
export async function prepararCelda(id){const [i,j]=id.split('_').map(Number);await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*150,j*256-115+b*150))))}
export function* dibujar(b,t,n,d,h,T){
 for(const [id,pisos,,r] of d[1]??[])if(torres.has(id))yield* torre(piezas(b,h,T,n,LLANO,max(...r.map(q=>h(...q)))+.16),r,pisos,ESTILO[torres.get(id)])
}
