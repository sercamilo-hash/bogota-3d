// Calles comerciales de Los Mártires, cada una con su oficio: las litografías y papelerías del Ricaurte (Carreras 27 a 29 y Calles 10 y 11),
// las llantas de la Calle 8, el calzado y la ropa de la Calle 9, las dotaciones de la Carrera 24, los herrajes de la Carrera 22 y la Calle 12,
// las hierbas alrededor de Samper Mendoza, el pescado y las carnes de la Calle 22 y la Carrera 24, el comercio de Cundinamarca, el de Santa
// Isabel y El Vergel, y los hoteles de la Calle 24 en Quinta Paredes. Las casas son las de casasPopulares.js; aquí se decide qué cambia en
// las que dan a estas calles. El oficio sale del mapa donde lo hay; si no, rota con los metros de calle. Lo que se ve por la puerta es
// siempre lo que dice el tablero, y los tableros dicen el oficio, no negocios de verdad. Trazo, oficios y gente: source/martires/comercio.mjs.
// El motor (letras, tableros y frente) es el mismo de campinComercio.js.
import {porNegocio} from './casasBase.js'
import {piezas} from './casasPiezas.js'
import {ejes,oficiosMapa,locales} from './martiresComercioDatos.js'
import {hayPalabra,vitrinaPara,ponerVitrina,dibujoPara,tablero as tableroLamina,encendida,anotarCalles,azar} from './narinoVitrinas.js'
const {min,max,floor,round,hypot,sin,cos,PI}=Math,N='#f1efe8'
// Cada calle: acabados de los pisos altos, del primero, tableros [fondo, letra, detalle], toldos, andén, parte de avisos grandes, parte
// con toldo y oficios en orden. denso: parte de casas que tienen local aunque Catastro no lo diga.
const calles={
 // Ricaurte: ladrillo de tres pisos con franja de concreto, locales azules y amarillos y tableros corridos de imprenta.
 ricaurte:{denso:.72,ancho:3.4,alto:[['tolete','#f2e6dc'],['tolete','#ffffff'],['tolete','#e6dcd4'],['graniplast','#b3b0a4'],['tableta','#ffffff'],['panete','#d9d2bf'],['panete','#4d6a88']],bajo:['#2a56a5','#d8b12c','tolete','#d3cdbd','#2d3a45','laja','#7a2d34'],toldos:['#a8332e','#54739a','#39424a'],valla:.16,toldo:.12,anden:'cemento',
  tableros:[['#1d4f9c',N,'#f0c81e'],['#f0c81e','#1c1d20','#1d4f9c'],['#1b2a4a',N,'#d8651f'],['#eceae2','#1d4f9c','#c2272d'],['#c2272d',N,'#f3dc8a'],['#1c1d20','#f0c81e',N],['#eceae2','#1c1d20','#2f8f96'],['#2f8f96',N,'#f0c81e']],rubros:'litografia papel litografia empaques avisos litografia comida tintas litografia papel empaques papeleria litografia tienda avisos litografia empaques cafe'},
 // Calle 8: talleres bajos de colores fuertes, cortinas anchas y arrumes de llantas.
 llantas:{denso:.56,ancho:3.6,alto:[['panete','#d9c98f'],['tolete','#ffffff'],['panete','#3f8a5c'],['graniplast','#a9adae'],['panete','#c4683a'],['tolete','#f2e6dc'],['panete','#8d959b']],bajo:['#d8c27a','#6d2f34','#2f6b4c','#39424a','#c4683a','#2d4f7a'],toldos:['#54739a','#a8483e'],valla:.18,toldo:.08,anden:'cemento',
  tableros:[['#f0c81e','#1c1d20','#b32a25'],['#1c1d20','#f0c81e','#b32a25'],['#b32a25',N,'#f0c81e'],['#1d4f9c',N,'#f0c81e'],['#eceae2','#b32a25','#1c1d20'],['#0f6a4a','#f3dc3a',N]],rubros:'rines rines taller repuestos rines frenos rines comida taller rines electricos rines tienda exostos rines latoneria'},
 // Calle 9: edificios claros de tres pisos con almacenes de zapato y ropa, y ventas de sombrilla.
 calzado:{denso:.58,ancho:3.4,alto:[['panete','#d8d4c8'],['graniplast','#c6c1b2'],['tableta','#ffffff'],['panete','#b7bcbc'],['tolete','#ffffff'],['graniplast','#8d9297'],['panete','#e3dcc6']],bajo:['laja','#a8332e','#4a4d52','tableta','#d3cdbd'],toldos:['#a8332e','#2f4a6b','#5d8262'],valla:.14,toldo:.3,anden:'tablon',
  tableros:[['#c2272d',N,'#f3dc8a'],['#24262a',N,'#c2272d'],['#3f9a4f',N,'#f0c81e'],['#eceae2','#c2272d','#24262a'],['#27508c',N,'#f0c81e'],['#5b3a7c',N,'#f0c81e'],['#f0c81e','#24262a','#c2272d']],rubros:'calzado moda calzado bolsos calzado comida moda calzado miscelanea calzado dotacion celulares calzado moda tienda'},
 // Carrera 24: dotaciones, máquinas de coser y botas de trabajo, en casas de dos pisos.
 dotacion:{denso:.6,ancho:3.4,alto:[['tolete','#f2e6dc'],['panete','#d5cdb8'],['graniplast','#a9adae'],['tolete','#ffffff'],['panete','#7f95a3'],['tableta','#fff1e4']],bajo:['#39424a','laja','tolete','#c9a02c','#d3cdbd'],toldos:['#2f4a6b','#c99a52','#a8483e'],valla:.12,toldo:.24,anden:'cemento',
  tableros:[['#d8651f',N,'#1c1d20'],['#1b2a4a','#f0c81e',N],['#eceae2','#1b2a4a','#d8651f'],['#24262a',N,'#d8651f'],['#2f6b3e',N,'#f3dc8a'],['#f0c81e','#1b2a4a','#c2272d']],rubros:'dotacion moda dotacion costura repuestos dotacion comida calzado dotacion ferreteria moda tienda dotacion rines avisos'},
 // Carrera 22 y Calle 12: fachadas de ladrillo con franjas blancas, bodegas de lámina, tornillos y cerraduras.
 herrajes:{denso:.62,ancho:3.4,alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['juntaBlanca','#ffffff'],['graniplast','#b9b4a8'],['panete','#5f9a86'],['tableta','#ffffff'],['panete','#cfc6ae']],bajo:['tolete','#39424a','#d3cdbd','laja','#2d4f7a'],toldos:['#5d8262','#54739a','#a8483e'],valla:.1,toldo:.14,anden:'cemento',
  tableros:[['#27508c',N,'#f0c81e'],['#eceae2','#27508c','#c2272d'],['#b32a25',N,'#f3dc8a'],['#24262a','#d8651f',N],['#d8651f',N,'#24262a'],['#4f5a5e',N,'#f0c81e']],rubros:'herrajes ferreteria aceros herrajes comida ferreteria aceros herrajes tienda ferreteria repuestos herrajes empaques aceros cafe'},
 // Alrededor de la plaza de las hierbas: muros verdes, margaritas y matas en la puerta.
 hierbas:{denso:.5,ancho:3,alto:[['panete','#7f9f6a'],['panete','#d8d2bf'],['tolete','#ffffff'],['panete','#b98a5a'],['pelado','#e4e0d8'],['tolete','#f2e6dc'],['panete','#8fa9a0']],bajo:['#4f7a4a','#6d4b38','tolete','#c9b27a','#3f6650'],toldos:['#4f7a55','#3a3d40','#c99a52'],valla:.06,toldo:.5,anden:'cemento',
  tableros:[['#2f6b3e',N,'#f0c81e'],['#eceae2','#2f6b3e','#b32a25'],['#6d3b28','#f3dc8a',N],['#c9b27a','#2f4a2c','#6d3b28'],['#24262a','#8fc06a',N],['#6b4f86',N,'#f3dc8a']],rubros:'hierbas flores hierbas velas hierbas fruver comida hierbas velas tienda hierbas flores hierbas queso'},
 // Calle 22 y Carrera 24: pescaderías, famas y neveras, entre depósitos.
 pescado:{denso:.62,ancho:3.2,alto:[['panete','#d3dbdd'],['tolete','#ffffff'],['tableta','#ffffff'],['graniplast','#b9bec0'],['panete','#8fb0bd'],['tolete','#f2e6dc']],bajo:['tableta','#2d6a8a','#d3cdbd','#a8332e','laja'],toldos:['#2f6f94','#a8332e','#54739a'],valla:.1,toldo:.32,anden:'cemento',
  tableros:[['#1f6f9c',N,'#f0c81e'],['#eceae2','#1f6f9c','#c2272d'],['#c2272d',N,'#f3dc8a'],['#1b2a4a',N,'#5aa1cc'],['#f0c81e','#c2272d','#1c1d20'],['#0f6a6a',N,'#f3dc8a']],rubros:'pescado carnes pescado tienda carnes pescado comida queso pescado fruver ferreteria pescado carnes repuestos'},
 // Cundinamarca: casas de tres pisos con víveres, carnes y repuestos de carro.
 cundinamarca:{denso:.5,ancho:3.2,alto:[['tolete','#ffffff'],['panete','#d5cdb8'],['tableta','#fff1e4'],['graniplast','#b3b0a4'],['panete','#a35a4c'],['tolete','#f2e6dc'],['panete','#8fa0ab']],bajo:['laja','tableta','#5f4a42','tolete','#39424a'],toldos:['#a8483e','#54739a','#5d8262'],valla:.08,toldo:.36,anden:'baldosa',
  tableros:[['#2f6b3e',N,'#f3dc8a'],['#c2272d',N,'#f3dc8a'],['#eceae2','#c2272d','#27508c'],['#27508c',N,'#f0c81e'],['#f0c81e','#24262a','#c2272d'],['#24262a',N,'#d8b24a']],rubros:'tienda carnes repuestos comida panaderia fruver drogueria repuestos tienda carnes peluqueria comida taller queso papeleria miscelanea'},
 // Santa Isabel, Veraguas y El Vergel: edificios bajos de fachaleta con antejardín duro, panaderías y servicios.
 isabel:{denso:.42,ancho:3.2,alto:[['tableta','#ffffff'],['panete','#e0dac8'],['tolete','#ffffff'],['graniplast','#c9c4b6'],['panete','#a9bccb'],['tolete','#f2e6dc'],['panete','#efece2']],bajo:['tableta','laja','tolete','#6d4b38'],toldos:['#5d8262','#a8483e','#54739a'],valla:.05,toldo:.36,anden:'tablon',
  tableros:[['#27508c',N,'#f0c81e'],['#6d3b28','#f3dc8a',N],['#eceae2','#27508c','#c2272d'],['#2f6b3e',N,'#f3dc8a'],['#c2272d',N,'#f3dc8a'],['#e8e4d8','#6d3b28','#2f6b3e'],['#6b2f4f',N,'#f3dc8a']],rubros:'panaderia tienda drogueria comida peluqueria papeleria cafe ferreteria carnes miscelanea fruver optica lavanderia bar celulares taller'},
 // Calle 24, frente a la feria: hoteles, restaurantes y cafés en casas de ladrillo.
 feria:{denso:.62,ancho:3.2,alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['panete','#efe9da'],['tableta','#ffffff'],['graniplast','#8d9297'],['panete','#3b4148'],['juntaBlanca','#ffffff']],bajo:['laja','#3a3d42','tableta','tolete','#6d4b38'],toldos:['#7a2d28','#24262a','#39584a'],valla:.06,toldo:.36,anden:'tablon',
  tableros:[['#1b2a4a','#e9d9a0',N],['#24262a',N,'#d8b24a'],['#7a2d28','#f3dc8a',N],['#eceae2','#1b2a4a','#d8b24a'],['#39584a','#f3dc8a',N],['#d8651f',N,'#24262a']],rubros:'hotel comida hotel cafe hotel comidarapida hotel tienda comida hotel drogueria hotel bar hotel lavanderia'}
}
// Lo que se ve al entrar (una pieza de lámina, o un dibujo de aquí si empieza por «+»), el negocio de casasBase.js que saca su mercancía
// al andén, su dibujo, lo que dice el tablero y las líneas chicas de abajo.
const oficios={
 repuestos:['+repuestos','llantas','pinon',['REPUESTOS','AUTOPARTES','PARTES','CAJAS','MOTORES'],['FILTROS Y CORREAS','CAJAS Y MOTORES','EMPAQUES','GENUINOS']],
 exostos:['+exostos','llantas','tubo',['EXOSTOS','MOFLES','SILENCIADORES'],['CATALIZADORES','SOLDADURA']],
 frenos:['+frenos','llantas','disco',['FRENOS','RESORTES','SUSPENSIÓN','FRENOS Y EJES'],['BANDAS Y PASTILLAS','AMORTIGUADORES','EJES Y DIRECCIÓN']],
 lujos:['+lujos','llantas','volante',['LUJOS','ACCESORIOS','CAR AUDIO','ALARMAS'],['TAPETES Y CARPAS','SONIDO Y LUCES']],
 rines:['+rines','llantas','rueda',['RINES','LLANTAS','RINES Y LLANTAS'],['BALANCEO','MONTALLANTAS']],
 vidrios:['+vidrios',null,'cristal',['VIDRIOS','POLARIZADOS','ESPEJOS','PANORÁMICOS'],['PELÍCULA DE SEGURIDAD','LUNAS']],
 forros:['+forros',null,'silla',['FORROS','TAPICERÍA','COJINERÍA'],['TECHOS Y ALFOMBRAS','CUERO']],
 electricos:['+electricos',null,'rayo',['ELÉCTRICOS','BATERÍAS','RADIADORES','LUCES'],['ALTERNADORES','FAROLAS Y STOPS']],
 latoneria:['+taller','llantas','llave',['LATONERÍA Y PINTURA','PINTURA AL HORNO'],['ENDEREZADA','PULIDA']],
 taller:['+taller','llantas','llave',['TALLER','MECÁNICA','MOTORES','SERVITECA'],['CAMBIO DE ACEITE','DIAGNÓSTICO']],
 comida:['t9','comida','olla',['RESTAURANTE','ALMUERZOS','PARRILLA','ASADERO'],['MENÚ DEL DÍA','DOMICILIOS']],
 comidarapida:['t9','comida','olla',['HAMBURGUESAS','PIZZA','AREPAS','EMPANADAS','PERROS'],['DOMICILIOS']],
 bar:['gr_bar',null,'copa',['BAR','CERVEZA','LICORES','LA ROCKOLA','CANTINA'],['MÚSICA EN VIVO','COCTELES']],
 cafe:['t2','panaderia','taza',['CAFÉ','ONCES','HELADERÍA','TÉ Y CAFÉ'],['DESAYUNOS']],panaderia:['t2','panaderia','pan',['PANADERÍA','PASTELERÍA','PAN CALIENTE'],['TORTAS','DESAYUNOS']],
 drogueria:['t3','drogueria','cruz',['DROGUERÍA','FARMACIA','DROGAS'],['INYECTOLOGÍA','DOMICILIOS']],peluqueria:['t4','peluqueria','poste',['PELUQUERÍA','BARBERÍA','UÑAS Y CEJAS'],['CORTE Y COLOR']],
 papeleria:['t5','papeleria','lapiz',['PAPELERÍA','FOTOCOPIAS','IMPRESIONES'],['EMPASTES','PLANOS']],celulares:['t6','celulares','celular',['CELULARES','TECNOLOGÍA'],['SERVICIO TÉCNICO']],
 fruver:['t7','fruver','fruta',['FRUVER','FRUTAS Y VERDURAS'],['JUGOS']],miscelanea:['t8','miscelanea','globo',['VARIEDADES','REGALOS','PIÑATERÍA'],['TODO HOGAR']],
 tienda:['t0','tienda','bolsa',['MINIMERCADO','AUTOSERVICIO','CIGARRERÍA','VÍVERES'],['RANCHO Y LICORES']],moda:['t1','moda','gancho',['ROPA','MODA','JEANS'],['DAMAS Y CABALLEROS']],
 deportes:['t1','moda','gancho',['CAMISETAS','DEPORTES','UNIFORMES'],['ESTAMPADOS']],ferreteria:['ca_ferreteria','ferreteria','llave',['FERRETERÍA','PINTURAS','CERRAJERÍA'],['ELÉCTRICOS','PLOMERÍA']],
 carnes:['ca_carnes','carnes','res',['CARNES','CARNES FINAS'],['POLLO Y HUEVOS']],bolsos:['gr_cueros',null,'bolsa',['BOLSOS','MARROQUINERÍA','MALETAS'],['CUERO','REPARACIONES']],calzado:['gr_calzado',null,'bolsa',['CALZADO','ZAPATOS'],['REPARACIÓN']],
 optica:['gr_optica',null,'gafas',['ÓPTICA','GAFAS','LENTES'],['EXÁMENES']],bicicletas:['+rines',null,'rueda',['BICICLETAS','CICLO TALLER'],['ACCESORIOS']],lavanderia:['+lavanderia',null,'globo',['LAVANDERÍA','LAVASECO'],['PLANCHADO']],flores:['+flores',null,'hoja',['FLORISTERÍA','FLORES','ROSAS'],['ARREGLOS Y RAMOS','AL POR MAYOR']],
 litografia:['+litografia',null,'rodillo',['LITOGRAFÍA','IMPRENTA','IMPRESORES','ARTES GRÁFICAS','OFFSET'],['PLEGABLES Y VOLANTES','TALONARIOS','GRAN FORMATO','ENCUADERNACIÓN']],papel:['+papel',null,'pliego',['PAPELES','CARTULINAS','RESMAS','PAPEL Y CARTÓN'],['BOND Y PROPALCOTE','CORTE A MEDIDA']],
 tintas:['+tintas',null,'gota',['TINTAS','INSUMOS GRÁFICOS','PLANCHAS'],['OFFSET Y SCREEN']],empaques:['+empaques',null,'caja',['EMPAQUES','CAJAS','TROQUELES','BOLSAS'],['CARTÓN CORRUGADO','PLASTIFICADO','TROQUELADO']],
 avisos:['+avisos',null,'estrella',['AVISOS','ESTAMPADOS','TROFEOS','SELLOS'],['ACRÍLICO Y NEÓN','PUBLICIDAD']],herrajes:['+herrajes','ferreteria','llave',['HERRAJES','TORNILLOS','CERRADURAS','RODAMIENTOS'],['BISAGRAS Y CHAPAS','AL POR MAYOR']],
 aceros:['+aceros',null,'tubo',['LÁMINAS','HIERROS','ACEROS','TUBERÍA'],['CORTE Y DOBLEZ','PERFILES']],hierbas:['+hierbas',null,'hoja',['HIERBAS','AROMÁTICAS','PLANTAS','YERBATERÍA'],['MEDICINALES','RAMAS Y BAÑOS']],
 velas:['+velas',null,'vela',['VELAS','ESENCIAS','INCIENSO'],['VELONES Y VELADORAS']],pescado:['+pescado',null,'pez',['PESCADERÍA','PESCADOS','MARISCOS'],['BAGRE Y MOJARRA','TRUCHA Y CAMARÓN']],queso:['+queso',null,'queso',['QUESOS','LÁCTEOS','HUEVOS Y QUESO'],['CUAJADA Y DOBLE CREMA']],
 dotacion:['t1','moda','gancho',['DOTACIONES','UNIFORMES','OVEROLES'],['BOTAS Y GUANTES','SEGURIDAD INDUSTRIAL']],costura:['+costura',null,'gancho',['MÁQUINAS DE COSER','HILOS','INSUMOS DE CONFECCIÓN'],['REPUESTOS Y AGUJAS']],hotel:['+hotel',null,'cama',['HOTEL','HOSPEDAJE','HOSTAL','SUITES'],['HABITACIONES','DESAYUNO INCLUIDO']]
}
for(const k in oficios)oficios[k]={ve:oficios[k][0],saca:oficios[k][1],dibujo:oficios[k][2],dice:oficios[k][3],chico:oficios[k][4]}
// Avisos pintados de las láminas que dicen lo mismo que el oficio: van en parte de los tableros.
for(const [k,l] of Object.entries({repuestos:'an_a4 ca_a_llantas1',latoneria:'an_a5',rines:'an_a6',vidrios:'ca_a_ferreteria3',taller:'ca_a_llantas0 an_a5 an_a6',bicicletas:'ca_a_llantas2',comida:'an_a0 ca_a_comida0 ca_a_comida2 ca_a_comida5',comidarapida:'ca_a_comida1 ca_a_comida3 ca_a_comida4',
 cafe:'an_a7',panaderia:'ca_a_panaderia0 ca_a_panaderia1 ca_a_panaderia2',drogueria:'ca_a_drogueria0',optica:'ca_a_drogueria1',peluqueria:'ca_a_peluqueria0 ca_a_peluqueria1 ca_a_peluqueria2',papeleria:'an_a1 ca_a_papeleria0 ca_a_papeleria1',celulares:'ca_a_celulares0',fruver:'ca_a_fruver0 ca_a_fruver1',
 miscelanea:'ca_a_miscelanea0 ca_a_miscelanea1 ca_a_miscelanea2',tienda:'ca_a_tienda0 ca_a_tienda1 ca_a_tienda2 ca_a_tienda3',moda:'ca_a_moda0 ca_a_moda1',calzado:'ca_a_moda2',ferreteria:'ca_a_ferreteria0 ca_a_ferreteria1 ca_a_ferreteria2',carnes:'ca_a_carnes0 ca_a_carnes1'}))oficios[k].pintados=l.split(' ')
export const ejesComercio=ejes,callesComercio=calles,oficiosComercio=oficios
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map(),FRENTE=16,PASO=4.6
for(const k in ejes)for(const [linea,p] of ejes[k].entries())for(let i=1,largo=linea*1e4;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-18)/M);a<=floor((max(t[1],t[3])+18)/M);a++)for(let b=floor((min(t[2],t[4])-18)/M);b<=floor((max(t[2],t[4])+18)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Sitio en la calle: su clave, los metros recorridos (cada tramo suelto arranca en otros diez mil) y el lado.
function sitioEn(x,z,lejos=FRENTE,nx,nz){
 let m=lejos,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),X=a+u*t-x,Z=b+v*t-z,h=hypot(X,Z);if(h<m&&(nx===undefined||(X*nx+Z*nz)/(h||1)>.6)){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0,h]}}
 return cual
}
// El oficio del mapa, si hay uno al frente mismo del local.
const delMapa=(x,z)=>{let m=7,o=null;for(const [a,b,t] of locales){const h=hypot(a-x,b-z);if(h<m){m=h;o=oficiosMapa[t]}}return oficios[o]?o:null}
anotarCalles(tramos)
export const calleEn=(x,z,lejos)=>sitioEn(x,z,lejos)?.[0]??null
// ---------- Letra de tablero: pocos trazos por letra; cada negocio la lleva más gruesa, más ancha o inclinada ----------
const O=[[.2,0],[0,.24],[0,.76],[.2,1],[.52,1],[.72,.76],[.72,.24],[.52,0]],letras={
 A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.32],[.64,.32]]],B:[.7,[[.45,.53],[0,.53],[0,1],[.42,1],[.62,.86],[.62,.66],[.45,.53],[.7,.36],[.7,.14],[.48,0],[0,0],[0,.53]]],C:[.7,[[.7,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.7,.2]]],D:[.72,[[0,0],[0,1],[.45,1],[.72,.74],[.72,.26],[.45,0],[0,0]]],
 E:[.6,[[.6,1],[0,1],[0,0],[.6,0]],[[0,.52],[.5,.52]]],F:[.58,[[.58,1],[0,1],[0,0]],[[0,.5],[.48,.5]]],G:[.74,[[.72,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.74,.2],[.74,.46],[.42,.46]]],H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.5],[.7,.5]]],I:[0,[[0,0],[0,1]]],J:[.5,[[.5,1],[.5,.2],[.34,0],[.14,0],[0,.18]]],
 K:[.68,[[0,0],[0,1]],[[.66,1],[.02,.42],[.68,0]]],L:[.56,[[0,1],[0,0],[.56,0]]],M:[.92,[[0,0],[0,1],[.46,.3],[.92,1],[.92,0]]],N:[.72,[[0,0],[0,1],[.72,0],[.72,1]]],O:[.72,O],P:[.64,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.44],[0,.44]]],Q:[.72,O,[[.44,.26],[.76,-.06]]],R:[.68,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.46],[0,.46]],[[.36,.46],[.68,0]]],
 S:[.66,[[.64,.84],[.46,1],[.18,1],[0,.86],[.02,.62],[.62,.4],[.66,.14],[.48,0],[.18,0],[0,.16]]],T:[.72,[[0,1],[.72,1]],[[.36,1],[.36,0]]],U:[.7,[[0,1],[0,.22],[.18,0],[.52,0],[.7,.22],[.7,1]]],V:[.78,[[0,1],[.39,0],[.78,1]]],X:[.72,[[0,0],[.72,1]],[[0,1],[.72,0]]],Y:[.74,[[0,1],[.37,.46],[.74,1]],[[.37,.46],[.37,0]]],Z:[.68,[[0,1],[.68,1],[0,0],[.68,0]]]}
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
// ---------- Dibujo de cada oficio, en un cuadro de 1 x 1; contorno y color: 1 el de la letra, 0 el del detalle, 2 el del fondo, 3 hueso, 4 carne ----------
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],bola=(x,y,r,s=r,n=8)=>Array.from({length:n},(_,i)=>[x+cos(i/n*2*PI)*r,y+sin(i/n*2*PI)*s])
export const dibujos={
 cruz:[[rect(.36,.04,.64,.96),0],[rect(.04,.36,.96,.64),0]],
 pan:[[bola(.5,.44,.5,.3),0],...[.26,.48,.7].map(x=>[[[x-.09,.42],[x-.01,.42],[x+.09,.68],[x+.01,.68]],2])],
 poste:[[rect(.34,.1,.66,.9),1],...[.14,.36,.58].map(y=>[[[.34,y],[.66,y+.14],[.66,y+.26],[.34,y+.12]],0]),[rect(.26,.88,.74,1),1],[rect(.26,0,.74,.12),1]],
 llave:[[[[.1,.04],[.22,.0],[.72,.62],[.6,.72]],1],[bola(.76,.8,.24,.22,8),1],[[[.68,.8],[.86,.76],[1,1],[.8,1.02]],2]],
 lapiz:[[[[.08,.08],[.3,.14],[.94,.8],[.8,.94],[.14,.3]],0],[[[.04,.04],[.24,.1],[.1,.24]],1]],
 olla:[[rect(.12,.1,.88,.6),0],[rect(.02,.44,.98,.54),0],[rect(.08,.64,.92,.74),1],[rect(.42,.74,.58,.86),1]],
 globo:[[bola(.34,.62,.28,.34),0],[bola(.7,.7,.24,.3),1],[[[.32,.0],[.36,.0],[.36,.3],[.32,.3]],1],[[[.67,.1],[.71,.1],[.72,.42],[.68,.42]],1]],
 res:[[[[.06,.42],[.2,.12],[.6,.06],[.94,.3],[.96,.66],[.66,.94],[.26,.9],[.08,.7]],3],[[[.14,.44],[.25,.2],[.58,.15],[.86,.34],[.88,.62],[.63,.85],[.3,.81],[.16,.66]],4],[rect(.42,.3,.5,.8),3],[rect(.24,.64,.7,.72),3]],
 fruta:[[bola(.5,.42,.42,.4),0],[[[.46,.78],[.54,.78],[.58,1],[.5,1]],1],[[[.56,.86],[.76,.84],[.94,.98],[.7,1.02]],1]],
 gancho:[[[[.0,.3],[.5,.62],[1,.3],[1,.2],[.0,.2]],1],[[[.14,.27],[.5,.5],[.86,.27]],2],[rect(.46,.58,.54,.92),1]],
 celular:[[rect(.24,.0,.76,1),1],[rect(.3,.14,.7,.88),0]],
 rueda:[[bola(.5,.5,.48,.48,12),1],[bola(.5,.5,.32,.32,12),2],[bola(.5,.5,.1,.1,6),1],[rect(.47,.16,.53,.84),1],[rect(.16,.47,.84,.53),1]],
 bolsa:[[[[.12,.0],[.88,.0],[.8,.66],[.2,.66]],0],[[[.3,.62],[.38,.62],[.42,.9],[.34,.9]],1],[[[.62,.62],[.7,.62],[.66,.9],[.58,.9]],1],[rect(.34,.84,.66,.92),1]]
}
Object.assign(dibujos,{
 pinon:[...[0,1,2,3].map(i=>{const a=i*PI/4,c=cos(a),s=sin(a);return [[[.5+c*.5-s*.09,.5+s*.5+c*.09],[.5-c*.5-s*.09,.5-s*.5+c*.09],[.5-c*.5+s*.09,.5-s*.5-c*.09],[.5+c*.5+s*.09,.5+s*.5-c*.09]],1]}),[bola(.5,.5,.36,.36),1],[bola(.5,.5,.16,.16,8),2]],
 tubo:[[rect(0,.44,1,.56),1],[bola(.5,.5,.32,.22),1],[rect(.3,.58,.7,.64),0]],
 disco:[[bola(.5,.5,.48,.48,12),3],[bola(.5,.5,.2,.2,8),2],[rect(.72,.28,1,.72),0]],
 volante:[[bola(.5,.5,.48,.48,12),1],[bola(.5,.5,.36,.36,12),2],[rect(.12,.45,.88,.57),1],[rect(.44,.12,.56,.5),1],[bola(.5,.5,.14,.14,8),0]],
 cristal:[[[[.0,.18],[1,.18],[.8,.86],[.2,.86]],1],[[[.1,.26],[.9,.26],[.74,.78],[.26,.78]],2],[[[.3,.32],[.4,.32],[.54,.72],[.44,.72]],3]],
 silla:[[rect(.2,.1,.86,.34),1],[[[.2,.3],[.4,.3],[.3,.84],[.12,.84]],1],[rect(.1,.86,.28,1),0]],
 rayo:[[[[.3,.42],[.62,.42],[.8,1],[.46,1]],0],[[[.34,0],[.76,.56],[.42,.56]],0]],
 copa:[[[[.44,.1],[.56,.1],[.56,.5],[.44,.5]],1],[[[.5,.4],[.96,.96],[.04,.96]],0],[rect(.26,.02,.74,.12),1]],
 taza:[[[[.14,.12],[.7,.12],[.8,.66],[.04,.66]],1],[rect(.76,.3,.96,.56),1],[rect(.8,.36,.9,.5),2],[rect(.2,.74,.28,1),0],[rect(.48,.74,.56,1),0]],
 gafas:[[bola(.24,.48,.24,.24),1],[bola(.76,.48,.24,.24),1],[bola(.24,.48,.16,.16),2],[bola(.76,.48,.16,.16),2],[rect(.44,.5,.56,.58),1]]
,
 rodillo:[[bola(.32,.66,.28,.28,10),1],[bola(.68,.66,.28,.28,10),0],[rect(.02,.12,.98,.34),1],[rect(.1,.18,.9,.28),2]],pliego:[[rect(.12,.0,.76,.86),0],[[[.24,.12],[.88,.12],[.88,.82],[.7,1],[.24,1]],1],[rect(.34,.3,.78,.36),2],[rect(.34,.48,.78,.54),2],[rect(.34,.66,.62,.72),2]],
 gota:[[bola(.5,.34,.32,.32,10),0],[[[.2,.42],[.8,.42],[.5,1]],0],[bola(.4,.32,.09,.12,6),1]],caja:[[[[.06,.12],[.5,.0],[.5,.56],[.06,.68]],0],[[[.5,.0],[.94,.12],[.94,.68],[.5,.56]],1],[[[.06,.7],[.5,.58],[.94,.7],[.5,.86]],1]],
 estrella:[...[0,1,2,3,4].map(i=>{const a=PI/2+i*PI*.4;return [[[.5,.5],[.5+cos(a-.63)*.2,.5+sin(a-.63)*.2],[.5+cos(a)*.52,.5+sin(a)*.52],[.5+cos(a+.63)*.2,.5+sin(a+.63)*.2]],1]})],
 hoja:[[[[.08,.1],[.5,.02],[.92,.5],[.96,.96],[.5,.9],[.1,.54]],0],[[[.06,.02],[.14,.02],[.84,.84],[.78,.88]],2]],vela:[[rect(.34,.0,.66,.62),1],[[[.5,.62],[.62,.78],[.5,1],[.38,.78]],0],[rect(.2,.0,.8,.08),0]],
 pez:[[[[.0,.2],[.24,.46],[.24,.54],[.0,.8]],1],[bola(.58,.5,.4,.26,10),1],[bola(.8,.56,.05,.05,6),2]],queso:[[[[.04,.18],[.96,.18],[.96,.5],[.04,.5]],1],[[[.04,.54],[.96,.54],[.7,.84],[.3,.84]],1],[bola(.3,.34,.08,.08,6),2],[bola(.66,.3,.1,.1,6),2]],
 cama:[[rect(.0,.1,.1,.9),1],[rect(.0,.26,1,.44),1],[rect(.9,.1,1,.5),1],[rect(.14,.46,.4,.62),0]]})
// Las caras son de tres o cuatro puntas: los redondos se parten en abanico.
for(const k in dibujos)dibujos[k]=dibujos[k].flatMap(([q,t],i)=>{const p=derecho(q),r=[];for(let j=1;j<p.length-1;j+=2)r.push([[p[0],p[j],p[j+1],...p[j+2]?[p[j+2]]:[]],t,i]);return r})
// ---------- Lo que se ve por la puerta en los oficios que no están en las láminas ----------
const telas=['#8a2f2c','#2a2c31','#c9b48e','#3b4f6b','#6d3b28','#8f9396'],vivas=['#c0392b','#e0b13a','#2b6fa3','#e9e6dc','#d9772e','#3f7a4c','#24262a']
function vitrina(c,tipo,s,y,o,w,h,j){
 const {b,P,cara,col}=c,X=(m,a,e,l,t,k,luz=.78)=>cara('solid',col(m).multiplyScalar(luz),s+a*w,s+e*w,y+l*h,y+t*h,o+k),R=min(w*.5,h*.5)
 // Contorno cualquiera, en fracciones del local; los redondos van en metros para que no salgan aplastados.
 const F=(m,p,k,luz=.78)=>{const q=derecho(p);for(let i=1;i<q.length-1;i+=2)b.face('solid',[q[0],q[i],q[i+1],...q[i+2]?[q[i+2]]:[]].map(([u,v])=>P(s+u*w,y+v*h,o+k)),col(m).multiplyScalar(luz))}
 const O=(m,u,v,r,k,luz,n=6)=>F(m,bola(u,v,r*R/w,r*R/h,n),k,luz)
 const fondo={repuestos:'#4b4f55',exostos:'#5a564c',frenos:'#565b60',lujos:'#24262c',rines:'#3a3e43',vidrios:'#7d8a90',forros:'#5b4d42',electricos:'#474d57',taller:'#33363a',lavanderia:'#b9c6cc',litografia:'#6a7178',papel:'#8d8a80',tintas:'#565b60',empaques:'#8a7a62',avisos:'#24262c',herrajes:'#5a5347',aceros:'#4b4f55',hierbas:'#4a4636',velas:'#4a2f2c',flores:'#55604f',pescado:'#b9ccd2',queso:'#cfc9b8',costura:'#7d7a74',hotel:'#7a6450'}[tipo]
 // Marco de aluminio, fondo en penumbra y tubo de luz arriba.
 X('#8f9496',-.5,.5,0,1,0,1);X(fondo,-.48,.48,.02,.98,.008,.62);X(fondo,-.48,.48,.82,.98,.01,.4);X('#f3efdf',-.24,.24,.905,.925,.013,1.1)
 if(tipo==='repuestos'){// Estantes de cajas, correas colgadas y mostrador.
  for(let f=0;f<3;f++){X('#9a9da0',-.46,.46,.36+f*.17,.372+f*.17,.014);for(let i=0;i<6;i++){const a=-.45+i*.152,e=.06+.07*((i*5+f*3+floor(j*9))%5)/4;X(vivas[(i*3+f*2+floor(j*7))%7],a,a+.135,.372+f*.17,.372+f*.17+e+.03,.018)}}
  for(const a of [-.3,.02,.3])X('#15161a',a,a+.024,.72,.9,.02)
  X('#8a6a45',-.48,.3,.02,.3,.024);X('#c9b48e',-.48,.3,.29,.32,.028)}
 else if(tipo==='exostos'){for(let f=0;f<5;f++){const l=.16+f*.145,a=-.34+.08*(f%3);X('#a9adae',-.44,.44,l+.035,l+.055,.014);X(f%2?'#c3c7c9':'#8f9498',a,a+.42,l,l+.09,.018);X('#e6e9ea',a+.02,a+.4,l+.06,l+.072,.021);X('#6b4a38',a+.42,a+.45,l+.012,l+.078,.02)}for(const u of [-.3,.1,.36])O('#5a5e62',u,.07,.13,.02)}
 else if(tipo==='frenos'){for(let i=0;i<4;i++){const u=-.36+i*.24;O('#b9bec1',u,.74,.24,.014);O('#6f7478',u,.74,.11,.018,.78,8);O('#24262a',u,.74,.05,.021,.78,6)}
  for(let i=0;i<7;i++){const a=-.42+i*.13;X('#2b2d31',a+.012,a+.028,.1,.56,.014);X(['#d8a92a','#b32a25','#2b6fa3'][i%3],a,a+.04,.12,.38,.018);for(let k=0;k<3;k++)X('#1c1d20',a-.002,a+.042,.16+k*.07,.18+k*.07,.021)}}
 else if(tipo==='lujos'){X('#d6336c',-.44,.44,.835,.85,.014,1.3);X('#2fb5c4',-.44,.44,.79,.8,.014,1.3)
  for(const [u,m] of [[-.32,'#b32a25'],[0,'#c9ccce'],[.32,'#2b6fa3']]){O(m,u,.62,.26,.016);O('#24262c',u,.62,.19,.019);X(m,u-.05,u+.05,.6,.64,.022)}
  for(let i=0;i<3;i++){const u=-.32+i*.32;X('#101114',u-.12,u+.12,.12,.42,.016);O('#3b3f45',u,.27,.2,.019);O('#8f9498',u,.27,.07,.022,.78,8)}}
 else if(tipo==='rines'){const llanta=(u,v,r,m)=>{O('#141518',u,v,r,.014,.9,12);O(m,u,v,r*.68,.017,.9);for(let i=0;i<3;i++){const a=i*PI/3+j,x=cos(a)*r*.62*R/w,z=sin(a)*r*.62*R/h,q=.035;F('#4a4e53',[[u-x-q*sin(a),v-z],[u+x-q*sin(a),v+z],[u+x+q*sin(a),v+z],[u-x+q*sin(a),v-z]],.02)}O('#d9dcde',u,v,r*.16,.023,.9,6)}
  for(const [u,v,m] of [[-.33,.68,'#c3c7c9'],[0,.68,'#8f9498'],[.33,.68,'#d0a83a']])llanta(u,v,.33,m);for(let i=0;i<3;i++)for(let k=0;k<3;k++)X(k&1?'#17181b':'#222428',-.45+i*.32,-.2+i*.32,.04+k*.11,.14+k*.11,.018)}
 else if(tipo==='vidrios'){for(const [u,v,g] of [[-.24,.62,1],[.24,.62,.9],[-.24,.26,.9],[.24,.26,1]]){F('#2f3f47',[[u-.2*g,v-.13],[u+.2*g,v-.13],[u+.15*g,v+.14],[u-.15*g,v+.14]],.014);F('#8fb3bf',[[u-.17*g,v-.1],[u+.17*g,v-.1],[u+.13*g,v+.115],[u-.13*g,v+.115]],.017);F('#d5e4e8',[[u-.08,v-.1],[u-.04,v-.1],[u+.03,v+.115],[u-.01,v+.115]],.02)}}
 else if(tipo==='forros'){for(const [i,u] of [-.32,0,.32].entries()){const m=telas[(i+floor(j*6))%6];X('#24262a',u-.09,u+.09,.06,.14,.014);X(m,u-.13,u+.13,.13,.28,.02);X(m,u-.12,u+.12,.28,.64,.016,.66);X('#e9e6dc',u-.07,u-.055,.3,.62,.02);X('#e9e6dc',u+.055,u+.07,.3,.62,.02);X(m,u-.06,u+.06,.66,.77,.018)}}
 else if(tipo==='electricos'){for(let f=0;f<2;f++){X('#9a9da0',-.46,.46,.12+f*.24,.135+f*.24,.014);for(let i=0;i<5;i++){const a=-.44+i*.18;X('#1a1b1f',a,a+.15,.135+f*.24,.29+f*.24,.018);X(['#b32a25','#1d4f9c','#f0c81e'][(i+f)%3],a,a+.15,.25+f*.24,.29+f*.24,.021)}}for(const u of [-.32,0,.32]){O('#c3c7c9',u,.72,.21,.014);O('#f6f0d2',u,.72,.15,.018,1.1)}}
 else if(tipo==='taller'){// Un carro de frente con la tapa arriba, tablero de llaves y mancha de luz al fondo.
  X('#5a5e63',-.46,.46,.02,.1,.012);X('#8b6a49',-.44,-.2,.5,.86,.012);for(let i=0;i<5;i++)X('#c3c7c9',-.42+i*.045,-.41+i*.045,.56+.02*i,.8,.015)
  const m=vivas[floor(j*7)];F('#7f98a3',[[-.1,.46],[.34,.46],[.26,.7],[-.02,.7]],.016);X(m,-.18,.42,.2,.46,.02);F(m,[[-.16,.46],[.4,.46],[.36,.82],[-.12,.82]],.019,.5);X('#17181b',-.06,.3,.24,.34,.024);O('#f3efd8',-.12,.34,.1,.024,1);O('#f3efd8',.36,.34,.1,.024,1);X('#17181b',-.16,-.06,.05,.22,.018);X('#17181b',.3,.4,.05,.22,.018);X('#a9adae',-.18,.42,.18,.22,.024)}
 else if(tipo==='lavanderia')for(let f=0;f<2;f++)for(let i=0;i<3;i++){const u=-.32+i*.32,v=.2+f*.36;X('#e9ecee',u-.14,u+.14,v-.16,v+.17,.014);O('#7d8a90',u,v,.2,.018);O('#3f5a66',u,v,.14,.021);X('#2b6fa3',u-.12,u+.12,v+.12,v+.15,.018)}
 else if(tipo==='litografia'){// Prensa de pliego con sus rodillos y arrumes de volantes impresos al frente.
  X('#8fa3ad',-.42,.16,.12,.52,.014);X('#5f747f',-.42,.16,.44,.52,.018);X('#c3ced3',-.38,-.2,.52,.7,.014);X('#8fa3ad',-.08,.12,.52,.64,.014);for(const u of [-.3,-.14,.02])O('#2b3034',u,.3,.12,.02);X('#d8651f',.06,.14,.56,.6,.02)
  for(let i=0;i<4;i++){const a=.2+i*.068;for(let f=0;f<3;f++)X(['#2b6fa3','#c0392b','#e0b13a','#f1efe8','#3f7a4c'][(i*2+f)%5],a,a+.06,.1+f*.1,.185+f*.1,.018)}
  X('#8a6a45',.18,.48,.06,.1,.022);X('#f1efe8',.2,.46,.5,.82,.014);X('#2b6fa3',.22,.33,.54,.78,.018);X('#e0b13a',.34,.44,.54,.66,.018);X('#c0392b',.34,.44,.67,.78,.018)}
 else if(tipo==='papel')for(let f=0;f<4;f++){X('#7d6a4e',-.47,.47,.07+f*.2,.085+f*.2,.014);for(let i=0;i<5;i++){const a=-.45+i*.182,m=['#f1efe8','#e7dcc0','#d6e2ea','#f0d9d2','#f3ecb8'][(i+f+floor(j*5))%5];X(m,a,a+.165,.087+f*.2,.231+f*.2,.018,.9)}X('#8d8a80',-.46,.46,.157+f*.2,.162+f*.2,.021)}
 else if(tipo==='tintas'){for(let f=0;f<3;f++){X('#9a9da0',-.46,.46,.12+f*.24,.135+f*.24,.014);for(let i=0;i<7;i++){const a=-.44+i*.127,m=['#1c1d20','#1f8fc4','#c4317a','#efcf2a'][(i+f)%4];X('#c9ccce',a,a+.105,.135+f*.24,.3+f*.24,.018);X(m,a,a+.105,.17+f*.24,.26+f*.24,.021)}}}
 else if(tipo==='empaques'){for(let f=0;f<4;f++)for(let i=0;i<4;i++){const a=-.46+i*.232+(f%2)*.012,g=.2;X(['#b98f5e','#a87f50','#c49b69'][(i+f*2+floor(j*3))%3],a,a+.215,.05+f*g,.05+f*g+.185,.016);X('#8d6a42',a+.095,a+.12,.05+f*g,.05+f*g+.185,.019)}X('#f1efe8',.2,.3,.1,.16,.022)}
 else if(tipo==='avisos'){for(let i=0;i<4;i++){const u=-.36+i*.24,m=['#d8a92a','#c3c7c9','#c98a3a','#d8a92a'][i];X('#3a2a20',u-.05,u+.05,.12,.17,.016);X(m,u-.012,u+.012,.17,.28,.018);F(m,[[u-.06,.42],[u+.06,.42],[u+.03,.27],[u-.03,.27]],.02,.95)}X('#5a5e63',-.46,.46,.1,.12,.018)
  for(const [u,m] of [[-.3,'#d6336c'],[0,'#2fb5c4'],[.3,'#e8902a']]){X(m,u-.13,u+.13,.56,.8,.014,1.15);X('#f3efdf',u-.09,u+.09,.65,.7,.018,1.2)}}
 else if(tipo==='herrajes'){X('#8a7a5e',-.46,.46,.36,.88,.012);for(let f=0;f<3;f++)for(let i=0;i<7;i++){const u=-.4+i*.13,v=.42+f*.15;X(['#c9b06a','#b9bec1','#6f7478'][(i+f)%3],u-.026,u+.026,v,v+.09,.016)}
  X('#6b5a44',-.48,.48,.02,.3,.02);X('#4a3d2e',-.48,.48,.155,.17,.024);for(let i=0;i<7;i++)X('#4a3d2e',-.34+i*.117,-.33+i*.117,.03,.29,.024)}
 else if(tipo==='aceros'){for(let f=0;f<4;f++){X('#5f6468',-.46,.46,.2+f*.17,.215+f*.17,.014);const a=f%2?'#8b5a3c':'#a9adae';X(a,-.44,.1,.215+f*.17,.3+f*.17,.018);X('#4b4f55',-.44,.1,.243+f*.17,.25+f*.17,.021);X('#4b4f55',-.44,.1,.272+f*.17,.279+f*.17,.021);for(let i=0;i<4;i++)O('#d9dcde',-.4+i*.13,.258+f*.17,.075,.024,.95,4)}for(let i=0;i<4;i++)X(i%2?'#8f9498':'#c3c7c9',.15+i*.075,.2+i*.075,.02,.86,.024)}
 else if(tipo==='hierbas'){const V=['#4f7a3c','#7c9a52','#3f6b4c','#8ba35e','#5d8a45'];X('#6d4b30',-.47,.47,.86,.875,.014);for(let i=0;i<7;i++){const u=-.4+i*.133,m=V[(i*3+floor(j*5))%5];F(m,[[u-.012,.86],[u+.012,.86],[u+.055,.6+.05*(i%3)],[u-.055,.6+.05*(i%3)]],.018)}
  X('#7d5f3e',-.47,.47,.26,.29,.02);for(let i=0;i<6;i++){const u=-.4+i*.16;O(V[(i*2+1)%5],u,.36,.15,.022,.85,6);if(i%2)O(['#e6c84a','#e9e5d8','#b48ac0'][i>>1],u,.41,.05,.026,1,4)}for(let i=0;i<4;i++){const u=-.36+i*.24;X('#b98f5e',u-.08,u+.08,.03,.17,.02);O(V[i],u,.2,.12,.024,.8,6)}}
 else if(tipo==='velas'){for(let f=0;f<3;f++){X('#6d4b30',-.46,.46,.1+f*.27,.115+f*.27,.014);for(let i=0;i<7;i++){const u=-.4+i*.133,e=.09+.08*((i*3+f)%3)/2;X(['#c0392b','#f1e9cf','#e0b13a','#3f7a4c','#6b4f86','#2b6fa3'][(i+f*2+floor(j*6))%6],u-.03,u+.03,.115+f*.27,.115+f*.27+e,.018);X('#f3d27a',u-.007,u+.007,.115+f*.27+e,.15+f*.27+e,.02,1.2)}}}
 else if(tipo==='flores'){const M=['#d4376a','#f1efe8','#e0b13a','#c0392b','#e88fa8','#8a4a9c'];for(let f=0;f<2;f++)for(let i=0;i<5;i++){const u=-.38+i*.19+(f?.05:0),v=.08+f*.38;X(f?'#5a6468':'#2b2f33',u-.05,u+.05,v,v+.15,.016);X('#4f7a3c',u-.065,u+.065,v+.15,v+.22,.015);O(M[(i+f+floor(j*6))%6],u,v+.25,.15,.02,.95,6)}}
 else if(tipo==='pescado'){X('#e6eef0',-.47,.47,.62,.86,.012,.9);X('#1f6f9c',-.47,.47,.8,.86,.016);X('#8f9aa0',-.48,.48,.02,.24,.018);F('#eef5f7',[[-.47,.24],[.47,.24],[.44,.46],[-.44,.46]],.02,.98)
  for(let f=0;f<2;f++)for(let i=0;i<5;i++){const u=-.36+i*.18+(f?.04:-.02),v=.3+f*.09,m=['#8fa3ad','#c98a7a','#7a8f8a'][(i+f)%3];F(m,[[u-.075,v],[u-.02,v-.028],[u+.05,v],[u-.02,v+.028]],.026);F(m,[[u+.04,v],[u+.075,v-.026],[u+.075,v+.026]],.026)}}
 else if(tipo==='queso'){X('#dfe6e6',-.47,.47,.5,.88,.012,.85);for(let f=0;f<2;f++){X('#9a9da0',-.46,.46,.52+f*.18,.53+f*.18,.014);for(let i=0;i<5;i++){const u=-.38+i*.185;X(['#f3e6b0','#efe9d8','#e8c96a'][(i+f)%3],u-.065,u+.065,.53+f*.18,.61+f*.18,.018)}}X('#c9b48e',-.48,.48,.02,.36,.018);X('#b9a27a',-.46,.46,.37,.4,.022);for(let i=0;i<5;i++)O('#d9a27a',-.38+i*.19,.43,.05,.024,1,6)}
 else if(tipo==='costura'){for(let f=0;f<2;f++)for(let i=0;i<9;i++){const u=-.42+i*.105;X(vivas[(i*2+f)%7],u-.03,u+.03,.58+f*.15,.69+f*.15,.016);X('#efe9d8',u-.036,u+.036,.57+f*.15,.58+f*.15,.018)}for(const u of [-.22,.24]){X('#8a6a45',u-.2,u+.2,.2,.24,.018);X('#2b2f33',u-.14,u+.12,.24,.28,.022);X('#2b2f33',u+.06,u+.12,.28,.46,.022);X('#2b2f33',u-.14,u+.12,.4,.47,.024);X('#2b2f33',u-.14,u-.1,.3,.42,.022);O('#8f9498',u+.15,.42,.09,.02)}}
 else if(tipo==='hotel'){X('#a08a68',-.47,.47,.02,.86,.012,.7);X('#e9d9a0',-.12,.12,.6,.84,.016,1);X('#5a3b28',-.36,.3,.04,.34,.02);X('#c9b48e',-.38,.32,.33,.37,.024);for(let i=0;i<6;i++)X('#d8b24a',-.42+i*.04,-.4+i*.04,.6,.68,.018);X('#3f6b3c',.36,.44,.2,.58,.02);X('#a35a3d',.35,.45,.06,.2,.022);O('#f3e2b0',-.3,.5,.12,.02,1.25);O('#f3e2b0',.24,.5,.12,.02,1.25)}
}
// ---------- Ganchos de la receta ----------
const conPiel=['tolete','tableta','laja','quemado','juntaBlanca','cemento']
// El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo ni repiten tablero.
const oficioDe=(l,turno,lado,i=0)=>l[((turno+i)*3+lado*2+floor(turno/l.length))%l.length]
export function vestirComercio(q,{r,predio,pisos}){
 const ring=predio[3],id=predio[0];let sitio=null
 for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],L=hypot(X-x,Z-z);if(L>2.4)sitio=sitioEn((x+X)/2,(z+Z)/2,sitio?.[3],(Z-z)/L,(x-X)/L)??sitio}
 if(!sitio)return
 const [calle,metros,lado]=sitio,C=calles[calle]
 // Lo que Catastro da como local lo es; de lo demás, una parte tiene negocio en el primer piso: en el Siete de Agosto, casi todas.
 if(!q.comercio&&azar(id,5)>C.denso)return
 q.comercio=1;q.calle_martires=calle;q.puesto_martires=[metros,lado];q.turno_martires=floor(metros/PASO)+lado*3
 // El edificio conserva su fachada y sólo cambia los locales; la casa antigua que se volvió almacén pierde el jardín.
 if(q.an?.modo==='edificio'){q.an.com=false;q.an.porton=false;return}
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 if(q.an){q.an=null;q.alerito=false;q.vuelo=pisos>1&&azar(id,9)<.5?.45:0}
 // Al lote grande la receta no le da carpintería de casa.
 for(const [k,v] of Object.entries({puerta:'p1',garaje:'g0',reja:'v0',ventanal:'u0',ventana:'s0',fuerte:'#6b9ca0'}))q[k]??=v
 q.toldo=C.toldos[floor(azar(id,7)*C.toldos.length)]
 const [m,c]=C.alto[floor(r()*C.alto.length)];q.tipo=m;q.alto=[m,c];if(q.zocalo&&azar(id,8)<.6)q.zocalo=null
 const f=r()<.7?C.bajo[floor(r()*C.bajo.length)]:null
 if(f)q.bajo=f[0]==='#'?['panete',f]:[f,'#ffffff'];else q.bajo=conPiel.includes(m)?['panete',C.bajo.find(e=>e[0]==='#')]:[m,c]
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z,12);return c?calles[c].anden:undefined}
const tono=c=>parseInt(c.slice(1),16)
const caja=(c,s0,s1,y0,y1,o0,o1,color)=>{const {b,P}=c;for(const q of [[P(s0,y0,o0),P(s0,y0,o1),P(s1,y0,o1),P(s1,y0,o0)],[P(s0,y1,o1),P(s0,y1,o0),P(s1,y1,o0),P(s1,y1,o1)],[P(s0,y0,o0),P(s0,y1,o0),P(s0,y1,o1),P(s0,y0,o1)],[P(s1,y0,o1),P(s1,y1,o1),P(s1,y1,o0),P(s1,y0,o0)]])b.face('solid',q,color)}
/** Tablero de un local. s0 y s1, sus puntas; y, la base; o, la cara de atrás. La palabra va en trazos, con el dibujo del oficio a un lado
 *  y, en los altos, una línea chica debajo. Marco, franja o letras sueltas sobre la pared según `j`. */
export function tablero(c,s0,s1,y,h,o,[fondo,letra,detalle],texto,dibujo,j,chico,pieza){
 if(!pieza&&!chico&&hayPalabra(texto)&&c.n===2)return tableroLamina(c,s0,s1,y,h,o,[fondo,letra,detalle],texto,dibujo&&dibujoPara(texto),j)
 const {b,n,P,cara,col,poner}=c,suelta=!pieza&&!chico&&j>.86,D=suelta?.04:.12,L=s1-s0;if(L<.5)return
 cara('solid',col(fondo),s0,s1,y,y+h,o+D);if(n<2){if(n)cara('solid',col(letra),s0+L*.2,s1-L*.2,y+h*.3,y+h*.68,o+D+.03);return}
 const F=tono(fondo),tinta=[tono(detalle),tono(letra),F,0xefe4cf,0xb8433c];caja(c,s0,s1,y,y+h,o,o+D,F)
 if(pieza){const w=min(L-.1,h*4.6);poner(pieza,(s0+s1)/2,y+(h-w*.2)/2,o+D+.012,w,w*.2);return}
 const raya=(a,e,l,t,k)=>cara('solid',col(k),a,e,l,t,o+D+.006),dos=chico&&L>2.4&&h>.8,base=y+(dos?h*.3:0),H0=dos?h*.7:h
 if(dos)raya(s0,s1,y,y+h*.29,detalle);else if(j<.24){raya(s0+.05,s1-.05,y+.05,y+.09,letra);raya(s0+.05,s1-.05,y+h-.09,y+h-.05,letra)}else if(j<.5)raya(s0,s1,y,y+.12,detalle)
 const con=dibujo&&L>2.3&&!(j>=.24&&j<.34),lado=con?min(H0*.74,.66):0,grueso=[.19,.24,.28][floor(j*37)%3],cae=floor(j*53)%3?0:.2
 if(!texto){if(dibujo){const l=min(H0*.8,L*.7),m=(s0+s1)/2+l/2;for(const [q,t,i] of dibujos[dibujo])b.face('solid',q.map(([a,e])=>P(m-a*l,base+(H0-l)/2+e*l,o+D+.012+i*.003)),tinta[t])}return}
 const {ancho,trazos}=palabra(texto,grueso,cae),util=L-.36-(con?lado+.16:0),H=min(H0*(suelta?.6:.54),util/ancho*1.25);if(H<.09)return
 // P crece hacia la izquierda de quien mira el frente: el dibujo va del lado de s1.
 const k=min(H*(.98+.22*(floor(j*71)%2)),util/ancho),total=ancho*k+(con?lado+.16:0),izq=(s0+s1)/2+total/2,m=izq-(con?lado+.16:0)-ancho*k/2,y0=base+H0*(!dos&&j>=.24&&j<.5?.52:.47)-H/2,z=o+D+(suelta?.05:.012)
 for(const q of trazos)encendida(b,q.map(([a,e])=>P(m-a*k,y0+e*H,z)),tinta[1])
 if(con)for(const [q,t,i] of dibujos[dibujo])b.face('solid',q.map(([a,e])=>P(izq-a*lado,base+(H0-lado)/2+e*lado,z+i*.003)),tinta[t])
 if(dos){const {ancho:A,trazos:T}=palabra(chico,.2),g=min(h*.15,(L-.3)/A*1.2),e0=min(g,(L-.3)/A),M=(s0+s1)/2;for(const q of T)b.face('solid',q.map(([a,e])=>P(M-a*e0,y+h*.07+e*g,z)),detalle===N||detalle==='#f3dc8a'||detalle==='#f0c81e'||detalle==='#d8b24a'||detalle==='#f3dc3a'?0x24262a:0xf1efe8)}
}
// Lona inclinada con su faldón, por debajo del tablero.
function lona(c,s0,s1,y,o,color){
 const {b,P,cara,col,n}=c,f=o+.95,q=[P(s0,y,o),P(s0,y-.34,f),P(s1,y-.34,f),P(s1,y,o)];b.face('solid',[q[1],q[0],q[3],q[2]],col(color));cara('solid',col(color).multiplyScalar(.86),s0,s1,y-.55,y-.34,f)
 if(n===2)b.face('solid',q,col(color).multiplyScalar(.55))
}
// Tablero vertical, de canto a la calle, con las letras una debajo de otra por los dos lados.
function vertical(c,S,y,o,[fondo,letra],texto){
 const {b,P,col}=c,F=col(fondo),L=col(letra),w=.62,g=.4,h=texto.length*g+.16;caja({b,P},S-.06,S+.06,y,y+h,o,o+w,tono(fondo))
 b.face('solid',[P(S-.06,y,o+w),P(S-.06,y+h,o+w),P(S+.06,y+h,o+w),P(S+.06,y,o+w)],F)
 for(const [i,l] of [...texto].entries()){const {trazos}=palabra(l,.24);for(const e of [-1,1])for(const q of trazos){const r=q.map(([a,t])=>P(S+e*.068,y+h-.08-(i+1)*g+.06+t*.28,o+w/2+(e<0?-a:a)*.3));b.face('solid',e<0?r.reverse():r,L)}}
}
const enLetrero={repuestos:'PARTES',exostos:'EXOSTOS',frenos:'FRENOS',lujos:'LUJOS',rines:'RINES',vidrios:'VIDRIOS',forros:'FORROS',taller:'TALLER',latoneria:'TALLER',electricos:'LUCES',comida:'COMIDA',bar:'BAR',cafe:'CAFÉ',drogueria:'DROGAS',panaderia:'PAN',optica:'ÓPTICA',bolsos:'BOLSOS',litografia:'IMPRENTA',papel:'PAPEL',empaques:'CAJAS',hotel:'HOTEL',pescado:'PESCADO',hierbas:'PLANTAS',calzado:'ZAPATOS'}
// Los avisos pintados que están en una lámina que esta receta carga.
const deFamilia=(l,B)=>{const f=['','-calle',...B.sinLocales?[B.sinLocales.familia??'']:[]],q=l?.filter(k=>f.includes(piezas[k][6]??''));return q?.length?q:null}
/** Primer piso de una casa con comercio: una puerta a los pisos de arriba y, bajo cada tablero, la vitrina de lo que ese tablero dice. */
export function frenteComercio(c){
 const {q,n,L,vuelo,principal,pisos,x,z,u,v,id,poner,lejos,andenEn,altura,piso}=c
 // Sólo el lado que mira a la calle comercial: los demás frentes siguen con su receta.
 if(!q.calle_martires||!q.comercio||L<2.4||!sitioEn(x+u*L/2,z+v*L/2,FRENTE,v,-u))return null
 const C=calles[q.calle_martires],l=C.rubros.split(' '),edificio=q.an?.modo==='edificio',grande=!edificio&&(q.tipo==='bloque'||q.tipo==='bodega'),lado=q.puesto_martires[1],taller=q.calle_martires==='llantas'
 const cual=(i,s)=>delMapa(x+u*s+v*2,z+v*s-u*2)??oficioDe(l,q.turno_martires,lado,i)
 if(edificio)c.q.B.sinLocales.frente({...c,poner(m,s,y,...r){if(y<2&&m!=='an_pe0')return;poner(m,s,y,...r)}});else if(!grande)c.bajo=true
 // Parte de los talleres usa la lámina común, que ya trae llantas, estantes y herramienta: pesa dos triángulos.
 const comun={herrajes:'ca_ferreteria',taller:'ca_taller',rines:'ca_taller',repuestos:'ca_ferreteria',electricos:'ca_ferreteria',exostos:'ca_taller'}
 const local=(k,s,y,w,h,j,o,i)=>k[0]==='+'&&comun[k.slice(1)]&&j*7%1<(k==='+herrajes'?.4:.72)?poner(comun[k.slice(1)],s,y,o,w,h):k[0]!=='+'?ponerVitrina(c,k,s,y,o,w,h,id+i):n===2?vitrina(c,k.slice(1),s,y,o,w,h,j):poner(taller?'ca_taller':'t1',s,y,o,w,h)
 // Casi la mitad de los frentes de costado va cerrada: cortina y ventana con reja, sin tablero.
 if(!principal&&!edificio&&!grande&&azar(id,floor(x*3+z))<.48){const V=min(3,L-.7),e=.16+andenEn(L/2);if(n)poner('c0',L<6?L/2:.4+V/2,e,lejos,V,2.2,C.tableros[(q.turno_martires+1)%C.tableros.length][0]);if(n&&L>=6)poner(q.reja??'v0',L-1.4,.94+andenEn(L-1.4),lejos,1.6,1.35);return edificio}
 if(!n){if(!grande&&!edificio)poner(taller?'ca_taller':'t0',L/2,.16+andenEn(L/2),lejos,min(L*.7,4.5),2.1);return edificio}
 const sube=max(0,altura(x,z)-piso,altura(x+u*L,z+v*L)-piso)*.6,vol=edificio?q.an.vol:vuelo
 // En el edificio los locales van entre crujías y dejan libre la de la portería, que casasAntiguas.js pone en la misma cuenta.
 const cr=max(1,round(L/3.3)),pp=principal?floor(cr*.37):-1
 const m=edificio?cr:grande?max(1,round(L/6)):L<7.4?1:round(L/5.6),puerta=!grande&&!edificio&&principal&&L>4.4?1.2:0,alFinal=azar(id,3)<.5,a0=puerta&&!alFinal?puerta:0,w=(L-puerta)/m
 const y=(grande||edificio?2.52:vol?2.5:2.36)+sube,o=(edificio?0:vuelo)+.05,alto=min(2.3,y-.2-sube)
 const ponga=(k,s,ancho,H=alto,color)=>poner(k,s,.16+andenEn(s),lejos,ancho,H,color)
 if(puerta){const s=alFinal?L-.62:.62;ponga(q.puerta??'p1',s,.92,2.1);if(n===2)poner('m0',s+(alFinal?-.68:.68),1.4,lejos,.36,.32)}
 let colgado=false,abiertos=0
 for(let i=0;i<m;i++){
  if(edificio&&i===pp&&m>1)continue
  const b0=a0+i*w,medio=b0+w/2,k=cual(i,medio),t=oficios[k],j=azar(id,17+i),par=C.tableros[(q.turno_martires+i)%C.tableros.length],comunes=porNegocio[t.saca],pintados=deFamilia(t.pintados,q.B)
  const cargado=azar(id,29+i)<.05,T=(q.turno_martires+i)*7+(id&31),pintado=!cargado&&pintados&&azar(id,31+i)<(i||!principal?1:.7)?pintados[T%pintados.length]:null,texto=(i||!principal)&&!pintados&&azar(id,71+i)<.3?'':t.dice[floor(T/2)%t.dice.length],vitrina=t.ve[0]==='+'?t.ve:vitrinaPara(pintado?null:texto,id+i,t.ve)
  let s0=(m===1&&L<7.4?0:b0)+.05,s1=(m===1&&L<7.4?L:b0+w)-.05
  const V=min(C.ancho,w-.3),sobra=w-.3-V-.2,izq=azar(id,23+i)<.5;let s=medio
  if(sobra>.9)s=izq?b0+w-.15-V/2:b0+.15+V/2
  // Una de cada cinco cortinas está abajo, pintada del color del tablero: siempre queda un local abierto por casa.
  if(j>.8&&(m>1&&(abiertos||i<m-1)))ponga('c0',s,V,alto,par[0]);else{abiertos++;local(vitrina,s,.16+andenEn(s),V,alto,j,grande?lejos+.03:lejos,i)}
  if(sobra>.9){const e=izq?b0+.15+sobra/2:b0+w-.15-sobra/2;if(sobra>2)ponga(taller?'c0':'c2',e,min(3,sobra),2.2,taller?par[0]:undefined);else poner(q.reja??'v0',e,.94+andenEn(e),lejos,min(1.7,sobra),1.38)}
  // El aviso común queda detrás del tablero: por él sabe casasCalle.js qué mercancía sale al andén.
  if(n===2&&comunes&&!i)poner(comunes[0],(s0+s1)/2,y+.1,o+.02,1.2,.3)
  const h=cargado?.98:pisos>1?.8:.68
  tablero(c,s0,s1,y,h,o,par,texto,j<.36||!principal||i?t.dibujo:null,j,cargado?t.chico[T%t.chico.length]:null,pintado)
  if(n===2&&t.ve==='gr_bar')c.b.face('warm',[c.P(s0+.1,y-.06,o+.1),c.P(s0+.1,y-.025,o+.1),c.P(s1-.1,y-.025,o+.1),c.P(s1-.1,y-.06,o+.1)],c.col('#ffffff'),[0,0,0,1,1,1,1,0]) // línea de luz bajo el tablero de los bares
  if(azar(id,61+i)<C.toldo&&!vol)lona(c,s0+.05,s1-.05,y-.03,.03,q.toldo??C.toldos[0])
  if(n===2&&!colgado&&!grande&&pisos>1&&enLetrero[k]&&azar(id,53+i)<(taller?.09:.12)){colgado=true;vertical(c,alFinal?s0+.4:s1-.4,y+h+.25,vol+.06,par,enLetrero[k])}
 }
 // Aviso grande sobre el segundo piso, como en las casas que son un solo negocio.
 if(!grande&&!edificio&&pisos>1&&L>4&&azar(id,41)<C.valla){const k=cual(0,L/2),t=oficios[k];tablero(c,.12,L-.12,3.62+sube,1.35,vuelo+.03,C.tableros[floor(azar(id,43)*C.tableros.length)],t.dice[0],t.dibujo,.1+azar(id,47)*.6,t.chico[0])}
 return edificio
}
/** La misma receta con sus calles comerciales. */
export const comercial=B=>{const R={...B,sinLocales:B,
 vestir(q,c){B.vestir?.call(this,q,c);vestirComercio(q,c)},
 frente(c){const hecho=c.q.calle_martires?frenteComercio(c):null;return hecho===null?B.frente?.call(B,c):hecho},
 andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)};return R}
