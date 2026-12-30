// Recetas de casas alrededor de Colina Campestre: a cada una se le suma el vestido parejo de los conjuntos cerrados (un solo acabado y
// la cubierta que se ve en la aérea) y, donde pasa una calle comercial, lo de colinaComercio.js. Las celdas las reparte
// source/colinaConjuntos/recetas.py; los linderos salen de source/colinaConjuntos/datos.py.
import {recetas as conjuntos,deConjunto} from './casasConjuntos.js'
import {recetas as media} from './casasMedia.js'
import {recetas as norte} from './casasNorte.js'
import {recetas as ladera} from './casasLadera.js'
import {casas} from './colinaCasasDatos.js'
import {comercial} from './colinaComercio.js'
import {conDiecinueve} from './colinaCedritos.js'
const {min,max,floor}=Math,G=128,rejilla=new Map(),lonas=['#ffffff','#d8785a','#8fb59a','#7fa6dc','#ffffff']
casas.forEach(([techo,xz],k)=>{
 let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<xz.length;i+=2){a=min(a,xz[i]);b=max(b,xz[i]);c=min(c,xz[i+1]);d=max(d,xz[i+1])}
 const o={k:k+701,xz,techo,...techo?{lona:lonas[techo]}:{}}
 for(let i=floor(a/G);i<=floor(b/G);i++)for(let j=floor(c/G);j<=floor(d/G);j++){const q=i+'_'+j;(rejilla.get(q)??rejilla.set(q,[]).get(q)).push(o)}
})
// El conjunto que contiene un punto, o undefined.
export function lugar(x,z){
 return rejilla.get(floor(x/G)+'_'+floor(z/G))?.find(({xz:r})=>{
  let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])s=!s
  return s
 })
}
const centro=r=>{let x=0,z=0;for(const p of r){x+=p[0]/r.length;z+=p[1]/r.length}return [x,z]}
// Donde la receta ya arma bloques e hileras (conjuntos), todo el conjunto comparte serie y cubierta; lo de afuera sigue igual.
const enConjuntos=B=>{
 const conjunto={...B.conjunto,lugar}
 return {...B,vestir(q,o){return lugar(...centro(o.predio[3]))?deConjunto.vestir.call({...B,conjunto},q,o):B.vestir.call(this,q,o)}}
}
// En las demás, un acabado y una cubierta por conjunto encima de la receta del barrio: ladrillo, o pañete crema si el lindero cae así.
const LADRILLOS=['#ffffff','#fff1e4','#f2e6dc'],CLAROS=['#e9e4d6','#e2ddcf','#efe9dc'],techos=[null,['teja','#ffffff'],['eternit','#a9c79a'],['eternit','#7fa6d6'],['eternit','#f2efe8']]
export function vestirParejo(q,{pisos,lote,predio}){
 const l=lugar(...centro(predio[3]));if(!l)return
 const claro=l.k%5===0,a=claro?['panete',CLAROS[l.k%3]]:['tolete',LADRILLOS[l.k%3]]
 Object.assign(q,{alto:a,bajo:a,muro:a,abajo:a[1],comercio:0,zocalo:null,vuelo:0,cobertizo:false,uso:.96,sucio:.95,conjunto:l.k})
 if(l.techo){[q.techo,q.lona]=techos[l.techo];q.alerito=q.techo==='teja'}
 // Una hilera entera de casas venía como bodega: es vivienda, con sus ventanas por piso.
 if(q.tipo!=='bloque')q.tipo=lote>300||pisos>3?'bloque':a[0]
}
const parejo=B=>({...B,vestir(q,o){B.vestir?.call(this,q,o);vestirParejo(q,o)}})
const bases={conjuntos:enConjuntos(conjuntos.conjuntos),mediaAlta:parejo(media.mediaAlta),mediaNiza:parejo(media.mediaNiza),mediaChico:parejo(media.mediaChico),mediaModelia:parejo(media.mediaModelia),
 nortePrado:parejo(norte.nortePrado),norteJardin:parejo(norte.norteJardin),norteNiza:norte.norteNiza,laderaNorte:parejo(ladera.laderaNorte),conjuntosPopular:enConjuntos(conjuntos.conjuntosPopular)}
export const recetas={}
for(const k in bases){recetas[k+'Colina']=bases[k];recetas[k+'Calle']=comercial(bases[k],k==='norteNiza'?norte.nortePrado:k==='mediaAlta'||k==='conjuntos'?media.mediaModelia:bases[k])}
// Cedritos: la Carrera 19 y el occidente de la 140.
for(const k of ['mediaAlta','mediaModelia','conjuntos'])recetas[k+'Cedritos']=conDiecinueve(bases[k])
