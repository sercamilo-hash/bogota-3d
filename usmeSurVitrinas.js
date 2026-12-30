// Carga la lámina de vitrinas de oficio sólo en las cuadras de comercio del sur de Usme (usmeSurComercio.js), no en todo el barrio.
import {prepararFamilias} from './casasPopulares.js'
export const prepararCelda=()=>prepararFamilias(['-vitrinas']).catch(e=>console.warn('Sin vitrinas',e))
export const sustituye=()=>false
export function* dibujar(){}
