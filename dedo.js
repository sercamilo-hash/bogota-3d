// Sigue el dedo aunque se salga del botón. Con el ratón capturado (celulares y tabletas en modo de computador) el navegador se niega y lanza un
// error: lo que venía después no corría, y el gas o el salto quedaban muertos. Ahí se espera en la ventana a que el dedo suelte.
export function seguirDedo(elemento,id,soltar){
 try{elemento.setPointerCapture(id)}catch{
  const fin=e=>{
   if(e.pointerId!==id)return
   for(const tipo of ['pointerup','pointercancel'])globalThis.removeEventListener(tipo,fin,true)
   soltar?.(e)
  }
  for(const tipo of ['pointerup','pointercancel'])globalThis.addEventListener(tipo,fin,true)
 }
}
