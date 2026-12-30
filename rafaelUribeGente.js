// Gente de las calles comerciales, de los parques y de las glorietas de Rafael Uribe Uribe: unos van y vienen, otros conversan en pareja.
// La mueve vendedores.js, con su tope de personas a la vez. Todos son adultos. Sitios: source/rafaelUribe/comercio.mjs.
import {caminan,quietos,puestos} from './rafaelUribeCalles.js'
const modelos=['hombre17','mujer07','mujer14','oficina06','hombre20','mujer05','oficinaf04','hombre07','mujer04','hombre05']
export const TOPE=22
export const genteUribe=[...caminan.map((r,i)=>({x:r[0],z:r[1],a:0,modelo:modelos[i%10],ruta:r})),...quietos.map(([x,z,X,Z],i)=>({x,z,a:Math.atan2(X-x,Z-z),modelo:modelos[(i*3+1)%10]}))]
/** Puestos de tinto, fruta y dulces: vendedores.js los acomoda en el andén más cercano. */
export const puestosUribe=puestos.map(([x,z])=>({x,z,cat:'comercial'}))
