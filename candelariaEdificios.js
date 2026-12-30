// Edificios que se reconocen en el borde del centro histórico y venían como cajas: Palacio de la Merced (Facultad de Artes),
// Museo de la Policía, Bomberos del Centro Histórico, Hospital de la Samaritana, Cárcel Distrital y las culatas pintadas de la Sexta.
// De la cárcel y del hospital va sólo lo que se ve desde la calle: volúmenes, muros y cubiertas, sin usos ni accesos internos.
// Cada uno ocupa su predio y choca con la forma que se dibuja.
import {taller,marco,fachada,P} from './centroHitos.js'
import {caras,orienta,reja,serie,ventana} from './candelariaIglesias.js'
import {anchoLetras,trazar} from './letrasCalle.js'
const {hypot,sign,PI,max,min,round,abs}=Math
const LAD='ladrilloFoto',vidrio='#39464c',oscuro='#25211e'
const predios={'4_33':[2219865623],'6_36':[2220394037],'10_37':[2221274882],'6_41':[2220414506,2220414509,2220414511],'6_42':[2220418622,2220418623],'6_39':[2220406425,2220406426,2220406427,2220406428,2220406431]}
export const celdasEdificios=Object.keys(predios)
export const prediosEdificios=new Set(Object.values(predios).flat())
export const sustituye=(id,celda)=>predios[celda]?.includes(id)??false
const area=p=>p.reduce((s,[x,z],i)=>s+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0)
// Los frentes de una planta cualquiera, con la normal hacia afuera.
const frentes=(p,minimo=1.5)=>{const s=sign(area(p));return p.map((a,i)=>{const c=p[(i+1)%p.length],l=hypot(c[0]-a[0],c[1]-a[1]),d=[(c[0]-a[0])/l,(c[1]-a[1])/l];return [fachada(a,d,[s*d[1],-s*d[0]]),l]}).filter(q=>q[1]>=minimo)}
// Volumen de planta cualquiera; con hueco, deja el patio abierto y con sus muros por dentro.
function cuerpo(k,p,y0,y1,m,c,mt,ct,hueco=null,patio='#a79c8b'){
 for(const [f,l] of frentes(p,.05))k.panel(f,0,l,y0,y1,0,m,c)
 if(!hueco){k.losa(p,y1,mt,ct);return}
 // Una costura une el borde con el patio y la planta se arma como un solo polígono.
 const h=sign(area(hueco))===sign(area(p))?hueco.slice().reverse():hueco
 let mejor=[1e9,0,0];p.forEach((a,i)=>h.forEach((b,j)=>{const l=hypot(a[0]-b[0],a[1]-b[1]);if(l<mejor[0])mejor=[l,i,j]}))
 const [,i,j]=mejor
 k.losa([...p.slice(0,i+1),...h.slice(j),...h.slice(0,j+1),...p.slice(i)],y1,mt,ct)
 for(const [f,l] of frentes(h,.05)){const g=fachada(f.o,f.d,[-f.n[0],-f.n[1]]);k.panel(g,0,l,y0,y1,0,m,c)}
 k.losa(h,k.cota(h)+.15,'paving',patio)
}
const corona=(k,p,y0,y1,s,c,m='solid',minimo=1.5)=>{for(const [f,l] of frentes(p,minimo))k.bloque(f,-s,l+s,y0,y1,0,s,m,c)}
// Letrero en trazos sobre una cara, centrado en t.
function letrero(k,f,t,y,s,texto,alto,c){
 const w=anchoLetras(texto,.14)*alto,normal=f.d[0]*f.n[1]-f.d[1]*f.n[0]>0?1:-1
 for(const q of trazar(texto,alto,{pasos:k.n===2?16:8}))k.poli('solid',c,q.map(([a,b])=>{const p=k.en(f,t+normal*(a-w/2),s);return [p[0],y+b,p[1]]}),[k.en(f,t,s-1)[0],y+alto/2,k.en(f,t,s-1)[1]])
}

// ---------- Palacio de la Merced ----------
const merced=[[1100.5,8415.3],[1092.1,8414],[1093.7,8403.3],[1134.6,8408.6],[1132.7,8418.4],[1161.5,8422.2],[1163.2,8413.3],[1167.4,8414],[1172.3,8413.5],[1161.4,8471.1],[1152.3,8469.4],[1153.8,8458.6],[1124.6,8454.3],[1123.8,8460.5],[1140.4,8463.8],[1140,8466.9],[1123.3,8463.7],[1123,8466],[1111.5,8464.2],[1118.8,8418.3],[1106.4,8416.3],[1107.1,8412.3],[1101.1,8411.4]]
const patioM=[[1130.5,8427.5],[1152.5,8430.7],[1150.4,8447.8],[1128,8444.4]]
const ejeM=[[1172.3,8413.5],[1161.4,8471.1]],nM=[.9826,.1859]
const rejaM=[[34,57.8],[2,29.4]].map(q=>q.map(t=>[ejeM[0][0]-.1859*t+nM[0]*3.4,ejeM[0][1]+.9826*t+nM[1]*3.4]))
function* palacio(k){
 const {n}=k,am='#d6cba8',claro='#e6dfcb',piedra='#b7ae98',y=k.altura(1166,8440)+.18,yb=k.cota(merced)-.8,alto=11.4
 cuerpo(k,merced,yb,y+alto,'solid',am,'cement','#cfcdc6',patioM)
 yield
 corona(k,merced,y+alto-.55,y+alto,.45,claro);corona(k,merced,y+5.3,y+5.75,.22,claro)
 // Pabellón del tercer piso sobre la entrada.
 const f=fachada(ejeM[0],[-.1859,.9826],nM),F=marco(ejeM[0],[-.1859,.9826],[-nM[0],-nM[1]]),tp=31.7
 k.caja(F,tp,5.2,11,10.4,y+alto,y+alto+4.6,'solid',am,'cement','#cfcdc6');k.caja(F,tp,5.2,12,11.4,y+alto+4.2,y+alto+4.8,'solid',claro)
 yield
 if(n){
  for(const [g,l] of frentes(merced,4)){
   k.panel(g,0,l,yb,y+.9,.06,'cement',piedra)
   if(n===2)for(const h of [1.9,2.9,3.9,4.9])k.panel(g,0,l,y+h,y+h+.07,.03,'solid','#c0b48f')
   serie(g,l,4.1,t=>{
    if(l>50&&(t>58||abs(t-tp)<2))return
    k.vano(g,t,y+1.2,1.35,2.6,.07,vidrio,claro,'medio','glass')
    ventana(k,g,t,y+6.7,1.3,2.5,{marco:claro,s:.06})
    if(n===2){k.bloque(g,t-1,t+1,y+9.5,y+9.75,0,.28,'solid',claro);k.bloque(g,t-.95,t+.95,y+6.3,y+6.5,0,.24,'solid',claro)}
   })
  }
  for(const [g,l] of frentes(patioM,4)){const h=fachada(g.o,g.d,[-g.n[0],-g.n[1]]);serie(h,l,3.4,t=>{k.vano(h,t,y+.4,1.9,2.8,.05,oscuro,claro,'medio');ventana(k,h,t,y+6.6,1.2,2.2,{marco:claro})})}
  k.bloque(f,tp-1.9,tp+1.9,y,y+4.9,0,.35,'solid',claro);k.vano(f,tp,y,2.1,3.1,.37,'#3d2c22',piedra,'medio')
  const C=caras(F,tp,5.2,11,10.4);for(const q of ['n','o','e'])serie(C[q][0],C[q][1],3.4,t=>ventana(k,C[q][0],t,y+alto+1,1.3,2.2,{marco:claro}))
 }
 yield
 for(const [a,b] of rejaM)reja(k,a,b,{murete:.45,alto:1.9,color:'#2c3a34'})
}

// ---------- Museo de la Policía ----------
const policia=[[1477.1,9116.7],[1496,9118.7],[1490.2,9173.9],[1484.9,9173.3],[1484.7,9175.5],[1478.2,9174.8],[1478.4,9172.7],[1472.2,9172]]
function* museo(k){
 const {n}=k,pi='#c9bea5',cl='#d8cfb9',mad='#857037',y=k.altura(1486,9114)+.2,yb=k.cota(policia)-.8,h=15
 cuerpo(k,policia,yb,y+h-1.2,'solid','#cbbfa2','cement','#873a33')
 const F=orienta(policia[0],policia[0],policia[1]),l=19,f=fachada(policia[0],F.ax,[-F.ay[0],-F.ay[1]])
 for(const v of [22,42]){k.caja(F,10.2,v,6.4,12,y+h-1.2,y+h-.2,'solid','#d9d4c6','glass','#3e4a50')}
 // Frente de piedra de tres pisos, con las calles laterales salientes.
 k.caja(F,l/2,.5,l,1,yb,y+h,'cement',pi)
 for(const t of [1.95,17.05])k.bloque(f,t-1.95,t+1.95,yb,y+h+.6,0,.5,'cement',pi)
 for(const [a,b,s] of [[5,5.7,.75],[9.7,10.1,.62],[h-.5,h+.1,.85]])k.bloque(f,-.1,l+.1,y+a,y+b,0,s,'cement',cl)
 k.bloque(f,0,l,y+h+.1,y+h+.9,.1,.4,'cement',pi)
 yield
 if(n){
  if(n===2)for(let q=.9;q<5;q+=.52){for(const t of [1.95,17.05])k.panel(f,t-1.95,t+1.95,y+q,y+q+.05,.52,'solid','#a4946f')}
  // Ventanas triples en el centro y sencillas a los lados.
  for(const [p,a,b] of [[1.2,2.9,0],[6.3,2.7,1],[10.8,2.6,2]]){
   for(const t of [6,9.5,13]){
    if(!b&&t===9.5)continue
    for(const [s,w] of [[-.95,.5],[0,1],[.95,.5]]){k.panel(f,t+s-w/2,t+s+w/2,y+p,y+p+a,.05,'glass',vidrio);if(n===2)k.panel(f,t+s-.03,t+s+.03,y+p,y+p+a,.08,'solid',mad)}
    for(const s of [-1.35,-.6,.6,1.35])k.bloque(f,t+s-.1,t+s+.1,y+p-.1,y+p+a,0,.22,'cement',cl)
    k.bloque(f,t-1.6,t+1.6,y+p+a,y+p+a+.35,0,.38,'cement',cl)
   }
   for(const t of [1.95,17.05]){k.vano(f,t,y+p,1.3,a-.2,.55,vidrio,cl,'recto','glass');if(n===2)k.panel(f,t-.03,t+.03,y+p,y+p+a-.2,.62,'solid',mad)}
  }
  // Portada: columnas pareadas, dintel y frontón curvo.
  k.panel(f,8.4,10.6,y,y+3.7,.06,'solid',mad);k.panel(f,9.47,9.53,y,y+3.7,.09,'solid',oscuro);for(const t of [8.95,10.05])k.vano(f,t,y+1.7,.42,1.2,.08,vidrio,null,'medio','glass')
  for(const t of [7.65,8.15,10.85,11.35]){const c=k.en(f,t,.75);k.tubo(...c,[[y-.2,.26],[y+.3,.26],[y+.32,.2],[y+3.6,.17],[y+3.7,.28],[y+3.9,.28]],n===2?10:6,'cement','#d8d2c4',0)}
  k.bloque(f,7.3,11.7,y+3.9,y+4.5,0,1.1,'cement','#d8d2c4')
  k.plano(f,[[7.1,y+4.5],[11.9,y+4.5],[11.2,y+5.2],[10.4,y+5.75],[9.5,y+5.95],[8.6,y+5.75],[7.8,y+5.2]],1.0,'cement','#9b8f78')
  k.bloque(f,7.4,11.6,y-.5,y+.12,.1,1.35,'cement','#c9bea6')
  for(const [g,L] of frentes(policia,20).slice(0,2))serie(g,L,4.6,t=>{if(t>4&&t<L-3)for(const p of [1.6,6,10.2])ventana(k,g,t,y+p,1.1,1.7,{marco:cl,cruz:false})})
 }
}

// ---------- Bomberos ----------
const sala=[[2585.5,9250.5],[2600.4,9260.1],[2606.6,9246.7],[2607.8,9236.8],[2598.3,9233],[2592.5,9236.1],[2590.5,9242.8]]
const casaBomberos=[[2594.1,9217.4],[2609.1,9217.6],[2608.6,9225.8],[2599.7,9227.3],[2598.3,9233],[2592.6,9235.8]]
function* bomberos(k){
 const {n}=k,na='#c27a55',me='#767873',y=k.altura(2591,9254.5)+.12,yb=132,h=8.4
 cuerpo(k,sala,yb,y+h-.6,'solid','#b9b2a4','cement','#a8483d')
 const l=hypot(14.9,9.6),d=[14.9/l,9.6/l],nn=[-d[1],d[0]],f=fachada(sala[0],d,nn),F=marco(sala[0],d,nn)
 // Frente: pilar de color, tres puertas blancas, cercha negra y lámina translúcida bajo el alero.
 k.caja(F,l/2,-.4,l,.8,y+4.5,y+h,'solid',me,'cement','#a8483d')
 k.caja(F,1.9,-.4,3.8,1.4,yb,y+5.6,'cement',na);k.caja(F,l-.75,-.4,1.5,1.4,yb,y+5.6,'cement',na)
 k.caja(F,l/2,-.2,l+1,2,y+h,y+h+.18,'steel','#5d5f5c')
 const m0=3.9,m1=l-1.6,g=(m1-m0)/3
 k.panel(f,m0,m1,yb,y+4.5,-.02,'solid',oscuro)
 yield
 if(n){
  k.panel(f,m0,m1,y+4.55,y+6.1,.05,'solid','#2c3032');k.panel(f,.2,l-.2,y+6.3,y+h-.15,.05,'glass','#6d757a')
  for(let i=0;i<3;i++){
   const a=m0+i*g+.2,b=a+g-.4;k.panel(f,a,b,y+.02,y+4.3,.06,'solid','#e4e5e2')
   if(n===2){for(let q=1;q<5;q++)k.panel(f,a,b,y+q*.86-.02,y+q*.86+.02,.075,'solid','#bfc1bd');for(const s of [.22,.5,.78])k.panel(f,a+(b-a)*s-.25,a+(b-a)*s+.25,y+1.45,y+1.75,.08,'glass','#2f363a')}
   k.panel(f,a-.4,a,y,y+4.5,.1,'solid','#4c4e48')
   if(n===2)for(let q=0;q<2;q++){const u=a+q*(b-a)/2,w=(b-a)/2,e=k.en(f,u,.09),r=k.en(f,u+w,.09);k.barra([e[0],y+4.65,e[1]],[r[0],y+6,r[1]],.05,'#0f1112');k.barra([e[0],y+6,e[1]],[r[0],y+4.65,r[1]],.05,'#0f1112')}
  }
  k.vano(f,3,y,1.1,2.4,.42,'#6e6a4c','#3d3a30');k.panel(f,.5,3.3,y+3.3,y+4.1,.44,'solid','#edeeea');letrero(k,f,1.9,y+3.52,.46,'BOMBEROS',.36,'#a02c26')
 }
 // Casa de atrás, de teja.
 const yc=k.altura(2600,9225)+.2;cuerpo(k,casaBomberos,yb,yc+5.8,'solid','#ddd5c4','clay','#b35a45')
 if(n)for(const [g,L] of frentes(casaBomberos,5))serie(g,L,3.4,t=>{for(const q of [1,3.7])ventana(k,g,t,yc+q,1.2,1.2,{marco:'#8c5a45'})})
}

// ---------- Hospital de la Samaritana ----------
const samaria=[[1465.9,10376.6],[1493.5,10384.7],[1495.3,10378.9],[1503,10379.1],[1516.3,10383.7],[1511.2,10400.5],[1516.3,10401.9],[1513.9,10410],[1508.8,10408.2],[1501,10433.9],[1506,10435.4],[1503.6,10443.4],[1494.7,10440.6],[1491.2,10445],[1488.1,10456.3],[1480.1,10454.3],[1484.1,10442.8],[1482.1,10441.2],[1485.3,10432.1],[1480.6,10426.9],[1473.5,10452.6],[1445.2,10445.1],[1441.3,10446.9],[1448.4,10424],[1462,10386.9],[1466.1,10388.1],[1469.6,10382.7],[1464.5,10380.6]]
const alaS=[[1529.4,10417.2],[1537.3,10420.1],[1527.1,10456.5],[1517.5,10453.9],[1513,10470.4],[1500.2,10466.8],[1501,10463.9],[1508.9,10461.7],[1512.3,10449],[1516.4,10446.4],[1520.3,10432.2],[1525.8,10426.9]]
const surS=[[1478.4,10460.6],[1522.3,10473],[1518,10493],[1473.1,10479.3]]
function* samaritana(k){
 const {n}=k,bl='#e6e7e4',az='#7d9cc6',techo='#4c7fb4',y=k.altura(1510,10420)+.2,yb=k.cota(samaria)-1
 // Cuerpo principal: cuatro pisos blancos con franjas azul claro y cubierta azul.
 cuerpo(k,samaria,yb,y+14.6,'solid',bl,'cement',techo);corona(k,samaria,y+14.2,y+14.9,.2,az)
 for(const [x,z,w,d] of [[1476,10398,20,15],[1466,10424,22,15],[1496,10414,12,18]])k.cuatroAguas(marco([x,z],[.96,.28],[-.28,.96]),0,0,w,d,y+14.6,1.9,'#5a8abd',0)
 k.caja(marco([1500,10392],[.96,.28],[-.28,.96]),0,0,7,6,y+14.6,y+18,'solid',bl,'cement','#c9ccc9')
 yield
 if(n)for(const [f,l] of frentes(samaria,5)){
  for(let p=0;p<4;p++){
   const h=y+.9+p*3.45
   if(n===2)k.panel(f,.3,l-.3,h-.55,h-.3,.05,'solid',az)
   serie(f,l,4.4,t=>{k.panel(f,t-1.45,t+1.45,h-.12,h+1.62,.04,'solid','#f3f3f0');k.panel(f,t-1.3,t+1.3,h,h+1.5,.07,'glass','#54636b');if(n===2)for(const s of [-.43,.43])k.panel(f,t+s-.04,t+s+.04,h,h+1.5,.1,'solid','#f3f3f0')})
  }
  for(const t of [.35,l-.35])k.panel(f,t-.3,t+.3,y,y+14.2,.05,'solid',az)
 }
 yield
 // Ala de la Carrera 8: muro blanco ciego con pilastras azules, y volumen del sur.
 cuerpo(k,alaS,yb,y+5.4,'solid',bl,'cement',techo);corona(k,alaS,y+5.1,y+5.6,.15,bl)
 const ys=k.altura(1520,10480)+.2;cuerpo(k,surS,yb,ys+6.2,'solid',bl,'cement','#9aa0a0')
 if(n){
  for(const [f,l] of frentes(alaS,20)){serie(f,l,7.6,t=>k.bloque(f,t-.75,t+.75,yb,y+5.3,0,.14,'solid',az));if(n===2)k.panel(f,0,l,yb,y+.5,.05,'cement','#a9aca8')}
  for(const [f,l] of frentes(surS,12))serie(f,l,4.4,t=>{for(const q of [1.1,4])ventana(k,f,t,ys+q,2,1.2,{marco:'#f3f3f0',cruz:false})})
  // Jardín redondo de la entrada, con seto bajo.
  const [x,z]=jardinS,h=k.altura(x,z);k.tubo(x,z,[[h-.4,4.4],[h+.55,4.4],[h+.55,3.9]],n===2?24:12,'solid',['#b9b7ae','#c8c6bd'],0);k.tubo(x,z,[[h+.5,3.9],[h+.55,.01]],n===2?24:12,'solid','#527c40',0)
  for(let i=0;i<5;i++){const a=i*2*PI/5,q=[x+Math.cos(a)*2.4,z+Math.sin(a)*2.4];k.tubo(...q,[[h+.5,.5],[h+1.3,.7],[h+1.8,.01]],6,'solid','#456f38')}
 }
}
const jardinS=[1510.8,10421]

// ---------- Cárcel Distrital: exterior ----------
const carcel=[[1390.5,10684],[1381.2,10586.1],[1491,10625.8],[1489.2,10637.6],[1493.2,10638.4],[1493.9,10639.9],[1488.4,10676.2],[1483.3,10676.7],[1480.9,10693.9]]
const anexo=[[1505.4,10646.2],[1506.4,10639.3],[1511.7,10637.4],[1514,10625.3],[1546.7,10636.3],[1536.8,10702],[1500,10695.9],[1500.8,10677.1],[1502.5,10653.1]]
function* distrital(k){
 const {n}=k,la='#a35f45',co='#c6c0b2',gris='#a7a9a6',y=k.altura(1488,10650)+.2,yb=k.cota(carcel)-1
 cuerpo(k,carcel,yb,y+9.8,LAD,la,'cement',gris);corona(k,carcel,y+9.4,y+10,.2,co,'cement',8)
 cuerpo(k,anexo,yb,y+12.6,LAD,la,'cement',gris);corona(k,anexo,y+12.2,y+12.8,.2,co,'cement',8)
 yield
 // Cubiertas: nave de lucernarios y nave atravesada más alta.
 const F=marco([1432,10640],[.9886,.151],[-.151,.9886])
 k.caja(F,4,4,92,15,y+9.8,y+11.3,'cement','#8f918d')
 for(const [u,v,w,d] of [[-22,-22,7,17],[4,-19,7,17],[31,-15,7,13],[-20,27,7,19],[6,27,7,21],[33,27,7,21]]){k.caja(F,u,v,w+1.2,d+1.2,y+9.8,y+10.6,'cement',co);k.caja(F,u,v,w,d,y+10.6,y+10.75,'glass','#38434a')}
 // Paso cubierto sobre la calle, entre los dos edificios.
 k.caja(marco([1496,10653.4],[.997,.08],[-.08,.997]),0,0,17,2.8,y+6.2,y+9,'cement',co)
 k.losa(k.rect(marco([1496,10653.4],[.997,.08],[-.08,.997]),0,0,17,2.8),y+6.2,'cement','#8d897e',false)
 yield
 // Torreones de concreto en las esquinas del costado oriental.
 for(const [x,z] of torreones){
  k.tubo(x,z,[[yb,1.35],[y+10.8,1.35],[y+11.4,2.3],[y+12,2.3]],n===2?14:8,'cement',co,0)
  k.tubo(x,z,[[y+12,2.1],[y+13.5,2.1]],8,'glass','#33404a',PI/8);k.tubo(x,z,[[y+13.5,2.7],[y+13.9,2.7],[y+14.4,.01]],8,'cement','#77797a',PI/8)
 }
 k.tubo(1488.6,10643,[[yb,2.7],[y+11,2.7]],n===2?16:8,'cement',co,0,true)
 if(n)for(const [p,alto] of [[carcel,9.8],[anexo,12.6]])for(const [f,l] of frentes(p,8))for(let h=p===anexo?4.4:3.6;h<alto-1.4;h+=3.3){
  k.panel(f,.4,l-.4,y+h,y+h+.75,.04,'cement',co)
  serie(f,l,3.6,(t,i)=>k.panel(f,t-(i%3?.4:.85),t+(i%3?.4:.85),y+h+.1,y+h+.65,.07,'glass','#3a444a'))
 }
}
const torreones=[[1489.6,10628.4],[1482.4,10690.6]]

// ---------- Culatas pintadas de la Sexta ----------
// Cinco bloques de vivienda de ladrillo que dan su culata a la avenida. De los murales se toma el carácter, fondo azul con
// morados y rosados; las cinco composiciones son propias.
const bloques=[[1607.2,9859.5],[1618.2,9859.7],[1629.2,9859.9],[1640.2,9860],[1651.4,9860.2]]
// Pincel de un mural: polígonos en abanico desde el primer punto, óvalos y trazos de ancho variable.
const pincel=(k,f,y,s)=>{
 const g={r:0,p:(l,c,z=0)=>k.plano(f,l.map(([u,v])=>[u,y+v]),s+z,'solid',c)}
 g.o=(u,v,a,b,c,z=0,giro=0,n=k.n===2?12:7)=>{const C=Math.cos(giro),S=Math.sin(giro);g.p(Array.from({length:n},(_,i)=>{const t=i*2*Math.PI/n,x=a*Math.cos(t),e=b*Math.sin(t);return [u+x*C-e*S,v+x*S+e*C]}),c,z)}
 g.t=(l,w0,w1,c,z=0)=>{for(let i=1;i<l.length;i++){const [a,b]=[l[i-1],l[i]],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,p=(b[1]-a[1])/d/2,q=-(b[0]-a[0])/d/2,A=w0+(w1-w0)*(i-1)/(l.length-1),B=w0+(w1-w0)*i/(l.length-1);g.p([[a[0]+p*A,a[1]+q*A],[b[0]+p*B,b[1]+q*B],[b[0]-p*B,b[1]-q*B],[a[0]-p*A,a[1]-q*A]],c,z+i%2*.002)}}
 return g
}
// Uno por culata: árbol florecido, mujer de pelo largo, colibrí, barrio de noche y páramo.
const cielos=['#6f9db3','#7ba9bd','#83a9b8','#3e5474','#86a8b4']
const cuadros=[
 function arbol(k,f,w,y,h,cumbre,i,s,r){
 k.plano(f,[[0,y+1.9],[0,y],[w,y],[w,y+2.2+r(1)],[w*.72,y+3.1+r(2)],[w*.45,y+2.3],[w*.2,y+3.4+r(3)*.6]].reverse(),s+.015,'solid','#4d8189')
 const tonos=['#b08a92','#c4a5a0','#a37e8b','#cdb6a6','#9b8fa8']
 for(let q=0,t=.1;t<w-.9;q++){const a=.9+r(q+5)*.7,b=1+r(q+15)*1.3,c=tonos[Math.floor(r(q+25)*5)];if(t+a>w-.05)break
  k.panel(f,t,t+a,y,y+b,s+.03,'solid',c);k.plano(f,[[t-.06,y+b],[t+a+.06,y+b],[t+a/2,y+b+.42]],s+.03,'solid','#7d5566')
  if(k.n===2){k.panel(f,t+a*.18,t+a*.4,y+b*.45,y+b*.7,s+.045,'solid','#4a4560');k.panel(f,t+a*.58,t+a*.84,y+.02,y+b*.52,s+.045,'solid','#5b4a55')}
  t+=a+.07}
 const x0=w*(.28+r(40)*.44),y0=y+3
 k.plano(f,[[x0-.09,y0-.6],[x0+.09,y0-.6],[x0+.55-r(41),y0+3.4],[x0+.42-r(41),y0+3.4]],s+.03,'solid','#4b3f63')
 // Tres ramas con la flor apretada en la punta.
 const nudos=[[x0+.45-r(41),y0+3.2],[x0-1.25-r(42)*.4,y0+2.2],[x0+1.35+r(43)*.4,y0+1.9]]
 for(const [t,v] of nudos.slice(1)){const d=t<x0?-1:1;k.plano(f,[[x0+.05*d,y0+.7],[x0+.05*d,y0+1],[t,v+.06],[t,v-.12]],s+.03,'solid','#4b3f63')}
 const flores=k.n===2?33:9
 for(let q=0;q<flores;q++){const [a,b]=nudos[q%3],g=r(q+50)*6.283,d=Math.sqrt(r(q+70))*.95,t=a+Math.cos(g)*d,v=b+.25+Math.sin(g)*d*.75
  const tope=y+h+(cumbre-h)*(1-abs(t-w/2)/(w/2));if(t<.35||t>w-.35||v>tope-.35)continue
  k.disco(f,t,v,.17+r(q+90)*.2,s+.04+(q%4)*.003,'solid',['#5f4c86','#77619c','#8d78ad','#463a68'][q%4],k.n===2?7:5)}
 k.disco(f,x0<w/2?w-1.5:1.5,y+h-.7,.55,s+.02,'solid','#d9c58e',k.n===2?16:8)
 },
 function mujer(k,f,w,y){
  const g=pincel(k,f,y,.05),pelo=['#4a3f73','#66578f','#8775ae','#3b335c']
  g.o(5.6,6.1,1.75,1.75,'#d8b27c',.01,0,18);g.p([[0,0],[w,0],[w,1.1],[6.4,1.7],[4.6,1.3],[2.4,2],[0,1.4]],'#4d8189',.014)
  // Hombro, cuello y perfil con los ojos cerrados.
  g.p([[3.6,.1],[6.9,.1],[6.5,1.25],[5.1,1.95],[3.9,2.1],[2.6,1.3],[2.2,.1]],'#a8506a',.022);g.p([[3.9,1.6],[5,1.75],[5.02,3.1],[3.7,3.6]],'#8d5d4a',.026)
  g.p([[4,4.7],[4.5,6.6],[5.2,6.35],[5.5,5.75],[5.5,5.25],[6.02,4.5],[5.62,4.32],[5.76,4.05],[5.6,3.92],[5.72,3.7],[5.5,3.5],[5.55,3.1],[5.15,2.78],[4.3,3.05],[3.6,3.9]],'#a87259',.03)
  if(k.n===2){g.o(4.75,4.05,.42,.3,'#b9665a',.034);g.t([[4.86,5],[5.05,4.9],[5.28,4.95]],.04,.05,'#33283c',.036);g.t([[4.72,5.42],[5.05,5.52],[5.36,5.42]],.05,.09,'#33283c',.036);g.p([[5.4,3.93],[5.76,4.05],[5.62,3.92],[5.72,3.72],[5.42,3.82]],'#8e3f4c',.036)}
  // El pelo cae como una quebrada, en mechones.
  g.o(3.7,5.75,1.75,1.45,pelo[0],.032,.35);for(let q=0;q<(k.n===2?9:4);q++){const e=q*(k.n===2?1:2.2),m=k.n===2?13:6;g.t(Array.from({length:m},(_,j)=>{const t=j/(m-1);return [Math.max(.35,4.35-e*.17-2.1*t+(.2+.25*t)*Math.sin(t*7+.6)),6.85-e*.09-(6.7-e*.09)*t]}),.3,.62,pelo[q%4],.036+q*.0025)}
  for(const [u,v,e,c] of [[3.6,6.6,.42,0],[2.75,5.9,.36,1],[4.35,7.05,.3,2],[2.1,4.6,.34,0],[2.5,2.9,.3,1],[1.4,2,.36,2]]){const t=['#d98aa0','#e8d9c0','#c9617c'][c];for(let q=0;q<(k.n===2?6:0);q++)g.o(u+e*.72*Math.cos(q*1.047),v+e*.72*Math.sin(q*1.047),e*.46,e*.34,t,.06+q*.001,q*1.047,7);g.o(u,v,k.n===2?e*.36:e,k.n===2?e*.36:e,k.n===2?'#d9a441':t,.068,0,8)}
 },
 function colibri(k,f,w,y){
  const g=pincel(k,f,y,.05),n=k.n===2
  g.p([[0,0],[w,0],[w,1.6],[5.8,.9],[3,1.5],[0,2.4]],'#5a7f8f',.012)
  // Tallo de flores colgantes, a un lado, y hojas grandes abajo.
  g.t([[.5,.2],[.7,2.6],[1.3,4.9],[2.3,6.3],[3,6.5]],.2,.09,'#4f6f52',.02);for(const [u,v,d] of [[.65,2,1],[.8,3.2,-1],[1.2,4.4,1]])g.p([[u,v],[u+d*.5,v+.62],[u+d*1.25,v+.8],[u+d*.8,v+.16]].map(([a,b])=>[Math.max(.12,a),b]),'#5f8a5f',.024)
  for(const [u,v] of [[1.9,5.75],[2.45,6.25],[3,6.42]]){g.p([[u,v],[u-.26,v-.62],[u-.4,v-1.02],[u,v-.82],[u+.4,v-1.02],[u+.26,v-.62]],'#b34a6e',.03);if(n)for(const e of [-.09,.09])g.t([[u+e*.3,v-.8],[u+e,v-1.35]],.035,.05,'#e6d3b8',.026)}
  for(let q=0;q<(n?9:4);q++){const u=.3+q*(n?.95:2.1);g.p([[u,0],[u-.55,1],[u-.1,2+(q%3)*.35],[u+.5,1.05]].map(([a,b])=>[Math.min(w-.1,Math.max(.1,a)),b]),['#3f6e66','#6a5a98','#4d8189'][q%3],.028+q%3*.002)}
  // El ave: cola, cuerpo, garganta, cabeza y pico hacia la flor.
  for(const e of [0,1,2])g.p([[6,3],[7.1-e*.35,1.75-e*.1],[6.75-e*.42,1.55-e*.12],[5.6,2.95]],['#3b335c','#5b4c86','#2f5f6e'][e],.04+e*.002)
  g.o(5.35,3.75,1.35,.66,'#4c8a74',.05,2.25);g.o(4.95,3.95,.98,.4,'#d9cdb4',.054,2.25);g.o(4.55,4.75,.5,.42,'#8a4f8e',.058,.3);g.o(4.6,5.2,.52,.46,'#3f7f6c',.06);g.p([[4.2,5.3],[2.55,5.42],[4.2,5.12]],'#2a2733',.058);g.o(4.42,5.28,.09,.09,'#f0e8da',.066,0,8);if(n)g.o(4.41,5.28,.055,.055,'#1d1a22',.07,0,8)
  for(let q=0;q<(n?8:4);q++){const e=q*(n?1:2.2),t=.5+e*.13,l=2.9-e*.17;g.p([[5.4,4.3],[5.4+Math.cos(t)*l*.6-.12,4.3+Math.sin(t)*l*.6+.16],[5.4+Math.cos(t)*l,4.3+Math.sin(t)*l],[5.4+Math.cos(t)*l*.62+.1,4.3+Math.sin(t)*l*.62-.14]].map(([a,b])=>[Math.min(w-.15,a),b]),['#5b4c86','#7a69a6','#9686bf','#4a7f94'][q%4],.062+q*.0015)}
 },
 function barrio(k,f,w,y,h,cumbre,i,s,r){
  const g=pincel(k,f,y,.05),n=k.n===2,tono=['#a4667c','#c08d86','#7d6a9c','#5f7f96','#b98f62','#8c5470']
  g.o(5.9,7.1,.95,.95,'#e6dcb8',.01,0,18);g.o(6.25,7.35,.8,.8,'#3e5474',.012,0,16);if(n)for(let q=0;q<14;q++){const u=.5+r(q)*7,v=5.7+r(q+20)*1.7;if(Math.hypot(u-5.9,v-7.1)>1.3)g.o(u,v,.05,.05,'#e6dcb8',.012,0,5)}
  g.p([[0,0],[w,0],[w,4.6],[6.2,5.7],[4.3,5.2],[2.3,6.3],[0,5.2]],'#2e4560',.016)
  // Cuatro filas de casas que suben la loma, con ventanas prendidas y una escalera al medio.
  for(let j=3;j>=0;j--)for(let q=0,u=.1+j*.13;u<w-.7;q++){const a=.78+r(j*9+q)*.5,b=j*1.12+.95+r(j*9+q+40)*.45,v=j*1.12;if(u+a>w-.05)break
   const c=tono[Math.floor(r(j*9+q+80)*6)];g.p([[u,Math.max(0,v-.35)],[u+a,Math.max(0,v-.35)],[u+a,b],[u,b]],c,.03-j*.003);g.p([[u-.05,b],[u+a+.05,b],[u+a*.5,b+.34]],'#4b3150',.031-j*.003)
   if(n){g.p([[u+a*.16,b-.5],[u+a*.42,b-.5],[u+a*.42,b-.18],[u+a*.16,b-.18]],r(j+q*3)<.65?'#e8c26a':'#3a3550',.032-j*.003);g.p([[u+a*.58,b-.5],[u+a*.84,b-.5],[u+a*.84,b-.18],[u+a*.58,b-.18]],r(j*5+q)<.5?'#e8c26a':'#3a3550',.032-j*.003)}u+=a+.03}
  for(let q=0;q<(n?22:0);q++){const v=.05+q*.22,u=3.7+.5*Math.sin(q*.33);g.p([[u,v],[u+.62,v],[u+.62,v+.11],[u,v+.11]],q%2?'#cfc4bd':'#a99cae',.036)}
 },
 function paramo(k,f,w,y){
  const g=pincel(k,f,y,.05),n=k.n===2
  g.o(1.9,6.6,.72,.72,'#e0bd7c',.01,0,16);g.p([[4,3],[0,3],[0,5.2],[1.5,6.1],[3,4.9],[4.6,6.7],[6.3,5.3],[8,6.2],[8,3]],'#6a5a98',.012);g.p([[4,2.4],[0,2.4],[0,4],[2.2,4.6],[4.4,3.9],[6.6,4.8],[8,4.1],[8,2.4]],'#8b7ab0',.016);g.p([[0,0],[w,0],[w,3.2],[0,3.2]],'#5f8f7e',.02);g.o(4.7,2.35,2.6,.5,'#a9cad2',.024,0,16);g.o(5,2.4,1.5,.2,'#cfe0e0',.026,0,12)
  // Frailejones: tronco abrigado de hojas secas, roseta de hojas plateadas y varas de flor amarilla.
  for(const [u,v,e] of [[6.7,2.1,.62],[3.7,1.5,.72],[1.6,.4,1.15],[5.7,.1,1.25]]){
   g.p([[u-.2*e,v],[u+.2*e,v],[u+.24*e,v+1.75*e],[u-.24*e,v+1.75*e]],'#6b4f48',.03);if(n)for(let q=0;q<6;q++)g.p([[u-.24*e,v+(.25+q*.27)*e],[u+.24*e,v+(.25+q*.27)*e],[u+.16*e,v+(.12+q*.27)*e],[u-.16*e,v+(.12+q*.27)*e]],q%2?'#8a6a58':'#5a413f',.032)
   const T=v+1.8*e;for(const c of [-.5,.12,.62])if(n){g.t([[u,T],[u+c*.6*e,T+.9*e],[u+c*1.1*e,T+1.45*e]],.05*e,.04*e,'#7f9a6a',.034);g.o(u+c*1.1*e,T+1.5*e,.15*e,.13*e,'#d9ae3f',.05,0,8)}
   const m=n?15:7;for(let q=0;q<m;q++){const t=-.35+q*(Math.PI+.7)/(m-1),l=(1+.12*(q%2))*e;g.p([[u,T-.06*e],[u+Math.cos(t-.13)*l*.55,T+Math.sin(t-.13)*l*.55],[u+Math.cos(t)*l,T+Math.sin(t)*l],[u+Math.cos(t+.13)*l*.55,T+Math.sin(t+.13)*l*.55]],['#b9cdbd','#94b3a4','#d3dccb'][q%3],.038+q%3*.002)}
   g.o(u,T+.08*e,.24*e,.2*e,'#e3e6d2',.046,0,8)
  }
  // Cóndor sobre el filo.
  g.p([[5.4,7.35],[4.1,7.75],[3.5,7.45],[4.5,7.4],[5.2,7.1]],'#33304a',.03);g.p([[5.4,7.35],[6.5,7.8],[7.1,7.55],[6.2,7.4],[5.6,7.1]],'#33304a',.03);g.o(5.4,7.18,.14,.3,'#33304a',.032,.2);g.o(5.4,7.46,.08,.06,'#e9e4d8',.034,0,6)
 }
]
function mural(k,f,w,y,h,cumbre,i){
 const r=q=>{const a=Math.sin(i*37.7+q*12.9898)*43758.5453;return a-Math.floor(a)},s=.05
 k.plano(f,[[0,y],[w,y],[w,y+h],[w/2,y+cumbre],[0,y+h]],s,'solid',cielos[i])
 if(k.n)cuadros[i](k,f,w,y,h,cumbre,i,s,r)
}
function* culatas(k){
 for(const [i,o] of bloques.entries()){
  const F=marco(o,[.9998,.02],[-.034,.9994]),y=k.altura(...P(F,4,2))+.15,yb=k.cota(k.rect(F,4,7.5,8,15))-.6
  k.caja(F,4,7.5,8,15,yb,y+7.7,LAD,'#a4604a',null);k.aguas(F,4,7.5,8,15,y+7.7,1.9,false,'#a4523f','#a4604a',.35)
  const C=caras(F,4,7.5,8,15)
  mural(k,C.n[0],8,y,7.7,9.6,i)
  if(k.n)for(const q of ['e','o'])for(let p=0;p<3;p++){
   if(p)k.panel(C[q][0],0,15,y+p*2.6-.18,y+p*2.6+.08,.04,'solid','#c79a4e')
   serie(C[q][0],15,3.6,t=>{k.panel(C[q][0],t-.85,t+.85,y+p*2.6+.95,y+p*2.6+2.15,.05,'glass','#4b585e');if(k.n===2)k.panel(C[q][0],t-.03,t+.03,y+p*2.6+.95,y+p*2.6+2.15,.08,'solid','#d9d6cd')},.4)
  }
  if(i%2)yield
 }
}

// Lo que choca es lo que se dibuja, no el lote del catastro.
const huellas=new Map([[2219865623,[merced]],[2220394037,[policia]],[2221274882,[sala,casaBomberos]],[2220414506,[samaria]],[2220414509,[alaS]],[2220414511,[surS]],[2220418622,[carcel]],[2220418623,[anexo]]])
export const huellasCentro=id=>huellas.get(id)
const dibujos={'4_33':palacio,'6_36':museo,'10_37':bomberos,'6_41':samaritana,'6_42':distrital,'6_39':culatas}
export function* dibujar(b,t,n,d,altura,T){
 const hacer=dibujos[t.id];if(!hacer)return
 yield* hacer(taller(b,altura,T,n))
}
export function murosInstitucionales(id,rect){
 const tramo=(a,c)=>rect((a[0]+c[0])/2,(a[1]+c[1])/2,hypot(c[0]-a[0],c[1]-a[1]),.3,Math.atan2(c[1]-a[1],c[0]-a[0]))
 if(id==='4_33')for(const [a,c] of rejaM)if(a[1]<8461)tramo(a,c)
 if(id==='4_34')for(const [a,c] of rejaM)if(a[1]>=8461)tramo(a,c)
 if(id==='6_41')rect(...jardinS,7,7,0)
 if(id==='6_42')for(const [x,z] of torreones)rect(x,z,2.4,2.4,0)
}
const libres={'6_41':[[1506,10416,1516,10426]],'10_37':[[2585,9233,2607,9259]],'6_42':[[1479,10626,1495,10694],[1500,10626,1546,10701]]}
export function arboladoOnce(id,d){
 const l=libres[id];if(l)d[3]=d[3].filter(([x,z])=>!l.some(([a,b,c,e])=>x>a&&x<c&&z>b&&z<e))
}
