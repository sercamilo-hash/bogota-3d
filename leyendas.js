// Lo del mando que cargan todos: qué leyendas se muestran y cuándo se baja mando.js.

// ---- Leyendas según lo último que se usó: body.mando ----
// Las fijas van con las dos versiones y el CSS muestra una. Los textos sueltos se eligen con segun().
export let usando=false
export const usar=mando=>{usando=mando}
export const segun=(teclas,botones)=>usando?botones:teclas
export const glifo=b=>'<kbd class="solo-mando" data-b="'+b+'"></kbd>'
export const doble=(teclas,botones)=>'<span class="solo-teclas">'+teclas+'</span><span class="solo-mando">'+botones+'</span>'

// mando.js, cuando aparece el primer control, también en celular y tableta. Sin control nunca se baja.
export const mandoListo=new Promise(listo=>{
 if(typeof globalThis.HTMLElement!=='function')return
 const bajar=()=>listo(import('./mando.js'))
 let ya=false;try{ya=Array.from(navigator.getGamepads()).some(Boolean)}catch{}
 if(ya)bajar();else addEventListener('gamepadconnected',bajar,{once:true})
})
