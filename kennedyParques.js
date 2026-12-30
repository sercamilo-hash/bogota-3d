// Parque Metropolitano Timiza y Parque Villa del Río, y los patios de las supermanzanas de Kennedy que salían en losa gris:
// prado, parqueaderos y plazoletas. Trazos en kennedyParquesDatos.js (source/kennedy/datos.py).
import * as D from './kennedyParquesDatos.js'
import {tools} from './parquesSalitre.js'
import {dibujarParques} from './parques.js'
import {planta,rect,cara,tapa,dentroDe,escribe,lad,con,sol,vid} from './clinicasPiezas.js'
import {masa,letras} from './hospitalesNorte.js'
import {cargarPagina} from './relieve.js'
const {hypot,floor,ceil,round,max,min,cos,sin,atan2,PI,abs}=Math
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const largo=(a,b)=>hypot(b[0]-a[0],b[1]-a[1]),mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],medio=r=>[0,1].map(k=>r.reduce((s,q)=>s+q[k],0)/r.length)
const dentro=(x,z,r)=>dentroDe(x,z,r)
export const celdasKennedyParques='-24_40 -24_41 -25_40 -25_41 -25_45 -26_45 -25_46 -26_46 -25_47 -26_47 -27_46 -27_47 -26_48 -27_48 -27_42 -29_42 -29_43 -29_44 -30_44 -26_50 -27_49 -27_50 -26_39 -25_39 -27_38 -28_39 -28_42'.split(' ')
// La 73 y sus paralelas llevan la ciclorruta sobre la calzada: con las losas del barrio debajo, a un milímetro, parpadeaban.
export const celdasCiclocalle='-24_37 -24_38 -24_39 -24_40 -24_41 -25_38 -25_42 -25_43 -25_44 -27_42'.split(' ')
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
// Recorta un anillo al cuadro de la celda (Sutherland y Hodgman).
function recortar(r,id){
 const [i,j]=id.split('_').map(Number),x0=i*256-128,z0=j*256-243
 for(const [e,v,s] of [[0,x0,1],[0,x0+256,-1],[1,z0,1],[1,z0+256,-1]]){
  const o=[];r.forEach((a,k)=>{const b=r[(k+1)%r.length],A=(a[e]-v)*s>=0,B=(b[e]-v)*s>=0;if(A)o.push(a);if(A!==B)o.push(mezcla(a,b,(v-a[e])/(b[e]-a[e])))});r=o
 }
 return r.map(p=>[...p])
}
// ---------- Datos de la celda: qué sale y qué entra ----------
// La zona deportiva de Timiza: aquí el mapa traía canchas sueltas de pasto y ahora va lo que hay.
const deporte=[[-6888,11690],[-6792,11604],[-6680,11540],[-6600,11538],[-6555,11600],[-6440,11668],[-6386,11725],[-6392,11765],[-6470,11782],[-6560,11865],[-6640,11885],[-6705,11850],[-6740,11812],[-6790,11800]]
const disco=(c,r,N=24)=>Array.from({length:N},(_,i)=>[c[0]+r*cos(i*2*PI/N),c[1]+r*sin(i*2*PI/N)])
const elipseDe=([c,a,b])=>{const A=largo(c,a),B=largo(c,b),g=atan2(a[1]-c[1],a[0]-c[0]);return (k,N=28)=>Array.from({length:N},(_,i)=>{const t=i*2*PI/N,u=A*k*cos(t),v=B*k*sin(t);return [c[0]+u*cos(g)-v*sin(g),c[1]+u*sin(g)+v*cos(g)]})}
const juegosGrandes=elipseDe(D.elipse)
// Donde no va un árbol.
const libres=[...D.futbol,...D.tenis,...D.basket,D.patinExt,D.bmx,D.campo,disco(D.circular,21),juegosGrandes(1),D.blanco,...D.villaCanchas,disco(D.villaAgua,18),disco(D.villaGimnasio,15.5),...D.villaAlameda,...D.plazas,...D.patios.filter(p=>p[0]).map(p=>p[1])]
const aLinea=(x,z,l)=>{let m=1e9;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=min(m,hypot(x-a-t*u,z-b-t*v))}return m}
// Media alameda: ancha hasta el patinódromo y más angosta donde la Carrera 73 va pegada.
const ANCHO=9.4,ANGOSTA=7,enAlameda=(x,z,m=0)=>aLinea(x,z,D.alameda)<ANCHO+m||aLinea(x,z,D.alamedaSur)<ANGOSTA+m
const estorba=(x,z)=>libres.some(r=>dentro(x,z,r))||aLinea(x,z,D.pista)<41||enAlameda(x,z,-1)||aLinea(x,z,D.villaLadrillo)<2.2||D.orilla.some(l=>aLinea(x,z,l)<.8)
export function arboladoOnce(id,d){
 if(celdasCiclocalle.includes(id)){const ciclos=d[2].filter(q=>q[0]===7).map(q=>q[1]);d[0].asfalto??=(x,z)=>ciclos.some(l=>aLinea(x,z,l)<7)}
 if(d[2].some(q=>q[3]==='kennedy'))return
 const [i,j]=id.split('_').map(Number)
 if(i<=-25&&j>=45&&j<=47)d[2]=d[2].filter(([t,r])=>!((t===4||t===5)&&r.length>2&&(q=>dentro(...q,deporte))(medio(r))))
 // Los senderos y plazoletas del mapa que corren por dentro de la alameda y las plazas de ladrillo salían encima como franjas grises.
 const ladrillo=(x,z)=>enAlameda(x,z,1)||[D.plazaNorte,...D.ladrillo,D.media,...D.villaAlameda].some(r=>dentro(x,z,r))
 const tapado=(x,z)=>ladrillo(x,z)||[D.patinExt,D.bmx,...D.futbol,...D.tenis,...D.basket].some(r=>[[0,0],[2.6,0],[-2.6,0],[0,2.6],[0,-2.6]].some(([a,b])=>dentro(x+a,z+b,r)))
 if(i<=-25&&i>=-27&&j>=45&&j<=50)d[2]=d[2].flatMap(q=>{
  const [t,r,...e]=q;if(t===5)return enAlameda(...medio(r),5)?[]:[q];if(t!==6&&t!==8)return [q]
  // Los tramos libres siguen; el resto se corta cada cuatro metros.
  const sale=[];let va=null,corte=false
  for(let k=1;k<r.length;k++){const N=ceil(largo(r[k-1],r[k])/4)||1;for(let u=0;u<N;u++){
   if(tapado(...mezcla(r[k-1],r[k],(u+.5)/N))){corte=true;va=null;continue}
   const A=mezcla(r[k-1],r[k],u/N),B=mezcla(r[k-1],r[k],(u+1)/N);if(!va)sale.push(va=[A,B]);else if(u)va[va.length-1]=B;else va.push(B)
  }}
  return corte?sale.filter(l=>largo(l[0],l.at(-1))>5).map(l=>[t,l,...e]):[q]
 })
 d[2].push([1,[],'mapa','kennedy'])
 if(paseosKennedy[id])d.paseos=(d.paseos??[]).concat(paseosKennedy[id])
 // La pista de atletismo y la vuelta al lago entran como sendero que no se dibuja: por ahí trota la gente (deportistas.js).
 if(id==='-26_46')d[2].push([6,[...ovalo(D.pista,33.2,10),ovalo(D.pista,33.2,10)[0]],'mapa','kennedy'])
 if(j===46||j===47)for(const q of [D.sendaLago]){let va=[];for(const p of q){if(celdaDe(...p)===id)va.push([...p]);else{if(va.length>2)d[2].push([6,va,'mapa','kennedy']);va=[]}}if(va.length>2)d[2].push([6,va,'mapa','kennedy'])}
 const suelo=(r,piso)=>{const q=recortar(r,id);if(q.length>2)d[2].push(piso?[5,q,piso]:[1,q])}
 suelo(deporte);for(const [piso,r] of D.patios)suelo(r,piso)
 d[3]=d[3].filter(([x,z])=>!(estorba(x,z)&&!dentro(x,z,[[-7600,10900],[-6000,10900],[-6000,9900],[-7600,9900]])))
 const pon=(l,h,v,perfil)=>{for(const [k,[x,z]] of l.entries())if(celdaDe(x,z)===id&&!estorba(x,z)&&!d[1].some(p=>dentro(x,z,p[3]))&&!d[3].some(q=>hypot(q[0]-x,q[1]-z)<3.4))d[3].push([x,z,h+(k*7%5)*.45,k*3%6,perfil[k%perfil.length]])}
 // En la alameda la hilera va por el borde: se corre afuera del ladrillo.
 pon(D.copasAlameda.map(([x,z])=>{for(let n=0;n<12&&estorba(x,z);n++){x-=.98;z+=.2}return [x,z]}),6.4,0,[1,6,8])
 pon(D.separadores.flatMap(l=>l.filter((p,i)=>i%5===2&&p[2]>.9)),5.2,4,[8,1,12]);pon(D.copasPatios,8,5,[1,6,3,8]);pon(D.copasMacarena,4.6,3,[13,12,8]);pon(D.copas,7.5,1,[2,6,3,1]);pon(D.villaCopas.filter((_,k)=>k%3===0).map(p=>p),5,2,[8,12])
}
// ---------- Por dónde camina la gente ----------
// Tramos de paseo que recorre vida.js con sus figuras y sus topes: van a la altura del piso del parque. A lo más ocho por celda.
const PASO=.17,paralela=(l,o)=>l.slice(1).map((b,i)=>{const a=l[i],L=largo(a,b),u=-(b[1]-a[1])/L*o,v=(b[0]-a[0])/L*o;return [[a[0]+u,a[1]+v],[b[0]+u,b[1]+v]]})
const rutas=[...paralela(D.alameda,1.1),...paralela(D.alameda,-1.1).map(r=>r.reverse()),...paralela(D.alamedaSur,3),...paralela(D.alamedaSur,-3).map(r=>r.reverse()),...paralela(D.sendaLago,0),
 ...paralela(D.villaEje,0),...paralela(D.villaLadrillo,.2),...D.villaAlameda.flatMap(([a,b,c,e])=>[[mezcla(a,b,.25),mezcla(e,c,.25)],[mezcla(e,c,.75),mezcla(a,b,.75)]]),
 ((a,b)=>[a,mezcla(a,b,.8)])(mezcla(...D.macarena[0].slice(0,2),.5),mezcla(...D.macarena[0].slice(2),.5)),[medio(D.macarena[1]),medio(D.macarena[2])],[medio(D.macarena[3]),medio(D.macarena[0])]]
export const paseosKennedy={}
for(const [a,b] of rutas){ // se parten por celda; los cortos no llevan a nadie
 const L=largo(a,b),N=max(1,ceil(L/30));for(let k=0;k<N;k++){const r=[mezcla(a,b,k/N),mezcla(a,b,(k+1)/N)];if(L/N<14)continue;const id=celdaDe(...mezcla(...r,.5)),l=paseosKennedy[id]??=[];if(l.length<8){r.pisos=[PASO];l.push(r)}}
}
// ---------- Suelos ----------
// El material liso devuelve al mediodía más luz de la que se le da: los tonos de la aérea se rebajan.
const guardados=new Map(),real=(c,f=.42)=>{const k=c+f;if(!guardados.has(k))guardados.set(k,'#'+[1,3,5].map(i=>{let v=parseInt(c.slice(i,i+2),16)/255;v=(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)*f;return round((v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055)*255).toString(16).padStart(2,'0')}).join(''));return guardados.get(k)}
const LADRILLO='#c4b0a4',CLARA='#cfcabf',CINTA='#ddd3c6'
function suelos(k,n){
 const {cota}=tools(k.b,k.altura,k.T,n),tope=n===2?7.6:n?12:64,alza=n===1?.03:0
 const cara=(m,p,h,c)=>k.b.face(m,p.map(([x,z])=>[x,h+alza+(n?cota([x,z]):.02),z]),c,p.flatMap(([x,z])=>[(x+6600)/2,(z-11800)/2]))
 const piso=(r,h,c,m='solid')=>{
  for(const t of k.T.ShapeUtils.triangulateShape(r.map(q=>new k.T.Vector2(...q)),[])){
   const p=t.map(i=>r[i]);if((p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[1][1]-p[0][1])*(p[2][0]-p[0][0])>0)p.reverse()
   const cola=[p];while(cola.length){
    const q=cola.pop(),l=[0,1,2].map(i=>largo(q[i],q[(i+1)%3])),j=l.indexOf(max(...l))
    if(l[j]>tope){const A=q[j],B=q[(j+1)%3],C=q[(j+2)%3],M=mezcla(A,B,.5);cola.push([A,M,C],[M,B,C])}else cara(m,q,h,c)
   }
  }
 }
 const raya=(a,b,w,h,c,m='solid')=>{
  const L=largo(a,b);if(L<.05)return
  const N=ceil(L/tope),u=[(b[0]-a[0])/L*w/2,(b[1]-a[1])/L*w/2]
  for(let i=0;i<N;i++){const A=mezcla(a,b,i/N),B=mezcla(a,b,(i+1)/N);cara(m,[[A[0]-u[1],A[1]+u[0]],[B[0]-u[1],B[1]+u[0]],[B[0]+u[1],B[1]-u[0]],[A[0]+u[1],A[1]-u[0]]],h,c)}
 }
 // Cinta con ingletes a lo largo de una línea, entre dos distancias a su eje.
 const cinta=(l,d0,d1,h,c,m='solid',cerrada=false,filtro)=>{
  // Una franja ancha se parte también a lo ancho: de una pieza, el prado asomaba por el medio donde el terreno se comba.
  if(n&&abs(d1-d0)>6.5){const N=ceil(abs(d1-d0)/5);for(let i=0;i<N;i++)cinta(l,d0+(d1-d0)*i/N,d0+(d1-d0)*(i+1)/N,h,c,m,cerrada,filtro);return}
  const N=l.length,nor=l.map((p,i)=>{const a=l[cerrada?(i+N-1)%N:max(0,i-1)],b=l[cerrada?(i+1)%N:min(N-1,i+1)],L=largo(a,b)||1;return [-(b[1]-a[1])/L,(b[0]-a[0])/L]}),en=(i,d)=>[l[i][0]+nor[i][0]*d,l[i][1]+nor[i][1]*d]
  for(let i=0;i<N-(cerrada?0:1);i++){
   const j=(i+1)%N,P=ceil(largo(l[i],l[j])/tope),A=[en(i,d0),en(j,d0)],B=[en(i,d1),en(j,d1)]
   for(let q=0;q<P;q++){const v=[mezcla(...A,q/P),mezcla(...A,(q+1)/P),mezcla(...B,(q+1)/P),mezcla(...B,q/P)];if(filtro&&!filtro(...medio(v)))continue;if((v[1][0]-v[0][0])*(v[2][1]-v[0][1])-(v[1][1]-v[0][1])*(v[2][0]-v[0][0])>0)v.reverse();cara(m,v,h,c)}
  }
 }
 return {piso,raya,cinta,cara}
}
// Óvalo de lados rectos: eje de a a b y radio r.
export function ovalo([a,b],r,N=12){const g=atan2(b[1]-a[1],b[0]-a[0]),q=[];for(const [c,s] of [[b,-PI/2],[a,PI/2]])for(let i=0;i<=N;i++){const t=g+s+PI*i/N;q.push([c[0]+r*cos(t),c[1]+r*sin(t)])}return q}
const varilla=(k,c,p,q,r,N=5)=>k.b.rod('solid',c,p,q,r,r,N)
function* cancha(k,S,tipo,r,n){
 const [a,b,c,d]=r,W=largo(a,b),L=largo(b,c),P=(u,v)=>mezcla(mezcla(a,b,u),mezcla(d,c,u),v),M=(x,y)=>P(.5+x/W,y/L),linea=real('#e6e6de',.55),y0=.215
 const caja=(x0,x1,z0,z1,w=.09)=>{const q=[M(x0,z0),M(x1,z0),M(x1,z1),M(x0,z1)];for(let i=0;i<4;i++)S.raya(q[i],q[(i+1)%4],w,y0,linea)}
 const anillo=(x,y,R,N,w,a0=0,a1=2*PI)=>{let p=null;for(let i=0;i<=N;i++){const t=a0+(a1-a0)*i/N,q=M(x+R*cos(t),y+R*sin(t));if(p)S.raya(p,q,w,y0,linea);p=q}}
 const palo=(q,h)=>varilla(k,'#e9e9e4',[q[0],.15,q[1]],[q[0],.17+h,q[1]],.06)
 if(tipo==='sintetica'){
  const F=n===2?max(6,round(L/9)):1;for(let i=0;i<F;i++)S.piso([P(0,i/F),P(1,i/F),P(1,(i+1)/F),P(0,(i+1)/F)],.172,i%2?'#5f9a63':'#56905b','grass')
  if(!n)return;yield
  const G=L>70,m=G?3:1.6,X=W/2-m;caja(-X,X,m,L-m,.12);S.raya(M(-X,L/2),M(X,L/2),.12,y0,linea);if(n<2)return
  anillo(0,L/2,G?9.15:4,G?26:16,.12)
  for(const [y,s] of [[m,1],[L-m,-1]]){
   caja(-(G?18:7),G?18:7,min(y,y+s*(G?15:7)),max(y,y+s*(G?15:7)),.1);if(G)caja(-8,8,min(y,y+s*5.5),max(y,y+s*5.5),.1)
   const w=G?3.66:2.2,h=G?2.44:2,A=M(-w,y),B=M(w,y);palo(A,h);palo(B,h);varilla(k,'#e9e9e4',[A[0],.17+h,A[1]],[B[0],.17+h,B[1]],.06)
  }
  return
 }
 const [borde,tono]=tipo==='tenis'?['#5f7f8c','#3f6f94']:tipo==='gris'?['#7f8a88','#6d7a78']:['#8d6a58','#6e4a40'],m=tipo==='tenis'?1.6:.9
 S.piso(r,.17,real(borde));if(!n)return
 S.piso([M(-W/2+m,m),M(W/2-m,m),M(W/2-m,L-m),M(-W/2+m,L-m)],.178,real(tono));if(n<2)return;yield
 caja(-W/2+m,W/2-m,m,L-m)
 if(tipo==='tenis'){
  S.raya(M(-W/2+m,L*.27),M(W/2-m,L*.27),.08,y0,linea);S.raya(M(-W/2+m,L*.73),M(W/2-m,L*.73),.08,y0,linea);S.raya(M(0,L*.27),M(0,L*.73),.08,y0,linea)
  const A=M(-W/2+.5,L/2),B=M(W/2-.5,L/2);for(const q of [A,B])varilla(k,'#3a3f42',[q[0],.1,q[1]],[q[0],1.24,q[1]],.05)
  const V=(q,y)=>[q[0],y,q[1]],red=[V(A,.24),V(B,.24),V(B,1.18),V(A,1.18)];k.b.face('solid',red,'#7d8587');k.b.face('solid',[...red].reverse(),'#7d8587')
  return
 }
 S.raya(M(-W/2+m,L/2),M(W/2-m,L/2),.08,y0,linea);anillo(0,L/2,1.8,12,.08)
 for(const [y,s] of [[m,1],[L-m,-1]]){
  anillo(0,y,min(5.6,W/2-m-.3),12,.08,s>0?0:PI,s>0?PI:2*PI);caja(-1.9,1.9,min(y,y+s*4.6),max(y,y+s*4.6))
  const [x,z]=M(0,y-s*.35),[X,Z]=M(0,y+s*.75),c1=(b[0]-a[0])/W,s1=(b[1]-a[1])/W;varilla(k,'#33507f',[x,.1,z],[x,3.2,z],.09,6);varilla(k,'#33507f',[x,3.1,z],[X,3.35,Z],.06)
  const T=(u,y)=>[X+c1*u,.17+y,Z+s1*u],tab=[T(-.9,2.8),T(.9,2.8),T(.9,3.85),T(-.9,3.85)];k.b.face('solid',tab,'#e4e6e6');k.b.face('solid',[...tab].reverse(),'#e4e6e6')
 }
}
// ---------- Lo que se levanta del piso ----------
// Graderías: [centro del lado largo de abajo, largo, fondo, rumbo]. Cinco hileras de concreto contra la pista.
const gradas=D.gradas.map(([a,b],i)=>({c:mezcla(a,b,.5),L:largo(a,b)-3,F:i?3.6:5.4,g:atan2(b[1]-a[1],b[0]-a[0]),lado:i?-1:1}))
// Carpas de comida del costado norte de la alameda, sobre la plaza de entrada.
export const carpas=[[.0,'#c9382f'],[.12,'#d9a62e'],[.24,'#cf6a2a'],[.36,'#2f62a8'],[.48,'#2f7f4d'],[.6,'#c9382f'],[.72,'#d9a62e']].map(([t,c],i)=>{const p=mezcla([-6640,11600],[-6684,11690],t);return [p[0]+(i%2?-5.4:5),p[1]+(i%2?2:-1.6),c]})
// Depósitos blancos sobre patas junto a la plazoleta redonda: el parque infantil de tubos.
const tubos=[[-9,-6],[-14,2],[-6,-13]].map(([x,z])=>[D.circulo[0]+x*1.15,D.circulo[1]+z*1.15])
const casetas=D.casetas.map(p=>({p,L:11,F:4.2,g:.93}))
const bancas=[];for(const [l,m] of [[D.alameda,ANCHO],[D.alamedaSur,ANGOSTA]])for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],L=largo(a,b),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L;for(let s=12;s<L-6;s+=24)bancas.push([a[0]+u*s+v*(m-1.6),a[1]+v*s-u*(m-1.6),atan2(v,u),'banca'],[a[0]+u*(s+9)+v*(m-.9),a[1]+v*(s+9)-u*(m-.9),atan2(v,u),'luz'])}
for(const r of D.villaAlameda){const [a,b,c,e]=r,L=largo(b,c),W=largo(a,b);for(let s=6;s<L-5;s+=13)for(const [p,q,P,Q] of [[b,c,a,e],[a,e,b,c]]){const o=mezcla(p,q,s/L),h=mezcla(P,Q,s/L),m=mezcla(o,h,2/W);bancas.push([...m,atan2(-(h[0]-o[0]),h[1]-o[1]),'banca'])}}
const canecas=D.orilla.flatMap(l=>l.filter((_,i)=>i%3===1).map(([x,z])=>[x-1.6,z-2.2,0,'cesta']))
const enPie=(x,z)=>!libres.some(r=>!D.villaAlameda.includes(r)&&[[0,0],[2,0],[-2,0],[0,2],[0,-2]].some(([a,b])=>dentro(x+a,z+b,r)))
const muebles=[...D.bancasMacarena.map((p,i)=>{const [x,z]=medio(D.macarena[0]),g=[0,1,2,3].map(k=>-1.305+k*PI/2).reduce((m,a)=>{const e=-sin(a)*(x-p[0])+cos(a)*(z-p[1]);return e>m[0]?[e,a]:m},[-1e9,0])[1];return [...p,g,i%3===2?'luz':'banca']}),...bancas,...canecas].filter(([x,z])=>enPie(x,z))
// Predios del parque y del centro comunitario que cambian de cara: [muro, material, techo, alto].
const vestidos={2207917625:[0xa9603f,lad,0x8d5145,4.2],2207917626:[0xa9603f,lad,0x8d5145,4.2],2207467010:[0xb9b6ab,con,0x7e8a8e,3.6],2207467008:[0x8b897f,con,0x8d8f8c,3.6],
 2207036928:[0xc58670,con,0xe6e6e0,6],2207036929:[0xc58670,con,0xe6e6e0,6],2207036930:[0x9d5f49,lad,0xe6e6e0,6.4],2207036931:[0xc58670,con,0xe6e6e0,6],2207041024:[0xc58670,con,0xe6e6e0,6],2207041025:[0xc58670,con,0xe6e6e0,6],2207041026:[0xc58670,con,0xe6e6e0,6]}
const BLANCO=2207917627,super2=new Set(D.bloques.super2),celulas=new Set(D.bloques.timiza)
export const sustituye=id=>id===BLANCO||id in vestidos||super2.has(id)||celulas.has(id)
// Supermanzana 2: cuatro pisos de ladrillo con fajas de ventana de marco blanco entre machones, filo verde en cada losa y
// culatas ciegas. Células de Timiza: cinco pisos, ventana corrida de rejilla clara, antepechos rojos en las caras cortas y
// bajantes verdes en las esquinas.
function bloque(C,r,timiza){
 const h=timiza?2.55:2.7,P=timiza?5:4,H=P*h+(timiza?.7:.5),LAD=timiza?0x9a6048:0xb27a5a,giro=r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0)<0
 masa(C,r,-.4,H,[lad,LAD],null,'f',f=>{
  if(f.L<2.2)return
  if(timiza){
   if(f.L<5.2)for(let j=0;j<P;j++){const x=f.L/2-.5,y=j*h;f.pa(sol,0x8c3f3c,x,y+.25,1,.8,.03);f.pa(sol,0xcfcfc8,x-.05,y+1.05,1.1,1.2,.03);f.pa(vid,[0x3d484f,0x56636a][(j+round(f.L*5))%2],x+.04,y+1.12,.92,1.06,.05)}
   else for(let j=0;j<P;j++){const y=j*h+1.1,w=f.L-1.1,N=round(w/.95);f.pa(sol,0xd5d5ce,.5,y-.05,w+.1,1.05,.03);f.pa(vid,0x46535a,.55,y,w,.95,.045);if(j<3)for(let i=1;i<N;i++)f.pa(sol,0xd5d5ce,.55+w*i/N-.03,y,.06,.95,.06)}
   f.cu(sol,0x3f5f4c,.06,0,.11,H,0,.12)
  }else{
   for(let j=1;j<=P;j++)f.pa(sol,0x3f6b52,0,j*h-.1,f.L,.16,.035)
   if(f.L<6.4){if(f.L>3.4)for(let j=0;j<P;j++){f.pa(sol,0xdededa,f.L/2-.55,j*h+.95,1.1,1.25,.03);f.pa(vid,0x46535a,f.L/2-.48,j*h+1.02,.96,1.11,.045)}return}
   const N=max(2,round(f.L/3.7)),e=f.L/N;for(let i=0;i<N;i++)for(let j=0;j<P;j++){const x=i*e+.42,w=e-.84,y=j*h+.85;f.pa(sol,0xdededa,x,y,w,1.5,.03);f.pa(vid,[0x4b585f,0x5e6b71,0x3f4b52][(i*3+j)%3],x+.07,y+.5,w-.14,.93,.045);f.pa(sol,0xdededa,x+w/2-.03,y+.5,.06,.93,.055)}
  }
 })
 tapa(C,r,H+.02,con,timiza?0x9b9992:0xb9bab5)
 if(C.n)for(let i=0;i<r.length;i++){const a=r[i],e=r[(i+1)%r.length],k=giro?cara(C,a,e):cara(C,e,a);k.pa(sol,timiza?0x4b4a46:0x3f6b52,-.1,H-.2,k.L+.2,.26,.12)}
}
function* bloquesDe(k,n,d){for(const p of d[1]){const t=celulas.has(p[0]);if(t||super2.has(p[0])){bloque({b:k.b,T:k.T,n,altura:k.altura,base:k.altura(...p[3][0])},p[3],t);yield}}}
export const huellasCentro=id=>id===BLANCO?[D.blanco]:undefined
export function murosInstitucionales(id,poner){
 const pon=(x,z,w,l,a=0)=>{if(celdaDe(x,z)===id)poner(x,z,w,l,a)}
 for(const q of gradas){const N=8;for(let i=0;i<N;i++){const s=(i+.5)/N*q.L-q.L/2;pon(q.c[0]+cos(q.g)*s,q.c[1]+sin(q.g)*s,q.L/N,q.F,q.g)}}
 for(const [x,z] of carpas)for(const [a,b] of [[-1.4,-1.4],[1.4,-1.4],[1.4,1.4],[-1.4,1.4]])pon(x+a,z+b,.14,.14);for(const [x,z] of carpas)pon(x,z,1.9,.8,.4)
 for(const [x,z] of tubos)pon(x,z,2.4,2.4);for(const {p,L,F,g} of casetas)pon(...p,L,F,g)
 for(const [x,z,a,t] of muebles)t==='banca'?pon(x,z,1.75,.62,a):pon(x,z,t==='luz'?.2:.42,t==='luz'?.2:.42)
 const tramo=(l,g)=>{for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],L=largo(a,b),N=ceil(L/40);for(let k=0;k<N;k++)pon(...mezcla(a,b,(k+.5)/N),L/N,g,atan2(b[1]-a[1],b[0]-a[0]))}}
 if(celdaDe(...D.reloj)===id)poner(...D.reloj,.22,.22,0)
 for(const l of D.orilla)tramo(l,.14);for(const l of D.cerca)tramo(l,.34)
 for(const r of [...D.basket,...D.villaCanchas]){const [a,b,c,d]=r,f=mezcla(a,b,.5),h=mezcla(d,c,.5),L=largo(f,h);for(const t of [.55/L,1-.55/L])pon(...mezcla(f,h,t),.24,.24)}
 for(const r of D.tenis){const [a,b,c,d]=r;const p=mezcla(mezcla(a,d,.5),mezcla(b,c,.5),.5);pon(...p,largo(a,b)-1,.14,atan2(b[1]-a[1],b[0]-a[0]))}
 for(const r of D.futbol){const [a,b,c,d]=r,W=largo(a,b),L=largo(b,c),G=L>70,m=(G?3:1.6)/L,w=(G?3.66:2.2)/W;for(const y of [m,1-m])for(const x of [.5-w,.5+w])pon(...mezcla(mezcla(a,b,x),mezcla(d,c,x),y),.16,.16)}
 for(const [x,z,w,t] of juegos){const l={domo:w*.9,torre:1.9,hongo:.5,chorro:.3}[t];pon(x,z,l,l)}
}
// Juegos: [x, z, ancho que estorba, tipo, color].
const juegos=[[...D.charcas[0],3,'domo',0x3f7fae],[...D.charcas[1],3.4,'torre',0xc9543a],[D.elipse[0][0]-6,D.elipse[0][1]-8,3.4,'torre',0xd29a2e],[D.elipse[0][0]+5,D.elipse[0][1]+3,3,'domo',0xb9477a],[D.elipse[0][0]-1,D.elipse[0][1]+15,2.6,'domo',0x3f8f62],[D.villaAgua[0],D.villaAgua[1],3,'hongo',0x2f7fb5],[D.villaAgua[0]-8,D.villaAgua[1]+4,1.2,'chorro',0xd8a13a],[D.villaAgua[0]+7,D.villaAgua[1]+6,1.2,'chorro',0xc9543a],[D.villaAgua[0]+3,D.villaAgua[1]-9,1.2,'chorro',0x3f8f62]]
function juego({b},n,[x,z,w,tipo,c]){
 if(!n)return
 if(tipo==='domo'){const N=n===2?8:5;for(let i=0;i<N;i++){const t=i*2*PI/N,q=(i+1)*2*PI/N,r=w/2,P=(a,R,y)=>[x+R*cos(a),y,z+R*sin(a)];b.rod('solid',c,P(t,r,.1),P(t,r*.72,1.3),.045,.045,4);b.rod('solid',c,P(t,r*.72,1.3),[x,1.9,z],.045,.045,4);if(n===2)b.rod('solid',0xd9d9d2,P(t,r*.72,1.3),P(q,r*.72,1.3),.035,.035,4)}}
 else if(tipo==='torre'){
  for(const [i,j] of [[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])b.rod('solid',0x3d5a80,[x+i,0,z+j],[x+i,2.9,z+j],.07,.07,5)
  b.box('solid',0xc8b48a,x,1.3,z,1.7,.12,1.7);b.box('solid',c,x,2.95,z,2,.14,2);const s=[[x+.35,1.35,z+.8],[x+.35,.25,z+3],[x-.35,.25,z+3],[x-.35,1.35,z+.8]];b.face('solid',s,0xd8c23a);b.face('solid',[...s].reverse(),0xd8c23a)
 }else if(tipo==='hongo'){b.rod('solid',0xe6e6e0,[x,0,z],[x,3,z],.22,.16,7);b.rod('solid',c,[x,2.9,z],[x,3.5,z],1.9,.25,n===2?12:7)}
 else{b.rod('solid',c,[x,0,z],[x,1.9,z],.09,.09,6);b.rod('solid',c,[x,1.9,z],[x+.7,2.2,z],.08,.08,5)}
}
function* levantado(k,n){
 const {b,altura,T,aqui}=k
 for(const q of gradas)if(aqui(...q.c)){ // la cara de las hileras mira a la pista
  const H=n?5:1;for(let i=0;i<H;i++){const f=q.F/H,h=(n?.42:1.4)*(i+1),d=q.lado*(-q.F/2+f*(i+.5)),N=ceil(q.L/24);for(let j=0;j<N;j++){const s=(j+.5)/N*q.L-q.L/2,x=q.c[0]+cos(q.g)*s-sin(q.g)*d,z=q.c[1]+sin(q.g)*s+cos(q.g)*d;b.box(con,i&1?0xa3a29b:0x95948e,x,h/2,z,q.L/N,h+.3,f,q.g)}}yield
 }
 if(n)for(const [x,z,c] of carpas)if(aqui(x,z)){
  for(const [i,j] of [[-1.4,-1.4],[1.4,-1.4],[1.4,1.4],[-1.4,1.4]])b.rod('solid',0xcfd1cf,[x+i,0,z+j],[x+i,2.2,z+j],.035,.035,4)
  const e=[[-1.55,-1.55],[1.55,-1.55],[1.55,1.55],[-1.55,1.55]];for(let i=0;i<4;i++){const p=e[i],q=e[(i+1)%4],v=[[x+p[0],2.2,z+p[1]],[x+q[0],2.2,z+q[1]],[x,3.1,z]];b.face('solid',[...v].reverse(),real(c,.55));b.face('solid',v,real(c,.4));if(n===2){const f=[[x+p[0],1.95,z+p[1]],[x+q[0],1.95,z+q[1]],[x+q[0],2.2,z+q[1]],[x+p[0],2.2,z+p[1]]];b.face('solid',f,real(c,.6));b.face('solid',[...f].reverse(),real(c,.6))}}
  if(n===2){b.box('solid',0xe7e4da,x,.5,z,1.8,.9,.7,.4);b.box('solid',real(c,.6),x,.96,z,1.9,.06,.8,.4)}
 }
 yield
 for(const [x,z] of tubos)if(n&&aqui(x,z)){for(const [i,j] of [[-1.1,-.7],[1.1,-.7],[1.1,.7],[-1.1,.7]])b.rod('solid',0xe4e6e4,[x+i,0,z+j],[x+i*.35,3.4,z+j*.35],.06,.05,5);b.rod('solid',0xdfe3e2,[x-1,3.9,z],[x+1,3.9,z],.75,.75,n===2?12:7)}
 for(const {p,L,F,g} of casetas)if(aqui(...p)){b.box(con,0xc9c5ba,p[0],1.35,p[1],L,2.9,F,g);b.box('solid',0xe9eae6,p[0],2.95,p[1],L+.8,.2,F+.8,g);if(n===2){const C={b,T,n,altura,base:altura(...p)},q=planta([p[0]-cos(g)*L/2+sin(g)*F/2,p[1]-sin(g)*L/2-cos(g)*F/2],[p[0]+cos(g)*L/2+sin(g)*F/2,p[1]+sin(g)*L/2-cos(g)*F/2]),r=rect(q,0,0,L,F);masa(C,r,0,2.6,[con,0xc9c5ba],null,'F-F-',f=>{for(let x=.7;x<L-1;x+=2)f.pa(sol,0x40505a,x,1,1.5,1.3,.04)})}}
 yield
 for(const q of juegos)if(aqui(q[0],q[1]))juego(k,n,q)
 // Fuentes del lago.
 for(const [x,z] of D.fuentes)if(n&&aqui(x,z)){const N=n===2?9:5;b.rod('solid',0xdfe9ea,[x,.2,z],[x,4.6,z],.16,.05,5);for(let i=0;i<N;i++){const t=i*2*PI/N,p=[x+1.1*cos(t),3.6,z+1.1*sin(t)];b.rod('solid',0xe6eeee,[x,4.3,z],p,.05,.07,3);b.rod('solid',0xdbe6e7,p,[x+2.1*cos(t),.2,z+2.1*sin(t)],.07,.1,3)}}
 yield
 // Baranda verde del sendero del lago y cerca de los multifamiliares.
 const reja=(l,c,alto,paso,filas,muro)=>{let s=0;return (function*(){for(let i=1;i<l.length;i++){const a=l[i-1],q=l[i],L=largo(a,q),N=max(1,round(L/(n===2?paso:12)));for(let j=0;j<N;j++){
  const A=mezcla(a,q,j/N),B=mezcla(a,q,(j+1)/N);if(!aqui(...mezcla(A,B,.5)))continue
  if(muro)b.box(lad,0xa9603f,(A[0]+B[0])/2,.3,(A[1]+B[1])/2,L/N,1,.28,atan2(q[1]-a[1],q[0]-a[0]))
  if(n===2)b.rod('solid',c,[A[0],0,A[1]],[A[0],alto,A[1]],.045,.045,4);for(const y of n===2?filas:filas.slice(-1))b.rod('solid',c,[A[0],y,A[1]],[B[0],y,B[1]],.032,.032,4);if(++s%60===0)yield}}})()}
 if(n){for(const l of D.orilla)yield* reja(l,0x2c6b4a,1.12,3,[.35,.72,1.1]);for(const l of D.cerca)yield* reja(l,0x2f5b40,2.1,2.6,[1.1,1.5,2.05],true)}
}
// Separadores en prado: bordillo de concreto a los dos lados y el pasto arriba, a la altura del andén.
function* separadores(k,S,n){
 let c=0;for(const l of D.separadores)for(let i=1;i<l.length;i++){
  const [x,z,h]=l[i-1],[X,Z,H]=l[i];if(!k.aqui((x+X)/2,(z+Z)/2))continue
  const L=hypot(X-x,Z-z),u=-(Z-z)/L,v=(X-x)/L,A=[x+u*h,z+v*h],B=[X+u*H,Z+v*H],C=[X-u*H,Z-v*H],E=[x-u*h,z-v*h],q=[A,B,C,E];if((B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])>0)q.reverse()
  S.cara('grass',q,.302,'#99d49d')
  if(n===2){for(const [p,r] of [[A,B],[C,E]]){const w=[[p[0],.05,p[1]],[r[0],.05,r[1]],[r[0],.31,r[1]],[p[0],.31,p[1]]],o=(p[0]+r[0]-x-X)*(r[1]-p[1])-(p[1]+r[1]-z-Z)*(r[0]-p[0]);k.b.face('cement',o<0?w:w.reverse(),'#b9b8b2');const m=.16,I=[[p[0]+((x+X)-(p[0]+r[0]))/2*m/max(h,.5),p[1]+((z+Z)-(p[1]+r[1]))/2*m/max(h,.5)],[r[0]+((x+X)-(p[0]+r[0]))/2*m/max(h,.5),r[1]+((z+Z)-(p[1]+r[1]))/2*m/max(h,.5)]],t=[p,r,I[1],I[0]];if((r[0]-p[0])*(I[1][1]-p[1])-(r[1]-p[1])*(I[1][0]-p[0])>0)t.reverse();S.cara('cement',t,.31,'#c4c3bd')}}
  if(++c%40===0)yield
 }
}
// ---------- Predios ----------
function* predios(k,n,d,id){
 for(const p of d[1]){
  const q=vestidos[p[0]];if(!q)continue
  const r=p[3],C={b:k.b,T:k.T,n,altura:k.altura,base:k.altura(...medio(r))},[c,m,t,H]=q
  masa(C,r,-.4,H,[m,c],null,'f',f=>{if(f.L<3.4)return;const N=max(1,round(f.L/4)),e=f.L/N;for(let i=0;i<N;i++)for(let y=1;y<H-1.2;y+=2.9)f.pa(vid,0x46535a,i*e+.6,y,e-1.2,1.3,.05)})
  tapa(C,r,H+.05,t===0x8d5145?'clay':con,t);yield
 }
 // Entrada del centro comunitario Lago Timiza: fachada cubierta de hiedra sobre columnas amarillas.
 if(id==='-27_47'){
  const q=d[1].find(p=>p[0]===2207036930);if(q){
   const C={b:k.b,T:k.T,n,altura:k.altura,base:k.altura(-7018,11990)},o=planta([-7027.5,11993.5],[-7017,11983.6]),L=14.4
   masa(C,rect(o,0,0,L,4.5),2.7,6.6,[sol,0x3f5a33],0xe6e6e0,'FcFc',f=>{if(f.L<9)return;for(let i=0;i<46;i++){const x=(i*3.7)%(f.L-1.3),y=2.75+(i*1.31)%3.1;f.pa(sol,[0x4d6b38,0x35502c,0x5c7a42][i%3],x,y,1.3,.7,.04+i%4*.012)}for(const x of [2.2,f.L/2-.8,f.L-3.8]){f.pa(sol,0x7a4a30,x-.1,4.2,1.8,1.5,.1);f.pa(vid,0x3f4d54,x,4.3,1.6,1.3,.12)}f.pa(sol,0xe0b62e,0,2.7,f.L,.75,.14);f.pa(sol,0x5a4b8c,.2,2.8,f.L*.55,.55,.16);escribe(f,'LAGO TIMIZA',f.L*.6,2.88,f.L*.36,.4,.08,0x3a2f6a,.17,abecedario)})
   if(n)for(const s of [1,5,9.4,13.4]){const [x,z]=o(s,.35);k.b.box('solid',0xdcae2b,x,1.4,z,.45,3,.45,o.giro)}
  }
 }
 // Sede de la entrada oriental: muro de piedra dorada y cubierta blanca.
 if(id==='-25_46'){
  const C={b:k.b,T:k.T,n,altura:k.altura,base:k.altura(-6392,11722)}
  masa(C,D.blanco,-.4,4,[con,0x7a6a52],0xe9eae4,'F',f=>{const P=[0x71624b,0x8d7d63,0x7f6f56,0x685a46];for(let j=0,y=0;y<3.9;j++,y+=.52)for(let x=j&1?.45:0,i=0;x<f.L-.5;i++,x+=1.05)if((i*5+j*3)%4)f.pa(con,P[(i*3+j*5)%4],x+.02,y+.02,.98,.46,.02)})
 }
}
const abecedario={...letras,K:[.68,[[.08,0],[.08,1]],[[.62,1],[.1,.42]],[[.26,.58],[.66,0]]]}
// ---------- Pisos de cada parque ----------
// Plaza de La Macarena: franjas de ladrillo sobre la losa gris, bancas, faroles y el reloj del poste.
function* macarena(k,S,n){
 for(const r of D.macarena)S.piso(r,.168,LADRILLO,'pavers')
 yield;if(n<2)return
 const [x,z]=D.reloj,{b}=k;b.rod('solid',0x2a2d2f,[x,0,z],[x,4.3,z],.08,.06,6);b.rod('solid',0x2a2d2f,[x-.1,4.85,z-.05],[x+.1,4.85,z+.05],.6,.6,14)
 for(const g of [-1,1]){const N=14,p=i=>{const t=i*2*PI/N;return [x+g*.115-.05*cos(t)*.9,4.85+.5*sin(t),z+g*.057+.45*cos(t)*1.05]};for(let i=0;i<N;i++){const f=[[x+g*.115,4.85,z+g*.057],p(i),p(i+1)];b.face('solid',f,0xdfe0da);b.face('solid',[...f].reverse(),0xdfe0da)}}
}
function repintar(k,S,n,en){
 for(const l of k.ciclos)for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],L=largo(a,b),N=ceil(L/6);for(let q=0;q<N;q++){const A=mezcla(a,b,q/N),B=mezcla(a,b,(q+1)/N);if(!en(...mezcla(A,B,.5)))continue;S.raya(A,B,2.36,.186,'#9a9da3','road');if(n===2)S.raya(A,mezcla(A,B,.45),.12,.197,'#c9b25a')}}
}
function* pisos(k,S,n){
 const {aqui}=k,H=.166
 // Alameda de ladrillo con sus cintas claras y las franjas que la cruzan. Por debajo de la ciclorruta (.161).
 if(k.sur){
  for(const [l,m] of [[D.alameda,ANCHO],[D.alamedaSur,ANGOSTA]]){
   S.cinta(l,-m,m,.154,LADRILLO,'pavers',false,aqui);yield
   if(n<2)continue
   for(const d of [-m+.3,-3,3,m-.3])S.cinta(l,d-.17,d+.17,.158,CINTA,'pavers',false,aqui);yield
   let s0=0;for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],L=largo(a,b),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L;for(let s=10-s0%10;s<L;s+=10){const x=a[0]+u*s,z=a[1]+v*s;if(aqui(x,z))S.raya([x+v*m,z-u*m],[x-v*m,z+u*m],.5,.157,CLARA,'pavers')}s0+=L}yield
  }
  // La ciclorruta del mapa va a siete milímetros del ladrillo: se repinta encima para que no salga a parches.
  if(n)repintar(k,S,n,(x,z)=>enAlameda(x,z,1.5))
  yield;if(aqui(...medio(D.plazaNorte)))S.piso(D.plazaNorte,.152,LADRILLO,'pavers')
  if(aqui(...medio(D.media))){S.piso(D.media,.156,CLARA,'pavers')}
  if(n)S.cinta(D.sendaMedia,-2,2,.158,CLARA,'pavers',false,aqui)
  for(const r of D.plazas)if(aqui(...medio(r)))S.piso(r,.156,'#c3c4bf','paving')
  for(const r of D.ladrillo)if(aqui(...medio(r)))S.piso(r,.156,LADRILLO,'pavers')
  if(n)S.cinta(D.sendaLago,-1.65,1.65,.158,LADRILLO,'pavers',false,aqui)
  if(n){const l=D.orilla[1],[a,c]=l,g=-(c[1]-a[1])*(-6420-a[0])+(c[0]-a[0])*(11850-a[1])>0?-1:1;S.cinta(l,g*.45,g*2.9,.158,LADRILLO,'pavers',false,aqui)}
  if(n)S.cinta(D.senda,-2.7,2.7,.158,LADRILLO,'pavers',false,aqui);yield
  for(const r of D.futbol)if(aqui(...medio(r)))yield* cancha(k,S,'sintetica',r,n)
  for(const r of D.tenis)if(aqui(...medio(r)))yield* cancha(k,S,'tenis',r,n)
  for(const r of D.basket)if(aqui(...medio(r)))yield* cancha(k,S,'basket',r,n)
  if(aqui(...medio(D.patinExt))){ // patinódromo: anillo de asfalto, pista roja, filete y losa gris
   S.piso(D.patinExt,H,'#8d8d8c','road');S.piso(ovalo(D.patin,21.4,n===2?14:7),H+.006,real('#a4553f'));S.piso(ovalo(D.patin,15.2,n===2?14:7),H+.012,real('#d8c49c'));S.piso(ovalo(D.patin,13.8,n===2?14:7),H+.018,real('#a7b0ad'));yield
  }
  const O=mezcla(...D.pista,.5);if(aqui(...O)){ // pista de atletismo y campo de fútbol
   const q=ovalo(D.pista,33.2,n===2?16:8);S.cinta(q,-3.7,3.7,H,real('#a2503c'),'solid',true)
   if(n===2)for(let i=-2;i<=2;i++)S.cinta(q,i*1.25-.04,i*1.25+.04,H+.03,real('#e2d9cc',.5),'solid',true)
   yield;const [a,b,c,e]=D.campo,F=n===2?8:1;for(let i=0;i<F;i++)S.piso([mezcla(a,e,i/F),mezcla(b,c,i/F),mezcla(b,c,(i+1)/F),mezcla(a,e,(i+1)/F)],H,i&1?'#9ad28e':'#8ac681','grass')
   if(n){const w=real('#e6e6de',.55),M=(x,y)=>mezcla(mezcla(a,b,x),mezcla(e,c,x),y),L=[[.04,.03,.96,.03],[.96,.03,.96,.97],[.96,.97,.04,.97],[.04,.97,.04,.03],[.04,.5,.96,.5],[.22,.03,.22,.18],[.22,.18,.78,.18],[.78,.18,.78,.03],[.22,.97,.22,.82],[.22,.82,.78,.82],[.78,.82,.78,.97]];for(const [x,y,X,Y] of L)S.raya(M(x,y),M(X,Y),.13,H+.05,w)
    if(n===2){const m=M(.5,.5);let p=null;for(let i=0;i<=22;i++){const t=i*2*PI/22,q=[m[0]+9*cos(t),m[1]+9*sin(t)];if(p)S.raya(p,q,.13,H+.05,w);p=q}for(const y of [.03,.97]){const A=M(.44,y),B=M(.56,y);for(const q of [A,B])varilla(k,'#e9e9e4',[q[0],.1,q[1]],[q[0],2.6,q[1]],.06);varilla(k,'#e9e9e4',[A[0],2.6,A[1]],[B[0],2.6,B[1]],.06)}}}
   yield
  }
  if(aqui(...D.circular)){S.piso(disco(D.circular,20.4,n===2?32:14),H,'#d6cdc0','paving');if(n)S.cinta(disco(D.circular,20.4,n===2?32:14),-.5,.5,H+.006,LADRILLO,'pavers',true)}
  if(aqui(...medio(D.bmx))){ // bicicrós: tierra clara con la calzada entre lomos pintada
   S.piso(D.bmx,H,'#e3c79c','old');if(n){S.cinta(D.bmx,-6.5,-3.2,H+.01,'#f1dcb8','old',true);S.cinta(D.bmx,3.2,6.5,H+.01,'#f1dcb8','old',true)}
  }
  if(n&&aqui(...medio(D.mosaico))){S.piso(D.mosaico,H,real('#8fb3b0'));for(const [i,p] of D.mosaico.entries())S.piso(disco(mezcla(p,medio(D.mosaico),.45),3.4+i%3,12),H+.006+i*.001,real(['#4f8fae','#d8c7b0','#b9566a','#6aa58a','#d9b75a','#8f6fa0'][i]))}
  const E=D.elipse[0];if(aqui(...E)){S.piso(juegosGrandes(1,n===2?32:16),H,real('#7e8886'));S.piso(juegosGrandes(.52,14),H+.006,real('#dccfd2'));if(n===2)for(const [i,[x,z,r]] of [[-6,-8,4.5],[5,3,4.2],[-1,15,3.6],[3,-6,2.6],[-6,4,2.8]].entries())S.piso(disco([E[0]+x,E[1]+z],r,14),H+.012+i*.001,real(['#c98fa8','#8fb6c9','#d9c48a','#9fc2a0','#b99ac2'][i]))}
  if(aqui(...D.circulo)){S.piso(disco(D.circulo,9.9,n===2?24:12),H,'#c98f78','pavers');if(n===2)for(const r of [3,6])S.cinta(disco(D.circulo,r,20),-.16,.16,H+.006,CINTA,'pavers',true)}
  if(n===2&&aqui(...medio(D.hexa))){const [a,b,c,e]=D.hexa,T=['#d9b45a','#e6dcc0','#b9a98f','#cfc3a4'];for(let i=0;i<16;i++)for(let j=0;j<3;j++){const p=mezcla(mezcla(a,b,(i+.5+(j&1)*.4)/16.6),mezcla(e,c,(i+.5+(j&1)*.4)/16.6),(j+.5)/3);S.piso(disco(p,1.35,6),H,real(T[(i*3+j*5)%4]))}}
 }else if(k.rio){
  if(n){S.cinta(D.villaLadrillo,-1.9,1.9,.158,LADRILLO,'pavers',false,aqui);yield;for(const l of D.villaAsfalto)S.cinta(l,-1.4,1.4,.156,'#a6a6a6','road',false,(x,z)=>aqui(x,z)&&!D.villaAlameda.some(r=>dentro(x,z,r)));S.cinta(D.villaEje,-2.1,2.1,.16,'#c3c4bf','paving',false,aqui)}
  yield;for(const r of D.villaAlameda)if(aqui(...medio(r))){S.piso(r,.164,LADRILLO,'pavers');if(n===2){const [a,b,c,e]=r,L=largo(b,c);for(let s=5;s<L;s+=10)S.raya(mezcla(a,e,s/L),mezcla(b,c,s/L),.5,.17,CLARA,'pavers')}}
  if(n)repintar(k,S,n,(x,z)=>D.villaAlameda.some(r=>dentro(x,z,r)))
  if(aqui(...D.villaPlaza))S.piso(disco(D.villaPlaza,11,16),.164,LADRILLO,'pavers')
  for(const r of D.villaCanchas)if(aqui(...medio(r)))yield* cancha(k,S,'gris',r,n)
  if(aqui(...D.villaAgua)){const c=D.villaAgua;S.piso(disco(c,17.4,n===2?30:14),H,real('#d9cfc6'));S.piso(disco(c,14.6,n===2?26:12),H+.006,real('#5fa3bf'));if(n)for(const [i,[t,r,q]] of [[.4,8.8,4.4],[1.7,9.4,3.6],[2.9,8.6,4.6],[4.1,9.6,3.4],[5.3,8.9,4.2]].entries())S.piso(disco([c[0]+r*cos(t),c[1]+r*sin(t)],q,14),H+.012+i*.001,real(['#e3e1d8','#2f6f96','#e8d9b0','#dfe4e2','#c98fa8'][i]));S.piso(disco(c,3.4,14),H+.019,real('#e8e2d2'))}
  if(aqui(...D.villaGimnasio)){S.piso(disco(D.villaGimnasio,15,n===2?26:12),H,'#8f9a96','road');if(n)S.cinta(disco(D.villaGimnasio,15,n===2?26:12),-.4,.4,H+.006,'#c3c4bf','paving',true)}
 }
}
const equipos=Array.from({length:9},(_,i)=>{const t=i*2*PI/9;return ['gym',D.villaGimnasio[0]+(i%2?10:5.5)*cos(t),D.villaGimnasio[1]+(i%2?10:5.5)*sin(t),t]})
export function* dibujar(b,t,n,d,altura,T){
 const [i,j]=t.id.split('_').map(Number),k={b,altura,T,id:t.id,aqui:(x,z)=>celdaDe(x,z)===t.id,ciclos:d[2].filter(q=>q[0]===7).map(q=>q[1]),sur:i<=-25&&i>=-27&&j>=45&&j<=48,rio:j>=49&&j<=50}
 if(k.sur||k.rio)yield* pisos(k,suelos(k,n),n)
 yield* bloquesDe(k,n,d)
 if(n)yield* separadores(k,suelos(k,n),n)
 if(n&&t.id==='-27_42')yield* macarena(k,suelos(k,n),n)
 yield* levantado(k,n)
 if(k.sur)yield* predios(k,n,d,t.id)
 if(n===2)yield* dibujarParques(b,t.id,n,altura,[...muebles.filter(([x,z])=>k.aqui(x,z)).map(([x,z,a,q],i)=>[q,x,z,a,i]),...equipos.filter(q=>k.aqui(q[1],q[2]))])
}
