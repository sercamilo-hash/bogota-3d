// La ciclovía de los domingos y festivos: abre y cierra con el reloj de Bogotá, en las calzadas que cierra el IDRD.
// Mientras está cerrada no se descarga ni se crea nada: sólo se mira la hora. Abierta, junta cuatro piezas: por dónde va
// (cicloviaRuta.js), quién va y cómo se mueve (cicloviaFlujo.js), cómo se ve (cicloviaGente.js) y las vallas, los puestos y los
// guardianes (cicloviaCalle.js).
// Hay niños: por esas calzadas no entra ningún motor, y a nadie de la ciclovía lo alcanzan tiros, golpes ni carros.
import {estado,horaBogota} from './cicloviaHorario.js'
import {cerrarCalzadas,cierre} from './calzadaCerrada.js'
const {hypot,min}=Math
const ALCANCE=230,REVISAR=20
// Los carros paran unos segundos antes de que cruce la gente y arrancan cuando ya salió el último.
const ANTES=3,DESPUES=3,SUSTO=25
const motor=p=>!!p.seat&&!p.seat.avion&&!(p.seat.ride&&p.seat.tipo==='bike')
// armado(): el jugador lleva un arma en la mano o lo busca la policía. motores(lista): agrega los vehículos de otros jugadores.
export function crearCiclovia({T,scene,camera,altura,telefono,circuitos=null,alCambiar,armado,motores,cargando,modo='real'}){
 const obstaculos=[],varados=Array.from({length:12},()=>({x:0,z:0,X:0,Z:0,r:1.15})),peligros=[],sustos=[],pasos=[],grupos=new WeakMap()
 let reloj=0,px=Infinity,pz=0
 let piezas=null,pidiendo=false,abierta=false,espera=0,lineas=[],firma='',flujo=null,fallas=0,ultimo=null
 async function traer(){
  if(piezas||pidiendo)return
  pidiendo=true
  let figuras=null
  try{
   const [ruta,mov,gente,calle]=await Promise.all([import('./cicloviaRuta.js'),import('./cicloviaFlujo.js'),import('./cicloviaGente.js'),import('./cicloviaCalle.js')])
   figuras=await gente.gente({T,scene,altura,telefono})
   if(!abierta){figuras.liberar();return}
   piezas={ruta,mov,figuras,calle:calle.calle({T,scene,altura,telefono})}
   ruta.activar(modo==='siempre'?null:ultimo?.hora??null)
   cerrar()
   alCambiar?.(true)
  }catch(e){
   console.warn('Sin ciclovía',e)
   if(!piezas)figuras?.liberar()
   // Una descarga cortada se vuelve a intentar: a los 20 s, 40 s y luego cada minuto y medio.
   espera=min(90,20*2**fallas++)
  }finally{pidiendo=false}
 }
 function cerrar(){cerrarCalzadas(piezas.ruta.enCiclovia,circuitos?.(piezas.ruta.enCiclovia)??null,piezas.calle.solidos,pasos)}
 function soltar(){
  if(!piezas)return
  piezas.figuras.liberar();piezas.calle.liberar()
  piezas=flujo=null;lineas=[];firma='';pasos.length=0;px=Infinity
  cerrarCalzadas(null)
  alCambiar?.(false)
 }
 function revisar(){
  ultimo=estado(new Date(),modo==='no'?'apagada':modo,[6.5,14])
  // Cada tramo trae su horario: la Calle 26 abre media hora antes que las demás.
  if(piezas?.ruta.activar(modo==='siempre'?null:ultimo.hora))cerrar()
  if(flujo)flujo.hora=horaDeGente()
  if(ultimo.abierta===abierta)return
  abierta=ultimo.abierta
  if(!abierta)soltar()
 }
 return {
  get abierta(){return !!piezas},
  get estado(){return ultimo},
  // Nada por armar: la pantalla de carga espera a esto, con su propio límite de tiempo.
  get listo(){return !abierta||!pidiendo&&(!piezas||piezas.calle.listo)},
  get actores(){return flujo?.actores},
  modo(m){modo=m;revisar();espera=0},
  // Pide las piezas desde ya, sin esperar el primer cuadro.
  preparar(){revisar();espera=REVISAR;if(abierta)traer()},
  // Calzada cerrada: el que ya estaba adentro con motor cuando abrió puede salir, y mientras tanto no hay nadie cerca de él.
  // Un error aquí no puede parar la ciudad: se apaga la ciclovía y el juego sigue.
  actualizar(dt,p,volando=false){try{avanzar(dt,p,volando)}catch(e){console.warn('Se apagó la ciclovía',e);soltar();espera=Infinity}},
  // Un tiro, de quien sea: por un rato no hay niños cerca y los demás se orillan.
  susto(x,z){const s=sustos.find(s=>s.hasta<=reloj||hypot(s.x-x,s.z-z)<30)??(sustos.length<12?(sustos.push({x,z,hasta:0}),sustos.at(-1)):sustos[0]);s.x=x;s.z=z;s.hasta=reloj+SUSTO},
  cerrar:soltar
 }
 // Fuera de su horario, abierta a mano, lleva la gente de media mañana.
 function horaDeGente(){const h=horaBogota();return modo!=='siempre'||h>7&&h<14?h:10.5}
 // Dónde no puede haber niños: motores, armas y tiros.
 function mirarPeligros(p){
  peligros.length=0
  if(motor(p)||armado?.())peligros.push(p)
  motores?.(peligros)
  for(const s of sustos)if(s.hasta>reloj)peligros.push(s)
 }
 // Cruces donde los carros le ceden el paso a la gente, cerca del jugador.
 function mirarPasos(p){
  if(hypot(p.x-px,p.z-pz)>15){
   px=p.x;pz=p.z;pasos.length=0
   for(const l of lineas){
    if(!grupos.has(l))grupos.set(l,piezas.mov.regulados(l).map(g=>{
     const e=piezas.ruta.punto(l,(g.desde+g.hasta)/2,{})
     return {c:g.c,x:e.x,z:e.z,u:Math.sin(e.a),v:-Math.cos(e.a),medio:e.ancho,semi:(g.hasta-g.desde)/2+1.5,pare:false}
    }))
    for(const g of grupos.get(l))if(hypot(g.x-px,g.z-pz)<ALCANCE)pasos.push(g)
   }
  }
  const {paso}=piezas.mov,t=flujo.reloj
  for(const g of pasos)g.pare=paso(g.c,t)||paso(g.c,t+ANTES)||paso(g.c,t-DESPUES)
 }
 // Lo que la gente esquiva: vallas, puestos y cualquier carro que haya quedado parado en un cruce.
 function mirarObstaculos(p){
  obstaculos.length=0
  for(const s of piezas.calle.solidos)obstaculos.push(s)
  let n=0
  for(const g of pasos)if(g.pare)for(const q of p.movilidad?.trafico??[]){
   const dx=q.x-g.x,dz=q.z-g.z
   if(n===varados.length||Math.abs(dx*g.u+dz*g.v)>g.semi+3||Math.abs(dx*g.v-dz*g.u)>g.medio+3||(q.marcha??0)>1.5||q.obj?.visible===false||Math.abs(q.nivel||0)>.9)continue
   const s=varados[n++],l=(q.contorno?.largo??2.3)-.9,u=Math.sin(q.a)*l,v=-Math.cos(q.a)*l
   s.x=q.x-u;s.z=q.z-v;s.X=q.x+u;s.Z=q.z+v;obstaculos.push(s)
  }
 }
 function avanzar(dt,p,volando){
  reloj+=dt
  if((espera-=dt)<=0){espera=REVISAR;revisar();if(abierta&&!piezas)traer()}
  if(!piezas)return
  const {ruta,mov,figuras,calle}=piezas,cerca=ruta.cerca(p.x,p.z,ALCANCE),f=cerca.map?.(l=>l.id).join()??''
  if(f!==firma){
   firma=f;lineas=cerca
   if(!flujo){
    flujo=mov.flujo({lineas,semilla:7,cupo:telefono?30:140,altura,hora:horaDeGente()});calle.paso=c=>flujo.paso(c);flujo.poner(obstaculos)
    cierre.conos=calle.conos;cierre.gente=flujo.actores
   }
   else flujo.cambiar(lineas,p)
   calle.mostrar(lineas,p)
  }
  if(!lineas.length||volando){pasos.length=0;px=Infinity;figuras.pintar([],0,camera,dt);return}
  const despejar=motor(p)&&ruta.enCiclovia(p.x,p.z)
  mirarPeligros(p);mirarObstaculos(p)
  flujo.avanzar(dt,p,despejar,peligros)
  mirarPasos(p)
  figuras.pintar(flujo.actores,flujo.n,camera,dt)
  calle.prisa=!!cargando?.()
  calle.actualizar(dt,p)
 }
}
