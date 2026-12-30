// Gente de las calles comerciales y de los parques de Engativá occidental: unos van y vienen, otros conversan en pareja. La mueve
// vendedores.js, con su tope de personas a la vez. Todos son adultos. Sitios: source/engativa/comercio.mjs.
import {caminan,quietos,pasean,charlan,puestos,bolardos} from './engativaComercioDatos.js'
const modelos=['hombre07','mujer14','mujer07','hombre17','oficina06','mujer05','hombre20','mujer04','hombre05','oficinaf04']
export const TOPE=30
export const genteEngativa=[...[...caminan,...pasean].map((r,i)=>({x:r[0],z:r[1],a:0,modelo:modelos[i%10],ruta:r})),...[...quietos,...charlan].map(([x,z,X,Z],i)=>({x,z,a:Math.atan2(X-x,Z-z),modelo:modelos[(i*3+1)%10]}))]
/** Puestos de tinto, fruta y dulces: vendedores.js los acomoda en el andén más cercano. */
export const puestosEngativa=puestos.map(([x,z])=>({x,z,cat:'comercial'}))
export {bolardos}
