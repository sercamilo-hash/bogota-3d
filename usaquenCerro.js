// Subida a los cerros desde Usaquén: la vía del Club La Aguadora, que arranca donde termina la Calle 119, el carreteable que
// da la vuelta por el bosque y la trocha hasta un claro con vista a la ciudad. También planta el monte que muestra la aérea,
// donde había una loma de pasto pelado. Se camina sobre el terreno. Trazados en usaquenCerroDatos.js (source/usaquen/cerro.mjs).
import {marco,piezas,celdaDe} from './hitosOccidentePiezas.js'
import {altura} from './relieve.js'
import {materiales,rotulo,prepararCelda as motor} from './usaquenCasas.js'
import {caminos,fin} from './usaquenCerroDatos.js'
const {hypot,min,max,floor,round,ceil,cos,sin,atan2,PI,abs}=Math
const LUZ='calMonserrate',LAD='ladrilloFoto',MAD='maderaUsaquen',TEJA='tejaUsaquen',TOPE=262
// Laderas que eran pasto liso. Las de más al sur ya tienen árboles.
export const celdasMonte='8_-12 8_-11 9_-11 10_-11 11_-11 8_-10 9_-10 10_-10 11_-10'.split(' ')
const azar=(a,b,c=0)=>{const v=sin(a*12.9898+b*78.233+c*37.719)*43758.5453;return v-floor(v)}
// ---------- Trazados ----------
// Cada camino, en pasos de tres metros, con la perpendicular promediada para que la curva no se quiebre.
function pasos(p){
 const q=[p[0]];for(let i=1;i<p.length;i++){const [a,b]=p[i-1],L=hypot(p[i][0]-a,p[i][1]-b),n=max(1,round(L/3));for(let k=1;k<=n;k++)q.push([a+(p[i][0]-a)*k/n,b+(p[i][1]-b)*k/n])}
 for(let v=0;v<2;v++)for(let i=1;i<q.length-1;i++)q[i]=[(q[i-1][0]+2*q[i][0]+q[i+1][0])/4,(q[i-1][1]+2*q[i][1]+q[i+1][1])/4]
 return q.map((c,i)=>{const a=q[max(0,i-1)],b=q[min(q.length-1,i+1)],L=hypot(b[0]-a[0],b[1]-a[1])||1;return [...c,-(b[1]-a[1])/L,(b[0]-a[0])/L]})
}
export const sendas=caminos.map(([w,piso,p])=>({w,piso,p:pasos(p)}))
const tramos=new Map()
for(const [s,{p}] of sendas.entries())for(let i=1;i<p.length;i++){const c=celdaDe([(p[i][0]+p[i-1][0])/2,(p[i][1]+p[i-1][1])/2]);(tramos.get(c)??tramos.set(c,[]).get(c)).push([s,i])}
export const celdasCerro=[...new Set([...celdasMonte,...tramos.keys()])]
const cubos=new Map();for(const {w,p} of sendas)for(const [x,z] of p){const k=floor(x/16)+'_'+floor(z/16);(cubos.get(k)??cubos.set(k,[]).get(k)).push([x,z,w/2])}
/** Metros al borde del camino más cercano, hasta 14. */
export function alCamino(x,z){let m=14;const i=floor(x/16),j=floor(z/16);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const [X,Z,w] of cubos.get((i+a)+'_'+(j+b))??[])m=min(m,hypot(x-X,z-Z)-w);return m}
// Mirador en el claro de arriba de la vuelta, a 2.775 m: se despeja hacia el suroccidente para que se vea la ciudad.
export const mir=[2417,-2806]
const vista=[[mir[0]+7,mir[1]-9],[mir[0]-8,mir[1]-10],[mir[0]-95,mir[1]-22],[mir[0]-105,mir[1]+60],[mir[0]-60,mir[1]+110],[mir[0]-6,mir[1]+100],[mir[0]+9,mir[1]+10]]
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
const CLUB=[2373,-2586],claros=[[...CLUB,46],[2095,-2585,52],[2095,-2690,24],[2255,-2640,30],[2172,-2560,26],[2598,-2920,17]]
// Perfil, variante y alturas de cada especie (arborizacion.js): plantación de eucalipto, pino y ciprés arriba; monte andino en las cañadas.
const MASAS=[[[2,4,13,22],[2,4,12,20],[5,4,8,14]],[[14,7,12,20],[14,7,11,18],[13,7,11,18]],[[11,3,7,12],[12,3,8,13],[4,5,8,14]],[[10,3,8,13],[4,5,9,14],[2,4,13,21]]]
export function arboladoOnce(id,d){
 if(d.cerroUsaquen)return;d.cerroUsaquen=true
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,propia=celdasMonte.includes(id)
 // Los retazos de sendero que traía el mapa se cambian por el trazado entero.
 if(tramos.has(id))d[2]=d[2].filter(z=>!(z[0]===6&&(propia||z[1].every(q=>alCamino(...q)<5))))
 d[3]=d[3].filter(([x,z,h])=>alCamino(x,z)>1.1&&!(h>4&&dentro(vista,x,z)))
 if(!propia)return
 const casas=d[1].map(p=>p[3]),lejosDeCasa=(x,z)=>!casas.some(r=>dentro(r,x,z)||r.some(([a,b])=>hypot(a-x,b-z)<5))
 const libre=(x,z)=>claros.every(([a,b,r])=>hypot(x-a,z-b)>r)&&lejosDeCasa(x,z)
 // Suelo en sombra entre las copas.
 for(let a=0;a<8;a++)for(let c=0;c<8;c++){const x=X+a*32,z=Z+c*32;if(libre(x+16,z+16)&&!dentro(vista,x+16,z+16))d[2].push([2,[[x,z],[x+32,z],[x+32,z+32],[x,z+32]],'ladera'])}
 const puestos=d[3].map(a=>[a[0],a[1]]),cabe=(x,z,r)=>puestos.every(q=>hypot(q[0]-x,q[1]-z)>r)
 const pon=(x,z,k)=>{
  const c=alCamino(x,z);if(c<1.9||!libre(x,z))return
  const m=azar(k,i,j),ve=dentro(vista,x,z)
  if(ve){if(hypot(x-mir[0],z-mir[1])>9)d[3].push([x,z,1.6+m,8,12])}
  else if(m<.46)d[3].push([x,z,round(2*min(5+3.6*azar(k,j,2),max(1.8,c*2)))/2,8,m<.23?12:23])
  else{const e=MASAS[floor(4*(.5+.49*sin(x*.023+1.4*sin(z*.019))))][floor(azar(k,i,5)*3)];d[3].push([x,z,round(2*(e[2]+(e[3]-e[2])*azar(k,j,7)))/2,e[1],e[0]])}
  puestos.push([x,z])
 }
 // Primero el borde de los caminos, que es lo que se ve al caminar; después, el resto de la ladera.
 let k=0;for(const [s,t] of tramos.get(id)??[]){if(t%2)continue;const {w,p}=sendas[s],[x,z,u,v]=p[t];for(const l of [-1,1]){const q=w/2+2.6+3.4*azar(t,s,l),a=round((x+u*l*q)*10)/10,b=round((z+v*l*q)*10)/10;if(d[3].length<TOPE&&celdaDe([a,b])===id&&cabe(a,b,4.2))pon(a,b,k++)}}
 for(let v=0;v<1500&&d[3].length<TOPE;v++){const x=round((X+256*azar(v,i,j+3))*10)/10,z=round((Z+256*azar(v,j,i+9))*10)/10;if(cabe(x,z,v<900?10:7))pon(x,z,k+++400)}
}
// ---------- Dibujo ----------
const PISOS={asfalto:['road',0x9a958c],destapado:['old',0xb79f7c],tierra:['old',0x9a7c58]}
const PZ=marco(0,0,1,0)
function* camino(k,id){
 const {b,n}=k;let c=0
 for(const [s,i] of tramos.get(id)??[]){
  const {w,piso,p}=sendas[s];if(n<1&&i%2)continue
  const A=p[i-(n<1&&i>1?2:1)],B=p[i],[m,col]=PISOS[piso],M=n===2&&w>3?3:n?2:1,P=(q,t)=>k.S(q[0]+q[2]*t*w/2,q[1]+q[3]*t*w/2,.23+.03*(1-abs(t)))
  for(let j=0;j<M;j++){const t=-1+2*j/M,e=-1+2*(j+1)/M;b.face(m,[P(A,t),P(A,e),P(B,e),P(B,t)],col,[A[0]/4,A[1]/4,A[0]/4+t,A[1]/4,B[0]/4+t,B[1]/4,B[0]/4,B[1]/4])}
  // Cuneta, raya y peldaños de tronco en la trocha.
  if(n===2&&piso==='asfalto'&&i%4<2)b.face('paint',[P(A,-.02),P(A,.02),P(B,.02),P(B,-.02)].map(([x,y,z])=>[x,y+.02,z]),0xc9b45a)
  if(n===2&&piso==='tierra'&&i%2){const q=B;k.b.rod('solid',0x6a4a30,k.S(q[0]+q[2]*w*.5,q[1]+q[3]*w*.5,.26),k.S(q[0]-q[2]*w*.5,q[1]-q[3]*w*.5,.26),.09,.09,5)}
  if(++c%24===0)yield
 }
}
function tablero(k,x,z,a,texto,sub){
 const {b,n}=k,u=cos(a),v=-sin(a);for(const s of [-1.38,1.38])k.poste('solid',0x5b4130,[x+u*s,z+v*s,-.2],[x+u*s,z+v*s,2.5],.08,6)
 k.mueble(MAD,0x6a4a30,x,z,2.6,.08,1.35,1,-a);if(n<2)return
 const y0=altura(x,z),f={Q:(s,y,d)=>{const X=x+u*(1.3-s)+sin(a)*(d+.05),Z=z+v*(1.3-s)+cos(a)*(d+.05);return [X,y0+y-altura(X,Z),Z]}}
 // Mirando el tablero de frente, s crece hacia la derecha.
 const g={Q:(s,y,d)=>f.Q(2.6-s,y,d)};rotulo(g,b,texto,1.3,1.9,.3,2.3,.012,0xf3e6c8,1.5);rotulo(g,b,sub,1.3,1.5,.2,2.2,.012,0xe0c890,1.5)
 for(const s of [-1,1])b.face(TEJA,[k.S(x-u*1.5+sin(a)*.5*s,z-v*1.5+cos(a)*.5*s,2.42),k.S(x+u*1.5+sin(a)*.5*s,z+v*1.5+cos(a)*.5*s,2.42),k.S(x+u*1.5,z+v*1.5,2.68),k.S(x-u*1.5,z-v*1.5,2.68)],0xb08470)
}
export const entrada=[1800.6,-2915.4]
const entradaA=-2.2
function* mirador(k){
 const {b,n}=k,[x,z]=mir,N=14,r=5.4
 for(let i=0;i<N;i++){const P=(t,y=.25)=>k.S(x+r*cos(t),z+r*sin(t),y);b.face('old',[k.S(x,z,.27),P((i+1)*2*PI/N),P(i*2*PI/N)],0xa98a64,[0,0,1,0,1,1])}
 // Senda corta desde el carreteable y baranda de troncos hacia la ciudad.
 for(const [a,e] of [[0,.5],[.5,1]]){const P=(t,l)=>k.S(x+4.6+(2429.5-x-4.6)*t,z-.4+l,.26);b.face('old',[P(a,1),P(e,1),P(e,-1),P(a,-1)],0xa98a64,[0,0,1,0,1,.5,0,.5])}
 const Q=t=>[x+5.1*cos(t),z+5.1*sin(t)];for(let i=0;i<9;i++){const a=PI*.36+i*PI*.095,e=a+PI*.095,[p,q]=[Q(a),Q(e)];k.poste('solid',0x5b4130,[...p,-.2],[...p,1.1],.08,6);for(const h of [.55,1.02])k.poste('solid',0x7a5a3c,[...p,h],[...q,h],.05,5)}
 {const p=Q(PI*.36+9*PI*.095);k.poste('solid',0x5b4130,[...p,-.2],[...p,1.1],.08,6)}
 for(const [s,a] of bancos){k.mueble(MAD,0x7a5638,...s,1.8,.46,.42,.09,-a);for(const t of [-.65,.65])k.mueble('solid',0x5b4130,s[0]+cos(a)*t,s[1]-sin(a)*t,.16,.4,0,.42,-a)}
 tablero(k,...letrero,'Mirador de Usaquén','2.775 m · cerros orientales');yield
}
export const bancos=[[[mir[0]+1,mir[1]-2.4],-2.3],[[mir[0]+2.4,mir[1]+.6],-2.3]],letrero=[mir[0]+3.6,mir[1]-3.9,1.14]
const SEDE=1960656586
function* club(k,ring){
 // Sede en cruz del club: ladrillo, teja y lucernario al centro.
 const {b,n}=k,cot=ring.map(q=>altura(...q)),y=max(...cot)+.2,B=min(...cot)-y-.5,m=piezas(b,altura,k.T,n,PZ,y),H=4.4
 m.prisma(ring,B,H,LAD,0xb0684a,null,f=>{f.pa(LAD,0xb0684a,0,B,f.L,H-B);if(n&&f.L>5)for(let j=0,N=round(f.L/3.4);j<N;j++)f.vidriera((j+.5)*f.L/N-1.1,.4,2.2,2.6,.04,1.1,2.6,'#4a3426',0x3f4d50);return true});yield
 const o=[ring.reduce((s,q)=>s+q[0],0)/ring.length,ring.reduce((s,q)=>s+q[1],0)/ring.length]
 for(let i=0;i<ring.length;i++){const p=ring[i],q=ring[(i+1)%ring.length];b.face(TEJA,[m.P(...p,H),m.P(...q,H),m.P(...o,H+3)],0xb08470,[0,0,hypot(q[0]-p[0],q[1]-p[1])/1.85,0,0,8])}
 m.caja('glass',0x6f8a90,...o,5,5,H+2.2,1.5,.78);yield
}
function* caseta(k,ring){
 const cot=ring.map(q=>altura(...q)),y=max(...cot)+.1,B=min(...cot)-y-.4,m=piezas(k.b,altura,k.T,k.n,PZ,y)
 m.prisma(ring,B,2.6,'solid',0xdcd6c6,0xa9a498,f=>{f.pa('solid',0xdcd6c6,0,-.1,f.L,2.7);f.pa('concretoFoto',0xb3aa9a,0,B,f.L,-.1-B);if(k.n&&f.L>7)f.vidriera(f.L/2-.8,.9,1.6,1.1,.04,.8,1.1,'#4a3426',0x3f4d50);return true});yield
}
// La caseta del claro tapaba la vista desde el mirador.
const CASETA=638987459
// Dos casetas en la ladera que el dibujo general dejaba en el aire por una esquina: aquí llevan base hasta el suelo.
const BAJAS=[945930456,878416709]
export const sustituye=id=>id===SEDE||id===CASETA||BAJAS.includes(id)
export const huellasCentro=(id,ring)=>id===CASETA?[]:(id===SEDE||BAJAS.includes(id))&&ring?[ring]:null
export const prepararCelda=motor
export function murosInstitucionales(id,rect){
 if(celdaDe(mir)===id){for(let i=0;i<9;i++){const t=PI*.36+(i+.5)*PI*.095;rect(mir[0]+5.1*cos(t),mir[1]+5.1*sin(t),1.55,.16,t+PI/2,0,false)}for(const [s,a] of bancos)rect(...s,1.8,.46,-a,0,false);rect(letrero[0],letrero[1],2.5,.16,-letrero[2],0,false)}
 if(celdaDe(entrada)===id)rect(entrada[0],entrada[1],2.5,.16,-entradaA,0,false)
}
export function* dibujar(b,t,n,d,h,T,mats){
 materiales(T,mats);const k=piezas(b,h,T,n,PZ,0);k.T=T
 yield* camino(k,t.id)
 if(n&&celdaDe(mir)===t.id)yield* mirador(k)
 // Al final de la trocha, un tronco para sentarse.
 if(n&&celdaDe(fin)===t.id)k.b.rod('solid',0x6a4a30,k.S(fin[0]-1.6,fin[1]+1.9,.42),k.S(fin[0]+1.6,fin[1]+2.3,.42),.26,.26,8)
 if(n&&celdaDe(entrada)===t.id)tablero(k,...entrada,entradaA,'Sendero La Aguadora','Mirador a 1,3 km')
 if(t.id==='10_-10')for(const p of d[1]??[])if(BAJAS.includes(p[0]))yield* caseta(k,p[3])
 if(t.id==='9_-10')for(const p of d[1]??[])if(p[0]===SEDE)yield* club(k,p[3])
}
