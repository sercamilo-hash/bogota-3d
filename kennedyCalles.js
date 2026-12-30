// Calles de comercio de Kennedy: la 42 Sur en El Palenque, la 78B, la 79 frente a la plaza de mercado, la 45 Sur en Nuevo Timiza
// y la Primero de Mayo. Las casas siguen siendo las de casasPopulares.js: aquí se le dice a su receta que en estos frentes hay
// locales, y encima van la pintura viva, los avisos en vector, los toldos y los letreros salientes. Los nombres con coordenada
// son de OpenStreetMap; los demás dicen sólo el oficio. También, los pompeyanos de las calles que mueren en un andén.
import {tools} from './parquesSalitre.js'
import {escribe,arco} from './clinicasPiezas.js'
import {letras} from './hospitalesNorte.js'
import {cadenas,logo,seEscribe,prepararLogos} from './cedritosLocales.js'
import {vitrina as dibujada} from './kennedyOrienteComercio.js'
import {vitrinasFontibon,pintor} from './fontibonCalles.js'
import {prepararFamilias} from './casasPopulares.js'
import {vitrinaPara,ponerVitrina,dibujoPara,tablero,encendida,anotarCalles} from './narinoVitrinas.js'
import {palabras} from './narinoLamina.js'
const {hypot,floor,min,max,abs,sin,round}=Math
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
// [eje, alcance desde el eje hasta el frente, colores de fachada, oficios]
const calles={
 palenque:[[[-7552,11348],[-7473,11453],[-7456,11479],[-7432,11503],[-7385,11528],[-7296,11575],[-7203,11624],[-7167,11643]],17,['#b9463c','#8fb58a','#7fa9c6','#d9a13c','#c9736b','#e2dccb'],['salsa','drogas','moda','mercado','pan','cel','carnes','remate','comida','belleza','papel','zapatos']],
 c78b:[[[-6706,9741],[-6754,9917],[-6784,10026],[-6846,10253],[-6892,10429],[-6918,10523],[-6949,10631],[-6986,10759]],21,['#d8d2c4','#6b3a33','#8a8f92','#c98f3a','#a9b5bb'],['moda','hogar','zapatos','cel','optica','comida','belleza','joyas','drogas','pan']],
 c79:[[[-7844,11198],[-7796,11124],[-7734,11021],[-7712,10960],[-7659,10765]],21,['#d6cbb0','#a9503f','#c7a24a','#8d9a8c'],['aves','carnes','fruver','plastico','electrico','hogar','comida','mercado','moda','drogas']],
 timiza:[[[-7846,11845],[-7773,11898],[-7723,11929],[-7582,11999],[-7505,12037],[-7485,12045]],16,['#b9583f','#e0d5bd','#79a3b8','#c9a14c','#9db08b'],['fruver','pan','comida','ferre','drogas','mercado','belleza','papel','fiesta','carnes']],
 mayo:[[[-6529,10775],[-6428,10689],[-6308,10581],[-6231,10509],[-6142,10426],[-6077,10365],[-6016,10314]],34,['#a8332e','#2c2f33','#d0a03a','#4c6f93','#b8b4aa'],['repuestos','frenos','lujos','llantas','motos','baterias','comida','bar','billar','ferre']]
}
// Las casas de la celda de al lado que dan a estas calles también llevan sus láminas.
anotarCalles(Object.entries(calles).flatMap(([k,[l]])=>l.slice(1).map((p,i)=>[k,...l[i],...p])),36)
export const celdasCalles='-24_41 -24_42 -25_41 -25_42 -25_43 -26_38 -26_39 -26_40 -26_42 -26_43 -27_40 -27_41 -27_42 -27_43 -28_46 -29_45 -29_46 -29_47 -29_48 -30_42 -30_43 -30_44 -30_45 -30_47 -31_44 -31_47 -24_40 -25_39'.split(' ')
// oficio: [letreros, fondo, tinta, toldo]
const oficios={salsa:[['SALSAMENTARIA','QUESOS Y JAMONES','LACTEOS'],'#7d1d3a','#ffffff','#a8332e'],drogas:[['DROGUERIA','DROGAS','FARMACIA'],'#f1efe8','#1f4f9c','#2f62a8'],moda:[['ROPA','MODA','ALMACEN','JEANS','PUNTO DE FABRICA'],'#26282c','#f2e9d2','#5b3f74'],
 mercado:[['AUTOSERVICIO','VIVERES','MINIMERCADO','GRANOS'],'#c9302c','#ffffff','#c9302c'],pan:[['PANADERIA','PAN Y CAFE','PASTELERIA'],'#e3b23c','#6b2f16','#a8542c'],cel:[['CELULARES','RECARGAS','ACCESORIOS'],'#2a2f7a','#ffffff','#2a2f7a'],
 carnes:[['CARNES','CARNICERIA','POLLO FRESCO'],'#b7241f','#ffffff','#b7241f'],remate:[['REMATES','VARIEDADES','TODO BARATO'],'#f0c419','#b7241f','#d98b1f'],comida:[['RESTAURANTE','ASADERO','EMPANADAS','COMIDAS RAPIDAS','CORRIENTAZO'],'#a5281f','#f6d24a','#c9302c'],
 belleza:[['PELUQUERIA','BARBERIA','UNAS'],'#1f2124','#e58fb3','#7a3f63'],papel:[['PAPELERIA','FOTOCOPIAS','INTERNET'],'#2f7f5b','#ffffff','#2f7f5b'],zapatos:[['CALZADO','ZAPATERIA','TENIS'],'#efece2','#23262a','#4a4f55'],hogar:[['HOGAR','COLCHONES','LENCERIA'],'#202327','#e0b64a','#4d5a68'],
 optica:[['OPTICA'],'#f3f3ef','#1f6f8c','#1f6f8c'],joyas:[['JOYERIA','RELOJERIA'],'#1d2b26','#dcc27a','#39554a'],aves:[['POLLO Y HUEVOS','PESCADERIA'],'#2f6fa8','#ffffff','#2f6fa8'],fruver:[['FRUTAS Y VERDURAS','FRUVER'],'#3f8f3a','#ffffff','#3f8f3a'],
 plastico:[['DESECHABLES','PLASTICOS'],'#f2f1ea','#c0392b','#3b6ea5'],electrico:[['ELECTRICOS','ILUMINACION'],'#f0c419','#1f2124','#3a3f45'],ferre:[['FERRETERIA','PINTURAS','CERRAJERIA'],'#e08a1e','#1f2124','#45494d'],fiesta:[['PINATERIA','DISFRACES'],'#b94a8e','#fff3b0','#7f4fa0'],
 repuestos:[['REPUESTOS','AUTOPARTES'],'#f0c419','#1f2124','#3a3f45'],frenos:[['FRENOS','EMBRAGUES'],'#1f3f7a','#ffffff','#1f3f7a'],lujos:[['LUJOS','VIDRIOS','CAR AUDIO'],'#1c1e21','#e6413a','#1c1e21'],llantas:[['LLANTAS','MONTALLANTAS'],'#22262b','#f0c419','#3a3f45'],motos:[['MOTOS','CASCOS'],'#c9302c','#ffffff','#23262a'],
 baterias:[['BATERIAS'],'#2f8f4e','#ffffff','#2f5f3f'],bar:[['BAR','TABERNA','ROCKOLA'],'#17181c','#f05aa5','#2c1f3a'],billar:[['BILLARES'],'#173d2c','#f2e6b8','#173d2c'],banco:[['BANCO'],'#0a2f6b','#ffffff',null],envios:[['ENVIOS','GIROS'],'#2f7a4a','#ffffff',null],juego:[['CASINO'],'#1c1e21','#e8b92e',null],flores:[['FLORES','FLORISTERIA'],'#3f6b3a','#ffffff','#3f8f3a']}
// Donde un negocio está en el mapa, su aviso va en su frente: [x, z, nombre, oficio]. De las cadenas va el logo que el juego ya tiene en
// vector (cadenas, en cedritosLocales.js); la que no lo tiene dice sólo el oficio. Ninguna va en letra corriente.
const conNombre=[[-6754,9965,{marca:'bbva'},'banco'],[-6777,10064,{marca:'avvillas'},'banco'],[-6943,10648,{marca:'bancobogota'},'banco'],[-6774,10050,{marca:'davivienda'},'banco'],[-6764,10007,{marca:'bancolombia'},'banco'],[-6715,9823,'CARBU','comida'],[-6759,9877,'FANTASIAS DEL MAR','aves'],[-6703,9770,'MATAHAMBRE','comida'],[-6705,9779,'MEGAFOOD','comida'],[-6953,10689,'HAMBURGUESAS','comida'],[-6952,10675,'SANDUCHES','comida'],[-6747,9947,{marca:'panamericana'},'papel'],[-6876,10417,'SUPERPHARMA','drogas'],[-6748,9844,'CASTEROLLI','comida'],[-6712,9805,'JUAREZ','comida'],
 [-7233,11593,'LAS DELICIAS','pan'],[-7382,11538,'MILOS BURGUER','comida'],[-7463,11442,'FARMAEXPRESS','drogas'],[-7236,11621,'BROASTER','comida'],[-7348,11562,'DONA GALLINA','comida'],[-7295,11585,'EMPANADAS DON JOSE','comida'],[-7319,11578,'LA 42','comida'],[-7274,11578,'LA BRASA','comida'],[-7355,11528,'EL NEVADO','bar'],[-7282,11567,'GALAPAN','pan'],[-7309,11551,'CARNES LA VILLA','carnes'],[-7312,11581,'NAPOLES','carnes'],[-7250,11584,'CONDOR','plastico'],[-7332,11571,'SKANDIA','plastico'],[-7261,11608,'SION','moda'],[-7349,11532,'OTERO','belleza'],[-7359,11557,'VITALITY','belleza'],
 [-7327,11542,'FERRELECTRICOS','ferre'],[-7370,11551,'LA VELENITA','mercado'],[-7282,11597,'EL PALENQUE','remate'],[-7245,11587,'GLOBAL COMUNICACIONES','cel'],[-7337,11568,'FANTY TORTAS','pan'],[-7305,11585,'LA ESQUINA DE LA TORTA','pan'],[-7300,11557,'FOTO DANIEL','cel'],[-7239,11589,'READY','papel'],[-7254,11612,'LACTEOS PALENQUE','salsa'],[-7343,11565,'PELUCHES FILEMON','fiesta'],[-7248,11615,'EL ESCORPION','remate'],[-7273,11571,'MERKAMAX','mercado'],
 [-7759,11035,'CASINO','juego'],[-7711,10913,'FARMACENTER','drogas'],[-7754,11017,'SURTIDORA DE AVES','aves'],[-7800,11158,'ELECTRICOS UNIDOS','electrico'],[-7706,10993,'ENVIOS','envios'],
 [-7544,12031,'A COMER','comida'],[-7792,11872,'HELADERIA NUEVO TIMIZA','pan'],[-7536,12037,'PICO DORADO','comida'],[-7719,11913,'ENLACE WEB','papel'],[-7821,11881,'PAGA TODO','envios'],[-7581,12008,'DROGUERIA NUEVO TIMIZA','drogas'],[-7577,11984,'LA ESPIGA DORADA','pan'],[-7738,11932,'FLOR DEL DATIL','pan'],[-7801,11892,'FLORISTERIA KEVIS','flores'],[-7519,12039,'LOS SOBRINOS','fruver'],[-7557,12024,'LA GRAN FERIA DEL CAMPO','fruver'],[-7703,11922,'TURMEQUE','mercado'],[-7522,12014,'EL AGUILA','ferre'],[-7837,11869,'FERRETERIA ESCOCIA','ferre'],[-7822,11879,'TRAJES TIPICOS','fiesta'],[-7542,12002,'MERCADOS EXPRESS','mercado'],[-7796,11869,'DROGUERIA','drogas']]
const azar=(x,z,k=0)=>{const h=sin(round(x*2)*12.9898+round(z*2)*78.233+k*37.719)*43758.5453;return h-floor(h)}
const aEje=(x,z,l)=>{let m=[1e9,0,0];for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v))),X=a+u*t-x,Z=b+v*t-z,d=hypot(X,Z);if(d<m[0])m=[d,X/(d||1),Z/(d||1)]}return m}
// Calle de comercio que da a este punto; con normal, sólo si el frente la mira.
export function calleDe(x,z,nx,nz){
 if(x>-6000||x<-7870||z<9720||z>12060)return null
 for(const k in calles){const [l,w]=calles[k],[d,u,v]=aEje(x,z,l);if(d<w&&(nx===undefined||u*nx+v*nz>.72))return k}
 return null
}
// ---------- Letras ----------
const O=arco,sinTilde={W:[1,[[0,1],[.24,0],[.32,0],[.5,.72],[.68,0],[.76,0],[1,1]]],K:[.68,[[.08,0],[.08,1]],[[.62,1],[.1,.42]],[[.26,.58],[.66,0]]],J:[.52,[[.42,1],[.42,.26],...O(.23,.24,.19,.24,0,-170,6)]],X:[.7,[[.02,0],[.68,1]],[[.02,1],[.68,0]]],
 2:[.6,[...O(.3,.72,.24,.28,160,-30,7),[.05,0],[.57,0]]],4:[.64,[[.46,0],[.46,1],[.04,.3],[.62,.3]]]}
const abc={...letras,...sinTilde}
const largoDe=t=>[...t].reduce((s,l)=>s+(abc[l]??abc[' '])[0]+.13,-.13)
const sinTildes=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,''),conTilde=new Map(Object.keys(palabras).map(t=>[sinTildes(t),t]))
// ---------- Frentes ----------
// Qué negocio va en este punto de la calle: el del mapa, si está justo aquí (un solo frente lleva cada nombre), o un oficio de los de esa calle.
const negocioEn=(k,X,Z,u,v)=>{const t=ficha(k,X,Z,u,v),[dicen]=oficios[t[0]],nombre=t[1]?.[2]??dicen[floor(azar(X,Z,9)*dicen.length)];return {of:t[0],marca:cadenas[nombre.marca],texto:nombre.marca?seEscribe(nombre.marca):conTilde.get(nombre)??nombre}}
const ficha=(k,X,Z,u,v)=>{const real=conNombre.reduce((m,q)=>{const d=hypot(q[0]-X-v*3,q[1]-Z+u*3);return d<m[0]&&abs((q[0]-X)*u+(q[1]-Z)*v)<1.6?[d,q]:m},[9.5,null])[1],van=calles[k][3];return [real?.[3]??van[floor(azar(X,Z,7)*van.length)],real]}
// Lo que se ve al entrar: una vitrina de lámina o, con «+», un dibujo de los de La Alquería o de Fontibón.
const adentro={salsa:'t0',drogas:'t3',moda:'t1',mercado:'t0',pan:'t2',cel:'t6',carnes:'ca_carnes',remate:'t8',comida:'t9',belleza:'t4',papel:'t5',zapatos:'gr_calzado',hogar:'gr_colchones',optica:'gr_optica',joyas:'c0',aves:'ca_carnes',fruver:'t7',plastico:'ca_estantes',electrico:'ca_ferreteria',ferre:'ca_ferreteria',fiesta:'t8',
 repuestos:'ca_taller',frenos:'ca_taller',lujos:'ca_ferreteria',llantas:'ca_taller',motos:'gr_motos',baterias:'ca_taller',bar:'gr_bar',billar:'+billar',juego:'+discoteca',banco:'+banco',envios:'+banco',flores:'+flores'}
// Lo que casasCalle.js saca al andén según el oficio.
const rubro={salsa:'tienda',drogas:'drogueria',moda:'moda',mercado:'tienda',pan:'panaderia',cel:'celulares',carnes:'carnes',comida:'comida',belleza:'peluqueria',papel:'papeleria',zapatos:'moda',aves:'carnes',fruver:'fruver',electrico:'ferreteria',ferre:'ferreteria',repuestos:'llantas',frenos:'llantas',lujos:'llantas',llantas:'llantas',motos:'llantas',baterias:'llantas'}
export {calles,oficios,conNombre,adentro,rubro,abc}
const pinta=(c,q)=>{ // un local se pinta entero: el primer piso y, a veces, el de arriba
 const [x,z]=q,k=calleDe(x,z);if(!k)return
 const l=calles[k][2],t=azar(x,z,1),color=l[floor(azar(x,z,2)*l.length)]
 if(t<.62){c.bajo=['panete',color];if(t<.36&&c.tipo!=='bloque'){c.tipo='pintado';c.alto=['pintado',color]}}
}
/** La receta del barrio con estas calles encima (casasComercio.js). Lejos de ellas no cambia nada. */
export function conCalles(base){
 return {...base,preparar:prepararLogos,
  vestir(q,o){
   const r=o.predio[3],m=[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length),calle=calleDe(...m)
   // El fondo del predio puede quedar más adentro que su frente: vale la esquina más cercana a la calle.
   const cerca=calle??r.map(p=>calleDe(...p)).find(Boolean)
   if(cerca&&azar(...m,5)<.9&&o.lote<900){q.comercio=q.comercio||1;pinta(q,calle?m:r.find(p=>calleDe(...p)))}
   base.vestir?.(q,o)
   if(cerca&&q.diseno){q.diseno.bajo=q.comercio?'local':q.diseno.bajo;q.diseno.toldo=1;q.diseno.gas=max(.65,q.diseno.gas);if(q.comercio)q.vuelo=min(q.vuelo||0,.35)}
  },
  frente(c){
   const {x,z,u,v,L}=c,mx=x+u*L/2,mz=z+v*L/2,k=c.q.comercio&&(c.principal||L>5)?calleDe(mx,mz,v,-u):null
   if(!k)return base.frente?.(c)
   // La receta reparte puertas, persianas y avisos: aquí se guardan, y cada boca abre con lo que vende el tablero que tiene encima.
   const tableros=[],bocas=[]
   const r=base.frente?.({...c,poner(m,s,y,o,w,h,col){
    if(/^(ob_a|a|ca_a_)/.test(m)&&w>1)tableros.push([s,y,o,w,h])
    else if(/^n\d/.test(m))return
    else if(/^(ob_)?[ct]\d$|^ca_(taller|carnes|asadero|ferreteria|estantes)$/.test(m)&&w>1.6)bocas.push([m,s,y,o,w,h,col])
    else return c.poner(m,s,y,o,w,h,col)
   }})
   // La receta que no dibuja su frente deja el primer piso a la casa común, que no sabe de oficios: aquí se arma, con puerta y locales.
   if(r!==true&&!bocas.length&&!/^bloque|bodega$/.test(c.q.tipo)){
    c.bajo=true;const {ANDEN,PISO1}=c.cotas,p=c.principal&&L>4.2?1.2:0,m=max(1,round((L-p)/3.8)),w=(L-p)/m;tableros.length=0
    if(p&&c.n)c.poner(c.q.puerta??'p1',.62,ANDEN+c.andenEn(.62),c.lejos,.95,2.15)
    for(let i=0;i<m;i++){const s=p+(i+.5)*w;bocas.push(['t0',s,ANDEN+c.andenEn(s),c.lejos,min(3.4,w-.3),2.3]);tableros.push([s,ANDEN+PISO1-.32,(c.vuelo||0)+.09,w-.1,.62])}
   }
   if(!tableros.length)tableros.push([L/2,c.cotas.ANDEN+c.cotas.PISO1-.32,(c.vuelo||0)+.09,min(L-.2,4.6),.62])
   for(const t of tableros)t.push(negocioEn(k,x+u*t[0],z+v*t[0],u,v))
   for(const [m,s,y,o,w,h,col] of bocas){
    const {of,texto,marca}=tableros.reduce((a,t)=>abs(t[0]-s)<abs(a[0]-s)?t:a)[5],X=x+u*s,Z=z+v*s,id=c.id+floor(s*3)
    // De día la mayoría abre: detrás de la persiana queda lo que vende el aviso.
    if(/c\d$/.test(m)&&!marca&&azar(X,Z,17)>=.7||c.n<1){c.poner(m,s,y,o,w,h,col);continue}
    const p=adentro[of][0]==='+'?adentro[of]:vitrinaPara(texto,id,adentro[of])
    if(p[0]!=='+'){ponerVitrina(c,p,s,y,o,w,h,id);continue}
    if(c.n===2&&vitrinasFontibon[p.slice(1)]){c.poner('t0',s,y,o,w,h);vitrinasFontibon[p.slice(1)](pintor(c.b,c.P,s,y,o+.012),w,h,azar(X,Z,18))}
    else if(vitrinasFontibon[p.slice(1)])c.poner('t0',s,y,o,w,h)
    else dibujada({...c,lejos:o},p.slice(1),s,w,y,id)
   }
   if(c.n)letreros(c,k,tableros);return r
  }}
}
function letreros(c,k,tableros){
 const {n,x,z,u,v,L,P,b,cara,losa,col,cotas:{ANDEN,PISO1,PISO},vuelo=0,pisos}=c
 for(const [i,[s,y,o,w0,h0,{of,marca,texto}]] of tableros.entries()){
  const X=x+u*s,Z=z+v*s,[,color,tinta,lona]=oficios[of],fondo=marca?.fondo??color
  const h=max(.6,h0),w=min(L-.08,max(w0,2.2)),a=s-w/2,e=s+w/2,F=o+.05
  // El aviso común queda detrás del tablero: por él sabe casasCalle.js qué mercancía sale al andén.
  if(n===2&&!i&&rubro[of])c.poner('ca_a_'+rubro[of]+'0',s,y+.1,o,1.2,.3)
  // La palabra de la lámina, si está; si no, tablero con canto y filo y el logo o las letras en trazos.
  if(!marca&&palabras[texto])tablero(c,a,e,y-.03,h+.06,F-.12,[fondo,tinta],texto,dibujoPara(texto),azar(X,Z,12)*.8)
  else cara('solid',col(fondo),a,e,y-.03,y+h+.03,F)
  if(n<2)continue
  if(marca||!palabras[texto]){
   losa(a,e,y+h+.03,.05,F+.03,col('#c9c7c0'))
   if(marca)logo(marca,e-a-.3,h*.7,([A,B],d)=>P(s-A,y+h/2+B,F+.012+d),(p,t)=>encendida(b,p,t))
   else{
    cara('solid',col(tinta).multiplyScalar(.8),a+.05,e-.05,y+.02,y+.045,F+.008);cara('solid',col(tinta).multiplyScalar(.8),a+.05,e-.05,y+h-.045,y+h-.02,F+.008)
    const largo=largoDe(texto),alto=min(h*.56,w*.86/(largo*.86)),W=largo*alto*.86
    escribe({n:1,P:(X,Y,d)=>P(s+W/2-X,Y,F+.012+d),cara3:(co,p)=>encendida(b,p,co)},texto,0,y+(h-alto)/2,W,alto,alto*.17,col(tinta),0,abc)
   }
  }
  b.face('warm',[P(a+.1,y-.075,F),P(a+.1,y-.035,F),P(e-.1,y-.035,F),P(e-.1,y-.075,F)],col('#ffffff'),[0,0,0,1,1,1,1,0])
  // Toldo de franjas sobre parte de los locales.
  if(lona&&!vuelo&&azar(X,Z,11)<.45){
   const N=max(3,round(w/.8)),g=w/N,Y0=y-.12,Y1=Y0-.34,D=o+1.08
   for(let j=0;j<N;j++){const t=col(j&1?'#e9e5da':lona),A=a+j*g,E=A+g,p=[P(A,Y1,D),P(A,Y0,o+.02),P(E,Y0,o+.02),P(E,Y1,D)];b.face('solid',[p[1],p[0],p[3],p[2]],t);b.face('solid',p,t.clone().multiplyScalar(.5));cara('solid',t.clone().multiplyScalar(.86),A,E,Y1-.16,Y1,D)}
  }
  // Letrero saliente, de canto a la calle.
  if(!i&&pisos>1&&azar(X,Z,13)<.4){
   const S=azar(X,Z,14)<.5?.45:L-.45,y0=ANDEN+PISO1+.55,q=vuelo+.12,co=col(fondo),h1=1.25,w1=.78
   for(const [A,B,d] of [[q,q+w1,-.05],[q+w1,q,.05]]){b.face('solid',[P(S+d,y0,A),P(S+d,y0+h1,A),P(S+d,y0+h1,B),P(S+d,y0,B)],co);const m=(A+B)/2,l=(B-A)*.3;for(const [ya,yb] of [[.2,.34],[.46,.6],[.72,1.02]])b.face('solid',[P(S+d*1.2,y0+ya,m-l),P(S+d*1.2,y0+yb,m-l),P(S+d*1.2,y0+yb,m+l),P(S+d*1.2,y0+ya,m+l)],col(tinta))}
   b.face('solid',[P(S-.05,y0,q+w1),P(S-.05,y0+h1,q+w1),P(S+.05,y0+h1,q+w1),P(S+.05,y0,q+w1)],co)
  }
 }
 // Reflectores de los bares de la Primero de Mayo.
 if(k==='mayo'&&n===2&&azar(x,z,15)<.3)for(let s=.6;s<L-.4;s+=1.5)b.face('warm',[P(s-.12,ANDEN+PISO1+.06,vuelo+.2),P(s-.12,ANDEN+PISO1+.2,vuelo+.2),P(s+.12,ANDEN+PISO1+.2,vuelo+.2),P(s+.12,ANDEN+PISO1+.06,vuelo+.2)],col('#ffffff'),[0,0,0,1,1,1,1,0])
}
// ---------- Pompeyanos ----------
// Calles que acaban a dos o tres metros de otra, con el andén cruzado: el paso queda como pompeyano, con rampa a los dos lados.
// [x, z del final de la calle, rumbo (u, v), media calzada, dónde empieza y acaba la losa levantada]
export const pompeyanos=[[-6058,10098,-.258,.966,3.6],[-6422.7,9819.1,.279,-.96,3.6],[-6498.3,10344,-.965,-.264,3.6],[-6891.6,10897.4,-.799,.601,3.6],[-7726.2,12042.9,-.464,-.886,3.6]]
const alcance=[[2.7,4.2],[2.9,4.5],[2.8,4.2],[2.9,4.55],[2.9,6.6]]
function pompeyano(b,altura,T,n,[x,z,u,v,w],[s0,s1]){
 const {cota}=tools(b,altura,T,n),P=(s,o,y)=>{const X=x+u*s-v*o,Z=z+v*s+u*o;return [X,y+cota([X,Z]),Z]}
 const losa=(a,e,y0,y1,c,m='pavers')=>{for(let i=0;i<4;i++){const o=-w+i*w/2,p=o+w/2,q=[P(a,o,y0),P(e,o,y1),P(e,p,y1),P(a,p,y0)];if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0)q.reverse();b.face(m,q,c,q.flatMap(([X,,Z])=>[X%64/2,Z%64/2]))}}
 losa(s0,s1,.318,.318,'#c4b0a4');losa(s0-1.25,s0,.2,.318,'#a9aaa8','road');losa(s1,s1+1.25,.318,.2,'#a9aaa8','road')
 if(n===2)for(const [a,g] of [[s0-1.1,1],[s1+1.1,-1]])for(let i=0;i<5;i++){const o=-w+.5+i*(2*w-1)/4,q=[P(a,o-.28,.224),P(a,o+.28,.224),P(a+g*.8,o,.306)];if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0)q.reverse();b.face('solid',q,'#cfc9ae')}
}
export const sustituye=()=>false
/** Las láminas de vitrinas y letreros, sólo en estas cuadras. */
export const prepararCelda=()=>Promise.all([prepararFamilias(['-vitrinas','-gremios']),prepararLogos()]).catch(e=>console.warn('Sin vitrinas',e))
export function* dibujar(b,t,n,d,altura,T){
 if(!n)return
 for(const [i,p] of pompeyanos.entries())if(celdaDe(p[0],p[1])===t.id){pompeyano(b,altura,T,n,p,alcance[i]);yield}
}
