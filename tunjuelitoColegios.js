// Colegios distritales de El Tunal, El Carmen, San Benito y Tunjuelito: aulas con ventanas corridas, cubiertas de lámina del color
// que tiene cada una, patio de concreto y canchas pintadas. Datos: source/parqueTunal/colegios.mjs.
import {marco,piezas,celdaDe,BRI} from './hitosOccidentePiezas.js'
import {altura,cargarPagina} from './relieve.js'
import {tramos} from './ciudadTunal.js'
import {llano,tablero} from './parqueTunal.js'
import {colegios} from './tunjuelitoColegiosDatos.js'
const {max,min,round,abs,hypot,cos,sin,PI}=Math
const CERO=marco(0,0,1,0),PISO=3.2
const deCelda=new Map(),poner=(c,e)=>(deCelda.get(c)??deCelda.set(c,[]).get(c)).push(e)
for(const s of colegios){for(const p of s.predios)poner(p[1],['aula',p,s.muro]);poner(celdaDe(s.patio[0]),['patio',s]);for(const c of s.canchas)poner(celdaDe([c[1],c[2]]),['cancha',c])}
export const celdasColegios=[...deCelda.keys()],prediosColegios=new Map(colegios.flatMap(s=>s.predios.map(p=>[p[0],p])))
export const sustituye=id=>prediosColegios.has(id)
export async function prepararCelda(id){const [i,j]=id.split('_').map(Number);await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*150,j*256-115+b*150))))}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
// Ningún árbol ni sendero suelto sobre el patio y las canchas.
export function arboladoOnce(id,d){for(const s of colegios)if(d[3].some(([x,z])=>hypot(x-s.patio[0][0],z-s.patio[0][1])<150))d[3]=d[3].filter(([x,z])=>!dentro(s.patio,x,z)&&!s.canchas.some(([,a,b,,L])=>hypot(a-x,b-z)<L*.55))}
function* aula(b,n,T,ring,[id,,pisos,cubierta],muro){
 // El relieve trae lomos sueltos bajo algunos bloques: manda la cota de la mitad de las esquinas y el muro baja hasta la más honda.
 const cotas=ring.map(p=>altura(...p)).sort((a,b)=>a-b),base=cotas[cotas.length>>1]+.18,k=piezas(b,altura,T,n,CERO,base),H=pisos*PISO+.5,B=min(-1,cotas[0]-base-.5),claro='#dcd6c8'
 const r=ring.reduce((s,[a,c],i)=>{const [d,e]=ring[(i+1)%ring.length];return s+a*e-d*c},0)>0?[...ring].reverse():ring,grande=pisos===1&&r.length<7&&abs(r.reduce((s,[a,c],i)=>{const [d,e]=r[(i+1)%r.length];return s+a*e-d*c},0))/2>350
 for(let i=0;i<r.length;i++){
  const f=k.cara(r[i],r[(i+1)%r.length]),L=f.L;f.pa(BRI,muro,0,B,L,H-B)
  if(L<3)continue
  f.pa('cement',claro,0,H-.42,L,.42,.06)
  if(grande){f.pa('solid','#56646b',.8,H-1.7,L-1.6,.95,.05);if(L>14)f.pa('solid','#4c6a86',L/2-1.8,-.1,3.6,2.7,.06);continue}
  for(let p=0;p<pisos;p++){
   const y=p*PISO+1;f.pa('cement',claro,0,y-.16,L,.14,.09)
   if(!n){f.pa('solid','#4f5d64',.6,y,L-1.2,1.35,.03);continue}
   const N=max(1,round(L/3.4)),w=L/N
   for(let j=0;j<N;j++){if(!p&&(j*7+i*3+id)%9===4){f.pa('solid','#4c6a86',j*w+w/2-.55,-.1,1.1,2.25,.06);continue}if(n===2)f.vidriera(j*w+.35,y,w-.7,1.35,.04,2.2,1.5,'#e0ddd2',0x46555d);else f.pa('solid','#4f5d64',j*w+.35,y,w-.7,1.35,.04)}
   if(n===2&&L>30&&p%2)yield
  }
  yield
 }
 // Cubierta: placa y, encima, la lámina a dos aguas que sigue el bloque.
 k.tapa(r,H,'solid',cubierta);yield
 const cara=(l,c)=>{const q=l.map(([p,y])=>k.P(p[0],p[1],y)),ny=(q[1][2]-q[0][2])*(q[2][0]-q[0][0])-(q[1][0]-q[0][0])*(q[2][2]-q[0][2]);b.face('solid',ny<0?[...q].reverse():q,c)}
 for(const {p,h} of tramos(ring)){const s=min(1.9,h*.62),osc='#'+[1,3,5].map(i=>round(parseInt(cubierta.slice(i,i+2),16)*.9).toString(16).padStart(2,'0')).join('')
  for(let i=1;i<p.length;i++){const [A,E,D]=p[i-1],[C,F,G]=p[i];cara([[A,H],[C,H],[F,H+s],[E,H+s]],cubierta);cara([[D,H],[G,H],[F,H+s],[E,H+s]],osc)}
  for(const [A,E,D] of [p[0],p.at(-1)]){const q=[k.P(...A,H-.02),k.P(...D,H-.02),k.P(...E,H+s-.03)];b.face('solid',q,claro);b.face('solid',[...q].reverse(),claro)}yield}
}
const PINTA={gris:['#a3a49f','#e2e0d6'],verde:['#4f7f6a','#e6e4d8'],azul:['#4a5fa0','#e6e4d8'],negra:['#5d6164','#d9b13c'],futbol:['#4c7a50','#e9e9e2']}
function* cancha(b,n,T,[tipo,x,z,a,L,W]){
 const k=llano(b,n,T,x,z,a),[c,l]=PINTA[tipo],U=L/2-.8,V=W/2-.8;k.piso(-L/2,L/2,-W/2,W/2,c,tipo==='futbol'?'grass':'cement',.245,5);yield
 if(!n)return
 if(tipo==='azul'||tipo==='verde')for(const s of [-1,1])k.piso(min(s*U,s*(U-4.6)),max(s*U,s*(U-4.6)),-2.2,2.2,tipo==='azul'?'#b0483e':'#3d5f94','cement',.27,5)
 k.marca(-U,U,-V,V,.07,l);k.raya(0,-V,0,V,.07,l);k.arco(0,0,1.8,0,2*PI,n===2?14:8,.07,l)
 for(const s of [-1,1]){k.raya(s*U,-2.2,s*(U-4.6),-2.2,.07,l);k.raya(s*(U-4.6),-2.2,s*(U-4.6),2.2,.07,l);k.raya(s*(U-4.6),2.2,s*U,2.2,.07,l);if(tipo!=='futbol')tablero(k,s*U,s)}
 yield
}
export function murosInstitucionales(id,rect){for(const [t,c] of deCelda.get(id)??[])if(t==='cancha'&&c[0]!=='futbol')for(const s of [-1,1]){const u=s*(c[4]/2+.5);rect(c[1]+u*cos(c[3]),c[2]+u*sin(c[3]),.3,.3,c[3],0,false)}}
export function* dibujar(b,t,n,d,h,T){
 for(const [tipo,...e] of deCelda.get(t.id)??[]){
  if(tipo==='aula'){const p=d[1].find(q=>q[0]===e[0][0]);if(p)yield* aula(b,n,T,p[3],...e)}
  else if(tipo==='patio'){const k=piezas(b,altura,T,n,CERO,0);k.pisoLibre(e[0].patio,'#b3b1a8','cement',.2,8);yield}
  else yield* cancha(b,n,T,...e)
  yield
 }
}
