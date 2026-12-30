// Calles con comercio alrededor del Portal de la 80: la Transversal 94 en el Quirigua, la Carrera 104 (Avenida Bolivia) y la Carrera
// 103 en Garcés Navas y Molinos de Viento, la Calle 75 en Villas del Madrigal y la Calle 76A en Primavera. Es un complemento de la
// receta «obGranada»: casasPopulares.js y casasObrero.js arman las casas y aquí se decide qué cambia en las que dan a estas calles.
// Los letreros son trazos sobre un tablero, con nombres de oficio y no de negocios de verdad. Ejes: OpenStreetMap (ODbL).
import {porNegocio} from './casasBase.js'
import {primerPiso,sinBajo,vitrinaDe,anotarCalles,azar,avisosPropios} from './narinoVitrinas.js'
const {min,max,floor,hypot}=Math
const ejes={
 tv94:[[[-6909,-83],[-6895.9,-104.6],[-6879.4,-130.3],[-6812.5,-248.4],[-6794.9,-279.9],[-6784,-299.4]]],
 cr104:[[[-7988.8,-339],[-7989.2,-323.1],[-7987.5,-263.6],[-7986.7,-222.8],[-7986.4,-141.8],[-7986,-90],[-7985,-28.9],[-7984.6,51.9],[-7984,136.8],[-7983.1,182.8],[-7982.2,219.4],[-7981.8,268]]],
 cr103:[[[-7910.6,-266.5],[-7910.8,-221.6],[-7911.1,-142.3],[-7911.4,-77.1],[-7911.6,-43.5]],[[-7861.7,2.9],[-7861.4,72.6],[-7861,145.2],[-7860.7,217.6],[-7860.3,268]]],
 cl75:[[[-7296.5,299.2],[-7346.4,297.6],[-7419.1,295.4],[-7510,292.7],[-7601.6,290],[-7622.3,289.3],[-7700,287],[-7806,283.5]]],
 cl76:[[[-6917,-31.5],[-6877.3,-20],[-6829.4,-5.4],[-6784,8.4]]]
}
// alto: acabado y color de los pisos de arriba; tableros: fondo y letra del aviso; anden: piso de la acera; valla: parte de las casas
// que tapan el segundo piso con un aviso grande.
const N='#ece9e0',calles={
 // Transversal 94: edificios de ladrillo a la vista de dos y tres pisos, tableros negros y avisos grandes en el segundo piso.
 tv94:{alto:[['ob_prensado','#ffffff'],['tolete','#f0d8cc'],['ob_prensado','#eecfc2'],['tolete','#ffffff'],['panete','#b5563f'],['graniplast','#c9c6bc']],tableros:[['#24262a',N],['#24262a','#e0c98a'],['#8c2f2c',N],['#e4e2da','#3a3f45'],['#27508c',N],['#d8b24a','#2b2b2b']],anden:'adoquin',valla:.34,rubros:'moda calzado optica celulares comida odontologia moda drogueria joyeria'},
 // Carrera 104: ladrillo con antejardín en tableta roja y gris, muebles, cortinas y droguerías.
 cr104:{alto:[['ob_prensado','#f1dcd2'],['tolete','#ffffff'],['ob_liston','#ffffff'],['panete','#c98f5a'],['panete','#d6cfba'],['tableta','#ffffff']],tableros:[['#9c3a34',N],['#e4e2da','#46714f'],['#46714f',N],['#d8b24a','#2b2b2b'],['#27508c',N]],anden:'damero',valla:.05,rubros:'muebles cortinas drogueria panaderia ferreteria comida carnes peluqueria papeleria tienda'},
 // Carrera 103: casas pintadas de terracota, mostaza y gris con zócalo blanco, y andén de losa.
 cr103:{alto:[['panete','#b5654c'],['panete','#c9a24a'],['graniplast','#a9adae'],['ob_prensado','#f3e2d8'],['panete','#dcd6c6'],['pintado','#8fa0a6']],tableros:[['#e4e2da','#9c3a34'],['#27508c',N],['#c9692f',N],['#d8b24a','#9c2f2a'],['#46714f',N]],anden:'cemento',valla:.03,rubros:'drogueria comida tienda lavaseco panaderia peluqueria electricos miscelanea papeleria'},
 // Calle 75: listón gris, cal y tableros oscuros; toldos verdes de los supermercados de fruta.
 cl75:{alto:[['ob_liston','#b9bcbe'],['panete','#dfe2e2'],['graniplast','#9ea4a7'],['panete','#8f9aa3'],['ob_prensado','#eed9ce'],['mosaico','#dcd8d2']],tableros:[['#24262a','#d9cf9a'],['#e4e2da','#27508c'],['#46714f',N],['#24262a',N],['#b8432f',N]],anden:'cemento',valla:.05,rubros:'fruver carnes panaderia veterinaria tienda peluqueria drogueria comida ferreteria'},
 // Calle 76A: talleres, aluminios y repuestos junto a la avenida.
 cl76:{alto:[['panete','#cfc8b4'],['tolete','#ffffff'],['graniplast','#b9b4a8'],['panete','#93a7b4']],tableros:[['#d8b24a','#2b2b2b'],['#27508c',N],['#9c3a34',N],['#e4e2da','#3a3f45']],anden:'cemento',valla:.1,rubros:'ferreteria panaderia comida bicicletas aluminios drogueria tienda'}
}
// Lo que se ve al entrar a cada oficio y lo que dice el tablero.
const oficios={
 tienda:['t0','AUTOSERVICIO','VÍVERES','MINIMERCADO','CIGARRERÍA'],panaderia:['t2','PANADERÍA','PAN Y VINO','TORTAS','PASTELERÍA'],peluqueria:['t4','PELUQUERÍA','BARBERÍA','ESTÉTICA'],ferreteria:['ca_ferreteria','FERRETERÍA','PINTURAS','TORNILLOS'],
 papeleria:['t5','PAPELERÍA','FOTOCOPIAS','MARQUETERÍA'],comida:['t9','ASADERO','RESTAURANTE','AREPAS','COMIDAS RÁPIDAS'],miscelanea:['t8','VARIEDADES','PIÑATERÍA','TODO HOGAR'],carnes:['ca_carnes','CARNES','CARNES FINAS','POLLO FRESCO'],
 drogueria:['t3','DROGUERÍA','DROGAS'],fruver:['t7','FRUVER','FRUTAS Y VERDURAS'],moda:['t1','ROPA','JEANS','MODA','PIJAMAS'],calzado:['gr_calzado','CALZADO','TENIS','BOTAS'],celulares:['t6','CELULARES','TECNOLOGÍA'],optica:['gr_optica','ÓPTICA'],odontologia:['c0','ODONTOLOGÍA'],joyeria:['c0','JOYERÍA','PERFUMERÍA'],
 muebles:['gr_muebles','MUEBLES','COCINAS','CLOSETS'],cortinas:['gr_cortinas','CORTINAS','CORTINAS Y RIELES'],lavaseco:['c0','LAVASECO','SASTRERÍA'],electricos:['ca_ferreteria','ELÉCTRICOS','BOMBILLOS'],veterinaria:['ca_estantes','VETERINARIA','MASCOTAS'],bicicletas:['ca_taller','BICICLETAS'],aluminios:['ca_ferreteria','ALUMINIOS','VIDRIOS']
}
// Oficios sin lámina propia toman la mercancía de uno parecido.
const parecido={calzado:'moda',optica:'celulares',odontologia:'peluqueria',joyeria:'miscelanea',muebles:'ferreteria',cortinas:'moda',lavaseco:'peluqueria',electricos:'ferreteria',veterinaria:'drogueria',bicicletas:'ferreteria',aluminios:'ferreteria'}
export const ejesComercio=ejes,callesComercio=calles
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map()
for(const k in ejes)for(const p of ejes[k])for(let i=1,largo=0;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-18)/M);a<=floor((max(t[1],t[3])+18)/M);a++)for(let b=floor((min(t[2],t[4])-18)/M);b<=floor((max(t[2],t[4])+18)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Sitio en la calle: su clave, los metros recorridos y el lado.
function sitioEn(x,z,lejos){
 let m=lejos,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0]}}
 return cual
}
anotarCalles(tramos)
export const calleEn=(x,z,lejos=11)=>sitioEn(x,z,lejos)?.[0]??null
// ---------- Letra de tablero: pocos trazos por letra ----------
const O=[[.2,0],[0,.24],[0,.76],[.2,1],[.52,1],[.72,.76],[.72,.24],[.52,0]],letras={
 A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.32],[.64,.32]]],B:[.7,[[.45,.53],[0,.53],[0,1],[.42,1],[.62,.86],[.62,.66],[.45,.53],[.7,.36],[.7,.14],[.48,0],[0,0],[0,.53]]],C:[.7,[[.7,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.7,.2]]],D:[.72,[[0,0],[0,1],[.45,1],[.72,.74],[.72,.26],[.45,0],[0,0]]],
 E:[.6,[[.6,1],[0,1],[0,0],[.6,0]],[[0,.52],[.5,.52]]],F:[.58,[[.58,1],[0,1],[0,0]],[[0,.5],[.48,.5]]],G:[.74,[[.72,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.74,.2],[.74,.46],[.42,.46]]],H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.5],[.7,.5]]],I:[0,[[0,0],[0,1]]],J:[.5,[[.5,1],[.5,.2],[.34,0],[.14,0],[0,.18]]],
 L:[.56,[[0,1],[0,0],[.56,0]]],M:[.92,[[0,0],[0,1],[.46,.3],[.92,1],[.92,0]]],N:[.72,[[0,0],[0,1],[.72,0],[.72,1]]],O:[.72,O],P:[.64,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.44],[0,.44]]],Q:[.72,O,[[.44,.26],[.76,-.06]]],R:[.68,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.46],[0,.46]],[[.36,.46],[.68,0]]],
 S:[.66,[[.64,.82],[.48,1],[.18,1],[0,.86],[0,.66],[.16,.54],[.5,.46],[.66,.34],[.66,.14],[.48,0],[.16,0],[0,.18]]],T:[.72,[[0,1],[.72,1]],[[.36,1],[.36,0]]],U:[.7,[[0,1],[0,.22],[.18,0],[.52,0],[.7,.22],[.7,1]]],V:[.78,[[0,1],[.39,0],[.78,1]]],X:[.72,[[0,0],[.72,1]],[[0,1],[.72,0]]],Y:[.74,[[0,1],[.37,.46],[.74,1]],[[.37,.46],[.37,0]]],Z:[.68,[[0,1],[.68,1],[0,0],[.68,0]]]}
const hechas=new Map()
// Un trazo recto por tramo, con las puntas un poco pasadas para que cierren las esquinas.
const cinta=(p,g,cerrada)=>(cerrada?[...p,p[0]]:p).slice(1).map((b,i)=>{const a=p[i],l=hypot(b[0]-a[0],b[1]-a[1])||1,u=(b[0]-a[0])/l*g/2,v=(b[1]-a[1])/l*g/2,e=.42;return [[a[0]-u*e-v,a[1]-v*e+u],[a[0]-u*e+v,a[1]-v*e-u],[b[0]+u*e+v,b[1]+v*e-u],[b[0]+u*e-v,b[1]+v*e+u]]})
// Trazos de una palabra centrada en x=0, de alto 1, y su ancho. g: grueso.
export function palabra(t,g=.17){
 const k=t+g;if(hechas.has(k))return hechas.get(k)
 const l=[];let u=0
 for(const c of t.normalize('NFD')){
  if(c===' '){u+=.42;continue}
  const [w,...z]=letras[c]??[0]
  if(c==='\u0301'){l.push([[u-.46,1.14],[u-.32,1.14],[u-.18,1.36],[u-.36,1.36]]);continue}
  if(c==='\u0303'){l.push([[u-.86,1.12],[u-.42,1.18],[u-.42,1.32],[u-.86,1.26]]);continue}
  if(!letras[c])continue
  for(const p of z)l.push(...cinta(p,g,p===O).map(q=>q.map(([x,y])=>[x+u,y])))
  u+=w+g+.13
 }
 const W=u-.13,o={ancho:W,trazos:l.map(q=>{const p=q.map(([x,y])=>[x-W/2+g/2,y]);return p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-b*c},0)<0?p.reverse():p})}
 hechas.set(k,o);return o
}
// ---------- Ganchos de la receta ----------
const variantes=new Map(),avisosDe=o=>porNegocio[o]??porNegocio[parecido[o]]
function variante(B,oficio){
 if(!variantes.has(oficio))variantes.set(oficio,{...B,locales:[[vitrinaDe(oficios[oficio][0],1),1]],suyos:avisosPropios(oficio),avisos:avisosDe(oficio)??B.avisos})
 return variantes.get(oficio)
}
/** La calle con comercio a la que da un predio: la más cercana al medio de alguno de sus lados. */
export function sitioDe(ring){
 let r=null
 for(let i=0;i<ring.length&&!r;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];r=sitioEn((x+X)/2,(z+Z)/2,16)}
 return r
}
export const oficioDe=(l,turno,lado)=>l[(turno*4+lado*2+floor(turno/l.length))%l.length]
// ¿Este lado lleva local? El principal, si da a su calle.
const conLocal=({q,L,principal,x,z,u,v})=>!!(q.calle_granada&&q.comercio&&principal&&L>=2.4&&calleEn(x+u*L/2,z+v*L/2,17)===q.calle_granada)
const locales={};for(const k in oficios)locales[k]=[oficios[k][0],k,null,...oficios[k].slice(1)]
/** Primer piso de la casa: puerta, vitrinas y tableros, y el aviso grande de arriba. */
export function frenteComercio(c){
 if(!conLocal(c))return
 const {q}=c,C=calles[q.calle_granada],l=C.rubros.split(' '),t=q.turno_granada
 primerPiso(c,{C,turno:t,cual:i=>locales[i?oficioDe(l,t+i,q.puesto_granada[1]):q.oficio_granada],trazar:palabra})
}
/** Envuelve una receta de casasObrero.js: en estas calles las casas llevan local, acabado y tablero propios. */
export const conComercio=base=>({...base,andenFijo:andenComercio,
 vestir(q,ctx){
  const {r,predio}=ctx,sitio=sitioDe(predio[3])
  if(!sitio)return base.vestir?.(q,ctx)
  const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
  // El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo ni repiten tablero.
  q.calle_granada=calle;q.puesto_granada=[metros,lado];q.turno_granada=floor(metros/5.6)+lado*3;q.oficio_granada=oficioDe(l,q.turno_granada,lado);q.B=variante(q.B,q.oficio_granada)
  // Una de cada seis sigue siendo casa: puerta, garaje y ventana.
  q.comercio=azar(id,5)<.84?1:q.comercio
  base.vestir?.(q,ctx)
  if(q.comercio&&q.diseno){q.diseno.toldo=.9;q.diseno.gas=max(.65,q.diseno.gas)} // sin el toldo ni el aviso de lado de la receta: los pone primerPiso
  if(!q.comercio||q.tipo==='bodega'||q.tipo==='bloque')return
  if(r()<.74){const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m;if(r()<.5)q.bajo=['panete',q.abajo??c]}
 },
 frente(c){const hecho=base.frente?.call(base,conLocal(c)&&c.q.tipo!=='bloque'&&c.q.tipo!=='bodega'?sinBajo(c):c);frenteComercio(c);return hecho}
})
export const andenComercio=(x,z)=>{const c=calleEn(x,z,12);return c?calles[c].anden:undefined}
