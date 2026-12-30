// San Cristóbal: velódromo Primero de Mayo, parques San Cristóbal y Gaitán Cortés, Centro de Felicidad, Villa Javier, colegios Restrepo,
// Manuelita Sáenz y de La Victoria, Alcaldía Local, Estación de Policía, Bomberos de Bellavista y cuatro iglesias.
// Volúmenes, canchas y pisos los arma colegiosNorte.js con sanCristobalDatos.js; aquí van las piezas propias.
import {crear,dibujarConjunto,dentro,cercaDe} from './colegiosNorte.js'
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {celdaDe,frase,mover,palabra,ponerEnMuro,frente} from './almacenesMarcas.js'
import {juegos} from './colina.js'
import {veinte} from './cableSanCristobal.js'
import {ventas} from './sanCristobalCalles.js'
import {sitios as crudos,velo,infantiles,bancas,torres,separadores,copasMayo,buses} from './sanCristobalDatos.js'
const {hypot,atan2,ceil,round,max,min,cos,sin,PI,floor,abs}=Math,LAD='ladrilloFoto'
export const sitios=crudos.map(c=>({ligero:true,anillos:[],vias:[],techos:[],buses:[],arboles:[],extras:[],...c}))
const S=Object.assign(crear(sitios,2999760001,'sanCristobal'),{propias:{}})
export const {edificios,sustituye,parqueaderos,pradoBase}=S
const largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),medio=([a,b])=>entre(a,b,.5)
const partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const porCelda=(lista,donde)=>{const m=new Map();for(const q of lista){const id=celdaDe(donde(q));if(!m.has(id))m.set(id,[]);m.get(id).push(q)}return m}
const tramosSendero=porCelda(sitios.flatMap(s=>s.senderos).flatMap(([w,c,l])=>partir(l,7.5).map((p,i)=>({w,c,p,i}))),q=>medio(q.p))
const suyos={infantiles:porCelda(infantiles,q=>q),bancas:porCelda(bancas,q=>q)}
// Reflectores en las cuatro esquinas de cada cancha grande.
const reflectores=porCelda(sitios.flatMap(s=>s.canchas).filter(c=>c[0]==='juego').flatMap(([,q])=>{const m=centro(q);return q.map(p=>{const d=largo(p,m);return [p[0]+(p[0]-m[0])/d*2.4,p[1]+(p[1]-m[1])/d*2.4,m]})}),q=>[q[0],q[1]])
// ---------- Velódromo: pista peraltada ----------
// s y t: metros a lo largo del eje de la pista y a lo ancho, desde su centro.
const [A,B]=velo.ejes,C0=entre(A,B,.5),MEDIO=largo(A,B)/2,UX=[(B[0]-A[0])/MEDIO/2,(B[1]-A[1])/MEDIO/2],R=velo.r,R0=R-velo.ancho
const aST=(x,z)=>[(x-C0[0])*UX[0]+(z-C0[1])*UX[1],(z-C0[1])*UX[0]-(x-C0[0])*UX[1]],aXZ=(s,t)=>[C0[0]+UX[0]*s-UX[1]*t,C0[1]+UX[1]*s+UX[0]*t]
// Altura del borde de afuera: en las rectas es un bordillo que se sube a pie; en las curvas, dos metros y medio.
const suave=t=>t*t*(3-2*t),peralte=s=>.34+2.2*suave(max(0,min(1,(abs(s)-MEDIO+16)/34)))
const radio=(s,t)=>hypot(max(0,abs(s)-MEDIO),t)
export function alzaPista(x,z){const [s,t]=aST(x,z),r=radio(s,t);return r<R0||r>R?0:peralte(s)*((r-R0)/(R-R0))**1.25}
// A pie se sube por el peralte. La caja y la llamada están en control.js y pisos.js.
export function pisoMuelle(x,z){if(x<1588||x>1762||z<12030||z>12148)return null;const h=alzaPista(x,z);return h>.01?.19+h:null}
// Vuelta completa en puntos [s,t] a radio r, siempre con el mismo número de pasos.
const RECTAS=8,CURVAS=22
const vuelta=(r,M=MEDIO)=>{const l=[];for(const g of [1,-1]){for(let i=0;i<RECTAS;i++)l.push([g*(-M+2*M*i/RECTAS),-g*r]);for(let i=0;i<CURVAS;i++){const a=-PI/2+PI*i/CURVAS;l.push([g*(M+r*cos(a)),g*r*sin(a)])}}return l}
const cercos=porCelda(vuelta(R+.12).map((p,i,l)=>[p,l[(i+1)%l.length]]).filter(([a,b])=>peralte((a[0]+b[0])/2)>.5).map(l=>l.map(p=>aXZ(...p))),medio)
const enPista=(x,z)=>{const [s,t]=aST(x,z);return radio(s,t)<R+1.2}
function* pista(k,s){
 const {n,b}=k,franjas=n===2?[[0,.9,'#4f86b8'],[.9,1.2,'#e9e5da'],[1.2,2.5,'#d8c9a4'],[2.5,2.62,'#a83a32'],[2.62,5.1,'#d3c39c'],[5.1,5.22,'#3b5f9a'],[5.22,velo.ancho,'#d8c9a4']]:[[0,.9,'#4f86b8'],[.9,velo.ancho,'#d5c6a0']]
 const alto=(p,r)=>.236+peralte(p[0])*((r-R0)/(R-R0))**1.25
 for(const [a,e,c] of franjas){
  const p=vuelta(R0+a),q=vuelta(R0+e),paso=n?1:2
  for(let i=0;i<p.length;i+=paso){
   const j=(i+paso)%p.length,cara=[[p[i],a],[p[j],a],[q[j],e],[q[i],e]].map(([o,d])=>{const w=aXZ(...o);return [w[0],alto(o,R0+d)+s.cota(w),w[1]]})
   b.face('solid',cara,c);if(i%16===14)yield
  }
  yield
 }
 // Muro de afuera, con su baranda en las curvas.
 const o=vuelta(R),g=vuelta(R+.24)
 for(let i=0;i<o.length;i++){
  const j=(i+1)%o.length,h0=alto(o[i],R),h1=alto(o[j],R),[a,e,c,d]=[o[i],o[j],g[j],g[i]].map(q=>aXZ(...q)),P=(q,h)=>[q[0],h,q[1]]
  b.face('solid',[P(d,-.2),P(d,h0+.12),P(c,h1+.12),P(c,-.2)],'#b9b2a2');b.face('solid',[P(a,h0+.12),P(e,h1+.12),P(c,h1+.12),P(d,h0+.12)],'#cbc5b6')
  if(n===2&&h0>.9&&h1>.9){b.rod('solid','#d9dad6',P(d,h0+.1),P(d,h0+1.1),.035,.035,4);b.rod('solid','#d9dad6',P(d,h0+1.08),P(c,h1+1.08),.035,.035,4)}
  if(i%12===11)yield
 }
 // Pista de atletismo, plazoleta redonda y sus pasos.
 const [Q,W]=velo.pista,q0=aST(...Q),q1=aST(...W),m=[(q0[0]+q1[0])/2,(q0[1]+q1[1])/2],M=largo(Q,W)/2,lazo=r=>vuelta(r,M).map(([u,v])=>aXZ(u+m[0],v+m[1])),ext=lazo(velo.rp),int=lazo(velo.rp-6.4)
 for(let i=0;i<ext.length;i++){const j=(i+1)%ext.length;s.ground([int[i],int[j],ext[j],ext[i]],.222,'#9c3f33','solid',n===2);if(i%10===9)yield}
 if(n===2)for(const r of [.1,1.3,2.5,3.7,4.9,6.2]){const l=lazo(velo.rp-r);for(let i=0;i<l.length;i++){s.strip(l[i],l[(i+1)%l.length],.07,.24,'#e6ddd2','solid',true);if(i%14===13)yield}}
 if(n){
  const [x,z]=velo.plaza,aro=r=>Array.from({length:16},(_,i)=>[x+r*cos(i*PI/8),z+r*sin(i*PI/8)])
  for(const l of velo.pasos)for(let i=1;i<l.length;i++)s.strip(l[i-1],l[i],2.6,.21,'#b8b3a6','cement',true)
  s.ground(aro(15.4),.214,'#8f9691','cement',true);yield
  const q=aro(13.6),p=aro(9.4);for(let i=0;i<16;i+=1)s.ground([p[i],p[(i+1)%16],q[(i+1)%16],q[i]],.226,i%2?'#a9a99f':'#d3cfc3','cement',true)
  s.ground(aro(7),.232,'#c9c3b4','cement',true);yield
 }
}
// Gradería de concreto de cinco escalones, de espaldas a la calle.
const GRADA={hondo:4.6,alto:2.6}
const gradas=velo.gradas.map(l=>{const e=borde(...l),m=desde(e,e.largo/2,1);return largo(m,C0)<largo(desde(e,e.largo/2,-1),C0)?e:borde(l[1],l[0])})
function* graderia(k,e){
 const N=k.n===2?5:1
 for(let j=0,M=ceil(e.largo/12);j<M;j++){const a=e.largo*j/M,q=e.largo*(j+1)/M,y=k.altura(...desde(e,(a+q)/2,-GRADA.hondo/2))+.1
  for(let i=0;i<N;i++){const h=GRADA.alto*(i+1)/N,d0=-GRADA.hondo*i/N;k.prisma(horario([desde(e,a,d0),desde(e,q,d0),desde(e,q,-GRADA.hondo),desde(e,a,-GRADA.hondo)]),y-(i?0:1.2)+(i?GRADA.alto*i/N:0),i?GRADA.alto/N:h+1.2,i%2?'#bdb8ab':'#c9c4b7')}
  yield}
}
// Bicicrós: camino de tierra con lomos.
function* bicicros(k,s){const l=velo.bmx;for(let i=1;i<l.length;i++)s.strip(l[i-1],l[i],4.6,.205,'#c3a878','old',true);yield
 if(k.n===2)for(const [i,t] of [[1,.4],[2,.5],[3,.35],[3,.75],[6,.4],[7,.3],[7,.55],[7,.8]]){const a=l[i],q=l[i+1],m=entre(a,q,t),e=borde(a,q),g=[-e.uz,e.ux],P=(u,v,h)=>[m[0]+e.ux*u+g[0]*v,h,m[1]+e.uz*u+g[1]*v];for(const d of [-1,1]){const f=[P(d*1.7,-2.2,.18),P(d*1.7,2.2,.18),P(0,2.2,.72),P(0,-2.2,.72)];k.b.face('solid',d>0?f.reverse():f,'#b3986a')}}yield}
// ---------- Piezas sobre los edificios ----------
const ladosDe=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length]))
const cota=(k,ed)=>k.altura(...centro(ed.p))+.18
// Arco de medio punto pintado sobre un muro: n gajos, base recta.
function vano(k,e,u,y,w,h,c,sale=.05,m='solid'){
 const N=k.n===2?6:2,r=w/2,P=(a,b)=>k.punto(desde(e,u+a,sale),y+b)
 k.paño(e,u-r,u+r,y,h-r,c,m,sale);for(let i=0;i<N;i++){const f=t=>[r*cos(t),h-r+r*sin(t)],[a,b]=[f(PI*i/N),f(PI*(i+1)/N)];k.b.face(m,[P(...b),P(...a),P(0,h-r)].reverse(),c)}
}
const cruz=(k,p,y,h,c='#4a4038',e)=>{k.rod(p,p,y,y+h,.07,c);const a=e?desde({...e,a:p},-h*.28):[p[0]-h*.28,p[1]],b=e?desde({...e,a:p},h*.28):[p[0]+h*.28,p[1]];k.rod(a,b,y+h*.68,y+h*.68,.06,c)}
const cuadro=(e,u,v,w,d)=>horario([desde(e,u-w/2,v-d/2),desde(e,u+w/2,v-d/2),desde(e,u+w/2,v+d/2),desde(e,u-w/2,v+d/2)])
const piramide=(k,q,y,h,c)=>{const o=centro(q),p=horario(q);for(let i=0;i<p.length;i++)k.b.face('solid',[k.punto(p[(i+1)%p.length],y),k.punto(p[i],y),k.punto(o,y+h)],i%2?c:'#8f3f2b')}
const adorno={
 // Centro de Felicidad: zócalo de concreto, paño rojizo con el nombre hacia la Calle 18 Sur y vidrio en las otras caras.
 *cefe(k,ed){
  const y=cota(k,ed),n=k.n,L=ladosDe(ed.p)
  if(ed.cefe==='A'){
   const e=L.reduce((a,q)=>{const m=q=>desde(q,q.largo/2)[0];return q.largo>60&&(!a||m(q)<m(a))?q:a},null)
   for(const f of L)if(f===e){
    k.paño(f,0,f.largo,y+4.6,ed.h-4.5,'#a4503c','solid',.32);if(!n)continue
    k.b.face('solid',[k.punto(desde(f,0,0),y+4.6),k.punto(desde(f,f.largo,0),y+4.6),k.punto(desde(f,f.largo,.32),y+4.6),k.punto(desde(f,0,.32),y+4.6)].reverse(),'#6d3628')
    const N=round(f.largo/(n===2?2.4:9));for(let i=1;i<N;i++)k.paño(f,f.largo*i/N-.03,f.largo*i/N+.03,y+4.6,ed.h-4.6,'#8d4332','solid',.34)
    if(n===2){const t=palabra('SAN CRISTOBAL','#2f2723',{w:1.5,h:2.5,g:.34}),u=f.largo*.74;ponerEnMuro(k,f,u,y+6,1,t,.36);yield
     // La tilde de la O: séptima letra desde el final del renglón.
     ponerEnMuro(k,f,u,y+8.75,1,[['#2f2723',[[4.95,0],[5.35,0],[5.8,.55],[5.3,.55]]]],.36)
     for(let i=0;i<=N;i+=2)k.paño(f,max(0,f.largo*i/N-.2),min(f.largo,f.largo*i/N+.2),y-.4,5,'#a19d92','solid',.12)}
    yield
   }else if(f.largo>12){k.paño(f,.6,f.largo-.6,y+5,ed.h-6.2,'#7f949b',n?'glass':'solid',.05);if(n===2){const N=round(f.largo/3);for(let i=0;i<=N;i++){const u=.6+(f.largo-1.2)*i/N;k.paño(f,u-.06,u+.06,y+5,ed.h-6.2,'#dfe1dd','solid',.1)}}yield}
  }else for(const f of L){if(f.largo<5)continue
   for(const [a,h] of [[.3,3],[4.4,2.6],[8.3,2.4]])k.paño(f,.5,f.largo-.5,y+a,h,'#4e6068',n?'glass':'solid',.05)
   if(n){const N=round(f.largo/(n===2?4:12));for(let i=0;i<=N;i++){const u=.4+(f.largo-.8)*i/N;k.paño(f,u-.22,u+.22,y,ed.h-.6,'#cfccc2','solid',.24)}k.paño(f,0,f.largo,y+ed.h-1,1.3,'#e6e6e1','solid',.5)}yield}
 },
 // Coliseo de cubierta amarilla: muro bajo, vacío oscuro y columnas.
 *coliseo(k,ed){const y=cota(k,ed);for(const f of ladosDe(ed.p)){k.paño(f,.3,f.largo-.3,y+3.2,ed.h-3.6,'#3d4346','solid',.03);if(k.n){const N=round(f.largo/5);for(let i=0;i<=N;i++){const u=min(f.largo-.2,max(.2,f.largo*i/N));k.paño(f,u-.2,u+.2,y,ed.h,'#d99a2c','solid',.12)}if(k.n===2)k.paño(f,f.largo/2-2,f.largo/2+2,y,2.7,'#4a4d50','solid',.08)}yield}},
 *bomberos(k,ed){
  const y=cota(k,ed),f=ladosDe(ed.p).reduce((a,q)=>{const m=q=>desde(q,q.largo/2)[0];return q.largo>7&&(!a||m(q)<m(a))?q:a},null),L=f.largo,w=(L-1)/3
  for(let i=0;i<3;i++){k.paño(f,.5+i*w+.25,.5+(i+1)*w-.25,y,3.7,'#d7d9d6','solid',.05);if(k.n===2)for(let h=.5;h<3.6;h+=.5)k.paño(f,.5+i*w+.25,.5+(i+1)*w-.25,y+h,.05,'#9a9e9c','solid',.07)}
  k.paño(f,0,L,y+3.95,.9,'#f0eee6','solid',.08);if(k.n){k.paño(f,.6,L-.6,y+5.1,1.1,'#3d4a52','glass',.05);if(k.n===2)ponerEnMuro(k,f,L/2,y+4.12,1,palabra('BOMBEROS','#a8261f',{w:.46,h:.56,g:.12}),.1)}yield
  // Máquina en el patio: chasis, cabina, tanque y escalera.
  if(k.n){const c=desde(f,L*.5,6.2),g=atan2(f.uz,f.ux),P=(u,v)=>[c[0]+u*cos(g)-v*sin(g),c[1]+u*sin(g)+v*cos(g)],Y=k.altura(...c)+.2
   k.box(P(-.9,0),Y+.55,5.4,1.75,2.3,'#c0261f',g);k.box(P(2.7,0),Y+.55,1.9,2.1,2.3,'#c0261f',g);k.box(P(2.75,0),Y+1.65,1.95,.72,2.34,'#283036',g);k.box(P(-.9,0),Y+1.05,5.44,.2,2.34,'#eceae2',g)
   if(k.n===2){for(const u of [-2.4,2.5]){const a=P(u,-1.2),q=P(u,1.2);k.b.rod('solid','#1b1c1d',k.punto(a,Y+.48),k.punto(q,Y+.48),.48,.48,12);for(const o of [-1,1])for(const [r,c,d] of [[.48,'#1b1c1d',1.2],[.24,'#9da2a5',1.215]])for(let i=0;i<12;i++){const w=j=>k.punto(P(u+r*cos(j*PI/6),o*d),Y+.48+r*sin(j*PI/6)),t=[k.punto(P(u,o*d),Y+.48),w(i),w(i+1)];k.b.face('solid',o>0?t:t.reverse(),c)}}for(const v of [-.35,.35])k.box(P(-.8,v),Y+2.45,5,.1,.1,'#d5d7d8',g);for(let u=-3;u<1.6;u+=.55)k.box(P(u,0),Y+2.46,.08,.08,.7,'#d5d7d8',g);k.box(P(2.7,0),Y+2.65,.5,.2,1.5,'#3b63c4',g)}yield}
 },
 *templo(k,ed){
  const y=cota(k,ed),n=k.n,L=ladosDe(ed.p),h=ed.h
  if(ed.templo==='javier'){
   // Nave de ladrillo con contrafuertes; torre esbelta con chapitel de teja al costado del frente.
   const f=L.reduce((a,q)=>{const m=q=>desde(q,q.largo/2)[1];return q.largo<30&&(!a||m(q)>m(a))?q:a},null)
   if(n)for(const e of L)if(e!==f&&e.largo>30){const N=8,w=e.largo/N;for(let i=0;i<=N;i++){const u=max(.35,min(e.largo-.35,w*i));k.paño(e,u-.35,u+.35,y-.6,h-1,'#9a4f37',LAD,.3)}for(let i=0;i<N;i++)vano(k,e,w*(i+.5),y+2.6,1.5,4.4,'#46525a',.05,n===2?'glass':'solid');yield}
   const m=f.largo/2;if(n){vano(k,f,m,y,3,4.6,'#4b3226',.08);for(const s of [-5.6,5.6])vano(k,f,m+s,y+1.6,1.3,4.6,'#46525a',.06);const c=desde(f,m,.1),D=n===2?12:8;for(let i=0;i<D;i++){const P=a=>k.punto(desde(f,m+1.5*cos(a),.1),y+7.4+1.5*sin(a));k.b.face('solid',[k.punto(c,y+7.4),P(i*2*PI/D),P((i+1)*2*PI/D)].reverse(),i%2?'#5b7a93':'#c9b98f')}}yield
   const e=torres.javier,T=23.5;k.prisma(e,y-3,T+3,'#a3563c','#7a3f2c',LAD);yield
   if(n)for(const q of ladosDe(horario(e)))for(const [a,w] of [[4,2.6],[9,2.6],[14,2.6],[18.6,3.6]])for(const s of [-.75,.75])vano(k,q,q.largo/2+s,y+a,.72,w,a>18?'#2b2521':'#4a4b4d',.04)
   k.prisma(horario(e.map(p=>entre(centro(e),p,1.14))),y+T,.4,'#c9bfa8');piramide(k,e.map(p=>entre(centro(e),p,1.05)),y+T+.4,7.2,'#a5482f');cruz(k,centro(e),y+T+7.4,2,'#4a4038',f);yield
  }
  if(ed.templo==='auxiliadora'){
   // Torre de ladrillo de cuatro cuerpos con arcos y remate almenado; al lado, el frente crema con su arco.
   const e=horario(torres.auxiliadora),T=16.8,F=ladosDe(e);k.prisma(e,y-1,T+1,LADRILLO,'#8f8a80',LAD);yield
   if(n)for(const q of F){for(let a=0;a<4;a++){vano(k,q,q.largo/2,y+.4+a*4.1,1.7,3.1,'#2f2a27',.04);k.paño(q,0,q.largo,y+3.9+a*4.1,.24,'#d8c9a6','solid',.1)}for(const u of [.22,q.largo-.22])k.paño(q,u-.22,u+.22,y,T,'#c98c68','solid',.07);if(n===2)for(let u=.4;u<q.largo-.2;u+=1.05)k.paño(q,u,u+.55,y+T,.55,'#a3563c',LAD,.02)}
   cruz(k,centro(e),y+T,3.2,'#3b3b3c',F[0]);yield
   {const f=L.reduce((a,q)=>desde(q,q.largo/2)[0]<desde(a,a.largo/2)[0]?q:a);k.paño(f,.2,f.largo-.2,y-.5,h+.3,'#dccdaa','solid',.1);if(n)for(const g of [.22,.78])vano(k,f,f.largo*g,y,2,g<.5?5.4:4.2,'#3a2f2a',.16);yield}
  }
  if(ed.templo==='cristobal'){
   // Espadaña blanca en punta y media docena de capillas redondas a cada lado de la nave.
   const p=torres.cristobal,o=centro(p);for(let i=0;i<3;i++){const a=p[i],b=p[(i+1)%3],alza=q=>q===p[0]?15.5:5.2;const c=[k.punto(a,y-.5),k.punto(b,y-.5),k.punto(b,y+alza(b)),k.punto(a,y+alza(a))],g=(b[0]-a[0])*(o[1]-a[1])-(b[1]-a[1])*(o[0]-a[0])>0;k.b.face('solid',g?c.reverse():c,'#eeece5')}
   cruz(k,p[0],y+15.3,2.2,'#8f3f2b');yield
   // Vitral angosto en las dos caras de la espadaña, puerta hacia la calle y ventanas en arco en el resto del frente.
   if(n){for(let i=0;i<3;i+=2){const a=p[i],b=p[(i+1)%3],f=frente(a,b,o),v=largo(f.a,p[0])<.1?1.6:f.largo-1.6;k.paño(f,v-.28,v+.28,y+3.2,6.4,'#4f7f9c','solid',.06)}
    const F=L.reduce((a,q)=>desde(q,q.largo/2)[1]<desde(a,a.largo/2)[1]?q:a);for(const e of L){if(e.largo<7)continue;const N=max(1,floor(e.largo/3.6)),w=e.largo/N;for(let i=0;i<N;i++){const puerta=e===F&&i===floor(N/2);vano(k,e,w*(i+.5),y+(puerta?0:1.3),puerta?2.2:1.1,puerta?3.4:3.2,puerta?'#6d4430':'#55707c',.05)}}}
   yield
   for(const [x,z,r] of torres.capillas){const N=n===2?10:6,q=(R,h)=>Array.from({length:N},(_,i)=>k.punto([x+R*cos(-i*2*PI/N),z+R*sin(-i*2*PI/N)],y+h)),aros=[q(r,-1),q(r,4.4),q(r*.72,5.6),q(.05,6.3)];for(let a=0;a<3;a++)for(let i=0;i<N;i++){const j=(i+1)%N;k.b.face('solid',[aros[a][i],aros[a][j],aros[a+1][j],aros[a+1][i]],a?'#8f9aa2':'#eceae3')}yield}
  }
  if(ed.templo==='ines'){
   const f=L.filter(q=>q.largo<25).reduce((a,q)=>desde(q,q.largo/2)[0]<desde(a,a.largo/2)[0]?q:a),m=f.largo/2;k.paño(f,0,f.largo,y-.5,h+.9,'#e3d9c0','solid',.12)
   if(n){vano(k,f,m,y,2.8,3.6,'#5a3b28',.18);for(const s of [-4.4,4.4])vano(k,f,m+s,y+1.2,1.2,3.2,'#55707c',.16);k.paño(f,m-.12,m+.12,y+4.3,2.2,'#8a5a3a','solid',.2);k.paño(f,m-.6,m+.6,y+5.4,.24,'#8a5a3a','solid',.2)}yield
  }
 },
 *teatro(k,ed){if(!k.n)return;const y=cota(k,ed),f=ladosDe(ed.p).reduce((a,q)=>q.largo>a.largo?q:a);k.paño(f,2,f.largo-2,y+.1,3,'#3c4a52','glass',.06);k.paño(f,1.4,f.largo-1.4,y+3.2,.5,'#b0503a','solid',.7);yield}
}
const LADRILLO='#a9583d'
const cuerpos=[torres.javier,torres.auxiliadora]
// ---------- Articulados parqueados en el portal ----------
const ROJO='#b3252c',AMARILLO='#deb02e',PLATA='#969ca0',LB=18.2
function* articulados(k,l){
 const {b,n}=k;let c=0
 for(const [x,z,f,cuantos,tipo] of l){
  const u=cos(f),v=sin(f),P=(s,o,h)=>[x+u*s-v*o,h,z+v*s+u*o]
  for(let i=0;i<cuantos;i++){
   const s0=(i-cuantos/2)*LB+.35,partes=n===2?[[s0,s0+10.7,tipo?ROJO:PLATA],[s0+11.1,s0+LB-.5,tipo===1?AMARILLO:ROJO]]:[[s0,s0+LB-.5,tipo===1&&i%2?AMARILLO:tipo?ROJO:PLATA]]
   for(const [a,e,co] of partes){
    for(const o of [-1.27,1.27])for(const [h0,h1,q] of n?[[.45,1.55,co],[1.55,2.6,'#23282c'],[2.6,3.2,co]]:[[.4,3.2,co]]){const w=[P(a,o,h0),P(e,o,h0),P(e,o,h1),P(a,o,h1)];b.face('solid',o>0?w:w.reverse(),q)}
    b.face('solid',[P(a,1.27,3.2),P(e,1.27,3.2),P(e,-1.27,3.2),P(a,-1.27,3.2)],co)
    if(n)for(const [s,g] of [[a,-1],[e,1]]){const w=[P(s,-1.27,.45),P(s,1.27,.45),P(s,1.27,3.2),P(s,-1.27,3.2)];b.face('solid',g<0?w:w.reverse(),co)}
   }
   if(n===2){for(const s of [2.4,8.6,14.8])for(const o of [-1.29,1.29]){const w=[P(s0+s-.5,o,.05),P(s0+s+.5,o,.05),P(s0+s+.5,o,.98),P(s0+s-.5,o,.98)];b.face('solid',o>0?w:w.reverse(),'#17191a')}
    b.box('solid','#2b2e30',...P(s0+10.9,0,1.8),.5,2.5,2.3,f)}
   if(++c%8===0)yield
  }
 }
}
// ---------- 20 de Julio: mural de la plaza de mercado y ventas de la Carrera 6 ----------
const MURAL=[[1383,12575.3],[1490,12586.6]]
function* mural(k){
 const e=frente(...MURAL,[1436,12602]),u=e.largo-46,P=(a,h,d=.16)=>{const p=desde(e,u+a,d);return k.punto(p,k.altura(...desde(e,u+a,0))+h)}
 // Cuña azul que baja hacia la derecha y, encima, el nombre en aguamarina.
 for(const [a,c,h0,h1,co] of [[-14,-4,3.3,3.3,'#7fc3c4'],[-4,4,3.3,3.3,'#2f55b0'],[4,14,3.3,1.2,'#2f55b0']]){k.b.face('solid',[P(-c,.1),P(-a,.1),P(-a,h0),P(-c,h1)],co);yield}
 if(k.n<2)return
 const y=k.altura(...desde(e,u,0)),C='#8fdcd8';ponerEnMuro(k,e,u+4.6,y+.75,1,veinte(C,{w:1.25,h:2,g:.34}),.2);ponerEnMuro(k,e,u+1.9,y+1.9,1,frase('de',C,{w:.52,x:.5,g:.13}),.2);yield
 ponerEnMuro(k,e,u-1.9,y+.9,1,frase('Julio',C,{w:1,x:1.05,g:.3,H:1.75}),.2);yield
}
const celdaMural='6_50'
const puestosCalle=porCelda(ventas,q=>q),LONAS=['#4a55b0','#cf4a4e','#3f9a58','#d9d6cc','#d98a3a','#6fa3c9'],FRUTA=['#e2a02c','#7fae3c','#c93f35','#e0c23a','#8c5a9a','#d97a34']
function* venta(k,l){
 const {b,n}=k;let c=0
 for(const [x,z,f,g] of l){
  const u=cos(f),v=sin(f),P=(s,o,h)=>[x+u*s-v*g*o,h,z+v*s+u*g*o],r=j=>azar(x,z,j),co=LONAS[floor(r(1)*6)],N=n===2?8:5,h=2.15+.25*r(2),R=1.32
  b.rod('solid','#d5d2c8',P(0,-.1,.15),P(0,-.1,h+.45),.03,.03,4);for(let i=0;i<N;i++){const A=i*2*PI/N,B=(i+1)*2*PI/N,q=[P(R*cos(A),-.1+R*sin(A),h),P(R*cos(B),-.1+R*sin(B),h),P(0,-.1,h+.5)];b.face('solid',q,i%2?co:n===2&&r(3)<.4?'#e9e5da':co);b.face('solid',[...q].reverse(),co)}
  b.box('solid','#8a6f52',...P(0,0,.62),1.6,.5,.78,f);if(n===2){const ropa=r(4)<.25;for(let i=0;i<4;i++){const q=P(-.6+i*.4,-.04,.98);b.box('solid','#5b4a3a',q[0],.92,q[2],.36,.12,.66,f);if(ropa)b.box('solid',LONAS[(i+floor(r(5)*6))%6],q[0],1.03,q[2],.32,.12,.55,f);else for(const o of [-.18,.14])b.rod('solid',FRUTA[(i+floor(r(5)*6))%6],P(-.6+i*.4,o,.95),P(-.6+i*.4,o+.02,1.14),.19,.08,6)}}
  if(++c%4===0)yield
 }
}
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
// ---------- Ganchos ----------
// Avenidas 6 y 8, con la ciclorruta sobre la calzada: la losa del barrio quedaba a su misma altura y se cruzaban en triángulos.
const prados=porCelda(separadores,centro),hileras=porCelda(buses,q=>q)
const celdasCiclo=new Set('3_52 4_52 5_45 5_47 6_44 6_47 6_48'.split(' '))
// Río Fucha entre la Carrera 6 y los cerros: piedras de río en las dos orillas y ningún árbol dentro del agua.
const celdasRio=new Set('5_45 5_46 6_46 7_46 8_46 9_46 10_46 11_46 12_46 13_46'.split(' ')),rocas=new Map()
function sembrarRocas(l,vias){
 const o=[]
 for(const r of l)for(let i=1;i<r.length;i++){const a=r[i-1],q=r[i],L=hypot(q[0]-a[0],q[1]-a[1]);if(L<1)continue
  const u=(q[0]-a[0])/L,v=(q[1]-a[1])/L
  for(let s=1.1,c=0;s<L;s+=2.2,c++)for(const g of [-1,1]){const h=k=>{const f=sin((a[0]+s)*12.9898+(a[1]+g)*78.233+k*37.719)*43758.5453;return f-floor(f)};if(h(0)<.28)continue
   const w=g*(3.1+1.9*h(1)),x=a[0]+u*s-v*w,z=a[1]+v*s+u*w;if(!vias.some(e=>e[3].some((p,j)=>j&&aSegmento(x,z,[e[3][j-1],p])<e[0]/100+2.2)))o.push([x,z,.28+.62*h(2)*h(3),h(4),h(5),c%3])}}
 return o
}
export {rocas}
function* piedras(b,id,n){let c=0;for(const [x,z,t,q,f,k] of rocas.get(id)??[]){if(n<2&&k)continue;b.rod('solid',['#8d877a','#a39c8d','#777268','#b1a998'][floor(q*4)],[x,.02,z],[x+.25*f,.12+t*1.05,z+.2*q],t*1.25,t*.45,n===2?6:4);if(++c%60===0)yield}}
// Correcciones del catastro, [pisos, uso]: torres de vivienda que salían como oficina de vidrio gris, y porterías, salones y un edificio de
// parqueaderos que traían la altura de su torre (agujas de hasta 30 pisos).
export const catastro={'10_44':{2221303349:[20,1],2221303350:[1,1]},'1_54':{2218993152:[15,1],2218993153:[15,1],2218993154:[1,1]},'2_54':{2219329160:[19,1],2219329159:[4,2]},'12_50':{2221799044:[1,1]},'11_47':{2221532722:[8,1],2221532723:[1,1]},
 '12_46':{2221782559:[14,1]},'12_52':{2221807253:[18,1],2221807254:[18,1]},'8_44':{2220889718:[14,1]},'13_46':{2222032482:[1,1]}}
export const celdasSanCristobal=[...new Set([...celdasCiclo,...celdasRio,...Object.keys(catastro),...prados.keys(),...hileras.keys(),...puestosCalle.keys(),celdaMural,...S.celdasColegios,...tramosSendero.keys(),...reflectores.keys(),...cercos.keys()])].sort()
const mias=new Set(celdasSanCristobal),cajasTodas=sitios.map(({lindero:l})=>[l,min(...l.map(p=>p[0])),max(...l.map(p=>p[0])),min(...l.map(p=>p[1])),max(...l.map(p=>p[1]))])
export const prepararCelda=id=>S.prepararCelda(id)
const aSegmento=(x,z,[a,b])=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const lisas=sitios.flatMap(s=>s.canchas.map(c=>c[1]))
const muebles=[...infantiles,...bancas]
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.sanCristobalZona)return
 const toca=cercaDe(id),deSitio=cercaDe(id,150),cajas=cajasTodas.filter(q=>deSitio(q[0])),enSitio=(x,z)=>cajas.some(([l,a,b,c,d])=>x>=a&&x<=b&&z>=c&&z<=d&&dentro(l,x,z)),macizos=edificios.filter(e=>toca(e.p)),lisasCerca=lisas.filter(toca)
 if(celdasRio.has(id)){const l=d[2].filter(z=>z[0]===10).map(z=>z[1]);rocas.set(id,sembrarRocas(l,d[0]));d[3]=d[3].filter(([x,z])=>!l.some(r=>r.some((q,i)=>i&&aSegmento(x,z,[r[i-1],q])<3.9)))}
 if(catastro[id])for(const p of d[1])if(p[0] in catastro[id])[p[1],p[2]]=catastro[id][p[0]]
 for(const q of prados.get(id)??[])d[2].push([1,q])
 for(const q of copasMayo)if(celdaDe(q)===id&&d[3].every(a=>hypot(a[0]-q[0],a[1]-q[1])>5))d[3].push([...q])
 if(celdasCiclo.has(id)){const ciclos=d[2].filter(q=>q[0]===7).map(q=>q[1]);d[0].asfalto??=(x,z)=>ciclos.some(l=>l.some((q,i)=>i&&aSegmento(x,z,[l[i-1],q])<7))}
 const previo=d[0].sinAnden
 d.sanCristobalZona=true;S.arboladoOnce(id,d)
 // El piso base se decide por el centro de cada cuadro: se entra 3 m en el lindero para que el pasto no salga en dientes al andén.
 d[0].sinAnden=(x,z)=>previo?.(x,z)&&!enSitio(x,z)||[[3,0],[-3,0],[0,3],[0,-3]].every(([u,v])=>enSitio(x+u,z+v))
 // Los senderos del mapa quedan sólo para el minimapa: aquí van con su ancho y su ladrillo.
 for(const z of d[2])if(z[0]>=6&&z[0]<=8&&z[1].every(q=>enSitio(...q)))z[2]='mapa'
 const paso=tramosSendero.get(id)??[],duros=sitios.flatMap(s=>s.pisos.map(p=>p[1])).filter(toca)
 d[3]=d[3].filter(([x,z])=>!paso.some(q=>aSegmento(x,z,q.p)<q.w/2+.7)&&!enPista(x,z)&&!macizos.some(e=>dentro(e.p,x,z)||e.p.some((a,i)=>aSegmento(x,z,[a,e.p[(i+1)%e.p.length]])<1.2))&&!lisasCerca.some(q=>dentro(q,x,z))&&!duros.some(q=>dentro(q,x,z))&&!gradas.some(e=>aSegmento(x,z,[desde(e,0,-GRADA.hondo/2),desde(e,e.largo,-GRADA.hondo/2)])<GRADA.hondo/2+1)&&!cuerpos.some(q=>largo(centro(q),[x,z])<4.5)&&!torres.capillas.some(q=>largo(q,[x,z])<4)&&!(x>1905&&x<1972&&z>11795&&z<11862)&&!muebles.some(q=>largo(q,[x,z])<2.5)&&!infantiles.some(q=>largo(q,[x,z])<7))
}
export function murosInstitucionales(id,rect){
 S.murosInstitucionales(id,rect)
 for(const [a,b] of cercos.get(id)??[])rect(...medio([a,b]),largo(a,b)+.1,.3,atan2(b[1]-a[1],b[0]-a[0]))
 for(const e of gradas)for(let j=0,M=ceil(e.largo/12);j<M;j++){const p=desde(e,e.largo*(j+.5)/M,-GRADA.hondo/2);if(celdaDe(p)===id)rect(...p,e.largo/M,GRADA.hondo,atan2(e.uz,e.ux))}
 for(const q of cuerpos){const e=borde(q[0],q[1]);if(celdaDe(centro(q))===id)rect(...centro(q),e.largo,largo(q[1],q[2]),atan2(e.uz,e.ux))}
 for(const [x,z,r] of torres.capillas)if(celdaDe([x,z])===id)rect(x,z,r*1.7,r*1.7,0)
 if(celdaDe(centro(torres.cristobal))===id)rect(...centro(torres.cristobal),4,3,.4)
 for(const [x,z,f] of puestosCalle.get(id)??[])rect(x,z,1.6,.8,f)
 for(const [x,z,f,n] of hileras.get(id)??[])rect(x,z,n*LB-.4,2.6,f)
 for(const [x,z] of reflectores.get(id)??[])rect(x,z,.4,.4,0)
 for(const [x,z] of suyos.bancas.get(id)??[])rect(x,z,1.7,.5,.4)
 for(const [x,z] of suyos.infantiles.get(id)??[])rect(x-2.9,z,1.8,1.8,0)
 const b=edificios.find(e=>e.bomberos);if(b&&celdaDe(centro(b.p))===id){const f=ladosDe(b.p).reduce((a,q)=>{const m=q=>desde(q,q.largo/2)[0];return q.largo>7&&(!a||m(q)<m(a))?q:a},null);rect(...desde(f,f.largo*.5,6.2),7.4,2.4,atan2(f.uz,f.ux))}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 yield* dibujarConjunto(S,b,t,n,d,altura,T,mats)
 const s=tools(b,altura,T,n),k={...herramientas(b,altura,T),box:s.box,n,T,mats,s}
 for(const ed of edificios)if(celdaDe(centro(ed.p))===id)for(const c in adorno)if(ed[c])yield* adorno[c](k,ed)
 if(celdaDe(C0)===id){yield* pista(k,s);for(const e of gradas)yield* graderia(k,e);if(n)yield* bicicros(k,s)}
 if(n&&rocas.has(id))yield* piedras(b,id,n)
 if(puestosCalle.has(id)&&n)yield* venta(k,puestosCalle.get(id))
 if(n&&id===celdaMural)yield* mural(k)
 if(hileras.has(id))yield* articulados(k,hileras.get(id))
 let i=0
 for(const q of tramosSendero.get(id)??[]){
  if(!n&&q.w<3)continue
  s.strip(...q.p,q.w,.194+q.i%2*.003,q.c,q.c==='#cfc6b0'?'old':'paving',n===2)
  if(n===2)s.ground(Array.from({length:8},(_,g)=>[q.p[0][0]+q.w/2*cos(g*PI/4),q.p[0][1]+q.w/2*sin(g*PI/4)]),.192,q.c,'paving',true)
  if(++i%8===0)yield
 }
 if(n)for(const [x,z,m] of reflectores.get(id)??[]){b.rod('solid','#8d9194',[x,-.2,z],[x,11.5,z],.14,.09,n===2?7:4);const g=atan2(m[1]-z,m[0]-x);for(const v of n===2?[-.8,0,.8]:[0])b.box('solid','#e9e7d8',x-v*sin(g),11.6,z+v*cos(g),.28,.5,n===2?.6:2,g)}
 if(n===2){
  for(const [x,z] of suyos.infantiles.get(id)??[]){juegos(b,x,z,0,T);yield}
  for(const [x,z] of suyos.bancas.get(id)??[]){b.box('solid','#8a6246',x,.6,z,1.7,.07,.44,.4);b.box('solid','#8a6246',x-.09,.92,z+.2,1.7,.36,.06,.4);for(const u of [-.65,.65])b.box('solid','#55585a',x+u*cos(.4),.38,z+u*sin(.4),.08,.42,.42,.4)}
 }
}
