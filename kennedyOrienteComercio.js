// Calles comerciales de Carvajal, La Alquería, Villa del Río, Boitá y los alrededores de Plaza de las Américas: qué acabados, oficios,
// tableros, vitrinas, toldos y andén lleva cada una. Se suma a la receta «obKennedy» de casasBarrios.js: casasPopulares.js arma la casa
// y aquí se decide el primer piso. Lo que se ve en cada vitrina es lo que dice su tablero. Los nombres son de oficio, no de negocios
// de verdad. Ejes, gente y puestos: source/kennedyOriente/calles.mjs.
import {porNegocio} from './casasBase.js'
import {ejes} from './kennedyOrienteCalles.js'
import {hayPalabra,vitrinaPara,ponerVitrina,dibujoPara,tablero as tableroLamina,anotarCalles,avisosPropios} from './narinoVitrinas.js'
const {min,max,floor,round,hypot,cos,sin,PI}=Math
const N='#ece9e0'
// cierra: parte de locales con la cortina abajo; valla: parte con aviso grande arriba; barra: letrero saliente de canto.
export const calles={
 // Carrera 52C, La Alquería: la calle de las telas. Edificios claros de tres pisos, ladrillo, y rollos y cortinas hasta la puerta.
 cr52c:{alto:[['graniplast','#d5d3cb'],['tolete','#ffffff'],['panete','#dcd6c8'],['graniplast','#a9abab'],['tolete','#f0dccd'],['panete','#c9c4b6'],['mosaico','#e6dcd4']],tableros:[['#a3262b',N],['#2f7d45','#f4e9c8'],['#1f2124',N],['#e9e6de','#a3262b'],['#27508c',N],['#7a2f5a',N],['#e9e6de','#27508c']],toldo:['#a3262b','#d8cfbd','#2f7d45','#27508c'],anden:'tablon',cierra:.1,valla:.12,barra:.3,rubros:'telas cortinas lanas telas panaderia cubrelechos cortinas telas drogueria fruver telas optica cortinas'},
 // Primera de Mayo: bares, clubes, billares y asaderos; de día, con buena parte de las cortinas abajo.
 mayo:{lejos:13,alto:[['tolete','#f2dccc'],['panete','#27356b'],['graniplast','#8f9396'],['tolete','#ffffff'],['panete','#2b2c31'],['laja','#e8dccd'],['panete','#8c3a3a'],['graniplast','#c9c4b6']],tableros:[['#1b1c20','#e8508f'],['#1f2f6b',N],['#1b1c20','#f0c84a'],['#8f1f2b',N],['#1b1c20','#6fc7e0'],['#3b1f52','#f0c84a'],['#d9a92c','#1f2124']],toldo:['#1f2f6b','#8f1f2b','#2b2c31'],anden:'anden',cierra:.3,valla:.34,barra:.36,rubros:'bar discoteca asadero bar licores billar bar repuestos rockola comidas bar drogueria'},
 // Calle 8 Sur, frente a Plaza de las Américas: ropa, gafas, peluquerías y almuerzos.
 cl8:{lejos:12,alto:[['graniplast','#b9bab6'],['panete','#d9d5c8'],['tolete','#ffffff'],['panete','#7f9aa8'],['graniplast','#e2dfd6'],['tableta','#fff1e4']],tableros:[['#e9e6de','#1f2124'],['#1f2124',N],['#b8332c',N],['#e9e6de','#8c2f6b'],['#2b6ca0',N],['#d9b13c','#1f2124']],toldo:['#6f6aa8','#b8332c','#2b6ca0'],anden:'cemento',cierra:.12,valla:.16,barra:.35,rubros:'ropa peluqueria restaurante calzado optica jeans comidas celulares unas ropa panaderia'},
 // Carrera 71D, los bares y las comidas de enfrente: pollo en amarillo y rojo, rumba en negro.
 cr71d:{lejos:12,alto:[['panete','#2b2c31'],['tolete','#ffffff'],['panete','#d9a92c'],['graniplast','#4a4d52'],['panete','#e2dfd6'],['panete','#a5342c'],['tolete','#e8c8b4']],tableros:[['#e0a81e','#b3231f'],['#1b1c20',N],['#b3231f','#f3df6a'],['#1b1c20','#e8508f'],['#e9e6de','#b3231f'],['#1b1c20','#f0a23c']],toldo:['#b3231f','#2b2c31','#e0a81e'],anden:'adoquin',cierra:.2,valla:.3,barra:.35,rubros:'asadero bar comidas bar restaurante discoteca comidas bar panaderia rockola'},
 // Carrera 69B, el eje de Carvajal: tres pisos de ladrillo con franjas de concreto, repuestos, hierros y baterías.
 cr69b:{lejos:10,alto:[['tolete','#ffffff'],['tolete','#f2dccc'],['juntaBlanca','#ffffff'],['tolete','#e8d2c4'],['graniplast','#b3ada0'],['tableta','#ffe9dc']],tableros:[['#e2b92e','#1f2124'],['#27508c',N],['#1f2124','#e2b92e'],['#e9e6de','#b3231f'],['#2f7d45',N],['#b3231f',N]],toldo:['#2f7d45','#8b8a88'],anden:'cemento',cierra:.24,valla:.14,barra:.2,rubros:'repuestos hierros baterias ferreteria restaurante llantas electricos repuestos panaderia hierros motos'},
 // Calle 45 Sur, en Boitá: ladrillo con listones verdes, cortinas metálicas y andén de rombos.
 cl45:{lejos:8,alto:[['tolete','#ffffff'],['panete','#d8cda6'],['tolete','#f0dccd'],['graniplast','#8f9396'],['panete','#7f9a6a'],['tolete','#e6cfc0']],tableros:[['#4f8a45',N],['#e9e6de','#4a5a3c'],['#7a4a2c','#f0dfb8'],['#2b5a9c',N],['#d9b13c','#1f2124'],['#c94f86',N]],toldo:['#4f8a45','#a8483e','#d8cfbd'],anden:'damero',cierra:.2,valla:.08,barra:.25,rubros:'comidas naturista peluqueria calzado viveres papeleria panaderia unas carnes ropa drogueria asadero'},
 // Calle 57B Sur, en Villa del Río: blanco y azul, enchape de piedra y ventanales oscuros sobre la zona verde.
 cl57b:{lejos:9,alto:[['laja','#efe4d6'],['panete','#e6e4dc'],['panete','#b9c8d4'],['graniplast','#c9c1ae'],['tolete','#ffffff'],['panete','#dfd9c8']],tableros:[['#9cc9a0','#1f5a3a'],['#1f5fae',N],['#e9e6de','#1f5fae'],['#b3231f',N],['#e8c34a','#7a2f1f'],['#2f7d45',N]],toldo:['#1f5fae','#2f7d45','#b3231f'],anden:'anden',cierra:.12,valla:.1,barra:.3,rubros:'restaurante drogueria panaderia naturista peluqueria comidas viveres optica fruver unas asadero mascotas'},
 // Carrera 68D, de Floralia a La Fragua: pollo, ópticas y tiendas entre mármol oscuro, verde y ladrillo; andén de tablones naranja.
 cr68d:{alto:[['tolete','#ffffff'],['mosaico','#b9a898'],['panete','#8fae6a'],['graniplast','#6d6660'],['tolete','#f2dccc'],['panete','#e2dfd6'],['tableta','#ffe9dc']],tableros:[['#e2762a','#f7e9b8'],['#e9e6de','#5a5f64'],['#2f7d45',N],['#b3231f',N],['#1f2124','#e2b92e'],['#27508c',N]],toldo:['#e2762a','#2f7d45','#a3262b'],anden:'tablon',cierra:.2,valla:.09,barra:.25,rubros:'viveres drogueria asadero panaderia optica carnes peluqueria restaurante ferreteria licores papeleria'}
}
// Por oficio: pieza de la lámina para lejos, negocio de casasCalle.js (de ahí sale qué se saca al andén) y lo que dice el tablero.
export const oficios={
 restaurante:['ca_asadero','comida','RESTAURANTE','ALMUERZOS','COMIDA CASERA','DESAYUNOS'],asadero:['ca_asadero','comida','ASADERO','POLLO BROASTER','POLLO ASADO'],comidas:['ca_asadero','comida','COMIDAS RÁPIDAS','HAMBURGUESAS','AREPAS','EMPANADAS'],
 panaderia:['ca_empanadas','panaderia','PANADERÍA','PAN CALIENTE','PAN Y CAFÉ'],reposteria:['ca_empanadas','panaderia','REPOSTERÍA','PASTELERÍA','TORTAS'],viveres:['ca_estantes','tienda','VÍVERES','AUTOSERVICIO','MERCADO','TIENDA'],licores:['ca_estantes','tienda','LICORERA','CIGARRERÍA'],
 drogueria:['ca_estantes','drogueria','DROGUERÍA','DROGAS','FARMACIA'],celulares:['ca_colgados','celulares','CELULARES','ACCESORIOS','TECNOLOGÍA'],optica:['ca_colgados','celulares','ÓPTICA','GAFAS'],papeleria:['ca_colgados','papeleria','PAPELERÍA','FOTOCOPIAS','INTERNET'],
 miscelanea:['ca_colgados','miscelanea','VARIEDADES','PIÑATERÍA','TODO A MIL'],ropa:['bca_ropa','moda','ROPA','MODA','DOTACIONES'],jeans:['bca_jeans','moda','JEANS','PANTALONES'],calzado:['ca_zapatos','moda','CALZADO','TENIS','ZAPATOS'],
 peluqueria:['s1','peluqueria','PELUQUERÍA','BARBERÍA','ESTÉTICA'],unas:['s1','peluqueria','UÑAS','UÑAS Y CEJAS','SPA'],ferreteria:['ca_ferreteria','ferreteria','FERRETERÍA','ELÉCTRICOS','PINTURAS'],motos:['ca_taller','llantas','REPUESTOS','MOTOS','LUBRICANTES','TALLER'],
 carnes:['ca_carnes','carnes','CARNES','FAMA','SALSAMENTARIA'],fruver:['ca_estantes','fruver','FRUVER','FRUTAS','FRUTAS Y VERDURAS'],granos:['ca_estantes','fruver','GRANOS','ABARROTES','PAPA Y CEBOLLA'],costales:['ca_estantes','ferreteria','COSTALES','EMPAQUES','CANASTILLAS'],
 muebles:['g3',null,'MUEBLES','SALAS','ALCOBAS'],colchones:['g3',null,'COLCHONES','ESPUMAS'],telas:['bca_jeans',null,'TELAS','TEXTILES','RETAZOS'],maderas:['g3','ferreteria','MADERAS','CARPINTERÍA'],cortinas:['bca_jeans',null,'CORTINAS','PERSIANAS','BLACKOUT'],lanas:['ca_colgados','miscelanea','LANAS','MERCERÍA','HILOS Y BOTONES'],cubrelechos:['g3',null,'CUBRELECHOS','LENCERÍA','HOGAR TEXTIL'],naturista:['ca_estantes','drogueria','NATURISTA','PRODUCTOS NATURALES'],
 bar:['c0',null,'BAR','TABERNA','CERVECERÍA'],discoteca:['c0',null,'CLUB','DISCO BAR','SALSOTECA','RUMBA'],rockola:['c0',null,'ROCKOLA','KARAOKE','CANTINA'],billar:['c0',null,'BILLARES','BILLAR CLUB'],hierros:['ca_ferreteria',null,'HIERROS','ACEROS','ORNAMENTACIÓN'],baterias:['ca_taller','llantas','BATERÍAS','ELÉCTRICO AUTOMOTRIZ'],llantas:['ca_taller','llantas','LLANTAS','MONTALLANTAS'],repuestos:['ca_taller','llantas','REPUESTOS','FRENOS','LUBRICANTES'],electricos:['ca_ferreteria','ferreteria','ELÉCTRICOS','ILUMINACIÓN'],
 mascotas:['ca_estantes','miscelanea','MASCOTAS','VETERINARIA']
}
// Segundo renglón de los tableros anchos y la palabra del letrero saliente.
const renglon={telas:'ALGODÓN · LINO · DRIL',cortinas:'MEDIDAS E INSTALACIÓN',lanas:'BOTONES · CREMALLERAS',cubrelechos:'SÁBANAS · TOALLAS',panaderia:'PANDEBONO · ALMOJÁBANA',drogueria:'INYECTOLOGÍA · DOMICILIOS',asadero:'POLLO · PAPA · AREPA',comidas:'PERROS · SALCHIPAPA',restaurante:'DESAYUNO Y ALMUERZO',bar:'CERVEZA · ROCK · FÚTBOL',discoteca:'CROSSOVER · SALSA',rockola:'MÚSICA · CERVEZA',billar:'TRES BANDAS · POOL',repuestos:'FRENOS · CLUTCH',hierros:'LÁMINA · TUBO · ÁNGULO',baterias:'CARGA · INSTALACIÓN',llantas:'ALINEACIÓN · BALANCEO',ferreteria:'TUBOS · PINTURA',viveres:'LÁCTEOS · ASEO · DULCES',peluqueria:'CORTE · TINTE · BARBA',optica:'EXAMEN VISUAL',ropa:'DAMA Y CABALLERO',calzado:'DAMA Y CABALLERO',naturista:'MIEL · VITAMINAS',papeleria:'COPIAS · IMPRESIONES',carnes:'RES · CERDO · POLLO',fruver:'DEL CAMPO A SU MESA',licores:'AGUARDIENTE · CERVEZA'}
const saliente={bar:'BAR',discoteca:'CLUB',rockola:'BAR',billar:'BILLAR',asadero:'POLLO',panaderia:'PAN',telas:'TELAS',cortinas:'TELAS',drogueria:'DROGAS',optica:'GAFAS',peluqueria:'CORTES',calzado:'TENIS',ropa:'ROPA',jeans:'JEANS',restaurante:'MENÚ',comidas:'PERROS',licores:'LICOR',baterias:'CARGA',llantas:'LLANTAS',hierros:'ACERO',unas:'UÑAS'}
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map(),rumbo={}
for(const k in ejes){
 let U=0,V=0;for(const [a,b,c,d] of ejes[k]){const s=(c-a)*(U||1)+(d-b)*(V||0)<0?-1:1;U+=(c-a)*s;V+=(d-b)*s}
 const l=hypot(U,V);rumbo[k]=[U/l,V/l]
 for(const [a,b,c,d,w] of ejes[k]){const n=tramos.push([k,a,b,c,d,w])-1;for(let i=floor((min(a,c)-16)/M);i<=floor((max(a,c)+16)/M);i++)for(let j=floor((min(b,d)-16)/M);j<=floor((max(b,d)+16)/M);j++){const q=i+'_'+j;(malla.get(q)??malla.set(q,[]).get(q)).push(n)}}
}
// Clave de la calle, metros recorridos a lo largo y acera. «lejos» se cuenta desde el borde de la calzada.
function sitioEn(x,z,de=0){
 let m=1e9,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,w]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t)-w;if(h<m&&h<(calles[k].lejos??6.5)+de){const [U,V]=rumbo[k];m=h;cual=[k,x*U+z*V,U*(z-b)-V*(x-a)>0?1:0]}}
 return cual
}
anotarCalles(tramos)
export const calleEn=(x,z,de=0)=>sitioEn(x,z,de)?.[0]??null
// ---------- Letra de tablero: pocos trazos por letra, como la de bosaComercio.js ----------
const O=[[.2,0],[0,.26],[0,.74],[.2,1],[.52,1],[.72,.74],[.72,.26],[.52,0]],letras={
 A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.32],[.64,.32]]],B:[.7,[[.45,.53],[0,.53],[0,1],[.42,1],[.62,.86],[.62,.66],[.45,.53],[.7,.36],[.7,.14],[.48,0],[0,0],[0,.53]]],C:[.7,[[.7,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.7,.2]]],D:[.72,[[0,0],[0,1],[.45,1],[.72,.74],[.72,.26],[.45,0],[0,0]]],
 E:[.6,[[.6,1],[0,1],[0,0],[.6,0]],[[0,.52],[.5,.52]]],F:[.58,[[.58,1],[0,1],[0,0]],[[0,.5],[.48,.5]]],G:[.74,[[.72,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.74,.2],[.74,.46],[.42,.46]]],H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.5],[.7,.5]]],I:[0,[[0,0],[0,1]]],J:[.5,[[.5,1],[.5,.2],[.34,0],[.14,0],[0,.18]]],
 L:[.56,[[0,1],[0,0],[.56,0]]],M:[.92,[[0,0],[0,1],[.46,.3],[.92,1],[.92,0]]],N:[.72,[[0,0],[0,1],[.72,0],[.72,1]]],O:[.72,O],P:[.64,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.44],[0,.44]]],Q:[.72,O,[[.44,.26],[.76,-.06]]],R:[.68,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.46],[0,.46]],[[.36,.46],[.68,0]]],
 S:[.66,[[.64,.82],[.48,1],[.18,1],[0,.86],[0,.66],[.16,.54],[.5,.46],[.66,.34],[.66,.14],[.48,0],[.16,0],[0,.18]]],K:[.68,[[0,0],[0,1]],[[.66,1],[0,.42]],[[.24,.6],[.68,0]]],T:[.72,[[0,1],[.72,1]],[[.36,1],[.36,0]]],U:[.7,[[0,1],[0,.22],[.18,0],[.52,0],[.7,.22],[.7,1]]],V:[.78,[[0,1],[.39,0],[.78,1]]],X:[.72,[[0,0],[.72,1]],[[0,1],[.72,0]]],Y:[.74,[[0,1],[.37,.46],[.74,1]],[[.37,.46],[.37,0]]],Z:[.68,[[0,1],[.68,1],[0,0],[.68,0]]]}
const hechas=new Map()
const cinta=(p,g,cerrada)=>(cerrada?[...p,p[0]]:p).slice(1).map((b,i)=>{const a=p[i],l=hypot(b[0]-a[0],b[1]-a[1])||1,u=(b[0]-a[0])/l*g/2,v=(b[1]-a[1])/l*g/2,e=.42;return [[a[0]-u*e-v,a[1]-v*e+u],[a[0]-u*e+v,a[1]-v*e-u],[b[0]+u*e+v,b[1]+v*e-u],[b[0]+u*e-v,b[1]+v*e+u]]})
const derecha=q=>q.reduce((s,[a,b],i)=>{const [c,d]=q[(i+1)%q.length];return s+a*d-b*c},0)<0?q.toReversed():q
/** Trazos de una palabra centrada en x=0, de alto 1, y su ancho. g: grueso; t: inclinación. */
export function palabra(texto,g=.17,t=0){
 const k=texto+g+t;if(hechas.has(k))return hechas.get(k)
 const l=[];let u=0
 for(const c of texto.normalize('NFD')){
  if(c===' '){u+=.42;continue}
  if(c==='\u0301'){l.push([[u-.46,1.14],[u-.32,1.14],[u-.18,1.36],[u-.36,1.36]]);continue}
  if(c==='\u0303'){l.push([[u-.86,1.12],[u-.42,1.18],[u-.42,1.32],[u-.86,1.26]]);continue}
  if(c==='·'){l.push([[u+.02,.4],[u+.2,.4],[u+.2,.6],[u+.02,.6]]);u+=.44;continue}
  if(!letras[c])continue
  const [w,...z]=letras[c];for(const p of z)l.push(...cinta(p,g,p===O).map(q=>q.map(([x,y])=>[x+u,y])));u+=w+g+.13
 }
 const W=u-.13,o={ancho:W,trazos:l.map(q=>derecha(q.map(([x,y])=>[x-W/2+g/2+y*t,y])))};hechas.set(k,o);return o
}
// Dibujos de los tableros, en una caja de alto 1 centrada en x=0: [color, contorno]; sin color, el de la letra.
const aro=(x,y,r,n=8,R=r)=>Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n+PI/n),y+R*sin(i*2*PI/n+PI/n)]),caja=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]]
const dibujos={
 cruz:[['#3f9a52',caja(-.17,.02,.17,.98)],['#3f9a52',caja(-.48,.33,.48,.67)]],pan:[['#c98a3c',aro(-.2,.4,.3,8,.36)],['#d9a052',aro(.18,.46,.32,8,.4)],['#8a5424',caja(-.04,.3,.04,.62)],['#8a5424',caja(.26,.3,.34,.62)]],pollo:[['#d9882c',aro(-.08,.42,.36,8,.32)],['#c06a24',caja(.2,.5,.5,.64)],['#efe6cc',aro(.54,.57,.1,6)]],
 taza:[[0,caja(-.36,.1,.2,.66)],[0,caja(.2,.26,.4,.52)],[0,caja(-.46,0,.32,.06)]],movil:[['#22262b',caja(-.26,0,.26,1)],['#7fb4d8',caja(-.19,.16,.19,.88)]],tijera:[[0,[[-.42,.9],[-.34,.98],[.36,.2],[.28,.12]]],[0,[[.42,.9],[.34,.98],[-.36,.2],[-.28,.12]]],[0,aro(-.34,.12,.14,6)],[0,aro(.34,.12,.14,6)]],
 llanta:[['#1c1d20',aro(0,.5,.5,10)],['#a9adb0',aro(0,.5,.27,8)],['#1c1d20',aro(0,.5,.1,6)]],fruta:[['#c9402f',aro(0,.42,.4,8)],['#3f7d3a',[[0,.8],[.32,.92],[.2,.72],[.02,.7]]]],camisa:[[0,[[-.46,.7],[-.2,.96],[.2,.96],[.46,.7],[.32,.56],[.24,.64],[.24,.04],[-.24,.04],[-.24,.64],[-.32,.56]]]],
 zapato:[[0,[[-.46,.16],[.46,.16],[.44,.34],[.1,.46],[-.12,.72],[-.44,.72]]],['#d8d6cf',caja(-.46,.06,.48,.16)]],sofa:[['#4f7a9c',caja(-.5,.16,.5,.46)],['#3f6684',caja(-.4,.46,.4,.8)],['#5f8cae',caja(-.56,.16,-.38,.62)],['#5f8cae',caja(.38,.16,.56,.62)]],martillo:[['#8a5a34',caja(-.06,0,.08,.7)],['#8f9599',caja(-.34,.66,.4,.92)]],
 gafas:[[0,aro(-.26,.5,.22,8)],[0,aro(.26,.5,.22,8)],['#cfe0e6',aro(-.26,.5,.14,8)],['#cfe0e6',aro(.26,.5,.14,8)],[0,caja(-.06,.5,.06,.57)]],huella:[[0,aro(0,.3,.27,8,.24)],[0,aro(-.32,.6,.12,6)],[0,aro(-.11,.78,.13,6)],[0,aro(.13,.78,.13,6)],[0,aro(.33,.6,.12,6)]],copa:[[0,[[-.3,.96],[.3,.96],[.08,.5],[-.08,.5]]],[0,caja(-.04,.1,.04,.5)],[0,caja(-.24,.02,.24,.1)]],jarra:[['#e0a83a',caja(-.28,.02,.16,.72)],['#f4f0e2',caja(-.32,.7,.2,.94)],[0,[[.16,.2],[.4,.2],[.4,.32],[.16,.32]]],[0,[[.3,.2],[.4,.2],[.4,.62],[.3,.62]]],[0,caja(.16,.54,.4,.64)]],nota:[[0,aro(-.2,.16,.17,7,.13)],[0,aro(.3,.24,.17,7,.13)],[0,caja(-.1,.14,-.03,.92)],[0,caja(.4,.22,.47,1)],[0,[[-.1,.78],[.47,.86],[.47,1],[-.1,.92]]]],bola:[['#1b1c20',aro(0,.5,.46,12)],['#f1efe8',aro(0,.5,.22,10)],['#1b1c20',aro(0,.57,.075,6)],['#1b1c20',aro(0,.43,.085,6)]],
 rollo:[['#c98f4a',caja(-.46,.52,.46,.92)],['#8c3f5c',caja(-.46,.08,.46,.48)],['#f1efe8',aro(-.46,.72,.12,7,.2)],['#f1efe8',aro(-.46,.28,.12,7,.2)]],ovillo:[['#b0457a',aro(-.06,.46,.42,10)],['#d98ab0',[[-.38,.4],[.2,.76],[.26,.68],[-.34,.3]]],['#d98ab0',[[-.3,.2],[.3,.54],[.32,.44],[-.22,.12]]]],hoja:[['#4f8a45',[[-.42,.1],[-.3,.62],[.06,.92],[.44,.96],[.38,.5],[.06,.18]]],['#dfe9cf',[[-.44,.04],[-.38,.02],[.34,.84],[.3,.88]]]],pila:[['#1f2124',caja(-.44,.06,.44,.76)],['#c22f36',caja(-.44,.5,.44,.76)],['#a9adb0',caja(-.32,.76,-.14,.92)],['#a9adb0',caja(.14,.76,.32,.92)]],viga:[['#8f9599',caja(-.42,.78,.42,.96)],['#8f9599',caja(-.42,.04,.42,.22)],['#7a8084',caja(-.09,.22,.09,.78)]],rayo:[['#e8b92e',[[.08,1],[-.3,.46],[-.02,.46]]],['#e8b92e',[[-.08,.02],[.3,.58],[.02,.58]]]],cuchilla:[['#c9cdd0',caja(-.44,.3,.16,.84)],['#5a3a26',caja(.16,.6,.5,.78)]],
 lapiz:[['#d9a83a',[[-.34,.14],[-.18,0],[.42,.72],[.26,.86]]],['#2b2b2b',[[-.44,-.06],[-.18,0],[-.34,.14]]]]
}
const dibujoDe={drogueria:'cruz',panaderia:'pan',reposteria:'pan',asadero:'pollo',restaurante:'taza',comidas:'taza',celulares:'movil',peluqueria:'tijera',motos:'llanta',fruver:'fruta',ropa:'camisa',jeans:'camisa',calzado:'zapato',muebles:'sofa',colchones:'sofa',ferreteria:'martillo',maderas:'martillo',optica:'gafas',mascotas:'huella',licores:'copa',papeleria:'lapiz',unas:'tijera',bar:'jarra',rockola:'jarra',discoteca:'nota',billar:'bola',telas:'rollo',cortinas:'rollo',lanas:'ovillo',cubrelechos:'rollo',naturista:'hoja',baterias:'pila',llantas:'llanta',repuestos:'llanta',hierros:'viga',electricos:'rayo',carnes:'cuchilla'}
// ---------- Vestir la casa ----------
const azar=(a,k)=>{const h=Math.imul(a^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
const variantes=new Map()
const variante=(B,oficio)=>{const [pieza,negocio]=oficios[oficio],k=oficio;let m=variantes.get(B);if(!m)variantes.set(B,m=new Map());if(!m.has(k))m.set(k,{...B,locales:[[pieza,1]],suyos:avisosPropios(negocio),avisos:porNegocio[negocio]??B.avisos,local:localComercio,frente(c){frenteComercio(c);return false}});return m.get(k)}
/** El oficio rota con los metros de calle y con otro paso en cada acera: dos vecinos no venden lo mismo ni repiten tablero. */
const oficioEn=(l,turno,lado,i=0,t=turno+i*3)=>l[(t*5+lado*2+floor(t/l.length)*3)%l.length]
export function vestirComercio(q,{r,predio}){
 const ring=predio[3];let sitio=null,mejor=0
 for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],L=hypot(X-x,Z-z);if(L<2.2||L<=mejor)continue;const s=sitioEn((x+X)/2,(z+Z)/2);if(s){sitio=s;mejor=L}}
 if(!sitio)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 q.calle_alqueria=calle;q.puesto_alqueria=[metros,lado];q.turno_alqueria=((floor(metros/5.8)+lado*3)%5040+5040)%5040;q.lado_alqueria=lado
 // Manda la ficha de Catastro: donde hay comercio se abre local, y en una de cada cuatro de las demás también.
 q.comercio=azar(id,5)<(q.comercio?.97:.5)?1:0;delete q.oficio_alqueria;if(!q.comercio)return
 q.oficio_alqueria=oficioEn(l,q.turno_alqueria,lado);q.B=variante(q.B,q.oficio_alqueria);delete q.diseno
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 if(r()<.76){const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m;q.bajo=r()<.5&&!['tolete','tableta','laja','mosaico','juntaBlanca'].includes(m)?[m,c]:['panete',q.abajo]}
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z,-1);return c?calles[c].anden:undefined}
const tono=c=>parseInt(c.slice(1),16),sombra=(c,f)=>'#'+[1,3,5].map(i=>round(parseInt(c.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join('')
/** Tablero: caja, marco, dibujo del oficio y la palabra en trazos. s crece hacia la izquierda de quien mira. */
function tablero(c,s0,s1,y,h,o,[fondo,letra],texto,dibujo,estilo,abajo){
 if(hayPalabra(texto)&&!abajo)return tableroLamina(c,s0,s1,y,h,o,[fondo,letra],texto,dibujoPara(texto),[.4,.1,.3,.7][estilo])
 const {b,n,P,cara,col}=c,D=.12,S=(m,a,e,l,t,d=0)=>cara('solid',col(m),a,e,l,t,o+D+d);S(fondo,s0,s1,y,y+h);if(n<2)return
 const F=tono(sombra(fondo,.8));for(const q of [[P(s0,y,o),P(s0,y,o+D),P(s1,y,o+D),P(s1,y,o)],[P(s0,y+h,o+D),P(s0,y+h,o),P(s1,y+h,o),P(s1,y+h,o+D)],[P(s0,y,o),P(s0,y+h,o),P(s0,y+h,o+D),P(s0,y,o+D)],[P(s1,y,o+D),P(s1,y+h,o+D),P(s1,y+h,o),P(s1,y,o)]])b.face('solid',q,F)
 // Cuatro maneras de pintar el aviso: marco, franja de abajo, placa clara al centro o liso.
 if(estilo===1)for(const t of [y+.05,y+h-.09])S(letra,s0+.05,s1-.05,t,t+.04,.006);else if(estilo===2)S(letra,s0,s1,y,y+h*.17,.006);else if(estilo===3){S(sombra(fondo,.72),s0,s0+.22,y,y+h,.006);S(sombra(fondo,.72),s1-.22,s1,y,y+h,.006)}
 const w=s1-s0-.36-(estilo===3?.34:0),g=[.24,.17,.21,.26][estilo],{ancho,trazos}=palabra(texto,g,estilo===2?.18:0),con=dibujo&&w>1.9,H=min(h*(estilo===2?.5:.54),.62),hueco=con?H*1.5:0
 const doble=abajo&&w>2.6&&h>.7,kx=min(H*(doble?.86:1.06),(w-hueco)/ancho),ky=min(H*(doble?.8:1),kx*1.5),y0=y+h*(doble?.62:estilo===2?.56:.48)-ky/2,centro=(s0+s1)/2-hueco/2;if(ky<.1)return
 for(const q of trazos)b.face('solid',q.map(([a,e])=>P(centro-a*kx,y0+e*ky,o+D+.012)),tono(letra))
 if(doble){const p=palabra(abajo,.15),k=min(.13,(w-hueco)*.94/p.ancho);if(k>.055)for(const q of p.trazos)b.face('solid',q.map(([a,e])=>P(centro-a*k,y+h*(estilo===2?.21:.13)+e*min(.13,k*1.25),o+D+.012)),tono(letra))}
 if(con){const m=centro+ancho*kx/2+H*.85,e0=y+h*.5-H*.55;for(const [i,[k,p]] of dibujos[dibujo].entries())for(let j=1;j<p.length-1;j+=2){const q=[p[0],p[j],p[j+1],p[min(j+2,p.length-1)]];b.face('solid',(j+2>p.length-1?q.slice(0,3):q).map(([a,e])=>P(m-a*H*1.05,e0+e*H*1.05,o+D+.012+i*.004)),tono(k||letra))}}
}
// ---------- Vitrinas: el fondo del local y lo que vende. s, centro; W, ancho; y, piso. ----------
const deOficio={panaderia:'t2',reposteria:'t2',drogueria:'t3',peluqueria:'t4',unas:'t4',celulares:'t6',optica:'gr_optica',papeleria:'t5',miscelanea:'t8',ropa:'t1',jeans:'t1',calzado:'gr_calzado',restaurante:'t9',comidas:'t9',fruver:'t7',viveres:'t0',licores:'gr_bar',muebles:'gr_muebles',colchones:'gr_colchones',telas:'gr_telas',cortinas:'gr_cortinas',cubrelechos:'gr_colchones',lanas:'gr_merceria',bar:'gr_bar',rockola:'gr_bar'}
const surtido=['#b8433a','#d9b13c','#3f7d4c','#2f5f94','#e6e2d6','#c4662f','#7a4b86','#4a4e54']
export function vitrina(c,oficio,s,W,y,id,texto){
 // Lo que dice el tablero tiene su vitrina en las láminas de comercio: repisas con mercancía legible y una sola cara. Lo que no, se dibuja aquí.
 const pieza=vitrinaPara(texto,id,deOficio[oficio]);if(pieza)return ponerVitrina(c,pieza,s,y,c.lejos+.012,W,2.3,id)
 const {n,cara,poner,col,lejos:o}=c,A=2.3,cerca=n===2,Q=(k,a,e,l,h,d=.012)=>cara('solid',col(k),s+a,s+e,y+l,y+h,o+d),Z=(p,a,l,w,h,d=.02)=>poner(p,s+a,y+l,o+d,w,h),R=W/2-.06
 const fondo=k=>{Q(k,-W/2,W/2,0,A);if(cerca){Q('#8d9194',-W/2,W/2,A-.16,A,.03);Q('#fff4d8',-R*.7,R*.7,A-.24,A-.19,.03);for(const e of [-W/2,W/2-.06])Q('#8d9194',e,e+.06,0,A,.03)}}
 // Fila de cajitas de colores entre l y h.
 const fila=(l,h,m,k=surtido,d=.03,a=-R,e=R)=>{for(let i=0;i<m;i++){const g=(e-a)/m,z=azar(id,i*7+round(l*10));Q(k[floor(z*k.length)],a+i*g+g*.08,a+(i+1)*g-g*.08,l,l+(h-l)*(.72+.28*azar(id,i+round(l*20))),d)}}
 const mostrador=(k,t,h=.92)=>{Q(k,-R,R,0,h,.05);Q(t,-R-.02,R+.02,h,h+.06,.06)},repisas=(l,k='#6d5a44')=>{if(cerca)for(const t of l)Q(k,-R,R,t-.05,t,.028)}
 switch(oficio){
  case 'carnes':Z('ca_carnes',0,0,W,A);return
  case 'asadero':Z('ca_asadero',0,0,W,A);return
  case 'ferreteria':case 'electricos':Z('ca_ferreteria',0,0,W,A);return
  case 'motos':Z('ca_taller',0,0,W,A);if(cerca)fila(1.98,2.1,8,['#c22f36','#2f5f94','#d9b13c','#e6e2d6'],.03);return
  case 'granos':{fondo('#4a4036');Z('ca_estantes',0,1.25,W*.94,.92);if(!cerca){Q('#c9b48a',-R,R,.05,.8,.03);return}const m=max(3,round(W/.58));for(let i=0;i<m;i++){const a=-R+(i+.5)*2*R/m;Z('ca_costal',a,.02,2*R/m-.02,.86,.045);Q(['#d9c48a','#8a3f2c','#e6e0cc','#5c3a28','#c9a04a'][i%5],a-.19,a+.19,.78,.9,.055)}return}
  case 'costales':{fondo('#514a40');for(let j=0;j<(cerca?6:2);j++){const g=cerca?.32:.95;fila(.05+j*g,.05+j*g+g*.95,cerca?4:2,['#d8d2c0','#b9b09a','#2f5f94','#b8433a','#2f6b45','#e2dcc8'],.03)}return}
  case 'mascotas':fondo('#b9cfc4');Z('ca_estantes',-W*.2,.9,W*.54,1.28);Z('ca_colgados',W*.29,.9,W*.36,1.28);if(cerca){mostrador('#e9e6de','#3f7d6c');for(let i=0;i<4;i++){const a=-R+(i+.5)*R/2;Q(['#c4662f','#2f5f94','#3f7d4c','#b8433a'][i],a-.17,a+.17,.05,.62,.07);Q('#e6e2d6',a-.11,a+.11,.24,.44,.075)}}return
  case 'discoteca':{
   fondo('#17181c');const p=min(1.7,W*.55);Q('#2b2c31',-p/2,p/2,.02,2.15,.03);Q('#c9a24e',-.02,.02,.05,2.1,.045);if(!cerca)return
   for(const e of [-1,1]){Q('#c9a24e',e*.14-.03,e*.14+.03,.85,1.25,.06);Q('#8f1f2b',e*(p/2+.09)-.05,e*(p/2+.09)+.05,0,2.2,.05)}
   const a=(W-p)/2-.35;if(a>.5)for(const [e,k,t] of [[-1,'#5b2f86','#f0c84a'],[1,'#b0245c','#f1efe8']]){const m=e*(p/2+.22+a/2);Q(k,m-a/2,m+a/2,.7,1.95,.03);Q(t,m-a*.36,m+a*.36,1.62,1.78,.04);Q(t,m-a*.3,m+a*.3,1.4,1.46,.04);Q(t,m-a*.3,m+a*.3,.86,.98,.04)}
   Q('#6fc7e0',-p/2-.1,p/2+.1,2.18,2.22,.05);return}
  case 'billar':{
   fondo('#2a3a33');const m=max(1,floor(W/1.9));for(let i=0;i<m;i++){const a=-R+(i+.5)*2*R/m,g=min(.82,R/m-.08);Q('#5a3a24',a-g,a+g,.62,.86,.05);Q('#2f8a5a',a-g+.06,a+g-.06,.86,.93,.052);if(!cerca)continue
     for(const e of [-g+.1,g-.22])Q('#4a2f1c',a+e,a+e+.12,0,.62,.05);Q('#e6c45a',a-.36,a+.36,1.62,1.74,.05);Q('#3a3d40',a-.01,a+.01,1.74,2.12,.05);for(const [e,k] of [[-.3,'#b8332c'],[.05,'#f1efe8'],[.32,'#e0b02e']])Q(k,a+e-.035,a+e+.035,.93,1,.06)}
   if(cerca)for(let i=0;i<5;i++)Q('#a9743f',R-.36+i*.06,R-.34+i*.06,.95,2,.03);return}
  case 'naturista':{fondo('#dfe5cf');Z('ca_estantes',0,.95,W*.92,1.2);if(!cerca)return;mostrador('#7a9a5c','#e9e6de');for(let i=0;i<4;i++){const a=-R+(i+.5)*R/2;Q(['#c98a2c','#4f8a45','#e9e6de','#8a4f2c'][i],a-.09,a+.09,.98,1.2,.07);Q('#3a3d40',a-.06,a+.06,1.2,1.25,.07)}return}
  case 'hierros':{fondo('#5a5d5f');if(!cerca){Q('#8f9599',-R,R,.3,.7,.03);Q('#7a4a34',-R,R,1.1,1.5,.03);return}
   for(const [j,l] of [.18,.52,.86,1.2].entries())for(let i=0;i<4;i++)Q(['#8f9599','#6d7276','#7a4a34','#a9adb0'][(i+j)%4],-R,R*(.3+.12*((i*3+j)%4)),l+i*.065,l+i*.065+.045,.03+i*.004)
   for(const e of [-R+.12,R*.1])Q('#d9a52c',e,e+.07,0,1.62,.055);for(let i=0;i<7;i++)Q(i%2?'#8f9599':'#7a4a34',R*.72+i*R*.04,R*.72+i*R*.04+.035,.05,1.75+.05*(i%3),.04);return}
  case 'baterias':case 'llantas':case 'repuestos':{
   Z('ca_taller',0,0,W,A);if(!cerca)return
   if(oficio==='baterias'){const m=max(4,round(W*2.2));for(const l of [.1,.5])for(let i=0;i<m;i++){const a=-R+i*2*R/m;Q('#1f2124',a+.03,a+2*R/m-.03,l,l+.28,.05);Q(['#c22f36','#d9b13c','#2f7d45'][(i+round(l*2))%3],a+.03,a+2*R/m-.03,l+.18,l+.28,.056);for(const e of [.28,.62])Q('#b9bdc0',a+2*R/m*e,a+2*R/m*(e+.12),l+.28,l+.32,.05)}}
   else if(oficio==='llantas'){const m=max(2,round(W/.85));for(let i=0;i<m;i++)Z('bca_llanta',-R+(i+.5)*2*R/m,.02,.78,.78,.06)}
   else fila(1.98,2.1,8,['#c22f36','#2f5f94','#d9b13c','#e6e2d6'],.03)
   return}
  case 'maderas':{fondo('#5a4c3c');const m=cerca?8:3;for(let i=0;i<m;i++){const a=-R+i*2*R/m;Q(['#b98a54','#a06f3c','#c9a06a','#8a5a34'][i%4],a+.03,a+2*R/m-.05,.05,1.4+.7*azar(id,i),.03)}if(cerca)Z('ca_ferreteria',0,0,.01,.01);return}
 }
}
const nocturno=new Set(['bar','discoteca','rockola','billar'])
/** Letrero saliente: caja angosta de canto a la calle con la palabra de arriba abajo, por las dos caras. */
function canto(c,s,y,o,[fondo,letra],texto){
 const {b,P}=c,g=[...texto.normalize('NFD')].reduce((l,k)=>/[\u0300-\u036f]/.test(k)?(l[l.length-1]+=k,l):[...l,k],[]),A=.34,H=min(2.1,g.length*A+.2),a=H/g.length,W=.52,F=tono(fondo),L=tono(letra),q=(m,p)=>b.face('solid',p,m)
 // Quien mira desde el lado de s creciente tiene la calle a su derecha.
 for(const d of [-1,1]){
  const S=s+d*.07,Q=(e,l)=>P(S,l,e),f=[Q(o,y),Q(o,y+H),Q(o+W,y+H),Q(o+W,y)];q(F,d>0?f:f.reverse())
  for(const [i,k] of g.entries())for(const t of palabra(k,.2).trazos){const p=t.map(([e,l])=>P(S+d*.012,y+H-(i+.82)*a+l*a*.62,o+W/2+d*e*a*.7));q(L,p)}
 }
 q(F,[P(s+.07,y,o+W),P(s+.07,y+H,o+W),P(s-.07,y+H,o+W),P(s-.07,y,o+W)]);q(F,[P(s+.07,y+H,o),P(s-.07,y+H,o),P(s-.07,y+H,o+W),P(s+.07,y+H,o+W)]);q(F,[P(s-.07,y,o),P(s+.07,y,o),P(s+.07,y,o+W),P(s-.07,y,o+W)])
}
const cortinas=['c0','c2','c0','c4','c5']
// Primer piso completo: puerta de la casa, uno a cuatro locales, tableros y toldos.
function primerPiso(c,grande){
 const {q,n,L,vuelo,pisos,x,z,u,v,id,poner,losa,cara,col,b,P,andenEn,cotas:{ANDEN}}=c,C=calles[q.calle_alqueria],l=C.rubros.split(' ')
 const puerta=!grande&&L>4.4,m=max(1,min(grande?6:4,round((L-(puerta?1.2:.2))/(grande?5.6:3.8)))),w=(L-(puerta?1.25:.16))/m,izquierda=azar(id,9)<.5,s00=puerta&&!izquierda?1.2:.08
 const sube=vuelo>0||pisos>1,o=vuelo+.05,h=sube?.82:.6,y=(sube?2.54:2.42)
 if(puerta){const s=izquierda?L-.62:.62,Y=ANDEN+andenEn(s);poner(q.puerta,s,Y,c.lejos,.95,2.15);if(n===2)losa(s-.55,s+.55,Y-.02,.1,.26,col('#ffffff'),'cemento')}
 for(let i=0;i<m;i++){
  const s0=s00+i*w,s=s0+w/2,W=min(4.4,w-.16),e=oficioEn(l,q.turno_alqueria,q.lado_alqueria,i),j=azar(id,17+i),Y=ANDEN+andenEn(s),[,negocio,...nombres]=oficios[e],texto=nombres[(floor((q.turno_alqueria+i)/3)+(id&1))%nombres.length]
  if(j<C.cierra)poner(cortinas[floor(azar(id,23+i)*5)],s,Y,c.lejos+(grande?.04:0),W,2.3)
  else{
   // Si la vitrina no es una tienda abierta de la lámina común, una queda detrás: por ella sabe casasCalle.js que el local abre.
   if(n===2&&!/^t\d/.test(vitrinaPara(texto,0,deOficio[e])))poner('t0',s,Y,c.lejos+(grande?.03:0),W,2.25);vitrina(grande?{...c,lejos:c.lejos+.04}:c,e,s,W,Y,id+i*131,texto)
   if(n===2&&j>.52){const k=(C.toldo??q.B.toldos)[floor(azar(id,31+i)*(C.toldo??q.B.toldos).length)],a=s-W/2,f=s+W/2,D=1.05,t=Math.floor(azar(id,37+i)*2)?sombra(k,1):N,K=max(3,round(W/.5));
    for(let g=0;g<K;g++){const p=a+(f-a)*g/K,r=a+(f-a)*(g+1)/K,T=col(g%2?t:k),R=[P(p,Y+2.34,.06),P(p,Y+2.04,D),P(r,Y+2.04,D),P(r,Y+2.34,.06)];b.face('solid',[R[1],R[0],R[3],R[2]],T);cara('solid',T,p,r,Y+1.88,Y+2.04,D)}
    b.face('solid',[P(a,Y+2.33,.06),P(a,Y+2.03,D),P(f,Y+2.03,D),P(f,Y+2.33,.06)],col(k).multiplyScalar(.5))}
  }
  const comun=porNegocio[negocio]?.[0];if(n===2&&comun&&!i)poner(comun,s,y+.12,o+.02,1,.3)
  tablero(c,s0+.04,s0+w-.04,y,h,o,C.tableros[(q.turno_alqueria+i)%C.tableros.length],texto,dibujoDe[e],floor(azar(id,43+i)*4),!i&&azar(id,53)<.34?renglon[e]:null)
  if(n===2&&!i&&!grande&&pisos>1&&saliente[e]&&azar(id,59)<C.barra)canto(c,izquierda?.42:L-.42,ANDEN+3.55,vuelo+.06,C.tableros[(q.turno_alqueria+1)%C.tableros.length],saliente[e])
  // Los bares llevan una línea de luz bajo el tablero, prendida también de noche.
  if(n===2&&nocturno.has(e))b.face('warm',[P(s0+.12,y-.07,o+.1),P(s0+.12,y-.035,o+.1),P(s0+w-.12,y-.035,o+.1),P(s0+w-.12,y-.07,o+.1)],col('#ffffff'),[0,0,0,1,1,1,1,0])
 }
 // Aviso grande sobre el segundo piso, en las casas que son un solo negocio.
 if(!grande&&pisos>2&&L>4.2&&azar(id,41)<C.valla){const e=q.oficio_alqueria;tablero(c,.14,L-.14,3.72,1.55,vuelo+.03,C.tableros[(q.turno_alqueria+2)%C.tableros.length],oficios[e][2],dibujoDe[e],1)}
}
// Cualquier frente que dé a la calle, aunque la casa sea de esquina y su lado largo mire a la otra.
const miCalle=c=>c.q.calle_alqueria&&c.q.oficio_alqueria&&c.n&&c.L>=2.4&&calleEn(c.x+c.u*c.L/2,c.z+c.v*c.L/2,1)===c.q.calle_alqueria
/** Gancho «local» de la receta: arma el primer piso y devuelve true. En las demás casas sigue el común. */
export function localComercio(c){
 if(!c.q.oficio_alqueria||!c.n)return false
 // Por la calle de al lado la casa va cerrada: el aviso común no sabría qué se vende adentro.
 if(!miCalle(c)){c.q.comercio=0;return false}
 primerPiso(c,false);return true
}
// Los bloques y bodegas traen su fachada repetida: los locales van por delante.
export function frenteComercio(c){if((c.q.tipo==='bloque'||c.q.tipo==='bodega')&&miCalle(c))primerPiso(c,true)}
/** Suma el comercio a una receta sin tocar lo que ya hace. Cada casa de estas calles lleva sus propios ganchos: así se puede envolver
 *  la misma receta desde varios módulos y en cualquier orden. */
export const conComercio=B=>({...B,vestir(q,c){B.vestir?.call(this,q,c);vestirComercio(q,c)},andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
