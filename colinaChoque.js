// En archivo propio, no en colina.js: colinaCentro.js y colinaNorte.js pueden llegar a una partida abierta desde antes de publicar, que ya
// tiene cargado el colina.js viejo, sin esta función.
import {estilosCierre} from './colina.js'
const {hypot,atan2}=Math
// Choque de un tramo de cierre. El seto crece hacia adentro de la reja, casi un metro: choca entero.
export function chocarCierre(rect,[e,x,z,X,Z]){
 const l=hypot(X-x,Z-z)||1,{s,r}=estilosCierre[e],o=s?r?-.48:-.15:0,u=(X-x)/l,v=(Z-z)/l
 rect((x+X)/2+v*o,(z+Z)/2-u*o,l,s?r?1.07:.9:.3,atan2(Z-z,X-x),0,false)
}
