// Kennedy Central: Alcaldía Local, parroquia Santa Marta, SENA, Bodytech, Bomberos, Estación de Policía, los multifamiliares
// de techo rojo de la Carrera 78K, la iglesia de La Macarena, la parroquia del Santísimo y la Clínica del Occidente.
// Huellas de Catastro y la aérea; fachadas, de fotos de calle. Las piezas son las de clinicasPiezas.js y hospitalesNorte.js.
import {planta,rect,cara,tapa,dentroDe,ventanal,escribe,trazo,arco,semilla,lad,con,sol,vid} from './clinicasPiezas.js'
import {masa,llena,letras,conjunto} from './hospitalesNorte.js'
import {marcas,caja} from './chapineroTreceMarcas.js'
const {min,max,round,hypot,PI,cos,sin}=Math
const abc={...letras,K:[.68,[[.08,0],[.08,1]],[[.62,1],[.1,.42]],[[.26,.58],[.66,0]]],J:[.52,[[.42,1],[.42,.26],...arco(.23,.24,.19,.24,0,-170,6)]]}
const rotulo=(k,t,x,y,w,h,g,c,d)=>escribe(k,t,x,y,w,h,g,c,d,abc)
const VENTANA=0x46535a,BLANCO=0xecece6,GRIS=0xa9a8a1,TEJA=0x935142,ROJO=0xb23a30
const R=(q,...a)=>rect(q,...a)
// Techo a dos aguas sobre un rectángulo del marco q, con el caballete a lo largo de s; tímpanos en los extremos.
function aguas(C,q,s0,s1,d0,d1,H,alto,c,m,muro,vuelo=.5){
 const {b,base,altura}=C,P=(s,d,y)=>{const [x,z]=q(s,d);return [x,y+base-altura(x,z),z]},M=(d0+d1)/2,baja=alto*vuelo/((d1-d0)/2)
 const sube=(p,col,mm)=>{const v=p.map(t=>P(...t)),[A,B,D]=v,n=(B[2]-A[2])*(D[0]-A[0])-(B[0]-A[0])*(D[2]-A[2]);b.face(mm,n>0?v:v.reverse(),col,p.flatMap(([s,d])=>[s/2,d/2]))}
 for(const d of [d0-vuelo,d1+vuelo])sube([[s0-vuelo,d,H-baja],[s1+vuelo,d,H-baja],[s1+vuelo,M,H+alto],[s0-vuelo,M,H+alto]],c,'clay')
 for(const [s,g] of [[s0,-1],[s1,1]]){ // tímpano, mirando hacia afuera
  const v=[P(s,d0,H),P(s,d1,H),P(s,M,H+alto)],o=q(s+g,M),r=q(s,M),[A,B,D]=v
  const nx=(B[1]-A[1])*(D[2]-A[2])-(B[2]-A[2])*(D[1]-A[1]),nz=(B[0]-A[0])*(D[1]-A[1])-(B[1]-A[1])*(D[0]-A[0])
  b.face(m,nx*(o[0]-r[0])+nz*(o[1]-r[1])>0?v:v.reverse(),muro,[0,0,(d1-d0)/3,0,(d1-d0)/6,alto/3])
 }
}
const ojiva=(x,y,w,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h*.6],[x+w*.28,y+h*.86],[x,y+h],[x-w*.28,y+h*.86],[x-w/2,y+h*.6]]
const punto=(x,y,w,h)=>[[x-w/2,y],[x+w/2,y],...arco(x,y+h-w/2,w/2,w/2,0,180,6)]
const cruz=(C,q,s,d,y,h,c=0x3a3530)=>{const {b,base,altura}=C,[x,z]=q(s,d),Y=y+base-altura(x,z),g=q.giro;b.box(sol,c,x,Y+h/2,z,.14,h,.14,g);b.box(sol,c,x,Y+h*.68,z,h*.6,.14,.14,g)}

// ---------- Alcaldía Local ----------
// Tres pisos de concreto ocre: remate macizo, parasoles verticales a todo el alto y persianas oscuras; techo claro con el patio en medio.
const al=planta([-7399.2,10979.6],[-7355,11037.7]),CAFE=0x787062
const plantaAl=[[0,0],[73,0],[73.2,13.4],[56.9,13.4],[57.1,37.4],[70,37.4],[72.2,61.4],[3.2,61.4],[3.2,38],[8,38],[8,32],[0,32]]
function* alcaldia(C0){
 const {n,altura}=C0,C={...C0,base:altura(...al(36,30))},H=13.2,r=plantaAl.map(p=>al(...p))
 masa(C,r,-.4,H,[con,CAFE],0xa79f8c,'f',k=>{
  if(k.L<9){k.pa(sol,0x6f6452,0,H-.2,k.L,.2,.03);return}
  const N=round(k.L/4.2),e=k.L/N,p=[.55,4.5,8.2],alto=[2.6,2.7,2.7]
  for(let j=0;j<3;j++){
   k.pa(vid,0x39434a,.5,p[j]+.35,k.L-1,alto[j],.04)
   if(j)for(let i=0;i<4;i++)k.pa(sol,0x5b5a52,.5,p[j]+.75+i*.6,k.L-1,.1,.07)
  }
  for(const y of [3.45,7.45])k.cu(con,CAFE,0,y,k.L,.8,0,.35)
  k.cu(con,0x7f7768,0,H-2.1,k.L,2.1,0,.75)
  for(let i=0;i<=N;i++)k.cu(con,0x7f7768,min(k.L-.4,max(0,i*e-.2)),0,.4,H-2.1,0,.75)
 });yield
 // Patio de vidrio y baranda de la cubierta.
 if(n){const p=R(al,17,20,50,33.5);masa(C,p,H-.1,H+.55,[sol,0x9d937f],0x39434a,'cccc');masa(C,R(al,6,42,20,54),H-.1,H+2.6,[con,CAFE],0x9c927d,'cccc')}
}
const sAlcaldia={nombre:'Alcaldía Local de Kennedy',celda:'-29_44',dibujar:alcaldia,alto:[13,17],tope:[2600,80,70],huellas:{2206181020:[plantaAl.map(p=>al(...p))]},libre:(x,z)=>dentroDe(...al.inv(x,z),plantaAl)}

// ---------- Parroquia Santa Marta ----------
// Nave de ladrillo de dos aguas, crucero en punta y linterna blanca. El frente mira a la Transversal 78J.
const ma=planta([-7517.4,11090.6],[-7492.6,11130.4])
const naveMa=[[0,-8.3],[46.9,-8.3],[46.9,8.3],[0,8.3]],alasMa=[[[9,-8.3],[23,-21],[34.5,-8.3]],[[8.5,8.3],[21.5,21],[31.5,8.3]]]
const casaMa=[[-7485.2,11067.4],[-7491.2,11071.9],[-7495.9,11069.7],[-7498.6,11065.9],[-7502.1,11068.5],[-7505.7,11063.6],[-7495.1,11055.4]]
function* santaMarta(C0){
 const {n,altura}=C0,C={...C0,base:altura(...ma(23,0))},L=[lad,0xa9603f],H=6.4,A=4.6,P=(s,d,y)=>{const [x,z]=ma(s,d);return [x,y+C.base-altura(x,z),z]}
 masa(C,naveMa.map(p=>ma(...p)),-.4,H,L,null,'cfcf',(k,i)=>{if(i===1||i===3)for(const x of i===1?[2.5,5.5]:[2,5])k.pa(vid,0x7f6a3a,x,1.6,1.5,3.6,.05)})
 aguas(C,ma,0,46.9,-8.3,8.3,H,A,TEJA,lad,L[1]);yield
 for(const [a,t,e] of alasMa){
  masa(C,[a,t,e].map(p=>ma(...p)),-.4,4.4,L,null,'fff',k=>{if(k.L>15.5)return;for(let x=2.2;x<k.L-2.5;x+=3.4)k.pa(vid,0x7f6a3a,x,1.5,1.3,2.2,.05)})
  // Faldones del crucero: del caballete de la nave a la punta.
  const m=(a[0]+e[0])/2,s=Math.sign(t[1])
  for(const [p,q] of [[a,t],[t,e]]){const v=[P(p[0],p[1]-s*.2,p===t?4.5:H-.1),P(q[0],q[1]-s*.2,q===t?4.5:H-.1),P(m,0,H+A+.25)],n0=(v[1][2]-v[0][2])*(v[2][0]-v[0][0])-(v[1][0]-v[0][0])*(v[2][2]-v[0][2]);C.b.face('clay',n0>0?v:v.reverse(),p===a?TEJA:0x844637,[0,0,8,0,4,8])}
 }
 yield
 // Linterna blanca del crucero y franjas de luz sobre las naves.
 const c=[[17.5,0],[21.7,-4.4],[26,0],[21.7,4.4]];for(let i=0;i<4;i++){const v=[P(...c[i],H+A-1.2),P(...c[(i+1)%4],H+A-1.2),P(21.7,0,H+A+2.3)],n0=(v[1][2]-v[0][2])*(v[2][0]-v[0][0])-(v[1][0]-v[0][0])*(v[2][2]-v[0][2]);C.b.face(sol,n0>0?v:v.reverse(),i&1?0xd9d6ce:0xe9e7e0)}
 if(!n)return
 // Frente: paño crema con la ventana alta entre dos machones de ladrillo.
 const f=cara(C,ma(46.9,8.3),ma(46.9,-8.3)),m=f.L/2;f.cu(lad,L[1],m-4.2,-.4,1.3,11.8,0,.6);f.cu(lad,L[1],m+2.9,-.4,1.3,11.8,0,.6);f.bo(con,0xdccfae,m-2.9,2.9,5.8,9.6,-.2,.45);f.pa(vid,0x5b4a35,m-.55,3.4,1.1,7.8,.5);f.pa(sol,0x4a3326,m-1.7,0,3.4,2.75,.12)
 cruz(C,ma,46.8,0,12.4,2)
 const K={...C0,base:altura(...casaMa[0])};masa(K,casaMa,-.4,3.4,L,0x77726a,'c')
}
const sMarta={nombre:'Parroquia Santa Marta',celda:'-29_44',dibujar:santaMarta,alto:[12,16],tope:[420,110,90],huellas:{2206181023:[[...naveMa],...alasMa].map(r=>r.map(p=>ma(...p))).concat([casaMa])},libre(x,z){const q=ma.inv(x,z);return [naveMa,...alasMa].some(r=>dentroDe(...q,r))||dentroDe(x,z,casaMa)}}

// ---------- SENA ----------
// Ala de dos pisos de ladrillo anaranjado con marcos rojos, cuerpo bajo de teja roja con la portería y la cancha verde.
const LSE=0xcf8a60,alaSe=[[-7542.8,11182],[-7574.6,11139.6],[-7567.9,11134.3],[-7536.1,11176.7]],bajoSe=[[-7536.8,11175.2],[-7549.7,11158.7],[-7521.1,11136.8],[-7508.4,11153.6],[-7525.5,11166.7],[-7530.2,11170.4]],barraSe=[[-7555.4,11151.1],[-7526.8,11129.3],[-7522.3,11135.2],[-7550.8,11157.1]]
const patioSe=[[-7563.5,11134.6],[-7539.5,11118.6],[-7529.6,11127.2],[-7555.2,11147.2]]
function* sena(C0){
 const {n,altura}=C0,C={...C0,base:altura(-7540,11155)},L=[lad,LSE]
 masa(C,alaSe,-.4,7.4,L,0xc9bfa6,'ffff',k=>{const N=max(1,round(k.L/4.4)),e=k.L/N;for(let i=0;i<N;i++){for(const y of [.9,4.5]){k.pa(sol,0x9c2f28,i*e+.5,y-.1,e-1,1.9,.03);k.pa(vid,VENTANA,i*e+.65,y+.05,e-1.3,1.6,.06)}}k.cu(sol,0x9c2f28,0,7.1,k.L,.35,0,.25)});yield
 for(const [r,t] of [[bajoSe,0x8f3b33],[barraSe,0x883730]])masa(C,r,-.4,3.9,L,t,'f',k=>{if(k.L<5)return;for(let x=1.4;x<k.L-3;x+=4.6)k.pa(vid,VENTANA,x,1.1,2.8,1.4,.05);k.cu(sol,0xa8362d,0,3.75,k.L,.3,0,.55)})
 if(!n)return;yield
 // Portería: marquesina baja entre dos machones altos de ladrillo.
 const f=cara(C,[-7536.8,11175.2],[-7525.5,11166.7]);f.cu(lad,LSE,.2,-.3,.9,6.1,0,.7);f.cu(lad,LSE,f.L-2.2,-.3,.9,5.2,0,.7);f.cu(lad,LSE,1.1,2.7,f.L-3.3,1,0,1.6);f.pa(sol,0x2f3336,1.6,0,4,2.6,.06);f.pa(sol,0xe4e4df,6.6,0,2.2,2.5,.07);f.pa(vid,VENTANA,6.8,.6,1.8,1.8,.1)
 if(n===2)for(const [a,b] of [[-7538.8,11181],[-7541.5,11184.6]].map((p,i)=>[p,i]))for(let j=0;j<1;j++)C.b.rod(sol,0x9aa0a2,[a[0]+3*b,0,a[1]-2*b],[a[0]+3*b,8.5,a[1]-2*b],.06,.04,5)
}
const sSena={nombre:'SENA de Kennedy',celda:'-29_44',dibujar:sena,alto:[7,9],tope:[1300,90,60],huellas:{2206181027:[alaSe,bajoSe,barraSe]},muros:[],suelos:[['asfalto',patioSe]],libre:(x,z)=>[alaSe,bajoSe,barraSe,patioSe].some(r=>dentroDe(x,z,r))}

// ---------- Bodytech ----------
// Hexágono alargado de lámina blanca; el frente a la 78J lleva tableta gris, listones de madera y el nombre sobre negro.
const plantaBo=[[-7599.9,11163.6],[-7585.7,11152.6],[-7565.3,11168.3],[-7557,11192.6],[-7570.8,11204.2],[-7590.3,11187.5]]
function* bodytech(C0){
 const {n,altura}=C0,C={...C0,base:altura(-7564,11198)},H=13.6
 masa(C,plantaBo,-.4,H,[sol,0xc9ccca],0xdedfda,'cccFcc',k=>{
  k.pa(con,0xb1b3b0,0,0,k.L,H,.03);k.cu(sol,0x25272a,0,H-1.9,k.L,2.1,0,.3)
  // El logo en vector del juego, a lo ancho del frente.
  {const [x0,y0,x1,y1]=caja('bodytech'),e=min((k.L-1)/(x1-x0),1.4/(y1-y0));for(const [g,,p] of marcas.bodytech)trazo(k,p.map(([u,v])=>[k.L/2+(u-(x0+x1)/2)*e,H-.85+(v-(y0+y1)/2)*e]),g*e,0xf4f4f2,.34)}
  const T=[0x9a6a45,0x7c4f35,0xb08158,0x8b5b3c,0x6c4432];for(let i=0,x=.7;x<13;i++,x+=.62)k.cu(sol,T[(i*7+3)%5],x,4.5,.46,5,.05,.3)
  for(const y of [4.9,7,9.3])k.pa(vid,0x3d4a52,14.6,y,1.7,1.5,.06)
  k.pa(sol,0x5b4438,.6,0,k.L-1.2,3.7,.05);ventanal(k,1.2,.2,4.4,3,.08,0x35424a,1.1,3,0x2c2f31);k.pa(sol,0x1d1f21,6.8,0,5,3.2,.08);k.pa(vid,0x55656d,7.3,0,4,2.8,.12);ventanal(k,12.7,.2,3.6,3,.08,0x35424a,1.2,3,0x2c2f31)
  k.cu(sol,0x25272a,6.3,3.3,6,.35,0,1.6)
 })
 // Nervaduras de la lámina y paneles solares de la cubierta.
 if(n===2)for(const i of [0,1,2,4,5]){const a=plantaBo[i],e=plantaBo[(i+1)%6],k=cara(C,e,a);for(let x=1.5;x<k.L-.5;x+=1.5)k.pa(sol,0xb4b8b6,x,.2,.09,H-.4,.03)}
 if(n){const q=planta([-7588,11160],[-7573,11178]);masa(C,R(q,2,1,14,8),H,H+.35,[sol,0x5b6064],0x22303f,'cccc')}
}
const sBodytech={nombre:'Bodytech Kennedy',celda:'-30_44',dibujar:bodytech,alto:[13,16],tope:[900,60,50],huellas:{2205763196:[plantaBo]},libre:(x,z)=>dentroDe(x,z,plantaBo)}

// ---------- Bomberos, Estación B-5 ----------
// s desde la plazoleta hacia el fondo, d hacia la Carrera 78P: oficinas de concreto a ambos lados y las bahías de los carros en medio.
const bo=planta([-7688.7,11042.6],[-7722.7,11094.3])
const cuerposBo=[[0,0,61.9,9.2],[.6,24.8,38.7,31.4],[9.2,9.2,24,24.8],[24,9.2,38.7,20.6],[42.9,9.2,61.9,31.3]]
function* bomberos(C0){
 const {n,altura}=C0,C={...C0,base:altura(...bo(8,16))},P=[con,0xc9c6bd],B=(i,H,m,t,v,f)=>{const [s0,d0,s1,d1]=cuerposBo[i];masa(C,R(bo,s0,d0,s1,d1),-.4,H,m,t,v,f)}
 const oficina=k=>{for(const y of [1,4.6]){if(k.L<8){ventanal(k,1,y,k.L-2,1.7,.05,VENTANA,1.6,1.7,0x9aa0a2)}else for(let x=1.4;x<k.L-4;x+=5.4)ventanal(k,x,y,3.8,1.5,.05,VENTANA,1.9,1.5,0x9aa0a2)}k.cu(con,0xb5b2a8,0,3.5,k.L,.35,0,.3);k.cu(con,0xb5b2a8,0,7.3,k.L,.4,0,.25)}
 B(0,7.6,P,0xa9aaa6,'fccf',oficina);B(1,7.6,P,0xa9aaa6,'ccff',oficina);yield
 // Bahías: tres portones abiertos con marco rojo bajo la viga.
 B(2,7,P,0x96352d,'cccc');B(3,7,P,0x9b9c98,'cccc')
 const k=cara(C,...(q=>[q(9.2,24.8),q(9.2,9.2)])(bo)),dir=k
 for(let i=0;i<3;i++){const x=.6+i*5;dir.pa(sol,0x1c1f22,x,0,4.4,4.6,.06);if(n===2){dir.cu(sol,ROJO,x-.25,0,.25,4.7,0,.3);dir.pa(sol,0x8e1f1c,x+.7,.55,3,2.3,.09);dir.pa(sol,0xd8d9d6,x+.7,1.3,3,.22,.1);dir.pa(vid,0x2c3a44,x+.95,1.75,2.5,.8,.11);dir.pa(sol,0xe9e4c9,x+.85,.8,.35,.25,.11);dir.pa(sol,0xe9e4c9,x+3.2,.8,.35,.25,.11)}}
 dir.cu(sol,ROJO,0,4.7,dir.L,.9,0,.5)
 if(n){ // Cubierta en voladizo sobre la bahía.
  const v=(s,d,y)=>{const [x,z]=bo(s,d);return [x,y+C.base-altura(x,z),z]},p=[[4,9.2,7.5],[9.4,9.2,7.9],[9.4,24.8,7.9],[4,24.8,7.5]].map(t=>v(...t)),n0=(p[1][2]-p[0][2])*(p[2][0]-p[0][0])-(p[1][0]-p[0][0])*(p[2][2]-p[0][2]),a=n0>0?p:[...p].reverse()
  C.b.face(sol,a,0x6d7376);C.b.face(sol,[...a].reverse(),0x8a8f91)
  if(n===2){const f=cara(C,bo(4,24.8),bo(4,9.2));f.pa(sol,0x4b5053,0,7.25,f.L,.3,0);rotulo(dir,'BOMBEROS BOGOTA',2.6,4.88,10.4,.55,.12,0xf5f4f0,.54)}
 }
 yield
 // Galpón de techo rojo del fondo.
 B(4,7.4,[con,0xd0cdc4],null,'cccc');aguas(C,bo,42.9,61.9,9.2,31.3,7.4,1.5,0x98362e,con,0xd0cdc4,.3)
}
const sBomberos={nombre:'Bomberos Kennedy',celda:'-30_44',dibujar:bomberos,alto:[8,11],tope:[1500,120,110],huellas:{2205763188:cuerposBo.map(([a,b,c,d])=>R(bo,a,b,c,d))},libre:(x,z)=>cuerposBo.some(([a,b,c,d])=>{const [s,e]=bo.inv(x,z);return s>a-1&&s<c+1&&e>b-1&&e<d+1})}

// ---------- Octava Estación de Policía ----------
const plantaPo=[[-7652.3,11085.9],[-7645.9,11087.5],[-7649.9,11102.3],[-7642,11104.4],[-7637.2,11086.4],[-7651.3,11082.5],[-7648.4,11071.9],[-7596.3,11085.9],[-7598.1,11092.4],[-7591.2,11094.3],[-7600.1,11127.6],[-7620.6,11122],[-7617.7,11111.2],[-7608.3,11113.8],[-7606.9,11108.5],[-7609.6,11107.7],[-7608.8,11104.8],[-7605.9,11105.6],[-7604.6,11100.3],[-7614.1,11097.8],[-7612.7,11092.7],[-7625.8,11089.2],[-7633.7,11118.5],[-7659.2,11111.7]]
const garitaPo=[-7572.5,11067.6]
function* policia(C0){
 const {n,altura,b}=C0,C={...C0,base:altura(-7620,11098)}
 masa(C,plantaPo,-.4,7.2,[con,0xdedcd2],0xc9cbc7,'f',k=>{if(k.L<5)return;const N=max(1,round(k.L/3.9)),e=k.L/N;k.pa(sol,0x4e6b55,0,-.2,k.L,1,.02);for(let i=0;i<N;i++)for(const y of [1.3,4.6]){k.pa(sol,0x8f9793,i*e+.7,y-.07,e-1.4,1.44,.03);k.pa(vid,VENTANA,i*e+.78,y,e-1.56,1.3,.05)}k.cu(con,0xc8c6bc,0,6.9,k.L,.45,0,.3)});yield
 // Garita de piedra de la entrada sobre la 41D, con su mirador.
 const [x,z]=garitaPo,K={...C0,base:altura(x,z)},N=n===2?10:6,r=(R0,y)=>Array.from({length:N},(_,i)=>[x+R0*cos(i*2*PI/N),z+R0*sin(i*2*PI/N)])
 masa(K,r(1.7),-.4,3.1,[con,0x9d9a86],null,'c');masa(K,r(1.75),3.1,4,[sol,0x35403f],null,'c');masa(K,r(2.15),4,4.35,[con,0xb6b3a2],0xb6b3a2,'c')
}
const sPolicia={nombre:'Octava Estación de Policía',celda:'-30_44',dibujar:policia,alto:[7,9],tope:[1700,140,110],huellas:{2205763192:[plantaPo],2205763191:[]},muros:[[...garitaPo,3.2,3.2,0]],libre:(x,z)=>dentroDe(x,z,plantaPo)||hypot(x-garitaPo[0],z-garitaPo[1])<3}

// ---------- La Macarena ----------
// Iglesia blanca de teja roja frente a la plaza: espadaña de tres vanos, torre con chapitel y, hacia la plaza, el despacho parroquial.
const mc=planta([-6844.2,10550.6],[-6832.8,10508.8]),BLA=0xe9e6dc
const naveMc=[[0,-.6],[42,-.6],[42,16.5],[0,16.5]],despachoMc=[[-6863.4,10533.8],[-6855.6,10505.4],[-6833.4,10511],[-6841.2,10539.6]]
const torreMc=[[-1.2,12.6],[4,12.6],[4,17.8],[-1.2,17.8]]
function* macarena(C0){
 const {n,altura}=C0,C={...C0,base:altura(...mc(10,8))},P=[con,BLA],H=6.6
 // La nave corre del andén de la carrera hacia el fondo; los contrafuertes van por la calle.
 masa(C,naveMc.map(p=>mc(...p)),-.4,H,P,null,'cfcF',(k,i)=>{
  if(i===1)return
  if(i===3){ // frente
   const m=k.L/2;k.pa(sol,0x4a2f22,m-1.5,0,3,3.4,.06);llena(k,punto(m,0,3.2,3.9),0x5b3a29,.05);for(const x of [m-4.6,m+4.6]){llena(k,punto(x,1.6,1.3,3),0x4a4038,.05)}
   llena(k,arco(m,H-.1,.95,.95,0,360,12).slice(0,-1),0x7d9aa6,.06)
  }
 })
 aguas(C,mc,0,42,-.6,16.5,H,4.6,TEJA,con,BLA,.45);yield
 const lado=cara(C,mc(0,16.5),mc(42,16.5)),otra=cara(C,mc(42,16.5),mc(0,16.5)),z0=lado.P(5,0,1),z1=mc(5,17.6),k=hypot(z0[0]-z1[0],z0[2]-z1[1])<.4?lado:otra
 for(let x=7;x<41;x+=n===2?4.2:8.4){k.cu(con,BLA,x,-.3,.7,H-.6,0,.8);if(n===2)llena(k,punto(x+2.45,2,1.1,2.9),0x4a4038,.05)}
 k.pa(sol,0xa8432f,0,H-.5,k.L,.3,.05);yield
 // Torre con campanario y chapitel de teja.
 masa(C,torreMc.map(p=>mc(...p)),-.4,12.6,P,null,'FFFF',f=>{const m=f.L/2;llena(f,punto(m,9.1,1.9,2.7),0x3a332e,.05);f.cu(sol,TEJA,-.15,8.2,f.L+.3,.25,0,.2);f.cu(sol,TEJA,-.15,12.3,f.L+.3,.3,0,.25);f.pa(vid,VENTANA,m-.4,4.4,.8,1.6,.05)})
 {const c=mc(1.4,15.2),e=torreMc.map(p=>mc(...p)),top=[c[0],15.4+C.base-altura(...c),c[1]];for(let i=0;i<4;i++){const a=e[i],q=e[(i+1)%4],v=[[a[0],12.6+C.base-altura(...a),a[1]],[q[0],12.6+C.base-altura(...q),q[1]],top],n0=(v[1][2]-v[0][2])*(v[2][0]-v[0][0])-(v[1][0]-v[0][0])*(v[2][2]-v[0][2]);C.b.face('clay',n0>0?v:v.reverse(),i&1?TEJA:0x844637,[0,0,3,0,1.5,2])}cruz(C,mc,1.4,15.2,15.3,1.5)}
 // Espadaña del otro lado del frente.
 masa(C,R(mc,-.5,-.4,.4,5.4),H-.6,10.3,P,0xb5543c,'FcFc',f=>{for(const x of [1.2,2.9,4.6])llena(f,punto(x,H+.8,.95,1.7),0x3a332e,.05);f.cu(sol,TEJA,-.1,10,f.L+.2,.35,0,.2)})
 masa(C,R(mc,-.45,1.6,.35,3.6),10.3,12,P,0xb5543c,'FcFc',f=>llena(f,punto(f.L/2,10.6,.8,1.1),0x3a332e,.05));cruz(C,mc,0,2.6,12,1.2);yield
 // Despacho parroquial, de un piso con ático y filo de teja.
 masa(C,despachoMc,-.4,4.5,P,0x9a968c,'ffcf',k=>{k.cu(sol,0xa8432f,-.05,4.35,k.L+.1,.25,0,.15);const N=round(k.L/5.2),e=k.L/N;for(let i=0;i<N;i++){if(i%3===1){k.pa(sol,0x6b4a30,i*e+1.4,0,1.3,2.4,.05);continue}k.pa(vid,0x3c464b,i*e+1,1.1,2.8,1.5,.05);if(k.n===2)for(let q=0;q<5;q++)k.pa(sol,0x26292b,i*e+1.2+q*.6,1.1,.06,1.5,.08)}})
}
const sMacarena={nombre:'Iglesia de La Macarena',celda:'-27_42',dibujar:macarena,alto:[15,18],tope:[1500,260,190],huellas:{2207016487:[naveMc.map(p=>mc(...p)),torreMc.map(p=>mc(...p)),despachoMc]},libre(x,z){const q=mc.inv(x,z);return dentroDe(...q,naveMc)||dentroDe(...q,torreMc)||dentroDe(x,z,despachoMc)}}

// ---------- Parroquia del Santísimo Sacramento ----------
// Crema y granate: zócalo y machones granates, ventanas ojivales y hastial hacia la Carrera 78M.
const sa=planta([-7723.5,10729.3],[-7693.4,10738.3]),CRE=0xb3a283,GRA=0x3f141b
const naveSa=[[0,-25],[31.4,-25],[31.4,0],[0,0]],casaSa=[[-7738.9,10725.1],[-7732.6,10701.9],[-7717.2,10706],[-7723.6,10729.3]]
function* santisimo(C0){
 const {n,altura}=C0,C={...C0,base:altura(...sa(15,-10))},P=[con,CRE],marco=k=>{k.pa(sol,GRA,0,-.3,k.L,1.4,.04);const N=max(1,round(k.L/5)),e=k.L/N;for(let i=0;i<=N;i++)k.pa(sol,GRA,min(k.L-.35,max(0,i*e-.17)),1,.35,3.8,.05);for(let i=0;i<N;i++)for(const u of [.32,.68]){llena(k,ojiva((i+u)*e,1.9,.95,1.9),GRA,.05);llena(k,ojiva((i+u)*e,2.02,.7,1.6),0x3a332e,.07)}k.cu(sol,GRA,0,4.7,k.L,.25,0,.3)}
 masa(C,casaSa,-.4,4.8,P,0x8a847a,'ffcf',k=>{marco(k);if(k.L>14)k.pa(sol,0x3b2a22,k.L/2-1.1,0,2.2,2.6,.09)});yield
 masa(C,naveSa.map(p=>sa(...p)),-.4,5,P,null,'cffF',marco)
 // Dos aguas con el caballete hacia la calle: el marco gira un cuarto de vuelta.
 const g=planta(sa(0,0),sa(0,-25));aguas(C,g,0,25,0,31.4,5,5.4,0x77716a,con,CRE,.4);yield
 if(n){const o=sa(0,0),e=sa(31.4,0),c=sa(15,2),a=cara(C,o,e),w=a.P(1,0,1),k=hypot(w[0]-c[0],w[2]-c[1])<hypot(o[0]-c[0],o[1]-c[1])?a:cara(C,e,o),m=k.L/2;for(const [x,h] of [[m-2.6,2.4],[m,3.2],[m+2.6,2.4]]){llena(k,ojiva(x,5.4,1.25,h),GRA,.05);llena(k,ojiva(x,5.55,.9,h-.4),0x46535a,.07)}k.pa(sol,0x3b2a22,m-1.5,0,3,3,.09);cruz(C,sa,15.7,-.2,10.5,1.6)}
}
const sSantisimo={nombre:'Parroquia del Santísimo Sacramento',celda:'-30_42',dibujar:santisimo,alto:[10,14],tope:[1500,150,100],huellas:{2205755086:[naveSa.map(p=>sa(...p))],2205755088:[casaSa]},libre:(x,z)=>dentroDe(...sa.inv(x,z),naveSa)||dentroDe(x,z,casaSa)}

// ---------- Clínica del Occidente ----------
// Torre de once pisos de paneles blancos con entrantes gris azulados y cintas de ventana; el edificio viejo de cinco va al costado.
const torreOc=[[-5791.1,8951],[-5787,8962.2],[-5806,8969.6],[-5822.9,8925.8],[-5804.1,8918.5],[-5802.5,8922.4],[-5785.4,8916],[-5774.3,8944.5]],viejoOc=[[-5790.7,8902.3],[-5773.9,8895.8],[-5764.6,8919.9],[-5744.3,8912],[-5737.8,8928.8],[-5758,8936.6],[-5757.5,8937.9],[-5774.3,8944.5]]
const altaOc=[[-5791.1,8951],[-5787,8962.2],[-5806,8969.6],[-5822.9,8925.8],[-5804.1,8918.5]]
function* occidente(C0){
 const {altura}=C0,C={...C0,base:altura(-5795,8945)},W=[sol,0xe3e6e7],AZ=0x8b9dad,e=3.3
 const cintas=(k,desde,H)=>{const N=max(1,round(k.L/9)),a=k.L/N;for(let i=0;i<N;i++){k.pa(sol,AZ,i*a+2.2,desde,a-2.6,H-desde-1.6,.03);for(let y=desde+1;y<H-2.4;y+=e)ventanal(k,i*a+2.6,y,a-3.4,1.35,.06,0x3f4f5b,1.7,1.35,0xc4cbd0)}}
 masa(C,altaOc,-.4,36.6,W,0xc7cbcb,'vfffc',k=>cintas(k,k.L>25?4.4:1,36.6));yield
 masa(C,[[-5804.1,8918.5],[-5802.5,8922.4],[-5785.4,8916],[-5774.3,8944.5],[-5791.1,8951]],-.4,16.2,W,0xb9bdbd,'fff--',k=>cintas(k,1,16.2));yield
 masa(C,viejoOc,-.4,16.4,[lad,0xb0764f],0x9b9c98,'v')
 if(C.n===2){const k=cara(C,[-5774.3,8944.5],[-5791.1,8951]),q=cara(C,[-5791.1,8951],[-5774.3,8944.5]),w=k.P(1,0,1),f=hypot(w[0]+5780,w[2]-8952)<hypot(k.P(1,0,0)[0]+5780,k.P(1,0,0)[2]-8952)?k:q;f.pa(sol,0xe3e6e7,0,0,f.L,5.6,.06);f.pa(sol,0x202428,3,0,8,3.2,.09);f.pa(sol,0x2f5f9e,2.4,3.5,12.4,1,.12);rotulo(f,'CLINICA DEL OCCIDENTE',2.8,3.7,11.6,.6,.075,0xf5f6f6,.16)}
}
const sOccidente={nombre:'Clínica del Occidente',celda:'-23_35',dibujar:occidente,alto:[36,41],tope:[3600,170,150],huellas:{2208818689:[torreOc],2208818688:[viejoOc]},libre:(x,z)=>dentroDe(x,z,torreOc)||dentroDe(x,z,viejoOc)}

const sitios=[sAlcaldia,sMarta,sSena,sBodytech,sBomberos,sPolicia,sMacarena,sSantisimo,sOccidente]
export {sitios}
const base=conjunto(sitios)

// ---------- Multifamiliares de techo rojo de la 78K ----------
// Cada predio trae su planta quebrada; aquí sólo cambian los muros y la cubierta. Cinco pisos de ladrillo claro.
const equis=id=>id>=2206172898&&id<=2206172920||id>=2206176864&&id<=2206176866
export const sustituye=(id,c)=>equis(id)||base.sustituye(id)
export const huellasCentro=id=>equis(id)?undefined:base.huellasCentro(id)
export const {murosInstitucionales}=base
function bloqueRojo(C,r){
 const H=13.3
 masa(C,r,-.4,H,[lad,0xcf9c78],null,'f',k=>{
  if(k.L<3)return
  const N=k.L>7.6?2:1,a=k.L/N,w=min(2.3,a-1)
  for(let i=0;i<N;i++){const x=(i+.5)*a-w/2;for(let j=0;j<5;j++){const y=j*2.62;k.pa(sol,0x7a3230,x,y+.35,w,.75,.03);k.pa(vid,[0x4d5a61,0x5d6a70,0x414d54][(j+i+round(k.L*7))%3],x,y+1.1,w,1.2,.04)}}
 })
 tapa(C,r,H+.1,'clay',0x93433a)
 if(C.n)for(let i=0;i<r.length;i++){const giro=r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0)<0,a=r[i],e=r[(i+1)%r.length],k=giro?cara(C,a,e):cara(C,e,a);k.pa(sol,0x9c342c,-.2,H-.35,k.L+.4,.5,.18)}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 yield* base.dibujar(b,t,n,d,altura,T,mats)
 if(t.id==='-29_42'||t.id==='-29_43')for(const p of d[1])if(equis(p[0])){const r=p[3];bloqueRojo({b,T,n,altura,base:altura(...r[0])},r);yield}
}
export function arboladoOnce(id,d){base.arboladoOnce(id,d)}
export const celdasKennedyCentro=['-29_44','-30_44','-27_42','-30_42','-23_35','-29_42','-29_43']
