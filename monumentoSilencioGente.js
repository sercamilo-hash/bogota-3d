// Los pocos visitantes adultos del Monumento al Silencio. Los mueve vendedores.js, con su tope de personas a la vez.
import {aMundo} from './monumentoSilencioDatos.js'
// Quieto en (l, r) mirando hacia (L, R), en los ejes de la losa.
const quieto=(l,r,L,R,modelo)=>{const [x,z]=aMundo(l,r),[X,Z]=aMundo(L,R);return {x,z,a:Math.atan2(X-x,Z-z),modelo}}
export const genteSilencio=[
 // Dos frente a la ciudad, una mirando las torres desde el prado y otra al otro lado.
 quieto(1.6,-7.2,1.2,-30,'mujer07'),quieto(.3,-7.4,.8,-30,'hombre17'),quieto(10.5,3.4,0,0,'mujer05'),quieto(-3.6,8.2,0,0,'hombre07'),
 // Una que sube y baja por el sendero.
 {x:2283.7,z:6122,a:0,modelo:'mujer14',ruta:[2283.7,6122,2280,6110.4]}
]
