// Three vuelve a fijar las cuatro opciones de lectura antes de cada textura que sube, casi siempre las mismas: con una docena de
// personas a la vista eran 47 llamadas por cuadro. Aquí sólo pasa la que cambia. Son del contexto, no de cada textura, y todos los
// que suben (Three, rayos.js, franjas.js) pasan por este mismo `gl`.
export function sinOpcionesRepetidas(gl,lienzo){
 const puestas=new Map(),fijar=gl.pixelStorei.bind(gl)
 gl.pixelStorei=(k,v)=>{v=Number(v);if(puestas.get(k)!==v){puestas.set(k,v);fijar(k,v)}}
 // Al perder los gráficos vuelven las de fábrica. Se olvida antes que nadie más escuche: Three se registró primero.
 for(const e of ['webglcontextlost','webglcontextrestored'])lienzo.addEventListener(e,()=>puestas.clear(),true)
}
