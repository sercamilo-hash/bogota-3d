// Calles comerciales de Ciudad Bolívar: Lucero, Quintas del Sur, San Francisco, Vista Hermosa, El Paraíso, Carrera 26, El Tesoro y
// Acapulco. Complemento de las recetas de casasBarrios.js: casasPopulares.js arma las casas y aquí se decide qué cambia en las que dan a
// estas calles. Lo que se ve por la puerta es siempre lo que dice el tablero; los letreros son nombres de oficio, no de negocios de
// verdad. Tablero, letra, dibujos y vitrinas son los de bosaOccidenteComercio.js. Trazo, gente y ventas: source/ciudadBolivar/comercio.mjs.
import {porNegocio,avisosDeBarrio} from './casasBase.js'
import {palabra,oficiosComercio as oficios} from './bosaOccidenteComercio.js'
import {primerPiso,tablero,dibujoPara,anotarCalles,azar,avisosPropios} from './narinoVitrinas.js'
import {ejes,celdasCalle} from './bolivarCalles.js'
const {min,max,floor,round,hypot}=Math,N='#f1efe8'
// Cada calle: acabados de los pisos altos, del primero, tableros [fondo, letra, detalle], toldos, andén, parte de avisos grandes, parte
// con toldo y oficios en orden.
export const calles={
 // Lucero, Carrera 17G y Calle 66A: la de la ropa y los zapatos. Edificios de tres y cuatro pisos con ventanales, franjas rojas y negras.
 lucero:{alto:[['graniplast','#2f3236'],['tolete','#ffffff'],['graniplast','#8f9599'],['tableta','#ffffff'],['panete','#d8d5cc'],['graniplast','#9c2f30']],bajo:['laja','#2c2f33','tableta'],tableros:[['#a8262b',N,'#e8c95a'],['#24262a',N,'#d8b24a'],['#e4e2da','#a8262b','#24262a'],['#24262a','#e0b13a','#a8262b'],['#27508c',N,'#e8c95a'],['#d8b24a','#24262a','#a8262b']],toldos:['#a8332e','#54739a','#a8332e'],anden:'baldosa',valla:.3,toldo:.3,rubros:'moda celulares moda miscelanea drogueria moda peluqueria panaderia moda papeleria comida'},
 // Quintas del Sur, Carrera 17F y Calle 70C: comida, víveres y toldos rojos largos frente a la plaza de mercado.
 quintas:{alto:[['tolete','#ffffff'],['panete','#a9c4b4'],['graniplast','#c9c4b6'],['tolete','#f2e6dc'],['panete','#d9cba6'],['tableta','#fff1e4']],bajo:['laja','#4a4d52'],tableros:[['#24262a','#e4d9a0','#b2322c'],['#2f6b3e',N,'#e8c95a'],['#b2322c',N,'#f3dc8a'],['#e4e2da','#2f6b3e','#b2322c'],['#d8b24a','#2b2b2b','#b2322c']],toldos:['#b04a48','#b04a48','#54739a'],anden:'damero',valla:.1,toldo:.6,rubros:'comida fruver panaderia tienda carnes drogueria comida miscelanea peluqueria celulares'},
 // Carrera 17A: talleres y repuestos hacia la Avenida Boyacá.
 cr17a:{alto:[['tolete','#ffffff'],['graniplast','#a9adaf'],['panete','#cfc6ae'],['tolete','#f2e6dc']],bajo:['laja','#5a5e62'],tableros:[['#27508c',N,'#d8b24a'],['#d8b24a','#2b2b2b','#b8432f'],['#e4e2da','#b8432f','#27508c'],['#24262a','#e0b13a','#b8432f']],toldos:['#54739a','#c99a52'],anden:'cemento',valla:.08,toldo:.25,rubros:'taller ferreteria comida panaderia taller tienda drogueria celulares'},
 // San Francisco, Carrera 19D: ladrillo naranja, tableros rojos y andén de adoquín.
 sanfco:{alto:[['tolete','#ffffff'],['tolete','#ffe9dc'],['graniplast','#c6c1b2'],['panete','#d9cba6'],['tableta','#ffffff'],['graniplast','#8b9094']],bajo:['laja','tableta','#8a4a3a'],tableros:[['#b2322c','#f3dc8a',N],['#e4e2da','#b2322c','#2f7a4a'],['#27408a',N,'#d8b24a'],['#2f7a4a',N,'#d8b24a'],['#24262a',N,'#b2322c']],toldos:['#a8483e','#5d8262'],anden:'tablon',valla:.14,toldo:.32,rubros:'panaderia drogueria comida tienda papeleria moda carnes celulares peluqueria miscelanea'},
 // Vista Hermosa, Transversal 18I: ventanales azules, verde menta y obra a la vista.
 vista:{alto:[['tolete','#ffffff'],['panete','#c9b98a'],['tableta','#ffffff'],['panete','#8fc0a4'],['graniplast','#c9c4b6'],['tolete','#f2e6dc']],bajo:['laja','#4f7396'],tableros:[['#e4e2da','#b2322c','#27508c'],['#27508c',N,'#d8b24a'],['#2f7a4a',N,'#d8b24a'],['#c9603a',N,'#f3dc8a']],toldos:['#54739a','#5d8262'],anden:'la_anden',valla:.06,toldo:.35,rubros:'panaderia tienda drogueria carnes fruver peluqueria ferreteria comida papeleria miscelanea'},
 // El Paraíso, Carrera 27B y Calle 71P: morado, menta y toldos fucsia, camino al Mirador y al cable.
 paraiso:{alto:[['panete','#a9cdb8'],['graniplast','#b9bcbb'],['tolete','#ffffff'],['panete','#d9a24e'],['panete','#7fa8b8'],['panete','#c98f9a']],bajo:['laja','#3f6f8f','#8e3f6a'],tableros:[['#24262a',N,'#c24a8c'],['#8e3f7c',N,'#f3dc8a'],['#2a7f86',N,'#f3dc8a'],['#e4e2da','#8e3f7c','#2a7f86'],['#d8b24a','#2b2b2b','#8e3f7c']],toldos:['#a34a78','#54739a','#a34a78'],anden:'tablon',valla:.08,toldo:.45,rubros:'tienda miscelanea drogueria panaderia comida fruver peluqueria papeleria moda carnes celulares'},
 // Carrera 26, de Los Alpes a Canadá: tiendas y ferreterías en plena cuesta.
 cr26:{alto:[['panete','#d9c48a'],['tolete','#ffffff'],['panete','#b9d0c4'],['pelado','#e4e0d8'],['tolete','#f2e6dc']],bajo:['laja','#7a5f4a'],tableros:[['#2f6b3e',N,'#d8b24a'],['#d8b24a','#2b2b2b','#b8432f'],['#e4e2da','#27508c','#b8432f'],['#b8432f',N,'#f3dc8a']],toldos:['#5d8262','#c99a52'],anden:'la_anden',valla:.03,toldo:.35,rubros:'tienda ferreteria fruver panaderia carnes peluqueria papeleria drogueria'},
 // El Tesoro, Diagonal 77A y Carrera 18I.
 tesoro:{alto:[['tolete','#ffffff'],['panete','#c98f7a'],['panete','#c9d0a8'],['tolete','#f2e6dc'],['graniplast','#c9c4b6']],bajo:['laja','#46714f'],tableros:[['#c9603a',N,'#f3dc8a'],['#46714f',N,'#d8b24a'],['#e4e2da','#9c3a34','#46714f'],['#27508c',N,'#d8b24a']],toldos:['#c99a52','#5d8262'],anden:'la_anden',valla:.04,toldo:.38,rubros:'tienda panaderia ferreteria fruver drogueria comida carnes peluqueria miscelanea'},
 // Acapulco, Calle 76 Sur.
 acapulco:{alto:[['tolete','#ffffff'],['panete','#d5cdb8'],['panete','#a8c0cf'],['graniplast','#b9b4a8']],bajo:['laja','#4a6a8a'],tableros:[['#27508c',N,'#d8b24a'],['#b2322c',N,'#f3dc8a'],['#e4e2da','#27508c','#b2322c'],['#2f7a4a',N,'#d8b24a']],toldos:['#54739a','#a8483e'],anden:'cemento',valla:.08,toldo:.35,rubros:'panaderia drogueria comida ferreteria celulares papeleria peluqueria tienda miscelanea moda'}
}
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map(),FRENTE=11.4,PASO=5
for(const k in ejes)for(const [linea,p] of ejes[k].entries())for(let i=1,largo=linea*1e4;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-14)/M);a<=floor((max(t[1],t[3])+14)/M);a++)for(let b=floor((min(t[2],t[4])-14)/M);b<=floor((max(t[2],t[4])+14)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Su clave, los metros recorridos, el lado y la distancia.
function sitioEn(x,z,lejos=FRENTE){
 let m=lejos,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0,h]}}
 return cual
}
anotarCalles(tramos)
export const calleEn=(x,z,lejos)=>sitioEn(x,z,lejos)?.[0]??null
// ---------- Ganchos de la receta ----------
const variantes=new Map(),conPiel=['tolete','tableta','laja']
function variante(B,oficio){
 let m=variantes.get(B);if(!m)variantes.set(B,m=new Map())
 if(!m.has(oficio))m.set(oficio,{...B,locales:[[oficios[oficio][0],1]],suyos:avisosPropios(oficios[oficio][1]),avisos:porNegocio[oficios[oficio][1]]??B.avisos})
 return m.get(oficio)
}
// Rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo ni repiten tablero.
const oficioDe=(l,turno,lado,i=0)=>l[((turno+i)*3+lado*2+floor(turno/l.length))%l.length]
export function vestirComercio(q,{r,predio}){
 const ring=predio[3];let sitio=null
 for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];if(hypot(X-x,Z-z)>2)sitio=sitioEn((x+X)/2,(z+Z)/2,sitio?.[3])??sitio}
 if(!sitio||q.co)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 // Lo que Catastro da como local lo es; de lo demás, tres de cada cinco tienen negocio en el primer piso; en Lucero, casi todos.
 if(!q.comercio&&azar(id,5)<(calle==='lucero'?.12:.4))return
 q.comercio=1;q.calle_lucero=calle;q.puesto_lucero=[metros,lado];q.turno_lucero=floor(metros/PASO)+lado*3;q.oficio_lucero=oficioDe(l,q.turno_lucero,lado);q.B=variante(q.B,q.oficio_lucero)
 if(q.la)q.la.obrera=false
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 q.toldo=C.toldos[floor(azar(id,7)*C.toldos.length)]
 if(r()<.78){
  const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra'||q.tipo==='la_lata')q.tipo=m
  const b=r()<.6?C.bajo[floor(r()*C.bajo.length)]:null
  if(b)q.bajo=b[0]==='#'?['panete',b]:[b,'#ffffff'];else if(r()<.5)q.bajo=conPiel.includes(m)?['panete',q.abajo]:[m,c]
 }
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z,10.8);return c?calles[c].anden:undefined}
// Casas planas: una puerta a los pisos de arriba y, bajo cada tablero, la vitrina de lo que ese tablero dice.
function frentePlano(c){
 const {q}=c,C=calles[q.calle_lucero],l=C.rubros.split(' ')
 primerPiso(c,{C,turno:q.turno_lucero,cual:i=>oficios[i?oficioDe(l,q.turno_lucero,q.puesto_lucero[1],i):q.oficio_lucero],trazar:palabra})
}
// Casas de ladera: su receta arma gradas, puertas y vitrinas según la cuesta; aquí van el tablero corrido y el aviso grande.
const y1=2.88,suyos=new Set([...avisosDeBarrio,...Array.from({length:13},(_,i)=>'a'+i)])
function frenteLadera(B,c){
 const calla={...c,poner:(m,...r)=>{if(!suyos.has(m))c.poner(m,...r)}},hecho=B.frente.call(B,calla)
 if(!hecho||!c.n||c.L<2.4)return hecho
 const {L,vuelo,pisos,id,x,z,u,v,altura,piso}=c,ini=altura(x,z)-piso,fin=altura(x+u*L,z+v*L)-piso
 // Donde la calle sube por encima del primer piso no cabe tablero.
 if(max(ini,fin)>.95)return hecho
 const {q}=c,C=calles[q.calle_lucero],t=oficios[q.oficio_lucero],comunes=porNegocio[t[1]],m=max(1,round(L/7)),y=pisos>1?y1-.3:max(2.3,y1-.55),h=pisos>1?.72:.6,o=vuelo+.05,texto=t[3+(floor(q.turno_lucero/3)+(id&1))%(t.length-3)],dibujo=dibujoPara(texto,t[2])
 // El aviso común queda detrás del tablero: por él sabe casasCalle.js qué mercancía sale al andén.
 if(c.n===2&&comunes)c.poner(comunes[0],L/m/2,y+.1,o+.02,1.2,.3)
 for(let i=0;i<m;i++)tablero(c,L*i/m+.06,L*(i+1)/m-.06,y,h,o,C.tableros[q.turno_lucero%C.tableros.length],texto,dibujo,azar(id,17+i),null,palabra)
 if(pisos>2&&L>4&&azar(id,41)<C.valla)tablero(c,.12,L-.12,y1+.85,1.5,vuelo+.03,C.tableros[floor(azar(id,43)*C.tableros.length)],t[3],t[2],.1+azar(id,47)*.6,null,palabra)
 return hecho
}
/** La misma receta con sus calles comerciales. */
const comercial=(B,ladera)=>({...B,
 vestir(q,c){B.vestir?.call(this,q,c);vestirComercio(q,c)},
 frente(c){if(!c.q.calle_lucero)return B.frente?.call(B,c);if(ladera&&c.q.la)return frenteLadera(B,c);const hecho=B.frente?.call(B,c);if(!hecho&&c.L>=2.4)frentePlano(c);return hecho},
 andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
// Las laderas que se ven desde la cabina, de Manitas al Mirador, tienen media cuadra pintada, como Juan Pablo II.
const corredor=new Set('-13_69 -13_70 -14_69 -14_70 -15_69 -15_70 -16_70 -16_71'.split(' '))
const color={parte:.5,rombos:.22,juegos:[['#c79a45','#c48c4c','#cbb47c'],['#6f9fab','#8ab2b8','#5f9090'],['#bd835c','#c79a45','#a9645a'],['#8ea272','#76a08f','#cbb47c'],['#8d9cb8','#8ab2b8','#cfc6ae'],['#b0777a','#8f7fa6','#d2c9b4']],filos:['#8f5670','#e2dccd','#83483f','#467873','#5d6b8e']}
const hechas=new Map(),una=(k,B,f)=>{let m=hechas.get(k);if(!m)hechas.set(k,m=new Map());if(!m.has(B))m.set(B,f(B));return m.get(B)}
export function recetaBolivar(celda,B){
 if(!B)return B
 if(corredor.has(celda)&&B.familia==='-ladera')B=una('color',B,B=>({...B,temas:color}))
 return celdasCalle.has(celda)?una('calle',B,B=>comercial(B,B.familia==='-ladera')):B
}
