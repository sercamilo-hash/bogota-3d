// Alrededores del Portal del Norte, de la Calle 153 a la 195: el centro de cáncer CTIC, el Hospital Simón Bolívar, el Centro
// Comercial San Pedro, Plaza Norte, las parroquias de Verbenal, Villa del Prado y Santa María Magdalena, los Bomberos del
// Bicentenario y los colegios de Toberín y SaludCoop. También corrige el catastro de la zona: lotes enteros que salían como un solo
// bloque, porterías con la altura de sus torres y torres de apartamentos vestidas de oficina. Datos: alrededorPortalDatos.js.
// De lejos y a media distancia cada cara es una pieza con las ventanas del sombreador. Ni un material nuevo.
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import {piso} from './norteOriental.js'
import {sede,cara,caja,celdaDe,dibujarLote,lados,lote,palabra,mover} from './almacenesMarcas.js'
import {celdasParques,estorba,murosParques,dibujarParquesPortal} from './alrededorParques.js'
import {predios,pisosDe,vivienda,torreHospital,torres,porterias,alturas} from './alrededorPortalDatos.js'
const {min,max,round,floor,hypot,atan2,cos,sin,PI}=Math
const LAD='ladrilloFoto',ladrillo='#b0664a',blanco='#eceae3',crema='#d8caa2',gris='#a9aca8',azul='#27409a',oscuro='#3b4246',vidrio='#4a5c62',teja='#a5452f'

// Parqueaderos del colegio SaludCoop, de Plaza Norte y del hospital, y pisos de ladrillo de los dos centros comerciales.
const patioPlaza=[[-3398.8,-8895.4],[-3373.2,-8927.3],[-3361.8,-8949],[-3336.4,-8938.6],[-3342.5,-8928],[-3358,-8902.5],[-3365.4,-8890.6],[-3377.6,-8887.6],[-3379,-8890],[-3393.5,-8886.4]]
export const parqueaderos=[lote({id:'Colegio SaludCoop Norte',pisos:[[[-2877.6,-8570.4],[-2832,-8580.4],[-2835,-8567.6],[-2860.8,-8561.8],[-2866,-8559.2],[-2875.4,-8557]]],suelo:.2,filas:[[[-2876.4,-8570.1],[-2833.2,-8579.6],1,.6]]}),
 lote({id:'Plaza Norte',pisos:[patioPlaza],suelo:.2,filas:[[[-3372.5,-8893],[-3361.5,-8911.6],-1,.7],[[-3359.5,-8915],[-3350.5,-8930.2],-1,.6],[[-3384.6,-8907.4],[-3373.6,-8921.2],1,.5]],postes:[[-3374.5,-8909],[-3355.5,-8934]]}),
 lote({id:'Hospital Simón Bolívar',pisos:[[[-396.6,-7880.0],[-350.6,-7903.7],[-340.8,-7884.6],[-386.8,-7860.9]]],suelo:.2,filas:[[[-384.0,-7885.9],[-374.6,-7867.6],2,.75],[[-368.9,-7893.7],[-359.4,-7875.4],2,.85],[[-353.4,-7901.7],[-343.9,-7883.3],1,.7]],postes:[[-371.9,-7880.9]]})]
export const plazas=[
 [[[-4335.5,-8961.2],[-4297,-8959.8],[-4296.6,-8966],[-4295.5,-8969.7],[-4325,-8973.9],[-4335.5,-8974.8]],'#b9705a'],
 [[[-4250.6,-8973.6],[-4205.6,-8975.9],[-4204.6,-8972.6],[-4203.6,-8964.2],[-4249.2,-8964.1],[-4247.7,-8968.7]],'#b9705a'],
 [[[-4281.4,-8948.6],[-4281,-8953.6],[-4279.8,-8956],[-4283.2,-8962],[-4283.6,-8967],[-4281.8,-8972],[-4279.6,-8974.6],[-4275.6,-8977.4],[-4265.6,-8976],[-4261.4,-8970],[-4260.3,-8965],[-4261.6,-8960],[-4264.8,-8954.6],[-4265.2,-8948.2]],'#c98a6c'],
 [[[-2886.4,-8538.4],[-2876.6,-8498.6],[-2854.6,-8504],[-2862,-8537]],'#cf9a86']
]
const S=sede({predios,pisos:pisosDe,lotes:parqueaderos,nombre:'alrededorPortal',quitar:plazas.map(([p])=>p),
 otras:['-1_-31','-13_-34','-11_-33','-17_-35','-9_-32','-16_-27','-8_-30','-12_-27','-5_-30','-3_-31','-5_-24','-4_-31','-18_-27','-2_-24','-7_-38','-9_-25','-10_-29','-9_-29','-3_-29','-15_-35']})
export const celdasAlrededor=[...new Set([...S.celdas,...Object.keys(torres),...Object.keys(porterias),...celdasParques,'0_-26','-19_-41','-14_-39','-3_-30','-10_-28','-9_-30'])]
const deVivienda=new Set(Object.values(torres).flat()),dePortero=new Set(Object.values(porterias).flat())
// Prados y árboles del colegio Sans Façon, calcados de la aérea.
const prados=[[[-2531.1,-7481.6],[-2499.7,-7519.1],[-2489.5,-7520.1],[-2450.0,-7536.7],[-2478.7,-7604.8],[-2451.6,-7612.3],[-2434.5,-7574.1],[-2402.6,-7569.2],[-2387.2,-7523.7],[-2404.9,-7490.5],[-2450.2,-7459.2],[-2436.9,-7417.9],[-2501.5,-7403.3]],[[-2401.7,-7577.7],[-2351.9,-7595.3],[-2334.3,-7540.2],[-2384.1,-7533.3]]],sembrados=[[-2458.4,-7527.1],[-2470.9,-7509.9],[-2513.3,-7481.2],[-2495.4,-7477.5],[-2445.9,-7461.4],[-2449.9,-7437.9],[-2439.8,-7550.0],[-2425.9,-7562.5],[-2425.9,-7738.8],[-2479.0,-7473.7],[-2492.4,-7442.7],[-2379.2,-7565.2]]
export function arboladoOnce(id,d){
 S.arboladoOnce(id,d)
 for(const [i,p] of sembrados.entries())if(celdaDe(p)===id&&d[3].every(q=>hypot(q[0]-p[0],q[1]-p[1])>4))d[3].push([...p,9+i*7%5,[0,3,5][i%3]])
 if(celdasParques.includes(id))d[3]=d[3].filter(([x,z])=>!estorba(x,z))
 for(const p of d[1]){
  if(deVivienda.has(p[0])||vivienda.has(p[0]))p[2]=1
  if(dePortero.has(p[0]))p[1]=1
  if(p[0] in alturas)[p[1],p[2]]=alturas[p[0]]
 }
}
export async function prepararCelda(id){
 if(!S.celdas.includes(id))return
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
const nivelDe=(k,p)=>k.altura(...p)+.18,pieDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4

// ---------- Piezas ----------
/** Cara entera con las ventanas del sombreador de fachadas: dos triángulos. uso 4 es institución y 8, oficina. */
function piel(k,e,y,H,c,filas,uso=4,acabado=0){
 const P=min(15,filas),u=2*1024+256+128,v=P*512+(uso+acabado)*16+.25,B=max(1,round(e.largo/3.2)),q=(s,h)=>k.punto(desde(e,s),h)
 if(!k.piel){k.paño(e,0,e.largo,y,H,c);return}
 k.b.face('urbano',[q(e.largo,y),q(0,y),q(0,y+H),q(e.largo,y+H)],c,[u+B,v,u,v,u,v+P,u+B,v+P])
}
/** Cuerpo de muros rectos con antepecho. De cerca, fino(e,i) pone las ventanas de cada cara; más lejos van en la piel. */
function* cuerpo(k,p,y,H,{c=ladrillo,m=LAD,filas=2,uso=4,acabado=0,techo=gris,ante=.6,remate=null,fino=null,ciego=false,liso=false}={}){
 const q=horario(p),pie=pieDe(k,q)-y,a=k.n===2?ante:0
 for(const [i,e] of lados(q).entries()){
  if(!liso&&(k.n===2||ciego)){k.paño(e,0,e.largo,y+pie,H-pie,c,k.n===2?m:'solid');if(k.n===2)fino?.(e,i)}
  else{k.paño(e,0,e.largo,y+pie,-pie,c);piel(k,e,y,H,c,filas,uso,acabado)}
  if(a){const A=desde(e,0),B=desde(e,e.largo);k.b.face('solid',[k.punto(A,y+H-a),k.punto(B,y+H-a),k.punto(B,y+H),k.punto(A,y+H)],'#b9bbb6')}
  if(remate&&k.n)k.paño(e,0,e.largo,y+H-.32,.34,remate,'solid',.08)
  if(i%4===3)yield
 }
 k.piso(q,techo,()=>y+H-a);yield
}
/** Ventanas en cuadrícula: antepecho y vidrio, repartidas por igual entre u0 y u1. */
function ventanas(k,e,y,{u0=.7,u1=e.largo-.7,filas=1,dy=3.3,h0=1,paso=3,w=1.7,h=1.5,color=vidrio,marco='#d9d6cc'}={}){
 if(u1-u0<w+.3)return
 const m=max(1,floor((u1-u0)/paso)),g=(u1-u0)/m,a=min(w,g-.3)/2
 for(let j=0;j<filas;j++)for(let i=0;i<m;i++){
  const u=u0+(i+.5)*g,v=y+h0+j*dy
  k.paño(e,u-a,u+a,v,h,color,'glass',.05);if(marco)k.paño(e,u-a-.08,u+a+.08,v-.13,.13,marco,'solid',.1)
 }
}
/** Losa inclinada: puntos [x,z,cota] que miran hacia arriba; con dos caras si se ve por debajo. */
function losa(k,p,c,doble=true,m='solid',tela=false){
 const s=p.reduce((t,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return t+x*v-z*u},0),q=(s>0?[...p].reverse():p).map(([x,z,h])=>k.punto([x,z],h))
 const uv=q.flatMap(([x,,z])=>[x*.3,z*.3]);k.b.face(m,q,c,uv)
 // La tela de una carpa deja pasar la luz: por debajo se ilumina como por encima.
 if(doble)k.b.face(m,[...q].reverse(),c,uv,tela?q.map(()=>[0,1,0]):undefined)
}
/** Cubierta a dos aguas sobre a,b,c,d, con la cumbrera a lo largo de a→b, y sus dos culatas. */
function dosAguas(k,[a,b,c,d],y,alza,color,culata,alero=.5){
 const f=(p,q,t)=>entre(p,q,t),L=hypot(b[0]-a[0],b[1]-a[1]),W=hypot(d[0]-a[0],d[1]-a[1]),t=alero/L,s=alero/W
 const G=(u,v)=>f(f(a,b,u),f(d,c,u),v),P=(u,v,h)=>[...G(u,v),h],baja=alza*alero/(W/2)
 losa(k,[P(-t,-s,y-baja),P(1+t,-s,y-baja),P(1+t,.5,y+alza),P(-t,.5,y+alza)],color);losa(k,[P(-t,1+s,y-baja),P(1+t,1+s,y-baja),P(1+t,.5,y+alza),P(-t,.5,y+alza)],color)
 for(const u of [0,1]){const q=[k.punto(G(u,0),y),k.punto(G(u,1),y),k.punto(G(u,.5),y+alza)],uv=[0,0,W*.4,0,W*.2,alza*.4];k.b.face('solid',q,culata,uv);k.b.face('solid',[...q].reverse(),culata,uv)}
}
const cruz=(k,p,y,h,c='#2c2f31')=>{k.rod(p,p,y,y+h,.09,c);k.rod([p[0]-h*.22,p[1]],[p[0]+h*.22,p[1]],y+h*.68,y+h*.68,.09,c)}
const polo=(c,r,n,g=0)=>Array.from({length:n},(_,i)=>{const t=g+i*2*PI/n;return [c[0]+r*cos(t),c[1]+r*sin(t)]})
const mira=(e,x,z)=>e.uz*x-e.ux*z // hacia afuera de la cara e

// ---------- Centro de cáncer CTIC ----------
// Muro de paneles gris claro con franjas de vidrio esmerilado y aletas azules que suben sin corte hasta la cubierta.
const fajas=['#a3aaad','#87949a']
function* aletas(k,p,y,H,dy,cada){
 const q=horario(p),pie=pieDe(k,q)-y;let resto=cada/2
 for(const [i,e] of lados(q).entries()){
  if(k.n===2){k.paño(e,0,e.largo,y+pie,.5-pie,'#8c969a');for(let v=.5,j=0;v<H-.05;v+=dy/2,j++)k.paño(e,0,e.largo,y+v,min(dy/2,H-v),fajas[j%2])}
  else{k.paño(e,0,e.largo,y+pie,H-pie,'#979fa3');if(k.n)for(let v=dy*.75;v<H-1;v+=dy*2)k.paño(e,0,e.largo,y+v,dy*.6,fajas[1],'solid',.06)}
  const paso=k.n?cada:cada*2
  for(;resto<e.largo;resto+=paso){if(k.n<2){const w=k.n?.24:.35;k.paño(e,max(0,resto-w),min(e.largo,resto+w),y,H+.5,azul,'solid',.3);continue}const c=desde(e,resto,.22);k.b.box('solid',azul,c[0],y+H/2+.3-k.altura(...c),c[1],.55,H+.6,.85,atan2(e.uz,e.ux))}
  resto-=e.largo;if(i%3===2)yield
 }
}
function letrasEnPiso(k,l,c,giro,y,esc){for(const [col,p] of l){const q=p.map(([u,v])=>[c[0]+(u*cos(giro)+v*sin(giro))*esc,c[1]+(u*sin(giro)-v*cos(giro))*esc,y]);losa(k,q,col,false)}}
function* ctic(k,id){
 const p=predios[id],y=nivelDe(k,[-1966,-7810]),torre=id===2999780001,barra=id===2999780003
 if(id===2215495172){yield* cuerpo(k,p,nivelDe(k,centro(p)),3.2,{c:'#e4e6e4',m:'solid',filas:1,techo:'#4d4038',ante:.2});return}
 const H=torre?41:barra?21.5:9
 yield* aletas(k,p,y,H,4.1,torre?6.2:5.4)
 if(torre){
  k.piso(horario(p),'#c4c7c3',()=>y+H);const c=[-1970.5,-7839],g=-.62
  if(k.n){
   // Remate blanco de la cubierta y los dos lucernarios de las puntas.
   for(const e of lados(horario(p)))k.paño(e,0,e.largo,y+H-.1,.75,'#dfe2e0','solid',.12)
   for(const q of [[[-1999,-7819],[-1987.5,-7816.4],[-1990.5,-7831.5],[-1997.5,-7832]],[[-1950.5,-7848],[-1943.5,-7856],[-1948,-7861.5],[-1958,-7858]]])k.piso(q,'#3e565f',()=>y+H+.35,'glass')
  }
  const R=k.n===2?28:14,h=y+H+.9;caja(k,polo(c,14.2,R),y+H-.2,1.1,azul,'#2336ae');yield
  if(k.n===2)for(let i=0;i<R;i++){const a=polo(c,13.2,R)[i],b=polo(c,13.2,R)[(i+1)%R],A=polo(c,12.6,R)[i],B=polo(c,12.6,R)[(i+1)%R];losa(k,[[...a,h+.03],[...b,h+.03],[...B,h+.03],[...A,h+.03]],'#eef0f2',false)}
  const w=k.n?1.45:2.2;letrasEnPiso(k,[['#f2f3f4',[[-4.3,-w],[4.3,-w],[4.3,w],[-4.3,w]]],['#f2f3f4',[[-w,-4.3],[w,-4.3],[w,-w],[-w,-w]]],['#f2f3f4',[[-w,w],[w,w],[w,4.3],[-w,4.3]]]],c,g,h+.05,1)
  if(k.n===2)letrasEnPiso(k,mover(palabra('CTIC','#eef0f2',{w:1.5,h:2.5,g:.42}),0,0),[c[0]+cos(g)*8.6,c[1]+sin(g)*8.6],g+PI/2,h+.05,1)
  yield;return
 }
 if(barra){
  k.piso(horario(p),'#728a55',()=>y+H)
  // Terraza verde con su sendero y los dos cuartos de máquinas.
  if(k.n){
   k.piso([[-2042,-7786.5],[-2035,-7792],[-2020.4,-7772],[-2006,-7748],[-2012.6,-7744.2],[-2028,-7767]],'#cbb287',()=>y+H+.12)
   for(const q of [[[-2036,-7783.4],[-2031,-7783.6],[-2024.4,-7773],[-2028,-7770.4]],[[-2024,-7768.6],[-2019.6,-7768.6],[-2010.6,-7753],[-2014,-7751.4]]])k.piso(q,'#5f7d49',()=>y+H+.2)
  }
  for(const q of [[[-2053.6,-7802.6],[-2047,-7808],[-2037.8,-7796.4],[-2044.4,-7791]],[[-2008.6,-7741],[-2001.6,-7744.4],[-1991,-7725.6],[-1998.2,-7722]]])caja(k,q,y+H-.1,3.4,'#aeb5b6','#8d9698')
  yield
  if(k.n===2){const f=cara(k,[-2059.1,-7801.2],[-2040.9,-7780],[-2030,-7800],y);f.logo(8,17.6,1,()=>palabra('CTIC','#24304f',{w:1.5,h:2.6,g:.46}),.12)}
  // Puente de vidrio hacia la torre, por encima del jardín.
  const a=[-2034.4,-7805.6],b=[-2005.2,-7815.4],c=[-2005.2,-7811.8],d=[-2032.6,-7802.6],q=horario([a,b,c,d])
  for(const e of lados(q)){k.paño(e,0,e.largo,y+8.2,3.6,'#93a6ad',k.n?'glass':'solid');if(k.n===2)for(let u=2;u<e.largo-1;u+=3)k.paño(e,u,u+.14,y+8.2,3.6,'#dfe3e3','solid',.05)}
  k.piso(q,'#d5d9d8',()=>y+11.8);k.piso(q,'#aab1b2',()=>y+8.2,'solid',true);yield;return
 }
 // Zócalo: terraza ajardinada, la concha gris del auditorio y la claraboya redonda.
 k.piso(horario(p),'#74895a',()=>y+H)
 k.piso([[-1960,-7829.5],[-1955.4,-7832.6],[-1949,-7815],[-1934,-7796.8],[-1940.4,-7793.8],[-1951,-7811]],'#d3d7d6',()=>y+H+.15);k.piso([[-1941.5,-7845.4],[-1937.6,-7846],[-1912,-7799.4],[-1921,-7797.6]],'#d9dcda',()=>y+H+.2)
 const o=[-1953.4,-7803],base=[[-1978,-7801],[-1973.5,-7809.6],[-1967,-7817],[-1961,-7818.6],[-1957,-7811],[-1952.4,-7796.6],[-1957.5,-7792.5],[-1967,-7793.6],[-1974.5,-7796]]
 for(let i=0;i<base.length;i++)losa(k,[[...base[i],y+H+.1],[...base[(i+1)%base.length],y+H+.1],[...entre(base[(i+1)%base.length],o,.72),y+H+3.4],[...entre(base[i],o,.72),y+H+3.4]],i%2?'#b9bfc0':'#aeb5b7',false)
 k.piso(base.map(q=>entre(q,o,.72)),'#b4babb',()=>y+H+3.4);yield
 if(k.n){caja(k,polo([-1941,-7816],4.7,k.n===2?18:9),y+H,.7,'#eef0ee');k.piso(polo([-1941,-7816],2.6,k.n===2?14:8),'#5d8792',()=>y+H+.75,'glass')}
 // Marquesina de la llegada y vidrio verde del suroriente.
 const q=[[-1921.2,-7822.6],[-1914.4,-7826],[-1903.8,-7805.4],[-1914.4,-7801.6]];caja(k,q,y+4.4,.55,'#dfe2e0','#d2d6d4');if(k.n)for(const t of [q[1],q[2]]){const r=entre(t,centro(q),.12);k.rod(r,r,y-.5,y+4.5,.2,'#c5cac9')}
 if(k.n)losa(k,[[-1941,-7791.4,y+H],[-1911,-7795.4,y+H],[-1911,-7789.4,y+6.2],[-1939,-7785.4,y+6.2]],'#7fa5a0',true,'glass')
 yield
}

// ---------- Hospital Simón Bolívar ----------
function* simonBolivar(k,id){
 const y=nivelDe(k,[-371,-7984]),p=predios[id],Y=7.8
 yield* cuerpo(k,p,y,Y,{c:'#a85f45',filas:2,uso:8,techo:'#a7b1b4',remate:'#8c4c38',fino:e=>{
  if(e.largo<5)return
  // El lote baja diez metros hacia el occidente: allá se ven los pisos de servicio.
  const bajos=max(0,floor((y-max(k.altura(...e.a),k.altura(...e.q))-.6)/3.7));ventanas(k,e,y-bajos*3.7,{filas:2+bajos,dy:3.7,h0:1.1,paso:3.6,w:2.6,h:1.45})
 }})
 // Cubiertas de lámina verde del noroccidente y terraza de ladrillo del costado norte.
 if(k.n){k.piso([[-424,-7955.4],[-417,-7959],[-402,-7968],[-395.8,-7956.8],[-404.6,-7952.2],[-407.6,-7944.6],[-418,-7939.6]],'#b9c6ad',()=>y+Y-.4);k.piso([[-400.5,-7970.4],[-388.6,-7977.4],[-373,-7981.6],[-366.4,-7969],[-393.8,-7955.8]],'#a4583f',()=>y+Y-.35)}
 yield
 const H=31,t=torreHospital
 yield* cuerpo(k,t,y+Y-.7,H-Y,{c:'#a85f45',filas:7,uso:8,techo:'#a9b3b6',fino:e=>{
  ventanas(k,e,y+Y-.7,{filas:6,dy:3.55,h0:1.15,paso:e.largo/(e.largo>30?14:7),w:2.1,h:1.35,color:'#5b6d73'})
  // Los paños van de a dos: entre pareja y pareja, un machón de ladrillo.
  for(let i=0,m=e.largo>30?7:4;i<=m;i++){const u=min(e.largo-.35,max(.35,e.largo*i/m));k.paño(e,u-.3,u+.3,y+Y,H-Y-3,'#9a543c',LAD,.2)}
 }})
 // Último piso retirado bajo la visera de ladrillo.
 const c=centro(t),q=t.map(v=>entre(v,c,-.022)),h=y+H-.75
 for(const e of lados(horario(t)))k.paño(e,.3,e.largo-.3,h-1.05,1,'#39464b',k.n?'glass':'solid',.06)
 caja(k,q,h,1.15,'#a05a41','#a9b3b6',k.n===2?LAD:'solid');caja(k,[[-378.4,-7940.2],[-369.8,-7944.7],[-359.8,-7925.3],[-368.4,-7920.9]],h+1.1,3,'#96a1a4','#8d979a');yield
 // Toldos blancos de la entrada, del lado de la Carrera Séptima.
 if(k.n)for(let i=0;i<5;i++){
  const a=entre([-366,-7979.6],[-341.4,-7932.4],i/5+.015),b=entre([-366,-7979.6],[-341.4,-7932.4],(i+1)/5-.015),w=[2.9,-1.5],A=[a[0]+w[0],a[1]+w[1]],B=[b[0]+w[0],b[1]+w[1]]
  losa(k,[[...a,y+3.6],[...b,y+3.6],[...B,y+2.9],[...A,y+2.9]],'#f0f0ec')
 }
 yield
}

// ---------- Centro Comercial San Pedro ----------
const ejeSP=[-4272,-8965.4]
function* sanPedro(k,id){
 const p=predios[id],y=nivelDe(k,ejeSP),quiosco=id===2999780004||id===2212046360,H=quiosco?4.4:7.6,remate=id===2211550738||id===2212046359
 yield* cuerpo(k,p,y,remate?8.3:H,{c:'#93594a',filas:quiosco?1:2,uso:3,techo:'#8f9794',remate:'#6e4236',fino:e=>{
  if(quiosco){k.paño(e,.4,e.largo-.4,y+.3,2.7,vidrio,'glass',.05);return}
  // Hacia la rotonda, vidrio oscuro en los dos pisos; en las alas, vitrinas abajo y ventanas cuadradas arriba.
  const m=desde(e,e.largo/2);if(hypot(m[0]-ejeSP[0],m[1]-ejeSP[1])<15){k.paño(e,.1,e.largo-.1,y+.2,3,'#39474c','glass',.05);k.paño(e,.1,e.largo-.1,y+4,2.7,'#44545a','glass',.05);k.paño(e,0,e.largo,y+3.3,.6,'#8d9290','solid',.3);return}
  if(e.largo<4)return
  ventanas(k,e,y,{h0:.25,paso:4.6,w:3.9,h:2.6,color:'#4d5d62',marco:null});ventanas(k,e,y,{h0:4.75,paso:4.6,w:1.6,h:1.6,color:'#33424a',marco:'#8c5340'});k.paño(e,.2,e.largo-.2,y+3,.55,'#7c4a3d','solid',.12)
 }})
 if(quiosco&&k.n){const c=centro(p);for(const e of lados(horario(p)))losa(k,[[...e.a,y+H],[...e.q,y+H],[...c,y+H+1.7]],'#dfe3e1',false);yield}
}
/** Carpa blanca de la rotonda: dos velas sobre el patio redondo, con cuatro puntas y la rendija abierta en medio. */
function* carpa(k){
 const y=nivelDe(k,ejeSP),[x,z]=ejeSP,t=atan2(-1,.1),u=[cos(t),sin(t)],v=[-u[1],u[0]],P=(a,b,h)=>[x+u[0]*a+v[0]*b,z+u[1]*a+v[1]*b,y+h],N=k.n===2?8:4
 // a corre a lo largo de la rendija; b se aleja de ella.
 const alto=(a,b)=>9.4+4.6*(1-(b/13.4)**2)*(1-.55*(1-Math.abs(a)/15)),medio=a=>max(2.2,Math.sqrt(max(0,15.2*15.2-a*a))*.88)
 for(const s of [-1,1])for(let i=0;i<N;i++){
  const a=-15+30*i/N,b=-15+30*(i+1)/N,F=(q,r)=>P(q,s*(1.7+(medio(q)-1.7)*r),alto(q,1.7+(medio(q)-1.7)*r))
  for(let j=0;j<(k.n===2?4:2);j++){const m=k.n===2?4:2;losa(k,[F(a,j/m),F(b,j/m),F(b,(j+1)/m),F(a,(j+1)/m)],(i+j)%2?'#f3f3ef':'#ebece8',true,'solid',true)}
  if(i%3===2)yield
 }
 if(k.n)for(const s of [-1,1])for(const a of [-13.6,13.6]){const [X,Z,h]=P(a,s*2,alto(a,2));k.rod([X,Z],[X,Z],y-.5,h,.13,'#d8dbda');const [A,B]=P(a*1.02,s*8.4,0);k.rod([X,Z],[A,B],h,y+7.6,.045,'#c5c9c9')}
 yield
}

// ---------- Centro Comercial Plaza Norte ----------
function* plazaNorte(k,id){
 const p=predios[id],y=nivelDe(k,[-3350,-8892]),patio=[-3372,-8915],H=5.8
 yield* cuerpo(k,p,y,H,{c:'#8f5745',filas:1,uso:3,techo:'#8b918d',remate:'#8a4b3a',fino:e=>{
  const m=desde(e,e.largo/2,1);if(e.largo<3.5)return
  const dentro=mira(e,patio[0]-m[0],patio[1]-m[1])>0&&hypot(patio[0]-m[0],patio[1]-m[1])<52&&m[1]<-8883
  // Al parqueadero dan las vitrinas bajo la franja fucsia; a la calle, ladrillo con ventanas altas.
  if(dentro){k.paño(e,.3,e.largo-.3,y+.2,2.7,'#56666b','glass',.05);k.paño(e,.1,e.largo-.1,y+3.05,.85,'#b3264f','solid',.14)}
  else ventanas(k,e,y,{h0:3.4,paso:6,w:2.6,h:1.1,marco:'#8a4b3a'})
 }})
 // Eje de la galería: lucernario corrido a lo largo del quiebre.
 const f=(l,w,h,c)=>{for(let i=1;i<l.length;i++){const e=borde(l[i-1],l[i]);caja(k,[desde(e,0,-w),desde(e,e.largo,-w),desde(e,e.largo,w),desde(e,0,w)],y+H-.6,h,c,'#5c6a70')}}
 f([[-3392,-8872.6],[-3357,-8881.6],[-3333.6,-8921]],2.6,1.9,'#9aa19f')
 yield
 // Marquesinas blancas de las tres entradas.
 if(k.n)for(const [a,b] of [[[-3359.8,-8898.6],[-3363.6,-8892]],[[-3342,-8926],[-3346.4,-8918.4]],[[-3379,-8890.2],[-3385.6,-8888.4]]]){
  const e=borde(a,b),s=mira(e,patio[0]-a[0],patio[1]-a[1])>0?1:-1,A=[...desde(e,0,0),y+3.3],B=[...desde(e,e.largo,0),y+3.3],C=[...desde(e,e.largo/2,0),y+5.2],D=[...desde(e,e.largo/2,3.4*s),y+4.4],E1=[...desde(e,0,3.4*s),y+2.9],F1=[...desde(e,e.largo,3.4*s),y+2.9]
  losa(k,[A,C,D,E1],'#f0efe9');losa(k,[B,C,D,F1],'#e6e5df');for(const q of [E1,F1])k.rod(q,q,y-.4,q[2],.07,'#c9cccb')
 }
 yield
}

// ---------- Parroquias ----------
/** Parroquia San Juan María Vianney: nave blanca de cubierta roja, puertas rojas bajo el alero y torre con cruz. */
function* vianney(k,id){
 const y=nivelDe(k,[-3160,-9278])
 if(id===2999780005){
  const p=predios[id],c=centro(p),H=12.6;yield* cuerpo(k,p,y,H,{c:blanco,m:'solid',filas:1,ciego:true,ante:0,fino:e=>{k.paño(e,e.largo/2-.6,e.largo/2+.6,y+9.6,1.8,'#4b5a5f','solid',.04);k.paño(e,0,e.largo,y-.3,1.3,'#9b9483','concretoFoto',.05)}})
  for(const e of lados(horario(p.map(q=>entre(q,c,-.12)))))losa(k,[[...e.a,y+H-.1],[...e.q,y+H-.1],[...c,y+H+1.5]],teja,false)
  cruz(k,c,y+H+1.4,2.5);yield;return
 }
 const p=predios[id],[so,no,ne,se]=p,H=4.6
 yield* cuerpo(k,p,y,H,{c:blanco,m:'solid',filas:1,ante:0,techo:teja,fino:e=>{
  k.paño(e,0,e.largo,y-.3,1.2,'#9b9483','concretoFoto',.05)
  if(mira(e,1,0)<.6){if(e.largo>20)ventanas(k,e,y,{h0:2.1,paso:4.6,w:1.5,h:1.5,marco:null});return}
  // Atrio: tres portones rojos.
  for(const [a,b] of [[4,6.2],[7,10.6],[12.4,13.6]])k.paño(e,a,b,y,2.7,'#8f1f24','solid',.07)
 }})
 // La cumbrera va del fondo al atrio.
 dosAguas(k,[so,se,ne,no],y+H,2.6,teja,blanco,.6);yield
 const e=borde(se,ne),s=mira(e,1,0)>0?1:-1,Q=(u,v,h)=>[...desde(e,u,v*s),y+h]
 losa(k,[Q(2.6,0,3.9),Q(12.2,0,3.9),Q(12.2,4.6,3.1),Q(2.6,4.6,3.1)],teja);if(k.n)for(const u of [2.9,7.4,11.9]){const q=Q(u,4.3,0);k.rod(q,q,y-.4,y+3.1,.08,'#55595a')}
 const c=entre(entre(se,ne,.5),entre(so,no,.5),.03);cruz(k,c,y+H+2.5,2.6);yield
}
// Reja negra de Santa María del Prado sobre la Calle 171, con la entrada frente a la puerta.
const rejaPrado=[[[-4217.4,-7471.6],[-4213.9,-7472.1]],[[-4210.2,-7472.6],[-4189,-7475.5]]]
/** Parroquia Santa María del Prado: muro blanco alto con la cruz negra, nave baja de ventanas corridas y claristorio. */
function* prado(k,id){
 const p=predios[id],[se,so,no,ne]=p,y=nivelDe(k,[-4205,-7474]),H=5.6,Q=(u,v)=>entre(entre(se,so,u),entre(ne,no,u),v)
 yield* cuerpo(k,p,y,H,{c:blanco,m:'solid',filas:2,techo:'#dfe2e0',ante:.3,fino:e=>{
  if(mira(e,0,1)>.8&&e.largo>20){ // al sur, sobre la calle: seis paños entre pilastras
   for(let i=0;i<6;i++){const u=.8+i*3.35;k.paño(e,u+.3,u+3,y+.2,2.3,'#4e5a5e','glass',.05);k.paño(e,u+.3,u+3,y+3.5,1,'#56666b','glass',.05);k.paño(e,u+3.05,u+3.35,y,5.2,'#d9d8d1','solid',.16)}
   return}
  if(e.largo>20)ventanas(k,e,y,{h0:3.4,paso:4,w:2.8,h:1})
 }})
 // Claristorio y cubierta de una sola agua que sube hacia el muro de la cruz.
 const a=[Q(.03,.22),Q(.74,.22),Q(.74,.8),Q(.03,.8)],h=u=>y+H+1.5+u*1.8
 for(const e of [borde(a[0],a[1]),borde(a[2],a[3])]){const s=mira(e,...[0,1].map(i=>desde(e,e.largo/2)[i]-centro(a)[i]))>0?e:borde(e.q,e.a),de=q=>hypot(q[0]-a[0][0],q[1]-a[0][1])<11||hypot(q[0]-a[3][0],q[1]-a[3][1])<3?0:1,g=[de(s.q),de(s.a)];k.b.face(k.n?'glass':'solid',[k.punto(s.q,y+H-.4),k.punto(s.a,y+H-.4),k.punto(s.a,h(g[1])),k.punto(s.q,h(g[0]))],'#7d9296');if(k.n===2)for(let u=1.6;u<s.largo;u+=2.2)k.paño(s,u,u+.12,y+H-.3,1.7,'#e6e6e1','solid',.05)}
 const c=a.map(q=>entre(q,centro(a),-.05));losa(k,[[...c[0],h(0)+.06],[...c[1],h(1)+.06],[...c[2],h(1)+.06],[...c[3],h(0)+.06]],'#e3e5e2');yield
 // Muro de la cruz, en cuña.
 const m=[Q(.74,0),Q(1,0),Q(1,1),Q(.74,1)],A=y+12.4,B=y+10.2,r=horario(m)
 for(const e of lados(r)){const alt=q=>hypot(q[0]-so[0],q[1]-so[1])<9||hypot(q[0]-m[0][0],q[1]-m[0][1])<1?A:B,z0=pieDe(k,p);k.b.face('solid',[k.punto(e.q,z0),k.punto(e.a,z0),k.punto(e.a,alt(e.a)),k.punto(e.q,alt(e.q))],blanco)}
 losa(k,m.map(q=>[...q,hypot(q[0]-so[0],q[1]-so[1])<9||q===m[0]?A:B]),'#d8dad6',false)
 if(k.n)for(const [a,b] of rejaPrado){
  const e=borde(a,b),g=q=>k.altura(...q)+.15,N=k.n===2?round(e.largo/.32):round(e.largo/2.4)
  for(const h of [.35,1.75])k.rod(a,b,g(a)+h,g(b)+h,.03,'#1f2224');for(let i=0;i<=N;i++){const q=entre(a,b,i/N);k.rod(q,q,g(q)-.1,g(q)+(i%8?1.95:2.15),i%8?.022:.05,'#1f2224')}
 }
 yield
 const f=cara(k,m[0],m[1],centro(m),y);if(k.n){f.paño(f.W/2-.16,f.W/2+.16,5.6,11.2,'#26292b',.22);f.paño(f.W/2-1,f.W/2+1,9.2,9.5,'#26292b',.22);f.vidrio(f.W/2-2.2,f.W/2+2.2,.1,2.9,.06)}
 yield
}
/** Parroquia Santa María Magdalena: tambor de grandes gajos curvos de ladrillo y ranuras de concreto con ventanas. */
const ejeMag=[-2125.2,-6488.7]
function* magdalena(k){
 const y=nivelDe(k,ejeMag),pie=pieDe(k,polo(ejeMag,19,12))-y,M=11,fino=k.n===2?4:k.n?2:1,arcoDe=(r,a,b,n,h0,h1,c,m)=>{for(let i=0;i<n;i++){const t=a+(b-a)*i/n,s=a+(b-a)*(i+1)/n,P=w=>[ejeMag[0]+r*cos(w),ejeMag[1]+r*sin(w)];const e=borde(P(t),P(s));k.paño(e,0,e.largo,y+h0,h1-h0,c,m)}}
 const g=2*PI/M
 for(let i=0;i<M;i++){
  const a=i*g,h=8.6+1.3*(.5+.5*cos(a+2.2)),b=a+g*.76
  arcoDe(19.2,a,b,fino,pie,h,'#96604c',k.n===2?LAD:'solid')
  // Canto de cada gajo y la ranura hundida entre uno y otro.
  const P=(w,r)=>[ejeMag[0]+r*cos(w),ejeMag[1]+r*sin(w)]
  if(k.n)for(const [w,s] of [[a,-1],[b,1]]){const q=s>0?[P(w,19.2),P(w,18.1)]:[P(w,18.1),P(w,19.2)],e=borde(...q);k.paño(e,0,e.largo,y+pie,h-pie,'#85523f')}
  arcoDe(18.2,b-.02,a+g+.02,1,pie,8,'#aaa79c',k.n===2?'concretoFoto':'solid')
  if(k.n===2){const e=borde(P(b+.03,18.2),P(a+g-.03,18.2));for(const v of [.7,4.2])k.paño(e,.35,e.largo-.35,y+v,2.6,'#3f4d55','glass',.05)}
  if(k.n===2)for(let j=0;j<fino;j++){const t=a+(b-a)*j/fino,s=a+(b-a)*(j+1)/fino;losa(k,[[...P(t,19.2),y+h],[...P(s,19.2),y+h],[...P(s,18.7),y+h],[...P(t,18.7),y+h]],'#a9745f',false);k.b.face('solid',[k.punto(P(t,18.7),y+7.4),k.punto(P(s,18.7),y+7.4),k.punto(P(s,18.7),y+h),k.punto(P(t,18.7),y+h)],'#85523f')}
  if(i%3===2)yield
 }
 // Cubierta blanca sobre dos tercios del tambor y la terraza del altar con su corona de vidrio.
 k.piso(polo(ejeMag,18.8,k.n===2?33:16),'#b1b2ab',()=>y+7.6)
 const n=k.n===2?7:4,W=t=>[ejeMag[0]+17.6*cos(t),ejeMag[1]+17.6*sin(t)],t0=2.5,t1=5.9
 for(let i=0;i<n*2;i++){const a=t0+(t1-t0)*i/(n*2),b=t0+(t1-t0)*(i+1)/(n*2),m=[ejeMag[0]+cos((t0+t1)/2)*2,ejeMag[1]+sin((t0+t1)/2)*2];losa(k,[[...W(a),y+8.2],[...W(b),y+8.2],[...m,y+10.4]],i%2?'#eceeec':'#dfe2e0')}
 for(let i=0;i<n;i++){const P=(r,t,h)=>[ejeMag[0]+r*cos(t),ejeMag[1]+r*sin(t),h],a=.0+1.9*i/n,b=.0+1.9*(i+1)/n;losa(k,[P(12.4,a,y+7.6),P(12.4,b,y+7.6),P(9.4,b,y+9.6),P(9.4,a,y+9.6)],i%2?'#5f747b':'#6b8189',true,k.n?'glass':'solid')}
 // Puerta hacia la plazoleta de la Carrera 19.
 const e=borde([-2141.9,-6479.3],[-2135.4,-6473.4]),f=mira(e,-1,1)>0?e:borde(e.q,e.a);if(k.n){caja(k,[desde(f,.6,-.4),desde(f,8.2,-.4),desde(f,8.2,3),desde(f,.6,3)],y+3.2,.35,'#c9c5b8');for(const u of [1,7.8]){const q=desde(f,u,2.7);k.rod(q,q,y-.4,y+3.3,.13,'#a9a598')}k.paño(f,1.6,7.2,y,2.9,'#6b3a28','solid',.75)}
 yield
}

// ---------- Estación de Bomberos del Bicentenario ----------
function* bomberos(k,id){
 const p=predios[id],y=nivelDe(k,[-4054,-6952])
 if(id===2999780006){ // hangar de las máquinas: portones blancos bajo una cubierta de una sola agua
  const [ne,se,so,no]=p,H=6.2
  yield* cuerpo(k,p,y,H,{c:'#dcdcd6',m:'solid',filas:1,uso:6,techo:'#bfc3c1',ante:0,ciego:true,fino:e=>{
   if(mira(e,1,0)<.7)return
   const m=4,w=(e.largo-1)/m;for(let i=0;i<m;i++){const u=.5+i*w;k.paño(e,u+.2,u+w-.2,y,4.4,'#f0f0ec','solid',.06);for(let v=.7;v<4.3;v+=.62)k.paño(e,u+.2,u+w-.2,y+v,.05,'#b5b8b6','solid',.09);for(let j=0;j<4;j++)k.paño(e,u+.5+j*(w-1)/4,u+.85+j*(w-1)/4,y+1.75,.3,'#46525a','glass',.1)}
   k.paño(e,.2,e.largo-.2,y+4.6,1.4,'#5b6468','glass',.05)
  }})
  // La cubierta sube hacia la calle y vuela sobre la salida.
  const A=(a,b,t)=>entre(a,b,t),q=[A(ne,no,-.17),A(se,so,-.17),A(se,so,1.02),A(ne,no,1.02)],h=[9.4,9.4,6.5,6.5]
  losa(k,q.map((v,i)=>[...v,y+h[i]]),'#c9cccb');for(let i=0;i<4;i++){const e=borde(q[i],q[(i+1)%4]),f=mira(e,...[0,1].map(j=>desde(e,e.largo/2)[j]-centro(q)[j]))>0?e:borde(e.q,e.a),de=v=>h[q.findIndex(w=>w===v)];k.b.face('solid',[k.punto(f.q,y+de(f.q)-.45),k.punto(f.a,y+de(f.a)-.45),k.punto(f.a,y+de(f.a)+.04),k.punto(f.q,y+de(f.q)+.04)],'#8b9294')}
  if(k.n)for(let i=0;i<=4;i++){const s=A(ne,se,.02+i*.24),t=A(no,so,.02+i*.24),a=A(s,t,-.15);k.rod(a,A(s,t,.98),y+8.9,y+6.05,.09,'#7f8688');const b=A(s,t,.015);k.rod(b,b,y+H-.1,y+8.9,.11,'#7f8688')}
  yield;return
 }
 const N=id===2999780007
 yield* cuerpo(k,p,y,N?7:6.2,{c:'#e9e7e0',m:'solid',filas:2,techo:'#cfd2cf',remate:'#b9bab4',fino:e=>{
  if(N&&mira(e,1,0)>.7){k.paño(e,.6,2.3,y,6.4,'#b8282c','solid',.2);k.paño(e,2.8,e.largo-.5,y+.2,2.4,vidrio,'glass',.05);k.paño(e,2.8,e.largo-.5,y+3.7,1.7,vidrio,'glass',.05);return}
  if(e.largo>9)ventanas(k,e,y,{filas:2,dy:3.2,h0:1.1,paso:3.6,w:2.4,h:1.2})
 }})
}

// ---------- Urban 165 ----------
// Dos alas de fajas de ladrillo pardo y vidrio azul, con el punto fijo hundido entre ellas y la vitrina de carros abajo.
function* urban(k,id){
 const [se,,,ne]=predios[id],y=nivelDe(k,[-3034,-7064]),e=borde(se,ne),s=mira(e,1,0)>0?1:-1,q=(a,b,u,v)=>[desde(e,a,-u*s),desde(e,b,-u*s),desde(e,b,-v*s),desde(e,a,-v*s)],P=3.45,pardo='#6f5546',claro='#a59c8d'
 for(const [a,b,u,v,N] of [[.2,26,.2,45,12],[37,e.largo-.2,.2,45,11],[26,37,9,45,11]]){
  const r=horario(q(a,b,u,v)),H=4.6+(N-1)*P,punto=u>1,pie=pieDe(k,r)-y
  for(const f of lados(r)){
   const oculta=punto&&Math.abs(f.ux*e.ux+f.uz*e.uz)<.5;if(oculta)continue
   k.paño(f,0,f.largo,y+pie,H+1.2-pie,punto?claro:pardo,k.n===2&&!punto?LAD:'solid')
   const oeste=mira(f,1,0)<-.5,m=punto?1.2:1.5
   if(k.n)for(let i=1;i<N;i++){const h=y+4.6+(i-1)*P+1.45;k.paño(f,m,f.largo-m,h,1.75,oeste?'#4e5b60':'#5f86a6','glass',.05);if(k.n===2&&!punto)k.paño(f,m-.5,f.largo-m+.5,h-.14,.14,'#8a7362','solid',.22)}
   else k.paño(f,m,f.largo-m,y+4.6,H-5.6,'#66737c','solid',.05)
   if(!punto){k.paño(f,.2,f.largo-.2,y+.5,2.9,'#3a474d',k.n?'glass':'solid',.05);if(k.n){k.paño(f,0,f.largo,y+3.4,1,'#1c1e20','solid',.18);k.paño(f,0,f.largo,y+3.32,.1,'#c8242b','solid',.24)}}
  }
  k.piso(r,'#5b5d5c',()=>y+H+(k.n===2?.3:1.2))
  if(k.n===2)for(const f of lados(r)){const A=desde(f,0),B=desde(f,f.largo);k.b.face('solid',[k.punto(A,y+H+.3),k.punto(B,y+H+.3),k.punto(B,y+H+1.2),k.punto(A,y+H+1.2)],'#8f8779')}
  if(!punto&&k.n)caja(k,q((a+b)/2-6,(a+b)/2+6,26,38),y+H+.2,3.2,'#c9c9c3','#a9aba8');yield
 }
 if(k.n===2){const f=cara(k,desde(e,.2,-.2*s),desde(e,26,-.2*s),desde(e,13,-20*s),y);f.logo(20,3.5,.62,()=>palabra('ISUZU','#f1f1ef',{w:.75,h:1.15,g:.26}),.22)}
 yield
}

// ---------- Conjunto San Pedro ----------
// Hileras de tres pisos, crema y ladrillo, con teja gris de dos aguas. Las ventanas son siempre las del sombreador.
function* hilera(k,id){
 const p=predios[id],y=nivelDe(k,centro(p)),largo=hypot(p[1][0]-p[2][0],p[1][1]-p[2][1])>hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]),q=largo?[p[1],p[2],p[3],p[0]]:p
 yield* cuerpo(k,p,y,8.6,{c:'#cfa988',filas:3,uso:0,ante:0,liso:true,techo:'#8f978f'})
 dosAguas(k,q,y+8.6,1.1,'#8f978f','#d8cdb4',.35);yield
}

// ---------- Colegios ----------
function* toberin(k,id){
 const p=predios[id],y=nivelDe(k,[-2160,-7350])
 if(id===2999780009){ // iglesia de cubierta roja plegada en ocho aguas
  const c=centro(p),q=horario(p);yield* cuerpo(k,p,y,3.8,{c:'#9a6652',filas:1,ante:0,techo:'#8e3a2c',fino:e=>{k.paño(e,1,e.largo-1,y+1,2.2,'#5c6c70','glass',.05)}})
  for(const e of lados(q)){const m=entre(e.a,e.q,.5),A=entre(e.a,c,-.16),B=entre(e.q,c,-.16);losa(k,[[...A,y+3],[...m,y+4.8],[...c,y+11.4]],'#c23a2b');losa(k,[[...B,y+3],[...m,y+4.8],[...c,y+11.4]],'#a93226')}
  yield;return
 }
 if(id===2215503362){yield* cuerpo(k,p,y,3.6,{c:'#9a6652',filas:1,techo:'#3556a8',ante:0,remate:'#2c4a97'});return}
 yield* cuerpo(k,p,y,10.2,{c:'#a0664e',filas:3,techo:'#9b9d98',ante:0,remate:azul,fino:e=>{
  if(e.largo<7)return
  for(let j=0;j<3;j++){const v=y+j*3.35;k.paño(e,.5,e.largo-.5,v+1.25,1.55,'#5b6b70','glass',.05);k.paño(e,.4,e.largo-.4,v+2.85,.28,'#2c4a97','solid',.45);for(let u=.5;u<e.largo;u+=3.4)k.paño(e,u-.14,u+.14,v,3.1,'#9d6146','solid',.14)}
 }})
}
function* saludCoop(k,id){
 const p=predios[id],y=nivelDe(k,[-2868,-8520]),H=7.4,c=centro(p),oriente=id===2999780011
 yield* cuerpo(k,p,y,H,{c:'#a4634b',filas:2,techo:'#e9ebe8',ante:0,fino:e=>{
  if(e.largo<4||oriente&&mira(e,0,-1)>.8&&e.largo>15)return
  // Machones de ladrillo cada dos ventanas, antepecho crema entre pisos y repisa de concreto sobre cada hilera.
  const m=e.largo>12?1.6:.6,N=max(1,round((e.largo-2*m)/6.4)),g=(e.largo-2*m)/N
  k.paño(e,m,e.largo-m,y+3,1.05,crema,'solid',.04);k.paño(e,0,e.largo,y-.3,.75,'#8b8a82','solid',.05)
  for(const h of [1.1,4.25])for(let i=0;i<N;i++){const a=m+i*g+.35,b=m+(i+1)*g-.35;k.paño(e,a,b,y+h,1.7,vidrio,'glass',.05);for(let u=a;u<b+.1;u+=(b-a)/4)k.paño(e,max(a,u-.04),min(b,u+.04),y+h,1.7,'#d9dbd6','solid',.09);k.paño(e,a-.15,b+.15,y+h+1.7,.16,'#c9c6ba','solid',.5);k.paño(e,a-.05,b+.05,y+h-.12,.12,'#c9c6ba','solid',.12)}
  for(let i=1;i<N;i++)k.paño(e,m+i*g-.3,m+i*g+.3,y,H,'#93563f',LAD,.16)
 }})
 // Cubierta plana que vuela sobre los muros.
 const q=horario(p).map(v=>entre(v,c,-.045));for(const e of lados(q))k.paño(e,0,e.largo,y+H+.25,.4,'#d5d6d1');k.piso(q,'#eceeeb',()=>y+H+.65);k.piso(q,'#b9b9b2',()=>y+H+.25,'solid',true);yield
 if(!oriente){ // puente entre los dos bloques, en el segundo piso
  const b=horario([[-2888.4,-8540.6],[-2887.4,-8536],[-2859.6,-8540.4],[-2861.8,-8545]]);for(const e of lados(b)){k.paño(e,0,e.largo,y+3.3,3.9,'#a4634b',k.n===2?LAD:'solid');if(k.n)k.paño(e,.6,max(.7,e.largo-.6),y+4.4,1.6,vidrio,k.n===2?'glass':'solid',.05)}
  k.piso(b,'#dfe1de',()=>y+7.2);k.piso(b,'#a8a79f',()=>y+3.3,'solid',true);if(k.n)for(const t of [.33,.66]){const v=entre(entre(b[0],b[1],.5),entre(b[2],b[3],.5),t);k.rod(v,v,y-.4,y+3.4,.24,'#b5b2a6')}
 }else{
  // Frente a la Calle 181: cuerpo crema que sale del ladrillo, con dos ventanas corridas y su propia losa más alta.
  const f=cara(k,p[2],p[3],c,y),a=3.8,b=f.W-3.8;f.caja((a+b)/2,.45,b-a,.9,-.6,H+.7,crema,'#e9ebe8')
  for(const h of [1,4.3]){f.vidrio(a+.5,b-.5,h,h+1.9,.95,vidrio);if(k.n===2){for(let u=a+.5;u<b-.3;u+=1.45)f.paño(u-.035,u+.035,h,h+1.9,'#e4e4dd',1);f.paño(a+.3,b-.3,h+1.9,h+2.05,'#b9b4a2',1.4)}}
  f.caja((a+b)/2,.9,b-a+2.4,3.4,H+.7,H+1.1,'#d5d6d1','#eceeeb')
  for(const u of [1.9,f.W-1.9]){f.vidrio(u-.6,u+.6,4.6,6,.06,vidrio);f.paño(u-.7,u+.7,-.2,2.4,'#3f6a4a',.07)}
  if(k.n)for(let i=0;i<4;i++){const v=entre([-2835,-8505],[-2849,-8556],(i+.4)/4);caja(k,[[v[0]-1.4,v[1]-3],[v[0]+1.4,v[1]-3.6],[v[0]+2.6,v[1]+2.6],[v[0]-.2,v[1]+3.2]],y+H+.6,.7,'#b9bdb9','#8d9a9b')}
 }
 yield
}
/** Colegio de Mirandela: primer piso de ladrillo y dos pisos blancos de persianas verticales, con sus dos patios. */
function* mirandela(k,id){
 const p=predios[id],y=nivelDe(k,[-3880,-9002]),H=10.4
 yield* cuerpo(k,p,y,H,{c:'#e4e4de',m:'solid',filas:3,techo:'#eef0ed',ante:.7,fino:e=>{
  k.paño(e,0,e.largo,y-.5,3.9,'#9a5f49',LAD,.02);k.paño(e,0,e.largo,y+3.35,.3,'#b9bab4','solid',.22);if(e.largo<5)return
  ventanas(k,e,y,{h0:.9,paso:3.6,w:2.7,h:1.8,marco:null});for(const h of [4.4,7.6])k.paño(e,.5,e.largo-.5,y+h,2,'#5b6b70','glass',.05)
  for(let u=.5;u<e.largo-.3;u+=1.2)k.paño(e,u,u+.22,y+3.9,6.1,(u/1.2|0)%5===2?'#8fa5ac':'#d3d6d2','solid',.34)
 }})
 if(k.n)for(const q of [[[-3893,-9005.4],[-3873.4,-9012],[-3875.6,-9018.6],[-3895.2,-9012]],[[-3868.4,-9013.6],[-3862.6,-9015.6],[-3864.8,-9022.2],[-3870.6,-9020.2]]]){k.piso(q,'#7d6a58',()=>y+H-.66);for(const e of lados(horario(q)))k.paño(e,0,e.largo,y+H-.7,.75,'#d5d7d3')}
 yield
}
/** Centro comercial de Mirandela: dos pisos crema sobre columnas blancas, con la franja naranja corrida. */
function* mirandelaPlaza(k,id){
 const p=predios[id],y=nivelDe(k,centro(p)),H=7.2
 yield* cuerpo(k,p,y,H,{c:'#d9c6a4',m:'solid',filas:2,uso:3,techo:'#8f948f',fino:e=>{
  if(e.largo<4)return
  k.paño(e,.2,e.largo-.2,y+.1,2.8,'#4b585c','glass',.05);k.paño(e,0,e.largo,y+3,.8,'#c8693a','solid',.55);k.paño(e,0,e.largo,y+H-.5,.52,'#b98a5c','solid',.2);ventanas(k,e,y,{h0:4.3,paso:3.8,w:2.6,h:1.6,marco:'#c8693a'})
  for(let u=.3;u<e.largo;u+=4.4)k.paño(e,u-.2,u+.2,y-.2,3.2,'#e6e6e1','solid',.5)
 }})
}
/** Colegio Sans Façon: lo que se ve desde el aire; las fachadas, sobrias, porque de la calle las tapan los árboles y la tapia. */
function* sansFacon(k,id){
 const p=predios[id],c=centro(p),y=nivelDe(k,c)
 if(id===2999780047){const q=horario(p);yield* cuerpo(k,p,y,3.6,{c:'#9a5f49',filas:1,ante:0,techo:'#8e3a2c',fino:e=>k.paño(e,.6,e.largo-.6,y+.9,2,'#5c6c70','glass',.05)});for(const e of lados(q)){const A=entre(e.a,c,-.1),B=entre(e.q,c,-.1);losa(k,[[...A,y+3.4],[...B,y+3.4],[...c,y+6.6]],'#a9523c')}yield;return}
 if(id===2999780046){ // cancha cubierta: lámina blanca de dos aguas sobre parales
  const q=horario(p),e=lados(q).sort((a,b)=>b.largo-a.largo)[0],o=q.findIndex(v=>v===e.a),[A,B,C,D]=[0,1,2,3].map(i=>q[(o+i)%4]);dosAguas(k,[A,B,C,D],y+6,2.2,'#e4e7e6','#c9cecd',.4)
  if(k.n)for(const [s,t] of [[A,B],[D,C]])for(let i=0;i<=4;i++){const v=entre(entre(s,t,.02+i*.24),c,.02);k.rod(v,v,y-.4,y+6,.14,'#8d9698')}
  yield;return
 }
 if(id===2999780044){ // coliseo: franjas de lámina blanca y gris azulado, en bóveda baja, sobre muro de ladrillo
  yield* cuerpo(k,p,y,7.2,{c:'#9a5f49',filas:2,ante:0,techo:'#aab4ba',fino:e=>{if(e.largo>6)k.paño(e,.8,e.largo-.8,y+5,1.4,vidrio,'glass',.05)}})
  const A=[-2497.4,-7528],B=[-2466,-7528.6],C=[-2473.4,-7574],D=[-2507,-7565.4],N=k.n?6:3,M=k.n===2?6:3,h=t=>y+7.25+2*sin(PI*t)
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const P=(u,t)=>[...entre(entre(A,B,t),entre(D,C,t),u),h(t)];losa(k,[P(i/N,j/M),P((i+1)/N,j/M),P((i+1)/N,(j+1)/M),P(i/N,(j+1)/M)],j<M/2?'#8fa0ac':'#dfe4e6',false)}
  yield;return
 }
 yield* cuerpo(k,p,y,7,{c:'#9a5f49',filas:2,techo:'#a7aaa4',remate:'#b9b6aa',fino:e=>{if(e.largo<4)return;ventanas(k,e,y,{filas:2,dy:3.3,h0:1,paso:3.2,w:2.5,h:1.5});k.paño(e,0,e.largo,y+3.1,.25,'#c9c5b8','solid',.12)}})
}
/** Estación de Policía de Usaquén: tres pisos blancos con cajas salientes por ventanas, tras un muro bajo con reja negra. */
function* servita(k,id){
 const p=predios[id],y=nivelDe(k,[-700,-7668]),H=9.8
 yield* cuerpo(k,p,y,H,{c:'#e6e6e1',m:'solid',filas:3,acabado:2,techo:'#cfd3d3',ante:.7,fino:e=>{
  if(e.largo<4)return
  const N=max(1,floor(e.largo/3.4)),g=e.largo/N;for(let j=0;j<3;j++)for(let i=0;i<N;i++){const u=(i+.5)*g,v=y+j*3.15+1;k.paño(e,u-.95,u+.95,v-.18,1.75,'#f3f3ef','solid',.28);k.paño(e,u-.75,u+.75,v,1.4,'#4a5c66','glass',.3)}
  k.paño(e,0,e.largo,y-.3,.8,'#7f8688','solid',.05)
 }})
 if(k.n){const f=cara(k,p[5],p[6],centro(p),y);f.paño(f.W/2-2,f.W/2+2,-.2,2.7,'#39474c',.32,k.n===2?'glass':'solid');f.caja(f.W/2,1.4,5.4,2.8,2.9,3.2,'#d9dbd8');f.paño(f.W/2-2.6,f.W/2+2.6,3.3,4,'#2f5b45',.34)}
 yield
}
// Rejas: verde del SaludCoop sobre la Calle 181, y muro blanco con barrotes negros de la estación sobre la Calle 165.
const rejas=[
 ...[[[-2918.4,-8564.6],[-2884.6,-8572.2]],[[-2879,-8573.4],[-2829.2,-8584.4]],[[-2829.2,-8584.4],[-2832.8,-8569.4]]].map(([a,b])=>({a,b,muro:.35,color:'#2f6a48',base:'#a9a698',alto:2.9,paso:.42,poste:3.6})),
 ...[[[-735.4,-7669.2],[-706.4,-7675.6]],[[-701,-7675.6],[-684.6,-7677]]].map(([a,b])=>({a,b,muro:.8,color:'#25292b',base:'#e4e4df',alto:2.2,paso:.3,poste:3}))
]
function* cercos(k,id){
 for(const {a,b,muro,color,base,alto,paso,poste} of rejas){
  if(celdaDe(entre(a,b,.5))!==id)continue
  const e=borde(a,b),N=max(1,round(e.largo/6)),g=q=>k.altura(...q)+.14
  for(let i=0;i<N;i++){
   const s=desde(e,e.largo*i/N),t=desde(e,e.largo*(i+1)/N),h=min(g(s),g(t));caja(k,[desde(e,e.largo*i/N,-.09),desde(e,e.largo*(i+1)/N,-.09),desde(e,e.largo*(i+1)/N,.09),desde(e,e.largo*i/N,.09)],h-.4,muro+.4,base)
   if(!k.n)continue
   for(const v of [muro+.1,alto-.12])k.rod(s,t,g(s)+v,g(t)+v,.035,color);const m=k.n===2?round(e.largo/N/paso):0
   for(let j=0;j<m;j++){const q=entre(s,t,(j+.5)/m);k.rod(q,q,g(q)+muro,g(q)+alto,.022,color)}
  }
  if(k.n)for(let u=0;u<=e.largo+.1;u+=e.largo/max(1,round(e.largo/poste/(k.n===2?1:2)))){const q=desde(e,min(u,e.largo));k.rod(q,q,g(q)-.3,g(q)+alto+.12,.075,color)}
  yield
 }
}

const dibujos={2999780001:ctic,2999780002:ctic,2999780003:ctic,2215495172:ctic,2218083840:simonBolivar,2211550737:sanPedro,2999780004:sanPedro,2211550738:sanPedro,2211550732:sanPedro,2212046359:sanPedro,2212046360:sanPedro,
 2213865271:vianney,2999780005:vianney,2212071092:prado,2215515718:magdalena,2999780006:bomberos,2999780007:bomberos,2999780008:bomberos,2215503361:toberin,2999780009:toberin,2215503362:toberin,2213430801:plazaNorte,2999780015:urban,2999780010:saludCoop,2999780011:saludCoop,
 2999780040:mirandela,2999780041:mirandelaPlaza,2999780042:mirandelaPlaza,2999780043:sansFacon,2999780044:sansFacon,2999780045:sansFacon,2999780046:sansFacon,2999780047:sansFacon,2999780048:servita}
for(let i=2999700001;i<=2999700012;i++)dibujos[i]=hilera
export const sustituye=id=>id in dibujos
/** Mástiles de la carpa y rejas. */
export function murosInstitucionales(id,rect){
 if(celdaDe(ejeSP)===id)for(const a of [-13.6,13.6])for(const s of [-1,1])rect(ejeSP[0]+a*.0995+s*2*.995,ejeSP[1]-a*.995+s*2*.0995,.3,.3,0)
 murosParques(id,rect)
 for(const {a,b} of rejas){const e=borde(a,b),q=entre(a,b,.5);if(celdaDe(q)===id)rect(...q,e.largo,.2,atan2(e.uz,e.ux))}
 if(id==='-16_-29')for(const [a,b] of rejaPrado){const e=borde(a,b);rect(...entre(a,b,.5),e.largo,.12,atan2(e.uz,e.ux))}
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 if(!S.celdas.includes(t.id)&&!celdasParques.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n,piel:!mats||!!mats.urbano},s=tools(b,altura,T,n)
 for(const [id,celda] of S.deId)if(celda===t.id&&dibujos[id]){yield* dibujos[id](k,id);yield}
 if(celdaDe(ejeSP)===t.id)yield* carpa(k)
 yield* cercos(k,t.id)
 for(const [p,c] of plazas)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,.2,c,'paving')
 for(const p of prados)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,.19,'#99d49d','grass')
 yield* dibujarParquesPortal(b,t.id,n,altura,T,k,s)
 for(const l of parqueaderos){for(const p of l.pisos)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,l.suelo,l.tono,'road');yield* dibujarLote(k,s,{...l,pisos:[]},t.id,n===2?mats:null)}
}
