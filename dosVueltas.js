// Three dibuja una malla transparente de dos caras en dos vueltas, primero las caras de atrás y luego las de
// adelante, y en cada una marca el material como nuevo: volvía a armar la clave del programa dos veces por malla y
// por cuadro, y ocupaba dos programas que sólo se diferencian en el signo de la normal. Aquí las dos vueltas usan el
// programa de adelante, y la de atrás recibe la matriz de normales con el signo cambiado, que da el mismo número.
// Dos mallas seguidas con el mismo material ya no refrescan sus uniforms entre una y otra, como en cualquier otro
// material: si un dato cambia por malla no puede ir en el material.
export function dosVueltas(renderer,{BackSide,FrontSide,DoubleSide,ObjectSpaceNormalMap}){
 const directo=renderer.renderBufferDirect,compilar=renderer.compile
 let estado=null,poner,volteada=false,ultimo=null,malla=null
 // Tras perder el contexto Three estrena otro estado.
 function vigilar(){
  estado=renderer.state;poner=estado.setMaterial
  estado.setMaterial=(m,espejada)=>poner(m,volteada?!espejada:espejada)
 }
 const sirve=m=>!(m.normalMap&&m.normalMapType===ObjectSpaceNormalMap)
 function marcar(m){m.forceSinglePass=true;m.userData.dosVueltas=true}
 const marcado=m=>m.transparent===true&&m.side===DoubleSide&&m.userData.dosVueltas===true&&m.forceSinglePass===true
 renderer.renderBufferDirect=function(camara,sala,geo,m,o,grupo){
  if(m.transparent!==true)return directo.call(this,camara,sala,geo,m,o,grupo)
  if(!marcado(m)){
   // La vuelta de adelante justo después de la de atrás, con la misma malla: es una de dos caras.
   if(m.forceSinglePass===false){
    if(m.side===FrontSide&&ultimo===m&&malla===o&&!geo.attributes.tangent&&sirve(m))marcar(m)
    ultimo=m.side===BackSide?m:null;malla=o
   }
   return directo.call(this,camara,sala,geo,m,o,grupo)
  }
  if(estado!==renderer.state)vigilar()
  const n=o.normalMatrix.elements
  m.side=FrontSide
  try{
   volteada=true;for(let i=0;i<9;i++)n[i]=-n[i]
   try{directo.call(this,camara,sala,geo,m,o,grupo)}
   finally{volteada=false;for(let i=0;i<9;i++)n[i]=-n[i]}
   return directo.call(this,camara,sala,geo,m,o,grupo)
  }finally{m.side=DoubleSide}
 }
 // Lo que se prepara antes de dibujar es el mismo programa.
 renderer.compile=function(sala,...resto){
  const vueltos=new Set()
  sala.traverse(o=>{
   if(!o.material||o.geometry?.attributes?.tangent)return
   for(const m of Array.isArray(o.material)?o.material:[o.material]){
    if(m?.transparent!==true||m.side!==DoubleSide)continue
    if(m.forceSinglePass===false&&sirve(m))marcar(m)
    if(marcado(m)){vueltos.add(m);m.side=FrontSide}
   }
  })
  try{return compilar.call(this,sala,...resto)}finally{for(const m of vueltos)m.side=DoubleSide}
 }
}
