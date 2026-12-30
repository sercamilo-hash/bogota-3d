// La gente de la ciclovía: ciclistas, corredores, caminantes, patinadores, niños y perros. Todos salen de una sola tabla de
// puntos (calle/ciclovia.bin, source/personas/ciclovia.mjs): cada instancia dice en qué punto empieza su malla y qué pose lleva,
// así que personas distintas se dibujan en la misma llamada. Las poses se calculan al cargar (cicloviaPoses.js).
// `pintar` recibe los actores de cicloviaFlujo.js y no crea objetos.
import {esqueleto,ciclista,tallaBici,sentado,aPie,patinador,patineta} from './cicloviaPoses.js'
const {abs,atan,atan2,cos,floor,hypot,max,min,sin,sqrt,PI}=Math
const G=PI*2,paso=t=>t<0?0:t>1?1:t*t*(3-2*t),HUESOS=17,ESTRENO=8
export const ANCHO=1024,POR_FILA=16
export const ceder=()=>globalThis.scheduler?.yield?.()??new Promise(r=>setTimeout(r,0))

async function descargar(){
 const r=await fetch(new URL('./calle/ciclovia.bin',import.meta.url),{priority:'low'})
 if(!r.ok)throw Error('ciclovia.bin '+r.status)
 const d=await r.arrayBuffer()
 return new Uint8Array(d)[0]===31?new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():d
}
const TIPOS={distintos:Uint8Array,puestos:Uint8Array,giros:Int16Array,caderas:Float32Array,luz:Uint8Array,tinta:Uint8Array}
export function abrir(datos){
 const n=new DataView(datos).getUint32(0,true),q=JSON.parse(new TextDecoder().decode(new Uint8Array(datos,4,n)))
 for(const [k,[o,l]] of Object.entries(q.sitios))q[k]=new TIPOS[k](datos,4+n+o,l/TIPOS[k].BYTES_PER_ELEMENT)
 return q
}
// ---- Ropa y pinturas (sRGB). Colores que se ven un domingo en la Séptima: mucho negro, azul, rojo y verde lima.
const CAMISETA=[0xa8323a,0x2c5590,0xdedcd5,0x23262c,0xb3b94a,0x3a7d5a,0xcf7638,0x6d9cc4,0x6b2d42,0xd9d9d4,0x2f3d5a,0xb8607c,0x7d8790,0x2e6b69,0x26292f,0xe4e4e0,0x4b4f57,0x8fa7b5,0x1f2f4a]
const PANTALON=[0x34373d,0x3a4150,0x3d4a63,0x55595f,0x2f3136,0x696d73,0x36507a,0x6b4560,0x7b8087]
const PINTURA=[0x17191d,0xc4202a,0x1a55a8,0xe9e9e6,0x2e7f4f,0xe06a1c,0x6fb2d6,0xd9c326,0x7a7f86,0x7c2a50]
const CASCO=[0xeeeeea,0x1b1c20,0xc4232b,0x1f5fb4,0xd6e03a,0x8b9096,0xe8e8e4,0x20222a]
const NINOS=[0xd0527d,0x3a78b5,0xcfa93a,0x4a9a66,0xcf5f3c,0x7f5aa3,0x4aa3a8,0xd9d9d4]
const azar=(v,k)=>{let h=Math.imul(v+k*7919+17,2654435761);h^=h>>>15;h=Math.imul(h,1597334677);return ((h^h>>>13)>>>0)/4294967296}
const de=(lista,v,k)=>lista[floor(azar(v,k)*lista.length)]

// Todas las poses de una figura. `grupo` nombra la secuencia; cada una son `n` cuadros seguidos.
export function* secuencias(q,f,e,bicis){
 const inicio=[0];for(const [,n] of q.pasos)inicio.push(inicio.at(-1)+n)
 const cuantos=inicio.at(-1),sexo=f.mujer?cuantos:0
 const pie=(n,correa)=>function*(){const [,c]=q.pasos[n];for(let i=0;i<c;i++){const g=sexo+inicio[n]+i;yield aPie(e,q.giros,g,q.caderas,g,{correa})}}
 if(f.usos.includes('pie')||f.usos.includes('corre')){yield ['quieto',pie(0)];yield ['camina',pie(1)];yield ['trota',pie(2)];yield ['corre',pie(3)];yield ['correa',pie(1,1)];yield ['correaTrota',pie(2,1)]}
 for(const [b,p] of Object.entries(bicis))if(p?.anclas.biela&&f.usos.includes(b)){
  const k=tallaBici(e,p.anclas),A=p.anclas,vuelta=(n,op)=>function*(){for(let i=0;i<n;i++)yield ciclista(e,A,k,i/n,op)}
  yield ['bici.'+b,vuelta(24),k];yield ['espera.'+b,vuelta(1,{de:'espera'}),k];yield ['saluda.'+b,vuelta(24,{de:'saluda'}),k]
  if(!f.nino){yield ['sube.'+b,vuelta(24,{de:'sube'}),k];yield ['bebe.'+b,vuelta(24,{de:'bebe'}),k]}
 }
 if(f.usos.includes('patin'))yield ['patina',function*(){for(let i=0;i<24;i++)yield patinador(e,i/24,bicis.patin?.anclas.alto??.1)}]
 if(f.usos.includes('patineta'))yield ['patineta',function*(){for(let i=0;i<24;i++)yield patineta(e,i/24,bicis.patineta?.anclas.alto??.11)}]
 const S=bicis.silla?.anclas,u=bicis.urbana?.anclas.silla
 if(f.usos.includes('silla')&&S&&u){
  const k=.74,c=p=>p&&[p[0],p[1]+u[1],p[2]+u[2]],A={asiento:c(S.asiento),pies:c(S.pies),manos:c(S.manos)}
  yield ['silla',function*(){for(let i=0;i<12;i++)yield sentado(e,A,k,i/12)},k]
 }
}

export const COMUN=ancho=>`uniform highp usampler2D puntosC;uniform highp sampler2D posesC;
uvec4 puntoC(int i,int k){i=i*2+k;return texelFetch(puntosC,ivec2(i%${ancho},i/${ancho}),0);}
mat3x4 huesoC(float h,ivec2 f,float k){
 ivec2 a=ivec2((f.x%${POR_FILA})*${HUESOS*3}+int(h)*3,f.x/${POR_FILA}),b=ivec2((f.y%${POR_FILA})*${HUESOS*3}+int(h)*3,f.y/${POR_FILA});
 return mat3x4(mix(texelFetch(posesC,a,0),texelFetch(posesC,b,0),k),mix(texelFetch(posesC,a+ivec2(1,0),0),texelFetch(posesC,b+ivec2(1,0),0),k),
  mix(texelFetch(posesC,a+ivec2(2,0),0),texelFetch(posesC,b+ivec2(2,0),0),k));
}
vec3 normalC(uint o){vec2 e=vec2(float(o&255u),float(o>>8u))/127.5-1.;vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));float t=max(-n.z,0.);n.xy+=vec2(n.x>=0.?-t:t,n.y>=0.?-t:t);return normalize(n);}
vec3 colorC(float c){return vec3(floor(c/65536.),mod(floor(c/256.),256.),mod(c,256.))/255.;}
`
const TRAMA=`if(abs(asomaC)<.999){float r=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(asomaC>0.?r>asomaC:r<=1.+asomaC)discard;}
`
// Tabla de puntos en una textura (también la de pilotosTrafico.js).
export async function tablaPuntos(T,q,N,pausa=ceder){
 // Los puntos vienen sin repetir y como diferencias (`apretar` en el generador).
 const NT=q.puestos.length/2,U=q.distintos.length/16,filas=Math.ceil(N/(ANCHO/2)),datos=new Uint16Array(ANCHO*filas*4),unicos=new Uint16Array(U*8)
 let t=performance.now()
 for(let c=0;c<8;c++){
  for(let i=0,a=0;i<U;i++){const z=q.distintos[2*c*U+i]|q.distintos[(2*c+1)*U+i]<<8;a=a+(z>>>1^-(z&1))&65535;unicos[i*8+c]=a}
  if(performance.now()-t>3){await pausa();t=performance.now()}
 }
 for(let i=0,u=0;i<N;i++){
  const r=q.puestos[i]|q.puestos[NT+i]<<8,o=(r?u-r:u++)*8;for(let k=0;k<8;k++)datos[i*8+k]=unicos[o+k]
  if(!(i&8191)&&performance.now()-t>3){await pausa();t=performance.now()}
 }
 const puntos=new T.DataTexture(datos,ANCHO,filas,T.RGBAIntegerFormat,T.UnsignedShortType);puntos.internalFormat='RGBA16UI';puntos.needsUpdate=true;return puntos
}
export async function laminaGris(T,bytes,telefono,liberables){
  const blob=new Blob([bytes],{type:'image/webp'})
  let foto=await createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none'})
  if(telefono){const w=foto.width>>1,h=foto.height>>1;foto.close();foto=await createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none',resizeWidth:w,resizeHeight:h,resizeQuality:'medium'})}
  const t=new T.Texture(foto);liberables.push(t);t.format=T.RedFormat;t.flipY=false;t.anisotropy=telefono?1:4;t.needsUpdate=true
  // En celular no se guarda otra copia de lo que ya está en la GPU (soltar.js).
  if(telefono)t.onUpdate=()=>{t.onUpdate=null;t.source.data={width:foto.width,height:foto.height};foto.close()}
  return t
}
export function indiceTiras(T,n,tira){
  const t=n/tira,I=new (n>65535?Uint32Array:Uint16Array)(t*(tira-2)*3);let o=0
  for(let s=0;s<t;s++)for(let k=0;k<tira-2;k++){const a=s*tira+k;I[o++]=a;I[o++]=a+1+(k&1);I[o++]=a+2-(k&1)}
  return new T.BufferAttribute(I,1)
 }
// En estas clases va un niño: solo en su bicicleta o en la silla de un adulto. A pie, en patines y en patineta sólo hay adultos.
// Quien reparta a la gente los retira cerca de carros y tiros.
export const esNino=a=>a.clase==='biciNino'||a.clase==='biciSilla'
// Si algo falla a medio camino, se suelta lo que alcanzó a crearse.
export async function gente(opciones){
 const liberables=[]
 try{return await armar(opciones,liberables)}catch(e){for(const x of liberables)x.dispose();throw e}
}
async function armar({T,scene,altura,telefono=false,traer=descargar,suelo},liberables){
 // Los pies van sobre lo que dibuja la calle, que está más arriba que el relieve.
 if(!suelo){const {piso}=await import('./cicloviaCalle.js');suelo=(x,z,a)=>piso(altura,x,z,a)}
 const q=abrir(await traer()),CUPO=telefono?40:150,raiz=new T.Group(),mallas=[]
 raiz.name='Gente de la ciclovía'
 raiz.userData.figuraSol=raiz.userData.anticiparMateriales=true
 // ---- Texturas
 const N=telefono?q.corte:q.puestos.length/2,puntos=await tablaPuntos(T,q,N);liberables.push(puntos)
 const lamina=bytes=>laminaGris(T,bytes,telefono,liberables)
 const luz=await lamina(q.luz),tinta=await lamina(q.tinta)
 // ---- Poses
 const bicis={},sueltos={};for(const p of q.piezas)(p.grupo==='bici'?bicis:sueltos)[p.nombre]=p
 const ayudas={...bicis,silla:sueltos.sillaNino,patin:sueltos.patin,patineta:sueltos.patineta}
 const hechas=[];let total=0,reloj=performance.now()
 const figuras=[]
 for(const f of q.figuras){
  if(telefono&&f.pc)continue
  const e=esqueleto(f.rep,f.agarre),g={...f,e,sec:{},indice:figuras.length,paso:q.zancadas[f.mujer?1:0].map(z=>z*e.pierna)}
  for(const [nombre,hacer,talla] of secuencias(q,f,e,ayudas)){
   const s=g.sec[nombre]={de:total,n:0,talla:talla??1};let mano=null
   for(const p of hacer()){
    const m=new Float32Array(HUESOS*12);p.guardar(m,0);hechas.push(m);s.n++;total++
    if(nombre.startsWith('correa')){(mano??=[]).push(...p.J[e.rep[5][0]>0?7:10])}
    if(performance.now()-reloj>3){await ceder();reloj=performance.now()}
   }
   s.mano=mano
  }
  figuras.push(g)
 }
 for(const f of figuras){f.primera=Object.values(f.sec)[0];if(!f.primera)throw Error('Figura sin poses: '+f.clave)}
 for(const p of Object.values(bicis))p.modos=Object.fromEntries(['bici','espera','saluda','sube','bebe'].map(m=>[m,m+'.'+p.nombre]))
 const hueco=(sueltos.cascoUrbano??sueltos.cascoRuta)?.anclas.cabeza??[.08,.1,.1]
 for(const f of figuras){
  const c=f.craneo;f.casco=max(.88,min(1.13,max(c.ancho/hueco[0]*.97,c.largo/hueco[2]*.97)))
  // Agarre de la mano derecha en reposo, para la caramañola.
  const m=f.rep[5][0]>0?7:10,o=f.rep[m],p=f.rep[m-1],l=hypot(o[0]-p[0],o[1]-p[1],o[2]-p[2]),x=(o[0]-p[0])/l,y=(o[1]-p[1])/l
  f.mano=m;f.puño=[o[0]+x*f.agarre[0]-abs(y)*f.agarre[1],o[1]+y*f.agarre[0]-abs(x)*f.agarre[1],o[2]]
 }
 const altoP=Math.ceil(total/POR_FILA),medias=new Uint16Array(HUESOS*3*POR_FILA*altoP*4),aMedia=T.DataUtils.toHalfFloat
 for(let i=0;i<total;i++){
  const o=(floor(i/POR_FILA)*HUESOS*3*POR_FILA+(i%POR_FILA)*HUESOS*3)*4,m=hechas[i];for(let k=0;k<m.length;k++)medias[o+k]=aMedia(m[k])
  if(!(i&31)&&performance.now()-reloj>3){await ceder();reloj=performance.now()}
 }
 const poses=new T.DataTexture(medias,HUESOS*3*POR_FILA,altoP,T.RGBAFormat,T.HalfFloatType);poses.needsUpdate=true
 liberables.push(poses)
 if(telefono)for(const t of [puntos,poses])t.onUpdate=()=>{t.onUpdate=null;t.source.data={width:t.image.width,height:t.image.height,data:null}}
 // Bytes en la GPU, con los niveles de las láminas (los perros suman 2,7 MB en computador y 1,7 en celular).
 const memoria=puntos.image.width*puntos.image.height*8+medias.byteLength+2*q.lado[0]*q.lado[1]*4/3/(telefono?4:1)+(telefono?1.7e6:2.7e6)
 // ---- Materiales
 const uniformes={puntosC:{value:puntos},posesC:{value:poses},luzC:{value:luz},tintaC:{value:tinta},escalaC:{value:new T.Vector4(...q.centro,q.escala)},
  ejesC:{value:Object.values(bicis).filter(p=>p.anclas.biela).map(({anclas:a})=>new T.Vector4(a.ejeTras[0],a.ejeTras[1],a.ejeDel[1],a.largoBiela))},
  cascosC:{value:figuras.map(f=>new T.Vector4(f.craneo.y,f.craneo.z,f.casco,0))},piesC:{value:figuras.map(f=>new T.Vector3(f.rep[13][0],f.rep[13][1],f.rep[13][2]))},huecoC:{value:new T.Vector3(...(sueltos.cascoUrbano?.anclas.cabeza??[.08,.1,.1]))},
  bielaC:{value:Object.values(bicis).filter(p=>p.anclas.biela).map(({anclas:a})=>new T.Vector2(...a.biela))}}
 const tipoBici={};Object.values(bicis).filter(p=>p.anclas.biela).forEach((p,i)=>{tipoBici[p.nombre]=i})
 const nb=max(1,uniformes.ejesC.value.length)
 const lugar=`(vec3(a.xyz)/65535.*escalaC.w-escalaC.xyz)`
 const persona=s=>{
  Object.assign(s.uniforms,uniformes)
  s.vertexShader=COMUN(ANCHO)+`uniform vec4 escalaC,cascosC[${figuras.length}];uniform vec3 huecoC,piesC[${figuras.length}];attribute vec4 gestoC,tinteC;varying vec2 uvC;varying float asomaC;flat varying vec3 telaC;
`+s.vertexShader.replace('void main() {',`void main() {
 int iC=gl_VertexID+int(abs(gestoC.w)+.5);uvec4 a=puntoC(iC,0),b=puntoC(iC,1);ivec2 fC=ivec2(gestoC.xy+.5);
 vec2 wC=vec2(float(b.w&255u),float(b.w>>8u))/255.;
 mat3x4 poseC=huesoC(float(b.z&31u),fC,gestoC.z)*wC.x;
 if(wC.y>0.)poseC+=huesoC(float((b.z>>5u)&31u),fC,gestoC.z)*wC.y;
 if(wC.x+wC.y<.996)poseC+=huesoC(float((b.z>>10u)&31u),fC,gestoC.z)*(1.-wC.x-wC.y);
 uvC=vec2(b.xy)/65535.;asomaC=tinteC.z;telaC=colorC((b.z&32768u)>0u?tinteC.y:tinteC.x);`)
   .replace('#include <beginnormal_vertex>','vec3 objectNormal=vec4(normalC(a.w),0.)*poseC;')
   .replace('#include <begin_vertex>',`vec3 transformed=${lugar};
 // Con casco, el pelo que sobra se acomoda por dentro.
 if(tinteC.w>.5&&(b.z&31u)==4u){vec4 h=cascosC[int(tinteC.w-.5)];vec3 o=vec3(0.,h.xy),r=(transformed-o)/(huecoC*h.z);float l=length(r);if(transformed.y>h.x-.02&&l>.96)transformed=o+(transformed-o)*mix(1.,.96/l,smoothstep(h.x-.02,h.x+.01,transformed.y));}
 // Dentro de la bota de patín el zapato se encoge.
 if(gestoC.w<0.&&((b.z&31u)==13u||(b.z&31u)==16u)){vec3 t=piesC[int(abs(tinteC.w)-.5)];t.x=abs(t.x)*sign(transformed.x);transformed=mix(transformed,t,.92);}
 transformed=vec4(transformed,1.)*poseC;`)
  s.fragmentShader='uniform sampler2D luzC,tintaC;varying vec2 uvC;varying float asomaC;flat varying vec3 telaC;\n'+s.fragmentShader
   .replace('void main() {','void main() {\n'+TRAMA+`vec2 mC=uvC*.5;if(texture2D(tintaC,mC+.5).r<.42)discard;`)
   .replace('#include <map_fragment>',`{
 float y=texture2D(luzC,uvC).r,co=texture2D(tintaC,mC).r-.50196,cg=texture2D(tintaC,mC+vec2(.5,0.)).r-.50196,m=texture2D(tintaC,mC+vec2(0.,.5)).r;
 float t=y-cg;vec3 c=clamp(mix(vec3(t+co,y+cg,t-co),telaC*y*2.,m),0.,1.);
 diffuseColor.rgb=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));
}`)
 }
 const cosa=s=>{
  Object.assign(s.uniforms,uniformes)
  s.vertexShader=COMUN(ANCHO)+`uniform vec4 escalaC,ejesC[${nb}];uniform vec2 bielaC[${nb}];attribute vec4 equipoC,tinteC;attribute vec4 poseEn;varying float asomaC;varying vec3 pinturaC;varying vec2 brilloC;
vec3 girarC(vec3 p,int parte,bool punto){
 if(parte==0)return p;
 int t=int(equipoC.w+.5);vec4 e=ejesC[t];
 if(parte>3){if(punto){float g=equipoC.y*6.2831853,L=parte==4?e.w:-e.w;p.y+=L*(cos(g)-1.);p.z-=L*sin(g);}return p;}
 vec2 o=parte==1?e.xy:parte==2?e.xz:bielaC[t];float g=(parte==3?equipoC.y:equipoC.z)*6.2831853,c=cos(g),s=sin(g);vec2 v=punto?p.yz-o:p.yz;v=vec2(c*v.x+s*v.y,c*v.y-s*v.x);
 return vec3(p.x,punto?v+o:v);
}
`+s.vertexShader.replace('void main() {',`void main() {
 int iC=gl_VertexID+int(equipoC.x+.5);uvec4 a=puntoC(iC,0),b=puntoC(iC,1);int parteC=int(b.z);asomaC=tinteC.z;
 vec4 acC=vec4(float(b.y&15u),float((b.y>>4u)&15u),float((b.y>>8u)&15u),float(b.y>>12u))/15.;
 pinturaC=pow(vec3(float(b.x>>11u)/31.,float((b.x>>5u)&63u)/63.,float(b.x&31u)/31.),vec3(2.2))*mix(vec3(1.),pow(colorC(tinteC.x),vec3(2.2)),acC.x)*mix(vec3(1.),pow(colorC(tinteC.y),vec3(2.2)),acC.w);brilloC=acC.yz;
 mat3x4 huesoEn=mat3x4(1.,0.,0.,0.,0.,1.,0.,0.,0.,0.,1.,0.);
 if(poseEn.w>-.5){
  huesoEn=huesoC(poseEn.w,ivec2(poseEn.xy+.5),poseEn.z);
  // La caña de la bota sigue a la canilla.
  if(poseEn.w>12.5&&(poseEn.w<13.5||poseEn.w>15.5)){float y=float(a.y)/65535.*escalaC.w-escalaC.y;huesoEn+=(huesoC(poseEn.w-1.,ivec2(poseEn.xy+.5),poseEn.z)-huesoEn)*smoothstep(.07,.17,y);}
 }`)
   .replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(vec4(girarC(normalC(a.w),parteC,false),0.)*huesoEn);')
   .replace('#include <begin_vertex>',`vec3 transformed=girarC(${lugar},parteC,true);
 if(equipoC.w<-.5)transformed=transformed*(-equipoC.w-1.)+vec3(tinteC.w,equipoC.yz);
 transformed=vec4(transformed,1.)*huesoEn;`)
  s.fragmentShader='varying float asomaC;varying vec3 pinturaC;varying vec2 brilloC;\n'+s.fragmentShader
   .replace('void main() {','void main() {\n'+TRAMA)
   .replace('#include <map_fragment>','diffuseColor.rgb=pinturaC;')
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=max(.2,brilloC.x);').replace('#include <metalnessmap_fragment>','float metalnessFactor=brilloC.y;')
 }
 const material=(nombre,poner,rugoso)=>{
  const m=new T.MeshStandardMaterial({roughness:rugoso,metalness:0}),d=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false})
  m.name=nombre;for(const [x,k] of [[m,''],[d,'-silueta']]){x.onBeforeCompile=poner;x.customProgramCacheKey=()=>nombre+k;liberables.push(x)}
  return [m,d]
 }
 const mP=material('ciclovia-persona',persona,.78),mE=material('ciclovia-equipo',cosa,.5)
 // ---- Mallas: el índice de las tiras es el mismo para todos.
 const patron=n=>indiceTiras(T,n,q.tira)
 const vacio=new T.BufferAttribute(new Float32Array(3),3),vacias=new T.BufferAttribute(new Float32Array(3),3)
 const agregar=(nombre,largo,cupo,[m,d],atributos,g=new T.BufferGeometry())=>{
  if(largo){g.setIndex(patron(largo));g.setAttribute('position',vacio);g.setAttribute('normal',vacias)}
  for(const a of atributos)g.setAttribute(a,new T.InstancedBufferAttribute(new Float32Array(cupo*4),4).setUsage(T.DynamicDrawUsage))
  const o=new T.InstancedMesh(g,m,cupo);o.name=nombre;o.receiveShadow=true;if(d)o.userData.silueta=d
  o.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),500);o.frustumCulled=false;o.raycast=()=>{}
  o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.count=0;o.visible=false;o.userData.cupo=cupo
  o.userData.datos=atributos.map(a=>g.attributes[a]);mallas.push(o);raiz.add(o);liberables.push(g,o)
  return o
 }
 const NC=telefono?4:22,NB=telefono?2:6,NM=telefono?0:13,PERROS=telefono?3:12
 const pCerca=agregar('Ciclovía: personas',q.largo[0],NC+10,mP,['gestoC','tinteC']),pLejos=agregar('Ciclovía: personas lejos',q.largo[1],CUPO+20,mP,['gestoC','tinteC'])
 const LB=q.largos.bici,AE=['equipoC','tinteC','poseEn'],bCerca=agregar('Ciclovía: bicicletas',LB[telefono?1:0],NB+8,mE,AE),bMedia=NM?agregar('Ciclovía: bicicletas a media distancia',LB[1],NM+12,mE,AE):null
 const bLejos=agregar('Ciclovía: bicicletas lejos',LB[2],CUPO,mE,AE)
 const LS=q.largos.suelto,sCerca=LS.length?agregar('Ciclovía: cascos y morrales',LS[0],NC*2,mE,AE):null,sLejos=LS.length?agregar('Ciclovía: cascos lejos',LS[1],CUPO,mE,AE):null
 // Mancha de contacto: larga bajo una bicicleta, redonda bajo una persona.
 const tintaPiso=new T.MeshBasicMaterial({color:0x0b0a0e,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 tintaPiso.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 pisoC;attribute vec4 fuerzaC;varying float fC;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n pisoC=position.xz;fC=fuerzaC.x;')
  s.fragmentShader='varying vec2 pisoC;varying float fC;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.a=fC*(1.-smoothstep(.12,1.,length(pisoC)*2.));')
 }
 tintaPiso.customProgramCacheKey=()=>'ciclovia-piso';liberables.push(tintaPiso)
 const huella=agregar('Ciclovía: contacto',0,CUPO,[tintaPiso],['fuerzaC'],new T.PlaneGeometry(1,1).rotateX(-PI/2));huella.renderOrder=1
 const niveles=[bLejos,bMedia,bCerca]

 // ---- Perros: la misma malla y los mismos pasos de perros.js, sólo caminar, trotar y quieto. La correa son los últimos puntos.
 let perros=null
 async function jauria(){
  const r=await fetch(new URL('./calle/perro.bin',import.meta.url),{priority:'low'});if(!r.ok)throw Error('perro.bin '+r.status)
  let buf=await r.arrayBuffer();if(new Uint8Array(buf)[0]===31)buf=await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const n=new DataView(buf).getUint32(4,true),c=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,8,n))),al=b=>b+(-b%4+4)%4,CORREA=26
  let o=8+n;const idx=new Uint16Array(buf,o,c.i);o+=al(c.i*2);const uv=new Uint16Array(buf,o,c.v*2);o+=al(c.v*4)
  const V=c.v*3,F=c.cuadros,qp=new Int16Array(buf,o,V*F);o+=al(V*F*2);const qn=new Int8Array(buf,o,V*F);o+=al(V*F)
  const foto=await createImageBitmap(new Blob([new Uint8Array(buf,o,c.tex)],{type:'image/webp'})),total=c.v+CORREA
  const ciclos={},cual=c.ciclos.filter(x=>x[0]==='paso'||x[0]==='trote'||x[0]==='quieto');let fila=0
  for(const [k,,m,z] of cual){ciclos[k]={de:fila,n:m,zancada:z};fila+=m}
  // Media precisión: al perro le caben 0,2 mm. En w va la normal en dos bytes.
  const W=1024,R=Math.ceil(total/W),D=new Uint16Array(W*R*fila*4),A=new Int32Array(V),B=new Int32Array(V),cuello=new Float32Array(fila*3);let t=performance.now(),f=0
  for(const [,ini,m] of cual)for(let g=0;g<m;g++,f++){
   if(performance.now()-t>2){await ceder();t=performance.now()}
   for(let i=0;i<c.v;i++){
    const q0=(f*R*W+i)*4;let nx=0,ny=0,nz=0
    for(let e=0;e<3;e++){const k=i*3+e,j=(ini+g)*V+k;A[k]=g?((A[k]+qp[j]+32768)&65535)-32768:qp[j];B[k]=g?((B[k]+qn[j]+128)&255)-128:qn[j];D[q0+e]=A[k]+32768}
    nx=B[i*3];ny=B[i*3+1];nz=B[i*3+2];const l=abs(nx)+abs(ny)+abs(nz)||1;let x=nx/l,y=ny/l;if(nz<0){const u=(1-abs(y))*(x>=0?1:-1);y=(1-abs(x))*(y>=0?1:-1);x=u}
    D[q0+3]=Math.round((x*.5+.5)*255)|Math.round((y*.5+.5)*255)<<8
   }
   for(let e=0;e<3;e++)cuello[f*3+e]=c.collar[(ini+g)*3+e]
  }
  const cuadros=new T.DataTexture(D,W,R*fila,T.RGBAIntegerFormat,T.UnsignedShortType);cuadros.internalFormat='RGBA16UI';cuadros.needsUpdate=true
  const mapa=new T.Texture(foto);mapa.flipY=false;mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=telefono?1:4;mapa.needsUpdate=true
  const g=new T.BufferGeometry(),I=new Uint16Array(c.i+(CORREA/2-1)*6),U=new Uint16Array(total*2);I.set(idx);U.set(uv)
  for(let i=0,k=c.i;i<CORREA/2-1;i++){const a=c.v+2*i;I[k++]=a;I[k++]=a+1;I[k++]=a+2;I[k++]=a+2;I[k++]=a+1;I[k++]=a+3}
  g.setIndex(new T.BufferAttribute(I,1));g.setAttribute('position',vacio);g.setAttribute('normal',vacias);g.setAttribute('uv',new T.BufferAttribute(U,2,true))
  const vientre=.46*c.alto,m=new T.MeshStandardMaterial({map:mapa,roughness:1,metalness:0}),d=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false})
  m.side=T.DoubleSide;m.name='ciclovia-perro'
  const poner=s=>{
   Object.assign(s.uniforms,{perroC:{value:cuadros},bajoC:{value:new T.Vector3(...c.min)},altoC:{value:new T.Vector3(...c.max.map((x,i)=>x-c.min[i]))}})
   s.vertexShader=`uniform highp usampler2D perroC;uniform vec3 bajoC,altoC;attribute vec4 cuadroC,pelajeC,manoC,cuelloC;varying vec4 peloC;varying float tiraC;
uvec4 enPerro(float f){return texelFetch(perroC,ivec2(gl_VertexID%${W},int(f+.5)*${R}+gl_VertexID/${W}),0);}
vec3 normalP(uint o){vec2 e=vec2(float(o&255u),float(o>>8u))/127.5-1.;vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));float t=max(-n.z,0.);n.xy+=vec2(n.x>=0.?-t:t,n.y>=0.?-t:t);return normalize(n);}
`+s.vertexShader.replace('void main() {',`void main() {
 uvec4 a=enPerro(cuadroC.x),b=enPerro(cuadroC.y);peloC=pelajeC;tiraC=gl_VertexID>=${c.v}?1.:0.;
 vec3 lP=mix(vec3(a.xyz),vec3(b.xyz),cuadroC.z)/65535.*altoC+bajoC;lP.y=lP.y<${vientre.toFixed(4)}?lP.y*cuadroC.w:lP.y-${vientre.toFixed(4)}*(1.-cuadroC.w);
 if(tiraC>.5){int i=gl_VertexID-${c.v};float t=float(i/2)/${(CORREA/2-1).toFixed(1)};lP=mix(manoC.xyz,cuelloC.xyz,t);lP.y+=(i&1)==0?.011:-.011;lP.y-=manoC.w*4.*t*(1.-t);if(manoC.w<0.)lP=cuelloC.xyz;}`)
    .replace('#include <beginnormal_vertex>','vec3 objectNormal=tiraC>.5?vec3(1.,0.,0.):normalize(mix(normalP(a.w),normalP(b.w),cuadroC.z));').replace('#include <begin_vertex>','vec3 transformed=lP;')
   s.fragmentShader='varying vec4 peloC;varying float tiraC;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 {float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,peloC.rgb*clamp(pow(l/.1,.38),.35,1.25),peloC.a);if(tiraC>.5)diffuseColor.rgb=vec3(.05,.045,.05);}`)
  }
  for(const [x,k] of [[m,''],[d,'-silueta']]){x.onBeforeCompile=poner;x.customProgramCacheKey=()=>'ciclovia-perro'+k;liberables.push(x)}
  liberables.push(cuadros,mapa)
  const malla=agregar('Ciclovía: perros',0,PERROS,[m,d],['cuadroC','pelajeC','manoC','cuelloC'],g),N=[malla.geometry.attributes.cuelloC],est=[],col=new T.Color()
  const RAZAS=[[.57,1,1.06,0xc4a27a,.9],[.56,1,1.12,0xd9c194,.9],[.56,1,1.1,0x24211e,.92],[.47,1,.98,0x8a6040,.6],[.44,.95,1,0xd8cbb2,.85],[.6,1,1,0,0],[.38,.88,1.02,0x7a7875,.9],[.37,.78,1.06,0xa8743f,.4],[.31,.6,1.32,0x9c8466,.85],[.3,.64,1.22,0xcfb488,.8]]
  perros={pintar(actores,n,estados,px,oy,pz,dt){
   for(let i=0;i<n;i++){const s=estados[i];if(s?.perro>0)s.perro-=dt}
   for(let i=0;i<n;i++){
    const a=actores[i];if(!a||!a.vivo||a.clase!=='perro')continue
    const dx=a.x-px,dz=a.z-pz;if(dx*dx+dz*dz>(telefono?1600:8100))continue
    const e=est[i]??={fase:0,v:0,r:null,k:-1,y:0};if(e.k!==a.variante){e.k=a.variante;e.r=RAZAS[floor(azar(a.variante,1)*RAZAS.length)];col.setHex(e.r[3]);e.c=[col.r,col.g,col.b,e.r[4]]}
    const cruz=e.r[0],patas=e.r[1],ancho=e.r[2],k=cruz/(.6-vientre*(1-patas)),v=a.v||0,p=v<.12?ciclos.quieto:v/(ciclos.paso.zancada*k)>2.9?ciclos.trote:ciclos.paso
    e.fase=(e.fase+(p.zancada?v*dt/(p.zancada*k):dt/4))%1
    const h=malla.count;if(h>=PERROS)break
    const t=e.fase*p.n,j=floor(t),f0=p.de+j%p.n,f1=p.de+(j+1)%p.n,fk=t-j,y=suelo(a.x,a.z,a.a)-oy,D=malla.userData.datos,h4=h*4
    matriz(dx,y,dz,a.a+PI,0,0,k);for(let q=0;q<3;q++)me[q]*=ancho
    let r=D[0].array;r[h4]=f0;r[h4+1]=f1;r[h4+2]=fk;r[h4+3]=patas;r=D[1].array;for(let q=0;q<4;q++)r[h4+q]=e.c[q]
    // Correa: de la mano del dueño al collar, en el espacio del perro.
    const s=a.lider>=0&&a.lider!==i?estados[a.lider]:null,M4=D[2].array,C4=D[3].array
    let cx=cuello[f0*3]*(1-fk)+cuello[f1*3]*fk,cy=cuello[f0*3+1]*(1-fk)+cuello[f1*3+1]*fk,cz=cuello[f0*3+2]*(1-fk)+cuello[f1*3+2]*fk;cy=cy<vientre?cy*patas:cy-vientre*(1-patas)
    C4[h4]=cx;C4[h4+1]=cy;C4[h4+2]=cz;M4[h4+3]=-1
    if(s?.vivo&&s.f){
     s.perro=.5;const w=s.sec?.mano,L=actores[a.lider];let mx=.24,my=.8,mz=-.12
     if(w&&s.mezcla>=1){const u=(s.fA-s.sec.de)*3,z=(s.fB-s.sec.de)*3;mx=w[u]+(w[z]-w[u])*s.fk;my=w[u+1]+(w[z+1]-w[u+1])*s.fk;mz=w[u+2]+(w[z+2]-w[u+2])*s.fk}
     mx*=s.escala;my=(my-.09)*s.escala;mz=(mz-.03)*s.escala
     const ca=cos(L.a),sa=sin(L.a),X=L.x+mx*ca-mz*sa-a.x,Z=L.z+mx*sa+mz*ca-a.z,Y=s.y+my-oy-y,b=a.a+PI,cb=cos(b),sb=sin(b)
     const lx=(X*cb+Z*sb)/(k*ancho),lz=(-X*sb+Z*cb)/k,ly=Y/k,largo=hypot(lx-cx,ly-cy,lz-cz)*k
     if(largo<3){M4[h4]=lx;M4[h4+1]=ly;M4[h4+2]=lz;M4[h4+3]=max(.02,min(.5,(1.75-largo)*.45))/k}
    }
    malla.instanceMatrix.array.set(me,h*16);malla.count++
    matriz(dx,y+.015,dz,a.a,0,0,1);for(let q=0;q<3;q++){me[q]*=.5*k;me[8+q]*=1.25*k}
    meter(huella,.55,0,0,0)
   }
  }}
 }
 // ---- Quién es quién
 const con=u=>figuras.filter(f=>f.usos.includes(u)),listas={pie:con('pie'),corre:con('corre'),urbana:con('urbana'),mtb:con('mtb'),ruta:con('ruta'),nino:con('nino'),nina:con('nina'),patin:con('patin'),patineta:con('patineta'),silla:con('silla')}
 for(const k in listas)if(!listas[k].length)listas[k]=k==='nino'||k==='nina'?[]:listas.pie
 const montables=['urbana','mtb','ruta'].filter(k=>bicis[k]&&listas[k].length&&listas[k][0].usos.includes(k))
 const estados=[],M=new T.Matrix4(),me=M.elements
 const nuevo=()=>({vivo:false,clase:'',variante:-1,x:0,z:0,f:null,bici:null,modo:'',sec:null,antes:null,mezcla:1,cambio:.2,fase:0,rueda:0,nivel:0,asoma:0,c1:0,c2:0,c3:0,c4:0,nb:undefined,vb:0,tb:0,espera:0,dentro:false,pausa:0,casco:null,morral:null,escala:1,y:0,cuesta:0,ladeo:0,a:0,semilla:0,alterna:0,
  fA:0,fB:0,fk:0,nino:null,perro:0,reloj:0})
 // La persona menos vista por ahí cerca, para que no se repitan cara y ropa.
 function escoger(l,s,v){
  let mejor=l[0],m=Infinity
  for(let i=0;i<l.length;i++){
   const f=l[i];let c=azar(v,40+i)*.012
   for(const e of estados)if(e&&e!==s&&e.vivo&&(e.f===f||e.nino===f)){const x=e.x-s.x,z=e.z-s.z;c+=1/(12+hypot(x,z))}
   if(c<m){m=c;mejor=f}
  }
  return mejor
 }
 function vestir(s,a){
  const v=a.variante|0,c=a.clase;s.semilla=v;s.vivo=true;s.clase=c;s.variante=v;s.asoma=0;s.sec=null;s.antes=null;s.mezcla=1;s.modo='';s.nb=undefined;s.tb=s.espera=s.pausa=0;s.dentro=false;s.rueda=azar(v,3);s.nivel=-1;s.fase=azar(v,1)
  let tipo=null
  if(c==='biciNino')tipo=azar(v,2)<.4&&bicis.nina&&listas.nina.length?'nina':'nino'
  else if(c==='biciSilla')tipo='urbana'
  else if(c==='bici')tipo=a.bici===2?'ruta':a.bici===1?'mtb':'urbana'
  if(tipo&&!(bicis[tipo]&&listas[tipo].length))tipo=montables[0]
  s.bici=tipo&&bicis[tipo]
  const l=listas[tipo??(c==='patina'?'patin':c==='patineta'?'patineta':c==='corre'||c==='trota'?'corre':'pie')]
  s.x=a.x;s.z=a.z;s.f=null;s.f=l.length?escoger(l,s,v):figuras[0]
  const t=s.f.tintes??{},colores=t.arriba??CAMISETA
  for(let k=0;k<4;k++){s.c1=de(colores,v,5+k*31);let otro=false;for(const e of estados)if(e!==s&&e?.vivo&&e.f===s.f&&e.c1===s.c1)otro=true;if(!otro)break}
  s.c2=de(t.abajo??PANTALON,v,6)
  s.c3=de(s.f.nino?NINOS:PINTURA,v,7);s.c4=de(PINTURA,v,8)
  s.casco=sueltos[c==='biciNino'?'cascoNino':tipo==='ruta'?'cascoRuta':'cascoUrbano'];if(!s.casco||!(tipo||c==='patina'||c==='patineta')||(tipo==='urbana'||tipo==='mtb')&&azar(v,9)<.3)s.casco=null
  s.c5=de(s.f.nino?NINOS:CASCO,v,10);s.morral=tipo!=='ruta'&&c!=='biciSilla'&&c!=='corre'&&c!=='biciNino'&&azar(v,11)<.22?sueltos.morral:null
  s.escala=(s.f.escala??1)*(.965+.07*azar(v,12))
  s.n1=de(NINOS,v,14);s.n2=de(PANTALON,v,15);s.n3=de(NINOS,v,16);s.reloj=azar(v,17)
  s.nino=c==='biciSilla'&&sueltos.sillaNino&&listas.silla[0]?.sec.silla?listas.silla[floor(azar(v,13)*listas.silla.length)]:null
 }
 function secuencia(s,modo){
  // Siempre hay pose: la del modo, la de andar o, si faltara, la primera que tenga esa persona.
  const c=s.f.sec,x=(s.bici?c[s.bici.modos[modo]??'']??c[s.bici.modos.bici]:c[modo]??c.camina)??s.f.primera
  if(x===s.sec)return
  if(s.sec){s.antes=s.fk>.5?s.fB:s.fA;s.mezcla=0;s.cambio=s.bici?.38:.25}
  s.sec=x;s.modo=modo
 }
 const cuadro=(s,fase,dt)=>{
  const n=s.sec.n,t=(fase%1+1)%1*n,j=floor(t);s.fA=s.sec.de+j%n;s.fB=s.sec.de+(j+1)%n;s.fk=t-j
  if(s.mezcla<1){s.mezcla=min(1,s.mezcla+dt/s.cambio);const r=s.fk>.5?s.fB:s.fA;s.fA=s.antes;s.fB=r;s.fk=paso(s.mezcla)}
 }
 // Matriz: lugar, rumbo, cuesta y ladeo, con la escala de la persona.
 function matriz(x,y,z,a,cuesta,ladeo,k){
  const ca=cos(a),sa=sin(a),cp=cos(cuesta),sp=sin(cuesta),cl=cos(ladeo),sl=sin(ladeo)
  // Ry(−a)·Rx(cuesta)·Rz(−ladeo)
  const m00=ca,m02=-sa,m20=sa,m22=ca,r00=m00,r01=m02*sp,r02=m02*cp,r20=m20,r21=m22*sp,r22=m22*cp
  me[0]=(r00*cl-r01*sl)*k;me[1]=(-cp*sl)*k;me[2]=(r20*cl-r21*sl)*k
  me[4]=(r00*sl+r01*cl)*k;me[5]=(cp*cl)*k;me[6]=(r20*sl+r21*cl)*k
  me[8]=r02*k;me[9]=-sp*k;me[10]=r22*k
  me[12]=x;me[13]=y;me[14]=z
 }
 const meter=(o,a,b,c,d,e,f,g,h,i,j,k,l)=>{
  const n=o.count;if(n>=o.userData.cupo)return
  o.instanceMatrix.array.set(me,n*16);const D=o.userData.datos,n4=n*4
  let r=D[0].array;r[n4]=a;r[n4+1]=b;r[n4+2]=c;r[n4+3]=d
  if(D[1]){r=D[1].array;r[n4]=e;r[n4+1]=f;r[n4+2]=g;r[n4+3]=h}
  if(D[2]){r=D[2].array;r[n4]=i;r[n4+1]=j;r[n4+2]=k;r[n4+3]=l}
  o.count++
 }
 const radioA=telefono?26:80
 const RP=(telefono?11:18)**2,RB=(telefono?6:7)**2,RM=telefono?0:19**2
 let cuenta=0,corteP=RP,corteB=RB,corteM=RM
 // Las distancias más cortas, en orden: la última es hasta dónde alcanza el cupo de cerca.
 const cortos=n=>({n:0,d:new Float32Array(n+1)}),masP=cortos(NC),masB=cortos(NB),masM=cortos(NB+NM)
 const anotar=(l,d)=>{const D=l.d,m=D.length-1;let i=l.n;if(i===m&&d>=D[i-1])return;if(i<m)l.n++;else i--;for(;i>0&&D[i-1]>d;i--)D[i]=D[i-1];D[i]=d}
 const hasta=(l,r)=>l.n<l.d.length-1?r:Math.min(r,l.d[l.n-1])
 // En celular «cerca» es la malla media.
 const base=(p,n)=>p.base[n===2&&telefono?1:2-n]
 // Nivel con cambio gradual: `nivel` va de 0 (lejos) a 1 (cerca) y en medio se dibujan los dos, tramados.
 const ir=(v,meta,dt)=>v<0?meta:v<meta?min(meta,v+dt*4):max(meta,v-dt*4)
 const dibujarPersona=(s,f,asoma,c1,c2,cerca,casco,bota)=>{
  if(cerca>0)meter(pCerca,s.fA,s.fB,s.fk,bota?-f.base[0]:f.base[0],c1,c2,cerca<1?cerca*asoma:asoma,casco)
  if(cerca<1)meter(pLejos,s.fA,s.fB,s.fk,bota?-f.base[1]:f.base[1],c1,c2,cerca>0?-(1-cerca):asoma,casco)
 }
 // Pieza suelta colgada de un hueso (−1: del cuerpo entero), en el lugar que tiene con la persona en reposo.
 const colgar=(o,p,s,hueso,x,y,z,k,c1,c2)=>meter(o,p.base[o===sCerca?0:1],y,z,-1-k,c1,c2,s.asoma,x,s.fA,s.fB,s.fk,hueso)
 const arreos=(s,o,modo)=>{
  const f=s.f,R=f.rep
  if(s.casco)colgar(o,s.casco,s,4,0,f.craneo.y,f.craneo.z,f.casco,s.c5,0x18191c)
  if(s.morral)colgar(o,s.morral,s,2,0,f.craneo.morral[0],f.craneo.morral[1]-.005,f.nino?.8:1,s.c4,0x222428)
  if(modo==='bebe'&&sueltos.caramanola)colgar(o,sueltos.caramanola,s,f.mano,f.puño[0],f.puño[1],f.puño[2],1,s.c5,0x222428)
  if(modo==='patina'&&sueltos.patin){
   const d=R[13][0]>0?13:16,i=29-d
   colgar(o,sueltos.patin,s,d,R[d][0],0,R[d][2],1,s.c4,0x222428);colgar(o,sueltos.patinIzq,s,i,R[i][0],0,R[i][2],1,s.c4,0x222428)
  }
  if(modo==='patineta'&&sueltos.patineta)colgar(o,sueltos.patineta,s,-1,0,0,0,1,s.c4,s.c3)
 }
 function pintar(actores,n,camara,dt){
  dt=min(dt,.1);cuenta++
  const px=camara.position.x,pz=camara.position.z,oy=camara.position.y-1.7
  raiz.position.set(px,oy,pz)
  for(const m of mallas)m.count=0
  let nP=0
  masP.n=masB.n=masM.n=0
  for(let i=0;i<n;i++){
   const a=actores[i],s=estados[i]??=nuevo()
   if(!a||!a.vivo||a.clase==='perro'){s.vivo=false;continue}
   if(!s.vivo||s.clase!==a.clase||s.variante!==a.variante||abs(a.x-s.x)+abs(a.z-s.z)>12)vestir(s,a)
   const dx=a.x-px,dz=a.z-pz,d2=dx*dx+dz*dz,v=a.v||0
   // El suelo se consulta cada pocos cuadros lejos y siempre cerca.
   if(!s.asoma||d2<900||(cuenta+i)%4===0){
    const y=suelo(a.x,a.z,a.a);s.y=y
    if(s.bici&&(!s.asoma||(cuenta+i)%3===0)){const u=sin(a.a)*.6,w=-cos(a.a)*.6;s.meta=atan((suelo(a.x+u,a.z+w,a.a)-suelo(a.x-u,a.z-w,a.a))/1.2)}
   }
   s.cuesta+=((s.meta||0)-s.cuesta)*min(1,s.asoma?dt*6:1)
   const avance=v*dt;s.x=a.x;s.z=a.z;s.asoma=min(1,s.asoma+dt*2.2)
   const ladeoMeta=s.bici||a.clase==='patina'||a.clase==='patineta'?(a.incl??atan((a.giro||0)*v/9.8)):0
   let modo,fase
   if(s.bici){
    const A=s.bici.anclas;s.rueda=(s.rueda+avance/(G*A.radioRueda))%1
    s.fase=a.fase
    const g=a.gesto
    modo=v<.35&&(a.quieto===undefined||a.quieto>.15||g==='espera')?'espera':g==='saluda'?'saluda':g==='toma'||g==='bebe'?'bebe':((a.pend??s.cuesta)>.055&&v<5.2&&s.semilla%3!==0)?'sube':'bici'
    if(modo==='bici'&&s.semilla%5===0&&v>3){s.alterna+=dt;if(s.alterna%34>30.5&&a.pedalea!==false)modo='bebe'}
    fase=a.fase
   }else if(a.clase==='patina'||a.clase==='patineta'){modo=a.clase==='patina'?'patina':'patineta';fase=a.fase}
   else{
    modo=v<.25?'quieto':v<2?'camina':v<3.1?'trota':'corre'
    const k=modo==='camina'?1:modo==='trota'?2:3
    if(modo==='quieto')s.fase=(s.fase+dt/4)%1
    else s.fase=(s.fase+avance/(s.f.paso[k]*s.escala))%1
    fase=s.fase;if(s.perro>0&&modo!=='corre'&&modo!=='quieto')modo=modo==='camina'?'correa':'correaTrota'
   }
   secuencia(s,modo);cuadro(s,fase,dt)
   let ladeo=ladeoMeta;if(modo==='espera')ladeo=-.12;else if(modo==='sube')ladeo+=.07*sin(G*fase)
   s.ladeo+=(ladeo-s.ladeo)*min(1,dt*(modo==='sube'?14:7))
   const dp=s.dentro?d2*.7:d2;anotar(masP,dp)
   // Quien cambió de nivel espera un segundo antes de volver a cambiar: en el borde nadie titila.
   s.pausa-=dt;if(s.pausa<=0||!s.asoma){const e=dp<=corteP;if(e!==s.dentro){s.dentro=e;s.pausa=1}}
   const dentro=s.dentro&&nP<pCerca.userData.cupo,x=dx,z=dz,y=s.y-oy;if(dentro)nP++
   s.nivel=ir(s.nivel,dentro?1:0,dt)
   const lejos=d2>250*250;if(lejos)continue
   if(s.bici){
    matriz(x,y,z,a.a,s.cuesta,s.ladeo,1)
    const e=s.bici,t=tipoBici[e.nombre],db=s.nb===2?d2*.7:d2,dm=s.nb>=1?d2*.7:d2,c=db<=corteB?2:bMedia&&dm<=corteM?1:0
    anotar(masB,db);anotar(masM,dm)
    s.nb=s.nb===undefined?c:s.nb;s.espera-=dt
    if(s.nb!==c&&s.espera<=0){s.vb=s.nb;s.nb=c;s.tb=.25;s.espera=1.2}
    const mz=s.tb>0?1-s.tb/.25:1;if(s.tb>0)s.tb-=dt
    meter(niveles[s.nb],base(e,s.nb),fase,s.rueda,t,s.c3,s.c4,mz<1?mz:s.asoma,0,0,0,0,-1)
    if(mz<1)meter(niveles[s.vb],base(e,s.vb),fase,s.rueda,t,s.c3,s.c4,-(1-mz),0,0,0,0,-1)
   }
   matriz(x,y,z,a.a,s.bici?s.cuesta:0,s.ladeo,s.bici?s.sec.talla:s.escala)
   dibujarPersona(s,s.f,s.asoma,s.c1,s.c2,s.nivel,(s.casco?1:-1)*(s.f.indice+1),a.clase==='patina')
   if(sLejos&&d2<radioA*radioA)arreos(s,s.nivel>.5?sCerca:sLejos,s.modo)
   if(s.nino){
    const f=s.nino,c=f.sec.silla,t=(s.reloj=(s.reloj+dt*.12)%1)*c.n,j=floor(t);s.fA=c.de+j%c.n;s.fB=c.de+(j+1)%c.n;s.fk=t-j
    matriz(x,y,z,a.a,s.cuesta,s.ladeo,c.talla);dibujarPersona(s,f,s.asoma,s.n1,s.n2,s.nivel,(sueltos.cascoNino?1:-1)*(f.indice+1))
    if(d2<radioA*radioA){
     const o=s.nivel>.5?sCerca:sLejos;if(sueltos.cascoNino)colgar(o,sueltos.cascoNino,s,4,0,f.craneo.y,f.craneo.z,f.casco,s.n3,0x18191c)
     const u=s.bici.anclas.silla;matriz(x,y,z,a.a,s.cuesta,s.ladeo,1);colgar(o,sueltos.sillaNino,s,-1,u[0],u[1],u[2],1,s.c4,0x2a2c30)
    }
   }
   if(d2<70*70){
    const pared=s.bici?1:0;matriz(x,y+.015,z,a.a,s.cuesta,0,1)
    const an=pared?.62:.62,la=pared?2.1:.72;for(let k=0;k<3;k++){me[k]*=an;me[8+k]*=la}
    meter(huella,pared?.5:.62,0,0,0)
   }
  }
  perros?.pintar(actores,n,estados,px,oy,pz,dt)
  // Se mueve con la cámara: la sombra del sol, que se dibuja antes, necesita ya su lugar de este cuadro.
  raiz.updateMatrixWorld(true)
  // Cuadro siguiente: de cerca, los más próximos que quepan en el cupo.
  corteP=hasta(masP,RP);corteB=hasta(masB,RB);corteM=NM?hasta(masM,RM):0
  for(const m of mallas){
   m.visible=m.count>0&&cuenta>ESTRENO;if(!m.count)continue
   m.instanceMatrix.clearUpdateRanges();m.instanceMatrix.addUpdateRange(0,m.count*16);m.instanceMatrix.needsUpdate=true
   for(const g of m.userData.datos){g.clearUpdateRanges();g.addUpdateRange(0,m.count*4);g.needsUpdate=true}
  }
 }
 await jauria().catch(e=>console.warn('Perros de la ciclovía',e))
 // Entra completa a la escena: así prepararProgramas.js compila todos sus materiales antes de que se vean.
 scene.add(raiz)
 return {raiz,mallas,figuras,pintar,get memoria(){return memoria},liberar(){scene.remove(raiz);for(const x of liberables)x.dispose()}}
}
