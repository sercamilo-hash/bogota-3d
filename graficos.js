// En iPhone el sistema puede quitarle los gráficos a la página: al empezar, si la anterior todavía no los devolvió, o jugando.
// Entonces crear el renderizador falla y no hay nada que arreglar por dentro: se espera un momento y se carga otra vez, dos
// veces como mucho, para no quedar dando vueltas. En computador, una vez, y sólo mientras carga: jugando, Three recupera el
// contexto solo.
import {telefono} from './telefono.js'
const CLAVE='ciudad3d.graficos',VECES=2,VENTANA=1800000,JUGADO=180000
export {telefono as movil}
// Cuántas recargas van desde la última vez que se pudo jugar tres minutos. Devuelve si se puede otra, y la anota. Con una
// ventana de tres minutos, un celular que tarda más de uno en caerse no agotaba nunca la cuenta.
const almacen=()=>{try{return globalThis.sessionStorage}catch{}}
export function otraVez(guardar=almacen(),ahora=Date.now(),veces=VECES,clave=CLAVE){
 let van=[]
 try{van=(JSON.parse(guardar.getItem(clave))||[]).filter(t=>ahora-t<VENTANA&&t<=ahora)}catch{}
 if(van.length>=veces)return false
 // Sin dónde anotar no se recarga: podría no parar nunca.
 try{guardar.setItem(clave,JSON.stringify([...van,ahora]))}catch{return false}
 return true
}
// Después de una caída Chrome le niega los gráficos al sitio durante dos minutos (casi todas las aperturas negadas al empezar, un
// cuarto pasados dos minutos y medio). Se anota la hora para esperar, en vez de decir que el navegador no sirve.
const CAIDA='ciudad3d.caida',ESPERA='ciudad3d.espera',PAUSA=130000
const deTodas=()=>{try{return globalThis.localStorage}catch{}}
export function anotarCaida(guardar=deTodas(),ahora=Date.now()){try{guardar.setItem(CAIDA,ahora)}catch{}}
// Cuando el navegador niega los gráficos: false si no hubo una caída en la última media hora. Si la hubo, avisar(s) recibe cada segundo
// los que faltan y al final se recarga; avisar(0) es que no se espera más y toca al jugador. Se espera una sola vez: a quien se le
// caen siempre, o se los siguen negando después, repetir la cuenta sólo lo dejaba dando vueltas.
export function esperarGraficos(avisar,guardar=deTodas()){
 let hace=NaN
 try{hace=Date.now()-guardar.getItem(CAIDA)}catch{}
 if(!(hace>=0&&hace<VENTANA))return false
 if(hace>=PAUSA||!otraVez(undefined,undefined,1,ESPERA)){avisar(0);return true}
 // El plazo queda fijo: la caída de otra pestaña no lo alarga.
 const fin=Date.now()+PAUSA-hace
 const contar=()=>{
  const s=Math.ceil((fin-Date.now())/1000)
  if(s>0){avisar(s);setTimeout(contar,1000);return}
  if(globalThis.navigator?.onLine!==false)return location.reload()
  // Sin red, recargar cambia el juego por la página de error del navegador.
  avisar(0);addEventListener('online',()=>location.reload(),{once:true})
 }
 contar()
 return true
}
let saliendo=false,volviendo=false,dentro=false
// juego.js avisa al quitar la pantalla de carga.
globalThis.addEventListener?.('juego-listo',()=>{
 dentro=true
 setTimeout(()=>{try{sessionStorage.removeItem(CLAVE)}catch{}},JUGADO)
})
export function volver(avisar,espera=1500,veces=telefono?VECES:1){
 if(saliendo||volviendo)return
 volviendo=true
 // Sin red, recargar cambia el juego por la página de error del navegador.
 if(globalThis.navigator?.onLine===false||!otraVez(undefined,undefined,veces))return avisar(false)
 avisar(true)
 // Guarda dónde iba el jugador (juego.js).
 dispatchEvent(new Event('guardar-lugar'))
 // Darle tiempo al sistema de recoger lo que soltó.
 setTimeout(()=>location.reload(),espera)
}
// Una pestaña guardada abre la página de una versión anterior con casi todos sus módulos, también guardados, y los que faltan
// llegan ya de la nueva. No encajan, y la carga fallaba a los varios segundos. Comparar con otro módulo no sirve: también
// puede salir de lo guardado. Por eso se le pregunta al servidor, sin esperar la respuesta para seguir cargando. Si es otra,
// se pide la página de nuevo, una vez por versión y nunca con el juego ya abierto.
export async function actualizar(pagina=globalThis.document?.documentElement?.dataset.version,pedir=()=>fetch('./version.js',{cache:'no-store',priority:'high'}),donde=()=>sessionStorage,recargar=()=>location.reload()){
 // Sin red, sin respuesta o sin dónde anotar no se recarga: podría no parar nunca.
 try{
  const r=await pedir(),actual=r.ok&&/'(V[\d.]+)'/.exec(await r.text())?.[1]
  if(!pagina||!actual||pagina===actual||dentro||volviendo)return false
  const guardar=donde()
  if(guardar.getItem('ciudad3d.version')===actual)return false
  guardar.setItem('ciudad3d.version',actual)
 }catch{return false}
 saliendo=true
 recargar()
 return true
}
export async function abrirGraficos(lienzo,opciones,avisar){
 void actualizar()
 const gl=lienzo.getContext('webgl2',opciones)
 if(!gl)return gl
 if(gl.isContextLost()){
  const volvio=await new Promise(r=>{
   lienzo.addEventListener('webglcontextlost',e=>e.preventDefault(),{once:true})
   lienzo.addEventListener('webglcontextrestored',()=>r(true),{once:true});setTimeout(()=>r(false),2500)
  })
  if(!volvio){volver(avisar);return new Promise(()=>{})}
 }
 lienzo.addEventListener('webglcontextlost',()=>{if(!saliendo)anotarCaida()})
 if(!telefono){
  // Los programas y texturas a medio crear no sobreviven: la carga terminaba en error. Jugando se espera a que vuelva.
  lienzo.addEventListener('webglcontextlost',()=>{
   if(!dentro)return volver(avisar)
   setTimeout(()=>{if(gl.isContextLost())volver(avisar)},10000)
  })
  return gl
 }
 lienzo.addEventListener('webglcontextlost',e=>{e.preventDefault();volver(avisar)})
 // Al salir, devolver los gráficos ya y no cuando el sistema recoja la página: la siguiente carga los necesita.
 const perder=gl.getExtension('WEBGL_lose_context')
 addEventListener('pagehide',()=>{saliendo=true;perder?.loseContext()})
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 return gl
}
