// Sitios de Fontibón y Modelia que eran cajas del catastro: plaza de mercado, hospital, colegios Santa Teresa, Villemar, San José (con la
// parroquia de techo octogonal), Costa Rica, IBEP y Carlo Federici, biblioteca La Giralda, cementerio, parques Centenario y
// Villemar, los parasoles del centro y los rieles del RegioTram. También corrige torres de vivienda vestidas de oficina y porterías con la
// altura de su torre. Datos: fontibonSitiosDatos.js. De lejos y a media distancia las caras llevan las ventanas del sombreador.
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import {piso} from './norteOriental.js'
import {sede,cara,caja,celdaDe,dentro,lados,palabra,frase,mover,placa} from './almacenesMarcas.js'
import {predios,pisos,torres,porterias,rieles} from './fontibonSitiosDatos.js'
import {toldos,bolardos,mercado} from './fontibonCallesDatos.js'
const {min,max,round,floor,ceil,hypot,atan2,cos,sin,PI,abs}=Math
const LAD='ladrilloFoto',ladrillo='#b0664a',blanco='#eceae3',crema='#d8caa2',gris='#a9aca8',oscuro='#3b4246',vidrio='#4a5c62',teja='#a5452f',concreto='#b9b6ae',azul='#2d5fa8'
const S=sede({predios,pisos,lotes:[],nombre:'fontibonSitios'})
// ---------- Suelos propios ----------
const P0=(x,z)=>[x,z]
const canchaVillemar=[[-8372,4850.4],[-8315.7,4875],[-8345.4,4950.6],[-8403,4926.4]] // césped sintético, de la aérea
const patioCementerio=[[-9084,3680.7],[-9013.7,3709.3],[-9044.6,3785],[-9117,3755.9]]
const suelos=[
 // [contorno, altura, color, material]
 [canchaVillemar,.2,'#28573a','solid'],
 [[[-8690.4,4867.6],[-8661.4,4878.4],[-8670.6,4903.6],[-8694,4895.4]],.2,'#2f57a6','solid'],[[[-8684.2,4925.6],[-8668.6,4931.6],[-8678.4,4955.6],[-8693.6,4949.4]],.2,'#2f57a6','solid'],
 [[[-8306,4829.4],[-8268,4856.4],[-8286,4878],[-8292,4889],[-8314,4872],[-8328,4856]],.19,'#b5674c','paving'],
 [[[-8180,3669.8],[-8166.4,3669.6],[-8178.4,3700.2],[-8184.6,3697]],.19,'#b9b4a8','paving'],[[[-8166.4,3669],[-8147,3676.4],[-8152.6,3709.6],[-8178.4,3700.2]],.19,'#8f948f','solid'],
 [[[-8450.4,4090.4],[-8484,4065],[-8524,4119.4],[-8492.6,4143.8]],.19,'#a9a79f','paving'],
 [[[-9484,4644.6],[-9408.4,4675.4],[-9424,4683],[-9430.6,4700.6],[-9512,4663.6]],.19,'#9d9c98','paving'],
 [[[-9033.8,4791.6],[-9006.2,4803.8],[-9003.6,4810.6],[-9031,4798.8]],.19,'#a9a49a','paving'],
 [[[-10285.6,5911.6],[-10275,5910.2],[-10272,5934],[-10254.8,5932.4],[-10256,5924],[-10197,5916],[-10199,5900.6],[-10284.4,5899]],.19,'#aba79d','paving']
]
const cajaDe=p=>[min(...p.map(q=>q[0])),max(...p.map(q=>q[0])),min(...p.map(q=>q[1])),max(...p.map(q=>q[1]))]
const cementerioDentro=(x,z)=>dentro(patioCementerio,x,z)
const largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const medio=([a,b])=>entre(a,b,.5),porCelda=(lista,donde)=>{const m=new Map();for(const q of lista){const id=celdaDe(donde(q));(m.get(id)??m.set(id,[]).get(id)).push(q)}return m}
// Senderos de ladrillo: anillo del parque Centenario y paso del cementerio, de la portada a la capilla.
const anilloCentenario=[[-9600,5262],[-9572,5258],[-9539.9,5260.8],[-9523.1,5270],[-9508.9,5286],[-9497.8,5298.5],[-9481.8,5317.2],[-9472.9,5338.5],[-9463.7,5359.5],[-9453,5384.4],[-9452,5410],[-9454,5430]]
const senderos=porCelda([...partir(anilloCentenario,6).map(p=>[p,3.4,'#b5674c']),...partir([[-9078.6,3767.8],[-9065.4,3736],[-9048.8,3697.4]],6).map(p=>[p,3.6,'#a9a49a']),...partir([[-9066,3737.4],[-9080.6,3731.6]],6).map(p=>[p,2.6,'#a9a49a'])],q=>medio(q[0]))
export const pasos=senderos
const enRieles=porCelda(rieles.flatMap(l=>partir(l,24)),medio),enToldos=porCelda(toldos.map((t,i)=>[...t,i]),q=>q),enMercado=porCelda(mercado.map((t,i)=>[...t,i]),q=>q),enBolardos=porCelda(bolardos,q=>q)
// Juegos, bancas y árboles de los parques.
const juegos=porCelda([[-8309,4920,.4],[-8303,4944,1.2],[-9491,5341,.7],[-9560,5276,.2],[-6296,4218,.5],[-6003,4792,.3]],q=>q)
const bancas=porCelda([[-9508,5302,.9],[-9476,5352,.95],[-9468,5398,1.4],[-9530,5272,.5],[-8318,4910,1.1],[-8296,4930,1.1],[-9058,3720,1.17],[-9054,3711,1.17],[-9070,3748,1.17]],q=>q)
export const muebles=[...juegos.values(),...bancas.values()].flat()
const sembrados=[[-8298,4906],[-8292,4922],[-8318,4934],[-8326,4950],[-8290,4938],[-8314,4956],[-9034,3726],[-9028,3718],[-9040,3756],[-9048,3768],[-9036,3742],[-9058,3700],[-9510,5300],[-9486,5330],[-9470,5360],[-9446,5376],[-9440,5410],[-9556,5290],[-9580,5270],[-9530,5330],[-9512,5352],
 ...[[-6300,4120],[-6286,4138],[-6240,4150],[-6226,4170],[-6262,4176],[-6276,4196],[-6250,4206],[-6234,4222],[-6292,4214],[-6270,4236],[-6216,4192],[-6206,4210],[-6248,4240],[-6302,4176],[-6226,4238]]]
const cuerpos=Object.values(predios).filter(Boolean)
const propias=new Set([...S.celdas,...cuerpos.flatMap(p=>p.map(celdaDe)),...Object.keys(torres),...Object.keys(porterias),...suelos.flatMap(q=>[...q[0],centro(q[0])].map(celdaDe)),...[senderos,enRieles,enToldos,enMercado,enBolardos,juegos,bancas].flatMap(m=>[...m.keys()]),...sembrados.map(celdaDe)])
export const celdasSitios=[...propias].sort(),sustituye=S.sustituye
const vivienda=new Set(Object.values(torres).flat()),caseta=new Set(Object.values(porterias).flat())
const aSeg=(x,z,[a,b])=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
export function arboladoOnce(id,d){
 if(!propias.has(id)||d.fontibonSitios)return
 d.fontibonSitios=true;S.arboladoOnce(id,d)
 for(const p of d[1]){if(vivienda.has(p[0]))p[2]=1;if(caseta.has(p[0]))p[1]=1}
 // La vía de servicio que partía el cementerio es un paso peatonal.
 for(let i=d[0].length-1;i>=0;i--)if(d[0][i][2]==='Vía de servicio'&&cementerioDentro(...entre(d[0][i][3][0],d[0][i][3].at(-1),.5)))d[0].splice(i,1)
 // Y con ella se va su andén: el bordillo de la 23D sigue derecho frente a la portada. A esta altura los bordillos todavía vienen en decímetros.
 if(d[4]){const en=(p,q)=>[.2,.5,.8].some(t=>cementerioDentro(...entre(p,q,t).map(v=>v/10)));d[4]=d[4].flatMap(l=>{const r=[[l[0]]];for(let i=1;i<l.length;i++)en(l[i-1],l[i])?r.push([l[i]]):r.at(-1).push(l[i]);return r.length>1?r.filter(q=>q.length>1):[l]})}
 // La cancha de Villemar va aquí con su césped: la del mapa sobra.
 d[2]=d[2].filter(z=>{if(z[0]!==4)return true;const c=z[1].reduce(([u,v],q)=>[u+q[0]/z[1].length,v+q[1]/z[1].length],[0,0]);return !dentro(canchaVillemar,...c)&&canchaVillemar.every((p,i)=>aSeg(...c,[p,canchaVillemar[(i+1)%4]])>=14)})
 const paso=senderos.get(id)??[],riel=enRieles.get(id)??[],toldo=[...enToldos.get(id)??[],...enMercado.get(id)??[]]
 d[3]=d[3].filter(([x,z])=>!cuerpos.some(p=>dentro(p,x,z))&&!suelos.some(q=>dentro(q[0],x,z))&&paso.every(q=>aSeg(x,z,q[0])>q[1]/2+.6)&&riel.every(q=>aSeg(x,z,q)>2.2)&&toldo.every(q=>hypot(q[0]-x,q[1]-z)>1.8)&&!(juegos.get(id)??[]).some(q=>hypot(q[0]-x,q[1]-z)<7.5))
 for(const [i,p] of sembrados.entries())if(celdaDe(p)===id&&d[3].every(q=>hypot(q[0]-p[0],q[1]-p[1])>4.5)&&d[1].every(q=>!dentro(q[3],...p))&&paso.every(q=>aSeg(...p,q[0])>q[1]/2+1)&&!(juegos.get(id)??[]).some(q=>hypot(q[0]-p[0],q[1]-p[1])<7.5))d[3].push([...p,7+i*7%6,[0,3,5][i%3]])
}
export async function prepararCelda(id){
 if(!S.celdas.includes(id))return
 const [i,j]=id.split('_').map(Number);await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
// ---------- Piezas ----------
const alPiso=(k,p)=>k.altura(...centro(p))+.18,pieDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4
/** Cara entera con las ventanas del sombreador de fachadas. uso 4 es institución. */
function piel(k,e,y,H,c,filas,uso=4){
 const F=min(15,filas),u=2*1024+256+128,v=F*512+uso*16+.25,B=max(1,round(e.largo/3.2)),q=(s,h)=>k.punto(desde(e,s),h)
 k.b.face('urbano',[q(e.largo,y),q(0,y),q(0,y+H),q(e.largo,y+H)],c,[u+B,v,u,v,u,v+F,u+B,v+F])
}
/** Cuerpo de muros rectos con antepecho. De cerca, fino(e,i) pone las ventanas de cada cara; más lejos van en la piel. */
function* cuerpo(k,p,y,H,{c=ladrillo,m=LAD,filas=2,techo=gris,ante=.6,remate=null,fino=null,ciego=false,cubre=true,vuela=false}={}){
 const q=horario(p),pie=vuela?0:pieDe(k,q)-y,a=k.n===2&&cubre?ante:0
 for(const [i,e] of lados(q).entries()){
  if(k.n===2||ciego){k.paño(e,0,e.largo,y+pie,H-pie,c,k.n===2?m:'solid');if(k.n===2)fino?.(e,i)}
  else{k.paño(e,0,e.largo,y+pie,-pie,c);piel(k,e,y,H,c,filas)}
  if(a){const A=desde(e,0),B=desde(e,e.largo);k.b.face('solid',[k.punto(A,y+H-a),k.punto(B,y+H-a),k.punto(B,y+H),k.punto(A,y+H)],'#b9bbb6')}
  if(remate&&k.n)k.paño(e,0,e.largo,y+H-.4,.42,remate,'solid',.12)
  if(i%4===3)yield
 }
 if(cubre)k.piso(q,techo,()=>y+H-a);yield
}
/** Ventanas en cuadrícula: antepecho y vidrio, repartidas por igual entre u0 y u1. */
function ventanas(k,e,y,{u0=.7,u1=e.largo-.7,filas=1,dy=3.3,h0=1,paso=3,w=1.7,h=1.5,color=vidrio,marco='#d9d6cc',parales=0}={}){
 if(u1-u0<w+.3)return
 const m=max(1,floor((u1-u0)/paso)),g=(u1-u0)/m,a=min(w,g-.24)/2
 for(let j=0;j<filas;j++)for(let i=0;i<m;i++){
  const u=u0+(i+.5)*g,v=y+h0+j*dy;k.paño(e,u-a,u+a,v,h,color,'glass',.05);if(marco)k.paño(e,u-a-.08,u+a+.08,v-.13,.13,marco,'solid',.1)
  for(let p=1;p<=parales;p++){const s=u-a+2*a*p/(parales+1);k.paño(e,s-.035,s+.035,v,h,marco??'#d9d6cc','solid',.08)}
  if(parales)k.paño(e,u-a,u+a,v+h*.66,.06,marco??'#d9d6cc','solid',.08)
 }
}
/** Losa inclinada: puntos [x,z,cota] que miran hacia arriba; también por debajo. */
function losa(k,p,c,doble=true,m='solid'){
 const s=p.reduce((t,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return t+x*v-z*u},0),q=(s>0?[...p].reverse():p).map(([x,z,h])=>k.punto([x,z],h)),uv=q.flatMap(([x,,z])=>[x*.3,z*.3])
 k.b.face(m,q,c,uv);if(doble)k.b.face(m,[...q].reverse(),c,uv)
}
const polo=(c,r,n,g=0)=>Array.from({length:n},(_,i)=>{const t=g+i*2*PI/n;return [c[0]+r*cos(t),c[1]+r*sin(t)]})
/** Bóvedas rebajadas sobre a,b,c,d: m arcos repartidos de a→b, cada uno cubre de a→d. Con sus testeros. */
function* bovedas(k,[a,b,c,d],y,m,alza,color,testero,{alero=.35,cinta=null}={}){
 const N=k.n===2?6:k.n?4:2,G=(u,v)=>entre(entre(a,b,u),entre(d,c,u),v),t=alero/largo(a,d)
 for(let i=0;i<m;i++){
  const u=j=>(i+j/N)/m,h=j=>y+alza*(1-(2*j/N-1)**2)
  for(let j=0;j<N;j++)losa(k,[[...G(u(j),-t),h(j)],[...G(u(j+1),-t),h(j+1)],[...G(u(j+1),1+t),h(j+1)],[...G(u(j),1+t),h(j)]],color,k.n===2)
  for(const v of [0,1])for(let j=0;j<N;j++){// testero por tajadas, y la cinta que sigue el arco
   const p=G(u(j),v),q=G(u(j+1),v),cara=(o,g,c)=>{const w=v?1:-1,l=largo(a,d),nx=(d[0]-a[0])/l*w*o,nz=(d[1]-a[1])/l*w*o,f=[k.punto([p[0]+nx,p[1]+nz],g?h(j)-g:y-.02),k.punto([q[0]+nx,q[1]+nz],g?h(j+1)-g:y-.02),k.punto([q[0]+nx,q[1]+nz],h(j+1)),k.punto([p[0]+nx,p[1]+nz],h(j))];k.b.face('solid',f,c);k.b.face('solid',[...f].reverse(),c)}
   cara(0,0,testero);if(cinta&&k.n)cara(.1,.5,cinta)
  }
  yield
 }
}
/** Cubierta de teja de cuatro aguas con patio: faldones entre el borde de afuera y el del patio. */
function* tejado(k,fuera,dentroP,y,alza,color=teja,alero=.7){
 const c=centro(fuera),abre=(p,d)=>{const l=largo(p,c);return entre(c,p,(l+d)/l)}
 const F=fuera.map(p=>abre(p,alero)),D=dentroP.map(p=>abre(p,-alero*.5)),R=fuera.map((p,i)=>entre(p,dentroP[i],.5))
 for(let i=0;i<fuera.length;i++){const j=(i+1)%fuera.length;for(const [A,B,s] of [[F,R,1],[D,R,-1]]){const q=[[...A[i],y-.12],[...A[j],y-.12],[...B[j],y+alza],[...B[i],y+alza]];losa(k,q,color)}yield}
}
const muroRecto=(k,a,b,h,c,m='solid',{zocalo,cap,w=.24}={})=>{const e=borde(a,b),y=min(k.altura(...a),k.altura(...b))-.3,H=max(k.altura(...a),k.altura(...b))+h-y;caja(k,[desde(e,0,w/2),desde(e,e.largo,w/2),desde(e,e.largo,-w/2),desde(e,0,-w/2)],y,H,c,cap??c,m);if(k.n&&zocalo)for(const s of [0,1]){const f=s?borde(b,a):e;k.paño(f,0,e.largo,y,H-h+zocalo[1],zocalo[0],'solid',w/2+.02);if(cap)k.paño(f,0,e.largo,y+H-.22,.24,cap,'solid',w/2+.05)}}
const rejas=[[[-8212.6,3664],[-8223.6,3697.8]],[[-8219.8,3707],[-8196,3716.4]]]
// Reja de barras entre machones.
function reja(k,a,b,{h=2.2,c='#e4e4de',base=.5,muro='#a9654c'}={}){
 const e=borde(a,b),y=k.altura(...entre(a,b,.5))+.1;muroRecto(k,a,b,base,muro,k.n===2?LAD:'solid')
 if(k.n<2){k.b.face('solid',[k.punto(a,y+base),k.punto(b,y+base),k.punto(b,y+base+.12),k.punto(a,y+base+.12)],c);return}
 for(const v of [base+.12,h-.15])k.rod(a,b,k.altura(...a)+.1+v,k.altura(...b)+.1+v,.025,c)
 const m=max(2,round(e.largo/.26));for(let i=0;i<=m;i++){const p=desde(e,e.largo*i/m);k.b.face('solid',[k.punto(desde(e,e.largo*i/m-.02),y+base),k.punto(desde(e,e.largo*i/m+.02),y+base),k.punto(desde(e,e.largo*i/m+.02),y+h),k.punto(desde(e,e.largo*i/m-.02),y+h)],c);k.b.face('solid',[k.punto(desde(e,e.largo*i/m+.02),y+base),k.punto(desde(e,e.largo*i/m-.02),y+base),k.punto(desde(e,e.largo*i/m-.02),y+h),k.punto(desde(e,e.largo*i/m+.02),y+h)],c)}
}
const linea=(s,a,b,w=.1,c='#eef0ea',h=.232)=>s.strip(a,b,w,h,c,'solid',true)
/** Rayas de cancha sobre a,b,c,d (a→b es el largo): lados, media, círculo y áreas. */
function rayas(s,[a,b,c,d],{margen=1.2,area=.13,ancho=.5,r=.16,w=.1,color}={}){
 const L=largo(a,b),W=largo(a,d),G=(u,v)=>entre(entre(a,b,u),entre(d,c,u),v),mu=margen/L,mv=margen/W,l=(p,q)=>linea(s,p,q,w,color)
 const q=[[mu,mv],[1-mu,mv],[1-mu,1-mv],[mu,1-mv]];q.forEach((p,i)=>l(G(...p),G(...q[(i+1)%4])));l(G(.5,mv),G(.5,1-mv))
 for(const x of [0,1]){const u=x?1-mu:mu,g=x?-1:1,v0=.5-ancho/2,v1=.5+ancho/2;l(G(u,v0),G(u+g*area,v0));l(G(u+g*area,v0),G(u+g*area,v1));l(G(u+g*area,v1),G(u,v1))}
 const N=16,R=r*W;for(let i=0;i<N;i++){const t=j=>G(.5+R*cos(j*2*PI/N)/L,.5+R*sin(j*2*PI/N)/W);l(t(i),t(i+1))}
}
function arco(k,p,g,w=5,h=2.2,c='#f0f0ec'){const u=[cos(g)*w/2,sin(g)*w/2],y=k.altura(...p)+.1,A=[p[0]-u[0],p[1]-u[1]],B=[p[0]+u[0],p[1]+u[1]];k.rod(A,A,y,y+h,.06,c);k.rod(B,B,y,y+h,.06,c);k.rod(A,B,y+h,y+h,.06,c)}
const TELAS=['#c4454f','#2f4f7f','#e6e2d8','#3f7a5c','#d9a441','#7f5a9a','#2b2d32','#d98aa0','#6fa3c4','#8a5a3c'],FRUTA=['#d9772b','#c23b32','#e3c23f','#4f8a3a','#8a5a9a','#a8703c','#6fa33f']
const PARASOL=[['#2f57a6','#2f57a6'],['#b2322c','#e8e4da'],['#2f57a6','#e8e4da'],['#3f8f55','#e8e4da'],['#6b6fb0','#6b6fb0'],['#d9a12e','#b2322c']]
const MANTEL=['#3f7a4f','#2f57a6','#8f6b45','#b2322c','#6f7478']
// Cajón liviano: la tapa y los dos lados largos (con «todo», los cuatro).
function bulto(k,p,y,h,c,t=c,todo=false){const q=horario(p);q.forEach((a,i)=>{const e=borde(a,q[(i+1)%4]);if(todo||e.largo>.3)k.paño(e,0,e.largo,y,h,c)});const f=q.map(a=>k.punto(a,y+h)).reverse(),n=(f[1][0]-f[0][0])*(f[2][2]-f[0][2])-(f[1][2]-f[0][2])*(f[2][0]-f[0][0]);k.b.face('solid',n<0?f:f.reverse(),t)}
/** Puesto con parasol en el andén: g es el rumbo del andén y el vendedor queda del lado de la fachada. ropa, o fruta y verdura. */
function puesto(k,x,z,g,t,fruta,i){
 const y=k.altura(x,z)+.2,u=[cos(g),sin(g)],v=[-sin(g),cos(g)],Q=(a,b)=>[x+u[0]*a+v[0]*b,z+u[1]*a+v[1]*b],[c1,c2]=PARASOL[t%6],R=1.35,Y=y+2.28,o=Q(0,.05)
 const N=k.n===2?8:4,p=j=>[...polo(o,R,N,g+PI/N)[j%N],Y-.42];for(let j=0;j<N;j+=2)for(const [e,c] of [[j,c1],[j+1,c2]])losa(k,[[...o,Y],p(e),p(e+1)],c,k.n===2)
 bulto(k,[Q(-.95,-.42),Q(.95,-.42),Q(.95,.34),Q(-.95,.34)],y-.1,.86,MANTEL[i%5],'#cfc6b2',true)
 if(k.n<2)return
 k.rod(o,o,y,Y,.025,'#d9d9d4')
 for(let j=0;j<5;j++){const a=-.8+j*.4,s=(i*3+j*2)%10
  if(fruta)for(let f=0;f<2;f++){const c=FRUTA[(i+j*2+f*3)%7];bulto(k,[Q(a-.17,-.38+f*.35),Q(a+.17,-.38+f*.35),Q(a+.17,-.06+f*.35),Q(a-.17,-.06+f*.35)],y+.76,.12+.06*((i+j+f)%3),c)}
  else for(let f=0;f<2;f++)bulto(k,[Q(a-.16,-.36+f*.34),Q(a+.16,-.36+f*.34),Q(a+.16,-.08+f*.34),Q(a-.16,-.08+f*.34)],y+.76,.05+.04*((i+j*2+f)%4),TELAS[(s+f*3)%10])}
 if(fruta)return
 // Perchero de atrás con camisetas y pantalones colgados.
 for(const a of [-.95,.95])k.rod(Q(a,.5),Q(a,.5),y,y+1.9,.02,'#8f9497');k.rod(Q(-.95,.5),Q(.95,.5),y+1.9,y+1.9,.02,'#8f9497')
 for(let j=0;j<7;j++){const a=-.8+j*.27,c=TELAS[(i*7+j*3)%10],h=.62+.2*((i+j)%2),A=Q(a-.11,.5),B=Q(a+.11,.5),q=[k.punto(A,y+1.86-h),k.punto(B,y+1.86-h),k.punto(B,y+1.86),k.punto(A,y+1.86)];k.b.face('solid',q,c);k.b.face('solid',[...q].reverse(),c)}
}
// ---------- Plaza de mercado ----------
const ROSA='#b36f64',AMA='#dcae3f',BLA='#ece8de'
function* plazaMercado(k){
 const p=predios[2203915899],[a,b,c,d]=p,y=alPiso(k,p),H=7.6,o=centro(p)
 yield* cuerpo(k,p,y,H,{c:ROSA,m:'solid',ciego:true,cubre:false})
 yield* bovedas(k,[a,b,c,d],y+H,5,1.7,'#c3d3dc',ROSA,{cinta:AMA})
 k.piso(horario(p),'#8f959a',()=>y+H-.05)
 for(const [i,[A,B]] of [[a,b],[c,d],[b,c],[d,a]].entries()){
  const f=cara(k,A,B,o,y),largoL=i<2,m=largoL?10:5,g=f.W/m
  f.paño(0,f.W,3.75,4.35,i%2||largoL?BLA:AMA,.07);if(!k.n)continue
  for(let j=0;j<=m;j++)f.paño(max(0,j*g-.17),min(f.W,j*g+.17),-.3,H-.1,j%2?AMA:BLA,.09)
  for(let j=0;j<m;j++){
   const u=(j+.5)*g,puerta=largoL?j%3===1:j===1||j===3
   if(puerta){// portón con la mercancía a la vista
    f.paño(u-1.75,u+1.75,0,3.3,'#37302a',.06);f.paño(u-1.85,u+1.85,3.3,3.62,'#8f9497',.12)
    if(k.n===2)for(let q=0;q<3;q++)for(let r=0;r<6;r++)f.paño(u-1.6+r*.54,u-1.12+r*.54,.35+q*.62,.82+q*.62,FRUTA[(r*3+q*2+j+i)%7],.09)
   }else if(k.n===2)for(const e of [-1.05,0,1.05])f.vidrio(u+e-.3,u+e+.3,2.75,3.35,.09,'#33403f')
   if(k.n===2)for(const e of [-1.05,0,1.05])f.vidrio(u+e-.3,u+e+.3,5.5,6.2,.09,'#33403f')
  }
  yield
 }
 const q=predios[2999740001],Y=alPiso(k,q);yield* cuerpo(k,q,Y,5.4,{c:'#d6cfba',m:'solid',ciego:true,techo:'#6f9a62',ante:.2,remate:'#4f7a4a',fino:e=>e.largo>9&&ventanas(k,e,Y,{h0:3,paso:3.4,w:1.6,h:1.1})})
}
// ---------- Hospital de Fontibón ----------
const letreroHospital=()=>{const L=[placa('#efe9d6',-3.9,-2.5,0,2.1),placa('#1f6f8f',-2.5,3.9,0,2.1),['#1f2a30',[[-3.42,.5],[-2.98,.5],[-2.9,1.2],[-3.5,1.2]],1],['#1f2a30',[[-3.5,1.2],[-2.9,1.2],[-3.2,1.62]],1],placa('#d8a12c',-3.32,-3.08,.72,1.2,2)]
 L.push(...mover(palabra('FONTIBON','#ffffff',{w:.52,h:.66,g:.13}),.62,.5,1,1),[ '#ffffff',[[1.62,1.22],[1.74,1.22],[1.9,1.4],[1.78,1.4]],1],...mover(frase('Unidad de Servicios de Salud','#ffffff',{w:.16,x:.2,g:.036}),.62,1.52,.92,1));return L}
function* hospital(k){
 const p=predios[2203924054],y=alPiso(k,p),H=11.4,q=horario(p),o=centro(p)
 yield* cuerpo(k,p,y,3.5,{ciego:true,cubre:false,fino:e=>ventanas(k,e,y,{h0:1.7,paso:6.4,w:5.2,h:.75,parales:4,color:'#3a474c'})})
 // Los dos pisos de arriba vuelan sobre el andén.
 const arriba=q.map(a=>{const l=largo(a,o);return entre(o,a,(l+.9)/l)})
 k.piso(arriba,'#a9705a',()=>y+3.5,'solid',true);yield* cuerpo(k,arriba,y+3.5,H-3.5,{vuela:true,filas:2,techo:'#7f8482',fino:(e,i)=>ventanas(k,e,y+3.5,{filas:2,dy:3.9,h0:2.3,paso:9,w:i%2?3.6:5,h:.72,parales:3})})
 const f=cara(k,[-8923.5,5267.6],[-8937.9,5305.4],o,y);if(k.n)f.logo(17,5.9,.92,letreroHospital,1.05)
 if(k.n===2){f.paño(26.8,31.2,-.2,3.05,'#8f9497',.09);f.paño(27,31,-.2,2.95,'#2b3436',.12);f.paño(28.95,29.05,-.2,2.95,'#8f9497',.14);f.caja(29,1.3,5,2.6,3.05,3.3,'#8f9497')}
}
// ---------- Colegio Santa Teresa ----------
function aulas(k,y,{dy=3.45,filas=3,salmon='#c07a5e'}={}){return e=>{
 if(e.largo<2)return
 const m=max(1,round(e.largo/4.6)),g=e.largo/m
 for(let j=0;j<filas;j++){k.paño(e,0,e.largo,y+j*dy+.05,.9,salmon,'solid',.04);k.paño(e,0,e.largo,y+(j+1)*dy-.32,.28,'#c9bfb0','solid',.14)}
 for(let i=0;i<m;i++)for(let j=0;j<filas;j++){const u=i*g+.35,v=(i+1)*g-.35,h=y+j*dy+1;k.paño(e,u,v,h,1.95,vidrio,'glass',.06);for(let q=0;q<=4;q++){const s=u+(v-u)*q/4;k.paño(e,s-.04,s+.04,h,1.95,'#8f9496','solid',.1)}k.paño(e,u,v,h+1.25,.07,'#8f9496','solid',.1)}
}}
function* santaTeresa(k){
 const p=predios[2204259929],y=alPiso(k,p),H=10.35,[a,b,c,d]=p,G=(u,v)=>entre(entre(a,b,u),entre(d,c,u),v),patio=[G(.24,.25),G(.76,.25),G(.76,.75),G(.24,.75)]
 yield* cuerpo(k,p,y,H,{filas:3,cubre:false,fino:aulas(k,y)})
 // Patio de arcadas: caras hacia adentro.
 const Q=horario(patio);for(const [i,A] of Q.entries()){const e=borde(Q[(i+1)%4],A);k.paño(e,0,e.largo,y-.2,H+.2,'#d9cdb8');if(k.n===2)for(let j=0;j<3;j++)ventanas(k,e,y+j*3.45,{h0:.9,paso:3.2,w:2.3,h:2,color:'#3a4246'})}
 k.piso(Q,'#b08a72',()=>y);yield* tejado(k,horario(p),horario(patio),y+H,2.3,'#b4553a')
 const r=predios[2999740002],R=alPiso(k,r);yield* cuerpo(k,r,R,10.35,{filas:3,techo:'#c4503f',fino:aulas(k,R)})
 const s=predios[2999740003],T=alPiso(k,s);yield* cuerpo(k,s,T,6.9,{filas:2,techo:'#8f938f',fino:aulas(k,T,{filas:2})})
}
// ---------- Colegio Villemar ----------
function* villemar(k,id){
 const p=predios[id],y=alPiso(k,p),filas=id===2204923604?3:2,H=filas*3.4+.3
 yield* cuerpo(k,p,y,H,{c:'#c98a66',filas,techo:'#c9ccca',fino:e=>{ventanas(k,e,y,{filas,dy:3.4,h0:1.05,paso:3.6,w:2.7,h:1.7,parales:2});for(let j=1;j<=filas;j++)k.paño(e,0,e.largo,y+j*3.4-.2,.24,'#d9d5ca','solid',.07)}})
 // Paneles solares azules sobre la cubierta.
 const T=id===2204923604?[[[-8312.8,4824.8],[-8268.6,4855.8],2.2,7],[[-8268.4,4864],[-8276.2,4888],4,2]]:[[[-8334.6,4845.2],[-8346.8,4825.4],4.6,5]]
 for(const [a,b,w,m] of T){const e=borde(a,b),L=e.largo;for(let i=0;i<m;i++){const u=(i+.5)*L/m,l=L/m-1.2,q=[desde(e,u-l/2,w),desde(e,u+l/2,w),desde(e,u+l/2,-w),desde(e,u-l/2,-w)];k.piso(horario(q),i%4===3?'#3d6fb5':azul,()=>y+H+.16)}}
}
// ---------- Parroquia y colegio San José ----------
function* sanJose(k){
 const p=predios[2204907166],y=alPiso(k,p),o=centro(p),r=14.9
 yield* cuerpo(k,p,y,5.4,{c:'#c49a78',ciego:true,cubre:false,fino:e=>{k.paño(e,.6,e.largo-.6,y+3.3,1.35,vidrio,'glass',.05);k.paño(e,e.largo/2-.3,e.largo/2+.3,y,5.4,'#d8cbb4','solid',.12)}})
 // Techo salmón en dos cuerpos, con claraboya.
 const S1='#d98a78',S2='#e09a86',F=polo(o,r+1.2,8,PI/8),M=polo(o,r*.52,8,PI/8),A=polo(o,r*.52,8,PI/8),B=polo(o,r*.13,8,PI/8)
 for(let i=0;i<8;i++){const j=(i+1)%8;losa(k,[[...F[i],y+5.1],[...F[j],y+5.1],[...M[j],y+8.1],[...M[i],y+8.1]],i%2?S1:S2);const e=borde(A[i],A[j]);k.paño(e,0,e.largo,y+8,1.1,'#e9e2d2');if(k.n===2)k.paño(e,.4,e.largo-.4,y+8.2,.7,vidrio,'glass',.04);losa(k,[[...A[i],y+9.1],[...A[j],y+9.1],[...B[j],y+11.2],[...B[i],y+11.2]],i%2?S2:S1)}
 yield;k.prisma(horario(B),y+11.1,1.3,'#e9e2d2',S1);k.rod(o,o,y+12.4,y+15.2,.07,'#5a5148');k.rod([o[0]-.6,o[1]],[o[0]+.6,o[1]],y+14.4,y+14.4,.07,'#5a5148')
 for(const id of [2999740004,2999740005]){const q=predios[id],Y=alPiso(k,q);yield* cuerpo(k,q,Y,7,{c:'#c9a184',filas:2,techo:'#2f5fae',ante:.15,remate:'#27508c',fino:e=>ventanas(k,e,Y,{filas:2,dy:3.4,h0:1.1,paso:3.5,w:2.6,h:1.6,parales:2})})}
 // Esquina de la Carrera 100 con la 24: reja blanca, seto y portal de concreto en arco.
 for(const [a,b] of rejas){reja(k,a,b);if(k.n){const e=borde(a,b),g=k.altura(...entre(a,b,.5))+.1,w=largo(desde(e,e.largo/2,1.5),o)<largo(desde(e,e.largo/2),o)?1:-1;for(let u=1;u<e.largo-1.4;u+=2.6)caja(k,[desde(e,u,w*.9),desde(e,min(u+2.45,e.largo-.4),w*.9),desde(e,min(u+2.45,e.largo-.4),w*1.8),desde(e,u,w*1.8)],g,1.7+.3*(floor(u)%2),'#3f5f36','#4f7340')}}
 const a=[-8224.4,3698.2],b=[-8220.6,3706],e=borde(a,b),h=k.altura(...a)+.1;for(const u of [.3,e.largo-.3])caja(k,[desde(e,u-.35,.7),desde(e,u+.35,.7),desde(e,u+.35,-.7),desde(e,u-.35,-.7)],h,3.1,'#b7a184');caja(k,[desde(e,-.2,.8),desde(e,e.largo+.2,.8),desde(e,e.largo+.2,-.8),desde(e,-.2,-.8)],h+3.1,.9,'#b7a184')
}
// ---------- Biblioteca La Giralda ----------
function* giralda(k){
 const p=predios[2203903664],q=horario(p),y=alPiso(k,p),o=[-9031.5,4058.5],H=4.6
 yield* cuerpo(k,p,y,H,{ciego:true,cubre:false,fino:e=>e.largo>5&&ventanas(k,e,y,{h0:2.7,paso:3,w:2.6,h:1.1,parales:2})})
 // Cubierta blanca de aguas que suben a una claraboya.
 const R=q.map(a=>entre(o,a,.2));for(let i=0;i<q.length;i++){const j=(i+1)%q.length,l=largo(q[i],o),f=a=>entre(o,a,(l+.9)/l);losa(k,[[...f(q[i]),y+H-.15],[...f(q[j]),y+H-.15],[...R[j],y+H+3],[...R[i],y+H+3]],i%2?'#e6e7e3':'#d9dbd8')}
 yield;k.prisma(horario(R),y+H+2.95,.8,'#8fa3a8','#e9eae6')
 const s=predios[2999740006],Y=alPiso(k,s);yield* cuerpo(k,s,Y,4,{ciego:true,techo:'#dcdedb',ante:.25,remate:'#c9c6bc',fino:e=>e.largo>5&&ventanas(k,e,Y,{h0:2.2,paso:3,w:2.6,h:1.1,parales:2})})
}
// ---------- Galería junto al Éxito de Fontibón ----------
function* galeriaExito(k){
 // Galería: dos pisos claros con franja de vidrio, cubierta blanca.
 const q=predios[2202932765],Y=alPiso(k,q);yield* cuerpo(k,q,Y,8.4,{c:'#d9d6cc',m:'solid',filas:2,techo:'#e9e9e5',remate:'#c9462f',fino:e=>{if(e.largo<4)return;k.paño(e,.5,e.largo-.5,Y+.1,3.1,'#46565d','glass',.05);const m=max(1,round(e.largo/6));for(let i=0;i<=m;i++)k.paño(e,max(0,e.largo*i/m-.22),min(e.largo,e.largo*i/m+.22),Y,8,'#c2beb2','solid',.12);k.paño(e,0,e.largo,Y+3.3,1.1,'#e9e6dc','solid',.14);ventanas(k,e,Y,{h0:5.2,paso:6,w:4.6,h:1.6,parales:3})}})
}
// ---------- Otros colegios ----------
function* federici(k){
 const p=predios[2202314275],y=alPiso(k,p);yield* cuerpo(k,p,y,10.4,{c:'#c9c5b8',m:'solid',filas:3,techo:'#d6d8d5',remate:'#aeb0aa',fino:e=>{ventanas(k,e,y,{filas:3,dy:3.4,h0:1.1,paso:4.2,w:3.5,h:1.6,parales:3});k.paño(e,0,e.largo,y,1,ladrillo,LAD,.05)}})
 k.piso(horario([[-10216,5937.8],[-10197.6,5935.4],[-10196.8,5946.6],[-10217.4,5944.2]]),azul,()=>y+10.5)
}
function* costaRica(k,id){
 const p=predios[id],y=alPiso(k,p),H=9.9,[a,b,c,d]=p,corto=largo(a,b)<largo(b,c),Q=corto?[a,b,c,d]:[b,c,d,a]
 yield* cuerpo(k,p,y,H,{c:'#d8cfbd',m:'solid',filas:3,cubre:false,fino:e=>{ventanas(k,e,y,{filas:3,dy:3.2,h0:1,paso:3.6,w:2.8,h:1.6,parales:2});for(let j=1;j<=3;j++)k.paño(e,0,e.largo,y+j*3.2-.2,.26,'#3d6fb5','solid',.07)}})
 k.piso(horario(p),'#8f9694',()=>y+H-.06);yield* bovedas(k,Q,y+H,2,1.5,'#3b7fc0','#d8cfbd',{alero:.8})
}
function* ibep(k){
 const p=predios[2203244060],y=alPiso(k,p),[a,b,c,d]=p,G=(u,v)=>entre(entre(a,b,u),entre(d,c,u),v),t=[G(.36,.36),G(.64,.36),G(.64,.64),G(.36,.64)]
 yield* cuerpo(k,p,y,6.6,{c:blanco,m:'solid',filas:2,cubre:false,fino:e=>{ventanas(k,e,y,{filas:2,dy:3.3,h0:1,paso:3.4,w:1.6,h:1.7,marco:'#6b4a34'});k.paño(e,0,e.largo,y,.8,'#8a4a38','solid',.05)}})
 yield* tejado(k,horario(p),horario(t),y+6.6,3,'#b4553a');k.prisma(horario(t),y+6.4,1.2,'#e2e0d8','#e9eae6')
 for(const [id,h] of [[2999740007,4],[2203244059,3.8]]){const q=predios[id],Y=alPiso(k,q);yield* cuerpo(k,q,Y,h,{c:'#d9cfb8',m:'solid',filas:1,techo:'#a4a7a3',ante:.15,fino:e=>ventanas(k,e,Y,{h0:1.2,paso:3.6,w:2.6,h:1.5,parales:2})})}
}
// ---------- Cementerio ----------
const FLORES=['#c23b52','#e6c83f','#e9e6dc','#d96fa0','#8f5fb0']
function* galeria(k,id){
 // Bóvedas de cinco en alto contra la tapia; la cara de afuera es la tapia blanca con zócalo y remate rojos.
 const p=horario(predios[id]),y=alPiso(k,p),H=3.5,o=[-9064,3732],L=lados(p),D=e=>{const m=desde(e,e.largo/2,1);return largo(m,o)-largo(desde(e,e.largo/2,0),o)},pie=pieDe(k,p)-y
 for(const e of L){const dentroE=e.largo>5&&D(e)<0
  k.paño(e,0,e.largo,y+pie,H-pie,'#e9e6dc');if(k.n)k.paño(e,0,e.largo,y+H-.3,.32,'#b5432f','solid',.08)
  if(!dentroE){if(k.n)k.paño(e,0,e.largo,y+pie,.75-pie,'#b5432f','solid',.03);continue}
  if(!k.n)continue
  const m=max(1,floor(e.largo/.86)),g=e.largo/m
  if(k.n===1){for(let j=0;j<4;j++)k.paño(e,.1,e.largo-.1,y+.42+j*.72,.5,'#a7a59c','solid',.05);continue}
  for(let i=0;i<m;i++)for(let j=0;j<4;j++){const u=i*g+.08,v=(i+1)*g-.08,h=y+.3+j*.72,s=(i*7+j*5+id%11)%9;k.paño(e,u,v,h,.62,s<2?'#5a5f60':s<5?'#d8d5cb':'#b9b7ae','solid',.03);if(s>3)k.paño(e,(u+v)/2-.12,(u+v)/2+.12,h+.06,.2,FLORES[(i+j*2)%5],'solid',.1)}
  yield
 }
 k.piso(p,'#b5432f',()=>y+H);yield
}
function* cementerio(k){
 const c=predios[2203899650],y=alPiso(k,c);yield* cuerpo(k,c,y,5.6,{c:'#ece8de',m:'solid',filas:1,ciego:true,cubre:false,fino:e=>ventanas(k,e,y,{h0:1.6,paso:3.4,w:1,h:2.6,color:'#5b6f86',marco:'#b5432f'})})
 const q=horario(c),o=centro(c);for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],f=p=>entre(o,p,1.06);losa(k,[[...f(a),y+5.5],[...f(b),y+5.5],[...entre(o,b,.06),y+9],[...entre(o,a,.06),y+9]],'#b23a30')}
 k.rod(o,o,y+8.8,y+11,.06,'#4a4540');k.rod([o[0]-.5,o[1]],[o[0]+.5,o[1]],y+10.3,y+10.3,.06,'#4a4540');yield
 const g=predios[2203559711],Y=alPiso(k,g);yield* cuerpo(k,g,Y,3.9,{c:'#e4e1d7',m:'solid',filas:1,ciego:true,techo:'#c9c7bf',remate:'#b5432f',fino:e=>{const m=max(1,floor(e.largo/.9)),w=e.largo/m;for(let i=0;i<m;i++)for(let j=0;j<4;j++)if((i*5+j*3)%7)k.paño(e,i*w+.08,(i+1)*w-.08,Y+.35+j*.78,.66,(i+j)%3?'#b9b7ae':'#8f8d85','solid',.04)}})
 // Tapia en los trechos sin galería y portada blanca por la Calle 23D.
 for(const [a,b] of [[[-9096.6,3709.3],[-9102.1,3721.7]],[[-9112.2,3751.9],[-9117,3755.9]],[[-9051.3,3694],[-9047.6,3698.2]],[[-9029.4,3744.5],[-9030.7,3747.8]],[[-9084,3680.7],[-9079.1,3682.7]],[[-9019.2,3709.8],[-9013.7,3709.3]],[[-9044.6,3785],[-9045.8,3781.5]]])muroRecto(k,a,b,3.5,'#e9e6dc','solid',{zocalo:['#b5432f',.7],cap:'#b5432f'})
 const e=borde([-9082.9,3769.4],[-9077.5,3771.6]),h=k.altura(-9080,3770.4)+.1;for(const u of [.2,e.largo-.2])caja(k,[desde(e,u-.4,.6),desde(e,u+.4,.6),desde(e,u+.4,-.6),desde(e,u-.4,-.6)],h,4.4,'#ece8de','#b5432f');caja(k,[desde(e,-.4,.5),desde(e,e.largo+.4,.5),desde(e,e.largo+.4,-.5),desde(e,-.4,-.5)],h+3.5,1,'#ece8de','#b5432f');k.rod(desde(e,e.largo/2),desde(e,e.largo/2),h+4.4,h+6,.06,'#4a4540');k.rod(desde(e,e.largo/2-.4),desde(e,e.largo/2+.4),h+5.5,h+5.5,.06,'#4a4540')
 if(!k.n)return
 // Tumbas del prado oriental, en hileras paralelas a la tapia.
 const u=[.387,.922],v=[.922,-.387];for(let i=0;i<9;i++)for(let j=0;j<5;j++){const x=-9047+u[0]*i*6.6+v[0]*j*5.6,z=3703+u[1]*i*6.6+v[1]*j*5.6;if((i*7+j*3)%5===0||!cementerioDentro(x+3,z+3)||!cementerioDentro(x-3,z-3)||[2203899652,2203899653,2203899654,2203899655].some(q=>dentro(predios[q],x+1.6,z)||dentro(predios[q],x,z+1.6))||(x+9048.8)*.918-(z-3697.4)*.396<3)continue
  const a=k.altura(x,z)+.12,q=[[x-v[0]-u[0]*.42,z-v[1]-u[1]*.42],[x+v[0]-u[0]*.42,z+v[1]-u[1]*.42],[x+v[0]+u[0]*.42,z+v[1]+u[1]*.42],[x-v[0]+u[0]*.42,z-v[1]+u[1]*.42]];caja(k,q,a,.28,'#c9c7bf','#dcdad2');if(k.n===2){const c=[x+v[0]*.9,z+v[1]*.9];k.rod(c,c,a+.2,a+1.1,.05,'#e4e2da');k.rod([c[0]-u[0]*.26,c[1]-u[1]*.26],[c[0]+u[0]*.26,c[1]+u[1]*.26],a+.85,a+.85,.05,'#e4e2da');k.b.box('solid',FLORES[(i+j)%5],x-v[0]*.6,a+.36-k.altura(x,z),z-v[1]*.6,.3,.16,.3,0)}}
 yield
}
// ---------- Rieles ----------
function* carril(k,tramos,vias){
 const cruza=(x,z)=>vias.some(v=>{for(let i=1;i<v[3].length;i++)if(aSeg(x,z,[v[3][i-1],v[3][i]])<v[0]/100+.7)return true;return false})
 let c=0;for(const [a,b] of tramos){const e=borde(a,b),A=k.altura(...a),B=k.altura(...b),Q=(u,o,h)=>{const p=desde(e,u,o);return [p[0],h+k.s.cota(p),p[1]]}
  for(const [u,v] of partir([[0,0],[e.largo,0]],8).map(q=>[q[0][0],q[1][0]])){const f=(m,c,o0,o1,h)=>k.b.face(m,[Q(u,o0,h),Q(u,o1,h),Q(v,o1,h),Q(v,o0,h)].reverse(),c,[0,0,o1-o0,0,o1-o0,(v-u)/2,0,(v-u)/2])
   const paso=cruza(...desde(e,(u+v)/2))||cruza(...desde(e,u))||cruza(...desde(e,v)) // en el cruce a nivel sólo asoman los rieles
   if(!paso)f('road',0x8a7d6e,-1.5,1.5,k.n===2?.17:.24);for(const s of [-.72,.72])f('steel',0x6d6a66,s-.04,s+.04,k.n===2?.27:.3)
   if(k.n===2&&!paso)for(let t=u+.3;t<v-.1;t+=.68)k.b.face('solid',[Q(t,-1.2,.215),Q(t,1.2,.215),Q(t+.2,1.2,.215),Q(t+.2,-1.2,.215)].reverse(),0x9b968b)}
  if(++c%3===0)yield}
}
const canchaFutbol=(k,s)=>{const [a,b,c,d]=canchaVillemar,q=[a,d,c,b];rayas(s,q,{margen:3,area:.17,ancho:.6,r:.17,w:.13});const G=(u,v)=>entre(entre(a,d,u),entre(b,c,u),v),g=atan2(b[1]-a[1],b[0]-a[0]);arco(k,G(.036,.5),g,7.3,2.44);arco(k,G(.964,.5),g,7.3,2.44)}
const dibujos={2203915899:plazaMercado,2203924054:hospital,2204259929:santaTeresa,2204923604:k=>villemar(k,2204923604),2204591628:k=>villemar(k,2204591628),2204907166:sanJose,2203903664:giralda,2202932765:galeriaExito,2202314275:federici,2204579380:k=>costaRica(k,2204579380),2204583424:k=>costaRica(k,2204583424),2203244060:ibep,2203899650:cementerio}
for(const id of [2203559709,2203559710,2203559713,2203899651,2203899652,2203899653,2203899654,2203899655])dibujos[id]=k=>galeria(k,id)
export function murosInstitucionales(id,rect){
 for(const [a,b] of rejas){const m=entre(a,b,.5),e=borde(a,b),o=centro(predios[2204907166]),w=largo(desde(e,e.largo/2,1.5),o)<largo(m,o)?1:-1;if(celdaDe(m)===id)rect(...desde(e,e.largo/2,w*.85),e.largo,2.1,atan2(b[1]-a[1],b[0]-a[0]))} // con el seto
 if(id===celdaDe([-9096,3712]))for(const [a,b] of [[[-9096.6,3709.3],[-9102.1,3721.7]],[[-9112.2,3751.9],[-9117,3755.9]]])rect(...entre(a,b,.5),largo(a,b),.35,atan2(b[1]-a[1],b[0]-a[0]))
 if(id===celdaDe([-9050,3696]))for(const [a,b] of [[[-9051.3,3694],[-9047.6,3698.2]],[[-9029.4,3744.5],[-9030.7,3747.8]],[[-9084,3680.7],[-9079.1,3682.7]],[[-9019.2,3709.8],[-9013.7,3709.3]],[[-9044.6,3785],[-9045.8,3781.5]]])rect(...entre(a,b,.5),largo(a,b),.35,atan2(b[1]-a[1],b[0]-a[0]))
 for(const [x,z,g] of [...enToldos.get(id)??[],...enMercado.get(id)??[]])rect(x,z,1.9,.8,g)
}
function banca(k,s,[x,z,f]){const u=cos(f),v=sin(f);for(const e of [-.6,.6])s.box([x+u*e,z+v*e],k.altura(x,z)+.2,.09,.42,.42,'#8d8a83',f);s.box([x,z],k.altura(x,z)+.6,1.7,.07,.46,'#7a5a3e',f)}
function* juego(k,s,[x,z,g]){
 // Caucho de colores, torre con rodadero y columpio.
 const y=k.altura(x,z)+.2;for(const [r,c,h] of [[6.4,'#3f7fb5',.2],[4.2,'#d8a43c',.215],[2,'#c4523f',.23]])s.ground(polo([x,z],r,k.n===2?18:10),h,c,'solid',true)
 if(k.n<2)return;yield
 const Q=(a,b)=>[x+cos(g)*a-sin(g)*b,z+sin(g)*a+cos(g)*b];for(const [a,b] of [[-.7,-.7],[.7,-.7],[.7,.7],[-.7,.7]])k.rod(Q(a,b),Q(a,b),y,y+2.9,.05,'#2f6fae')
 caja(k,[Q(-.75,-.75),Q(.75,-.75),Q(.75,.75),Q(-.75,.75)],y+1.4,.1,'#d8a43c');losa(k,[[...Q(-.95,-.95),y+2.9],[...Q(.95,-.95),y+2.9],[...Q(0,0),y+3.7]],'#c4523f');losa(k,[[...Q(.95,-.95),y+2.9],[...Q(.95,.95),y+2.9],[...Q(0,0),y+3.7]],'#c4523f');losa(k,[[...Q(.95,.95),y+2.9],[...Q(-.95,.95),y+2.9],[...Q(0,0),y+3.7]],'#c4523f');losa(k,[[...Q(-.95,.95),y+2.9],[...Q(-.95,-.95),y+2.9],[...Q(0,0),y+3.7]],'#c4523f')
 losa(k,[[...Q(.75,-.32),y+1.5],[...Q(.75,.32),y+1.5],[...Q(3.1,.32),y+.15],[...Q(3.1,-.32),y+.15]],'#e3c23f')
 for(const a of [-4.4,-2])for(const b of [-.7,.7])k.rod(Q(a,b),Q(a,0),y,y+2.3,.04,'#3f8f55');k.rod(Q(-4.4,0),Q(-2,0),y+2.3,y+2.3,.04,'#3f8f55');for(const a of [-3.8,-2.7]){for(const e of [-.2,.2])k.rod(Q(a+e,0),Q(a+e,0),y+.5,y+2.3,.012,'#6b6f70');caja(k,[Q(a-.24,-.1),Q(a+.24,-.1),Q(a+.24,.1),Q(a-.24,.1)],y+.45,.05,'#2b2d30')}
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 const id=t.id;if(!propias.has(id))return
 const s=tools(b,altura,T,n),k={...herramientas(b,altura,T),T,n,s}
 for(const [q,celda] of S.deId)if(celda===id&&dibujos[q]){yield* dibujos[q](k);yield}
 for(const [p,h,c,m] of suelos)if(celdaDe(centro(p))===id)yield* piso(k,s,p,h+(n===2?0:.06),c,m)
 for(const [i,[[a,c],w,color]] of (senderos.get(id)??[]).entries()){s.strip(a,c,w,.2+(n===2?0:.06)+i%2*.003,color,'paving',true);if(i%8===7)yield}
 yield* carril(k,enRieles.get(id)??[],(_d?.[0]??[]).filter(v=>!v[6]))
 for(const q of juegos.get(id)??[])yield* juego(k,s,q)
 if(!n)return
 if(id===celdaDe(centro(canchaVillemar))){canchaFutbol(k,s);yield}
 if(id===celdaDe([-8677,4886])){rayas(s,[[-8690.4,4867.6],[-8694,4895.4],[-8670.6,4903.6],[-8661.4,4878.4]],{margen:1.4,color:'#dfe84a'});yield}
 for(const [l,fruta] of [[enToldos,0],[enMercado,1]])for(const [x,z,g,c,i] of l.get(id)??[]){puesto(k,x,z,g,c,fruta,i);if(i%5===4)yield}
 if(n<2)return
 for(const q of bancas.get(id)??[])banca(k,s,q)
 for(const [x,z] of enBolardos.get(id)??[]){k.rod([x,z],[x,z],altura(x,z)+.15,altura(x,z)+.98,.07,'#4a4f52');k.rod([x,z],[x,z],altura(x,z)+.78,altura(x,z)+.88,.075,'#e2c23f')}
}
