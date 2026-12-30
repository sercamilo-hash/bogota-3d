// Portal de la 80 y su plazoleta: junta el acceso (portal80Acceso.js) y lo que lo rodea (portal80Plaza.js).
import {CELDA,choques,dibujarAcceso} from './portal80Acceso.js'
import {contiene,recortar} from './portal80Plano.js'
import {CELDAS,NAVES,PATIO_N,PATIO_S,PORTICO,patasPortico,buses,choquesPlaza,dibujarPlaza,materas,palmas,prepararCelda} from './portal80Plaza.js'
const {hypot}=Math
export {prepararCelda}
const propios=new Set([...NAVES.map(q=>q[0]),PORTICO.predio])
export const sustituye=predio=>propios.has(predio)
// Bajo el pórtico pasan los buses: chocan las columnas y no la huella del catastro.
export const huellasCentro=predio=>predio===PORTICO.predio?patasPortico.map(([x,z])=>[[x-.2,z-.2],[x+.2,z-.2],[x+.2,z+.2],[x-.2,z+.2]]):undefined
export function murosInstitucionales(id,rect){if(id===CELDA)choques(rect);choquesPlaza(id,rect)}
export function arboladoOnce(id,d){
 if(!CELDAS.includes(id)||d[2].some(z=>z[3]==='portal80'))return
 for(const p of [PATIO_N,PATIO_S]){
  d[3]=d[3].filter(([x,z])=>!contiene(p,x,z));const q=recortar(p,id);if(q)d[2].push([5,q,'asfalto','portal80'])
 }
 // Lote de recebo entre el patio sur y la Carrera 96, que salía como losa, y el parqueadero angosto de su costado.
 for(const [p,piso] of [[[[-7252,119],[-7166.5,108],[-7185.5,262],[-7186,269],[-7246,284],[-7252.5,268.5],[-7255.9,186]],'recebo'],[[[-7268.6,113.5],[-7279.9,118.7],[-7293,125.5],[-7279.7,174.7],[-7279.4,277.6],[-7268.5,290],[-7253.3,290],[-7252.5,268.5],[-7255.9,185.9]],'asfalto']]){const q=recortar(p,id);if(q)d[2].push([5,q,piso,'portal80'])}
 d[3]=d[3].filter(([x,z])=>hypot(x+7440.1,z+234.4)>11.8&&!materas.some(m=>hypot(x-m[0],z-m[1])<2.2)&&!buses.some(b=>Math.abs(x-b[0])<14&&Math.abs(z-b[1])<14&&hypot(x-b[0],z-b[1])<3))
 if(id===CELDA)for(const [x,z] of palmas)d[3].push([x,z,9,6])
 d[2].push([5,[],'mapa','portal80'])
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!CELDAS.includes(t.id))return
 if(t.id===CELDA)yield* dibujarAcceso(b,n,altura,T)
 yield* dibujarPlaza(b,t.id,n,altura,T,mats)
}
