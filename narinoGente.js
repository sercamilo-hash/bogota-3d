// Gente de las calles comerciales de Antonio Nariño y de sus parques: unos van y vienen por el andén, otros conversan en pareja o miran
// vitrinas. La mueve vendedores.js, con su tope de personas a la vez. Todos son adultos. Sitios: source/narino/comercio.mjs y gente.mjs.
import {caminan,quietos,puestos} from './narinoComercioDatos.js'
import {paseo,charla} from './narinoSitiosGente.js'
const modelos=['mujer07','hombre17','oficina06','mujer14','hombre20','mujer05','hombre07','oficinaf04','mujer04','hombre05']
export const TOPE=24
export const genteNarino=[...[...paseo,...caminan].map((r,i)=>({x:r[0],z:r[1],a:0,modelo:modelos[i%10],ruta:r})),...[...charla,...quietos].map(([x,z,X,Z],i)=>({x,z,a:Math.atan2(X-x,Z-z),modelo:modelos[(i*3+1)%10]}))]
/** Puestos de tinto, fruta y dulces: vendedores.js los acomoda en el andén más cercano. */
export const puestosNarino=puestos.map(([x,z])=>({x,z,cat:'comercial'}))
