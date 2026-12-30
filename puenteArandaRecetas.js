// Recetas de Puente Aranda. En los barrios de la localidad las bodegas salían como cajas lisas: aquí todo lote grande y bajo, y las
// fábricas de más de 4.000 m², se visten con la nave industrial de casasNorte.js (dientes de sierra, dos aguas, arcos, portones y muros
// pintados), y lo demás sigue con la receta de su barrio. Las celdas con comercio llevan además lo de puenteArandaComercio.js.
import {recetas as obrero} from './casasObrero.js'
import {recetas as media} from './casasMedia.js'
import {recetas as conjuntos} from './casasConjuntos.js'
import {recetas as norte} from './casasNorte.js'
import {noSonBodega} from './puenteArandaNaves.js'
import {comercial} from './puenteArandaComercio.js'
const {min,max,ceil}=Math,industria=norte.norteIndustria
// Fábricas grandes, miradas una por una en la imagen aérea: forma de la cubierta, su color y, si se conoce, el muro.
const blanca='#f4f4f0',gris='#b9b8b2',fabricas={
 2207843840:['sierra',gris,['no_fabrica','#f0e2d6']],2214118916:['aguas',blanca],2210268696:['aguas','#dcdeda'],2214118917:['aguas','#a8a9a6'],2209768960:['aguas',gris],2214090240:['aguas','#e4e4de'],
 2211280385:['aguas',blanca],2211288589:['aguas','#c4c3bd'],2213226035:['aguas',gris,['no_fabrica','#e6d6cc']],2211313166:['aguas','#a9a8a3'],2214876672:['aguas',gris],2211288590:['aguas','#a5a49f'],2216064538:['aguas',blanca],
 2209768962:['aguas',gris],2212279815:['aguas','#c9cac6'],2211284488:['aguas',blanca],2211292680:['aguas','#cfcdc6'],2213213748:['aguas','#8f908d'],2211771905:['aguas',gris],2211296780:['aguas','#a3a39e'],
 2209764864:['aguas',gris],2212271639:['aguas','#7f9fb8'],2211288587:['aguas','#e9e8e2'],2209768961:['aguas',gris],2211284491:['aguas','#aeada8'],2211780096:['aguas','#a5a5a1'],2209768967:['aguas',gris],
 2209764884:['aguas',blanca],2211280392:['aguas','#a39a90'],2211788310:['aguas',gris],2208298508:['aguas','#e6e4db'],2214872577:['aguas',gris],2208802306:['sierra','#a98a7e',['no_fabrica','#e6d6cc']],2208806400:['aguas','#cfcdc6'],2208310786:['sierra','#c4c3bd'],2208323073:['aguas','#cfcdc6']
}
// La nave de casasNorte.js para en nueve vanos: en una cuadra entera quedaban aguas de 25 m. Aquí van los que caben.
const nave={...industria,vestir(q,c){
 industria.vestir.call(this,q,c);const N=q.nave;if(!N||c.lote<4000)return
 let a=1e9,b=-1e9,d=1e9,e=-1e9;for(const [x,z] of c.predio[3]){a=min(a,x);b=max(b,x);d=min(d,z);e=max(e,z)}
 N.tope=min(24,ceil(max(b-a,e-d)/11));const F=fabricas[c.predio[0]];if(!F)return
 N.forma=F[0];N.tinte=F[1];N.teja=F[1]===blanca?'zinc':'no_cubierta';N.vano=F[0]==='sierra'?11:15;N.monte=F[0]==='sierra'?2.1:1.7;N.lamina=null
 if(F[2])q.alto=q.bajo=q.muro=F[2]
}}
const mixta=B=>({...B,familia:[...new Set([B.familia??'','-norte'].flat())],
 vestir(q,c){(q.tipo==='bodega'&&!noSonBodega.has(c.predio[0])?nave:B).vestir?.call(this,q,c)},
 frente(c){return (c.q.nave?nave:B).frente?.call(this,c)},
 casa(c){return (c.q.nave?nave:B).casa?.call(this,c)}})
const base={paTaller:mixta(obrero.obTaller),paKennedy:mixta(obrero.obKennedy),paMandalay:mixta(media.mediaMandalay),paConjuntos:mixta(conjuntos.conjuntos),paPopular:mixta(conjuntos.conjuntosPopular)}
export const recetas={...base,paIndustria:nave,paIndustriaCalle:comercial(nave)}
for(const k in base)recetas[k+'Calle']=comercial(base[k])
