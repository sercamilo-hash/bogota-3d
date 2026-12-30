// El Porvenir, El Recreo, Las Margaritas y San Bernardino: entre las casas del barrio van más de doscientos conjuntos cerrados de
// bloques repetidos. Aquí cada conjunto se viste entero de un solo ladrillo y una sola cubierta; lo de afuera sigue con la receta
// del barrio. Los linderos salen de source/bosaOccidente/conjuntos.mjs.
import {popular,porvenir} from './casasBase.js'
import {deConjunto} from './casasConjuntos.js'
import {recetas as plana} from './casasPlana.js'
import {conjuntos} from './bosaOccidenteConjuntos.js'
import {comercial} from './bosaOccidenteComercio.js'
const {min,max,floor}=Math
const lonas=['#ffffff','#ffffff','#b9b6b0','#7fa6dc','#d8785a'],G=128,rejilla=new Map()
conjuntos.forEach(([tono,...xz],k)=>{
 let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<xz.length;i+=2){a=min(a,xz[i]);b=max(b,xz[i]);c=min(c,xz[i+1]);d=max(d,xz[i+1])}
 const o={k:k+1,xz,...lonas[tono]==='#ffffff'?{}:{lona:lonas[tono]}}
 for(let i=floor(a/G);i<=floor(b/G);i++)for(let j=floor(c/G);j<=floor(d/G);j++){const q=i+'_'+j;(rejilla.get(q)??rejilla.set(q,[]).get(q)).push(o)}
})
// El conjunto que contiene un punto, o undefined.
export function lugar(x,z){
 return rejilla.get(floor(x/G)+'_'+floor(z/G))?.find(({xz:r})=>{
  let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])s=!s
  return s
 })
}
const conjunto={lugar,casas:[0,1,1,1,0],retoque:.34,series:[[['ladrillo',4],['blanca',1]],[['ladrillo',5],['cafe',2]]],bloques:[['salmon',6],['tolete',5],['arena',2],['franjas',2]]}
// Las Margaritas y Alameda de San José: las casas de alrededor tienen receta propia y sólo cambia lo de adentro de los linderos.
const patio=plana.planaPatio
const enPatio={...patio,familia:[patio.familia,'-conjuntos'],conjunto,
 vestir(q,o){let x=0,z=0;for(const p of o.predio[3]){x+=p[0]/o.predio[3].length;z+=p[1]/o.predio[3].length}return (lugar(x,z)?deConjunto:patio).vestir.call(this,q,o)},
 frente(c){return (c.q.co?deConjunto:patio).frente.call(this,c)},
 casa(c){return (c.q.co?deConjunto:patio).casa.call(this,c)}}
const base={
 porvenirConjuntos:{...porvenir,...deConjunto,familia:'-conjuntos',conjunto},
 bosaConjuntos:{...popular,...deConjunto,familia:'-conjuntos',conjunto},
 patioConjuntos:enPatio
}
// Las celdas por donde pasa una calle comercial llevan además lo suyo (bosaOccidenteComercio.js).
export const recetas={...base}
for(const [k,B] of Object.entries({porvenir,bosa:popular,...base}))recetas[k+'Calle']=comercial(B)
