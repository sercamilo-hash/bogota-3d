// Calles comerciales de La Estancia, Perdomo, La Primavera, Santa Viviana, Olarte y Bosa La Estación: acabados, locales, tableros,
// toldos y andén de cada una. Envuelve las recetas de casasBarrios.js: casasPopulares.js arma las casas y aquí se decide qué cambia
// en las que dan a estas calles. La vitrina va siempre con el aviso: el local común se cambia por uno del oficio, hecho con piezas de
// la lámina o con volumen propio (panadería, droguería, peluquería, papelería, fruver y restaurante). Los letreros son trazos y
// dicen el oficio, no negocios de verdad. Gente y puestos: bosaOrienteGente.js. Ejes: OpenStreetMap (ODbL).
import {porNegocio} from './casasBase.js'
import {vitrinaPara,luzDe,encendida,anotarCalles,azar,avisosPropios} from './narinoVitrinas.js'
import {piezas} from './casasPiezas.js'
const {min,max,floor,round,hypot,abs}=Math
const ejes={"cr75":[[[-7732.4,14702.1],[-7778.4,14616.2],[-7784.3,14605],[-7808,14560.8],[-7823.5,14531.8],[-7895.7,14389.2],[-7918.1,14349],[-7922.1,14341.9],[-7935.8,14315],[-7938.3,14308.7],[-7940.2,14294.7],[-7941.8,14289.6],[-7944,14284.6],[-8021.3,14160.5]]],"cl60a":[[[-6953.4,14279.8],[-6959,14280.4],[-6967.9,14279.8],[-7040,14291.9],[-7071.8,14297.2],[-7092.1,14303],[-7117.3,14314.7],[-7137.5,14324.9],[-7179.6,14347.6],[-7182.3,14349],[-7273.4,14395.3],[-7296,14403.4],[-7331.5,14416.2],[-7338.7,14418.3],[-7367.1,14422.8],[-7452.7,14449.1],[-7512,14471.3],[-7517.6,14474.2],[-7552,14493.8],[-7608.5,14526],[-7757.3,14605],[-7778.4,14616.2],[-7808,14631.5],[-7917.1,14687.8],[-7942.4,14700.5]]],"cr72":[[[-6528,14836.6],[-6540.6,14823.7],[-6584.6,14778.6],[-6627.8,14734.3],[-6713.8,14646.3],[-6754.5,14605.7],[-6755.1,14605],[-6758.5,14601.5],[-6784,14573.8],[-6806.8,14549.1],[-6824.5,14527.5],[-6836.1,14506.4],[-6876.3,14428],[-6914.8,14352.9],[-6916.9,14349],[-6953.4,14279.8],[-7040,14106.5]]],"cl62d":[[[-7505.4,14753.1],[-7552,14777.1],[-7714.2,14861],[-7727.3,14867.8],[-7808,14908.9],[-7957.5,14985.1],[-7980.3,14997.3]]],"cr77h":[[[-8961.9,14634.5],[-8926.6,14620],[-8912.9,14605],[-8832,14516.7],[-8823.3,14507.2],[-8676.8,14349],[-8576,14240.1],[-8544.9,14206.5]]],"cr77i":[[[-8387.9,14023.4],[-8408.6,14040.8],[-8470.6,14093],[-8558.8,14167.2],[-8564.9,14172],[-8568,14175.2],[-8576,14184.8],[-8630.8,14250.8],[-8640,14261.8],[-8644,14265.6],[-8717.1,14323.8]]],"cr78b":[[[-8732.1,13741.2],[-8793.8,13808],[-8821.4,13837],[-8832,13848.1],[-8880.6,13899],[-8965.6,13985.1],[-9008.8,14030.9],[-9070.7,14093],[-9088,14110.3],[-9113.1,14135.4],[-9191.8,14213.1],[-9278.9,14275.8]]],"c75d":[[[-7055.9,16145.4],[-7061.2,16146.1],[-7068.4,16145.6],[-7097.7,16141],[-7260.2,16115.4],[-7268.5,16113.7],[-7292.5,16106.5]],[[-7055.9,16145.4],[-7040.7,16141],[-7040,16140.8],[-6967.5,16119.5],[-6942.7,16111.3],[-6910,16102.6],[-6878.2,16091.8],[-6824.8,16075.6],[-6784,16063.9]]]}
const N='#f1efe8'
// Cada calle: hasta dónde llega el andén desde el eje (10,5 m si no se dice), acabados del frente, tableros [fondo, letra], toldos,
// andén, parte de avisos grandes, parte con toldo y oficios en orden.
const calles={
 // Carrera 75, el eje de La Estancia: edificios grises y crema con franjas oscuras, sombrillas en la acera y andén de cemento.
 cr75:{lejos:12,alto:[['graniplast','#8f9296'],['panete','#d6cdb6'],['tolete','#ffffff'],['graniplast','#6d7278'],['panete','#c9b98f'],['tableta','#fff1e4']],bajo:['laja','#5f6b52','tolete'],tableros:[['#d8b24a','#2b2b2b'],['#46714f',N],['#9c3a34',N],['#27508c',N],['#e4e2da','#9c3a34']],toldos:['#a8483e','#4f8a58','#54739a'],anden:'cemento',valla:.12,toldo:.55,rubros:'moda drogueria panaderia asadero celulares tienda peluqueria calzado fruver restaurante variedades papeleria carnes'},
 // Calle 60A Sur, de La Estancia a Galicia: ladrillo, vinotinto y mostaza; locales de barrio entre conjuntos.
 cl60a:{lejos:12,alto:[['tolete','#ffffff'],['panete','#9c5a50'],['panete','#cfa85e'],['tableta','#fff1e4'],['panete','#dcd4c0'],['graniplast','#a9a9a4']],tableros:[['#9c3a34',N],['#e4e2da','#27508c'],['#d8b24a','#2b2b2b'],['#27508c','#e8c95a']],toldos:['#8a4a44','#54739a'],anden:'tablon',valla:.06,toldo:.35,rubros:'panaderia tienda ferreteria drogueria restaurante papeleria peluqueria fruver carnes'},
 // Carrera 72, el centro de Perdomo: bloques de ladrillo con bandas amarillas, toldos rojos y andén rojo.
 cr72:{lejos:14,alto:[['tolete','#ffffff'],['tolete','#f2e0d2'],['tableta','#ffffff'],['panete','#cdb27a'],['tolete','#ffe9d8'],['graniplast','#b9b4a8']],bajo:['tolete','#a5463b'],tableros:[['#d8b24a','#9c2f2a'],['#d8b24a','#2b2b2b'],['#9c3a34',N],['#24262a','#e0b13a'],['#e4e2da','#27508c']],toldos:['#b2392f','#b2392f','#c99a52'],anden:'baldosa',valla:.1,toldo:.6,rubros:'asadero moda drogueria celulares panaderia restaurante calzado variedades tienda peluqueria'},
 // Calle 62D Sur, La Primavera y María Cano: casas en cuesta, vinotinto, crema y piedra.
 cl62d:{alto:[['panete','#8f3f42'],['panete','#d9d2be'],['laja','#efe6da'],['tolete','#ffffff'],['panete','#d3b95e'],['panete','#a9b7a0']],tableros:[['#e4e2da','#9c3a34'],['#46714f',N],['#27508c',N],['#d8b24a','#2b2b2b']],toldos:['#54739a','#5d8262'],anden:'cemento',valla:.04,toldo:.3,rubros:'tienda panaderia peluqueria fruver ferreteria carnes papeleria drogueria'},
 // Carrera 77H, la calle viva de Bosa La Estación: mostaza, verde, blanco y azul, con sombrillas rojas.
 cr77h:{lejos:13,alto:[['panete','#dba23c'],['panete','#8fae7c'],['panete','#e4e2da'],['panete','#4f84b8'],['tolete','#ffffff'],['graniplast','#c9c6bc'],['panete','#5fa39a']],bajo:['#dba23c','#4f84b8','laja'],tableros:[['#b8432f',N],['#27508c',N],['#d8b24a','#2b2b2b'],['#46714f',N],['#e4e2da','#b8432f']],toldos:['#b2392f','#3f6a9c','#c99a52'],anden:'anden',valla:.12,toldo:.6,rubros:'restaurante tienda taller panaderia moda drogueria asadero celulares fruver peluqueria ferreteria'},
 // Carrera 77I: casas de dos pisos verde claro, naranja y ladrillo con balaustre.
 cr77i:{alto:[['panete','#c3cdb8'],['tolete','#ffffff'],['panete','#d9b648'],['panete','#d0683f'],['tableta','#fff1e4'],['panete','#d8d2c0']],bajo:['#d0683f','#c3cdb8'],tableros:[['#e4e2da','#46714f'],['#c9603a',N],['#27508c',N],['#d8b24a','#2b2b2b']],toldos:['#5d8262','#c9603a'],anden:'cemento',valla:.04,toldo:.35,rubros:'tienda peluqueria panaderia papeleria ferreteria restaurante variedades taller'},
 // Carrera 78B, Olarte: azul grisáceo, blanco de vidrio azul y ladrillo; accesorios para carro, gimnasio y eventos.
 cr78b:{lejos:12,alto:[['panete','#9fb0bd'],['panete','#e2e2de'],['tolete','#ffffff'],['graniplast','#8b9094'],['panete','#7fa39d'],['tableta','#fff1e4']],bajo:['tolete','#6b3a34'],tableros:[['#a9b83c','#26331c'],['#e4e2da','#2b3a5c'],['#24262a',N],['#9c3a34',N],['#27508c',N]],toldos:['#54739a','#8b8a88'],anden:'cemento',valla:.1,toldo:.25,rubros:'taller tienda restaurante ferreteria drogueria panaderia moda peluqueria carnes papeleria'},
 // Calle 75D Sur, Santa Viviana: ladrillo a la vista, verde y amarillo, toldos azules en la esquina.
 c75d:{lejos:12,alto:[['tolete','#ffe9d8'],['panete','#8fb07a'],['tolete','#ffffff'],['panete','#d3b95e'],['graniplast','#b9b4a8'],['panete','#6fa8a0']],tableros:[['#27508c',N],['#d8b24a','#2b2b2b'],['#e4e2da','#9c3a34'],['#46714f',N]],toldos:['#3f5fa8','#3f5fa8','#a8483e'],anden:'cemento',valla:.06,toldo:.5,rubros:'tienda fruver panaderia drogueria carnes peluqueria celulares ferreteria restaurante variedades'}
}
// Oficio: de dónde sale su vitrina, el negocio de casasCalle.js que saca su mercancía al andén, los avisos pintados que le quedan y
// lo que dice el tablero.
export const oficios={
 tienda:{v:'ca_estantes',r:'tienda',a:[0,1,2,3],t:['SUPERMERCADO','AUTOSERVICIO','VÍVERES','MINIMERCADO','CIGARRERÍA']},
 panaderia:{v:'t2',r:'panaderia',a:[0,1],t:['PANADERÍA','PAN CALIENTE','PAN Y CAFÉ','PASTELERÍA']},
 peluqueria:{v:'t4',r:'peluqueria',a:[0,1],t:['PELUQUERÍA','BARBERÍA','SALA DE BELLEZA']},
 ferreteria:{v:'ca_ferreteria',r:'ferreteria',a:[0,1],t:['FERRETERÍA','HERRAMIENTAS','ELÉCTRICOS','TORNILLOS']},
 taller:{v:'ca_taller',r:'llantas',a:[0,1],t:['LLANTAS','MONTALLANTAS','LUBRICANTES','REPUESTOS','TALLER DE MOTOS']},
 papeleria:{v:'t5',r:'papeleria',a:[0],t:['PAPELERÍA','FOTOCOPIAS','ÚTILES Y REGALOS']},
 asadero:{v:'ca_asadero',r:'comida',a:[],t:['ASADERO','POLLO ASADO','BROASTER']},
 restaurante:{v:'t9',r:'comida',a:[0],t:['RESTAURANTE','ALMUERZOS','COMIDAS RÁPIDAS','CORRIENTAZO']},
 variedades:{v:'t8',r:'miscelanea',a:[0,1],t:['VARIEDADES','MISCELÁNEA','TODO HOGAR','PIÑATERÍA']},
 carnes:{v:'ca_carnes',r:'carnes',a:[0],t:['CARNES','CARNES FINAS','FAMA','RES Y CERDO']},
 drogueria:{v:'t3',r:'drogueria',a:[0],t:['DROGUERÍA','DROGAS','FARMACIA']},
 fruver:{v:'t7',r:'fruver',a:[0,1],t:['FRUVER','FRUTAS Y VERDURAS','LA COSECHA']},
 moda:{v:'t1',r:'moda',a:[0,1],t:['ROPA','JEANS','MODA','UNIFORMES']},
 calzado:{v:'gr_calzado',r:'moda',a:[2],t:['CALZADO','ZAPATERÍA','TENIS']},
 celulares:{v:'t6',r:'celulares',a:[0],t:['CELULARES','ACCESORIOS','TECNOLOGÍA']}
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
 A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.32],[.64,.32]]],B:[.7,[[0,0],[0,1],[.44,1],[.63,.77],[.42,.53],[0,.53]],[[.42,.53],[.7,.27],[.48,0],[0,0]]],C:[.7,[[.7,.84],[.42,1],[0,.74],[0,.26],[.42,0],[.7,.16]]],D:[.72,[[0,0],[0,1],[.45,1],[.72,.74],[.72,.26],[.45,0],[0,0]]],
 E:[.6,[[.6,1],[0,1],[0,0],[.6,0]],[[0,.52],[.5,.52]]],F:[.58,[[.58,1],[0,1],[0,0]],[[0,.5],[.48,.5]]],G:[.74,[[.72,.84],[.42,1],[0,.74],[0,.26],[.42,0],[.74,.16],[.74,.46],[.42,.46]]],H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.5],[.7,.5]]],I:[0,[[0,0],[0,1]]],J:[.5,[[.5,1],[.5,.2],[.34,0],[.14,0],[0,.18]]],
 L:[.56,[[0,1],[0,0],[.56,0]]],M:[.92,[[0,0],[0,1],[.46,.3],[.92,1],[.92,0]]],N:[.72,[[0,0],[0,1],[.72,0],[.72,1]]],O:[.72,O],P:[.64,[[0,0],[0,1],[.46,1],[.66,.73],[.46,.45],[0,.45]]],Q:[.72,O,[[.44,.26],[.76,-.06]]],R:[.68,[[0,0],[0,1],[.46,1],[.66,.73],[.46,.46],[0,.46]],[[.36,.46],[.68,0]]],
 S:[.66,[[.64,.86],[.32,1],[.02,.76],[.16,.55],[.52,.45],[.66,.24],[.34,0],[0,.14]]],T:[.72,[[0,1],[.72,1]],[[.36,1],[.36,0]]],U:[.7,[[0,1],[0,.22],[.18,0],[.52,0],[.7,.22],[.7,1]]],V:[.78,[[0,1],[.39,0],[.78,1]]],X:[.72,[[0,0],[.72,1]],[[0,1],[.72,0]]],Y:[.74,[[0,1],[.37,.46],[.74,1]],[[.37,.46],[.37,0]]],Z:[.68,[[0,1],[.68,1],[0,0],[.68,0]]]}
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
// ---------- Vitrinas ----------
// Cada oficio tiene su pieza propia en la tabla, con coordenadas que ninguna otra usa. Al dibujar la casa, esa cara nunca llega: se
// cambia por la vitrina del oficio que le toca a ese pedazo de frente, y los avisos pintados, por los del mismo oficio.
const nombres=Object.keys(oficios),CALLE='carpinteria-calle'
for(const [i,n] of nombres.entries())piezas['or_'+n]=[.3+i*.01,.0011,.308+i*.01,.0091,2.7,2.3]
const llave=(a,g)=>round(a*1e5)+'_'+round(g*1e5),deAviso=new Map(),deBandera=new Map(),deLocal=new Set(nombres.map(n=>llave(...piezas['or_'+n])))
for(const n in piezas){const [a,g,,,,,f='']=piezas[n];if(/^(ca_a_|a\d)/.test(n))deAviso.set(f+llave(a,g),n);if(/^n\d$/.test(n))deBandera.set(f+llave(a,g),n)}
const tono=c=>parseInt(c.slice(1),16)
// Marco de una vitrina: t de 0 a w a lo largo, h desde el piso, d hacia la calle.
function marco(cara,[A,B,C,D]){
 const w=hypot(D[0]-A[0],D[2]-A[2])||1,u=(D[0]-A[0])/w,v=(D[2]-A[2])/w,H=B[1]-A[1],P=(t,h,d)=>[A[0]+u*t+v*d,A[1]+h,A[2]+v*t-u*d]
 return {w,H,P,
  // Pieza de la lámina repetida las veces que quepa sin estirarse.
  l:(n,t0,t1,h0,h1,d=.02,luz='#ffffff')=>{const [a,g,e,k,,,f='']=piezas[n];cara('carpinteria'+f,[P(t0,h0,d),P(t0,h1,d),P(t1,h1,d),P(t1,h0,d)],luz,[e,1-g,e,1-k,a,1-k,a,1-g])}}
}
function vitrina(cara,p,oficio,texto,semilla,n){
 const m=marco(cara,p),{w,H}=m,o=oficios[oficio],pieza=vitrinaPara(texto,semilla,o.v)
 // Debajo queda el local abierto de siempre, si el de adelante no lo es: por él sabe casasCalle.js que este saca mercancía al andén.
 if(n===2&&!/^t\d/.test(pieza))m.l('t0',0,w,0,H,0)
 if(o.v==='ca_estantes'&&n===2&&w>2.2){m.l(o.v,0,w-.96,0,H,.02);m.l('ca_nevera',w-.95,w-.02,0,H,.03)}
 else m.l(pieza,0,w,0,H,.02,luzDe(pieza,semilla))
}
// Se pone una vez por cuadra: `lote` es propio de casasPopulares.js en cada armado.
export function instalar(c){
 const {b}=c;b.frenteOriente=c;if(b.conVitrinas)return
 b.conVitrinas=true;const cara=b.face
 b.face=(m,p,col,uv,nn)=>{
  if(uv?.length===8&&m.startsWith('carpinteria')){
   const F=b.frenteOriente,l=m.slice(11)+llave(uv[4],1-uv[7])
   if(deLocal.has(l)){const {s,oficio,texto}=localEn(F,p);return vitrina(cara,p,oficio,texto,F.id+floor(s*7),F.n)}
   if(F?.q.calle_estancia&&F.q.comercio){
    const bandera=deBandera.get(l),aviso=deAviso.get(l)
    if(bandera){const o=F.q.oficio_estancia,q=o==='panaderia'?'n0':o==='asadero'?'n3':null;if(!q)return;const [a,g,e,k]=piezas[q];return cara('carpinteria',p,col,[e,1-g,e,1-k,a,1-k,a,1-g])}
    if(aviso){const {oficio}=localEn(F,p),o=oficios[oficio],q=piezas['ca_a_'+o.r+(o.a.length?o.a[F.id%o.a.length]:0)];if(q){const [a,g,e,k]=q;return cara(CALLE,p,col,[e,1-g,e,1-k,a,1-k,a,1-g])}}
   }
  }
  return cara(m,p,col,uv,nn)
 }
}
// ---------- Ganchos de la receta ----------
const variantes=new Map()
function variante(B,oficio){
 let m=variantes.get(B);if(!m)variantes.set(B,m=new Map())
 if(!m.has(oficio))m.set(oficio,{...B,locales:[['or_'+oficio,1]],suyos:avisosPropios(oficios[oficio].r),avisos:porNegocio[oficios[oficio].r]??B.avisos})
 return m.get(oficio)
}
// Un frente ancho se parte en locales; cada uno, con su oficio.
const partes=(q,L)=>{const grande=q.tipo==='bloque'||q.tipo==='bodega';return grande||L>9?max(1,round(L/(grande?6:5.5))):1}
const oficioDe=(q,i)=>{const l=calles[q.calle_estancia].rubros.split(' ');return i?l[((q.turno_estancia+i)*3+floor(q.turno_estancia/l.length))%l.length]:q.oficio_estancia}
// Lo que dice el tablero del local i.
const dice=(q,id,oficio,i)=>{const t=oficios[oficio].t;return t[(floor((q.turno_estancia+i)/3)+(id&1))%t.length]}
function localEn(F,p){const x=(p[0][0]+p[2][0])/2,z=(p[0][2]+p[2][2])/2,s=(x-F.x)*F.u+(z-F.z)*F.v,m=partes(F.q,F.L),i=max(0,min(m-1,floor(s/F.L*m))),oficio=oficioDe(F.q,i);return {s,oficio,texto:dice(F.q,F.id,oficio,i)}}
export function vestirComercio(q,{r,predio}){
 const ring=predio[3];let sitio=null
 for(let i=0;i<ring.length&&!sitio;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];if(hypot(X-x,Z-z)>2)sitio=sitioEn((x+X)/2,(z+Z)/2)}
 // Los bloques de conjunto conservan su portería y su reja: el comercio va en las casas de la cuadra.
 if(!sitio||q.co)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 // El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo ni repiten tablero.
 q.calle_estancia=calle;q.puesto_estancia=[metros,lado];q.turno_estancia=floor(metros/5.6)+lado*3;q.oficio_estancia=l[(q.turno_estancia*3+lado*2+floor(q.turno_estancia/l.length))%l.length];q.B=variante(q.B,q.oficio_estancia)
 // Uno de cada seis sigue siendo casa: puerta, garaje y ventana.
 q.comercio=azar(id,5)<.84?1:q.comercio;if(!q.comercio)return
 q.semilla=id;while((q.semilla>>>3)%6!==5)q.semilla+=8
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 q.toldo=C.toldos[floor(azar(id,7)*C.toldos.length)]
 if(r()<.74){
  const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m
  const b=C.bajo&&r()<.6?C.bajo[floor(r()*C.bajo.length)]:null
  if(b)q.bajo=b[0]==='#'?['panete',b]:[b,'#ffffff'];else if(r()<.5)q.bajo=['tolete','tableta','laja','quemado','juntaBlanca'].includes(m)?['panete',q.abajo]:[m,c]
 }
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z);return c?calles[c].anden:undefined}
/** Tablero de un local: caja con marco y, de cerca, la palabra en trazos. s0 y s1, sus puntas; y, la base; o, la cara de atrás.
 *  estilo: 0 recta, 1 con filete, 2 inclinada, 3 con filete abajo, 4 angosta y alta. */
function tablero(c,s0,s1,y,h,o,[fondo,letra],texto,estilo){
 const {b,n,P,cara}=c,D=.12;cara('solid',c.col(fondo),s0,s1,y,y+h,o+D);if(n<2)return
 const F=tono(fondo);for(const q of [[P(s0,y,o),P(s0,y,o+D),P(s1,y,o+D),P(s1,y,o)],[P(s0,y+h,o+D),P(s0,y+h,o),P(s1,y+h,o),P(s1,y+h,o+D)],[P(s0,y,o),P(s0,y+h,o),P(s0,y+h,o+D),P(s0,y,o+D)],[P(s1,y,o+D),P(s1,y+h,o+D),P(s1,y+h,o),P(s1,y,o)]])b.face('solid',q,F)
 if(estilo===1){cara('solid',c.col(letra),s0+.05,s1-.05,y+.05,y+.09,o+D+.006);cara('solid',c.col(letra),s0+.05,s1-.05,y+h-.09,y+h-.05,o+D+.006)}
 const {ancho,trazos}=palabra(texto,estilo===1?.18:estilo===4?.2:.23),k=min(h*(estilo===4?.44:.56),(s1-s0-.44)/(ancho+(estilo===2?.3:0))),H=min(h*(estilo===1?.5:.56),k*(estilo===4?1.5:1.12)),m=(s0+s1)/2,y0=y+h*.47-H/2,co=tono(letra),t=estilo===2?.24:0
 if(H<.1)return
 if(estilo===3)cara('solid',c.col(letra),m-ancho*k/2,m+ancho*k/2,y0-h*.13,y0-h*.07,o+D+.008)
 for(const q of trazos)encendida(b,q.map(([a,e])=>P(m-(a+t*(e-.5))*k,y0+e*H,o+D+.012)),co)
}
// Lona inclinada con su faldón, por debajo del tablero.
function lona(c,s0,s1,y,o,color){
 const {b,P,cara,col,n}=c,f=o+.95,q=[P(s0,y,o),P(s0,y-.34,f),P(s1,y-.34,f),P(s1,y,o)];b.face('solid',[q[1],q[0],q[3],q[2]],col(color));cara('solid',col(color).multiplyScalar(.86),s0,s1,y-.55,y-.34,f)
 if(n===2)b.face('solid',q,col(color).multiplyScalar(.55))
}
export function frenteComercio(c){
 const {q,n,L,vuelo,principal,pisos,x,z,u,v,id,poner,lejos,andenEn,altura,piso}=c
 if(!q.calle_estancia||!q.comercio||!principal||!n||L<2.4||calleEn(x+u*L/2,z+v*L/2)!==q.calle_estancia)return
 // En la cuesta el tablero se sube con el andén; si el frente cae más de un metro, la casa queda con su aviso común.
 const h0=altura(x,z)-piso,h1=altura(x+u*L,z+v*L)-piso;if(abs(h1-h0)>1.1)return
 const C=calles[q.calle_estancia],grande=q.tipo==='bloque'||q.tipo==='bodega',m=partes(q,L),w=L/m
 const y=(grande?2.72:vuelo?2.5:2.36)+max(0,h0,h1)*.6,h=grande?.95:pisos>1?.84:.7,o=vuelo+.05
 for(let i=0;i<m;i++){
  const s0=i*w+.06,s1=(i+1)*w-.06,e=oficioDe(q,i),t=oficios[e],j=azar(id,17+i),par=C.tableros[(q.turno_estancia+i)%C.tableros.length]
  if(grande&&n===2){const s=(s0+s1)/2;poner(j<.2?'c2':'or_'+e,s,.16+andenEn(s),lejos+.03,min(3.4,w-.5),2.3)} // el bloque trae ventanas abajo: aquí van los locales
  if(!grande&&m===1&&j<.12&&t.a.length)continue // algunas conservan el aviso pintado que ya trae la casa
  // El aviso común queda detrás del tablero: por él sabe casasCalle.js qué mercancía sale al andén.
  const comun=porNegocio[t.r]?.[0];if(n===2&&comun&&!i)poner(comun,L/2,y+.1,o+.02,1.2,.3)
  tablero(c,s0,s1,y,h,o,par,dice(q,id,e,i),floor(azar(id,97+i)*5))
  if(azar(id,61+i)<C.toldo)lona(c,s0+.1,s1-.1,y-.03,vuelo+.03,C.toldos[floor(azar(id,71+i)*C.toldos.length)])
 }
 // Aviso grande sobre el segundo piso, como en las casas que son un solo negocio.
 if(!grande&&pisos>2&&L>4&&azar(id,41)<C.valla){const t=oficios[q.oficio_estancia];tablero(c,.12,L-.12,3.62+max(0,h0,h1)*.6,1.7,vuelo+.03,C.tableros[(q.turno_estancia+2)%C.tableros.length],t.t[(floor(q.turno_estancia/3)+(id&1)+1)%t.t.length],1)}
}
/** La misma receta con sus calles comerciales. */
export const comercial=B=>({...B,
 vestir(q,c){B.vestir?.call(this,q,c);vestirComercio(q,c)},
 frente(c){if(c.q.calle_estancia)instalar(c);else if(c.b.conVitrinas)c.b.frenteOriente=c;const hecho=B.frente?.(c);if(c.q.calle_estancia)frenteComercio(c);return hecho},
 andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
