// Piezas del norte de Usme: pabellones de colegio con su cota en la ladera, canchas pintadas y juegos.
// Marcos con u hacia el oriente y v hacia el sur, medidos sobre la aérea; las medidas van en metros.
import {altura} from './relieve.js'
import {marco,celdaDe,BRI,CON} from './hitosOccidentePiezas.js'
const {max,min,ceil,floor,round,cos,sin,hypot,PI}=Math
export {marco,celdaDe,BRI,CON}
export const NORTE=(x,z)=>marco(x,z,.889,-.4579)
export const VIDRIO=0x46555c
const lados=([a,b,c,d])=>[[[a,d],[b,d]],[[b,d],[b,c]],[[b,c],[a,c]],[[a,c],[a,d]]]
const cotas=(m,[a,b,c,d])=>{const r=[];for(let i=0;i<=2;i++)for(let j=0;j<=2;j++)r.push(altura(...m.p(a+(b-a)*i/2,c+(d-c)*j/2)));return r}
// En la ladera el piso sale de la esquina más alta y el muro baja hasta el terreno del otro lado.
export const cotaDe=(m,caja)=>max(...cotas(m,caja))+.16
const hondo=(k,caja)=>max(...cotas(k.m,caja))-min(...cotas(k.m,caja))+.7
// Un edificio de planta rectangular. `extra` son los predios que reemplaza y las celdas que limpia.
export const casa=(nombre,m,caja,arma,extra={})=>({nombre,m,predios:[],celda:celdaDe(m.p((caja[0]+caja[1])/2,(caja[2]+caja[3])/2)),cota:()=>cotaDe(m,caja),cuerpos:{casa:caja},arma:k=>arma(k,caja),...extra})

// Cubierta a dos aguas a lo largo del lado mayor, con tejas translúcidas cada tanto.
export function cubierta(k,[a,b,c,d],H,{teja='#8f9698',clara=null,sube=.13,alero=.5,muro='#a9603f',mat=BRI,largo=b-a>=d-c}={}){
 const {n}=k,L=largo?b-a:d-c,W=largo?d-c:b-a,h=H+W*sube,P=(s,w,y)=>largo?k.P(a+s,c+w,y):k.P(a+w,c+s,y),cara=(q,co)=>k.b.face('solid',largo?q:q.reverse(),co)
 const N=clara?n===2?max(3,round(L/5)):3:1,y0=H-alero*sube*2
 for(let i=0;i<N;i++){
  const s=i?L*i/N:-alero,e=i===N-1?L+alero:L*(i+1)/N,co=clara&&i%4===2?clara:teja
  cara([P(s,W+alero,y0),P(e,W+alero,y0),P(e,W/2,h),P(s,W/2,h)],co)
  cara([P(s,W/2,h),P(e,W/2,h),P(e,-alero,y0),P(s,-alero,y0)],co)
 }
 const t=(q,uv)=>k.b.face(mat,largo?q:q.reverse(),muro,uv)
 t([P(L,W,H),P(L,0,H),P(L,W/2,h)],[0,0,W/3,0,W/6,(h-H)/3]);t([P(0,0,H),P(0,W,H),P(0,W/2,h)],[0,0,W/3,0,W/6,(h-H)/3])
}
// Pabellón de aulas: pilastras, antepecho y vidrio corrido por piso. `ciegos` son los lados (sur, este, norte, oeste) sin ventana.
export function* pabellon(k,caja,{H=6.6,pisos=2,mat=BRI,muro='#a9603f',pilastra=muro,vano=4.4,marcos='#d5d8d6',tono=VIDRIO,banda=null,ciegos=[],plana=null,teja,clara,sube,alero,placa='#c9c5ba',zocalo=null}={}){
 const {n}=k,B=-hondo(k,caja),hp=H/pisos
 for(const [i,[p,q]] of lados(caja).entries()){
  const f=k.cara(p,q),L=f.L
  f.pa(mat,muro,0,B,L,H-B)
  if(zocalo)f.pa('cement',zocalo,0,B,L,.9-B,.03)
  if(ciegos[i]){yield;continue}
  const N=max(1,round(L/vano)),w=L/N
  for(let y=0;y<pisos;y++){
   const s=.95+y*hp,a=min(1.75,hp-1.35)
   if(!n)f.pa('solid','#4a575d',.4,s,L-.8,a,.04)
   else for(let j=0;j<N;j++)n===2?f.vidriera(j*w+.35,s,w-.7,a,.05,1.6,a,marcos,tono):f.pa('solid','#4a575d',j*w+.35,s,w-.7,a,.05)
   if(banda&&n)f.pa('solid',banda,0,s-.42,L,.34,.06)
   if(n&&y)f.pa('cement',placa,0,y*hp-.14,L,.24,.07)
   yield
  }
  if(n&&w>2.6)for(let j=0;j<=N;j++){const s=min(L-.36,max(0,j*w-.18));n===2?f.saliente(mat,pilastra,s,B,.36,H-B,.2):f.pa(mat,pilastra,s,B,.36,H-B,.12)}
  yield
 }
 if(plana){
  k.tapa([[caja[0],caja[3]],[caja[1],caja[3]],[caja[1],caja[2]],[caja[0],caja[2]]],H,'solid',plana)
  if(n)for(const [p,q] of lados(caja)){const f=k.cara(p,q);f.saliente('solid',plana,-.35,H-.12,f.L+.7,.42,.35,-.1)}
 }else cubierta(k,caja,H,{teja,clara,sube,alero,muro,mat})
 yield
}

// Cancha pintada que sigue el terreno. (u,v) es el centro, `g` el giro del lado largo.
export function* canchaPintada(k,u,v,g,L,W,{base='#5f6a72',llave='#c8574a',centro='#d9b23f',franja=null,raya='#e9e8df',y=.205,aro=true,borde=0}={}){
 const {n}=k,c=cos(g),s=sin(g),Q=(p,q)=>[u+p*c-q*s,v+p*s+q*c]
 const area=(q,co,h)=>k.pisoLibre(q.map(e=>Q(...e)),co,'solid',h,4)
 const caja=(a,b,e,f)=>[[a,f],[b,f],[b,e],[a,e]]
 if(borde)area(caja(-L/2-borde,L/2+borde,-W/2-borde,W/2+borde),franja??base,y-.012)
 area(caja(-L/2,L/2,-W/2,W/2),base,y);yield
 if(!n)return
 const R=min(W*.42,5.6),N=n===2?12:7
 for(const e of [-1,1]){
  area(Array.from({length:N+1},(_,i)=>{const t=PI/2-PI*i/N;return [e*(L/2-.4-R*cos(t)),e*-R*sin(t)]}).reverse(),llave,y+.012)
  area(e>0?caja(L/2-5.2,L/2-.4,-1.8,1.8):caja(-L/2+.4,-L/2+5.2,-1.8,1.8),centro,y+.024)
 }
 area(Array.from({length:N+4},(_,i)=>[1.9*cos(-i*2*PI/(N+4)),1.9*sin(-i*2*PI/(N+4))]),centro,y+.014);yield
 if(n<2)return
 const linea=(a,b,e,f)=>area(caja(a,b,e,f),raya,y+.036)
 linea(-L/2+.3,L/2-.3,-W/2+.3,-W/2+.4);linea(-L/2+.3,L/2-.3,W/2-.4,W/2-.3);linea(-L/2+.3,-L/2+.4,-W/2+.4,W/2-.4);linea(L/2-.4,L/2-.3,-W/2+.4,W/2-.4);linea(-.05,.05,-W/2+.4,W/2-.4);yield
 if(aro)for(const e of [-1,1]){
  // Tablero y portería de tubo en el mismo marco, como en los parques de barrio.
  const p=e*(L/2+.15),q=p-e*1.1
  for(const w of [-1.5,1.5])k.poste('solid','#d9dbd6',[...Q(p,w),.1],[...Q(p,w),2.15],.05,5)
  k.poste('solid','#d9dbd6',[...Q(p,-1.5),2.12],[...Q(p,1.5),2.12],.05,5)
  k.poste('solid','#3f5f8a',[...Q(p,0),2.1],[...Q(p,0),3.6],.07,5);k.poste('solid','#3f5f8a',[...Q(p,0),3.1],[...Q(q,0),3.1],.05,5)
  k.mueble('solid','#eceae2',...Q(q,0),.08,1.75,2.85,1.05,g);k.mueble('solid','#c94b3b',...Q(q-e*.3,0),.46,.46,3,.05,g)
 }
 yield
}
export const postesCancha=(u,v,g,L)=>[-1,1].flatMap(e=>[-1.5,0,1.5].map(w=>{const p=e*(L/2+.15);return [u+p*cos(g)-w*sin(g),v+p*sin(g)+w*cos(g),.2,.2]}))

// Camino de ancho fijo por una línea de puntos; cada tramo se corta para seguir el terreno.
export function* camino(k,pts,w,c,mat='pavers',y=.2){
 for(let i=1;i<pts.length;i++){
  const [a,b]=pts[i-1],[p,q]=pts[i],L=hypot(p-a,q-b),u=(p-a)/L*w/2,v=(q-b)/L*w/2
  // Cada quiebre se rellena con un disco del ancho del camino.
  k.pisoLibre([[a-v,b+u],[p-v,q+u],[p+v,q-u],[a+v,b-u]],c,mat,y,5)
  if(i>1&&k.n)k.pisoLibre(Array.from({length:8},(_,j)=>[a+w/2*cos(-j*PI/4),b+w/2*sin(-j*PI/4)]),c,mat,y-.004,5)
  if(i%3===0)yield
 }
 yield
}
// Muro bajo o grada que sube y baja con el terreno. Devuelve también sus choques.
export const trozos=(pts,paso=3)=>pts.slice(1).flatMap(([p,q],i)=>{const [a,b]=pts[i],L=hypot(p-a,q-b),N=ceil(L/paso),g=Math.atan2(q-b,p-a);return Array.from({length:N},(_,j)=>{const t=(j+.5)/N;return [a+(p-a)*t,b+(q-b)*t,L/N+.05,g]})})
export function* murete(k,pts,d,h,colores,mat='cement'){
 let i=0;for(const [u,v,l,g] of trozos(pts)){k.mueble(mat,colores[i++%colores.length],u,v,l,d,-.4,h+.4,g);if(i%30===0)yield}
 yield
}
export function* baranda(k,pts,c,h=1){
 if(!k.n)return
 let i=0;for(const [u,v,l,g] of trozos(pts,2.4)){
  const a=[u-l/2*cos(g),v-l/2*sin(g)],b=[u+l/2*cos(g),v+l/2*sin(g)]
  k.poste('solid',c,[...a,.1],[...a,h],.035,4)
  for(const y of k.n===2?[h,h*.55]:[h])k.poste('solid',c,[...a,y],[...b,y],.03,4)
  if(++i%20===0)yield
 }
 yield
}
// Rodadero con torre y columpio, en el terreno. g gira el conjunto.
export function juego(k,u,v,g,tipo=0){
 if(!k.n)return
 const c=cos(g),s=sin(g),Q=(p,q,y)=>[u+p*c-q*s,v+p*s+q*c,y],rojo='#c6483a',azul='#3f74ad',ama='#d9ab35',verde='#4f8f58'
 if(tipo===1){
  for(const p of [-1.8,1.8])for(const q of [-.8,.8])k.poste('solid',azul,Q(p,q,.1),Q(p,0,2.3),.05,5)
  k.poste('solid',azul,Q(-1.8,0,2.3),Q(1.8,0,2.3),.05,5)
  for(const p of [-.8,.8]){for(const e of [-.2,.2])k.poste('solid','#6f7577',Q(p+e,0,2.3),Q(p+e,0,.62),.012,3);const [a,b]=Q(p,0);k.mueble('solid',rojo,a,b,.5,.24,.58,.05,g)}
  return
 }
 for(const p of [-.7,.7])for(const q of [-.7,.7])k.poste('solid',ama,Q(p,q,.1),Q(p,q,2.7),.055,5)
 const [a,b]=Q(0,0);k.mueble('solid',verde,a,b,1.5,1.5,1.25,.1,g);k.mueble('solid',rojo,a,b,1.9,1.9,2.7,.14,g)
 const w=.32,t=[Q(.75,-w,1.36),Q(.75,w,1.36),Q(2.9,w,.35),Q(2.9,-w,.35)].map(p=>k.S(...p));k.b.face('solid',t,azul);k.b.face('solid',[...t].reverse(),azul)
 for(let i=0;i<4;i++)k.poste('solid',ama,Q(-.75-.18*(4-i)*.6,-.35,.3+i*.28),Q(-.75-.18*(4-i)*.6,.35,.3+i*.28),.03,4)
}
export {lados,hondo}
