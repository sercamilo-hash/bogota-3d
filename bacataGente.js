// Gente y ventas del BD Bacatá: el andén de la 19, la Quinta, la puerta de la 20 y la plazoleta del pasaje. Todos adultos. Los
// modelos y los topes son de vendedores.js; el sitio exacto es supuesto.
const {PI}=Math,ox=1884.45,oz=7949.1,g=.068
const M=(u,v)=>[ox+u-g*v,oz+v+g*u]
const puesto=(u,v,fija,cat,peso=4)=>{const [x,z]=M(u,v);return {x,z,fija:fija+g,cat,peso}}
export const puestosBacata=[puesto(24.5,71,0,'comercial'),puesto(47,70.9,0,'comercial'),puesto(58,70.8,0,'parque'),puesto(16,-9.6,PI,'comercial'),puesto(14.5,30.5,PI/2,'comercial'),puesto(31,24.5,0,'parque')]
const pasan=['oficinaf04','hombre12','mujer05','oficina06','mujer09','hombre03','mujer08','hombre17','oficinaf01','hombre07','mujer14','hombre04']
const camina=(a,b,i)=>{const [x,z]=M(...a),q=M(...b);return {x,z,a:0,modelo:pasan[i%12],ruta:[x,z,...q]}}
const quieto=(p,hacia,i)=>{const [x,z]=M(...p),[X,Z]=M(...hacia);return {x,z,a:Math.atan2(X-x,Z-z),modelo:pasan[(i*5+2)%12]}}
export const genteBacata=[
 camina([33.8,72],[33.8,44],0),camina([12,68.3],[62,67.4],1),camina([60.6,66],[14,66.6],2),camina([35.6,45],[24.6,20.5],3),camina([23.6,17],[23.6,-8],4),camina([66.4,58],[60,12],5),
 camina([59.8,18],[64.8,52],6),camina([7,-8],[52,-8.2],7),camina([10,27],[35,34],8),
 quieto([29.2,66.6],[34,67],0),quieto([28.8,68],[29.4,66.6],1),quieto([38.9,65.6],[36,70],2),quieto([19.6,-6.6],[24,-7],3),quieto([28,-6.4],[24,-9],4),quieto([20,31],[14.5,30.5],5),quieto([31,27],[31,24.5],6),quieto([33.4,27.2],[31,27],7)
]
