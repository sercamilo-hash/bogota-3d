// Calles comerciales de los alrededores del Portal del Norte: qué acabados, locales, tableros, toldos y andén lleva cada una en
// Verbenal, San Antonio, Toberín, Villa del Prado y Servitá. Envuelve las recetas de casasBarrios.js: casasPopulares.js arma las
// casas y aquí se decide qué cambia en las que dan a estas calles; las demás quedan igual. Los letreros son trazos sobre un tablero,
// con nombres de oficio y no de negocios de verdad. Gente y puestos: norteGente.js. Ejes: OpenStreetMap (ODbL).
import {porNegocio} from './casasBase.js'
import {primerPiso,sinBajo,vitrinaDe,anotarCalles,azar,avisosPropios} from './narinoVitrinas.js'
const {min,max,floor,hypot,abs}=Math
const ejes={"cl187":[[[-3157.6,-9248.2],[-3154.6,-9252.7],[-3148.5,-9259.3],[-3138.8,-9266.6],[-3120.2,-9274.9],[-3085.5,-9290.9],[-3060,-9302.4],[-3047.4,-9307.7],[-3034.2,-9313.6],[-2944,-9354.6],[-2932.2,-9359.9],[-2841.9,-9399.2],[-2704.5,-9459],[-2688,-9466.2],[-2666.7,-9475.5],[-2606.4,-9493],[-2432,-9555.4],[-2405.7,-9564.8]]],"cr16":[[[-2690.4,-8939.8],[-2688,-8935],[-2671.1,-8900.7],[-2629.6,-8813.1],[-2613.6,-8777.5],[-2599.9,-8749.7],[-2572.2,-8691],[-2565.7,-8677.2],[-2546.6,-8638.8],[-2535.5,-8613.1]],[[-2999.5,-9515.8],[-2975,-9459],[-2962.1,-9429.1],[-2944,-9387.2],[-2932.2,-9359.9],[-2927.6,-9350.7],[-2914.1,-9329.7],[-2829,-9203],[-2820.1,-9189.6],[-2742.1,-9023.6],[-2706.1,-8947],[-2704.7,-8944]]],"cl182":[[[-2003.2,-9110],[-1941.8,-9141.7]],[[-2010.1,-9124.4],[-1948.3,-9155.1],[-1920,-9169.7],[-1855.1,-9203],[-1664,-9301.2],[-1518.4,-9376],[-1511.6,-9380],[-1499.9,-9389]]],"cl163a":[[[-1920,-7121.8],[-2005.7,-7100.4],[-2176,-7057.8],[-2254.4,-7038.2],[-2347.6,-7014.9],[-2378.2,-7007.3],[-2432,-6993.6],[-2595.3,-6952],[-2628.7,-6943.5],[-2688,-6928.4]]],"cr19a":[[[-2320.1,-6775.3],[-2327,-6802.7],[-2344.3,-6871.9],[-2351.1,-6899],[-2360.6,-6936.8],[-2369.5,-6972.3],[-2378.2,-7007.3],[-2390.7,-7059],[-2402,-7105.7]]],"cr55":[[[-4131.7,-7589.2],[-4071.1,-7440.5],[-4066.4,-7427.1]],[[-4185.4,-7709.6],[-4183.4,-7702.5],[-4179.8,-7693.5],[-4168.8,-7667],[-4150.1,-7622.4],[-4131.7,-7589.2],[-4143.2,-7625.4],[-4159.8,-7667],[-4171.1,-7695.3],[-4173.9,-7703.8],[-4176.9,-7720.2]]],"cl162":[[[-929.9,-7229.4],[-896,-7234.4],[-865.8,-7238.8],[-846.6,-7241.6],[-798.8,-7250.5],[-780.2,-7254],[-754.9,-7259.2],[-739.4,-7262.5],[-716.1,-7266.6],[-698.3,-7269.8],[-671.9,-7275],[-653.8,-7278.5],[-640,-7281.1],[-605.8,-7287.6],[-596.6,-7289],[-563.1,-7294.5],[-537.4,-7298.7],[-473.6,-7309.9],[-449.3,-7314.2],[-384,-7325.8],[-371.7,-7327.9],[-354.8,-7331],[-282.2,-7345.2],[-264.6,-7348.6]]],"cl163s":[[[-384,-7468.1],[-552.8,-7429.5],[-633.6,-7411],[-640,-7409.5],[-834,-7365.2],[-870.6,-7356.8],[-896,-7351],[-936.3,-7341.8],[-951.7,-7338.3],[-1071.1,-7310.9],[-1122.2,-7299.3],[-1147.2,-7293.1],[-1152,-7291.4],[-1168,-7285.8],[-1182.3,-7282]]]}
const N='#f1efe8'
// Cada calle: hasta dónde llega el andén desde el eje (10,5 m si no se dice), acabados del frente, tableros [fondo, letra], toldos, andén, parte de avisos grandes, parte con toldo y oficios en orden.
const calles={
 // Calle 187, el eje de Verbenal: grises, azules y ladrillo salmón, droguerías y colchones, andén de cemento.
 cl187:{lejos:15,alto:[['graniplast','#9a9fa4'],['panete','#8fa3b8'],['tolete','#ffffff'],['panete','#d8d2bf'],['graniplast','#c9c4b6'],['juntaBlanca','#ffffff']],tableros:[['#27408a',N],['#e4e2da','#27408a'],['#9c3a34',N],['#24262a',N],['#e4e2da','#9c3a34']],toldos:['#54739a','#a8483e','#d8d2c4'],anden:'cemento',valla:.08,toldo:.4,rubros:'drogueria muebles panaderia tienda comida ferreteria peluqueria papeleria'},
 // Carrera 16, de San Antonio a Verbenal: casas altas crema, verdes y gris oscuro sobre enchape de piedra.
 cr16:{alto:[['panete','#d9c993'],['graniplast','#6d7278'],['panete','#8fb06a'],['tolete','#ffffff'],['panete','#d8cfa8'],['graniplast','#a9a08c'],['tableta','#fff1e4']],bajo:['laja','baldosa'],tableros:[['#24262a',N],['#d8b24a','#2b2b2b'],['#9c3a34',N],['#46714f',N]],toldos:['#5d8262','#a8483e'],anden:'anden',valla:.07,toldo:.35,rubros:'comida tienda carnes celulares panaderia miscelanea fruver peluqueria'},
 // Calle 182: durazno, blanco y ladrillo, tienda de esquina y taller, subiendo hacia los cerros.
 cl182:{lejos:15,alto:[['panete','#d6a183'],['panete','#dedcd4'],['tolete','#f2e6dc'],['panete','#c98f7a'],['graniplast','#c6c1b2'],['pintado','#b9705a']],tableros:[['#e4e2da','#27508c'],['#b8432f',N],['#d8b24a','#2b2b2b'],['#46714f',N]],toldos:['#a8483e','#c99a52'],anden:'tablon',valla:.04,toldo:.3,rubros:'tienda ferreteria panaderia papeleria carnes peluqueria comida'},
 // Calle 163A en Toberín: edificios de ladrillo y de concreto gris, repuestos, muebles y maderas.
 cl163a:{alto:[['tolete','#ffffff'],['tableta','#fff1e4'],['graniplast','#b9bab6'],['tolete','#f2e6dc'],['panete','#d5d0c2'],['graniplast','#8b9094']],tableros:[['#27508c',N],['#24262a','#e0b13a'],['#e4e2da','#27508c'],['#d8b24a','#2b2b2b'],['#9c3a34',N]],toldos:['#54739a','#8b8a88'],anden:'cemento',valla:.12,toldo:.15,rubros:'repuestos muebles ferreteria comida electricos maderas tienda'},
 // Carrera 19A: blancos de teja roja, ladrillo naranja y locales pintados de azul fuerte.
 cr19a:{alto:[['panete','#e2dfd6'],['tolete','#ffe9d8'],['panete','#e2dfd6'],['graniplast','#c6c1b2'],['panete','#a9b7c4']],bajo:['#2c469a','#8a2f34','#2c469a'],tableros:[['#2c469a',N],['#9c3a34',N],['#e4e2da','#2c469a'],['#24262a',N]],toldos:['#a8483e','#54739a'],anden:'anden',valla:.06,toldo:.35,rubros:'peluqueria comida drogueria muebles panaderia celulares repuestos'},
 // Carrera 55 en Villa del Prado: casas bajas blancas, celestes y vinotinto con toldos azules y rojos.
 cr55:{lejos:15,alto:[['panete','#e4e1d8'],['panete','#b9d0d4'],['graniplast','#6a5a58'],['panete','#e7dcc8'],['tolete','#ffffff'],['panete','#d9c9a4']],tableros:[['#e4e2da','#7d2f3c'],['#27508c',N],['#7d2f3c',N],['#c9603a',N],['#5f9aa6',N]],toldos:['#7d2f3c','#2f4f92','#b2392f'],anden:'co_loseta',valla:.05,toldo:.85,rubros:'comida panaderia mascotas drogueria peluqueria fruver papeleria tienda'},
 // Calle 162 en Servitá: ropa colgada en la puerta, aleros naranja y tableros largos de colores.
 cl162:{alto:[['panete','#d8d2c0'],['tolete','#ffffff'],['panete','#c98a6a'],['graniplast','#b9b4a8'],['panete','#a9705c'],['pintado','#c98f5a']],tableros:[['#b03a6a',N],['#c9603a',N],['#27508c',N],['#24262a','#e8c95a'],['#46714f',N]],toldos:['#c9603a','#c9603a','#a8483e'],anden:'tablon',valla:.12,toldo:.6,rubros:'moda fruver celulares comida moda carnes panaderia miscelanea drogueria'},
 // Calle 163A en Servitá: naranja, azul y amarillo en los primeros pisos, mascotas, comidas y tiendas.
 cl163s:{alto:[['tolete','#ffffff'],['panete','#d9d5c8'],['panete','#c9a24e'],['graniplast','#8f8a86'],['quemado','#ffffff'],['panete','#a35a54']],bajo:['#c9683a','#3f72a8','#c9a24e'],tableros:[['#c9603a',N],['#3f8a92',N],['#e4e2da','#b8432f'],['#6b4f86',N],['#d8b24a','#2b2b2b']],toldos:['#c9603a','#d8d2c4','#54739a'],anden:'baldosa',valla:.08,toldo:.4,rubros:'mascotas comida tienda papeleria peluqueria panaderia ferreteria moda'}
}
// Lo que se ve al entrar a cada oficio, el negocio de casasBase.js que saca su mercancía al andén y lo que dice el tablero.
const oficios={
 tienda:['t0','tienda','SUPERMERCADO','AUTOSERVICIO','VÍVERES','CIGARRERÍA'],panaderia:['t2','panaderia','PANADERÍA','PASTELERÍA','PAN CALIENTE','CAFÉ Y PAN'],peluqueria:['t4','peluqueria','PELUQUERÍA','BARBERÍA','UÑAS Y CEJAS','BELLEZA'],ferreteria:['ca_ferreteria','ferreteria','FERRETERÍA','PINTURAS','HERRAJES','TORNILLOS'],
 repuestos:['ca_taller','ferreteria','REPUESTOS','LLANTAS','FRENOS','LUBRICANTES','BATERÍAS'],electricos:['ca_ferreteria','ferreteria','ELÉCTRICOS','ILUMINACIÓN','CERRAJERÍA'],maderas:['ca_ferreteria','miscelanea','MADERAS','TRIPLEX','COCINAS','VIDRIOS'],muebles:['gr_muebles','miscelanea','MUEBLES','COLCHONES','TAPICERÍA','CORTINAS'],
 papeleria:['t5','papeleria','PAPELERÍA','FOTOCOPIAS','PIÑATERÍA','REGALOS'],comida:['t9','comida','ASADERO','RESTAURANTE','ALMUERZOS','COMIDAS RÁPIDAS','PIZZERÍA'],miscelanea:['t8','miscelanea','VARIEDADES','PAÑALERA','TODO HOGAR','MISCELÁNEA'],carnes:['ca_carnes','carnes','CARNES','CARNES FINAS','PESCADERÍA','POLLO FRESCO'],
 drogueria:['t3','drogueria','DROGUERÍA','DROGAS','FARMACIA'],fruver:['t7','fruver','FRUVER','FRUTAS Y VERDURAS','LA COSECHA'],moda:['t1','moda','CALZADO','JEANS','MODA','ROPA','UNIFORMES'],celulares:['t6','celulares','CELULARES','TECNOLOGÍA','ÓPTICA','ACCESORIOS'],mascotas:['ca_estantes','miscelanea','MASCOTAS','VETERINARIA','PELUQUERÍA CANINA']
}
export const ejesComercio=ejes,callesComercio=calles
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map()
for(const k in ejes)for(const p of ejes[k])for(let i=1,largo=0;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-18)/M);a<=floor((max(t[1],t[3])+18)/M);a++)for(let b=floor((min(t[2],t[4])-18)/M);b<=floor((max(t[2],t[4])+18)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Sitio en la calle: su clave, los metros recorridos y el lado.
function sitioEn(x,z,de=0){
 let m=1e9,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m&&h<(calles[k].lejos??10.5)+de){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0]}}
 return cual
}
anotarCalles(tramos)
export const calleEn=(x,z,de=1)=>sitioEn(x,z,de)?.[0]??null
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
 let m=variantes.get(B);if(!m)variantes.set(B,m=new Map())
 if(!m.has(oficio))m.set(oficio,{...B,locales:[[vitrinaDe(oficios[oficio][0],1),1]],suyos:avisosPropios(oficios[oficio][1]),avisos:porNegocio[oficios[oficio][1]]??B.avisos})
 return m.get(oficio)
}
export function vestirComercio(q,{r,predio}){
 const ring=predio[3];let sitio=null
 for(let i=0;i<ring.length&&!sitio;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];if(hypot(X-x,Z-z)>2)sitio=sitioEn((x+X)/2,(z+Z)/2)}
 // Los bloques de conjunto conservan su portería y su reja: el comercio va en las casas de la cuadra.
 if(!sitio||q.co)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 // El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo ni repiten tablero.
 q.calle_norte=calle;q.puesto_norte=[metros,lado];q.turno_norte=floor(metros/5.6)+lado*3;q.oficio_norte=l[(q.turno_norte*3+lado*2+floor(q.turno_norte/l.length))%l.length];q.B=variante(q.B,q.oficio_norte)
 // Uno de cada seis sigue siendo casa: puerta, garaje y ventana.
 q.comercio=azar(id,5)<.84?1:q.comercio;if(!q.comercio)return
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 q.toldo=C.toldos[floor(azar(id,7)*C.toldos.length)]
 if(r()<.74){
  const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m
  const b=C.bajo&&r()<.6?C.bajo[floor(r()*C.bajo.length)]:null
  if(b)q.bajo=b[0]==='#'?['panete',b]:[b,'#ffffff'];else if(r()<.5)q.bajo=['tolete','tableta','laja','quemado','juntaBlanca'].includes(m)?['panete',q.abajo]:[m,c]
 }
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z);return c?calles[c].anden:undefined}
// ¿Este lado lleva local? El principal, si da a su calle y no cae más de un metro: ahí la casa queda con su aviso común.
const conLocal=({q,L,principal,x,z,u,v,altura})=>!!(q.calle_norte&&q.comercio&&principal&&L>=2.4&&calleEn(x+u*L/2,z+v*L/2)===q.calle_norte&&abs(altura(x+u*L,z+v*L)-altura(x,z))<1.1)
const locales={};for(const k in oficios)locales[k]=[oficios[k][0],oficios[k][1],null,...oficios[k].slice(2)]
/** Primer piso de la casa: puerta, vitrinas y tableros, y el aviso grande de arriba. */
export function frenteComercio(c){
 if(!conLocal(c))return
 const {q}=c,C=calles[q.calle_norte],l=C.rubros.split(' '),t=q.turno_norte
 primerPiso(c,{C,turno:t,cual:i=>locales[i?l[((t+i)*3+floor(t/l.length))%l.length]:q.oficio_norte],trazar:palabra})
}
/** La misma receta con sus calles comerciales. */
export const comercial=B=>({...B,
 vestir(q,c){B.vestir?.call(this,q,c);vestirComercio(q,c)},
 frente(c){const hecho=B.frente?.call(B,conLocal(c)&&c.q.tipo!=='bloque'&&c.q.tipo!=='bodega'?sinBajo(c):c);frenteComercio(c);return hecho},
 andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
