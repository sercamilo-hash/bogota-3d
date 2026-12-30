// Cabinas del TransMiCable en marcha, y lo de adentro de las estaciones al acercarse. Lo monta pisos.js: suma los pisos de las
// estaciones a pisosCerro.js y mueve las cabinas.
import {Batch,mats,mobile} from './render.js'
import * as motor from './render.js'
import {tr} from './idioma.js'
import {pisosCerro} from './pisosCerro.js'
import {cabinas,capas,viaje,preparar,estaciones,aBordo} from './cableBolivar.js'
const {hypot,max,min}=Math
pisosCerro.push(...capas,viaje)
const LINEA=[-4070,-3090,15000,17930],VER=mobile?900:2200,CERCA=mobile?32:62,CUPO=mobile?14:24,ENTRA=mobile?75:115,SALE=ENTRA*1.35,GENTE=mobile?40:80
export function transmicable(T,scene,altura,{estatica=false}={}){
 preparar(altura,tr)
 if(!mats.calMonserrate)motor.calDeNoche?.() // lo que se ve por dentro: sin manchas de intemperie y con luz de noche
 let lotes=null,modelo=null,pedido=null,dentro=null,sala=null,obra=null,antes=0
 const M=new T.Matrix4(),nave=estaciones.map(()=>null)
 // En un celular sin enlace en paralelo, un programa que nace al verse detiene el cuadro. Las cabinas lo piden desde que se arman, a
 // 900 m, y lo de adentro espera este rato sin mostrarse, salvo que uno ya esté ahí.
 const anticipar=scene.userData.anticiparPrograma,PREPARA=1200
 // Vidrio ahumado de las cabinas, la taquilla y el puesto de control: deja ver quién va adentro.
 const vidrio=()=>{if(!mats.vidrioCable)motor.addMat?.('vidrioCable',null,{transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide,envMap:mats.env,combine:T.MixOperation,reflectivity:.12,specular:0x5a5f63,shininess:70});return mats.vidrioCable?'vidrioCable':null}
 function malla(f,n,nombre,sombra=false){
  const g=new T.Group(),b=new Batch(g,false);f(b);b.finish()
  const u=g.children[0],o=new T.InstancedMesh(u.geometry,u.material??mats.solid,n);o.name='TransMiCable · '+nombre;o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;o.castShadow=sombra&&!mobile;o.receiveShadow=true;o.count=0;scene.add(o);anticipar?.(o);return o
 }
 const poner=(o,c,x=0)=>{M.set(c.u,0,-c.v,c.x+c.u*x, 0,1,0,c.y, c.v,0,c.u,c.z+c.v*x, 0,0,0,1);o.setMatrixAt(o.count++,M)}
 function mover(p){
  const lejos=hypot(max(LINEA[0]-p.x,0,p.x-LINEA[1]),max(LINEA[2]-p.z,0,p.z-LINEA[3]))
  if(lejos>VER){if(lotes)for(const o of lotes)o.visible=false;return}
  if(!modelo){pedido??=import('./cableBolivarCabina.js').then(m=>{modelo=m}).catch(e=>{pedido=null;console.warn('Cabinas del TransMiCable',e)});return}
  if(!lotes){
   const q=modelo,v=vidrio();lotes=[malla(b=>q.cabina(b,2),CUPO,'cerca',true),malla(b=>q.cabina(b,0),cabinas.length,'lejos'),malla(q.hoja,2*CUPO,'puertas')]
   for(let i=0;i<q.VARIANTES;i++)lotes.push(malla(b=>q.pasajeros(b,i),CUPO,'pasajeros '+i))
   if(v)lotes.push(malla(b=>q.vidrios(b,v),CUPO,'vidrios'),malla(b=>q.vidrioHoja(b,v),2*CUPO,'vidrios de puerta'))
  }
  const [cerca,lejanas,puertas]=lotes,V=modelo.VARIANTES,cristal=lotes[3+V],cristalPuerta=lotes[4+V],mia=aBordo();for(const o of lotes){o.visible=true;o.count=0}
  for(const c of cabinas){
   const d=hypot(c.x-p.x,c.z-p.z);if(d>VER)continue
   if(d<CERCA&&cerca.count<CUPO){
    poner(cerca,c);if(cristal)poner(cristal,c)
    for(const s of [-1,1]){const x=s*(.37+.62*min(1,c.puerta));poner(puertas,c,x);if(cristalPuerta)poner(cristalPuerta,c,x)}
    // Unas dos de cada tres llevan gente; la del jugador va para él solo.
    const k=c.k*7%9;if(c!==mia&&k<6)poner(lotes[3+k%V],c)
   }else poner(lejanas,c)
  }
  for(const o of lotes){o.instanceMatrix.needsUpdate=true;if(!o.count)o.visible=false}
 }
 // ---------- Por dentro ----------
 function soltar(k){const q=nave[k];nave[k]=null;if(obra?.k===k)obra=null;if(!q)return;scene.remove(q.g);for(const o of q.g.children)o.geometry.dispose()}
 function armar(k){
  const g=new T.Group(),b=new Batch(g,false),v=vidrio();g.name='TransMiCable · interior '+estaciones[k].id
  nave[k]={g,lista:false,gente:null};obra={k,g,b,paso:dentro.interior(b,k,v)}
 }
 function seguir(ms){
  const fin=performance.now()+ms,{k,g,b,paso}=obra
  while(performance.now()<fin)if(paso.next().done){
   b.finish();for(const o of g.children){o.castShadow=false;o.receiveShadow=true;o.matrixAutoUpdate=false}
   scene.add(g);nave[k].lista=true;nave[k].gente=dentro.gente(k);obra=null
   if(anticipar){g.userData.anticiparMateriales=true;anticipar(g);g.visible=false;nave[k].desde=performance.now()+PREPARA}
   return
  }
 }
 function interiores(p,dt){
  if(estatica)return
  for(const [k,e] of estaciones.entries()){
   const d=hypot(p.x-e.centro[0],p.z-e.centro[1])
   if(nave[k]){const n=nave[k];if(d>SALE)soltar(k);else if(n.lista&&!n.g.visible&&(d<30||performance.now()>n.desde))n.g.visible=true;continue}
   if(d>ENTRA)continue
   if(!dentro){antes||=import('./cableBolivarInterior.js').then(m=>{dentro=m}).catch(e=>{console.warn('Interior del TransMiCable',e)});return}
   if(!obra)armar(k)
  }
  if(obra)seguir(mobile?2:3)
  personas(p,dt)
 }
 function personas(p,dt){
  let q=null;for(const [k,n] of nave.entries())if(n?.lista&&hypot(p.x-estaciones[k].centro[0],p.z-estaciones[k].centro[1])<GENTE)q=n
  if(!q){if(sala?.f)sala.f.raiz.visible=false;return}
  sala??=(import('./figurasSala.js').then(m=>{sala.f=m.figurasSala({T,scene,cupo:12})}).catch(e=>console.warn('Gente del TransMiCable',e)),{f:null})
  const f=sala.f;if(!f)return
  f.pedir();if(!f.armada)return
  // De noche las figuras reciben la luz de las lámparas de la estación.
  if(!sala.luz){sala.luz=[];f.raiz.traverse(o=>{const m=o.material;if(m?.isMeshStandardMaterial&&!sala.luz.includes(m)){m.emissiveMap=m.map;m.emissive.setRGB(1,.92,.78);m.needsUpdate=true;sala.luz.push(m)}});if(anticipar){anticipar(f.raiz);sala.desde=performance.now()+PREPARA}}
  if(performance.now()<sala.desde){f.raiz.visible=false;return}
  for(const m of sala.luz)m.emissiveIntensity=.55*(mats.noche?.value??0)
  f.raiz.visible=true;f.empezar(p.x,p.y??altura(p.x,p.z),p.z);for(const o of q.gente){dentro.andar(o,dt);f.poner(o,dt,o.x,o.y,o.z,o.a,o.v)}f.terminar()
 }
 let previo=0
 return {actualizar(p){const ya=performance.now(),dt=min(.1,(ya-previo)/1000);previo=ya;mover(p);interiores(p,dt)}}
}
