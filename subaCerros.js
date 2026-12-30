// Cerros de Suba: Parque Mirador de los Nevados con sus dos plazas, el sendero que sube a la cima entre el bosque, su tablado con
// vista a Suba y a la sabana, y la trocha de La Conejera. También puebla los cerros de la zona con el monte que se ve en la aérea.
// Se camina sobre el terreno; las terrazas y el tablado dan su piso con pisoMuelle (control.js y pisos.js preguntan sólo en cajaPisos).
import {altura as cotaDe,cargarPagina} from './relieve.js'
import {palabra,frase} from './almacenesMarcas.js'
import {juegos} from './colina.js'
import {LAD,LADRILLO,equipo,azar,rgb,largo,aSegmento,aLinea,partir,porCelda,curva,bordes,cuadro,cinta,suelo,enCirculo,corona,peldaños,reja,banca,farol,tablero,pintar,celdaDe,dentro,centro,entre,horario,hacia} from './subaPiezas.js'
import {monte,sombra,quita,parque,columnas as C1,roja as C2,senderos,rampas,plazoletas,juegosEn,bancas,faroles,cercaNevados,trochas,tablado as TB,cumbre,pradera,vistas} from './subaCerrosDatos.js'
const {hypot,atan2,ceil,round,max,min,cos,sin,PI,floor,abs}=Math
const MURO='#7c4030',TIERRA='#a58660',MADERA='#8a6644',OSCURA='#5b4130',TOPE=258,TOPE_SENDERO=290
// ---------- Trazados ----------
const cintas=senderos.map(([w,c,p])=>[w,c,curva(p)]),caminos=trochas.map(([w,e,p])=>[w,e,curva(p,3)]),radios=rampas.map(([p,a])=>[curva(p),a])
const tramosDe=l=>porCelda(l,q=>entre(...q.p,.5))
// Cada cinta se parte por celda en cadenas seguidas, para no pintar dos veces ni dejar costuras.
function cadenas(p,datos){
 const o=[];for(let i=1;i<p.length;i++){const id=celdaDe(entre(p[i-1],p[i],.5)),u=o.at(-1);if(u?.id===id)u.p.push(p[i]);else o.push({id,p:[p[i-1],p[i]],...datos})}
 return o
}
const agrupar=l=>{const m=new Map();for(const q of l){if(!m.has(q.id))m.set(q.id,[]);m.get(q.id).push(q)}return m}
const pisos=agrupar([...cintas.flatMap(([w,c,p])=>cadenas(p,{w,c})),...radios.flatMap(([p])=>cadenas(p,{w:4.2,c:'#b5654c',grada:1.7})),...caminos.flatMap(([w,e,p])=>cadenas(p,{w,c:TIERRA,tierra:true,grada:e}))])
const enC=(l,f=q=>q)=>porCelda(l,f)
const suyos={plazoletas:enC(plazoletas),bancas:enC(bancas),faroles:enC(faroles),agujas:enC(radios.map(q=>q[1])),cercas:tramosDe(cercaNevados.flatMap(l=>partir(l,12).map(p=>({p}))))}
export const celdasCerros=[...new Set([...Object.keys(monte),...pisos.keys(),...suyos.agujas.keys()])].sort()
const mias=new Set(celdasCerros),fuera=new Set(quita)
// ---------- Monte ----------
const bits=new Map()
const leer=(t,id)=>{const k=(t===monte?'m':'s')+id;if(!bits.has(k)){const s=t[id]?atob(t[id]):'';bits.set(k,Uint8Array.from({length:128},(_,i)=>s.charCodeAt(i)||0))}return bits.get(k)}
const hay=(b,x,z)=>x>=0&&z>=0&&x<32&&z<32&&b[(z*32+x)>>3]>>((z*32+x)&7)&1
export const enMonte=(x,z)=>{const id=celdaDe([x,z]);if(!monte[id])return false;const [i,j]=id.split('_').map(Number);return !!hay(leer(monte,id),floor((x-i*256+128)/8),floor((z-j*256+243)/8))}
// Perfil, variante, ancho de copa y alturas de cada especie, como en source/vacios/arbolar.mjs.
const ESPECIES=[[2,4,14,23],[14,7,12,20],[13,7,11,18],[4,5,8,14],[11,3,7,13],[12,3,8,14],[6,5,7,13],[10,3,8,13]]
const pisadas=[...cintas.map(([w,,p])=>[p,w/2+1.6]),...radios.map(([p])=>[p,3.4]),...caminos.map(([w,,p])=>[p,w/2+1.1])].map(([p,r])=>{const X=p.map(q=>q[0]),Z=p.map(q=>q[1]);return [p,r,min(...X)-r,max(...X)+r,min(...Z)-r,max(...Z)+r]})
// Metros del punto al borde del camino más cercano, hasta 8.
const alCamino=(x,z)=>{let m=8;for(const [p,r,a,b,c,d] of pisadas)if(x>a-8&&x<b+8&&z>c-8&&z<d+8)m=min(m,aLinea(x,z,p)-r+1);return m}
const cerca=(x,z,m=0)=>pisadas.some(([p,r,a,b,c,d])=>x>a-m&&x<b+m&&z>c-m&&z<d+m&&aLinea(x,z,p)<r+m)
const RAMPA=5.5
const T0=([x,z])=>{const u=x-TB.c[0],v=z-TB.c[1],a=TB.a;return [u*cos(a)+v*sin(a),-(u*sin(a)-v*cos(a))]} // a lo ancho; hacia atrás
const enTablado=(x,z,m)=>{const [s,t]=T0([x,z]);return abs(s)<TB.w/2+m&&t>-TB.d/2-m&&t<TB.d/2+RAMPA+m}
const estorba=(x,z)=>cerca(x,z)||largo([x,z],C1.c)<22.5||largo([x,z],C2.c)<16||plazoletas.some(([a,b,r])=>hypot(x-a,z-b)<r+1)||largo([x,z],juegosEn)<9.5||hypot(x+6115,z+5050)<13||enTablado(x,z,2)||largo([x,z],cumbre.c)<cumbre.r+3||x>-6134&&x<-6112&&z>-4940&&z<-4928
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.subaCerros)return
 d.subaCerros=true
 d[1]=d[1].filter(p=>!fuera.has(p[0]))
 // Los senderos que traía el mapa se cambian por los de aquí, con su ancho y su ladrillo.
 // En el minimapa entran como piso; como sendero, arborizacion.js les ponía bancas atravesadas en las rampas.
 d[2]=d[2].filter(z=>!(z[0]>=6&&z[0]<=8&&z[1].length&&z[1].every(q=>dentro(parque,...q))))
 for(const q of pisos.get(id)??[]){const e=bordes(q.p,q.w);d[2].push([5,[...e.map(v=>v[0]),...e.map(v=>v[1]).reverse()],'mapa'])}
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243
 if(sombra[id]){const b=leer(sombra,id);for(let r=0;r<32;r++)for(let a=0;a<32;a++){let e=a;while(hay(b,e,r))e++;if(e>a){d[2].push([2,[[X+a*8,Z+r*8],[X+e*8,Z+r*8],[X+e*8,Z+r*8+8],[X+a*8,Z+r*8+8]],'ladera']);a=e}}}
 const abierto=(x,z)=>dentro(pradera,x,z)&&!enMonte(x,z),enVista=(x,z)=>vistas.some(v=>dentro(v,x,z))
 // La copa que llega al piso (variante 8) se achica junto al camino para no taparlo.
 const achicar=(x,z,h)=>min(h,max(1.8,alCamino(x,z)*2))
 for(const a of d[3])if(a[3]===8)a[2]=achicar(...a)
 d[3]=d[3].filter(([x,z,h])=>!estorba(x,z)&&!abierto(x,z)&&!(h>4&&enVista(x,z)))
 if(!monte[id])return
 const b=leer(monte,id),t=[];for(let k=0;k<1024;k++)if(b[k>>3]>>(k&7)&1)t.push([azar(k,i*37+j),k])
 t.sort((p,q)=>p[0]-q[0])
 const tope=pisos.has(id)?TOPE_SENDERO:TOPE
 const cubos=new Map(),clave=(x,z)=>floor(x/8)*4096+floor(z/8),anotar=(x,z)=>{const k=clave(x,z);if(!cubos.has(k))cubos.set(k,[]);cubos.get(k).push([x,z])}
 const lejos=(x,z,r)=>{for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)for(const q of cubos.get(clave(x+a*8,z+c*8))??[])if(hypot(q[0]-x,q[1]-z)<r)return false;return true}
 for(const [x,z] of d[3])anotar(x,z)
 // Primero, los árboles que cierran el sendero de la cima por los dos lados.
 for(const [x,z,h,v,p] of orla)if(celdaDe([x,z])===id&&lejos(x,z,4.4)&&!estorba(x,z)&&!enVista(x,z)){d[3].push([x,z,h,v,p]);anotar(x,z)}
 for(const [,k] of t){
  if(d[3].length>=tope)break
  const x=round((X+(k&31)*8+1+6*azar(k,i,1))*10)/10,z=round((Z+(k>>5)*8+1+6*azar(k,j,2))*10)/10
  if(!lejos(x,z,6.4)||estorba(x,z))continue
  // Más de la mitad es masa baja hasta el piso, que es lo que cierra el bosque; entre ella salen los de tronco, por manchas.
  const bajo=enVista(x,z),m=azar(k,i+j,3)
  if(bajo)d[3].push([x,z,2.2+1.4*m,8,12])
  else if(m<.52)d[3].push([x,z,achicar(x,z,round(2*(5.6+3.6*azar(k,i,4)))/2),8,m<.26?12:23])
  else{const s=floor(4*(.5+.49*sin(x*.031+1.3*sin(z*.027)))),e=ESPECIES[(s*2+(m>.8?1:0))%8];d[3].push([x,z,round(2*(e[2]+(e[3]-e[2])*azar(k,j,5)))/2,e[1],e[0]])}
  anotar(x,z)
 }
}
// Bosque de la orilla del sendero de la cima: árboles de tronco cada siete metros y matas entre ellos.
const orla=[],bajas=[]
for(const [,,p] of caminos.slice(0,2))for(let i=1,n=0;i<p.length;i++){const [a,b]=[p[i-1],p[i]],l=largo(a,b)||1,u=(b[0]-a[0])/l,v=(b[1]-a[1])/l
 for(const s of [-1,1]){n++;const r=k=>azar(a[0]+s,a[1],k),o=q=>[round((a[0]-v*s*q+u*r(4)*2)*10)/10,round((a[1]+u*s*q+v*r(4)*2)*10)/10]
  if((i+(s>0?1:0))%2===0){const e=ESPECIES[floor(r(1)*8)];orla.push([...o(3.2+4.6*r(2)),round(2*(e[2]+(e[3]-e[2])*r(3)))/2,e[1],e[0]])}
  for(let k=0;k<3;k++)bajas.push([...o(1.7+(k*2.6+2.2*r(5+k))),.7+(k?1.5:.7)*r(9+k)])}}
const enBajas=porCelda(bajas,q=>q)
export async function prepararCelda(id){
 if(!arbusto&&globalThis.document&&monte[id])arbusto=(await import('./arborizacion.js')).arbustoOnce
 if(!pisos.has(id)&&!suyos.agujas.has(id))return
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
export const sustituye=()=>false
// ---------- Pisos altos ----------
export const cajaPisos=[-6030,-5785,-5015,-4815]
/** Alto del piso sobre el terreno en las dos terrazas, la grada y el tablado; null donde manda el terreno. */
export function pisoMuelle(x,z,r=0){
 const [a,b,c,d]=cajaPisos;if(x<a||x>b||z<c||z>d)return null
 const u=x-C1.c[0],v=z-C1.c[1],h=hypot(u,v)
 if(h<=C1.r-r*.5)return max(.19,C1.cota-cotaDe(x,z))
 {const [gx,gz,s0,s1,w]=C1.grada,s=u*gx+v*gz,t=abs(v*gx-u*gz);if(s>s0-.6&&s<s1&&t<w-r*.5){const fin=cotaDe(C1.c[0]+gx*s1,C1.c[1]+gz*s1)+.19;return max(.19,C1.cota+(fin-C1.cota)*max(0,(s-s0)/(s1-s0))-cotaDe(x,z))}}
 if(largo([x,z],C2.c)<=C2.r-r*.5)return max(.19,C2.cota-cotaDe(x,z))
 if(enTablado(x,z,0)){const [s,t]=T0([x,z]);if(abs(s)>TB.w/2-r)return null;const g=max(0,t-TB.d/2);if(g>0&&abs(s)>1.5-r*.5)return null;return max(.19,TB.cota-(g/RAMPA)*max(0,TB.cota-cotaDe(...puntoTB(0,TB.d/2+RAMPA))-.19)-cotaDe(x,z))}
 return null
}
const puntoTB=(s,t)=>[TB.c[0]+s*cos(TB.a)-t*sin(TB.a),TB.c[1]+s*sin(TB.a)+t*cos(TB.a)]
// ---------- Terraza redonda ----------
const N=36
const lados=(C,abre)=>Array.from({length:N},(_,i)=>{const s=i*2*PI/N,t=(i+1)*2*PI/N,m=(s+t)/2,a=enCirculo(C.c,C.r,s),b=enCirculo(C.c,C.r,t),o=enCirculo(C.c,C.r,m);return {a,b,o,m,cae:()=>max(...[a,b].map(p=>C.cota-cotaDe(...p))),abre:abre?.(o)}})
const enGrada=([x,z])=>{const [gx,gz,,,w]=C1.grada,u=x-C1.c[0],v=z-C1.c[1];return u*gx+v*gz>0&&abs(v*gx-u*gz)<w}
const L1=lados(C1,enGrada),L2=lados(C2)
const pilares=Array.from({length:C1.arco[3]},(_,i)=>[...enCirculo(C1.c,C1.arco[0],C1.arco[1]+(C1.arco[2]-C1.arco[1])*i/(C1.arco[3]-1)),3.4+1.7*azar(i,3)])
function* terraza(k,C,L,baranda,muro=MURO){
 const {n,b}=k,alto=(x,z)=>max(C.cota-k.altura(x,z),.21+k.cota([x,z]))
 for(const l of L){
  const h=l.cae();if(h<.3||l.abre)continue
  const P=(p,y)=>k.punto(p,y),pie=min(k.altura(...l.a),k.altura(...l.b))-.5,y=C.cota+baranda
  hacia(b,n?LAD:'solid',[P(l.a,pie),P(l.b,pie),P(l.b,y),P(l.a,y)],muro,[l.o[0]-C.c[0],l.o[1]-C.c[1]],[0,0,1.3,0,1.3,(y-pie)/2,0,(y-pie)/2])
  if(!n)continue
  const q=[l.a,l.b,enCirculo(C.c,C.r-.42,l.m+PI/N),enCirculo(C.c,C.r-.42,l.m-PI/N)]
  b.face('solid',q.map(p=>P(p,y)),'#7d4335');hacia(b,n===2?LAD:'solid',[P(q[3],C.cota),P(q[2],C.cota),P(q[2],y),P(q[3],y)],muro,[C.c[0]-l.o[0],C.c[1]-l.o[1]],[0,0,1.3,0,1.3,baranda/2,0,baranda/2])
 }
 yield alto
}
function* plazaColumnas(k){
 const {b,n}=k;let alto;for(const f of terraza(k,C1,L1,.5)){alto??=f;yield}
 const c=C1.c
 yield* corona(k,c,0,1.3,alto,'#8f8d86');yield* corona(k,c,1.3,9.6,alto,i=>i%2?'#b9674e':'#b05f48');yield* corona(k,c,9.6,C1.r,alto,i=>i%3?'#cfcabd':'#c2bcae','solid')
 // Anillo de concreto alrededor y sus escalones hacia el sendero de llegada.
 yield* corona(k,c,C1.r+.05,20.5,.196,i=>i%3?'#b4b1a8':'#a5a299')
 if(!n)return
 for(const [x,z,h] of pilares){const y=C1.cota-k.altura(x,z);b.box('solid',rgb('#b3ada0'),x,y+h/2,z,.5,h,.5,atan2(z-c[1],x-c[0]));if(n===2)b.box('solid',rgb('#8f897c'),x,y+h+.03,z,.56,.06,.56,atan2(z-c[1],x-c[0]))}
 yield
 {const [gx,gz,s0,s1,w]=C1.grada,fin=k.altura(c[0]+gx*s1,c[1]+gz*s1)+.19,m=n===2?12:4,P=(s,t)=>[c[0]+gx*s-gz*t,c[1]+gz*s+gx*t]
  for(let i=0;i<m;i++){const a=s0-.3+(s1-s0+.3)*i/m,e=s0-.3+(s1-s0+.3)*(i+1)/m,y=C1.cota+(fin-C1.cota)*(i+.3)/m;k.prisma(horario([P(a,-w),P(e,-w),P(e,w),P(a,w)]),k.altura(...P(e,0))-.5,y-k.altura(...P(e,0))+.5,'#84452f','#b9674e')}
  for(const t of [-w-.15,w+.15]){const q=[[s0-.2,t-.16],[s1,t-.16],[s1,t+.16],[s0-.2,t+.16]].map(v=>P(...v)),y0=k.altura(...P(s1,t))-.6;for(const [i,j] of [[0,1],[2,3]]){const [A,B]=[q[i],q[j]],h=p=>(largo(p,c)<17?C1.cota+.5:fin+.55);hacia(b,LAD,[k.punto(A,y0),k.punto(B,y0),k.punto(B,h(B)),k.punto(A,h(A))],MURO,[-gz*(i?1:-1),gx*(i?1:-1)],[0,0,2.5,0,2.5,1.4,0,1.4])}b.face('solid',[k.punto(q[0],C1.cota+.5),k.punto(q[1],fin+.55),k.punto(q[2],fin+.55),k.punto(q[3],C1.cota+.5)],'#7d4335')}
 }
 // Escalinata curva del sendero de llegada.
 if(n===2)for(let i=0;i<7;i++)for(let j=0;j<9;j++){const t=2.12+j*.09,r=20.7+i*.78,p=enCirculo(c,r,t+.045);b.box('solid',rgb('#84452f'),p[0],.25,p[1],.36,.12,r*.0915,t+.045)}
 yield
 // Puerta verde del cuarto técnico, bajo la terraza.
 if(n===2){const l=L1.filter(q=>q.cae()>1.9&&!q.abre).sort((p,q)=>q.cae()-p.cae())[0];if(l){const u=[(l.b[0]-l.a[0]),(l.b[1]-l.a[1])],w=hypot(...u),e=[(l.o[0]-c[0])/C1.r*.06,(l.o[1]-c[1])/C1.r*.06],P=(s,y)=>k.punto([l.o[0]+u[0]/w*s+e[0],l.o[1]+u[1]/w*s+e[1]],k.altura(...l.o)+y);b.face('solid',[P(-.75,.1),P(.75,.1),P(.75,1.95),P(-.75,1.95)],'#2f5b48');for(let i=0;i<7;i++)b.face('solid',[P(-.65,.35+i*.22),P(-.04,.35+i*.22),P(-.04,.4+i*.22),P(-.65,.4+i*.22)],'#234536')}}
 yield
}
function* plazaRoja(k){
 const {b,n}=k,c=C2.c;let alto;for(const f of terraza(k,C2,L2,.95)){alto??=f;yield}
 yield* corona(k,c,0,2.4,alto,'#a8523c');yield* corona(k,c,2.4,3.1,alto,'#8f8d86','solid');yield* corona(k,c,3.1,C2.r-.4,alto,i=>i%2?'#bb5f47':'#b35842')
 yield* corona(k,c,C2.r,C2.r+1.9,.196,'#b5654c')
 if(!n)return
 // Panel de concreto del muro de llegada, con su cinta azul al pie, y la banca curva de adentro.
 for(const l of L2){const h=l.cae();if(h<1.5)continue
  const f=(p,d)=>[c[0]+(p[0]-c[0])*(1+d/C2.r),c[1]+(p[1]-c[1])*(1+d/C2.r)],A=f(l.a,.07),B=f(l.b,.07),y0=p=>k.altura(...p),t=C2.cota-.75
  b.face('solid',[k.punto(A,y0(A)),k.punto(B,y0(B)),k.punto(B,t),k.punto(A,t)],'#a5a49c');if(n===2)b.face('solid',[[A,.18],[B,.18],[B,.5],[A,.5]].map(([p,e])=>k.punto(f(p,.02),y0(p)+e)),'#2d5fa8')}
 yield
 for(let i=0;i<14;i++){const s=PI*.62+i*PI*.76/14,t=s+PI*.76/14,q=[enCirculo(c,10.2,s),enCirculo(c,10.2,t),enCirculo(c,9.7,t),enCirculo(c,9.7,s)];k.prisma(horario(q),C2.cota-.05,.5,MURO,'#7d4335')}
 yield
}
// Aguja de hierro oscuro al final de cada rampa.
function aguja(k,[x,z]){const y=k.altura(x,z),P=(a,b,h)=>k.punto([x+a,z+b],y+h),w=.55;k.b.box('solid',rgb('#8f8d86'),x,.3,z,1.9,.6,1.9);for(const [a,b,c,d] of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])k.b.face('solid',[P(c*w,d*w,.6),P(a*w,b*w,.6),P(0,0,8.8)],'#33302e')}
// ---------- Portería ----------
function* porteria(k){
 const b=k.b,q=[[-6128,-4939],[-6120.4,-4937],[-6121.8,-4931.6],[-6129.4,-4933.6]],m=centro(q),y=max(...q.map(p=>k.altura(...p)))+.2
 k.prisma(horario(q),y-1.6,1.6,'#84452f','#b9674e');k.prisma(horario([[-6129.6,-4940.4],[-6119,-4937.6],[-6120.8,-4930.6],[-6131.4,-4933.4]]),y+3,.35,'#d9d5c9','#bdb9ae');yield
 if(!k.n)return
 for(const p of [...q,entre(q[0],q[1],.5),entre(q[2],q[3],.5)]){const e=entre(p,m,.1);k.rod(e,e,y,y+3,.16,'#c9c5b8')}
 k.prisma(horario([entre(q[0],q[1],.55),entre(q[0],q[1],.95),entre(entre(q[0],q[1],.95),entre(q[3],q[2],.95),.45),entre(entre(q[0],q[1],.55),entre(q[3],q[2],.55),.45)]),y,2.4,MURO,'#7d4335',LAD)
 if(k.n===2)for(let i=0;i<4;i++){const f=.3+i*.34,u=[(q[3][0]-q[0][0])/5.6,(q[3][1]-q[0][1])/5.6],A=[q[3][0]+u[0]*f,q[3][1]+u[1]*f],B=[A[0]+(q[2][0]-q[3][0])*.5,A[1]+(q[2][1]-q[3][1])*.5];k.b.box('solid',rgb('#b0604a'),(A[0]+B[0])/2,y-k.altura(...A)-.18*i-.3,(A[1]+B[1])/2,3.8,.3,.36,atan2(B[1]-A[1],B[0]-A[0]))}
 yield
 for(const [x,z] of [[-6141,-4939.4],[-6131.4,-4935.8]])b.box('solid',rgb('#3f6b4d'),x,1.2,z,.22,2.6,.22)
 // Hojas verdes abiertas hacia adentro y el tablero del parque.
 reja(k,[-6141,-4939.4],[-6142.4,-4943.6],2.3,'#3f6b4d',{zocalo:.12,muro:'#3f6b4d'});reja(k,[-6131.4,-4935.8],[-6130.2,-4940.2],2.3,'#3f6b4d',{zocalo:.12,muro:'#3f6b4d'})
 tablero(k,-6143.6,-4936.4,-.35,2.6,1.3,1.1,'#e8dfc6',P=>{pintar(k,P,palabra('MIRADOR',"#3f5b3c",{w:.7,h:1,g:.17}),{y:.6,e:.21});pintar(k,P,palabra('DE LOS NEVADOS',"#3f5b3c",{w:.6,h:.9,g:.15}),{y:.24,e:.13})})
 yield
}
// ---------- Tablado de la cima ----------
// El macizo del Ruiz, el Santa Isabel y el Tolima, reducidos a su silueta.
const NEVADOS=[[[-1,.2],[-.72,.46],[-.62,.44],[-.45,.62],[-.34,.6],[-.2,.42],[-.02,.34]],[[-.12,.36],[.05,.46],[.16,.45],[.28,.36],[.4,.3]],[[.36,.3],[.52,.44],[.66,.66],[.72,.64],[.84,.44],[1,.24]]]
function* mirador(k){
 const {b,n}=k,Y=TB.cota,P=puntoTB,c=(s0,s1,t0,t1)=>horario([P(s0,t0),P(s1,t0),P(s1,t1),P(s0,t1)]),W=TB.w/2,D=TB.d/2
 k.prisma(c(-W,W,-D,D),Y-.22,.2,OSCURA,MADERA);yield
 if(n===2)for(let i=0;i<22;i++){const s=-W+TB.w*i/22;k.piso(c(s+.02,s+TB.w/22-.03,-D,D),i%3?'#9a7450':'#86623f',()=>Y);if(i%8===7)yield}
 // Rampa de atrás.
 const fin=k.altura(...P(0,D+RAMPA))+.19;b.face('solid',[k.punto(P(-1.5,D+RAMPA),fin),k.punto(P(1.5,D+RAMPA),fin),k.punto(P(1.5,D),Y),k.punto(P(-1.5,D),Y)],MADERA)
 if(n)for(const s of [-W+.2,-W/3,W/3,W-.2])for(const t of [-D+.2,0,D-.2]){const p=P(s,t),h=k.altura(...p);if(Y-h>.3)k.rod(p,p,h-.4,Y-.2,.11,OSCURA)}
 if(n)for(const s of [-1.5,1.5]){k.rod(P(s,D+RAMPA),P(s,D),fin+1,Y+1.08,.045,OSCURA);k.rod(P(s,D+RAMPA),P(s,D+RAMPA),fin-.3,fin+1.02,.05,OSCURA)}
 yield
 const orilla=[[-1.5,D],[-W,D],[-W,-D],[W,-D],[W,D],[1.5,D]]
 for(let i=1;i<orilla.length;i++){const [A,B]=[P(...orilla[i-1]),P(...orilla[i])],l=largo(A,B),m=n===2?ceil(l/1.4):2
  k.rod(A,B,Y+1.08,Y+1.08,.05,OSCURA);if(!n)continue
  for(const y of [.35,.7])k.rod(A,B,Y+y,Y+y,.03,'#7a5a3c');for(let j=0;j<=m;j++){const p=entre(A,B,j/m);k.rod(p,p,Y-.1,Y+1.1,.045,OSCURA)}yield}
 if(!n)return
 // Mesa inclinada contra la baranda con el perfil de los nevados, y dos bancas.
 const Q=(u,v,o=0)=>{const p=P(u*1.4,-D+.62-v*.5+o*.1);return k.punto(p,Y+.86+v*.34+o)}
 b.face('solid',[Q(-1,0),Q(1,0),Q(1,1),Q(-1,1)],'#cfe0ea');b.face('solid',[Q(-1,1,-.05),Q(1,1,-.05),Q(1,0,-.05),Q(-1,0,-.05)],OSCURA);for(const s of [-1.1,1.1]){const p=P(s,-D+.4);k.rod(p,p,Y,Y+.86,.05,OSCURA)}
 if(n===2){for(const l of NEVADOS)for(let i=1;i<l.length;i++){const [a,h]=l[i-1],[e,g]=l[i];b.face('solid',[Q(a,.12,.006),Q(e,.12,.006),Q(e,g,.006),Q(a,h,.006)],'#5f7a8c');const f=.46,x=v=>max(f,v),y=v=>max(f,v-.13);if(max(h,g)>f+.03)b.face('solid',[Q(a,y(h),.01),Q(e,y(g),.01),Q(e,x(g),.01),Q(a,x(h),.01)],'#f4f6f6')}b.face('solid',[Q(-1,0,.008),Q(1,0,.008),Q(1,.14,.008),Q(-1,.14,.008)],'#7f9a6b')}
 yield
 for(const s of [-3.6,3.6]){const p=P(s,1.4);b.box('solid',rgb('#7a5a3c'),p[0],Y+.45-k.altura(...p),p[1],1.9,.1,.5,TB.a);for(const e of [-.7,.7]){const q=P(s+e,1.4);k.rod(q,q,Y,Y+.42,.07,OSCURA)}}
 yield
}
// Tableros de madera en las entradas de los senderos: [x,z,rumbo,renglones].
const avisos=[[-5845.4,-4938.6,2.6,['SENDERO','A LA CIMA']],[-5797.6,-4564.4,.1,['CERROS','DE SUBA']],[-6071,-6838.4,2.6,['CERRO','LA CONEJERA']],[-5784,-4838.6,-.5,['CIMA','DE SUBA']],[-5989,-6469.6,.9,['CUMBRE','LA CONEJERA']]]
const enAvisos=enC(avisos)
// Cumbre de La Conejera: corro de piedras, mojón y dos bancas.
function* alto(k){
 const [x,z]=cumbre.c,n=k.n;yield* corona(k,cumbre.c,0,cumbre.r,.2,TIERRA,'old')
 if(!n)return
 for(let i=0;i<15;i++){const p=enCirculo(cumbre.c,cumbre.r-.2,i*2*PI/15);if(abs(atan2(sin(i*2*PI/15-PI/2),cos(i*2*PI/15-PI/2)))>PI-.35||i===4)continue;const h=.35+.3*azar(i,1);k.b.box('solid',rgb(['#a39b8a','#8f8778','#b3ab99'][i%3]),p[0],h/2+.05,p[1],.8+.5*azar(i,2),h+.3,.6,i)}
 k.b.box('solid',rgb('#cfcabd'),x,.75,z,.5,1.3,.5);k.b.box('solid',rgb('#b8763a'),x,1.43,z,.2,.06,.2);yield
 for(const [a,b,f] of [[-3.4,1.2,1.35],[3.2,-1.6,-1.6]])banca(k,x+a,z+b,f)
 yield
}
export function murosInstitucionales(id,rect){
 const caja=(p,w,d,f=0)=>{if(celdaDe(p)===id)rect(...p,w,d,f)}
 for(const [L,C] of [[L1,C1],[L2,C2]])if(celdaDe(C.c)===id||L.some(l=>celdaDe(l.o)===id))for(const l of L)if(!l.abre&&l.cae()>=.3)caja(enCirculo(C.c,C.r-.2,l.m),.5,largo(l.a,l.b)+.1,l.m)
 for(const [x,z] of pilares)caja([x,z],.55,.55,atan2(z-C1.c[1],x-C1.c[0]))
 {const [gx,gz,s0,s1,w]=C1.grada,s=(s0+s1)/2,g=atan2(gz,gx);for(const t of [-w-.15,w+.15])caja([C1.c[0]+gx*s-gz*t,C1.c[1]+gz*s+gx*t],s1-s0,.34,g)}
 for(let i=0;i<14;i++){const s=PI*.62+(i+.5)*PI*.76/14;caja(enCirculo(C2.c,9.95,s),.5,1.75,s)}
 for(const [,p] of radios)caja(p,1.9,1.9)
 for(const [x,z,f] of bancas)caja([x,z],1.8,.6,f)
 for(const p of faroles)caja(p,.25,.25)
 for(const q of suyos.cercas.get(id)??[]){const [a,b]=q.p;rect(...entre(a,b,.5),largo(a,b),.16,atan2(b[1]-a[1],b[0]-a[0]))}
 for(const [a,b] of [[[-6141,-4939.4],[-6142.4,-4943.6]],[[-6131.4,-4935.8],[-6130.2,-4940.2]]])caja(entre(a,b,.5),largo(a,b),.16,atan2(b[1]-a[1],b[0]-a[0]))
 caja([-6124.9,-4935.3],7.7,5.4,.26)
 {const [x,z,a]=juegosEn;if(celdaDe([x,z])===id)for(const [s,o,w,d] of [[-2.9,0,1.7,1.7],[-.8,0,2.6,.9],[1.6,0,.2,1.9],[4.4,0,.2,1.9],[-3,4.4,1.8,.6],[2.6,4.4,1.8,.6]])rect(x+cos(a)*s-sin(a)*o,z+sin(a)*s+cos(a)*o,w,d,a)}
 for(const [x,z,f] of avisos)caja([x,z],2.1,.25,f)
 caja([-6143.6,-4936.4],2.8,.25,-.35)
 // Barandas del tablado y su borde.
 const W=TB.w/2,D=TB.d/2;for(const [s,t,w,d] of [[0,-D,TB.w,.2],[-W,0,.2,TB.d],[W,0,.2,TB.d],[-(W+1.5)/2,D,W-1.5,.2],[(W+1.5)/2,D,W-1.5,.2]])caja(puntoTB(s,t),w,d,TB.a)
 for(const s of [-1.6,1.6])caja(puntoTB(s,D+RAMPA/2),.16,RAMPA,TB.a);caja(puntoTB(0,-D+.5),2.8,.6,TB.a);for(const s of [-3.6,3.6])caja(puntoTB(s,1.4),1.9,.5,TB.a)
 caja(cumbre.c,.6,.6)
}
// ---------- Matas ----------
let arbusto
function* matas(k,id){
 if(!arbusto)return
 for(const [i,[x,z,h]] of (enBajas.get(id)??[]).entries())if(!estorba(x,z)&&!(h>1.3&&vistas.some(v=>dentro(v,x,z)))){arbusto(k.b,x,z,h,.1);if(i%40===39)yield}
 if(!monte[id])return
 const b=leer(monte,id),[i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let n=0
 for(let q=0;q<1024;q++){
  if(!(b[q>>3]>>(q&7)&1))continue
  const x=X+(q&31)*8+4,z=Z+(q>>5)*8+4,junto=cerca(x,z,11),m=junto?4:azar(q,i,6)<.35?1:0
  for(let e=0;e<m;e++){const u=x-4+8*azar(q,e,7),v=z-4+8*azar(q,e,8);if(estorba(u,v))continue;arbusto(k.b,u,v,.8+(junto?1.1:1.9)*azar(q,e,9),.12);if(++n%40===0)yield}
 }
}
const nucleo=id=>id===celdaDe(C1.c),enRoja=id=>id===celdaDe(C2.c)
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 const k=equipo(b,altura,T,n,mats)
 for(const q of pisos.get(id)??[]){
  if(!n&&q.w<3)continue
  yield* cinta(k,q.p,q.w,q.tierra?.182:.2,q.tierra?TIERRA:n===2?i=>i%7===0?'#8f4c3a':q.c:q.c,q.tierra?'old':'paving')
  if(q.grada)yield* peldaños(k,q.p,q.w-.1,q.grada,q.tierra?'#6b4e34':'#a3553f',q.tierra?.09:.1,q.tierra?.16:.34)
 }
 for(const [x,z,r] of suyos.plazoletas.get(id)??[]){yield* corona(k,[x,z],r*.45,r,.206,'#b05f48');yield* corona(k,[x,z],0,r*.45,.206,'#c9c3b5')}
 if(id===celdaDe([-6115,-5050])){for(const [a,e,c] of [[0,3.6,'#b9674e'],[3.6,7.4,'#c9c3b5'],[7.4,11.5,'#b05f48']])yield* corona(k,[-6115,-5050],a,e,.206,c);yield* suelo(k,[[-6127,-5042],[-6112,-5046],[-6106,-5031],[-6121,-5025]],.202,'#aaa69b')}
 if(nucleo(id))yield* plazaColumnas(k)
 if(enRoja(id))yield* plazaRoja(k)
 for(const a of suyos.agujas.get(id)??[])aguja(k,a)
 if(id===celdaDe([-6126,-4934]))yield* porteria(k)
 if(id===celdaDe(TB.c))yield* mirador(k)
 if(id===celdaDe(cumbre.c))yield* alto(k)
 if(!n)return
 for(const q of suyos.cercas.get(id)??[])reja(k,...q.p,2.1,'#3f6b4d')
 for(const q of suyos.faroles.get(id)??[])farol(k,...q)
 for(const [x,z,f,l] of enAvisos.get(id)??[])tablero(k,x,z,f,1.9,1.15,1,'#e8dfc6',P=>{l.forEach((t,i)=>{const e=min(.2,1.72/(t.length*.92+.2));pintar(k,P,palabra(t,'#3f5b3c',{w:.66,h:1,g:.16}),{y:.58-i*.34,e})})})
 yield
 if(n<2)return
 for(const q of suyos.bancas.get(id)??[])banca(k,...q)
 if(id===celdaDe(juegosEn)){yield* corona(k,juegosEn,0,8.4,.215,i=>i%9<4?'#4f86a8':'#c8743f','solid');juegos(b,...juegosEn,T);yield}
 yield* matas(k,id)
}
