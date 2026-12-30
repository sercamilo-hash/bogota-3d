// Lo que rodea al Portal de la 80: explanada pintada, materas de colores, palmas, rejas (la de árboles calados y la de aletas blancas),
// y los dos patios con sus articulados, talleres y demarcación. Plantas: © colaboradores de OpenStreetMap (ODbL) y aérea.
import {herramientas} from './nacional.js'
import {poner} from './almacenesMarcas.js'
import {letras} from './portal80Letras.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal,prepararModeloAuto} from './autosReales.js'
import {contiene,cuadros,marco,ventas} from './portal80Plano.js'
const {PI,abs,atan2,ceil,cos,floor,hypot,max,min,sin}=Math
const lerp=(a,b,t)=>a+(b-a)*t
const celda=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const CELDAS=['-29_0','-29_-1','-28_-1','-28_0','-28_1','-29_1']
const medio=q=>q.reduce(([a,b],[x,z])=>[a+x/q.length,b+z/q.length],[0,0])
const azar=i=>{const v=sin(i*127.1+3.7)*43758.5453;return v-floor(v)}
// ---------- Patios ----------
export const PATIO_N=[[-7271.2,-175.7],[-7271.9,-167.8],[-7210.2,-159.7],[-7197.4,-153.5],[-7125.9,-131.4],[-7117.7,-148.3],[-7116,-151.9],[-7138.4,-176],[-7156.6,-215.1],[-7154.8,-296.6],[-7155,-325.3],[-7157,-335.9],[-7160.5,-346.2],[-7165,-355.1],[-7179.1,-381],[-7188,-453.8],[-7261.6,-454.4],[-7264.9,-452.8],[-7267.6,-450.3],[-7269.7,-390.6],[-7272,-300]]
export const PATIO_S=[[-7467,-147.5],[-7470.5,-135.7],[-7473.2,-129.3],[-7458.9,-104.8],[-7428,-65.7],[-7395.1,-23.9],[-7360.5,23.1],[-7340.4,55.1],[-7318.9,78.4],[-7304.4,103.6],[-7295,125.2],[-7252.5,106.4],[-7251.7,115.7],[-7160.5,99.7],[-7150.1,14.1],[-7146.7,-26],[-7146.7,-35],[-7154.1,-46],[-7168.6,-55],[-7198.5,-66.4],[-7244.4,-81.8],[-7252.6,-84.5],[-7287.1,-94.3],[-7310.8,-101.7]]
// Grupos de articulados: [contorno, rumbo, cada cuánto a lo ancho, a lo largo, cuántos de cada diez, tono]. Leídos en la aérea.
const caja=(x0,x1,z0,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]
const GRUPOS=[
 [caja(-7260,-7243,-433,-413),0,3.35,19.2,10,0],[caja(-7259.5,-7244,-386,-365),0,3.35,19.2,10,0],[caja(-7232,-7219,-363,-342),0,3.35,19.2,10,0],
 [caja(-7258,-7217,-315,-275),0,3.35,19.4,9,0],[caja(-7259.5,-7239,-238,-216),0,3.35,19.2,10,0],[caja(-7236,-7217,-216,-200),0,3.4,14,8,1],
 [[[-7262,-41],[-7295,-71],[-7303,-64],[-7302.6,-15],[-7263,31]],2.42,3.4,19.4,9,0],
 [[[-7306,7],[-7331,18],[-7356,14],[-7312,74],[-7294,69],[-7270,58]],1.57,3.4,19.4,9,0],
 [caja(-7243,-7222,-34,2),1.57,3.5,14,8,1],[caja(-7205,-7172,12,60),1.57,3.6,14,5,2]
]
/** Todos los buses quietos: [x, z, rumbo, tono]. Los dos tramos del articulado van alineados, como quedan en el patio. */
export const buses=GRUPOS.flatMap(([q,a,ancho,largo,diez,tono],g)=>{
 const u=[sin(a),-cos(a)],n=[cos(a),sin(a)],s=q.map(p=>p[0]*u[0]+p[1]*u[1]),w=q.map(p=>p[0]*n[0]+p[1]*n[1]),r=[]
 const L=tono?12:18.4,s0=min(...s),s1=max(...s),w0=min(...w),w1=max(...w)
 for(let i=0,A=w0+ancho/2;A<=w1-ancho/2+.01;A+=ancho,i++)for(let S=s0+largo/2,j=0;S<=s1-largo/2+.2;S+=largo,j++){
  const p=[u[0]*S+n[0]*A,u[1]*S+n[1]*A],en=(d,e)=>contiene(q,p[0]+u[0]*d+n[0]*e,p[1]+u[1]*d+n[1]*e)
  if(azar(g*97+i*13+j*7)*10>=diez||![-1,1].every(d=>[-1.1,1.1].every(e=>en(d*(L/2-.4),e))))continue
  r.push([+p[0].toFixed(2),+p[1].toFixed(2),a+(azar(g+i)<.5?PI:0),tono])
 }
 return r
})
const rojos=['#8e1c25','#851a22','#972429'],verdes=['#4f7f38','#2c6b49','#46783c']
function bus(k,[x,z,a,tono],i){
 const {n}=k,L=tono?12:18.4,F=marco([x,z],[x+sin(a),z-cos(a)]),y=k.altura(x,z)+.17,c=tono===0?rojos[i%3]:tono===1?verdes[i%3]:'#2c5aa0',H=tono?3.05:3.25
 const lado=(s0,s1,w,y0,y1,col)=>{for(const l of [-1,1]){const p=[k.punto(F.P(s0,l*w),y+y0),k.punto(F.P(s1,l*w),y+y0),k.punto(F.P(s1,l*w),y+y1),k.punto(F.P(s0,l*w),y+y1)];k.b.face('solid',l>0?p.reverse():p,col)}}
 const testa=(s,d,w,y0,y1,col)=>{const p=[k.punto(F.P(s,-w),y+y0),k.punto(F.P(s,w),y+y0),k.punto(F.P(s,w),y+y1),k.punto(F.P(s,-w),y+y1)];k.b.face('solid',d>0?p.reverse():p,col)}
 const techo=(s0,s1,w,h,col)=>k.piso([F.P(s0,-w),F.P(s1,-w),F.P(s1,w),F.P(s0,w)],col,()=>y+h)
 const partes=n&&!tono?[[-L/2,-.9],[.9,L/2]]:[[-L/2,L/2]]
 for(const [s0,s1] of partes){
  if(!n){lado(s0,s1,1.27,.35,H,c)}
  else{lado(s0,s1,1.27,.32,1.28,c);lado(s0,s1,1.255,1.28,2.5,'#1c2326');lado(s0,s1,1.27,2.5,H,c);if(n===2){lado(s0,s1,1.285,.95,1.1,tono?'#e9ebe6':'#c99a2c');for(const s of [s0+2.1,s1-2.1])lado(s-.5,s+.5,1.29,.02,.98,'#17191a')}}
  techo(s0,s1,1.27,H,tono===0?'#93282e':c)
  testa(s0,-1,1.27,.35,H,c);testa(s1,1,1.27,.35,H,c)
  if(n===2)k.prisma([F.P(s0+2.4,-.8),F.P(s0+4.8,-.8),F.P(s0+4.8,.8),F.P(s0+2.4,.8)],y+H,.26,'#a3a19c')
 }
 if(n&&!tono){lado(-.9,.9,1.16,.5,H-.12,'#33383a');techo(-.9,.9,1.16,H-.12,'#3d4244')}
 if(n){testa(L/2+.02,1,1.12,1.3,2.75,'#141a1c');testa(-L/2-.02,-1,1,1.6,2.5,'#1c2326')}
}
// Talleres y oficinas de los patios, sobre la huella del catastro: [predio, contorno, alto, muro, techo].
export const NAVES=[
 [2206418435,[[-7174.5,-170.6],[-7176.8,-172.9],[-7180.3,-169.3],[-7192.9,-181.4],[-7189.4,-185],[-7200.3,-195.6],[-7201,-265.7],[-7175.2,-240.8]],7.2,'#c4c8c5','#dfe2e0'],
 [2206000706,[[-7361.8,-47.1],[-7402.4,-51.9],[-7432.8,-91.2],[-7392.4,-86.1]],7.4,'#b9beba','#7fae93'],
 [2206418449,[[-7174.3,-2.5],[-7203.6,-2.1],[-7202.8,-33.7],[-7173.4,-34.1]],7,'#b6bab8','#cfd2d0'],
 [2206418444,[[-7277.6,-74],[-7278.8,-76.2],[-7284.7,-78.2],[-7283.8,-81.3],[-7257.7,-73.3],[-7260.4,-64.4],[-7255.4,-64],[-7256.1,-56.7],[-7262.8,-56.6],[-7264.7,-50.4],[-7268.2,-56.6],[-7267.9,-57.6],[-7281.2,-61.5]],4.4,'#c9c8c1','#3f689f']
]
// Pórtico azul por donde entran los buses al patio sur.
export const PORTICO={predio:2206000705,a:[-7320.7,-89.2],b:[-7284.7,-78.2],fondo:4.8}
const enPortico=marco(PORTICO.a,PORTICO.b)
export const patasPortico=[.5,12,24,enPortico.largo-.5].flatMap(s=>[.5,PORTICO.fondo-.5].map(w=>enPortico.P(s,w)))
// ---------- Rejas ----------
// Aletas blancas verticales, de la taquilla a la entrada de buses.
export const ALETAS=[[-7420.1,-228.1],[-7419.3,-216.7],[-7415.2,-208.8],[-7408.8,-202.3],[-7400.3,-199.2],[-7349,-185.6],[-7333.9,-184.5],[-7309.1,-180.3],[-7296.5,-178]]
// Lámina oscura con árboles calados, frente a la ciclorruta.
export const CALADA=[[-7444.6,-245],[-7449.6,-252],[-7413.5,-274.9]]
export function* aletas(k,id){
 const {n}=k
 for(let i=1;i<ALETAS.length;i++){
  const F=marco(ALETAS[i-1],ALETAS[i]);if(celda(F.P(F.largo/2))!==id)continue
  const paso=n===2?.42:n?1.1:F.largo,ancho=n===2?.2:n?.6:F.largo,N=max(1,ceil(F.largo/paso))
  for(let j=0;j<N;j++){
   const s=F.largo*j/N,p=F.P(s,-.07),q=F.P(s+min(ancho,F.largo-s),n?.07:0),y=k.altura(...p),f=[k.punto(p,y-.1),k.punto(q,y-.1),k.punto(q,y+3.05),k.punto(p,y+3.05)]
   k.b.face('solid',f,n?'#dfe3e4':'#c3c9cb');k.b.face('solid',[...f].reverse(),n?'#cfd4d6':'#b8bec0')
  }
  if(n)for(const h of [.35,2.6])for(let s=0;s<F.largo;s+=6)k.rod(F.P(s,.1),F.P(min(F.largo,s+6),.1),k.altura(...F.P(s))+h,k.altura(...F.P(min(F.largo,s+6)))+h,.045,'#aab1b4')
  yield
 }
}
// Un árbol de tiras por panel: sube, se abre dos o tres veces y termina en punta. Es dibujo propio.
function ramas(semilla){
 const r=[],hoja=(x,y,a,l,g,d)=>{
  const X=x+sin(a)*l,Y=y+cos(a)*l;r.push([[x-cos(a)*g/2,y+sin(a)*g/2],[x+cos(a)*g/2,y-sin(a)*g/2],[X+cos(a)*g*.3,Y-sin(a)*g*.3],[X-cos(a)*g*.3,Y+sin(a)*g*.3]])
  if(d<=0)return;const z=azar(semilla+r.length*3)
  hoja(X,Y,a+.32+z*.35,l*(.62+z*.18),g*.62,d-1);hoja(X,Y,a-.3-z*.3,l*(.6+z*.2),g*.62,d-1)
 }
 hoja(0,0,(azar(semilla)-.5)*.3,1.45+azar(semilla+5)*.5,.3,3);return r
}
export function* calada(k,id){
 const {n}=k
 for(let i=1;i<CALADA.length;i++){
  const F=marco(CALADA[i-1],CALADA[i]);if(celda(F.P(F.largo/2))!==id&&celda(F.P(1))!==id)continue
  const N=max(1,Math.round(F.largo/3.1)),l=F.largo/N
  for(let j=0;j<N;j++){
   const a=F.P(j*l),c=F.P((j+1)*l),y=k.altura(...F.P((j+.5)*l)),M=F
   k.prisma([M.P(j*l,-.05),M.P((j+1)*l,-.05),M.P((j+1)*l,.05),M.P(j*l,.05)],y-.2,4.75,'#3a3540')
   if(!n)continue
   k.prisma([M.P(j*l-.07,-.09),M.P(j*l+.07,-.09),M.P(j*l+.07,.09),M.P(j*l-.07,.09)],y-.2,5.05,'#26242a')
   for(const h of [1.55,3.1])for(const w of [-.07,.07])k.rod(M.P(j*l,w),M.P((j+1)*l,w),y+h,y+h,.022,'#211f25')
   if(n===2&&j%5!==3)for(const w of [-1,1])for(const q of ramas(i*31+j*7)){
    const p=q.map(([u,v])=>k.punto(M.P((j+.5)*l+max(-l/2+.1,min(l/2-.1,u)),w*.062),y+.25+min(4.2,v)));k.b.face('solid',w<0?p:p.reverse(),'#cfd6e2');
   }
  }
  yield
 }
}
// ---------- Explanada ----------
// Retazos de color entre el centro comercial y la rotonda, y franjas de ladrillo sobre la tableta gris.
const pintura=[
 [[[-7470,-236],[-7457,-240.5],[-7452,-231],[-7462,-226.5]],'#5f93c4'],[[[-7462,-226.5],[-7452,-231],[-7449.4,-226.6],[-7455,-221.5]],'#a7b596'],[[[-7470,-236],[-7462,-226.5],[-7471,-223.5]],'#c98a5a'],
 [[[-7457,-240.5],[-7451.8,-242],[-7450,-236],[-7452,-231]],'#a7b596'],[[[-7478,-229],[-7470,-236],[-7471,-223.5],[-7477,-221.8]],'#93aebd'],[[[-7451.8,-242],[-7449.2,-239.6],[-7449.4,-236.6],[-7450,-236]],'#d6b257']
]
export const materas=[[-7455.8,-236.6],[-7458.2,-232],[-7461.4,-228.4],[-7465.6,-225.6],[-7447,-219],[-7470.6,-226.6],[-7463.2,-239.2],[-7475,-227.6]]
const tonosMatera=[['#c8553d','#d9b23c'],['#2f5fae','#d9b23c'],['#d9b23c','#3f7f4f'],['#3f7f4f','#c8553d']]
export const palmas=[[-7468,-216.6],[-7446.2,-212.4]]
export const bancas=[[-7417.6,-205.4,.85],[-7428.6,-201.6,.3],[-7440.8,-204.8,.3]]
const lonas=['#c23a2e','#e08a3a','#c23a2e','#2f5fae','#d9703a','#8d2f4f','#e3b23c']
function* puestos(k){
 const {n}=k
 for(const [i,[x,z,g,clase]] of ventas.entries()){
  const F=marco([x,z],[x+sin(g),z-cos(g)]),y=k.altura(x,z)+.21,caja=(s0,s1,w0,w1,h,a,c,t=c)=>k.prisma([F.P(s0,w0),F.P(s1,w0),F.P(s1,w1),F.P(s0,w1)],y+h,a,c,t)
  const lona=lonas[i%7],L=n===2?10:6,r=1.55,h=2.35
  // Mesón o carreta. s apunta hacia quien compra.
  if(clase===0){caja(-.55,.55,-.95,.95,.55,.3,'#7d5a38','#5f7f3f');if(n)for(const w of [-.8,.8])for(const s of [-.62,.62]){const p=F.P(s-.04,w),q=F.P(s+.04,w);k.b.rod('solid','#26282a',k.punto(p,y+.27),k.punto(q,y+.27),.27,.27,n===2?12:6)}}
  else{caja(-.45,.45,-.8,.8,.08,.86,clase===1?'#8f9695':clase===2?'#3a4f7a':'#d9832f',clase===2?'#c4c0b4':'#a3a8a6');if(clase===1)caja(-.38,.1,-.6,.2,.94,.42,'#9fb4ba')}
  if(n)for(let j=0;j<(n===2?16:5);j++){ // Producto a la vista
   const s=-.42+.84*azar(i*17+j),w=-.8+1.6*azar(i*23+j*3),c=clase===0?['#e0a02c','#c8552f','#d9c23a','#7a9e3f'][(i+j>>2)%4]:clase===2?['#b5394a','#2f6ea6','#e2ded2','#3f7f4f','#d9b23c'][j%5]:clase===3?'#e08a2a':['#d9a04a','#8f5a34','#e2ded2'][j%3],a=clase===2?.07:.15,d=clase===2?.17:.09;if(clase===1&&s<.12&&w<.24)continue
   caja(s-d,s+d,w-d,w+d,clase===0?.85:.94,a,c)
  }
  k.rod([x,z],[x,z],y+.8,y+h+.35,.03,'#d9dbd8')
  for(let j=0;j<L;j++){const a=j*2*PI/L,c=(j+1)*2*PI/L,A=k.punto([x+r*sin(a),z-r*cos(a)],y+h-.28),B=k.punto([x+r*sin(c),z-r*cos(c)],y+h-.28),C=k.punto([x,z],y+h+.35),t=clase===3&&j%2?'#f0ede2':lona;k.b.face('solid',[A,B,C],t);k.b.face('solid',[C,B,A],'#7d5146')}
  if(n===2)for(const [s,w,c] of [[1.5,-.7,'#2f5fae'],[1.45,.75,'#3f7f4f']]){const o=[-.17,.17];caja(s+o[0],s+o[1],w+o[0],w+o[1],.34,.06,c);for(const a of o)for(const b2 of o){const p=F.P(s+a*.8,w+b2*.8);k.rod(p,p,y,y+.34,.025,c)}}
  if(i%3===2)yield
 }
 yield
}
const gris=[[[-7449.2,-226],[-7441.5,-219.5],[-7434,-221.3],[-7429.6,-226],[-7425.8,-224.4],[-7420.2,-226],[-7419.8,-217.2],[-7415.6,-209.4],[-7409.2,-202.9],[-7400,-199.6],[-7410,-196.4],[-7430,-200.5],[-7452,-207],[-7466,-214],[-7471,-223],[-7455,-221]],'#98a3b0']
function* explanada(k){
 const {n}=k,h=o=>p=>k.altura(...p)+.2+o
 for(const q of cuadros(gris[0],n?6:12))k.piso(q,gris[1],h(.004),'paving')
 if(!n)return
 for(const [p,c] of pintura)for(const q of cuadros(p,6))k.piso(q,c,h(.014),'paving')
 for(const [a,c] of [[[-7443,-204.2],[-7430,-224.8]],[[-7418.6,-199.4],[-7421.4,-223.8]],[[-7462,-212.4],[-7440.6,-222]],[[-7409,-201.6],[-7452,-207.8]]]){const F=marco(a,c);for(let s=0;s<F.largo;s+=5){const e=min(F.largo,s+5);k.piso([F.P(s,-.2),F.P(e,-.2),F.P(e,.2),F.P(s,.2)],'#8a5a48',h(.018),'paving')}}
 yield
 for(const [i,[x,z]] of materas.entries()){
  const y=k.altura(x,z)+.19,[A,B]=tonosMatera[i%4],g=i*.7,V=(r,a)=>[x+r*sin(g+a),z-r*cos(g+a)]
  // Pirámide invertida de caras partidas en dos triángulos de color.
  for(let j=0;j<4;j++){const a=j*PI/2+PI/4,c=a+PI/2,p=[V(.5,a),V(.5,c),V(.92,c),V(.92,a)],P=[k.punto(p[0],y),k.punto(p[1],y),k.punto(p[2],y+.95),k.punto(p[3],y+.95)];k.b.face('solid',[P[2],P[1],P[0]],A);k.b.face('solid',[P[3],P[2],P[0]],B)}
  k.piso([0,1,2,3].map(j=>V(.86,j*PI/2+PI/4)),'#5a4a38',()=>y+.9)
  const v=k.punto([x,z],y);k.b.rod('solid','#6d5a41',[v[0],v[1]+.8,v[2]],[v[0],v[1]+1.7,v[2]],.04,.03,5)
  for(let j=0;j<(n===2?14:6);j++){const a=j*2.4,r=.18+.3*azar(i*9+j),e=1.25+azar(i+j*5)*.95,q=[x+r*cos(a),z+r*sin(a)],m=k.punto(q,y+e),w=.2;k.b.face('solid',[[m[0]-w,m[1],m[2]],[m[0],m[1]-.1,m[2]+w],[m[0]+w,m[1]+.05,m[2]],[m[0],m[1]+.16,m[2]-w]],j%3?'#5d8a45':'#73a052');k.b.face('solid',[[m[0]-w,m[1],m[2]],[m[0],m[1]+.16,m[2]-w],[m[0]+w,m[1]+.05,m[2]],[m[0],m[1]-.1,m[2]+w]],'#4b7539')}
 }
 yield
 for(const [x,z,g] of bancas){const F=marco([x,z],[x+cos(g),z+sin(g)]),y=k.altura(x,z)+.2;k.prisma([F.P(-1.1,-.28),F.P(1.1,-.28),F.P(1.1,.28),F.P(-1.1,.28)],y-.1,.56,'#b0aca2','#c4c0b6')}
 yield
}
// Cicloparqueadero, entre la rotonda, la galería y la reja calada: marcos en U bajo una cubierta baja.
const CICLO=marco([-7437.4,-248.4],[-7416.4,-266.2])
function* ciclo(k){
 const {n}=k,y=k.altura(...CICLO.P(12)),L=CICLO.largo-2
 k.piso([CICLO.P(0,-3.6),CICLO.P(L,-3.6),CICLO.P(L,1.6),CICLO.P(0,1.6)],'#9d9a92',p=>k.altura(...p)+.19)
 for(let s=1;s<L;s+=5.2)for(const w of [-3.3,1.3]){const p=CICLO.P(s,w);k.rod(p,p,y,y+2.5+(w<0?0:.35),.06,'#6d7478')}
 const t=[[0,-3.8,2.5],[L,-3.8,2.5],[L,1.8,2.9],[0,1.8,2.9]].map(([s,w,h])=>k.punto(CICLO.P(s,w),y+h));k.b.face('solid',[...t].reverse(),'#a4acaf');k.b.face('solid',t,'#8d979b')
 if(n)for(let s=1.4;s<L-1;s+=n===2?.9:2.7)for(const w of [-2.2,.2]){const p=CICLO.P(s,w),q=CICLO.P(s,w+.8),Y=k.altura(...p)+.18;k.rod(p,p,Y,Y+.8,.025,'#2f6ea6');k.rod(q,q,Y,Y+.8,.025,'#2f6ea6');k.rod(p,q,Y+.8,Y+.8,.025,'#2f6ea6')}
 yield
}
// ---------- Naves, pórtico y demarcación ----------
function* patios(k,id){
 const {n}=k
 for(const [,q,h,muro,techo] of NAVES){
  const m=medio(q);if(celda(m)!==id)continue
  const y=min(...q.map(p=>k.altura(...p)));k.prisma(q,y-.6,h+.6,muro,techo)
  if(!n)continue
  const e=q.map((p,i)=>[p,q[(i+1)%q.length]]).sort((a,b)=>hypot(b[1][0]-b[0][0],b[1][1]-b[0][1])-hypot(a[1][0]-a[0][0],a[1][1]-a[0][1]))
  // Nervios de la cubierta, franja alta de luz y portones de las fosas.
  if(h<5){for(const [a,c] of e.slice(0,6)){const F=marco(a,c),l=-Math.sign(F.de(m)[1]);if(F.largo>4)k.prisma([F.P(.6,0),F.P(F.largo-.6,0),F.P(F.largo-.6,l*.05),F.P(.6,l*.05)],y+1,1.4,'#43565f')}yield;continue}
  const R=marco(...e[0]),W=abs(R.de(m)[1])*2,sg=Math.sign(R.de(m)[1])
  if(q.length===4)for(let s=2;s<R.largo-1;s+=n===2?4:12)k.rod(R.P(s,sg*.2),R.P(s,sg*(W-.2)),y+h+.06,y+h+.06,.07,'#c9cdca')
  for(const [a,c] of e.slice(0,2)){
   const F=marco(a,c),l=-Math.sign(F.de(m)[1]),caja=(s0,s1,y0,y1,o,col)=>k.prisma([F.P(s0,0),F.P(s1,0),F.P(s1,l*o),F.P(s0,l*o)],y+y0,y1-y0,col)
   caja(1,F.largo-1,h-1.5,h-.5,.05,'#6f8791')
   for(let s=2,i=0;s+5.4<F.largo;s+=7,i++)caja(s,s+5.2,0,5,.06,i%3?'#4e565a':'#8b9498')
  }
  yield
 }
 // Pórtico azul de la entrada de buses, al costado sur de la avenida.
 const F=enPortico
 if(celda(F.P(F.largo/2,1))===id){
  const y=k.altura(...F.P(F.largo/2))+.1,f=PORTICO.fondo
  k.prisma([F.P(-.8,-.8),F.P(F.largo+.8,-.8),F.P(F.largo+.8,f+.8),F.P(-.8,f+.8)],y+5.3,.6,'#2b558f','#4c76b3')
  for(const p of patasPortico)k.rod(p,p,k.altura(...p)-.3,y+5.3,.17,'#b9bdbc')
  if(n)poner(k.b,letras('PATIO PORTAL 80','#f2f3ee'),(u,v,d)=>k.punto(F.P(F.largo/2-u,-.82-d),v),0,y+5.44,.34)
  yield
 }
 if(!n)return
 // Bahías: una raya blanca entre buses y la franja amarilla del frente.
 for(const [q,a,ancho,largo] of GRUPOS){
  const m=medio(q);if(celda(m)!==id)continue
  const u=[sin(a),-cos(a)],w=[cos(a),sin(a)],s=q.map(p=>p[0]*u[0]+p[1]*u[1]),v=q.map(p=>p[0]*w[0]+p[1]*w[1]),s0=min(...s),s1=max(...s),w1=max(...v)
  for(let A=min(...v);A<=w1+.1;A+=ancho*(n===2?1:2))for(let S=s0;S+largo*.6<s1;S+=largo){
   const P=(d,e)=>[u[0]*(S+d)+w[0]*(A+e),u[1]*(S+d)+w[1]*(A+e)],c=P(largo/2,0);if(!contiene(q,...c))continue
   k.piso([P(.6,-.07),P(largo-.6,-.07),P(largo-.6,.07),P(.6,.07)],'#c9c8c0',p=>k.altura(...p)+.21)
  }
  yield
 }
 // Altos postes de luz.
 for(const p of luces){if(celda(p)!==id)continue;const y=k.altura(...p);k.rod(p,p,y-.2,y+13,.13,'#a9afb1');for(let i=0;i<4;i++){const a=i*PI/2+.4,q=[p[0]+1.5*sin(a),p[1]-1.5*cos(a)];k.rod(p,q,y+12.8,y+12.95,.05,'#a9afb1');k.prisma([[-.25,-.16],[.25,-.16],[.25,.16],[-.25,.16]].map(([c,d])=>[q[0]+c,q[1]+d]),y+12.86,.12,'#e8eae6')}}
 yield
}
export const luces=[[-7211,-430],[-7211,-340],[-7212,-262],[-7266,-330],[-7268,-205],[-7160,-240],[-7312,-60],[-7262,60],[-7330,40],[-7250,-20],[-7168,80]]
// Alimentadores verdes en el lado de afuera de la plataforma 2, fuera de la ruta de los articulados. Sólo el primero va detallado.
const costado=[marco([-7362.95,-208.94],[-7339.63,-255.61]),marco([-7336.58,-258.89],[-7296.04,-288.69])]
export const alimentadores=costado.flatMap((F,j)=>[.2,.5,.8].map((t,i)=>{const l=Math.sign(F.de([-7310,-240])[1]);return {p:F.P(F.largo*t,l*1.72),a:atan2(F.u[0],-F.u[1])+(l>0?0:PI),fino:i===2&&!j?.001:0}}))
export const prepararCelda=id=>id===CELDAS[0]?Promise.race([prepararModeloAuto('padron'),new Promise(r=>setTimeout(r,2500))]):null

// ---------- Choque, árboles y pisos ----------
export function choquesPlaza(id,rect){
 const linea=(l,g)=>{for(let i=1;i<l.length;i++){const F=marco(l[i-1],l[i]),N=ceil(F.largo/12);for(let j=0;j<N;j++){const c=F.P(F.largo*(j+.5)/N);if(celda(c)===id)rect(...c,F.largo/N,g,F.giro)}}}
 linea(ALETAS,.3);linea(CALADA,.3)
 for(const [x,z] of materas)if(celda([x,z])===id)rect(x,z,1.35,1.35,.4)
 for(const [x,z,g] of bancas)if(celda([x,z])===id)rect(x,z,2.2,.56,g)
 for(const [x,z,g] of ventas)if(celda([x,z])===id)rect(x,z,1.9,1.1,g)
 for(const p of luces)if(celda(p)===id)rect(...p,.4,.4,0)
 for(const [x,z,a,tono] of buses)if(celda([x,z])===id)rect(x,z,2.6,tono?12:18.4,a)
 for(const q of alimentadores)if(celda(q.p)===id)rect(...q.p,2.6,11.8,q.a)
}
export function* dibujarPlaza(b,id,n,altura,T,mats){
 const h=herramientas(b,altura,T),k={...h,n,T,rod:(p,q,y,g,r,c)=>b.rod('solid',c,h.punto(p,y),h.punto(q,g),r,r,n===2?6:4)}
 if(id===CELDAS[0]){yield* explanada(k);yield* puestos(k)}
 if(id==='-29_-1')yield* ciclo(k)
 yield* aletas(k,id);yield* calada(k,id);yield* patios(k,id)
 let i=0;for(const q of buses)if(celda(q)===id){bus(k,q,i);if(++i%12===0)yield}
 if(b.g&&mats&&n&&autoReal('padron',false)){
  const autos=alimentadores.filter(q=>celda(q.p)===id).map(q=>[...q.p,q.a,.188,'padron',0x4f9b3c,q.fino])
  if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,null,'Alimentadores del Portal de la 80')
 }
 yield
}
