// Vida de Guaymaral: ganado y caballos en sus corrales, y lo que se mueve y se parquea en el aeropuerto (carrotanques, tractores de
// remolque, avionetas y carros). Los animales están quietos, pastando o de pie, dentro de una cerca cerrada que nadie cruza: ni a
// pie ni en carro se llega hasta ellos. Los corrales quedan a más de 250 m de la pista.
import {azar,celdaDe} from './guaymaralCampoPiezas.js'
import {aeronave} from './guaymaral.js'
import {herramientas} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {lote,dibujarLote} from './almacenesMarcas.js'
const {cos,sin,PI,hypot,floor,max,min,ceil}=Math
export const sustituye=()=>false
// [x, z, giro, clase, cuántos]: 0 ganado lechero, 1 caballos. Potreros sin árboles ni vías, buscados sobre los datos de las celdas.
export const corrales=[
 [-8067,-12277,2.989,0,9],[-7554,-12360,-.139,0,8],[-8385,-12154,3.005,0,7],[-7429,-12028,-.114,0,8],[-6244,-12459,-1.491,0,8],[-6544,-12897,2.776,0,9],[-6481,-13215,3.004,0,7],[-7291,-14553,-3.016,0,9],[-7405,-14754,-3.05,0,8],
 [-6656,-14495,-3.052,0,8],[-6397,-14636,-3.028,0,7],[-7650,-14767,-3.029,0,8],[-7812,-14023,-.399,0,7],[-4397,-12588,2.822,0,9],[-4630,-12627,2.798,0,7],[-4693,-14030,2.713,0,6],[-4862,-14329,-.409,0,7],[-7208,-11017,-1.323,0,8],
 [-7419,-10778,2.449,0,8],[-8325,-11205,1.504,0,8],[-8732,-10706,-1.62,0,7],[-8054,-13481,.333,0,7],[-5355,-14197,1.256,0,7],
 [-6472,-11715,-2.7,1,6],[-4595,-13312,1.115,1,5],[-9169,-11559,-.193,1,5],[-6228,-11125,2.691,1,5],[-4248,-12826,.945,1,5]
]
const LARGO=58,ANCHO=40
const enCorral=([x,z,a],s,d)=>[x+cos(a)*s-sin(a)*d,z+sin(a)*s+cos(a)*d]
// Puestos en cuadrícula corrida: nunca dos animales uno encima de otro ni contra la cerca.
export const animales=corrales.flatMap((c,k)=>{
 const r=[],celdas=[];for(let i=0;i<6;i++)for(let j=0;j<4;j++)celdas.push([azar(c[0]+i*3.1,c[1]+j*7.7,k),i,j])
 for(const [,i,j] of celdas.sort((a,b)=>a[0]-b[0]).slice(0,c[4])){
  const s=-LARGO/2+6+(i+.5)*(LARGO-12)/6+(azar(c[0]+i,c[1]+j,1)-.5)*3,d=-ANCHO/2+5+(j+.5)*(ANCHO-10)/4+(azar(c[0]+i,c[1]+j,2)-.5)*3,[x,z]=enCorral(c,s,d),q=azar(x,z,3)
  r.push({x,z,a:c[2]+(azar(x,z,4)-.5)*2.2+(azar(x,z,5)<.35?PI:0),clase:c[3],pose:q<.62?1:0,corral:k}) // 1 pastando, 0 de pie
 }
 return r
})
const CABALLOS=[[0x6b4128,0x2a1a12],[0x8c5a34,0x8c5a34],[0x3d2a1f,0x1b1411],[0xb7b1a6,0x77736b],[0x7a4a2c,0xd8c9ae]]
function animal(b,q,n,altura){
 const {x,z,a,clase,pose}=q,u=cos(a),v=sin(a),h0=altura(x,z)+.1,caballo=clase===1,e=(caballo?1.1:1)*(.93+.14*azar(x,z,6))
 // s adelante, d a la derecha.
 const P=(s,y,d)=>{const X=x+(s*u-d*v)*e,Z=z+(s*v+d*u)*e;return [X,y*e+h0-altura(X,Z),Z]},N=(y,d)=>[-d*v,y,d*u]
 const [pelo,crin]=caballo?CABALLOS[floor(azar(x,z,7)*5)]:[0xeeebe4,0x23201e]
 // Manchas negras de la Holstein: nubes irregulares sobre el lomo y los costados, distintas en cada vaca.
 const fase=azar(x,z,8)*20,mancha=(s,g)=>sin(s*3.1+fase)*cos(g*1.6+fase*.7)+.55*sin(s*6.3-g*2.2+fase*1.9)>.12,tono=(s,g)=>caballo?pelo:mancha(s,g)&&cos(g)>-.75?crin:pelo
 const tubo=(S,m,c)=>{for(let i=1;i<S.length;i++)for(let j=0;j<m;j++){
  const f=([s,y,h,w],k)=>{const g=k*2*PI/m;return [P(s,y+h*cos(g),w*sin(g)),N(cos(g),sin(g))]},A=f(S[i-1],j),B=f(S[i],j),C=f(S[i],j+1),D=f(S[i-1],j+1)
  b.face('solid',[A[0],B[0],C[0],D[0]],c((S[i][0]+S[i-1][0])/2,(j+.5)*2*PI/m),undefined,[A[1],B[1],C[1],D[1]])
 }}
 // Anca, vientre, cruz y pecho.
 const m=n===2?10:5,H=caballo?1.18:1.02,cuerpo=caballo?[[-1.06,H+.02,.04,.04],[-1.02,H+.02,.2,.15],[-.88,H+.03,.32,.25],[-.62,H+.02,.36,.28],[-.3,H-.03,.35,.28],[.05,H-.05,.36,.28],[.38,H-.02,.37,.27],[.66,H+.04,.36,.23],[.86,H+.07,.27,.17],[.97,H+.08,.1,.08]]
  :[[-1.13,H+.04,.04,.04],[-1.09,H+.04,.22,.17],[-.95,H+.02,.34,.27],[-.68,H-.02,.38,.32],[-.35,H-.08,.42,.37],[0,H-.09,.42,.37],[.32,H-.05,.4,.33],[.6,H+.01,.37,.26],[.82,H+.04,.28,.18],[.95,H+.05,.1,.08]]
 tubo(n===2?cuerpo:cuerpo.filter((_,i)=>i%3===0||i===9),m,tono)
 // Cuello y cabeza: abajo si pasta.
 const come=pose===1,K=caballo?(come?[[.72,H+.1,.2,.13],[1.12,H-.34,.15,.09],[1.32,H-.8,.13,.09],[1.42,H-1.06,.07,.06]]:[[.7,H+.14,.24,.13],[1.04,H+.55,.17,.09],[1.18,H+.68,.15,.09],[1.52,H+.44,.07,.06]])
  :(come?[[.76,H+.04,.2,.15],[1.14,H-.36,.15,.11],[1.34,H-.7,.14,.12],[1.5,H-.93,.07,.08]]:[[.76,H+.1,.2,.15],[1.12,H+.24,.16,.11],[1.34,H+.26,.15,.12],[1.66,H+.1,.08,.08]])
 const [,,o]=K,hocico=(K[2][0]+K[3][0])/2-.02;tubo(K,n===2?8:4,s=>caballo?pelo:s>hocico-.05?0xcfa997:azar(x,z,9)<.6?crin:pelo)
 if(n<2)return
 const pata=(s,d)=>{const c=caballo?crin:pelo,paso=(azar(x+s,z+d,10)-.5)*.16;b.rod('solid',c,P(s,H-.22,d),P(s+paso*.5,.5,d),.095*e,.06*e,5);b.rod('solid',c,P(s+paso*.5,.5,d),P(s+paso,-.05,d),.055*e,.06*e,5)}
 for(const s of [.62,-.82])for(const d of [-.17,.17])pata(s,d)
 b.rod('solid',caballo?crin:pelo,P(-1.04,H+.18,0),P(-1.16,H-.55,.03),caballo?.07:.03,caballo?.1:.05,5)
 for(const d of [-1,1])b.rod('solid',caballo?pelo:crin,P(o[0]-.05,o[1]+.1,d*.09),P(o[0]-.1,o[1]+(caballo?.27:.12),d*(caballo?.1:.27)),.05,.02,4)
 if(caballo){const c=[P(K[0][0]-.1,K[0][1]+.2,0),P(K[1][0]-.05,K[1][1]+.18,0),P(K[2][0],K[2][1]+.16,0),P(K[1][0]-.2,K[1][1]-.02,.02)];b.face('solid',c,crin);b.face('solid',c.slice().reverse(),crin)}
 else b.rod('solid',0xd9b9a8,P(-.62,H-.3,0),P(-.62,H-.52,0),.17,.1,6)
}
const LADOS=c=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,d])=>enCorral(c,s*LARGO/2,d*ANCHO/2))
function* corral(b,c,k,n,altura){
 const q=LADOS(c)
 for(let i=0;i<4;i++){
  const [a,e]=[q[i],q[(i+1)%4]],l=hypot(e[0]-a[0],e[1]-a[1]),m=ceil(l/4),u=(e[0]-a[0])/l,v=(e[1]-a[1])/l,P=(s,y)=>[a[0]+u*s,y,a[1]+v*s]
  if(n===2)for(let j=0;j<m;j++)b.rod('solid',0x7b6248,P(l*j/m,-.2),P(l*j/m,1.45),.075,.065,5)
  for(const y of n===2?[.45,.8,1.15,1.4]:[1.3])for(let j=0;j<m;j+=3){const f=[P(l*j/m,y),P(l*min(m,j+3)/m,y),P(l*min(m,j+3)/m,y+.03),P(l*j/m,y+.03)];b.face('solid',f,0x9a9d99);b.face('solid',f.slice().reverse(),0x9a9d99)}
  yield
 }
 if(n<2)return
 // Portón de madera, cerrado, y el bebedero.
 const [g,h]=[enCorral(c,LARGO/2+.05,-2),enCorral(c,LARGO/2+.05,2)];for(const y of [.35,.7,1.05,1.35]){const f=[[g[0],y,g[1]],[h[0],y,h[1]],[h[0],y+.12,h[1]],[g[0],y+.12,g[1]]];b.face('solid',f,0x8a6a48);b.face('solid',f.slice().reverse(),0x8a6a48)}
 const [x,z]=enCorral(c,LARGO/2-2.4,-ANCHO/2+3);b.box('solid',0xb4b0a4,x,.3,z,2.4,.6,.8,c[2]);b.box('solid',0x3b5057,x,.585,z,2.15,.05,.55,c[2])
 yield
}

// ---------- Aeropuerto ----------
const RUMBO=-.2437 // el de la pista
// [x, z, giro, tipo, serie]: monomotores que faltaban en las plataformas.
export const avionetas=[[-8984,-12661,-1.85,0,3],[-8969,-12665,-1.85,1,5],[-8926,-12630,1.3,0,8],[-8736,-12692,1.34,1,11],[-8730,-12664,1.3,0,14],[-8238,-12871,-1.8,0,6],[-8252,-12866,-1.8,1,9]]
// [x, z, giro, clase]: 0 carrotanque de combustible, 1 tractor de remolque, 2 planta eléctrica de tierra.
export const equipos=[[-8953,-12659,RUMBO,0],[-8996,-12636,.4,1],[-8722,-12678,1.3,2],[-8612,-12733,RUMBO,0],[-8723,-12662,1.33,1],[-8262,-12856,-1.8,2]]
function equipo(b,[x,z,a,t],n){
 const u=cos(a),v=sin(a),c=(col,s,y,d,w,h,l,m='solid')=>b.box(m,col,x+s*u-d*v,y+.1,z+s*v+d*u,w,h,l,a),r=(s,d,R)=>{for(const q of [-1,1]){const X=x+s*u-q*d*v,Z=z+s*v+q*d*u;b.rod('solid',0x1d1e20,[X+v*.13,R+.1,Z-u*.13],[X-v*.13,R+.1,Z+u*.13],R,R,n===2?10:6)}}
 if(t===0){
  const P=(s,y)=>[x+s*u,y+.1,z+s*v];c(0x2f3336,0,.62,0,6.6,.22,2)
  b.rod('solid',0xe9e8e2,P(-3,1.6),P(1.2,1.6),.95,.95,n===2?14:8);c(0xc22a25,-.9,1.62,0,4.24,.22,1.94)
  c(0xe9e8e2,2.45,1.5,0,1.5,1.75,2.05);c(0x25333b,3.15,1.85,0,.16,.75,1.85,'glass');for(const d of [-1.03,1.03])c(0x25333b,2.6,1.85,d,.8,.62,.05,'glass')
  r(2.4,.95,.46);r(-1.5,.95,.46);r(-2.5,.95,.46);if(n===2){c(0xd8a21c,-3.4,.62,0,.12,.3,1.9);c(0x8b9092,-3.25,1.2,0,.5,.8,1.5);c(0xe07a1f,2.45,2.45,0,.3,.16,1)}
 }else if(t===1){
  c(0xe3b323,0,.62,0,2.4,.7,1.35);c(0x2b2d2f,-.35,1.12,0,.5,.45,.55);b.rod('solid',0x2b2d2f,[x+.25*u,.95,z+.25*v],[x+.05*u,1.35,z+.05*v],.03,.03,4);r(.75,.62,.34);r(-.75,.62,.34);if(n===2)b.rod('solid',0xc9ccca,[x+1.2*u,.5,z+1.2*v],[x+3.4*u,.28,z+3.4*v],.05,.05,5)
 }else{c(0xd9d6cb,0,.95,0,1.8,1.1,1.1);c(0x4b5254,0,1.55,0,1.7,.08,1);r(0,.55,.27);if(n===2)c(0xc22a25,.2,1,.56,.8,.3,.02)}
}
// Parqueaderos de los hangares, a un lado de la torre y junto a la Calle 235, con su franja de asfalto para maniobrar.
const asfalto=(a,b,f)=>{const l=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1]*f,u[0]*f],P=([x,z],s,d)=>[x+u[0]*s+v[0]*d,z+u[1]*s+v[1]*d];return [P(a,-.6,-.5),P(b,.6,-.5),P(b,.6,10.5),P(a,-.6,10.5)]}
export const parqueaderos=[
 lote({id:'guaymaralTorre',pisos:[asfalto([-8673,-12760],[-8646,-12766.6],1)],filas:[[[-8673,-12760],[-8646,-12766.6],1,.85]],suelo:.12,postes:[]}),
 lote({id:'guaymaralHangar',pisos:[asfalto([-8648,-12905.5],[-8593,-12919],-1)],filas:[[[-8648,-12905.5],[-8593,-12919],-1,.8]],suelo:.12,postes:[]}),
 lote({id:'guaymaralOriente',pisos:[asfalto([-8485.5,-12893],[-8468,-12824],-1)],filas:[[[-8485.5,-12893],[-8468,-12824],-1,.7]],suelo:.12,postes:[]})
]
// Terraza del casino de aviadores, al pie de la torre: sombrillas, mesas y materas. El sitio exacto y su letrero no se pudieron ver.
const TERRAZA=[-8651,-12733,-.23]
function* terraza(b,n){
 const [x,z,a]=TERRAZA,Q=(s,d)=>[x+cos(a)*s-sin(a)*d,z+sin(a)*s+cos(a)*d];b.box('solid',0xb98a6a,x,-.23,z,17,.8,7.4,a)
 for(const [i,s] of [-6,-2,2,6].entries()){
  const [p,q]=Q(s,i%2?1.4:-1.2),c=[0xc2402f,0xeeebe2][i%2];b.rod('solid',0xd8d8d2,[p,.1,q],[p,2.5,q],.035,.035,5)
  for(let k=0;k<8;k++){const g=k*PI/4,h=g+PI/4,f=[[p,2.75,q],[p+1.5*cos(h),2.25,q+1.5*sin(h)],[p+1.5*cos(g),2.25,q+1.5*sin(g)]];b.face('solid',f,k%2?c:0xf1eee6);if(n===2)b.face('solid',f.slice().reverse(),0xb9b4a8)}
  if(n===2){b.rod('solid',0xe9e7e0,[p,.86,q],[p,.9,q],.5,.5,12);for(let k=0;k<4;k++){const g=k*PI/2+.5+i,X=p+.95*cos(g),Z=q+.95*sin(g);b.box('solid',0x3f4a4d,X,.6,Z,.42,.05,.42,g);b.box('solid',0x3f4a4d,X+.2*cos(g),.85,Z+.2*sin(g),.04,.5,.42,g);for(const e of [-.16,.16])b.rod('solid',0x3f4a4d,[X+e*sin(g),.15,Z-e*cos(g)],[X+e*sin(g),.58,Z-e*cos(g)],.02,.02,4)}}
  yield
 }
 for(const s of [-8.1,8.1])for(const d of [-3,0,3]){const [p,q]=Q(s,d);b.box('solid',0x8a4b34,p,.42,q,.6,.55,.6,a);b.rod('solid',0x4f7d43,[p,.65,q],[p,1.35,q],.34,.12,6)}
}
export const celdas=[...new Set([...animales,...avionetas.map(q=>({x:q[0],z:q[1]})),...equipos.map(q=>({x:q[0],z:q[1]})),{x:TERRAZA[0],z:TERRAZA[1]},...parqueaderos.flatMap(l=>l.cupos)].map(q=>celdaDe(q.x,q.z)).concat(corrales.map(c=>celdaDe(c[0],c[1]))))]
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!n)return
 const id=t.id;let k=0
 for(const q of animales)if(celdaDe(q.x,q.z)===id){animal(b,q,n,altura);if(++k%2===0)yield}
 for(const [i,c] of corrales.entries())if(celdaDe(c[0],c[1])===id)yield* corral(b,c,i,n,altura)
 for(const [x,z,a,tipo,s] of avionetas)if(celdaDe(x,z)===id){aeronave(b,x,z,a,tipo,s,n,altura);yield}
 for(const q of equipos)if(celdaDe(q[0],q[1])===id)equipo(b,q,n)
 if(celdaDe(TERRAZA[0],TERRAZA[1])===id)yield* terraza(b,n)
 const lotes=parqueaderos.filter(l=>l.cupos.some(c=>celdaDe(c.x,c.z)===id));if(!lotes.length)return
 const h={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
 for(const l of lotes)yield* dibujarLote(h,s,n===2?l:{...l,cajones:[]},id,mats)
}
export function murosInstitucionales(id,rect){
 // El corral se cierra completo: es lo que impide llegar hasta los animales.
 for(const c of corrales)if(celdaDe(c[0],c[1])===id){const q=LADOS(c);for(let i=0;i<4;i++){const [a,e]=[q[i],q[(i+1)%4]];rect((a[0]+e[0])/2,(a[1]+e[1])/2,hypot(e[0]-a[0],e[1]-a[1])+.4,.4,Math.atan2(e[1]-a[1],e[0]-a[0]))}}
 for(const [x,z,a,t] of avionetas)if(celdaDe(x,z)===id)rect(x,z,[7,6.6][t],1.3,a)
 for(const [x,z,a,t] of equipos)if(celdaDe(x,z)===id)rect(x,z,[7,2.6,2][t],[2.1,1.4,1.2][t],a)
 if(celdaDe(TERRAZA[0],TERRAZA[1])===id)for(const [i,s] of [-6,-2,2,6].entries()){const [x,z,a]=TERRAZA,d=i%2?1.4:-1.2;rect(x+cos(a)*s-sin(a)*d,z+sin(a)*s+cos(a)*d,1,1,a)}
}
