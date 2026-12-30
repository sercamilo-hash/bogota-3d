// Gente de las calles comerciales, de la plaza San Juan Diego y de los parques del occidente de Bosa: unos van y vienen, otros
// conversan en pareja. La mueve vendedores.js, con su tope de personas a la vez. Todos son adultos. Sitios: comercio.mjs.
import {caminan,quietos,pasean,charlan,puestos,bolardos} from './bosaOccidenteComercioDatos.js'
const modelos=['mujer07','hombre17','oficina06','mujer14','hombre20','mujer05','hombre07','oficinaf04','mujer04','hombre05']
export const TOPE=24
export const genteOccidente=[...[...caminan,...pasean].map((r,i)=>({x:r[0],z:r[1],a:0,modelo:modelos[i%10],ruta:r})),...[...quietos,...charlan].map(([x,z,X,Z],i)=>({x,z,a:Math.atan2(X-x,Z-z),modelo:modelos[(i*3+1)%10]}))]
/** Puestos de tinto, fruta y dulces: vendedores.js los acomoda en el andén más cercano. */
export const puestosOccidente=puestos.map(([x,z])=>({x,z,cat:'comercial'}))
export {bolardos}
