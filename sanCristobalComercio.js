// Calles comerciales de San Cristóbal: La Victoria, Santa Inés, Primero de Mayo, 20 de Julio, Décima, La Gloria, Altamira y Molinos. Es un
// complemento de las recetas de casasBarrios.js: casasPopulares.js arma las casas y aquí se decide qué cambia en las que dan a estas
// calles. Los letreros son trazos sobre un tablero, con nombres de oficio y no de negocios de verdad. Ejes: sanCristobalCalles.js.
import {porNegocio} from './casasBase.js'
import {primerPiso,sinBajo,vitrinaDe,anotarCalles,azar,avisosPropios} from './narinoVitrinas.js'
import {ejes} from './sanCristobalCalles.js'
const {min,max,floor,hypot}=Math
// alto: acabado y color de los pisos de arriba; tableros: fondo y letra del aviso; anden: piso de la acera; valla: parte de las casas
// que tapan el segundo piso con un aviso grande.
const N='#ece9e0',calles={
 // La Victoria: ladrillo y pañete claro, ropa y calzado en la puerta, avisos azules, morados y verdes, andén de concreto.
 cr4:{alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['panete','#cfc6ae'],['graniplast','#bdb9ae'],['la_liston','#ffffff'],['panete','#d9d6cc']],tableros:[['#3f86b8',N],['#5a3f7c','#e8c95a'],['#2f6b45','#e4d9a0'],['#e4e2da','#9c3a34'],['#26282b','#d8b24a'],['#a8352f',N]],anden:'cemento',valla:.12,rubros:'moda drogueria moda celulares panaderia miscelanea comida moda peluqueria papeleria'},
 // Carrera 4 Este más al norte: tienda de barrio, andén de damero rojo y crema.
 cr4n:{alto:[['tolete','#ffffff'],['bloque','#ffffff'],['panete','#c9bfa6'],['la_liston','#ffffff'],['graniplast','#b9b4a6']],tableros:[['#e4e2da','#27508c'],['#d8b24a','#2b2b2b'],['#46714f',N],['#a8352f',N]],anden:'damero',valla:.05,rubros:'tienda panaderia carnes peluqueria drogueria ferreteria comida papeleria'},
 // Avenida Primero de Mayo: locales bajos de teja, tableros verdes, rojos y azules.
 mayo:{alto:[['panete','#dcd8ca'],['panete','#c9c3b2'],['tolete','#ffffff'],['graniplast','#b7b8b2'],['panete','#8c9cc0']],tableros:[['#3f7a4a',N],['#a8352f',N],['#3a55a0',N],['#5a3f8c','#a9cf4a'],['#e4e2da','#3a3f45']],anden:'anden',valla:.06,rubros:'comida panaderia drogueria celulares peluqueria miscelanea ferreteria comida'},
 // Carrera 6 y entradas a la plaza de mercado del 20 de Julio: bodegas, verdura y artículos religiosos.
 cr6:{alto:[['tolete','#ffffff'],['panete','#e2ded2'],['tableta','#fff1e4'],['panete','#d9a24a'],['graniplast','#a9aca8']],tableros:[['#a8352f',N],['#d98a2c','#2b2b2b'],['#3f7a4a',N],['#e4e2da','#a8352f'],['#27508c',N]],anden:'cemento',valla:.12,rubros:'fruver carnes miscelanea tienda comida moda panaderia miscelanea'},
 // Calle 27 Sur, camino del santuario.
 cl27:{alto:[['tolete','#ffffff'],['panete','#d4c69c'],['panete','#b9c2b4'],['graniplast','#b3aea2'],['tableta','#ffffff']],tableros:[['#e4e2da','#27508c'],['#27508c',N],['#8a3f35',N],['#d8b24a','#2b2b2b']],anden:'anden',valla:.05,rubros:'comida miscelanea panaderia papeleria tienda drogueria peluqueria ferreteria'},
 // Avenida Carrera 10: repuestos, ferretería y almuerzos.
 cr10:{alto:[['panete','#c4bfb2'],['graniplast','#9fa3a2'],['tolete','#ffffff'],['panete','#b9a27a'],['tableta','#ffffff']],tableros:[['#24262a','#d8b24a'],['#27508c',N],['#a8352f',N],['#e4e2da','#24262a'],['#d8b24a','#24262a']],anden:'anden',valla:.1,rubros:'ferreteria comida ferreteria panaderia drogueria miscelanea ferreteria tienda'},
 // La Gloria.
 cr9:{alto:[['tolete','#ffffff'],['la_liston','#ffffff'],['panete','#d2c39c'],['panete','#9fb3ac'],['bloque','#ffffff']],tableros:[['#a8352f',N],['#e4e2da','#27508c'],['#46714f',N],['#d8b24a','#2b2b2b']],anden:'cemento',valla:.05,rubros:'tienda panaderia carnes drogueria comida peluqueria ferreteria moda'},
 // Altamira: azul rey, ocre y rojo sobre ladrillo a la vista.
 cl42:{alto:[['panete','#3f5fa6'],['panete','#c99a45'],['panete','#b04a4a'],['tolete','#ffffff'],['bloque','#ffffff'],['panete','#7aa05a']],tableros:[['#e4e2da','#27508c'],['#d8b24a','#2b2b2b'],['#a8352f',N]],anden:'cemento',valla:.03,rubros:'tienda panaderia comida carnes peluqueria ferreteria papeleria'},
 // Molinos y Marruecos.
 cl48:{alto:[['tolete','#ffffff'],['panete','#d6cdb4'],['tableta','#ffffff'],['graniplast','#b9b4a6'],['panete','#8fa8b4']],tableros:[['#27508c',N],['#a8352f',N],['#e4e2da','#46714f'],['#d8b24a','#2b2b2b']],anden:'anden',valla:.08,rubros:'moda drogueria panaderia celulares comida miscelanea fruver peluqueria carnes'}}
const oficios={
 tienda:['t0','SUPERMERCADO','AUTOSERVICIO','VÍVERES','CIGARRERÍA'],panaderia:['t2','PANADERÍA','PASTELERÍA','PAN CALIENTE','TRIGO Y PAN'],peluqueria:['t4','PELUQUERÍA','BARBERÍA','UÑAS Y CEJAS'],ferreteria:['ca_ferreteria','FERRETERÍA','PINTURAS','REPUESTOS','ELÉCTRICOS'],
 papeleria:['t5','PAPELERÍA','FOTOCOPIAS','PIÑATERÍA','REGALOS'],comida:['t9','ASADERO','RESTAURANTE','ALMUERZOS','COMIDAS RÁPIDAS'],miscelanea:['t8','VARIEDADES','PAÑALERA','COLCHONES','TODO HOGAR'],carnes:['ca_carnes','CARNES','CARNES FINAS','PESCADERÍA'],
 drogueria:['t3','DROGUERÍA','DROGAS'],fruver:['t7','FRUVER','FRUTAS Y VERDURAS'],moda:['t1','CALZADO','JEANS','MODA','ROPA','UNIFORMES'],celulares:['t6','CELULARES','TECNOLOGÍA','ÓPTICA','ACCESORIOS']
}
export const ejesComercio=ejes,callesComercio=calles
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map()
// Cada tramo del mapa arranca en su propio millar: así dos tramos de la misma calle no se cruzan al contar metros.
for(const k in ejes)for(const [g,p] of ejes[k].entries())for(let i=1,largo=g*1000;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-14)/M);a<=floor((max(t[1],t[3])+14)/M);a++)for(let b=floor((min(t[2],t[4])-14)/M);b<=floor((max(t[2],t[4])+14)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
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
const variantes=new Map()
function variante(B,oficio){
 let v=variantes.get(B);if(!v)variantes.set(B,v=new Map());if(!v.has(oficio))v.set(oficio,{...B,locales:[[vitrinaDe(oficios[oficio][0],1),1]],suyos:avisosPropios(oficio),avisos:porNegocio[oficio]??B.avisos})
 return v.get(oficio)
}
export function vestirComercio(q,{r,predio}){
 const ring=predio[3];let sitio=null
 for(let i=0;i<ring.length&&!sitio;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];sitio=sitioEn((x+X)/2,(z+Z)/2,9.5)}
 if(!sitio)return
 const [calle,metros,lado]=sitio
 const C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 // El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo ni repiten tablero.
 q.calle_cristobal=calle;q.puesto_cristobal=[metros,lado];q.turno_cristobal=floor(metros/5.6)+lado*3;q.oficio_cristobal=l[(q.turno_cristobal*3+lado*2+floor(q.turno_cristobal/l.length))%l.length];q.B=variante(q.B,q.oficio_cristobal)
 // Uno de cada seis sigue siendo casa: puerta, garaje y ventana.
 q.comercio=azar(id,5)<.84?1:q.comercio;if(!q.comercio)return
 if(q.diseno){q.diseno.toldo=.9;q.diseno.gas=max(.65,q.diseno.gas)} // sin el toldo ni el aviso de lado de la receta: los pone primerPiso
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 if(r()<.72){const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m;if(r()<.5)q.bajo=m==='tolete'||m==='tableta'||m==='laja'||m==='mosaico'?['panete',q.abajo]:[m,c]}
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z,10.5);return c?calles[c].anden:undefined}

// ¿Este lado lleva local? El principal, si da a su calle.
const conLocal=({q,L,principal,x,z,u,v})=>!!(q.calle_cristobal&&q.comercio&&principal&&L>=2.4&&calleEn(x+u*L/2,z+v*L/2,10.5)===q.calle_cristobal)
const locales={};for(const k in oficios)locales[k]=[oficios[k][0],k,null,...oficios[k].slice(1)]
/** Primer piso de la casa: puerta, vitrinas y tableros, y el aviso grande de arriba. */
export function frenteComercio(c){
 if(!conLocal(c))return
 const {q}=c,C=calles[q.calle_cristobal],l=C.rubros.split(' '),t=q.turno_cristobal
 primerPiso(c,{C,turno:t,cual:i=>locales[i?l[((t+i)*3+floor(t/l.length))%l.length]:q.oficio_cristobal],trazar:palabra})
}
/** Receta de barrio con lo suyo en las calles comerciales: primero viste la casa y luego le pone el local. */
export const conComercio=B=>({...B,vestir(q,a){B.vestir?.(q,a);vestirComercio(q,a)},frente(c){const hecho=B.frente?.call(B,conLocal(c)&&c.q.tipo!=='bloque'&&c.q.tipo!=='bodega'?sinBajo(c):c);frenteComercio(c);return hecho},andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
