// Gente de las calles comerciales de Fontibón y Modelia, de la plaza, de la plaza de mercado y de los parques: unos van y vienen, otros
// conversan en pareja. La mueve vendedores.js, con su tope de personas a la vez. Todos son adultos. Sitios: source/fontibon/comercio.mjs.
import {caminan,quietos,pasean,charlan,puestos,toldos,mercado} from './fontibonCallesDatos.js'
const modelos=['mujer07','hombre17','oficina06','mujer14','hombre20','mujer05','hombre07','oficinaf04','mujer04','hombre05']
export const TOPE=48
// Quien atiende bajo el parasol: del lado de la fachada, mirando a la calle.
const atienden=[...toldos.filter((_,i)=>i%2===0),...mercado.filter((_,i)=>i%2===1)].map(([x,z,g])=>({x:x-Math.sin(g)*.72,z:z+Math.cos(g)*.72,a:Math.atan2(Math.sin(g),-Math.cos(g))}))
const todos=[...[...caminan,...pasean].map((r,i)=>({x:r[0],z:r[1],a:0,modelo:modelos[i%10],ruta:r})),...[...quietos,...charlan].map(([x,z,X,Z],i)=>({x,z,a:Math.atan2(X-x,Z-z),modelo:modelos[(i*3+1)%10]})),...atienden.map((q,i)=>({...q,modelo:modelos[(i*7+3)%10]}))]
// Tope por celda: primero los que atienden, que hacen ver vivo el mercado.
const van={}
export const genteFontibon=todos.reverse().filter(q=>{const k=Math.floor((q.x+128)/256)+'_'+Math.floor((q.z+243)/256);return (van[k]=(van[k]??0)+1)<=TOPE})
/** Puestos de tinto, fruta y dulces: vendedores.js los acomoda en el andén más cercano. */
export const puestosFontibon=puestos.map(([x,z])=>({x,z,cat:'comercial'}))
