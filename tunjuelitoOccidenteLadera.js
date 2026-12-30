// Casas de la ladera de Arborizadora, Sierra Morena, Jerusalén y Potosí: las mismas recetas de ladera, con lo que se ve allá. Una de
// cada cuatro va entera en un color fuerte con marcos claros, otras pintan sólo el primer piso y dejan el bloque arriba, y muchas
// llevan medio piso más atrás, con techo de zinc, y la ropa tendida en la terraza. Así ninguna cuadra queda como un solo bloque.
import {altura} from './relieve.js'
import {celdasLadera} from './tunjuelitoOccidenteLaderaDatos.js'
const {floor,hypot,max,min,abs}=Math
const MIAS=new Set(celdasLadera)
const FUERTES=['#b0344a','#2f6b52','#c08a35','#c46a3c','#3f6f9c','#8f3b38','#cfa24e','#6f9a5a','#7a5a8c','#4f9a9c','#d0b26a','#c98a84'],SUAVES=['#cf9d62','#8fb27a','#7fa8b8','#d8c58a','#c9836a','#b9c0a4','#a7b7c9']
const TELAS=['#ece9e0','#b52f4a','#2f5f8f','#e0b84a','#7aa08a','#c98a9a','#4a4d58']
export const tono=(a,k)=>{const h=Math.imul(a^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export function vestirLadera(q,{pisos,predio,lote}){
 if(q.calle_venecia||q.tipo==='bodega'||q.tipo==='bloque'||!MIAS.has(celdaDe(predio[3][0])))return
 const id=predio[0]
 // Con frente a dos calles de distinta altura, el volado del segundo piso quedaba a la altura de la cabeza en la de arriba.
 if(q.vuelo){const g=predio[3],l=(predio[4]??[]).map(i=>[g[i],g[(i+1)%g.length]]).filter(([a,b])=>a&&b),h=l.map(([a,b])=>[altura(...a),altura(...b),hypot(a[0]-b[0],a[1]-b[1])]);if(h.length){const p=h.reduce((m,e)=>e[2]>m[2]?e:m),y=(p[0]+p[1])/2;if(h.some(e=>max(e[0],e[1])>y+.85))q.vuelo=0}}
 const t=tono(id,101),de=(l,k)=>l[floor(tono(id,k)*l.length)]
 if(t<.24){// Color fuerte en toda la casa y marcos claros.
  const c=de(FUERTES,103);q.tipo='panete';q.alto=['panete',c];q.bajo=tono(id,105)<.6?q.alto:['panete',de(SUAVES,107)];q.abajo=c;q.zocalo=null;q.placa=tono(id,109)<.5?'blanca':'muro';q.recerco='#ece6da';q.fuerte='#ece6da'
 }else if(t<.46){// Primer piso pintado; arriba, el bloque o el ladrillo a la vista.
  const c=de(SUAVES,103);if(q.alto[0]==='panete')q.alto=[tono(id,105)<.6?'bloque':'tolete','#ffffff'];q.bajo=['panete',c];q.abajo=c;q.zocalo=null
 }else if(t<.54){q.bajo=['tableta','#ffffff'];q.alto=['graniplast',de(['#d9d5c8','#c9b79c','#a8aba6'],103)];q.recerco=de(['#3c3e44','#6a4a3a','#ece6da'],105)}
 // Las culatas, que desde las escaleras son media cuadra: revocadas en gris, blanqueadas o del color de la casa, no todas en ladrillo.
 const w=tono(id,107);if(w<.6)q.muro=w<.24?['la_crudo','#ffffff']:w<.38?['cemento','#ffffff']:w<.5?['panete',de(['#d9d5c8','#cfc6b0','#c3c7c4'],109)]:q.alto[0]==='panete'?q.alto:['panete',de(SUAVES,103)]
 if(q.vuelo)q.vuelo*=.65+.7*tono(id,111)
 if(pisos<5&&lote>34&&lote<190&&tono(id,113)<.42){q.atras=.42+tono(id,115)*.22;q.techo='terraza';q.alerito=false;q.cobertizo=false}
}
// Terraza con medio piso atrás. Devuelve true si ya cubrió la casa. Sólo en lotes de cuatro esquinas, para seguir sus linderos.
export function casaLadera({b,n,T,q,ring,principal,techo,col,plano,id,H}){
 if(!q.atras||principal<0||!n||ring.length!==4)return false
 const [A,B,C,D]=[0,1,2,3].map(k=>ring[(principal+k)%4]),G=(t,w)=>[0,1].map(k=>(A[k]*(1-t)+B[k]*t)*(1-w)+(D[k]*(1-t)+C[k]*t)*w)
 for(let k=0,g=0;k<4;k++){const [a,c,e]=[0,1,2].map(m=>ring[(k+m)%4]),x=(c[0]-a[0])*(e[1]-c[1])-(c[1]-a[1])*(e[0]-c[0]);if(!k)g=Math.sign(x);if(x*g<.5)return false}
 const fondo=hypot((C[0]+D[0]-A[0]-B[0])/2,(C[1]+D[1]-A[1]-B[1])/2),ancho=hypot(B[0]-A[0],B[1]-A[1]),i=min(.05,.12/ancho),w0=q.atras,f0=G(i,w0),f1=G(1-i,w0),k0=G(i,.985),k1=G(1-i,.985)
 const L=hypot(f1[0]-f0[0],f1[1]-f0[1]);if(fondo*(1-w0)<1.8||L<2.6)return false
 // Marco del frente del medio piso: s a lo largo, o hacia la calle.
 const u=(f1[0]-f0[0])/L,v=(f1[1]-f0[1])/L,m0=G(.5,0),mf=G(.5,w0),g=Math.sign((m0[0]-mf[0])*v-(m0[1]-mf[1])*u)||1,P=(s,o,y)=>[f0[0]+u*s+v*g*o,H(y),f0[1]+v*s-u*g*o]
 const gris=col('#b9b4a8')
 for(const t of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])){const p=t.map(i=>[ring[i][0],H(techo),ring[i][1]]);if((p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0])>0)p.reverse();plano('plancha',p,gris,p.flatMap(e=>[(e[0]-f0[0])*u+(e[2]-f0[1])*v,(e[2]-f0[1])*u-(e[0]-f0[0])*v]))}
 const alto=2.3+tono(id,117)*.3,m=tono(id,119)<.55?['bloque',col('#ffffff')]:[q.alto[0],col(q.alto[1])],y0=techo,y1=techo+alto
 const muro=(a,e)=>{const l=hypot(e[0]-a[0],e[1]-a[1]),p=[[a[0],H(y0),a[1]],[a[0],H(y1),a[1]],[e[0],H(y1),e[1]],[e[0],H(y0),e[1]]],t=[[0,0],[0,alto],[l,alto],[l,0]];if(g<0){p.reverse();t.reverse()}plano(m[0],p,m[1],t.flat())}
 muro(f0,f1);muro(f1,k1);muro(k1,k0);muro(k0,f0)
 // Techo de zinc o de placa, con su alero hacia el frente.
 const zinc=tono(id,121)<.72,c=col(zinc?q.lona??'#e6e6e2':'#c9c4b8'),hy=y1+(zinc?.42:.04),a0=P(-.05,.45,y1),a1=P(L+.05,.45,y1),hondo=hypot(k0[0]-f0[0],k0[1]-f0[1])+.45
 const tapa=[a0,[k0[0],H(hy),k0[1]],[k1[0],H(hy),k1[1]],a1],uv=[[0,0],[0,hondo],[L,hondo],[L,0]];if(g<0){tapa.reverse();uv.reverse()}plano(zinc?'zinc':'plancha',tapa,c,uv.flat())
 if(n<2)return true
 plano(zinc?'zinc':'plancha',[...tapa].reverse().map(p=>[p[0],p[1]-.03,p[2]]),col('#77756f'),[...uv].reverse().flat())
 const S=(a,e,l,h,co,o)=>{const p=[P(a,o,y0+l),P(a,o,y0+h),P(e,o,y0+h),P(e,o,y0+l)];b.face('solid',g<0?p.reverse():p,col(co))},W=min(1.5,L*.36),x=L*.32
 S(x-W/2-.07,x+W/2+.07,.83,2.02,'#e4ddcb',.02);S(x-W/2,x+W/2,.9,1.95,'#39444a',.032);S(x-.025,x+.025,.9,1.95,'#e4ddcb',.042);if(L>3.6)S(L*.72-.42,L*.72+.42,.02,2.02,['#6b2f22','#3f5f80','#4a4d50'][id%3],.03)
 // Ropa tendida de un muro al otro.
 const patio=fondo*w0
 if(tono(id,123)<.55&&patio>2.1){const d=patio*.5,y=y0+1.85,a=.5,e=L-.5,M=max(2,floor((e-a)/.72));for(const s of [a,e])b.rod('solid','#6d7376',P(s,d,y0),P(s,d,y+.05),.025,.025,4);b.rod('solid','#d9d9d4',P(a,d,y),P(e,d,y),.008,.008,3)
  for(let i=0;i<M;i++){if(tono(id,130+i)<.22)continue;const s=a+(i+.5)*(e-a)/M,w=.2+tono(id,140+i)*.12,h=.5+tono(id,150+i)*.45,f=[P(s-w,d,y-h),P(s-w,d,y),P(s+w,d,y),P(s+w,d,y-h)],co=col(TELAS[floor(tono(id,160+i)*TELAS.length)]);b.face('solid',f,co);b.face('solid',[...f].reverse(),co)}}
 else if(tono(id,125)<.6){const p=P(L*.78,max(.6,patio*.45),y0),f=tono(id,127)<.6?0x24262a:0x2f62a0;b.rod('solid',f,p,[p[0],p[1]+1.05,p[2]],.5,.46,8);b.rod('solid',f,[p[0],p[1]+1.05,p[2]],[p[0],p[1]+1.2,p[2]],.46,.15,8)}
 return true
}
// Donde la calle de atrás pasa por encima del techo, un pretil de bloque: sin él se chocaba contra una azotea que quedaba a ras del suelo.
// Y donde el costado baja más que el techo del vecino, el muro que faltaba: se veía el hueco por debajo de la casa.
function pretil({n,q:casa,ring,frentes,principal,piso,techo,altura,col,plano,H}){
 if(!n||principal<0)return
 const N=ring.length,c=col('#ffffff')
 // casasPopulares.js deja sin choque lo que queda bajo tierra, midiendo con el techo plano; aquí el techo sube con el cerro o hay pretil.
 const giro=Math.sign(ring.reduce((s,[x,z],i)=>{const [X,Z]=ring[(i+1)%N];return s+x*Z-X*z},0))
 const hundida=ring.some(([x,z])=>altura(x,z)-piso>techo-.35)
 for(let i=0;i<N;i++){
  if(i===principal)continue
  const a=ring[i],b=ring[(i+1)%N],L=hypot(b[0]-a[0],b[1]-a[1]),h0=altura(...a)-piso,h1=altura(...b)-piso;if(L<.6)continue
  if(hundida)casa.solidos?.push([(a[0]+b[0])/2-(b[1]-a[1])/L*.25*giro,(a[1]+b[1])/2+(b[0]-a[0])/L*.25*giro,L,.5,Math.atan2(b[1]-a[1],b[0]-a[0])])
  if(!frentes.includes(i)&&(abs(h0-h1)>1.3||min(h0,h1)<-1.3)){const u=(b[0]-a[0])/L*.015,v=(b[1]-a[1])/L*.015,A=[a[0]-v,a[1]+u],B=[b[0]-v,b[1]+u],l0=min(h0-.4,techo-.3),l1=min(h1-.4,techo-.3),t=techo-.05;plano('bloque',[[A[0],H(l0),A[1]],[A[0],H(t),A[1]],[B[0],H(t),B[1]],[B[0],H(l1),B[1]]],col('#e4ddd2'),[0,l0,0,t,L,t,L,l1])}
  if(max(h0,h1)<techo-1.2)continue
  const y=min(techo-.2,h0-.3,h1-.3),t0=max(techo+.24,h0+1.1),t1=max(techo+.24,h1+1.1),q=[[a[0],H(y),a[1]],[a[0],H(t0),a[1]],[b[0],H(t1),b[1]],[b[0],H(y),b[1]]],uv=[0,y,0,t0,L,t1,L,y]
  plano('bloque',q,c,uv);plano('bloque',[...q].reverse(),c,[L,y,L,t1,0,t0,0,y])
 }
}
export const conLadera=B=>({...B,vestir:(q,o)=>{B.vestir?.(q,o);vestirLadera(q,o)},casa:c=>{if(MIAS.has(celdaDe(c.ring[0])))pretil(c);return B.casa?.(c)===true||casaLadera(c)}})
