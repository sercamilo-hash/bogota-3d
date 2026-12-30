// Calles comerciales de Engativá occidental y del borde de Suba: la Carrera 121 del pueblo, la Calle 67 y la Transversal 113F entre Villa
// Gladys y Sabanas del Dorado, la Calle 70C y las Carreras 111C, 112 y 112A en Garcés Navas, la Calle 72F en Villas de Granada, las
// Calles 76 y 76A en Unir, la Calle 132D en Santa Cecilia y la Calle 138 en Lisboa. Envuelve las recetas de esos barrios: casasPopulares.js arma las casas y aquí se
// decide qué cambia en las que dan a estas calles; las demás quedan igual. Lo que se ve por la puerta es siempre lo que dice el
// tablero: el oficio del mapa donde lo hay y, si no, uno que rota con los metros de calle. Los letreros son oficios, no negocios de
// verdad. Letra, dibujos y tableros, los de bosaOccidenteComercio.js. Trazo de las calles y gente: source/engativa/comercio.mjs.
import {ejes,oficiosMapa,locales} from './engativaComercioDatos.js'
import {primerPiso,anotarCalles,azar} from './narinoVitrinas.js'
const {min,max,floor,hypot,PI}=Math,N='#f1efe8'
// Cada calle: acabados de los pisos altos, del primero, tableros [fondo, letra, detalle], toldos, andén, parte de avisos grandes, parte
// con toldo y oficios en orden.
const calles={
 // Carrera 121, la principal del pueblo: tableta parda y ladrillo, primeros pisos rojos y blancos, asaderos, ferreterías y buses.
 cr121:{alto:[['tableta','#e2d3c6'],['tolete','#f2e6dc'],['panete','#ddd6c6'],['tolete','#ffffff'],['graniplast','#a9a49a'],['panete','#c9b58f']],bajo:['#a8322c','#dcd8cc','laja','#3f4a52'],tableros:[['#b32a25',N,'#e0b13a'],['#e4e2da','#b32a25','#27508c'],['#27508c',N,'#d8b24a'],['#d8b24a','#2b2b2b','#b8432f'],['#2f6b3e',N,'#d8b24a'],['#24262a','#e0b13a',N]],toldos:['#a8483e','#54739a','#5d8262'],anden:'cemento',valla:.08,toldo:.3,rubros:'comida ferreteria panaderia celulares tienda drogueria taller moda miscelanea peluqueria carnes papeleria'},
 // Calle 67, Villa Gladys: cuatro pisos con paños verdes y rojos entre marcos crema, toldos claros y mesas en el andén.
 cl67:{alto:[['panete','#7f9a5e'],['tolete','#ffffff'],['panete','#a8474a'],['tableta','#fff1e4'],['graniplast','#b9b4a6'],['panete','#d8cda9']],bajo:['laja','#d3cbb6','#6d4b38'],tableros:[['#2f6b3e',N,'#d8b24a'],['#27508c',N,'#b8432f'],['#e4e2da','#2f6b3e','#b8432f'],['#9c3a34',N,'#f3dc8a'],['#24262a',N,'#d8b24a']],toldos:['#d8d2c4','#5d8262','#a8483e'],anden:'anden',valla:.06,toldo:.42,rubros:'panaderia comida fruver tienda peluqueria drogueria moda papeleria celulares carnes miscelanea ferreteria'},
 // Transversal 113F, Sabanas del Dorado: ladrillo con franjas crema frente a la reja de los multifamiliares, primer piso ocre.
 tv113f:{alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['panete','#8fae88'],['graniplast','#c9c4b6'],['tableta','#ffffff'],['panete','#d5cdb8']],bajo:['#c08a4a','laja','tolete'],tableros:[['#c9603a',N,'#f3dc8a'],['#e4e2da','#9c3a34','#27508c'],['#27508c',N,'#d8b24a'],['#2f7a4a',N,'#d8b24a'],['#6b4f86',N,'#f3dc8a']],toldos:['#5d8262','#c99a52','#a8483e'],anden:'cemento',valla:.05,toldo:.36,rubros:'tienda miscelanea comida peluqueria panaderia taller papeleria drogueria ferreteria fruver moda celulares'},
 // Calle 70C, frente al parque La Riviera: ladrillo de tres y cuatro pisos con placas a la vista.
 cl70c:{alto:[['tolete','#ffffff'],['tolete','#efdccc'],['tableta','#ffffff'],['panete','#dcd8cc'],['graniplast','#8d9297'],['tolete','#f2e6dc']],bajo:['laja','#7b3b32','tableta'],tableros:[['#24262a','#e0b13a','#b8432f'],['#b8432f',N,'#f3dc8a'],['#2a6fb0',N,'#d8b24a'],['#e4e2da','#24262a','#b8432f'],['#2f6b3e',N,'#d8b24a']],toldos:['#54739a','#a8483e','#5d8262'],anden:'anden',valla:.09,toldo:.26,rubros:'comida drogueria panaderia peluqueria celulares tienda papeleria moda fruver miscelanea carnes ferreteria'},
 // Garcés Navas, Carreras 111C, 112 y 112A: ladrillo naranja y tableta crema con marcos negros, materas en el andén.
 garces:{alto:[['tolete','#ffffff'],['tableta','#fff1e4'],['tolete','#ffe9da'],['panete','#d9cba6'],['tableta','#ffffff'],['panete','#b9785c']],bajo:['laja','tableta','#d3c39a'],tableros:[['#2f7a4a',N,'#d8b24a'],['#d8b24a','#2b2b2b','#b8432f'],['#e4e2da','#27508c','#b8432f'],['#b03a6a',N,'#f3dc8a'],['#27408a',N,'#d8b24a'],['#9c3a34',N,'#d8b24a']],toldos:['#a8483e','#5d8262','#c99a52'],anden:'anden',valla:.06,toldo:.34,rubros:'panaderia tienda peluqueria drogueria fruver comida miscelanea celulares carnes papeleria moda ferreteria'},
 // Calle 72F, Villas de Granada: ladrillo con vivos verdes y amarillos y un andén de ladrillo de cinco metros.
 cl72f:{alto:[['tolete','#ffffff'],['tolete','#ffe9da'],['panete','#4f7f63'],['tolete','#f2e6dc'],['panete','#d8b45a'],['tableta','#ffffff']],bajo:['tolete','#41684f','laja'],tableros:[['#2f6b3e',N,'#f3dc8a'],['#24262a',N,'#d8b24a'],['#c9603a',N,'#f3dc8a'],['#e4e2da','#b8432f','#2f6b3e'],['#2a6fb0',N,'#d8b24a']],toldos:['#5d8262','#24483a','#a8483e'],anden:'tablon',valla:.07,toldo:.4,rubros:'comida peluqueria drogueria panaderia moda papeleria celulares comida miscelanea tienda fruver carnes'},
 // Calles 76 y 76A, Unir: calle destapada entre casas de ladrillo recién levantadas, ventanas de película azul y portones de lámina.
 unir:{alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['panete','#d6cfba'],['tableta','#ffffff'],['graniplast','#a9adae'],['quemado','#ffffff']],bajo:['#d3cbb6','laja','#6f7a80'],tableros:[['#d8b24a','#2b2b2b','#b8432f'],['#27508c',N,'#d8b24a'],['#e4e2da','#b8432f','#27508c'],['#2f7a4a',N,'#d8b24a'],['#c9603a',N,'#f3dc8a']],toldos:['#54739a','#5d8262'],anden:'cemento',valla:.03,toldo:.3,rubros:'tienda ferreteria comida panaderia taller fruver peluqueria carnes drogueria miscelanea papeleria celulares'},
 // Calle 132D, Santa Cecilia: naranjas y verdes entre muros de ladrillo, ventanales azules y andén rojizo.
 cl132d:{alto:[['panete','#d98a52'],['tolete','#f2e6dc'],['panete','#5f8a5a'],['tolete','#ffffff'],['graniplast','#a9adae'],['panete','#d5cdb8']],bajo:['#6b7a45','laja','#8a5a3c'],tableros:[['#2f7a4a',N,'#f3dc8a'],['#24262a','#e0b13a','#b8432f'],['#b2322c',N,'#d8b24a'],['#27508c',N,'#d8b24a'],['#e4e2da','#b2322c','#2f7a4a'],['#b03a6a',N,'#d8b24a']],toldos:['#5d8262','#a8483e','#54739a'],anden:'tablon',valla:.1,toldo:.34,rubros:'moda comida celulares panaderia fruver miscelanea drogueria carnes peluqueria ferreteria tienda papeleria'},
 // Calle 138, Lisboa: angosta, enchapes grises y negros, ladrillo con ventanas azules y mercancía en la puerta.
 cl138:{alto:[['graniplast','#5d6166'],['tolete','#ffffff'],['quemado','#ffffff'],['tolete','#f2e6dc'],['panete','#cdc8b8'],['graniplast','#8d9297']],bajo:['#dcd8cc','laja','#3f7a5c'],tableros:[['#e4e2da','#24262a','#b8432f'],['#d8b24a','#2b2b2b','#b8432f'],['#27508c',N,'#d8b24a'],['#b8432f','#f3dc8a',N],['#2f6b3e',N,'#d8b24a']],toldos:['#54739a','#a8483e'],anden:'cemento',valla:.05,toldo:.38,rubros:'tienda carnes ferreteria comida panaderia fruver taller peluqueria moda papeleria miscelanea drogueria'}
}
// Lo que se ve al entrar a cada oficio, el negocio de casasBase.js que saca su mercancía al andén, su dibujo y lo que dice el tablero.
const oficios={
 tienda:['t0','tienda','bolsa','CIGARRERÍA','VÍVERES','AUTOSERVICIO','MINIMERCADO','LICORES','LA ESQUINA'],panaderia:['t2','panaderia','pan','PANADERÍA','PASTELERÍA','PAN CALIENTE','CAFÉ Y PAN'],peluqueria:['t4','peluqueria','poste','PELUQUERÍA','BARBERÍA','UÑAS Y CEJAS','BELLEZA'],
 ferreteria:['ca_ferreteria','ferreteria','llave','FERRETERÍA','PINTURAS','HERRAJES','ELÉCTRICOS'],papeleria:['t5','papeleria','lapiz','PAPELERÍA','FOTOCOPIAS','ÚTILES'],comida:['t9','comida','olla','RESTAURANTE','ASADERO','ALMUERZOS','BROASTER','COMIDA CASERA','DESAYUNOS'],
 miscelanea:['t8','miscelanea','globo','VARIEDADES','PIÑATERÍA','REGALOS','TODO HOGAR'],carnes:['ca_carnes','carnes','res','CARNES','CARNES FINAS','FAMA'],drogueria:['t3','drogueria','cruz','DROGUERÍA','DROGAS','FARMACIA'],
 fruver:['t7','fruver','fruta','FRUVER','FRUTAS Y VERDURAS','LA COSECHA'],moda:['t1','moda','gancho','MODA','ROPA','JEANS','UNIFORMES'],celulares:['t6','celulares','celular','CELULARES','TECNOLOGÍA','ACCESORIOS'],taller:['ca_taller','llantas','rueda','BICICLETAS','TALLER','MONTALLANTAS','REPUESTOS']
}
export const ejesComercio=ejes,callesComercio=calles,oficiosComercio=oficios
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map(),FRENTE=13.4,PASO=4.6
for(const k in ejes)for(const [linea,p] of ejes[k].entries())for(let i=1,largo=linea*1e4;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-14)/M);a<=floor((max(t[1],t[3])+14)/M);a++)for(let b=floor((min(t[2],t[4])-14)/M);b<=floor((max(t[2],t[4])+14)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Sitio en la calle: su clave, los metros recorridos (cada tramo suelto arranca en otros diez mil) y el lado.
// Con la normal del frente (nx,nz) sólo cuenta la calle que ese lado mira.
function sitioEn(x,z,lejos=FRENTE,nx,nz){
 let m=lejos,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),X=a+u*t-x,Z=b+v*t-z,h=hypot(X,Z);if(h<m&&(nx===undefined||(X*nx+Z*nz)/(h||1)>.6)){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0,h]}}
 return cual
}
anotarCalles(tramos)
export const calleEn=(x,z,lejos)=>sitioEn(x,z,lejos)?.[0]??null
// El oficio del mapa, si hay uno al frente mismo del local.
const delMapa=(x,z)=>{let m=7,o=null;for(const [a,b,t] of locales){const h=hypot(a-x,b-z);if(h<m){m=h;o=oficiosMapa[t]}}return oficios[o]?o:null}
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
const conPiel=['tolete','tableta','laja','quemado','juntaBlanca']
// El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo ni repiten tablero.
const oficioDe=(l,turno,lado,i=0)=>l[((turno+i)*3+lado*2+floor(turno/l.length))%l.length]
export function vestirComercio(q,{r,predio}){
 const ring=predio[3];let sitio=null
 for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],L=hypot(X-x,Z-z);if(L>2)sitio=sitioEn((x+X)/2,(z+Z)/2,sitio?.[3],(Z-z)/L,(x-X)/L)??sitio}
 // Los bloques de conjunto conservan su portería y su reja: el comercio va en las casas de la cuadra.
 if(!sitio||q.co||q.calle_engativa)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 // Lo que Catastro da como local lo es; de lo demás, la mitad tiene negocio en el primer piso.
 if(!q.comercio&&azar(id,5)<.45)return
 // La receta de obrero dibuja el frente entero: aquí se le quita para que el primer piso sea el de la calle.
 q.diseno=null;q.comercio=1;const turno=floor(metros/PASO)+lado*3;q.engativa={calle,lado,turno,oficio:oficioDe(l,turno,lado),toldo:C.toldos[floor(azar(id,7)*C.toldos.length)]}
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 if(r()<.76){
  const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m
  const b=r()<.6?C.bajo[floor(r()*C.bajo.length)]:null
  if(b)q.bajo=b[0]==='#'?['panete',b]:[b,'#ffffff'];else if(r()<.5)q.bajo=conPiel.includes(m)?['panete',q.abajo]:[m,c]
 }
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z);return c?calles[c].anden:undefined}
export function frenteComercio(c){
 const {q,L,x,z,u,v}=c,e=q.engativa
 // Sólo el lado que mira a la calle comercial: los demás frentes siguen con su receta.
 if(!e||L<2.4||!sitioEn(x+u*L/2,z+v*L/2,FRENTE,v,-u))return
 const C=calles[e.calle],l=C.rubros.split(' ');q.toldo=e.toldo
 primerPiso(c,{C,turno:e.turno,cual:(i,s)=>oficios[delMapa(x+u*s+v*2,z+v*s-u*2)??oficioDe(l,e.turno,e.lado,i)],trazar:palabra})
}
/** La misma receta con sus calles comerciales. */
export const comercial=B=>({...B,
 vestir(q,c){B.vestir?.call(this,q,c);vestirComercio(q,c)},
 frente(c){const hecho=B.frente?.call(this,c);if(hecho!==true)frenteComercio(c);return hecho},
 andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
