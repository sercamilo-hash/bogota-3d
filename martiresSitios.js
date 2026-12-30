// Hitos de Los Mártires que el catastro traía como cajas lisas: las torres de la Carrera 32 con su explanada, la plaza de las hierbas de
// Samper Mendoza, la iglesia del Ricaurte, el convento de Sanfaçon, las torres Colseguros, la sede de salud de la Carrera 32, los colegios
// Agustín Nieto Caballero y San José, y las parroquias de San Alfonso y Santa María Soledad. También corrige las torres de apartamentos de
// la zona que salían vestidas de oficina. Medidas de la huella y de la aérea; lo que no se alcanza a ver va liso. Las piezas de dibujo son
// las de centroHitos.js. Ni un material nuevo.
import {taller,marco,fachada,P} from './centroHitos.js'
const {hypot,atan2,PI,max,min,round,floor,cos,sin,abs}=Math
const LAD='ladrilloFoto',vidrio='#3d4a50',oscuro='#26282a',tejaS='#a4543a'
const predios={
 '-2_29':[2217874947,2217874948,2217874944],'-3_29':[2217518592,2217518593,2217518594,2217518595,2217518596,2217518597,2217518598],'-3_30':[2217522688],
 '0_29':[2218563179],'-3_35':[2217543207],'2_32':[2219238924],'-1_29':[2218227200],
 '-3_32':[2217530884,2217530886],'-4_32':[2217166336],'-4_33':[2217170432,2217170433],'-3_33':[2217535012,2217534976],
 '1_34':[2218911233,2218911235,2218911236],'1_35':[2218915328,2218915329],'0_24':[2218542784],'-5_38':[2216822367,2216822368,2216822369,2216822370]
}
export const celdasSitios=[...Object.keys(predios),'-2_30','-1_28']
export const sustituye=(id,celda)=>predios[celda]?.includes(id)??false
// Torres de vivienda con uso de oficina en el catastro.
export const vivienda=new Set([2217907749,2218571277,2218243711,2217887274,2216420864,2218251880,2219238915,2219243008,2217862782,2217137780,2218550798,2218894937])
export const celdasVivienda=['-2_37','0_31','-1_33','-2_32','-6_31','-1_35','2_32','2_33','-2_26','-4_25','0_26','1_30']

// ---------- Piezas ----------
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const neg=v=>[-v[0],-v[1]]
export const orienta=(a,b)=>{const l=hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l];return marco(a,d,[-d[1],d[0]])}
// Las cuatro caras de una caja: norte (−v), sur (+v), oeste (−u) y este (+u), con t desde cero hasta su largo.
const caras=(F,u,v,w,d)=>({n:[fachada(P(F,u-w/2,v-d/2),F.ax,neg(F.ay)),w],s:[fachada(P(F,u-w/2,v+d/2),F.ax,F.ay),w],o:[fachada(P(F,u-w/2,v-d/2),F.ay,neg(F.ax)),d],e:[fachada(P(F,u+w/2,v-d/2),F.ay,F.ax),d]})
const serie=(L,paso,fn,borde=1)=>{const m=max(1,round((L-2*borde)/paso)),g=(L-2*borde)/m;for(let i=0;i<m;i++)fn(borde+(i+.5)*g,i,g)}
// De un cuadrilátero casi recto (NO, NE, SE, SO) a su marco y sus medidas.
const planta=q=>{const F=orienta(q[0],q[1]),w=hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),d=hypot(q[3][0]-q[0][0],q[3][1]-q[0][1]);return {F,u:w/2,v:d/2,w,d}}
const pies=(k,F,u,v,w,d)=>{const h=[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]].map(([a,b])=>k.altura(...P(F,u+a*w/2,v+b*d/2)));return [max(...h)+.12,min(...h)-.5]}
const ventana=(k,f,t,y,w,h,{c=vidrio,mc='#d8d3c6',tipo='recto',s=.05,cruz=false}={})=>{k.vano(f,t,y,w,h,s,c,mc,tipo,'glass');if(k.n===2&&cruz)k.panel(f,t-.03,t+.03,y,y+h,s+.04,'solid',mc)}
const polo=(c,r,n,g=0)=>Array.from({length:n},(_,i)=>{const t=g+i*2*PI/n;return [c[0]+r*cos(t),c[1]+r*sin(t)]})
const azar=(a,b=0)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}

// ---------- Torres de la Carrera 32 ----------
// [huella NO, NE, SE, SO según su propio eje, pisos]: las altas llevan damero; las barras, antepechos corridos.
const torres32={
 2217518596:[[[-661,7280.1],[-646.7,7283.9],[-654.2,7312.8],[-668.6,7309]],11],2217874948:[[[-649.1,7315.2],[-620.2,7322.7],[-624.3,7338.4],[-653.2,7330.8]],10],
 2217518593:[[[-676.5,7339],[-663.1,7342.5],[-670.7,7371.4],[-684,7367.9]],11],2217518598:[[[-663.6,7384.5],[-647.7,7388.7],[-655.3,7417.8],[-671.2,7413.6]],12],2217522688:[[[-699.6,7427.3],[-670.7,7434.9],[-674.5,7449.3],[-703.4,7441.7]],11],
 2217874947:[[[-619,7294.8],[-612.4,7296.4],[-619.8,7322.2],[-626,7320.6]],6],2217518592:[[[-663.9,7310.8],[-657.9,7312.4],[-665.5,7341.3],[-671.5,7339.7]],6],2217518594:[[[-679.3,7369.6],[-673.3,7371.3],[-688.7,7429.8],[-694.6,7428.2]],6],
 2217518595:[[[-661.5,7416.5],[-655.5,7418.2],[-664.4,7451.9],[-670.4,7450.3]],6],2217518597:[[[-650.7,7335.9],[-644.7,7337.5],[-657.3,7385.7],[-663.3,7384.1]],6]
}
const barraNorte=[[-646.1,7284],[-612.4,7292.9],[-613.8,7298.9],[-647.7,7290]]
const dy32=3.05
function* torre32(k,id){
 const [q,pisos]=torres32[id],{F,u,v,w,d}=planta(q),[y,yb]=pies(k,F,u,v,w,d),alta=pisos>8,H=pisos*dy32,gris=id===2217518598,n=k.n
 k.caja(F,u,v,w,d,yb,y+H,'solid',alta?'#a9aaa4':'#cfc6ac','solid',gris?'#8f9391':'#2f6a49')
 k.caja(F,u,v,w-.5,d-.5,y+H,y+H+.7,'solid','#b9bab5','solid',gris?'#8f9391':'#2f6a49')
 const C=caras(F,u,v,w,d)
 for(const c of ['n','s','o','e']){
  const [f,L]=C[c]
  if(alta&&L>10||alta&&n===2){
   const m=max(2,round((L-1.2)/2.9)),g=(L-1.2)/m
   if(!n){for(let i=1;i<pisos;i+=3)k.panel(f,.6,L-.6,y+i*dy32+.5,y+i*dy32+dy32,.05,'solid','#4c5459');continue}
   for(let i=1;i<pisos;i++)for(let j=0;j<m;j++){
    const a=.6+j*g,b=y+i*dy32
    // Ajedrez: panel claro y hueco con balcón se turnan de piso a piso.
    if((i+j)%2)k.panel(f,a,a+g,b,b+dy32-.12,.05,n===2?'glass':'solid','#5b6569');else if(n===2)k.panel(f,a,a+g,b,b+dy32-.12,.12,'solid',(i*7+j)%5?'#bcbcb6':'#a9acab')
    if(n===2&&(i+j)%2&&(i+j*3)%7===0)k.panel(f,a+g*.35,a+g*.75,b+.3,b+dy32-.5,.08,'solid','#8c959a')
   }
   k.panel(f,.6,L-.6,y+.3,y+dy32-.3,.05,n?'glass':'solid','#41494d')
   yield
  }else if(L>8){
   for(let i=0;i<pisos;i+=n?1:3){k.panel(f,.3,L-.3,y+i*dy32+1.05,y+i*dy32+dy32-.25,.04,n===2?'glass':'solid','#5b5a52');if(n)k.panel(f,0,L,y+i*dy32-.2,y+i*dy32+1.02,.35,'solid','#ddd4ba')}
   if(n===2)serie(L,3.4,t=>k.panel(f,t-.09,t+.09,y,y+H,.4,'solid','#bdb49b'))
  }
 }
 if(id===2217874947){
  const r=planta(barraNorte);k.caja(r.F,r.u,r.v,r.w,r.d,yb,y+H,'solid','#cfc6ac','solid','#2f6a49')
  for(const c of ['n','s']){const [f,L]=caras(r.F,r.u,r.v,r.w,r.d)[c];for(let i=0;i<pisos;i+=n?1:3){k.panel(f,.3,L-.3,y+i*dy32+1.05,y+i*dy32+dy32-.25,.04,n===2?'glass':'solid','#5b5a52');if(n)k.panel(f,0,L,y+i*dy32-.2,y+i*dy32+1.02,.35,'solid','#ddd4ba')}}
 }
}
// La explanada dura al frente, con listones de concreto y un mural en forma de hoja: facetas azules y una flor amarilla. Composición propia.
const explanada=[[-644,7338],[-630.5,7342],[-622,7344.5],[-533.6,7364.5],[-549.5,7437],[-558.6,7484],[-566,7489],[-600,7481.5],[-640,7463],[-664,7459.6],[-657.5,7419],[-649,7387]]
const hoja={c:[-591,7410],a:.23,L:46,W:27}
const dentroDe=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const enHoja=(t,s)=>{const w=hoja.W*(1-t*t)**.8;return [hoja.c[0]+cos(hoja.a)*s*w-sin(hoja.a)*t*hoja.L,hoja.c[1]+sin(hoja.a)*s*w+cos(hoja.a)*t*hoja.L]}
export const losaExplanada=.17
function* murales(k,id){
 if(!k.n)return
 const y=losaExplanada,piso=(q,h,c,m='solid')=>{const g=q.reduce((s,[x,z],i)=>{const [a,b]=q[(i+1)%q.length];return s+x*b-a*z},0)>0?[...q].reverse():q;for(let i=1;i+1<g.length;i++){const t=[g[0],g[i],g[i+1]];k.b.face(m,t.map(([x,z])=>[x,h+max(0,k.cotaSuelo(x,z)),z]),c,t.flatMap(([x,z])=>[(x%32)/2,(z%32)/2]))}}
 // Base pareja hasta el borde, en triángulos cortos que siguen el terreno; la pone la celda donde está el mural.
 if(id==='-2_29')for(const t of k.T.ShapeUtils.triangulateShape(explanada.map(q=>new k.T.Vector2(...q)),[])){const cola=[t.map(i=>explanada[i])];while(cola.length){const q=cola.pop(),L=q.map((a,i)=>hypot(a[0]-q[(i+1)%3][0],a[1]-q[(i+1)%3][1])),i=L.indexOf(max(...L));if(L[i]>(k.n===2?9:20)){const a=q[i],b=q[(i+1)%3],c=q[(i+2)%3],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];cola.push([a,m,c],[m,b,c])}else piso(q,y-.02,'#afc1ca','paving')}}
 yield
 // Listones: franjas claras y grises de lado a lado, cortadas a la explanada.
 const paso=k.n===2?4:8
 for(let i=0;i<Math.ceil(200/paso);i++)for(let j=0;j<Math.ceil(170/paso);j++){
  const q=[[0,0],[1,0],[1,1],[0,1]].map(([a,b])=>{const u=(i+a)*paso-100,v=(j+b)*paso-85;return [-600+cos(hoja.a)*u-sin(hoja.a)*v,7412+sin(hoja.a)*u+cos(hoja.a)*v]}),m=[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2]
  if(celdaDe(m)!==id||!q.every(p=>dentroDe(explanada,...p)))continue
  piso(q,y,['#b3c5ce','#bed0d9','#a7b8c1','#b9cbd4'][(j*3+floor(i/3)*(j%3))%4],'paving')
 }
 yield
 const N=k.n===2?22:10,M=k.n===2?10:5,azules=['#3f86b8','#5aa1cc','#2f6d9e','#86bfdd','#4a93c2','#a9d3e6']
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){
  const T=a=>-1+2*a/N,S=a=>-1+2*a/M,q=[enHoja(T(i),S(j)),enHoja(T(i),S(j+1)),enHoja(T(i+1),S(j+1)),enHoja(T(i+1),S(j))],m=[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2];if(celdaDe(m)!==id)continue
  const d=(i+j)%2,A=azules[floor(azar(i,j)*6)],B=azules[floor(azar(i+9,j+4)*6)];if(d){piso([q[0],q[1],q[2]],y+.055,A);piso([q[0],q[2],q[3]],y+.055,B)}else{piso([q[0],q[1],q[3]],y+.055,A);piso([q[1],q[2],q[3]],y+.055,B)}
 }
 // La flor: pétalos amarillos alrededor de un botón, y un tallo.
 const o=enHoja(-.05,.1),R=k.n===2?14:8
 if(celdaDe(o)===id)for(let i=0;i<R;i++){const a=i*2*PI/R,r=(i%2?11:14.5),p=(t,s)=>[o[0]+cos(t)*s,o[1]+sin(t)*s];piso([p(a,3.4),p(a+.17,r*.62),p(a,r),p(a-.17,r*.62)],y+.1,i%2?'#e2b93b':'#cfa02c')}
 if(celdaDe(o)===id){piso(polo(o,3.2,12),y+.12,'#8a6a24');for(let i=0;i<8;i++){const T=t=>[o[0]-5*t*t,o[1]+12+26*t],[a,b]=T(i/8),[c,e]=T((i+1)/8);piso([[a-1,b],[a+1,b],[c+1,e],[c-1,e]],y+.09,'#d9b33a')}}
 yield
}

// ---------- Plaza de las hierbas Samper Mendoza ----------
const naveS=planta([[-24,7226.4],[20.6,7253.6],[-4.6,7303.4],[-50.6,7276.4]])
const otrosS=[[planta([[-40.6,7292],[-30.4,7297.6],[-35.6,7307.4],[-46.4,7301.8]]),4.4,'#3c5a9c','#d8c9a8'],[planta([[-37,7299.4],[5.6,7321.6],[1.2,7331],[-41.6,7308.6]]),6,'#33539a','#b79a78'],[planta([[14.8,7296],[31,7304],[22.6,7319],[6.8,7311.2]]),4.6,'#5f7f63','#5c7a4c'],[planta([[23.6,7258.6],[48,7271.2],[41.4,7284],[17,7271.4]]),5.2,'#8d8a83','#5f7f4a'],[planta([[16.4,7273.6],[34.8,7283],[31.6,7299],[11.4,7288.8]]),5.6,'#d9d8d2','#9d4a3c']]
// Los dos frentes con toldo: hacia la Carrera 26 (oeste) y hacia la Calle 22B (norte). [cara, desde, hasta]
const toldosS=[['o',4,52],['n',5,47]]
const yS=k=>pies(k,naveS.F,naveS.u,naveS.v,naveS.w,naveS.d)
// Manojo de hojas en abanico desde un punto: cada una es un rombo que se abre hacia afuera, visto por los dos lados.
export function hojas(k,[x,z],y,{n=8,alto=.5,abre=.2,ancho=.06,colores,j=0}){
 for(let i=0;i<n;i++){
  const a=i*2.4+j,q=.55+.45*azar(j+i,7),r=abre*q*(i%3?1:.45),h=alto*(.75+.25*azar(i,j)),c=cos(a),s=sin(a),m=[x+c*r*.45,y+h*.55,z+s*r*.45],w=ancho*(.8+.4*azar(i,j+3))
  const p=[[x,y,z],[m[0]-s*w,m[1],m[2]+c*w],[x+c*r,y+h,z+s*r],[m[0]+s*w,m[1],m[2]-c*w]],col=colores[(i+j)%colores.length]
  k.poli('solid',col,p,[x-c*9,y+9,z-s*9]);k.poli('solid',col,p,[x+c*9,y-9,z+s*9])
 }
}
const verdes=['#5d8a45','#3f6f3a','#7c9a52','#4c7f5c','#8ba35e'],flores=['#e6c84a','#b48ac0','#e9e5d8','#d4715a']
// Un atado de hierba sobre la mesa; uno de cada tres trae flor.
function atado(k,p,y,j){
 k.caja(marco(p,[1,0],[0,1]),0,0,.09,.09,y,y+.16,'solid','#8a7a4a')
 hojas(k,p,y+.1,{n:7,alto:.42+azar(j,2)*.26,abre:.2,ancho:.055,j,colores:j%3?[verdes[j%5],verdes[(j+2)%5]]:[verdes[j%5],flores[floor(azar(j,5)*4)]]})
}
function* samper(k){
 const n=k.n,{F,u,v,w,d}=naveS,[y,yb]=yS(k),h=7.2,muro='#a3876a',verde='#5f8a78',claro='#8fd0cb'
 k.caja(F,u,v,w,d,yb,y+h,n===2?LAD:'solid',muro,null)
 // Dos cubiertas paralelas con la cumbrera de occidente a oriente; hacia el oriente las tejas claras dejan pasar la luz.
 for(const s of [.25,.75]){
  k.aguas(F,u,d*s,w,d/2,y+h,3.4,true,verde,muro,.5,'solid')
  if(n){const A=d/4,pend=3.4/A;for(let i=0;i<(n===2?7:4);i++)for(const l of [-1,1]){const a=w*(n===2?.36+.085*i:.4+.15*i),g=n===2?1.5:2.6,q=(t,r)=>{const p=P(F,a+t,d*s+l*r);return [p[0],y+h+3.4-r*pend+.06,p[1]]};k.poli('solid',claro,[q(0,1),q(g*2,1),q(g*2,A-1),q(0,A-1)],[P(F,a,d*s)[0],y,P(F,a,d*s)[1]])}}
 }
 yield
 const C=caras(F,u,v,w,d)
 for(const q of ['n','s','o','e']){
  const [f,L]=C[q];if(!n){k.panel(f,2,L-2,y+4.4,y+5.8,.05,'solid','#56544e');continue}
  // Ventanas altas de marco blanco y las puertas con la mercancía a la vista.
  serie(L,6.4,(t,i)=>{k.vano(f,t,y+4.5,2.2,1.5,.06,'#4e5a58','#e9e6dc','recto','glass');if(n===2)k.panel(f,t-.04,t+.04,y+4.5,y+6,.1,'solid','#e9e6dc')},1.6)
  if(q==='o'||q==='n')serie(L,9,t=>{k.panel(f,t-1.9,t+1.9,y,y+3.2,.05,'solid','#2f2d28');if(n===2)for(let j=0;j<7;j++)k.panel(f,t-1.7+j*.5,t-1.3+j*.5,y+.2+(j%2)*.5,y+1.3+(j%3)*.45,.07,'solid',['#4f7a3c','#6f9450','#38602f','#8aa35a','#b8a05a','#5d8a45','#7d5a8c'][j])},3)
  k.panel(f,0,L,y+h-.5,y+h,.12,'solid','#e4e0d4')
 }
 yield
 for(const [i,[r,H,techo,color]] of otrosS.entries()){
  const [a,b]=pies(k,r.F,r.u,r.v,r.w,r.d);k.caja(r.F,r.u,r.v,r.w,r.d,b,a+H,'solid',color,null)
  if(i===2)k.cuatroAguas(r.F,r.u,r.v,r.w,r.d,a+H,2.4,techo,.7);else k.aguas(r.F,r.u,r.v,r.w,r.d,a+H,1.3,r.w>r.d,techo,color,.5,'solid')
  if(!n)continue
  const D=caras(r.F,r.u,r.v,r.w,r.d)
  for(const q of ['n','s','o','e']){const [f,L]=D[q];if(L<4)continue;serie(L,i===1?4.2:3.6,(t,j)=>{
   if(i===1){for(const e of [.9,3.6])k.vano(f,t,a+e,2.4,1.4,.05,vidrio,'#d9d2c0','recto','glass')}
   else if(j%3===1)k.vano(f,t,a,1.7,2.5,.05,'#3a3430','#d9d2c0');else k.vano(f,t,a+1,1.5,1.3,.05,vidrio,'#d9d2c0','recto','glass')
  })}
  if(i===3&&n===2){ // Costado de la Carrera 25: muro verde con margaritas pintadas.
   for(const q of ['e','n']){const [f,L]=D[q];for(let j=0;j<4;j++){const t=L*(j+.5)/4,c=a+3.3+(j%2)*.5;for(let p=0;p<8;p++){const g=p*PI/4;k.plano(f,[[t,c],[t+cos(g-.25)*.55,c+sin(g-.25)*.55],[t+cos(g)*.8,c+sin(g)*.8],[t+cos(g+.25)*.55,c+sin(g+.25)*.55]],.08,'solid','#efece0')}k.disco(f,t,c,.24,.1,'solid','#dba73a',8)}}
  }
  yield
 }
 // Toldos de lona negra y blanca, con mesas de atados, matas en matera y costales.
 if(n)for(const [q,t0,t1] of toldosS){
  const [f]=C[q];let j=0
  for(let t=t0;t+4<t1;t+=5.2,j++){
   const a=k.en(f,t,.1),b=k.en(f,t+4.6,.1),c=k.en(f,t+4.6,2.5),e=k.en(f,t,2.5),col=['#3a3d40','#d9d7cf','#4a4e50','#4f7a55'][j%4],g=Math.max(k.altura(...c),k.altura(...e))
   const p=[[a[0],y+3.4,a[1]],[b[0],y+3.4,b[1]],[c[0],g+2.35,c[1]],[e[0],g+2.35,e[1]]];k.poli('solid',col,p,[a[0],y-9,a[1]]);if(n===2){k.poli('solid','#5f6163',p,[a[0],y+30,a[1]]);for(const r of [c,e])k.vara(r,k.altura(...r)-.1,g+2.4,.035,'#77746b')}
   if(n<2)continue
   const m=k.en(f,t+2.3,1.35),ym=k.altura(...m)+.19,G=marco(m,f.d,f.n);k.caja(G,0,0,4,1,ym+.62,ym+.72,'solid','#8a6d4a');for(const [x,z] of [[-1.8,-.4],[1.8,-.4],[1.8,.4],[-1.8,.4]])k.caja(G,x,z,.08,.08,ym,ym+.62,'solid','#6d563c',null)
   for(let i=0;i<9;i++)atado(k,P(G,-1.75+i*.44,(i%2?-.24:.2)),ym+.72,i+j*11)
   for(let i=0;i<4;i++){const r=P(G,-1.6+i*1.05,.95),h=k.altura(...r)+.19;k.tubo(...r,[[h,.13],[h+.24,.17]],6,'solid','#a35a3d',0);hojas(k,r,h+.2,{n:9,alto:.55,abre:.36,ancho:.08,j:i+j*5,colores:['#4c7f3e','#6d9a4a','#3f6f3a']})}
   if(j%3===2)yield
  }
 }
}

// ---------- Iglesia del Ricaurte ----------
// u va de occidente a oriente por la Calle 9 y v, hacia el sur. El frente mira a la Carrera 29.
const FI=orienta([-757.2,8798.4],[-703,8809.2]),cuerposI=[[33.6,13.4,43,26.6],[6.2,16.6,12,20],[52.6,27.6,5.2,5.2],[-1.6,20,4,13]]
// El patio angosto del norte: la medianera de los vecinos y el muro bajo que lo cierra hacia la Carrera 29.
const muroI=[[[-743.6,8797.6],[-702.2,8807.8],8.6],[[-702.2,8807.8],P(FI,55,.2),3]]
function* iglesia(k){
 const n=k.n,F=FI,[y,yb]=pies(k,F,28,14,56,28),L='#a4603f',crema='#d9c9a0',[a,b,w,d]=cuerposI[0],m=n===2?LAD:'solid'
 // Tres naves: la central asoma sobre las laterales con su franja de ventanas.
 k.caja(F,a,b,w,d,yb,y+7.6,m,L,null);k.caja(F,a,b,w,12,y+7.6,y+11.4,m,L,null)
 k.aguas(F,a,b,w,12.6,y+11.4,3.6,true,'#b04a36',L,.35,'solid')
 for(const s of [-1,1]){const p=(u,v,h)=>{const q=P(F,u,v);return [q[0],h,q[1]]};k.poli('solid','#ac4a38',[p(a-w/2,b+s*13.6,y+7.4),p(a+w/2,b+s*13.6,y+7.4),p(a+w/2,b+s*6,y+9.6),p(a-w/2,b+s*6,y+9.6)],p(a,b,y))}
 yield
 // Crucero ocre, más alto, con ventanitas de arco, y el muro pintado del costado occidental.
 for(const [a,b,h] of muroI){const G=orienta(a,b),l=hypot(b[0]-a[0],b[1]-a[1]);k.caja(G,l/2,.1,l,.2,min(k.altura(...a),k.altura(...b))-.5,y+h,'solid','#b7a68a')}
 const [,cr,to,mu]=cuerposI;k.caja(F,...cr,yb,y+14.4,'solid','#b98d3d',null);k.cuatroAguas(F,...cr,y+14.4,2.2,'#8a5a3a',.6)
 k.caja(F,...mu,yb,y+6.6,'solid','#3b3f63',null);k.aguas(F,...mu,y+6.6,2.6,false,'#6d4a3a','#3b3f63',.2,'solid')
 // Torre roja de la esquina, con campanario abierto y remate.
 k.caja(F,...to,yb,y+22,m,'#9c4a38');k.caja(F,to[0],to[1],4.2,4.2,y+22,y+25.4,m,'#a4513d');k.cuatroAguas(F,to[0],to[1],4.2,4.2,y+25.4,1.7,'#7d3d2e',.35);k.cruzEn(P(F,to[0],to[1]),y+27,1.5)
 yield
 if(!n)return
 const f=caras(F,a,b,w,d),t=caras(F,...to),c=caras(F,...cr),oc=caras(F,...mu).o
 // Frente: cinco costillas crema, el gran vitral partido y las puertas.
 const [e,E]=f.e;k.plano(e,[[E/2-6.6,y+7.6],[E/2+6.6,y+7.6],[E/2+6.6,y+11.2],[E/2,y+15.2],[E/2-6.6,y+11.2]],.12,m,L)
 for(let i=0;i<5;i++){const x=E/2-5+i*2.5,h=[4.6,6,6.8,6,4.6][i];k.vano(e,x,y+3.9,1.75,h-1,.2,'#3a4a5c',crema,'medio','glass');k.vano(e,x,y,1.75,2.9,.2,i===2?'#5a3a28':'#4a4038',crema)}
 for(let i=0;i<6;i++){const x=E/2-6.25+i*2.5,h=[8.2,11,13.6,13.6,11,8.2][i];k.bloque(e,x-.24,x+.24,yb,y+h,0,.55,'solid',crema)}
 k.panel(e,0,E,yb,y+1.3,.1,'cement','#c2a765')
 // Costados: contrafuertes de ladrillo, arcos y zócalo de piedra amarilla.
 for(const q of ['s','n']){const [g,G]=f[q];k.panel(g,0,G,yb,y+1.4,.08,'cement','#bfa364');serie(G,4.8,(x,i,p)=>{k.vano(g,x,y+3,1.3,2.5,.06,'#45535c',crema,'medio','glass');if(n===2)k.bloque(g,x+p/2-.35,x+p/2+.35,yb,y+6.6,0,.55,m,'#96543a');const v=q==='s'?6:-6,o=fachada(P(F,a-w/2,b+v),F.ax,q==='s'?F.ay:neg(F.ay));k.vano(o,x,y+9.7,1,.95,.05,'#45535c',crema,'medio','glass')},.6)}
 for(const q of ['n','s','o','e']){const [g,G]=c[q];serie(G,2.3,x=>k.vano(g,x,y+11.6,.8,1.2,.05,oscuro,'#e0bd72','medio'),1.6);const [h]=t[q];k.vano(h,2.6,y+17.6,1.5,2.6,.05,oscuro,crema,'medio');k.panel(h,0,5.2,y+15.6,y+16,.16,'solid',crema);k.panel(h,0,5.2,y+21.4,y+22,.2,'solid',crema);k.vano(caras(F,to[0],to[1],4.2,4.2)[q][0],2.1,y+22.8,1.2,1.4,.05,oscuro,crema,'medio')}
 // Mural del muro occidental: planos de color, composición propia.
 {const [g,G]=oc,col=['#4e6fb0','#7b4a96','#d8a23e','#2f8f96','#c25a78','#e7dfc6'];for(let i=0;i<9;i++){const x=G*(i+.2)/9.4,h=y+.4+azar(i,3)*3.4;k.plano(g,[[x,h],[x+G/8,h+.7],[x+G/9,h+2.4],[x+.3,h+1.7]],.04+i*.004,'solid',col[i%6])}k.disco(g,G*.42,y+3.4,1.5,.09,'solid','#e3b84a',14);k.disco(g,G*.42,y+3.4,1.05,.1,'solid','#7b3f6e',14)}
}

// ---------- Convento de Sanfaçon ----------
const FS=marco([471,7965.5],[.991,.134],[-.134,.991]) // eje de la capilla, del ábside a la portada
// Crujías de teja [esquinas, altura de muro, alza]: rodean la capilla y cierran los patios. Al norte siguen los claustros de calle19.js.
const crujias=[
 [[[432.6,7952],[443.6,7953.6],[430.8,8050],[420.4,8048.6]],8,2.4],[[[403.6,7953.6],[431,7957.4],[428.6,7977.6],[401.4,7973.6]],6.4,2.6],[[[395.8,8017.6],[404.2,8018.8],[400,8047.4],[391.6,8046.2]],5.8,2],[[[400.8,8036],[417.6,8038.4],[416.2,8049.2],[399.2,8046.8]],6,2],
 [[[484,7979.4],[531.2,7985.6],[530.4,7991.6],[483.2,7985.4]],8.4,1.6],[[[515.6,7987],[531.2,7989.2],[523.8,8031.4],[508.4,8029.2]],8.4,2.8],[[[480,7984.4],[494.8,7986.4],[488.4,8028],[473.6,8026]],8.4,2.8],[[[488.4,8016.6],[525.8,8021.8],[523.8,8032.2],[486.8,8027.2]],8.4,2.4],
 [[[446,7988.4],[455.6,7989.8],[451,8022.4],[441.4,8021]],7,2.3],[[[443.4,8024],[473.6,8028.4],[471.6,8042.4],[441.4,8038]],7,2.6]
].map(([q,h,a])=>[planta(q),h,a])
const gimnasios=[[planta([[391.8,8052.6],[427.6,8057.8],[423.6,8084],[387.8,8078.8]]),7,'#8d3f39','#c9b79c'],[planta([[456.4,8043.4],[488,8047.8],[486.4,8058],[454.8,8053.6]]),5.4,'#e2e3df','#d5cdb9']]
const capilla=[[36,0,64,11],[36,0,60,18.6],[13.5,0,10,23],[69,-6.6,5.6,5.6],[69,6.6,5.6,5.6]]
function* sanfacon(k){
 const n=k.n,muro='#dccfae',piedra='#d8d2c2',F=FS
 for(const [i,[r,h,al]] of crujias.entries()){
  const [y,yb]=pies(k,r.F,r.u,r.v,r.w,r.d);k.caja(r.F,r.u,r.v,r.w,r.d,yb,y+h,'solid',muro,null);k.cuatroAguas(r.F,r.u,r.v,r.w,r.d,y+h,al,tejaS,.55)
  if(!n)continue
  const C=caras(r.F,r.u,r.v,r.w,r.d)
  for(const q of ['n','s','o','e']){const [f,L]=C[q];if(L<9||q==='n'||q==='s'&&r.w<r.d)continue
   k.panel(f,0,L,yb,y+.8,.05,'solid','#9c5a45');serie(L,n===2?3.7:5.6,t=>{for(const e of h>7?[1.2,5]:[1.6])k.vano(f,t,y+e,1.15,1.9,.05,vidrio,'#efe7d2',e<2&&h>7?'medio':'recto','glass')})}
  if(i%3===2)yield
 }
 for(const [r,h,t,c] of gimnasios){
  const [y,yb]=pies(k,r.F,r.u,r.v,r.w,r.d);k.caja(r.F,r.u,r.v,r.w,r.d,yb,y+h,'solid',c,null)
  // Cubierta en arco, con la cumbrera a lo largo.
  const N=n===2?8:4,p=i=>{const s=-1+2*i/N;return [s*(r.d/2+.4),y+h+3*(1-s*s)]},at=(u,v,z)=>{const q=P(r.F,u,r.v+v);return [q[0],z,q[1]]}
  for(let i=0;i<N;i++){const [a,b]=p(i),[e,g]=p(i+1);k.poli('solid',t,[at(-.4,a,b),at(r.w+.4,a,b),at(r.w+.4,e,g),at(-.4,e,g)],at(r.w/2,0,y));for(const u of [0,r.w])k.poli('solid',c,[at(u,a,y+h),at(u,e,y+h),at(u,e,g),at(u,a,b)],at(r.w/2,0,y+h))}
  if(n)for(const q of ['s','n','e']){const [f,L]=caras(r.F,r.u,r.v,r.w,r.d)[q];serie(L,5,x=>k.vano(f,x,y+h-2,2.6,1.2,.05,vidrio,'#efe7d2','recto','glass'))}
 }
 yield
 // Capilla de nave alta con techo gris azulado, contrafuertes con pináculo y portada de dos torres.
 const [y,yb]=pies(k,F,36,0,70,20),az='#6f8493',gris='#c9c2b1'
 k.caja(F,36,0,60,18.6,yb,y+8,'solid',piedra,null);k.caja(F,36,0,64,11,y+8,y+15,'solid',piedra,null);k.aguas(F,36,0,64,11,y+15,5.2,true,az,piedra,.3,'solid')
 for(const s of [-1,1]){const p=(u,v,h)=>{const q=P(F,u,v);return [q[0],h,q[1]]};k.poli('solid','#7d8f9a',[p(6,s*9.6,y+7.8),p(66,s*9.6,y+7.8),p(66,s*5.5,y+10.6),p(6,s*5.5,y+10.6)],p(36,0,y))}
 k.caja(F,13.5,0,10,23,yb,y+13,'solid',piedra,null);k.aguas(F,13.5,0,10,23,y+13,4.6,false,az,piedra,.3,'solid')
 {const c=P(F,4,0);k.tubo(...c,[[yb,5.4],[y+13,5.4],[y+17.6,.01]],n===2?10:6,'solid',[piedra,az],PI/10)}
 yield
 for(const s of [-1,1]){
  k.caja(F,69,s*6.6,5.6,5.6,yb,y+19,'solid',piedra);const c=P(F,69,s*6.6);k.tubo(...c,[[y+19,2.7],[y+22.6,2.7],[y+22.6,3],[y+23,3],[y+23,2.4],[y+31,.01]],8,'solid',[az,piedra,gris,gris,gris],PI/8);k.cruzEn(c,y+30.8,1.3)
  if(n)for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.tubo(...P(F,69+a*2.5,s*6.6+b*2.5),[[y+19,.38],[y+20.6,.38],[y+22.4,.01]],n===2?6:4,'solid',gris)
 }
 k.caja(F,69.6,0,4,7.8,yb,y+15.4,'solid',piedra);k.aguas(F,69.6,0,4,7.8,y+15.4,4.2,true,az,piedra,.1,'solid')
 if(!n)return
 yield
 const e=fachada(P(F,71.6,-9.4),F.ay,F.ax),x0=9.4
 k.vano(e,x0,y,2.6,3.6,.12,'#5a3a26',gris,'ojival');k.disco(e,x0,y+10,1.9,.1,'solid',gris,16);k.disco(e,x0,y+10,1.5,.14,'glass','#4a5f7a',16)
 const t=fachada(P(F,71.8,-9.4),F.ay,F.ax);for(const s of [-6.6,6.6]){k.vano(t,x0+s,y+.2,1.4,2.8,.06,'#5a3a26',gris,'ojival');for(const h of [7,13.6])k.vano(t,x0+s,y+h,1.2,3,.06,h>9?oscuro:'#4a5f7a',gris,'ojival')}
 for(const h of [5.6,11.8,18.6])for(const s of [-6.6,6.6])k.bloque(t,x0+s-3,x0+s+3,y+h,y+h+.35,-.1,.28,'solid',gris)
 for(const s of [-1,1]){
  const g=fachada(P(F,20,s*9.3),F.ax,s>0?F.ay:neg(F.ay)),o=fachada(P(F,20,s*5.5),F.ax,s>0?F.ay:neg(F.ay))
  for(let i=0;i<8;i++){const u=2.6+i*5.6;k.vano(g,u,y+2.4,1.2,2.6,.06,'#4a5f7a',gris,'ojival','glass');k.vano(o,u,y+11,1.2,1.7,.06,'#4a5f7a',gris,'ojival','glass');if(n===2){k.bloque(g,u+2.4,u+3.1,yb,y+9.6,0,.9,'solid',gris);const c=k.en(g,u+2.75,.45);k.tubo(...c,[[y+9.6,.4],[y+11.8,.01]],4,'solid',gris,PI/4)}}
  k.vano(fachada(P(F,8.5,s*11.5),F.ax,s>0?F.ay:neg(F.ay)),5,y+4,2.4,4.4,.06,'#4a5f7a',gris,'ojival','glass')
 }
}

// ---------- Torres Colseguros ----------
const colseguros={2217874944:[[[-407.4,7191.3],[-391.6,7195],[-407.2,7268.2],[-422.4,7264.8]]],2218227200:[[[-356,7146.8],[-340.4,7150.4],[-356.2,7223.8],[-371.2,7220.4]]]}
const zocaloC=[planta([[-385.5,7191.8],[-364.6,7196.4],[-370,7220.6],[-390.9,7215.8]]),4]
function* torreColseguros(k,id){
 const {F,u,v,w,d}=planta(colseguros[id][0]),[y,yb]=pies(k,F,u,v,w,d),n=k.n,dy=2.75,pisos=12,H=pisos*dy,c='#8d5743',m=n===2?LAD:'solid'
 k.caja(F,u,v,w,d,yb,y+H,m,c,'cement','#8b8b87');k.caja(F,u,v,w-9,20,y+H,y+H+3.2,m,c)
 const C=caras(F,u,v,w,d)
 for(const q of ['o','e']){
  const [f,L]=C[q];if(!n){for(let i=0;i<pisos;i+=2)k.panel(f,1,L-1,y+i*dy+1,y+i*dy+2.3,.05,'solid','#565050');continue}
  // Ocho apartamentos por piso: ventana ancha, ventana chica y balcón de concreto que se corre un módulo cada dos pisos.
  serie(L,n===2?4.7:9.4,(t,j,g)=>{for(let i=1;i<pisos;i++){
   k.vano(f,t-g*.2,y+i*dy+.95,g*.36,1.35,.05,'#4a575d',n===2?'#cfc4b0':null,'recto','glass')
   if(n===2){if((j+floor(i/2))%4===0){k.bloque(f,t+g*.02,t+g*.46,y+i*dy-.1,y+i*dy+.95,0,.95,'solid','#a99e8c');k.panel(f,t+g*.06,t+g*.42,y+i*dy+.95,y+i*dy+2.4,.05,'glass','#3a4347')}else k.vano(f,t+g*.26,y+i*dy+1.2,.8,1,.05,'#4a575d','#cfc4b0','recto','glass')}
  }},.4)
  k.panel(f,.4,L-.4,y+.2,y+2.4,.05,'glass','#414a4e');k.panel(f,0,L,y+dy-.3,y+dy,.2,'solid','#b3a895')
  yield
 }
 // Testeros: franja vertical clara con los corredores.
 for(const q of ['n','s']){const [f,L]=C[q];k.panel(f,L/2-1.6,L/2+1.6,y,y+H,.08,'solid','#c4b89c');if(n)for(let i=1;i<pisos;i++)k.panel(f,L/2-1.2,L/2+1.2,y+i*dy+.9,y+i*dy+2.2,.11,'glass','#4a575d')}
 if(id===2218227200){const [r,h]=zocaloC,[a,b]=pies(k,r.F,r.u,r.v,r.w,r.d);k.caja(r.F,r.u,r.v,r.w,r.d,b,a+h,m,c,'cement','#96948f');if(n)for(const q of ['s','n']){const [f,L]=caras(r.F,r.u,r.v,r.w,r.d)[q];serie(L,4,t=>k.vano(f,t,a+.9,2.4,1.9,.05,vidrio,'#cfc4b0','recto','glass'))}}
}

// ---------- Sede de salud de la Carrera 32 ----------
const pabellones={
 2217530886:[[[[-877,8168.4],[-834.4,8179.6],[-840.4,8202],[-882.8,8190.6]],7.4,2.6],[[[-882.4,8190.8],[-846.4,8200.6],[-851.6,8220],[-888,8212]],6.4,2.4]],2217530884:[[[[-897,8146],[-881.8,8149.7],[-884,8158.3],[-899.1,8154.5]],4.6,1.8]],
 2217166336:[[[[-909,8143],[-901,8145],[-912.9,8194],[-921.6,8191.8]],5.4,2]],2217170432:[[[[-924.6,8204],[-919.4,8205.4],[-924.4,8221.4],[-930,8222.4]],5,1.6],[[[-929,8216.4],[-901.6,8223.6],[-902.6,8230],[-930.1,8222.7]],5,1.8],[[[-903.9,8200.9],[-895.2,8203.4],[-902.4,8229.6],[-909.6,8221]],5,1.6]],
 2217535012:[[[[-825.6,8181.7],[-815.3,8184.4],[-829.8,8239],[-840.2,8236.2]],6.4,0],[[[-850.4,8221.1],[-836.8,8224.6],[-839.6,8236.4],[-853.4,8232.8]],6.4,0]]
}
const kiosco=[-905.4,8328.2],muroSalud=[[-940.6,8266],[-963.6,8352],[-964.6,8362],[-962,8371],[-897,8390],[-880,8394.4],[-873.4,8391],[-869.6,8383],[-837.6,8260]]
function* salud(k,id){
 const n=k.n
 if(id===2217170433){
  // Kiosco de planta octogonal con cubierta azul gris en dos aguas de luz.
  const [x,z]=kiosco,y=k.altura(x,z)+.25;k.tubo(x,z,[[y-.8,10.4],[y,10.4],[y,.01]],n===2?16:8,'cement','#b8b2a4',PI/8)
  for(let i=0;i<8;i++){const a=PI/8+i*PI/4,q=[x+cos(a)*7.4,z+sin(a)*7.4];if(n)k.vara(q,y,y+3.6,.14,'#e6e2d6')}
  k.tubo(x,z,[[y+3.5,8.6],[y+3.8,8.6],[y+6.4,3.4],[y+7.6,3.4],[y+9.4,.01]],8,'solid',['#7d93a6','#e6e2d6','#8298ab','#dfe3e4','#8298ab'],PI/8);return
 }
 for(const [q,h,al] of pabellones[id]){
  const {F,u,v,w,d}=planta(q),[y,yb]=pies(k,F,u,v,w,d),blanco='#ece8de'
  k.caja(F,u,v,w,d,yb,y+h,'solid',al?blanco:'#cfd0c4',al?null:'solid','#5f7d68');if(al)k.cuatroAguas(F,u,v,w,d,y+h,al,'#c06a3c',.5)
  if(!n)continue
  const C=caras(F,u,v,w,d);for(const e of ['n','s','o','e']){const [f,L]=C[e];if(L<7)continue;k.panel(f,0,L,yb,y+.9,.05,'solid','#b5673f');serie(L,n===2?3.3:5,(t,i)=>{for(const p of h>6?[1.3,4.4]:[1.3])k.vano(f,t,y+p,1.4,1.5,.05,vidrio,'#cfc8b8','recto','glass')})}
  yield
 }
}
// Muro blanco pintado que rodea el jardín, por la celda del punto medio de cada tramo.
const tramosDe=(l,paso)=>l.slice(1).flatMap((b,i)=>{const a=l[i],L=hypot(b[0]-a[0],b[1]-a[1]),m=max(1,round(L/paso));return Array.from({length:m},(_,j)=>[[a[0]+(b[0]-a[0])*j/m,a[1]+(b[1]-a[1])*j/m],[a[0]+(b[0]-a[0])*(j+1)/m,a[1]+(b[1]-a[1])*(j+1)/m]])})
const muroPintado=(k,a,b,H,j,base='#e2ddd0')=>{
 const F=orienta(a,b),L=hypot(b[0]-a[0],b[1]-a[1]),y=max(k.altura(...a),k.altura(...b)),z=min(k.altura(...a),k.altura(...b))-.4;k.caja(F,L/2,0,L+.02,.28,z,y+H,'solid',base)
 if(k.n<2)return
 // Un muralista cada cuatro tramos: fondo oscuro, ondas de color que siguen de un tramo al otro y discos con su aro. Sin letras.
 const paletas=[['#26303a','#c9603a','#d9a441','#e4dccb','#2f7f8c'],['#33304a','#8a5a94','#3f8f9a','#e0c27a','#b8475a'],['#1f2a2a','#4f8a5c','#c9b458','#d8d4c6','#a8483e'],['#2a2d33','#8f9698','#d9762f','#e6e2d8','#54616b']],N=6
 for(const s of [-1,1]){
  const f=s>0?fachada(P(F,0,.14),F.ax,F.ay):fachada(P(F,0,-.14),F.ax,neg(F.ay)),C=paletas[floor(j/4+(s>0?0:2))%4],h=H-.35,o=(t,q)=>y+.1+h*(.14+q*.2+.09*sin((j*L+t)*.55+q*1.7)+.05*sin((j*L+t)*1.3+q))
  k.panel(f,0,L,y,y+H-.12,.01,'solid',C[0])
  for(let q=0;q<3;q++)for(let i=0;i<N;i++){const a=L*i/N,b=L*(i+1)/N;k.plano(f,[[a,o(a,q)],[b,o(b,q)],[b,o(b,q)+h*.13],[a,o(a,q)+h*.13]],.014+q*.004,'solid',C[1+(q+j)%4])}
  for(let i=0;i<2;i++){const t=L*(.2+i*.5+.18*azar(j,i+s)),r=.38+.32*azar(j+i,3),c=y+H*(.42+.22*azar(i,j));k.disco(f,t,c,r,.027,'solid',C[1+(i+j*2)%4],12);k.disco(f,t,c,r*.62,.032,'solid',C[0],10);k.disco(f,t,c,r*.34,.037,'solid',C[1+(i+j*2+2)%4],8)}
 }
}
const tramosSalud=tramosDe(muroSalud,9)

// ---------- Colegio San José del Ricaurte ----------
// Cuatro cuerpos de cinco pisos alrededor del patio naranja, el gimnasio de cubierta crema al norte y la terraza de equipos. Los aleros
// corridos se leen en la aérea; el resto del frente es supuesto.
const cuerposJ=[[[[-636,8321.4],[-605.2,8329.1],[-607.4,8339.6],[-640,8332]],5],[[[-619.4,8337.2],[-607.2,8339.8],[-614.6,8376],[-626.8,8373.5]],5],[[[-663.6,8365.8],[-618.6,8375.2],[-622,8392.6],[-667.6,8383]],4],[[[-667.9,8383.2],[-658.4,8385.2],[-674.8,8449.4],[-684.2,8447.4]],5],[[[-629,8391],[-618.2,8393.2],[-630.2,8453.2],[-641,8451]],5],[[[-673,8440.6],[-640.4,8447.2],[-642.2,8456],[-675,8449.4]],3]].map(([q,p])=>[planta(q),p])
const gimJ=planta([[-641.2,8332.4],[-619.8,8337.2],[-627.2,8373],[-649,8368.2]])
function* sanJose(k){
 const n=k.n,dy=3.25
 for(const [i,[r,pisos]] of cuerposJ.entries()){
  const [y,yb]=pies(k,r.F,r.u,r.v,r.w,r.d),H=pisos*dy;k.caja(r.F,r.u,r.v,r.w,r.d,yb,y+H,'solid','#d8d3c4','solid',i===2?'#b9bbb8':'#dfe1de')
  for(const e of ['n','s','o','e']){const [f,L]=caras(r.F,r.u,r.v,r.w,r.d)[e];if(L<12)continue
   for(let j=0;j<pisos;j+=n?1:2){k.panel(f,.4,L-.4,y+j*dy+1.05,y+j*dy+2.75,.04,n===2?'glass':'solid','#47545a');if(n===2)k.bloque(f,0,L,y+j*dy+2.95,y+j*dy+3.12,0,.75,'solid','#eceadf');else if(n)k.panel(f,0,L,y+j*dy+2.8,y+j*dy+3.2,.3,'solid','#eceadf')}
   if(n===2)serie(L,3.1,t=>k.panel(f,t-.07,t+.07,y+.2,y+H-.3,.07,'solid','#d8d3c4'))}
  if(i===2&&n===2)for(let a=0;a<3;a++)for(let b=0;b<8;b++)k.caja(r.F,6+b*4.7,4+a*4.6,1.6,1.1,y+H,y+H+1,'solid','#e3e5e3')
  if(i%2)yield
 }
 const {F,u,v,w,d}=gimJ,[y,yb]=pies(k,F,u,v,w,d);k.caja(F,u,v,w,d,yb,y+9,'solid','#cfc8b4',null);k.aguas(F,u,v,w-.4,d-.4,y+9,2.6,false,'#e6dcbc','#cfc8b4',0,'solid')
}

// ---------- San Alfonso María de Ligorio ----------
// u corre del costado de la Calle 40 a la portada, sobre el parque lineal de la Carrera 28; v, hacia el suroriente. El frente es aproximado.
const FA=orienta([-45.5,6139],[-7.1,6099]),cuerposA=[[29,7.6,45,14.6],[3.2,17.6,5.8,34],[25,26,34,19],[47.6,25,8,20],[48.6,17.6,4.6,4.6]]
function* alfonso(k){
 const n=k.n,F=FA,[y,yb]=pies(k,F,27,17,54,34),ladr='#b98d68',crema='#e6ddc8',m=n===2?LAD:'solid',[na,ba,co,te,to]=cuerposA
 k.caja(F,...na,yb,y+10.4,m,ladr,null);k.aguas(F,...na,y+10.4,4.4,true,'#b0573a',ladr,.5)
 k.caja(F,...ba,yb,y+8,'solid',crema,'solid','#5f8481');k.caja(F,...co,yb,y+9,'solid','#ece9df','solid','#e4e4de');k.caja(F,...te,yb,y+4.4,m,ladr,'cement','#a7aaa8')
 yield
 k.caja(F,...to,yb,y+18,m,ladr);k.tubo(...P(F,to[0],to[1]),[[y+18,2.1],[y+20.6,2.1],[y+20.6,2.5],[y+21,2.5],[y+22.6,1.7],[y+23.6,.5],[y+24.6,.01]],n===2?10:6,'solid',[crema,crema,crema,'#7f8a8c','#7f8a8c','#7f8a8c']);k.cruzEn(P(F,to[0],to[1]),y+24.4,1.2)
 if(!n)return
 // Patios del convento: dos claraboyas oscuras sobre la placa blanca.
 for(const u of [17,34])k.caja(F,u,co[1],9,8,y+9,y+9.15,'glass','#3b474b')
 const e=caras(F,...na).e;k.plano(e[0],[[.4,y+10.4],[e[1]-.4,y+10.4],[e[1]/2,y+14.4]],.06,m,ladr)
 k.vano(e[0],e[1]/2,y,3,3.8,.1,'#5a3a28',crema,'medio');k.disco(e[0],e[1]/2,y+8.6,1.7,.1,'solid',crema,16);k.disco(e[0],e[1]/2,y+8.6,1.35,.14,'glass','#45556a',16);for(const t of [2.6,e[1]-2.6])k.vano(e[0],t,y+3,1.1,4,.08,'#45556a',crema,'medio','glass')
 for(const t of [.5,e[1]-.5])k.bloque(e[0],t-.4,t+.4,yb,y+10.6,0,.35,'solid',crema)
 const c=caras(F,...na).n;serie(c[1],5.2,t=>k.vano(c[0],t,y+5.2,1.3,2.6,.06,'#45556a',crema,'medio','glass'))
 for(const [q,l] of [[ba,'o'],[co,'s'],[te,'e'],[te,'s'],[ba,'s']]){const [f,L]=caras(F,...q)[l];serie(L,3.4,t=>{for(const h of q===te?[1.1]:[1.2,4.8])k.vano(f,t,y+h,1.5,1.7,.05,vidrio,'#cfc8b8','recto','glass')},.6)}
 for(const l of ['n','s','o','e'])k.vano(caras(F,...to)[l][0],2.3,y+13.6,1.3,2.6,.06,oscuro,crema,'medio')
}

// ---------- Santa María Soledad y la Alcaldía Local de Puente Aranda ----------
// Templo bajo de cubierta roja en facetas, con un quiebre menor hacia la carrera y su torre blanca; al lado, la L de teja de la alcaldía.
const templo=[[-1385.6,9511.6],[-1372,9509.6],[-1363,9525.6],[-1375.6,9533.8],[-1384,9531.4],[-1387.4,9523]],capillaS=[[-1364,9513.6],[-1354,9514.6],[-1346.4,9520],[-1348.6,9526],[-1358,9525.6],[-1364.8,9521]],torreS=[-1357.6,9538.4]
const alcaldia=[[[[-1366.6,9548.6],[-1353.4,9551.2],[-1360.8,9584.6],[-1373.6,9581.8]],6.6,2.6],[[[-1396.4,9565.6],[-1370.6,9570.6],[-1373,9582],[-1398.8,9577]],6.6,2.6]]
function* soledad(k,id){
 const n=k.n
 if(id===2216822368){
  for(const [q,h,al] of alcaldia){const {F,u,v,w,d}=planta(q),[y,yb]=pies(k,F,u,v,w,d);k.caja(F,u,v,w,d,yb,y+h,n===2?LAD:'solid','#b07a58',null);k.cuatroAguas(F,u,v,w,d,y+h,al,'#b5603c',.7)
   if(n)for(const e of ['n','s','o','e']){const [f,L]=caras(F,u,v,w,d)[e];if(L<8)continue;serie(L,n===2?3:5,t=>{for(const p of [1,4])k.vano(f,t,y+p,1.7,1.5,.05,vidrio,'#e4dcc8','recto','glass')});k.panel(f,0,L,y+3.2,y+3.5,.08,'solid','#e4dcc8')}
   yield}
  return
 }
 if(id===2216822370){const [x,z]=torreS,y=k.altura(x,z);k.tubo(x,z,[[y-.4,1.7],[y+13,1.1],[y+13,1.4],[y+13.4,1.4],[y+16,.01]],n===2?6:4,'solid',['#a4453a','#ece8de','#ece8de','#ece8de','#a4453a']);k.cruzEn(torreS,y+15.8,1.3);return}
 const p=id===2216822367?templo:capillaS,c=[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length],y=max(...p.map(q=>k.altura(...q)))+.15,yb=min(...p.map(q=>k.altura(...q)))-.5,h=id===2216822367?5:4,al=id===2216822367?7.4:3.6
 k.prisma(p,yb,y+h,n===2?LAD:'solid','#b3825f',null)
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],f=q=>[c[0]+(q[0]-c[0])*1.1,y+h-.3,c[1]+(q[1]-c[1])*1.1];k.poli('solid',i%2?'#a8443a':'#b54f42',[f(a),f(b),[c[0],y+h+al,c[1]]],[c[0],y-5,c[1]])
  if(!n)continue
  const F=orienta(a,b),L=hypot(b[0]-a[0],b[1]-a[1]),g=fachada(a,F.ax,neg(F.ay));k.panel(g,1,L-1,y+h-1.7,y+h-.5,.06,'glass','#4a5f7a');if(n===2)serie(L,2.4,t=>k.panel(g,t-.06,t+.06,y+h-1.7,y+h-.5,.09,'solid','#e4dcc8'));if(id===2216822369&&i===2)k.vano(g,L/2,y,2.2,2.5,.08,'#5a3a28','#e4dcc8')}
}

// ---------- Colegio Agustín Nieto Caballero ----------
const alasN={
 2218911233:[[[[294,8656.9],[361.4,8665.2],[359.8,8678.7],[292.2,8670.4]],7.6,3]],2218911236:[[[[303.4,8667.9],[315.8,8669.5],[307.6,8736.3],[295.2,8734.7]],7.6,2.8]],2218911235:[[[[345.6,8679.6],[359.6,8681.4],[353.4,8733.4],[339.2,8731.6]],7.6,2.8],[[[315.4,8697.4],[343,8700.8],[341.6,8712],[314.2,8708.8]],6.4,2.4]],
 2218915328:[[[[283,8736.4],[318,8740.6],[317,8748.2],[282.2,8744]],6.4,2]],2218915329:[[[[318,8737.4],[353,8741.6],[351.2,8751.2],[317,8747.4]],7.6,2.4]]
}
const muroN=[[[277,8658.2],[250.6,8655.4],[248.8,8669]],[[247.4,8683],[240.8,8737.2],[280.6,8742]]]
function* nieto(k,id){
 for(const [q,h,al] of alasN[id]){
  const {F,u,v,w,d}=planta(q),[y,yb]=pies(k,F,u,v,w,d);k.caja(F,u,v,w,d,yb,y+h,'solid','#e6e0cf',null);k.cuatroAguas(F,u,v,w,d,y+h,al,'#7c4a36',.7)
  if(!k.n)continue
  const C=caras(F,u,v,w,d);for(const e of ['n','s','o','e']){const [f,L]=C[e];if(L<6)continue;k.panel(f,0,L,yb,y+1,.05,'solid','#8c4b3a')
   serie(L,k.n===2?3.2:5,t=>{for(const p of h>7?[1.2,4.7]:[1.4])k.vano(f,t,y+p,1.5,1.9,.05,vidrio,'#8c4b3a','recto','glass');if(k.n===2)k.panel(f,t-.03,t+.03,y+1.2,y+3.1,.1,'solid','#e6e0cf')});if(h>7)k.panel(f,0,L,y+3.75,y+4,.1,'solid','#8c4b3a')}
  yield
 }
}
const tramosN=muroN.flatMap(l=>tramosDe(l,8))

const deTorre32=id=>id in torres32
export function* dibujar(b,t,n,d,altura,T){
 const l=predios[t.id]??[],k=taller(b,altura,T,n);k.b=b;k.T=T
 // Cuánto sube la malla gruesa del suelo sobre la cota fina: el piso pintado no puede quedar por debajo.
 k.cotaSuelo=(x,z)=>{const s=4,u=floor((x+128)/s)*s-128,v=floor((z+243)/s)*s-243,a=(x-u)/s,e=(z-v)/s,h=altura(u,v),q=altura(u+s,v+s);return (a>e?h*(1-a)+altura(u+s,v)*(a-e)+q*e:h*(1-e)+altura(u,v+s)*(e-a)+q*a)-altura(x,z)}
 for(const id of l){
  if(deTorre32(id))yield* torre32(k,id);else if(id===2218563179)yield* samper(k)
  else if(id===2217543207)yield* iglesia(k);else if(id===2219238924)yield* sanfacon(k);else if(id in colseguros)yield* torreColseguros(k,id);else if(id in pabellones||id===2217170433)yield* salud(k,id);else if(id in alasN)yield* nieto(k,id);else if(id===2218542784)yield* alfonso(k);else if(id===2217534976)yield* sanJose(k);else if(t.id==='-5_38')yield* soledad(k,id)
  yield
 }
 if(/^-[23]_(29|30)$/.test(t.id))yield* murales(k,t.id)
 if(n){let j=0;for(const [l,H] of [[tramosSalud,2.7],[tramosN,2.6]])for(const [a,c] of l)if(celdaDe([(a[0]+c[0])/2,(a[1]+c[1])/2])===t.id){muroPintado(k,a,c,H,j++);if(j%6===5)yield}}
}
// ---------- Lo que choca ----------
const caja=(F,u,v,w,d)=>[P(F,u-w/2,v-d/2),P(F,u+w/2,v-d/2),P(F,u+w/2,v+d/2),P(F,u-w/2,v+d/2)],deP=r=>caja(r.F,r.u,r.v,r.w,r.d),deQ=q=>deP(planta(q)) // el rectángulo que se dibuja, no el cuadrilátero del que sale
const huellas=new Map([
 ...Object.entries(torres32).map(([id,[q]])=>[+id,(+id===2217874947?[q,barraNorte]:[q]).map(deQ)]),[2218563179,[deP(naveS),...otrosS.map(o=>deP(o[0]))]],[2217543207,cuerposI.map(q=>caja(FI,...q))],
 [2219238924,[...crujias.map(q=>deP(q[0])),...gimnasios.map(q=>deP(q[0])),...capilla.map(q=>caja(FS,...q)),caja(FS,4,0,9,9)]],
 [2217874944,colseguros[2217874944].map(deQ)],[2218227200,[...colseguros[2218227200].map(deQ),deP(zocaloC[0])]],
 ...Object.entries(pabellones).map(([id,l])=>[+id,l.map(q=>deQ(q[0]))]),[2217170433,polo(kiosco,7.4,8,PI/8).map(([x,z])=>[[x-.2,z-.2],[x+.2,z-.2],[x+.2,z+.2],[x-.2,z+.2]])],
 [2217534976,[...cuerposJ.map(q=>deP(q[0])),deP(gimJ)]],[2218542784,cuerposA.map(q=>caja(FA,...q))],[2216822367,[templo]],[2216822369,[capillaS]],[2216822370,[[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[torreS[0]+a*1.4,torreS[1]+b*1.4])]],[2216822368,alcaldia.map(q=>deQ(q[0]))],
 ...Object.entries(alasN).map(([id,l])=>[+id,l.map(q=>deQ(q[0]))])
])
export const huellasCentro=id=>huellas.get(id)
export function murosInstitucionales(id,rect){
 if(id==='-3_35')for(const [a,b] of muroI)rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),.3,atan2(b[1]-a[1],b[0]-a[0]))
 for(const l of [tramosSalud,tramosN])for(const [a,b] of l)if(celdaDe([(a[0]+b[0])/2,(a[1]+b[1])/2])===id)rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),.3,atan2(b[1]-a[1],b[0]-a[0]))
 // Mesas de hierbas de Samper Mendoza.
 if(id==='0_29'){const C=caras(naveS.F,naveS.u,naveS.v,naveS.w,naveS.d);for(const [q,t0,t1] of toldosS){const f=C[q][0];for(let t=t0;t+4<t1;t+=5.2){const x=f.o[0]+f.d[0]*(t+2.3)+f.n[0]*1.35,z=f.o[1]+f.d[1]*(t+2.3)+f.n[1]*1.35;rect(x,z,4,1.1,atan2(f.d[1],f.d[0]))}}}
}
export function arboladoOnce(id,d){
 for(const p of d[1])if(vivienda.has(p[0]))p[2]=1
 const suyas=(predios[id]??[]).flatMap(p=>huellas.get(p)??[])
 if(/^-[23]_(29|30)$/.test(id)){
  // El prado del mapa y sus árboles no existen: es una explanada dura.
  d[2]=d[2].filter(([t,r])=>!((t===1||t===8||t===2)&&dentroDe(explanada,r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length)))
  d[3]=d[3].filter(([x,z])=>!dentroDe(explanada,x,z))
 }
 if(suyas.length)d[3]=d[3].filter(([x,z])=>!suyas.some(q=>dentroDe(q,x,z)))
}
