// Los jugadores de la sala que no alcanzan personaje completo. Son las mismas ocho personas, con su ropa, su piel y su
// pelo, en una malla reducida y sin esqueleto propio: las poses vienen horneadas del personaje completo (quieto,
// caminando y corriendo), así que pasar del uno a la otra no se nota. Una llamada de dibujo por persona distinta y otra
// para las manchas de contacto. Todo viaja en un solo archivo, calle/sala.bin, que se pide al aparecer el primer
// jugador. Lo escribe source/personas/figurasSala.mjs.
import {telefono} from './telefono.js'
const {abs,floor,min,sin,PI}=Math
const paso=t=>t<0?0:t>1?1:t*t*(3-2*t)
const QUIETO=0,CAMINA=1,CORRE=2,CAMBIO=.22,ESTRENO=8

async function descargar(){
 const r=await fetch(new URL('./calle/sala.bin',import.meta.url))
 if(!r.ok)throw Error('sala.bin '+r.status)
 let datos=await r.arrayBuffer()
 if(new Uint8Array(datos)[0]===31)datos=await new Response(new Blob([datos]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 return datos
}
const TIPOS={huesos:Float32Array,posicion:Float32Array,normal:Int8Array,uv:Uint16Array,hueso:Uint8Array,peso:Uint8Array,indice:Uint16Array,lamina:Uint8Array}
export function abrirSala(datos){
 const n=new DataView(datos).getUint32(0,true),cabeza=JSON.parse(new TextDecoder().decode(new Uint8Array(datos,4,n)))
 for(const [k,[o,l]] of Object.entries(cabeza.sitios))cabeza[k]=new TIPOS[k](datos,4+n+o,l/TIPOS[k].BYTES_PER_ELEMENT)
 return cabeza
}

export function figurasSala({T,scene,cupo,traer=descargar}){
 const raiz=new T.Group(),mallas=[],lugar=new T.Matrix4(),giro=new T.Euler(0,0,0,'YXZ')
 raiz.name='Jugadores de la sala'
 // Sombra del sol, suavizado y compilación anticipada, como los demás personajes a pie.
 raiz.userData.figuraSol=raiz.userData.anticiparMateriales=true
 let sala=null,huella=null,cuadros=0,espera=0,pidiendo=false,indices=new Map()

 const vertice=huesos=>s=>{
  s.uniforms.huesosSala={value:huesos}
  s.vertexShader=`uniform highp sampler2D huesosSala;attribute vec3 gesto;attribute vec4 huesoSala;attribute vec4 pesoSala;
mat3x4 huesoEn(float h,ivec2 f){
 int x=int(h+.5)*3;
 return mat3x4(mix(texelFetch(huesosSala,ivec2(x,f.x),0),texelFetch(huesosSala,ivec2(x,f.y),0),gesto.z),
  mix(texelFetch(huesosSala,ivec2(x+1,f.x),0),texelFetch(huesosSala,ivec2(x+1,f.y),0),gesto.z),
  mix(texelFetch(huesosSala,ivec2(x+2,f.x),0),texelFetch(huesosSala,ivec2(x+2,f.y),0),gesto.z));
}
`+s.vertexShader.replace('void main() {',`void main() {
 ivec2 filasSala=ivec2(gesto.xy+.5);
 mat3x4 poseSala=huesoEn(huesoSala.x,filasSala)*pesoSala.x;
 if(pesoSala.y>0.)poseSala+=huesoEn(huesoSala.y,filasSala)*pesoSala.y;
 if(pesoSala.z>0.)poseSala+=huesoEn(huesoSala.z,filasSala)*pesoSala.z;
 if(pesoSala.w>0.)poseSala+=huesoEn(huesoSala.w,filasSala)*pesoSala.w;`)
   .replace('#include <beginnormal_vertex>','vec3 objectNormal=vec4(normal,0.)*poseSala;')
   .replace('#include <begin_vertex>','vec3 transformed=vec4(position,1.)*poseSala;')
 }
 const agregar=m=>{
  // Three ordena por esta esfera; las figuras se reparten por la calle y no se descartan por ella.
  m.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),500);m.frustumCulled=false;m.raycast=()=>{}
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.count=0;m.visible=false
  mallas.push(m);raiz.add(m)
  return m
 }
 async function armar(datos){
  const q=abrirSala(datos),imagen=await createImageBitmap(new Blob([q.lamina],{type:'image/webp'}),{premultiplyAlpha:'none',colorSpaceConversion:'none'})
  const mapa=new T.Texture(imagen);mapa.flipY=false;mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=telefono?1:4;mapa.needsUpdate=true
  const huesos=new T.DataTexture(q.huesos.slice(),q.porCuadro*3,q.filas*q.modelos.length,T.RGBAFormat,T.FloatType)
  huesos.needsUpdate=true
  const poner=vertice(huesos),material=new T.MeshStandardMaterial({map:mapa,roughness:.8,metalness:0,alphaTest:.45})
  material.name='Jugadores de la sala';material.onBeforeCompile=poner;material.customProgramCacheKey=()=>'jugadores-sala'
  const silueta=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false})
  silueta.onBeforeCompile=poner;silueta.customProgramCacheKey=()=>'jugadores-sala-silueta'
  q.modelos.forEach((m,i)=>{
   const g=new T.BufferGeometry(),de=(a,n,k=n)=>a.slice(m.base*k,(m.base+m.vertices)*k)
   g.setAttribute('position',new T.BufferAttribute(de(q.posicion,3),3))
   g.setAttribute('normal',new T.BufferAttribute(de(q.normal,4),4,true))
   g.setAttribute('uv',new T.BufferAttribute(de(q.uv,2),2,true))
   g.setAttribute('huesoSala',new T.BufferAttribute(de(q.hueso,4),4))
   g.setAttribute('pesoSala',new T.BufferAttribute(de(q.peso,4),4,true))
   g.setIndex(new T.BufferAttribute(q.indice.slice(m.desde,m.desde+m.indices),1))
   // En celular no se guarda otra copia de lo que ya está en la GPU (soltar.js).
   if(telefono)for(const a of [...Object.values(g.attributes),g.index])a.onUpload(function(){this.array=new this.array.constructor(0)})
   g.setAttribute('gesto',new T.InstancedBufferAttribute(new Float32Array(cupo*3),3).setUsage(T.DynamicDrawUsage))
   const o=agregar(new T.InstancedMesh(g,material,cupo))
   o.name='Jugadores '+m.clave;o.receiveShadow=true;o.userData.silueta=silueta
   indices.set(m.clave,i)
  })
  if(telefono)mapa.onUpdate=()=>{const {width,height}=imagen;mapa.onUpdate=null;mapa.source.data={width,height};imagen.close()}
  // Mancha de contacto: lo que cada quien le tapa al cielo, más oscura bajo los zapatos.
  const tinta=new T.MeshBasicMaterial({color:0x0b0a0e,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
  tinta.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 pieSala;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n pieSala=position.xz;')
   s.fragmentShader='varying vec2 pieSala;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    float bajo=1.-smoothstep(.25,1.,length((vec2(abs(pieSala.x)-.1,pieSala.y-.045))*vec2(9.,4.6)));
    diffuseColor.a=max(.42*(1.-smoothstep(.05,.52,length(pieSala*vec2(1.,1.12)))),.62*bajo);`)
  }
  tinta.customProgramCacheKey=()=>'jugadores-sala-huella'
  huella=agregar(new T.InstancedMesh(new T.PlaneGeometry(1.1,1.1).rotateX(-PI/2).translate(0,.013,0),tinta,cupo))
  huella.name='Contacto de jugadores';huella.renderOrder=1
  // Cada malla tiene su copia: el archivo entero se suelta.
  sala={ciclo:q.ciclo,gestos:q.gestos,filas:q.filas,modelos:q.modelos,inicio:[0,q.gestos[0],q.gestos[0]+q.gestos[1]]}
  scene.add(raiz)
 }
 // Se llama con el primer jugador a la vista. Si falla la red, vuelve a intentar.
 function pedir(){
  if(sala||pidiendo||performance.now()<espera)return
  pidiendo=true
  traer().then(armar).catch(e=>{console.warn('Jugadores de la sala',e);espera=performance.now()+4000}).finally(()=>{pidiendo=false})
 }
 // Avanza el gesto de `o` (o.fase es la vuelta del paso, compartida con el personaje completo).
 function animar(o,dt,v){
  const f=o.figura??={m:indices.get(o.persona)??0,pose:-1,quieta:o.fase,a:0,b:0,k:0,vieja:0,cambio:1}
  const pose=v<(f.pose>QUIETO?.2:.35)?QUIETO:v<(f.pose===CORRE?2.2:2.7)?CAMINA:CORRE
  if(pose!==f.pose){if(f.pose>=0){f.vieja=f.k>.5?f.b:f.a;f.cambio=0}f.pose=pose}
  f.quieta=(f.quieta+dt/sala.ciclo)%1
  if(pose)o.fase=(o.fase+v*dt/sala.modelos[f.m].zancada[pose-1])%1
  const n=sala.gestos[pose],t=(pose?o.fase:f.quieta)*n,j=floor(t),base=f.m*sala.filas+sala.inicio[pose]
  f.a=base+j%n;f.b=base+(j+1)%n;f.k=t-j
  if(f.cambio<1){
   f.cambio=min(1,f.cambio+dt/CAMBIO)
   if(f.k>.5)f.a=f.b
   f.b=f.a;f.a=f.vieja;f.k=paso(f.cambio)
  }
  return f
 }
 return {raiz,mallas,pedir,
  // Mientras no haya con qué dibujar a nadie. Los primeros cuadros son para compilar (prepararProgramas.js).
  get listo(){return cuadros>=ESTRENO},get armada(){return !!sala},
  alto:o=>sala?.modelos[indices.get(o.persona)??0].alto??1.75,
  // Origen de este cuadro: cerca del jugador, para no perder precisión lejos del centro del mapa.
  empezar(x,y,z){if(!sala)return;cuadros++;raiz.position.set(x,y,z);for(const m of mallas)m.count=0},
  // tumba: 0 de pie, ±PI/2 tendido de espaldas o de frente.
  poner(o,dt,x,y,z,a,v,tumba=0){
   if(!sala)return false
   const f=animar(o,dt,v),m=mallas[f.m],i=m.count,p=raiz.position
   if(i>=cupo)return false
   giro.set(-tumba,PI-a,0)
   lugar.makeRotationFromEuler(giro).setPosition(x-p.x,y-p.y+.14*abs(sin(tumba)),z-p.z)
   m.setMatrixAt(i,lugar);m.geometry.attributes.gesto.setXYZ(i,f.a,f.b,f.k);m.count++
   if(!tumba)huella.setMatrixAt(huella.count++,lugar)
   return true
  },
  terminar(){
   if(!sala)return
   for(const m of mallas){
    m.visible=m.count>0&&cuadros>=ESTRENO
    if(!m.count)continue
    m.instanceMatrix.needsUpdate=true
    const g=m.geometry.attributes.gesto;if(g)g.needsUpdate=true
   }
  }
 }
}
