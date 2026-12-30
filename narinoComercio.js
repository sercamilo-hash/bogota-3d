// Calles comerciales de Antonio Nariño y sus vecinos: el calzado y el cuero del Restrepo (Carreras 24B a 24H y Calles 16 a 19 Sur), las
// cuadras de la plaza de mercado, los bares de la Carrera 17, las motos de la Primero de Mayo, las telas del Policarpa, los muebles de la
// Calle 26 Sur, las autopartes de la Calle 1 y el comercio de Santa Isabel y de la Calle 27 Sur. Envuelve las recetas de cada barrio: casasPopulares.js arma las casas y aquí se decide qué
// cambia en las que dan a estas calles. El oficio de cada local es el que registra OpenStreetMap; donde no hay dato, rota. Lo que se ve por
// la puerta es siempre lo que dice el tablero, y el tablero dice el oficio, no un negocio de verdad. Trazo, oficios y gente:
// source/narino/comercio.mjs. Vitrinas y tableros: narinoVitrinas.js.
import {porNegocio} from './casasBase.js'
import {recetas as obrero} from './casasObrero.js'
import {recetas as antiguas} from './casasAntiguas.js'
import {recetas as media} from './casasMedia.js'
import {ejes,locales} from './narinoComercioDatos.js'
import {primerPiso,sinBajo,vitrinaDe,azar,anotarCalles,avisosPropios} from './narinoVitrinas.js'
const {min,max,floor,hypot}=Math,N='#f1efe8'
// Cada calle: acabados de los pisos altos, del primero, tableros [fondo, letra, detalle], toldos, andén, parte de avisos grandes, parte
// con toldo y oficios en orden.
const calles={
 // Carreras 24B a 24H: tres pisos de tolete con placas crema, y entre ellos crema con verde limón, azul petróleo y naranja.
 cr24:{alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['panete','#d9d5c4'],['tableta','#fff1e4'],['panete','#3f7f86'],['panete','#c9713c'],['graniplast','#c3c4c0'],['tolete','#e6dcd4']],bajo:['#8fae3c','#5f6468','laja','tableta','#b9432f'],tableros:[['#24262a',N,'#e8c24a'],['#c9402f',N,'#e8c24a'],['#e4e2da','#8a4a2a','#c9402f'],['#2f6f9c',N,'#e8c24a'],['#a9c23f','#24262a','#c9402f'],['#6a4227',N,'#d9a46a'],['#8a2f63',N,'#f3dc8a']],toldos:['#7b3a34','#2f3336','#54739a'],anden:'cemento',valla:.16,toldo:.16,rubros:'calzado insumos calzado telas cueros calzado comida calzado merceria cueros calzado'},
 // Calles 18 y 19 Sur: gris azulado, blanco con zócalo rojo; cuero y máquinas al lado de los almacenes.
 cl18:{alto:[['graniplast','#8f9aa0'],['tolete','#ffffff'],['panete','#e2dfd6'],['tolete','#f2e6dc'],['panete','#b8553f'],['panete','#d3c9ae']],bajo:['#b9432f','#5f6468','laja','tableta'],tableros:[['#a9c23f','#24262a','#c9402f'],['#6a4227',N,'#d9a46a'],['#e4e2da','#b9432f','#24262a'],['#24262a',N,'#a9c23f'],['#27508c',N,'#e8c24a']],toldos:['#7b3a34','#54739a','#5d8262'],anden:'cemento',valla:.12,toldo:.2,rubros:'calzado cueros telas comida insumos calzado drogueria merceria calzado tienda'},
 // Calles 16 y 17 Sur: ladrillo con vigas amarillas, sintéticos en rollo y restaurantes.
 cl17:{alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['tableta','#fff1e4'],['panete','#dcd6c6'],['graniplast','#b9b4a8'],['panete','#5b7f9c']],bajo:['#5f6468','laja','tableta','#dcd6c6'],tableros:[['#24262a','#e8b93a',N],['#c9402f',N,'#e8c24a'],['#27508c',N,'#e8c24a'],['#8a2f63',N,'#e4e2da'],['#e8c24a','#24262a','#c9402f'],['#2f7a4a',N,'#e8c24a']],toldos:['#2f3336','#a8483e','#54739a'],anden:'ob_adoquin',valla:.15,toldo:.24,rubros:'comida telas calzado drogueria panaderia insumos peluqueria calzado celulares cueros'},
 // Alrededor de la plaza de mercado: víveres, carnes y lo de la casa.
 plaza:{alto:[['tolete','#ffffff'],['panete','#d8cfb4'],['tableta','#fff1e4'],['panete','#b5533f'],['tolete','#f2e6dc'],['graniplast','#c9c4b6']],bajo:['laja','tableta','#8a4a3c'],tableros:[['#e8c24a','#8a2a24','#c9402f'],['#c9402f',N,'#e8c24a'],['#2f7a4a',N,'#e8c24a'],['#27508c',N,'#c9402f'],['#e4e2da','#2f7a4a','#c9402f']],toldos:['#5d8262','#a8483e','#c99a52'],anden:'anden',valla:.1,toldo:.38,rubros:'fruver carnes tienda miscelanea comida panaderia drogueria carnes moda ferreteria'},
 // Carrera 17 con Calle 18 Sur: los bares. Piedra, ladrillo oscuro y frentes negros.
 bares:{alto:[['tolete','#d8c4b8'],['panete','#7a3336'],['graniplast','#5f6468'],['tolete','#ffffff'],['laja','#ffffff'],['panete','#c7bda4']],bajo:['#24262a','laja','#3a2a2c','#4a4d52'],tableros:[['#1c1d20','#e8b93a','#c9402f'],['#1c1d20','#e0567a',N],['#7a1f2a',N,'#e8c24a'],['#1c1d20','#6fc7d8',N],['#2a2140','#e8c24a','#e0567a'],['#2f5a3a','#f3e3b0','#c9402f']],toldos:['#24262a','#7a2f34'],anden:'cemento',valla:.2,toldo:.1,rubros:'bar comida bar tienda bar peluqueria comida'},
 // Avenida Primero de Mayo: concesionarios y talleres de moto en frentes blancos, naranja y vidrio.
 mayo:{alto:[['panete','#e6e4dd'],['graniplast','#a8abaa'],['panete','#cf6a34'],['tolete','#ffffff'],['panete','#d8d2c0'],['graniplast','#6f7376']],bajo:['#e2e0d8','#3a3d42','#c95f2c'],tableros:[['#24262a',N,'#e0762c'],['#e0762c',N,'#24262a'],['#27408a',N,'#e8c24a'],['#c9402f',N,N],['#e4e2da','#27408a','#c9402f'],['#24262a','#e8c24a','#c9402f']],toldos:['#54739a','#7b7f82','#c95f2c'],anden:'anden',valla:.26,toldo:.1,rubros:'motos cascos repuestos motos ferreteria motos comida repuestos muebles motos'},
 // La misma avenida al subir a la Caracas: ópticas, droguerías y ropa.
 ropa:{alto:[['tolete','#ffffff'],['panete','#dcd6c6'],['graniplast','#c3c4c0'],['tableta','#fff1e4'],['panete','#6f94a8'],['tolete','#f2e6dc']],bajo:['laja','tableta','#5f6468'],tableros:[['#27508c',N,'#e8c24a'],['#e4e2da','#27508c','#c9402f'],['#c9402f',N,'#e8c24a'],['#24262a',N,'#e8c24a'],['#2b8f9c',N,'#f3dc8a'],['#cf3f78',N,'#f3dc8a']],toldos:['#54739a','#a8483e'],anden:'anden',valla:.14,toldo:.2,rubros:'optica moda drogueria celulares comida optica panaderia papeleria moda miscelanea'},
 // Policarpa: azul turquesa, blanco, cemento y ladrillo; telas en rollo hasta la puerta.
 poli:{alto:[['tolete','#ffffff'],['panete','#3f9cc4'],['graniplast','#d5d6d3'],['tolete','#f2e6dc'],['panete','#e4e1d8'],['cemento','#ffffff'],['tableta','#fff1e4'],['panete','#c98a4a']],bajo:['#3f9cc4','#dcdad2','tableta','laja'],tableros:[['#4a3a78',N,'#e8c24a'],['#c9402f',N,'#e8c24a'],['#e4e2da','#c9402f','#27508c'],['#27508c',N,'#e8c24a'],['#cf3f78',N,'#f3dc8a'],['#e8c24a','#24262a','#cf3f78'],['#2b8f9c',N,'#f3dc8a']],toldos:['#b9433a','#54739a','#2f3336'],anden:'tablon',valla:.14,toldo:.2,rubros:'telas cortinas telas merceria telas moda telas cortinas comida lanas'},
 // Calle 26 Sur, los muebles: tres pisos claros con vitrina ancha.
 muebles:{alto:[['panete','#e6e2d8'],['graniplast','#c9ccca'],['tolete','#ffffff'],['panete','#cdb98a'],['tableta','#fff1e4']],bajo:['#e2ded2','laja','tableta'],tableros:[['#6a4227',N,'#d9a46a'],['#e4e2da','#6a4227','#c9402f'],['#24262a','#e8c98a',N],['#c9402f',N,'#e8c24a'],['#2f5a4a',N,'#e8c24a']],toldos:['#8a6a48','#7b3a34'],anden:'anden',valla:.2,toldo:.14,rubros:'muebles colchones muebles muebles comida muebles colchones'},
 // Calle 1: autopartes, vidrios y baterías.
 autos:{alto:[['tolete','#ffffff'],['graniplast','#b9bdbd'],['panete','#cfc6b0'],['tolete','#f2e6dc'],['panete','#7d93a8']],bajo:['#3a4fa0','#d3982f','laja','#5f6468'],tableros:[['#e8c24a','#24262a','#c9402f'],['#27408a',N,'#e8c24a'],['#c9402f',N,'#e8c24a'],['#24262a','#e8c24a',N],['#e4e2da','#27408a','#c9402f']],toldos:['#54739a','#7b7f82'],anden:'cemento',valla:.16,toldo:.12,rubros:'repuestos taller repuestos ferreteria repuestos comida repuestos tienda'},
 // Santa Isabel, por la Carrera 27 y la Calle 3: barrio de casa grande, consultorios, belleza y comidas.
 isabel:{alto:[['tolete','#ffffff'],['panete','#dcd6c6'],['tableta','#fff1e4'],['panete','#c4b58e'],['graniplast','#c3c4c0'],['tolete','#f2e6dc']],bajo:['laja','tableta','#dcd6c6'],tableros:[['#27508c',N,'#e8c24a'],['#c9402f',N,'#e8c24a'],['#e4e2da','#2f7a4a','#c9402f'],['#2f7a4a',N,'#e8c24a'],['#24262a',N,'#e8c24a'],['#cf3f78',N,'#f3dc8a']],toldos:['#5d8262','#a8483e','#54739a'],anden:'anden',valla:.06,toldo:.32,rubros:'peluqueria comida tienda drogueria panaderia optica papeleria carnes comida miscelanea'},
 // Calle 27 Sur, junto al Olaya: ópticas, panaderías y ropa deportiva.
 cl27:{alto:[['tolete','#ffffff'],['panete','#d8cfb4'],['panete','#5f8aa4'],['tableta','#fff1e4'],['panete','#b5533f'],['tolete','#f2e6dc']],bajo:['laja','tableta','#5f6468'],tableros:[['#e8c24a','#24262a','#c9402f'],['#27508c',N,'#e8c24a'],['#c9402f',N,'#e8c24a'],['#2f7a4a',N,'#e8c24a'],['#e4e2da','#27508c','#c9402f']],toldos:['#54739a','#a8483e','#5d8262'],anden:'anden',valla:.08,toldo:.28,rubros:'panaderia moda optica tienda comida drogueria peluqueria ferreteria celulares comida'}
}
// Lo que se ve al entrar a cada oficio (las piezas gr_ son de la lámina de gremios y tienen dos versiones), el negocio de casasBase.js que
// saca su mercancía al andén, su dibujo y lo que dice el tablero.
const oficios={
 calzado:['gr_calzado',null,'zapato','CALZADO','ZAPATOS','BOTAS','TENIS','CALZADO DE DAMA','ZAPATERÍA'],insumos:['gr_insumos',null,'suela','SUELAS','HORMAS Y TACONES','PEGANTES','INSUMOS','PLANTILLAS'],cueros:['gr_cueros',null,'piel','CUEROS','MARROQUINERÍA','BOLSOS','CORREAS','SINTÉTICOS'],
 telas:['gr_telas',null,'rollo','TELAS','PAÑOS','SEDAS','ALGODONES','LA CASA DE LA TELA','TEXTILES'],cortinas:['gr_cortinas',null,'rollo','CORTINAS','TAPICERÍA','SÁBANAS','MANTELES'],merceria:['gr_merceria',null,'boton','BOTONES','HILOS','ENCAJES','CREMALLERAS','CINTAS'],lanas:['gr_merceria',null,'boton','LANAS','HILAZAS','TEJIDOS'],
 bar:['gr_bar',null,'jarra','BAR','TABERNA','CERVECERÍA','CANTINA','DISCOTECA','BILLARES'],muebles:['gr_muebles',null,'sofa','MUEBLES','SALAS','COMEDORES','ALCOBAS','SALAS Y COMEDORES'],colchones:['gr_colchones',null,'sofa','COLCHONES','CAMAS','CABECEROS'],motos:['gr_motos',null,'moto','MOTOS','MOTOCICLETAS','TALLER DE MOTOS'],cascos:['gr_cascos',null,'moto','CASCOS','LUJOS PARA MOTO','ACCESORIOS'],optica:['gr_optica',null,'gafas','ÓPTICA','GAFAS','LENTES'],
 tienda:['t0','tienda','bolsa','SUPERMERCADO','AUTOSERVICIO','VÍVERES','CIGARRERÍA'],panaderia:['t2','panaderia','pan','PANADERÍA','PASTELERÍA','PAN CALIENTE','CAFÉ Y PAN'],peluqueria:['t4','peluqueria','poste','PELUQUERÍA','BARBERÍA','BELLEZA'],
 ferreteria:['ca_ferreteria','ferreteria','llave','FERRETERÍA','PINTURAS','HERRAJES','ELÉCTRICOS'],papeleria:['t5','papeleria','lapiz','PAPELERÍA','FOTOCOPIAS'],comida:['t9','comida','olla','RESTAURANTE','ALMUERZOS','PESCADERÍA','COMIDA CASERA','PIQUETEADERO'],
 miscelanea:['t8','miscelanea','globo','VARIEDADES','PIÑATERÍA','REGALOS'],carnes:['ca_carnes','carnes','res','CARNES','CARNES FINAS','FAMA'],drogueria:['t3','drogueria','cruz','DROGUERÍA','DROGAS','FARMACIA'],
 fruver:['t7','fruver','fruta','FRUVER','FRUTAS Y VERDURAS','LA COSECHA'],moda:['t1','moda','gancho','ROPA','JEANS','DAMA Y CABALLERO','UNIFORMES'],celulares:['t6','celulares','celular','CELULARES','ACCESORIOS'],
 taller:['ca_taller','llantas','rueda','TALLER','MONTALLANTAS','ALINEACIÓN'],repuestos:['ca_taller','llantas','rueda','REPUESTOS','AUTOPARTES','FRENOS','BATERÍAS','EXOSTOS','LLANTAS']
}
export const ejesComercio=ejes,callesComercio=calles,oficiosComercio=oficios
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map(),PASO=4.6
for(const k in ejes)for(const [linea,[ancho,...p]] of ejes[k].entries())for(let i=1,largo=linea*1e4;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo,ancho+(ancho>4.5?9.7:7.2)],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-16)/M);a<=floor((max(t[1],t[3])+16)/M);a++)for(let b=floor((min(t[2],t[4])-16)/M);b<=floor((max(t[2],t[4])+16)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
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
 if(!m.has(oficio))m.set(oficio,{...B,locales:[[vitrinaDe(oficios[oficio][0],1),5],['c0',1]],suyos:avisosPropios(oficios[oficio][1]),avisos:porNegocio[oficios[oficio][1]]??B.avisos})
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
 q.comercio=1;q.calle_narino=calle;q.puesto_narino=[metros,lado];q.turno_narino=floor(metros/PASO)+lado*3;q.oficio_narino=visto??oficioDe(l,q.turno_narino,lado);q.B=variante(q.B,q.oficio_narino)
 if(q.diseno){q.diseno.toldo=.9;q.diseno.gas=max(.65,q.diseno.gas)} // sin el toldo ni el aviso de lado de la receta: los pone frenteComercio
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
 if(!q.calle_narino||!q.comercio||L<2.4)return
 // Costado pegado a otra casa: muro liso.
 const f=c.P(L/2,0,.4);if(!principal&&c.vecino?.(f[0],f[2],id))return
 const C=calles[q.calle_narino],l=C.rubros.split(' ')
 primerPiso(c,{C,turno:q.turno_narino,cual:i=>oficios[i?oficioDe(l,q.turno_narino,q.puesto_narino[1],i):q.oficio_narino]})
}
/** La misma receta con sus calles comerciales. */
const comercial=B=>({...B,
 vestir(q,c){B.vestir?.call(this,q,c);vestirComercio(q,c)},
 // La receta del barrio sólo pone los pisos altos: sus locales y avisos del primero quedarían detrás de los de aquí.
 frente(c){const suyo=c.q.calle_narino&&c.q.comercio&&c.q.tipo!=='bloque'&&c.q.tipo!=='bodega',hecho=B.frente?.call(B,suyo?sinBajo(c):c);if(c.q.calle_narino)frenteComercio(c);return hecho},
 andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
export const recetas={nrTaller:comercial(obrero.obTaller),nrSantos:comercial(antiguas.an_santos),nrJardin:comercial(media.mediaJardin)}
