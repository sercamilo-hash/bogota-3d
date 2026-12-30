// Cedritos y Contador, de la 134 a la 153: La Puerta del Sol con su reloj, la Plaza 140, el Carulla de la 140, ShowPlace en la 147, la
// torre de vidrio de la 140 con 11, el centro de profesionales y la capilla de Lisboa, las parroquias San Tarsicio y San Manuel Morales,
// el colegio de la 145 con sus canchas pintadas y los muebles de los parques. También corrige el catastro: torres de apartamentos vestidas
// de oficina y porterías con la altura de su torre. Huellas: las de cada celda; lo demás, en cedritosDatos.js y cedritosTorres.js.
// Los locales salen de cedritosLocales.js. Ni un material nuevo.
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import {piso} from './norteOriental.js'
import {dibujarParques} from './parques.js'
import {caja,celdaDe,dentro,dibujarLote,lados,lote} from './almacenesMarcas.js'
import {local,trazar,taller,sombrilla,mesa,prepararLogos} from './cedritosLocales.js'
import {bajas,plazas,pintadas,muebles} from './cedritosDatos.js'
import {vivienda,lados as abiertos,huellas} from './cedritosTorres.js'
const {min,max,round,floor,hypot,atan2,cos,sin,PI}=Math
const LAD='ladrilloFoto',N='#efece4',CREMA='#e4dcc6'
// ---------- Parqueaderos ----------
export const parqueaderos=[
 lote({id:'La Puerta del Sol',pisos:[[[-563.6,-4992],[-566.4,-5029.6],[-552.6,-5030.8],[-549.2,-4993.6]]],suelo:.2,tono:'#a9a6a0',filas:[[[-554.2,-5027],[-551.9,-4997],1,.8]]}),
 lote({id:'Carulla de la 140',pisos:[[[-491.4,-4986.4],[-493.4,-5014.6],[-453.6,-5018.4],[-411.6,-5021.6],[-409.4,-4996.4]]],suelo:.2,filas:[[[-486,-4990.6],[-446,-4994],1,.7],[[-486.8,-5003.6],[-446.8,-5007],-1,.75],[[-437,-4997],[-414,-4999],1,.6]],postes:[[-449.5,-5011]]})
]
const ids={2217780741:puertaSol,2218788353:showplace,2217780755:carulla,2217780737:carulla,2217420342:carpa,2217420343:plaza140,2217776664:tarsicio,2217780771:pabellon,2217780790:torre140,2218141240:profesionales,2218141239:capilla,
 2217772577:colegio,2217772578:colegio,2217772579:colegio,2217772580:colegio,2217772581:colegio,2218472973:sanManuel,2218472975:nada,2218472976:nada,2218472977:nada,2218472974:nada}
export const sustituye=id=>!!ids[id]
export const celdasCedritos=[...new Set([...Object.keys(vivienda),...Object.keys(bajas),...Object.keys(muebles),...plazas.map(([p])=>celdaDe(centro(p))),...pintadas.map(celdaDe),
 ...parqueaderos.flatMap(l=>[...l.pisos.map(p=>celdaDe(centro(p))),...l.cajones.map(c=>celdaDe([c.x,c.z]))]),'-2_-19','-3_-19','-2_-20','1_-22','0_-19','-1_-17','-2_-21'])]
const suelos=[...parqueaderos.flatMap(l=>l.pisos),...plazas.map(([p])=>p)]
export function arboladoOnce(id,d){
 if(!celdasCedritos.includes(id)||d[2].some(z=>z[3]==='cedritos'))return
 const casas=new Set(vivienda[id]??[]),cajas=new Map(bajas[id]??[])
 for(const p of d[1]){if(casas.has(p[0]))p[2]=1;if(cajas.has(p[0]))p[1]=cajas.get(p[0]);if(huellas[p[0]])p[3]=huellas[p[0]].map(q=>[...q]);if(abiertos[p[0]])p[4]=abiertos[p[0]]}
 d[3]=d[3].filter(([x,z])=>!suelos.some(p=>dentro(p,x,z)))
 const previo=d[0].sinAnden
 d[0].sinAnden=(x,z)=>previo?.(x,z)||suelos.some(p=>dentro(p,x-4,z-4)&&dentro(p,x+4,z-4)&&dentro(p,x+4,z+4)&&dentro(p,x-4,z+4))
 d[2].push([5,[],'mapa','cedritos'])
}
export async function prepararCelda(id){
 await prepararLogos()
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
// ---------- Piezas ----------
const nivelDe=(k,p)=>k.altura(...p)+.18,pieDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4
/** Herramientas de cedritosLocales.js sobre un borde e con el piso en y. */
const sobre=(k,e,y)=>({b:k.b,n:k.n,P:(s,h,o=0)=>k.punto(desde(e,s,o),y+h),Q:(s,h,o=0)=>{const p=desde(e,s,o);return [p[0],h,p[1]]}})
/** Locales seguidos entre u0 y u1 de un borde. lista: [oficio, aviso, [fondo, letra]?]. */
function* tiendas(k,e,y,u0,u1,lista,{alto=2.5,tab=.62,o=.03,marco='#2c2e30',par=['#26282b',N]}={}){
 const c=sobre(k,e,y),w=(u1-u0)/lista.length
 for(const [i,[oficio,aviso,p]] of lista.entries()){local(c,{s0:u0+i*w+.06,s1:u0+(i+1)*w-.06,y:0,o,oficio,aviso,par:p??par,semilla:round(e.a[0]*7+i*131),alto,tab,marco});if(i%3===2)yield}
}
/** Texto suelto sobre un muro, centrado en u. */
function texto(k,e,y,u,h,t,alto,color,o=.12,estilo={}){
 if(!k.n)return
 const c=sobre(k,e,y),w=trazar(t,estilo);for(const q of w.q)k.b.face('solid',q.map(([a,b])=>c.P(u-(a-w.ancho/2)*alto,h+b*alto,o)),color)
}
const losa=(k,p,c,doble=true,m='solid')=>{const s=p.reduce((t,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return t+x*v-z*u},0),q=(s>0?[...p].reverse():p).map(([x,z,h])=>k.punto([x,z],h)),uv=q.flatMap(([x,,z])=>[x*.3,z*.3]);k.b.face(m,q,c,uv);if(doble)k.b.face(m,[...q].reverse(),c,uv)}
/** Muros rectos con techo plano y antepecho. fino(e,i) pone lo de cada cara de cerca. */
function* cuerpo(k,p,y,H,{c=CREMA,m='solid',techo='#b9bcb9',ante=.5,fino=null}={}){
 const q=horario(p),pie=pieDe(k,q)-y,a=k.n===2?ante:0
 for(const [i,e] of lados(q).entries()){
  k.paño(e,0,e.largo,y+pie,H-pie,c,k.n===2?m:'solid');if(k.n)fino?.(e,i)
  if(a)k.b.face('solid',[k.punto(desde(e,0),y+H-a),k.punto(desde(e,e.largo),y+H-a),k.punto(desde(e,e.largo),y+H),k.punto(desde(e,0),y+H)],'#b0b1ad')
  if(i%4===3)yield
 }
 k.piso(q,techo,()=>y+H-a);yield
}
const polo=(c,r,n,g=0)=>Array.from({length:n},(_,i)=>{const t=g+i*2*PI/n;return [c[0]+r*cos(t),c[1]+r*sin(t)]})
/** Ventanas en cuadrícula con antepecho, repartidas a lo largo de la cara. */
function ventanas(k,e,y,filas,{dy=3,h0=1,paso=3,w=1.8,h=1.4,marco='#d9d4c8'}={}){
 const m=floor((e.largo-1)/paso);if(m<1)return
 for(let j=0;j<filas;j++)for(let i=0;i<m;i++){const u=e.largo/2+(i-(m-1)/2)*paso,v=y+h0+j*dy;k.paño(e,u-w/2,u+w/2,v,h,'#4a5a60','glass',.04);if(marco)k.paño(e,u-w/2-.08,u+w/2+.08,v-.14,.14,marco,'solid',.1)}
}
function* nada(){}
const cruz=(k,p,y,h,c='#3a3d3f')=>{k.rod(p,p,y,y+h,.08,c);k.rod([p[0]-h*.24,p[1]],[p[0]+h*.24,p[1]],y+h*.68,y+h*.68,.08,c)}
/** Franjas horizontales de una cara curva o recta: [desde, hasta, color, material, salida]. */
const bandas=(k,e,y,l)=>{for(const [a,b,c,m='solid',o=0] of l)k.paño(e,0,e.largo,y+a,b-a,c,k.n?m:'solid',o)}

function* solar(k,q){
 const y=max(...q.map(p=>k.altura(...p)))+3,h=[.55,.55,0,0];losa(k,q.map((p,i)=>[...p,y+h[i]]),'#1c2636');for(const [a,b] of [[0,3],[1,2]])for(const t of [.2,.8]){const p=entre(q[a],q[b],t);k.rod(p,p,k.altura(...p),y+.25,.09,'#d5d8d6')}
 if(k.n===2)for(let i=1;i<8;i++){const a=entre(q[0],q[1],i/8),b=entre(q[3],q[2],i/8);k.rod(a,b,y+.58,y+.03,.025,'#8f9aa4')}
 yield
}
// ---------- La Puerta del Sol: corredor en U con alero vinotinto, columnas blancas y torre del reloj ----------
const ROJO='#8c3338'
function* puertaSol(k,r){
 const y=nivelDe(k,[-560,-4984]),H=4.4,q=horario(r),fr=e=>desde(e,e.largo/2,1.2)
 const L=[['moda','MODA'],['peluqueria','Barbería'],['panaderia','PASTELERÍA'],['optica','ÓPTICA'],['lavanderia','LAVASECO'],['mascotas','MASCOTAS'],['papeleria','Libros'],['cafe','CAFÉ'],['tecnologia','CELULARES'],['calzado','CALZADO'],['juguetes','JUGUETERÍA'],['salud','Consultorios'],['oficina','Viajes'],['heladeria','HELADOS']],par=[['#26282b',N],['#efece4','#8c3338'],['#2f4a3c',N],['#6b2a2c',N]]
 yield* cuerpo(k,r,y,H,{c:'#ece9e1',techo:'#8f9492',ante:.3})
 let j=0
 for(const e of lados(q)){
  if(e.largo<4)continue
  const m=fr(e),patio=m[0]>-566.5&&m[0]<-548.5&&m[1]>-5031.5&&m[1]<-4986,calle=m[1]>-4985.6
  if(!patio&&!calle)continue
  if(k.n){const c=max(1,round(e.largo/5.2));yield* tiendas(k,e,y,.25,e.largo-.25,Array.from({length:c},(_,i)=>[...L[(j+i)%L.length],par[(j+i)%4]]),{alto:2.35,tab:.5});j+=c}
  // Alero inclinado sobre columnas.
  const f=calle?2.9:2.2,P=(u,o,h)=>[...desde(e,u,o),y+h];losa(k,[P(0,-.1,4.75),P(e.largo,-.1,4.75),P(e.largo,f,3.25),P(0,f,3.25)],ROJO)
  if(k.n)for(let u=.6;u<e.largo;u+=5.2){const p=desde(e,u,f-.35);k.rod(p,p,k.altura(...p)-.1,y+3.35,.11,'#f0eee8')}
  yield
 }
 // Pórtico de la entrada de carros, entre las dos alas.
 const T=[[-572.4,-4984.2],[-541.2,-4985.6],[-541.4,-4990.4],[-572.6,-4989]],Y=y+3.35;losa(k,[[-573,-4980.8,Y],[-540.8,-4982.4,Y],[-541,-4988,Y+1.75],[-573.2,-4986.4,Y+1.75]],ROJO);losa(k,[[-573.2,-4986.4,Y+1.75],[-541,-4988,Y+1.75],[-541.2,-4992.6,Y+.5],[-573.4,-4991,Y+.5]],ROJO)
 if(k.n)for(const x of [-570,-564.4,-558.8,-550,-542.4]){const p=[x,-4981.3-(x+573)*.05];k.rod(p,p,k.altura(...p)-.1,Y+.15,.14,'#f0eee8')}
 yield
 // Torre blanca del reloj, con cubierta de cuatro aguas.
 const t=[[-545.6,-4989.6],[-541.8,-4989.9],[-542,-4993.7],[-545.8,-4993.4]],c=centro(t),HT=11.5;yield* cuerpo(k,t,y,HT,{c:'#f1efe9',ante:0})
 const o=t.map(p=>entre(c,p,1.22));for(let i=0;i<4;i++)losa(k,[[...o[i],y+HT-.1],[...o[(i+1)%4],y+HT-.1],[...c,y+HT+3.3]],'#a3402f',true)
 if(k.n)for(const e of lados(horario(t))){const w=taller(sobre(k,e,y),.03),m=e.largo/2;w.ovalo(m,9.7,1.02,1.02,'#26282b');w.ovalo(m,9.7,.9,.9,'#f6f4ee',.02);if(k.n===2){w.r(m-.04,m+.04,9.7,10.35,'#26282b',.04);w.p([[m,9.66],[m-.5,9.44],[m-.5,9.52],[m,9.76]],'#26282b',.04);texto(k,e,y,m,7.7,'LA PUERTA',.42,'#3a3a3a',.05);texto(k,e,y,m,7.05,'DEL SOL',.46,'#cf6a2c',.05)}}
 yield
}
// ---------- ShowPlace en la 147: dos pisos de ladrillo y vidrio, techos metálicos y terraza roja ----------
function* showplace(k,r){
 const y=nivelDe(k,[190,-5843]),H=8.6,A=[['cafe','CAFÉ'],['drogueria','colsubsidio'],['papeleria','Hora del cuento'],['restaurante','AutoPan'],['drogueria','cruzverde'],['banco','davivienda'],['peluqueria','Salón de belleza']]
 yield* cuerpo(k,r,y,H,{c:'#a9604a',m:LAD,techo:'#b3b8ba',fino:e=>{
  const m=desde(e,e.largo/2);if(e.largo<8||m[1]<-5850)return
  k.paño(e,.4,e.largo-.4,y+4.5,2.9,'#4a5b62',k.n?'glass':'solid',.05);if(k.n===2){for(let u=.4;u<=e.largo;u+=2.3)k.paño(e,u-.04,u+.04,y+4.5,2.9,'#d5d8d6','solid',.08);k.paño(e,0,e.largo,y+4.15,.3,'#c9ccca','solid',.35)}
 }})
 for(const e of lados(horario(r))){const m=desde(e,e.largo/2);if(e.largo<15||m[1]<-5850)continue;const chico=e.largo<30;if(k.n){yield* tiendas(k,e,y,1,e.largo-1,chico?[['mercado','carulla'],['mercado',''],['gimnasio','bodytech']]:A,{alto:2.9,tab:.75});if(!chico){k.paño(e,e.largo/2-7,e.largo/2+7,y+7.55,1.5,'#2b2f32','solid',.2);texto(k,e,y,e.largo/2,7.9,'SHOWPLACE',.85,N,.24,{g:.15,aire:.3})}}
  // Terraza con sombrillas rojas frente a los cafés.
  if(k.n===2&&!chico){const c=sobre(k,e,y);for(let u=6;u<e.largo-6;u+=5.4){mesa(c,u,2.6,'#7a5638');if(hypot(u-e.largo/2)>5)sombrilla(c,u,2.6,'#b8352f',1.5)}yield}
 }
 // Dos lucernarios de vidrio que parten el techo.
 if(k.n)for(const x of [171.5,210.5]){const q=[[x,-5844.5],[x+6,-5844.9],[x+5,-5864],[x-1,-5863.6]],Y=y+H-.2;losa(k,[[...q[0],Y],[...entre(q[0],q[1],.5),Y+1.7],[...entre(q[3],q[2],.5),Y+1.7],[...q[3],Y]],'#8fa9b2',true,'glass');losa(k,[[...entre(q[0],q[1],.5),Y+1.7],[...q[1],Y],[...q[2],Y],[...entre(q[3],q[2],.5),Y+1.7]],'#7d98a2',true,'glass')}
 yield
}
// ---------- Carulla de la 140: caja blanca detrás del parqueadero, con cubiertas solares ----------
function* carulla(k,r,id){
 const y=nivelDe(k,[-450,-5016]),H=id===2217780755?7.4:6.4
 yield* cuerpo(k,r,y,H,{c:'#eeede8',techo:'#f1f2f0',fino:e=>{
  const m=desde(e,e.largo/2);if(e.largo<20||m[1]<-5030)return
  if(id===2217780755){k.paño(e,2,e.largo-2,y+.1,3.2,'#4d5f64',k.n?'glass':'solid',.06);k.paño(e,.4,e.largo-.4,y+3.4,1.7,'#6fa03a','solid',.35);if(k.n===2){for(let u=2;u<=e.largo-2;u+=2.6)k.paño(e,u-.05,u+.05,y+.1,3.2,'#dfe2df','solid',.1)}
   if(k.n)texto(k,e,y,e.largo/2,3.8,'SUPERMERCADO',.95,'#f6f8f1',.4,{g:.16})}
  else if(k.n===2)for(let u=3;u<e.largo-4;u+=7)k.paño(e,u,u+4.4,y+.4,3.6,'#dcdad2','solid',.06)
 }})
 if(k.n&&id===2217780755)for(const q of [[[-482.6,-5003.6],[-442.6,-5007],[-441.8,-4995.6],[-481.8,-4992.2]],[[-437.6,-5008.4],[-416.6,-5010.2],[-415.8,-4999.4],[-436.8,-4997.6]]])yield* solar(k,q)
}
// ---------- Plaza 140: carpa roja en el centro, locales en L con alero rojo ----------
function* carpa(k,r){
 const q=horario(r),c=centro(r),y=nivelDe(k,c),l=lados(q).sort((a,b)=>b.largo-a.largo),[e,f]=l,m=k.n===2?5:3
 for(const p of q)k.rod(p,p,k.altura(...p)-.1,y+3,.09,'#e6e3dc')
 // Cinco picos seguidos, como un acordeón.
 for(let i=0;i<m;i++){const A=desde(e,e.largo*i/m),B=desde(e,e.largo*(i+1)/m),C=desde(f,f.largo*(1-(i+1)/m)),D=desde(f,f.largo*(1-i/m)),o=centro([A,B,C,D]);for(const [a,b,t] of [[A,B,'#d2382f'],[B,C,'#b92e2a'],[C,D,'#c93430'],[D,A,'#b92e2a']])losa(k,[[...a,y+3],[...b,y+3],[...o,y+4.3]],t)}
 yield
 if(k.n===2)for(let i=0;i<4;i++){const s=sobre(k,e,y);for(const o of [-1.9,-4.9])mesa(s,e.largo*(i+.5)/4,o,'#d9d4c8');yield}
}
function* plaza140(k,r){
 const y=nivelDe(k,[-876,-4908]),H=5.4,A=[['optica','LENTES'],['rapida','HAMBURGUESAS'],['restaurante','PARRILLA'],['heladeria','HELADERÍA'],['rapida','PIZZA'],['tecnologia','CELULARES']],B=[['mercado','olimpica'],['cafe','CAFÉ'],['peluqueria','UÑAS'],['calzado','Zapatos']]
 yield* cuerpo(k,r,y,H,{c:'#d9d2c4',techo:'#8d9391'})
 for(const e of lados(horario(r))){
  const m=desde(e,e.largo/2,1),este=m[0]>-869&&m[0]<-862&&m[1]<-4893&&m[1]>-4924,sur=m[1]>-4892.5&&m[1]<-4888&&m[0]<-866;if(!este&&!sur||e.largo<12)continue
  if(k.n)yield* tiendas(k,e,y,.4,e.largo-.4,este?A:B,{alto:2.6,tab:.7})
  const P=(u,o,h)=>[...desde(e,u,o),y+h];losa(k,[P(0,-.1,4.7),P(e.largo,-.1,4.7),P(e.largo,2.6,3.5),P(0,2.6,3.5)],'#a52b2b');if(k.n)for(let u=.5;u<e.largo;u+=5){const p=desde(e,u,2.4);k.rod(p,p,k.altura(...p)-.1,y+3.55,.08,'#d8d4ca')}
  yield
 }
}
function* pabellon(k,r){
 const y=nivelDe(k,[-636,-4948]),H=7
 yield* cuerpo(k,r,y,H,{c:'#e9e7e0',techo:'#f0f1ee',fino:e=>{const m=desde(e,e.largo/2);if(m[1]>-4928)return;k.paño(e,.8,e.largo-.8,y+3.9,2.3,'#4a5b60',k.n?'glass':'solid',.05);k.paño(e,0,e.largo,y+3.35,.4,'#3a3d3f','solid',.5)}})
 if(k.n)for(const e of lados(horario(r))){const m=desde(e,e.largo/2);if(e.largo>30&&m[1]<-4940)yield* tiendas(k,e,y,.8,e.largo-.8,[['restaurante','Cocina oriental'],['restaurante',''],['cafe','Café y postres'],['restaurante',''],['bar','COCTELES']],{alto:2.6,tab:.65})}
 const c=[-641,-4934],a=polo(c,3.4,k.n===2?18:10);caja(k,a,y+H-.5,.7,'#d9dbd8','#5a6a70')
}
// ---------- Parroquias ----------
/** Dos aguas sobre a,b,c,d con la cumbrera a lo largo de a→b y sus culatas. */
function dosAguas(k,[a,b,c,d],y,alza,color,culata,alero=.7){
 const f=entre,L=hypot(b[0]-a[0],b[1]-a[1]),W=hypot(d[0]-a[0],d[1]-a[1]),t=alero/L,s=alero/W,G=(u,v)=>f(f(a,b,u),f(d,c,u),v),P=(u,v,h)=>[...G(u,v),h],bj=alza*alero/(W/2)
 losa(k,[P(-t,-s,y-bj),P(1+t,-s,y-bj),P(1+t,.5,y+alza),P(-t,.5,y+alza)],color);losa(k,[P(-t,1+s,y-bj),P(1+t,1+s,y-bj),P(1+t,.5,y+alza),P(-t,.5,y+alza)],color)
 for(const u of [0,1]){const q=[k.punto(G(u,0),y),k.punto(G(u,1),y),k.punto(G(u,.5),y+alza)];k.b.face('solid',q,culata);k.b.face('solid',[...q].reverse(),culata)}
}
const VERDE='#4f6b52'
function* tarsicio(k,r){
 // Nave ancha de muros crema y cubierta de borde verde; al frente, la casa cural de dos pisos.
 const y=nivelDe(k,[-410,-5240]),nave=[[-421.9,-5243],[-426.2,-5272.4],[-398,-5275.6],[-393.9,-5246.8]]
 yield* cuerpo(k,r,y,4.2,{c:'#e3d6b2',techo:'#8d7a62',ante:.2,fino:e=>{if(k.n===2&&e.largo>5)for(let u=1.6;u<e.largo-1.4;u+=3.6){k.paño(e,u,u+1.3,y+.9,1.7,'#5a5246','solid',.04);k.paño(e,u-.1,u+1.4,y+2.62,.14,'#a8835c','solid',.07)}}})
 yield* cuerpo(k,nave,y,7,{c:'#e6dab8',ante:0,fino:e=>{if(e.largo>20&&k.n)for(let u=2.4;u<e.largo-2;u+=4.4)k.paño(e,u,u+1.1,y+2,4,'#6f8fa8',k.n===2?'glass':'solid',.05)}})
 dosAguas(k,[nave[0],nave[1],nave[2],nave[3]],y+7,4.6,'#7d5a44','#e6dab8',1.2);yield
 if(k.n)dosAguas(k,[[-400.9,-5217],[-404.1,-5245.6],[-394,-5247],[-390.6,-5218.7]],y+4.2,1.9,VERDE,'#e3d6b2',.8)
 const f=lados(horario(nave)).sort((a,b)=>desde(b,b.largo/2)[1]-desde(a,a.largo/2)[1])[0],c=desde(f,f.largo/2,.3);if(k.n){cruz(k,c,y+11.4,2.4);const t=taller(sobre(k,f,y),.06),m=f.largo/2;t.r(m-1.6,m+1.6,0,3.4,'#5a4030');t.r(m-2,m+2,3.4,3.7,'#a8835c',.05);t.ovalo(m,7.8,1.4,1.4,'#4f6f8f',.02)}
 yield
}
function* sanManuel(k){
 // Bóveda metálica de cañón apoyada en muros bajos de ladrillo, con la fachada al norte.
 const [a,b,c,d]=NAVE,y=nivelDe(k,a),H=5
 yield* cuerpo(k,[a,b,c,d],y,H,{c:'#a9604a',m:LAD,ante:0});const M=k.n===2?12:6,f=(p,q,t)=>{const g=PI*t/M;return [...entre(p,q,.5-.5*cos(g)),y+H+4.6*sin(g)]}
 for(let i=0;i<M;i++)losa(k,[f(a,b,i),f(a,b,i+1),f(d,c,i+1),f(d,c,i)],i%2?'#8f989b':'#99a2a5');yield
 for(const [p,q] of [[a,b],[d,c]])for(let i=1;i<M;i++){const w=[f(p,q,0),f(p,q,i),f(p,q,i+1)].map(([x,z,h])=>k.punto([x,z],h));k.b.face(LAD,w,'#a9604a');k.b.face(LAD,[...w].reverse(),'#a9604a')}
 if(k.n){const e=lados(horario([a,b,c,d])).sort((p,q)=>desde(p,p.largo/2)[1]-desde(q,q.largo/2)[1])[0],t=taller(sobre(k,e,y),.05),m=e.largo/2;t.r(m-1.7,m+1.7,.05,3.3,'#4a3428');t.r(m-2.1,m+2.1,3.3,3.6,'#d8cdb8',.04);t.r(m-.18,m+.18,4.6,8.4,'#efe9da',.03);t.r(m-1.1,m+1.1,6.9,7.25,'#efe9da',.03);for(const s of [-4.2,4.2])t.r(m+s-.5,m+s+.5,1.2,5.4,'#6f8fa8',.02,'glass')}
 yield
}
/** Capilla de Lisboa entre los árboles: nave baja de muros blancos, teja gris y espadaña. */
function* capilla(k,r){
 const y=nivelDe(k,[-160,-4590]),a=[-166.6,-4588.6],b=[-157.2,-4580],c=[-150.6,-4587.6],d=[-162.6,-4597.8]
 yield* cuerpo(k,r,y,4,{c:'#e9e4d6',techo:'#9a5a44',ante:0});dosAguas(k,[a,b,c,d],y+4,2.6,'#8a8f8c','#e9e4d6',.6)
 if(k.n){const q=[[-154.6,-4583.4],[-153.4,-4584.8],[-152.8,-4584.2],[-154,-4582.8]];caja(k,q,y,9.4,'#efebe0');cruz(k,centro(q),y+9.4,1.6);const e=lados(horario([a,b,c,d])).find(e=>desde(e,e.largo/2)[0]>-155.5&&desde(e,e.largo/2)[1]>-4586);if(e){const t=taller(sobre(k,e,y),.05);t.r(e.largo/2-1,e.largo/2+1,.05,2.7,'#5a4030')}}
 yield
}
/** Centro de Profesionales de Lisboa: ladrillo, franjas de vidrio, corredor de locales y plazoleta. */
function* profesionales(k,r){
 const y=nivelDe(k,[-138,-4484]),H=9.8,A=[['drogueria','DROGUERÍA'],['salud','Consultorios'],['cafe','CAFÉ'],['optica','ÓPTICA'],['papeleria','Fotocopias'],['salud','ODONTOLOGÍA'],['banco','Cajeros']],B=[['panaderia','PANADERÍA'],['salud','Laboratorio'],['restaurante','Almuerzos'],['peluqueria','PELUQUERÍA']]
 yield* cuerpo(k,r,y,H,{c:'#ad654d',m:LAD,techo:'#9aa09f',fino:e=>{if(e.largo<20)return;for(const h of [4.3,7]){k.paño(e,.8,e.largo-.8,y+h,1.7,'#4b5b61',k.n?'glass':'solid',.04);if(k.n===2){k.paño(e,.4,e.largo-.4,y+h-.22,.22,'#d6cfc0','solid',.14);for(let u=.8;u<=e.largo-.8;u+=2.4)k.paño(e,u-.05,u+.05,y+h,1.7,'#d6cfc0','solid',.08)}}}})
 for(const e of lados(horario(r))){const m=desde(e,e.largo/2);if(e.largo<40)continue;const sur=m[1]>-4495,este=m[0]>-120;if(!sur&&!este||!k.n)continue;yield* tiendas(k,e,y,1,e.largo-1,sur?A:B,{alto:2.7,tab:.7});k.paño(e,.4,e.largo-.4,y+3.5,.35,'#d6cfc0','solid',.8);if(sur){k.paño(e,e.largo/2-8,e.largo/2+8,y+8.75,.95,'#2f3436','solid',.12);texto(k,e,y,e.largo/2,8.98,'CENTRO LISBOA',.5,N,.16,{aire:.3})}}
 yield
}
/** Torre de oficinas de la 140 con 11: diez pisos de vidrio oscuro con canto claro y la punta redonda. */
function* torre140(k,r){
 const y=nivelDe(k,[-466,-4950]),H=34;let i=0
 for(const e of lados(horario(r))){
  const pie=pieDe(k,r)-y;k.paño(e,0,e.largo,y+pie,3.9-pie,'#3a4347',k.n?'glass':'solid')
  if(k.n)for(let j=0;j<10;j++){k.paño(e,0,e.largo,y+3.9+j*3,2.35,'#51656e','glass');k.paño(e,0,e.largo,y+6.25+j*3,.65,'#c9ccc8','solid',.06)}else k.paño(e,0,e.largo,y+3.9,H-3.9,'#66777d')
  if(k.n===2&&e.largo>4)for(let u=0;u<=e.largo;u+=2.8)k.paño(e,max(0,u-.04),min(e.largo,u+.04),y+3.9,30,'#aeb3b2','solid',.1)
  if(++i%3===0)yield
 }
 k.piso(horario(r),'#b3b7b5',()=>y+H);caja(k,horario(r).map(p=>entre(centro(r),p,.4)),y+H-.1,2.8,'#c3c6c3','#9da2a1');yield
 if(k.n)for(const e of lados(horario(r))){const m=desde(e,e.largo/2);if(e.largo>10&&m[1]<-4955)yield* tiendas(k,e,y,.6,e.largo-.6,[['gimnasio','SPINNING'],['restaurante','Oda'],['cafe','CAFÉ']],{alto:2.8,tab:.8,o:.1})}
}
/** Colegio de la 145: pabellones de un piso de ladrillo con teja gris. */
function* colegio(k,r){
 const y=nivelDe(k,centro(r)),H=4.4;yield* cuerpo(k,r,y,H,{c:'#b26a50',m:LAD,techo:'#949a98',ante:0,fino:e=>{if(k.n===2&&e.largo>6)ventanas(k,e,y,1,{h0:1.1,paso:3.4,w:2.5,h:1.7});if(e.largo>3)k.paño(e,0,e.largo,y+H-.35,.35,'#d8d3c6','solid',.12)}})
}
/** Cancha múltiple azul con zonas verdes y rojas y rayas blancas. */
function* pintada(k,s,[x,z,g,L,W,m]){
 const P=(a,b)=>[x+a*cos(g)-b*sin(g),z+a*sin(g)+b*cos(g)],R=(a,b,c,d,col,h)=>s.ground([P(a,b),P(c,b),P(c,d),P(a,d)],h,col,'solid',true),aro=(a,r,h,col,w)=>{for(let i=0;i<16;i++){const f=(q,j)=>P(a+q*cos(j*PI/8),q*sin(j*PI/8));s.ground(w?[f(r-w,i),f(r,i),f(r,i+1),f(r-w,i+1)]:[P(a,0),f(r,i),f(r,i+1)],h,col,'solid',true)}}
 R(-L/2,-W/2,L/2,W/2,'#3557b0',.19);yield
 for(let i=0;i<m;i++){
  const l=L/m,c=-L/2+(i+.5)*l;R(c-l/2+1.2,-W/2+1.3,c+l/2-1.2,W/2-1.3,'#3f8a63',.2);if(!k.n)continue
  for(const t of [-1,1]){const u=c+t*(l/2-1.2);R(min(u,u-t*4.6),-2,max(u,u-t*4.6),2,'#c23d42',.21);if(k.n===2){for(const v of [-2,2])s.strip(P(u,v),P(u-t*4.6,v),.08,.222,'#f0eee6','solid',true);s.strip(P(u-t*4.6,-2),P(u-t*4.6,2),.08,.222,'#f0eee6','solid',true)}}
  aro(c,1.7,.21,'#d08a3c')
  if(k.n===2){aro(c,1.75,.222,'#f0eee6',.08);const A=c-l/2+1.2,B=c+l/2-1.2,w=W/2-1.3;for(const [a,b] of [[P(A,-w),P(B,-w)],[P(A,w),P(B,w)],[P(A,-w),P(A,w)],[P(B,-w),P(B,w)],[P(c,-w),P(c,w)]])s.strip(a,b,.08,.222,'#f0eee6','solid',true)
   for(const t of [-1,1]){const p=P(c+t*(l/2-.5),0),q=P(c+t*(l/2-1.6),0),y=k.altura(...p);k.rod(p,p,y,y+3.1,.08,'#c9ccca');k.rod(p,q,y+3.1,y+3.3,.06,'#c9ccca');const e=borde(P(c+t*(l/2-1.7),-.9),P(c+t*(l/2-1.7),.9)),Y=k.altura(...q);k.paño(e,0,1.8,Y+2.75,1.05,'#f2f2ee');const f=borde(e.q,e.a);k.paño(f,0,1.8,Y+2.75,1.05,'#f2f2ee')}}
  yield
 }
}
// Bajo la carpa se camina: sólo chocan sus mesas. Las de la terraza de ShowPlace van a la par de su fachada.
// La parroquia de la 141 ocupa cinco predios: choca su nave, no las tiras de lote de los lados.
const NAVE=[[55.2,-5113.9],[67.4,-5114.9],[70,-5083.6],[57.8,-5082.6]],SIN=new Set([2217420342,2218472974,2218472975,2218472976,2218472977])
export const huellasCentro=id=>SIN.has(id)?[]:id===2218472973?[NAVE]:undefined
const A147=borde([227.4,-5847.3],[150.6,-5841.9])
const mesasSueltas=[...[0,1,2,3].flatMap(i=>[1.9,4.9].map(o=>{const a=[-880.1,-4910.8],e=borde([-878.9,-4899.3],[-881.2,-4922.2]);return desde(e,e.largo*(i+.5)/4,o*(e.uz*(a[0]-e.a[0])-e.ux*(a[1]-e.a[1])>0?1:-1)).concat(atan2(e.uz,e.ux))})),
 ...Array.from({length:floor((A147.largo-12)/5.4)+1},(_,i)=>6+i*5.4).filter(u=>u<A147.largo-6).map(u=>desde(A147,u,2.6).concat(atan2(A147.uz,A147.ux)))]
export function murosInstitucionales(id,rect){
 for(const [x,z,a] of mesasSueltas)if(celdaDe([x,z])===id)rect(x,z,1.7,.75,a)
 const T=[-543.8,-4991.7];if(celdaDe(T)===id)rect(...T,3.9,3.9,-.07)
 for(const [t,x,z,a=0] of muebles[id]??[]){const m={juego:[1.5,1.6],mesa:[1.5,1.5],gym:[1.1,.6],banca:[1.7,.6]}[t];if(m)rect(x,z,...m,a)}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasCedritos.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
 for(const p of d[1]){const f=ids[p[0]];if(f){yield* f(k,p[3],p[0]);yield}}
 for(const [p,c,m='paving',h=.2] of plazas)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,h,c,m)
 for(const c of pintadas)if(celdaDe(c)===t.id)yield* pintada(k,s,c)
 for(const l of parqueaderos)yield* dibujarLote(k,s,l,t.id,n===2?mats:null)
 if(n===2&&muebles[t.id])yield* dibujarParques(b,t.id,n,altura,muebles[t.id])
}
