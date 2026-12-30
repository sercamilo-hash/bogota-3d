// Sitios del extremo norte sobre la Autopista: Centro Comercial Bima, estaciones de servicio, los edificios en obra de El Bosque
// (Lagos de Torca), un vivero y las casetas de flores de Jardines de la Inmaculada. Volúmenes: © colaboradores de OpenStreetMap (ODbL)
// y ortoimagen de Bogotá 2025 (CC BY 4.0). Las marcas de las estaciones no van: sólo los colores de la cubierta.
import {herramientas,borde,desde} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {lote,dibujarLote,gasolinera,columnasDe} from './almacenesMarcas.js'
import {azar,celdaDe} from './guaymaralCampoPiezas.js'
import {hileras,enObra} from './guaymaralSitiosDatos.js'
const {cos,sin,PI,hypot,atan2,floor,max,min,ceil,round}=Math

// ---------- Bima ----------
const C=[-5271,-13509],polar=(r,a)=>[C[0]+r*cos(a),C[1]+r*sin(a)],BIMA=2209498624
// Los dos cuerpos del anillo, con la fachada curva hacia la plaza.
const arco=(r,a,z,n)=>Array.from({length:n+1},(_,i)=>polar(r,a+(z-a)*i/n))
const SUR=[...arco(116,.17,2.8,20),...arco(63,2.78,.22,14)],NORTE=[...arco(107,-.98,.02,9),...arco(59,-.02,-.98,7)]
const cuerpos=[{p:SUR},{p:NORTE}]
const LADRILLO='#a9805f',LADRILLO2='#97704f',LOSA='#5f6b71',CLARO='#e9e7df',VITRINA='#3c4b52',AVISOS=['#c43b32','#2f6fa8','#e8b23a','#4a8c4f','#d9d6cc','#7a3f7e']
const cara=(k,p,c,m='solid')=>{let u=[p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]],v=[p[2][0]-p[0][0],p[2][1]-p[0][1],p[2][2]-p[0][2]];if(u[2]*v[0]-u[0]*v[2]<0)p=p.slice().reverse();k.b.face(m,p,c)}
function* bima(k,id){
 const {n,altura}=k,y0=altura(...C),b=k.b
 if(celdaDe(C[0]-60,C[1])!==id)return
 // El lote sube casi seis metros de la plaza a la Autopista: la cubierta va a una sola cota, 6,4 m sobre el andén más alto.
 const TECHO=max(...cuerpos.flatMap(e=>e.p.map(p=>altura(...p))))+6.4
 for(const [q,e] of cuerpos.entries()){
  e.h=TECHO-y0;k.prisma(e.p,y0-.8,e.h+.8,LADRILLO,LOSA);yield
  if(!n)continue
  for(let i=0;i<e.p.length;i++){
   const a=e.p[i],c=e.p[(i+1)%e.p.length],f=borde(a,c),m=[(a[0]+c[0])/2,(a[1]+c[1])/2],r=hypot(m[0]-C[0],m[1]-C[1]),plaza=r<70;if(f.largo<3)continue
   // El borde se mira desde afuera: si su normal apunta hacia adentro, se le da la vuelta.
   const g=desde(f,f.largo/2,1),d=[g[0]-m[0],g[1]-m[1]],fuera=(m[0]-C[0])*d[0]+(m[1]-C[1])*d[1],F=plaza===fuera<0?f:borde(c,a)
   k.paño(F,0,F.largo,y0+e.h-.9,.9,CLARO,'solid',.1)
   if(plaza){
    const m=max(1,round(F.largo/5));for(let j=0;j<m;j++){const s=F.largo*j/m,t=F.largo*(j+1)/m;k.paño(F,s+.35,t-.35,y0+.3,3,VITRINA,'glass',.06);k.paño(F,s+.35,t-.35,y0+3.45,.75,AVISOS[floor(azar(a[0]+j,a[1])*6)],'solid',.12);if(n===2)k.paño(F,s+.8,t-.8,y0+8,1.7,VITRINA,'glass',.06)}
   }else{
    const g0=max(altura(...a),altura(...c));if(n===2)k.paño(F,0,F.largo,g0,.8,LADRILLO2,'solid',.08)
    // Uno de cada tres paños lleva valla; los demás, una acanaladura de sombra.
    if((i+q)%3===0)k.paño(F,F.largo*.2,F.largo*.8,TECHO-4.4,2.8,AVISOS[floor(azar(a[0],a[1],2)*6)],'solid',.1);else if(n===2)for(const s of [.25,.5,.75])k.paño(F,F.largo*s-.12,F.largo*s+.12,g0+.4,TECHO-g0-1.6,LADRILLO2,'solid',.07)
   }
   if(i%4===3)yield
  }
  // Claraboyas y juntas de la cubierta, radiales.
  if(n===2){const [a0,a1]=q?[-.95,0]:[.24,2.72],[r0,r1]=q?[63,103]:[67,112],m=round((a1-a0)*17);for(let i=1;i<m;i++){const g=a0+(a1-a0)*i/m,w=i%3?.0016:.007,P=(r,d)=>{const [x,z]=polar(r,g+d);return [x,y0+e.h+.04-altura(x,z),z]};cara(k,[P(r0,-w),P(r1,-w),P(r1,w),P(r0,w)],i%3?0x4d585e:0xb9c6c9);if(i%8===0)yield}}
 }
 // Galería blanca que rodea la plaza y las dos cubiertas que marcan las entradas.
 const m=n===2?40:n?22:10,a0=-1,a1=2.79,P=(r,a,y)=>{const [x,z]=polar(r,a);return [x,y0+y-altura(x,z),z]}
 for(let i=0;i<m;i++){const s=a0+(a1-a0)*i/m,t=a0+(a1-a0)*(i+1)/m,q=[P(47,s,6.2),P(64,s,7),P(64,t,7),P(47,t,6.2)];cara(k,q,0xf0eee8);b.face('solid',[q[0],q[3],q[2],q[1]].map(p=>[p[0],p[1]-.25,p[2]]),0xcfccc2);cara(k,[P(47,s,5.8),P(47,s,6.2),P(47,t,6.2),P(47,t,5.8)],0xe2dfd6);b.face('solid',[P(47,t,5.8),P(47,t,6.2),P(47,s,6.2),P(47,s,5.8)],0xe2dfd6);if(n&&i%2===0){const [x,z]=polar(48,s);k.rod([x,z],[x,z],y0-.1,y0+6.1,.16,'#e4e1d8')}if(i%10===9)yield}
 for(const g of [1.99,.1]){const u=[cos(g),sin(g)],w=6.5,q=[[60,-w],[121,-w],[121,w],[60,w]].map(([r,d])=>[C[0]+u[0]*r-u[1]*d,C[1]+u[1]*r+u[0]*d]);k.prisma(q,TECHO+.1,.8,'#f0eee8','#f4f2ec');if(n)for(const p of [q[1],q[2]])k.rod(p,p,altura(...p)-.2,TECHO+.1,.28,'#dcd9cf')}
 yield
 if(!n)return
 // Plaza: círculos de color, tarima con carpa y materas. Los juegos no se muestran.
 for(const [dx,dz,r,c] of [[-5,6,14,0xe6dfce],[-27,-14,9,0x3f8f8a],[12,-26,8,0x4d8a4a],[26,2,7,0x36599e],[14,24,8,0xd9b85a],[-8,30,9,0x8878a6],[-34,12,8,0xd06a3a]]){const x=C[0]+dx,z=C[1]+dz,h=.2;for(let i=0;i<16;i++){const g=i*PI/8,G=g+PI/8;cara(k,[[x,h,z],[x+r*cos(g),h,z+r*sin(g)],[x+r*cos(G),h,z+r*sin(G)]],c)}}
 {const x=C[0]-5,z=C[1]+6;for(let i=0;i<12;i++){const g=i*PI/6,G=g+PI/6,q=[[x,8.2,z],[x+12*cos(G),4.4+(i%2?0:.7),z+12*sin(G)],[x+12*cos(g),4.4+(i%2?.7:0),z+12*sin(g)]];b.face('solid',q,i%2?0xf4f1e9:0xe7e2d6);b.face('solid',q.slice().reverse(),0xd2cdc0);if(i%2===0)b.rod('solid',0xd9d6cd,[x+11.6*cos(g),0,z+11.6*sin(g)],[x+11.6*cos(g),4.5,z+11.6*sin(g)],.1,.1,5)}b.rod('solid',0xd9d6cd,[x,0,z],[x,8.2,z],.16,.12,6)}
 yield
 for(let i=0;i<14;i++){const g=i*PI/7+.2,[x,z]=polar(37,g);b.rod('solid',0x9a5a3c,[x,.1,z],[x,.75,z],1.1,1.25,8);b.rod('solid',0x5b8a4a,[x,.75,z],[x,1.9,z],1,.35,7)}
 yield
}

// ---------- Estaciones de servicio ----------
const caja=(x,z,a,L,W)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,d])=>[x+cos(a)*s*L/2-sin(a)*d*W/2,z+sin(a)*s*L/2+cos(a)*d*W/2])
export const estaciones=[{q:caja(-5146,-13425,-.42,24,9),c:'#e8ebe4',f:'#5d9f34'},{q:caja(-5418,-14900,1.22,27,16),c:'#eceae4',f:'#c8322c'}]

// ---------- El Bosque, en obra ----------
// Los pisos que lleva cada edificio van en los datos de la celda (source/guaymaralNorte/sitios.py). Se ve la estructura: placas,
// columnas, el punto fijo y la mampostería que sube desde abajo.
export const obra=new Map()
export const gruas=[[-5866,-13722,.5],[-6146,-13382,2.1],[-5712,-13748,3.6]]
function* edificioEnObra(k,r,pisos,s){
 const {n,altura}=k,m=[r.reduce((t,p)=>t+p[0],0)/r.length,r.reduce((t,p)=>t+p[1],0)/r.length],Y=r.map(p=>altura(...p)),y0=max(...Y),bajo=y0-min(...Y)+.5,H=2.85 // en desnivel, el muro baja hasta el punto más hondo
 if(!n){k.prisma(r,y0-bajo,pisos*H+bajo,'#a7a298','#b5b0a5');return}
 const hechos=max(2,round(pisos*.45)),c=['#b26a48','#c08a5f','#a85f42'][s%3]
 // Placas y muros siguen la planta del predio, que es la que choca.
 k.prisma(r,y0-bajo,hechos*H+bajo,c,'#b9b4a8');yield
 for(let i=hechos+1;i<=pisos;i++){k.prisma(r,y0+i*H-.14,.28,'#b9b5ab','#c4c0b5');if(i%2===0)yield}
 const A=2.4;k.prisma([[m[0]-A,m[1]-A],[m[0]+A,m[1]-A],[m[0]+A,m[1]+A],[m[0]-A,m[1]+A]],y0+hechos*H,(pisos-hechos)*H+3,'#a29d92','#aaa59a');yield
 const largos=r.map((a,i)=>[a,r[(i+1)%r.length]]).filter(([a,e])=>hypot(e[0]-a[0],e[1]-a[1])>(n===2?2.4:6))
 for(const [a,e] of largos){const l=hypot(e[0]-a[0],e[1]-a[1]),u=(e[0]-a[0])/l,v=(e[1]-a[1])/l,q=n===2?max(1,round(l/5)):1;for(let t=0;t<=q;t++){const d=.35+(l-.7)*t/q,p=[a[0]+u*d,a[1]+v*d];k.rod(p,p,y0+hechos*H,y0+pisos*H+(n===2?.9:0),.2,'#aaa69b')}}
 yield
 if(n<2)return
 for(const [a,e] of largos){
  const f0=borde(a,e),g=desde(f0,f0.largo/2,.4),f=dentro(r,g)?borde(e,a):f0,j=max(1,round(f.largo/3.6));for(let y=0;y<hechos;y++)for(let t=0;t<j;t++)k.paño(f,f.largo*(t+.25)/j,f.largo*(t+.75)/j,y0+y*H+1,1.25,'#2f3638','solid',.04)
  k.paño(f,0,f.largo,y0+hechos*H,H*(.5+.3*azar(m[0],a[0])),'#3f7a52','solid',.05)
 }
 yield
}
function* grua(k,[x,z,a],n){
 const {b,altura}=k,y0=altura(x,z),c=0xe2a81e,H=46,u=cos(a),v=sin(a),P=(s,y,d=0)=>[x+u*s-v*d,y+y0-altura(x+u*s-v*d,z+v*s+u*d),z+v*s+u*d]
 b.box('solid',0x9b978c,x,.5,z,5,1.2,5,a)
 const w=.75;if(n===2){for(const s of [-w,w])for(const d of [-w,w])b.rod('solid',c,P(s,0,d),P(s,H,d),.09,.09,4);for(let y=1;y<H;y+=3.4)for(const [A,B] of [[[-w,-w],[w,-w]],[[w,-w],[w,w]],[[w,w],[-w,w]],[[-w,w],[-w,-w]]])b.rod('solid',c,P(A[0],y,A[1]),P(B[0],y+3,B[1]),.04,.04,3)}else b.box('solid',c,x,H/2,z,.9,H,.9,a)
 yield
 b.box('solid',0xe8e6de,...P(1.4,H-.6,0),1.6,2,1.4,a)
 for(const d of [-.6,.6])b.rod('solid',c,P(-13,H+1,d),P(42,H+1,d),.08,.07,4);b.rod('solid',c,P(-13,H+1.2),P(0,H+7),.06,.06,4);b.rod('solid',c,P(0,H+2),P(0,H+7),.12,.1,4);b.rod('solid',c,P(0,H+7),P(30,H+2),.05,.05,4);b.rod('solid',c,P(0,H+2.2),P(42,H+2.1),.07,.05,4)
 if(n===2)for(let s=0;s<41;s+=2.6)for(const d of [-.6,.6])b.rod('solid',c,P(s,H+1,d),P(s+1.3,H+2.2),.035,.035,3)
 b.box('solid',0x8d8a80,...P(-11.5,H-.4,0),2.6,2.6,1.3,a);b.rod('solid',0x2c2e30,P(26,H+1),P(26,H-19),.03,.03,3);b.box('solid',0x2c2e30,...P(26,H-19.4,0),.5,.8,.5,a)
}

// ---------- Bodegas de cubierta azul y planta de concreto ----------
const AZULES=new Map() // predio → [contorno, celda]
const BODEGAS=new Set([2209494532,2209490432])
function* bodega(k,r){
 const {n,altura}=k,m=[r.reduce((t,p)=>t+p[0],0)/r.length,r.reduce((t,p)=>t+p[1],0)/r.length],y0=altura(...m)
 k.prisma(r,y0-.5,8.5,'#cfd2d1','#2b62a6');yield
 if(!n)return
 for(let i=0;i<r.length;i++){const f=borde(r[i],r[(i+1)%r.length]);if(f.largo<6)continue;const g=desde(f,f.largo/2,.5),e=dentro(r,g)?borde(r[(i+1)%r.length],r[i]):f;k.paño(e,0,e.largo,y0+6.9,1.1,'#2b62a6','solid',.06);const j=max(1,round(e.largo/14));for(let q=0;q<j;q++){const s=e.largo*(q+.5)/j;if(e.largo>14)k.paño(e,s-2.6,s+2.6,y0,4.4,'#8f979a','solid',.05);if(n===2)k.paño(e,s-4.6,s+4.6,y0+5.2,.9,'#46555c','glass',.05)}}
 yield
 // Tejas traslúcidas, en franjas cruzadas al lado largo.
 let l=null;for(let i=0;i<r.length;i++){const a=r[i],c=r[(i+1)%r.length],L=hypot(c[0]-a[0],c[1]-a[1]);if(!l||L>l[0])l=[L,(c[0]-a[0])/L,(c[1]-a[1])/L]}
 const [,u,v]=l,S=r.map(p=>(p[0]-m[0])*u+(p[1]-m[1])*v),D=r.map(p=>(p[1]-m[1])*u-(p[0]-m[0])*v),s0=min(...S),s1=max(...S),d0=min(...D),d1=max(...D)
 for(let a=s0+5;a<s1-3;a+=9)for(let d=d0+2;d<d1-6;d+=7){const q=[[a,d],[a+1,d],[a+1,d+5],[a,d+5]].map(([s,e])=>[m[0]+u*s-v*e,m[1]+v*s+u*e]);if(!q.every(p=>dentro(r,p)))continue;cara(k,q.map(([x,z])=>[x,y0+8.05-altura(x,z),z]),0xb9cbd6)}
}
const dentro=(r,[x,z])=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
// Silos, tolva con banda y montones de agregado al occidente de la Autopista. Lo que se ve en la ortoimagen; la marca no va.
export const PLANTA=[-5548,-14506,-.3],MONTONES=[[33,24,7,0x9a958a],[16,38,8,0xc2ab82],[-4,24,7.5,0x8b8a86],[18,20,7,0xb7a079],[2,37,5.5,0x807e79]],MEZCLADORAS=[[14,-14,.3],[22,-10,.3],[30,-6,.35]]
PLANTA.montones=MONTONES;PLANTA.mezcladoras=MEZCLADORAS
function* planta(k){
 const {b,n,altura}=k,[x,z,a]=PLANTA,u=cos(a),v=sin(a),y0=altura(x,z),P=(s,y,d)=>{const X=x+u*s-v*d,Z=z+v*s+u*d;return [X,y0+y-altura(X,Z),Z]},m=n===2?14:8
 for(const [i,s] of [-4.6,0,4.6].entries()){b.rod('solid',i===1?0xd9dbd8:0xe9e9e5,P(s,5,0),P(s,17,0),2,2,m);b.rod('solid',0xc9cbc8,P(s,2.6,0),P(s,5,0),.5,2,m);b.rod('solid',0xb9bcb9,P(s,17,0),P(s,18.2,0),2,.4,m);if(n===2)for(const [p,q] of [[-1.3,-1.3],[1.3,-1.3],[1.3,1.3],[-1.3,1.3]])b.rod('solid',0x8f9698,P(s+p,-.3,q),P(s+p,5.4,q),.14,.14,4)}
 yield
 b.box('solid',0x3d6ea5,...P(10,4.2,0),5,4.6,4.4,a);for(const [p,q] of [[8,-1.9],[12,-1.9],[12,1.9],[8,1.9]])b.rod('solid',0x8f9698,P(p,-.3,q),P(p,2.2,q),.16,.16,4)
 b.rod('solid',0x8a8f90,P(-24,1,9),P(9,8.4,0),.5,.5,4);for(const [p,q,h] of [[-13,5.9,3.4],[-2,3,6]])b.rod('solid',0x8f9698,P(p,-.3,q),P(p,h,q),.13,.13,4)
 yield
 for(const [s,d,r,c] of MONTONES){const [X,,Z]=P(s,0,d);b.rod('solid',c,[X,-.2,Z],[X,r*.56,Z],r,.35,n===2?14:8)}
 for(const [s,d,g] of MEZCLADORAS){
  const [X,,Z]=P(s,0,d),t=a+g,U=cos(t),V=sin(t),Q=(e,y,f=0)=>[X+U*e-V*f,y+.1,Z+V*e+U*f];b.box('solid',0x2f3336,...Q(0,.75),7.4,.24,2.1,t);b.box('solid',0xe9e8e2,...Q(2.9,1.75),1.7,1.8,2.2,t);b.box('glass',0x25333b,...Q(3.76,2.1),.05,.75,1.9,t)
  b.rod('solid',0xd8d9d4,Q(-2.9,2.6),Q(-.9,2.3),.75,1.25,n===2?12:7);b.rod('solid',0xc8cac5,Q(-.9,2.3),Q(1.5,1.9),1.25,.8,n===2?12:7);for(const e of [2.7,-1.4,-2.6])for(const f of [-1,1])b.rod('solid',0x1d1e20,Q(e,.5,f*.98),Q(e,.5,f*.7),.5,.5,n===2?10:6)
  yield
 }
}

// ---------- Vivero y flores ----------
// Siete eras largas de matas al oriente de la Autopista, con su polisombra. [x, z, giro]
export const VIVERO=[-4684,-13500,-.21],MATAS=[0x4f8a3f,0x6fa24a,0x3f6f39,0x8aa84a],FLORES=[0xd2415a,0xf0b429,0xe9e4dc,0x9a4fb0,0xe06a2c,0xe88bb0]
function* vivero(k){
 const {b,n}=k,[x,z,a]=VIVERO,Q=(s,d)=>[x+cos(a)*s-sin(a)*d,z+sin(a)*s+cos(a)*d]
 for(let i=0;i<7;i++){
  const d=(i-3)*13.5
  for(const e of [-1.6,1.6])for(let s=-30;s<30;s+=n===2?2:6){const [p,q]=Q(s+(azar(s,d)-.5)*.6,d+e),h=.5+.8*azar(p,q,1),f=azar(p,q,2)<.4;b.rod('solid',0x3a2a22,[p,.1,q],[p,.36,q],.17,.2,n===2?6:4);b.rod('solid',f?FLORES[floor(azar(p,q,3)*6)]:MATAS[floor(azar(p,q,3)*4)],[p,.34,q],[p,.34+h,q],n===2?.42:.9,.1,n===2?6:4)}
  if(i>3){const c=[[-31,-3.4],[31,-3.4],[31,3.4],[-31,3.4]].map(([s,e])=>{const [p,q]=Q(s,d+e);return [p,3.1,q]});cara(k,c,0x47604f);b.face('solid',[c[0],c[1],c[2],c[3]].map(p=>[p[0],3.05,p[2]]),0x3c5244);b.face('solid',[c[3],c[2],c[1],c[0]].map(p=>[p[0],3.05,p[2]]),0x3c5244);for(let s=-30;s<=30;s+=10)for(const e of [-3.2,3.2]){const [p,q]=Q(s,d+e);b.rod('solid',0x7d6a52,[p,0,q],[p,3.1,q],.06,.06,4)}}
  yield
 }
}
// Casetas de flores a la entrada de Jardines de la Inmaculada. [x, z, giro]
export const casetas=[[-5808,-10925,2.67],[-5777,-10943,2.67]]
function caseta(b,[x,z,a],n){
 const Q=(s,d)=>[x+cos(a)*s-sin(a)*d,z+sin(a)*s+cos(a)*d],c=(col,s,y,d,w,h,l)=>{const [p,q]=Q(s,d);b.box('solid',col,p,y,q,w,h,l,a)}
 c(0x4f7f63,0,2.42,.1,3.6,.12,2.6);c(0x5d6b5c,0,1.2,1,3.2,2.4,.08);for(const s of [-1.6,1.6])c(0x5d6b5c,s,1.2,.4,.08,2.4,1.3)
 for(let i=0;i<3;i++)c(0x8a7a66,0,.2+i*.32,.55-i*.45,3,.06,.42)
 for(let r=0;r<3;r++)for(let i=0;i<(n===2?9:4);i++){const s=-1.35+2.7*i/(n===2?8:3),[p,q]=Q(s,.55-r*.45),y=.28+r*.32;b.rod('solid',0x2f6fa8,[p,y,q],[p,y+.22,q],.09,.11,5);b.rod('solid',FLORES[floor(azar(p,q,r)*6)],[p,y+.22,q],[p,y+.52,q],.19,.1,6)}
}

// ---------- Parqueaderos ----------
export const parqueaderos=Object.entries(hileras).map(([id,filas])=>lote({id:'guaymaral-'+id,pisos:[],filas,suelo:.12,postes:[]}))
// ---------- Módulo ----------
// Se retiran del todo, también su choque: la plaza de Bima es abierta y bajo la cubierta de la estación se pasa.
const FUERA=new Set([BIMA,2208994822,2209474051]),PREDIOS=new Set([...BODEGAS,...FUERA])
export const sustituye=ref=>PREDIOS.has(ref)||obra.has(ref)
export function arboladoOnce(id,d){
 d[1]=d[1].filter(p=>!FUERA.has(p[0]))
 for(const e of d[1])if(enObra.has(e[0]))obra.set(e[0],[e[3].map(p=>[...p]),e[1],id]);else if(BODEGAS.has(e[0]))AZULES.set(e[0],[e[3].map(p=>[...p]),id])
}
const de=(q,id)=>celdaDe(q[0],q[1])===id
export const celdas=[...new Set([celdaDe(C[0]-60,C[1]),...estaciones.map(e=>celdaDe(...e.q[0])),...gruas.map(q=>celdaDe(q[0],q[1])),celdaDe(VIVERO[0],VIVERO[1]),...casetas.map(q=>celdaDe(q[0],q[1])),...parqueaderos.flatMap(l=>l.cupos.map(c=>celdaDe(c.x,c.z))),...'-21_-53 -21_-54 -22_-56 -24_-54 -23_-54 -24_-53 -23_-53 -23_-52 -24_-52 -22_-53 -22_-52 -23_-51 -24_-51 -25_-51'.split(' ')])]
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id,k={...herramientas(b,altura,T),T,n}
 yield* bima(k,id)
 for(const e of estaciones)if(de(e.q[0],id)){gasolinera(k,e.q,e.c,e.f);yield}
 let s=0;for(const [,[r,pisos,c]] of obra)if(c===id)yield* edificioEnObra(k,r,pisos,s++)
 for(const [r,c] of AZULES.values())if(c===id)yield* bodega(k,r)
 if(n&&de(PLANTA,id))yield* planta(k)
 for(const g of gruas)if(de(g,id)){yield* grua(k,g,n);yield}
 if(n&&de(VIVERO,id))yield* vivero(k)
 if(n)for(const c of casetas)if(de(c,id))caseta(b,c,n)
 const lotes=n?parqueaderos.filter(l=>l.cupos.some(c=>de([c.x,c.z],id))):[];if(!lotes.length)return
 const h=tools(b,altura,T,n);for(const l of lotes)yield* dibujarLote(k,h,n===2?l:{...l,cajones:[]},id,mats)
}
export function murosInstitucionales(id,rect){
 const lado=(a,c,w=.4)=>rect((a[0]+c[0])/2,(a[1]+c[1])/2,hypot(c[0]-a[0],c[1]-a[1])+.1,w,atan2(c[1]-a[1],c[0]-a[0]))
 if(celdaDe(C[0]-60,C[1])===id)for(const e of cuerpos)e.p.forEach((a,i)=>lado(a,e.p[(i+1)%e.p.length]))
 for(const e of estaciones)if(de(e.q[0],id))for(const p of columnasDe(e.q))rect(...p,.6,.6,0)
 for(const [r,c] of AZULES.values())if(c===id)r.forEach((a,i)=>lado(a,r[(i+1)%r.length]))
 if(de(PLANTA,id)){const [x,z,a]=PLANTA,Q=(s,d)=>[x+cos(a)*s-sin(a)*d,z+sin(a)*s+cos(a)*d];rect(...Q(3,0),19,4.6,a);for(const [s,d,r] of MONTONES)rect(...Q(s,d),r*1.5,r*1.5,a);for(const [s,d,g] of MEZCLADORAS)rect(...Q(s,d),7.6,2.3,a+g)}
 for(const [x,z,a] of gruas)if(de([x,z],id))rect(x,z,5,5,a)
 for(const [x,z,a] of casetas)if(de([x,z],id))rect(x,z,3.4,2,a)
}
