// Lotes que el mapa traía como losas grises: el sur de los potreros de San Bernardo con su bodega
// y el predio en obra de Los Mártires. Trazos leídos en la aérea.
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {taller,marco,P} from './centroHitos.js'
import {caras,orienta,serie} from './candelariaIglesias.js'
const {hypot,atan2,max,min,ceil}=Math
const tierra='#b3a78f'
const dentro=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
// Pasto que pone el piso base, como en los potreros del norte (calle6.js).
const potreros=[[[1060.3,9799.9],[1205.2,9799.9],[1200.8,9856],[1152,9854.6],[1088,9851.4],[1088,9806.4],[1059.8,9806.4]],[[1218.4,9799.9],[1285,9799.9],[1281,9847],[1278.6,9861],[1213.4,9857.4]]]
const trochas=[[[1141,9801],[1137,9816]],[[1137,9816],[1141,9834]],[[1141,9834],[1137,9853]],[[1255,9801],[1250,9822]],[[1250,9822],[1256,9841]],[[1256,9841],[1251,9858]],[[1092,9822],[1114,9829]],[[1114,9829],[1139,9826]]]
const bodega=[[1174.6,9759],[1206.4,9761.2],[1202.4,9822],[1171.4,9819.8]],viejas=[2220156416,2220156417,2220156418]
// Los Mártires: nave larga blanca, suelo de obra y cierre sobre la Calle 9.
const obra=[[760,8992],[829,8992.5],[852,8995],[846.5,9064.6],[762.6,9058.6],[765,9014]]
const nave={x:863.4,z:9018.5,largo:92,ancho:9.6,ax:[-.0834,.9965]},cierre=[[763,9059.4],[850,9066]],casetas=[[837,9036],[836.7,9039.4]]
export const celdasVacios=['4_39','5_39','3_36']
export const sustituye=(id,celda)=>celda==='5_39'&&viejas.includes(id)
const FB=orienta(bodega[0],bodega[0],bodega[1]),WB=hypot(31.8,2.2),LB=hypot(3.2,60.8),plantaB=[[.3,.3],[WB-.3,.3],[WB-.3,LB-.3],[.3,LB-.3]].map(q=>P(FB,...q))
export const huellasCentro=id=>id===viejas[0]?[plantaB]:viejas.includes(id)?[]:undefined
export const pradoBase=id=>id==='4_39'||id==='5_39'?(x,z)=>potreros.some(r=>dentro(x,z,r)):null
export function arboladoOnce(id,d){
 if(id==='5_39')d[3]=d[3].filter(([x,z])=>!dentro(x,z,bodega))
}
export function murosInstitucionales(id,rect){
 if(id!=='3_36')return
 const g=atan2(nave.ax[1],nave.ax[0]);rect(nave.x,nave.z,nave.largo,nave.ancho,g)
 const [a,c]=cierre;rect((a[0]+c[0])/2,(a[1]+c[1])/2,hypot(c[0]-a[0],c[1]-a[1]),.2,atan2(c[1]-a[1],c[0]-a[0]))
 for(const [x,z] of casetas)rect(x,z,6.1,2.5,.08)
}
export function* dibujar(b,t,n,d,altura,T){
 const k=tools(b,altura,T,n),s=taller(b,altura,T,n)
 if(n&&(t.id==='4_39'||t.id==='5_39'))for(const [a,c] of trochas)if((a[0]<1152)===(t.id==='4_39')){const m=ceil(hypot(c[0]-a[0],c[1]-a[1])/7);for(let i=0;i<m;i++)k.strip([a[0]+(c[0]-a[0])*i/m,a[1]+(c[1]-a[1])*i/m],[a[0]+(c[0]-a[0])*(i+1)/m,a[1]+(c[1]-a[1])*(i+1)/m],1.5,.07,'#857b5f','solid',true)}
 if(t.id==='5_39'){
  // Bodega de lámina de los años en que el barrio era de talleres.
  const F=FB,w=WB,l=LB,y=max(...bodega.map(p=>altura(...p)))+.1,yb=min(...bodega.map(p=>altura(...p)))-.5
  s.caja(F,w/2,l/2,w-.6,l-.6,yb,y+6.4,'ladrilloFoto','#a86a52',null);s.aguas(F,w/2,l/2,w-.6,l-.6,y+6.4,2.6,false,'#8fa2ac','#a3a7a3',.4,'solid')
  if(n){
   const C=caras(F,w/2,l/2,w-.6,l-.6)
   for(const q of ['o','e'])serie(...C[q],7.6,(u,i)=>{if(q==='e'&&i%3===1){s.panel(C[q][0],u-2,u+2,yb,y+4,.06,'solid','#6f7c84');if(n===2)for(let h=.6;h<4;h+=.5)s.panel(C[q][0],u-2,u+2,y+h,y+h+.05,.08,'solid','#5b676e')}else s.panel(C[q][0],u-1.4,u+1.4,y+4,y+5.1,.05,'glass','#4c575c');if(n===2)s.bloque(C[q][0],u+3.6,u+4,yb,y+6.3,0,.25,'cement','#a8a297')})
  }
 }
 yield
 if(t.id==='3_36'){
  yield* explanada(k,obra,.07,tierra,'solid')
  const F=marco([nave.x,nave.z],nave.ax,[-nave.ax[1],nave.ax[0]]),e=[-46,46].map(u=>altura(...P(F,u,0))),y=max(...e)+.1,yb=min(...e)-.6
  s.caja(F,0,0,nave.largo,nave.ancho,yb,y+7.6,'solid','#dcd8ce',null);s.aguas(F,0,0,nave.largo,nave.ancho,y+7.6,1.5,true,'#e3e4e1','#dcd8ce',.35,'solid')
  if(n){const C=caras(F,0,0,nave.largo,nave.ancho);for(const q of ['n','s'])serie(...C[q],4.6,t2=>{for(const h of [1.2,4.6])s.vano(C[q][0],t2,y+h,1.3,1.9,.05,'#434f55','#c6bfb0','recto','glass')})
   for(const q of ['o','e'])s.panel(C[q][0],nave.ancho/2-1.6,nave.ancho/2+1.6,y,y+3.2,.05,'solid','#5a5247')}
  // Cierre de lona verde y casetas.
  const [a,c]=cierre,G=orienta(a,a,c),l=hypot(c[0]-a[0],c[1]-a[1]),m=ceil(l/2.9)
  for(let i=0;i<(n===2?m:4);i++){const g=l/(n===2?m:4),u=(i+.5)*g,h=altura(...P(G,u,0));s.caja(G,u,0,g+.02,.06,h-.5,h+2.4,'solid',n===2&&i===13?'#8f9492':'#4f6b5b');if(n===2)s.caja(G,i*g,0,.12,.14,h-.4,h+2.55,'solid','#6e6a60')}
  if(n)for(const [i,[x,z]] of casetas.entries()){const h=altura(x,z),H=marco([x,z],[.9968,.0799],[-.0799,.9968]);s.caja(H,0,0,6,2.4,h-.2,h+2.6,'solid',i?'#d8dad6':'#41648c');s.panel(caras(H,0,0,6,2.4).n[0],1,2,h+.1,h+2.1,.03,'solid','#3c4247')}
 }
}
