// Piezas de los edificios públicos de Soacha (soachaPublicoSalud.js, soachaPublicoColegios.js…): salud, seguridad, SENA, centro cívico y
// colegios. Siguen el método de hitosSoacha.js, con tres cosas más: el predio genérico que queda debajo sale por geometría, los
// cerramientos se dibujan y chocan, y cada sitio trae el piso de su patio.
import {herramientas,horario} from './nacional.js'
import {cargarPagina} from './relieve.js'
import {prepararCelda as prepararCerca} from './cerramientos.js'
import {recortar} from './hitosOccidentePiezas.js'
import {cara,celdaDe,dentro,mover,placa} from './almacenesMarcas.js'
import {renglon} from './centrosRestantesLogos.js'
import {caja,cuerpo,nivel} from './hitosSoacha.js'
export {cara,caja,cuerpo,nivel,mover,placa}
export const LAD='ladrilloFoto',CON='concretoFoto'
const {atan2,ceil,hypot,max,min,round,sin,cos,abs}=Math
export const medio=p=>p.reduce((s,q)=>[s[0]+q[0]/p.length,s[1]+q[1]/p.length],[0,0])
/** Rectángulo en planta: esquina a, dirección hacia b, y fondo d hacia la derecha de a→b vista en el mapa (negativo, a la izquierda). */
export function faja(a,b,d,u0=0,u1=hypot(b[0]-a[0],b[1]-a[1]),d0=0){
 const L=hypot(b[0]-a[0],b[1]-a[1]),x=(b[0]-a[0])/L,z=(b[1]-a[1])/L,Q=(u,v)=>[a[0]+x*u-z*v,a[1]+z*u+x*v]
 return [Q(u0,d0),Q(u1,d0),Q(u1,d),Q(u0,d)]
}
// Cara suelta que mira hacia arriba, con cotas absolutas: pts=[[x,z],y].
function arriba(k,pts,c,m='solid',abajo=false){
 const [[A,h],[B,i],[C,j]]=pts,ny=(B[1]-A[1])*(C[0]-A[0])-(B[0]-A[0])*(C[1]-A[1]),q=(ny>0?pts:[...pts].reverse()).map(([p,y])=>k.punto(p,y)),uv=(ny>0?pts:[...pts].reverse()).flatMap(([p])=>[p[0]*.5,p[1]*.5])
 k.b.face(m,q,c,uv);if(abajo)k.b.face(m,[...q].reverse(),c)
}
export const plano=arriba
/** Cara por los dos lados. */
export function lamina(k,pts,c,m='solid'){const q=pts.map(([p,y])=>k.punto(p,y));k.b.face(m,q,c);k.b.face(m,[...q].reverse(),c)}
/** Cubierta a dos aguas sobre un rectángulo [a,b,c,d]: la cumbrera va de a→b. `vuelo` es el alero. */
export function dosAguas(k,[a,b,c,d],y,alto,color,{muro=color,vuelo=.5,mat='solid'}={}){
 const L=hypot(b[0]-a[0],b[1]-a[1]),W=hypot(d[0]-a[0],d[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],w=[(d[0]-a[0])/W,(d[1]-a[1])/W],Q=(s,t)=>[a[0]+u[0]*s+w[0]*t,a[1]+u[1]*s+w[1]*t],baja=alto*vuelo/(W/2),h=y+alto
 arriba(k,[[Q(-vuelo,-vuelo),y-baja],[Q(L+vuelo,-vuelo),y-baja],[Q(L+vuelo,W/2),h],[Q(-vuelo,W/2),h]],color,mat,k.n===2)
 arriba(k,[[Q(-vuelo,W+vuelo),y-baja],[Q(L+vuelo,W+vuelo),y-baja],[Q(L+vuelo,W/2),h],[Q(-vuelo,W/2),h]],color,mat,k.n===2)
 for(const s of [.02,L-.02])lamina(k,[[Q(s,0),y-.05],[Q(s,W),y-.05],[Q(s,W/2),h-.05]],muro)
}
/** Bóveda sobre un rectángulo [a,b,c,d], con las generatrices a lo largo de a→b. tapas pinta los dos testeros. */
export function boveda(k,[a,b,c,d],y,flecha,color,{tapas=null,mat='solid',abajo=false}={}){
 const N=k.n===2?12:k.n?6:4,P=(p,q,t)=>[[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],y+flecha*(1-(2*t-1)**2)]
 for(let i=0;i<N;i++)arriba(k,[P(a,d,i/N),P(b,c,i/N),P(b,c,(i+1)/N),P(a,d,(i+1)/N)],color,mat,abajo)
 if(tapas)for(const [p,q] of [[a,d],[b,c]])for(let i=0;i<N;i++){const [A,B]=[P(p,q,i/N),P(p,q,(i+1)/N)],pie=[[A[0],y],[B[0],y]];lamina(k,i===0?[pie[0],pie[1],B]:i===N-1?[pie[0],pie[1],A]:[pie[0],pie[1],B,A],tapas)}
}
/** Hilera de ventanas iguales entre u0 y u1. {cuantas|paso, ancho, marco, vidrio, partes, reja:color} */
export function ventanas(k,f,u0,u1,h0,h1,{paso=3,cuantas=max(1,round((u1-u0)/paso)),ancho=.6,marco='#e4e5e2',vidrio='#48565c',partes=2,reja=null,z=.05}={}){
 if(!k.n)return
 const g=(u1-u0)/cuantas,w=ancho<=1?g*ancho:ancho
 for(let i=0;i<cuantas;i++){
  const a=u0+g*(i+.5)-w/2,b=a+w
  if(k.n===2&&marco)f.paño(a-.07,b+.07,h0-.07,h1+.07,marco,z)
  f.vidrio(a,b,h0,h1,z+.03,vidrio)
  if(k.n<2)continue
  if(marco)for(let j=1;j<partes;j++){const u=a+(b-a)*j/partes;f.paño(u-.03,u+.03,h0,h1,marco,z+.05)}
  if(reja)barrotes(k,f,a,b,h0,h1,reja,z+.12)
 }
}
/** Cinta continua de vidrio con parales. */
export function cinta(k,f,u0,u1,h0,h1,{paso=1.6,marco='#c9cdcc',vidrio='#46545b',z=.06}={}){
 f.vidrio(u0,u1,h0,h1,z,vidrio);if(k.n<2)return
 for(let i=1,m=max(1,round((u1-u0)/paso));i<m;i++){const u=u0+(u1-u0)*i/m;f.paño(u-.03,u+.03,h0,h1,marco,z+.03)}
 f.paño(u0,u1,h1-.06,h1,marco,z+.03);f.paño(u0,u1,h0,h0+.06,marco,z+.03)
}
/** Barrotes o malla sobre un hueco, con el material calculado de los cerramientos: una sola cara. */
export function barrotes(k,f,u0,u1,h0,h1,c,z=.15,tipo=0){
 if(!k.n)return
 const P=(u,h)=>k.punto(f.en(u,z),f.y+h),v=tipo*16,l=u1-u0
 k.b.face('cerca',[P(u0,h0),P(u1,h0),P(u1,h1),P(u0,h1)],c,[32,v,32+l,v,32+l,v+h1-h0,32,v+h1-h0])
}
/** Puerta de lámina o de vidrio con su marco. */
export function puerta(k,f,u,ancho,alto,c='#3b4144',marco='#d9dad6',{z=.08,h0=-.18,reja=null}={}){
 if(!k.n)return
 f.paño(u-ancho/2-.1,u+ancho/2+.1,h0,alto+.1,marco,z);f.paño(u-ancho/2,u+ancho/2,h0,alto,c,z+.03)
 if(k.n===2){f.paño(u-.03,u+.03,h0,alto,marco,z+.05);if(reja)barrotes(k,f,u-ancho/2,u+ancho/2,h0,alto,reja,z+.12)}
}
/** Bandera en su asta. */
export function bandera(k,[x,z],alto,franjas=['#f2c81e','#f2c81e','#24479a','#c5232d'],giro=.6){
 if(!k.n)return
 const y=k.altura(x,z);k.rod([x,z],[x,z],y,y+alto,.045,'#c9cccb')
 const q=[x+cos(giro)*1.7,z+sin(giro)*1.7],h=1.15/franjas.length
 franjas.forEach((c,i)=>lamina(k,[[[x,z],y+alto-.1-h*(i+1)],[q,y+alto-.25-h*(i+1)],[q,y+alto-.25-h*i],[[x,z],y+alto-.1-h*i]],c))
}
// ---------- Cerramientos ----------
// {tipo:'reja'|'malla'|'muro', h, z, c, cz, pts}: h es el alto total; z, el del zócalo de color cz. En un muro sólo cuentan h y c.
const tramos=function*(cercos,largo){
 for(const o of cercos)for(let i=1;i<o.pts.length;i++){
  const [a,e]=[o.pts[i-1],o.pts[i]],L=hypot(e[0]-a[0],e[1]-a[1]),u=[(e[0]-a[0])/L,(e[1]-a[1])/L],m=max(1,ceil(L/largo))
  for(let j=0;j<m;j++)yield [o,[a[0]+u[0]*L*j/m,a[1]+u[1]*L*j/m],[a[0]+u[0]*L*(j+1)/m,a[1]+u[1]*L*(j+1)/m],u,L/m]
 }
}
function* cercar({b,n},cercos,id){
 let i=0
 for(const [o,A0,,u,L0] of tramos(cercos,24)){
  if(celdaDe([A0[0]+u[0]*L0/2,A0[1]+u[1]*L0/2])!==id)continue
  const {tipo,h,c}=o,muro=tipo==='muro',z=muro?h:o.z??0,cz=muro?c:o.cz??'#a9a69c',m=n===2?ceil(L0/6):n?ceil(L0/12):1,l=L0/m,g=.09,mat=o.mat??'solid'
  for(let j=0;j<m;j++){
   const A=[A0[0]+u[0]*l*j,A0[1]+u[1]*l*j],B=[A[0]+u[0]*l,A[1]+u[1]*l]
   if(z&&(n||muro)){
    for(const f of [-1,1]){const P=[A[0]-u[1]*g*f,A[1]+u[0]*g*f],Q=[B[0]-u[1]*g*f,B[1]+u[0]*g*f],[p,q]=f>0?[P,Q]:[Q,P];b.face(mat,[[p[0],-.4,p[1]],[q[0],-.4,q[1]],[q[0],z,q[1]],[p[0],z,p[1]]],cz,[0,0,l/2,0,l/2,(z+.4)/2,0,(z+.4)/2])}
    if(n===2)b.face('solid',[[A[0]-u[1]*g,z,A[1]+u[0]*g],[B[0]-u[1]*g,z,B[1]+u[0]*g],[B[0]+u[1]*g,z,B[1]-u[0]*g],[A[0]+u[1]*g,z,A[1]-u[0]*g]],cz)
   }
   if(muro)continue
   const velo=(t,y0,y1)=>b.face('cerca',[[A[0],y0,A[1]],[B[0],y0,B[1]],[B[0],y1,B[1]],[A[0],y1,A[1]]],c,[32,t*16,32+l,t*16,32+l,t*16+y1-y0,32,t*16+y1-y0])
   velo(tipo==='malla'?1:0,z||-.1,h)
   if(n===2){velo(2,h-.3,h-.05);if(!z)velo(2,.05,.3)
    for(let s=0;s<ceil(l/3);s++){const v=l*s/ceil(l/3);b.box('solid',c,A[0]+u[0]*v,h/2,A[1]+u[1]*v,.07,h+.2,.07,atan2(u[1],u[0]))}}
  }
  if(++i%4===0)yield
 }
}
// ---------- Registro ----------
// ¿Qué parte de r cae dentro de q? Muestreo de 9 × 9 sobre la caja de r.
const caja2=r=>[min(...r.map(p=>p[0])),min(...r.map(p=>p[1])),max(...r.map(p=>p[0])),max(...r.map(p=>p[1]))]
function parte(r,q){
 const [a,b,c,d]=caja2(r),[e,f,g,h]=caja2(q);if(c<e||g<a||d<f||h<b)return 0
 let n=0,m=0;for(let i=0;i<9;i++)for(let j=0;j<9;j++){const x=a+(c-a)*(i+.5)/9,z=b+(d-b)*(j+.5)/9;if(dentro(r,x,z)){n++;if(dentro(q,x,z))m++}}
 return n?m/n:0
}
/** Arma los exportes que pide sedes.js.
 *  sitios: [{nombre, predios:{número:huella}, pisos:{número:pisos}, dibujos:{número:function*(k)}, quitar:[contornos sin edificio],
 *  suelo:[['pasto'|'losa'|'asfalto'|'adoquin'|'recebo',contorno]], cercos, arboles:[[x,z,alto,especie]], muebles:[[x,z,ancho,largo,giro]]}] */
export function publico(nombre,sitios){
 const todos=o=>sitios.flatMap(s=>s[o]??[]),unir=o=>Object.assign({},...sitios.map(s=>s[o]??{}))
 const predios=unir('predios'),pisos=unir('pisos'),dibujos=unir('dibujos'),quitar=todos('quitar'),suelo=todos('suelo'),cercos=todos('cercos'),arboles=todos('arboles'),muebles=todos('muebles')
 const huellas=Object.entries(predios).map(([id,p])=>[+id,p]),deId=new Map(huellas.map(([id,p])=>[id,celdaDe(medio(p))])),ocupa=[...huellas.map(h=>h[1]),...quitar],fuera=new Set()
 const puntos=[...ocupa.flat(),...suelo.flatMap(s=>s[1]),...arboles,...muebles];for(const [,a,b] of tramos(cercos,24))puntos.push(a,b)
 const celdas=[...new Set([...deId.values(),...puntos.map(celdaDe)])].sort()
 const cerca=(x,z,r)=>r.some((a,i)=>{const b=r[(i+1)%r.length],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)<1.6})
 // Una tira angosta que sólo bordea la huella: casi todo su contorno cae dentro o contra el muro.
 const pegado=(r,q)=>{
  const [a,b,c,d]=caja2(r),[e,f,g,h]=caja2(q);if(c<e||g<a||d<f||h<b)return false
  let n=0,m=0;for(let i=0;i<r.length;i++){const u=r[i],v=r[(i+1)%r.length],N=ceil(hypot(v[0]-u[0],v[1]-u[1]));for(let j=0;j<N;j++){const x=u[0]+(v[0]-u[0])*j/N,z=u[1]+(v[1]-u[1])*j/N;n++;if(dentro(q,x,z)||cerca(x,z,q))m++}}
  return m>n*.65
 }
 return {
  celdas,predios,cercos,muebles,
  sustituye:id=>deId.has(id)||fuera.has(id),
  arboladoOnce(id,d){
   if(!celdas.includes(id)||d[2].some(z=>z[3]===nombre))return
   d[1]=d[1].filter(p=>{const sale=deId.has(p[0])||ocupa.some(q=>parte(p[3],q)>.3||parte(q,p[3])>.3||pegado(p[3],q));if(sale&&!deId.has(p[0]))fuera.add(p[0]);return !sale})
   for(const [n,c] of deId)if(c===id)d[1].push([n,pisos[n]??2,6,horario(predios[n]).map(q=>[...q]),[]])
   d[3]=d[3].filter(([x,z])=>!ocupa.some(p=>dentro(p,x,z)||cerca(x,z,p)))
   for(const [x,z,h,t] of arboles)if(celdaDe([x,z])===id)d[3].push([x,z,h,t])
   const [i,j]=id.split('_').map(Number)
   for(const [tipo,r] of suelo){const q=recortar(r,i*256-128,i*256+128,j*256-243,j*256+13);if(q.length>2)d[2].unshift(tipo==='pasto'?[1,q]:[5,q,tipo])}
   d[2].push([5,[],'mapa',nombre])
  },
  async prepararCelda(id){
   if(!celdas.includes(id))return
   const [i,j]=id.split('_').map(Number)
   await Promise.all([prepararCerca(id),...[-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{})))])
  },
  murosInstitucionales(id,rect){
   for(const o of muebles)if(celdaDe(o)===id)rect(...o)
   for(const [,a,b,u,l] of tramos(cercos,24)){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(celdaDe(m)===id)rect(...m,l,.24,atan2(u[1],u[0]))}
  },
  *dibujar(b,t,n,_d,altura,T){
   if(!celdas.includes(t.id))return
   const k={...herramientas(b,altura,T),T,n}
   for(const [id,celda] of deId)if(celda===t.id){yield* dibujos[id](k);yield}
   yield* cercar(k,cercos,t.id)
  }
 }
}
/** Curva suave por los puntos dados (Catmull-Rom), con m tramos por lado. */
export function suave(p,m){
 const o=[],Q=i=>p[max(0,min(p.length-1,i))]
 for(let i=0;i<p.length-1;i++)for(let j=0;j<m;j++){const t=j/m,[a,b,c,d]=[Q(i-1),Q(i),Q(i+1),Q(i+2)];o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t)))}
 return [...o,p.at(-1)]
}
/** Punto a la distancia s sobre una línea quebrada. */
export function sobre(l,s){
 for(let i=1;i<l.length;i++){const L=hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]);if(s<=L||i===l.length-1){const t=min(1,s/L);return [l[i-1][0]+(l[i][0]-l[i-1][0])*t,l[i-1][1]+(l[i][1]-l[i-1][1])*t]}s-=L}
}
export const largoDe=l=>l.slice(1).reduce((s,p,i)=>s+hypot(p[0]-l[i][0],p[1]-l[i][1]),0)
/** Borde de cubierta y vigas a la vista de una fachada: franjas horizontales a las alturas dadas y machones cada `paso`. */
export function porticos(k,f,H,{alturas=[],paso=0,ancho=.45,alto=.4,c='#c9c4b6',z=.05,h0=-1}={}){
 if(!k.n)return
 for(const h of alturas)f.paño(0,f.W,h,h+alto,c,z)
 if(k.n<2||!paso)return
 for(let i=0,m=max(1,round(f.W/paso));i<=m;i++){const u=min(f.W-ancho,max(0,f.W*i/m-ancho/2));f.paño(u,u+ancho,h0,H,c,z+.02)}
}
/** Marco local de un frente a→b: P(u,d) está a u metros de a y d hacia el lado de c. P.rect(u0,u1,d0,d1), P.giro. */
export function frenteDe(a,b,c){
 const L=hypot(b[0]-a[0],b[1]-a[1]),x=(b[0]-a[0])/L,z=(b[1]-a[1])/L,s=(c[0]-a[0])*-z+(c[1]-a[1])*x>0?1:-1
 const P=(u,d=0)=>[a[0]+x*u-z*d*s,a[1]+z*u+x*d*s]
 return Object.assign(P,{L,giro:atan2(z,x),rect:(u0,u1,d0,d1)=>[P(u0,d0),P(u1,d0),P(u1,d1),P(u0,d1)]})
}
/** Cubierta a cuatro aguas sobre un rectángulo cuyo lado largo es a→b. */
export function cuatroAguas(k,[a,b,c,d],y,alto,color,vuelo=.6,m='solid'){
 const L=hypot(b[0]-a[0],b[1]-a[1]),W=hypot(d[0]-a[0],d[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],w=[(d[0]-a[0])/W,(d[1]-a[1])/W],Q=(s,t)=>[a[0]+u[0]*s+w[0]*t,a[1]+u[1]*s+w[1]*t],v=vuelo,h=y+alto,e=min(W/2,L/2-.05),C=[Q(-v,-v),Q(L+v,-v),Q(L+v,W+v),Q(-v,W+v)],R=[Q(e,W/2),Q(L-e,W/2)],l=y-.15
 arriba(k,[[C[0],l],[C[1],l],[R[1],h],[R[0],h]],color,m);arriba(k,[[C[2],l],[C[3],l],[R[0],h],[R[1],h]],color,m);arriba(k,[[C[1],l],[C[2],l],[R[1],h]],color,m);arriba(k,[[C[3],l],[C[0],l],[R[0],h]],color,m)
 if(k.n===2)k.piso([...C],'#8d877d',()=>l,'solid',true)
}
/** Árboles en hilera de a hacia b. */
export const hilera=(a,b,m,alto,especie)=>Array.from({length:m},(_,i)=>{const t=m<2?.5:i/(m-1);return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,alto*(.88+.24*((i*7)%5)/4),especie]})
const tildes={á:'a',é:'e',í:'i',ó:'o',ú:'u',Á:'A',É:'E',Í:'I',Ó:'O',Ú:'U',ñ:'n',Ñ:'N'}
/** Renglón de letras dibujadas, con sus tildes: x es la altura de la «o». Devuelve logo(n); de lejos, una franja del mismo largo. */
export const texto=(t,color,x=.34,grueso=.23)=>n=>{
 const w=x*.98,g=x*grueso,o=[];let u=0
 for(const c of t){
  if(c===' '){u+=w*.6;continue}
  const base=tildes[c]??c,p=renglon(base,color,{w,x,g},2).map(q=>q[1]),X=p.flat().map(q=>q[0]);if(!X.length)continue
  const a=min(...X),b=max(...X),m=u+(b-a)/2,h=base===base.toUpperCase()?x*1.5:x*1.14
  for(const q of p)if(!(c==='í'&&q.every(v=>v[1]>x)))o.push(q.map(([s,r])=>[s-a+u,r]))
  if('ñÑ'.includes(c))o.push([[m-w*.3,h],[m+w*.3,h+g*.5],[m+w*.3,h+g*1.3],[m-w*.3,h+g*.8]]);else if(base!==c)o.push([[m-g*.5,h],[m+g*.5,h],[m+g*1.5,h+x*.34],[m+g*.5,h+x*.34]])
  u+=b-a+x*.13
 }
 const m=u/2;return n<2?[placa(color,-m,m,x*.3,x*.78)]:o.map(q=>[color,q.map(([s,r])=>[s-m,r])])
}
/** Bloque de aulas: el lado i va de p[i] a p[i+1]. Muros, placas a la vista entre pisos, machones y la misma ventana repetida. {p,h,y,pisos,muro,mat,techo,remate,viga,anchoViga,
 *  paso, ancho, bajo, alto, marco, vidrio, partes, reja, machon, lados:[índices con ventanas], desdePiso:[primer piso con ventanas], c:[punto interior]} */
export function* aulas(k,{p,h,y,pisos=2,muro,mat='solid',techo='#e6e4dc',remate=muro,viga='#cfcabb',anchoViga=.35,paso=4.4,ancho=.7,bajo=1,alto=2.5,marco='#e4e4df',vidrio='#46545a',partes=3,reja=null,machon=0,lados:cuales=null,desdePiso=0,c=medio(p),ante=.8}){
 yield* cuerpo(k,{p,h,y,muro,mat,techo,remate,ante})
 const q=horario(p),E=h/pisos
 for(let i=0;i<q.length;i++){
  const f=cara(k,q[i],q[(i+1)%q.length],[q[i][0]-(q[(i+1)%q.length][1]-q[i][1])*.01,q[i][1]+(q[(i+1)%q.length][0]-q[i][0])*.01],y),abre=!cuales||cuales.includes(q[0]===p[0]?i:(p.indexOf(q[i])+p.length-1)%p.length);if(f.W<1)continue
  if(!k.n){if(viga&&abre&&f.W>2)for(let s=1;s<pisos;s++)f.vidrio(.4,f.W-.4,(s-1)*E+bajo,(s-1)*E+alto,.03,vidrio);continue}
  porticos(k,f,h,{alturas:viga?Array.from({length:pisos},(_,s)=>(s+1)*E-anchoViga-(s===pisos-1?.05:0)):[],paso:machon,c:viga??muro,alto:anchoViga})
  if(abre&&f.W>2)for(let s=desdePiso;s<pisos;s++)ventanas(k,f,.5,f.W-.5,s*E+bajo,s*E+alto,{paso,ancho,marco,vidrio,partes,reja})
  yield
 }
}
