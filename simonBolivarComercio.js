// Calles comerciales de Barrios Unidos y Engativá alrededor del Simón Bolívar: la Calle 72 de los muebles, la Carrera 70, la Calle
// 64C, la Carrera 68F y las calles 66 y 67 de los talleres. Las casas son las de casasPopulares.js; aquí se decide qué cambia en los
// frentes que dan a estas calles: el oficio, lo que se ve por la puerta, el tablero en trazos, el toldo y el andén. Los tableros
// dicen el oficio y no negocios de verdad. Ejes y oficios: OpenStreetMap (simonBolivarComercioDatos.js).
import {porNegocio} from './casasBase.js'
import {ejes,oficiosMapa,locales} from './simonBolivarComercioDatos.js'
import {vitrinaPara,ponerVitrina,encendida,anotarCalles} from './narinoVitrinas.js'
const {min,max,floor,round,hypot,abs}=Math
const N='#ece9e0'
// alcance: metros del eje al frente; altos: acabado y color de los pisos de arriba; tableros: fondo y letra; rubros: lo que se vende.
export const calles={
 // Muebles, colchones y tapicerías del Doce de Octubre y San Fernando, con almuerzaderos y droguerías entre medio.
 c72:{alcance:13.5,altos:[['ob_recocido','#ffffff'],['panete','#d6d2c6'],['graniplast','#a9adac'],['ob_prensado','#ffffff'],['panete','#8d9aa2'],['ob_crema','#ffffff'],['tableta','#fff1e4']],
  tableros:[['#24262a','#e3c15a'],['#e9e6dc','#7a2d28'],['#2b4a78',N],['#7a2d28',N],['#e0b13a','#2b2b2b'],['#e9e6dc','#24262a'],['#39584a',N]],anden:'anden',rubros:'muebles colchones comida muebles pinturas drogueria muebles panaderia tienda muebles odontologia colchones cafe ferreteria'},
 // Avenida 70: restaurantes, repuestos, ferreterías y pinturas.
 k70:{alcance:12.5,altos:[['ob_recocido','#ffffff'],['quemado','#ffffff'],['panete','#d9d2bf'],['pintado','#b98a5e'],['graniplast','#9a9f9c'],['ob_crema','#ffffff'],['panete','#93a7a0']],
  tableros:[['#b03a2e',N],['#e0b13a','#2b2b2b'],['#1f2124','#e0b13a'],['#2b4a78','#e9d27a'],['#e9e6dc','#2b4a78'],['#46714f',N],['#d9772e','#24262a']],anden:'cemento',rubros:'comida repuestos ferreteria panaderia taller comida pinturas tienda cafe drogueria ferreteria bicicletas comida celulares'},
 // Calle 64C, Bosque Popular: comercio de barrio frente al separador arbolado.
 c64c:{alcance:12,altos:[['ob_recocido','#ffffff'],['ob_prensado','#ffffff'],['panete','#d8cda9'],['ob_crema','#ffffff'],['panete','#86a3a8'],['tableta','#ffffff']],
  tableros:[['#b8432f',N],['#e0b13a','#8a2f28'],['#3f7a4c',N],['#e9e6dc','#b8432f'],['#2f6f74',N],['#e9e6dc','#2b4a78']],anden:'tablon',rubros:'comida panaderia fruver drogueria peluqueria carnes tienda papeleria cafe mascotas moda miscelanea'},
 // Carrera 68F, Bellavista Occidental: casas de tres pisos con tienda, óptica, pescadería y papelería.
 k68f:{alcance:11.5,altos:[['ob_recocido','#ffffff'],['panete','#d3b678'],['ob_prensado','#ffffff'],['graniplast','#b4afa2'],['panete','#8b9ca8'],['ob_liston','#ffffff']],
  tableros:[['#e9e6dc','#2f6f74'],['#7a2d28','#ecd9a0'],['#2b4a78',N],['#e0b13a','#2b2b2b'],['#46714f',N]],anden:'anden',rubros:'panaderia papeleria comida fruver peluqueria tienda drogueria carnes celulares cafe calzado miscelanea'},
 // Calles 66 y 67, San Miguel y La Libertad: latonería, llantas y repuestos hasta la Carrera 30.
 c66:{alcance:11.5,altos:[['panete','#cfcabb'],['graniplast','#8f9493'],['ob_placa','#ffffff'],['ob_recocido','#ffffff'],['pintado','#c0a264'],['panete','#7f93a3']],
  tableros:[['#e0b13a','#24262a'],['#1f2124','#e2574c'],['#2b4a78',N],['#b03a2e','#f0e2b0'],['#e9e6dc','#24262a']],anden:'cemento',rubros:'taller repuestos comida taller pinturas repuestos tienda ferreteria taller bicicletas repuestos panaderia'}
}
// Oficio: [mercancía que casasCalle.js saca al andén, letreros…]
export const oficios={
 muebles:[null,'MUEBLES','SALAS Y COMEDORES','SILLAS','MUEBLES EN CEDRO','TAPICERÍA','ALCOBAS'],colchones:[null,'COLCHONES','CORTINAS','ESPUMAS','LENCERÍA'],
 taller:['llantas','LATONERÍA Y PINTURA','FRENOS','LLANTAS','ALINEACIÓN','MECÁNICA','TALLER'],repuestos:['llantas','REPUESTOS','AUTOPARTES','LUJOS','RADIADORES','MOTOS'],
 ferreteria:['ferreteria','FERRETERÍA','ELÉCTRICOS','TORNILLOS','CERRAJERÍA'],pinturas:['ferreteria','PINTURAS','COLORES Y ACABADOS'],
 comida:['comida','RESTAURANTE','ASADERO','ALMUERZOS','PIQUETEADERO','PIZZERÍA','EMPANADAS'],cafe:['panaderia','CAFETERÍA','ONCES','JUGOS','HELADERÍA'],
 panaderia:['panaderia','PANADERÍA','PASTELERÍA','PAN CALIENTE'],drogueria:['drogueria','DROGUERÍA','DROGAS'],tienda:['tienda','AUTOSERVICIO','VÍVERES','CIGARRERÍA','MINIMERCADO'],
 fruver:['fruver','FRUVER','FRUTAS Y VERDURAS'],carnes:['carnes','CARNES FINAS','PESCADERÍA','POLLO Y HUEVOS'],peluqueria:['peluqueria','PELUQUERÍA','BARBERÍA','UÑAS'],
 moda:['moda','ROPA','JEANS','UNIFORMES'],calzado:['moda','CALZADO','BOLSOS'],papeleria:['papeleria','PAPELERÍA','FOTOCOPIAS','LITOGRAFÍA'],celulares:['celulares','CELULARES','TECNOLOGÍA'],
 odontologia:[null,'ODONTOLOGÍA','ÓPTICA'],bicicletas:[null,'BICICLETAS'],mascotas:[null,'VETERINARIA','MASCOTAS'],miscelanea:['miscelanea','VARIEDADES','REGALOS','PIÑATERÍA']
}
const azar=(a,k=0)=>{const h=Math.imul(floor(a)^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
const lugar=(x,z)=>round(x*4)*31+round(z*4)*7919
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map(),rumbo={}
for(const k in ejes)for(const p of ejes[k])for(let i=1;i<p.length;i++){
 const t=[k,...p[i-1],...p[i]],n=tramos.push(t)-1;let u=t[3]-t[1],v=t[4]-t[2];if(abs(u)>abs(v)?u<0:v<0){u=-u;v=-v}
 const r=rumbo[k]??=[0,0];r[0]+=u;r[1]+=v
 for(let a=floor((min(t[1],t[3])-14)/M);a<=floor((max(t[1],t[3])+14)/M);a++)for(let b=floor((min(t[2],t[4])-14)/M);b<=floor((max(t[2],t[4])+14)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
anotarCalles(tramos)
for(const k in rumbo){const [u,v]=rumbo[k],l=hypot(u,v);rumbo[k]=[u/l,v/l]}
/** Calle comercial de un punto; con normal, sólo si el frente la mira. */
export function calleDe(x,z,nx,nz){
 let m=1e9,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){
  const [k,a,b,c,d]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),X=a+u*t-x,Z=b+v*t-z,h=hypot(X,Z)
  if(h<m&&h<calles[k].alcance&&(nx===undefined||(X*nx+Z*nz)/(h||1)>.6)){m=h;cual=k}
 }
 return cual
}
/** Oficio y turno de un local, por los metros de calle: el del mapa si hay uno al lado; si no, rota para que dos vecinos no vendan lo mismo. */
export function negocioEn(k,x,z){
 const real=locales.reduce((m,q)=>{const d=hypot(q[0]-x,q[1]-z);return d<m[0]?[d,q[2]]:m},[6.5,-1])[1]
 const [u,v]=rumbo[k],l=calles[k].rubros.split(' '),lado=floor((x*v-z*u)/9)&1,t=floor((x*u+z*v)/5.4)+lado*5
 return [real>=0?oficiosMapa[real]:l[(((t*3+lado*4+floor(t/l.length))%l.length)+l.length)%l.length],abs(t)]
}
// ---------- Letra de tablero: pocos trazos por letra ----------
const O=[[.2,0],[0,.24],[0,.76],[.2,1],[.52,1],[.72,.76],[.72,.24],[.52,0]],letras={
 A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.32],[.64,.32]]],B:[.7,[[.45,.53],[0,.53],[0,1],[.42,1],[.62,.86],[.62,.66],[.45,.53],[.7,.36],[.7,.14],[.48,0],[0,0],[0,.53]]],C:[.7,[[.7,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.7,.2]]],D:[.72,[[0,0],[0,1],[.45,1],[.72,.74],[.72,.26],[.45,0],[0,0]]],
 E:[.6,[[.6,1],[0,1],[0,0],[.6,0]],[[0,.52],[.5,.52]]],F:[.58,[[.58,1],[0,1],[0,0]],[[0,.5],[.48,.5]]],G:[.74,[[.72,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.74,.2],[.74,.46],[.42,.46]]],H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.5],[.7,.5]]],I:[0,[[0,0],[0,1]]],J:[.5,[[.5,1],[.5,.2],[.34,0],[.14,0],[0,.18]]],
 L:[.56,[[0,1],[0,0],[.56,0]]],M:[.92,[[0,0],[0,1],[.46,.3],[.92,1],[.92,0]]],N:[.72,[[0,0],[0,1],[.72,0],[.72,1]]],O:[.72,O],P:[.64,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.44],[0,.44]]],Q:[.72,O,[[.44,.26],[.76,-.06]]],R:[.68,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.46],[0,.46]],[[.36,.46],[.68,0]]],
 S:[.66,[[.64,.82],[.48,1],[.18,1],[0,.86],[0,.66],[.16,.54],[.5,.46],[.66,.34],[.66,.14],[.48,0],[.16,0],[0,.18]]],T:[.72,[[0,1],[.72,1]],[[.36,1],[.36,0]]],U:[.7,[[0,1],[0,.22],[.18,0],[.52,0],[.7,.22],[.7,1]]],V:[.78,[[0,1],[.39,0],[.78,1]]],X:[.72,[[0,0],[.72,1]],[[0,1],[.72,0]]],Y:[.74,[[0,1],[.37,.46],[.74,1]],[[.37,.46],[.37,0]]],Z:[.68,[[0,1],[.68,1],[0,0],[.68,0]]]}
const hechas=new Map()
// Un trazo recto por tramo, con las puntas un poco pasadas para que cierren las esquinas.
const cinta=(p,g,cerrada)=>(cerrada?[...p,p[0]]:p).slice(1).map((b,i)=>{const a=p[i],l=hypot(b[0]-a[0],b[1]-a[1])||1,u=(b[0]-a[0])/l*g/2,v=(b[1]-a[1])/l*g/2,e=.42;return [[a[0]-u*e-v,a[1]-v*e+u],[a[0]-u*e+v,a[1]-v*e-u],[b[0]+u*e+v,b[1]+v*e-u],[b[0]+u*e-v,b[1]+v*e+u]]})
/** Trazos de una palabra centrada en x=0, de alto 1, y su ancho. g: grueso; inclina: cursiva. */
export function palabra(t,g=.17,inclina=0){
 const k=t+g+inclina;if(hechas.has(k))return hechas.get(k)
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
 const W=u-.13,o={ancho:W,trazos:l.map(q=>{const p=q.map(([x,y])=>[x-W/2+g/2+(y-.5)*inclina,y]);return p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-b*c},0)<0?p.reverse():p})}
 hechas.set(k,o);return o
}
const tono=c=>parseInt(c.slice(1),16)
/** Tablero de un local. s0 y s1, sus puntas; y, la base; h, el alto; o, la cara de atrás. Lejos, una franja del color de la letra. */
function tablero(c,s0,s1,y,h,o,[fondo,letra],texto,j){
 const {b,n,P,cara,col}=c,D=.11,F=tono(fondo),L=tono(letra);cara('solid',col(fondo),s0,s1,y,y+h,o+D)
 const [g,inclina,alto]=[[.24,0,.5],[.17,0,.52],[.2,.22,.5],[.27,0,.42]][floor(j*4)],{ancho,trazos}=palabra(texto,g,inclina),H=min(h*alto,(s1-s0-.36)/ancho*1.15),k=min(H*(j>.75?1.25:1.04),(s1-s0-.36)/ancho),m=(s0+s1)/2,y0=y+h*.46-H/2
 if(n<2){cara('solid',col(letra),m-ancho*k*.5,m+ancho*k*.5,y0+H*.22,y0+H*.78,o+D+.03);return}
 for(const q of [[P(s0,y,o),P(s0,y,o+D),P(s1,y,o+D),P(s1,y,o)],[P(s0,y+h,o+D),P(s0,y+h,o),P(s1,y+h,o),P(s1,y+h,o+D)],[P(s0,y,o),P(s0,y+h,o),P(s0,y+h,o+D),P(s0,y,o+D)],[P(s1,y,o+D),P(s1,y+h,o+D),P(s1,y+h,o),P(s1,y,o)]])b.face('solid',q,F)
 if(j>.5){cara('solid',col(letra),s0+.05,s1-.05,y+.05,y+.085,o+D+.006);cara('solid',col(letra),s0+.05,s1-.05,y+h-.085,y+h-.05,o+D+.006)}
 if(H>.1)for(const q of trazos)encendida(b,q.map(([a,e])=>P(m-a*k,y0+e*H,o+D+.012)),L)
}
// ---------- Lo que se ve por la puerta ----------
const piezaDe={taller:['ca_taller','ob_t0'],repuestos:['ob_t2'],ferreteria:['ca_ferreteria'],comida:['t9'],cafe:['t2'],panaderia:['t2'],drogueria:['t3'],tienda:['t0'],fruver:['t7'],carnes:['ca_carnes'],peluqueria:['t4'],moda:['t1'],calzado:['gr_calzado'],papeleria:['t5'],celulares:['t6'],muebles:['gr_muebles'],colchones:['gr_colchones'],miscelanea:['t8']}
function vitrina(c,of,s,y,o,w,h,j,texto){
 const {cara,col,poner}=c,X=(m,a,e,l,t,k,luz=.74)=>cara('solid',col(m).multiplyScalar(luz),s+a*w,s+e*w,y+l*h,y+t*h,o+k)
 const pieza=piezaDe[of],de=floor(j*997);if(pieza)return ponerVitrina(c,/^(taller|repuestos)$/.test(of)?pieza[floor(j*pieza.length)]:vitrinaPara(texto,de,pieza[0]),s,y,o,w,h,de)
 // Marco de aluminio con fondo y, encima, lo del oficio: así la vitrina siempre corresponde al tablero.
 const fondo={muebles:'#a08c72',colchones:'#8d949c',panaderia:'#5a4330',cafe:'#4a3a30',fruver:'#3b4a38',peluqueria:'#a5969d',papeleria:'#a89d82',celulares:'#2a2f3a',odontologia:'#c3d0d3',bicicletas:'#3a3f45',mascotas:'#93aaa5',pinturas:'#8f8c85'}[of]??'#4a4d50'
 // El fondo va en penumbra, con el tubo de luz arriba, para que se lea hacia adentro.
 X('#8f9496',-.5,.5,0,1,0,1);X(fondo,-.475,.475,.03,.97,.008,.5);X(fondo,-.475,.475,.8,.97,.01,.34);X('#f3efdf',-.24,.24,.905,.925,.013,1)
 if(of==='pinturas')for(let f=0;f<4;f++){X('#8a8d90',-.45,.45,.1+f*.22,.115+f*.22,.014);for(let i=0;i<7;i++)X(['#c0392b','#e0b13a','#3f7a4c','#2b6fa3','#e9e6dc','#d9772e','#6b4f86'][(i*3+f+floor(j*7))%7],-.43+i*.127,-.335+i*.127,.115+f*.22,.27+f*.22,.018)}
 else if(of==='bicicletas'){X('#2b2d30',-.475,.475,.03,.1,.012);for(const [a,m] of [[-.24,'#b03a2e'],[.22,'#2b6fa3']])for(const q of [-.11,.11]){X('#111214',a+q-.075,a+q+.075,.14,.4,.014);X('#8f9496',a+q-.05,a+q+.05,.185,.355,.016);X(m,a-.1,a+.1,.36,.39,.02);X(m,a-.01,a+.015,.3,.5,.02)};for(let i=0;i<5;i++)X('#1b1c1e',-.4+i*.17,-.29+i*.17,.66,.88,.014),X('#3a3f45',-.38+i*.17,-.31+i*.17,.7,.84,.016)}
 else{X('#a9c3c8',-.42,.02,.36,.9,.014);X('#5f7f86',-.475,.475,.3,.34,.016);X('#eef3f3',.12,.4,.5,.84,.016);X(of==='mascotas'?'#46714f':'#2b6fa3',.23,.29,.56,.78,.02);X(of==='mascotas'?'#46714f':'#2b6fa3',.17,.35,.635,.705,.022)}
 for(const a of [-.012])X('#a5a9ab',a,a+.024,.03,.97,.03,1)
}
// Toldo de franjas sobre un local.
function toldo(c,s,w,y,o,lona){
 const {b,P,cara,col}=c,m=max(3,round(w/.75)),g=w/m,D=o+1
 for(let i=0;i<m;i++){const t=col(i&1?'#e9e5da':lona),A=s-w/2+i*g,E=A+g,p=[P(A,y-.34,D),P(A,y,o+.02),P(E,y,o+.02),P(E,y-.34,D)];b.face('solid',[p[1],p[0],p[3],p[2]],t);b.face('solid',p,t.clone().multiplyScalar(.5));cara('solid',t.clone().multiplyScalar(.86),A,E,y-.48,y-.34,D)}
}
// Letrero saliente, de canto a la calle, con su palabra por los dos lados.
function saliente(c,S,y,o,[fondo,letra],texto){
 const {b,P,col}=c,F=col(fondo),L=col(letra),w=1.05,h=.46,{ancho,trazos}=palabra(texto,.2),k=min(.3,(w-.14)/ancho)
 for(const e of [-.05,.05]){const p=[P(S+e,y,o),P(S+e,y+h,o),P(S+e,y+h,o+w),P(S+e,y,o+w)];b.face('solid',e<0?p.reverse():p,F)
  for(const q of trazos){const r=q.map(([a,g])=>P(S+e*1.25,y+h/2-k*.62+g*k*1.25,o+w/2+(e<0?-a:a)*k));b.face('solid',e<0?r.reverse():r,L)}}
 b.face('solid',[P(S-.05,y,o+w),P(S-.05,y+h,o+w),P(S+.05,y+h,o+w),P(S+.05,y,o+w)],F)
}
export const andenComercio=(x,z)=>{const k=calleDe(x,z);return k?calles[k].anden:undefined}
/** Envuelve una receta de casas: lo mismo en todo el barrio, y local en los frentes que dan a estas calles. */
export function conComercio(base){
 return {...base,
  andenFijo:(x,z)=>andenComercio(x,z)??base.andenFijo?.(x,z),
  vestir(q,o){
   const r=o.predio[3],id=o.predio[0];let k=null
   for(let i=0;i<r.length&&!k;i++){const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],L=hypot(X-x,Z-z);if(L>2.4)k=calleDe((x+X)/2,(z+Z)/2,(Z-z)/L,(x-X)/L)}
   q.via=k
   // Una de cada nueve sigue siendo casa.
   if(k&&azar(id,5)<.89){
    q.comercio=q.comercio||1
    if(q.tipo!=='bloque'&&q.tipo!=='bodega'&&azar(id,7)<.7){const l=calles[k].altos,[m,c]=l[floor(azar(id,9)*l.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m;if(azar(id,11)<.5)q.bajo=['panete',q.abajo]}
   }
   base.vestir?.(q,o)
   if(k&&q.comercio&&q.diseno){q.diseno.bajo='local';q.diseno.toldo=1;q.diseno.visera=null;q.diseno.gas=max(q.diseno.gas,.45);q.vuelo=min(q.vuelo||0,.4)}
  },
  frente(c){
   const {q,x,z,u,v,L,n,principal,vuelo=0,cotas:{ANDEN,PISO1},andenEn,lejos}=c,k=q.via&&q.comercio&&(principal||L>5)&&L>2.4?calleDe(x+u*L/2,z+v*L/2,v,-u):null
   if(!k)return base.frente?.(c)
   const C=calles[k],puestos=[],grande=q.tipo==='bloque'||q.tipo==='bodega',en=s=>[x+u*s,z+v*s]
   const local=(s,y,o,w,h)=>{const [of,t]=negocioEn(k,...en(s)),j=azar(lugar(...en(s)),3);puestos.push([s,w,of,t,j,[[s,y,o,w,h]]])}
   const abrir=(s,y,o,w,h,of,j,texto)=>{
    if(n<2||azar(lugar(...en(s)),19)<.13)return c.poner(n<2&&piezaDe[of]?vitrinaPara(null,0,piezaDe[of][0]):'c0',s,y,o,w,h)
    vitrina(c,of,s,y,o,w,h,j,texto)}
   const r=base.frente?.({...c,poner(m,s,y,o,w,h,col){
    // La receta obrera pone cortinas, puertas abiertas y avisos de lámina: aquí se cambian por el oficio y su tablero.
    if(y<1.4&&w>1.5&&/^((ob_)?[ct]\d|ca_[a-z]+)$/.test(m))return local(s,y,o,w,h)
    if(/^((ob_)?a\d+|ca_a_|n\d)/.test(m)&&y>1.6)return
    return c.poner(m,s,y,o,w,h,col)
   }})
   if(!puestos.length&&(r!==true||grande)){// El bloque y la bodega traen su frente común: los locales van encima.
    const m=max(1,round(L/4.6)),w=L/m;for(let i=0;i<m;i++){const s=(i+.5)*w;local(s,ANDEN+andenEn(s),lejos+.03,min(3.6,w-.5),2.3)}
   }
   const y=ANDEN+PISO1-(vuelo?.22:.3),h=grande||c.pisos>1?.74:.62,o=vuelo+.05;let sale=false
   // Dos locales seguidos del mismo oficio son un solo negocio con un tablero corrido; los demás no se montan unos sobre otros.
   puestos.sort((a,b)=>a[0]-b[0]);for(let i=1;i<puestos.length;i++){const a=puestos[i-1],b=puestos[i];if(a[2]===b[2]&&b[0]+b[1]/2-a[0]+a[1]/2<8.5){const s0=a[0]-a[1]/2,s1=b[0]+b[1]/2;a[0]=(s0+s1)/2;a[1]=s1-s0;a[5].push(...b[5]);puestos.splice(i--,1)}}
   for(const [i,[s,w,of,t,j,bocas]] of puestos.entries()){
    const antes=puestos[i-1],sigue=puestos[i+1],W=max(w+.5,2.3),a=max(.05,s-W/2,antes?(antes[0]+antes[1]/2+s-w/2)/2+.05:0),e=min(L-.05,s+W/2,sigue?(sigue[0]-sigue[1]/2+s+w/2)/2-.05:L)
    const f=oficios[of],par=C.tableros[t%C.tableros.length],texto=f[1+(floor(t/2)+i)%(f.length-1)]
    for(const p of bocas)abrir(...p,of,azar(lugar(...en(p[0])),3),texto)
    // El aviso común queda tapado por el tablero: por él sabe casasCalle.js qué mercancía sale al andén.
    const comun=f[0]&&porNegocio[f[0]]?.[0];if(n===2&&comun&&!i)c.poner(comun,s,y+.1,o+.02,1.1,.3)
    tablero(c,a,e,y,h,o,par,texto,j)
    if(n===2&&!vuelo&&j<.34)toldo(c,(a+e)/2,e-a,y-.06,o,par[0]==='#e9e6dc'?par[1]:par[0])
    if(n===2&&!sale&&c.pisos>1&&j>.7&&L>3.4){sale=true;saliente(c,j>.85?.4:L-.4,y+h+.5,vuelo+.06,par,f[1].split(' ')[0])}
   }
   return r
  }}
}
