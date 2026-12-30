// Abrir un archivo gzip sin dejar basura. Leerlo con `new Response(flujo)` deja cada pedazo ya copiado esperando al recolector: en la
// Zona T eran más de 60 MiB muertos justo en el pico de la carga. Aquí se devuelve cada pedazo apenas se copia. Va en archivo propio:
// lo piden módulos que pueden llegar tarde a una partida abierta desde antes de publicar.
const TROZO=32768,RESERVA=8*1024*1024
export async function inflar(comprimido){
 const a=new Uint8Array(comprimido),n=a.length
 // Los últimos cuatro bytes de un gzip son el tamaño del original. Los de uno cortado dicen cualquier cosa, hasta 4 GB: se reserva lo
 // que ocupa el más grande del juego y, si de verdad trae más, crece con lo que va llegando.
 const total=(a[n-4]|a[n-3]<<8|a[n-2]<<16|a[n-1]<<24)>>>0
 let b=new Uint8Array(Math.min(total,RESERVA))
 const {readable,writable}=new DecompressionStream('gzip'),salida=readable.getReader(),entrada=writable.getWriter()
 // Por trozos: entero se abriría de una sola vez en el hilo del juego.
 const mandar=async()=>{for(let i=0;i<n;i+=TROZO){await entrada.ready;await entrada.write(a.subarray(i,i+TROZO))}await entrada.close()}
 const leer=async()=>{
  let j=0
  for(;;){
   const {done,value}=await salida.read()
   if(done)break
   const hasta=j+value.length
   if(hasta>total)throw Error('Archivo gzip dañado')
   if(hasta>b.length){const mayor=new Uint8Array(Math.min(total,Math.max(hasta,2*b.length)));mayor.set(b);b.buffer.transfer?.(0);b=mayor}
   b.set(value,j);j=hasta
   value.buffer.transfer?.(0)
  }
  if(j!==total)throw Error('Archivo gzip incompleto')
 }
 const manda=mandar();manda.catch(()=>{})
 await leer();await manda
 return b.buffer
}
