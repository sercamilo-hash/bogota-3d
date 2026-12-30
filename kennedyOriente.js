// Oriente de Kennedy: el Estadio Metropolitano de Techo, el Homecenter y el Metro de la 68, los colegios y los templos de
// Carvajal, La Alquería y Timiza, y los parques. Las huellas y los pisos están en kennedyOrienteDatos.js; las rejas, en
// source/predios/cerramientos/kennedyOriente.json. Usa las herramientas de los almacenes (almacenesMarcas.js).
import {borde,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {cargarPagina} from './relieve.js'
import {canchas} from './canchasDatos.js'
import {pintarCanchas} from './canchas.js'
import {marcas,sede,cara,frente,celdaDe,dentro,lote,dibujarLote,nave,franjas,corralCarritos,filaCarritos,logoHomecenter,logoConstructor,logoMetro,ventanal} from './almacenesMarcas.js'
import {F,O,S,N,E,H,M,Q,R,K,eje,caja,torres,campanario,coliseo,predios,suelos,pastizales,copas,multicanchas,sinteticas,arcos,reflectores,juegos,metidos,parejas,galpones,arrumes,laguna} from './kennedyOrienteDatos.js'
const {sin,cos,min,max,floor,ceil,round,atan2,hypot,abs,sqrt,PI}=Math
const azar=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
const medio=p=>p.reduce(([x,z],[a,c])=>[x+a/p.length,z+c/p.length],[0,0])
const BRI='ladrilloFoto',teja='#b5714f',concreto='#b9b5aa',vidrio='#46565d'

// ---------- Parqueadero del Homecenter ----------
export const parqueaderos=[lote({id:'homecenterSur',pisos:[[[-4225,11181],[-4204,11179],[-4196,11226],[-4179,11228],[-4175.5,11266.5],[-4216,11263.5],[-4218,11226]]],
 filas:[[[-4220.5,11186],[-4216.5,11224],-1,.8],[[-4205,11184],[-4199.5,11222],1,.75],[[-4207,11232],[-4204.5,11257],2,.8],[[-4185,11231],[-4181.5,11260],2,.7]]})]
const nombre='kennedyOriente'
const sinVacio=Object.fromEntries(Object.entries(predios).map(([id,p])=>[id,p]))
const G=sede({predios:sinVacio,lotes:parqueaderos,nombre,otras:['-22_38']})
const celdasDe=puntos=>puntos.map(p=>celdaDe(p))
const areaDe=p=>abs(p.reduce((s,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*z},0))/2
const cruza=(id,p)=>{const [i,j]=id.split('_').map(Number),x=p.map(q=>q[0]),z=p.map(q=>q[1]);return max(...x)>i*256-128&&min(...x)<i*256+128&&max(...z)>j*256-243&&min(...z)<j*256+13}
const alrededor=p=>{const x=p.map(q=>q[0]),z=p.map(q=>q[1]),o=[];for(let i=floor((min(...x)+128)/256);i<=floor((max(...x)+128)/256);i++)for(let j=floor((min(...z)+243)/256);j<=floor((max(...z)+243)/256);j++)o.push(i+'_'+j);return o}
/** Celdas donde sólo se retiran copas que caen dentro de una cancha. */
export const conCanchas='-16_45 -16_46 -17_45 -18_42 -18_43 -18_44 -18_48 -18_49 -19_42 -19_43 -19_44 -19_45 -19_49 -20_40 -20_41 -20_42 -20_45 -20_46 -20_48 -21_38 -21_42 -21_43 -21_45 -21_47 -21_48 -21_49 -22_40 -22_44 -22_45 -22_46 -22_47 -22_48 -23_39 -23_41 -23_43 -23_47 -23_49 -24_43 -24_44 -24_45 -24_47 -24_48 -24_49 -24_53 -25_48 -25_49 -25_50'.split(' ')
export const celdasKennedy=[...new Set([...G.celdas,...conCanchas,...suelos.flatMap(q=>alrededor(q[1]).filter(c=>areaDe(enCelda(q[1],c))>60)),...celdasDe([N(0,0),E(0,0),...torres,campanario,...reflectores,...copas,...multicanchas,...sinteticas,...arcos,...juegos,...metidos,laguna,[-5334.9,10108.6],...galpones,...arrumes])])]
export const sustituye=G.sustituye
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
// Recorte de un contorno a los límites de la celda.
function enCelda(p,id){
 const [i,j]=id.split('_').map(Number)
 for(const [e,lim,g] of [[0,i*256-128,1],[0,i*256+128,-1],[1,j*256-243,1],[1,j*256+13,-1]])p=p.flatMap((q,k)=>{
  const a=p[(k+p.length-1)%p.length],f=(a[e]-lim)*g,h=(q[e]-lim)*g,o=[]
  if(f*h<0){const t=f/(f-h);o.push([a[0]+(q[0]-a[0])*t,a[1]+(q[1]-a[1])*t])}
  if(h>=0)o.push(q)
  return o
 })
 return p
}
const lisas=parejas.map(q=>Object.values(canchas).flat().find(c=>hypot(c[0]-q[0][0],c[1]-q[0][1])<1))
const enCancha=([x,z,a,L,W],p,m=.6)=>{const u=cos(a),v=sin(a),d=p[0]-x,e=p[1]-z;return abs(d*u+e*v)<L/2+m&&abs(e*u-d*v)<W/2+m}
export function arboladoOnce(id,d){
 if(!celdasKennedy.includes(id)||d[2].some(z=>z[3]===nombre+'·'))return
 G.arboladoOnce(id,d)
 const aparte=[...multicanchas,...sinteticas],mias=[...(canchas[id]??[]),...aparte]
 d[3]=d[3].filter(t=>!mias.some(c=>enCancha(c,t))&&!metidos.some(q=>q[0]===t[0]&&q[1]===t[1]))
 for(const [tipo,p,acabado] of suelos)if(cruza(id,p)){const q=enCelda(p,id);if(areaDe(q)>60)d[2].unshift(acabado?[tipo,q,acabado]:[tipo,q])}
 // El sendero de una cancha genérica debajo de la que dibujamos aparte sobra.
 d[2]=d[2].filter(z=>z[0]!==4||![...aparte,...lisas].some(c=>enCancha(c,medio(z[1]))))
 for(const t of copas)if(celdaDe(t)===id&&!d[3].some(q=>hypot(q[0]-t[0],q[1]-t[1])<3))d[3].push([...t])
 d[2].push([5,[],'mapa',nombre+'·'])
}

// ---------- Choques de lo que no es un predio ----------
export function murosInstitucionales(id,rect){
 const pon=(p,w,l,g=0)=>{if(celdaDe(p)===id)rect(...p,w,l,g)}
 // Las tribunas de tubo se parten para que cada tramo choque en su celda.
 for(let v=-32;v<=32;v+=8)pon(N(-5.7,v),11.6,8,N.g)
 for(let v=-51;v<=51;v+=8.5)pon(E(-5.7,v),11.6,8.6,E.g)
 for(const p of torres)pon(p,2.2,2.2,F.g)
 for(const v of [-7,9])pon(F(-41.5,v),1.4,7,F.g)
 for(const c of arcos)for(const s of [-1,1])for(const w of [-3.7,3.7])pon(eje(c[0],c[1],c[2])(s*(c[3]/2-1.5),w),.25,.25,c[2])
 for(const p of reflectores)pon(p,.4,.4)
 pon(campanario,3.4,1.5,.42);pon(M(17.5,-46.5),15,4,M.g) // el cubo de la entrada del Metro
 pon([-5334.9,10108.6],31,1,.768) // el portal de Plaza de las Américas sale un metro del predio
 for(const [w,l] of [[16.4,5.4],[13.4,8.8],[8.6,11.4]])pon([laguna[0],laguna[1]],w,l,.2)
 for(const [x,z,a,l,w] of [...galpones,...arrumes])for(let m=ceil(l/12),i=0;i<m;i++)pon(eje(x,z,a)((i+.5)*l/m-l/2,0),l/m+.05,w,a)
 for(const [x,z,a,L] of multicanchas)for(const s of [-1,1])pon(eje(x,z,a)(s*(L/2-.4),0),.35,.35,a)
 for(const [x,z,a] of juegos){const P=eje(x,z,a);pon(P(0,0),1.6,1.6,a);pon(P(5.5,0),.3,2.6,a)}
}

// ---------- Piezas ----------
/** Edificio de ladrillo con fajas de concreto y ventanas por crujías. o: {pisos,alto,muro,techo,faja,puerta:[x,z],ciegos,cornisa,vano} */
function* ladrillo(k,p,{pisos=2,alto=3.2,muro=teja,techo='#8d8c87',faja=concreto,marco='#d9dad6',puerta,ciego=()=>false,crujia=6.2,cornisa=.5,material=BRI}={}){
 const {q,L,y}=yield* nave(k,{p,h:pisos*alto+cornisa,muro,material,techo,zocalo:null,remate:faja,antepecho:cornisa})
 const pie=min(y,...q.map(c=>k.altura(...c)))-.4
 const acceso=puerta&&L.reduce((m,e)=>{const s=(puerta[0]-e.a[0])*e.ux+(puerta[1]-e.a[1])*e.uz,d=hypot(puerta[0]-e.a[0]-e.ux*s,puerta[1]-e.a[1]-e.uz*s);return s>1.6&&s<e.largo-1.6&&d<m.d?{e,s,d}:m},{d:9})
 for(const e of L){
  if(e.largo<2.4)continue
  const W=e.largo,solo=ciego(e),c=max(1,round(W/crujia)),w=W/c
  if(k.n)k.paño(e,0,W,pie,y+.35-pie,'#8f7f72','solid',.05)
  for(let i=0;i<pisos;i++){
   const h=y+i*alto
   if(k.n&&i)k.paño(e,0,W,h-.18,.34,faja,'solid',.07)
   if(solo)continue
   for(let j=0;j<c;j++){
    const a=j*w+.45,b=(j+1)*w-.45
    if(b-a<1||azar(j+i*7,W)<.06)continue
    if(!i&&acceso?.e===e&&acceso.s>a-1.6&&acceso.s<b+1.6)continue
    if(k.n===2)ventanal(k,e,a,b,h+1,alto-1.65,{paso:1.25,cruces:1,vidrio,marco,salida:.03})
    else if(k.n||j%2===0)k.paño(e,a,b,h+1,alto-1.65,vidrio,k.n?'glass':'solid',.04)
   }
   yield
  }
  if(k.n)k.paño(e,0,W,y+pisos*alto-.1,.3,faja,'solid',.08)
 }
 if(acceso?.e&&k.n){
  const {e,s}=acceso
  k.paño(e,s-1.5,s+1.5,y-.1,2.6,'#33403f','glass',.08);k.paño(e,s-1.62,s+1.62,y+2.5,.2,faja,'solid',.12)
  k.prisma([desde(e,s-2.4,0),desde(e,s+2.4,0),desde(e,s+2.4,1.8),desde(e,s-2.4,1.8)],y+2.75,.18,faja)
  if(k.n===2)for(const u of [s-1.5,s-.04,s+1.42])k.paño(e,u,u+.08,y-.1,2.6,marco,'solid',.11)
 }
 return {q,L,y}
}
// Cubierta a dos aguas sobre el rectángulo a,b,c,d con la cumbrera del medio de ab al medio de dc.
function dosAguas(k,[a,b,c,d],y,sube,color,muro,alero=.6,material=BRI){
 const l=hypot(b[0]-a[0],b[1]-a[1]),t=alero/l,A=entre(a,b,-t),B=entre(a,b,1+t),C=entre(d,c,1+t),D=entre(d,c,-t),m=entre(a,b,.5),o=entre(d,c,.5),b0=y-sube*t*2
 const pon=(q,h)=>k.b.face('solid',q.map((p,i)=>k.punto(p,h[i])),color)
 pon([A,D,o,m],[b0,b0,y+sube,y+sube]);pon([m,o,C,B],[y+sube,y+sube,b0,b0])
 for(const [p,q,r] of [[b,a,m],[d,c,o]])k.b.face(material,[p,q,r].map((s,i)=>k.punto(s,y+(i===2?sube:0))),muro,[0,0,l*.5,0,l*.25,sube*.5])
}
function* granja(k,p){
 const y=max(...p.map(q=>k.altura(...q)))+.18,pie=min(...p.map(q=>k.altura(...q)))-.4,q=horario(p),L=q.map((a,i)=>borde(a,q[(i+1)%4])),i=L[0].largo<L[1].largo?0:1,r=[0,1,2,3].map(j=>q[(i+j)%4])
 for(const [j,e] of L.entries()){
  k.paño(e,0,e.largo,pie,y+2.8-pie,'#d9cfb8');if(!k.n)continue
  k.paño(e,0,e.largo,pie,y+.7-pie,'#8a4a34','solid',.04);if(e.largo<5)continue
  const u=e.largo/2;k.paño(e,u-.5,u+.5,y-.1,2.2,'#5a3a26','solid',.06);for(let v=1.1;v+1.1<e.largo;v+=2.6)if(abs(v+.5-u)>1.3)k.paño(e,v,v+1.1,y+1,1.1,'#44565b','glass',.05)
 }
 dosAguas(k,r,y+2.8,1.3,'#a9583c','#d9cfb8',.6,'solid');yield
}
function cruz(k,p,y,g,alto=1.8,c='#3b3d3e'){
 const u=[cos(g)*.45,sin(g)*.45];k.rod(p,p,y,y+alto,.07,c);k.rod([p[0]-u[0],p[1]-u[1]],[p[0]+u[0],p[1]+u[1]],y+alto*.68,y+alto*.68,.07,c)
}
/** Gradas entre v0 y v1: u1 es la primera fila (altura y0) y u0 la última (y1). */
function* gradas(k,P,{u0,u1,v0,v1,y0,y1,filas,silla,huella,paso='#e2b02c',pasillos=0}){
 const y=k.altura(P.x,P.z)+.18,m=k.n===2?filas:k.n?ceil(filas/3):1,du=(u1-u0)/m,dh=(y1-y0)/m
 const cortes=[v0];if(k.n===2&&pasillos)for(let i=0;i<pasillos;i++){const c=v0+(v1-v0)*(i+.5)/pasillos;cortes.push(c-.6,c+.6)}
 cortes.push(v1)
 for(let i=0;i<m;i++){
  const a=u1-i*du,b=a-du,h=y+y0+i*dh,g=h+dh
  for(let j=0;j<cortes.length-1;j++){
   const p=cortes[j],q=cortes[j+1],es=j%2===1
   if(k.n===0){k.b.face('solid',[k.punto(P(a,q),h),k.punto(P(a,p),h),k.punto(P(b,p),g),k.punto(P(b,q),g)],huella);continue}
   k.b.face('solid',[k.punto(P(a,q),h),k.punto(P(a,p),h),k.punto(P(a,p),g),k.punto(P(a,q),g)],es?paso:silla)
   k.b.face('solid',[k.punto(P(a,q),g),k.punto(P(a,p),g),k.punto(P(b,p),g),k.punto(P(b,q),g)],es?paso:huella)
  }
  yield
 }
 return y
}
/** Cubierta en ondas a lo largo de v, sobre vigas. */
function* ondas(k,P,y,{u0,u1,v0,v1,h0,h1,cuantas,alto=.55,vigas,color='#aeaaa2',bajo='#d9d6cd'}){
 const m=k.n===2?cuantas*4:k.n?cuantas*2:1,h=u=>h0+(h1-h0)*(u-u0)/(u1-u0)
 for(let i=0;i<m;i++){
  const a=u0+(u1-u0)*i/m,b=u0+(u1-u0)*(i+1)/m,z=t=>k.n?alto*abs(sin(PI*t*cuantas/m)):0,A=y+h(a)+z(i),B=y+h(b)+z(i+1)
  k.b.face('solid',[k.punto(P(a,v1),A),k.punto(P(b,v1),B),k.punto(P(b,v0),B),k.punto(P(a,v0),A)],color)
  if(k.n===2)k.b.face('solid',[k.punto(P(a,v0),A-.12),k.punto(P(b,v0),B-.12),k.punto(P(b,v1),B-.12),k.punto(P(a,v1),A-.12)],bajo)
  if(i%12===11)yield
 }
 if(!k.n)return
 for(let i=0;i<vigas;i++){
  const v=v0+1+(v1-v0-2)*i/(vigas-1),q=(u,d,e)=>k.punto(P(u,v+d),y+h(u)-e)
  for(const d of [-.25,.25]){const c=[q(u0,d,.85),q(u1,d,.35),q(u1,d,-.05),q(u0,d,-.05)];k.b.face('solid',d<0?[...c].reverse():c,concreto)}
  k.b.face('solid',[q(u0,-.25,.85),q(u1,-.25,.35),q(u1,.25,.35),q(u0,.25,.85)],'#8f8c83')
 }
 yield
}
// Torre de luz: poste sobre pedestal de ladrillo y panel de reflectores hacia el centro de la cancha.
function torre(k,p){
 const y=k.altura(...p),g=atan2(F.z-p[1],F.x-p[0]),P=eje(...p,g),c='#6d7375'
 k.prisma(caja(P,-1,1,-1,1),y-.3,1.9,teja,concreto,BRI);k.b.rod('solid',c,k.punto(p,y+1.5),k.punto(p,y+27),.34,.2,k.n===2?8:5)
 const r=(v,h)=>k.punto(P(.35,v),y+h)
 k.b.face('solid',[r(-2.6,25),r(2.6,25),r(2.6,28.4),r(-2.6,28.4)],k.n?'#4c5255':'#aeb3b3')
 if(k.n)for(let i=0;i<3;i++)for(let j=0;j<4;j++){const [a,b]=[-2.25+j*1.2,25.3+i*1.05],s=(v,h)=>k.punto(P(.5,v),y+h);k.b.face('solid',[s(a,b),s(a+.9,b),s(a+.9,b+.75),s(a,b+.75)],'#eef0ea')}
 if(k.n===2)for(let h=3;h<24;h+=1.1)k.rod(P(-.42,-.22),P(-.42,.22),y+h,y+h,.025,'#8d9392')
}
function porteria(k,[x,z,a,L]){
 for(const s of [-1,1]){
  const P=eje(x,z,a),u=s*(L/2-1.5),y=k.altura(...P(u,0))+.18,q=s*1.7,c='#f1f2ee'
  for(const w of [-3.66,3.66]){k.rod(P(u,w),P(u,w),y-.1,y+2.44,.06,c);if(k.n===2){k.rod(P(u,w),P(u+q,w),y+2.44,y+.1,.03,'#c9cdca')}}
  k.rod(P(u,-3.66),P(u,3.66),y+2.44,y+2.44,.06,c)
  if(k.n===2){k.rod(P(u+q,-3.66),P(u+q,3.66),y+.12,y+.12,.03,'#c9cdca');for(let w=-3;w<3.5;w+=.75)k.rod(P(u,w),P(u+q,w),y+2.44,y+.12,.012,'#e3e6e2')}
 }
}
// Cancha múltiple de concreto pintado con sus dos tableros.
function* multicancha(k,s,[x,z,a,L,W,zona,orilla]){
 const P=eje(x,z,a),y=k.altura(x,z)
 yield* explanada(s,caja(P,-L/2-1,L/2+1,-W/2-1,W/2+1),.215,orilla,'paving');yield* explanada(s,caja(P,-L/2,L/2,-W/2,W/2),.235,zona,'paving')
 if(!k.n)return
 const raya=(a,b)=>s.strip(P(...a),P(...b),.1,.262,'#e9ebe6','solid',true),l=L/2-.4,w=W/2-.4
 for(const [a,b] of [[[-l,-w],[l,-w]],[[l,-w],[l,w]],[[l,w],[-l,w]],[[-l,w],[-l,-w]],[[0,-w],[0,w]]])raya(a,b)
 for(const t of [-1,1]){
  raya([t*l,-1.8],[t*(l-5.6),-1.8]);raya([t*(l-5.6),-1.8],[t*(l-5.6),1.8]);raya([t*(l-5.6),1.8],[t*l,1.8])
  const e=t*(L/2-.4),r=e-t*1.2;k.rod(P(e,0),P(e,0),y,y+3,.09,'#54595b');k.rod(P(e,0),P(r,0),y+3,y+3.2,.07,'#54595b')
  const q=(w,h)=>k.punto(P(r,w),y+h);k.b.face('solid',[q(-.9,2.8),q(.9,2.8),q(.9,3.9),q(-.9,3.9)],'#eceeea')
  if(k.n===2)for(let i=0;i<8;i++){const f=i*PI/4,g=(i+1)*PI/4,o=r-t*.32;k.rod(P(o+.23*cos(f),.23*sin(f)),P(o+.23*cos(g),.23*sin(g)),y+3.05,y+3.05,.018,'#d2572c')}
 }
 yield
}
// Rodadero con su torre y columpio de dos puestos.
function juego(k,[x,z,a]){
 const P=eje(x,z,a),y=k.altura(x,z)+.18,q=(u,v,h)=>k.punto(P(u,v),y+h)
 for(const [u,v] of [[-.7,-.7],[.7,-.7],[.7,.7],[-.7,.7]])k.rod(P(u,v),P(u,v),y-.2,y+2.9,.06,'#d2572c')
 k.b.face('solid',[q(-.7,.7,1.4),q(.7,.7,1.4),q(.7,-.7,1.4),q(-.7,-.7,1.4)],'#3f7fb8')
 for(const s of [-1,1])k.b.face('solid',[q(s*.95,-.95,2.8),q(s*.95,.95,2.8),q(0,.95,3.5),q(0,-.95,3.5)],'#e2b02c')
 k.b.face('solid',[q(-.7,.35,1.4),q(-3.3,.35,.25),q(-3.3,-.35,.25),q(-.7,-.35,1.4)],'#e2b02c')
 for(const v of [-1.9,1.9])for(const u of [4.6,6.4])k.rod(P(u,v),P(5.5,v),y-.2,y+2.3,.05,'#3f7fb8')
 k.rod(P(5.5,-1.9),P(5.5,1.9),y+2.3,y+2.3,.05,'#3f7fb8')
 for(const v of [-.9,.9]){for(const d of [-.22,.22])k.rod(P(5.5,v+d),P(5.5,v+d),y+.55,y+2.3,.014,'#8d9392');k.b.face('solid',[q(5.35,v-.24,.55),q(5.35,v+.24,.55),q(5.65,v+.24,.55),q(5.65,v-.24,.55)],'#2b2d2f')}
}

// ---------- Tribunas de tubo del estadio: gradas amarillas sobre marcos de acero ----------
function* tubular(k,P,largo,pasillos){
 const l=largo/2,y=yield* gradas(k,P,{u0:-11,u1:0,v0:-l,v1:l,y0:1.1,y1:6.4,filas:11,silla:'#d8a92e',huella:'#cdbf8e',pasillos})
 const Z=(u,v,h)=>k.punto(P(u,v),y+h)
 k.b.face('solid',[Z(0,l,-.6),Z(0,-l,-.6),Z(0,-l,1.1),Z(0,l,1.1)],'#c9c5ba')
 // Atrás y a los lados se ve la estructura: fondo oscuro y, delante, los tubos.
 k.b.face('solid',[Z(-10.6,-l,-.6),Z(-10.6,l,-.6),Z(-10.6,l,6.2),Z(-10.6,-l,6.2)],'#5b6062')
 for(const s of [-1,1]){const v=s*(l-.05),q=[Z(0,v,-.6),Z(-10.6,v,-.6),Z(-10.6,v,6.2),Z(0,v,1.1)];k.b.face('solid',s<0?q:q.reverse(),'#6a6f70')}
 yield
 if(!k.n)return
 const m=round(largo/(k.n===2?4.5:9))
 for(let i=0;i<=m;i++){const v=-l+largo*i/m;k.rod(P(-11,v),P(-11,v),y-.5,y+7.5,.06,'#b9bebd');if(k.n===2&&i<m)k.rod(P(-10.9,v),P(-10.9,v+largo/m),y,y+6,.04,'#9fa5a4');if(i%8===7)yield}
 for(const h of [6.9,7.5])k.rod(P(-11,-l),P(-11,l),y+h,y+h,.045,'#e2b02c')
 for(const h of [1.6,2.1])k.rod(P(.05,-l),P(.05,l),y+h,y+h,.04,'#d9dbd8');yield
}

const dibujos={
 // ---------- Techo: tribuna occidental de concreto, con la cubierta en ondas volada hacia la cancha ----------
 *2209818138(k){
  const y=yield* gradas(k,O,{u0:-9,u1:21.6,v0:-28.2,v1:28.2,y0:1.3,y1:9.2,filas:15,silla:'#a9a59b',huella:'#bdb9ae',pasillos:5}),Z=(u,v,h)=>k.punto(O(u,v),y+h),B=(u,v,w,l,h0,h1,c,t=c)=>k.prisma(caja(O,u-w/2,u+w/2,v-l/2,v+l/2),y+h0,h1-h0,c,t)
  k.b.face('solid',[Z(21.6,28.2,-.6),Z(21.6,-28.2,-.6),Z(21.6,-28.2,1.3),Z(21.6,28.2,1.3)],'#8f8c83')
  // Testeros: concreto bajo la gradería, con la puerta y la ventana hundidas entre los pórticos.
  for(const s of [-1,1]){
   const v=s*28.2,f=q=>k.b.face('solid',s<0?q:[...q].reverse(),concreto)
   f([Z(21.6,v,-.6),Z(-9,v,-.6),Z(-9,v,9.2),Z(21.6,v,1.3)]);f([Z(-9,v,-.6),Z(-16.8,v,-.6),Z(-16.8,v,9.2),Z(-9,v,9.2)])
   if(!k.n)continue
   const p=(u,h,w,a,c,m='solid',d=.06)=>{const e=v+s*d,q=[Z(u+w,e,h),Z(u,e,h),Z(u,e,h+a),Z(u+w,e,h+a)];k.b.face(m,s<0?q:q.reverse(),c)}
   p(-15.8,.9,7,2,'#33474a','glass');p(-15.8,4.1,7,1.5,'#33474a','glass');p(-5.5,-.1,1.1,2.1,'#6d7274');p(-3.2,1.5,6.2,1.1,'#33474a','glass');p(5.4,1.4,5.4,.9,'#33474a','glass')
   for(const [u,w] of [[-9,1],[4,.9]]){const e=v+s*.35,q=[Z(u+w,e,-.5),Z(u,e,-.5),Z(u-1.5,e,(21.6-u)*.258+1),Z(u+w-1.5,e,(21.6-u)*.258+.7)];k.b.face('solid',s<0?q:q.reverse(),'#cbc7bb')}
  }
  yield
  // Frente de la entrada: dos pisos de vidrio entre losas que vuelan.
  k.b.face('solid',[Z(-16.8,-28.2,-.6),Z(-16.8,28.2,-.6),Z(-16.8,28.2,9.2),Z(-16.8,-28.2,9.2)],'#d9d6cc')
  B(-13,0,7.8,56.4,9,9.25,'#c4c0b5')
  const e=frente(O(-16.8,-28.2),O(-16.8,28.2),[O.x,O.z])
  for(const [h,a] of [[.2,2.6],[4,2.7]])if(k.n===2)yield* (function*(){for(let i=0;i<7;i++){ventanal(k,e,1+i*8.05,1+i*8.05+7.1,y+h,a,{paso:1.8,cruces:0,vidrio:'#33474a',marco:'#e4e2da',salida:.06});yield}})()
  else k.paño(e,1,55.4,y+h,a,'#33474a',k.n?'glass':'solid',.06)
  B(-17.6,0,2.4,57,3.2,3.6,'#cbc7bb');B(-17.6,0,2.4,57,7.2,7.6,'#cbc7bb')
  if(k.n)for(let i=0;i<=7;i++)B(-18.3,-28+i*8,.45,.45,-.4,7.3,'#cbc7bb')
  yield
  // Pórticos y cubierta.
  if(k.n)for(let i=0;i<6;i++){const v=-27.4+54.8*i/5;k.b.rod('solid','#c4c0b5',Z(-15,v,9),Z(-13.6,v,11.2),.42,.5,5);k.b.rod('solid','#c4c0b5',Z(-6,v,8.4),Z(-2,v,12),.42,.42,5)}
  yield* ondas(k,O,y,{u0:-20,u1:15.5,v0:-28.4,v1:28.4,h0:10.9,h1:13.4,cuantas:10,vigas:6})
  if(k.n)for(const h of [1.9,2.4])k.rod(O(21.5,-28.2),O(21.5,28.2),y+h,y+h,.045,'#d9dbd8')
 },
 // Tribuna del suroccidente: más baja, cubierta clara y sillas amarillas en las primeras filas.
 *2209822220(k){
  const y=yield* gradas(k,S,{u0:-5.5,u1:13.2,v0:-33.8,v1:33.8,y0:1.1,y1:6.6,filas:11,silla:'#d8a92e',huella:'#c9bd95',pasillos:6}),Z=(u,v,h)=>k.punto(S(u,v),y+h)
  k.b.face('solid',[Z(13.2,33.8,-.6),Z(13.2,-33.8,-.6),Z(13.2,-33.8,1.1),Z(13.2,33.8,1.1)],'#8f8c83')
  for(const s of [-1,1]){const v=s*33.8,f=q=>k.b.face('solid',s<0?q:[...q].reverse(),concreto);f([Z(13.2,v,-.6),Z(-5.5,v,-.6),Z(-5.5,v,6.6),Z(13.2,v,1.1)]);f([Z(-5.5,v,-.6),Z(-10.3,v,-.6),Z(-10.3,v,6.6),Z(-5.5,v,6.6)])}
  k.b.face('solid',[Z(-10.3,-33.8,-.6),Z(-10.3,33.8,-.6),Z(-10.3,33.8,6.6),Z(-10.3,-33.8,6.6)],'#cfccc2')
  k.prisma(caja(S,-10.3,-5.5,-33.8,33.8),y+6.4,.2,'#c4c0b5')
  const e=frente(S(-10.3,-33.8),S(-10.3,33.8),[S.x,S.z])
  for(let i=0;i<8;i++){k.paño(e,1.5+i*8.3,7.6+i*8.3,y+3.9,1.5,'#33474a',k.n?'glass':'solid',.05);if(k.n&&i%3===1)k.paño(e,2.6+i*8.3,5.6+i*8.3,y-.2,2.8,'#54595b','solid',.05)}
  yield
  if(k.n)for(let i=0;i<8;i++){const v=-33+66*i/7;k.b.rod('solid','#c4c0b5',Z(-9.6,v,6.5),Z(-9.6,v,9.2),.22,.22,5);k.b.rod('solid','#c4c0b5',Z(-5.2,v,6.4),Z(1,v,10),.2,.2,5)}
  yield* ondas(k,S,y,{u0:-10.5,u1:10.3,v0:-34,v1:34,h0:9.2,h1:10.9,cuantas:7,alto:.4,vigas:8,color:'#c3c1ba'})
 },
 // Muro curvo de bloque de las taquillas, con su puerta verde y la marquesina.
 *2209322498(k){
  const {L,y}=yield* nave(k,{p:predios[2209322498],h:3,muro:'#c3c4c1',techo:'#d3d5d2',zocalo:'#96989a',remate:'#dadbd8',antepecho:.25})
  for(const e of L){if(k.n===2)for(const h of [.9,1.7,2.5])k.paño(e,0,e.largo,y+h,.06,'#9b9d9c','solid',.02);if(k.n&&e.largo>12&&e.largo<40)for(let i=0;i<3;i++)k.paño(e,e.largo*.12+i*2.2,e.largo*.12+1.1+i*2.2,y+1.05,1.05,'#2c3133','solid',.05)}
  yield
 },
 *2209318492(k){yield* ladrillo(k,predios[2209318492],{pisos:1,alto:3.3,muro:'#dedbd2',material:'solid',techo:'#77756f',faja:'#a9a69c'})},
 *2209322499(k){
  const p=predios[2209322499],{L,y}=yield* nave(k,{p,h:5.4,muro:'#c9c5ba',techo:'#4d4b48',zocalo:'#8d8f8e',remate:'#3d3c3a',antepecho:.3})
  for(const e of L){if(e.largo<5)continue;for(let u=1;u+4<e.largo;u+=5.2)k.paño(e,u,u+4,y+3.1,1.3,'#3c4a4d',k.n?'glass':'solid',.05);if(k.n)k.paño(e,0,e.largo,y+4.9,.5,'#e2b02c','solid',.06)}
  yield
 },
 // ---------- Homecenter Sur: zócalo de bloque gris, lámina blanca y franja azul ----------
 *2211858009(k){
  const p=predios[2211858009],{L,y}=yield* nave(k,{p,h:9.2,muro:'#dfe1df',techo:'#e6e7e2',zocalo:null,remate:'#c6c9c8',antepecho:.8})
  const pie=min(y,...p.map(c=>k.altura(...c)))-.4
  for(const e of L){
   k.paño(e,0,e.largo,pie,y+3.5-pie,'#7f807d','solid',.05)
   if(k.n){k.paño(e,0,e.largo,y+3.5,.55,'#2e86cf','solid',.07);const m=round(e.largo/(k.n===2?6.5:13));for(let i=0;i<=m;i++){const u=min(e.largo-.4,e.largo*i/m);k.paño(e,u,u+.4,pie,y+3.6-pie,'#6d6e6b','solid',.12)}}
   if(k.n===2)for(let u=1.1;u<e.largo;u+=1.1)k.paño(e,u,u+.05,y+4.05,4.6,'#cfd2d0','solid',.02)
   yield
  }
  yield* franjas(k,[p[0],p[1],p[2],p[3]],y+8.45,18,.35,'#cdcec8')
  k.piso(caja(H,-49.4,-39.5,-40.4,24),'#5f87b5',()=>y+8.5)
  // La 68: el nombre hacia el sur, el paño azul en la mitad y la casa en la esquina del parqueadero.
  const f=cara(k,p[1],p[2],medio(p),y),g=cara(k,p[0],p[1],medio(p),y)
  f.paño(18,48,4.05,8.2,'#2e86cf',.09);f.logo(64,4.5,2.35,logoHomecenter,.14);yield
  f.paño(2,14,4.3,8.4,'#f2f3f1',.09);f.logo(8,5.2,1.45,logoHomecenter,.14);yield
  g.logo(80,4.5,2.35,logoHomecenter,.14);yield
  // Entrada desde el parqueadero.
  g.caja(65,1.6,15,3.2,3.5,4.2,'#2e86cf','#c9ccca');g.vidrio(59,71,-.1,3.3,.12)
  if(k.n===2)for(let u=59;u<=71;u+=2)g.paño(u,u+.1,-.1,3.3,'#d9dcdb',.16)
  yield* filaCarritos(k,g.en(54,1.8),atan2(g.e.uz,g.e.ux)+PI,10,marcas.homecenter.manija);yield* corralCarritos(k,[-4192,11246],1.48,'homecenter')
 },
 // Patio constructor al norte del parqueadero: naves claras con el friso amarillo.
 *2211854082(k){const p=predios[2211854082],{L,y}=yield* nave(k,{p,h:6.6,muro:'#d9dad4',techo:'#dfe0da',zocalo:'#7f807d',antepecho:.5});for(const e of L)k.paño(e,0,e.largo,y+4.4,2.2,'#eeb21f','solid',.06);cara(k,p[0],p[1],medio(p),y).logo(21,4.75,1.2,logoConstructor,.1);yield},
 *2211854083(k){const p=predios[2211854083],{L,y}=yield* nave(k,{p,h:7.4,muro:'#d9dad4',techo:'#dfe0da',zocalo:'#7f807d',antepecho:.5});for(const e of L)if(e.largo>12)k.paño(e,0,e.largo,y+5.4,2,'#eeb21f','solid',.06);yield* franjas(k,[p[0],p[1],p[2],p[3]],y+6.95,8,.3,'#c9cac4')},
 *2211854079(k){const p=predios[2211854079],{y}=yield* nave(k,{p,h:6.2,muro:'#cfd0cb',techo:'#e4e5e0',zocalo:'#7f807d',antepecho:.5});yield* franjas(k,[p[0],p[1],p[2],p[3]],y+5.75,6,.3,'#c9cac4')},
 // ---------- Metro de La Alquería: bloque gris, faja roja y el disco amarillo hacia la avenida ----------
 *2211858008(k){
  const p=predios[2211858008],c=medio(p),{L,y}=yield* nave(k,{p,h:7.6,muro:'#a9a9a5',techo:'#b4b8b9',zocalo:'#8a8b88',remate:'#c9252b',antepecho:.8})
  for(const e of L){k.paño(e,0,e.largo,y+5.6,2,'#c9252b','solid',.09);if(k.n===2)for(const h of [1.2,2,2.8,3.6,4.4])k.paño(e,0,e.largo,y+h,.04,'#8f908c','solid',.02);yield}
  yield* franjas(k,p,y+6.85,9,.4,'#a5a9aa')
  const a=cara(k,p[1],p[2],c,y),g=cara(k,p[0],p[1],c,y)
  // Hacia la plazoleta y en la esquina, el cubo rojo de la entrada.
  g.vitrina(3,33,2.3,5.2,{paso:2.4,cruces:1,vidrio:'#4d626b',marco:'#8f908c',salida:.07});g.caja(44,2,15,4,-.4,6.6,'#c9252b','#a82026');yield
  const z=cara(k,g.en(36.6,4),g.en(51.4,4),c,y);z.vidrio(2.4,8.8,-.1,3,.08);z.logo(11.8,3.6,1.15,logoMetro,.1)
  if(k.n===2)for(let u=2.4;u<=8.8;u+=1.6)z.paño(u,u+.08,-.1,3,'#e4e6e4',.12)
  a.vitrina(75,87,2.2,4.9,{paso:2.4,cruces:1,vidrio:'#4d626b',marco:'#8f908c',salida:.07})
  if(k.n)yield* filaCarritos(k,g.en(30,1.4),atan2(g.e.uz,g.e.ux)+PI,8,marcas.jumbo.manija)
 },
 *2211858007(k){
  const p=predios[2211858007],c=medio(p),{y}=yield* nave(k,{p,h:9,muro:'#b1b1ad',techo:'#a5a9aa',zocalo:'#8a8b88',remate:'#989994',antepecho:.6}),f=cara(k,p[1],p[2],c,y)
  // Muro ciego con el disco al sur; el resto, ventanal entre pórticos de concreto.
  f.logo(39,4,2.35,logoMetro,.14)
  for(let u=1;u+6<30;u+=7.2){f.vitrina(u,u+6.2,1.6,6.4,{paso:1.55,cruces:2,vidrio:'#4d626b',marco:'#8f908c',salida:.06});yield}
  if(k.n===2)for(let h=.8;h<8.6;h+=.8)f.paño(30.5,48.2,h,h+.04,'#979893',.03)
 },
 // ---------- Bodega de la Carrera 68A: lámina gris azulada y cubierta blanca en arco ----------
 *2211862226(k){
  const h=6.4,flecha=5.6,l=28,y=max(...[-42,42].flatMap(u=>[-28,28].map(v=>k.altura(...Q(u,v)))))+.18,pie=min(...predios[2211862226].map(c=>k.altura(...c)))-.4,m=k.n===2?16:k.n?10:6
  for(const [i,a] of predios[2211862226].entries()){const e=frente(a,predios[2211862226][(i+1)%4],[Q.x,Q.z]);k.paño(e,0,e.largo,pie,y+h-pie,'#8d99ab');if(k.n===2)for(let j=1;j<5;j++)k.paño(e,0,e.largo,y+j*1.25,.05,'#7b8798','solid',.02);yield}
  const arco=t=>y+h+flecha*(1-t*t)
  for(let i=0;i<m;i++){
   const a=-1+2*i/m,b=-1+2*(i+1)/m,q=(u,t,d=0)=>k.punto(Q(u,t*l),arco(t)-d)
   k.b.face('solid',[q(-42.6,b),q(42.6,b),q(42.6,a),q(-42.6,a)],'#e9ebe6')
   for(const s of [-1,1]){const c=[k.punto(Q(s*42,b*l),y+h),k.punto(Q(s*42,a*l),y+h),q(s*42,a,.05),q(s*42,b,.05)].filter((p,j,r)=>hypot(p[0]-r[(j+1)%r.length][0],p[1]-r[(j+1)%r.length][1],p[2]-r[(j+1)%r.length][2])>.06);if(c.length>2)k.b.face('solid',s>0?c:c.reverse(),'#dfe2de')}
   if(i%6===5)yield
  }
  // Dos bocas hacia la 68A, con marco oscuro.
  const f=cara(k,Q(42,-28),Q(42,28),[Q.x,Q.z],y)
  for(const u of [14,36]){f.paño(u-4.4,u+4.4,-.3,5.4,'#4a4e52',.05);f.paño(u-3.8,u+3.8,-.3,4.9,'#23272a',.08)}
 },
 // ---------- Edificio de paneles de la Calle 8 Sur con la 71D: seis pisos en damero claro sobre locales oscuros ----------
 *2209830459(k){
  const {L,y}=yield* nave(k,{p:predios[2209830459],h:19.6,muro:'#7f868a',techo:'#8d8f8e',zocalo:null,remate:'#b9bdbf',antepecho:.7})
  for(const e of L){
   k.paño(e,0,e.largo,y-.2,3.4,'#2b2e31','solid',.04);if(k.n)k.paño(e,0,e.largo,y+3.2,.35,'#5a6064','solid',.1)
   if(!k.n)continue
   const m=max(2,round(e.largo/2.1)),w=e.largo/m
   for(let i=0;i<9;i++){for(let j=0;j<m;j++){const a=azar(i*7+j,e.largo+i);k.paño(e,j*w+.06,(j+1)*w-.06,y+3.8+i*1.7,1.55,(i+j)%2?'#dfe5e6':a<.4?'#3d4a52':'#a9b4b8',(i+j)%2||k.n<2?'solid':'glass',(i+j)%2?.16:.05)}if(i%3===2)yield}
   for(let u=.8;u+2.8<e.largo;u+=3.3)k.paño(e,u,u+2.6,y-.1,2.7,'#4a4f54','solid',.07)
  }
 },
 // Casas de la granja de Mundo Aventura: un piso, muros claros y teja.
 *2209818135(k){yield* granja(k,predios[2209818135])},
 *2209818136(k){yield* granja(k,predios[2209818136])},
 *2209818137(k){yield* granja(k,predios[2209818137])},
 // ---------- Colegios ----------
 *2211362358(k){yield* ladrillo(k,predios[2211362358],{pisos:2,alto:3.5,techo:'#7d7c78',puerta:[-4631.5,11029]})},
 *2209851104(k){
  const {q,y}=yield* ladrillo(k,predios[2209851104],{pisos:1,alto:3.7,muro:'#b0644a',techo:'#3f6796',faja:'#dedbd2',cornisa:.35,crujia:5,puerta:[-5470,11428]})
  if(k.n)yield* franjas(k,[q[0],q[1],q[1],q[0]],y+3.8,2,.2,'#365b87')
 },
 *2208843272(k){yield* ladrillo(k,predios[2208843272],{pisos:2,techo:'#3f559c'})},
 *2208843274(k){yield* ladrillo(k,predios[2208843274],{pisos:3,techo:'#4f7399',ciego:e=>e.largo>18&&e.largo<26})},
 *2208843276(k){yield* ladrillo(k,predios[2208843276],{pisos:2,alto:4,techo:'#4459a4',ciego:e=>e.largo>20,puerta:[-5774,10323]})},
 *2208843277(k){yield* ladrillo(k,predios[2208843277],{pisos:2,techo:'#4f7399'})},
 // Colegio Kennedy: dos naves blancas con la calle cubierta en la mitad y el coliseo redondo.
 *2208839299(k){
  const y=max(...[-50,50].flatMap(u=>[-14,14].map(v=>k.altura(...K(u,v)))))+.18,pie=min(...predios[2208839299].map(c=>k.altura(...c)))-.5,H=6.8
  const {L}=yield* (function*(){const p=caja(K,-51.5,51.5,-14.4,14.4);return yield* ladrillo(k,p,{pisos:2,alto:3.4,techo:'#8b8a86',cornisa:.3,puerta:K(-51.5,0)})})()
  const Z=(u,v,h)=>k.punto(K(u,v),y+h)
  for(const s of [-1,1]){const q=[Z(-51.8,s*15,H+.1),Z(36,s*15,H+.1),Z(36,s*5.4,H+1.5),Z(-51.8,s*5.4,H+1.5)];k.b.face('solid',s<0?q.reverse():q,'#eef0ed');if(k.n)for(const u of [-51.8,36])k.b.face('solid',[Z(u,s*15,H+.1),Z(u,s*5.4,H+.1),Z(u,s*5.4,H+1.5)],'#d6d8d4')}
  const m=k.n===2?8:4;for(let i=0;i<m;i++){const a=-1+2*i/m,b=-1+2*(i+1)/m,h=t=>H+1.5+2.6*(1-t*t);k.b.face('solid',[Z(-50,b*5.4,h(b)),Z(47,b*5.4,h(b)),Z(47,a*5.4,h(a)),Z(-50,a*5.4,h(a))],'#5d6266');for(const u of [-50,47])if(abs(a)<.99&&abs(b)<.99)k.b.face('solid',[Z(u,a*5.4,H+1.5),Z(u,b*5.4,H+1.5),Z(u,b*5.4,h(b)),Z(u,a*5.4,h(a))],'#44565b');else{const t=abs(a)<.99?a:b;k.b.face('solid',[Z(u,a*5.4,H+1.5),Z(u,b*5.4,H+1.5),Z(u,t*5.4,h(t))],'#44565b')}}
  if(k.n===2)for(let u=-46;u<46;u+=4)k.rod(K(u,-1),K(u,1),y+H+4.16,y+H+4.16,.12,'#a9b0b2')
  yield
  // Coliseo: tambor de ladrillo con anillo de concreto y cubierta blanca entre dos segmentos grises.
  const [cx,cz,r]=coliseo,c=k.n===2?32:k.n?20:12,C=eje(cx,cz,.2587),yy=k.altura(cx,cz)+.18,P=(t,d=r)=>C(d*cos(t),d*sin(t))
  for(let i=0;i<c;i++){
   const e=frente(P(i*2*PI/c),P((i+1)*2*PI/c),[cx,cz]);k.paño(e,0,e.largo,pie,yy+6.2-pie,teja,BRI);k.paño(e,0,e.largo,yy+6.2,1.1,concreto,'solid',.12)
   if(k.n&&i%2)k.paño(e,.4,e.largo-.4,yy+3.9,1.4,vidrio,'glass',.05)
   if(i%8===7)yield
  }
  // La cubierta va en fajas de lado a lado: blancas en el medio y grises en los dos extremos.
  const fajas=k.n?10:4,q=(s,v)=>{const w=sqrt(max(0,1-v*v));return k.punto(C(s*w*r,v*r),yy+7.3+(s?0:2.6*w*w))}
  for(let i=0;i<fajas;i++){
   const v=-1+2*i/fajas,w=-1+2*(i+1)/fajas,color=max(abs(v),abs(w))>.75?'#7e8587':'#eef0ed'
   for(const s of [-1,1]){const p=[q(0,v),q(s,v),q(s,w),q(0,w)].filter((a,i,p)=>hypot(...a.map((e,j)=>e-p[(i+1)%p.length][j]))>.05);k.b.face('solid',s>0?p.reverse():p,color)}
  }
  yield
 },
 // ---------- Santa Rosa de Lima, en La Alquería: nave de ladrillo, brazo de columnas con vitrales y torre con capitel ----------
 *2212345572(k){
  const y=max(...[[-6,-17],[6,17],[35,0],[45,19]].map(q=>k.altura(...R(...q))))+.18,pie=min(...predios[2212345572].map(c=>k.altura(...c)))-.4,bri='#a8674c'
  const cuerpo=(u0,u1,v0,v1,h,c=bri,m=BRI,techo)=>{const p=caja(R,u0,u1,v0,v1);for(const [i,a] of p.entries()){const e=frente(a,p[(i+1)%4],medio(p));k.paño(e,0,e.largo,pie,y+h-pie,c,m)}if(techo)k.piso(p,techo,()=>y+h);return p}
  const nave1=cuerpo(-6.8,6.8,-17,18,5.4);dosAguas(k,[nave1[0],nave1[1],nave1[2],nave1[3]],y+5.4,2.7,'#77736c',bri)
  const brazo=cuerpo(6.8,35.4,-5.6,7.2,4.8,'#c9bfae','solid');dosAguas(k,[brazo[1],brazo[2],brazo[3],brazo[0]],y+4.8,2.2,'#77736c','#c9bfae',.6,'solid')
  cuerpo(-16.4,-6.8,-4.6,6.4,4,bri,BRI,'#77736c');cuerpo(6.8,25.6,7.2,18.8,3.3,'#dad6cb','solid','#c9c8c2');cuerpo(25.6,45.6,8.2,19.2,4.2,bri,BRI,'#77736c')
  yield
  if(k.n){
   // Vitrales de colores entre columnas claras.
   const e=frente(R(6.8,-5.6),R(35.4,-5.6),R(20,0)),tono=['#7d3f4d','#39627c','#4d7558','#a88738','#5b4a7c','#8a9296']
   for(let i=0;i<11;i++){const u=.35+i*2.58;k.paño(e,u,u+2.2,y+.9,3.3,'#66757a','glass',.03);if(k.n===2)for(const [d,w,g,a] of [[.25,.5,1.2,2.6],[.95,.45,1.7,2.2],[1.5,.4,1.1,1.7]])k.paño(e,u+d,u+d+w,y+g,a,tono[(i*3+round(d*4))%6],'solid',.05);k.paño(e,u-.35,u,pie,y+4.7-pie,'#dcd8cc','solid',.1)}
   k.paño(e,0,e.largo,y+4.4,.4,'#dcd8cc','solid',.12);yield
   for(const s of [-1,1]){const o=frente(R(s*6.8,-17),R(s*6.8,-5.8),R(0,0));for(let i=0;i<3;i++)k.paño(o,.8+i*3.6,3.2+i*3.6,y+1.6,2.7,'#2f5a4a','glass',.05);if(k.n===2)for(let i=0;i<=3;i++)k.paño(o,.1+i*3.6,.5+i*3.6,pie,y+5.3-pie,'#dcd8cc','solid',.07)}
   // Portada en el testero de la Calle 40A Sur.
   const t=cara(k,R(-6.8,-17),R(6.8,-17),R(0,0),y);t.paño(5.2,8.4,-.2,2.9,'#5a4030',.07);t.paño(4.9,8.7,2.9,3.2,'#dcd8cc',.1);t.paño(5.9,7.7,3.9,5.9,'#4c6470',.06,'glass');yield
  }
  // Torre: esquinas de ladrillo, persianas de concreto y capitel de pizarra con su cruz.
  const T=eje(...R(22.6,10.8),R.g),p=caja(T,-2.1,2.1,-2.1,2.1)
  for(const [i,a] of p.entries()){
   const e=frente(a,p[(i+1)%4],[T.x,T.z]);k.paño(e,0,4.2,y+3,10.4,bri,BRI)
   if(k.n){k.paño(e,.75,3.45,y+4.4,3,'#6f6a60','solid',.03);k.paño(e,.75,3.45,y+9,3,'#6f6a60','solid',.03);if(k.n===2)for(const g of [4.4,9])for(let j=0;j<5;j++)k.paño(e,.75+j*.6,1.05+j*.6,y+g,3,'#c9c4b6','solid',.08);k.paño(e,0,4.2,y+13,.4,'#c9c4b6','solid',.08)}
   const g=caja(T,-2.4,2.4,-2.4,2.4);k.b.face('solid',[k.punto(g[(i+1)%4],y+13.3),k.punto(g[i],y+13.3),k.punto([T.x,T.z],y+17.4)],'#5a5450')
  }
  cruz(k,[T.x,T.z],y+17.2,R.g);yield
 },
 // ---------- San Cayetano: templo bajo, casa cural y el colegio de tres pisos ----------
 *2209842769(k){
  const p=predios[2209842769],c=medio(p),{L,y}=yield* nave(k,{p,h:6.2,muro:'#ded9cc',techo:'#a9a8a3',zocalo:'#8f8a7f',remate:'#b9b5aa',antepecho:.4})
  k.prisma(p.map(q=>entre(c,q,.55)),y+5.7,2,'#ece9e0','#dfe0dc')
  for(const e of L){for(let u=1.4;u+1.2<e.largo;u+=3.1)k.paño(e,u,u+1,y+1.4,3.6,'#5b7480',k.n?'glass':'solid',.05);if(k.n)k.paño(e,0,e.largo,y+5.5,.3,'#a5674b','solid',.07);yield}
  const f=cara(k,p[2],p[3],c,y);if(k.n){f.paño(f.W/2-2,f.W/2+2,-.1,3.2,'#5a4030',.08);f.paño(f.W/2-2.4,f.W/2+2.4,3.2,3.6,'#a5674b',.12)}
 },
 *2209842771(k){yield* ladrillo(k,predios[2209842771],{pisos:2,alto:2.9,muro:'#b87a5c',techo:'#8d8c87',crujia:4.4})},
 *2209842768(k){yield* ladrillo(k,predios[2209842768],{pisos:3,alto:3.1,muro:'#a9674e',techo:'#807e78',crujia:4.6,puerta:[-5332,10768]})},
 *2209842773(k){yield* ladrillo(k,predios[2209842773],{pisos:3,alto:3.1,muro:'#a9674e',techo:'#807e78',crujia:4.6})},
 // ---------- San Leonardo Murialdo: ladrillo, cubierta roja a dos aguas y ábside claro ----------
 *2208372305(k){
  const p=predios[2208372305],c=medio(p),y=max(...p.map(q=>k.altura(...q)))+.18,pie=min(...p.map(q=>k.altura(...q)))-.4,[sE,sO,nO,nE]=p,L=p.map((a,i)=>frente(a,p[(i+1)%4],c))
  for(const e of L)k.paño(e,0,e.largo,pie,y+6.6-pie,teja,BRI)
  dosAguas(k,[nO,nE,sE,sO],y+6.6,2.6,'#c2473d',teja,.8);yield
  for(const e of L){
   if(e.largo<25)continue
   const m=7,w=e.largo/m;for(let i=0;i<m;i++){if(k.n)k.paño(e,i*w,i*w+.5,pie,y+6.5-pie,concreto,'solid',.12);k.paño(e,i*w+1.1,(i+1)*w-.7,y+3.6,2.2,vidrio,k.n?'glass':'solid',.05);yield}
  }
  // Portada hacia la Calle 40 Sur.
  const f=cara(k,nO,nE,c,y),u=f.W/2;f.paño(u-2.1,u+2.1,-.2,3.2,'#54382a',.08);if(!k.n)return
  f.paño(u-2.5,u+2.5,3.2,3.6,concreto,.14);f.paño(u-1.3,u+1.3,4.2,7.4,'#5b7480',.06,'glass');f.paño(u-.09,u+.09,4.2,8.2,'#ece9e0',.12);f.paño(u-.8,u+.8,6.4,6.58,'#ece9e0',.12)
  cruz(k,entre(nO,nE,.5),y+9.1,-.2)
 },
 *2208372306(k){yield* ladrillo(k,predios[2208372306],{pisos:2,alto:2.9,techo:'#a9694c',crujia:4.6})},
 *2208372307(k){yield* ladrillo(k,predios[2208372307],{pisos:1,alto:4.6,techo:'#74726d'})}
}

export function* dibujar(b,t,n,_d,altura,T,mats){
 if(!celdasKennedy.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n),aqui=p=>celdaDe(p)===t.id
 for(const [id,celda] of G.deId)if(celda===t.id){yield* dibujos[id](k);yield}
 if(aqui(N(0,0)))yield* tubular(k,N,71,6)
 if(aqui(E(0,0)))yield* tubular(k,E,110,9)
 for(const p of torres)if(aqui(p)){torre(k,p);yield}
 for(const c of arcos)if(aqui(c)){porteria(k,c);yield}
 // Bancas de los suplentes.
 if(n)for(const v of [-7,9])if(aqui(F(-41.5,v))){const y=altura(...F(-41.5,v))+.18,q=(u,w,h)=>k.punto(F(-41.5+u,v+w),y+h);b.face('solid',[q(-.7,-3.5,-.2),q(-.7,3.5,-.2),q(-.7,3.5,1.7),q(-.7,-3.5,1.7)],'#76858a');b.face('solid',[q(-.7,3.5,1.7),q(.7,3.5,2.1),q(.7,-3.5,2.1),q(-.7,-3.5,1.7)],'#95a2a5');k.prisma(caja(F,-41.9,-41.5,v-3.2,v+3.2),y-.2,.65,'#3f6fa8');yield}
 for(const [q,uno,otro] of parejas)if(aqui(q)){
  const [i,j]=t.id.split('_').map(Number)
  // El pasto y las líneas suben lo mismo que la malla del suelo: así ni el prado de debajo ni el concreto asoman por la cancha.
  const {cota}=s,alto=p=>p.map(([x,y,z])=>[x,y+.022+cota([x,z]),z])
  yield* pintarCanchas({face:(m,p,c)=>b.face(m,alto(p),c)},i,j,[[4,[[q[0]-1,q[1]-1],[q[0]+1,q[1]-1],[q[0],q[1]+2]]]],n,function*(r,_m,c){
   const tono=c===0x9bd68f?uno:otro
   if(n)yield* explanada(s,r,.172,tono,'grass');else k.piso(r,tono,p=>altura(...p)+.22,'grass')
  })
 }
 for(const c of multicanchas)if(aqui(c))yield* multicancha(k,s,c)
 // Canchita sintética de La Fragua, con su borde rojo.
 for(const [x,z,a,L,W] of sinteticas)if(aqui([x,z])){
  const P=eje(x,z,a);yield* explanada(s,caja(P,-L/2,L/2,-W/2,W/2),.215,'#8a2f33','solid');yield* explanada(s,caja(P,-L/2+.8,L/2-.8,-W/2+.8,W/2-.8),.235,'#5d9a58','grass')
  if(n){const l=L/2-1.4,w=W/2-1.4,r=(a,b)=>s.strip(P(...a),P(...b),.1,.262,'#e9ebe6','solid',true);for(const [a,b] of [[[-l,-w],[l,-w]],[[l,-w],[l,w]],[[l,w],[-l,w]],[[-l,w],[-l,-w]],[[0,-w],[0,w]]])r(a,b);const y=altura(x,z)+.2;for(const t of [-1,1]){for(const v of [-1.5,1.5])k.rod(P(t*l,v),P(t*l,v),y,y+2,.05,'#f1f2ee');k.rod(P(t*l,-1.5),P(t*l,1.5),y+2,y+2,.05,'#f1f2ee')}}
  yield
 }
 // Patio de tubos y andamios de la Transversal 72: galpones, y arrumes de colores entre ellos.
 for(const [x,z,a,l,w,h,muro,techo] of galpones)if(aqui([x,z])){
  const P=eje(x,z,a),{L,y}=yield* nave(k,{p:caja(P,-l/2,l/2,-w/2,w/2),h,muro,techo,zocalo:'#8d8f8e',antepecho:.25})
  if(n)for(const e of L)if(e.largo>14)for(let u=4;u+5<e.largo;u+=11)k.paño(e,u,u+5,y-.2,min(4.4,h-1.2),'#4a4f52','solid',.05)
  yield
 }
 for(const [i,[x,z,a,l,w,h,c]] of arrumes.entries())if(aqui([x,z])){
  const P=eje(x,z,a),y=max(...caja(P,-l/2,l/2,-w/2,w/2).map(q=>altura(...q)))+.2,dos=arrumes[i][7]==='marco'
  if(!n){k.prisma(caja(P,-l/2,l/2,-w/2,w/2),y-.4,h+.3,c);yield;continue}
  if(dos){
   // Andamios: marcos acostados uno sobre otro, con sus travesaños a la vista.
   const F=n===2?6:3,C=n===2?6:3
   for(let f=0;f<F;f++){const g=y+.12+f*(h-.1)/F,r=n===2?.035:.07;for(const v of [-w/2,-w/6,w/6,w/2])k.b.rod('solid',c,k.punto(P(-l/2,v),g),k.punto(P(l/2,v),g),r,r,3);for(let j=0;j<=C;j++){const u=-l/2+l*j/C;k.b.rod('solid',f%2?'#a9adb0':c,k.punto(P(u,-w/2),g),k.punto(P(u,w/2),g),r,r,3)}}
   for(const u of [-l/2,l/2])for(const v of [-w/2,w/2])k.rod(P(u,v),P(u,v),y-.4,y+h+.25,.05,'#5a5d5f')
  }else{
   // Tubería en pirámide sobre polines, sujeta con estacas.
   const d=n===2?.34:.62,F=round((h-.1)/(d*.87));for(const u of [-l/3,0,l/3])k.prisma(caja(P,u-.12,u+.12,-w/2,w/2),y-.4,.5,'#8a6b48')
   for(let f=0;f<F;f++){const m=floor(w/d)-f,g=y+.1+d/2+f*d*.87;for(let j=0;j<m;j++){const v=(j-(m-1)/2)*d,t=azar(i*9+f,j)*.5,L=l-azar(j,i+f)*.9;k.b.rod('solid',(j+f*2+i)%5?c:'#5f6468',k.punto(P(-l/2+t*.4,v),g),k.punto(P(-l/2+L,v),g),d/2,d/2,n===2?6:5)}yield}
   for(const u of [-l/3,l/3])for(const v of [-w/2-.08,w/2+.08])k.rod(P(u,v),P(u,v),y-.4,y+h+.15,.05,'#5a5d5f')
  }
  if(i%4===3)yield
 }
 if(aqui(laguna)){
  // Laguna de la granja: espejo verdoso con orilla de piedra.
  const [x,z,a,w]=laguna,P=eje(x,z,.2),o=(k,N)=>Array.from({length:N},(_,i)=>{const t=i*2*PI/N,r=k*(1+.12*sin(t*3+1));return P(a*r*cos(t),w*r*sin(t))}),N=n?18:9
  yield* explanada(s,o(1.16,N),.2,'#8f8a7c','paving');yield* explanada(s,o(1,N),.235,'#4c5f48','solid')
  // Baranda de madera en la orilla.
  if(n){const q=o(1.17,18);for(const [i,p] of q.entries()){const e=q[(i+1)%18],y=altura(...p)+.1,g=altura(...e)+.1;k.rod(p,p,y,y+1.05,.06,'#6b4a30');for(const h of [.5,.95])k.rod(p,e,y+h,g+h,.04,'#8a6242')}yield}
 }
 for(const p of reflectores)if(aqui(p)){const y=altura(...p),g=atan2(10224-p[1],-5055-p[0]);k.rod(p,p,y-.2,y+12,.13,'#8d9392');if(n)for(const w of [-.8,.8]){const P=eje(...p,g);b.box('solid','#e4e7e2',P(.3,w)[0],12,P(.3,w)[1],.2,.6,1.1,g)}yield}
 if(n)for(const q of juegos)if(aqui(q)){juego(k,q);yield}
 if(aqui(campanario)){
  // Campanario de San Cayetano: placa blanca con ranuras y cruz.
  const y=altura(...campanario)+.1,C=eje(...campanario,.42);k.prisma(caja(C,-1.6,1.6,-.65,.65),y-.4,14.4,'#e9e6dc');if(n)for(const v of [-1,1])for(const u of [-.7,.35]){const q=(d,h)=>k.punto(C(u+d,v*.68),y+h),f=[q(0,8.6),q(.35,8.6),q(.35,13),q(0,13)];b.face('solid',v>0?f:f.reverse(),'#5b5a55')}cruz(k,campanario,y+14,.42);yield
 }
 for(const l of parqueaderos)yield* dibujarLote(k,s,l,t.id,mats)
}
