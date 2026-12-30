// Gente de las calles de comercio del sur de Usme (la mueve vendedores.js, con su tope de personas a la vez): quien atiende cada
// puesto, del lado del sardinel, quien compra y quien pasa por el andén. a: rumbo del cuerpo (sen, cos).
import {ventas,sinGente,caminan,quietos} from './usmeSurCalleDatos.js'
const {cos,sin,PI,atan2}=Math
// Ancho y fondo de cada puesto: ropa, fruta, accesorios, comida y mesa de ropa bajo la polisombra.
export const medidas=[[2.3,1.25],[1.9,.95],[1.3,.8],[1.7,.9],[2.2,.85]]
const venden=['mujer07','hombre20','mujer14','hombre17','mujer04','hombre05','mujer11','hombre07'],compran=['oficina06','mujer05','oficinaf04','hombre03','mujer09','hombre12']
const fuera=new Set(sinGente)
export const claveGente=q=>q.x.toFixed(1)+','+q.z.toFixed(1)
export const candidatos=ventas.flatMap(([x,z,f,que],i)=>{
 const [w,l]=medidas[que],p=(u,v)=>({x:x+u*cos(f)-v*sin(f),z:z+u*sin(f)+v*cos(f)}),s=[]
 // En el de ropa se atiende a un lado de la carpa; en los demás, detrás de la mesa si cabe antes del sardinel.
 if(i%5!==4)s.push({...p(-w/2-.4,-.15),a:PI/2-f,modelo:venden[i*3%8],gesto:['atiende','arma','ofrece'][i%3]})
 if(i%3===1)s.push({...p(.25,-l/2-.62),a:-f,modelo:compran[i%6],gesto:i%2?'escoge':'lleva'})
 // Uno que pasa: de un puesto al otro, a paso de andén.
 if(i%4===2){const a=p(-3.2,-l/2-1.05),b=p(3.2,-l/2-1.05);s.push({x:a.x,z:a.z,a:atan2(b.x-a.x,b.z-a.z),modelo:compran[(i+2)%6],ruta:[a.x,a.z,b.x,b.z]})}
 return s
})
// Sin quien quedaría en la calzada, contra un muro o dentro de otro puesto.
const todos=[...compran,...venden]
export const genteUsme=[...candidatos.filter(q=>!fuera.has(claveGente(q))),...caminan.map((r,i)=>({x:r[0],z:r[1],a:0,modelo:todos[i*5%14],ruta:r})),...quietos.map(([x,z,X,Z],i)=>({x,z,a:atan2(X-x,Z-z),modelo:todos[(i*3+1)%14]}))]
