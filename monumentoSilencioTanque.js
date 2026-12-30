// Tanque El Silencio del Acueducto, detrás del monumento: explanada, tambor, seis casetas de puerta alta, dos pabellones
// con arcos, jaulas verdes y los costados de medios cilindros. Planta de la ortofoto; la fachada, de fotos desde el prado.
import {altura} from './relieve.js'
import {LARGO,FONDO,TECHO,enTanque,tambor,kioscos,pabellones,cilindros,bastiones,explanada,jardineras,dentro} from './monumentoSilencioDatos.js'
const {abs,min,max,cos,sin,PI,hypot,floor,ceil,atan2}=Math
const CLARO=0xd9d2c4,MURO=0xc2b9aa,PISO=0x9d968c,FAJA=0xbdb5a7,VERDE=0x2f8a5c,SOMBRA=0x4d4841,ORO=0xd8a63c
const GIRO=atan2(...[1,0].map((_,i)=>enTanque(1,0)[1-i]-enTanque(0,0)[1-i]))
// Lo que sobresale del predio, para carros y peatones.
export function murosTanque(rect){
 const pone=(s,d,a,b)=>rect(...enTanque(s,d),a,b,GIRO)
 for(const s of kioscos)pone(s,-1.4,4.1,3.6)
 for(const s of pabellones)pone(s,-2.2,6.2,5.4)
 for(const s of cilindros)pone(s,-1.6,3,3)
 const [s,d,r]=tambor;for(const [f,w] of [[.35,.93],[.7,.7],[.95,.3]])pone(s,d-r*f/2,2*r*w,r*f)
 for(const b of bastiones){pone(1.2,b,3.8,7.4);pone(LARGO-1.2,b,3.8,7.4)}
}
export function* dibujarTanque(b,n){
 // Punto (s, d, y) del tanque; las celdas suman altura(x,z) al asentarse, así que y es absoluta.
 const k=(p,c,N,m='cement')=>{
  const v=p.map(([s,d,y])=>[...enTanque(s,d),y]),[o,a]=[enTanque(0,0),enTanque(1,0)],e=enTanque(0,1),U=[a[0]-o[0],a[1]-o[1]],V=[e[0]-o[0],e[1]-o[1]],W=[U[0]*N[0]+V[0]*N[1],N[2],U[1]*N[0]+V[1]*N[1]]
  const [f,g]=[1,2].map(i=>[v[i][0]-v[0][0],v[i][2]-v[0][2],v[i][1]-v[0][1]]),giro=(f[1]*g[2]-f[2]*g[1])*W[0]+(f[2]*g[0]-f[0]*g[2])*W[1]+(f[0]*g[1]-f[1]*g[0])*W[2]
  const q=v.map(([x,z,y],i)=>[[x,y-altura(x,z),z],abs(N[2])>.6?[p[i][0]*.4,p[i][1]*.4]:abs(N[0])>abs(N[1])?[p[i][1]*.4,y*.4]:[p[i][0]*.4,y*.4]]);if(giro<0)q.reverse()
  b.face(m,q.map(a=>a[0]),c,q.flatMap(a=>a[1]),q.map(()=>W))
 }
 const pie=(...q)=>min(...q.map(([s,d])=>altura(...enTanque(s,d))))-.5
 const pared=(a,z,y0,y1,c,N,m)=>k([[...a,y0],[...z,y0],[...z,y1],[...a,y1]],c,N,m)
 const caja=(s0,s1,d0,d1,y0,y1,c,m,tapa=c)=>{pared([s0,d0],[s1,d0],y0,y1,c,[0,-1,0],m);pared([s0,d1],[s1,d1],y0,y1,c,[0,1,0],m);pared([s0,d0],[s0,d1],y0,y1,c,[-1,0,0],m);pared([s1,d0],[s1,d1],y0,y1,c,[1,0,0],m);k([[s0,d0,y1],[s1,d0,y1],[s1,d1,y1],[s0,d1,y1]],tapa,[0,0,1],m)}
 // Muro curvo de centro (s, d), radio r, entre los ángulos A y B; tapa con abanico si se pide.
 const curvo=(s,d,r,A,B,y0,y1,c,t,tapa,m)=>{const P=i=>{const a=A+(B-A)*i/t;return [s+r*cos(a),d+r*sin(a)]};for(let i=0;i<t;i++){const a=A+(B-A)*(i+.5)/t;pared(P(i),P(i+1),y0,y1,c,[cos(a),sin(a),0],m);if(tapa)k([[s,d,y1],[...P(i),y1],[...P(i+1),y1]],tapa,[0,0,1],m)}}
 const g=n>1?10:n?6:4,[ts,td,tr]=tambor,suelo=pie([5,-3],[41,-14],[77,-3])
 // Cubierta de paños oscuros con fajas claras, frente y fondo.
 const xs=n?[0,13.7,27.4,41.1,54.8,68.5,LARGO]:[0,LARGO],zs=n?[0,12.5,25,37.4,49.9,FONDO]:[0,FONDO]
 for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++)k([[xs[i-1],zs[j-1],TECHO],[xs[i],zs[j-1],TECHO],[xs[i],zs[j],TECHO],[xs[i-1],zs[j],TECHO]],[0x77726d,0x7e7974,0x716c68][(i*2+j)%3],[0,0,1])
 if(n)for(const [s,w] of [[13.7,2.6],[41.1,3.2],[68.5,2.6]])k([[s-w/2,s===41.1?10:0,TECHO+.03],[s+w/2,s===41.1?10:0,TECHO+.03],[s+w/2,FONDO,TECHO+.03],[s-w/2,FONDO,TECHO+.03]],FAJA,[0,0,1])
 pared([0,0],[LARGO,0],suelo,TECHO+.4,MURO,[0,-1,0]);pared([0,FONDO],[LARGO,FONDO],pie([0,FONDO],[LARGO,FONDO]),TECHO+.4,MURO,[0,1,0])
 for(const s of [0,LARGO])pared([s,0],[s,FONDO],suelo,TECHO+.4,MURO,[s?1:-1,0,0])
 yield
 curvo(ts,td,tr,PI,2*PI,suelo,TECHO+.7,CLARO,g*2,0);curvo(ts,td,tr,0,2*PI,TECHO,TECHO+.05,FAJA,g*3,0x8e8982)
 if(n){curvo(ts,td,tr-.5,PI,2*PI,suelo,TECHO+.7,MURO,g*2,0);curvo(ts,td,2.2,0,2*PI,TECHO,TECHO+.12,FAJA,g,FAJA)}
 for(const e of [0,LARGO])for(const d of bastiones){const s=e?e-3.2:3.2;curvo(s,d,3.9,e?-PI/2:PI/2,e?PI/2:3*PI/2,pie([e?e+1:-1,d]),TECHO+.4,CLARO,g,0);if(n)k([[s-(e?-.1:.1),d-3.9,TECHO+.02],[s+(e?3.2:-3.2),d-2.4,TECHO+.02],[s+(e?3.2:-3.2),d+2.4,TECHO+.02],[s-(e?-.1:.1),d+3.9,TECHO+.02]],0x9b958c,[0,0,1])}
 yield
 for(const s of kioscos){
  caja(s-2,s+2,-3.2,.3,suelo,TECHO+.6,CLARO)
  if(!n)continue
  // Puerta alta y su óculo, en el frente; en los lados, el mismo nicho.
  k([[s-.85,-3.215,suelo],[s+.85,-3.215,suelo],[s+.85,-3.215,TECHO-1.5],[s-.85,-3.215,TECHO-1.5]],0x8d857a,[0,-1,0]);if(n<2)continue
  for(const e of [-1,1])k([[s+e*.85,-3.225,suelo],[s+e*.25,-3.225,suelo],[s+e*.25,-3.225,TECHO-1.5],[s+e*.85,-3.225,TECHO-1.5]],e<0?0x6d665d:0x7b7369,[0,-1,0])
  k(Array.from({length:8},(_,i)=>[s+.24*cos(i*PI/4),-3.22,TECHO-.6+.24*sin(i*PI/4)]).slice(0,4),SOMBRA,[0,-1,0],'solid');k([4,5,6,7].map(i=>[s+.24*cos(i*PI/4),-3.22,TECHO-.6+.24*sin(i*PI/4)]),SOMBRA,[0,-1,0],'solid');k([0,3,4,7].map(i=>[s+.24*cos(i*PI/4),-3.22,TECHO-.6+.24*sin(i*PI/4)]),SOMBRA,[0,-1,0],'solid')
 }
 for(const s of pabellones){
  caja(s-3,s+3,-4.9,.3,suelo,TECHO+3,CLARO);if(!n)continue
  for(const y of [TECHO-.7,TECHO-3.6])caja(s-3.05,s+3.05,-4.95,.3,y,y+.28,VERDE,'solid')
  for(let i=0;i<4;i++)for(const y of n>1?[TECHO-2,TECHO-3.1,TECHO-5]:[TECHO-3.1]){const a=s-1.9+i*1.05,h=n>1?.8:1.9;k([[a,-4.96,y],[a+.7,-4.96,y],[a+.7,-4.96,y+h],[a,-4.96,y+h]],0x3f4a4d,[0,-1,0],'solid')}
  // Arcos del piso alto.
  const arco=(P,N)=>{const q=[[-1.1,.3],[1.1,.3],[1.1,1.3]];for(let i=1;i<6;i++)q.push([1.1*cos(i*PI/6),1.3+1.1*sin(i*PI/6)]);q.push([-1.1,1.3]);for(let i=1;i<q.length-1;i++)k([q[0],q[i],q[i+1]].map(([a,y])=>[...P(a),TECHO+y]),0x6b7472,N,'solid')}
  arco(a=>[s+a,-4.96],[0,-1,0]);for(const e of [-1,1])arco(a=>[s+e*3.01,-2.3+a],[e,0,0])
 }
 // Jaulas verdes de las escaleras de caracol y baranda de la cubierta.
 for(const s of cilindros)curvo(s,-1.6,1.45,0,2*PI,suelo,TECHO+2.2,VERDE,n>1?12:6,0x6f7c80,'solid')
 if(n){for(const y of n>1?[.75,1.15]:[1.1])for(const [a,z] of [[[8,.5],[30.5,.5]],[[51.7,.5],[74,.5]]])k([[...a,TECHO+y],[...z,TECHO+y],[...z,TECHO+y+.07],[...a,TECHO+y+.07]],ORO,[0,-1,0],'solid')}
 yield
 // Explanada de adoquín: triángulos de 4 m recortados contra su contorno, con la faja circular del tambor.
 const Y=.19,lado=n>1?3:6,X=explanada.map(p=>p[0]),Z=explanada.map(p=>p[1]);let c=0
 for(let i=floor(min(...X)/lado);i<=max(...X)/lado;i++)for(let j=floor(min(...Z)/lado);j<=max(...Z)/lado;j++){
  const q=recorta(explanada,i*lado,j*lado,lado);if(q.length<3)continue
  for(let t=1;t<q.length-1;t++){const r=[q[0],q[t+1],q[t]],w=(r[1][1]-r[0][1])*(r[2][0]-r[0][0])-(r[1][0]-r[0][0])*(r[2][1]-r[0][1]);if(abs(w)<.01)continue;if(w<0)r.reverse();b.face('cement',r.map(p=>[p[0],Y,p[1]]),PISO,r.flatMap(p=>[p[0]*.35,p[1]*.35]),r.map(()=>[0,1,0]))}
  if(++c%60===0)yield
 }
 // Faja clara alrededor del tambor, sólo sobre la explanada.
 if(n){const m=n>1?36:18,P=(r,i)=>{const a=PI+PI*i/m,[x,z]=enTanque(ts+r*cos(a),td+r*sin(a));return [x,Y+.012,z]};for(let i=0;i<m;i++){const c=[P(18,i),P(18,i+1),P(16.6,i+1),P(16.6,i)];if(c.every(p=>dentro(explanada,p[0],p[2])))b.face('cement',c,FAJA,c.flatMap(p=>[p[0]*.35,p[2]*.35]),c.map(()=>[0,1,0]))}}
 if(n)for(const [x,z] of jardineras){const t=n>1?12:7,P=(r,i,y)=>[x+r*cos(i*2*PI/t),y,z+r*sin(i*2*PI/t)];for(let i=0;i<t;i++){const N=[cos((i+.5)*2*PI/t),0,sin((i+.5)*2*PI/t)];b.face('cement',[P(2,i,.1),P(2,i,.75),P(2,i+1,.75),P(2,i+1,.1)],CLARO,[0,0,0,.3,.4,.3,.4,0],[N,N,N,N]);b.face('cement',[P(2,i,.75),P(1.7,i,.75),P(1.7,i+1,.75),P(2,i+1,.75)],CLARO,[0,0,0,.1,.4,.1,.4,0],Array(4).fill([0,1,0]));b.face('grass',[P(1.7,i,.7),[x,.95,z],P(1.7,i+1,.7)],0x7c8f58,[0,0,.2,.2,.3,0],Array(3).fill([0,1,0]))}}
}
// Recorte de un contorno cualquiera contra una casilla (Sutherland-Hodgman). Los contornos de aquí son casi convexos.
function recorta(p,x,z,l){
 for(const [e,v,s] of [[0,x,1],[0,x+l,-1],[1,z,1],[1,z+l,-1]]){const r=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],A=(a[e]-v)*s,B=(b[e]-v)*s;if(A>=0)r.push(a);if(A*B<0){const t=A/(A-B);r.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}});p=r;if(!p.length)return p}
 return p
}
export const enExplanada=(x,z)=>dentro(explanada,x,z)
const [O,PS,PD]=[enTanque(0,0),enTanque(1,0),enTanque(0,1)].map((p,i,q)=>i?[p[0]-q[0][0],p[1]-q[0][1]]:p)
/** Tanque con sus salientes y un metro largo de aire: ahí no nace ningún árbol. */
export const junto=(x,z)=>{const u=x-O[0],v=z-O[1],s=u*PS[0]+v*PS[1],d=u*PD[0]+v*PD[1];return s>-3&&s<LARGO+3&&d>-7&&d<FONDO+2}
