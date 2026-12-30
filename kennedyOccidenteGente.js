// Gente de la plaza Las Flores, de las calles comerciales y de los parques (la mueve vendedores.js, con su tope de personas a la vez): quien atiende cada parasol, del
// lado del sardinel, y algunos compradores por el andén. a: rumbo del cuerpo (sen, cos).
import {ventas} from './kennedyOccidenteDatos.js'
import {gente,puestos} from './kennedyOccidenteCalles.js'
const {cos,sin,atan2,PI}=Math
const venden=['mujer07','hombre20','mujer14','hombre17','mujer04','hombre05','mujer11','hombre07'],compran=['oficina06','mujer05','oficinaf04','hombre03','mujer09']
export const genteFlores=ventas.flatMap(([x,z,f],i)=>{
 const p=(u,v)=>({x:x+u*cos(f)-v*sin(f),z:z+u*sin(f)+v*cos(f)}),l=[]
 if(i%4!==3)l.push({...p(.3,.8),a:PI-f,modelo:venden[i*3%8],gesto:['atiende','arma','ofrece'][i%3]})
 if(i%3===1)l.push({...p(-.2,-1.15),a:-f,modelo:compran[i%5],gesto:i%2?'escoge':'lleva'})
 return l
})
// Los de la calle y los del parque: unos caminan de ida y vuelta, otros conversan de pie. Todos son adultos.
const andan=['mujer05','hombre17','oficina06','mujer14','hombre07','mujer07','oficinaf04','hombre20','mujer09','hombre03','mujer11','hombre05']
export const genteKennedy=[...genteFlores,...gente.map((g,i)=>g.length===4?{x:g[0],z:g[1],a:0,modelo:andan[i*5%12],ruta:g}:{x:g[0],z:g[1],a:atan2(g[2]-g[0],g[3]-g[1]),modelo:andan[(i*5+2)%12]})]
/** Puestos de tinto, fruta y dulces: vendedores.js los acomoda en el andén más cercano. */
export const puestosKennedy=puestos.map(([x,z])=>({x,z,cat:'comercial'}))
