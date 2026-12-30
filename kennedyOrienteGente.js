// Gente del oriente de Kennedy: las ocho calles comerciales, el estadio de Techo, las canchas y los parques. La mueve vendedores.js,
// con su tope de personas a la vez. Todos son adultos. Los puntos salen de source/kennedyOriente/calles.mjs.
import {gente,puestos} from './kennedyOrienteCalles.js'
const andan=['mujer05','hombre17','oficina06','mujer14','hombre07','mujer07','oficinaf04','hombre20','mujer09','hombre03','mujer11','hombre05']
export const genteOriente=gente.map((g,i)=>g.length===4?{x:g[0],z:g[1],a:0,modelo:andan[i*5%12],ruta:g}:{x:g[0],z:g[1],a:Math.atan2(g[2]-g[0],g[3]-g[1]),modelo:andan[(i*5+2)%12]})
/** Puestos de tinto, fruta y dulces: vendedores.js los acomoda en el andén más cercano. */
export const puestosOriente=puestos.map(([x,z])=>({x,z,cat:'comercial'}))
