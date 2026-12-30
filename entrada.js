// Lo que no hace falta para entrar espera aquí a que se quite la pantalla de carga: así no compite por la red con la calle que se va
// a pisar. En las pruebas y en las páginas sin pantalla de carga no espera nada.
// Este módulo puede llegar con el juego ya andando (la primera cuadra con casas, o una pestaña abierta desde antes de publicar): ahí el aviso
// ya pasó. juego.js marca la pantalla con «visto» al entrar y no se la quita, aunque la vuelva a mostrar al viajar.
const carga=globalThis.document?.querySelector?.('#loading')
let entro=!carga||!!carga.classList?.contains('visto'),avisar
const llegada=entro?Promise.resolve():new Promise(r=>{avisar=r})
if(!entro)globalThis.addEventListener('juego-listo',()=>{entro=true;avisar()},{once:true})
export const yaEntro=()=>entro
export const alEntrar=()=>llegada
