// La Avenida Carrera 19 en Cedritos, Caobos y Contador, y la Calle 140 de la 19 a la Autopista. Mismo trato que cedritosComercio.js, que
// viste la 140 hacia el oriente: el primer piso que da a la avenida se vuelve local, con su franja dura y su terraza en vez del
// antejardín. Qué va en cada predio: colinaCedritosDatos.js (source/colinaConjuntos/diecinueve.py). Los locales los dibuja
// cedritosLocales.js.
import {locales,ejes} from './colinaCedritosDatos.js'
import {piezas} from './casasPiezas.js'
import {local,terraza,toldo,azar,matera,prepararLogos} from './cedritosLocales.js'
const {min,max,floor,hypot}=Math,N='#efece4'
// Fondo y letra de los tableros de cada calle, piso de la franja del frente y acabado del segundo piso.
export const calles={
 // Carrera 19: edificios de ladrillo y casas vueltas local, tableros grandes naranja, vinotinto y blanco, andén ancho de losa.
 cr19:{par:[['#c8552e',N],['#26282b',N],['#f0eee7','#8f2f2c'],['#8f2f2c',N],['#22405f',N],['#26282b','#d9b45a'],['#f0eee7','#26282b'],['#2f4a3c',N]],piso:['anden','anden','tablon'],alto:[['me_ladrillo','#ffffff'],['panete','#e6e3da'],['graniplast','#8b8f90'],['me_ladrillo','#f2e2d8'],['panete','#d2cab8']]},
 cl140:{par:[['#26282b',N],['#f0eee7','#26282b'],['#2f4a3c',N],['#6b2a2c',N],['#26282b','#d9b45a'],['#22405f',N],['#e7e0d2','#6b2a2c']],piso:['anden','tablon','anden'],alto:[['panete','#e4e0d6'],['graniplast','#8b8f90'],['me_ladrillo','#ffffff'],['panete','#cfcabd'],['graniplast','#565a5d']]}
}
export {locales}
// Pieza sin dibujo: un rincón transparente de la lámina, para callar lo que pondría la casa común en este piso.
piezas.nada??=[.976,.92,.994,.99,.95,.1]
const PATIO=new Set(['restaurante','cafe','rapida','bar','heladeria','panaderia'])
// ---------- Andén de la calle ----------
const M=64,malla=new Map()
for(const k in ejes)for(const s of ejes[k]){const [[a,b],[c,d]]=s;for(let i=floor((min(a,c)-14)/M);i<=floor((max(a,c)+14)/M);i++)for(let j=floor((min(b,d)-14)/M);j<=floor((max(b,d)+14)/M);j++){const q=i+'_'+j;(malla.get(q)??malla.set(q,[]).get(q)).push([k,s])}}
export function calleEn(x,z,lejos=8.5){
 let m=lejos,r=null
 for(const [k,[[a,b],[c,d]]] of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m){m=h;r=k}}
 return r
}
// ---------- Receta ----------
function vestir(q,{r,predio:[id],pisos}){
 const f=locales[id];if(!f)return
 q.local=f;const C=calles[f[0]]
 if(q.edificio)return
 // La casa hecha negocio: sin teja al frente ni volado, y el segundo piso pintado o de ladrillo.
 q.comercio=0;if(r()<.6){const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];q.bajo=[m,c]}
}
/** Reparte los locales entre a y e, en metros del frente, y pone la franja, las terrazas, los toldos y los tableros. */
function locar(c,a,e,D0,D1){
 const {q,n,L,x,z,u,v,altura,b,id,plano,choca,vuelo,col}=c,[calle,,,,lista]=q.local,C=calles[calle],w=(e-a)/lista.length
 const Q=(s,y,o)=>{const X=x+u*s+v*o,Z=z+v*s-u*o;return [X,altura(X,Z)+y,Z]},piso=C.piso[floor(azar(id,3)*C.piso.length)],k={b,n,P:c.P,Q,seto:[q.B.familia].flat().includes('-media')?(p,uv,l)=>plano('me_seto',p,col('#ffffff').multiplyScalar(l),uv):null}
 if(max(D0,D1)>.4){
  // En tramos de tres metros, para que la franja siga la cuesta.
  const m=max(1,Math.ceil(L/3)),t=col('#e4e0d8');for(let i=0;i<m;i++){const s=L*i/m,g=L*(i+1)/m,d=D0+(D1-D0)*i/m,f=D0+(D1-D0)*(i+1)/m;plano(piso,[Q(s,.235,d),Q(s,.235,-.02),Q(g,.235,-.02),Q(g,.235,f)],t,[s,d,s,0,g,0,g,f])}
 }
 // En las casas de un piso el tablero queda por debajo del techo.
 const y=.17+c.andenEn((a+e)/2),o=c.lejos+.02,bajo=c.pisos<2
 for(let i=0;i<lista.length;i++){
  // Los datos van de la primera esquina del lado a la otra, igual que s.
  const [oficio,aviso]=lista[i],s0=a+i*w,s1=s0+w,h=azar(id,41+i),D=D0+(D1-D0)*(s0+s1)/2/L
  local(k,{s0:s0+.04,s1:s1-.04,y,o,oficio,aviso,par:C.par[floor(azar(id,51+i)*C.par.length)],semilla:id+i*17,alto:bajo?2.02:2.26,tab:bajo?.5:.62,marco:['#2c2e30','#2c2e30','#6a4a34','#c9ccca'][floor(azar(id,7)*4)]})
  if(n<2)continue
  if(PATIO.has(oficio)&&D>2.6&&h<.7)terraza(k,s0+.15,s1-.15,D,id+i,choca)
  else{if(h>.62)toldo(k,s0+.12,s1-.12,y+(bajo?2:2.24),o+.14,['#3a3c40','#2f4a3c','#7a2f2c','#c9c2b2'][floor(azar(id,61+i)*4)]);if(D>1.6&&h<.45)for(const s of [s0+.45,s1-.45])matera(k,s,.45,.5,.5,.55)}
 }
}
function frente(B,c){
 const {q,i,L,principal}=c,f=q.local
 if(q.previo){Object.assign(q,q.previo);q.previo=null}
 if(!f||f[1]!==i)return B.frente?.(c)
 const D0=f[2],D1=f[3],J=q.jardin
 if(q.edificio){
  // El edificio conserva su rampa y su portería; el resto del primer piso son locales. Sin jardinera al frente.
  const D=J?.get(i);J?.set(i,0);B.frente(c);if(D!==undefined)J.set(i,D)
  let l=.3;if(principal&&L>8){l=.5+min(5.4,L*.36)+.7;const h=min(3.6,L-l-.4);if(h>1.8)l+=h+.6}
  if(L-l>2.4){const [a,e]=q.me[10]<.5?[l,L-.3]:[.3,L-l],m=max(1,Math.round((e-a)/4.6)),antes=q.local;q.local=[...f.slice(0,4),f[4].slice(0,m)];locar(c,a,e,D0,D1);q.local=antes}else if(c.n)locar({...c,n:0},0,L,D0,D1)
  return true
 }
 // Una puerta angosta para subir al segundo piso.
 const puerta=c.pisos>1&&L>6&&c.n>0;if(puerta){const y=.16+c.andenEn(.75);c.poner('p4',.75,y,c.lejos,.95,2.15)}
 if(c.n)locar(c,puerta?1.4:.12,L-.12,D0,D1)
 // Se apaga lo que la casa común pondría en este piso, sólo para este lado; las ventanas de arriba siguen siendo las suyas.
 const grande=q.tipo==='bloque'||q.tipo==='bodega';if(grande)return arriba(c)
 q.previo={comercio:q.comercio,puerta:q.puerta,garaje:q.garaje,reja:q.reja};Object.assign(q,{comercio:0,puerta:'nada',garaje:'nada',reja:'nada'});return false
}
// Bloques bajos: ventanas corridas arriba, que la bodega común no trae.
function arriba({n,L,pisos,poner,lejos,cara,col}){
 if(n)for(let k=1;k<pisos;k++){const m=max(1,Math.round(L/3.4)),g=L/m,y=2.88+(k-1)*2.5;for(let j=0;j<m;j++)poner('u1',(j+.5)*g,y+.72,lejos,g*.72,1.42);if(n===2)cara('cemento',col('#d9d4c9'),0,L,y+.02,y+.14,.03)}
 return true
}
/** La misma receta con estas dos avenidas. */
export const conDiecinueve=B=>({...B,preparar:prepararLogos,vestir(q,o){B.vestir?.call(this,q,o);vestir(q,o)},frente:c=>frente(B,c),andenFijo:(x,z)=>calleEn(x,z,9.5)?'anden':B.andenFijo?.(x,z)})
