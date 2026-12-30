// Una imagen de 1024 se abre en el hilo principal al subirla a la GPU: unos 30 ms cada una en el S22, y medio segundo de carga entre todas.
// En Android éstas se abren aparte, suben apenas llegan y se sueltan. Las que index.html ya pide de antemano como imagen siguen con su
// <img>: pedirlas de otro modo las bajaría dos veces. Un iPhone también sigue igual.
import {telefono} from './telefono.js'
import {insistir} from './turnos.js'
import {soltarImagen} from './soltar.js'
export const apartes=new Set(telefono&&/Android/.test(globalThis.navigator?.userAgent)&&typeof createImageBitmap==='function'?
 'red_brick red_bricks_04 red_bricks_04N concrete_wall_004 red_brick_pavers cesped cortezas oak ash arbolado wooden_lounge lebombo granos_asfalto'.split(' ')
  .filter(k=>!document.querySelector(`link[rel=preload][href^="./${k}."]`)):[])
// Devuelve la textura, todavía sin imagen, y la función que la trae y la sube. Quien la pide le pone antes su espacio de color y su
// repetición. Sin gráficos un celular recarga la página (graficos.js): no hay que volver a traerla.
export function abrirAparte(T,renderer,url){
 const t=new T.Texture(null)
 // UNPACK_FLIP_Y no vale para un ImageBitmap: se voltea al abrirla.
 t.flipY=false;t.onUpdate=soltarImagen
 return [t,()=>insistir(async()=>{
  const r=await fetch(url)
  if(!r.ok)throw Error(url+' '+r.status)
  t.image=await createImageBitmap(await r.blob(),{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'})
  t.needsUpdate=true
  renderer.initTexture(t)
 })]
}
