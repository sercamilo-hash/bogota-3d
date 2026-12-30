// Jardines de la cumbre de Monserrate: setos y conos recortados a los lados de los caminos, matas de flor amarilla, y las
// mesas con parasol de San Isidro y del patio de comidas. Mirados en fotos libres de Wikimedia Commons (2010 y 2015).
// Los sitios se calculan una vez, con los pisos ya armados: nada nace sobre un camino, una casa o una escultura.
import {arbustoOnce} from './arborizacion.js'
import {aMundo} from './santuarioMonserrate.js'
const {abs,cos,floor,hypot,max,min,sin,PI}=Math
const azar=(a,b)=>{const s=sin(a*127.1+b*311.7)*43758.5453;return s-floor(s)}
const teñir=(c,t)=>Array.isArray(c)?c.map(k=>teñir(k,t)):typeof c==='number'?[16,8,0].reduce((a,s,i)=>a|min(255,Math.round((c>>s&255)*t[i]))<<s,0):c
// Mesas: x, z, color del parasol. monserrate.js las hace chocar.
export const mesas=[...[[50,24.6,0],[54.6,28.2,1],[49.8,30.4,1],[56,32.6,0]].map(([u,v,c])=>[...aMundo(u,v),c]),
 [3437.6,7307.6,2],[3440.4,7302.6,3],[3442.4,7304.6,2],[3445,7299.9,3]]
const CONOS=[86974057,86499973,1055550027,1055550028]
let sitios=null
export function plantas(obra,caminos,altura){
 if(sitios)return sitios
 const libre=(x,z,r)=>{const y=altura(x,z)+.25;for(const [a,b] of [[0,0],[r,0],[-r,0],[0,r],[0,-r]])if(obra.cotas(x+a,z+b).length)return false;return !obra.choca(x,z,r,y,2.4)&&!obra.choca(x,z,r,y+2,2)}
 const conos=[],setos=[],matas=[]
 for(const c of caminos)if(CONOS.includes(c.id))for(const g of [-1,1]){
  const w=c.ancho/2,P=(i,o)=>[c.q[i][0]+c.lado[i][0]*g*(w+o),c.q[i][1]+c.lado[i][1]*g*(w+o)]
  let hay=null
  for(let i=1;i<c.q.length;i++){
   const [x,z]=P(i,1.25),bien=libre(x,z,.35)&&abs(altura(x,z)-c.y[i])<1.6
   if(bien&&hay)setos.push([hay,[x,z],azar(i,g)]);hay=bien?[x,z]:null
   if(i%5===(g>0?2:4)){const [X,Z]=P(i,2.3);if(libre(X,Z,.6)&&abs(altura(X,Z)-c.y[i])<2.2)conos.push([X,Z,1.7+1.3*azar(X,Z)])}
   for(let k=0;k<2;k++){const [X,Z]=P(i,3.2+7*azar(i*3+k,g+c.id%97));if(azar(X,Z)<.72&&libre(X,Z,.9))matas.push([X,Z,1.2+1.5*azar(Z,X),azar(X+3,Z)<.42])}
  }
 }
 return sitios={conos,setos,matas}
}
// k: caras con cota absoluta (emisor de monserrate.js); h: sus piezas; b: el lote de la celda, para el follaje.
export function* dibujarJardin(k,h,b,n,sitio,obra,altura,enCelda){
 if(!n)return
 const {conos,setos,matas}=sitio,VERDE=['#39572f','#416236','#335029'],L=[.12,.12,.12,.12]
 let cuenta=0
 for(const [a,c,s] of setos){
  if(!enCelda(...a))continue
  if(++cuenta%40===0)yield
  const u=c[0]-a[0],v=c[1]-a[1],l=hypot(u,v),nx=-v/l*.34,nz=u/l*.34,A=altura(...a),C=altura(...c),t=.78+.14*s,Q=(p,y,o)=>[p[0]+nx*o,y,p[1]+nz*o],co=VERDE[floor(s*3)]
  k([Q(a,A+t,-.8),Q(c,C+t,-.8),Q(c,C+t,.8),Q(a,A+t,.8)],'#4d7040','solid',[0,1,0],L)
  for(const o of [-1,1])k([Q(a,A-.3,o),Q(c,C-.3,o),Q(c,C+t,o*.8),Q(a,A+t,o*.8)],co,'solid',[nx*o,.1,nz*o],L)
  if(n>1)for(const [p,y,d] of [[a,A,-1],[c,C,1]])k([Q(p,y-.3,-1),Q(p,y-.3,1),Q(p,y+t,.8),Q(p,y+t,-.8)],co,'solid',[u*d,0,v*d],L)
 }
 for(const [x,z,alto] of conos)if(enCelda(x,z)){
  if(++cuenta%40===0)yield
  const y=altura(x,z)-.15,r=alto*.27;h.torno(x,y,z,[[r*.8,0],[r,alto*.14],[r*.86,alto*.4],[r*.52,alto*.72],[r*.16,alto*.95],[0,alto]],VERDE[floor(alto*7)%3],n>1?10:6)
 }
 if(n>1)for(const [x,z,alto,flor] of matas)if(enCelda(x,z)){
  if(++cuenta%12===0)yield
  const tono=flor?[1.75,1.35,.3]:[.95,1.02,.78]
  arbustoOnce({face:(m,p,c,uv,ns)=>b.face(m,p.map(q=>[x+(q[0]-x)*1.35,q[1],z+(q[2]-z)*1.35]),teñir(c,tono),uv,ns)},x,z,alto,.02)
 }
 for(const [x,z,c] of mesas)if(enCelda(x,z)){
  const f=obra.cotas(x,z)[0],y=f?f[0]:altura(x,z),tela=[['#a8322b','#efe8d8'],['#2f5f4a','#efe8d8'],['#e9e2cf','#e9e2cf'],['#8f2f2a','#8f2f2a']][c]
  h.torno(x,y,z,[[.26,0],[.24,.05],[.03,.07],[.028,2.3]],'#54524d',6);h.torno(x,y,z,[[.5,.7],[.52,.74],[0,.745]],'#7a5638',n>1?10:6)
  for(let i=0;i<8;i++){const A=i*PI/4,B=(i+1)*PI/4,P=(r,t,e)=>[x+r*cos(t),y+e,z+r*sin(t)];k([P(1.5,A,2.12),P(1.5,B,2.12),P(.04,B,2.62),P(.04,A,2.62)],tela[i%2],'solid',[cos(A+.39),1.6,sin(A+.39)],L);if(n>1)k([P(1.5,A,1.98),P(1.5,B,1.98),P(1.5,B,2.12),P(1.5,A,2.12)],tela[(i+1)%2],'solid',[cos(A+.39),0,sin(A+.39)],L)}
  if(n>1)for(let i=0;i<4;i++){const t=i*PI/2+.5+x%1,X=x+.86*cos(t),Z=z+.86*sin(t);h.caja(X,y+.42,Z,.42,.05,.42,t,'#6b4a30');h.caja(X+.2*cos(t),y+.47,Z+.2*sin(t),.04,.44,.42,t,'#6b4a30');for(const [a,e] of [[-.17,-.17],[.17,-.17],[.17,.17],[-.17,.17]])h.caja(X+a*cos(t)-e*sin(t),y,Z+a*sin(t)+e*cos(t),.035,.42,.035,t,'#4b3322')}
  yield
 }
}
