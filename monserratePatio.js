// Terraza de ladrillo de la estación de abajo de Monserrate: gradas curvas entre las dos casas y el andén de la
// Circunvalar. Módulo puro: oro.js la dibuja y subidaMonserrate.js pone el mismo piso bajo los pies.
const {hypot,max,min}=Math
export const CENTRO=[2958.6,7725.2],AROS=[0,2.6,4.1,5.4,6.7,8,9.3,10.6,11.9,13.2,14.5,16.5,19]
// Contra la casa larga, contra la auxiliar, hasta el andén y hasta donde termina la casa: positivo es adentro.
export const lados=[p=>(p[0]-2962.8)*.852+(p[1]-7713)*.523-.06,p=>(p[1]-7723.3)*.747-(p[0]-2959.6)*.664-.06,p=>7736-.045*(p[0]-2949)-p[1],p=>2976-p[0]]
export const caja={x0:2946,x1:2977,z0:7718,z1:7737}
export const enPatio=(x,z)=>x>caja.x0&&x<caja.x1&&z>caja.z0&&z<caja.z1&&lados.every(f=>f([x,z])>0)
// Lo que la terraza va por encima del relieve: cada huella queda más a nivel que el cerro y termina en su contrahuella.
export function realce(x,z){
 const r=hypot(x-CENTRO[0],z-CENTRO[1]);let i=1;while(i<AROS.length-1&&r>AROS[i])i++
 return .3+(i>1&&i<11?.12*max(0,min(1,(r-AROS[i-1])/(AROS[i]-AROS[i-1]))):0)
}
export const capaPatio=altura=>({...caja,piso:(x,z,y)=>{if(!enPatio(x,z))return null;const h=altura(x,z)+realce(x,z);return Math.abs(h-y)>.45?null:h},choca:()=>false})
