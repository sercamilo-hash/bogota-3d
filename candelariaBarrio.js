// Comercio de barrio en Las Cruces, Santa Bárbara, San Bernardo, Belén, Egipto alto y Lourdes: las casas que dan a estas calles
// abren local con la vitrina de su oficio y su aviso pintado. Complementa las recetas an_cruces, laderaPerseverancia y
// laderaColor (casasBarrios.js): la casa la arma casasPopulares.js y aquí se compone el primer piso. Qué hay en cada calle
// sale de los comercios de OpenStreetMap (© sus colaboradores, ODbL); los avisos dicen el oficio, no un negocio de verdad.
import {aviso,entrada,oficios,vitrina} from './candelariaComercio.js'
import {porNegocio} from './casasBase.js'
import {piezas} from './casasPiezas.js'
const {min,max,floor,round,hypot,abs}=Math
const ejes={
 // Calle 2 de la Décima a la Sexta: el mercado de todos los días de Las Cruces.
 calle2:[[[1604.4,10066.3],[1664,10071.3],[1715.2,10075.6]],[[1715.6,10069.5],[1828.5,10079]]],
 // Calle 2 en San Bernardo: los muebles.
 muebles:[[[1135.8,9997],[1152,9999.4],[1194.1,10005.7],[1284.8,10019.9]]],
 // Carrera 7 por Santa Bárbara y Las Cruces.
 septima:[[[1736.6,9534.9],[1733.2,9596.6],[1729.8,9651.8],[1729,9676.6],[1728.2,9741],[1727.7,9774.8],[1725.7,9852.9]],[[1723,9901.5],[1722.4,9941.7],[1719.9,9997],[1719.1,10014.4],[1719.2,10033.9],[1715.6,10069.5],[1710.5,10148.9],[1706.9,10202.1],[1707.8,10225.4],[1712.7,10253],[1716.8,10281.9],[1717.4,10337.1],[1715.6,10375.1],[1717.6,10383.8],[1729.9,10417.2]]],
 // Carrera 3 Este, por donde sube el alimentador a Egipto, y la Calle 6D de Belén.
 egipto:[[[2567.9,9229],[2570.2,9296.6],[2570.2,9364.7],[2566.4,9410],[2563.6,9454.3],[2565.5,9485],[2571,9534.5],[2575.8,9552.1]],[[2583.8,9530.8],[2577.5,9485],[2576,9466.6],[2576.4,9440.8],[2580.9,9395.8],[2582.2,9366.1],[2580.9,9282.8],[2579.5,9229]]],
 belen:[[[1857.1,9446.1],[1920,9448.6],[1971.7,9450.7],[2087,9453.5],[2176,9454.2],[2319.3,9453.1],[2390.4,9448.6],[2432,9444],[2494.4,9438.7],[2564.7,9434.2]]],
 // Calle 1A Bis en Lourdes, junto a la Carrera 1A.
 lourdes:[[[2353.2,10496.7],[2431.6,10475.1]],[[2451.7,10478.6],[2599.9,10477.8]],[[2410.1,10400.6],[2424.5,10438.9],[2432,10476.6],[2437.2,10509],[2443.2,10543.2]]]
}
// Oficios en el orden en que van apareciendo al caminar, parte de casas que se quedan de familia y colores de muro.
const calles={
 calle2:{casa:.14,oficios:'carnes tienda ferreteria pan frutas restaurante drogueria miscelanea cafe barberia papeleria moda',muros:['#c9b48c','#a8c0b4','#c98a6a','#d8d0bc','#8fa6b4','#c9a45a']},
 muebles:{casa:.2,oficios:'muebles muebles papeleria muebles restaurante muebles ferreteria',muros:['#c4b89c','#b0a48c','#a8b4b0','#c49a78']},
 septima:{casa:.26,oficios:'restaurante tienda pan lavanderia drogueria moda barberia ferreteria asadero papeleria cafe miscelanea frutas',muros:['#d2c4a0','#9fb3bd','#bf7f66','#d9d4c6','#a3b090','#c49a5a']},
 egipto:{casa:.18,oficios:'pan restaurante drogueria tienda rapida barberia asadero miscelanea frutas papeleria ferreteria',muros:['#d6c48e','#b8736a','#93b0a4','#d9d4c6','#8ba2bd','#cf9a62']},
 belen:{casa:.34,oficios:'tienda restaurante pan barberia miscelanea asadero papeleria lavanderia frutas cafe',muros:['#d9cfae','#b86a5a','#9db7a2','#8fa8c0','#d0a45c','#c9a0a0']},
 lourdes:{casa:.24,oficios:'tienda rapida restaurante miscelanea pan barberia cafe ferreteria frutas',muros:['#8fb4b0','#d2a860','#b87068','#d8d2c2','#a4aecb']}
}
export const ejesBarrio=ejes,callesBarrio=calles
// Rincón transparente de la lámina: calla lo que pondría la casa común en el primer piso.
piezas.can_nada??=[.976,.92,.994,.99,.95,.1]
const tramos=[],M=64,malla=new Map()
for(const k in ejes)for(const p of ejes[k])for(let i=1,largo=0;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-16)/M);a<=floor((max(t[1],t[3])+16)/M);a++)for(let b=floor((min(t[2],t[4])-16)/M);b<=floor((max(t[2],t[4])+16)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
/** Calle, metros recorridos y lado del punto, o nada si está a más de `lejos` del eje. */
export function sitioBarrio(x,z,lejos=11){
 let m=lejos,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0]}}
 return cual
}
const azar=(a,k)=>{const h=Math.imul(a^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
function vestir(q,{predio}){
 const ring=predio[3],id=predio[0];let sitio=null
 // Frente más largo que da a la calle: ése lleva el negocio.
 for(let i=0,l=2.2;i<ring.length;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],e=hypot(X-x,Z-z);if(e<=l)continue;const s=sitioBarrio((x+X)/2,(z+Z)/2,13.5);if(s){sitio=s;l=e}}
 if(!sitio||q.tipo==='bodega')return
 const C=calles[sitio[0]],turno=floor(sitio[1]/6.3)+sitio[2]*5;q.barrio={calle:sitio[0],turno,familia:azar(id,3)<C.casa}
 q.comercio=q.barrio.familia?0:1
 if(['panete','pintado','pelado','graniplast'].includes(q.bajo?.[0])&&azar(id,5)<.8){const c=C.muros[(turno+(id&1))%C.muros.length];q.bajo=['panete',c];if(q.alto&&['panete','pintado','pelado','graniplast'].includes(q.alto[0]))q.alto=['panete',c]}
}
// Lo que cada oficio saca al andén, con los nombres de casasCalle.js.
const rubros={tienda:'tienda',pan:'panaderia',cafe:'panaderia',frutas:'fruver',restaurante:'comida',rapida:'comida',asadero:'comida',barberia:'peluqueria',lavanderia:'peluqueria',muebles:'ferreteria'}
// Negocio número i de una casa.
function negocio(C,turno,id,i){const l=C.oficios.split(' '),oficio=l[(turno+i*4)%l.length],v=oficios[oficio].palabras;return {oficio,texto:v[(turno+floor(azar(id,7+i)*v.length))%v.length],aviso:[1,2,1,4,3,1,0][(turno*3+i)%7],color:(turno+i*2+(id&1)*3)%6}}
function frenteLocal(c,base){
 const {q,n,L,x,z,u,v,id,piso,techo,vuelo,pisos,andenEn,cotas:{ANDEN,PISO1}}=c,B=q.barrio
 if(q.previo){Object.assign(q,q.previo);q.previo=null}
 if(!B||B.familia||L<2.6||sitioBarrio(x+u*L/2,z+v*L/2,14)?.[0]!==B.calle)return base?.(c)
 const C=calles[B.calle],m=max(1,min(4,round(L/6.4))),puerta=pisos>1&&L>4.2,W=(L-(puerta?1.3:0))/m,s00=puerta&&azar(id,9)<.5?1.3:0
 // La fachada de la casa sin su primer piso: lo que caiga abajo de la placa no se dibuja.
 const abajo=y=>y<ANDEN+2.35,letrero=/^(an_a|a|n)\d|^ca_a_/,sola={...c,poner:(a,s,y,...r)=>{if(!abajo(y)&&!letrero.test(a))c.poner(a,s,y,...r)},losa:(a,b,y,...r)=>{if(!abajo(y))c.losa(a,b,y,...r)}}
 const hecha=base?.(sola)===true
 if(n){
  const k={b:c.b,altura:(X,Z)=>c.altura(X,Z)-piso,cara:(p,m,color,N)=>{const [A,E,G]=p,a=E[0]-A[0],b=E[1]-A[1],d=E[2]-A[2],e=G[0]-A[0],f=G[1]-A[1],g=G[2]-A[2];if(N&&(b*g-d*f)*N[0]+(d*e-a*g)*N[1]+(a*f-b*e)*N[2]<0)p=p.slice().reverse();c.b.face(m,p,color,p.length===4?[0,0,1,0,1,1,0,1]:[0,0,1,0,1,1])}}
  const F=o=>({l:L,ux:u,uz:v,nx:v,nz:-u,p:(s,y,w=0)=>c.P(s,y,w+o)}),O=c.lejos+.008,casa={pal:{carp:C.carp??['#3a4a44','#4a3428','#31465a','#5a2e2a'][B.turno%4]}}
  // Con segundo piso el aviso va en la franja de la placa, al ras del volado si lo hay.
  const tope=pisos>1?PISO1+(q.an?.24:.64):techo-.1
  if(puerta){const s=s00?.66:L-.66;c.poner([q.puerta,q.an?.puerta].find(k=>piezas[k]&&k!=='can_nada')??'p0',s,ANDEN+andenEn(s),c.lejos,.95,2.1);if(n===2)c.losa(s-.55,s+.55,ANDEN+andenEn(s)-.02,.1,.24,c.col('#cfcabd'))}
  for(let i=0;i<m;i++){
   const Q=negocio(C,B.turno,id,i),a=s00+i*W,dos=W>3.5,w=dos?min(1.35,W*.38):min(1.7,W-.6),izq=azar(id,13+i)<.5,s=dos?izq?a+.25+w/2:a+W-.25-w/2:a+W/2,y=ANDEN+andenEn(s)
   // Detrás queda la pieza de la lámina: por ella casasCalle.js sabe qué se vende y deja libre la entrada.
   if(n===2){const g=porNegocio[rubros[Q.oficio]??Q.oficio]?.[0];c.poner('t0',s,y,c.lejos,w,2.1);if(g&&!i)c.poner(g,s,y+.6,c.lejos+.004,w*.7,.2)}
   Q.u=s;entrada(k,F(O),s,y,w,2.12,n,casa,null,Q)
   if(dos){const g=min(3.1,W-w-.95),t=izq?a+W-.25-g/2:a+.25+g/2,f=ANDEN+max(andenEn(t-g/2),andenEn(t+g/2));vitrina(k,F(O),t,f+.52,g,1.52,n,casa,null,Q)}
   if(vuelo){const h=PISO1-.08-y;aviso(k,F(vuelo+O),a+W/2,y,W*.62,h,n,casa,null,{...Q,aviso:Q.aviso===4||Q.aviso===2?1:Q.aviso},tope,izq?1:-1)}
   else aviso(k,F(O),Q.aviso===1||Q.aviso===2?a+W/2:s,y,Q.aviso===1||Q.aviso===2?W*.62:w,2.12,n,casa,null,Q,tope,izq?1:-1)
  }
 }
 if(hecha)return true
 // Lo que casasPopulares.js pondría después en ese piso queda sin pieza, sólo para este lado.
 if(n){q.previo={comercio:q.comercio,puerta:q.puerta,garaje:q.garaje,reja:q.reja};Object.assign(q,{comercio:0,puerta:'can_nada',garaje:'can_nada',reja:'can_nada'})}
}
/** La receta del barrio con estas calles encima; lejos de ellas no cambia nada. */
export const conBarrio=B=>({...B,vestir:(q,o)=>{B.vestir?.(q,o);vestir(q,o)},frente:c=>frenteLocal(c,B.frente)})
