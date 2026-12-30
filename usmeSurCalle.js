// La calle del sur de Usme: ventas del andén en la Avenida Caracas, la Carrera 14 de Monteblanco, la Calle 91 Sur de El Virrey y la
// Carrera 6 Este de Alfonso López, y los arcos y tableros de las canchas de barrio. Los sitios salen de source/usmeSur/datos.mjs.
import {marco,celdaDe,piezas} from './hitosOccidentePiezas.js'
import {canchas} from './canchasDatos.js'
import {arbolesFuera,ventas,sinArcos} from './usmeSurCalleDatos.js'
import {celdasZona} from './usmeSurCeldas.js'
import {medidas} from './usmeSurGente.js'
const {max,min,cos,sin,hypot,PI,floor}=Math
const suerte=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
const enZona=new Set(celdasZona),malas=new Set(sinArcos.map(p=>p.join()))
// ---------- Canchas ----------
const porCelda={}
export const todas=[]
for(const id of enZona)for(const [x,z,a,L,W] of canchas[id]??[]){
 if(celdaDe([x,z])!==id||L<17||W<9)continue
 const c={m:marco(x,z,cos(a),sin(a)),x,z,L,W,grande:L>=45&&W>=30};todas.push(c)
 if(!malas.has(x+','+z))(porCelda[id]??=[]).push(c)
}
const tintas=['#d9dbd8','#c9a22e','#d9dbd8','#b8452f','#3b6ea5']
function* cancha(k,c){
 const {n}=k,{L,W}=c
 if(c.grande){
  for(const s of [-1,1]){
   const u=s*(L/2-1.5),w=3.66*min(1,W/60),t=s*1.7
   for(const v of [-w,w]){k.poste('solid','#ecece8',[u,v,.1],[u,v,2.5],.06,5);if(n===2)k.poste('solid','#ecece8',[u,v,2.5],[u+t,v,.15],.035,3)}
   k.poste('solid','#ecece8',[u,-w,2.5],[u,w,2.5],.06,5)
   // La malla usa el material de las rejas, que sólo existe donde ya cargó algún cerramiento.
   if(n===2&&c.malla)k.b.face('cerca',[k.S(u,-w,2.45),k.S(u,w,2.45),k.S(u+t,w,.2),k.S(u+t,-w,.2)],'#c9ccca',[0,16,2*w,16,2*w,19,0,19])
  }
  yield;return
 }
 // Arco de microfútbol con el tablero de baloncesto encima.
 const color=tintas[floor(suerte(c.x,c.z)*5)],r=.045
 for(const s of [-1,1]){
  const u=s*(L/2-.45),d=u-s*1.15,w=1.5
  for(const v of [-w,w]){k.poste('solid',color,[u,v,.1],[u,v,2.1],r,4);if(n===2)k.poste('solid',color,[u,v,2.1],[u+s*.8,v,.15],.03,3)}
  k.poste('solid',color,[u,-w,2.1],[u,w,2.1],r,4)
  for(const v of [-.45,.45])k.poste('solid',color,[u,v,2.1],[d,v,3.25],.04,4)
  k.b.face('solid',[[d,-.9,2.9],[d,.9,2.9],[d,.9,3.95],[d,-.9,3.95]].map(p=>k.S(...p)),'#e6e7e4');k.b.face('solid',[[d,.9,2.9],[d,-.9,2.9],[d,-.9,3.95],[d,.9,3.95]].map(p=>k.S(...p)),'#d5d6d2')
  if(n<2)continue
  const e=d-s*.02,R=(v0,v1,y0,y1)=>{const q=[[e,v0,y0],[e,v1,y0],[e,v1,y1],[e,v0,y1]].map(p=>k.S(...p));k.b.face('solid',s>0?q.reverse():q,'#b8452f')}
  R(-.3,.3,3.1,3.16);R(-.3,.3,3.5,3.56);R(-.3,-.24,3.1,3.56);R(.24,.3,3.1,3.56)
  for(let i=0;i<6;i++){const p=t=>[d-s*(.38+.23*cos(t)),.23*sin(t),3.05];k.poste('solid','#c4562e',p(i*PI/3),p((i+1)*PI/3),.015,3)}
 }
 yield
}
// ---------- Ventas ----------
// [x, z, rumbo, qué vende]; el puesto da la espalda a la calzada y mira hacia -v, por donde pasa la gente.
// 0 ropa colgada bajo carpa, 1 fruta y verdura con parasol, 2 accesorios en vitrina, 3 carro de comida.
const lonas=['#d8dad6','#3f6fa6','#c9ccc8','#3c7a57','#d8dad6','#b2483f'],telas=['#3a4a63','#a33f45','#d6d0c2','#40607f','#7b4a77','#2f3335','#c98a3a','#5f8a6d','#b9b4aa','#8c3d57'],frutas=['#c2602c','#c8a33a','#5f8a3a','#b23c30','#7c9a4c','#d6cfae'],parasoles=['#a8362f','#35618c','#c99a2c','#3f7d4c','#c9cbc7']
function ropa(k,x,z,i){
 const {n}=k,c=lonas[floor(suerte(x,z)*6)],[w,l]=medidas[0],u=w/2,v=l/2
 k.b.face('solid',[k.S(-u,v,2.25),k.S(u,v,2.25),k.S(u,-v-.35,2.02),k.S(-u,-v-.35,2.02)],c);k.b.face('solid',[k.S(u,v,2.24),k.S(-u,v,2.24),k.S(-u,-v-.35,2.01),k.S(u,-v-.35,2.01)],'#8f918d')
 k.mueble('solid',telas[i%10],0,.25,w-.1,.7,.2,.62)
 if(!n)return
 for(const a of [-u,u])for(const b of [-v,v])k.poste('solid','#a9adac',[a,b,.18],[a,b,b<0?2.05:2.25],.022,4)
 // Espaldar de tela hacia la calzada y prendas colgadas en dos filas.
 k.b.face('solid',[k.S(-u,v,.3),k.S(u,v,.3),k.S(u,v,2.2),k.S(-u,v,2.2)],'#c9ccc8');k.b.face('solid',[k.S(u,v-.01,.3),k.S(-u,v-.01,.3),k.S(-u,v-.01,2.2),k.S(u,v-.01,2.2)],'#aeb1ad')
 if(n<2)return
 for(const [b,m,h] of [[v-.12,8,.72],[-v+.05,5,.55]]){k.poste('solid','#8d9291',[-u,b,2],[u,b,2],.015,3);for(let j=0;j<m;j++){if(b<0&&suerte(x+j,z)<.35)continue;const s=-u+.18+j*(w-.36)/(m-1),t=telas[floor(suerte(x+j*3.1,z+b)*10)],a=.11+suerte(j,x)*.05,y=1.96,q=[k.S(s-a,b,y-h),k.S(s+a,b,y-h),k.S(s+a*.9,b,y),k.S(s-a*.9,b,y)];k.b.face('solid',[...q].reverse(),t);k.b.face('solid',q,t)}}
 for(let j=0;j<5;j++)k.mueble('solid',telas[(i*3+j)%10],-u+.3+j*.42,.2,.36,.5,.82,.07+suerte(j,z)*.09)
}
function sombrilla(k,x,z,R,a){
 const N=k.n===2?8:6,g=suerte(z,x)*.6,p=t=>[R*cos(t+g),R*sin(t+g)],c=parasoles[floor(suerte(x,z+7)*5)],o=floor(suerte(x+5,z)*2)?c:'#d9dad6'
 for(let j=0;j<N;j++){const A=p(j*2*PI/N),B=p((j+1)*2*PI/N);k.b.face('solid',[k.S(...B,a),k.S(...A,a),k.S(0,0,a+.5)],j%2?c:o);if(k.n)k.b.face('solid',[k.S(...A,a),k.S(...B,a),k.S(0,0,a+.48)],'#6f716e')}
 if(k.n)k.poste('solid','#d8d9d5',[0,.25,.9],[0,0,a+.45],.022,4)
}
function* venta(k,[x,z,,que],i){
 const {n}=k
 if(que===0){ropa(k,x,z,i);return}
 if(que===4){mesa(k,x,z,i);return}
 sombrilla(k,x,z,que===1?1.35:1.1,2.15+suerte(x+3,z)*.2)
 const [w,l]=medidas[que]
 if(que===1){
  k.mueble('solid',['#6d5a3e','#48525a','#5f7a4a'][i%3],0,0,w,l,.2,.7);if(n<2)return
  for(let u=0;u<4;u++)for(const v of [-.24,.22])k.mueble('solid',frutas[(u*2+(v>0)+i)%6],-.71+u*.47,v,.42,.4,.9,.1+suerte(u+x,v)*.14)
  for(let q=0;q<1+i%3;q++)k.mueble('solid',['#2f6f9e','#3f7d4c','#c9a22e'][(q+i)%3],w/2-.3,.1,.5,.36,.2+q*.02,.2);return
 }
 if(que===2){ // vitrina con forros, audífonos y relojes
  k.mueble('solid','#3a3f42',0,0,w,l,.2,.62);k.mueble('glass','#59676c',0,0,w-.04,l-.04,.82,.32);if(n<2)return
  for(let j=0;j<12;j++)k.mueble('solid',telas[(j*3+i)%10],-w/2+.12+(j%6)*.21,-.18+floor(j/6)*.34,.13,.2,1.14,.025)
  return
 }
 // Carro de comida: acero, vitrina y el termo al lado.
 k.mueble('steel','#c3c7c7',0,0,w,l,.42,.55);if(!n)return
 for(const u of [-.6,.6])k.mueble('solid','#26292b',u,0,.34,l+.04,.2,.34);k.mueble('glass','#7f8a8a',-.3,-.05,.9,.6,.97,.42);k.mueble('steel','#d5d8d8',.55,0,.3,.3,.97,.36)
 if(n===2)for(let j=0;j<4;j++)k.mueble('solid',['#c98a3a','#a9632f','#d6b36a'][j%3],-.6+j*.2,-.05,.16,.4,.99,.1)
}
// Mesa de ropa de la galería: sin carpa propia, con las prendas colgadas detrás.
function mesa(k,x,z,i){
 const {n}=k,[w,l]=medidas[4],u=w/2,v=l/2
 k.mueble('solid',telas[(i*7)%10],0,.05,w,l-.1,.2,.66);if(n<2)return
 for(const a of [-u,u])k.poste('solid','#8d9291',[a,v,.18],[a,v,2.1],.02,3)
 k.poste('solid','#8d9291',[-u,v,2.06],[u,v,2.06],.015,3)
 for(let j=0;j<7;j++){const s=-u+.17+j*(w-.34)/6,t=telas[floor(suerte(x+j*3.1,z)*10)],a=.12+suerte(j,x)*.04,h=.62+suerte(z,j)*.3,q=[k.S(s-a,v,2.02-h),k.S(s+a,v,2.02-h),k.S(s+a*.85,v,2.02),k.S(s-a*.85,v,2.02)];k.b.face('solid',[...q].reverse(),t);k.b.face('solid',q,t)}
 for(let j=0;j<4;j++)k.mueble('solid',telas[(i*3+j)%10],-u+.32+j*.52,-.05,.42,.56,.86,.06+suerte(j,z)*.1)
}
// Galería de Santa Librada: ventas bajo polisombra entre el andén y las fachadas de la Avenida Caracas. u sigue la avenida y v da a la calzada.
export const GALERIA=marco(2181.3,19385.3,.757,.653),techoGaleria={u:[1,47.5],v:[-9.6,-1.3],paños:10}
const verdes=['#2c5148','#35614f','#27463f','#3a6a63','#2f584a'],filasV=[techoGaleria.v[1],-5.4,techoGaleria.v[0]]
const columnas=Array.from({length:techoGaleria.paños+1},(_,i)=>techoGaleria.u[0]+(techoGaleria.u[1]-techoGaleria.u[0])*i/techoGaleria.paños)
export const parales=columnas.flatMap(u=>filasV.map(v=>[u,v])),celdaGaleria=celdaDe(GALERIA.p(24,-5))
function* galeria(k){
 const alto=(i,j)=>[2.75,3.2,2.8][j]+(suerte(i*3.7,j*1.9)-.5)*.22
 for(let i=0;i<columnas.length-1;i++){
  for(let j=0;j<2;j++){
   const c=i===4&&j?'#35608f':i===7&&!j?'#c4c8c4':verdes[floor(suerte(i+2,j+5)*5)],q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>k.S(columnas[a],filasV[b],alto(a,b)+(a>i?-.04:.04)))
   k.b.face('solid',q,c);if(k.n)k.b.face('solid',[...q].reverse(),'#1f3530')
  }
  if(i%4===3)yield
 }
 if(k.n)for(const [u,v] of parales)k.poste('solid','#7e8583',[u,v,.1],[u,v,2.75],.03,4)
 yield
}
const puestos=ventas.map((v,i)=>({v,i,celda:celdaDe(v),m:marco(v[0],v[1],cos(v[2]),sin(v[2]))}))
const mios={};for(const p of puestos)(mios[p.celda]??=[]).push(p)
export const celdasCalle=[...new Set([celdaGaleria,...Object.keys(porCelda),...Object.keys(mios),...Object.keys(arbolesFuera)])]
const alrededor=(tabla,id)=>{const [i,j]=id.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].flatMap(b=>tabla[(i+a)+'_'+(j+b)]??[]))}
export function chocaCalle(id,pon){
 const poner=(m,u,v,w,l)=>pon(...m.p(u,v),w,l,m.giro)
 for(const c of alrededor(porCelda,id)){const a=c.grande?c.L/2-1.5:c.L/2-.45,w=c.grande?3.66*min(1,c.W/60):1.5;for(const s of [-1,1])for(const v of [-w,w])poner(c.m,s*a,v,.2,.2)}
 for(const [u,v] of parales)poner(GALERIA,u,v,.14,.14)
 for(const p of mios[id]??[])poner(p.m,0,0,...medidas[p.v[3]])
}
export function arbolesCalle(id,arboles){
 const fuera=arbolesFuera[id],cerca=alrededor(mios,id);if(!fuera&&!cerca.length)return arboles
 return arboles.filter(([x,z])=>!fuera?.some(([a,b])=>Math.abs(a-x)<.3&&Math.abs(b-z)<.3)&&!cerca.some(p=>hypot(p.v[0]-x,p.v[1]-z)<1.9))
}
export function* dibujarCalle(q,id){
 const k=m=>piezas(q.b,q.altura,q.T,q.n,m,q.altura(...m.p(0,0))+.2)
 for(const [i,p] of (mios[id]??[]).entries()){yield* venta(k(p.m),p.v,p.i);if(i%6===5)yield}
 if(id===celdaGaleria)yield* galeria(k(GALERIA))
 if(q.n)for(const c of porCelda[id]??[])yield* cancha(k(c.m),c)
}
