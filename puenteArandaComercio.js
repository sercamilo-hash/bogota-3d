// Calles comerciales de Puente Aranda: Calle 5A en San Rafael, Carreras 56 y 60 y Calle 4D en Galán y La Trinidad, Calle 1 Sur en La
// Floresta, Calle 2B en El Jazmín, Carrera 52A en Muzú y Alquería, y Calle 14 y Diagonal 14 Bis, la de los repuestos. Envuelve las
// recetas de puenteArandaRecetas.js: casasPopulares.js arma las casas y aquí se decide qué cambia en las que dan a estas calles. El
// oficio de cada local es el que registra OpenStreetMap; donde no hay dato, rota. Lo que se ve por la puerta es siempre lo que dice el
// tablero, y el tablero dice el oficio, no un negocio de verdad. Trazo, oficios y gente: source/puenteAranda/comercio.mjs.
import {porNegocio} from './casasBase.js'
import {ejes,locales} from './puenteArandaComercioDatos.js'
import {palabra} from './puenteArandaTableros.js'
import {primerPiso,sinBajo,anotarCalles,azar,avisosPropios} from './narinoVitrinas.js'
const {min,max,floor,hypot}=Math,N='#f1efe8'
// Cada calle: acabados de los pisos altos, del primero, tableros [fondo, letra, detalle], toldos, andén, parte de avisos grandes, parte
// con toldo y oficios en orden.
const calles={
 // Calle 5A: casas de dos y tres pisos en crema, azul rey y ladrillo, sardinel blanco y andén de adoquín rojizo.
 cl5a:{alto:[['panete','#d9c39a'],['tolete','#ffffff'],['panete','#4f78b8'],['tableta','#fff1e4'],['graniplast','#c9c4b6'],['tolete','#f2e6dc'],['panete','#d8d2c0']],bajo:['laja','tableta','#4a4d52'],tableros:[['#c9402f',N,'#e8c24a'],['#e8c24a','#8a2a24','#c9402f'],['#24262a','#e0b13a','#c9402f'],['#27508c',N,'#e8c24a'],['#e4e2da','#2f7a4a','#c9402f'],['#2f7a4a',N,'#e8c24a']],toldos:['#7b7f82','#a8483e','#54739a'],anden:'baldosa',valla:.08,toldo:.3,rubros:'comida tienda drogueria panaderia peluqueria carnes miscelanea papeleria fruver celulares'},
 // Carrera 56: tres pisos con ventanal corrido, tableros negros, turquesa y fucsia; almacenes de ropa.
 cr56:{alto:[['graniplast','#c3c4c0'],['tolete','#ffffff'],['graniplast','#8f9498'],['tolete','#f2e6dc'],['panete','#d5cdb8'],['tableta','#ffffff']],bajo:['#5f6468','laja','tableta'],tableros:[['#1f2023',N,'#d86a92'],['#cf3f78',N,'#f3dc8a'],['#2b8f9c',N,'#f3dc8a'],['#e8c24a','#2b2b2b','#c9402f'],['#c9402f',N,'#e8c24a'],['#e4e2da','#24262a','#cf3f78']],toldos:['#8a2f34','#2f3336','#54739a'],anden:'cemento',valla:.13,toldo:.26,rubros:'moda drogueria comida panaderia tienda peluqueria celulares papeleria taller miscelanea'},
 // Carrera 60: la doble vía de La Trinidad, ladrillo, ocre y gris; ropa y calzado junto a la plaza de mercado.
 cr60:{alto:[['tolete','#ffffff'],['panete','#c9a45c'],['graniplast','#a9adae'],['tableta','#fff1e4'],['panete','#cdbfa0'],['tolete','#e6dcd4']],bajo:['laja','#7a3b34','tableta'],tableros:[['#c9402f',N,'#e8c24a'],['#27508c',N,'#c9402f'],['#e8c24a','#2b2b2b','#27508c'],['#2f7a4a',N,'#e8c24a'],['#24262a',N,'#e8c24a'],['#e4e2da','#c9402f','#27508c']],toldos:['#a8483e','#5d8262','#54739a'],anden:'anden',valla:.14,toldo:.3,rubros:'moda tienda comida papeleria drogueria panaderia miscelanea fruver celulares carnes'},
 // Calle 4D: fachadas rosadas, vino y crema, tableros rojos sobre negro.
 cl4d:{alto:[['panete','#b5607a'],['tolete','#ffffff'],['panete','#d6cfba'],['panete','#8e3b45'],['tableta','#fff1e4'],['graniplast','#c9c4b6'],['panete','#d3ad58']],bajo:['laja','#c9c2b0','tableta'],tableros:[['#24262a','#d9483a',N],['#c9402f',N,'#e8c24a'],['#e4e2da','#2f7a4a','#c9402f'],['#8e2f4a',N,'#e8c24a'],['#27508c',N,'#e8c24a']],toldos:['#2f5f56','#a8483e','#c99a52'],anden:'cemento',valla:.09,toldo:.3,rubros:'comida panaderia tienda peluqueria drogueria moda miscelanea papeleria carnes celulares'},
 // Calle 1 Sur: ladrillo pintado de blanco con filos verdes, rojos y amarillos, y andén de adoquín.
 cl1s:{alto:[['juntaBlanca','#ffffff'],['panete','#9c3f3a'],['panete','#d9c85c'],['tolete','#ffffff'],['graniplast','#d0ccc0'],['panete','#dcd9ce'],['tableta','#ffffff']],bajo:['#5c8a4c','laja','tableta'],tableros:[['#b8322c',N,'#e8c24a'],['#e8c24a','#b8322c','#24262a'],['#24262a',N,'#b8322c'],['#2f7a4a',N,'#e8c24a'],['#e4e2da','#27508c','#b8322c']],toldos:['#a8483e','#5d8262'],anden:'adoquin',valla:.12,toldo:.34,rubros:'moda comida tienda peluqueria carnes panaderia papeleria drogueria fruver miscelanea'},
 // Calle 2B: barrio tranquilo, casas crema y ladrillo; tiendas, almuerzos y droguerías.
 cl2b:{alto:[['tolete','#ffffff'],['panete','#d8d2c0'],['tableta','#fff1e4'],['panete','#b9c0b4'],['tolete','#f2e6dc'],['graniplast','#c9c4b6']],bajo:['laja','tableta'],tableros:[['#e8c24a','#2b2b2b','#c9402f'],['#27508c',N,'#e8c24a'],['#c9402f',N,'#e8c24a'],['#e4e2da','#2f7a4a','#27508c'],['#2f7a4a',N,'#e8c24a']],toldos:['#5d8262','#a8483e','#d8d2c4'],anden:'anden',valla:.04,toldo:.42,rubros:'tienda comida drogueria carnes peluqueria panaderia fruver ferreteria papeleria miscelanea'},
 // Carrera 52A: andén ancho de adoquín rojo, verde oscuro, azul y ladrillo; piñaterías y comidas.
 cr52a:{alto:[['tolete','#ffffff'],['panete','#5f7a5a'],['tolete','#f2e6dc'],['panete','#3f6db0'],['tableta','#ffffff'],['graniplast','#b9b4a8']],bajo:['#4d6b4a','laja','tableta'],tableros:[['#e0762c',N,'#24262a'],['#2b6f5c',N,'#e8c24a'],['#27508c',N,'#e0762c'],['#c9402f',N,'#e8c24a'],['#e8c24a','#2b2b2b','#c9402f']],toldos:['#c9826a','#54739a','#5d8262'],anden:'adoquin',valla:.1,toldo:.38,rubros:'comida miscelanea tienda drogueria panaderia papeleria celulares moda carnes ferreteria'},
 // Calle 14 y Diagonal 14 Bis: repuestos, rines, frenos y ferreterías en primeros pisos amarillos, naranjas y azules.
 cl14:{alto:[['tolete','#ffffff'],['graniplast','#b9bdbd'],['tolete','#f2e6dc'],['panete','#cfc6b0'],['quemado','#ffffff']],bajo:['#d3982f','#3a4fa0','#b8492f','laja'],tableros:[['#e8c24a','#24262a','#c9402f'],['#27408a',N,'#e8c24a'],['#c9402f',N,'#e8c24a'],['#24262a','#e8c24a',N],['#e4e2da','#27408a','#c9402f']],toldos:['#54739a','#7b7f82'],anden:'cemento',valla:.16,toldo:.12,rubros:'repuestos taller ferreteria repuestos comida taller repuestos panaderia ferreteria repuestos'}
}
// Lo que se ve al entrar a cada oficio, el negocio de casasBase.js que saca su mercancía al andén, su dibujo y lo que dice el tablero.
const oficios={
 tienda:['t0','tienda','bolsa','SUPERMERCADO','AUTOSERVICIO','VÍVERES','CIGARRERÍA','MINIMERCADO'],panaderia:['t2','panaderia','pan','PANADERÍA','PASTELERÍA','PAN CALIENTE','CAFÉ Y PAN'],peluqueria:['t4','peluqueria','poste','PELUQUERÍA','BARBERÍA','UÑAS Y CEJAS','BELLEZA'],
 ferreteria:['ca_ferreteria','ferreteria','llave','FERRETERÍA','PINTURAS','HERRAJES','ELÉCTRICOS'],papeleria:['t5','papeleria','lapiz','PAPELERÍA','FOTOCOPIAS','ÚTILES'],comida:['t9','comida','olla','RESTAURANTE','ALMUERZOS','DESAYUNOS','COMIDA CASERA'],
 miscelanea:['t8','miscelanea','globo','VARIEDADES','PIÑATERÍA','REGALOS','TODO HOGAR'],carnes:['ca_carnes','carnes','res','CARNES','CARNES FINAS','FAMA'],drogueria:['t3','drogueria','cruz','DROGUERÍA','DROGAS','FARMACIA'],
 fruver:['t7','fruver','fruta','FRUVER','FRUTAS Y VERDURAS','LA COSECHA'],moda:['t1','moda','gancho','MODA','ROPA','JEANS','UNIFORMES'],celulares:['t6','celulares','celular','CELULARES','TECNOLOGÍA','ACCESORIOS'],
 taller:['ca_taller','llantas','rueda','TALLER','MONTALLANTAS','ALINEACIÓN','BICICLETAS'],repuestos:['ca_taller','llantas','rueda','REPUESTOS','AUTOPARTES','FRENOS','RINES Y LLANTAS']
}
export const ejesComercio=ejes,callesComercio=calles,oficiosComercio=oficios
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map(),PASO=4.6
for(const k in ejes)for(const [linea,[ancho,...p]] of ejes[k].entries())for(let i=1,largo=linea*1e4;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo,ancho+7.2],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-14)/M);a<=floor((max(t[1],t[3])+14)/M);a++)for(let b=floor((min(t[2],t[4])-14)/M);b<=floor((max(t[2],t[4])+14)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Sitio en la calle: su clave, los metros recorridos (cada tramo suelto arranca en otros diez mil) y el lado.
function sitioEn(x,z,lejos=99){
 let m=lejos,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s,F]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m&&h<F){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0,h]}}
 return cual
}
anotarCalles(tramos)
export const calleEn=(x,z,lejos)=>sitioEn(x,z,lejos)?.[0]??null
// Oficios de OpenStreetMap, por cuadro de 64 m.
const censo=new Map();for(const [o,...p] of locales)for(let i=0;i<p.length;i+=2){const c=floor(p[i]/M)+'_'+floor(p[i+1]/M);(censo.get(c)??censo.set(c,[]).get(c)).push([p[i],p[i+1],o])}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
function delCenso(ring){for(const c of new Set(ring.map(([x,z])=>floor(x/M)+'_'+floor(z/M))))for(const [x,z,o] of censo.get(c)??[])if(dentro(ring,x,z))return o}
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
 // Los bloques de conjunto conservan su portería y las bodegas su portón: el comercio va en las casas de la cuadra.
 if(!sitio||q.co||q.nave||q.cinta)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' '),visto=delCenso(ring)
 // Lo que Catastro da como local o está en el mapa lo es; de lo demás, la mitad tiene negocio en el primer piso.
 if(!q.comercio&&!visto&&azar(id,5)<.45)return
 q.comercio=1;q.calle_aranda=calle;q.puesto_aranda=[metros,lado];q.turno_aranda=floor(metros/PASO)+lado*3;q.oficio_aranda=visto??oficioDe(l,q.turno_aranda,lado);q.B=variante(q.B,q.oficio_aranda)
 if(q.diseno){q.diseno.toldo=.9;q.diseno.gas=max(.65,q.diseno.gas)} // sin el toldo ni el aviso de lado de la receta: los pone primerPiso
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 q.toldo=C.toldos[floor(azar(id,7)*C.toldos.length)]
 if(r()<.76){
  const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m
  const b=r()<.6?C.bajo[floor(r()*C.bajo.length)]:null
  if(b)q.bajo=b[0]==='#'?['panete',b]:[b,'#ffffff'];else if(r()<.5)q.bajo=conPiel.includes(m)?['panete',q.abajo]:[m,c]
 }
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z);return c?calles[c].anden:undefined}
export function frenteComercio(c){
 const {q,L,principal,id}=c
 if(!q.calle_aranda||!q.comercio||L<2.4)return
 // Costado pegado a otra casa: muro liso.
 const f=c.P(L/2,0,.4);if(!principal&&c.vecino?.(f[0],f[2],id))return
 const C=calles[q.calle_aranda],l=C.rubros.split(' ')
 primerPiso(c,{C,turno:q.turno_aranda,cual:i=>oficios[i?oficioDe(l,q.turno_aranda,q.puesto_aranda[1],i):q.oficio_aranda],trazar:palabra})
}
/** La misma receta con sus calles comerciales. */
export const comercial=B=>({...B,
 vestir(q,c){B.vestir?.call(this,q,c);vestirComercio(q,c)},
 // La receta obrera trae sus propios locales y avisos: del primer piso se encarga la calle.
 frente(c){const {q}=c,suyo=q.calle_aranda&&q.comercio&&q.tipo!=='bloque'&&q.tipo!=='bodega',hecho=B.frente?.call(B,suyo?sinBajo(c):c);if(q.calle_aranda)frenteComercio(c);return hecho},
 andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
