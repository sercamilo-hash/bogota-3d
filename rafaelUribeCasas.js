// Rafael Uribe Uribe, casa por casa: las bóvedas de Quiroga, los conjuntos de Villa Mayor y del sur y las calles comerciales (Calles 28, 32, 33 y 43 Sur, Avenidas Carrera 24 y
// Calle 44 Sur, Carreras 20 y 27 y las diagonales 45 y 46). Envuelve la receta del barrio: lo que no da a esas calles ni es bóveda queda
// igual. Las vitrinas, los letreros en trazos y los oficios son los de bosaOccidenteComercio.js: lo que se ve por la puerta es lo que
// dice el tablero, y ninguno es un negocio de verdad. Trazo de las calles y gente: source/rafaelUribe/comercio.mjs.
import {porNegocio} from './casasBase.js'
import {oficiosComercio as oficios,palabra} from './bosaOccidenteComercio.js'
import {primerPiso,anotarCalles,azar,avisosPropios} from './narinoVitrinas.js'
import {ejes,celdasCalles} from './rafaelUribeCalles.js'
import {bloques} from './rafaelUribeConjuntosDatos.js'
const {min,max,floor,round,hypot,abs,sqrt,ceil}=Math,N='#f1efe8'
// Cada calle: acabados de los pisos altos, del primero, tableros [fondo, letra, detalle], toldos, andén, parte de avisos grandes, parte
// con toldo y oficios en orden.
export const calles={
 // Calle 32 Sur, la del comercio de Quiroga: casas blancas y azul pálido junto a ladrillo, bases moradas y toldos rojos.
 cl32:{alto:[['tolete','#ffffff'],['panete','#dfe2e2'],['panete','#a9bccb'],['tolete','#f2e6dc'],['graniplast','#c9c4b6'],['panete','#d9cba6'],['tableta','#fff1e4']],bajo:['tableta','#a8467e','laja','#dcd9ce'],tableros:[['#24262a','#e9dcc0','#d8b24a'],['#e4e2da','#27508c','#b8432f'],['#b2322c','#f3dc8a',N],['#27508c',N,'#d8b24a'],['#6b3f7a',N,'#d8b24a'],['#2f7a4a',N,'#d8b24a']],toldos:['#a8332e','#a8332e','#54739a'],anden:'damero',valla:.1,toldo:.42,rubros:'miscelanea papeleria panaderia moda drogueria celulares peluqueria comida tienda fruver'},
 // Calle 33 Sur en Quiroga: más angosta, tiendas de cuadra y peluquerías.
 cl33:{alto:[['panete','#dcd9ce'],['tolete','#f2e6dc'],['panete','#8fae93'],['panete','#d6c9a8'],['tolete','#ffffff']],bajo:['laja','#6f8f8a'],tableros:[['#e4e2da','#2f7a4a','#b8432f'],['#d8b24a','#2b2b2b','#b8432f'],['#27508c',N,'#d8b24a'],['#9c3a34',N,'#d8b24a']],toldos:['#5d8262','#a8483e'],anden:'cemento',valla:.03,toldo:.34,rubros:'tienda peluqueria panaderia papeleria fruver comida drogueria miscelanea carnes'},
 // Calle 33 Sur en Santa Rita: cuadra larga de locales pegados, con pescado, ferreterías y droguerías.
 cl33r:{alto:[['tolete','#ffffff'],['graniplast','#b7a88c'],['panete','#d5cdb8'],['tableta','#ffffff'],['graniplast','#9aa0a4']],bajo:['tableta','laja'],tableros:[['#2f6b3e',N,'#d8b24a'],['#b2322c',N,'#f3dc8a'],['#d8b24a','#2b2b2b','#b8432f'],['#24262a',N,'#b8432f'],['#27508c','#f3dc8a',N]],toldos:['#5d8262','#c99a52','#54739a'],anden:'tablon',valla:.1,toldo:.3,rubros:'drogueria celulares carnes ferreteria papeleria peluqueria panaderia miscelanea fruver comida'},
 // Avenida Carrera 24: ladrillo pegado, un rosado y un verde claro, locales de repuestos y muebles frente al separador.
 ak24:{alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['panete','#c98a86'],['graniplast','#b9b4a8'],['tableta','#ffffff'],['panete','#d8d2bf']],bajo:['#a9b89a','laja','tableta'],tableros:[['#24262a','#d8b24a','#b8432f'],['#27508c',N,'#d8b24a'],['#e4e2da','#b2322c','#27508c'],['#b2322c',N,'#f3dc8a'],['#d8b24a','#2b2b2b','#27508c']],toldos:['#54739a','#8d8a80'],anden:'anden',valla:.12,toldo:.24,rubros:'taller ferreteria comida panaderia drogueria celulares tienda moda miscelanea carnes'},
 // Avenida Calle 44 Sur, del Claret a Santa Lucía: edificios de cuatro pisos azul claro y vino tinto, tableros azules y rojos.
 ac44:{alto:[['panete','#8fb2cf'],['tolete','#ffffff'],['graniplast','#c6bda6'],['panete','#8f3f45'],['tableta','#fff1e4'],['panete','#d9cba6']],bajo:['#d8d2c0','laja'],tableros:[['#27408a',N,'#b8432f'],['#b2322c',N,'#d8b24a'],['#e4e2da','#27408a','#b2322c'],['#24262a',N,'#b8432f'],['#c9603a',N,'#f3dc8a']],toldos:['#a8483e','#54739a'],anden:'ob_adoquin',valla:.14,toldo:.28,rubros:'moda celulares drogueria comida panaderia ferreteria papeleria carnes peluqueria tienda'},
 // Carrera 27 y Calle 42 Sur, hacia la glorieta del Inglés: aguamarina, verde limón y ladrillo naranja, buses al frente.
 cr27:{alto:[['panete','#7fbcb8'],['tolete','#f2e6dc'],['panete','#b3bf5e'],['tolete','#ffffff'],['graniplast','#c9c4b6'],['panete','#d8d2bf']],bajo:['laja','#dcd9ce','tableta'],tableros:[['#2f7a4a',N,'#d8b24a'],['#24262a','#e0b13a','#b8432f'],['#e4e2da','#2f7a4a','#b8432f'],['#c9603a',N,'#f3dc8a'],['#27508c',N,'#d8b24a']],toldos:['#5d8262','#8d8a80','#a8483e'],anden:'cemento',valla:.08,toldo:.36,rubros:'comida panaderia tienda drogueria taller peluqueria ferreteria fruver miscelanea celulares'},
 // Carrera 20 en Santa Lucía: fachadas crema, persianas y talleres.
 cr20:{alto:[['panete','#d9c99c'],['graniplast','#c6c1b2'],['tolete','#f2e6dc'],['panete','#dcd9ce'],['tolete','#ffffff']],bajo:['#cbb27a','laja'],tableros:[['#e4e2da','#24262a','#27508c'],['#27508c',N,'#d8b24a'],['#d8b24a','#2b2b2b','#b8432f'],['#9c3a34',N,'#d8b24a']],toldos:['#54739a','#c99a52'],anden:'tablon',valla:.05,toldo:.26,rubros:'ferreteria taller tienda panaderia carnes comida drogueria fruver peluqueria'},
 // Diagonales 45 y 46: tablero de lado a lado sobre ladrillo, frentes rojos y mercancía en la puerta.
 dg45:{alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['quemado','#ffffff'],['panete','#93a87e'],['graniplast','#c9c4b6'],['panete','#d6cfba']],bajo:['#a83236','laja','tableta'],tableros:[['#d8c23a','#27508c','#2f7a4a'],['#2f7ab0',N,'#d8b24a'],['#b2322c',N,'#f3dc8a'],['#2f7a4a',N,'#d8b24a'],['#e4e2da','#b2322c','#27508c'],['#6b3f7a',N,'#d8b24a']],toldos:['#a8332e','#54739a','#5d8262'],anden:'cemento',valla:.09,toldo:.46,rubros:'drogueria fruver moda panaderia carnes celulares tienda miscelanea comida peluqueria papeleria'},
 // Calle 43 Sur, Marco Fidel Suárez: ladrillo con toldo vino tinto y casas bajas blancas de zócalo verde.
 cl43:{alto:[['tolete','#f2e6dc'],['panete','#e2ddd0'],['tolete','#ffffff'],['quemado','#ffffff'],['panete','#c9bda0']],bajo:['#4f8a78','laja','tableta'],tableros:[['#a83236',N,'#f3dc8a'],['#e4e2da','#a83236','#4f8a78'],['#2f6b5a',N,'#d8b24a'],['#d8b24a','#2b2b2b','#a83236'],['#27508c',N,'#d8b24a']],toldos:['#7d3038','#7d3038','#5d8262'],anden:'cemento',valla:.04,toldo:.5,rubros:'tienda panaderia comida ferreteria carnes drogueria papeleria peluqueria fruver taller'},
 // Calle 28 Sur: violeta oscuro, ladrillo y crema, talleres y comidas.
 cl28:{alto:[['tolete','#ffffff'],['panete','#4b4256'],['panete','#d9cba6'],['tolete','#f2e6dc'],['graniplast','#a9a392'],['panete','#b9a98c']],bajo:['laja','#b9654a','tableta'],tableros:[['#24262a',N,'#d8b24a'],['#c9603a',N,'#f3dc8a'],['#e4e2da','#4b3c86','#b8432f'],['#2f6b3e',N,'#d8b24a'],['#27508c','#f3dc8a',N]],toldos:['#54739a','#a8483e','#c99a52'],anden:'anden',valla:.07,toldo:.3,rubros:'comida taller tienda moda panaderia ferreteria peluqueria drogueria miscelanea papeleria'}
}
export const ejesUribe=ejes
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map(),FRENTE=10.8,PASO=4.6
for(const k in ejes)for(const [linea,p] of ejes[k].entries())for(let i=1,largo=linea*1e4;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-14)/M);a<=floor((max(t[1],t[3])+14)/M);a++)for(let b=floor((min(t[2],t[4])-14)/M);b<=floor((max(t[2],t[4])+14)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Sitio en la calle: su clave, los metros recorridos (cada tramo suelto arranca en otros diez mil) y el lado. Las avenidas anchas
// traen dos calzadas y el frente queda más lejos del trazo.
function sitioEn(x,z,lejos=FRENTE){
 let m=lejos,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0,h]}}
 return cual
}
anotarCalles(tramos)
export const calleUribe=(x,z,lejos)=>sitioEn(x,z,lejos)?.[0]??null
const variantes=new Map(),conPiel=['tolete','tableta','laja','quemado','juntaBlanca']
// La receta del negocio: sus vitrinas y sus avisos, para lo que todavía arma casasPopulares.js.
function variante(B,oficio){
 let m=variantes.get(B);if(!m)variantes.set(B,m=new Map())
 if(!m.has(oficio))m.set(oficio,{...B,locales:[[oficios[oficio][0],5],['c0',1]],suyos:avisosPropios(oficios[oficio][1]),avisos:porNegocio[oficios[oficio][1]]??B.avisos})
 return m.get(oficio)
}
const oficioDe=(l,turno,lado,i=0)=>l[((turno+i)*3+lado*2+floor(turno/l.length))%l.length]
export function vestirCalle(q,{r,predio}){
 const ring=predio[3];let sitio=null
 for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];if(hypot(X-x,Z-z)>2)sitio=sitioEn((x+X)/2,(z+Z)/2,sitio?.[3])??sitio}
 if(!sitio)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 // Lo que Catastro da como local lo es; de lo demás, algo más de la mitad tiene negocio en el primer piso.
 if(!q.comercio&&azar(id,5)<.42)return
 // Sólo sacan mercancía al andén los que Catastro trae como local.
 q.calle_quiroga=calle;q.puesto_quiroga=[metros,lado];q.turno_quiroga=floor(metros/PASO)+lado*3;q.oficio_quiroga=oficioDe(l,q.turno_quiroga,lado);q.B=variante(q.B,q.oficio_quiroga);q.boveda=null
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 q.toldo=C.toldos[floor(azar(id,7)*C.toldos.length)]
 if(q.vuelo===0&&round(predio[1])>1&&azar(id,9)<.55)q.vuelo=.42+azar(id,11)*.22
 if(r()<.76){
  const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m
  const b=r()<.6?C.bajo[floor(r()*C.bajo.length)]:null
  if(b)q.bajo=b[0]==='#'?['panete',b]:[b,'#ffffff'];else if(r()<.5)q.bajo=conPiel.includes(m)?['panete',q.abajo]:[m,c]
 }
}
export const andenUribe=(x,z)=>{const c=calleUribe(x,z);return c?calles[c].anden:undefined}
export function frenteCalle(c){
 const {q,L,principal,id}=c
 if(!q.calle_quiroga||L<2.4)return
 // Costado pegado a otra casa: muro liso.
 const f=c.P(L/2,0,.4);if(!principal&&c.vecino?.(f[0],f[2],id))return
 const C=calles[q.calle_quiroga],l=C.rubros.split(' ')
 primerPiso(c,{C,turno:q.turno_quiroga,cual:i=>oficios[i?oficioDe(l,q.turno_quiroga,q.puesto_quiroga[1],i):q.oficio_quiroga],trazar:palabra})
}
// ---------- Quiroga: bóvedas de concreto ----------
// El Instituto de Crédito Territorial levantó Quiroga en 1951 con cáscaras delgadas de concreto puestas con grúa sobre muros prefabricados:
// cada pieza de la casa lleva su bóveda, con el arco a la vista en la fachada y un cuerpo bajo de placa en la entrada. Las que siguen de
// un piso son las de Catastro con placa y años cincuenta, entre la Calle 30 Sur, la Caracas y la Avenida Carrera 24.
const QUIROGA=[[-1330,12410],[-1050,12330],[-740,12330],[-600,12540],[-1040,13010],[-1330,13290],[-1500,13340],[-1700,13080],[-1840,12900],[-1560,12600]]
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
export const celdasBovedas=new Set(['-3_48','-3_49','-4_48','-4_49','-4_50','-5_48','-5_49','-5_50','-5_51','-6_49','-6_50','-6_51','-6_52','-7_50','-7_51'])
const MUROS=['#dcd9ce','#e6e2d6','#c98a66','#d9c08a','#a9c0b8','#c5d0d6','#d3a99a','#b9c79a','#dcd2ba','#c7b7c4'],ZOCALOS=['#7d4a3e','#4f6a72','#6b6f58','#8a4a44','#5a6f88','#77736b']
export function vestirBoveda(q,{pisos,ficha,lote,predio}){
 if(pisos!==1||ficha[1]!==3||ficha[3]!==1950||lote<28||lote>260||q.comercio)return
 const g=predio[3];let x=0,z=0;for(const p of g){x+=p[0]/g.length;z+=p[1]/g.length}
 if(!dentro(QUIROGA,x,z))return
 const id=predio[0],c=MUROS[floor(azar(id,3)*MUROS.length)]
 q.boveda={entrada:azar(id,5)<.5,arco:azar(id,7)<.4?'#ece9df':azar(id,9)<.5?ZOCALOS[floor(azar(id,11)*ZOCALOS.length)]:'#b9b4a8',zocalo:azar(id,13)<.7?ZOCALOS[floor(azar(id,15)*ZOCALOS.length)]:null,respiro:azar(id,17)}
 q.tipo='panete';q.alto=q.bajo=['panete',c];q.techo='eternit';q.alerito=true;q.vuelo=0;q.zocalo=null;q.cobertizo=false;q.recerco=azar(id,19)<.5?'#ece8dc':null;q.muro=['cemento','#e4e0d8'];q.diseno=null
}
const LUZ=4.4,bahias=L=>max(1,round(L/LUZ)),subida=w=>min(1.15,w*.23)
// Alto del arco sobre el muro en el punto s del frente: segmento de círculo de luz w y flecha h.
export function arcoEn(s,L){const m=bahias(L),w=L/m,h=subida(w),R=(w*w/4+h*h)/(2*h),d=((s%w)+w)%w-w/2;return s<=0||s>=L?0:max(0,sqrt(R*R-d*d)-R+h)}
const cortes=(L,n)=>{const m=bahias(L),k=n===2?8:n?4:2,l=[];for(let i=0;i<=m*k;i++)l.push(L*i/(m*k));return l}
// Se queda con el lado de un polígono donde f(p)>=0.
function cortar(g,f){const o=[];for(let i=0;i<g.length;i++){const p=g[i],q=g[(i+1)%g.length],a=f(p),e=f(q);if(a>=0)o.push(p);if(a>=0!==e>=0){const t=a/(a-e);o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}}return o}
function frenteBoveda(c){
 const {q,n,L,b,P,cara,poner,losa,col,lejos:o,techo,principal,id,andenEn,vecino}=c,B=q.boveda
 {const f=P(L/2,0,.4);if(!principal&&(vecino(f[0],f[2],id)||L<3))return true}
 if(!n){if(principal)poner('ob_g0',L/2,.16+andenEn(L/2),o,min(L*.5,3),2);return true}
 const m=principal?bahias(L):max(1,round(L/4.4)),w=L/m,puerta=principal?(B.entrada?0:m-1):-1
 if(B.zocalo)cara('solid',col(B.zocalo),0,L,-.2,.78,.012)
 for(let i=0;i<m;i++){
  const s=(i+.5)*w,y=.16+andenEn(s)
  if(i===puerta){
   // La entrada va bajo un cuerpo bajo de placa, con su paral.
   const g=B.entrada?-1:1,d=s+g*w*.24,e=s-g*w*.2;poner(q.puerta,d,y,o,.95,2.12);if(w>3)poner(q.reja,e,y+.85,o,min(1.5,w*.36),1.2)
   if(n===2){losa(d-.95,d+.95,2.5,.14,.85,col('#d9d5cb'));poner('m0',d+g*-.72,1.45,o,.36,.32)}
   continue
  }
  const W=min(2.2,w-1.1);if(q.recerco)cara('solid',col(q.recerco),s-W/2-.1,s+W/2+.1,y+.78,y+2.18,o-(n===2?.009:.02));poner(i%2?q.ventanal:q.reja,s,y+.88,o,W,1.2);if(n===2)losa(s-W/2-.08,s+W/2+.08,y+.79,.08,.1,col('#d2cdc2'))
 }
 if(!principal)return true
 // Tímpano de cada arco, filo de la cáscara y respiradero.
 const l=cortes(L,n),muro=col(q.alto[1]),filo=col(B.arco),g=n===2?.13:.18,F=.42
 for(let i=1;i<l.length;i++){
  const a=l[i-1],e=l[i],ya=techo+arcoEn(a,L),ye=techo+arcoEn(e,L);b.face('solid',[P(a,techo-.02,0),P(a,ya,0),P(e,ye,0),P(e,techo-.02,0)],muro)
  b.face('solid',[P(a,ya-.02,F),P(a,ya+g,F),P(e,ye+g,F),P(e,ye-.02,F)],filo)
  if(n===2)b.face('solid',[P(a,ya-.02,0),P(a,ya-.02,F),P(e,ye-.02,F),P(e,ye-.02,0)],filo.clone().multiplyScalar(.6))
 }
 if(n===2){
  const k=bahias(L),h=subida(L/k);for(let i=0;i<k;i++){const s=(i+.5)*L/k;if(B.respiro<.45)for(const d of [-.42,-.14,.14,.42])cara('solid',col('#3f4346'),s+d-.09,s+d+.09,techo+h*.18,techo+h*.55,.012);else if(B.respiro<.7)cara('solid',col('#3f4346'),s-.5,s+.5,techo+h*.2,techo+h*.46,.012)}
  // Bajante entre bóveda y bóveda.
  for(let i=1;i<k;i++){const s=L*i/k;b.rod('solid','#8f938f',P(s,.1,.07),P(s,techo+.05,.07),.045,.045,5)}
 }
 return true
}
function techoBoveda({b,n,T,q,ring,principal,techo,col,plano,H,altura,vecino,id}){
 if(principal<0)return false
 const K=ring.length,[ox,oz]=ring[principal],[ex,ez]=ring[(principal+1)%K],L=hypot(ex-ox,ez-oz)||1,ux=(ex-ox)/L,uz=(ez-oz)/L,s=p=>(p[0]-ox)*ux+(p[1]-oz)*uz,d=p=>-(p[0]-ox)*uz+(p[1]-oz)*ux,g=n===2?.13:.18
 const S=ring.map(s),a0=min(...S),a1=max(...S),l=[...new Set([...(a0<-.05?[a0]:[]),...cortes(L,n),...(a1>L+.05?[a1]:[])])],c=col('#d6d3ca'),Y=t=>H(techo+arcoEn(t,L)+g),tris=T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[]).map(t=>t.map(i=>ring[i]))
 for(let i=1;i<l.length;i++){
  const a=l[i-1],e=l[i]
  for(const tri of tris){
   const r=cortar(cortar(tri,p=>s(p)-a),p=>e-s(p));if(r.length<3)continue
   for(let v=1;v+1<r.length;v++){
    const p=[r[0],r[v],r[v+1]].map(q=>[q[0],Y(max(a,min(e,s(q)))),q[1]]),k=(p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0]);if(abs(k)<1e-3)continue;if(k>0)p.reverse()
    plano('plancha',p,c,p.flatMap(q=>[s([q[0],q[2]]),d([q[0],q[2]])]))
   }
  }
  // Vuelo de la cáscara sobre la fachada.
  if(a>=-.01&&e<=L+.01){const P=(t,o)=>[ox+ux*t+uz*o,Y(t),oz+uz*t-ux*o];plano('plancha',[P(a,.42),P(a,0),P(e,0),P(e,.42)],c,[a,.42,a,0,e,0,e,.42])}
 }
 // Muros de los lados y del fondo hasta tocar la bóveda.
 if(n)for(let i=0;i<K;i++){
  if(i===principal)continue
  const p=ring[i],e=ring[(i+1)%K],w=hypot(e[0]-p[0],e[1]-p[1]),sp=s(p),se=s(e);if(w<.3)continue
  const t=[0,1];if(abs(se-sp)>.2)for(const x of l){const k=(x-sp)/(se-sp);if(k>.01&&k<.99)t.push(k)}t.sort((a,b)=>a-b)
  for(let j=1;j<t.length;j++){const A=t[j-1],E=t[j],q0=[p[0]+(e[0]-p[0])*A,p[1]+(e[1]-p[1])*A],q1=[p[0]+(e[0]-p[0])*E,p[1]+(e[1]-p[1])*E],y0=Y(s(q0)),y1=Y(s(q1)),y=H(techo-.02);plano(q.muro[0],[[q0[0],y,q0[1]],[q0[0],y0,q0[1]],[q1[0],y1,q1[1]],[q1[0],y,q1[1]]],col(q.muro[1]),[A*w,0,A*w,1,E*w,1,E*w,0])}
 }
 return true
}
// ---------- Conjuntos ----------
// Catastro trae cada hilera como un solo predio y salía como una bodega de cemento. Aquí se parte en casas: su puerta, su garaje, sus
// ventanas y un techo por casa. Villa Mayor va en vueltas alrededor de patios; Nueva Villa Mayor, en hileras de teja; los demás son bloques
// de ladrillo de tres pisos con franjas verticales de ventanas.
const estilos={
 mayor:{casa:5.4,muros:[['panete','#e4e0d4',6],['panete','#d9cfb4',3],['tolete','#f2e6dc',3],['laja','#ffffff',1.4],['panete','#c9b79c',1.4],['panete','#b9c4bd',1]],techos:[['eternit','#ffffff',5],['eternit','#c0604c',3],['teja','#f2e6dc',2],['eternit','#5f86b8',.8],['eternit','#7f9a7c',.8],['zinc','#ffffff',.8]],base:'#dcd7ca'},
 rojo:{casa:5.6,muros:[['laja','#fff1e4',4],['panete','#dccb9a',3],['panete','#e4e0d4',3],['tolete','#f2e6dc',2]],techos:[['teja','#e6cfc4',7],['eternit','#a8503f',3],['eternit','#d9d6cc',1]],base:'#d8cdb0',caballete:true},
 verde:{casa:4.6,muros:[['tolete','#f2e6dc',1]],techos:[['eternit','#8f9a78',1]],base:'#b98a6c',franja:'#c9c4b0',caballete:true},
 oscuro:{casa:3.7,muros:[['tolete','#ffffff',1]],techos:[['eternit','#7a7770',1]],base:'#a8644a',franja:'#8c9686'},
 gris:{casa:4.6,muros:[['tolete','#f2e6dc',1]],techos:[['eternit','#b9b6ac',1]],base:'#b98a6c',franja:'#cfcabb',caballete:true}
}
export const celdasConjuntos=new Set(Object.keys(bloques))
const estiloDe=new Map(Object.values(bloques).flatMap(o=>Object.entries(o).map(([id,e])=>[+id,e])))
const sorteo=(l,t)=>{let s=0;for(const e of l)s+=e[2];s*=t;for(const e of l)if((s-=e[2])<0)return e;return l[0]}
export function vestirConjunto(q,{predio}){
 const e=estiloDe.get(predio[0]);if(!e)return
 const C=estilos[e],m=C.muros[0];q.conjunto=e;q.tipo='bloque';q.comercio=0;q.calle_quiroga=null;q.boveda=null;q.diseno=null;q.alto=q.bajo=C.franja?[m[0],m[1]]:['panete',C.base];q.muro=[m[0]==='tolete'?'tolete':'panete',C.franja?m[1]:C.base];q.vuelo=0;q.zocalo=null;q.cobertizo=false;q.placa=C.franja?'ninguna':'blanca';q.techo='eternit';q.alerito=true;q.lona='#ffffff';q.recerco=null
}
function frenteConjunto(c){
 const {q,n,L,b,P,cara,poner,losa,col,lejos:o,techo,pisos,id,i,andenEn,x,z,u,v}=c,C=estilos[q.conjunto],obrero=[q.B.familia].flat().includes('-obrero'),m=max(1,round(L/C.casa)),w=L/m,y1=2.88
 if(L<1.6)return true
 const G=obrero?['ob_g0','ob_g1','ob_g2','g1']:['g0','g1','g2','g1'],U=obrero?['ob_u1','ob_u0','ob_u3']:['u0','u1','u2'],D=obrero?['ob_p0','ob_p1','p0']:['p0','p1','p4']
 if(!n){for(let k=0;k<pisos;k+=max(1,pisos-1))poner(k?U[0]:C.franja?U[0]:G[0],L/2,k?y1+(k-1)*2.5+.75:.5,o,L*.84,1.35);return true}
 for(let j=0;j<m;j++){
  const s=(j+.5)*w,k=id*31+i*97+j,A=t=>azar(k,t)
  if(C.franja){
   // Machones de ladrillo y, entre ellos, una franja clara con la ventana de cada piso.
   const W=min(1.9,w-.9);if(W<.6)continue
   if(n===2)cara('solid',col(C.franja),s-W/2,s+W/2,.2,techo-.25,.012)
   const entra=j%3===1&&L>7;for(let p=0;p<pisos;p++){if(!p&&entra){poner(D[floor(A(3)*3)],s,.16+andenEn(s),o,1.05,2.15);if(n===2)losa(s-.9,s+.9,2.5,.12,.7,col('#cfcabd'));continue}poner(obrero?'ob_s1':'s1',s,p?y1+(p-1)*2.5+.8:.95+max(0,andenEn(s)),o,W-.16,1.2)}
   continue
  }
  const [mat,co]=sorteo(C.muros,A(1)),y=.16+andenEn(s),angosta=w<3.4
  if(n===2){const e=.03;cara(mat,col(co),s-w/2+e,s+w/2-e,y1+.1,techo,.012);if(A(2)<.6)cara(mat,col(co),s-w/2+e,s+w/2-e,-.1,y1-.14,.012)}
  // Garaje de lado a lado con la puerta a un costado; la que se amplió cierra con visera de teja.
  if(angosta){poner(D[floor(A(3)*3)],s,y,o+.012,.95,2.12)}
  else{const g=A(4)<.5?1:-1,gw=min(3.1,w-1.5);poner(G[floor(A(5)*4)],s-g*.55,y,o+.012,gw,2.24);poner(D[floor(A(3)*3)],s+g*(w/2-.62),y,o+.012,.9,2.12)
   if(n===2&&A(6)<.45){const a=s-w/2+.1,e=s+w/2-.1,t=[P(a,2.52,.85),P(a,2.8,.02),P(e,2.8,.02),P(e,2.52,.85)];c.plano('teja',t,col('#e6cfc4'),[a,0,a,.9,e,.9,e,0]);b.face('solid',[t[3],t[2],t[1],t[0]],col('#7a4a38'))}}
  for(let p=1;p<pisos;p++){const Y=y1+(p-1)*2.5+.72;if(angosta||A(8+p)<.4&&w>4){const r=angosta?[0]:[-w*.23,w*.23];for(const d of r)poner(obrero?'ob_s1':'s1',s+d,Y,o+.012,min(1.35,w*.36+(angosta?.6:0)),1.25)}else poner(U[floor(A(9)*3)],s,Y,o+.012,min(3,w-1.3),1.4)}
 }
 if(n===2&&!C.franja)for(let j=1;j<m;j++)cara('solid',col('#a9a498'),j*w-.03,j*w+.03,.1,techo,.018)
 return true
}
function techoConjunto({b,n,T,q,ring,principal,techo,col,plano,H,id}){
 const C=estilos[q.conjunto],K=ring.length;let k=0,mayor=0
 for(let i=0;i<K;i++){const l=hypot(ring[(i+1)%K][0]-ring[i][0],ring[(i+1)%K][1]-ring[i][1]);if(l>mayor){mayor=l;k=i}}
 const [ox,oz]=ring[k],ux=(ring[(k+1)%K][0]-ox)/mayor,uz=(ring[(k+1)%K][1]-oz)/mayor,s=p=>(p[0]-ox)*ux+(p[1]-oz)*uz,d=p=>-(p[0]-ox)*uz+(p[1]-oz)*ux
 const S=ring.map(s),E=ring.map(d),s0=min(...S),s1=max(...S),d0=min(...E),d1=max(...E),fondo=d1-d0,largo=s1-s0
 const area=abs(ring.reduce((t,[x,z],i)=>{const [X,Z]=ring[(i+1)%K];return t+x*Z-X*z},0))/2,hilera=C.caballete&&fondo<17&&area>largo*fondo*.6
 const paso=n===2?C.casa:n?C.casa*2:C.casa*4,ns=max(1,round(largo/paso)),nd=hilera?1:max(1,round(fondo/(n===2?7:n?10:22)))
 // Las huellas dan la vuelta a un patio: se recorta triángulo por triángulo, que siempre es convexo. Recortar el contorno entero dejaba
 // vigas de techo volando de una casa a la de enfrente.
 const M=(d0+d1)/2,enBorde=(p,h)=>{const x=(p[0]+h[0])/2,z=(p[1]+h[1])/2;for(let i=0;i<K;i++){const [a,c]=ring[i],[e,g]=ring[(i+1)%K],u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));if(hypot(x-a-u*t,z-c-v*t)<.03)return true}return false}
 for(const t of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])){
  const tri=t.map(i=>ring[i]),ts=tri.map(s),td=tri.map(d)
  for(let i=max(0,floor((min(...ts)-s0)/largo*ns));i<min(ns,ceil((max(...ts)-s0)/largo*ns));i++)for(let j=max(0,floor((min(...td)-d0)/fondo*nd));j<min(nd,ceil((max(...td)-d0)/fondo*nd));j++){
   const a=s0+largo*i/ns,e=s0+largo*(i+1)/ns,f=d0+fondo*j/nd,g=d0+fondo*(j+1)/nd,A=t=>azar(id*13+i*101+j*17,t),[m,co]=sorteo(C.techos,A(1)),c=col(co).multiplyScalar(.9+.16*A(2)),alza=C.franja?0:.38*A(3),sube=hilera?min(1.5,fondo*.13):.55+.35*A(4),gira=(i+j)%2
   const Y=hilera?p=>techo+.04+alza+sube*(1-2*abs(d(p)-M)/fondo):p=>techo+.04+alza+sube*(gira?(s(p)-a)/(e-a):(d(p)-f)/(g-f))
   const caja=cortar(cortar(cortar(cortar(tri,p=>s(p)-a),p=>e-s(p)),p=>d(p)-f),p=>g-d(p))
   for(const r of hilera?[cortar(caja,p=>M-d(p)),cortar(caja,p=>d(p)-M)]:[caja]){
    if(r.length<3||abs(r.reduce((q,[x,z],n)=>{const [X,Z]=r[(n+1)%r.length];return q+x*Z-X*z},0))<.02)continue
    for(let v=1;v+1<r.length;v++){const p=[r[0],r[v],r[v+1]].map(q=>[q[0],H(Y(q)),q[1]]),w=(p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0]);if(abs(w)<1e-3)continue;if(w>0)p.reverse();plano(m,p,c,p.flatMap(q=>[s([q[0],q[2]]),d([q[0],q[2]])]))}
    // Canto de cada techo, sólo en la fachada y contra la casa vecina: cierra hasta el muro.
    if(n)for(let v=0;v<r.length;v++){
     const p=r[v],h=r[(v+1)%r.length],w=hypot(h[0]-p[0],h[1]-p[1]);if(w<.2)continue
     const corte=[[s,a],[s,e],[d,f],[d,g]].some(([q,k])=>abs(q(p)-k)<.01&&abs(q(h)-k)<.01);if(!corte&&!enBorde(p,h))continue
     const y0=Y(p),y1=Y(h);plano(q.muro[0],[[p[0],H(techo-.05),p[1]],[p[0],H(y0),p[1]],[h[0],H(y1),h[1]],[h[0],H(techo-.05),h[1]]],col(q.muro[1]).multiplyScalar(.86),[0,0,0,y0-techo,w,y1-techo,w,0])
    }
   }
  }
 }
 return true
}
// ---------- La receta ----------
const enCalle=new Set(celdasCalles.split(' ')),hechas=new Map()
function conUribe(B,calle,boveda,conjunto){
 return {...B,
  vestir(q,c){B.vestir?.call(this,q,c);if(boveda)vestirBoveda(q,c);if(calle)vestirCalle(q,c);if(conjunto)vestirConjunto(q,c)},
  frente(c){if(c.q.conjunto)return frenteConjunto(c);if(c.q.boveda)return frenteBoveda(c);if(c.q.calle_quiroga){frenteCalle(c);return}return B.frente?.call(B,c)},
  casa(c){if(c.q.conjunto)return techoConjunto(c);if(c.q.boveda)return techoBoveda(c);if(c.q.calle_quiroga)return false;return B.casa?.call(B,c)},
  andenFijo:(x,z)=>(calle?andenUribe(x,z):undefined)??B.andenFijo?.(x,z)}
}
/** La receta de una celda con lo de esta localidad, o la misma si no le toca nada. */
export function recetaUribe(celda,B){
 const calle=enCalle.has(celda),boveda=celdasBovedas.has(celda),conjunto=celdasConjuntos.has(celda);if(!B||!calle&&!boveda&&!conjunto)return B
 let m=hechas.get(B);if(!m)hechas.set(B,m={});return m[calle+'/'+boveda+'/'+conjunto]??=conUribe(B,calle,boveda,conjunto)
}
