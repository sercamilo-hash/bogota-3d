// BAUPLAN · Gemelo Digital de Bogotá — Desarrollo Urbano, Construcción e Infraestructura
// Incluye: Radar En Obra (322 proyectos + API en vivo IDECA/OSM + GeoJSON), Vuelo de Pájaro (V),
// Modo Maqueta Arquitectónica (Clay), Raycasting de Balizas 3D, Enlace Directo a Vista,
// Asoleamiento en vivo, Cargador .GLB con Recorte de Lote y Pines Ciudadanos.
import {GLTFLoader} from './GLTFLoader.js'
import {estacionesMetro,puntoMetro,cotaMetro,estacion72} from './metro.js'
import {obras as obrasBase} from './obrasDatos.js'

const CLAVE_ESTADO='bauplan.propuestas.v1'
const {cos,sin,PI,round,max,min,hypot}=Math

function xyALatLon(x,z){
 const n=-0.4579*x-0.889*z
 const e=0.889*x-0.4579*z
 return {
  lat:4.6771797+n/110585,
  lon:-74.0526848+e/110954
 }
}

function latLonAXy(lat,lon){
 const n=(lat-4.6771797)*110585
 const e=(lon+74.0526848)*110954
 return {
  x:-0.4579*n+0.889*e,
  z:-0.889*n-0.4579*e
 }
}

function formatoHora(h){
 const hh=Math.floor(h)
 const mm=h%1?'30':'00'
 return `${String(hh).padStart(2,'0')}:${mm}`
}

function cargarEstado(){
 try{
  const raw=localStorage.getItem(CLAVE_ESTADO)
  if(raw)return JSON.parse(raw)
 }catch{}
 return {
  votos:{bulevar72:128,pasarela72:94},
  votados:{},
  pines:null
 }
}

function guardarEstado(est){
 try{localStorage.setItem(CLAVE_ESTADO,JSON.stringify(est))}catch{}
}

function contarTriangulos(obj){
 let mallas=0,tris=0
 obj.traverse(o=>{
  if(o.isMesh&&o.geometry){
   mallas++
   const g=o.geometry
   if(g.index)tris+=g.index.count/3
   else if(g.attributes.position)tris+=g.attributes.position.count/3
  }
 })
 return {mallas,tris:round(tris)}
}

const FASES_METRO=['Estructura','Cerchas','Cubierta','Fachada']
const TIPO_LABEL={
 metro:'Metro PLMB',
 edificio:'Edificio',
 excavacion:'Excavación',
 vial:'Infraestructura Vial',
 redes:'Redes',
 geojson:'Base Oficial'
}
const TIPO_COLOR={
 metro:0xe5b84b,
 edificio:0x22c55e,
 excavacion:0xf43f5e,
 vial:0x38bdf8,
 redes:0x94a3b8,
 geojson:0xa855f7
}

function construirCatalogoObras(){
 const items=[]
 estacionesMetro.forEach((est,idx)=>{
  const s=(est.inicio+est.fin)*0.5
  const pt=puntoMetro(s,0)
  const largo=round(Math.abs(est.fin-est.inicio))
  const ancho=round(est.ancho||24)
  items.push({
   id:'metro-'+est.numero,
   tipo:'metro',
   nombre:`Estación Metro ${est.nombre}`,
   entidad:'Empresa Metro de Bogotá (PLMB)',
   estado:`En obra · Fase: ${FASES_METRO[est.fase]||'Estructura'}`,
   x:round(pt.x*10)/10,
   z:round(pt.z*10)/10,
   area:largo*ancho,
   dims:`${largo} × ${ancho} m`,
   estIdx:idx,
   fuente:'PLMB'
  })
 })

 obrasBase.forEach((o,i)=>{
  const area=round((o.largo||10)*(o.ancho||10))
  const etiqueta=o.tipo==='edificio'?'Proyecto Edificación':o.tipo==='excavacion'?'Excavación / Cimentación':o.tipo==='vial'?'Frente de Obra Vial':'Intervención Redes'
  items.push({
   id:`obra-${o.id}-${i}`,
   tipo:o.tipo,
   nombre:`${etiqueta} #${Math.abs(o.id)}`,
   entidad:o.tipo==='vial'||o.tipo==='redes'?'IDU / SDM · Infraestructura':'Desarrollo Urbano (OSM/Catastro)',
   estado:'En construcción',
   x:round(o.x*10)/10,
   z:round(o.z*10)/10,
   area,
   dims:`${round(o.largo)} × ${round(o.ancho)} m`,
   fuente:'OSM / SDM'
  })
 })
 return items
}

function centroideGeoJSON(geom){
 if(!geom||!geom.coordinates)return null
 const pts=[]
 const recorrer=c=>{
  if(typeof c[0]==='number'&&typeof c[1]==='number')pts.push(c)
  else if(Array.isArray(c))for(const x of c)recorrer(x)
 }
 recorrer(geom.coordinates)
 if(!pts.length)return null
 let slon=0,slat=0
 for(const [lon,lat] of pts){slon+=lon;slat+=lat}
 return [slon/pts.length,slat/pts.length]
}

function crearPropuestasDemo(T,altura){
 const grupoBulevar=new T.Group()
 grupoBulevar.name='BAUPLAN_Bulevar_Calle72'
 grupoBulevar.visible=false

 const matVerde=new T.MeshStandardMaterial({color:0x2d7a46,roughness:0.85})
 const matCopa=new T.MeshStandardMaterial({color:0x398c4a,roughness:0.8})
 const matTronco=new T.MeshStandardMaterial({color:0x6b4a30,roughness:0.9})
 const matSolar=new T.MeshStandardMaterial({color:0x1b365d,roughness:0.3,metalness:0.45})
 const matMadera=new T.MeshStandardMaterial({color:0xb8804a,roughness:0.75})
 const matCiclo=new T.MeshStandardMaterial({color:0x1e7cb8,roughness:0.7})

 const sCentro=(estacion72[0]+estacion72[1])*0.5
 const largo=max(90,estacion72[1]-estacion72[0])

 for(let ds=-largo*0.55;ds<=largo*0.55;ds+=10){
  const s=sCentro+ds
  for(const lado of [-13.5,13.5]){
   const pt=puntoMetro(s,lado)
   const y=altura(pt.x,pt.z)
   const jardin=new T.Mesh(new T.BoxGeometry(3.2,0.25,9.5),matVerde)
   jardin.position.set(pt.x,y+0.12,pt.z)
   jardin.rotation.y=-pt.a
   grupoBulevar.add(jardin)

   const ciclo=new T.Mesh(new T.BoxGeometry(2.2,0.12,9.8),matCiclo)
   const ptC=puntoMetro(s,lado>0?lado-2.8:lado+2.8)
   ciclo.position.set(ptC.x,altura(ptC.x,ptC.z)+0.08,ptC.z)
   ciclo.rotation.y=-ptC.a
   grupoBulevar.add(ciclo)

   const tronco=new T.Mesh(new T.CylinderGeometry(0.22,0.3,2.8,6),matTronco)
   tronco.position.set(pt.x,y+1.4,pt.z)
   grupoBulevar.add(tronco)
   const copa=new T.Mesh(new T.DodecahedronGeometry(2.1,0),matCopa)
   copa.position.set(pt.x,y+3.8,pt.z)
   grupoBulevar.add(copa)
  }
 }

 for(let ds=-largo*0.42;ds<=largo*0.42;ds+=12){
  const s=sCentro+ds
  const pt=puntoMetro(s,0)
  const yCota=cotaMetro(s,altura)+7.8
  const panel=new T.Mesh(new T.BoxGeometry(16.5,0.35,10.5),matSolar)
  panel.position.set(pt.x,yCota,pt.z)
  panel.rotation.y=-pt.a
  grupoBulevar.add(panel)

  const viga=new T.Mesh(new T.BoxGeometry(17.2,0.45,0.55),matMadera)
  viga.position.set(pt.x,yCota-0.35,pt.z)
  viga.rotation.y=-pt.a
  grupoBulevar.add(viga)
 }

 const grupoPasarela=new T.Group()
 grupoPasarela.name='BAUPLAN_Pasarela_Calle72'
 grupoPasarela.visible=false

 const matAcero=new T.MeshStandardMaterial({color:0xd8dee6,roughness:0.4,metalness:0.5})
 const matVidrio=new T.MeshStandardMaterial({color:0x4ea8c9,roughness:0.15,metalness:0.2,transparent:true,opacity:0.55})
 const matPlaza=new T.MeshStandardMaterial({color:0xc9b59c,roughness:0.85})

 const pt72=puntoMetro(sCentro,0)
 const y72=altura(pt72.x,pt72.z)
 const tablero=new T.Mesh(new T.BoxGeometry(34,0.6,5.4),matAcero)
 tablero.position.set(pt72.x,y72+6.4,pt72.z)
 tablero.rotation.y=-pt72.a
 grupoPasarela.add(tablero)

 const baranda1=new T.Mesh(new T.BoxGeometry(34,1.3,0.18),matVidrio)
 baranda1.position.set(pt72.x+sin(pt72.a)*2.6,y72+7.3,pt72.z+cos(pt72.a)*2.6)
 baranda1.rotation.y=-pt72.a
 grupoPasarela.add(baranda1)

 for(const lado of [-16,16]){
  const ptT=puntoMetro(sCentro,lado)
  const yT=altura(ptT.x,ptT.z)
  const torre=new T.Mesh(new T.BoxGeometry(4.6,7.2,5.6),matAcero)
  torre.position.set(ptT.x,yT+3.6,ptT.z)
  torre.rotation.y=-ptT.a
  grupoPasarela.add(torre)

  const plaza=new T.Mesh(new T.BoxGeometry(12,0.22,16),matPlaza)
  plaza.position.set(ptT.x,yT+0.12,ptT.z)
  plaza.rotation.y=-ptT.a
  grupoPasarela.add(plaza)
 }

 return [
  {
   id:'bulevar72',
   nombre:'Bulevar Verde + Cubierta Solar (Calle 72)',
   autor:'BAUPLAN · @colectivo_urbano',
   desc:'Alameda arborizada, ciclorruta segregada y techos solares sobre la estación Calle 72.',
   grupo:grupoBulevar
  },
  {
   id:'pasarela72',
   nombre:'Pasarela Intermodal + Plazoleta (Calle 72)',
   autor:'BAUPLAN · @arquitectura_bog',
   desc:'Cruce peatonal elevado accesible con plazoletas laterales para integrar el Metro con la Calle 72.',
   grupo:grupoPasarela
  }
 ]
}

export function iniciarPropuestas({T,scene,camera,p,altura,viajar,soltar,registrarVuelo,cambiarHora,obtenerHora}){
 const estado=cargarEstado()
 const loader=new GLTFLoader()
 const raiz=new T.Group()
 raiz.name='BAUPLAN_Capa_Urbana'
 scene.add(raiz)

 const propuestasDemo=crearPropuestasDemo(T,altura)
 for(const pr of propuestasDemo)raiz.add(pr.grupo)

 // ==========================================================================
 // 1. MODO MAQUETA ARQUITECTÓNICA (CLAY / WHITE MODEL)
 // ==========================================================================
 let modoMaqueta=false
 let timerMaqueta=null
 const materialesOrig=new WeakMap()
 const mallasEnMaqueta=new Set()
 const matMaqueta=new T.MeshStandardMaterial({color:0xe2e5ea,roughness:0.92,metalness:0.02})

 function esDentroDeRaiz(obj){
  let cur=obj
  while(cur){if(cur===raiz)return true;cur=cur.parent}
  return false
 }

 function aplicarMaquetaEscena(){
  if(!modoMaqueta)return
  scene.traverse(o=>{
   if(!o.isMesh||!o.material||o.isSkinnedMesh)return
   if(esDentroDeRaiz(o))return
   if(mallasEnMaqueta.has(o))return
   const m=Array.isArray(o.material)?o.material[0]:o.material
   // Respetar cielo, nubes, agua transparente y efectos sin profundidad
   if(!m||m.depthWrite===false||m.side===T.BackSide)return
   materialesOrig.set(o,o.material)
   o.material=matMaqueta
   mallasEnMaqueta.add(o)
  })
 }

 function restaurarMaquetaEscena(){
  for(const o of mallasEnMaqueta){
   const orig=materialesOrig.get(o)
   if(orig)o.material=orig
  }
  mallasEnMaqueta.clear()
 }

 function alternarMaqueta(forzar){
  const nuevo=typeof forzar==='boolean'?forzar:!modoMaqueta
  modoMaqueta=nuevo
  if(modoMaqueta){
   aplicarMaquetaEscena()
   clearInterval(timerMaqueta)
   timerMaqueta=setInterval(aplicarMaquetaEscena,1200)
   mostrarToast('Modo Maqueta Arquitectónica activado')
  }else{
   clearInterval(timerMaqueta)
   timerMaqueta=null
   restaurarMaquetaEscena()
   mostrarToast('Texturas reales restauradas')
  }
  btnMaqueta?.classList.toggle('activo',modoMaqueta)
 }

 // ==========================================================================
 // 2. RADAR 3D DE PROYECTOS EN CONSTRUCCIÓN + RAYCASTING
 // ==========================================================================
 const catalogoObras=construirCatalogoObras()
 let filtroObra='todos'
 let ordenObra='area'
 let mostrarBalizas=true

 const grupoBalizas=new T.Group()
 grupoBalizas.name='BAUPLAN_Balizas_Obras'
 raiz.add(grupoBalizas)

 const geoPoste=new T.CylinderGeometry(0.42,0.42,28,6)
 const geoCabeza=new T.OctahedronGeometry(3.2,0)
 const matPoste=new T.MeshBasicMaterial({color:0xf8fafc,transparent:true,opacity:0.45})
 const matsTipo={}
 for(const [k,col] of Object.entries(TIPO_COLOR)){
  matsTipo[k]=new T.MeshBasicMaterial({color:col})
 }

 function redibujarBalizasObras(){
  while(grupoBalizas.children.length)grupoBalizas.remove(grupoBalizas.children[0])
  if(!mostrarBalizas)return
  for(const o of catalogoObras){
   if(filtroObra!=='todos'&&o.tipo!==filtroObra)continue
   const y=altura(o.x,o.z)
   const g=new T.Group()
   g.position.set(o.x,y,o.z)
   const hExtra=o.tipo==='metro'?22:o.tipo==='edificio'?14:6
   const poste=new T.Mesh(geoPoste,matPoste)
   poste.scale.y=(22+hExtra)/28
   poste.position.y=(22+hExtra)*0.5
   poste.userData.obra=o
   g.add(poste)
   const cab=new T.Mesh(geoCabeza,matsTipo[o.tipo]||matsTipo.edificio)
   cab.position.y=22+hExtra+2.8
   cab.userData.obra=o
   g.add(cab)
   grupoBalizas.add(g)
  }
 }
 redibujarBalizasObras()

 function importarGeoJSONOficial(file){
  if(!file)return
  const reader=new FileReader()
  reader.onload=()=>{
   try{
    const gj=JSON.parse(reader.result)
    const feats=Array.isArray(gj.features)?gj.features:[]
    let agregados=0
    feats.forEach((ft,idx)=>{
     const c=centroideGeoJSON(ft.geometry)
     if(!c)return
     const [lon,lat]=c
     if(lat<4.3||lat>4.95||lon<-74.35||lon>-73.9)return
     const xy=latLonAXy(lat,lon)
     const props=ft.properties||{}
     const nombre=props.NOMBRE||props.nombre||props.PROYECTO||props.proyecto||props.OBRA||props.obra||props.DESCRIPCION||props.name||`Proyecto Oficial #${idx+1}`
     const entidad=props.ENTIDAD||props.entidad||props.CONSTRUCTORA||props.constructora||props.LOCALIDAD||file.name
     const est=props.ESTADO||props.estado||props.AVANCE?`Avance: ${props.AVANCE}%`:'Base Oficial GeoJSON'
     catalogoObras.unshift({
      id:`gj-${Date.now()}-${idx}`,
      tipo:'geojson',
      nombre:String(nombre).slice(0,68),
      entidad:String(entidad).slice(0,55),
      estado:String(est).slice(0,45),
      x:round(xy.x*10)/10,
      z:round(xy.z*10)/10,
      area:round(Number(props.AREA||props.area||1200)),
      dims:`${lat.toFixed(4)}° N, ${Math.abs(lon).toFixed(4)}° O`,
      fuente:'GeoJSON Oficial'
     })
     agregados++
    })
    filtroObra=agregados?'geojson':filtroObra
    mostrarBalizas=true
    redibujarBalizasObras()
    dibujarUI()
    const av=panel.querySelector('#bp-gj-aviso')
    if(av)av.textContent=agregados?`Importados ${agregados} proyectos oficiales en 3D.`:'No se hallaron coordenadas de Bogotá en el GeoJSON.'
   }catch(e){
    console.error('Error GeoJSON:',e)
    const av=panel.querySelector('#bp-gj-aviso')
    if(av)av.textContent='Error al leer el archivo GeoJSON.'
   }
  }
  reader.readAsText(file)
 }

 let estadoSync=''
 async function sincronizarBasesOficiales(){
  estadoSync='Consultando IDECA + OpenStreetMap en vivo…'
  const av=panel.querySelector('#bp-gj-aviso')
  if(av)av.textContent=estadoSync
  try{
   const res=await fetch('/api/obras-oficiales')
   if(!res.ok)throw new Error('HTTP '+res.status)
   const data=await res.json()
   const lista=Array.isArray(data.proyectos)?data.proyectos:[]
   for(let i=catalogoObras.length-1;i>=0;i--){
    if(catalogoObras[i].sincronizado)catalogoObras.splice(i,1)
   }
   let agregados=0
   for(const pr of lista){
    if(typeof pr.lat!=='number'||typeof pr.lon!=='number')continue
    const xy=latLonAXy(pr.lat,pr.lon)
    catalogoObras.unshift({
     id:pr.id||`live-${agregados}`,
     tipo:'geojson',
     sincronizado:true,
     nombre:pr.nombre||'Proyecto Oficial',
     entidad:pr.entidad||pr.fuente||'Base Oficial',
     estado:pr.estado||'En obra',
     x:round(xy.x*10)/10,
     z:round(xy.z*10)/10,
     area:1500,
     dims:`${pr.lat.toFixed(4)}° N, ${Math.abs(pr.lon).toFixed(4)}° O`,
     fuente:pr.fuente||'API Oficial'
    })
    agregados++
   }
   const resumen=(data.fuentes||[]).map(f=>`${f.nombre}: ${f.estado==='ok'?f.total:'offline'}`).join(' · ')
   estadoSync=agregados?`En vivo: ${agregados} proyectos (${resumen})`:`Sin datos nuevos (${resumen})`
   if(agregados){filtroObra='geojson';mostrarBalizas=true;redibujarBalizasObras()}
   dibujarUI()
  }catch(e){
   console.warn('Error sincronizando API oficial:',e)
   estadoSync='No se pudo conectar con /api/obras-oficiales. Puedes cargar un GeoJSON manual.'
   const av2=panel.querySelector('#bp-gj-aviso')
   if(av2)av2.textContent=estadoSync
  }
 }

 // ==========================================================================
 // 3. MODELOS .GLB + RECORTE / DESPEJE DE EDIFICIOS EXISTENTES
 // ==========================================================================
 const modelosUsuario=[]
 let modeloSel=null
 let nextModeloId=1
 const ocultosPorLote=new Set()
 const boxTmp=new T.Box3(),ctrTmp=new T.Vector3(),szTmp=new T.Vector3()

 // Aro indicador en el suelo para el radio de despeje del lote
 const aroDespeje=new T.Mesh(
  new T.RingGeometry(0.94,1.0,48),
  new T.MeshBasicMaterial({color:0xe5b84b,side:T.DoubleSide,transparent:true,opacity:0.75})
 )
 aroDespeje.rotation.x=-PI/2
 aroDespeje.visible=false
 raiz.add(aroDespeje)

 function actualizarDespejeLotes(){
  for(const o of ocultosPorLote)o.visible=true
  ocultosPorLote.clear()

  const activos=modelosUsuario.filter(m=>m.despeje>0)
  const sel=modelosUsuario.find(m=>m.id===modeloSel)
  if(sel&&sel.despeje>0){
   aroDespeje.visible=true
   aroDespeje.position.set(sel.x,altura(sel.x,sel.z)+0.35,sel.z)
   aroDespeje.scale.set(sel.despeje,sel.despeje,1)
  }else{
   aroDespeje.visible=false
  }

  if(!activos.length)return

  scene.traverse(o=>{
   if(!o.isMesh||!o.visible||!o.geometry||o.isSkinnedMesh)return
   if(esDentroDeRaiz(o))return
   if(o.userData?.calleFija)return
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
   if(!o.geometry.boundingBox)return
   boxTmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)
   boxTmp.getSize(szTmp)
   // Ignorar planos de suelo/vías bajas o mallas gigantes de terreno/cielo
   if(szTmp.y<2.2||szTmp.x>180||szTmp.z>180)return
   boxTmp.getCenter(ctrTmp)
   for(const m of activos){
    if(hypot(ctrTmp.x-m.x,ctrTmp.z-m.z)<=m.despeje){
     o.visible=false
     ocultosPorLote.add(o)
     break
    }
   }
  })
 }

 // ==========================================================================
 // 4. PINES CIUDADANOS 3D
 // ==========================================================================
 const grupoPines=new T.Group()
 grupoPines.name='BAUPLAN_Pines'
 raiz.add(grupoPines)

 const ptEst72=puntoMetro((estacion72[0]+estacion72[1])*0.5,14)
 const ptJimenez=puntoMetro((estacionesMetro[11].inicio+estacionesMetro[11].fin)*0.5,14)

 if(!estado.pines){
  estado.pines=[
   {
    id:1,
    titulo:'Conexión Metro Calle 72',
    cat:'Metro',
    texto:'Ampliar andenes e integrar cubierta verde hacia la Carrera 11.',
    autor:'@arq_camila',
    x:round(ptEst72.x*10)/10,
    z:round(ptEst72.z*10)/10
   },
   {
    id:2,
    titulo:'Espacio público Av. Jiménez',
    cat:'Espacio Público',
    texto:'Aprovechar los bajos del viaducto para comercio formal, iluminación y ciclorruta.',
    autor:'@urbanista_leo',
    x:round(ptJimenez.x*10)/10,
    z:round(ptJimenez.z*10)/10
   }
  ]
  guardarEstado(estado)
 }

 const COLOR_CAT={
  'Metro':0xe5b84b,
  'Movilidad':0x38bdf8,
  'Espacio Público':0x22c55e,
  'Seguridad':0xf43f5e
 }

 function redibujarPines3D(){
  while(grupoPines.children.length)grupoPines.remove(grupoPines.children[0])
  for(const pin of estado.pines){
   const y=altura(pin.x,pin.z)
   const g=new T.Group()
   g.position.set(pin.x,y,pin.z)
   const poste=new T.Mesh(
    new T.CylinderGeometry(0.14,0.14,10,8),
    new T.MeshStandardMaterial({color:0xf8fafc,roughness:0.35})
   )
   poste.position.y=5
   g.add(poste)
   const esfera=new T.Mesh(
    new T.SphereGeometry(1.2,14,12),
    new T.MeshStandardMaterial({
     color:COLOR_CAT[pin.cat]||0xe5b84b,
     emissive:COLOR_CAT[pin.cat]||0xe5b84b,
     emissiveIntensity:0.38,
     roughness:0.25
    })
   )
   esfera.position.y=10.6
   g.add(esfera)
   grupoPines.add(g)
  }
 }
 redibujarPines3D()

 // ==========================================================================
 // 5. MODO VUELO DE PÁJARO + RAYCASTING DE BALIZAS
 // ==========================================================================
 const teclasVuelo={}
 const vuelo={
  activo:false,
  alt:95,
  yaw:0,
  pitch:-0.68,
  actualizar(dt,cam){
   const boost=(teclasVuelo.ShiftLeft||teclasVuelo.ShiftRight)?2.5:1
   const vel=max(26,this.alt*0.9)*boost*dt
   const fx=sin(this.yaw),fz=-cos(this.yaw)
   const rx=cos(this.yaw),rz=sin(this.yaw)
   if(teclasVuelo.KeyW||teclasVuelo.ArrowUp){p.x+=fx*vel;p.z+=fz*vel}
   if(teclasVuelo.KeyS||teclasVuelo.ArrowDown){p.x-=fx*vel;p.z-=fz*vel}
   if(teclasVuelo.KeyD||teclasVuelo.ArrowRight){p.x+=rx*vel;p.z+=rz*vel}
   if(teclasVuelo.KeyA||teclasVuelo.ArrowLeft){p.x-=rx*vel;p.z-=rz*vel}

   const velAlt=max(28,this.alt*0.75)*boost*dt
   if(teclasVuelo.KeyE||teclasVuelo.Space)this.alt=min(350,this.alt+velAlt)
   if(teclasVuelo.KeyQ||teclasVuelo.ControlLeft)this.alt=max(14,this.alt-velAlt)

   p.a=this.yaw
   cam.position.set(p.x,this.alt,p.z)
   cam.rotation.set(this.pitch,-this.yaw,0,'YXZ')
   actualizarHudVuelo()
  }
 }
 registrarVuelo?.(vuelo)

 addEventListener('keydown',e=>{
  if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return
  if(e.code==='KeyV'&&!e.repeat){
   e.preventDefault();e.stopImmediatePropagation()
   alternarVuelo()
   return
  }
  if(e.code==='KeyU'&&!e.repeat){
   e.preventDefault();e.stopImmediatePropagation()
   alternarPanel()
   return
  }
  if(vuelo.activo)teclasVuelo[e.code]=true
 },true)

 addEventListener('keyup',e=>{teclasVuelo[e.code]=false},true)

 const canvasJuego=document.querySelector('#game')
 const raycaster=new T.Raycaster()
 const ndc=new T.Vector2()
 let arrastrandoVuelo=false,ux=0,uy=0,downX=0,downY=0

 if(canvasJuego){
  canvasJuego.addEventListener('pointerdown',e=>{
   downX=e.clientX;downY=e.clientY
   if(!vuelo.activo)return
   arrastrandoVuelo=true;ux=e.clientX;uy=e.clientY
   soltar?.()
  })
  addEventListener('pointermove',e=>{
   if(!vuelo.activo||!arrastrandoVuelo)return
   const dx=e.clientX-ux,dy=e.clientY-uy
   ux=e.clientX;uy=e.clientY
   vuelo.yaw-=dx*0.005
   vuelo.pitch=max(-1.48,min(-0.08,vuelo.pitch-dy*0.0045))
  })
  canvasJuego.addEventListener('pointerup',e=>{
   const moved=hypot(e.clientX-downX,e.clientY-downY)
   arrastrandoVuelo=false
   // Clic limpio sobre una baliza 3D en escena
   if(moved<6&&mostrarBalizas&&camera&&grupoBalizas.children.length){
    const rect=canvasJuego.getBoundingClientRect()
    ndc.x=((e.clientX-rect.left)/rect.width)*2-1
    ndc.y=-((e.clientY-rect.top)/rect.height)*2+1
    raycaster.setFromCamera(ndc,camera)
    const hits=raycaster.intersectObjects(grupoBalizas.children,true)
    const obra=hits.find(h=>h.object?.userData?.obra)?.object?.userData?.obra
    if(obra){
     soltar?.()
     mostrarFichaObra(obra)
    }
   }
  })
  addEventListener('pointerup',()=>{arrastrandoVuelo=false})
  canvasJuego.addEventListener('wheel',e=>{
   if(!vuelo.activo)return
   e.preventDefault();e.stopImmediatePropagation()
   vuelo.alt=max(14,min(350,vuelo.alt+e.deltaY*0.14))
   actualizarHudVuelo()
  },{passive:false,capture:true})
 }

 // ==========================================================================
 // 6. INTERFAZ ESTUDIO ARQUITECTÓNICO OSCURO — BAUPLAN
 // ==========================================================================
 const style=document.createElement('style')
 style.textContent=`
  #bp-bar{position:fixed;right:14px;top:14px;z-index:99990;display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:6px;font-family:system-ui,-apple-system,sans-serif;max-width:calc(100vw - 28px)}
  .bp-topbtn{all:unset;cursor:pointer;background:#0b0d11eb;color:#f8fafc;border:1px solid #262b35;border-radius:6px;padding:8px 11px;font:600 10.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em;text-transform:uppercase;box-shadow:0 8px 24px #0008;backdrop-filter:blur(10px);display:flex;align-items:center;gap:6px;transition:border-color .15s,background .15s}
  .bp-topbtn:hover{border-color:#e5b84b;background:#14171df2}
  .bp-topbtn.activo{background:#e5b84b;color:#0b0d11;border-color:#e5b84b}
  .bp-topbtn .dot{width:7px;height:7px;border-radius:50%;background:#e5b84b}
  .bp-topbtn.activo .dot{background:#0b0d11}

  #bp-flight-hud{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:99990;background:#0b0d11eb;color:#f8fafc;border:1px solid #262b35;border-radius:8px;padding:8px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:7px;box-shadow:0 12px 32px #000a;backdrop-filter:blur(12px);max-width:calc(100vw - 24px);font:11px/1.3 ui-monospace,SFMono-Regular,Menlo,monospace}
  #bp-flight-hud.oculto{display:none}
  #bp-flight-hud .tag{color:#e5b84b;font-weight:700;letter-spacing:.08em}
  #bp-flight-hud .sep{width:1px;height:14px;background:#262b35}
  #bp-flight-hud .fbtn{all:unset;cursor:pointer;background:#14171d;border:1px solid #2b313d;color:#e2e8f0;padding:4px 8px;border-radius:4px;font:600 10px/1.2 ui-monospace,monospace;letter-spacing:.05em}
  #bp-flight-hud .fbtn:hover{border-color:#e5b84b;color:#fff}
  #bp-flight-hud .fbtn.pri{background:#e5b84b;color:#0b0d11;border-color:#e5b84b}

  #bp-ficha{position:fixed;left:14px;bottom:76px;z-index:99990;width:300px;max-width:calc(100vw - 28px);background:#0b0d11f4;color:#f8fafc;border:1px solid #e5b84b88;border-radius:8px;padding:12px;font:12px/1.4 system-ui,sans-serif;box-shadow:0 14px 36px #000b;backdrop-filter:blur(14px)}
  #bp-ficha.oculto{display:none}

  #bp-toast{position:fixed;top:58px;left:50%;transform:translateX(-50%);z-index:99995;background:#0b0d11f4;color:#e5b84b;border:1px solid #e5b84b66;border-radius:6px;padding:7px 14px;font:600 11px/1.2 ui-monospace,monospace;letter-spacing:.04em;opacity:0;pointer-events:none;transition:opacity .2s}
  #bp-toast.ver{opacity:1}

  #bp-panel{position:fixed;right:14px;top:56px;z-index:99990;width:356px;max-width:calc(100vw - 28px);max-height:calc(100vh - 76px);overflow:auto;background:#0b0d11f4;color:#f8fafc;border:1px solid #262b35;border-radius:8px;padding:14px;font:12px/1.45 system-ui,-apple-system,sans-serif;box-shadow:0 16px 40px #000b;backdrop-filter:blur(14px);user-select:none}
  #bp-panel.oculto{display:none}
  #bp-panel *,#bp-ficha *{box-sizing:border-box}
  #bp-panel h3{margin:0;font:800 13px/1.2 system-ui,sans-serif;letter-spacing:.14em;color:#f8fafc}
  #bp-panel .sub,#bp-ficha .sub{color:#94a3b8;font-size:11px;margin:2px 0 0}
  #bp-panel .mono,#bp-ficha .mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
  #bp-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin:10px 0;background:#14171d;padding:3px;border:1px solid #262b35;border-radius:6px}
  #bp-tabs button{all:unset;text-align:center;padding:6px 2px;border-radius:4px;cursor:pointer;font:600 9.5px/1.2 ui-monospace,monospace;letter-spacing:.04em;text-transform:uppercase;color:#94a3b8}
  #bp-tabs button.act{background:#e5b84b;color:#0b0d11}
  #bp-panel .card{background:#14171d;border:1px solid #262b35;border-radius:6px;padding:9px;margin-bottom:7px}
  #bp-panel .kpi-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px}
  #bp-panel .kpi{background:#14171d;border:1px solid #262b35;border-radius:5px;padding:6px 4px;text-align:center}
  #bp-panel .kpi b{display:block;font:700 14px/1.1 ui-monospace,monospace;color:#f8fafc}
  #bp-panel .kpi span{font:600 9px/1.2 ui-monospace,monospace;color:#94a3b8;text-transform:uppercase}
  #bp-panel .row,#bp-ficha .row{display:flex;align-items:center;justify-content:space-between;gap:6px}
  #bp-panel .btn,#bp-ficha .btn{all:unset;cursor:pointer;background:#1d222b;border:1px solid #2d3442;color:#f1f5f9;padding:5px 8px;border-radius:4px;font:600 10.5px/1.2 system-ui,sans-serif;text-align:center}
  #bp-panel .btn:hover,#bp-ficha .btn:hover{border-color:#e5b84b;color:#fff}
  #bp-panel .btn.pri,#bp-ficha .btn.pri{background:#e5b84b;border-color:#e5b84b;color:#0b0d11}
  #bp-panel .btn.ok{background:#15803d;border-color:#15803d;color:#fff}
  #bp-panel .btn.pel{background:#9f1239;border-color:#9f1239;color:#fff}
  #bp-panel .pill{all:unset;cursor:pointer;background:#14171d;border:1px solid #262b35;color:#94a3b8;padding:3px 7px;border-radius:4px;font:600 10px/1.2 ui-monospace,monospace}
  #bp-panel .pill.act{background:#e5b84b;color:#0b0d11;border-color:#e5b84b}
  #bp-panel .badge,#bp-ficha .badge{font:600 9.5px/1 ui-monospace,monospace;padding:3px 5px;border-radius:3px;text-transform:uppercase}
  #bp-panel input[type=text],#bp-panel textarea,#bp-panel select{width:100%;background:#0b0d11;color:#f8fafc;border:1px solid #262b35;border-radius:4px;padding:6px 8px;font:12px system-ui;margin-top:5px}
  #bp-panel input[type=range]{width:100%;accent-color:#e5b84b;margin:3px 0 6px}
  #bp-panel label{display:block;font-size:11px;color:#cbd5e1;margin-top:4px}
  #bp-panel label b{float:right;color:#e5b84b;font-family:ui-monospace,monospace}
  #bp-drop{border:1px dashed #475569;border-radius:6px;padding:12px 10px;text-align:center;cursor:pointer;background:#0b0d11;margin-bottom:8px}
  #bp-drop.over{border-color:#e5b84b;background:#e5b84b14}
  #bp-coords{font:10px ui-monospace,monospace;color:#94a3b8;background:#14171d;border:1px solid #262b35;padding:6px 8px;border-radius:4px;margin:8px 0}
  #bp-aviso,#bp-gj-aviso{font-size:11px;color:#e5b84b;margin-top:4px;min-height:14px}
  #bp-obras-scroll{max-height:255px;overflow-y:auto;padding-right:2px}
  #bp-db-links{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px}
  #bp-db-links a{text-decoration:none;color:#cbd5e1;background:#0b0d11;border:1px solid #262b35;border-radius:4px;padding:5px 6px;font:600 10px/1.2 ui-monospace,monospace;text-align:center}
  #bp-db-links a:hover{border-color:#e5b84b;color:#fff}
 `
 document.head.appendChild(style)

 const toastEl=document.createElement('div')
 toastEl.id='bp-toast'
 document.body.appendChild(toastEl)
 let toastTimer=null
 function mostrarToast(msg){
  toastEl.textContent=msg
  toastEl.classList.add('ver')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>toastEl.classList.remove('ver'),2600)
 }

 const bar=document.createElement('div')
 bar.id='bp-bar'
 bar.innerHTML=`
  <button id="bp-btn-maqueta" class="bp-topbtn" title="Alternar Modo Maqueta Arquitectónica (blanco mate)"><span>Maqueta</span></button>
  <button id="bp-btn-vuelo" class="bp-topbtn" title="Activar o salir de Vuelo de Pájaro (tecla V)"><span>Vuelo [V]</span></button>
  <button id="bp-btn-studio" class="bp-topbtn"><span class="dot"></span><span>BAUPLAN [U]</span></button>
 `
 document.body.appendChild(bar)
 const btnMaqueta=bar.querySelector('#bp-btn-maqueta')
 const btnVuelo=bar.querySelector('#bp-btn-vuelo')
 const btnStudio=bar.querySelector('#bp-btn-studio')

 const hudVuelo=document.createElement('div')
 hudVuelo.id='bp-flight-hud'
 hudVuelo.className='oculto'
 hudVuelo.innerHTML=`
  <span class="tag">VUELO DE PÁJARO</span>
  <span class="sep"></span>
  <span id="bp-alt-txt">ALT 95 m</span>
  <span class="sep"></span>
  <button class="fbtn" id="bp-alt-dn">-25m</button>
  <button class="fbtn" id="bp-alt-up">+25m</button>
  <button class="fbtn" id="bp-iso">45° ISO</button>
  <button class="fbtn" id="bp-top">90° PLANTA</button>
  <button class="fbtn" id="bp-share-v">Copiar vista</button>
  <button class="fbtn pri" id="bp-land">Aterrizar</button>
 `
 document.body.appendChild(hudVuelo)

 const fichaEl=document.createElement('div')
 fichaEl.id='bp-ficha'
 fichaEl.className='oculto'
 document.body.appendChild(fichaEl)

 const panel=document.createElement('div')
 panel.id='bp-panel'
 panel.className='oculto'
 document.body.appendChild(panel)

 for(const el of [bar,hudVuelo,fichaEl,panel]){
  for(const ev of ['pointerdown','mousedown','click','wheel','keydown','keyup']){
   el.addEventListener(ev,e=>e.stopPropagation())
  }
 }

 function mostrarFichaObra(o){
  const ll=xyALatLon(o.x,o.z)
  const colHex='#'+(TIPO_COLOR[o.tipo]||0xe5b84b).toString(16).padStart(6,'0')
  fichaEl.classList.remove('oculto')
  fichaEl.innerHTML=`
   <div class="row" style="margin-bottom:4px">
    <span class="badge" style="background:${colHex}22;color:${colHex};border:1px solid ${colHex}55">${TIPO_LABEL[o.tipo]||o.tipo}</span>
    <button class="btn" id="bp-ficha-x">✕</button>
   </div>
   <div style="font-weight:700;font-size:13px;color:#fff">${o.nombre}</div>
   <div class="sub">${o.entidad}</div>
   <div class="sub" style="color:#e2e8f0;margin-top:4px">${o.estado} · ${o.dims}</div>
   <div class="sub mono" style="margin-top:3px">${ll.lat.toFixed(5)}° N, ${Math.abs(ll.lon).toFixed(5)}° O · Fuente: ${o.fuente}</div>
   <div class="row" style="margin-top:8px">
    <button class="btn pri" id="bp-ficha-volar" style="flex:1">Volar cerca</button>
    <button class="btn" id="bp-ficha-glb" style="flex:1">+ Montar .GLB</button>
   </div>
  `
  fichaEl.querySelector('#bp-ficha-x').onclick=()=>fichaEl.classList.add('oculto')
  fichaEl.querySelector('#bp-ficha-volar').onclick=()=>volarAObra(o)
  fichaEl.querySelector('#bp-ficha-glb').onclick=async()=>{
   await volarAObra(o)
   tabActiva='glb'
   alternarPanel(true)
  }
 }

 function copiarEnlaceVista(){
  const u=new URL(location.href)
  u.searchParams.set('x',p.x.toFixed(1))
  u.searchParams.set('z',p.z.toFixed(1))
  u.searchParams.set('a',(vuelo.activo?vuelo.yaw:p.a).toFixed(2))
  u.searchParams.set('hora',String(obtenerHora?.()??16))
  if(vuelo.activo){
   u.searchParams.set('vuelo','1')
   u.searchParams.set('alt',String(round(vuelo.alt)))
   u.searchParams.set('pitch',vuelo.pitch.toFixed(2))
  }else{
   u.searchParams.delete('vuelo')
   u.searchParams.delete('alt')
   u.searchParams.delete('pitch')
  }
  if(modoMaqueta)u.searchParams.set('maqueta','1')
  else u.searchParams.delete('maqueta')
  navigator.clipboard?.writeText(u.toString()).catch(()=>{})
  mostrarToast('Enlace de vista copiado al portapapeles')
 }

 let tabActiva='obras'
 let abierto=false

 function actualizarHudVuelo(){
  if(!vuelo.activo)return
  const el=hudVuelo.querySelector('#bp-alt-txt')
  if(el)el.textContent=`ALT ${round(vuelo.alt)} m`
 }

 function alternarVuelo(forzar){
  const nuevo=typeof forzar==='boolean'?forzar:!vuelo.activo
  vuelo.activo=nuevo
  if(nuevo){
   vuelo.yaw=p.a
   if(vuelo.alt<20)vuelo.alt=95
   soltar?.()
  }
  btnVuelo.classList.toggle('activo',vuelo.activo)
  hudVuelo.classList.toggle('oculto',!vuelo.activo)
  actualizarHudVuelo()
 }

 btnMaqueta.onclick=()=>alternarMaqueta()
 btnVuelo.onclick=()=>alternarVuelo()
 hudVuelo.querySelector('#bp-alt-dn').onclick=()=>{vuelo.alt=max(14,vuelo.alt-25);actualizarHudVuelo()}
 hudVuelo.querySelector('#bp-alt-up').onclick=()=>{vuelo.alt=min(350,vuelo.alt+25);actualizarHudVuelo()}
 hudVuelo.querySelector('#bp-iso').onclick=()=>{vuelo.pitch=-0.68}
 hudVuelo.querySelector('#bp-top').onclick=()=>{vuelo.pitch=-1.48}
 hudVuelo.querySelector('#bp-share-v').onclick=copiarEnlaceVista
 hudVuelo.querySelector('#bp-land').onclick=()=>alternarVuelo(false)

 function alternarPanel(forzar){
  abierto=typeof forzar==='boolean'?forzar:!abierto
  panel.classList.toggle('oculto',!abierto)
  btnStudio.classList.toggle('activo',abierto)
  if(abierto){
   soltar?.()
   dibujarUI()
  }
 }
 btnStudio.onclick=()=>alternarPanel()

 async function volarAObra(o){
  soltar?.()
  alternarVuelo(true)
  vuelo.alt=o.tipo==='metro'?110:80
  vuelo.pitch=-0.72
  await viajar(o.x+35,o.z+45,-0.65,0.08,o.nombre)
  vuelo.yaw=-0.65
  actualizarHudVuelo()
 }

 async function irAEstacion(idx){
  const est=estacionesMetro[idx]
  if(!est)return
  const s=(est.inicio+est.fin)*0.5
  const pt=puntoMetro(s,22)
  soltar?.()
  await viajar(pt.x,pt.z,pt.a+PI*0.5,0.08,'Metro · '+est.nombre)
  if(vuelo.activo)vuelo.yaw=pt.a+PI*0.5
 }

 function actualizarTransformModelo(m){
  const ySuelo=altura(m.x,m.z)
  m.obj.position.set(m.x,ySuelo+m.dy,m.z)
  m.obj.rotation.y=(m.rot*PI)/180
  m.obj.scale.setScalar(m.escala)
  actualizarDespejeLotes()
 }

 function agregarObjetoUsuario(nombre,obj,info){
  const dist=vuelo.activo?0:18
  const x=round((p.x+sin(p.a)*dist)*10)/10
  const z=round((p.z-cos(p.a)*dist)*10)/10
  const item={
   id:nextModeloId++,
   nombre,obj,x,z,dy:0,rot:0,escala:1,despeje:0,
   mallas:info.mallas,tris:info.tris
  }
  raiz.add(obj)
  modelosUsuario.push(item)
  modeloSel=item.id
  actualizarTransformModelo(item)
  dibujarUI()
 }

 function cargarArchivoGLB(file){
  if(!file)return
  const url=URL.createObjectURL(file)
  const aviso=panel.querySelector('#bp-aviso')
  if(aviso)aviso.textContent='Cargando '+file.name+'…'
  loader.load(url,gltf=>{
   URL.revokeObjectURL(url)
   const obj=gltf.scene||gltf.scenes?.[0]
   if(!obj)return
   const info=contarTriangulos(obj)
   agregarObjetoUsuario(file.name,obj,info)
   const av=panel.querySelector('#bp-aviso')
   if(av){
    av.textContent=info.tris>50000
     ?`Cargado (${info.tris.toLocaleString()} tris). Aviso: modelo pesado para móviles.`
     :`Cargado: ${info.mallas} mallas, ${info.tris.toLocaleString()} triángulos.`
   }
  },undefined,err=>{
   URL.revokeObjectURL(url)
   console.error('Error cargando GLB:',err)
   const av=panel.querySelector('#bp-aviso')
   if(av)av.textContent='Error al leer el archivo .glb/.gltf.'
  })
 }

 function crearBloqueDemoUsuario(){
  const g=new T.Group()
  const cuerpo=new T.Mesh(
   new T.BoxGeometry(12,18,12),
   new T.MeshStandardMaterial({color:0xe2e8f0,roughness:0.5})
  )
  cuerpo.position.y=9
  g.add(cuerpo)
  const techo=new T.Mesh(
   new T.BoxGeometry(12.4,0.8,12.4),
   new T.MeshStandardMaterial({color:0x22c55e,roughness:0.8})
  )
  techo.position.y=18.4
  g.add(techo)
  for(let y=3;y<=15;y+=3){
   const banda=new T.Mesh(
    new T.BoxGeometry(12.2,1.1,12.2),
    new T.MeshStandardMaterial({color:0xe5b84b,roughness:0.25,metalness:0.35})
   )
   banda.position.y=y
   g.add(banda)
  }
  agregarObjetoUsuario('Torre BAUPLAN (Demo)',g,contarTriangulos(g))
 }

 function exportarJSON(){
  const payload={
   plataforma:'BAUPLAN · Gemelo Digital de Bogotá',
   generadoEn:new Date().toISOString(),
   horaSolar:obtenerHora?.()??16,
   modoMaqueta,
   totalProyectosEnObra:catalogoObras.length,
   escenariosActivos:propuestasDemo.filter(pr=>pr.grupo.visible).map(pr=>pr.id),
   votos:estado.votos,
   modelosUsuario:modelosUsuario.map(m=>({
    nombre:m.nombre,x:m.x,z:m.z,dy:m.dy,rot:m.rot,escala:m.escala,despejeRadio:m.despeje,
    coords:xyALatLon(m.x,m.z),triangulos:m.tris
   })),
   pines:estado.pines.map(pin=>({...pin,coords:xyALatLon(pin.x,pin.z)}))
  }
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'})
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob)
  a.download='bauplan-gemelo-bogota.json'
  a.click()
  URL.revokeObjectURL(a.href)
 }

 function dibujarUI(){
  const ll=xyALatLon(p.x,p.z)
  const hActual=obtenerHora?.()??16
  panel.innerHTML=`
   <div class="row">
    <div>
     <h3>BAUPLAN <span style="color:#e5b84b">DIGITAL TWIN</span></h3>
     <p class="sub">Gemelo Digital de Bogotá · Construcción e Infraestructura</p>
    </div>
    <button class="btn" id="bp-cerrar">✕</button>
   </div>
   <div id="bp-coords">${ll.lat.toFixed(5)}° N, ${Math.abs(ll.lon).toFixed(5)}° O · (${round(p.x)}, ${round(p.z)} m)</div>

   <div class="card" style="margin-bottom:6px">
    <label style="margin-top:0">ASOLEAMIENTO / HORA SOLAR <b id="bp-hora-lbl">${formatoHora(hActual)}</b>
     <input id="bp-hora-sl" type="range" min="6" max="22" step="0.5" value="${hActual}">
    </label>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
     <button class="btn" data-h="8">08:00</button>
     <button class="btn" data-h="12.5">12:30</button>
     <button class="btn" data-h="17.5">17:30</button>
     <button class="btn" data-h="20.5">20:30</button>
    </div>
   </div>

   <div id="bp-tabs">
    <button data-t="obras" class="${tabActiva==='obras'?'act':''}">En Obra</button>
    <button data-t="escenarios" class="${tabActiva==='escenarios'?'act':''}">Metro</button>
    <button data-t="glb" class="${tabActiva==='glb'?'act':''}">.GLB</button>
    <button data-t="pines" class="${tabActiva==='pines'?'act':''}">Pines (${estado.pines.length})</button>
   </div>
   <div id="bp-body"></div>
   <div class="row" style="margin-top:8px;padding-top:8px;border-top:1px solid #262b35">
    <button class="btn" id="bp-copiar-vista">Copiar vista</button>
    <button class="btn" id="bp-export">Exportar JSON</button>
   </div>
  `
  panel.querySelector('#bp-cerrar').onclick=()=>alternarPanel(false)
  panel.querySelector('#bp-copiar-vista').onclick=copiarEnlaceVista
  panel.querySelector('#bp-export').onclick=exportarJSON
  panel.querySelectorAll('#bp-tabs button').forEach(b=>{
   b.onclick=()=>{tabActiva=b.dataset.t;dibujarUI()}
  })

  const slHora=panel.querySelector('#bp-hora-sl')
  const lblHora=panel.querySelector('#bp-hora-lbl')
  slHora.oninput=e=>{const h=+e.target.value;lblHora.textContent=formatoHora(h);cambiarHora?.(h)}
  panel.querySelectorAll('[data-h]').forEach(b=>{
   b.onclick=()=>{const h=+b.dataset.h;slHora.value=String(h);lblHora.textContent=formatoHora(h);cambiarHora?.(h)}
  })

  const body=panel.querySelector('#bp-body')

  if(tabActiva==='obras'){
   const cMetro=catalogoObras.filter(o=>o.tipo==='metro').length
   const cEdif=catalogoObras.filter(o=>o.tipo==='edificio').length
   const cVial=catalogoObras.filter(o=>o.tipo==='vial'||o.tipo==='redes').length
   const cGeo=catalogoObras.filter(o=>o.tipo==='geojson').length

   body.innerHTML=`
    <div class="kpi-grid">
     <div class="kpi"><b>${catalogoObras.length}</b><span>Total</span></div>
     <div class="kpi"><b style="color:#e5b84b">${cMetro}</b><span>Metro</span></div>
     <div class="kpi"><b style="color:#22c55e">${cEdif}</b><span>Edificios</span></div>
     <div class="kpi"><b style="color:#38bdf8">${cVial}</b><span>Vial</span></div>
    </div>

    <div class="row" style="margin-bottom:6px;flex-wrap:wrap">
     <div style="display:flex;flex-wrap:wrap;gap:4px">
      <button class="pill ${filtroObra==='todos'?'act':''}" data-f="todos">Todos</button>
      <button class="pill ${filtroObra==='metro'?'act':''}" data-f="metro">Metro</button>
      <button class="pill ${filtroObra==='edificio'?'act':''}" data-f="edificio">Edificios</button>
      <button class="pill ${filtroObra==='excavacion'?'act':''}" data-f="excavacion">Excavación</button>
      <button class="pill ${filtroObra==='vial'?'act':''}" data-f="vial">Vial</button>
      ${cGeo?`<button class="pill ${filtroObra==='geojson'?'act':''}" data-f="geojson">Oficial (${cGeo})</button>`:''}
     </div>
    </div>

    <div class="row" style="margin-bottom:8px">
     <label style="display:flex;align-items:center;gap:6px;margin:0;cursor:pointer">
      <input id="bp-tog-balizas" type="checkbox" ${mostrarBalizas?'checked':''} style="accent-color:#e5b84b">
      <span>Balizas 3D (clicables)</span>
     </label>
     <button class="btn" id="bp-orden">${ordenObra==='area'?'Orden: Mayor área':'Orden: Más cercanas'}</button>
    </div>

    <div id="bp-obras-scroll"></div>

    <div class="card" style="margin-top:8px;margin-bottom:0">
     <div class="row">
      <strong style="font-size:11px;letter-spacing:.05em;text-transform:uppercase">Bases Oficiales de Bogotá</strong>
     </div>
     <p class="sub" style="margin:3px 0 6px">Consulta en vivo IDECA (Obras Públicas) + OpenStreetMap vía Cloudflare Worker, o carga un GeoJSON local:</p>
     <div style="display:flex;flex-direction:column;gap:5px">
      <button class="btn pri" id="bp-btn-sync" style="width:100%">↻ Sincronizar en vivo (IDECA + OSM)</button>
      <button class="btn" id="bp-btn-gj" style="width:100%">+ Cargar GeoJSON manual</button>
     </div>
     <input id="bp-file-gj" type="file" accept=".geojson,.json" style="display:none" />
     <div id="bp-gj-aviso">${estadoSync}</div>
     <div id="bp-db-links">
      <a href="https://datosabiertos.bogota.gov.co/dataset/obras-distritales" target="_blank" rel="noopener">Obras Distritales ↗</a>
      <a href="https://geoportal-idu.hub.arcgis.com/" target="_blank" rel="noopener">Geoportal IDU ↗</a>
      <a href="https://datosabiertos.bogota.gov.co/dataset/enajenacion" target="_blank" rel="noopener">Vivienda Hábitat ↗</a>
      <a href="https://datosabiertos.bogota.gov.co/dataset/lc" target="_blank" rel="noopener">Licencias IDECA ↗</a>
     </div>
    </div>
   `

   body.querySelectorAll('[data-f]').forEach(b=>{
    b.onclick=()=>{filtroObra=b.dataset.f;redibujarBalizasObras();dibujarUI()}
   })
   body.querySelector('#bp-tog-balizas').onchange=e=>{mostrarBalizas=e.target.checked;redibujarBalizasObras()}
   body.querySelector('#bp-orden').onclick=()=>{ordenObra=ordenObra==='area'?'cerca':'area';dibujarUI()}
   body.querySelector('#bp-btn-sync').onclick=()=>sincronizarBasesOficiales()
   const inGj=body.querySelector('#bp-file-gj')
   body.querySelector('#bp-btn-gj').onclick=()=>inGj.click()
   inGj.onchange=e=>importarGeoJSONOficial(e.target.files?.[0])

   let lista=catalogoObras.filter(o=>filtroObra==='todos'||o.tipo===filtroObra)
   if(ordenObra==='area')lista=lista.slice().sort((a,b)=>(b.area||0)-(a.area||0))
   else lista=lista.slice().sort((a,b)=>hypot(a.x-p.x,a.z-p.z)-hypot(b.x-p.x,b.z-p.z))

   const sc=body.querySelector('#bp-obras-scroll')
   for(const o of lista.slice(0,40)){
    const dist=round(hypot(o.x-p.x,o.z-p.z))
    const colHex='#'+(TIPO_COLOR[o.tipo]||0xe5b84b).toString(16).padStart(6,'0')
    const card=document.createElement('div')
    card.className='card'
    card.innerHTML=`
     <div class="row">
      <strong style="font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${o.nombre}</strong>
      <span class="badge" style="background:${colHex}22;color:${colHex};border:1px solid ${colHex}55">${TIPO_LABEL[o.tipo]||o.tipo}</span>
     </div>
     <div class="sub" style="margin:3px 0">${o.entidad} · ${o.estado}</div>
     <div class="row" style="margin-top:6px">
      <span class="sub mono" style="margin:0">${o.dims} · ${dist>1000?(dist/1000).toFixed(1)+' km':dist+' m'}</span>
      <div style="display:flex;gap:4px">
       <button class="btn pri" data-volar="1">Volar aquí</button>
       <button class="btn" data-prop="1">+ .GLB</button>
      </div>
     </div>
    `
    card.querySelector('[data-volar]').onclick=()=>{volarAObra(o);mostrarFichaObra(o)}
    card.querySelector('[data-prop]').onclick=async()=>{
     await volarAObra(o)
     tabActiva='glb'
     dibujarUI()
    }
    sc.appendChild(card)
   }
  }else if(tabActiva==='escenarios'){
   body.innerHTML=`
    <div class="card">
     <div style="font-weight:700;margin-bottom:6px;font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:#cbd5e1">Nodos del Metro de Bogotá</div>
     <div style="display:flex;flex-wrap:wrap;gap:5px">
      <button class="btn pri" data-est="15">Calle 72</button>
      <button class="btn" data-est="14">Calle 63</button>
      <button class="btn" data-est="13">Calle 45</button>
      <button class="btn" data-est="11">Av. Jiménez</button>
      <button class="btn" data-est="6">Av. 68</button>
      <button class="btn" data-est="1">Portal Américas</button>
     </div>
    </div>
    <div style="font-weight:700;margin:8px 0 6px;font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:#cbd5e1">Propuestas en Calle 72</div>
   `
   body.querySelectorAll('[data-est]').forEach(b=>{
    b.onclick=()=>irAEstacion(Number(b.dataset.est))
   })
   for(const pr of propuestasDemo){
    const activa=pr.grupo.visible
    const votos=estado.votos[pr.id]||0
    const yaVoto=!!estado.votados[pr.id]
    const card=document.createElement('div')
    card.className='card'
    card.innerHTML=`
     <div class="row"><strong style="font-size:12px">${pr.nombre}</strong></div>
     <div class="sub" style="margin:3px 0 8px">${pr.autor} · ${pr.desc}</div>
     <div class="row">
      <button class="btn ${activa?'ok':'pri'}" data-act="toggle">${activa?'Visible ✓':'Mostrar en 3D'}</button>
      <div style="display:flex;gap:4px">
       <button class="btn" data-act="ir">Ir</button>
       <button class="btn" data-act="votar">${yaVoto?'★':'▲'} ${votos}</button>
      </div>
     </div>
    `
    card.querySelector('[data-act="toggle"]').onclick=()=>{pr.grupo.visible=!pr.grupo.visible;dibujarUI()}
    card.querySelector('[data-act="ir"]').onclick=async()=>{pr.grupo.visible=true;await irAEstacion(15);dibujarUI()}
    card.querySelector('[data-act="votar"]').onclick=()=>{
     if(!estado.votados[pr.id]){
      estado.votos[pr.id]=(estado.votos[pr.id]||0)+1
      estado.votados[pr.id]=true
      guardarEstado(estado)
      dibujarUI()
     }
    }
    body.appendChild(card)
   }
  }else if(tabActiva==='glb'){
   body.innerHTML=`
    <div id="bp-drop">
     <div style="font-weight:700">Arrastra un archivo .glb o .gltf</div>
     <div class="sub" style="margin:3px 0 0">Exportado desde Blender, SketchUp, Revit o IA 3D</div>
     <input id="bp-file" type="file" accept=".glb,.gltf" style="display:none" />
    </div>
    <div class="row" style="margin-bottom:6px">
     <button class="btn" id="bp-demo-glb" style="flex:1">+ Insertar torre demo BAUPLAN aquí</button>
    </div>
    <div id="bp-aviso"></div>
    <div id="bp-lista-modelos"></div>
   `
   const drop=body.querySelector('#bp-drop')
   const fileIn=body.querySelector('#bp-file')
   drop.onclick=()=>fileIn.click()
   fileIn.onchange=e=>cargarArchivoGLB(e.target.files?.[0])
   drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')}
   drop.ondragleave=()=>drop.classList.remove('over')
   drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');cargarArchivoGLB(e.dataTransfer?.files?.[0])}
   body.querySelector('#bp-demo-glb').onclick=crearBloqueDemoUsuario

   const lista=body.querySelector('#bp-lista-modelos')
   if(!modelosUsuario.length){
    lista.innerHTML='<p class="sub" style="text-align:center;margin-top:8px">Aún no has cargado modelos en esta sesión.</p>'
   }else{
    const sel=modelosUsuario.find(m=>m.id===modeloSel)||modelosUsuario[0]
    modeloSel=sel.id
    for(const m of modelosUsuario){
     const row=document.createElement('div')
     row.className='card'
     row.style.borderColor=m.id===modeloSel?'#e5b84b':'#262b35'
     row.innerHTML=`
      <div class="row">
       <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m.nombre}</strong>
       <span class="sub mono" style="margin:0">${m.tris.toLocaleString()} tris</span>
      </div>
     `
     row.onclick=()=>{modeloSel=m.id;actualizarDespejeLotes();dibujarUI()}
     lista.appendChild(row)
    }

    const llM=xyALatLon(sel.x,sel.z)
    const ctrl=document.createElement('div')
    ctrl.className='card'
    ctrl.innerHTML=`
     <div class="row" style="margin-bottom:6px">
      <strong>Editar: ${sel.nombre}</strong>
      <button class="btn pel" id="bp-del-m">Borrar</button>
     </div>
     <div class="sub mono" style="margin-bottom:6px">${llM.lat.toFixed(5)}° N, ${Math.abs(llM.lon).toFixed(5)}° O</div>
     <label>Este-Oeste (X) <b id="v-x">${sel.x} m</b>
      <input id="r-x" type="range" min="${round(sel.x-80)}" max="${round(sel.x+80)}" step="0.5" value="${sel.x}">
     </label>
     <label>Norte-Sur (Z) <b id="v-z">${sel.z} m</b>
      <input id="r-z" type="range" min="${round(sel.z-80)}" max="${round(sel.z+80)}" step="0.5" value="${sel.z}">
     </label>
     <label>Altura terreno (ΔY) <b id="v-dy">${sel.dy} m</b>
      <input id="r-dy" type="range" min="-5" max="40" step="0.5" value="${sel.dy}">
     </label>
     <label>Rotación <b id="v-rot">${sel.rot}°</b>
      <input id="r-rot" type="range" min="0" max="360" step="5" value="${sel.rot}">
     </label>
     <label>Escala <b id="v-esc">${sel.escala}×</b>
      <input id="r-esc" type="range" min="0.1" max="6" step="0.1" value="${sel.escala}">
     </label>
     <label>Despejar lote (ocultar edificios) <b id="v-desp">${sel.despeje} m</b>
      <input id="r-desp" type="range" min="0" max="80" step="2" value="${sel.despeje}">
     </label>
     <div class="row" style="margin-top:6px">
      <button class="btn pri" id="bp-traer" style="flex:1">Traer aquí</button>
      <button class="btn" id="bp-ir-m" style="flex:1">Ir al modelo</button>
     </div>
    `
    ctrl.querySelector('#r-x').oninput=e=>{sel.x=+e.target.value;ctrl.querySelector('#v-x').textContent=sel.x+' m';actualizarTransformModelo(sel)}
    ctrl.querySelector('#r-z').oninput=e=>{sel.z=+e.target.value;ctrl.querySelector('#v-z').textContent=sel.z+' m';actualizarTransformModelo(sel)}
    ctrl.querySelector('#r-dy').oninput=e=>{sel.dy=+e.target.value;ctrl.querySelector('#v-dy').textContent=sel.dy+' m';actualizarTransformModelo(sel)}
    ctrl.querySelector('#r-rot').oninput=e=>{sel.rot=+e.target.value;ctrl.querySelector('#v-rot').textContent=sel.rot+'°';actualizarTransformModelo(sel)}
    ctrl.querySelector('#r-esc').oninput=e=>{sel.escala=+e.target.value;ctrl.querySelector('#v-esc').textContent=sel.escala+'×';actualizarTransformModelo(sel)}
    ctrl.querySelector('#r-desp').oninput=e=>{sel.despeje=+e.target.value;ctrl.querySelector('#v-desp').textContent=sel.despeje+' m';actualizarDespejeLotes()}
    ctrl.querySelector('#bp-traer').onclick=()=>{
     const dist=vuelo.activo?0:18
     sel.x=round((p.x+sin(p.a)*dist)*10)/10
     sel.z=round((p.z-cos(p.a)*dist)*10)/10
     actualizarTransformModelo(sel)
     dibujarUI()
    }
    ctrl.querySelector('#bp-ir-m').onclick=()=>viajar(sel.x+16,sel.z+16,-0.7,0.08,sel.nombre)
    ctrl.querySelector('#bp-del-m').onclick=()=>{
     raiz.remove(sel.obj)
     const i=modelosUsuario.findIndex(m=>m.id===sel.id)
     if(i>=0)modelosUsuario.splice(i,1)
     modeloSel=modelosUsuario[0]?.id??null
     actualizarDespejeLotes()
     dibujarUI()
    }
    lista.appendChild(ctrl)
   }
  }else if(tabActiva==='pines'){
   body.innerHTML=`
    <form id="bp-pin-form" class="card">
     <div style="font-weight:700;margin-bottom:4px">+ Nuevo pin en mi posición actual</div>
     <input id="pf-titulo" type="text" placeholder="Título (ej. Integrar ciclorruta aquí)" required />
     <select id="pf-cat">
      <option value="Metro">Metro</option>
      <option value="Movilidad">Movilidad</option>
      <option value="Espacio Público">Espacio Público</option>
      <option value="Seguridad">Seguridad</option>
     </select>
     <textarea id="pf-texto" rows="2" placeholder="Describe tu propuesta o análisis urbano..." required></textarea>
     <button type="submit" class="btn pri" style="width:100%;margin-top:6px">Publicar pin en 3D</button>
    </form>
    <div id="bp-lista-pines"></div>
   `
   body.querySelector('#bp-pin-form').onsubmit=e=>{
    e.preventDefault()
    const titulo=body.querySelector('#pf-titulo').value.trim()
    const cat=body.querySelector('#pf-cat').value
    const texto=body.querySelector('#pf-texto').value.trim()
    if(!titulo||!texto)return
    estado.pines.unshift({
     id:Date.now(),titulo,cat,texto,autor:'@bauplan_user',
     x:round(p.x*10)/10,z:round(p.z*10)/10
    })
    guardarEstado(estado)
    redibujarPines3D()
    dibujarUI()
   }
   const lp=body.querySelector('#bp-lista-pines')
   for(const pin of estado.pines){
    const c=document.createElement('div')
    c.className='card'
    c.innerHTML=`
     <div class="row">
      <strong>${pin.titulo}</strong>
      <span class="sub mono" style="margin:0;color:#e5b84b">${pin.cat}</span>
     </div>
     <p class="sub" style="margin:4px 0 6px;color:#cbd5e1">${pin.texto}</p>
     <div class="row">
      <span class="sub" style="margin:0">${pin.autor}</span>
      <div style="display:flex;gap:4px">
       <button class="btn pri" data-ir="1">Ir</button>
       <button class="btn" data-del="1">✕</button>
      </div>
     </div>
    `
    c.querySelector('[data-ir]').onclick=()=>viajar(pin.x+10,pin.z+10,-0.7,0.08,pin.titulo)
    c.querySelector('[data-del]').onclick=()=>{
     estado.pines=estado.pines.filter(x=>x.id!==pin.id)
     guardarEstado(estado)
     redibujarPines3D()
     dibujarUI()
    }
    lp.appendChild(c)
   }
  }
 }

 // ==========================================================================
 // 7. RESTAURAR VISTA DESDE ENLACE COMPARTIDO (?x=&z=&vuelo=1&alt=&maqueta=1)
 // ==========================================================================
 const qp=new URLSearchParams(location.search)
 if(qp.has('x')||qp.has('maqueta')||qp.has('vuelo')){
  const aplicarVistaUrl=async()=>{
   if(qp.has('hora')){
    const h=parseFloat(qp.get('hora'))
    if(!isNaN(h))cambiarHora?.(h)
   }
   if(qp.get('maqueta')==='1')alternarMaqueta(true)
   if(qp.has('x')&&qp.has('z')){
    const ux=parseFloat(qp.get('x')),uz=parseFloat(qp.get('z')),ua=parseFloat(qp.get('a')||'0')
    if(!isNaN(ux)&&!isNaN(uz)){
     await viajar(ux,uz,isNaN(ua)?0:ua,0.08,'Vista BAUPLAN')
    }
   }
   if(qp.get('vuelo')==='1'){
    const alt=parseFloat(qp.get('alt')||'95')
    const pitch=parseFloat(qp.get('pitch')||'-0.68')
    if(!isNaN(alt))vuelo.alt=max(14,min(350,alt))
    if(!isNaN(pitch))vuelo.pitch=max(-1.48,min(-0.08,pitch))
    alternarVuelo(true)
   }
  }
  addEventListener('juego-listo',()=>setTimeout(aplicarVistaUrl,400),{once:true})
 }
}
