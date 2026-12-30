// Centro de Bosa: parques Gilma Jiménez, Clarelandia, La Tingua y Los Naranjos; colegios Fernando Mazuera, Inmaculado Corazón,
// Nazareth y Manuel Cepeda; iglesia Emmanuel, cementerio y los lotes que salían como concreto liso.
// Volúmenes, canchas y pisos los arma colegiosNorte.js con los datos de bosaCentroDatos.js; aquí van las piezas propias.
import {crear,dibujarConjunto,dentro} from './colegiosNorte.js'
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {celdaDe,frente,frase,mover,placa,ponerEnMuro} from './almacenesMarcas.js'
import {logoMercado} from './centrosRestantesLogos.js'
import {palabra} from './bosaComercio.js'
import {bolardos} from './bosaGente.js'
import {puestoSuelto} from './casasCalle.js'
import {juegos} from './colina.js'
import {prepararCelda as prepararRejas} from './cerramientos.js'
import {sitios as crudos,cementerio,cierres,senderos,discos,infantiles,gimnasios,bancas,reflectores,lotes,pintadas,separadores} from './bosaCentroDatos.js'
const {hypot,atan2,ceil,round,max,min,cos,sin,PI,floor,abs}=Math,LAD='ladrilloFoto'
export const sitios=crudos.map(c=>({ligero:true,quita:[],puertas:[],calles:[],edificios:[],pisos:[],anillos:[],canchas:[],vias:[],techos:[],buses:[],bahias:[],arboles:[],extras:[],...c}))
// Los pisos con textura se tienden aquí: las piezas comunes cortan la textura cada 32 m y dejaban rayas finas.
const lisos=sitios.map(c=>({...c,pisos:c.pisos.filter(q=>q[0]==='solid')})),texturas=sitios.flatMap(c=>c.pisos.filter(q=>q[0]!=='solid').map((q,i)=>[...q,i]))
const S=Object.assign(crear(lisos,2999710001,'bosaCentro'),{propias:{}})
export const {edificios,sustituye,parqueaderos}=S
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const rgb=c=>typeof c==='number'?c:parseInt(c.slice(1),16)
const largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),len2=largo
// Tramos cortos de una polilínea, cada uno con su celda.
const partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const porCelda=(lista,donde)=>{const m=new Map();for(const q of lista){const id=celdaDe(donde(q));if(!m.has(id))m.set(id,[]);m.get(id).push(q)}return m}
const medio=([a,b])=>entre(a,b,.5)
const tramosCierre=porCelda(cierres.flatMap(([t,h,c,ls])=>ls.flatMap(l=>partir(l,10).map(p=>({t,h,c,p})))),q=>medio(q.p))
const tramosSendero=porCelda(senderos.flatMap(([w,c,l])=>partir(l,7.5).map((p,i)=>({w,c,p,i}))),q=>medio(q.p))
const enCeldaDe=l=>porCelda(l,q=>[q[0],q[1]]),suyos={discos:enCeldaDe(discos),infantiles:enCeldaDe(infantiles),gimnasios:enCeldaDe(gimnasios),bancas:enCeldaDe(bancas),separadores:enCeldaDe(separadores),bolardos:enCeldaDe(bolardos),reflectores:enCeldaDe(reflectores)}
// Trozo de un polígono que cae en la celda.
export const enCelda=(p,id)=>{
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p
 for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[entre(a,b,v/(v-w))]:[])]})
 return q.length>2?q:null
}
// Tiende un polígono en triángulos de hasta «paso» metros, pegados al relieve que dibuja el piso de base.
export function* tender(k,q,paso,h,m,color,rep=2){
 const cola=k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i])),x0=32*rep*round(q[0][0]/32/rep),z0=32*rep*round(q[0][1]/32/rep);let n=0
 while(cola.length){
  const t=cola.pop(),l=t.map((a,i)=>largo(a,t[(i+1)%3])),j=l.indexOf(max(...l))
  if(l[j]>paso){const a=t[j],b=t[(j+1)%3],d=t[(j+2)%3],o=entre(a,b,.5);cola.push([a,o,d],[o,b,d]);continue}
  if((t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0])>0)t.reverse()
  k.b.face(m,t.map(p=>[p[0],h+k.s.cota(p),p[1]]),typeof color==='function'?t.map(p=>color(...p)):color,t.flatMap(([x,z])=>[(x-x0)/rep,(z-z0)/rep]));if(++n%80===0)yield
 }
}
export function* franja(k,a,c,w,h,color,m='paving'){const l=largo(a,c)||1,u=(a[1]-c[1])*w/l/2,v=(c[0]-a[0])*w/l/2;yield* tender(k,[[a[0]+u,a[1]+v],[c[0]+u,c[1]+v],[c[0]-u,c[1]-v],[a[0]-u,a[1]-v]],k.n===2?7.8:30,h,m,color)}
const celdasDe=p=>{const X=p.map(q=>q[0]),Z=p.map(q=>q[1]),l=[];for(let i=floor((min(...X)+128)/256);i<=floor((max(...X)+128)/256);i++)for(let j=floor((min(...Z)+243)/256);j<=floor((max(...Z)+243)/256);j++){const id=i+'_'+j;if(enCelda(p,id))l.push(id)}return l}
export const celdasBosa=[...new Set([...S.celdasColegios,...tramosCierre.keys(),...tramosSendero.keys(),...lotes.flatMap(l=>celdasDe(l[2])),...suyos.separadores.keys(),...suyos.bolardos.keys()])].sort()
const mias=new Set(celdasBosa),cajas=sitios.map(({lindero:l})=>[l,min(...l.map(p=>p[0])),max(...l.map(p=>p[0])),min(...l.map(p=>p[1])),max(...l.map(p=>p[1]))])
const enSitio=(x,z)=>cajas.some(([l,a,b,c,d])=>x>=a&&x<=b&&z>=c&&z<=d&&dentro(l,x,z))
export const pradoBase=id=>S.pradoBase(id)
export async function prepararCelda(id){await Promise.all([S.prepararCelda(id),prepararRejas(id)])}
const propiosArboles=new Set(sitios.flatMap(c=>c.arboles.map(([x,z])=>x+','+z)))
const aSegmento=(x,z,[a,b])=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.bosaCentroLotes)return
 const previo=d[0].sinAnden
 d.bosaCentroLotes=true;S.arboladoOnce(id,d)
 // El piso base se decide por el centro de cada cuadro: se entra 3 m en el lindero para que el pasto no salga en dientes al andén.
 d[0].sinAnden=(x,z)=>previo?.(x,z)||[[3,0],[-3,0],[0,3],[0,-3]].every(([u,v])=>enSitio(x+u,z+v))
 // Los senderos del mapa quedan sólo para el minimapa: aquí van con su ancho y su ladrillo.
 for(const z of d[2])if(z[0]>=6&&z[0]<=8&&z[1].every(q=>enSitio(...q)))z[2]='mapa'
 for(const [t,malla,p] of lotes){const q=enCelda(p,id);if(q)d[2].push(malla?[t,q,malla]:[t,q])}
 const duros=texturas.map(q=>q[1]),paso=[...(tramosSendero.get(id)??[])],muros=tramosCierre.get(id)??[]
 d[3]=d[3].filter(([x,z])=>!paso.some(q=>aSegmento(x,z,q.p)<q.w/2+.7)&&!muros.some(q=>aSegmento(x,z,q.p)<.9)&&!enTumba(x,z)&&(propiosArboles.has(x+','+z)||!duros.some(q=>dentro(q,x,z))))
 for(const [x,z] of suyos.separadores.get(id)??[])if(d[3].every(p=>hypot(p[0]-x,p[1]-z)>5))d[3].push([x,z,6+floor(6*azar(x,z)),floor(5*azar(x,z,1))])
}
// ---------- Cementerio ----------
const [ox,oz]=cementerio.o,[ux,uz]=cementerio.u,L=(s,t)=>[ox+ux*s-uz*t,oz+uz*s+ux*t]
const cuadro=([a,b,c,d])=>[L(a,c),L(b,c),L(b,d),L(a,d)],MACIZO={nichos:1,mausoleos:1,galeria:1,losas:1}
const enTumba=(x,z)=>{const s=(x-ox)*ux+(z-oz)*uz,t=(z-oz)*ux-(x-ox)*uz;return s>0&&s<150&&cementerio.filas.some(([a,b,c,d,k])=>MACIZO[k]&&s>a-1&&s<b+1&&t>c-1&&t<d+1)}
const CAL=['#e4dfd1','#cfc9bb','#d9d6cd','#bdb8ac','#e9e6dc']
function* tumbas(k,s){
 for(const f of cementerio.filas){
  const [a,b,c,d,clase,h]=f,q=cuadro(f),y=k.altura(...centro(q))+.18,cerca=k.n===2,pie=.9
  if(clase==='tierra'||clase==='pasto'){
   if(k.n)yield* tender(k,q,8,.235,clase==='pasto'?'grass':'old',clase==='pasto'?'#86ad68':'#b59a76',5)
   if(cerca)for(let i=a+1;i<b-.6;i+=1.7)for(let j=c+1;j<d-.4;j+=1.9){
    const [x,z]=L(i,j);if(azar(x,z)<.16)continue
    if(clase==='tierra'){const v=.55+.3*azar(x,z,1),p=(m,g)=>{const e=L(i,j+m);return [e[0],g,e[1]]};k.b.face('solid',[p(-.05,.2),p(.05,.2),p(.05,v+.2),p(-.05,v+.2)],rgb('#ece9df'));k.b.face('solid',[p(-.24,v-.05),p(.24,v-.05),p(.24,v+.06),p(-.24,v+.06)],rgb('#ece9df'))}
    else k.b.box('solid',rgb(CAL[floor(azar(x,z,2)*5)]),x,.33,z,.5,.26,.8,atan2(uz,ux))
   }
   yield;continue
  }
  if(clase==='losas'){for(let i=a+.6;i<b-.6;i+=2.3){k.prisma(horario(cuadro([i,min(i+1.5,b),c+.4,d-.4])),y-pie,pie+.75,'#c9c5ba','#d8d5cb');if(k.n<2)i+=2.3}yield;continue}
  if(clase==='mausoleos'){
   if(!k.n){k.prisma(horario(q),y-pie,pie+h,'#cbc6b9');yield;continue}
   for(let i=a,j=0;i<b-1;j++){
    const w=min(b-i,k.n===2?1.9+1.1*azar(a+i,c):6),m=L(i+w/2,(c+d)/2),v=h*(.78+.4*azar(...m)),co=CAL[floor(azar(...m,1)*5)],p=cuadro([i+.06,i+w-.06,c,d])
    k.prisma(horario(p),y-pie,pie+v,co,azar(...m,2)<.25?'#8f6a5a':'#b9b5aa')
    if(cerca){for(const g of [c-.03,d+.03]){const P=(u,e)=>{const o=L(i+u,g);return k.punto(o,y+e)};k.b.face('solid',[P(w*.24,.15),P(w*.76,.15),P(w*.76,v*.72),P(w*.24,v*.72)],azar(...m,3)<.5?'#5a5f60':'#8a8f8c')}
     if(azar(...m,4)<.45){const o=L(i+w/2,(c+d)/2);k.rod(o,o,y+v,y+v+.75,.045,'#e9e6dc');k.rod(L(i+w/2-.24,(c+d)/2),L(i+w/2+.24,(c+d)/2),y+v+.5,y+v+.5,.045,'#e9e6dc')}}
    i+=w;if(j%8===7)yield
   }
   yield;continue
  }
  // Bóvedas: cuatro hileras de nichos por cada cara, con su lápida, y losa de remate. Las del costado sur van bajo techo azul.
  const n=max(1,round((b-a)/24))
  for(let i=0;i<n;i++){const e=cuadro([a+(b-a)*i/n,a+(b-a)*(i+1)/n,c,d]),Y=k.altura(...centro(e))+.18;k.prisma(horario(e),Y-pie,pie+h,'#e4dfd2','#aaa69b')
   if(clase==='galeria'){const A=L(a+(b-a)*i/n,c-1.6),B=L(a+(b-a)*(i+1)/n,c-1.6),C=L(a+(b-a)*(i+1)/n,d+.5),D=L(a+(b-a)*i/n,d+.5);for(const [l,m] of [[[A,B,C,D],0],[[D,C,B,A],-.05]])k.b.face('solid',l.map((p,g)=>k.punto(p,Y+h+m+(largo(p,A)<.1||largo(p,B)<.1?.15:1.1))),m?'#6f7fa6':'#2c55b4')}
   if(k.n)for(const [t,g] of clase==='galeria'||c<3?[[c<3?d+.03:c-.03,0]]:[[c-.03,0],[d+.03,1]]){
    const s0=a+(b-a)*i/n,l=(b-a)/n,P=(u,e)=>k.punto(L(s0+u,t),Y+e),filas=4,H=(h-.45)/filas
    for(let r=0;r<filas;r++){k.b.face('solid',[P(.1,.2+r*H),P(l-.1,.2+r*H),P(l-.1,.08+(r+1)*H),P(.1,.08+(r+1)*H)],'#a39d90')}
    if(cerca)for(let u=.1;u<l;u+=.8){const o=t+(t===c-.03?-.02:.02),Q=(v,e)=>k.punto(L(s0+v,o),Y+e);k.b.face('solid',[Q(u-.05,.1),Q(u+.05,.1),Q(u+.05,h-.2),Q(u-.05,h-.2)],'#e9e5d9')
     for(let r=0;r<filas;r++){const z=azar(s0+u,t,r);if(z>.6||u+.7>l)continue;k.b.face('solid',[Q(u+.14,.28+r*H),Q(u+.66,.28+r*H),Q(u+.66,(r+1)*H),Q(u+.14,(r+1)*H)],['#f0eee6','#5d5f62','#c9c3b6','#d8d2c2'][floor(z*6.6)]);if(z<.13)k.b.face('solid',[Q(u+.3,.24+r*H),Q(u+.5,.24+r*H),Q(u+.52,.4+r*H),Q(u+.28,.4+r*H)],['#c9475a','#e0b33a','#d6d0dc'][floor(z*23)])}}
   }
   yield
  }
 }
}
// Portada blanca del cementerio: arco, frontón con cruz y dos espadañas.
// Concreto fino pintado de blanco: no lleva las manchas del muro común.
const panete=(k,p,c)=>{const o=p[0],u=hypot(p[1][0]-o[0],p[1][2]-o[2])>.01?p[1]:p[2],l=hypot(u[0]-o[0],u[2]-o[2])||1;const cara=l3=>k.b.face('concretoFoto',l3,c,l3.flatMap(q=>[((q[0]-o[0])*(u[0]-o[0])+(q[2]-o[2])*(u[2]-o[2]))/l/3,(q[1]+k.altura(q[0],q[2])-k.piso0)/3]));cara(p);if(p.length===3)cara([...p].reverse())} // los triángulos se ven por las dos caras
const macizo=(k,q,y,h,c)=>{for(let i=0;i<4;i++){const e=borde(q[i],q[(i+1)%4]);panete(k,[k.punto(e.q,y),k.punto(e.a,y),k.punto(e.a,y+h),k.punto(e.q,y+h)],c)}k.piso(q,c,()=>y+h);k.piso(q,c,()=>y,'solid',true)}
function* portada(k){
 const [a,b]=cementerio.portada,e=frente(a,b,[-9760,13940]),W=e.largo,y=k.altura(...entre(a,b,.5))+.12,c='#f1ede2',q=(u,v,s=-.35,t=.35)=>horario([desde(e,u,s),desde(e,v,s),desde(e,v,t),desde(e,u,t)]),m=W/2;k.piso0=y
 for(const [u,v] of [[0,m-1.5],[m+1.5,W]])macizo(k,q(u,v),y-.6,4.8,c);yield
 macizo(k,q(m-1.5,m+1.5),y+3.6,.6,c)
 if(k.n)for(const g of [e,borde(e.q,e.a)]){
  const P=(u,h)=>k.punto(desde(g,u,.35),y+h)
  // Esquinas del arco.
  for(const s of [-1,1])for(let i=0;i<4;i++){const f=t=>[m+s*1.5*cos(t),2.1+1.5*sin(t)],[A,B]=[f(i*PI/8),f((i+1)*PI/8)],l=[P(m+s*1.5,3.6),P(...A),P(...B)];panete(k,s>0?l:l.reverse(),c)}
  panete(k,[P(m-2.3,4.2),P(m+2.3,4.2),P(m,6.4)],c)
  if(k.n===2){const N=(u,h)=>k.punto(desde(g,u,.37),y+h);k.b.face('solid',[N(m-.45,4.6),N(m+.45,4.6),N(m+.45,5.2),N(m-.45,5.2)],'#8f8776');k.b.face('solid',[N(m-.45,5.2),N(m+.45,5.2),N(m,5.7)],'#8f8776');for(const u of [m-2.6,m+2.6])k.paño(g,u-.3,u+.3,y+1.6,.45,'#b9b1a0','solid',.37)}
 }
 for(const u of [m-2.7,m+2.7]){macizo(k,q(u-.5,u+.5),y+4.2,1,c);for(const s of [-.38,.38])k.prisma(q(u+s-.1,u+s+.1,-.2,.2),y+5.2,.8,c);k.prisma(q(u-.55,u+.55),y+6,.18,c);const o=desde(e,u);k.b.rod('solid',rgb(c),k.punto(o,y+6.15),k.punto(o,y+6.9),.4,.02,5)}
 const o=desde(e,m);k.rod(o,o,y+6.3,y+7.3,.05,'#6d6a62');k.rod(desde(e,m-.28),desde(e,m+.28),y+6.95,y+6.95,.05,'#6d6a62');yield
}
// Locales de flores contra el muro: toldo de color, estantes y baldes.
function* flores(k,[a,b,toldos]){
 const e=frente(a,b,[-9760,13940]),n=round(e.largo/4.2),w=e.largo/n,F=['#d9465a','#e8b93a','#e7e3ea','#b04a9a','#e07a3a','#f0d2dc']
 for(let i=0;i<n;i++){
  const u=i*w,v=u+w,y=k.altura(...desde(e,u+w/2))+.15,q=horario([desde(e,u,-2.6),desde(e,v,-2.6),desde(e,v,0),desde(e,u,0)]),c=toldos[i%toldos.length]
  k.prisma(q,y-.6,3.7,'#d9d2bf','#a9a396');yield
  if(!k.n)continue
  k.paño(e,u+.2,v-.2,y+.05,2.3,'#4a443e','solid',.03)
  const P=(s,o,h)=>k.punto(desde(e,s,o),y+h);k.b.face('solid',[P(v-.05,0,2.85),P(u+.05,0,2.85),P(u+.05,1.3,2.35),P(v-.05,1.3,2.35)],c);k.b.face('solid',[P(u+.05,0,2.82),P(v-.05,0,2.82),P(v-.05,1.3,2.32),P(u+.05,1.3,2.32)],c);k.b.face('solid',[P(v-.05,1.3,2.35),P(u+.05,1.3,2.35),P(u+.05,1.3,2.08),P(v-.05,1.3,2.08)],c)
  if(k.n<2)continue
  for(let r=0;r<3;r++)for(let s=u+.45;s<v-.3;s+=.42){const z=azar(s,i,r),o=desde(e,s,.62-r*.22);if(z<.18)continue;const h=r*.55;if(!r)k.b.rod('solid',rgb('#d8dbd8'),k.punto(o,y),k.punto(o,y+.34),.11,.14,5);k.b.rod('solid',0x4f7a45,k.punto(o,y+.3+h),k.punto(o,y+.5+h),.05,.15,5)
   // Cada ramo: ocho flores de dos tonos, giradas cada una a su modo.
   const c1=rgb(F[floor(azar(s,i,r+5)*6)]),c2=rgb(F[floor(azar(s,i,r+9)*6)]);for(let f=0;f<8;f++){const t=f*2.4+z*6,R=f?.06+.1*azar(s,f,r):0,g=.05+.03*azar(f,s,r),fx=s+R*cos(t),fo=.62-r*.22+R*sin(t)*.8+.04,fy=.54+h+(.12-R)*.7+.05*azar(f,r,s),Q=(a,b)=>k.punto(desde(e,fx+a,fo+b*.5),y+fy+b*.8+(a*cos(t))*.4);k.b.face('solid',[Q(-g,0),Q(0,-g),Q(g,0),Q(0,g)],f%3?c1:c2)}}
  for(const h of [.8,1.35])caja(k,e,u+.25,v-.25,.05,.4,y+h,.05,'#7d6a55')
  yield
 }
}
// «Colsubsidio» en blanco con su ángulo amarillo.
const letrero=n=>[['#efb22c',[[-3.55,0],[-3.25,0],[-3.8,.52],[-4.1,.52]],0],['#efb22c',[[-4.1,.52],[-3.8,.52],[-3.25,1.05],[-3.55,1.05]],0],...(n<2?[placa('#eeeeea',-3,3.6,.1,.85)]:mover(frase('Colsubsidio','#eeeeea',{w:.52,x:.6,g:.15}),.3,.1))]
// ---------- Piezas propias que pide colegiosNorte.js ----------
const puestos=(L,W)=>[-W/3,0,W/3].flatMap(v=>Array.from({length:7},(_,i)=>[6+i*(L-12)/6,v]))
const caja=(k,e,u,v,s,t,y,h,c,tc=c,m)=>k.prisma(horario([desde(e,u,s),desde(e,v,s),desde(e,v,t),desde(e,u,t)]),y,h,c,tc,m)
Object.assign(S.propias,{
 *techado(k,e){
  const f=borde(...e.p),D=e.fondo/2,y=k.altura(...medio(e.p))+.15;caja(k,f,-.6,f.largo+.6,-D,D,y+e.h,.3,e.c,'#6d5a52');yield
  if(k.n)for(let i=0;i<=3;i++)for(const s of [-1,1]){const o=desde(f,f.largo*i/3,s*(D-.5));k.rod(o,o,y-.6,y+e.h,.12,'#d5d3cb')}
  yield
 },
 *rampas(k,e){for(const [x,z,w,d,h] of e.l){if(!k.n)continue;const a=.45,u=cos(a),v=sin(a),P=(s,t)=>[x+s*u-t*v,z+s*v+t*u],y=k.altura(x,z)+.2,q=[P(-w/2,-d/2),P(w/2,-d/2),P(w/2,d/2),P(-w/2,d/2)];k.prisma(horario(q),y-.3,h+.3,'#a4a6a6','#b9bbba');yield}},
 // Rampa en espiral de ladrillo del colegio Manuel Cepeda: cuerpo largo de punta redonda con los vanos inclinados.
 *rampa(k,e){
  const f=borde(...e.p),W=e.ancho/2,l=f.largo,y=k.altura(...medio(e.p))+.15,q=[desde(f,0,-W),desde(f,l-W,-W),...Array.from({length:7},(_,i)=>desde(f,l-W+W*sin((i+1)*PI/8),-W*cos((i+1)*PI/8))),desde(f,l-W,W),desde(f,0,W)]
  if(k.n<2)k.prisma(horario(q),y-1,e.h+1,e.c,'#c98a66',LAD)
  else{// De cerca, la punta va en veinte tramos y con la luz de un cilindro.
   for(const s of [-1,1]){const g=s<0?borde(desde(f,0,-W),desde(f,l-W,-W)):borde(desde(f,l-W,W),desde(f,0,W));for(const h of [g,borde(g.q,g.a)])if(len2(desde(h,h.largo/2,1),medio(e.p))>len2(desde(h,h.largo/2,-1),medio(e.p)))k.paño(h,0,h.largo,y-1,e.h+1,e.c,LAD)}
   {const g=frente(desde(f,0,-W),desde(f,0,W),medio(e.p));k.paño(g,0,g.largo,y-1,e.h+1,e.c,LAD)}
   const N=20,A=i=>{const t=i*PI/N,o=desde(f,l-W+W*sin(t),-W*cos(t)),c=desde(f,l-W);return [o,[(o[0]-c[0])/W,0,(o[1]-c[1])/W],W*t]}
   for(let i=0;i<N;i++){const [p,m,s]=A(i),[P,M,S]=A(i+1);let c=[k.punto(p,y-1),k.punto(P,y-1),k.punto(P,y+e.h),k.punto(p,y+e.h)],nn=[m,M,M,m],uv=[s*.5,0,S*.5,0,S*.5,(e.h+1)*.5,s*.5,(e.h+1)*.5];const a=[c[1][0]-c[0][0],c[1][2]-c[0][2]];if(a[1]*m[0]-a[0]*m[2]>0){c=[c[1],c[0],c[3],c[2]];nn=[M,m,m,M];uv=[S*.5,0,s*.5,0,s*.5,(e.h+1)*.5,S*.5,(e.h+1)*.5]}k.b.face(LAD,c,e.c,uv,nn)}
   k.piso(horario([desde(f,0,-W),...Array.from({length:N+1},(_,i)=>A(i)[0]),desde(f,0,W)]),'#c98a66',()=>y+e.h)
  }
  yield
  if(k.n)for(const g of [f,borde(f.q,f.a)])for(let i=0;i<3;i++){const s=g===f?1:-1,P=(u,h)=>k.punto(desde(g,u,W+.04),y+h),A=g===f?.6:W+.4,B=g===f?l-W-.4:l-.6,h=1.4+i*3.5,d=s*(i%2?-1:1)*.7;k.b.face('solid',[P(B,h+d),P(A,h-d),P(A,h-d+1.25),P(B,h+d+1.25)],'#3d3632')}
  yield
 },
 // Letreros de la clínica: mercado en su placa, franja azul y amarilla del andén y el nombre en lo alto.
 *letreros(k,e){
  if(!k.n)return
  const f=frente(...e.p,e.base),y=k.altura(...e.base)+.18
  for(const [t,u,h,esc] of e.l){
   if(t==='franja'){k.paño(f,f.largo*u,f.largo*(1-u),y+h,1.3,'#3f3f95','solid',.08);for(let i=0;i<4;i++)k.paño(f,f.largo*(u+.04+i*.21),f.largo*(u+.06+i*.21),y+h,1.3,'#e0a92f','solid',.1)}
   else ponerEnMuro(k,f,f.largo*u,y+h,esc,t==='mercado'?logoMercado(k.n):letrero(k.n))
  }
  yield
 },
 // Frontón de la iglesia con sus tres ventanas altas, la cruz y los machones de la claraboya.
 *nave(k,e){
  if(!k.n)return
  const y=k.altura(...e.centro)+.18,f=frente(...e.p,e.centro),W=f.largo,H=e.h
  for(const [u,w,h,g] of [[.5,1.7,H*.3,H*.5],[.2,.7,H*.12,H*.72],[.8,.7,H*.12,H*.72]])k.paño(f,W*u-w/2,W*u+w/2,y+h,g,'#3a3431','glass',.06)
  k.paño(f,W*.5-1.3,W*.5+1.3,y+.05,2.7,'#4c3527','solid',.08);k.paño(f,W*.5-1.6,W*.5+1.6,y+2.75,.25,'#b8b1a2','solid',.3)
  const o=desde(f,W*.5,.15),t=y+H+min(2.8,W*.17);k.rod(o,o,t-.4,t+1.7,.06,'#5d5a54');k.rod(desde(f,W*.5-.45,.15),desde(f,W*.5+.45,.15),t+1,t+1,.06,'#5d5a54');yield
  for(const l of [e.lado,e.otro]){const g=frente(...l,e.centro),n=9;for(let i=0;i<n;i++){const u=g.largo*(i+.5)/n;k.paño(g,u-.85,u+.85,y+6.1,2.9,'#4a5558','glass',.05)}for(let i=0;i<=n;i++){const u=g.largo*i/n;k.paño(g,max(0,u-.25),min(g.largo,u+.25),y+5,H-5,'#a3563f',LAD,.18)}yield}
 },
 // Torre de apartamentos: franjas verticales de color y las ventanas de cada piso, en las cuatro caras.
 *torre(k,e,c){
  const ed=edificios.filter(q=>q.colegio===c.id)[e.i],y=k.altura(...centro(ed.p))+.18,F=['#b9b3a6','#9c5a4e','#d3cec3','#4d7f8a','#c3bdb1','#8b8f90'],n=k.n
  for(const [j,a] of ed.p.entries()){
   const f=frente(a,ed.p[(j+1)%4],centro(ed.p)),m=max(1,round(f.largo/(n?3.5:12))),w=f.largo/m
   for(let i=0;i<m;i++){
    k.paño(f,i*w+.05,(i+1)*w-.05,y+3,ed.h-3.4,F[(i*(n?1:2)+j*3+e.i)%6],'solid',.05)
    if(n===1)k.paño(f,(i+.28)*w,(i+.72)*w,y+3.4,ed.h-5,'#4a5559','glass',.08)
    else if(n)for(let h=0;h<ed.q-1;h++)k.paño(f,(i+.22)*w,(i+.78)*w,y+3.5+h*(ed.h-3.4)/(ed.q-1),1.35,'#46545a','glass',.09)
   }
   if(n)k.paño(f,.2,f.largo-.2,y+.1,2.6,'#8f8a80','solid',.06);yield
  }
 },
 // Galería del mercado: tres naves a dos aguas sobre columnas, abierta a la calle, con sus frontones de listones y los puestos.
 *galeria(k,e){
  const f=borde(...e.p),L=f.largo,W=e.ancho,w=W/3,n=k.n,Q=(u,v)=>desde(f,u,v),Y=(u,v)=>k.altura(...Q(u,v))+.18,y=max(Y(0,0),Y(L/2,0),Y(L,0)),P=(u,v,h)=>k.punto(Q(u,v),y+h),m=n===2?5:1
  for(let i=0;i<3;i++){
   const a=-W/2+i*w,b=a+w,c=a+w/2
   for(let j=0;j<m;j++){const u=L*j/m,v=L*(j+1)/m;for(const [s,t,d] of [[a,c,1],[c,b,0]]){const hs=d?e.h:e.h+1.9,ht=d?e.h+1.9:e.h;k.b.face('solid',[P(u,s,hs),P(u,t,ht),P(v,t,ht),P(v,s,hs)],j%2?'#77766f':'#6e6d67');k.b.face('solid',[P(u,s,hs-.06),P(v,s,hs-.06),P(v,t,ht-.06),P(u,t,ht-.06)],'#5a5752')}}
   if(i)k.b.face('solid',[P(0,a-.35,e.h+.32),P(0,a+.35,e.h+.32),P(L,a+.35,e.h+.32),P(L,a-.35,e.h+.32)],'#3d6d98')
   for(const u of [0,L]){k.b.face('solid',[P(u,a,e.h),P(u,b,e.h),P(u,c,e.h+1.9)],'#4a443e');if(n===2)for(let j=1;j<16;j++){const v=a+w*j/16,h=1.9*(1-Math.abs(v-c)/(w/2)),o=u?.06:-.06;k.rod(Q(u+o,v),Q(u+o,v),y+e.h,y+e.h+h,.035,'#8d8576')}}
   yield
  }
  // Letrero de la entrada y avisos de cada nave, en trazos.
  const aviso=(t,u,v0,v1,h0,h1,fondo,letra)=>{const [A,B]=u>L/2?[v0,v1]:[v1,v0],s=u>L/2?1:-1,X=(m,g,d)=>k.punto(Q(u+s*d,A+(B-A)*m),y+g);for(const [d,o] of [[.02,1],[-.1,0]]){const p=[X(0,h0,d),X(1,h0,d),X(1,h1,d),X(0,h1,d)];k.b.face('solid',o?p:p.reverse(),fondo)}if(n<2)return;const {ancho,trazos}=palabra(t),W0=abs(v1-v0),H=min((h1-h0)*.58,(W0-.4)/ancho);for(const q of trazos)k.b.face('solid',q.map(([a,g])=>X(.5+a*H/W0,(h0+h1)/2-H/2+g*H,.05)),letra)}
  if(n){aviso('PLAZA DE MERCADO DE BOSA',L+.1,-W/2+.6,W/2-.6,e.h+.05,e.h+1.15,'#2f6b4a','#efe9d6');for(const [i,[t,c]] of [['FRUTAS','#b8432f'],['VERDURAS','#3f7a3f'],['GRANOS','#a8762f']].entries())for(const g of [.3,.68])aviso(t,L*g,-W/2+i*w+1.6,-W/2+(i+1)*w-1.6,3.05,3.7,c,'#efe9d6')}
  for(const v of [-W/2,W/2])caja(k,f,0,L,v-.1,v+.1,y-.8,v<0?e.h+.8:3.8,'#b9ad98')
  if(!n)return
  for(let i=0;i<=3;i++)for(let j=0;j<=(n===2?8:3);j++){const o=Q(L*j/(n===2?8:3),-W/2+i*w);k.rod(o,o,y-.8,y+e.h+.05,.13,'#8f8a80')}
  // Cortinas de los locales que dan a la calle de al lado.
  const g=frente(Q(0,-W/2),Q(L,-W/2),Q(L/2,0)),h=frente(Q(0,W/2),Q(L,W/2),Q(L/2,0));for(const q of [g,h])for(let j=0;j<12;j++)k.paño(q,L*(j+.12)/12,L*(j+.88)/12,y+.1,2.4,['#5f7f73','#8a8f90','#7d5a4c','#5c7590'][j%4],'solid',.13)
  yield
  for(const [u,v] of puestos(L,W)){caja(k,f,u-1.5,u+1.5,v-.7,v+.7,y-.4,1.3,'#8a6a4c','#6d5a45');if(n===2)if(n===2&&k.mats?.['carpinteria-calle'])for(const g of [-1,1]){const j=round(u*3+v*5+g*7);puestoSuelto(k.b,g>0?'frutas':['costales','gaseosa','frutas','cajas','costales'][abs(j)%5],[...desde(f,u,v+g*.72),f.ux,f.uz,g,abs(j*37)%991+1],.2,k.altura,k.T,undefined,'fruver',2.1)}
   {const t=['#a8433d','#2f7f63','#3d6d98','#c08a35'][floor(azar(u,v,9)*4)];caja(k,f,u-1.6,u+1.6,v-.95,v+.95,y+2.35,.07,t);for(const s of [-1.45,1.45])for(const r of [-.8,.8])k.rod(desde(f,u+s,v+r),desde(f,u+s,v+r),y,y+2.36,.03,'#8d9194')}
   if(n===2)for(let j=0;j<4;j++)caja(k,f,u-1.4+j*.72,u-.76+j*.72,v-.6,v+.6,y+.9,.16+.1*azar(u,v,j),['#c2572e','#6f8f3a','#d0a636','#8f3f4a','#b9a05c','#4f7a3c'][floor(azar(u,j,v)*6)])}
  yield
 },
 // Nave en obra: pórtico de concreto a la vista, paños de ladrillo y los vanos altos todavía abiertos.
 *marco(k,e){
  if(!k.n)return
  const f=frente(...e.p,e.centro),l=f.largo,n=round(l/7),y=k.altura(...e.centro)+.18,c='#b5afa3',w=l/n
  for(let i=0;i<n;i++)if((i*5+round(l))%4)k.paño(f,i*w+.3,(i+1)*w-.3,y+e.h*.52,e.h*.36,'#34322f','solid',.04)
  yield
  for(let i=0;i<=n;i++)k.paño(f,max(0,i*w-.25),min(l,i*w+.25),y-1,e.h+1,c,'solid',.14)
  for(const h of [.48,.7,.95])k.paño(f,0,l,y+e.h*h-.2,.42,c,'solid',.1)
  yield
 }
})
// ---------- Cerramientos, senderos y mobiliario ----------
const TINTAS=['#5f7a84','#a88a4e','#75586a','#55735f','#9c5f4c','#aaa08c','#4a5670']
function pared(k,mats,{t,h,c,p:[a,q]}){
 const n=k.n;if(!n&&t!=='muro'&&t!=='mural')return
 const l=largo(a,q),u=(q[0]-a[0])/l,v=(q[1]-a[1])/l,P=(s,y,o=0)=>[a[0]+u*s-v*o,y,a[1]+v*s+u*o],col=rgb(c)
 if(t==='muro'||t==='mural'){
  for(const s of [1,-1]){const F=[P(0,-.5,.1*s),P(l,-.5,.1*s),P(l,h,.1*s),P(0,h,.1*s)];k.b.face('concretoFoto',s<0?F.reverse():F,col,s<0?[0,h/3,l/3,h/3,l/3,0,0,0]:[0,0,l/3,0,l/3,h/3,0,h/3])}
  k.b.face('solid',[P(0,h,.13),P(l,h,.13),P(l,h,-.13),P(0,h,-.13)],rgb('#8f8c84'))
  // Pintura de barrio resumida en manchas de color, sin letras.
  if(n&&t==='mural')for(const s of [1,-1]){
   const e=.115*s,cara=(q,co,o=0)=>{const F=q.map(([i,y])=>P(i,y,e+o*s));k.b.face('solid',s<0?F.reverse():F,rgb(co))},m=max(1,round(l/3.4)),w=l/m
   for(let i=0;i<m;i++){
    const g=azar(a[0]+i,a[1],s),x=i*w,co=TINTAS[floor(g*7)];cara([[x,.1],[x+w,.1],[x+w,h*.86],[x,h*.86]],co)
    if(n<2)continue
    // Cerros, sol y ondas, a grandes rasgos.
    const c2=TINTAS[floor(azar(i,a[0],s+2)*7)],c3=TINTAS[floor(azar(i,a[1],s+4)*7)]
    if(g<.5){cara([[x+.1,.12],[x+w*.55,.12],[x+w*.3,h*(.45+.2*g)]],c2,.005);cara([[x+w*.35,.12],[x+w-.05,.12],[x+w*.68,h*(.6-.2*g)]],c3,.009)}
    else for(let r=0;r<3;r++)cara([[x,.25+r*h*.22],[x+w*.5,.5+r*h*.22],[x+w*.5,.72+r*h*.22],[x,.46+r*h*.22]],r%2?c2:c3,.005),cara([[x+w*.5,.5+r*h*.22],[x+w,.25+r*h*.22],[x+w,.46+r*h*.22],[x+w*.5,.72+r*h*.22]],r%2?c2:c3,.005)
   }
  }
  return
 }
 const z=t==='reja'?.25:.12
 if(n===2){for(const s of [1,-1]){const F=[P(0,-.4,.08*s),P(l,-.4,.08*s),P(l,z,.08*s),P(0,z,.08*s)];k.b.face('solid',s<0?F.reverse():F,rgb('#a9a69c'))}k.b.face('solid',[P(0,z,.08),P(l,z,.08),P(l,z,-.08),P(0,z,-.08)],rgb('#a9a69c'))}
 if(mats?.cerca){const w=t==='malla'?16:0;k.b.face('cerca',[P(0,z),P(l,z),P(l,h),P(0,h)],col,[32,w,l+32,w,l+32,w+h-z,32,w+h-z]);if(n===2)for(const y of [h-.06,z+.05])k.b.face('cerca',[P(0,y,.01),P(l,y,.01),P(l,y+.1,.01),P(0,y+.1,.01)],col,[32,32,l+32,32,l+32,32.25,32,32.25])}
 else k.b.face('solid',[P(0,h-.1),P(l,h-.1),P(l,h),P(0,h)],col)
 const m=n===2?round(l/2.6):1;for(let i=0;i<m;i++){const o=P(l*i/m,0);k.b.rod('solid',col,[o[0],-.2,o[2]],[o[0],h+.04,o[2]],.045,.045,4)}
}
const banca=(k,[x,z,f])=>{const P=(u,v)=>[x+u*cos(f)-v*sin(f),z+u*sin(f)+v*cos(f)],s=k.b;const c=(co,u,y,v,w,h,d)=>{const [X,Z]=P(u,v);s.box('solid',rgb(co),X,y,Z,w,h,d,f)};c('#b9b4a8',0,.5,0,1.8,.12,.48);for(const u of [-.7,.7])c('#8f8b81',u,.25,0,.16,.5,.4)}
const aparato=(k,[x,z,f])=>{const P=(u,y,v)=>[x+u*cos(f)-v*sin(f),y,z+u*sin(f)+v*cos(f)],r=(c,a,b,g=.045)=>k.b.rod('solid',rgb(c),P(...a),P(...b),g,g,5);for(const u of [-2,0,2]){r('#e0a63a',[u,0,-.6],[u,2.1,-.6],.06);r('#e0a63a',[u,0,.6],[u,2.1,.6],.06);r('#3a5f8c',[u,2.05,-.6],[u,2.05,.6]);r('#3a5f8c',[u,.75,-.6],[u,.75,.6])}r('#3a5f8c',[-2,2.05,-.6],[2,2.05,-.6])}
const poste=(k,[x,z,f,h])=>{const b=k.b,P=(u,y)=>[x+u*cos(f),y,z+u*sin(f)];b.rod('solid',rgb('#9ea3a4'),[x,-.3,z],[x,h,z],.14,.08,6);b.rod('solid',rgb('#7d8283'),P(-1,h-.2),P(1,h-.2),.05,.05,4);for(const u of [-.8,-.27,.27,.8]){const [X,,Z]=P(u,0);b.box('solid',rgb('#dfe2df'),X,h-.02,Z,.4,.3,.22,f)}}
export function murosInstitucionales(id,rect){
 S.murosInstitucionales(id,rect)
 for(const {p:[a,b],t} of tramosCierre.get(id)??[])rect(...entre(a,b,.5),largo(a,b),t[0]==='m'&&t!=='malla'?.3:.16,atan2(b[1]-a[1],b[0]-a[0]))
 for(const [x,z] of suyos.reflectores.get(id)??[])rect(x,z,.3,.3,0)
 for(const [x,z,f] of suyos.bancas.get(id)??[])rect(x,z,1.8,.5,f)
 for(const [x,z] of suyos.bolardos.get(id)??[])rect(x,z,.3,.3,0)
 for(const c of sitios)for(const e of c.extras){
  if(e.t==='rampas')for(const [x,z,w,d] of e.l)if(celdaDe([x,z])===id)rect(x,z,w,d,.45)
  if(celdaDe(medio(e.p))!==id)continue
  const f=borde(...e.p),g=atan2(f.uz,f.ux)
  if(e.t==='techado')for(let i=0;i<=3;i++)for(const s of [-1,1])rect(...desde(f,f.largo*i/3,s*(e.fondo/2-.5)),.3,.3,g)
  if(e.t==='galeria'){for(const [u,v] of puestos(f.largo,e.ancho))rect(...desde(f,u,v),3,1.4,g);for(const v of [-1,1])rect(...desde(f,f.largo/2,v*e.ancho/2),f.largo,.3,g);for(let i=1;i<3;i++)for(let j=0;j<=8;j++)rect(...desde(f,f.largo*j/8,-e.ancho/2+i*e.ancho/3),.3,.3,g)}
  if(e.t==='rampa')rect(...desde(f,f.largo/2-.3),f.largo-.6,e.ancho,g)
 }
 const g=atan2(uz,ux)
 for(const f of cementerio.filas)if(MACIZO[f[4]]){const n=ceil((f[1]-f[0])/40);for(let i=0;i<n;i++){const s=f[0]+(f[1]-f[0])*(i+.5)/n,m=L(s,(f[2]+f[3])/2);if(celdaDe(m)===id)rect(...m,(f[1]-f[0])/n,f[3]-f[2],g)}}
 if(celdaDe(cementerio.portada[0])===id){
  const e=borde(...cementerio.portada),f=atan2(e.uz,e.ux),m=e.largo/2,w=m-1.5;for(const s of [-1,1])rect(...desde(e,m+s*(1.5+w/2)),w,.7,f)
  for(const [a,b] of cementerio.flores){const q=frente(a,b,[-9760,13940]);rect(...desde(q,q.largo/2,-1),q.largo,3.3,atan2(q.uz,q.ux))}
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 yield* dibujarConjunto(S,b,t,n,d,altura,T,mats)
 const s=tools(b,altura,T,n),k={...herramientas(b,altura,T),n,T,mats,s}
 for(const [m,q,co,i] of texturas)if(celdaDe(centro(q))===id)yield* tender(k,q,[26,15,7.8][n],(m==='paving'?.186:.214)+i*.002,m,co,m==='paving'?2:4)
 for(const c of sitios)for(const ed of c.edificios)if(ed.luces&&n&&celdaDe(centro(ed.p))===id){
  // Lucernarios azules sobre la losa.
  const [A,B,C,D]=ed.p,y=altura(...centro(ed.p))+.18+ed.h
  for(const [u,v] of ed.luces){const q=[entre(entre(A,B,u),entre(D,C,u),.18),entre(entre(A,B,v),entre(D,C,v),.18),entre(entre(A,B,v),entre(D,C,v),.82),entre(entre(A,B,u),entre(D,C,u),.82)];k.prisma(horario(q),y,.7,ed.vidrio??'#3a64ad',ed.vidrio??'#3f6fc0')}yield
 }
 for(const [c,q] of pintadas)if(celdaDe(centro(q))===id){if(n===2)yield* explanada(s,horario(q),.2235,c,'solid');else s.ground(q,.262,c,'solid',true);yield}
 let i=0
 for(const q of tramosSendero.get(id)??[]){
  if(!n&&q.w<4)continue
  yield* franja(k,...q.p,q.w,.194+q.i%2*.003,q.c);if(n===2)yield* tender(k,Array.from({length:8},(_,g)=>[q.p[0][0]+q.w/2*cos(g*PI/4),q.p[0][1]+q.w/2*sin(g*PI/4)]),8,.192,'paving',q.c)
  if(++i%8===0)yield
 }
 for(const q of tramosCierre.get(id)??[]){pared(k,mats,q);if(++i%8===0)yield}
 yield
 if(n)for(const [x,z,r,c] of suyos.discos.get(id)??[]){s.ground(Array.from({length:n===2?18:10},(_,g,)=>[x+r*cos(g*2*PI/(n===2?18:10)),z+r*sin(g*2*PI/(n===2?18:10))]),.232,c,'solid',true)}
 if(n)for(const q of suyos.reflectores.get(id)??[])poste(k,q)
 if(n)for(const [x,z] of suyos.bolardos.get(id)??[]){b.rod('solid',0xb9a25e,[x,-.1,z],[x,.52,z],.15,.12,n===2?8:4);if(n===2)b.rod('solid',0xc9b374,[x,.52,z],[x,.62,z],.12,.03,8)}
 if(n===2){
  for(const q of suyos.infantiles.get(id)??[]){juegos(b,...q,T);yield}
  for(const q of suyos.gimnasios.get(id)??[])aparato(k,q)
  for(const q of suyos.bancas.get(id)??[])banca(k,q)
 }
 if(id===celdaDe(L(80,25))){yield* tumbas(k,s);yield* portada(k);for(const f of cementerio.flores)yield* flores(k,f)}
}
