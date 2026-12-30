// Calles comerciales de Prado Veraniego, Canódromo, Ciudad Jardín, Las Villas y Victoria Norte: Calles 129, 131 y 145, y Carreras 45A, 46,
// 49 y 59. Envuelve las recetas de colinaRecetas.js: casasPopulares.js arma las casas y aquí se decide qué cambia en las que dan a estas
// calles; las demás quedan igual. Lo que se ve por la puerta es siempre lo que dice el tablero. Los letreros son trazos con nombres de
// oficio, no de negocios de verdad. El taller y las vitrinas son los de bosaOccidenteComercio.js. Trazo de las calles y gente:
// source/colinaConjuntos/comercio.mjs.
import {porNegocio} from './casasBase.js'
import {ejes} from './colinaComercioDatos.js'
import {primerPiso,anotarCalles,azar,avisosPropios} from './narinoVitrinas.js'
const {min,max,floor,hypot,PI}=Math,N='#f1efe8'
// Cada calle: acabados de los pisos altos, del primero, tableros [fondo, letra, detalle], toldos, andén, parte de avisos grandes, parte
// con toldo y oficios en orden.
const calles={
 // Calle 129: la avenida de Prado Veraniego, de dos calzadas. Ladrillo naranja, ventanales y avisos corridos de lado a lado.
 cl129:{alto:[['tolete','#ffffff'],['no_ladrillo','#ffffff'],['graniplast','#b9bcb8'],['panete','#d8d2bf'],['tolete','#f2e6dc'],['tableta','#fff1e4']],bajo:['laja','#4a4d52','tableta'],tableros:[['#24262a','#e0b13a','#b8432f'],['#2f6b3e',N,'#d8b24a'],['#b8432f',N,'#f3dc8a'],['#e4e2da','#27508c','#b8432f'],['#3d2f5c',N,'#d8b24a'],['#27508c',N,'#d8b24a']],toldos:['#54739a','#97584c','#d8d2c4'],anden:'anden',valla:.18,toldo:.16,rubros:'moda ferreteria comida drogueria celulares panaderia miscelanea carnes papeleria tienda peluqueria'},
 // Carrera 49: salones de onces, viveros y fruver; blanco, rojo y pañete claro.
 cr49:{alto:[['panete','#b5423f'],['panete','#e9e6dc'],['no_ladrillo','#ffffff'],['graniplast','#a9adae'],['panete','#dcd2b4'],['tolete','#ffffff']],bajo:['laja','#7a2f2c','tableta'],tableros:[['#2f8a4c',N,'#f3dc8a'],['#d8b24a','#6b2c22','#b8432f'],['#e4e2da','#b8432f','#2f6b3e'],['#c9603a',N,'#f3dc8a'],['#24262a',N,'#d8b24a']],toldos:['#a8483e','#5d8262','#c99a52'],anden:'cemento',valla:.1,toldo:.3,rubros:'comida panaderia fruver tienda drogueria peluqueria miscelanea carnes papeleria celulares'},
 // Carrera 59: fruver en la esquina, tableros rojos y amarillos y casas color menta, vinotinto y crema.
 cr59:{alto:[['panete','#8f3f45'],['tolete','#f2e6dc'],['panete','#a8cbb8'],['no_ladrillo','#ffffff'],['panete','#e2d8b6'],['graniplast','#8b9094']],bajo:['laja','#5f8f7d'],tableros:[['#b2322c',N,'#f3dc8a'],['#d8b24a','#2b2b2b','#b8432f'],['#2f7a4a',N,'#d8b24a'],['#e4e2da','#b2322c','#27408a'],['#27508c',N,'#d8b24a']],toldos:['#a8332e','#5d8262','#54739a'],anden:'cemento',valla:.08,toldo:.28,rubros:'fruver comida tienda carnes celulares panaderia drogueria taller peluqueria ferreteria moda papeleria'},
 // Calle 145: panaderías con mesas en la puerta, esquinas de vidrio azul, casas naranja, gris y verde menta.
 cl145:{alto:[['graniplast','#a9adae'],['panete','#c9704a'],['tolete','#ffffff'],['panete','#a3cdb0'],['panete','#dcc88a'],['panete','#e2e0d8']],bajo:['laja','laja','#4a4d52'],tableros:[['#24262a',N,'#d8a23a'],['#b03a4a',N,'#f3dc8a'],['#e4e2da','#2f6b3e','#b8432f'],['#27508c',N,'#d8b24a'],['#d8b24a','#2b2b2b','#b8432f']],toldos:['#6b4a3a','#54739a','#c99a52'],anden:'cemento',valla:.08,toldo:.22,rubros:'panaderia tienda comida drogueria peluqueria papeleria fruver ferreteria miscelanea carnes'},
 // Carrera 46: talleres, repuestos y edificios de apartamentos de ladrillo.
 cr46:{alto:[['no_ladrillo','#ffffff'],['tolete','#ffffff'],['panete','#d8cfb6'],['panete','#5f9a72'],['graniplast','#c9c4b6']],bajo:['#d5cdb8','tolete','#e4e2da'],tableros:[['#e4e2da','#27408a','#b8432f'],['#24262a','#e0b13a','#b8432f'],['#b8432f',N,'#f3dc8a'],['#27508c',N,'#d8b24a']],toldos:['#6b8090','#97584c'],anden:'cemento',valla:.07,toldo:.12,rubros:'taller ferreteria taller comida tienda taller panaderia celulares ferreteria papeleria'},
 // Calle 131 en Prado Veraniego y Las Villas: comercio de barrio entre casas de familia.
 cl131:{alto:[['no_ladrillo','#ffffff'],['panete','#d9cfae'],['tolete','#f2e6dc'],['panete','#b9c4a8'],['graniplast','#b7a88c'],['panete','#e4e0d4']],bajo:['tableta','laja'],tableros:[['#27508c',N,'#d8b24a'],['#e4e2da','#b8432f','#2f6b3e'],['#2f6b3e',N,'#d8b24a'],['#9c3a34',N,'#f3dc8a']],toldos:['#97584c','#6f8470','#54739a'],anden:'tablon',valla:.04,toldo:.3,rubros:'tienda panaderia peluqueria papeleria comida fruver drogueria miscelanea ferreteria carnes'},
 // Carrera 45A, el costado de la Autopista: edificios de oficinas pequeñas, vidrieras y tableros grandes.
 cr45a:{alto:[['graniplast','#a9adae'],['tolete','#ffffff'],['panete','#e2e0d8'],['no_ladrillo','#ffffff'],['graniplast','#5d6166']],bajo:['#4a4d52','laja','#e4e2da'],tableros:[['#24262a',N,'#d8b24a'],['#27508c',N,'#d8b24a'],['#e4e2da','#27508c','#b8432f'],['#b2322c',N,'#f3dc8a']],toldos:['#54739a','#5f6467'],anden:'anden',valla:.22,toldo:.08,rubros:'ferreteria taller comida celulares moda drogueria papeleria panaderia tienda'}
}
// Lo que se ve al entrar a cada oficio, el negocio de casasBase.js que saca su mercancía al andén, su dibujo y lo que dice el tablero.
const oficios={
 tienda:['t0','tienda','bolsa','SUPERMERCADO','AUTOSERVICIO','VÍVERES','CIGARRERÍA','MINIMERCADO'],panaderia:['t2','panaderia','pan','PANADERÍA','PASTELERÍA','PAN CALIENTE','CAFÉ Y PAN'],peluqueria:['t4','peluqueria','poste','PELUQUERÍA','BARBERÍA','UÑAS Y CEJAS','BELLEZA'],
 ferreteria:['ca_ferreteria','ferreteria','llave','FERRETERÍA','PINTURAS','HERRAJES','ELÉCTRICOS'],papeleria:['t5','papeleria','lapiz','PAPELERÍA','FOTOCOPIAS','ÚTILES'],comida:['t9','comida','olla','RESTAURANTE','ALMUERZOS','DESAYUNOS','COMIDA CASERA'],
 miscelanea:['t8','miscelanea','globo','VARIEDADES','PIÑATERÍA','REGALOS','TODO HOGAR'],carnes:['ca_carnes','carnes','res','CARNES','CARNES FINAS','FAMA'],drogueria:['t3','drogueria','cruz','DROGUERÍA','DROGAS','FARMACIA'],
 fruver:['t7','fruver','fruta','FRUVER','FRUTAS Y VERDURAS','LA COSECHA'],moda:['t1','moda','gancho','MODA','ROPA','JEANS','UNIFORMES'],celulares:['t6','celulares','celular','CELULARES','TECNOLOGÍA','ACCESORIOS'],taller:['ca_taller','llantas','rueda','BICICLETAS','TALLER','MONTALLANTAS','REPUESTOS']
}
export const ejesComercio=ejes,callesComercio=calles,oficiosComercio=oficios
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map(),FRENTE=10.8,PASO=4.6
for(const k in ejes)for(const [linea,p] of ejes[k].entries())for(let i=1,largo=linea*1e4;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-14)/M);a<=floor((max(t[1],t[3])+14)/M);a++)for(let b=floor((min(t[2],t[4])-14)/M);b<=floor((max(t[2],t[4])+14)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Sitio en la calle: su clave, los metros recorridos (cada tramo suelto arranca en otros diez mil) y el lado.
function sitioEn(x,z,lejos=FRENTE){
 let m=lejos,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0,h]}}
 return cual
}
// ¿Alguna cara del predio da a una de estas calles?
const daACalle=p=>p[3].some(([x,z],i)=>{const [X,Z]=p[3][(i+1)%p[3].length];return hypot(X-x,Z-z)>2&&!!sitioEn((x+X)/2,(z+Z)/2)})
anotarCalles(tramos)
export const calleEn=(x,z,lejos)=>sitioEn(x,z,lejos)?.[0]??null
// ---------- Letra de tablero: pocos trazos por letra; cada negocio la lleva más gruesa, más ancha o inclinada ----------
const O=[[.2,0],[0,.24],[0,.76],[.2,1],[.52,1],[.72,.76],[.72,.24],[.52,0]],letras={
 A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.32],[.64,.32]]],B:[.7,[[.45,.53],[0,.53],[0,1],[.42,1],[.62,.86],[.62,.66],[.45,.53],[.7,.36],[.7,.14],[.48,0],[0,0],[0,.53]]],C:[.7,[[.7,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.7,.2]]],D:[.72,[[0,0],[0,1],[.45,1],[.72,.74],[.72,.26],[.45,0],[0,0]]],
 E:[.6,[[.6,1],[0,1],[0,0],[.6,0]],[[0,.52],[.5,.52]]],F:[.58,[[.58,1],[0,1],[0,0]],[[0,.5],[.48,.5]]],G:[.74,[[.72,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.74,.2],[.74,.46],[.42,.46]]],H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.5],[.7,.5]]],I:[0,[[0,0],[0,1]]],J:[.5,[[.5,1],[.5,.2],[.34,0],[.14,0],[0,.18]]],
 L:[.56,[[0,1],[0,0],[.56,0]]],M:[.92,[[0,0],[0,1],[.46,.3],[.92,1],[.92,0]]],N:[.72,[[0,0],[0,1],[.72,0],[.72,1]]],O:[.72,O],P:[.64,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.44],[0,.44]]],Q:[.72,O,[[.44,.26],[.76,-.06]]],R:[.68,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.46],[0,.46]],[[.36,.46],[.68,0]]],
 S:[.66,[[.64,.82],[.48,1],[.18,1],[0,.86],[0,.66],[.16,.54],[.5,.46],[.66,.34],[.66,.14],[.48,0],[.16,0],[0,.18]]],T:[.72,[[0,1],[.72,1]],[[.36,1],[.36,0]]],U:[.7,[[0,1],[0,.22],[.18,0],[.52,0],[.7,.22],[.7,1]]],V:[.78,[[0,1],[.39,0],[.78,1]]],X:[.72,[[0,0],[.72,1]],[[0,1],[.72,0]]],Y:[.74,[[0,1],[.37,.46],[.74,1]],[[.37,.46],[.37,0]]],Z:[.68,[[0,1],[.68,1],[0,0],[.68,0]]]}
const hechas=new Map()
const derecho=p=>p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-b*c},0)<0?p.slice().reverse():p
// Un trazo recto por tramo, con las puntas un poco pasadas para que cierren las esquinas.
const cinta=(p,g,cerrada)=>(cerrada?[...p,p[0]]:p).slice(1).map((b,i)=>{const a=p[i],l=hypot(b[0]-a[0],b[1]-a[1])||1,u=(b[0]-a[0])/l*g/2,v=(b[1]-a[1])/l*g/2,e=.42;return [[a[0]-u*e-v,a[1]-v*e+u],[a[0]-u*e+v,a[1]-v*e-u],[b[0]+u*e+v,b[1]+v*e-u],[b[0]+u*e-v,b[1]+v*e+u]]})
// Trazos de una palabra centrada en x=0, de alto 1, y su ancho. g: grueso; cae: inclinación.
export function palabra(t,g=.17,cae=0){
 const k=t+g+'/'+cae;if(hechas.has(k))return hechas.get(k)
 const l=[];let u=0
 for(const c of t.normalize('NFD')){
  if(c===' '){u+=.42;continue}
  if(c==='\u0301'){l.push([[u-.46-g,1.16],[u-.3-g,1.16],[u-.14-g,1.38],[u-.34-g,1.38]]);continue}
  if(c==='\u0303'){l.push([[u-.86,1.14],[u-.42,1.2],[u-.42,1.34],[u-.86,1.28]]);continue}
  const [w,...z]=letras[c]??[0];if(!z.length)continue
  for(const p of z)l.push(...cinta(p,g,p===O).map(q=>q.map(([x,y])=>[x+u,y])))
  u+=w+g+.13
 }
 const W=u-.13,o={ancho:W,trazos:l.map(q=>derecho(q.map(([x,y])=>[x-W/2+g/2+(y-.5)*cae,y])))}
 hechas.set(k,o);return o
}
// ---------- Ganchos de la receta ----------
const variantes=new Map(),conPiel=['tolete','tableta','laja','quemado','juntaBlanca']
// La receta del negocio: sus vitrinas y sus avisos, para lo que todavía arma casasPopulares.js.
function variante(B,oficio){
 let m=variantes.get(B);if(!m)variantes.set(B,m=new Map())
 if(!m.has(oficio))m.set(oficio,{...B,locales:[[oficios[oficio][0],5],['c0',1]],suyos:avisosPropios(oficios[oficio][1]),avisos:porNegocio[oficios[oficio][1]]??B.avisos})
 return m.get(oficio)
}
// El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo ni repiten tablero.
const oficioDe=(l,turno,lado,i=0)=>l[((turno+i)*3+lado*2+floor(turno/l.length))%l.length]
export function vestirComercio(q,{r,predio}){
 const ring=predio[3];let sitio=null
 for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];if(hypot(X-x,Z-z)>2)sitio=sitioEn((x+X)/2,(z+Z)/2,sitio?.[3])??sitio}
 // Los bloques de conjunto conservan su portería y su reja: el comercio va en las casas de la cuadra.
 if(!sitio||q.co)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 // Lo que Catastro da como local lo es; de lo demás, la mitad tiene negocio en el primer piso.
 if(!q.comercio&&azar(id,5)<.45)return
 q.comercio=1;q.calle_colina=calle;q.puesto_colina=[metros,lado];q.turno_colina=floor(metros/PASO)+lado*3;q.oficio_colina=oficioDe(l,q.turno_colina,lado);q.B=variante(q.B,q.oficio_colina)
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 q.toldo=C.toldos[floor(azar(id,7)*C.toldos.length)]
 if(r()<.76){
  let [m,c]=C.alto[floor(r()*C.alto.length)];if(m==='no_ladrillo'&&![q.B.familia].flat().includes('-norte'))m='tolete' // esa piel sólo se carga en los barrios del norte
  q.alto=[m,c];if(q.tipo==='obra')q.tipo=m
  const b=r()<.6?C.bajo[floor(r()*C.bajo.length)]:null
  if(b)q.bajo=b[0]==='#'?['panete',b]:[b,'#ffffff'];else if(r()<.5)q.bajo=conPiel.includes(m)?['panete',q.abajo]:[m,c]
 }
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z);return c?calles[c].anden:undefined}
export function frenteComercio(c){
 const {q,L,principal,id}=c
 if(!q.calle_colina||!q.comercio||L<2.4)return
 // Costado pegado a otra casa: muro liso.
 const f=c.P(L/2,0,.4);if(!principal&&c.vecino?.(f[0],f[2],id))return
 const C=calles[q.calle_colina],l=C.rubros.split(' ')
 primerPiso(c,{C,turno:q.turno_colina,cual:i=>oficios[i?oficioDe(l,q.turno_colina,q.puesto_colina[1],i):q.oficio_colina],trazar:palabra})
}
/** La misma receta con sus calles comerciales. `casa`: la receta que arma las casas de esas calles cuando la del barrio dibuja el
 *  frente entero y no deja sitio para locales. */
export const comercial=(B,casa=B)=>({...B,
 vestir(q,c){
  if(casa!==B&&daACalle(c.predio)){Object.assign(q,{B:casa});casa.vestir?.call(casa,q,c)}else B.vestir?.call(this,q,c)
  vestirComercio(q,c)
 },
 frente(c){const hecho=(c.q.calle_colina?casa:B).frente?.call(c.q.calle_colina?casa:B,c);if(c.q.calle_colina)frenteComercio(c);return hecho},
 casa(c){return (c.q.calle_colina?casa:B).casa?.call(c.q.calle_colina?casa:B,c)},
 andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
