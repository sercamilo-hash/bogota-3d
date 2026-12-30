// Piezas propias de los colegios, la plaza y los parques del occidente de Bosa. Las de edificio las llama dibujarConjunto
// (colegiosNorte.js) con el lugar en e.p; `fuera` es un punto del lado de afuera y `base` el centro del edificio al que se pegan.
import {borde,desde,horario,centro} from './nacional.js'
const {hypot,cos,sin,PI,ceil,round,max,min,abs,sqrt}=Math
const len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const vidrio='#46535a',concreto='#c3bfb4',LAD='ladrilloFoto'
// Tramo con lo positivo hacia afuera y cota del piso del edificio.
function frente(k,e){
 let f=borde(...e.p);if(e.fuera&&len(desde(f,f.largo/2,1),e.fuera)>len(desde(f,f.largo/2,-1),e.fuera))f=borde(f.q,f.a)
 return {f,L:f.largo,y:k.altura(...(e.base??mix(...e.p,.5)))+.18}
}
const caja=(f,a,b,v,w)=>horario([desde(f,a,v),desde(f,b,v),desde(f,b,w),desde(f,a,w)])
const elipse=([x,z],rx,rz,g=0,N=20)=>Array.from({length:N},(_,i)=>{const t=i*2*PI/N,u=rx*cos(t),v=rz*sin(t);return [x+u*cos(g)-v*sin(g),z+u*sin(g)+v*cos(g)]})
const doble=r=>r.reduce((s,[a,b],i)=>{const [c,d]=r[(i+1)%r.length];return s+a*d-c*b},0)
// Losa con huecos a una altura fija; `abajo` la voltea.
function losa(k,ring,huecos,y,c,abajo=false){
 const V=r=>r.map(([x,z])=>new k.T.Vector2(x,z)),todo=[ring,...huecos].flat()
 for(const t of k.T.ShapeUtils.triangulateShape(V(ring),huecos.map(V))){
  const q=t.map(i=>todo[i]);if(abs(doble(q))<.02)continue
  if(doble(q)>0!==abajo)q.reverse()
  k.b.face('solid',q.map(p=>k.punto(p,y)),c)
 }
}
// Contorno metido d metros por las bisectrices.
const RETIRO=2.6
const metido=(r,d)=>r.map((p,i)=>{const a=borde(r.at(i-1),p),b=borde(p,r[(i+1)%r.length]),x=-(a.uz+b.uz),z=a.ux+b.ux,s=2/max(.6,x*x+z*z)*d;return [p[0]+x*s,p[1]+z*s]})

// Columna del lado i de un contorno sobre pilotes.
export const pilar=(r,i)=>{const s=borde(r[i],r[(i+1)%r.length]);return desde(s,s.largo/2,-.5)}

// Primer piso retirado bajo el voladizo; el costado recto baja a plomo y no se retira.
export function retirado(r){
 const L=r.map((p,i)=>borde(p,r[(i+1)%r.length])),d=L.map(s=>s.largo>60?0:RETIRO)
 return r.map((p,i)=>{
  const j=(i+r.length-1)%r.length,a=L[j],b=L[i],k=a.uz*b.ux-a.ux*b.uz // normales hacia adentro (-uz, ux)
  if(abs(k)<.02)return [p[0]-b.uz*d[i],p[1]+b.ux*d[i]]
  return [p[0]+(b.ux*d[j]-a.ux*d[i])/-k,p[1]+(b.uz*d[j]-a.uz*d[i])/-k]
 })
}

export const piezas={
 // Ventanales entre barras: gris abajo y crema en los pisos altos, con las losas a la vista (Ciudadela Educativa).
 *columnata(k,e){
  const {f,L,y}=frente(k,e),P=e.h/e.q,cerca=k.n===2,paso=cerca?1.55:4.65,n=max(1,round(L/paso))
  for(let j=0;j<e.q;j++){
   k.paño(f,.1,L-.1,y+j*P+.3,P-.6,j?vidrio:'#5b5f60','glass',.07);k.paño(f,0,L,y+(j+1)*P-.24,.42,'#b8b4a8','solid',.44)
   if(cerca)for(let i=0;i<n;i++)if((i*7+j*5)%4<2)k.paño(f,L*(i+.12)/n,L*(i+.88)/n,y+j*P+.35,P-.75,(i+j)%3?'#7a3f49':'#8d8a86','solid',.085)
   yield
  }
  for(let i=0;i<=n;i++){
   const x=min(L-.2,max(.2,L*i/n))
   if(cerca){k.prisma(caja(f,x-.15,x+.15,.02,.4),y-.4,P+.2,'#9c9d99');k.prisma(caja(f,x-.15,x+.15,.02,.4),y+P,e.h-P-.1,'#d9c78f')}
   else k.paño(f,x-.18,x+.18,y,e.h,'#d2c290','solid',.4)
   if(i%8===7)yield
  }
  yield
 },
 // Alero de lámina que sobresale del borde de la cubierta.
 *faldon(k,e){
  const {f,L,y}=frente(k,e),a=y+e.y,p=(u,s,h)=>k.punto(desde(f,u,s),h)
  k.b.face('solid',[p(L,-.3,a+.45),p(0,-.3,a+.45),p(0,e.sale,a+.16),p(L,e.sale,a+.16)].reverse(),e.c);k.paño(f,0,L,a,.17,'#8f9392','solid',e.sale)
  if(k.n===2)k.b.face('solid',[p(L,0,a),p(0,0,a),p(0,e.sale,a),p(L,e.sale,a)],'#7f8280');yield
 },
 // Paño de ladrillo con el nombre en vector.
 *pañoLadrillo(k,e){
  const {f,L,y}=frente(k,e),m=desde(f,L/2),a=desde(f,L/2,1),n=[a[0]-m[0],a[1]-m[1]]
  k.prisma(caja(f,0,L,.02,.5),y-.5,e.h+.2,'#c47a56','#b9b4a8',LAD);yield
  if(k.n<2)return
  k.paño(f,.4,L-.4,y+.05,2.5,'#565b5c','solid',.52);k.paño(f,L*.42,L*.58,y+.05,2.3,'#2e3335','glass',.55);yield
  yield* k.util.renglones(k.util.plano(k,m,n,.52,h=>y+h-k.altura(...m)),e.lineas)
 },
 // Edificio curvo con patios: vidrio retirado abajo, aletas de concreto en los pisos altos y huecos de verdad en la cubierta.
 *medialuna(k,e){
  const r=horario(e.ring),y=k.altura(...centro(e.ring))+.18,h=y+e.h,b=y+e.base,cerca=k.n===2,hondo=min(...r.map(p=>k.altura(...p)))-.5,aletas=e.aletas??'#ddd5c4'
  const huecos=e.patios.map(([c,a,d,g])=>elipse(c,a,d,g+(e.giro??0),cerca?22:12))
  losa(k,r,huecos,h,e.techo);yield
  if(e.base>1){losa(k,r,huecos,b,'#cfc9bb',true);const q=retirado(r);for(let i=0;i<q.length;i++){if(len(r[i],r[(i+1)%r.length])>60)continue;const s=borde(q[i],q[(i+1)%q.length]);k.paño(s,0,s.largo,hondo,b-hondo,'#39474c','glass');if(cerca)for(let u=1.6;u<s.largo;u+=3.2)k.paño(s,u-.05,u+.05,y,e.base,'#c9cccb','solid',.04)}yield}
  for(let i=0;i<r.length;i++){
   const s=borde(r[i],r[(i+1)%r.length]),L=s.largo,H=h-b,recto=L>60
   if(L<.05)continue
   k.paño(s,0,L,b-.1,.75,'#d8d3c6','solid',.02);k.paño(s,0,L,h-.35,.75,'#e4e0d5','solid',.02)
   if(recto){
    k.paño(s,0,L,hondo,h-hondo,'#d5d1c5','cement');const n=round(L/6);for(let j=0;j<n;j++)for(let q=0;q<3;q++)k.paño(s,L*(j+.14)/n,L*(j+.86)/n,y+1.1+q*3.75,1.6,vidrio,'glass',.05)
    yield;continue
   }
   // Fondo de vidrio detrás de las aletas.
   if(e.base<=1)k.paño(s,0,L,hondo,b-hondo+.1,'#b9b4a8','solid',.01)
   k.paño(s,0,L,b+.6,H-.9,'#4c5a60','glass',-.85);if(e.h>8)k.paño(s,0,L,b+H/2-.15,.35,'#b9b4a7','solid',-.8)
   const n=max(1,round(L/(cerca?1.7:5.1)));for(let j=0;j<n;j++){const u=L*(j+.5)/n;cerca?k.prisma(caja(s,u-.13,u+.13,-.85,.02),b+.5,H-.7,aletas):k.paño(s,u-.3,u+.3,b+.5,H-.7,aletas)}
   // Columnas del primer piso.
   if(e.base>1&&cerca&&i%2===0){const p=pilar(r,i);k.rod(p,p,hondo,b,.32,'#cdc7b8')}
   yield
  }
  for(const q of huecos){
   const p=doble(q)>0?q.slice().reverse():q // visto desde adentro del patio
   for(let i=0;i<p.length;i++){const s=borde(p[i],p[(i+1)%p.length]);k.paño(s,0,s.largo,y,e.h,'#cfc9bb');for(let j=0;j<max(1,round(e.h/3.8));j++)k.paño(s,.05,s.largo-.05,y+.9+j*3.75,min(2.1,e.h-1.6),vidrio,'glass',.03);if(cerca)k.paño(s,0,s.largo,h,.5,'#eceae2','solid')}
   k.piso(q,e.piso,()=>y+.03);yield
  }
 },
 // Techo inclinado sobre el volumen de vidrio, con el canto de color hacia la plazoleta.
 *visera(k,e){
  const {f,L,y}=frente(k,e),D=-e.fondo,s=1.3,p=(u,v,h)=>k.punto(desde(f,u,v),h),a=y+e.y1,b=y+e.y0,q=.5
  k.b.face('solid',[p(-.6,s,a+q),p(L+.6,s,a+q),p(L+.6,D,b+q),p(-.6,D,b+q)],e.c);k.b.face('solid',[p(L+.6,s,a),p(-.6,s,a),p(-.6,D,b),p(L+.6,D,b)],'#8b8e8d')
  k.paño(f,-.6,L+.6,a,q,e.cf,'solid',s);for(const u of [-.6,L+.6])k.b.face('solid',[p(u,s,a),p(u,s,a+q),p(u,D,b+q),p(u,D,b)],e.cf)
  // Vidrio en cuña entre la placa y el techo.
  k.paño(f,0,L,y+e.y0,e.y1-e.y0,'#4a5a63','glass',.04);for(const u of [0,L])k.b.face('solid',[p(u,.04,b),p(u,.04,a),p(u,D,b)],'#7c8486')
  if(k.n===2){const n=round(L/2.4);for(let i=0;i<=n;i++)k.paño(f,max(0,L*i/n-.05),min(L,L*i/n+.05),y+.2,e.y1-.2,'#2f3638','solid',.07)}yield
 },
 // Marcos de color, uno por salón, que sobresalen de la fachada.
 *marcos(k,e){
  const {f,L,y}=frente(k,e),n=max(1,round(L/7.6)),D=.95
  for(let i=0;i<n;i++){
   const a=L*i/n+.25,b=L*(i+1)/n-.25,c=e.colores[(i*3+round(L))%e.colores.length],H=e.h-.35
   if(k.n===2){k.prisma(caja(f,a,a+.28,0,D),y-.4,H+.4,c);k.prisma(caja(f,b-.28,b,0,D),y-.4,H+.4,c);k.prisma(caja(f,a,b,0,D),y+H,.3,c)}
   else{k.paño(f,a,a+.5,y,H,c,'solid',.3);k.paño(f,b-.5,b,y,H,c,'solid',.3);k.paño(f,a,b,y+H-.3,.6,c,'solid',.3)}
   k.paño(f,a+.3,b-.3,y+.9,H-1.3,vidrio,'glass',.06);if(k.n===2)for(const t of [.25,.5,.75])k.paño(f,a+(b-a)*t-.04,a+(b-a)*t+.04,y+.9,H-1.3,'#d7d9d6','solid',.09)
   if(i%2)yield
  }
  yield
 },
 // Lucernarios en caja, uno por salón.
 *cajas(k,e){
  const {f,L,y}=frente(k,e);for(let i=0;i<e.n;i++){const u=L*(i+.5)/e.n;k.prisma(caja(f,u-e.d/2,u+e.d/2,-e.w/2,e.w/2),y+e.y,e.h,'#cfd2d0',e.c);if(i%4===3)yield}yield
 },
 *postes(k,e){
  const f=borde(...e.p);for(const q of e.l){const y=k.altura(...q);k.rod(q,q,y-.3,y+8.6,.09,'#6d7271');if(k.n===2){k.b.box('solid','#6d7271',q[0],8.6,q[1],2.2,.08,.08,Math.atan2(f.uz,f.ux));for(const s of [-1,1]){const p=[q[0]+f.ux*s*1.15,q[1]+f.uz*s*1.15];k.b.box('solid','#d9d6c4',p[0],8.52,p[1],.62,.1,.26,Math.atan2(f.uz,f.ux))}}}yield
 },
 *ajedrez(k,e){
  if(k.n<2)return
  const [a,b,c,d]=e.l,P=(u,v)=>mix(mix(a,b,u),mix(d,c,u),v);k.ground(e.l,.235,'#e9e7df','solid',true)
  for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)k.ground([P(i/8,j/8),P((i+1)/8,j/8),P((i+1)/8,(j+1)/8),P(i/8,(j+1)/8)],.25,'#303335','solid')
  yield
 },
 // ---------- Plaza San Juan Diego ----------
 // Cubierta azul en arco con las puntas redondeadas.
 *arcoAzul(k,e){
  const {f,L,y}=frente(k,e),N=k.n===2?8:4,S=[[0,.42,.12],[.02,.66,.35],[.06,.88,.72],[.13,1,1],[.87,1,1],[.94,.94,.8],[1,.9,.55]],q=([t,w,a],j)=>{const v=(j/N*2-1);return k.punto(desde(f,L*t,v*w*e.ancho/2),y+e.y+.25+e.alza*a*(1-v*v))}
  for(let i=1;i<S.length;i++)for(let j=0;j<N;j++)k.b.face('solid',[q(S[i-1],j),q(S[i],j),q(S[i],j+1),q(S[i-1],j+1)].reverse(),(j+i)%2?e.c:'#4e7dc3')
  for(const s of [S[0],S.at(-1)])for(let j=0;j<N;j++){const g=[q(s,j),q(s,j+1)].map(p=>[p[0],p[1],p[2]]),t=k.punto(desde(f,L*s[0],0),y+e.y);k.b.face('solid',[t,g[0],g[1]],'#3f69ab')}
  yield
  if(k.n)for(const t of [.3,.66]){const h=y+e.y+e.alza+.3,c=(u,v)=>k.punto(desde(f,L*t+u,v),h-.02*abs(v)**2.2);k.b.face('solid',[c(-6,-3),c(6,-3),c(6,3),c(-6,3)].reverse(),'#a9c4dd')}
  yield
 },
 *esquinaVidrio(k,e){
  const {f,L,y}=frente(k,e);k.paño(f,0,L,y+.8,e.h-1,'#4f7196','glass',.12);k.paño(f,0,L,y-.4,1.2,'#b9b5aa','solid',.16)
  if(!k.n)return
  const n=max(1,round(L/2.1));for(let i=0;i<=n;i++)k.paño(f,max(0,L*i/n-.07),min(L,L*i/n+.07),y+.8,e.h-1,'#2f55b5','solid',.17);for(let g=3.4;g<e.h-1;g+=2.7)k.paño(f,0,L,y+g,.1,'#2f55b5','solid',.16)
  if(k.n===2)k.paño(f,L/2-1.1,L/2+1.1,y+.02,2.4,'#27343d','glass',.2);yield
 },
 // Locales del primer piso: vitrina o cortina metálica y banda de aviso sin letra.
 *locales(k,e){
  const {f,L,y}=frente(k,e),n=round(L/5.4),avisos=['#c23b36','#e0b13a','#2f6db3','#ece9e0','#3c8a57','#d9682f','#7b4a92']
  for(let i=0;i<n;i++){const a=L*(i+.08)/n,b=L*(i+.92)/n;k.paño(f,a,b,y+.05,2.5,i%3===1?'#9b9f9f':'#4d5b60',i%3===1?'solid':'glass',.06);k.paño(f,a,b,y+2.62,.62,avisos[(i*5)%7],'solid',.1)
   if(k.n===2){if(i%3===1)for(let g=.3;g<2.5;g+=.28)k.paño(f,a,b,y+g,.04,'#7f8484','solid',.075);else for(const t of [.33,.66])k.paño(f,a+(b-a)*t-.04,a+(b-a)*t+.04,y+.05,2.5,'#d5d8d6','solid',.09)}if(i%3===2)yield}
  yield
 },
 // Torre de la parroquia: vano alto abajo, cordón y tres ventanas en arco por cara.
 *torre(k,e){
  const r=horario(e.l),y=k.altura(...centro(e.l))+.18
  for(let i=0;i<4;i++){
   const s=borde(r[i],r[(i+1)%4]),L=s.largo;k.paño(s,-.06,L+.06,y+6.4,.34,'#cdb28e','solid',.08);k.paño(s,-.06,L+.06,y+e.h-.4,.45,'#cdb28e','solid',.1)
   if(!k.n)continue
   k.paño(s,L/2-1.05,L/2+1.05,y+1.2,4.4,'#3b5670','glass',.05)
   const m=desde(s,L/2),a=desde(s,L/2,1),pl=k.util.plano(k,m,[a[0]-m[0],a[1]-m[1]],.06,h=>y+h-k.altura(...m))
   for(const g of [7.6,10.6,13.6]){pl.cara([[-1,g],[1,g],[1,g+1.1],[-1,g+1.1]],'#3f6796');pl.cara([[-1,g+1.1],[1,g+1.1],...Array.from({length:5},(_,q)=>[cos((q+1)*PI/6),g+1.1+sin((q+1)*PI/6)])].slice(0,4),'#3f6796');for(let q=0;q<6;q++)pl.cara([[0,g+1.1],[cos(q*PI/6),g+1.1+sin(q*PI/6)],[cos((q+1)*PI/6),g+1.1+sin((q+1)*PI/6)]],'#3f6796',.004)
    if(k.n===2){pl.cara([[-.05,g],[.05,g],[.05,g+2],[-.05,g+2]],'#d8cdb8',.02);pl.cara([[-1.1,g-.16],[1.1,g-.16],[1.1,g],[-1.1,g]],'#d2ba97',.05)}}
   yield
  }
  if(k.n){const c=centro(e.l),t=y+e.h+2.2;k.rod(c,c,t,t+2.4,.07,'#e9e6dc');const g=borde(r[0],r[1]),p=[-.6,.6].map(u=>[c[0]+g.ux*u,c[1]+g.uz*u]);k.rod(p[0],p[1],t+1.7,t+1.7,.07,'#e9e6dc')}yield
 },
 *naveParroquia(k,e){
  const {f,L,y}=frente(k,e),n=e.puerta?2:3
  for(let i=0;i<n;i++){const a=L*(i+.07)/n,b=L*(i+.93)/n;k.paño(f,a,b,y+.1,2.1,'#d9c79a','solid',.05);k.paño(f,a,b,y+2.2,1.3,vidrio,'glass',.05);k.paño(f,a,b,y+3.5,.26,'#ece8dc','solid',.12);k.paño(f,a,b,y+4.3,1.1,vidrio,'glass',.05)
   if(k.n===2){for(let u=a;u<b;u+=1.1){k.paño(f,u,u+.06,y+2.2,1.3,'#e3dfd2','solid',.08);k.paño(f,u,u+.06,y+4.3,1.1,'#e3dfd2','solid',.08)}}
   if(i===1){k.paño(f,(a+b)/2-1.1,(a+b)/2+1.1,y+.02,2.6,'#4a3326','solid',.1)}yield}
 }
}

// Pisos y rayas en paños de 3,9 m: el terreno de aquí ondula y con los de 7,8 el piso tapaba las rayas a trechos.
export function fino(k){
 if(k.n<2)return k
 const parte=(q,h,c,m)=>{
  for(const t of k.T.ShapeUtils.triangulateShape(q.map(([x,z])=>new k.T.Vector2(x,z)),[])){
   const cola=[t.map(i=>q[i])]
   while(cola.length){
    const p=cola.pop(),l=p.map((a,i)=>len(a,p[(i+1)%3])),j=l.indexOf(max(...l))
    if(l[j]>3.9){const a=p[j],b=p[(j+1)%3],d=p[(j+2)%3],o=mix(a,b,.5);cola.push([a,o,d],[o,b,d]);continue}
    if((p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[1][1]-p[0][1])*(p[2][0]-p[0][0])>0)p.reverse()
    k.b.face(m,p.map(a=>[a[0],h+k.cota(a),a[1]]),c,p.flatMap(([x,z])=>[(x%32)/2,(z%32)/2]))
   }
  }
 }
 return {...k,ground:(q,h,c,m='paving')=>parte(q,h,c,m),strip(a,q,w,h,c,m='paving'){
  const l=len(a,q);if(l<.03)return
  const s=[(a[1]-q[1])*w/l/2,(q[0]-a[0])*w/l/2];parte([[a[0]+s[0],a[1]+s[1]],[q[0]+s[0],q[1]+s[1]],[q[0]-s[0],q[1]-s[1]],[a[0]-s[0],a[1]-s[1]]],h,c,m)
 }}
}

// ---------- Parques ----------
const cerrar=r=>[...r,r[0]]
const dentroDe=(r,[x,z])=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
export function* parque(k0,q){
 const k=fino(k0),{n}=k,blanco='#eef0ec',linea=(r,w,c,h)=>{for(let i=1;i<r.length;i++)k.strip(r[i-1],r[i],w,h,c,'solid',n===2)}
 // Trote perimetral de asfalto rojizo.
 if(q.trote){for(let i=1;i<q.trote.length;i++){k.strip(q.trote[i-1],q.trote[i],2.5,.2,'#a5623f','solid',n>0);if(i%6===5)yield}yield}
 for(const [r,c,h=.205,m='solid'] of q.pisos??[]){k.ground(r,h,c,n?m:'solid',true);yield}
 if(q.pista){
  const {fuera,dentro,c,c2,cordon}=q.pista
  if(cordon){k.ground(cordon,.2,'#d3d2cb','solid',true);yield}
  k.ground(fuera,.215,c,'solid',true);yield;k.ground(dentro,.245,c2,'solid',true);yield
  if(n){linea(cerrar(dentro),n===2?.22:.5,blanco,.285);yield;if(n===2)linea(cerrar(metido(horario(dentro),-(q.pista.via??3)/2)),.08,blanco,.262);yield
   // Aros de juego pintados en el centro.
   if(n===2)for(const [x,z,r] of q.pista.aros??[]){const a=elipse([x,z],r,r,0,16);linea(cerrar(a),.09,'#cfe0ee',.285)}yield}
 }
 for(const [x,z,r,c] of q.manchas??[]){k.ground(elipse([x,z],r,r,0,n===2?16:8),.225,c,'solid',true)}yield
 // Módulos bajos de la zona de patinaje libre: cajones y rampas de concreto.
 for(const [x,z,w,d,h,a] of q.modulos??[]){k.box([x,z],k.altura(x,z)-.3,w,h+.3,d,'#cfc8b6',a);if(n===2)k.box([x,z],k.altura(x,z)+h,w+.04,.04,d+.04,'#8f9290',a)}yield
 if(q.postes)yield* piezas.postes(k,{p:[q.postes[0],[q.postes[0][0]+cos(q.rumbo),q.postes[0][1]+sin(q.rumbo)]],l:q.postes})
 for(const g of q.gradas??[]){
  // Gradería corta con cubierta blanca sobre parales.
  const f=borde(...g.p),L=f.largo,y=k.altura(...mix(...g.p,.5));for(let i=0;i<3;i++)k.prisma(caja(f,0,L,-1.8+i*1.1,1.5),y-.4,.4+.42*(i+1),'#c5c1b5')
  if(n){const a=[desde(f,-.4,-2.4),desde(f,L+.4,-2.4),desde(f,L+.4,2),desde(f,-.4,2)];k.b.face('solid',a.map((p,i)=>k.punto(p,y+(i<2?3.9:3.2))).reverse(),'#eef0ef');k.b.face('solid',a.map((p,i)=>k.punto(p,y+(i<2?3.88:3.18))),'#a7abaa');for(let i=0;i<=round(L/4);i++){const p=desde(f,L*i/round(L/4),1.6);k.rod(p,p,y-.3,y+3.3,.07,'#7d8385')}}yield
 }
}
export const enParque=dentroDe
