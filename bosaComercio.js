// Calles comerciales del centro de Bosa y de Piamonte: qué acabados, locales, avisos y andenes lleva cada una. Es un complemento de
// la receta «bosa» de casasBarrios.js: casasPopulares.js arma las casas y aquí se decide qué cambia en las que dan a estas calles.
// Los letreros son trazos sobre un tablero, con nombres de oficio y no de negocios de verdad. Ejes: OpenStreetMap (ODbL).
import {porNegocio} from './casasBase.js'
import {primerPiso,vitrinaDe,anotarCalles,azar,avisosPropios} from './narinoVitrinas.js'
const {min,max,floor,hypot}=Math
const ejes={"tv78":[[[-9851.5,14290.9],[-9832.9,14255.6],[-9782.9,14166.2],[-9747.9,14103.7],[-9741.8,14093.0],[-9720.3,14055.8],[-9717.6,14049.1],[-9684.9,13937.0],[-9682.0,13927.3],[-9654.8,13837.0],[-9651.1,13824.6],[-9600.0,13662.0],[-9597.5,13654.0]]],"cr78":[[[-9600.0,14322.6],[-9696.4,14347.5],[-9702.4,14349.0],[-9719.6,14353.4],[-9728.4,14356.4],[-9734.8,14359.2],[-9740.9,14361.9],[-9760.3,14369.3],[-9856.0,14394.2],[-9919.5,14410.6],[-9940.6,14414.9],[-9988.5,14422.4],[-10112.0,14436.4],[-10144.2,14440.1],[-10204.3,14444.0],[-10311.2,14447.1],[-10324.0,14447.1]]],"tv79":[[[-10889.3,14367.3],[-10880.0,14369.0],[-10725.2,14396.6],[-10624.0,14413.5],[-10585.0,14420.0],[-10548.8,14426.7],[-10484.7,14435.4],[-10466.8,14437.0],[-10373.1,14444.2],[-10368.0,14444.5],[-10324.0,14447.1]]],"cr80":[[[-10044.4,14172.8],[-10058.9,14176.9],[-10112.0,14191.8],[-10329.9,14253.3],[-10368.0,14264.1],[-10609.7,14332.9]]],"cl65":[[[-9823.1,13372.7],[-9786.0,13391.8],[-9727.5,13424.4],[-9638.5,13473.8],[-9600.0,13495.1],[-9586.7,13502.5],[-9548.1,13527.3],[-9505.6,13557.8],[-9476.9,13581.0],[-9423.6,13624.2]]],"cr80a":[[[-9562.8,13634.6],[-9522.9,13581.0],[-9505.6,13557.8],[-9475.2,13518.7],[-9444.1,13475.8]]],"cl63":[[[-9270.0,13581.0],[-9303.5,13559.4],[-9316.9,13550.0],[-9344.0,13533.6],[-9346.4,13532.1],[-9475.8,13457.5],[-9580.2,13394.5],[-9593.8,13386.9],[-9600.0,13383.4],[-9639.0,13361.7],[-9683.9,13340.5],[-9711.7,13325.0],[-9730.3,13314.6],[-9779.4,13284.9]]],"cl68":[[[-9600.0,14297.9],[-9696.9,14167.1],[-9743.1,14106.8],[-9747.9,14103.7],[-9765.5,14093.0],[-9856.0,14038.0],[-10003.6,13948.4],[-10014.4,13941.2],[-10031.0,13928.2],[-10112.0,13852.5],[-10128.6,13837.0],[-10272.3,13702.7],[-10301.9,13668.2],[-10348.4,13599.8],[-10361.7,13581.0],[-10368.0,13572.1]]]}
// alto: acabado y color de los pisos de arriba; tableros: fondo y letra del aviso; anden: piso de la acera; valla: parte de las casas
// que tapan el segundo piso con un aviso grande.
const N='#ece9e0',calles={
 // Transversal 78L, de la 65D a Piamonte: tres y cuatro pisos grises y claros, aviso blanco corrido y mucha cortina.
 tv78:{alto:[['graniplast','#c9c6bc'],['panete','#b4b8b2'],['graniplast','#8f948f'],['tolete','#ffffff'],['laja','#efe6da'],['panete','#8fb09a']],tableros:[['#e4e2da','#3a3f45'],['#e4e2da','#9c3a34'],['#2c3a4c',N],['#46714f',N],['#d8b24a','#2b2b2b']],anden:'cemento',valla:.1,rubros:'moda miscelanea celulares comida drogueria panaderia peluqueria tienda'},
 // Carrera 78C: bloques de ladrillo, bolardos y locales continuos.
 cr78:{alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['tableta','#fff1e4'],['panete','#cfc8b4'],['graniplast','#a8aba6']],tableros:[['#27508c',N],['#e4e2da','#27508c'],['#9c3a34',N],['#d8b24a','#2b2b2b']],anden:'anden',valla:.04,rubros:'comida panaderia drogueria tienda fruver celulares papeleria'},
 // Transversal 79D: tableros negros con letra crema, toldos rojos y fruterías.
 tv79:{alto:[['panete','#cbb27a'],['graniplast','#a9adae'],['tolete','#ffffff'],['pintado','#c98f5a'],['panete','#d9d5c8'],['laja','#e9e4e2']],tableros:[['#24262a','#d9cf9a'],['#9c3a34',N],['#d8b24a','#9c2f2a'],['#24262a',N]],anden:'cemento',valla:.08,rubros:'moda fruver carnes comida moda tienda miscelanea'},
 // Carrera 80 en Piamonte: negros, turquesas y cremas, con sardinel rojo y blanco.
 cr80:{alto:[['graniplast','#6f7376'],['panete','#6ba39b'],['panete','#c9bfa2'],['graniplast','#9aa3a6'],['pintado','#a8564a'],['mosaico','#e6dcd4'],['panete','#7f9fb8']],tableros:[['#6b4f86',N],['#e4e2da','#46714f'],['#46714f',N],['#27508c','#e8c95a'],['#24262a',N]],anden:'tablon',valla:.06,rubros:'panaderia tienda peluqueria carnes ferreteria drogueria papeleria comida'},
 // Calle 65 Sur: el centro, con edificios claros de ventana grande y tableros morados y rojos.
 cl65:{alto:[['panete','#dedcd4'],['graniplast','#d2cdbf'],['panete','#b9bec0'],['tolete','#fff1e4'],['graniplast','#8b9094']],tableros:[['#4a3f86',N],['#b8432f',N],['#27508c',N],['#e4e2da','#b8432f'],['#24262a','#e0b13a']],anden:'baldosa',valla:.14,rubros:'moda celulares drogueria comida moda papeleria panaderia'},
 // Carrera 80A: fachadas forradas de negro con letras doradas y andén en damero.
 cr80a:{alto:[['graniplast','#4f5357'],['panete','#7793ad'],['tolete','#ffffff'],['graniplast','#c6c1b2'],['panete','#a35a54']],tableros:[['#1f2124','#dcb53c'],['#1f2124',N],['#7d2f3c','#e6cf8a'],['#27508c',N]],anden:'damero',valla:.24,rubros:'comida peluqueria moda celulares comida miscelanea'},
 // Calle 63 Sur: del marco de la plaza al mercado; casas bajas y avisos amarillos.
 cl63:{alto:[['panete','#d6cfba'],['panete','#c8a86a'],['tolete','#ffffff'],['adobe','#e9e0cc'],['panete','#93b397'],['graniplast','#b9b4a8']],tableros:[['#d8b24a','#2b2b2b'],['#d8b24a','#9c2f2a'],['#46714f',N],['#e4e2da','#27508c'],['#9c3a34',N]],anden:'tablon',valla:.05,rubros:'fruver carnes tienda comida ferreteria miscelanea panaderia'},
 // Calle 68A Sur: turquesas, azules y ladrillo, tienda de barrio y taller.
 cl68:{alto:[['panete','#6fa8a0'],['panete','#7f9fb8'],['tolete','#ffffff'],['graniplast','#b9b4a8'],['panete','#d3c27a'],['tableta','#ffffff'],['panete','#b98a86']],tableros:[['#46714f',N],['#e4e2da','#46714f'],['#27508c',N],['#b8432f',N],['#d8b24a','#2b2b2b']],anden:'cemento',valla:.04,rubros:'tienda ferreteria panaderia peluqueria carnes papeleria drogueria fruver'}
}
// Lo que se ve al entrar a cada oficio y lo que dice el tablero.
const oficios={
 tienda:['t0','SUPERMERCADO','AUTOSERVICIO','VÍVERES','CIGARRERÍA'],panaderia:['t2','PANADERÍA','PASTELERÍA','PAN CALIENTE','TRIGO Y PAN'],peluqueria:['t4','PELUQUERÍA','BARBERÍA','UÑAS Y CEJAS'],ferreteria:['ca_ferreteria','FERRETERÍA','PINTURAS','REPUESTOS','ELÉCTRICOS'],
 papeleria:['t5','PAPELERÍA','FOTOCOPIAS','PIÑATERÍA','REGALOS'],comida:['t9','ASADERO','RESTAURANTE','ALMUERZOS','COMIDAS RÁPIDAS'],miscelanea:['t8','VARIEDADES','PAÑALERA','COLCHONES','TODO HOGAR'],carnes:['ca_carnes','CARNES','CARNES FINAS','PESCADERÍA'],
 drogueria:['t3','DROGUERÍA','DROGAS'],fruver:['t7','FRUVER','FRUTAS Y VERDURAS'],moda:['t1','CALZADO','JEANS','MODA','ROPA','UNIFORMES'],celulares:['t6','CELULARES','TECNOLOGÍA','ÓPTICA','ACCESORIOS']
}
export const ejesComercio=ejes,callesComercio=calles
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map()
for(const k in ejes)for(const p of ejes[k])for(let i=1,largo=0;i<p.length;i++){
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
 const k=oficio;if(!variantes.has(k))variantes.set(k,{...B,locales:[[vitrinaDe(oficios[oficio][0],1),1]],suyos:avisosPropios(oficio),avisos:porNegocio[oficio]??B.avisos})
 return variantes.get(k)
}
export function vestirComercio(q,{r,predio}){
 const ring=predio[3];let sitio=null
 for(let i=0;i<ring.length&&!sitio;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];sitio=sitioEn((x+X)/2,(z+Z)/2,9.5)}
 if(!sitio)return
 const [calle,metros,lado]=sitio
 const C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 // El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo ni repiten tablero.
 q.calle_bosa=calle;q.puesto_bosa=[metros,lado];q.turno_bosa=floor(metros/5.6)+lado*3;q.oficio_bosa=l[(q.turno_bosa*3+lado*2+floor(q.turno_bosa/l.length))%l.length];q.B=variante(q.B,q.oficio_bosa)
 // Uno de cada seis sigue siendo casa: puerta, garaje y ventana.
 q.comercio=azar(id,5)<.84?1:q.comercio;if(!q.comercio)return
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 if(r()<.72){const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m;if(r()<.5)q.bajo=m==='tolete'||m==='tableta'||m==='laja'||m==='mosaico'?['panete',q.abajo]:[m,c]}
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z,10.5);return c?calles[c].anden:undefined}
// ¿Este lado lleva local? El principal, si da a su calle.
const conLocal=({q,L,principal,x,z,u,v})=>!!(q.calle_bosa&&q.comercio&&principal&&L>=2.4&&calleEn(x+u*L/2,z+v*L/2,10.5)===q.calle_bosa)
const locales={};for(const k in oficios)locales[k]=[oficios[k][0],k,null,...oficios[k].slice(1)]
/** Primer piso de la casa: puerta, vitrinas y tableros, y el aviso grande de arriba. */
export function frenteComercio(c){
 if(!conLocal(c))return
 const {q}=c,C=calles[q.calle_bosa],l=C.rubros.split(' '),t=q.turno_bosa
 primerPiso(c,{C,turno:t,cual:i=>locales[i?l[((t+i)*3+floor(t/l.length))%l.length]:q.oficio_bosa],trazar:palabra})
}
