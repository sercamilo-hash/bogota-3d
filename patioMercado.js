// Patio de Corabastos (source/casas/patio_mercado.py): camiones contra el muelle, bahías pintadas y
// arrumes de costales, cajas y canastillas. El asfalto lo pone ciudad.js y las naves, casasPlana.js.
import {patios} from './patioMercadoDatos.js'
import {cupo,registrarLote} from './cupos.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal,prepararModeloAuto} from './autosReales.js'
import {arrume} from './casasCalle.js'
import {camiones as deLaPlaza,arrumes,bultos,bodegas,giroCo,largoCo,anchoCo} from './plazasMercadoDatos.js'
// El asfalto de plazasMercado.js tapa el de la celda: a la cota vieja quedaban las llantas y las rayas enterradas.
const PISO=.2,colores=[0xe9e9e6,0xe9e9e6,0xd9dadb,0x27405f,0x8e1f1f,0x3f6b4c,0xc9a23a,0xa5a9ac]
// Los dos módulos ponen camiones en los mismos muelles: donde ya hay uno, no va el otro.
const encimado=(x,z)=>deLaPlaza.some(c=>Math.hypot(c[0]-x,c[1]-z)<3)
const tapada=([x,z])=>[...arrumes,...bultos].some(c=>Math.hypot(c[0]-x,c[1]-z)<1.6)
const cuposDe={},pedidas=new Map()
export function prepararCelda(id){
 if(!pedidas.has(id))pedidas.set(id,(async()=>{
  const l=patios[id].camiones.filter(([x,z])=>!encimado(x,z))
  if(!cuposDe[id]){
   cuposDe[id]=l.map(([x,z,a,modelo],i)=>cupo(x,z,a,{modelo,color:colores[Math.abs(Math.floor(x*7+z*3))%colores.length]}))
   if(l.length)registrarLote({id:'mercado.'+id,suelo:PISO,cupos:cuposDe[id]})
  }
  if(typeof document!=='undefined')await import('./render.js').then(r=>r.calDeNoche?.())
  await Promise.all([...new Set(l.map(e=>e[3]))].map(prepararModeloAuto))
 })().catch(e=>{pedidas.delete(id);console.warn(e)}))
 return pedidas.get(id)
}
// Polígonos de asfalto para el piso base de la celda, en el formato de las zonas de ciudad.js.
export const patioAsfalto=id=>patios[id]?.suelo.map(p=>[5,p,'asfalto'])
// Luz de noche: lámparas bajo los aleros, la franja de cargue bañada de luz y algunos portones abiertos con la bodega
// prendida. La fuerza va en uv.x del material de Monserrate, que de día se ve como un piso o un muro cualquiera.
const suerte=(a,b,c)=>{const h=Math.sin(a*12.9898+b*78.233+c*37.719)*43758.5453;return h-Math.floor(h)}
function* luces(b,id,n,altura,mats){
 const cal=mats?.calMonserrate?'calMonserrate':'solid',C=Math.cos(giroCo),S=Math.sin(giroCo),N=11,m=largoCo/N
 for(const [i,[,x,z]] of bodegas.entries()){
  if(Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)!==id)continue
  const y0=altura(x,z)+.18
  for(const s of [1,-1]){
   // u a lo largo del costado y o hacia afuera del muro; con «suelo», la altura es sobre el patio.
   const P=(u,h,o,suelo)=>{const a=s*u,v=s*(anchoCo/2+o),X=x+a*C-v*S,Z=z+a*S+v*C;return [X,suelo?h:y0+h-altura(X,Z),Z]}
   for(let j=0;j<N;j++){
    const u=-largoCo/2+j*m,w=u+m,f=.75+suerte(i,j,s)*.5
    if(n===2||j%2===0){b.face('warm',[P(u+2.4,4.1,1.9),P(u+2.4,4.1,2.15),P(u+5.6,4.1,2.15),P(u+5.6,4.1,1.9)],'#fff4dc');b.face('warm',[P(u+2.4,4.1,2.15),P(u+2.4,4.2,2.15),P(u+5.6,4.2,2.15),P(u+5.6,4.1,2.15)],'#fff4dc')}
    if(n===2){
     const piso=(a,c,l0,l1)=>b.face(cal,[P(u,.216,a,true),P(u,.216,c,true),P(w,.216,c,true),P(w,.216,a,true)],'#8a867d',[l0,0,l1,0,l1,0,l0,0])
     piso(.1,1.9,.8*f,1.2*f);piso(1.9,3.6,1.2*f,.3*f)
    }
    if(suerte(j,i,s+2)<.24){const a=u+(suerte(i,s,j)<.5?.75:4.5);b.face(cal,[P(a+.1,.05,.13),P(a+3,.05,.13),P(a+3,3.4,.13),P(a+.1,3.4,.13)],'#40382c',[6,0,6,0,12,0,12,0])}
   }
   yield
  }
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const p=patios[t.id];if(!p||!n)return
 yield* luces(b,t.id,n,altura,mats)
 if(n===2){
  const c=new T.Color('#c9a94e'),g=.06
  for(const [x,z,X,Z] of p.rayas){
   const L=Math.hypot(X-x,Z-z),u=(X-x)/L*g,v=(Z-z)/L*g
   let q=[[x-v,PISO+.022,z+u],[X-v,PISO+.022,Z+u],[X+v,PISO+.022,Z-u],[x+v,PISO+.022,z-u]];b.face('solid',q,c)
  }
  yield
  let k=0;if(mats['carpinteria-calle'])for(const e of p.pilas.filter(e=>!tapada(e))){arrume(b,e,PISO,altura,T,mats);if(++k%12===0)yield}
 }
 const autos=[];for(const q of cuposDe[t.id]??[])if(q.ocupado&&autoReal(q.modelo,false))autos.push([q.x,q.z,q.a,PISO,q.modelo,q.color,0,q])
 if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,null,'Patio del mercado')
}
