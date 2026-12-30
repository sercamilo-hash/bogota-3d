// Sitios de Ciudad Bolívar: la plaza de mercado Los Luceros, los colegios que se ven desde el cable con sus cubiertas de color, el Centro
// Juan Bosco Obrero, dos iglesias, el patio de buses de La Alameda, los parques Illimaní y Mirador, y las ventas con sombrilla de Lucero.
// Contornos en bolivarDatos.js (source/ciudadBolivar/sitios.mjs); piezas de muro y ventana en bolivarPiezas.js. Ni un material nuevo.
import {sitios,parques,plazas} from './bolivarDatos.js'
import {ventas} from './bolivarCalles.js'
import {palabra} from './bosaOccidenteComercio.js'
import {altura as suelo,cargarPagina} from './relieve.js'
import {desde,entre,horario} from './nacional.js'
import {lados} from './almacenesMarcas.js'
import {dibujarParques} from './parques.js'
import {alRas,armar,cuerpo,dosAguas,envolvente,explanada,cruz,mastil,puerta,CON} from './bolivarPiezas.js'
const {hypot,min,max,round,floor,ceil,cos,sin,atan2,PI,abs}=Math
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const medio=p=>[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/p.length)
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const cerca=(p,x,z,m)=>dentro(p,x,z)||p.some((a,i)=>seg(x,z,a,p[(i+1)%p.length])<m)
const cuerpos=sitios.flatMap(s=>s.cuerpos.map((c,i)=>({...c,sitio:s,i,celda:celdaDe(medio(c.p))})))
// Catastro le puso los 16 pisos de las torres de la Carrera 17A a su portería, a la sala de ventas y al sótano.
const pisosMal=new Map([[2216195681,1],[2216195682,1],[2216195683,2]])
const viejos=new Set(sitios.flatMap(s=>s.quita))
// Senderos de parque en paños de 4 m; cada uno lo dibuja la cuadra de su mitad.
const paños=parques.flatMap(q=>q.senderos.flatMap(([w,l,c])=>l.slice(1).flatMap((b,i)=>{const a=l[i],n=max(1,ceil(hypot(b[0]-a[0],b[1]-a[1])/4));return Array.from({length:n},(_,j)=>{const A=entre(a,b,j/n),B=entre(a,b,(j+1)/n);return {w,c:c??'#ae8272',a:A,b:B,celda:celdaDe(entre(A,B,.5))}})})))
const enCelda=new Map(),poner=(id,k,v)=>{const o=enCelda.get(id)??enCelda.set(id,{cuerpos:[],paños:[],ventas:[],sitios:[],parques:[],buses:[],muebles:[],plazas:[]}).get(id);o[k].push(v)}
for(const c of cuerpos)poner(c.celda,'cuerpos',c)
for(const s of sitios){poner(s.celda,'sitios',s);for(const b of s.buses??[])poner(celdaDe(b),'buses',b)}
for(const q of parques){poner(celdaDe(q.campo),'parques',q);for(const [t,k] of [['juego','juegos'],['gym','gym']])for(const m of q[k]??[])poner(celdaDe(m),'muebles',[t,...m,0])}
for(const p of plazas)poner(celdaDe(medio(p)),'plazas',p)
for(const p of paños)poner(p.celda,'paños',p)
for(const v of ventas)poner(celdaDe(v),'ventas',v)
export const celdasSitios=[...enCelda.keys()].sort()
export {parques,cuerpos,ventas,sitios}
export const sustituye=id=>viejos.has(id)
export const huellasCentro=()=>null
export function arboladoOnce(id,d){
 const o=enCelda.get(id);if(d.sitiosCB)return
 d.sitiosCB=true
 const suyos=cuerpos.filter(c=>{const m=medio(c.p),[i,j]=id.split('_').map(Number);return abs(m[0]-i*256)<220&&abs(m[1]+115-j*256)<220})
 d[1]=d[1].filter(p=>!viejos.has(p[0]))
 for(const p of d[1])if(pisosMal.has(p[0]))p[1]=pisosMal.get(p[0])
 d[3]=d[3].filter(([x,z])=>!suyos.some(c=>cerca(c.p,x,z,1.8))&&!plazas.some(p=>dentro(p,x,z))&&!parques.some(q=>q.pisos.some(([p])=>cerca(p,x,z,.8))||q.senderos.some(([w,l])=>l.slice(1).some((b,i)=>seg(x,z,l[i],b)<w/2+.6)))&&!sitios.some(s=>s.asfalto&&dentro(s.asfalto,x,z)||s.canchas?.some(([p])=>cerca(p,x,z,.6)))&&!(o?.ventas??[]).some(v=>hypot(v[0]-x,v[1]-z)<1.8))
 // El sendero del mapa que corre bajo los del parque queda sólo para el minimapa.
 for(const z of d[2])if(z[0]===6&&!z[2]&&z[1].length>1&&parques.some(q=>z[1].every(([x,y])=>cerca(q.lindero,x,y,3))))z[2]='mapa'
}
export async function prepararCelda(id){const [i,j]=id.split('_').map(Number);await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))}

// ---------- Choques ----------
export function murosInstitucionales(id,rect){
 const o=enCelda.get(id);if(!o)return
 const pared=(a,b,g=.35)=>{const l=hypot(b[0]-a[0],b[1]-a[1]);if(l>.3)rect((a[0]+b[0])/2,(a[1]+b[1])/2,l,g,atan2(b[1]-a[1],b[0]-a[0]),0,false)}
 for(const {p} of o.cuerpos)p.forEach((a,i)=>pared(a,p[(i+1)%p.length]))
 for(const q of o.parques){for(const [a,b] of tramosReja(q))pared(a,b,.14);if(q.baranda)for(let i=1;i<q.baranda.length;i++)pared(q.baranda[i-1],q.baranda[i],.14)}
 for(const [x,z,a] of o.buses)rect(x,z,11.4,2.5,a,0,false)
 for(const [x,z,a] of o.ventas)rect(x,z,1.9,1.05,a,0,false)
 for(const s of o.sitios){if(s.torre){const [[x,z],l]=s.torre;rect(x,z,l,l,0,0,false)}if(s.aljibe)s.aljibe.forEach((a,i)=>pared(a,s.aljibe[(i+1)%s.aljibe.length]))}
}
// La reja de la cancha, con un portón abierto de 3 m.
function tramosReja(q){
 const r=[];q.reja.forEach((a,i)=>{const b=q.reja[(i+1)%q.reja.length],L=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L,t=(q.porton[0]-a[0])*u+(q.porton[1]-a[1])*v,P=s=>[a[0]+u*s,a[1]+v*s];if(seg(...q.porton,a,b)<2.5&&t>2&&t<L-2)r.push([a,P(t-1.5)],[P(t+1.5),b]);else r.push([a,b])});return r
}

// ---------- Cubiertas ----------
const techo={
 // Franjas de lámina de dos colores: atravesadas o, con 'l', a lo largo de la nave.
 *rayas(k,c,y,[,a,b,w,l]){const e=envolvente(c.q),largo=l?e.fondo:e.largo,fondo=l?e.largo:e.fondo,G=l?(s,d)=>e.G(d,s):e.G,n=max(2,round(largo/w));for(let i=0;i<n;i++){const s=largo*i/n,t=largo*(i+1)/n;recortar(k,c.q,G,s,t,0,fondo,y+(i%2?.06:.16),i%2?b:a);if(i%8===7)yield}for(const e of c.L)k.paño(e,0,e.largo,y-.3,.5,b,'solid',.06)},
 // Dientes de sierra: el agua hacia un lado y el lucernario hacia el otro.
 *sierra(k,c,y,[,a,b,w]){
  const {largo,fondo,G}=envolvente(c.q),n=max(2,round(largo/w)),h=1.5;k.piso(c.q,b,()=>y)
  for(let i=0;i<n;i++){const s=largo*i/n,t=largo*(i+1)/n,m=G((s+t)/2,fondo/2);if(!dentro(c.q,...m))continue
   const p=[G(s,0),G(t,0),G(t,fondo),G(s,fondo)].map(q=>meter(q,c.q,m));plano(k,[[...p[0],y+.05],[...p[1],y+h],[...p[2],y+h],[...p[3],y+.05]],a);if(k.n){plano(k,[[...p[1],y],[...p[2],y],[...p[2],y+h],[...p[1],y+h]],'#cfe0dc');for(const [u,v] of [[p[0],p[1]],[p[2],p[3]]])plano(k,u===p[0]?[[...u,y],[...v,y],[...v,y+h]]:[[...u,y],[...v,y],[...u,y+h]],b)}
   if(i%6===5)yield}
 },
 *dosAguas(k,c,y,[,a,b,h]){const {largo,fondo,G}=envolvente(c.q);dosAguas(k,[G(0,0),G(largo,0),G(largo,fondo),G(0,fondo)],y,h,a,c.muro,{alero:.35,otra:b});yield},
 *boveda(k,c,y,[,a,b,h]){const {largo,fondo,G}=envolvente(c.q),m=k.n===2?10:k.n?6:3,P=t=>[fondo*t,h*sin(PI*t)];for(let i=0;i<m;i++){const [d,u]=P(i/m),[e,v]=P((i+1)/m);plano(k,[[...G(0,d),y+u],[...G(largo,d),y+u],[...G(largo,e),y+v],[...G(0,e),y+v]],i%2?b:a);for(const s of [0,largo])plano(k,[[...G(s,d),y],[...G(s,e),y],[...G(s,e),y+v],[...G(s,d),y+u]],'#c9cbc6')}yield},
 // Pabellones de teja a cuatro aguas, uno por cuadro del contorno.
 *pabellones(k,c,y,[,a,b,h]){
  const {largo,fondo,G}=envolvente(c.q),n=max(1,round(largo/8)),m=max(1,round(fondo/8));k.piso(c.q,'#a0705a',()=>y)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const p=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([u,v])=>G(largo*u/n,fondo*v/m)),o=medio(p);if(!dentro(c.q,...o))continue;const q=p.map(v=>meter(v,c.q,o));for(let e=0;e<4;e++)plano(k,[[...q[e],y+.04],[...q[(e+1)%4],y+.04],[...o,y+h]],e%2?a:b)}
  yield
 }
}
// Acerca una esquina al centro hasta que quede dentro del contorno.
function meter(q,p,o){for(let t=0;t<.9;t+=.08){const r=entre(q,o,t);if(dentro(p,...r))return r}return entre(q,o,.9)}
// Rectángulo de cubierta recortado contra el contorno, para techos rectos sobre plantas con quiebres.
function recortar(k,ring,G,s0,s1,d0,d1,y,color){
 let p=[G(s0,d0),G(s1,d0),G(s1,d1),G(s0,d1)];const m=medio(p)
 if(p.every(q=>cerca(ring,...q,.6)))return plano(k,p.map(q=>[...q,y]),color)
 // Se parte a lo hondo y cada pedazo entra o no.
 const n=k.n===2?14:k.n?8:4;let ini=null;for(let i=0;i<=n;i++){const d=d0+(d1-d0)*(i+.5)/n,ok=i<n&&dentro(ring,...G((s0+s1)/2,d));if(ok&&ini===null)ini=i;if(!ok&&ini!==null){const a=d0+(d1-d0)*ini/n,b=d0+(d1-d0)*i/n;plano(k,[G(s0,a),G(s1,a),G(s1,b),G(s0,b)].map(q=>[...q,y]),color);ini=null}}
}
// Cara de puntos [x,z,cota] con su revés oscuro, siempre mirando hacia arriba o hacia afuera.
function plano(k,p,color){
 const s=p.reduce((t,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return t+x*v-z*u},0),l=s>0?[...p].reverse():p,a=l.map(([x,z,h])=>k.punto([x,z],h));k.b.face('solid',a,color,a.flatMap(([x,,z])=>[x*.3,z*.3]))
 if(abs(s)<1||k.n===2){const r=[a[0],...a.slice(1).reverse()].map(([x,y,z])=>[x,y-(abs(s)<1?0:.05),z]);k.b.face('solid',r,abs(s)<1?color:'#77746b',r.flatMap(([x,,z])=>[x*.3,z*.3]))}
}

// ---------- Letreros ----------
// Letras de trazo sobre el muro; la K no está en el abecedario común y se arma aquí.
const K=(w=.66)=>({ancho:w,trazos:[[[0,0],[.2,0],[.2,1],[0,1]],[[.18,.44],[.42,.44],[w,1],[w-.24,1]],[[.2,.5],[w-.22,0],[w+.02,0],[.4,.62]]].map(t=>t.map(([x,y])=>[x-w/2,y]))})
export function letrero(k,e,s,y,h,texto,color,salida=.1){
 const partes=[];for(const p of texto.split(' ')){const t=p.split(/(K)/).filter(Boolean).map(q=>q==='K'?K():palabra(q,.2));partes.push(...t.flatMap((q,i)=>i?[.16,q]:[q]),.46)}
 partes.pop();const W=partes.reduce((a,q)=>a+(typeof q==='number'?q:q.ancho),0),f=min(h,(e.largo-1.2)/W);if(f<.25)return
 // Quien mira el muro lee de izquierda a derecha al revés de como corre la cara.
 let u=s+W*f/2;for(const q of partes){if(typeof q==='number'){u-=q*f;continue}const m=u-q.ancho*f/2;for(const t of q.trazos)k.b.face('solid',t.map(([a,b])=>k.punto(desde(e,m-a*f,salida),y+b*f)),color,[0,0,1,0,1,1,0,1]);u-=q.ancho*f}
}

// ---------- Piezas de calle y parque ----------
function bus(k,[x,z,a],i){
 const verde=i%9===4,c=verde?'#4f9a3f':'#24489c',y=k.altura(x,z),b=(l,w,h,t,co,s=0)=>k.b.box('solid',co,x+cos(a)*s,t,z+sin(a)*s,l,h,w,a)
 if(k.n<2)return b(11,2.5,2.9,1.75,c)
 b(11,2.5,1.15,.98,c);b(10.9,2.46,1,2.05,'#23292d');b(11,2.5,.6,2.85,c);b(3,1.6,.2,3.25,'#d9d6cf',-1.5);for(const s of [-3.4,3.2])b(1.05,2.54,.5,.35,'#1b1c1d',s)
}
// Venta de Lucero: mesa con mercancía bajo sombrilla o plástico, contra el bordillo.
const TELAS=['#c2352f','#2f6fb0','#d8a23f','#3f8a5c','#b8457f'],MONTONES=[['#a8323a','#2f4f8f','#e2dccd','#3f7a5c'],['#d2452f','#e09a35','#7fae3f','#e8d24f'],['#24262a','#c2607f','#8fb0c9','#e2dccd']]
function venta(k,[x,z,a,g],i){
 const u=cos(a),v=sin(a),P=(s,y,d)=>[x+u*s-v*g*d,y,z+v*s+u*g*d],t=i*7%5,m=MONTONES[i%3]
 k.b.box('solid',i%2?'#7a5a3f':'#8f9496',x,.72,z,1.9,.08,1.05,a);if(k.n<2){k.b.box('solid',TELAS[t],x,2.2,z,1.9,.25,1.6,a);return}
 for(const s of [-.85,.85])for(const d of [-.42,.42])k.b.rod('solid','#5f6366',P(s,0,d),P(s,.7,d),.025,.025,4)
 for(let j=0;j<4;j++){const q=P(-.68+j*.45,0,j%2?.12:-.14);k.b.box('solid',m[(j+i)%4],q[0],.86+(j%2)*.03,q[2],.38,.2+(j%2)*.08,.6,a)}
 if(i%4===3){// Techo de plástico tendido sobre cuatro varas.
  for(const s of [-.95,.95])for(const d of [-.6,.6])k.b.rod('solid','#8a7458',P(s,0,d),P(s,2.05+(d<0?.3:0),d),.03,.03,4);const f=[P(-1.1,2.36,-.75),P(1.1,2.36,-.75),P(1.1,2.02,.75),P(-1.1,2.02,.75)];k.b.face('solid',f,'#b9c4c9',[0,0,1,0,1,1,0,1]);k.b.face('solid',[...f].reverse(),'#97a2a7',[0,0,1,0,1,1,0,1])
 }else{
  k.b.rod('solid','#d9d6cf',P(0,0,-.3),P(0,2.35,-.3),.025,.025,5);const c=P(0,2.42,-.3)
  for(let j=0;j<8;j++){const A=j*PI/4,B=A+PI/4,p=[[c[0]+cos(A)*1.15,2.02,c[2]+sin(A)*1.15],c,[c[0]+cos(B)*1.15,2.02,c[2]+sin(B)*1.15]];k.b.face('solid',p,j%2&&i%3?'#ece6d8':TELAS[t],[0,0,.5,1,1,0]);k.b.face('solid',[...p].reverse(),TELAS[t],[0,0,.5,1,1,0])}
 }
}
function reja(k,a,b,h,color='#4f6f5c'){
 const L=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,round(L/3));for(let i=0;i<=n;i++){const p=entre(a,b,i/n);k.b.rod('solid',color,[p[0],0,p[1]],[p[0],h,p[1]],.04,.04,4);if(i)for(const y of h>2?[.08,h*.5,h]:[.5,h]){const q=entre(a,b,(i-1)/n);k.b.rod('solid',color,[q[0],y,q[1]],[p[0],y,p[1]],.025,.025,4)}}
}
// Valla informativa del parque, con su franja verde y el plano a colores.
function cartel(k,[x,z,a]){const b=(l,h,t,w,co,o=0)=>k.b.box('solid',co,x-sin(a)*o,t,z+cos(a)*o,l,h,w,a);b(1.3,2.6,1.6,.1,'#e4e2da');b(1.3,.7,.65,.12,'#2f6b45');b(1.05,1.3,2,.13,'#a9c08f');b(.35,.9,2,.14,'#4f7a94');for(const s of [-.62,.62])k.b.rod('solid','#3f4548',[x+cos(a)*s,0,z+sin(a)*s],[x+cos(a)*s,3,z+sin(a)*s],.05,.05,5)}
function cancha(k,p,color,centro='#e6e3d8'){
 const q=horario(p),{largo,fondo,G}=envolvente(q),t=.12,r=(s0,d0,s1,d1,c=centro)=>k.s.ground([G(s0,d0),G(s1,d0),G(s1,d1),G(s0,d1)],.262,c,'solid',true)
 k.s.ground(q,.24,color,'paving',true);if(k.n<2)return
 const m=1;r(m,m,largo-m,m+t);r(m,fondo-m-t,largo-m,fondo-m);r(m,m,m+t,fondo-m);r(largo-m-t,m,largo-m,fondo-m);r(largo/2-t/2,m,largo/2+t/2,fondo-m)
 // Arco con tablero en las dos puntas.
 for(const s of [m,largo-m]){const A=G(s,fondo/2-1.5),B=G(s,fondo/2+1.5),C=G(s,fondo/2);for(const e of [A,B])k.b.rod('solid','#d9d6cf',[e[0],0,e[1]],[e[0],2.2,e[1]],.05,.05,5);k.b.rod('solid','#d9d6cf',[A[0],2.2,A[1]],[B[0],2.2,B[1]],.05,.05,5);const g=G(1,0),f=G(0,0),w=atan2(g[1]-f[1],g[0]-f[0]);k.b.box('solid','#e4e2da',C[0],3.1,C[1],.08,1,1.7,w);k.b.rod('solid','#8f9496',[C[0],2.2,C[1]],[C[0],3.4,C[1]],.05,.05,5)}
}

// Piso grande en pedazos, para no trabajar de más en un turno.
function* campo(k,p,h,c,m){
 if(k.n<2)return void explanada(k,p,h,c,m)
 const cola=k.T.ShapeUtils.triangulateShape(p.map(q=>new k.T.Vector2(...q)),[]).map(f=>f.map(i=>p[i]));let i=0
 while(cola.length){
  const t=cola.pop(),l=t.map((q,j)=>hypot(q[0]-t[(j+1)%3][0],q[1]-t[(j+1)%3][1])),j=l.indexOf(max(...l))
  if(l[j]>30){const A=t[j],B=t[(j+1)%3],C=t[(j+2)%3],M=entre(A,B,.5);cola.push([A,M,C],[M,B,C]);continue}
  k.s.ground(horario(t),h,c,m,true);if(++i%6===0)yield
 }
}

// ---------- Dibujo ----------
export function* dibujar(b,t,n,d,altura,T,mats){
 const o=enCelda.get(t.id);if(!o)return
 const k=armar(b,altura,T,n,mats),[ci,cj]=t.id.split('_').map(Number)
 if(n===2&&cj>46&&altura(ci*256,cj*256-115)>55)alRas(k) // la misma cuenta de ladera de ciudad.js
 for(const c of o.cuerpos){
  const {cubierta,sitio,letrero:rotulo,cruz:conCruz,calle,...op}=c,h=yield* cuerpo(k,c.p,op),y=h.y+h.H
  if(cubierta){yield* techo[cubierta[0]](k,{...h,muro:c.muro},y,cubierta);yield}
  if(!n)continue
  const caras=[...h.L].sort((a,q)=>q.largo-a.largo),e=caras.slice(0,4).reduce((a,q)=>hacia(q,calle)<hacia(a,calle)?q:a)
  if(conCruz){const f=[...h.L].filter(q=>q.largo>5).sort((a,q)=>a.largo-q.largo)[0];puerta(k,f,f.largo/2,2.6,3,'#5a4636');cruz(k,desde(f,f.largo/2,-.3),y+(cubierta?.[3]??1)-.2,2)}
  else puerta(k,e,e.largo*.38,sitio.id==='mercado'?4.2:2.4,sitio.id==='mercado'?3.1:2.5)
  if(rotulo&&n===2)letrero(k,e,e.largo/2,h.y+rotulo[2],.95,rotulo[0],rotulo[1])
  yield
 }
 for(const s of o.sitios){
  if(s.asfalto)yield* campo(k,horario(s.asfalto),.13,0xb3b1aa,'road')
  if(n)for(const [p,...c] of s.canchas??[]){cancha(k,p,...c);yield}
  for(const [p,c] of s.bovedas??[]){const q=horario(p),y=max(...q.map(v=>altura(...v)))+8;yield* techo.boveda(k,{q},y,[0,c,c,2.2]);if(n)k.prisma(q,y-.6,.6,'#c9cbc6')}
  if(s.aljibe){const q=horario(s.aljibe),y=max(...q.map(v=>altura(...v)));k.prisma(q,min(...q.map(v=>altura(...v)))-.3,y-min(...q.map(v=>altura(...v)))+1.3,'#8f8d86','#1d2329')}
  if(s.torre){const [[x,z],l,h]=s.torre,q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,c])=>[x+a*l/2,z+c*l/2]),y=min(...q.map(v=>altura(...v)));k.prisma(horario(q),y-.3,h,'#a8573f','#5a3a2f');if(n){for(const a of [0,PI/2])k.b.box('solid','#2f3538',x,y+h-2.2-altura(x,z),z,l+.08,1.7,1.3,a);cruz(k,[x,z],y+h-.3,2.2,'#e4e2da')}}
  yield
 }
 for(const p of o.plazas)yield* campo(k,horario(p),.212,'#a88474','pavers')
 for(const [i,q] of o.buses.entries()){bus(k,q,i);if(i%8===7)yield}
 yield
 for(const p of o.paños){const L=hypot(p.b[0]-p.a[0],p.b[1]-p.a[1])||1,u=-(p.b[1]-p.a[1])/L*p.w/2,v=(p.b[0]-p.a[0])/L*p.w/2,x=(p.b[0]-p.a[0])/L*.25,z=(p.b[1]-p.a[1])/L*.25;if(!n&&p.w<4)continue;k.s.ground([[p.a[0]-x+u,p.a[1]-z+v],[p.b[0]+x+u,p.b[1]+z+v],[p.b[0]+x-u,p.b[1]+z-v],[p.a[0]-x-u,p.a[1]-z-v]],.2,p.c,'pavers',true)}
 yield
 for(const q of o.parques){
  for(const [i,[p,c,m]] of q.pisos.entries()){yield* campo(k,horario(p),(i?.225:.212)+i*.004,c,m==='losa'?'cement':m?'solid':'pavers');yield}
  for(const p of q.prados??[])yield* campo(k,horario(p),.23,0x7c9468,'grass')
  if(!n)continue
  for(const p of q.luces)mastil(k,p,q.campo,11)
  if(n===2)for(const [a,c] of tramosReja(q)){reja(k,a,c,4.2);yield}
  if(q.baranda)for(let i=1;i<q.baranda.length;i++)reja(k,q.baranda[i-1],q.baranda[i],1.1,'#8f9496')
  if(n===2)for(const c of q.carteles)cartel(k,c)
  yield
 }
 if(n===2)yield* dibujarParques(b,'',n,altura,o.muebles)
 if(n)for(const [i,v] of o.ventas.entries()){venta(k,v,i);if(i%5===4)yield}
}
// La cara que mira a la calle más cercana, con ventaja para las largas.
const hacia=(e,q)=>{const [x,z]=desde(e,e.largo/2);return hypot(x-q[0],z-q[1])-e.largo*.25}
