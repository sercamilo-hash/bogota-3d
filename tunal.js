// TransMiCable, del Portal Tunal al Mirador. El parque está en parqueTunal.js. Ejes OSM proyectados en metros del mapa.
import {estaciones} from './cableBolivar.js'
import {estacion,escalinata,linea as cable,celdasLinea,murosEstacion,murosPilonas,murosEscalinata,enPlanta,texto} from './cableBolivarEstaciones.js'
import {cargarPagina} from './relieve.js'
// Frente de la puerta, con su rampa.
const enAcceso=(e,x,z)=>{const [s,d]=e.L.sd(x,z),t=e.t(s);return t<0&&t>-3-e.acceso&&Math.abs(d-e.puerta)<e.vano+3}
const celda=(x,z)=>Math.round(x/256)+'_'+Math.round((z+115)/256)
const {atan2,cos,sin, hypot,ceil,max,min}=Math
const gris='#a4a6a3', acero='#585e62', oscuro='#353b40', vidrio='#40535b'
const rojo='#b82e30', ladrillo='#a8553d', arena='#ac9782', claro='#d1ccc4'
const bordes=[['#43648d',.23],['#ddb631',.4],['#608065',.57],['#645487',.74]]

export {linea} from './cableBolivarDatos.js'
const reemplazos={
 '-13_66':new Set([2213812066]),
 '-13_68':new Set([2213820005]),
 '-13_69':new Set([2213824058,2213824059,2213824060,2213824061,2213824067,2213824069,2213824370,2213824371,2213824372,2213824373,2213824068,2213824374,2213824375,2213824376,2213824377,2213824378,2213824379]),
 '-16_70':new Set([2212443993,2212444006,2212444007,2212444008,2212444009,2212444010,2212444011,2212443967,2212443987,2212443992,2212444005,2212443988,2212443989,2212443990,2212443991,2212443994,2212443995,2212443996,2212443997,2212443998,2212443999,2212444000,2212444001,2212444002,2212444003,2212444004])
}
export function sustituye(id,sector){return reemplazos[sector]?.has(id)??false}

function taller(b,altura){
 const v=([x,y,z])=>[x,y-altura(x,z),z]
 function cara(color,pts,material='solid'){
  b.face(material,pts.map(v),color,pts.flatMap(([x,y,z])=>[x*.25+z*.16,z*.25+y*.23]))
 }
 const tubo=(color,p,q,r,r2=r,lados=5)=>b.rod('solid',color,v(p),v(q),r,r2,lados)
 function marco(x,z,a){
  const c=cos(a),s=sin(a),p=(u,y,w)=>[x+c*u-s*w,y,z+s*u+c*w]
  const tramo=(color,u,h,w,v,k,t,r,r2=r,lados=5)=>tubo(color,p(u,h,w),p(v,k,t),r,r2,lados)
  const caraLocal=(col,pts,m)=>cara(col,pts.map(q=>p(...q)),m)
  function caja(col,u,y,w,l,h,d,m){
   const X=l*.5,Z=d*.5,Y=y+h
   const A=[u-X,y,w+Z],B=[u+X,y,w+Z],C=[u+X,Y,w+Z],D=[u-X,Y,w+Z]
   const E=[u-X,y,w-Z],F=[u+X,y,w-Z],G=[u+X,Y,w-Z],H=[u-X,Y,w-Z]
   for(const pts of [[A,B,C,D],[F,E,H,G],[B,F,G,C],[E,A,D,H],[D,C,G,H],[E,F,B,A]])caraLocal(col,pts,m)
  }
  return {p,tramo,cara:caraLocal,caja}
 }
 return {b,cara,tubo,marco,altura}
}
function suelo(k,col,pts,extra=.21,m='pavers'){
 const p=pts.map(([x,z])=>[x,k.altura(x,z)+extra,z])
 const [a,b,c]=p
 if((b[2]-a[2])*(c[0]-a[0])<(b[0]-a[0])*(c[2]-a[2]))p.reverse()
 k.cara(col,p,m)
}
function franja(k,p,q,w,col,h=.21,m='pavers'){
 const dx=q[0]-p[0],dz=q[1]-p[1],l=hypot(dx,dz),a=-dz/l*w*.5,b=dx/l*w*.5
 suelo(k,col,[[p[0]+a,p[1]+b],[q[0]+a,q[1]+b],[q[0]-a,q[1]-b],[p[0]-a,p[1]-b]],h,m)
}

const entre=(a,b,t)=>a+(b-a)*t
// Galería de transferencia sobre las dársenas del portal, desde la boca sur de la estación.
function* galeria(k,n){
 const y=11.2,g=k.marco(-3096.7,15101.7,1.394)
 // Empieza más allá del cercado de la estación: las cabinas pasan bajas por ahí.
 g.caja(oscuro,13.5,y+7.9,0,75,.29,17.45)
 g.caja(claro,13.5,y+3.95,0,75,.42,18.1)
 for(const s of [-1,1])g.caja(vidrio,13.5,y+4.34,s*8.53,74,3.53,.17)
 yield
 if(n)for(let u=-23.6;u<=47;u+=7.8){
  for(const s of [-1,1]){
   g.caja(gris,u,y-.3,s*6.9,.41,4.25,.46)
   g.caja(claro,u,y+4.4,s*8.65,.096,3.45,.16)
  }
  yield
 }
}
const museo=[[-4043.2,17864.4],[-4069.3,17867.8],[-4068.7,17880.7],[-4061.2,17879.7],
 [-4051.2,17878.5],[-4041.9,17872.9]]
function tapa(k,T,pts,y,c,m){
 for(const grupo of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(...p)),[])){
  const p=grupo.map(i=>pts[i]),[a,b,d]=p
  if((b[1]-a[1])*(d[0]-a[0])<(b[0]-a[0])*(d[1]-a[1]))p.reverse()
  k.cara(c,p.map(([x,z])=>[x,y(x,z),z]),m)
 }
}
function arista([x,z],[a,b]){
 const ang=atan2(b-z,a-x)
 return [x,z,ang,hypot(a-x,b-z)]
}
function* museoMirador(k,T,n){
 const y=k.altura(-4056,17874),techo=y+8.4
 tapa(k,T,museo,()=>techo,'#535659')
 for(let i=0;i<museo.length;i++){
  const [x,z,a,l]=arista(museo[i],museo[(i+1)%museo.length])
  const m=k.marco(x,z,a),f=l*.5
  m.caja(arena,f,y-4,0,l,8,.24)
  m.caja(i%2===0?oscuro:vidrio,f,y+4,0,l,4.5,.29)
  if(n){
   if(i===2||l>22){
    for(let u=.35,j=0;u<l;u+=.54,j++){
     m.caja('#485059',u,y+4.12,.19,.098,4.21,.16)
     if(j%20===19)yield
    }
   }else for(let h=y+4.2;h<techo;h+=.68)m.caja(gris,f,h,.2,l,.07,.47)
  }
  yield
 }
 const m=k.marco(-4057,17879,-.115)
 m.caja('#a98649',.5,y-.05,1.2,11.3,3.72,2.2)
 m.caja('#3e4548',.5,y+.12,2.34,9.55,3.1,.17)
 m.caja('#484f45',.5,y+2.37,2.45,9.5,.78,.16)
 for(let u=-4;u<5.5;u+=1.55){
  m.caja('#5e706d',u,y+.28,2.46,1.32,2.02,.12)
  m.caja('#a5a39a',u+.68,y+.23,2.53,.078,2.93,.16)
  m.caja('#b6b3a6',u+.28,y+1.24,2.57,.32,.06,.18)
 }
 m.caja('#81705c',.5,y+.09,2.98,11,.15,1.1)
 yield
 if(n===2)texto(m,'CIUDAD AUTOCONSTRUIDA',y+2.62,2.57,.39,10.4,-1)
 yield
 const galeria=k.marco(-4066.1,17877,.11)
 const motivos=['#446b8a','#bd7648','#725d8e','#879258','#d5a657']
 if(n)for(const [i,c] of motivos.entries()){
  const u=i*1.43-3.65
  galeria.caja(c,u,y+.52,.74,1.27,2.21,.12)
  galeria.cara('#cec0a3',[[u-.52,y+.63,.83],[u+.5,y+1.19,.83],[u+.46,y+1.75,.83],[u-.53,y+2.36,.83]])
 }
 yield
}
const frentesLucero=new Set([2215020101,2215020102,2215020103,2215020104,2215020105,2215020106,2215020107,2215020108,2215020109])
reemplazos['-10_66']=frentesLucero
function* lucero(k,T,n,d){
 const acabados=['#a96e55','#bf8f6b','#bb865c','#a5533a','#626e55','#9c775f','#c99776','#a3674a','#b27659']
 for(const [id,pisos,,huella] of d[1]){
  if(!frentesLucero.has(id))continue
  const alturas=huella.map(p=>k.altura(...p)),base=(min(...alturas)+max(...alturas))*.5
  const c=acabados[id%acabados.length],h=base+pisos*2.64
  tapa(k,T,huella,()=>h,pisos%2?'#777975':'#9b7460')
  for(let j=0;j<huella.length;j++){
   const [x,z,a,l]=arista(huella[j],huella[(j+1)%huella.length])
   if(l<.12)continue
   const m=k.marco(x,z,a),nivel=min(...alturas)-.56
   m.caja(c,l*.5,nivel,0,l,h-nivel,.13)
   m.caja(c,l*.5,h-.03,0,l,pisos>1?.69:.22,.19)
   if(n&&l>3.15){
    for(const s of [-1,1])for(let f=0;f<pisos;f++){
     m.caja('#423e38',l*.5,base+.78+f*2.63,s*.11,min(l-1.1,2.8),1.15,.08)
     m.caja('#bdb4a4',l*.5,base+.7+f*2.63,s*.16,min(l-.94,2.96),.115,.14)
     if(n===2)m.caja('#8f8c86',l*.5,base+.79+f*2.63,s*.16,.047,1.12,.07)
    }
   }
   yield
  }
  if(n&&pisos>1&&id%3===0){
   const x=huella.reduce((a,p)=>a+p[0],0)/huella.length,z=huella.reduce((a,p)=>a+p[1],0)/huella.length
   const m=k.marco(x,z,0)
   m.tramo(acero,.3,h,0,.3,h+.84,0,.46,.42,10)
   m.caja('#b8b0a2',-.91,h,0,1.1,.95,1.31)
  }
  yield
 }
}
// Choques de las estaciones, la escalinata, el museo y las columnas.
export function murosInstitucionales(id,rect){
 for(const e of estaciones)if(celda(...e.centro)===id)murosEstacion(e,rect)
 murosPilonas(id,rect)
 if(id!=='-16_70')return
 murosEscalinata(rect)
 for(let i=0;i<museo.length;i++){const [x,z,a,l]=arista(museo[i],museo[(i+1)%museo.length]);rect(x+cos(a)*l*.5,z+sin(a)*l*.5,l,.3,a,0,false)}
}
// Bajo las estaciones y la escalinata no quedan árboles, y los predios comprados para la obra ya no chocan.
export function arboladoOnce(id,d){
 if(id!=='-10_66'&&reemplazos[id])d[1]=d[1].filter(p=>!reemplazos[id].has(p[0]))
 d[3]=d[3].filter(([x,z])=>!estaciones.some(e=>enPlanta(e,x,z,2.5)||e.acceso&&enAcceso(e,x,z))&&!(x> -4067&&x< -4036&&z>17883&&z<17901))}
export async function prepararCelda(id){
 // Lo que se ve por dentro de las estaciones brilla de noche: su material tiene que existir antes de armar la cuadra.
 if(typeof document!=='undefined')await import('./render.js').then(r=>r.calDeNoche?.())
 const [i,j]=id.split('_').map(Number);await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*150,j*256-115+b*150).catch(()=>{}))))
}
export const sectoresTunal=new Set([...celdasLinea,...estaciones.map(e=>celda(...e.centro)),'-10_66','-16_70'])
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!sectoresTunal.has(t.id))return
 const k=taller(b,altura)
 for(const e of estaciones)if(celda(...e.centro)===t.id)yield* estacion(k,e,n)
 if(t.id==='-12_59')yield* galeria(k,n)
 if(t.id==='-16_70'){yield* museoMirador(k,T,n);yield* escalinata(k,n)}
 if(t.id==='-10_66')yield* lucero(k,T,n,d)
 yield* cable(k,t.id,n)
}
