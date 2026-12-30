// Capa colaborativa de propuestas urbanas sobre Bogotá 3D (escenarios, carga .glb y pines ciudadanos).
// Módulo aislado para no modificar el motor base de la ciudad.
import {GLTFLoader} from './GLTFLoader.js'
import {estacionesMetro,puntoMetro,cotaMetro,estacion72} from './metro.js'

const CLAVE_ESTADO='ciudad3d.propuestas.v1'
const {cos,sin,PI,round}=Math

// Conversión inversa de coordenadas locales de Bogotá 3D (metros) a latitud/longitud reales.
// Basada en AGENTS.md: origen en Carrera 16 con Calle 93.
function xyALatLon(x,z){
 const n=-0.4579*x-0.889*z
 const e=0.889*x-0.4579*z
 return {
  lat:4.6771797+n/110585,
  lon:-74.0526848+e/110954
 }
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

// Construye propuestas demostrativas reales sobre la Estación Calle 72 del Metro.
function crearPropuestasDemo(T,altura){
 const grupoBulevar=new T.Group()
 grupoBulevar.name='Propuesta_Bulevar_Calle72'
 grupoBulevar.visible=false

 const matVerde=new T.MeshStandardMaterial({color:0x2d7a46,roughness:0.85})
 const matCopa=new T.MeshStandardMaterial({color:0x398c4a,roughness:0.8})
 const matTronco=new T.MeshStandardMaterial({color:0x6b4a30,roughness:0.9})
 const matSolar=new T.MeshStandardMaterial({color:0x1b365d,roughness:0.3,metalness:0.45})
 const matMadera=new T.MeshStandardMaterial({color:0xb8804a,roughness:0.75})
 const matCiclo=new T.MeshStandardMaterial({color:0x1e7cb8,roughness:0.7})

 const sCentro=(estacion72[0]+estacion72[1])*0.5
 const largo=Math.max(90,estacion72[1]-estacion72[0])

 // Alameda verde, ciclorruta azul y pérgolas fotovoltaicas paralelas al viaducto real en Calle 72
 for(let ds=-largo*0.55;ds<=largo*0.55;ds+=10){
  const s=sCentro+ds
  for(const lado of [-13.5,13.5]){
   const pt=puntoMetro(s,lado)
   const y=altura(pt.x,pt.z)
   // Franja de jardín y ciclorruta
   const jardin=new T.Mesh(new T.BoxGeometry(3.2,0.25,9.5),matVerde)
   jardin.position.set(pt.x,y+0.12,pt.z)
   jardin.rotation.y=-pt.a
   grupoBulevar.add(jardin)

   const ciclo=new T.Mesh(new T.BoxGeometry(2.2,0.12,9.8),matCiclo)
   const ptC=puntoMetro(s,lado>0?lado-2.8:lado+2.8)
   ciclo.position.set(ptC.x,altura(ptC.x,ptC.z)+0.08,ptC.z)
   ciclo.rotation.y=-ptC.a
   grupoBulevar.add(ciclo)

   // Árbol urbano
   const tronco=new T.Mesh(new T.CylinderGeometry(0.22,0.3,2.8,6),matTronco)
   tronco.position.set(pt.x,y+1.4,pt.z)
   grupoBulevar.add(tronco)
   const copa=new T.Mesh(new T.DodecahedronGeometry(2.1,0),matCopa)
   copa.position.set(pt.x,y+3.8,pt.z)
   grupoBulevar.add(copa)
  }
 }

 // Cubierta solar elevada sobre la estación Calle 72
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

 // Propuesta 2: Pasarela Peatonal + Plazoleta Intermodal en Calle 72
 const grupoPasarela=new T.Group()
 grupoPasarela.name='Propuesta_Pasarela_Calle72'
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
   autor:'@colectivo_urbano',
   desc:'Alameda arborizada, ciclorruta segregada y techos solares sobre la estación Calle 72.',
   grupo:grupoBulevar
  },
  {
   id:'pasarela72',
   nombre:'Pasarela Intermodal + Plazoleta (Calle 72)',
   autor:'@arquitectura_bog',
   desc:'Cruce peatonal elevado accesible con plazoletas laterales para integrar el Metro con la Calle 72.',
   grupo:grupoPasarela
  }
 ]
}

export function iniciarPropuestas({T,scene,p,altura,viajar,soltar}){
 const estado=cargarEstado()
 const loader=new GLTFLoader()
 const raiz=new T.Group()
 raiz.name='Capa_Propuestas_Urbanas'
 scene.add(raiz)

 const propuestasDemo=crearPropuestasDemo(T,altura)
 for(const pr of propuestasDemo)raiz.add(pr.grupo)

 // Modelos .glb / bloques subidos por el usuario
 const modelosUsuario=[]
 let modeloSel=null
 let nextModeloId=1

 // Pines ciudadanos 3D
 const grupoPines=new T.Group()
 grupoPines.name='Pines_Ciudadanos'
 raiz.add(grupoPines)

 const ptEst72=puntoMetro((estacion72[0]+estacion72[1])*0.5,14)
 const ptJimenez=puntoMetro((estacionesMetro[11].inicio+estacionesMetro[11].fin)*0.5,14)

 if(!estado.pines){
  estado.pines=[
   {
    id:1,
    titulo:'Conexión Metro Calle 72',
    cat:'Metro',
    texto:'Sería clave ampliar andenes y agregar cubierta verde hacia la Carrera 11.',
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
  'Metro':0xf59e0b,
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
    new T.CylinderGeometry(0.14,0.14,9,8),
    new T.MeshStandardMaterial({color:0xffffff,roughness:0.4})
   )
   poste.position.y=4.5
   g.add(poste)
   const esfera=new T.Mesh(
    new T.SphereGeometry(1.15,14,12),
    new T.MeshStandardMaterial({
     color:COLOR_CAT[pin.cat]||0x38bdf8,
     emissive:COLOR_CAT[pin.cat]||0x38bdf8,
     emissiveIntensity:0.35,
     roughness:0.25
    })
   )
   esfera.position.y=9.6
   g.add(esfera)
   grupoPines.add(g)
  }
 }
 redibujarPines3D()

 // --- INTERFAZ FLOTANTE AISLADA ---
 const style=document.createElement('style')
 style.textContent=`
  #pu-btn{position:fixed;right:14px;top:14px;z-index:99990;background:#0f172ae6;color:#f8fafc;border:1px solid #334155;border-radius:10px;padding:8px 12px;font:600 12px/1.2 system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px #0006;backdrop-filter:blur(8px);display:flex;align-items:center;gap:7px}
  #pu-btn:hover{background:#1e293b}
  #pu-btn .dot{width:8px;height:8px;border-radius:50%;background:#22c55e}
  #pu-panel{position:fixed;right:14px;top:56px;z-index:99990;width:320px;max-width:calc(100vw - 28px);max-height:calc(100vh - 76px);overflow:auto;background:#0f172af2;color:#f1f5f9;border:1px solid #334155;border-radius:14px;padding:12px;font:12px/1.4 system-ui,sans-serif;box-shadow:0 12px 32px #0009;backdrop-filter:blur(12px);user-select:none}
  #pu-panel.oculto{display:none}
  #pu-panel *{box-sizing:border-box}
  #pu-panel h3{margin:0 0 6px;font-size:13px;font-weight:700;color:#fff}
  #pu-panel .sub{color:#94a3b8;font-size:11px;margin:0 0 8px}
  #pu-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:10px;background:#1e293b;padding:3px;border-radius:9px}
  #pu-tabs button{all:unset;text-align:center;padding:6px 4px;border-radius:7px;cursor:pointer;font-size:11px;font-weight:600;color:#94a3b8}
  #pu-tabs button.act{background:#2563eb;color:#fff}
  #pu-panel .card{background:#1e293b99;border:1px solid #334155;border-radius:10px;padding:9px;margin-bottom:8px}
  #pu-panel .row{display:flex;align-items:center;justify-content:space-between;gap:6px}
  #pu-panel .btn{all:unset;cursor:pointer;background:#334155;color:#f8fafc;padding:5px 9px;border-radius:7px;font-size:11px;font-weight:600;text-align:center}
  #pu-panel .btn:hover{background:#475569}
  #pu-panel .btn.pri{background:#2563eb;color:#fff}
  #pu-panel .btn.pri:hover{background:#1d4ed8}
  #pu-panel .btn.ok{background:#16a34a;color:#fff}
  #pu-panel .btn.pel{background:#be123c;color:#fff}
  #pu-panel input[type=text],#pu-panel textarea,#pu-panel select{width:100%;background:#0b1220;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:6px 8px;font:12px system-ui;margin-top:4px}
  #pu-panel input[type=range]{width:100%;accent-color:#38bdf8;margin:2px 0 6px}
  #pu-panel label{display:block;font-size:11px;color:#cbd5e1;margin-top:4px}
  #pu-panel label b{float:right;color:#fff;font-family:ui-monospace,monospace}
  #pu-drop{border:1.5px dashed #475569;border-radius:10px;padding:14px 10px;text-align:center;cursor:pointer;background:#0b122080;margin-bottom:8px}
  #pu-drop.over{border-color:#38bdf8;background:#0c4a6e55}
  #pu-coords{font:11px ui-monospace,monospace;color:#94a3b8;background:#0b1220;padding:5px 8px;border-radius:7px;margin-bottom:8px}
  #pu-aviso{font-size:11px;color:#fcd34d;margin-top:4px;min-height:15px}
 `
 document.head.appendChild(style)

 const btnToggle=document.createElement('button')
 btnToggle.id='pu-btn'
 btnToggle.innerHTML='<span class="dot"></span><span>Propuestas 3D (U)</span>'
 document.body.appendChild(btnToggle)

 const panel=document.createElement('div')
 panel.id='pu-panel'
 panel.className='oculto'
 document.body.appendChild(panel)

 // Evitar que los eventos dentro del panel muevan el personaje o la cámara
 for(const ev of ['pointerdown','mousedown','click','wheel','keydown','keyup']){
  panel.addEventListener(ev,e=>e.stopPropagation())
  btnToggle.addEventListener(ev,e=>e.stopPropagation())
 }

 let tabActiva='escenarios'
 let abierto=false

 function alternarPanel(forzar){
  abierto=typeof forzar==='boolean'?forzar:!abierto
  panel.classList.toggle('oculto',!abierto)
  if(abierto){
   soltar?.()
   dibujarUI()
  }
 }
 btnToggle.addEventListener('click',()=>alternarPanel())
 addEventListener('keydown',e=>{
  if(e.code==='KeyU'&&!e.repeat&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)){
   alternarPanel()
  }
 })

 async function irAEstacion(idx){
  const est=estacionesMetro[idx]
  if(!est)return
  const s=(est.inicio+est.fin)*0.5
  const pt=puntoMetro(s,22)
  soltar?.()
  await viajar(pt.x,pt.z,pt.a+PI*0.5,0.08,'Metro · '+est.nombre)
 }

 function actualizarTransformModelo(m){
  const ySuelo=altura(m.x,m.z)
  m.obj.position.set(m.x,ySuelo+m.dy,m.z)
  m.obj.rotation.y=(m.rot*PI)/180
  m.obj.scale.setScalar(m.escala)
 }

 function agregarObjetoUsuario(nombre,obj,info){
  const dist=18
  const x=round((p.x+sin(p.a)*dist)*10)/10
  const z=round((p.z-cos(p.a)*dist)*10)/10
  const item={
   id:nextModeloId++,
   nombre,
   obj,
   x,z,
   dy:0,
   rot:0,
   escala:1,
   mallas:info.mallas,
   tris:info.tris
  }
  actualizarTransformModelo(item)
  raiz.add(obj)
  modelosUsuario.push(item)
  modeloSel=item.id
  dibujarUI()
 }

 function cargarArchivoGLB(file){
  if(!file)return
  const url=URL.createObjectURL(file)
  const aviso=panel.querySelector('#pu-aviso')
  if(aviso)aviso.textContent='Cargando '+file.name+'…'
  loader.load(url,gltf=>{
   URL.revokeObjectURL(url)
   const obj=gltf.scene||gltf.scenes?.[0]
   if(!obj)return
   const info=contarTriangulos(obj)
   agregarObjetoUsuario(file.name,obj,info)
   const av=panel.querySelector('#pu-aviso')
   if(av){
    av.textContent=info.tris>50000
     ?`Cargado (${info.tris.toLocaleString()} tris). Aviso: modelo pesado para móviles.`
     :`Cargado: ${info.mallas} mallas, ${info.tris.toLocaleString()} triángulos.`
   }
  },undefined,err=>{
   URL.revokeObjectURL(url)
   console.error('Error cargando GLB:',err)
   const av=panel.querySelector('#pu-aviso')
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
    new T.MeshStandardMaterial({color:0x38bdf8,roughness:0.2,metalness:0.3})
   )
   banda.position.y=y
   g.add(banda)
  }
  agregarObjetoUsuario('Torre Sostenible (Demo)',g,contarTriangulos(g))
 }

 function exportarJSON(){
  const payload={
   ciudad:'Bogotá',
   generadoEn:new Date().toISOString(),
   escenariosActivos:propuestasDemo.filter(pr=>pr.grupo.visible).map(pr=>pr.id),
   votos:estado.votos,
   modelosUsuario:modelosUsuario.map(m=>({
    nombre:m.nombre,
    x:m.x,z:m.z,dy:m.dy,rot:m.rot,escala:m.escala,
    coords:xyALatLon(m.x,m.z),
    triangulos:m.tris
   })),
   pines:estado.pines.map(pin=>({...pin,coords:xyALatLon(pin.x,pin.z)}))
  }
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'})
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob)
  a.download='propuesta-bogota-3d.json'
  a.click()
  URL.revokeObjectURL(a.href)
 }

 function dibujarUI(){
  const ll=xyALatLon(p.x,p.z)
  panel.innerHTML=`
   <div class="row" style="margin-bottom:6px">
    <div>
     <h3>Laboratorio Urbano · Bogotá</h3>
     <p class="sub" style="margin:0">Propuestas colaborativas sobre 371 km² reales</p>
    </div>
    <button class="btn" id="pu-cerrar">✕</button>
   </div>
   <div id="pu-coords">Posición: ${ll.lat.toFixed(5)}° N, ${Math.abs(ll.lon).toFixed(5)}° O · (${round(p.x)}, ${round(p.z)} m)</div>
   <div id="pu-tabs">
    <button data-t="escenarios" class="${tabActiva==='escenarios'?'act':''}">Escenarios</button>
    <button data-t="glb" class="${tabActiva==='glb'?'act':''}">Subir .GLB</button>
    <button data-t="pines" class="${tabActiva==='pines'?'act':''}">Pines (${estado.pines.length})</button>
   </div>
   <div id="pu-body"></div>
   <div class="row" style="margin-top:8px;padding-top:8px;border-top:1px solid #334155">
    <span class="sub" style="margin:0">Tecla <b>U</b> abre/cierra</span>
    <button class="btn" id="pu-export">Exportar JSON</button>
   </div>
  `
  panel.querySelector('#pu-cerrar').onclick=()=>alternarPanel(false)
  panel.querySelector('#pu-export').onclick=exportarJSON
  panel.querySelectorAll('#pu-tabs button').forEach(b=>{
   b.onclick=()=>{tabActiva=b.dataset.t;dibujarUI()}
  })

  const body=panel.querySelector('#pu-body')

  if(tabActiva==='escenarios'){
   body.innerHTML=`
    <div class="card">
     <div style="font-weight:700;margin-bottom:6px">Ir a estaciones del Metro</div>
     <div style="display:flex;flex-wrap:wrap;gap:5px">
      <button class="btn pri" data-est="15">Calle 72</button>
      <button class="btn" data-est="14">Calle 63</button>
      <button class="btn" data-est="13">Calle 45</button>
      <button class="btn" data-est="11">Av. Jiménez</button>
      <button class="btn" data-est="6">Av. 68</button>
      <button class="btn" data-est="1">Portal Américas</button>
     </div>
    </div>
    <div style="font-weight:700;margin:8px 0 6px">Propuestas ciudadanas (Calle 72)</div>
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
     <div class="row">
      <strong style="font-size:12px">${pr.nombre}</strong>
     </div>
     <div class="sub" style="margin:3px 0 6px">${pr.autor} · ${pr.desc}</div>
     <div class="row">
      <button class="btn ${activa?'ok':'pri'}" data-act="toggle">${activa?'Visible ✓':'Mostrar en 3D'}</button>
      <div style="display:flex;gap:4px">
       <button class="btn" data-act="ir">Ir</button>
       <button class="btn" data-act="votar">${yaVoto?'★':'▲'} ${votos}</button>
      </div>
     </div>
    `
    card.querySelector('[data-act="toggle"]').onclick=()=>{
     pr.grupo.visible=!pr.grupo.visible
     dibujarUI()
    }
    card.querySelector('[data-act="ir"]').onclick=async()=>{
     pr.grupo.visible=true
     await irAEstacion(15)
     dibujarUI()
    }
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
    <div id="pu-drop">
     <div style="font-weight:700">Arrastra un archivo .glb o .gltf</div>
     <div class="sub" style="margin:3px 0 0">O haz clic para cargar desde tu equipo (Blender, SketchUp, IA 3D)</div>
     <input id="pu-file" type="file" accept=".glb,.gltf" style="display:none" />
    </div>
    <div class="row" style="margin-bottom:6px">
     <button class="btn" id="pu-demo-glb" style="flex:1">+ Insertar edificio demo aquí</button>
    </div>
    <div id="pu-aviso"></div>
    <div id="pu-lista-modelos"></div>
   `
   const drop=body.querySelector('#pu-drop')
   const fileIn=body.querySelector('#pu-file')
   drop.onclick=()=>fileIn.click()
   fileIn.onchange=e=>cargarArchivoGLB(e.target.files?.[0])
   drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')}
   drop.ondragleave=()=>drop.classList.remove('over')
   drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');cargarArchivoGLB(e.dataTransfer?.files?.[0])}
   body.querySelector('#pu-demo-glb').onclick=crearBloqueDemoUsuario

   const lista=body.querySelector('#pu-lista-modelos')
   if(!modelosUsuario.length){
    lista.innerHTML='<p class="sub" style="text-align:center;margin-top:8px">Aún no has cargado modelos en esta sesión.</p>'
   }else{
    const sel=modelosUsuario.find(m=>m.id===modeloSel)||modelosUsuario[0]
    modeloSel=sel.id
    for(const m of modelosUsuario){
     const row=document.createElement('div')
     row.className='card'
     row.style.borderColor=m.id===modeloSel?'#38bdf8':'#334155'
     row.innerHTML=`
      <div class="row">
       <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m.nombre}</strong>
       <span class="sub" style="margin:0">${m.tris.toLocaleString()} tris</span>
      </div>
     `
     row.onclick=()=>{modeloSel=m.id;dibujarUI()}
     lista.appendChild(row)
    }

    const llM=xyALatLon(sel.x,sel.z)
    const ctrl=document.createElement('div')
    ctrl.className='card'
    ctrl.innerHTML=`
     <div class="row" style="margin-bottom:6px">
      <strong>Editar: ${sel.nombre}</strong>
      <button class="btn pel" id="pu-del-m">Borrar</button>
     </div>
     <div class="sub" style="margin-bottom:6px">${llM.lat.toFixed(5)}° N, ${Math.abs(llM.lon).toFixed(5)}° O</div>
     <label>Desplazar Este-Oeste (X) <b id="v-x">${sel.x} m</b>
      <input id="r-x" type="range" min="${round(sel.x-80)}" max="${round(sel.x+80)}" step="0.5" value="${sel.x}">
     </label>
     <label>Desplazar Norte-Sur (Z) <b id="v-z">${sel.z} m</b>
      <input id="r-z" type="range" min="${round(sel.z-80)}" max="${round(sel.z+80)}" step="0.5" value="${sel.z}">
     </label>
     <label>Altura sobre terreno (ΔY) <b id="v-dy">${sel.dy} m</b>
      <input id="r-dy" type="range" min="-5" max="40" step="0.5" value="${sel.dy}">
     </label>
     <label>Rotación <b id="v-rot">${sel.rot}°</b>
      <input id="r-rot" type="range" min="0" max="360" step="5" value="${sel.rot}">
     </label>
     <label>Escala <b id="v-esc">${sel.escala}×</b>
      <input id="r-esc" type="range" min="0.1" max="6" step="0.1" value="${sel.escala}">
     </label>
     <div class="row" style="margin-top:6px">
      <button class="btn pri" id="pu-traer" style="flex:1">Traer frente a mí</button>
      <button class="btn" id="pu-ir-m" style="flex:1">Ir al modelo</button>
     </div>
    `
    ctrl.querySelector('#r-x').oninput=e=>{sel.x=+e.target.value;ctrl.querySelector('#v-x').textContent=sel.x+' m';actualizarTransformModelo(sel)}
    ctrl.querySelector('#r-z').oninput=e=>{sel.z=+e.target.value;ctrl.querySelector('#v-z').textContent=sel.z+' m';actualizarTransformModelo(sel)}
    ctrl.querySelector('#r-dy').oninput=e=>{sel.dy=+e.target.value;ctrl.querySelector('#v-dy').textContent=sel.dy+' m';actualizarTransformModelo(sel)}
    ctrl.querySelector('#r-rot').oninput=e=>{sel.rot=+e.target.value;ctrl.querySelector('#v-rot').textContent=sel.rot+'°';actualizarTransformModelo(sel)}
    ctrl.querySelector('#r-esc').oninput=e=>{sel.escala=+e.target.value;ctrl.querySelector('#v-esc').textContent=sel.escala+'×';actualizarTransformModelo(sel)}
    ctrl.querySelector('#pu-traer').onclick=()=>{
     sel.x=round((p.x+sin(p.a)*18)*10)/10
     sel.z=round((p.z-cos(p.a)*18)*10)/10
     actualizarTransformModelo(sel)
     dibujarUI()
    }
    ctrl.querySelector('#pu-ir-m').onclick=()=>viajar(sel.x+16,sel.z+16,-0.7,0.08,sel.nombre)
    ctrl.querySelector('#pu-del-m').onclick=()=>{
     raiz.remove(sel.obj)
     const i=modelosUsuario.findIndex(m=>m.id===sel.id)
     if(i>=0)modelosUsuario.splice(i,1)
     modeloSel=modelosUsuario[0]?.id??null
     dibujarUI()
    }
    lista.appendChild(ctrl)
   }
  }else if(tabActiva==='pines'){
   body.innerHTML=`
    <form id="pu-pin-form" class="card">
     <div style="font-weight:700;margin-bottom:4px">+ Nuevo pin en mi posición actual</div>
     <input id="pf-titulo" type="text" placeholder="Título (ej. Falta ciclorruta aquí)" required />
     <select id="pf-cat">
      <option value="Metro">Metro</option>
      <option value="Movilidad">Movilidad</option>
      <option value="Espacio Público">Espacio Público</option>
      <option value="Seguridad">Seguridad</option>
     </select>
     <textarea id="pf-texto" rows="2" placeholder="Describe tu propuesta o comentario..." required></textarea>
     <button type="submit" class="btn pri" style="width:100%;margin-top:6px">Publicar pin en 3D</button>
    </form>
    <div id="pu-lista-pines"></div>
   `
   body.querySelector('#pu-pin-form').onsubmit=e=>{
    e.preventDefault()
    const titulo=body.querySelector('#pf-titulo').value.trim()
    const cat=body.querySelector('#pf-cat').value
    const texto=body.querySelector('#pf-texto').value.trim()
    if(!titulo||!texto)return
    estado.pines.unshift({
     id:Date.now(),
     titulo,cat,texto,
     autor:'@ciudadano',
     x:round(p.x*10)/10,
     z:round(p.z*10)/10
    })
    guardarEstado(estado)
    redibujarPines3D()
    dibujarUI()
   }
   const lp=body.querySelector('#pu-lista-pines')
   for(const pin of estado.pines){
    const c=document.createElement('div')
    c.className='card'
    c.innerHTML=`
     <div class="row">
      <strong>${pin.titulo}</strong>
      <span class="sub" style="margin:0">${pin.cat}</span>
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
}
