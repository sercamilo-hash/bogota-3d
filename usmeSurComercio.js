// Calles de comercio del sur de Usme: Carrera 6 Este en Alfonso López, Calle 91 Sur en El Virrey y Comuneros, Avenida Caracas en Santa
// Librada y Monteblanco, Carrera 9A y Calle 81 Sur en Yomasa, Carrera 13, Calle 93 Sur y Carrera 14L en La Marichuela. casasPopulares.js
// arma las casas y aquí se decide qué cambia en las que dan a estas calles; las demás quedan igual. Es el motor de las calles de Bosa,
// con la cuesta: cada local va a la altura de su andén y, donde la calle cae demasiado, manda el frente de ladera. Lo que se ve por la
// puerta es siempre lo que dice el tablero. Los letreros son trazos con nombres de oficio, no de negocios de verdad.
import {porNegocio} from './casasBase.js'
import {ejes} from './usmeSurEjes.js'
import {tablero,lona,bandera,vitrinaPara,dibujoPara,luzDe,anotarCalles,azar,avisosPropios} from './narinoVitrinas.js'
const {min,max,floor,round,hypot,abs,PI}=Math,N='#f1efe8'
// Cada calle: acabados de los pisos altos, del primero, tableros [fondo, letra, detalle], toldos, andén, parte de avisos grandes, parte
// con toldo, hasta dónde llega desde el eje y oficios en orden.
const calles={
 // Carrera 6 Este: placas crema y blancas de lado a lado, algún coral con vidrio azul y ladrillo naranja.
 k6e:{alto:[['panete','#e2ddd0'],['tolete','#ffffff'],['panete','#d9d2c0'],['panete','#c98078'],['tolete','#f2e6dc'],['graniplast','#c9c6bb'],['bloque','#ffffff'],['panete','#8fae9c']],bajo:['#3f5f94','laja','#8a3a32'],tableros:[['#2f5f9f',N,'#e0c23c'],['#b2322c',N,'#f3dc8a'],['#f1efe8','#27508c','#b2322c'],['#2f7a4a',N,'#e0c23c'],['#d8b24a','#2b2b2b','#b2322c'],['#24262a','#e6d24a',N]],toldos:['#a8332e','#3f6f9c','#5d8262'],anden:'cemento',valla:.12,toldo:.36,rubros:'panaderia celulares moda comida drogueria tienda carnes peluqueria fruver miscelanea papeleria ferreteria'},
 // Calle 91 Sur: esquinas de vidrio negro y azul, gris y tablilla; primeros pisos lila, rojos y verdes.
 c91:{alto:[['graniplast','#5d6166'],['tolete','#ffffff'],['graniplast','#a9aca8'],['tableta','#fff1e4'],['panete','#cfc7b2'],['panete','#7f9fc0'],['tolete','#f2e6dc']],bajo:['#9a86b4','#a8423a','laja','#4a4d52'],tableros:[['#24262a',N,'#d8b24a'],['#b2322c',N,'#f3dc8a'],['#6a4a8f',N,'#e0c23c'],['#f1efe8','#b2322c','#2f7a4a'],['#27508c',N,'#e0c23c'],['#2f7a4a','#f3dc8a',N]],toldos:['#a8483e','#54739a','#7a6a9a'],anden:'tablon',valla:.13,toldo:.32,rubros:'ferreteria comida tienda panaderia drogueria moda fruver peluqueria celulares carnes taller miscelanea'},
 // Avenida Caracas: tres y cuatro pisos con franjas azules, verdes y amarillas; almacenes de ropa, zapatos y comida.
 ac14:{lejos:21,alto:[['panete','#7fae94'],['panete','#5f86b8'],['tolete','#ffffff'],['panete','#d8b657'],['graniplast','#c9ccca'],['tableta','#fff1e4'],['panete','#d5cdb8']],bajo:['laja','#4a4d52','#3f6a58'],tableros:[['#e0c23c','#27508c','#b2322c'],['#b2322c',N,'#f3dc8a'],['#24262a',N,'#d8b24a'],['#2f7a4a',N,'#e0c23c'],['#27508c',N,'#e0c23c'],['#c2447a',N,'#f3dc8a'],['#f1efe8','#2f7a4a','#b2322c']],toldos:['#2f6b5e','#a8332e','#c99a3a'],anden:'anden',valla:.2,toldo:.4,rubros:'moda comida drogueria celulares moda panaderia miscelanea peluqueria moda papeleria tienda ferreteria'},
 // Carrera 9A: ladrillo crudo de dos pisos, la ropa a la vista y algún frente azul con blanco.
 k9a:{alto:[['tolete','#ffffff'],['bloque','#ffffff'],['tolete','#e6dcd4'],['panete','#6f97b4'],['panete','#d5cdb8'],['tolete','#f2e6dc'],['panete','#c98a5f']],bajo:['#5f7f9c','tolete','#cfc7b2'],tableros:[['#f1efe8','#27508c','#b2322c'],['#b2322c',N,'#f3dc8a'],['#27508c',N,'#e0c23c'],['#e0c23c','#2b2b2b','#b2322c'],['#2f7a4a',N,'#e0c23c']],toldos:['#3f6f9c','#a8483e','#5d8262'],anden:'cemento',valla:.05,toldo:.42,rubros:'moda tienda panaderia fruver peluqueria comida drogueria miscelanea carnes papeleria celulares'},
 // Calle 81 Sur: ladrillo rojizo con ventana blanca corrida, marcos verde limón y rojo.
 c81:{alto:[['tolete','#ffffff'],['tolete','#e6dcd4'],['panete','#86b45a'],['panete','#b0483c'],['tableta','#e9c9bd'],['tolete','#f2e6dc'],['graniplast','#c9c6bb']],bajo:['#b5b0a4','laja','#86b45a'],tableros:[['#b2322c',N,'#f3dc8a'],['#5f9a3a',N,'#e0c23c'],['#f1efe8','#27508c','#b2322c'],['#24262a','#e6d24a',N],['#27508c',N,'#e0c23c'],['#d8702c',N,'#24262a']],toldos:['#5d8a4a','#a8332e','#54739a'],anden:'anden',valla:.08,toldo:.4,rubros:'comida tienda panaderia celulares drogueria fruver ferreteria peluqueria moda carnes miscelanea papeleria taller'},
 // Carrera 13: angosta, vidrio con vigas azules y amarillas, talleres y papelerías.
 k13:{alto:[['panete','#5f86b8'],['panete','#d8b657'],['tolete','#ffffff'],['graniplast','#c9ccca'],['panete','#d5cdb8'],['tolete','#f2e6dc']],bajo:['#d8b657','#4f6f9a','laja'],tableros:[['#27508c','#f3dc8a',N],['#e0c23c','#27508c','#b2322c'],['#b2322c',N,'#f3dc8a'],['#f1efe8','#2f7a4a','#b2322c'],['#24262a',N,'#d8b24a']],toldos:['#3f6f9c','#c99a3a','#a8483e'],anden:'cemento',valla:.05,toldo:.3,rubros:'papeleria tienda taller panaderia peluqueria drogueria miscelanea comida celulares ferreteria'},
 // Calle 93 Sur: verde, turquesa y beige, con andén de ladrillo.
 c93:{alto:[['panete','#6fae62'],['panete','#4f97a0'],['panete','#c9b492'],['tolete','#ffffff'],['panete','#77b39f'],['graniplast','#b9b0a0'],['tolete','#e6dcd4']],bajo:['#8a5a48','laja','#4f8f86'],tableros:[['#2f7a4a',N,'#e0c23c'],['#b2322c',N,'#f3dc8a'],['#f1efe8','#2f6f8f','#b2322c'],['#e0c23c','#b2322c','#27508c'],['#27508c',N,'#e0c23c'],['#24262a',N,'#6fc0a0']],toldos:['#5d8a4a','#a8483e','#3f7f8a'],anden:'tablon',valla:.08,toldo:.42,rubros:'fruver panaderia tienda comida peluqueria drogueria carnes moda celulares miscelanea papeleria ferreteria'},
 // Carrera 14L: edificios de cinco pisos en vidrio azul con franjas crema, y casas claras.
 k14l:{alto:[['panete','#e2dcc6'],['graniplast','#c9ccca'],['tolete','#ffffff'],['panete','#7f9fc0'],['tableta','#fff1e4'],['panete','#d5cdb8']],bajo:['#4f7f62','laja','#cfc7b2'],tableros:[['#27508c',N,'#e0c23c'],['#2f7a4a',N,'#e0c23c'],['#f1efe8','#b2322c','#27508c'],['#b2322c',N,'#f3dc8a'],['#e0c23c','#2b2b2b','#b2322c']],toldos:['#3f6f9c','#5d8262','#a8483e'],anden:'anden',valla:.1,toldo:.34,rubros:'drogueria panaderia tienda comida papeleria celulares peluqueria moda fruver miscelanea carnes'}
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
 for(let a=floor((min(t[1],t[3])-22)/M);a<=floor((max(t[1],t[3])+22)/M);a++)for(let b=floor((min(t[2],t[4])-22)/M);b<=floor((max(t[2],t[4])+22)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Sitio en la calle: su clave, los metros recorridos (cada tramo suelto arranca en otros diez mil) y el lado.
function sitioEn(x,z,lejos=1e9){
 let m=lejos,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m&&h<(calles[k].lejos??FRENTE)){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0,h]}}
 return cual
}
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
 q.comercio=1;q.calle_usmesur=calle;q.puesto_usmesur=[metros,lado];q.turno_usmesur=floor(metros/PASO)+lado*3;q.oficio_usmesur=oficioDe(l,q.turno_usmesur,lado);q.B=variante(q.B,q.oficio_usmesur)
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 q.toldo=C.toldos[floor(azar(id,7)*C.toldos.length)]
 if(r()<.76){
  const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m
  const b=r()<.6?C.bajo[floor(r()*C.bajo.length)]:null
  if(b)q.bajo=b[0]==='#'?['panete',b]:[b,'#ffffff'];else if(r()<.5)q.bajo=conPiel.includes(m)?['panete',q.abajo]:[m,c]
 }
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z);return c?calles[c].anden:undefined}
const banderas={panaderia:'n0',papeleria:'n1',comida:'n3'}
/** Primer piso de una casa con comercio: una puerta a los pisos de arriba y, bajo cada tablero, la vitrina de lo que ese tablero dice. */
// La vuelta de la esquina: a menos de siete metros del alcance de la calle.
const esquina=(x,z,k)=>ejes[k].some(o=>o.some((p,i)=>{if(!i)return false;const [a,b]=o[i-1],u=p[0]-a,v=p[1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-b-v*t)<(calles[k].lejos??FRENTE)+5}))
export function frenteComercio(c){
 const {q,n,L,vuelo,principal,pisos,x,z,u,v,id,poner,lejos,andenEn,altura,piso}=c
 if(!q.calle_usmesur||!q.comercio||L<2.4)return false
 // Sólo los lados que dan a la calle, o a la vuelta de su esquina; el frente sobre otra calle se queda como el de una casa.
 const otra=sitioEn(x+u*L/2,z+v*L/2),aqui=otra?.[0]??null
 // Casa entre dos calles de comercio: este lado sigue el orden de la suya.
 if(aqui&&aqui!==q.calle_usmesur){const {calle_usmesur,puesto_usmesur,turno_usmesur,oficio_usmesur}=q,o=calles[aqui].rubros.split(' '),t=floor(otra[1]/PASO)+otra[2]*3;Object.assign(q,{calle_usmesur:aqui,puesto_usmesur:[otra[1],otra[2]],turno_usmesur:t,oficio_usmesur:oficioDe(o,t,otra[2])});const hecho=frenteComercio(c);Object.assign(q,{calle_usmesur,puesto_usmesur,turno_usmesur,oficio_usmesur});return hecho}
 if(aqui!==q.calle_usmesur&&!esquina(x+u*L/2,z+v*L/2,q.calle_usmesur))return false
 const cae=andenEn(L-.3)-andenEn(.3),grandote=q.tipo==='bloque'||q.tipo==='bodega';if(!grandote&&(abs(cae)>1.05||andenEn(L/2)<-1.15))return false
 const C=calles[q.calle_usmesur],l=C.rubros.split(' '),grande=grandote,lado=q.puesto_usmesur[1],cual=i=>i?oficioDe(l,q.turno_usmesur,lado,i):q.oficio_usmesur
 if(!grande)c.bajo=true
 if(!n){if(!grande)poner('t0',L/2,.16+andenEn(L/2),lejos,min(L*.7,4.5),2.1);return true}
 const sube=max(0,altura(x,z)-piso,altura(x+u*L,z+v*L)-piso)*.6,m=grande?max(1,round(L/6)):L<8?1:round(L/5.4)
 // La puerta de la escalera va en una punta y no lleva tablero encima si la casa es ancha. En las esquinas los dos lados llevan local:
 // con el primer piso común, el aviso de la otra calle no iba con la vitrina.
 const puerta=!grande&&principal&&L>3.9?1.25:0,alFinal=azar(id,3)<.5,a0=puerta&&!alFinal?puerta:0,w=(L-puerta)/m
 const y=(grande?2.72:vuelo?2.5:2.36)+sube,h=grande?.95:pisos>1?.84:.7,o=vuelo+.05,alto=min(2.3,y-.2-sube)
 // En la bajada el local estira la cortina hasta su tablero, y un zócalo cierra lo que queda entre su piso y el andén.
 const ponga=(k,s,ancho,H=0,luz)=>{const Y=.16+andenEn(s);poner(k,s,Y,lejos,ancho,H||min(2.75,max(alto,y-.12-Y)),luz);const b=min(andenEn(s-ancho/2),andenEn(s+ancho/2));if(n===2&&Y-b>.24)c.cara('cemento',c.col('#cfcabd'),s-ancho/2,s+ancho/2,b+.02,Y+.01,lejos+.01)}
 if(puerta){const s=alFinal?L-.66:.66;ponga(q.puerta,s,.95,2.15);if(n===2)poner('m0',s+(alFinal?-.72:.72),1.4,lejos,.4,.34)}
 for(let i=0;i<m;i++){
  const b0=a0+i*w;let s0=(m===1&&L<8?0:b0)+.06,s1=(m===1&&L<8?L:b0+w)-.06,t=oficios[cual(i)],j=azar(id,17+i),par=C.tableros[(q.turno_usmesur+i)%C.tableros.length],comunes=avisosPropios(t[1]),texto=t[3+(floor((q.turno_usmesur+i)/3)+(id&1))%(t.length-3)],vitrina=vitrinaPara(texto,id+i,t[0])
  if(grande){if(n===2)poner(j<.14?'c2':vitrina,b0+w/2,.16+andenEn(b0+w/2),lejos+.03,min(3.4,w-.5),2.3)} // el bloque trae ventanas abajo: aquí van los locales
  else{
   // Una vitrina de hasta 3,2 m; lo que sobra es media cortina, reja o el garaje de la casa.
   const V=min(3.2,w-.3),sobra=w-.3-V-.2,izq=azar(id,23+i)<.5;let s=b0+.15+V/2
   if(sobra>.9&&izq)s+=sobra+.2
   if(j>.93&&m>1)ponga('c0',s,V);else ponga(vitrina,s,V,0,luzDe(vitrina,id+i))
   if(sobra>.9){const e=izq?b0+.15+sobra/2:b0+w-.15-sobra/2;if(sobra>2){ponga(azar(id,37+i)<.5?q.garaje:'c2',e,min(2.8,sobra),2.2);s0=max(s0,s-V/2-.25);s1=min(s1,s+V/2+.25)} // el tablero, sólo sobre su vitrina
    else{poner(q.reja,e,.94+andenEn(e),lejos,min(1.7,sobra),1.38)}}
  }
  // El aviso común queda detrás del tablero: por él sabe casasCalle.js qué mercancía sale al andén.
  if(n===2&&comunes.length&&!i)poner(comunes[0],(s0+s1)/2,y+.1,o+.02,1.2,.3)
  tablero(c,s0,s1,y,h,o,par,texto,dibujoPara(texto,t[2]),j,comunes.length&&vitrina===t[0]&&azar(id,29+i)<.22&&comunes[floor(azar(id,31+i)*comunes.length)],palabra)
  if(azar(id,61+i)<C.toldo)lona(c,s0+.05,s1-.05,y-.03,vuelo+.03,q.toldo??C.toldos[0])
  if(n===2&&!grande&&pisos>1&&banderas[cual(i)]&&azar(id,53+i)<.6)bandera(c,banderas[cual(i)],alFinal?s0+.3:s1-.3,3.5+sube)
 }
 // Aviso grande sobre el segundo piso, como en las casas que son un solo negocio; no repite la palabra del tablero.
 if(!grande&&pisos>2&&L>4&&azar(id,41)<C.valla){const t=oficios[q.oficio_usmesur];tablero(c,.12,L-.12,3.62+sube,1.5,vuelo+.03,C.tableros[floor(azar(id,43)*C.tableros.length)],t[3+(floor(q.turno_usmesur/3)+(id&1)+1)%(t.length-3)],t[2],.1+azar(id,47)*.6,null,palabra)}
 return true
}
/** La receta del barrio con sus calles de comercio encima. */
export const conComercio=B=>({...B,
 vestir(q,c){B.vestir?.call(this,q,c);vestirComercio(q,c)},
 frente(c){
  const {q}=c;if(!q.calle_usmesur)return B.frente?.call(B,c)
  q.comercio=1
  // El frente de ladera dibuja la casa entera: donde hay local, los pisos de arriba los pone casasPopulares.js.
  if(frenteComercio(c)){if(!B.gradas)B.frente?.call(B,c);return false}
  // Sin local en este lado, tampoco aviso: la vitrina de la otra calle no iría con él. Vuelve a 1 al empezar el lado siguiente.
  q.comercio=0;return B.frente?.call(B,c)},
 andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
