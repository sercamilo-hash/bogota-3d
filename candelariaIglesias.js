// Templos del centro histórico y sus barrios que el catastro traía como bodegas o casas de relleno: Egipto, Belén,
// Santa Bárbara, San Juan de Dios, La Concepción, La Capuchina, La Peña y la Santísima Trinidad de Las Cruces con su claustro.
// Cada uno ocupa su predio y choca con la forma que se dibuja. Las medidas salen de la huella y de la aérea, con el carácter de cada frente;
// lo que no se alcanza a ver queda como muro liso. Las piezas de dibujo son las de centroHitos.js.
import {taller,marco,fachada,P} from './centroHitos.js'
import {altura as alturaR} from './relieve.js'
const {hypot,atan2,PI,max,min,round,ceil,cos,sin,abs}=Math
const predios={
 '10_36':[1519445681],'9_37':[2221065810],'7_38':[2220639807],'6_35':[2220389938],'6_36':[2220393987],'4_34':[2219869702],'7_40':[2220648022],'13_38':[2222003815,2222003817,2222003818]
}
export const celdasIglesias=Object.keys(predios)
export const prediosIglesias=new Set(Object.values(predios).flat())
export const sustituye=(id,celda)=>predios[celda]?.includes(id)??false
const hierro='#26292a',vidrio='#39464c',oscuro='#25211e',piedra='#a08f73',teja='#a5583f',zinc='#8b8f8f'

// ---------- Piezas ----------
export const orienta=(o,a,b)=>{const l=hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l];return marco(o,d,[-d[1],d[0]])}
const sombra=c=>'#'+[1,3,5].map(i=>round(parseInt(c.slice(i,i+2),16)*.78).toString(16).padStart(2,'0')).join('')
const neg=v=>[-v[0],-v[1]]
// Las cuatro caras de una caja del marco: norte (−v), sur (+v), oeste (−u) y este (+u), con t desde cero hasta su largo.
export const caras=(F,u,v,w,d)=>({
 n:[fachada(P(F,u-w/2,v-d/2),F.ax,neg(F.ay)),w],s:[fachada(P(F,u-w/2,v+d/2),F.ax,F.ay),w],
 o:[fachada(P(F,u-w/2,v-d/2),F.ay,neg(F.ax)),d],e:[fachada(P(F,u+w/2,v-d/2),F.ay,F.ax),d]
})
// Pone n vanos iguales a lo largo de una cara.
export function serie(f,L,paso,fn,borde=1){const m=max(1,round((L-2*borde)/paso)),g=(L-2*borde)/m;for(let i=0;i<m;i++)fn(borde+(i+.5)*g,i)}
// Banda saliente alrededor de una caja.
const faja=(k,F,u,v,w,d,y0,y1,s,c)=>k.caja(F,u,v,w+2*s,d+2*s,y0,y1,'solid',c)
// Baranda de balaustres de a hasta c, sobre la cota y.
function balaustrada(k,a,c,y,color,trazo){
 const l=hypot(c[0]-a[0],c[1]-a[1]);if(l<.6)return
 const F=orienta(a,a,c)
 k.caja(F,l/2,0,l,.3,y+.82,y+.98,'solid',color)
 k.caja(F,l/2,0,l,.34,y,y+.14,'solid',trazo)
 const m=max(1,round(l/3.2))
 for(let i=0;i<=m;i++)k.caja(F,l*i/m,0,.42,.42,y,y+1.16,'solid',color)
 if(k.n===2){const q=max(2,round(l/.42));for(let i=0;i<q;i++){const t=(i+.5)*l/q;if(abs(t/(l/m)-round(t/(l/m)))*l/m>.26)k.caja(F,t,0,.15,.15,y+.14,y+.82,'solid',color,null)}}
 else if(k.n)k.caja(F,l/2,0,l,.1,y+.14,y+.82,'solid','#b9b09c',null)
}
// Gradas que siguen el terreno, de u0 a u1 del marco: el piso de cada una va a ras de quien camina.
function gradas(k,F,u0,u1,v0,v1,paso,c){
 if(k.n<1)return
 const m=max(1,round((u1-u0)/(k.n===2?paso:paso*3))),g=(u1-u0)/m,cota=u=>max(k.altura(...P(F,u,v0)),k.altura(...P(F,u,(v0+v1)/2)),k.altura(...P(F,u,v1)))+.15
 for(let i=0;i<m;i++){
  const a=u0+i*g,y=cota(a+g/2),p=[P(F,a,v0),P(F,a+g+.02,v0),P(F,a+g+.02,v1),P(F,a,v1)]
  k.prisma(p,y-.55,y,'cement',i%2?c:'#a8a49b')
 }
}
// Reja sobre murete, de a hasta c.
export function reja(k,a,c,{murete=.5,alto=1.7,color=hierro,muro='#b3aa97',m='cement'}={}){
 const l=hypot(c[0]-a[0],c[1]-a[1]),q=max(1,ceil(l/4)),F=orienta(a,a,c)
 for(let i=0;i<q;i++){
  const t0=l*i/q,t1=l*(i+1)/q,y=max(k.altura(...P(F,t0,0)),k.altura(...P(F,t1,0))),b=min(k.altura(...P(F,t0,0)),k.altura(...P(F,t1,0)))-.4
  if(murete)k.caja(F,(t0+t1)/2,0,t1-t0,.3,b,y+murete,m,muro)
  if(!k.n)continue
  k.caja(F,t0+.05,0,.09,.09,y+murete-.1,y+murete+alto+.12,'solid',color)
  for(const h of [.14,alto-.1])k.caja(F,(t0+t1)/2,0,t1-t0,.05,y+murete+h,y+murete+h+.05,'solid',color)
  if(k.n===2)for(let t=t0+.2;t<t1;t+=.2)k.vara(P(F,t,0),y+murete,y+murete+alto,.014,color)
 }
}
export const chocaTramo=(rect,a,c,g=.3)=>rect((a[0]+c[0])/2,(a[1]+c[1])/2,hypot(c[0]-a[0],c[1]-a[1]),g,atan2(c[1]-a[1],c[0]-a[0]))
// Ventana con marco y, de cerca, cruceta.
export function ventana(k,f,t,y,w,h,{marco:mc='#e8e2d2',c=vidrio,tipo='recto',s=.05,cruz=true,color='#efe9da'}={}){
 k.vano(f,t,y,w,h,s,c,mc,tipo,'glass')
 if(k.n===2&&cruz){k.panel(f,t-.03,t+.03,y,y+h,s+.05,'solid',color);k.panel(f,t-w/2,t+w/2,y+h*.62,y+h*.62+.06,s+.05,'solid',color)}
}
// Puerta de dos hojas con tableros.
function porton(k,f,t,y,w,h,s,c,mc,tipo='medio'){
 k.vano(f,t,y,w,h,s,c,mc,tipo)
 if(k.n<2)return
 k.panel(f,t-.025,t+.025,y,y+h+(tipo==='medio'?w*.42:0),s+.05,'solid',oscuro)
 for(const q of [-1,1])for(const [a,d] of [[.12,.4],[.46,.92]])k.panel(f,t+q*w*.25-w*.15,t+q*w*.25+w*.15,y+h*a,y+h*d,s+.05,'solid',sombra(c))
}
// Cúpula o linterna: perfil [altura, radio] sobre la cota y.
const cupula=(k,c,y,perfil,lados,colores,giro=PI/8)=>k.tubo(c[0],c[1],perfil.map(([h,r])=>[y+h,r]),lados,'solid',colores,giro)

// ---------- Egipto ----------
const FE=marco([2619.4,9049.3],[.9982,.06],[-.06,.9982])
const terrazaE=[[-17,-15,-4.7],[-17,4.7,13.2]] // [u del frente, v0, v1]; llegan hasta el muro del templo
const pisoE=140,alasE=[[16.4,-11.3,28,7.2,5.2,'#efe5cc'],[4.2,10.1,7.6,8.9,6,'#efe5cc'],[17.2,10.6,17.4,8.8,8.2,'#c9c2b1'],[36,21.6,11.4,7.2,11.2,'#a5573d'],[34.6,12.8,16.8,12.6,7.6,'#c4bba8'],[51,-.3,17,8.6,7,'#b7ae9b']]
// La gradería: de la plaza (u=-22) al descanso (u=-7), en 31 peldaños.
const inicioG=-22,finG=-7,peldaños=31,bajoG=134.55
const cotaG=u=>bajoG+(pisoE-bajoG)*max(0,min(1,Math.floor((u-inicioG)/(finG-inicioG)*peldaños+1)/peldaños))
// Muros con balaustrada del atrio y alfardas, en el marco del templo: chocan por la línea.
const murosE=[[[-16.75,-14.8],[-16.75,-4.9]],[[-16.75,4.9],[-16.75,13]],[[-16.75,-4.9],[-7,-4.9]],[[-16.75,4.9],[-7,4.9]],[[-16.75,-14.8],[-.2,-14.8]],[[-16.75,13],[.4,13]],[[inicioG,-4.9],[-16.75,-4.9]],[[inicioG,4.9],[-16.75,4.9]]]
// Piso alto por donde se camina: la gradería, el descanso y las dos terrazas.
export function pisoMuelle(x,z){
 if(x<2594||x>2624||z<9032||z>9066)return null
 const a=x-FE.o[0],c=z-FE.o[1],u=a*FE.ax[0]+c*FE.ax[1],v=a*FE.ay[0]+c*FE.ay[1]
 if(u<inicioG||u>.6)return null
 if(abs(v)<=4.9)return (u<finG?cotaG(u):pisoE)-alturaR(x,z)
 return u>=-17&&v>=-15&&v<=13.2?pisoE-alturaR(x,z):null
}
function* egipto(k){
 const {n}=k,F=FE,crema='#efe5cc',ocre='#c8963c',y=pisoE-.05,yb=133.2
 const techo='#9c5a43'
 // Nave.
 k.caja(F,21.5,0,41,11.6,yb,y+8.4,'solid',crema,null)
 k.aguas(F,21.5,0,41,11.6,y+8.4,2.9,true,techo,crema,.4)
 yield
 // Frontis: calles laterales, cuerpo de la torre y portada con gablete.
 k.caja(F,1.4,0,3.2,11.4,yb,y+9.6,'solid',crema)
 for(const v of [-5.2,5.2])k.tubo(...P(F,1.4,v),[[y+9.6,.35],[y+10.5,.35],[y+10.7,.5],[y+11.6,.01]],6,'solid',crema)
 const u=-1.3,w=5.8
 k.caja(F,u,0,5.4,w,yb,y+12.4,'solid',crema)
 for(const h of [5.4,9.4,12.1])faja(k,F,u,0,5.4,w,y+h,y+h+.32,.22,ocre)
 k.caja(F,u,0,4.7,4.9,y+12.4,y+18,'solid',crema)
 faja(k,F,u,0,4.7,4.9,y+17.6,y+18.1,.4,ocre)
 const c=P(F,u,0)
 cupula(k,c,y,[[18.1,2.3],[20.6,2.3],[20.6,2.6],[21,2.6],[21,2.3],[22.2,2.1],[23.3,1.5],[24,.7],[25.4,.7],[25.4,.85],[25.6,.85],[27.6,.01]],8,[crema,ocre,ocre,ocre,'#8d9298','#8d9298','#8d9298',crema,ocre,ocre,'#8d9298'])
 k.cruzEn(c,y+27.5,1.2)
 yield
 const f=caras(F,u,0,5.4,w).o[0],fl=caras(F,1.4,0,3.2,11.4).o[0]
 k.plano(f,[[.5,y+5.7],[w-.5,y+5.7],[w/2,y+9.3]],.05,'solid',crema)
 if(n){
  for(const [a,b] of [[[.5,5.7],[w/2,9.3]],[[w-.5,5.7],[w/2,9.3]]])k.plano(f,[[a[0],y+a[1]],[a[0]+(a[0]<w/2?.45:-.45),y+a[1]],[b[0],y+b[1]-.55],[b[0],y+b[1]]],.12,'solid',ocre)
  porton(k,f,w/2,y,2.3,3.1,.08,'#6b3b22',ocre)
  k.disco(f,w/2,y+7.3,.95,.1,'solid',ocre,16);k.disco(f,w/2,y+7.3,.68,.13,'glass','#5a4238',14)
  for(const t of [.35,w-.35])k.bloque(f,t-.3,t+.3,y,y+12.1,0,.16,'solid',crema)
  for(const t of [1.3,10.1])ventana(k,fl,t,y+2.6,.8,2.2,{marco:ocre,tipo:'medio'})
  const B=caras(F,u,0,4.7,4.9)
  for(const q of ['o','e','n','s']){
   const [g,l]=B[q]
   for(const t of [l/2-.85,l/2+.85])k.vano(g,t,y+13.1,1,2.4,.04,oscuro,ocre,'medio')
   k.disco(g,l/2,y+16.9,.5,.04,'solid',ocre,12)
   if(q!=='o'){const [h,m]=caras(F,u,0,5.4,w)[q];if(q!=='e')k.vano(h,m/2,y+6.6,.9,1.9,.04,vidrio,ocre,'medio','glass')}
  }
  for(let i=0;i<8;i++){const a=i*PI/4,r=2.14;k.vano(fachada([c[0]+cos(a)*r+sin(a)*.5,c[1]+sin(a)*r-cos(a)*.5],[-sin(a),cos(a)],[cos(a),sin(a)]),.5,y+18.6,.6,1.3,.03,oscuro,null,'medio')}
  for(const q of ['n','s']){const [g,l]=caras(F,21.5,0,41,11.6)[q];serie(g,l,6.6,t=>ventana(k,g,t,y+5.2,1,1.9,{marco:ocre,tipo:'medio',cruz:false}),3)}
 }
 yield
 // Ala norte, capilla del sur y las casas de atrás de la parroquia.

 for(const [i,[a,v,l,d,h,col]] of alasE.entries()){
  const lad=i===3
  k.caja(F,a,v,l,d,yb,y+h,lad?'ladrilloFoto':'solid',col,'cement','#a39a8a')
  if(i<2)faja(k,F,a,v,l,d,y+h-.5,y+h-.18,.14,ocre)
  if(n){
   const C=caras(F,a,v,l,d)
   if(i===0)serie(C.n[0],l,3.6,t=>ventana(k,C.n[0],t,y+1.6,1.1,1.6,{marco:ocre}))
   if(i===1){porton(k,C.o[0],4.4,y,1.5,2.5,.05,oscuro,ocre);k.disco(C.o[0],4.4,y+4.4,.5,.05,'solid',ocre,12);k.disco(C.o[0],4.4,y+4.4,.33,.08,'glass',vidrio,12);serie(C.s[0],l,3.4,t=>ventana(k,C.s[0],t,y+3,1.5,1.2))}
   if(i===2||i===3)for(let q=0;q<(lad?3:2);q++)serie(C.s[0],l,3.1,t=>ventana(k,C.s[0],t,y+1.2+q*(lad?3.1:3.4),1.3,1.25,{marco:lad?'#8a4632':'#e4dfd2'}))
  }
 }
 yield
 // Atrio: dos terrazas de piedra y ladrillo con balaustrada, el descanso de la puerta y la gradería que sube por el medio.
 for(const [u0,v0,v1] of [...terrazaE,[finG,-4.7,4.7]]){
  const p=[P(F,u0,v0),P(F,-.2,v0),P(F,-.2,v1),P(F,u0,v1)]
  if(n)k.rayas(p,yb,pisoE,yb,.55,'#9a968e','#7c5e55','cement');else k.prisma(p,yb,pisoE,'cement','#98806a',null)
  k.losa(p,pisoE,'paving','#bdb8af')
 }
 if(n)for(const [a,c] of murosE.slice(0,6)){balaustrada(k,P(F,...a),P(F,...c),pisoE,crema,ocre)}
 const pasos=n===2?peldaños:n?10:3,g=(finG-inicioG)/pasos
 for(let i=0;i<pasos;i++){
  const u1=inicioG+i*g,q=k.rect(F,u1+g/2,0,g+.02,9.4),c=cotaG(u1+g-.01);k.prisma(q,c-(n===2?.6:5),c,'cement',i%2?'#a9a69f':'#9f9c95')
 }
 // Alfardas inclinadas a los lados del arranque.
 if(n)for(const v of [-4.9,4.9]){
  const l=-17-inicioG;for(let i=0;i<4;i++){const a=inicioG+l*i/4;k.caja(F,a+l/8,v,l/4,.42,yb,cotaG(a+l/4)+.75,'cement','#9a968e','solid',crema)}
 }
 yield
 // Asta y jardinera de la Plaza Hermógenes Maza.
 if(n){
  const [x,z]=astaE,h=k.altura(x,z)
  k.tubo(x,z,[[h-.4,2.3],[h+.62,2.3],[h+.62,1.9]],n===2?16:8,'solid',['#b9432f','#d9b13c'],0)
  k.tubo(x,z,[[h+.5,1.92],[h+.52,.01]],n===2?16:8,'solid','#4f7a3c',0)
  k.vara([x,z],h+.5,h+12,.07,'#d8d8d4')
  const L=marco([x,z],[0,1],[1,0]),g=fachada([x,z],[0,1],[-1,0]),r=fachada([x,z],[0,1],[1,0])
  for(const q of [g,r])for(const [a,b,col] of [[9.8,10.9,'#e3b52c'],[9.25,9.8,'#25438c'],[8.7,9.25,'#b22a2f']])k.panel(q,.08,3.2,h+a,h+b,.01,'solid',col)
 }
}
const astaE=[2588,9048.5]

// ---------- Belén ----------
const FL=marco([2152.6,9465.2],[1,0],[0,1]),GL=marco([2171,9492.7],[1,0],[0,1])
function* belen(k){
 const {n}=k,F=FL,c1='#e6dfce',c2='#d5cbb4',y=k.altura(2153,9465)+.3,yb=85.2
 k.caja(F,21.5,0,40,13,yb,y+9.4,'solid',c1,null)
 k.aguas(F,21.5,0,40,13,y+9.4,2.4,true,'#b1493d',c1,.35,'clay')
 k.caja(F,1.2,0,3,14,yb,y+10.6,'solid',c1)
 faja(k,F,1.2,0,3,14,y+10.2,y+10.8,.35,c2)
 k.caja(F,1.2,0,2.4,13.6,y+10.8,y+11.7,'solid',c1)
 for(const v of [-6.4,6.4])k.tubo(...P(F,.8,v),[[y+11.7,.36],[y+12.3,.36],[y+12.4,.5],[y+13.2,.01]],6,'solid',c2)
 yield
 // Portada en arco hondo y torre de tres cuerpos.
 const f=caras(F,1.2,0,3,14).o[0]
 k.bloque(f,4.1,5.3,yb,y+9.6,0,1.1,'solid',c1);k.bloque(f,8.7,9.9,yb,y+9.6,0,1.1,'solid',c1);k.bloque(f,3.8,10.2,y+9.1,y+10.2,0,1.35,'solid',c2)
 k.bloque(f,5.3,8.7,y+7.6,y+9.1,0,1.1,'solid',c1)
 k.plano(f,[[4.1,y+10.8],[9.9,y+10.8],[7,y+12.3]],.36,'solid',c2)
 k.caja(F,1.9,0,4.8,4.8,y+10.6,y+18.8,'solid',c1);faja(k,F,1.9,0,4.8,4.8,y+18.3,y+18.9,.35,c2);faja(k,F,1.9,0,4.8,4.8,y+12.4,y+12.7,.2,c2)
 k.caja(F,1.9,0,3.7,3.7,y+18.9,y+22.6,'solid',c1);faja(k,F,1.9,0,3.7,3.7,y+22.3,y+22.8,.3,c2)
 const c=P(F,1.9,0)
 cupula(k,c,y,[[22.8,1.35],[25.6,1.35],[25.6,1.6],[25.9,1.6],[25.9,1.3],[26.8,1],[27.4,.4],[28,.01]],8,[c1,c2,c2,c2,c1,c1,c1])
 k.cruzEn(c,y+27.9,1)
 yield
 if(n){
  // El hueco del arco: fondo oscuro, puerta de madera y arquivolta.
  k.panel(f,5.3,8.7,y,y+7.6,.03,'solid','#8f8672')
  k.remate(f,7,y+5.6,3.2,.06,'solid','#7d745f');porton(k,f,7,y,2.4,4.2,.08,'#5a3423','#c9bea4')
  k.plano(f,[[5.3,y+7.65],[5.3,y+5.6],[5.6,y+6.6],[6.1,y+7.2],[7,y+7.5]],1.12,'solid',c1);k.plano(f,[[8.7,y+7.65],[8.7,y+5.6],[8.4,y+6.6],[7.9,y+7.2],[7,y+7.5]],1.12,'solid',c1)
  for(const t of [1.9,12.1]){ventana(k,f,t,y+3.4,1,2.3,{marco:c2,tipo:'medio'});for(const s of [-1.35,1.35])k.bloque(f,t+s-.22,t+s+.22,y,y+10.2,0,.2,'solid',c2)}
  const A=caras(F,1.9,0,4.8,4.8),B=caras(F,1.9,0,3.7,3.7)
  for(const q of ['o','n','s','e']){
   const [g]=A[q],[h]=B[q]
   k.disco(g,2.4,y+15.6,1.15,.05,'solid',c2,18);k.disco(g,2.4,y+15.6,.9,.08,'solid','#f1ede1',18)
   if(n===2){k.panel(g,2.37,2.43,y+15.6,y+16.25,.11,'solid',oscuro);k.plano(g,[[2.4,y+15.56],[2.88,y+15.5],[2.88,y+15.57],[2.4,y+15.64]],.11,'solid',oscuro)}
   for(const t of [.35,4.45])k.bloque(g,t-.3,t+.3,y+12.7,y+18.3,0,.14,'solid',c2)
   for(const t of [1.05,2.65])k.vano(h,t,y+19.4,.85,1.9,.04,oscuro,c2,'medio')
  }
  for(let i=0;i<8;i+=1){const a=i*PI/4,r=1.27;k.vano(fachada([c[0]+cos(a)*r+sin(a)*.4,c[1]+sin(a)*r-cos(a)*.4],[-sin(a),cos(a)],[cos(a),sin(a)]),.4,y+23.2,.5,1.4,.03,oscuro,null,'medio')}
  for(const q of ['n','s']){const [g,l]=caras(F,21.5,0,40,13)[q];serie(g,l,5.7,t=>{ventana(k,g,t,y+5.2,1.1,2.3,{marco:c2,tipo:'medio',cruz:false});if(n===2)k.bloque(g,t+2.6,t+3.1,yb,y+8.8,0,.28,'solid',c2)},1.6)}
 }
 yield
 gradas(k,F,-10.5,-.2,-7.4,7.6,.72,'#b3aea5')
 // Casa cural y salones detrás del templo.
 const G=GL,yg=k.altura(2171,9490),blanco='#e9e4d8'
 k.caja(G,0,0,9.4,42.6,yg-3,yg+6.2,'solid',blanco,null);k.aguas(G,0,0,9.4,42.6,yg+6.2,2.2,false,teja,blanco,.5)
 k.caja(G,14.2,-13.2,18.6,16.4,yg-3,yg+6.4,'solid','#d8d1c1','cement',zinc)
 if(n){
  const C=caras(G,0,0,9.4,42.6)
  for(const q of ['o','e'])serie(C[q][0],42.6,3.6,t=>{if(q==='e'&&t<17.5)return;for(const h of [1,4])ventana(k,C[q][0],t,yg+h,1.1,1.3,{marco:'#7a4a34'})})
  const D=caras(G,14.2,-13.2,18.6,16.4);for(const q of ['e','s'])serie(D[q][0],D[q][1],3.8,t=>ventana(k,D[q][0],t,yg+3.6,1.9,1.2))
 }
}

// ---------- Santa Bárbara ----------
const FB=marco([1738.2,9680.9],[.9992,.04],[-.04,.9992])
const muroB=[[[1735,9664.8],[1734.7,9678.4]],[[1734.6,9681.6],[1734.2,9693.6]],[[1735,9664.8],[1749.8,9665.4]]]
function* barbara(k){
 const {n}=k,F=FB,cal='#f1eee6',y=k.altura(1739,9680)+.12,yb=46.5,tj='#9f553c'
 // Un solo hastial encalado: la vertiente del sur baja más que la del norte.
 const perfil=[[-9.6,0],[-9.6,10.2],[-1.2,15],[9.6,8.2],[9.6,0]],L=51.5
 const en=(u,v,h)=>{const q=P(F,u,v);return [q[0],y+h,q[1]]},eje=(u,h=6)=>en(u,0,h)
 for(const u of [0,L]){const ref=eje(L/2);k.poli('solid',cal,[en(u,-9.6,-2),en(u,-9.6,10.2),en(u,-1.2,15),en(u,9.6,8.2)],ref);k.poli('solid',cal,[en(u,-9.6,-2),en(u,9.6,8.2),en(u,9.6,-2)],ref)}
 for(const [v,h] of [[-9.6,10.2],[9.6,8.2]])k.poli('solid',cal,[en(0,v,-2),en(L,v,-2),en(L,v,h),en(0,v,h)],eje(L/2))
 for(const [v,h,s] of [[-10.1,9.95,-1],[10.2,7.85,1]])k.poli('clay',tj,[en(-.45,v,h),en(L+.4,v,h),en(L+.4,-1.2,15.1),en(-.45,-1.2,15.1)],en(L/2,-1.2,0))
 yield
 // Capillas del norte, más bajas y metidas del frente.
 k.caja(F,30.4,-12.6,35.6,6,yb,y+5.4,'solid',cal,null)
 k.poli('clay',tj,[en(12.3,-16,5.1),en(48.5,-16,5.1),en(48.5,-9.5,8.1),en(12.3,-9.5,8.1)],en(30,-12,0))
 for(const u of [12.6,48.2])k.poli('solid',cal,[en(u,-15.6,5.2),en(u,-9.6,5.2),en(u,-9.6,8)],eje(30,2))
 // Torre baja de teja al sur.
 k.caja(F,4.6,8.4,3.6,3.6,yb,y+11.6,'solid',cal,null);k.cuatroAguas(F,4.6,8.4,3.6,3.6,y+11.6,1.4,tj,.4)
 yield
 const f=fachada(P(F,0,-9.6),F.ay,neg(F.ax)),t0=8.4
 // Portada de piedra dorada: pilastras pareadas, entablamento y remates.
 const oro='#b4aa97',borde='#8f8674'
 k.bloque(f,t0-2.9,t0+2.9,yb,y+7,0,.35,'cement',oro)
 k.bloque(f,t0-3.2,t0+3.2,y+7,y+7.8,0,.75,'cement',oro)
 for(const s of [-1,1])k.bloque(f,t0+s*2.5-.55,t0+s*2.5+.55,yb,y+7,.35,.75,'cement',oro)
 for(const s of [-1,1]){const q=k.en(f,t0+s*2.5,.4);k.tubo(...q,[[y+7.8,.42],[y+8.7,.42],[y+8.8,.6],[y+9.8,.01]],6,'cement',oro)}
 if(n){
  porton(k,f,t0,y,2.5,3.7,.37,'#8b3a31',borde)
  ventana(k,f,t0,y+9.6,1.4,2.1,{marco:'#d9d2c0'})
  ventana(k,f,t0+7,y+3.7,.8,1.2,{marco:'#d9d2c0'})
  k.vano(f,t0+4.4,y+.1,.9,2.1,.05,'#8b3a31',oro)
  const N=fachada(P(F,12.6,-15.6),F.ay,neg(F.ax));k.vano(N,3.4,y+.6,1.3,2,.05,'#a4452f','#d9d2c0','medio')
  const T=caras(F,4.6,8.4,3.6,3.6);for(const q of ['o','s','n','e']){const [g]=T[q];k.vano(g,1.8,y+8.9,1,1.3,.04,oscuro,null,'medio');if(q==='o')for(const t of [1.2,2.4])k.vano(g,t,y+5.4,.35,1.6,.04,oscuro)}
  const S=fachada(P(F,0,9.6),F.ax,F.ay),M=fachada(P(F,12.6,-15.6),F.ax,neg(F.ay))
  serie(S,L,8.2,t=>t>8&&ventana(k,S,t,y+4.6,1.1,1.5,{marco:'#d9d2c0'}),3)
  serie(M,35.6,7,t=>ventana(k,M,t,y+2.6+max(0,(t-20)*.05),1,1.3,{marco:'#d9d2c0'}),2)
 }
 yield
 // Muro del atrio sobre la Séptima, con reja y paso al frente de la portada.
 for(const [a,c] of muroB)reja(k,a,c,{murete:.95,alto:1.5,muro:'#a6a196'})
 if(n)for(const [x,z] of [muroB[0][1],muroB[1][0]]){const h=k.altura(x,z);k.caja(marco([x,z],[1,0],[0,1]),0,0,.7,.7,h-.4,h+2.6,'cement','#a6a196')}
}

// ---------- San Juan de Dios ----------
const FJ=marco([1434.1,8774],[.9937,.1118],[-.1118,.9937])
const rejaJ=[[P(FJ,.4,-2.3),P(FJ,8.2,-2.3)],[P(FJ,11,-2.3),P(FJ,13.6,-2.3)],[P(FJ,.4,-2.3),P(FJ,.4,-.1)]]
function* sanJuan(k){
 const {n}=k,F=FJ,cr='#e9e2cc',rojo='#7c463e',y=k.altura(1437,8780)+.2,yb=43.8,tj='#94523c'
 // Tres naves: la del medio, alta y con claraboyas; las de los lados, bajo un faldón.
 k.caja(F,9.6,22.8,8.8,45.4,yb,y+10.2,'solid',cr,null);k.aguas(F,9.6,22.8,8.8,45.4,y+10.2,2.3,false,tj,cr,.45)
 const at=(u,v,h)=>{const q=P(F,u,v);return [q[0],y+h,q[1]]}
 for(const [u0,u1,v0] of [[0,5.2,0],[19.4,14,4.2]]){
  const a=min(u0,u1),l=abs(u1-u0)
  k.caja(F,a+l/2,(v0+45.5)/2,l,45.5-v0,yb,y+6,'solid',cr,null)
  const e=u0+(u0<u1?-.5:.5)
  k.poli('clay',tj,[at(e,v0-.4,5.75),at(e,45.9,5.75),at(u1,45.9,8.2),at(u1,v0-.4,8.2)],at((u0+u1)/2,22,0))
  for(const v of [v0,45.5])k.poli('solid',cr,[at(u0,v,6),at(u1,v,6),at(u1,v,8.1)],at((u0+u1)/2,22,5))
 }
 yield
 // Torrecilla con espadaña, cupulín y cruz sobre la Calle 12.
 k.caja(F,16.6,1.2,5.6,6,yb,y+9.2,'solid',cr,null);k.cuatroAguas(F,16.6,1.2,5.6,6,y+9.2,1.1,tj,.45)
 k.caja(F,16.6,1.2,2.9,2.9,y+9.6,y+12.8,'solid',cr);faja(k,F,16.6,1.2,2.9,2.9,y+12.5,y+12.9,.22,cr)
 const c=P(F,16.6,1.2);cupula(k,c,y,[[12.9,1.35],[13.8,1.1],[14.5,.55],[14.8,.3],[15.3,.3],[15.6,.01]],8,cr);k.cruzEn(c,y+15.5,1.1)
 const frente=fachada(P(F,0,0),F.ax,neg(F.ay)),oeste=fachada(P(F,0,0),F.ay,neg(F.ax)),torre=caras(F,16.6,1.2,5.6,6),alta=fachada(P(F,5.2,0),F.ay,neg(F.ax))
 // Zócalo rojo y machón de piedra en la esquina.
 k.panel(oeste,0,45.5,yb,y+2.3,.05,'solid',rojo);k.panel(frente,0,14,yb,y+2.3,.05,'solid',rojo);k.panel(torre.n[0],0,5.6,yb,y+2.3,.05,'solid',rojo)
 k.caja(F,.35,.1,1.3,1.3,yb,y+5.4,'cement','#979080')
 if(n){
  porton(k,frente,9.6,y,2.3,3.3,.08,'#4b3426','#b7a688');k.vano(frente,3,y+.9,1,3,.08,vidrio,'#b7a688','medio','glass')
  k.vano(frente,12.6,y+.9,1,3,.08,vidrio,'#b7a688','medio','glass');k.vano(frente,9.6,y+6.6,1.1,2,.05,vidrio,'#cfc4a8','recto','glass')
  k.vano(torre.n[0],2.8,y+6.6,1.1,1.3,.05,vidrio,'#cfc4a8','recto','glass');k.vano(torre.n[0],2.8,y+.9,1,2.8,.08,vidrio,'#b7a688','medio','glass')
  for(const q of ['n','s','e','o'])k.vano(caras(F,16.6,1.2,2.9,2.9)[q][0],1.45,y+10.2,1.1,1.2,.03,'#7b2f28',null,'medio')
  serie(alta,45.4,6.4,t=>ventana(k,alta,t,y+8.6,1.2,1.1,{marco:'#6a4734',cruz:false}),1)
  k.vano(oeste,18.4,y,1.5,3,.09,oscuro,'#979080')
  for(const t of [8.8,14.2,24,31,38.5]){k.panel(oeste,t-.06,t+.06,y,y+5.7,.1,'solid','#5b3a2c')}
  for(const t of [28,41.5])ventana(k,oeste,t,y+3.3,1,1.4,{marco:'#cfc4a8'})
 }
 yield
 for(const [a,b] of rejaJ)reja(k,a,b,{murete:0,alto:2.1,color:'#17191a'})
 if(n)for(const u of [1.9,4.6,6.8,12.4]){const q=P(F,u,-1.2),h=k.altura(...q);k.tubo(...q,[[h,.42],[h+1.4,.5],[h+3,.01]],n===2?7:4,'solid','#37502f')}
}

// ---------- La Concepción ----------
const FN=marco([1468.8,8992.4],[.9931,.1176],[-.1176,.9931]),alasN=[[7.4,-22.6,10.6,19.6,false],[29.6,-21.4,8.6,17.4,false],[50.2,-19.2,9.2,12.8,false],[30,-28.4,34.8,6.4,true]]
function* concepcion(k){
 const {n}=k,F=FN,cal='#efebe0',rojo='#7c4840',y=k.altura(1497,8997)+.15,yb=44.6,tj='#a05a42'
 // El templo corre a lo largo de la Calle 10; atrás, el claustro.
 k.caja(F,28.1,-6.4,56,12.8,yb,y+9.4,'solid',cal,null);k.aguas(F,28.1,-6.4,56,12.8,y+9.4,2.9,true,tj,cal,.55)
 for(const [u,v,w,d,e] of alasN){k.caja(F,u,v,w,d,yb,y+7.2,'solid',cal,null);k.aguas(F,u,v,w,d,y+7.2,1.7,e,tj,cal,.4)}
 yield
 const s=fachada(P(F,0,0),F.ax,F.ay),e=caras(F,28.1,-6.4,56,12.8).e[0],o=caras(F,28.1,-6.4,56,12.8).o[0]
 k.panel(s,0,56.1,yb,y+2.7,.05,'solid',rojo);k.panel(e,0,12.8,yb,y+2.7,.05,'solid',rojo);k.panel(o,0,12.8,yb,y+2.7,.05,'solid',rojo)
 k.bloque(s,-.2,56.2,y+9.05,y+9.4,0,.35,'solid','#6d4a37')
 // Dos portadas gemelas de piedra, como en las iglesias de monjas.
 const oro='#b8b0a1'
 for(const t of [28.6,47.6]){
  k.bloque(s,t-2.1,t+2.1,yb,y+5.6,0,.4,'cement',oro);k.bloque(s,t-2.45,t+2.45,y+5.6,y+6.15,0,.85,'cement',oro)
  if(!n)continue
  porton(k,s,t,y,2.3,3.3,.42,'#3c2b22','#8c8475')
  for(const q of [-1.65,1.65])k.bloque(s,t+q-.28,t+q+.28,y,y+5.6,.4,.58,'cement','#a89f90')
  ventana(k,s,t,y+6.7,1.2,1.7,{marco:oro})
 }
 if(n){
  for(const t of [5.5,13.5,20.5,37.6,53]){ventana(k,s,t,y+6.2,1.2,1.7,{marco:'#d6cdb8'})}
  for(const h of [1.3,5.2])serie(e,12.8,3.6,t=>ventana(k,e,t,y+h,1.1,1.8,{marco:'#d6cdb8'}))
  const E=caras(F,50.2,-19.2,9.2,12.8).e[0];serie(E,12.8,3.4,t=>{for(const h of [1,4.3])ventana(k,E,t,y+h,1.1,1.6,{marco:'#d6cdb8'})})
  const p=k.rect(F,29.6,-20,45,14);k.losa(p,max(...p.map(q=>k.altura(...q)))+.12,'paving','#a79c8b')
  const f=k.en(s,31.6,.1);k.panel(s,31.2,32.2,y+3.4,y+4.7,.12,'solid','#33383a')
 }
}

// ---------- La Capuchina ----------
const frenteC=[[1157.6,8492],[1161.3,8471.4]]
function* capuchina(k){
 const {n}=k,c1='#e4e1d8',c2='#cfcabd',puerta='#6d2f27',l=hypot(3.7,20.6),d=[3.7/l,-20.6/l],nn=[-d[1],d[0]]
 const f=fachada(frenteC[0],d,nn),F=FC,y=k.altura(1160,8482)+.18,yb=41 // u hacia adentro, v hacia el norte
 k.caja(F,19,8,35,14.6,yb,y+7.6,'solid',c1,null);k.aguas(F,19,8,35,14.6,y+7.6,2.6,true,zinc,c1,.3,'cement')
 k.caja(F,19,18.2,34,5.6,yb,y+6.2,'solid',c1,'cement',zinc)
 yield
 k.caja(F,.9,7.75,1.8,15.5,yb,y+7.4,'solid',c1);k.caja(F,.9,18.2,1.8,5.4,yb,y+7.6,'solid',c1)
 k.bloque(f,.4,15.6,y+7.1,y+7.7,0,.35,'solid',c2);k.bloque(f,15.5,20.9,y+7.3,y+7.8,0,.3,'solid',c2)
 // Hombros que suben hacia la torre.
 for(const s of [-1,1])k.plano(f,[[8+s*7.4,y+7.7],[8+s*3.2,y+7.7],[8+s*3.2,y+10],[8+s*4.4,y+8.7]],.03,'solid',c1)
 k.caja(F,1.6,8,4.4,6.4,yb,y+9.4,'solid',c1);k.plano(f,[[4.6,y+9.1],[11.4,y+9.1],[8,y+10.8]],.66,'solid',c2)
 k.caja(F,2.4,8,5,5,y+9.4,y+15,'solid',c1);faja(k,F,2.4,8,5,5,y+14.6,y+15.2,.35,c2)
 const c=P(F,2.4,8)
 cupula(k,c,y,[[15.2,1.75],[21.4,1.75],[21.4,2.15],[21.9,2.15],[21.9,1.7],[23,1.05],[26.4,.01]],8,[c1,c2,c2,c2,c1,c1]);k.cruzEn(c,y+26.2,1)
 for(const a of [-2.1,2.1])for(const b of [.3,4.5])k.tubo(...P(F,b,8+a),[[y+15.2,.3],[y+16,.3],[y+17,.01]],5,'solid',c2)
 yield
 if(n){
  const g=caras(F,1.6,8,4.4,6.4).o[0]
  porton(k,g,3.2,y,2.4,3.6,.06,'#2f2521',c2)
  for(const t of [2.6,13.4])porton(k,f,t,y,1.7,2.9,.05,puerta,c2)
  for(const t of [17.6,18.8])k.vano(f,t,y+1.7,.55,3.6,.05,vidrio,c2,'recto','glass')
  for(const t of [.5,5.1,10.9,15.5])k.bloque(f,t-.28,t+.28,y,y+7.1,0,.18,'solid',c2)
  const T=caras(F,2.4,8,5,5)
  for(const q of ['o','n','s','e']){k.vano(T[q][0],2.5,y+10.4,1.3,2.5,.04,oscuro,c2,'medio');for(const t of [.35,4.65])k.bloque(T[q][0],t-.26,t+.26,y+9.6,y+14.6,0,.14,'solid',c2)}
  for(let i=0;i<8;i++){const a=i*PI/4+atan2(d[1],d[0]),r=1.64,q=fachada([c[0]+cos(a)*r+sin(a)*.5,c[1]+sin(a)*r-cos(a)*.5],[-sin(a),cos(a)],[cos(a),sin(a)]);if(i%2===0){k.disco(q,.5,y+16.3,.38,.03,'solid','#5a6166',10);k.vano(q,.5,y+18,.6,1.7,.03,oscuro,null,'medio')}}
  const S=caras(F,19,8,35,14.6);for(const q of ['n','s'])serie(S[q][0],35,5.6,t=>ventana(k,S[q][0],t,y+4.4,1,2,{marco:c2,tipo:'medio',cruz:false}),2)
 }
 yield
 for(const [a,b] of rejaC)reja(k,a,b,{murete:.45,alto:1.9,color:'#2c3a34'})
}
// La reja corre a tres metros y medio del frente y deja libre la entrada.
const FC=(l=>marco(frenteC[0],[-20.6/l,-3.7/l],[3.7/l,-20.6/l]))(hypot(3.7,20.6))
const nC=[.9842,.1768],fuera=([x,z],s)=>[x+nC[0]*s,z+nC[1]*s],tC=t=>[frenteC[0][0]+3.7*t/20.93,frenteC[0][1]-20.6*t/20.93]
const rejaC=[[fuera(tC(0),3.4),fuera(tC(6.4),3.4)],[fuera(tC(9.8),3.4),fuera(tC(20.8),3.4)],[tC(0),fuera(tC(0),3.4)]]

// ---------- Santísima Trinidad y claustro de Las Cruces ----------
const FT=marco([1718.9,10099.4],[.9965,.0835],[-.0835,.9965])
const casasT=[[10,-15.2,17.6,15,9.6,'#d9d1be'],[8.4,16.42,16.4,17.25,11.6,'#dcd8bd']]
const claustroT=[[61,-14.8,86,9.4,true],[49.5,5,9,30,false],[73,5,10.6,30,false],[96,5,13.4,30,false],[73,23.4,60,6.6,true]]
function* trinidad(k){
 const {n}=k,F=FT,y=k.altura(1719,10099)+.2,yb=49
 const crema='#e6d6a0',azul='#a9bccf',base='#5f7ba6',cafe='#7e6056',blanco='#ece7da',gris='#a9a69d',tj='#a05a42'
 // Nave, crucero y cúpula.
 k.caja(F,22,0,40,12.6,yb,y+9.6,'solid',blanco,null);k.aguas(F,22,0,40,12.6,y+9.6,2.6,true,tj,blanco,.4)
 k.caja(F,29,0,9.6,17,yb,y+10.4,'solid',blanco,'cement',gris)
 const c=P(F,29,0)
 cupula(k,c,y,[[10.4,4.1],[13.6,4.1],[13.6,4.5],[14,4.5],[14,4.1],[16,3.6],[17.6,2.4],[18.3,1],[19.6,1],[19.6,1.2],[20.8,.01]],n===2?16:8,[blanco,azul,azul,azul,'#cfd5d6','#bfc7ca','#cfd5d6',blanco,azul,azul],0);k.cruzEn(c,y+20.7,1)
 yield
 // Frente de colores: calles laterales con nicho y óculo, cuerpo central saliente y torre gris.
 k.caja(F,1,0,2,15.8,yb,y+9.4,'solid',crema);k.caja(F,-.1,0,1.8,7.8,yb,y+9,'solid',crema)
 const f=caras(F,1,0,2,15.8).o[0],g=caras(F,-.1,0,1.8,7.8).o[0]
 k.bloque(f,-.15,15.95,y+8.9,y+9.6,0,.4,'solid',azul);k.bloque(g,-.1,7.9,y+8.7,y+9.3,0,.45,'solid',azul)
 k.caja(F,1.6,0,4.8,4.8,y+9,y+16.4,'cement',gris);k.caja(F,1.6,0,5.4,5.4,y+16.4,y+16.9,'cement',gris)
 for(const s of [-1,1])for(const [w,h] of [[1.7,10.8],[.9,12]])k.caja(F,1.2,s*(2.4+w/2),2.4,w,y+9.4,y+h,'cement',gris)
 const q=P(F,1.6,0);cupula(k,q,y,[[16.9,2.3],[18.6,2.1],[19.9,1.4],[20.4,.5],[21.4,.01]],n===2?12:8,'#dcd8cc',0);k.cruzEn(q,y+21.2,1)
 yield
 if(n){
  // Franjas azules sobre el crema y zócalo azul.
  for(let h=2.6;h<8.6;h+=1.5)k.panel(f,0,15.8,y+h,y+h+.75,.03,'solid',azul)
  for(const [m,L,s] of [[f,15.8,.05],[g,7.8,.05]]){k.panel(m,0,L,y+.55,y+2.1,s,'solid',base);k.panel(m,0,L,yb,y+.55,s+.03,'cement','#b49a5c')}
  for(const t of [1.95,13.85]){
   k.panel(f,t-1.35,t+1.35,y+2.3,y+5.5,.07,'solid',cafe);k.vano(f,t,y+2.7,1.2,1.9,.1,vidrio,'#efe3b8','medio','glass')
   k.panel(f,t-1.5,t+1.5,y+5.6,y+5.85,.14,'solid',blanco);k.panel(f,t-1.35,t+1.35,y+5.85,y+8.6,.07,'solid',cafe)
   k.disco(f,t,y+7.25,1.05,.1,'solid',blanco,18);k.disco(f,t,y+7.25,.78,.13,'solid','#aebfca',18)
   if(n===2)for(let i=-2;i<=2;i++)k.panel(f,t+i*.22-.02,t+i*.22+.02,y+2.75,y+4.6,.16,'solid','#d9d6cb')
  }
  k.panel(g,1.9,5.9,y+.55,y+4.4,.08,'solid','#c2ab78');porton(k,g,3.9,y+.1,2.2,3,.12,'#4a2f24','#c2ab78')
  for(const t of [1,6.8]){k.panel(g,t-.7,t+.7,y+2.2,y+5,.07,'solid',blanco);for(const s of [-.32,.32])k.panel(g,t+s-.24,t+s+.24,y+2.4,y+4.8,.1,'glass',vidrio)}
  k.disco(g,3.9,y+5.4,.6,.1,'solid','#c4b48c',12)
  k.bloque(g,.1,7.7,y+6.1,y+6.4,0,.3,'solid',azul);k.panel(g,1,6.8,y+6.6,y+8.4,.05,'glass','#4d5a63')
  for(let i=0;i<8;i++)k.panel(g,1.15+i*.78,1.35+i*.78,y+6.6,y+8.4,.12,'solid',blanco)
  const T=caras(F,1.6,0,4.8,4.8);for(const e of ['o','n','s','e']){k.disco(T[e][0],2.4,y+11,.8,.04,'solid','#5d666b',14);for(const t of [1.6,3.2])k.panel(T[e][0],t-.45,t+.45,y+12.6,y+15.6,.04,'solid',oscuro)}
  for(let i=0;i<8;i++){const a=i*PI/4+PI/8,r=n===2?4.03:3.8;k.vano(fachada([c[0]+cos(a)*r+sin(a)*.6,c[1]+sin(a)*r-cos(a)*.6],[-sin(a),cos(a)],[cos(a),sin(a)]),.6,y+11.2,.8,1.4,.04,vidrio,blanco,'medio','glass')}
 }
 yield
 // Vecinos del mismo predio sobre la Séptima y claustro de teja con sus patios.
 const casas=casasT
 for(const [i,[u,v,w,d,h,col]] of casas.entries()){
  k.caja(F,u,v,w,d,yb,y+h,'solid',col,'cement','#a29a8b');const m=caras(F,u,v,w,d).o[0]
  k.panel(m,0,d,yb,y+3,.05,i?'ladrilloFoto':'solid',i?'#a55f45':'#8c8272')
  if(n){for(let p=1;p*2.9+2<h;p++){serie(m,d,3.4,t=>ventana(k,m,t,y+.9+p*2.9,1.6,1.4,{marco:'#8d9a72'}));k.bloque(m,0,d,y+p*2.9+.1,y+p*2.9+.3,0,.3,'solid',i?'#8d9a72':col)}
   serie(m,d,4,t=>k.panel(m,t-1.1,t+1.1,y+.1,y+2.5,.08,'solid','#5a5f60'))}
 }
 const cl=claustroT,yc=k.altura(...P(F,60,0))+.3
 // Medianería del sur: la casa vecina no trae ese muro porque lo tapaba el lote.
 {const G=orienta([1717.2,10124.15],[1717.2,10124.15],[1782.4,10128.45]);k.caja(G,32.6,0,65.3,.24,yb,y+4.9,'cement','#b3ac9e')}
 for(const [u,v,w,d,e] of cl){k.caja(F,u,v,w,d,yb,yc+7.4,'solid',blanco,null);k.aguas(F,u,v,w,d,yc+7.4,2,e,tj,blanco,.5)}
 yield
 if(n){
  const N=caras(F,61,-14.8,86,9.4).n[0],E=caras(F,96,5,13.4,30).e[0]
  k.panel(N,0,86,yb,yc+1,.04,'solid','#9c8f7c')
  serie(N,86,4.1,(t,i)=>{const h=k.altura(...k.en(N,t,1))+.2;for(const p of [1.4,4.7])if(yc+p+1.7<yc+7.2&&yc+p>h+.4)ventana(k,N,t,yc+p,1.1,1.7,{marco:'#8a5b4a'})},2)
  serie(E,30,4,t=>ventana(k,E,t,yc+4.6,1.1,1.6,{marco:'#8a5b4a'}))
  for(const [u,w] of [[60.8,13],[83.8,11]]){const p=k.rect(F,u,4.8,w,29);k.losa(p,max(...p.map(r=>k.altura(...r)))+.1,'paving','#a8a49b')}
 }
}

// ---------- La Peña ----------
const FP=marco([3338.5,9602.6],[.98,.199],[-.199,.98]),FQ=marco([3407.8,9611.8],[.992,.126],[-.126,.992]),FR=marco([3354.3,9580.2],[.999,-.04],[.04,.999])
// Cuerpos bajos de teja: marco, [centro u, centro v, ancho, fondo], alto y alto de la cubierta.
const cuerposP=[[FP,[30.4,3.4,17,14.8],6.4,2.6],[FP,[45.6,3.8,13.2,15],6.6,2.6],[FQ,[0,0,12.6,29],6.8,2.4],[FQ,[-2.6,-23.4,21,13.4],5.8,2],[FR,[0,0,23,13.6],6.2,2.2]]
const rejaP=[P(FP,7.6,8.9),P(FP,13.6,9.6)]
function* pena(k){
 const {n}=k,F=FP,cal='#eceae3',tj='#8f5640',madera='#4b382c',y=k.altura(...P(F,4,0))+.2,yb=k.cota([P(F,-1,-7),P(F,-1,7),P(F,24,7)])-1
 // Nave encalada de teja, con su crucero corto y la cúpula de ladrillo.
 k.caja(F,11.6,0,22.4,12.6,yb,y+7.2,'solid',cal,null);k.aguas(F,11.6,0,22.4,12.6,y+7.2,2.2,true,tj,cal,.6)
 k.caja(F,18.6,8.4,8.6,5,yb,y+6.6,'solid',cal,null);k.aguas(F,18.6,8.2,8.6,5.4,y+6.6,1.7,false,tj,cal,.4)
 const c=P(F,18.6,1.6)
 cupula(k,c,y,[[7.4,4],[10,4],[10,4.3],[10.3,4.3],[10.3,3.9],[11.6,3.6],[12.9,2.7],[13.7,1.3],[14,.85],[15.4,.85],[15.4,1.1],[15.7,1.1],[16.5,.01]],n===2?16:8,[cal,cal,cal,cal,'#8a4c38','#8a4c38','#8a4c38','#8a4c38',cal,'#8a4c38','#8a4c38','#8a4c38'],PI/16);k.cruzEn(c,y+16.4,.9)
 yield
 // Frontis con esquinas de piedra y dos torrecillas de aguja.
 k.caja(F,.3,0,1.4,13,yb,y+8.6,'solid',cal);k.aguas(F,.4,0,1.2,7,y+8.6,1.6,false,tj,cal,.1)
 for(const v of [-5.2,5.2]){k.caja(F,.9,v,2.3,2.3,y+8.6,y+11,'solid',cal);faja(k,F,.9,v,2.3,2.3,y+10.7,y+11,.16,cal);cupula(k,P(F,.9,v),y,[[11,1.15],[11.4,.8],[14,.01]],n?8:4,cal)}
 const f=caras(F,.3,0,1.4,13).o[0],s=fachada(P(F,.4,6.3),F.ax,F.ay)
 for(const v of [-6.35,6.35])k.caja(F,.2,v,1.5,.6,yb,y+7.4,'cement','#9c8d76')
 if(n){
  porton(k,f,6.5,y,2.3,3.2,.07,madera,'#a4967f');ventana(k,f,6.5,y+5.6,1.2,1.6,{marco:'#a4967f'})
  for(const v of [-5.2,5.2]){const g=caras(F,.9,v,2.3,2.3);for(const q of ['o','n','s'])k.vano(g[q][0],1.15,y+9.2,.8,1,.03,oscuro,null,'medio')}
  for(const t of [10.6,13.2])ventana(k,s,t,y+4,.9,1.6,{marco:'#d8d4c8',c:madera,cruz:false})
  // Contrafuertes del costado sur.
  for(const u of [14.6,22.6])for(const [a,h] of [[1.5,2.6],[.8,5]])k.caja(F,u,10.9+a/2,1,a,yb,y+h,'solid',cal)
 }
 yield
 for(const [i,[G,[u,v,w,d],h,t]] of cuerposP.entries()){
  const e=[[u-w/2,v-d/2],[u+w/2,v-d/2],[u+w/2,v+d/2],[u-w/2,v+d/2]].map(q=>k.altura(...P(G,...q))),b=(max(...e)+min(...e))/2+.4
  k.caja(G,u,v,w,d,min(...e)-.6,b+h,'solid',cal,null);k.cuatroAguas(G,u,v,w,d,b+h,t,i>1?'#a8674d':tj,.6)
  if(n){const C=caras(G,u,v,w,d);for(const q of ['n','s','o','e'])serie(C[q][0],C[q][1],4.4,(r,j)=>{const p=k.en(C[q][0],r,.6);if(b+1.6<k.altura(...p)+.5)return;ventana(k,C[q][0],r,b+1.6,1.1,1.4,{marco:'#d8d4c8',c:madera,cruz:n===2&&i>1})})}
  if(i%2)yield
 }
 reja(k,...rejaP,{murete:.35,alto:1.5})
 if(n)gradas(k,F,-5,-.45,-2.6,2.6,.8,'#b3aea5')
 if(n)for(const u of [8.6,10.6,12.6]){const q=P(F,u,8.1),h=k.altura(...q);k.tubo(...q,[[h-.2,.32],[h+1.8,.42],[h+4,.01]],n===2?7:4,'solid','#37502f')}
}

// Lo que choca de cada predio es lo que se dibuja, no el lote entero: [centro u, centro v, ancho, fondo] en su marco.
const caja=(F,[u,v,w,d])=>[P(F,u-w/2,v-d/2),P(F,u+w/2,v-d/2),P(F,u+w/2,v+d/2),P(F,u-w/2,v+d/2)]
const plantas={
 1519445681:[[FE,[21.5,0,41,11.6]],[FE,[1.4,0,3.2,11.4]],[FE,[-1.3,0,5.4,5.8]],...alasE.map(q=>[FE,q])],
 2221065810:[[FL,[21.5,0,40,13]],[FL,[1.2,0,3,14]],[FL,[-.8,-2.3,1.2,1.2]],[FL,[-.8,2.3,1.2,1.2]],[GL,[0,0,9.4,42.6]],[GL,[14.2,-13.2,18.6,16.4]]],
 2220639807:[[FB,[25.75,0,51.5,19.2]],[FB,[30.4,-12.6,35.6,6]],[FB,[4.6,8.4,3.6,3.6]],[FB,[-.35,-1.2,.7,6.2]]],
 2220389938:[[FJ,[7,22.75,14,45.5]],[FJ,[16.7,24.85,5.4,41.3]],[FJ,[16.6,1.2,5.6,6]]],
 2220393987:[[FN,[28.1,-6.4,56,12.8]],[FN,[28.6,.3,4.4,.8]],[FN,[47.6,.3,4.4,.8]],...alasN.map(q=>[FN,q])],
 2219869702:[[FC,[19,8,35,14.6]],[FC,[19,18.2,34,5.6]],[FC,[.9,7.75,1.8,15.5]],[FC,[.9,18.2,1.8,5.4]],[FC,[1.6,8,4.4,6.4]]],
 2222003815:[[FP,[11.6,0,22.4,12.6]],[FP,[18.6,8.4,8.6,5]],[FP,[.3,0,1.6,13.3]],...cuerposP.slice(0,3).map(q=>[q[0],q[1]])],2222003818:[cuerposP[3].slice(0,2)],2222003817:[cuerposP[4].slice(0,2)],
 2220648022:[[FT,[22,0,40,12.6]],[FT,[29,0,9.6,17]],[FT,[1,0,2,15.8]],[FT,[-.1,0,1.8,7.8]],...casasT.map(q=>[FT,q]),...claustroT.map(q=>[FT,q])]
}
const huellas=new Map(Object.entries(plantas).map(([id,l])=>[+id,l.map(q=>caja(...q))]))
export const huellasCentro=id=>huellas.get(id)
const dibujos={'10_36':egipto,'9_37':belen,'7_38':barbara,'6_35':sanJuan,'6_36':concepcion,'4_34':capuchina,'7_40':trinidad,'13_38':pena}
export function* dibujar(b,t,n,d,altura,T){
 const hacer=dibujos[t.id];if(!hacer)return
 yield* hacer(taller(b,altura,T,n))
}
export function murosInstitucionales(id,rect){
 if(id==='10_36'){
  for(const [a,c] of murosE)chocaTramo(rect,P(FE,...a),P(FE,...c),.4)
  rect(...astaE,4.2,4.2,0)
 }
 if(id==='7_38')for(const [a,c] of muroB)chocaTramo(rect,a,c)
 if(id==='13_38')chocaTramo(rect,...rejaP,.12)
 if(id==='6_35')for(const [a,c] of rejaJ)chocaTramo(rect,a,c,.12)
 if(id==='4_34')for(const [a,c] of rejaC)chocaTramo(rect,a,c)
}
// Árboles y senderos que el mapa ponía donde van el templo, el atrio o las gradas.
const libres={'10_36':[[2600,9033,2662,9079],[2585,9045,2591,9052]],'9_37':[[2140,9457,2196,9488]],'7_38':[[1732,9663,1792,9693]],'8_37':[[2140,9457,2196,9474]],'4_34':[[1122,8470,1166,8493]],'13_38':[[3333,9572,3418,9628]]}
export function arboladoOnce(id,d){
 const l=libres[id];if(!l)return
 const dentro=(x,z)=>l.some(([a,b,c,e])=>x>a&&x<c&&z>b&&z<e)
 d[3]=d[3].filter(([x,z])=>!dentro(x,z))
 // El sendero que el mapa traza a nivel por el atrio de Egipto pasaría por dentro de las terrazas.
 if(id==='10_36')d[2]=d[2].filter(([t,r])=>!(t===6&&r.length===2&&abs(r[0][0]-2610.2)<.1&&abs(r[1][0]-2611.4)<.1))
}
