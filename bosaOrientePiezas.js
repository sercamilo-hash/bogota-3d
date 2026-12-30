// Piezas del oriente de Bosa: cubiertas de fábrica sobre cualquier planta, cilindros, rejas, muros, buses y arrumes.
import {borde,desde,entre,horario} from './nacional.js'
import {dentro,lados} from './almacenesMarcas.js'
const {hypot,cos,sin,PI,min,max,ceil,floor,round,abs,atan2}=Math
export const LAD='ladrilloFoto',azar=(a,b=0)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
export const medio=r=>r.reduce(([u,v],[x,z])=>[u+x/r.length,v+z/r.length],[0,0])
export const mayor=l=>l.reduce((a,b)=>!a||b.largo>a.largo?b:a,null)
// Suelo de un edificio: nivel de piso a la altura media y pie enterrado, porque el terreno del juego tiene lomas.
export function base(k,q){const h=q.map(p=>k.altura(...p)).sort((a,b)=>a-b);return {y:h[h.length>>1]+.18,pie:h[0]-.5}}
// Medio plano n·p >= c de un polígono.
function medioPlano(p,n,c){
 const o=[]
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],f=a[0]*n[0]+a[1]*n[1]-c,g=b[0]*n[0]+b[1]*n[1]-c;if(f>=0)o.push(a);if(f>=0!==g>=0)o.push(entre(a,b,f/(f-g)))}
 return o
}
/** Nave de muros rectos y cubierta en tajadas de w metros, con el caballete en el rumbo del borde `eje` (por defecto, el lado más largo).
 *  tipo: 'dos' (dos aguas por tajada) o 'diente'. alza: subida del caballete. claros: tejas traslúcidas. Devuelve sus caras. */
export function* techada(k,p,{h,w=14,alza=1.6,tipo='dos',muro='#a9583f',m=LAD,techo=['#85847e','#76756f'],claros='#c9cdc8',zoc,eje,y,remate}){
 const q=horario(p),L=lados(q),E=eje??mayor(L),v=[-E.uz,E.ux],b=base(k,q),Y=y??b.y,V=q.map(a=>a[0]*v[0]+a[1]*v[1]),v0=min(...V),v1=max(...V),N=max(1,round((v1-v0)/w)),W=(v1-v0)/N,n=k.n
 const paso=tipo==='dos'?W/2:W
 // Altura de la cubierta en la tajada i, medida en v.
 const alto=(i,s)=>{const t=(s-v0-i*paso)/paso;return tipo==='dos'&&i%2?alza*(1-t):alza*t}
 for(const e of L){
  const a=e.a[0]*v[0]+e.a[1]*v[1]-v0,d=(e.q[0]*v[0]+e.q[1]*v[1]-v0-a)/e.largo,T=[0,e.largo]
  if(n&&abs(d)>.05)for(let i=0;i<=(v1-v0)/paso;i++){const t=(i*paso-a)/d;if(t>.05&&t<e.largo-.05)T.push(t)}
  T.sort((a,b)=>a-b)
  for(let i=1;i<T.length;i++){
   const [s,t]=[T[i-1],T[i]],c=a+d*(s+t)/2,j=max(0,min(round((v1-v0)/paso)-1,floor(c/paso))),A=desde(e,s),B=desde(e,t),hh=(u)=>n?h+max(0,alto(j,v0+a+d*u)):h+alza*.5
   k.b.face(m,[k.punto(B,b.pie),k.punto(A,b.pie),k.punto(A,Y+hh(s)),k.punto(B,Y+hh(t))],muro,[0,0,(t-s)*.5,0,(t-s)*.5,(Y+hh(s)-b.pie)*.5,0,(Y+hh(t)-b.pie)*.5])
  }
  if(n&&zoc)k.paño(e,0,e.largo,b.pie,Y+zoc[0]-b.pie,zoc[1],'solid',.04)
  if(n&&remate)k.paño(e,0,e.largo,Y+h-.5,.5,remate,'solid',.08)
 }
 yield
 if(!n){k.piso(q,techo[0],()=>Y+h+alza*.5);return {q,L,Y,pie:b.pie}}
 for(let i=0,M=round((v1-v0)/paso);i<M;i++){
  const a=v0+i*paso,c=a+paso,t=medioPlano(medioPlano(q,v,a),[-v[0],-v[1]],-c);if(t.length<3)continue
  const g=z=>alto(i,z[0]*v[0]+z[1]*v[1]);k.piso(t,techo[i%techo.length],z=>Y+h+g(z))
  if(tipo==='diente'){ // cara de vidrio de cada diente
   for(const e of cortes(q,v,c)){const s=borde(...(((e[1][0]-e[0][0])*-v[1]+(e[1][1]-e[0][1])*v[0])>0?e:[e[1],e[0]]));for(const f of [s,borde(s.q,s.a)])k.paño(f,0,f.largo,Y+h,alza,f===s?'#8fa0a4':'#b9bcb8')}
  }
  if(n===2&&claros){
   const u=[E.ux,E.uz],U=t.map(z=>z[0]*u[0]+z[1]*u[1]),s=a+paso*.5,l=min(2.4,paso*.45)
   for(let r=min(...U)+4+(i%3)*2;r<max(...U)-3;r+=8.5){
    const Q=[[-.55,-l/2],[.55,-l/2],[.55,l/2],[-.55,l/2]].map(([x,z])=>[(r+x)*u[0]+(s+z)*v[0],(r+x)*u[1]+(s+z)*v[1]]);if(Q.every(z=>dentro(q,...z)))k.piso(Q,claros,z=>Y+h+g(z)+.06)
   }
  }
  if(i%3===2)yield
 }
 yield
 return {q,L,Y,pie:b.pie}
}
function cortes(q,v,c){
 const t=[];for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],f=a[0]*v[0]+a[1]*v[1]-c,g=b[0]*v[0]+b[1]*v[1]-c;if(f>=0!==g>=0)t.push(entre(a,b,f/(f-g)))}
 t.sort((a,b)=>(a[0]-b[0])*-v[1]+(a[1]-b[1])*v[0]);const o=[];for(let i=1;i<t.length;i+=2)o.push([t[i-1],t[i]]);return o
}
// Ventanas en fajas por piso, con parales de cerca.
export function* fajas(k,e,{Y,pisos=1,piso=3.2,ante=1,alto=1.4,vidrio='#4d5c63',marco='#d9d8d0',paso=2.2,a=.8}){
 if(!k.n||e.largo<3)return
 for(let i=0;i<pisos;i++){
  const y=Y+i*piso+ante;k.paño(e,a,e.largo-a,y,alto,vidrio,'glass',.05)
  if(k.n===2){for(let s=a;s<=e.largo-a;s+=paso)k.paño(e,s-.05,s+.05,y,alto,marco,'solid',.08);k.paño(e,a-.1,e.largo-a+.1,y-.14,.14,marco,'solid',.12)}
 }
 yield
}
export const circulo=([x,z],r,N=16,g=0)=>Array.from({length:N},(_,i)=>[x+r*cos(g+i*2*PI/N),z+r*sin(g+i*2*PI/N)])
/** Tanque o silo. domo: subida de la tapa. */
export function cilindro(k,p,r,y,h,c,techo=c,{domo=0,N=k.n===2?20:k.n?12:8,m='solid'}={}){
 const q=horario(circulo(p,r,N))
 for(let i=0;i<N;i++){const e=borde(q[i],q[(i+1)%N]);k.paño(e,0,e.largo,y,h,c,m)}
 if(!domo){k.piso(q,techo,()=>y+h);return}
 // Casquete en dos anillos, para que no quede en punta.
 const f=[[1,0],[.62,.62],[0,1]]
 for(let j=0;j<2;j++)for(let i=0;i<N;i++){
  const P=([s,t],o)=>k.punto(entre(p,q[(i+o)%N],s),y+h+domo*t),t=j?[P(f[1],1),P(f[1],0),P(f[2],0)]:[P(f[0],1),P(f[0],0),P(f[1],0),P(f[1],1)]
  k.b.face('solid',t,techo)
 }
}
// Montón de arena o gravilla.
export function monton(k,p,r,h,c){
 const N=k.n===2?14:8,y=k.altura(...p),q=horario(circulo(p,r,N,azar(p[0]))).map((a,i)=>entre(p,a,.86+.22*azar(i,p[1])))
 for(let i=0;i<N;i++)k.b.face('old',[k.punto(q[(i+1)%N],k.altura(...q[(i+1)%N])-.2),k.punto(q[i],k.altura(...q[i])-.2),k.punto(p,y+h)],c,[i,0,i+1,0,i+.5,h*.6])
}
// ---------- Rejas y muros por tramos cortos ----------
export function tramos(l,d=8){
 const o=[];for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],n=max(1,ceil(hypot(b[0]-a[0],b[1]-a[1])/d));for(let j=0;j<n;j++)o.push([entre(a,b,j/n),entre(a,b,(j+1)/n)])}
 return o
}
export function muro(k,[a,b],{h=2.4,c='#c9c3b2',g=.22,tapa='#a39d8e',m='solid',banda}={}){
 const ya=k.altura(...a),yb=k.altura(...b),e=borde(a,b)
 for(const [E,s,t] of [[e,ya,yb],[borde(b,a),yb,ya]]){
  const A=desde(E,0,g/2),B=desde(E,E.largo,g/2),L=E.largo*.5
  k.b.face(m,[k.punto(B,t-.4),k.punto(A,s-.4),k.punto(A,s+h),k.punto(B,t+h)],c,[0,0,L,0,L,h*.5,0,h*.5])
  if(banda&&k.n)k.b.face('solid',[k.punto(desde(E,E.largo,g/2+.02),t-.4),k.punto(desde(E,0,g/2+.02),s-.4),k.punto(desde(E,0,g/2+.02),s+banda[0]),k.punto(desde(E,E.largo,g/2+.02),t+banda[0])],banda[1])
 }
 const P=(u,v)=>k.punto(desde(e,u,v),(u?yb:ya)+h);k.b.face('solid',[P(0,g/2),P(e.largo,g/2),P(e.largo,-g/2),P(0,-g/2)].reverse(),tapa)
}
export function malla(k,[a,b],{h=2.4,c='#3f5a48',cada=3,rieles=[.12,.55,.98],r=.035,fin=false}={}){
 if(!k.n)return
 const ya=k.altura(...a),yb=k.altura(...b),l=hypot(b[0]-a[0],b[1]-a[1]),n=k.n===2?max(1,round(l/cada)):1
 for(let i=0;i<n+(fin?1:0);i++){const p=entre(a,b,i/n),y=ya+(yb-ya)*i/n;k.b.rod('solid',c,k.punto(p,y-.2),k.punto(p,y+h),r*1.3,r*1.3,4)}
 for(const f of k.n===2?rieles:[.98])k.b.rod('solid',c,k.punto(a,ya+h*f),k.punto(b,yb+h*f),r,r,3)
}
// Bus padrón eléctrico del SITP: verde, techo blanco con baterías.
export function bus(k,[x,z,a],c='#43953c'){
 const {b,n}=k,f=u=>[x+cos(a)*u,z+sin(a)*u];b.box('solid',c,x,1.72,z,12,2.55,2.5,a)
 b.box('glass','#2f3a3f',x,2.05,z,11.7,.95,2.56,a)
 if(n<2)return
 b.box('solid','#e3e6e2',f(-1.5)[0],3.18,f(-1.5)[1],6.4,.38,2.1,a)
 for(const u of [-3.6,3.4]){const [X,Z]=f(u);b.box('solid','#17191a',X,.5,Z,.98,.98,2.54,a)}
 const [X,Z]=f(6.01);b.box('glass','#232b2f',X,1.95,Z,.06,1.5,2.3,a)
}
// Tractomula o furgón quieto en un patio.
export function furgon(k,[x,z,a,c='#e4e4df'],largo=12.4){
 const {b,n}=k,f=u=>[x+cos(a)*u,z+sin(a)*u];b.box('solid',c,x,2.62,z,largo,2.7,2.5,a)
 if(n<2)return
 b.box('solid','#2b2d2e',x,1.08,z,largo-.4,.3,1.1,a)
 for(const u of [-largo/2+1.2,-largo/2+2.5,largo/2-1.6]){const [X,Z]=f(u);b.box('solid','#17191a',X,.5,Z,1,1,2.4,a)}
}
// Mezcladora: cabina, chasís y trompo inclinado.
export function mezcladora(k,[x,z,a]){
 const {b,n}=k,f=u=>[x+cos(a)*u,z+sin(a)*u],[X,Z]=f(3.1);b.box('solid','#eceeec',X,1.7,Z,2,2.3,2.4,a)
 const p=f(-3),q=f(1.8);b.rod('solid','#d9dcda',[p[0],2.75,p[1]],[q[0],2.15,q[1]],.8,1.25,n===2?9:6)
 if(n<2)return
 b.box('solid','#2f5fa8',x,.98,z,8.4,.3,1.2,a);for(const u of [-2.6,-1.4,3]){const [i,j]=f(u);b.box('solid','#17191a',i,.5,j,1,1,2.4,a)}
 const [i,j]=f(4.12);b.box('glass','#26323a',i,2.2,j,.05,.9,2.1,a)
}
// Arrume de tubos: bultos de seis metros a lo largo del eje, de alturas distintas. El contorno va acanalado, un gajo por tubo, y las
// bocas son hexágonos oscuros: se lee tubo por tubo con menos de setenta triángulos por bulto.
export function* arrume(k,[a,b,ancho,colores]){
 const e=borde(a,b),n=k.n===2?max(1,round(e.largo/6.2)):1,w=e.largo/n,filas=max(1,round(ancho/4.6)),W=ancho/filas
 for(let i=0;i<n;i++)for(let f=0;f<filas;f++){
  const u0=i*w+.25+azar(i,f)*.3,u1=(i+1)*w-.25-azar(f,i+3)*.3,v0=-ancho/2+f*W+.06,A=W-.12,p=desde(e,(u0+u1)/2,v0+A/2),h=k.n===2?1.1+azar(i+f*7,a[0])*1.9:2.1,y=k.altura(...p)+.12,c=colores[floor(azar(i+f*5,a[1])*colores.length)]
  if(k.n<2){k.b.box('solid',c,p[0],h/2+.12,p[1],u1-u0,h,A,atan2(e.uz,e.ux));continue}
  const T=min(5,max(3,round(A/.8))),L=h>1.9?2:1,r=.2,C=[]
  for(let j=0;j<L;j++)C.push([0,h*j/L],[-r,h*(j+.5)/L]);C.push([0,h]);for(let j=0;j<T;j++)C.push([A*(j+.5)/T,h+r],[A*(j+1)/T,h]);for(let j=L-1;j>=0;j--)C.push([A+r,h*(j+.5)/L],[A,h*j/L])
  const P=(u,[v,t])=>k.punto(desde(e,u,v0+v),y+t),cara=(q,s)=>k.b.face('solid',q,s)
  for(let j=1;j<C.length;j++)cara([P(u1,C[j-1]),P(u0,C[j-1]),P(u0,C[j]),P(u1,C[j])],c)
  for(const s of [0,1]){
   const u=s?u1:u0,q=[[0,0],[A,0],[A,h],[0,h]].map(z=>P(u,z));cara(s?q:q.reverse(),c)
   // Boca de cada tubo: un hexágono oscuro sobre la cara del color del tubo. Sólo en las puntas de la fila: entre bultos no se ve.
   if(s?i<n-1:i)continue
   const m=min(T,4);for(let x=0;x<m;x++)for(let t=0;t<L;t++){const X=A*(x+.5)/m,Y=h*(t+.5)/L,R=min(A/m,h/L)*.41,o=s?u+.02:u-.02,z=g=>P(o,[X+R*cos(g),Y+R*sin(g)]);for(const q of [[0,PI/3,2*PI/3,PI],[PI,4*PI/3,5*PI/3,2*PI]]){const H=q.map(z);cara(s?H:H.reverse(),'#3a3f41')}}
  }
  if((i+f)%3===2)yield
 }
 yield
}
