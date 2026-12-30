// Calles comerciales de Fontibón (Carreras 99, 100 y 103A, Calles 18, 19, 20 y Avenida Calle 17) y de Modelia (Carreras 75 y 82).
// casasPopulares.js arma el cuerpo de las casas; aquí van los frentes que dan a estas calles: puerta, locales con la vitrina de lo que dice
// el tablero, tableros con letras en trazos, pisos de arriba, antejardín en duro y andén. El oficio sale del mapa abierto donde lo hay y, si
// no, rota por metros de calle. Los nombres propios son de negocios de barrio del mapa abierto; ninguna cadena. Trazo, negocios y gente:
// source/fontibon/comercio.mjs. Las vitrinas pintadas son la lámina -vitrinas; las que ella no trae se arman aquí en piezas planas.
import {vitrinaPara,luzDe,dibujoPara,hayPalabra,tablero as tableroLamina,encendida,anotarCalles,azar} from './narinoVitrinas.js'
import {porNegocio,popular} from './casasBase.js'
import {ejes,reales} from './fontibonCallesDatos.js'
const {min,max,floor,round,hypot,abs,sin,cos,PI}=Math,N='#f1efe8',K='#24262a'

// ancho: del eje a la fachada; parte: qué tantas casas sin negocio conocido abren local; alto: acabado y color de los pisos de arriba;
// tableros: fondo, letra y detalle; vidriera: parte con ventanal corrido en el segundo piso; teja: parte con cubierta de teja.
const calles={
 // Carrera 100: ropa y zapatos, almacenes de panel gris o blanco con vitrina a la calle, ladrillo al lado.
 cr100:{ancho:10.5,parte:.94,alto:[['graniplast','#c6cac9'],['tolete','#ffffff'],['panete','#e4e2da'],['graniplast','#5d6166'],['tolete','#f2e6dc'],['panete','#8fb0c4'],['tableta','#ffffff']],
  tableros:[['#e4e2da','#27408a','#b8432f'],[K,N,'#d8b24a'],['#27508c',N,'#d8b24a'],['#b2322c',N,'#f3dc8a'],['#e4e2da','#b2322c','#27408a'],['#4b3c86',N,'#d8b24a']],anden:'cemento',vidriera:.45,toldo:.12,rubros:'moda calzado moda celulares comida moda variedades calzado peluqueria moda drogueria optica'},
 // Carrera 99: portales de la plaza hacia el norte, bancos y droguerías; ladrillo y crema.
 cr99:{ancho:10.5,parte:.8,alto:[['tolete','#ffffff'],['panete','#d9cfb4'],['tolete','#f2e6dc'],['graniplast','#c9c4b6'],['panete','#b9615a'],['tableta','#fff1e4']],
  tableros:[['#b2322c',N,'#f3dc8a'],['#e4e2da','#27508c','#b8432f'],['#2f6b3e',N,'#d8b24a'],['#d8b24a','#2b2b2b','#b8432f'],['#27508c',N,'#d8b24a']],anden:'tablon',vidriera:.25,toldo:.2,rubros:'drogueria comida celulares papeleria panaderia moda peluqueria variedades cafe'},
 // Calle 19: la de la plaza de mercado. Ladrillo a la vista, verdes y rojos, parasoles en el andén.
 cl19:{ancho:10.5,parte:.94,alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['panete','#8fbf94'],['panete','#a9423f'],['graniplast','#c9c4b6'],['tolete','#ffffff'],['panete','#d6b36a']],
  tableros:[['#b2322c',N,'#f3dc8a'],['#2f7a4a',N,'#d8b24a'],['#e8c43c','#a8272a','#27408a'],['#e4e2da','#2f6b3e','#b8432f'],['#27508c',N,'#d8b24a']],anden:'cemento',vidriera:.1,toldo:.5,rubros:'carnes fruver moda variedades tienda calzado comida carnes panaderia drogueria fruver ferreteria'},
 // Calle 20: ladrillo pintado de rojo pardo con ventanales oscuros, panaderías y asaderos con lona a rayas.
 cl20:{ancho:10.5,parte:.9,alto:[['pintado','#a4573f'],['tolete','#ffffff'],['panete','#dcd8cc'],['tolete','#f2e6dc'],['graniplast','#b3b6b5'],['pintado','#b8694a']],
  tableros:[['#e3b72e','#a8272a','#27408a'],['#b2322c',N,'#f3dc8a'],['#e4e2da','#a8272a','#27508c'],[K,'#e0b13a','#b8432f'],['#27508c',N,'#d8b24a']],anden:'damero',vidriera:.35,toldo:.4,rubros:'comida panaderia celulares calzado asadero cafe moda drogueria peluqueria optica'},
 // Calle 18: larga y de barrio, de Versalles a la plaza.
 cl18:{ancho:10.5,parte:.6,alto:[['tolete','#ffffff'],['panete','#cfc3a4'],['graniplast','#c4c6c4'],['tolete','#f2e6dc'],['panete','#8fa9b8'],['panete','#c98f7a'],['tableta','#ffffff'],['panete','#a3ab8e']],
  tableros:[['#27508c',N,'#d8b24a'],['#e4e2da','#a8323a','#27508c'],['#2f7a4a',N,'#d8b24a'],['#d8b24a','#2b2b2b','#b8432f'],['#a8323a',N,'#f3dc8a']],anden:'anden',vidriera:.08,toldo:.3,rubros:'tienda panaderia carnes drogueria peluqueria papeleria comida fruver ferreteria variedades lavanderia'},
 // Carrera 103A: bicicletas, talleres y ferreterías junto a la plaza de mercado.
 cr103:{ancho:10.5,parte:.66,alto:[['tolete','#f2e6dc'],['panete','#a9423f'],['graniplast','#c9c4b6'],['tolete','#ffffff'],['panete','#d5cdb8'],['panete','#7f9f86']],
  tableros:[['#e3b72e','#2b2b2b','#b8432f'],['#27508c',N,'#d8b24a'],['#b2322c',N,'#f3dc8a'],['#e4e2da','#2f6b3e','#b8432f']],anden:'cemento',vidriera:.05,toldo:.2,rubros:'bicicletas tienda taller comida ferreteria panaderia bicicletas carnes drogueria fruver peluqueria'},
 // Avenida Calle 17: autopartes, pinturas, tornillos y motos; bodegas de lámina azul entre ladrillo, tableros amarillos y azules.
 cl17:{ancho:13.5,parte:.9,alto:[['tolete','#ffffff'],['graniplast','#8f9599'],['tolete','#f2e6dc'],['panete','#4d7aa6'],['panete','#d9d5c8'],['pintado','#c08a3e']],
  tableros:[['#e3b72e','#27408a','#b8432f'],['#27408a','#f3dc8a','#b8432f'],[K,'#e0b13a',N],['#b2322c',N,'#f3dc8a'],['#e4e2da','#27408a','#b2322c']],anden:'cemento',vidriera:.12,toldo:.1,rubros:'taller ferreteria taller comida ferreteria taller tienda bicicletas'},
 // Carrera 75, la calle de comidas de Modelia: casas blancas y crema con teja, algún local mostaza o fucsia, lonas a la calle.
 cr75:{ancho:14,parte:.5,teja:.6,alto:[['panete','#ece9e0'],['panete','#dcd6c6'],['panete','#e6e2d6'],['tolete','#ffffff'],['panete','#d3a13f'],['graniplast','#b9bcb8'],['panete','#b04a52'],['graniplast','#4f555a']],
  tableros:[[K,N,'#d8b24a'],['#e4e2da','#8a2f34','#2f7a4a'],['#8a2f34',N,'#f3dc8a'],['#2f6b3e',N,'#d8b24a'],['#3f7f8c',N,'#f3dc8a'],['#c9603a',N,K]],anden:'cemento',vidriera:.3,toldo:.55,rubros:'comida peluqueria cafe comida drogueria moda comida peluqueria panaderia optica mascotas'},
 // Carrera 82: edificios de ladrillo de cuatro pisos con local corrido y casas de teja con garaje blanco.
 cr82:{ancho:14,parte:.5,teja:.45,alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['panete','#e8e4d8'],['juntaBlanca','#ffffff'],['panete','#d5cdb8'],['tableta','#fff1e4']],
  tableros:[['#d8b24a','#2b2b2b','#b8432f'],['#e4e2da','#27508c','#b8432f'],['#a8323a',N,'#f3dc8a'],[K,'#e0b13a',N],['#2f7a4a',N,'#d8b24a']],anden:'cemento',vidriera:.3,toldo:.4,rubros:'comida peluqueria tienda comida drogueria lavanderia papeleria panaderia fruver comida cafe'}
}
// Oficio: pieza que se ve por la puerta, negocio con que casasCalle.js saca mercancía al andén, dibujo del tablero y lo que dice.
const oficios={
 moda:['t1','moda','gancho','ROPA','MODA','JEANS','UNIFORMES','PIJAMAS','ROPA DEPORTIVA'],calzado:['gr_calzado','moda','zapato','CALZADO','ZAPATERÍA','TENIS','BOTAS'],celulares:['t6','celulares','celular','CELULARES','ACCESORIOS','TECNOLOGÍA'],optica:['gr_optica','','lentes','ÓPTICA'],
 drogueria:['t3','drogueria','cruz','DROGUERÍA','DROGAS','FARMACIA'],papeleria:['t5','papeleria','lapiz','PAPELERÍA','FOTOCOPIAS','ÚTILES'],peluqueria:['t4','peluqueria','poste','PELUQUERÍA','BARBERÍA','UÑAS Y CEJAS','BELLEZA'],
 panaderia:['t2','panaderia','pan','PANADERÍA','PASTELERÍA','PAN CALIENTE'],fruver:['t7','fruver','fruta','FRUVER','FRUTAS Y VERDURAS','LA COSECHA'],tienda:['t0','tienda','bolsa','SUPERMERCADO','VÍVERES','AUTOSERVICIO','CIGARRERÍA','MINIMERCADO'],
 comida:['t9','comida','olla','RESTAURANTE','ALMUERZOS','COMIDAS RÁPIDAS','PARRILLA','COMIDA CASERA'],cafe:['t9','comida','olla','CAFÉ','CAFETERÍA','DESAYUNOS'],asadero:['ca_asadero','comida','olla','ASADERO','POLLO ASADO','BROASTER'],
 carnes:['ca_carnes','carnes','res','CARNES','CARNES FINAS','FAMA'],ferreteria:['ca_ferreteria','ferreteria','llave','FERRETERÍA','PINTURAS','TORNILLOS','ELÉCTRICOS','HERRAMIENTAS'],taller:['ca_taller','llantas','rueda','REPUESTOS','FRENOS','MONTALLANTAS','LUBRICANTES','TALLER'],
 bicicletas:['ca_taller','llantas','rueda','BICICLETAS','TALLER DE BICIS'],variedades:['t8','miscelanea','globo','VARIEDADES','PIÑATERÍA','TODO HOGAR','REGALOS'],
 banco:['','','billete','CAJERO','PAGOS Y GIROS','BANCO'],lavanderia:['','','gota','LAVANDERÍA','LAVASECO'],flores:['','','flor','FLORISTERÍA'],odontologia:['','','muela','ODONTOLOGÍA'],mascotas:['ca_estantes','','hueso','MASCOTAS']
}
export const ejesFontibon=ejes,callesFontibon=calles,oficiosFontibon=oficios
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map()
for(const k in ejes)for(const [linea,p] of ejes[k].entries())for(let i=1,largo=linea*1e4;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-22)/M);a<=floor((max(t[1],t[3])+22)/M);a++)for(let b=floor((min(t[2],t[4])-22)/M);b<=floor((max(t[2],t[4])+22)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Calle, metros recorridos y lado de un punto; con (du,dv), sólo si el frente corre a lo largo de la calle.
function sitioEn(x,z,du,dv,mas=0){
 const l=malla.get(floor(x/M)+'_'+floor(z/M));if(!l)return null
 let m=1e9,cual=null
 for(const n of l){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,U=hypot(u,v),t=max(0,min(1,((x-a)*u+(z-b)*v)/(U*U||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m&&h<calles[k].ancho+mas&&(du===undefined||abs(du*u+dv*v)>.8*U)){m=h;cual=[k,s+t*U,u*(z-b)-v*(x-a)>0?1:0]}}
 return cual
}
export const calleFontibon=(x,z)=>sitioEn(x,z)?.[0]??null
const frenteEn=(r,i)=>{const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],L=hypot(X-x,Z-z);return L<2.4?null:sitioEn((x+X)/2,(z+Z)/2,(X-x)/L,(Z-z)/L)}
// Negocios del mapa abierto por calle y acera, en metros de calle.
anotarCalles(tramos)
const conocidos={};for(const [k,x,z,o,n] of reales){const s=sitioEn(x,z,undefined,undefined,8);if(s?.[0]===k&&oficios[o])(conocidos[k+s[2]]??=[]).push([s[1],o,n])}
const conocido=(k,m,lado,cerca)=>{let e=cerca,q=null;for(const c of conocidos[k+lado]??[]){const h=abs(c[0]-m);if(h<e){e=h;q=c}}return q}
// ---------- Letra de tablero: pocos trazos por letra; cada negocio la lleva más gruesa, más ancha o inclinada ----------
const O=[[.2,0],[0,.24],[0,.76],[.2,1],[.52,1],[.72,.76],[.72,.24],[.52,0]],letras={
 A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.32],[.64,.32]]],B:[.7,[[.45,.53],[0,.53],[0,1],[.42,1],[.62,.86],[.62,.66],[.45,.53],[.7,.36],[.7,.14],[.48,0],[0,0],[0,.53]]],C:[.7,[[.7,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.7,.2]]],D:[.72,[[0,0],[0,1],[.45,1],[.72,.74],[.72,.26],[.45,0],[0,0]]],
 E:[.6,[[.6,1],[0,1],[0,0],[.6,0]],[[0,.52],[.5,.52]]],F:[.58,[[.58,1],[0,1],[0,0]],[[0,.5],[.48,.5]]],G:[.74,[[.72,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.74,.2],[.74,.46],[.42,.46]]],H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.5],[.7,.5]]],I:[0,[[0,0],[0,1]]],J:[.5,[[.5,1],[.5,.2],[.34,0],[.14,0],[0,.18]]],
 K:[.68,[[0,0],[0,1]],[[.66,1],[0,.42]],[[.24,.62],[.68,0]]],W:[1,[[0,1],[.26,0],[.5,.72],[.74,0],[1,1]]],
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
// ---------- Dibujo de cada oficio, en un cuadro de 1 x 1; contorno y color: 1 el de la letra, 0 el del detalle, 2 el del fondo, 3 hueso, 4 carne ----------
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],bola=(x,y,r,s=r,n=10)=>Array.from({length:n},(_,i)=>[x+cos(i/n*2*PI)*r,y+sin(i/n*2*PI)*s])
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
// Las caras son de tres o cuatro puntas: los redondos se parten en abanico.
for(const k in dibujos)dibujos[k]=dibujos[k].flatMap(([q,t],i)=>{const p=derecho(q),r=[];for(let j=1;j<p.length-1;j+=2)r.push([[p[0],p[j],p[j+1],...p[j+2]?[p[j+2]]:[]],t,i]);return r})
const tono=c=>parseInt(c.slice(1),16)
const caja=(c,s0,s1,y0,y1,o0,o1,color)=>{const {b,P}=c;for(const q of [[P(s0,y0,o0),P(s0,y0,o1),P(s1,y0,o1),P(s1,y0,o0)],[P(s0,y1,o1),P(s0,y1,o0),P(s1,y1,o0),P(s1,y1,o1)],[P(s0,y0,o0),P(s0,y1,o0),P(s0,y1,o1),P(s0,y0,o1)],[P(s1,y0,o1),P(s1,y1,o1),P(s1,y1,o0),P(s1,y0,o0)]])b.face('solid',q,color)}
/** Tablero de un local. s0 y s1, sus puntas; y, la base; o, la cara de atrás. Con `pieza`, un aviso pintado de la lámina; si no, la
 *  palabra en trazos, con el dibujo del oficio a un lado, marco, franja o letras sueltas sobre la pared según `j`. */
export function tablero(c,s0,s1,y,h,o,[fondo,letra,detalle],texto,dibujo,j,pieza){
 if(!pieza&&hayPalabra(texto)&&c.n===2)return tableroLamina(c,s0,s1,y,h,o,[fondo,letra,detalle],texto,dibujoPara(texto),j)
 const {b,n,P,cara,col,poner}=c,suelta=!pieza&&j>.82,D=suelta?.04:.12,L=s1-s0;cara('solid',col(fondo),s0,s1,y,y+h,o+D);if(n<2)return
 const F=tono(fondo),tinta=[tono(detalle),tono(letra),F,0xefe4cf,0xb8433c];caja(c,s0,s1,y,y+h,o,o+D,F)
 if(pieza){const w=min(L-.16,h*3.9);poner(pieza,(s0+s1)/2,y+(h-w*.2)/2,o+D+.012,w,w*.2);return}
 const raya=(a,e,l,t,k)=>cara('solid',col(k),a,e,l,t,o+D+.006)
 if(j<.24){raya(s0+.05,s1-.05,y+.05,y+.09,letra);raya(s0+.05,s1-.05,y+h-.09,y+h-.05,letra)}else if(j<.5)raya(s0,s1,y,y+.12,detalle)
 const con=dibujo&&L>2.3&&!(j>=.24&&j<.34),lado=con?min(h*.68,.62):0,grueso=[.19,.24,.28][floor(j*37)%3],cae=floor(j*53)%3?0:.2
 const {ancho,trazos}=palabra(texto,grueso,cae),util=L-.36-(con?lado+.16:0),H=min(h*(suelta?.6:.5),util/ancho*1.25);if(H<.09)return
 // P crece hacia la izquierda de quien mira el frente: el dibujo va del lado de s1.
 const k=min(H*(.98+.22*(floor(j*71)%2)),util/ancho),total=ancho*k+(con?lado+.16:0),izq=(s0+s1)/2+total/2,m=izq-(con?lado+.16:0)-ancho*k/2,y0=y+h*(j>=.24&&j<.5?.52:.47)-H/2,z=o+D+(suelta?.05:.012)
 for(const q of trazos)encendida(b,q.map(([a,e])=>P(m-a*k,y0+e*H,z)),tinta[1])
 if(con)for(const [q,t,i] of dibujos[dibujo])b.face('solid',q.map(([a,e])=>P(izq-a*lado,y+(h-lado)/2+e*lado,z+i*.003)),tinta[t])
}
// Lona inclinada con su faldón, por debajo del tablero; en la Carrera 87 va de lado a lado.
function lona(c,s0,s1,y,o,color){
 const {b,P,cara,col,n}=c,f=o+.95,q=[P(s0,y,o),P(s0,y-.34,f),P(s1,y-.34,f),P(s1,y,o)];b.face('solid',[q[1],q[0],q[3],q[2]],col(color));cara('solid',col(color).multiplyScalar(.86),s0,s1,y-.55,y-.34,f)
 if(n===2)b.face('solid',q,col(color).multiplyScalar(.55))
}
Object.assign(dibujos,{
 zapato:[[[[.02,.2],[.98,.2],[.94,.42],[.5,.56],[.4,.84],[.04,.84]],0],[rect(.02,.1,.98,.2),1]],
 lentes:[[bola(.24,.5,.22,.2),1],[bola(.76,.5,.22,.2),1],[bola(.24,.5,.14,.12),2],[bola(.76,.5,.14,.12),2],[rect(.42,.5,.58,.58),1]],
 billete:[[rect(.02,.2,.98,.8),0],[rect(.1,.28,.9,.72),1],[bola(.5,.5,.16,.17),0]],gota:[[[[.5,1],[.2,.5],[.8,.5]],1],[bola(.5,.36,.33,.33),1],[bola(.42,.32,.1,.12),2]],
 flor:[[rect(.46,0,.54,.5),0],...[0,1,2,3,4].map(i=>[bola(.5+.24*cos(i*1.257+.3),.66+.24*sin(i*1.257+.3),.17,.17,8),1]),[bola(.5,.66,.13,.13,8),0]],
 muela:[[[[.1,.5],[.24,.02],[.42,.34],[.58,.34],[.76,.02],[.9,.5],[.86,.94],[.14,.94]],1]],hueso:[[rect(.24,.4,.76,.6),1],...[[.2,.34],[.2,.66],[.8,.34],[.8,.66]].map(([x,y])=>[bola(x,y,.15,.15,8),1])]
})
for(const k of ['zapato','lentes','billete','gota','flor','muela','hueso'])dibujos[k]=dibujos[k].flatMap(([q,t],i)=>{const p=derecho(q),r=[];for(let j=1;j<p.length-1;j+=2)r.push([[p[0],p[j],p[j+1],...p[j+2]?[p[j+2]]:[]],t,i]);return r})

// ---------- Vitrinas que no trae la lámina ----------
// Un dibujante por local: a crece hacia la derecha de quien mira y h hacia arriba, en metros desde el centro del vano.
export const pintor=(b,P,s,y,o)=>{const q=(l,c,d=0)=>b.face('solid',l.map(([a,h])=>P(s-a,y+h,o+d)),c),r=(a,h,w,k,c,d)=>q([[a,h],[a+w,h],[a+w,h+k],[a,h+k]],c,d);return {q,r,o:(x,h,R,c,d,n=10)=>{for(let i=1;i<n-1;i+=2){const p=k=>[x+R*cos(k/n*2*PI),h+R*sin(k/n*2*PI)];q([p(0),p(i),p(i+1),p(min(i+2,n-1))],c,d)}}}}
const interior=(k,w,h,c,d=.45)=>{const m=f=>[16,8,0].reduce((s,e)=>s|round((c>>e&255)*f)<<e,0);k.q([[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]],[m(.74),m(.74),m(d*.74),m(d*.74)],0);k.r(-w/2,0,w,.09,m(.6),.004)}
const TELAS=[0xc4454f,0x2f4f7f,0xe6e2d8,0x3f7a5c,0xd9a441,0x7f5a9a,0x2b2d32,0xd98aa0,0x6fa3c4,0x8a5a3c]
const vitrinas={
 banco(k,w,h,z){
  interior(k,w,h,0xc9d2d6,.7);const c=[0xb2322c,0x27508c,0x2f7a4a,0xd8a12c][floor(z*4)],n=w>2.2?2:1
  k.r(-w/2,1.86,w,.3,c,.012);k.r(-w/2+.1,1.96,w-.2,.09,0xf1efe8,.016)
  for(let i=0;i<n;i++){const a=(i-(n-1)/2)*min(1.1,w*.42);k.r(a-.33,.09,.66,1.6,0x4a5258,.014);k.r(a-.29,1.36,.58,.27,c,.018);k.r(a-.2,.96,.4,.32,0x9fc4d8,.02);k.r(a-.14,.78,.28,.1,0xb9bcbe,.021);k.r(a-.18,.62,.36,.05,0x1f2226,.022)}
 },
 lavanderia(k,w,h,z){
  interior(k,w,h,0xd6e2e6,.66);const n=max(2,floor((w-.1)/.72)),g=(w-.1)/n
  for(let f=0;f<2;f++)for(let i=0;i<n;i++){const a=-w/2+.05+(i+.5)*g,y=.1+f*.86;k.r(a-.33,y,.66,.82,0xeceeed,.012);k.r(a-.29,y+.67,.58,.1,0x4f8fa0,.016);k.o(a,y+.34,.24,0x8d9498,.018);k.o(a,y+.34,.18,TELAS[(i*3+f+floor(z*9))%10],.021)}
  k.r(-w/2+.08,1.96,w-.16,.03,0xb9bcbe,.012);for(let i=0;i<n*2;i++)k.r(-w/2+.2+i*(w-.4)/(n*2-1)-.09,1.9,.18,.06,TELAS[(i+floor(z*7))%10],.014)
 },
 flores(k,w,h,z){
  interior(k,w,h,0x6f8a62,.5);const n=max(3,floor(w/.42)),g=(w-.16)/n
  for(let f=0;f<3;f++)for(let i=0;i<n;i++){const a=-w/2+.08+(i+.5)*g,y=.12+f*.6,c=TELAS[(i*3+f*2+floor(z*10))%10];k.q([[a-.1,y],[a+.1,y],[a+.13,y+.24],[a-.13,y+.24]],0xb9bcbe,.014);k.r(a-.13,y+.24,.26,.12,0x3f6b3a,.013);for(const [d,e] of [[-.1,.36],[0,.42],[.1,.35],[-.05,.48],[.06,.5]])k.o(a+d,y+e,.055,c,.018,6)}
 },
 odontologia(k,w,h,z){
  interior(k,w,h,0xe9eeee,.8);k.r(-w/2+.1,1.1,w*.4,.7,0x9fc4d8,.012);k.r(-w/2+.2,.09,w*.5,.86,0xffffff,.016);k.r(-w/2+.2,.9,w*.5,.06,0x4f8fa0,.02);for(let i=0;i<2;i++){k.r(w/2-.95+i*.44,.4,.36,.06,0x4f8fa0,.02);k.r(w/2-.95+i*.44,.46,.36,.34,0x6fa3b4,.018);k.r(w/2-.92+i*.44,.09,.03,.31,0x8a8d90,.017);k.r(w/2-.65+i*.44,.09,.03,.31,0x8a8d90,.017)}
 }
}
export const vitrinasFontibon=vitrinas
// ---------- Ganchos de la receta ----------
const toma=(r,l)=>l[floor(r()*l.length)]
const receta={...popular,frente:frenteFontibon,vestir:null,casa:null,grafiti:.08,volado:{parte:.5,min:.3,max:.5}},pasos=new Set(['terraza','eternit','zinc','teja']),PASO=3.3
// Se pinta de nuevo entera, con acabados comunes a todos los barrios: así da igual la receta de la celda.
function vestirFontibon(q,{r,pisos,lote,predio}){
 const ring=predio[3];if(lote>1500)return
 let sitio=null;for(let i=0;i<ring.length&&!sitio;i++)sitio=frenteEn(ring,i)
 if(!sitio)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],sabe=conocido(calle,metros,lado,3.4);if(!sabe&&azar(id,5)>C.parte)return
 q.calle_fontibon=calle;q.turno_fontibon=floor(metros/PASO)+lado*3;q.puesto_fontibon=[metros,lado];[q.oficio_fontibon,q.nombre_fontibon]=oficioDe(calle,metros,lado)
 q.B=receta;q.comercio=1
 const alto=toma(r,C.alto),grande=lote>420,teja=pisos<4&&azar(id,9)<(C.teja??.04)
 Object.assign(q,{tipo:grande?(pisos>3?'bloque':'bodega'):alto[0],alto,abajo:alto[1],bajo:r()<.55?['panete',alto[0]==='tolete'||alto[0]==='tableta'?toma(r,['#c9bfa6','#8f8f88','#d8d3c4']):alto[1]]:r()<.5?['baldosa','#e6e2d8']:alto,
  muro:grande?alto:[toma(r,['bloque','cemento','tolete']),'#e9e4dc'],zocalo:null,vuelo:grande||pisos<2?0:r()<.55?.3+r()*.25:0,placa:toma(r,['blanca','gris','canto']),recerco:r()<.35?toma(r,['#3f7d58','#e6e0d2','#3a3d42','#a8483e']):null,
  ventanal:toma(r,['u0','u1','u2','u3']),ventana:toma(r,['s0','s1','s2']),puerta:toma(r,['p0','p1','p2','p4','p5']),alerito:teja||r()<.3,cobertizo:!teja&&r()<.16,techo:teja?'teja':pisos>2?'terraza':pasos.has(q.techo)?q.techo:'terraza',lona:'#ffffff',vidriera:r()<C.vidriera})
}
// El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo.
function oficioDe(calle,metros,lado){
 const e=conocido(calle,metros,lado,1.9);if(e)return [e[1],e[2]]
 const l=calles[calle].rubros.split(' '),t=floor(metros/PASO)+lado*3;return [l[(t*3+lado*2+floor(t/l.length))%l.length]]
}
/** Suma a una receta los frentes de estas calles. Lejos de ellas, la receta queda igual. */
export const conFontibon=B=>({...B,
 vestir(q,a){B.vestir?.(q,a);vestirFontibon(q,a)},
 andenFijo:(x,z)=>{const c=sitioEn(x,z);return c?calles[c[0]].anden:B.andenFijo?.(x,z)}})
const BANDERAS={moda:'ROPA',calzado:'TENIS',celulares:'CELUS',optica:'LENTES',drogueria:'DROGAS',papeleria:'COPIAS',peluqueria:'CORTES',panaderia:'PAN',fruver:'FRUTAS',tienda:'VÍVERES',comida:'MENÚ',cafe:'CAFÉ',asadero:'POLLO',carnes:'CARNES',ferreteria:'LLAVES',variedades:'REGALOS',taller:'FRENOS',bicicletas:'BICIS',banco:'PAGOS',lavanderia:'LAVADO',flores:'FLORES',odontologia:'DIENTES',mascotas:'PERROS'}
// ---------- Frente completo ----------
export function frenteFontibon(c){
 const {b,n,q,r,i,L,A,E,u,v,x,z,P,piso=0,altura,vuelo,pisos,techo,antepecho,cara,plano,poner,losa,col,lejos,andenEn,id,cotas:{ANDEN,PISO1,PISO}}=c
 const C=calles[q.calle_fontibon],da=sitioEn(x+u*L/2,z+v*L/2,u,v)?.[0]===q.calle_fontibon,w=E-A,y1=ANDEN+PISO1
 // Pisos de arriba: ventanal corrido en el segundo o ventanas por crujía.
 for(let k=1;k<pisos;k++){
  const y=y1+(k-1)*PISO,corrido=da&&q.vidriera&&k===1&&w>2.6,o=vuelo+lejos
  if(corrido){
   const a=A+.18,e=E-.18,m=max(2,round((e-a)/1.25)),marco=col(q.recerco??'#8f9497')
   if(n)cara('solid',marco,a-.06,e+.06,y+.34,y+2.2,o-(n===2?.01:.03))
   b.face('glass',[P(a,y+.4,o),P(a,y+2.14,o),P(e,y+2.14,o),P(e,y+.4,o)],col('#5f7884'),[0,0,0,1,1,1,1,0])
   if(n===2){for(let j=1;j<m;j++)cara('solid',marco,a+(e-a)*j/m-.025,a+(e-a)*j/m+.025,y+.4,y+2.14,o+.02);cara('solid',marco,a,e,y+1.62,y+1.66,o+.021)}
   continue
  }
  const vanos=n?max(1,round(w/3.3)):1,g=w/vanos
  for(let j=0;j<vanos;j++){
   const s=A+(j+.5)*g,W=n?min(2.7,g-.7):g-.9,h=1.45,Y=y+.75;if(W<.6)continue
   if(q.recerco&&n)cara('solid',col(q.recerco),s-W/2-.1,s+W/2+.1,Y-.1,Y+h+.1,o-(n===2?.009:.03))
   poner(W<1.5?q.ventana:q.ventanal,s,Y,o,W,h);if(n===2)losa(s-W/2-.06,s+W/2+.06,Y-.09,.08,vuelo+.09,col('#e4e0d8'),'cemento')
  }
 }
 if(n===2&&pisos>1){// Cables grapados a la placa y baranda de terraza.
  const Y=y1-.2,O=vuelo+.1;for(let j=0;j<4;j++){const f=t=>Y+.02-.5*t*(1-t),t0=j/4,t1=(j+1)/4;b.face('solid',[P(A+w*t0,f(t0),O),P(A+w*t0,f(t0)+.025,O),P(A+w*t1,f(t1)+.025,O),P(A+w*t1,f(t1),O)],0x1c1d1f)}
  if(q.techo==='terraza'){const m=max(1,round(w/2.6)),g=w/m;for(let j=0;j<m;j++)poner(id&1?'b0':'b1',A+(j+.5)*g,techo+antepecho+.05,vuelo-.03,g,.82)}
 }
 if(q.alerito&&q.techo==='teja'&&n&&plano){// Alero de teja, como las casas de Modelia.
  const f=vuelo+.4,y=techo+.06;plano('teja',[P(A-.05,y-.12,f),P(A-.05,y+.16,vuelo-.6),P(E+.05,y+.16,vuelo-.6),P(E+.05,y-.12,f)],col('#f2e6dc'),[A,0,A,1.1,E,1.1,E,0]);if(n===2)cara('solid',col('#7a4634'),A-.05,E+.05,y-.2,y-.1,f)
 }
 // Antejardín en duro hasta el andén, donde la casa va metida (Modelia).
 const D=q.jardin?.get(i)??0
 if(D>=1&&plano){const [a0,a1]=q.puntas?.get(i)??[0,L],Q=(s,o,h=.17)=>{const X=x+u*s+v*o,Z=z+v*s-u*o;return [X,altura(X,Z)+h,Z]};plano(id&2?'tablon':'cemento',[Q(a0,D),Q(0,0),Q(L,0),Q(a1,D)],col('#e4e0d8'),[a0,D,0,0,L,0,a1,D]);if(n===2)plano('cemento',[Q(a0,D,-.25),Q(a0,D),Q(a1,D),Q(a1,D,-.25)],col('#e4e0d8'),[a0,0,a0,.5,a1,.5,a1,0])}
 // Costado que no da a la calle: ventana con reja y ya.
 if(!da){if(n&&L>3)for(let j=0,m=max(1,round(L/4.5));j<m;j++){const s=(j+.5)*L/m;poner(j%2?'v1':'v0',s,ANDEN+andenEn(s)+.8,lejos,min(1.6,L/m-.7),1.3)}return true}
 // Primer piso: la puerta de la casa a un lado y el resto en locales.
 const puerta=L>4.3&&pisos>1?1.25:0,izq=q.turno_fontibon%2,m=max(1,round((L-puerta)/(L>14?4.1:3.5))),g=(L-puerta)/m
 if(puerta){const s=izq?.62:L-.62,y=ANDEN+andenEn(s);poner(q.puerta,s,y,lejos,.95,2.2);if(n===2)losa(s-.55,s+.55,y-.02,.1,.24,col('#ffffff'),'cemento')}
 const largo=pisos>1?.78:.64,Y=pisos>1?y1-.14:2.62,O=(pisos>1?vuelo:0)+.05
 for(let j=0;j<m;j++){
  const s0=(izq?puerta:0)+j*g,s=s0+g/2,[,metros,lado]=sitioEn(x+u*s,z+v*s)??[0,j*g,0],t=floor(metros/PASO)+lado*3,uno=m===1,[oficio,nombre]=uno?[q.oficio_fontibon,q.nombre_fontibon]:oficioDe(q.calle_fontibon,metros,lado),e=oficios[oficio],y=ANDEN+andenEn(s),W=min(g-.34,3.3),h=2.26,z0=azar(id,17+j),cerrado=!nombre&&!uno&&z0<.07
  const textos=e.slice(3),texto=nombre??textos[(floor(t/3)+j+(id&3))%textos.length],pieza=vitrinaPara(texto,id+j,e[0]||null)
  poner(cerrado?(z0<.04?'c0':'c2'):n?pieza??'t1':'t0',s,y,lejos,W,h,pieza&&luzDe(pieza,id+j)||undefined)
  if(!cerrado&&!pieza&&vitrinas[oficio]){const k=pintor(b,P,s,y,lejos+.02);if(n===2)vitrinas[oficio](k,W,h,azar(id,29+j));else if(n)interior(k,W,h,{banco:0xa9b2b6,lavanderia:0xc6d2d6,flores:0x8a9a6a,odontologia:0xd9e0e0}[oficio])}
  if(n===2){const J=col(q.recerco??'#5c6064');for(const f of [s-W/2-.06,s+W/2])cara('solid',J,f,f+.06,y,y+h,lejos+.05);cara('solid',J,s-W/2-.06,s+W/2+.06,y+h,y+h+.07,lejos+.05)
   if(!cerrado)losa(s-W/2,s+W/2,y+h+.07,.2,.16,col('#a9adb0'))} // cortina recogida
  if(!n)continue
  // El aviso común queda detrás del tablero: por él sabe casasCalle.js qué mercancía sale al andén.
  const comun=porNegocio[e[1]]?.[0];if(n===2&&comun&&!j)poner(comun,s,Y+.1,O+.02,1.2,.3)
  const par=C.tableros[(t+j)%C.tableros.length],a=s0+(uno&&L<7?-(izq?puerta:0):0)+.08,f=uno&&L<7?L-.08:s0+g-.08
  tablero(c,a,f,Y,largo,O,par,texto,e[2],azar(id,61+j))
  if(n===2&&azar(id,51+j)<C.toldo){const T=col(toma(r,popular.toldos)),a=s0+.12,f=s0+g-.12,h1=Y-.02,h0=Y-.38,o1=O+.95,p=[P(a,h1,O),P(a,h0,o1),P(f,h0,o1),P(f,h1,O)];b.face('solid',[p[1],p[0],p[3],p[2]],T);b.face('solid',p,T.clone().multiplyScalar(.55));cara('solid',T.clone().multiplyScalar(.85),a,f,h0-.16,h0,o1)}
 }
 // Lona grande en el segundo piso, de los negocios que ocupan la casa entera.
 if(n&&pisos>2&&w>4.5&&w<9.5&&!q.vidriera&&azar(id,41)<.12){const t=oficios[q.oficio_fontibon];tablero(c,A+.3,E-.3,y1+.7,1.45,vuelo+.03,C.tableros[(q.turno_fontibon+2)%C.tableros.length],q.nombre_fontibon??t[3],t[2],.1+azar(id,47)*.6)}
 // Aviso en bandera, a dos caras, con el oficio en letras una debajo de otra.
 if(n===2&&pisos>1&&azar(id,43)<.24){
  const t=BANDERAS[q.oficio_fontibon]??'AQUÍ',f=izq?L-.4:.4,[fo,le]=C.tableros[(q.turno_fontibon+1)%C.tableros.length],o0=vuelo+.1,o1=o0+.46,H=.24*t.length+.16,a=y1+.76,g=.05
  for(const [e,O1,O2] of [[f-g,o1,o0],[f+g,o0,o1]]){
   b.face('solid',[P(e,a,O1),P(e,a+H,O1),P(e,a+H,O2),P(e,a,O2)],tono(fo));const d=e<f?-.008:.008,S=O2>O1?1:-1,m=(O1+O2)/2
   for(const [i,l] of [...t].entries())for(const z of palabra(l,.22).trazos)b.face('solid',z.map(([x,y])=>P(e+d,a+H-.08-(i+1)*.24+.04+y*.17,m+S*x*.17)).reverse(),tono(le))
  }
  cara('solid',col(fo),f-g,f+g,a,a+H,o1)
 }
 return true
}
