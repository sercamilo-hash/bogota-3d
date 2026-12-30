// Lo que se reconoce de Antonio Nariño desde la calle: la capilla de piedra y el claustro de San Antonio sobre la Caracas, la iglesia de
// la Valvanera en el Restrepo, la iglesia rosada de Ciudad Berna, San Gabriel, el Santo Cura de Ars en La Fragua, la plaza de mercado de
// Santander, el colegio verde menta de Luna Park, el María Montessori, y la plaza de la estrella y las canchas
// de color de los parques. Huellas: Catastro de Bogotá (CC BY 4.0) y © colaboradores de OpenStreetMap (ODbL). Ni un material nuevo.
import {herramientas,horario,area,borde,desde,centro,entre} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cancha} from './predioPolicia.js'
import {sede,celdaDe,palabra,poner,dentro,frente} from './almacenesMarcas.js'
import {dibujarParques} from './parques.js'
import {piezas} from './casasPiezas.js'
import {cargarPagina} from './relieve.js'
import {motos} from './narinoComercioDatos.js'
const {sin,cos,PI,min,max,hypot,round,floor,ceil,abs,atan2}=Math
const TEJA='#8f4a36',TEJA2='#83432f',PIEDRA='#e6c48c',PIEDRA2='#b8935c',CREMA='#ecd3a0',BLANCO='#ecebe5',VIDRIO='#46545a'
// ---------- Predios ----------
const COLEGIO=2219284014,CAPILLA=2219284011,SURESTE=2999760001,VALVANERA=2218292954,ROSADA=2219906560,GABRIEL=2219300476,CURA=2216842809,MERCADO=2216478304,MENTA=2218948176,MONTESSORI=2218952320
const claustros={
 grande:{fuera:[[457.5,10817.2],[511.5,10829],[499,10896.5],[442.7,10884.3]],dentro:[[467,10838],[495,10844],[486.5,10878.5],[458.5,10872.5]]},
 norte:{fuera:[[511.5,10829.6],[539.4,10836.9],[534.2,10861.9],[505.6,10855.6]],dentro:[[518.5,10842],[529,10844.4],[526.6,10855],[515.6,10852.6]]},
 sur:{fuera:[[502.6,10871.2],[531.4,10877.7],[525.7,10902.4],[499,10896.5]],dentro:[[509,10879.4],[522.5,10882.4],[520,10893.2],[506.6,10890.2]]}
},nave=[[503,10855.6],[549.4,10865.3],[546.2,10880.9],[500,10871.2]]
export const huellas={
 [COLEGIO]:claustros.grande.fuera,[CAPILLA]:[[511.5,10829.6],[539.4,10836.9],[534.2,10861.9],[549.94,10865.4],[546.74,10881],[500.2,10871],[503.2,10856]],[SURESTE]:claustros.sur.fuera,
 [VALVANERA]:[[-353.7,11336.6],[-353,11339.3],[-362.8,11366.9],[-364.7,11372],[-368.2,11381.9],[-388.1,11375.5],[-395,11366.2],[-399.3,11356],[-402.9,11352.9],[-405.6,11349.1],[-404.7,11348.9],[-403.6,11342.4],[-398,11337.6],[-395.3,11336.3],[-381.9,11338.4],[-380.8,11335.1],[-376.9,11334],[-376.4,11331.9],[-373.4,11329.9]],
 [ROSADA]:[[930.3,10873.4],[934,10874.3],[939.6,10877.6],[933.9,10887.8],[935.3,10891],[935.1,10894.7],[933.6,10897.3],[931.1,10899.2],[927.8,10899.9],[924.9,10899.3],[921.8,10896.7],[920.4,10892.8],[916,10894.2],[920,10875.1],[925.1,10873.5]],2219906561:null,
 [GABRIEL]:[[533.9,11899.2],[549,11903.4],[537,11949.8],[541.8,11951],[540.8,11955.2],[520.9,11950]],
 [CURA]:[[-1217.6,10832.6],[-1220.6,10838.4],[-1236,10830.6],[-1238.4,10835.4],[-1236.1,10837.3],[-1234.7,10839.9],[-1222.1,10838.4],[-1221.8,10843.7],[-1222.9,10848.8],[-1226.3,10854.8],[-1231.2,10859.2],[-1238.7,10862],[-1247,10861.5],[-1255.9,10859.6],[-1258,10854],[-1260.2,10850.1],[-1261.9,10841.7],[-1259.7,10833],[-1261.9,10831.9],[-1253.1,10814.6]],
 [MERCADO]:[[-1496.1,11392],[-1505.4,11405.7],[-1508.6,11403.7],[-1496.4,11385.2],[-1457.4,11423.9],[-1509.5,11476.9],[-1554.5,11432.7],[-1546.3,11421.3],[-1542.9,11425],[-1545.2,11428.2],[-1535.2,11437.5],[-1509.6,11412.6]],
 [MENTA]:[[240.7,10940.6],[242.5,10939.5],[317.2,10955.8],[318.7,10958.1],[311.1,10993.3],[307.9,10995.1],[232.5,10978.4]],
 [MONTESSORI]:[[278.9,11273.9],[284.4,11258.7],[247.2,11245.3],[252.2,11231.4],[255.1,11232],[258.7,11222.2],[287.6,11232.6],[292.4,11230.2],[296.2,11234.5],[294.1,11239.2],[290.8,11241.9],[294.9,11243.4],[285.2,11270.2],[305.7,11277.5],[319.4,11239.4],[379.4,11260.9],[375.7,11271.1],[319.8,11251.1],[317,11258.9],[365.4,11276.2],[361.7,11286.5],[313.7,11269.3],[310.2,11279.2],[346.4,11292.2],[340.4,11308.8],[303.8,11295.7],[294.2,11291],[226.1,11267.8],[232.1,11251.1],[247.1,11256.5],[245.2,11261.8]]
}
const S=sede({predios:huellas,pisos:{[COLEGIO]:3,[CAPILLA]:3,[SURESTE]:3,[VALVANERA]:3,[ROSADA]:1,[GABRIEL]:3,[CURA]:2,[MERCADO]:1,[MENTA]:3,[MONTESSORI]:3},lotes:[],nombre:'narinoSitios',otras:['-1_45','1_42','2_43','4_42','4_43','5_43','-2_40','-3_44','-3_45','-3_43']})
// ---------- Parques ----------
// Canchas del mapa que en la realidad son de color: [celda, tipo, contorno].
export const pintadas=[['azul',[[361,10686.9],[366,10658.6],[382.4,10661.4],[377.4,10689.7]]],['azul',[[350.1,10649.9],[364.4,10652.7],[359.1,10678.4],[344.8,10675.6]]],
 ['futsalVerde',[[1140.5,10794.2],[1142.9,10762.7],[1161.5,10763.9],[1159,10795.5]]],['futsalRoja',[[1165.3,10795.6],[1168.6,10767.5],[1186.5,10769.4],[1183.2,10797.6]]]]
// La del parque de la Valvanera es de piso crema con rayas rojas.
const CREMOSA=[[-673.8,11282.3],[-664.1,11255.9],[-644.7,11262.9],[-654.3,11289.3]]
const ESTRELLA=[-570,10124.3],R=11,aro=(x,z,r,n=24,g=0)=>Array.from({length:n},(_,i)=>[x+r*cos(g+i/n*2*PI),z+r*sin(g+i/n*2*PI)])
const cercaDe=(p,l)=>l.some(([a,b])=>hypot(p[0]-a,p[1]-b)<4)
const medios=pintadas.map(([,q])=>centro(q))
// Mobiliario: [tipo de parques.js, x, z, giro, variante].
export const muebles=[...[0,1,2,3,4,5].map(i=>['banca',ESTRELLA[0]+13.4*cos(i*PI/3+.5),ESTRELLA[1]+13.4*sin(i*PI/3+.5),i*PI/3+.5+PI/2,i]),
 ['juego',352,10700,.3,0],['juego',344,10709,1.4,1],['gym',351,10718,.2,0],['gym',346,10723,1.2,1],['banca',361,10700,1.76,1],['banca',359,10710,1.76,2],['banca',340,10697,-1.38,3],
 ['banca',-650,10106,.18,0],['banca',-610,10113,.18,1],['gym',-735,10098,.2,0],['gym',-729,10099,1.1,1]]
export const luces=[[-586,10117],[-556,10131],[-561,10107],[-630,10123],[-660,10117],[-710,10106],[340,10690],[366,10696],[352,10728]]
const CAMPANARIO=[531.4,11897.6]
// Reja blanca y jardín de la iglesia rosada, con su murete de ladrillo.
export const rejaRosada=[[942.6,10876.6],[939.4,10891.6],[936.6,10898.4],[930,10903],[918,10900.8]]
const lados=p=>p.map((a,i)=>[a,p[(i+1)%p.length]]),tramos=l=>l.slice(1).map((b,i)=>[l[i],b])
const partir=(l,m)=>l.flatMap(([a,b])=>{const n=max(1,ceil(hypot(b[0]-a[0],b[1]-a[1])/m));return Array.from({length:n},(_,i)=>[entre(a,b,i/n),entre(a,b,(i+1)/n)])})
const reja=partir(tramos(rejaRosada),5)
const deCelda=(l,de)=>{const m=new Map();for(const q of l){const k=celdaDe(de(q));(m.get(k)??m.set(k,[]).get(k)).push(q)}return m}
const pintadaEn=deCelda(pintadas,q=>centro(q[1])),muebleEn=deCelda(muebles,([,x,z])=>[x,z]),luzEn=deCelda(luces,p=>p),rejaEn=deCelda(reja,([a,b])=>entre(a,b,.5)),motoEn=deCelda(motos,p=>p)
export const celdasSitios=[...new Set([...S.celdas,...pintadaEn.keys(),...muebleEn.keys(),...luzEn.keys(),...rejaEn.keys(),...motoEn.keys(),celdaDe(ESTRELLA),celdaDe(centro(CREMOSA)),'-3_44'])]
export const sustituye=S.sustituye
export function arboladoOnce(id,d){
 S.arboladoOnce(id,d)
 for(const z of d[2])if(z[0]===4&&z[1].length){const c=centro(z[1]);if(cercaDe(c,[ESTRELLA])||dentro(CREMOSA,...c)||medios.some((m,i)=>hypot(c[0]-m[0],c[1]-m[1])<2||dentro(pintadas[i][1],...c))){z[0]=5;z[2]='mapa'}}
 d[3]=d[3].filter(([x,z])=>hypot(x-ESTRELLA[0],z-ESTRELLA[1])>R+1&&!pintadas.some(([,q])=>dentro(q,x,z))&&!muebles.some(([,a,b])=>hypot(x-a,z-b)<1.8)&&!luces.some(([a,b])=>hypot(x-a,z-b)<1.2)&&!reja.some(([a,b])=>hypot(x-(a[0]+b[0])/2,z-(a[1]+b[1])/2)<2.6))
}
export function murosInstitucionales(id,rect){
 for(const [a,b] of rejaEn.get(id)??[])rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),.25,atan2(b[1]-a[1],b[0]-a[0]),0,false)
 for(const [x,z] of luzEn.get(id)??[])rect(x,z,.26,.26,0,0,false)
 for(const [x,z,a] of motoEn.get(id)??[])rect(x,z,.6,1.7,a,0,false)
 if(id==='2_47')rect(...CAMPANARIO,3.1,1.2,1.82,0,false)
 for(const [t,x,z,a] of muebleEn.get(id)??[])rect(x,z,t==='banca'?1.7:1.3,t==='banca'?.6:1.3,a,0,false)
}
export async function prepararCelda(id){const [i,j]=id.split('_').map(Number);await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))}
// ---------- Trazo ----------
const suelo=(k,p)=>k.altura(...centro(p))+.16,pieDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4
// Cuesta de cubierta: puntos en planta con su altura, siempre mirando hacia arriba.
function cuesta(k,p,h,c,m='solid',abajo=false){const q=p.map((v,i)=>[v,h[i]]);if(area(p)>0!==abajo)q.reverse();k.b.face(m,q.map(([v,y])=>k.punto(v,y)),c)}
const bordes=p=>{const q=horario(p);return q.map((a,i)=>borde(a,q[(i+1)%q.length]))}
function* muros(k,p,y,h,c,m='solid',zocalo){
 const pie=pieDe(k,p);for(const e of bordes(p)){if(e.largo<.05)continue;k.paño(e,0,e.largo,pie,y+h-pie,c,m);if(zocalo&&k.n&&e.largo>.6)k.paño(e,0,e.largo,pie,y+(zocalo[1]??.8)-pie,zocalo[0],'solid',.06)}yield}
// Ventanas repartidas en cada piso, con su marco claro.
function vanos(k,e,y,{pisos,alto=3.4,desdeY=1,h=1.5,ancho=1.4,paso=3,marco='#e4ddcb',vidrio=VIDRIO,m0=.9,reja=false}){
 const L=e.largo-m0*2;if(L<ancho)return
 if(k.n<2){for(let f=0;f<pisos;f++)k.paño(e,m0,e.largo-m0,y+f*alto+desdeY,h,vidrio,k.n?'glass':'solid',.04);return}
 const n=max(1,round(L/paso));for(let f=0;f<pisos;f++)for(let i=0;i<n;i++){const u=m0+L*(i+.5)/n;if(marco)k.paño(e,u-ancho/2-.14,u+ancho/2+.14,y+f*alto+desdeY-.14,h+.28,marco,'solid',.05);k.paño(e,u-ancho/2,u+ancho/2,y+f*alto+desdeY,h,vidrio,'glass',.08);if(reja)for(let j=1;j<4;j++)k.paño(e,u-ancho/2+ancho*j/4-.02,u-ancho/2+ancho*j/4+.02,y+f*alto+desdeY,h,'#c9ccc9','solid',.12)}
}
// Arco de medio punto pegado a la fachada: vano y su cabeza redonda.
function arco(k,e,u,y,r,h,c,o,m='solid'){k.paño(e,u-r,u+r,y,h,c,m,o);const N=k.n===2?8:4;for(let i=0;i<N;i++){const P=t=>k.punto(desde(e,u+r*cos(t),o),y+h+r*sin(t));k.b.face(m,[k.punto(desde(e,u,o),y+h),P(i*PI/N),P((i+1)*PI/N)].reverse(),c)}}
// Panel recortado con su cara de atrás: puntos [u, alto] en orden.
function silueta(k,e,puntos,o,c,fondo=c,grueso=.6){
 const c0=puntos.reduce((s,p)=>[s[0]+p[0]/puntos.length,s[1]+p[1]/puntos.length],[0,0])
 for(let i=0;i<puntos.length;i++){const a=puntos[i],b=puntos[(i+1)%puntos.length],g=(a[0]-c0[0])*(b[1]-c0[1])-(a[1]-c0[1])*(b[0]-c0[0]);if(abs(g)<1e-3)continue;const [p,q]=g>0?[a,b]:[b,a]
  k.b.face('solid',[c0,q,p].map(([u,h])=>k.punto(desde(e,u,o),h)),c);k.b.face('solid',[c0,p,q].map(([u,h])=>k.punto(desde(e,u,o-grueso),h)),fondo)
  if(k.n===2)k.b.face('solid',[k.punto(desde(e,q[0],o),q[1]),k.punto(desde(e,q[0],o-grueso),q[1]),k.punto(desde(e,p[0],o-grueso),p[1]),k.punto(desde(e,p[0],o),p[1])],PIEDRA2)}
}
function cruz(k,p,y,h,c='#4a4d4e',a=0){k.rod(p,p,y,y+h,.07,c);const u=[cos(a)*h*.26,sin(a)*h*.26];k.rod([p[0]-u[0],p[1]-u[1]],[p[0]+u[0],p[1]+u[1]],y+h*.68,y+h*.68,.07,c)}
// ---------- San Antonio ----------
// Claustro de teja: muros de ladrillo, dos aguas por lado y el patio adentro.
function* claustro(k,{fuera,dentro:hueco},h,sube){
 const o=horario(fuera),n=horario(hueco),y=suelo(k,o),A=o.map((p,i)=>{const c=centro(o);return entre(p,[2*p[0]-c[0],2*p[1]-c[1]],.018)}),M=o.map((p,i)=>entre(p,n[i],.5)),lad=k.n===2?'ladrilloFoto':'solid',c=lad==='solid'?'#b0664a':'#e6bfa2',pie=pieDe(k,o)
 for(let i=0;i<4;i++){
  const j=(i+1)%4,e=borde(o[i],o[j]),d=borde(n[j],n[i])
  k.paño(e,0,e.largo,pie,y+h-pie,c,lad);k.paño(d,0,d.largo,pie,y+h-pie,'#d8c7a2')
  cuesta(k,[A[i],A[j],M[j],M[i]],[y+h-.1,y+h-.1,y+h+sube,y+h+sube],i%2?TEJA:TEJA2);cuesta(k,[M[i],M[j],n[j],n[i]],[y+h+sube,y+h+sube,y+h,y+h],i%2?TEJA2:TEJA)
  if(k.n){vanos(k,e,y,{pisos:3,alto:h/3,desdeY:h/3*.32,h:h/3*.46,ancho:1.15,paso:2.9});k.paño(e,0,e.largo,y+h-.45,.4,PIEDRA,'solid',.16);k.paño(e,0,e.largo,pie,y+.9-pie,PIEDRA2,'solid',.1);if(k.n===2)k.paño(e,0,e.largo,y+h/3-.1,.18,PIEDRA,'solid',.09)
   vanos(k,d,y,{pisos:3,alto:h/3,desdeY:h/3*.2,h:h/3*.62,ancho:1.7,paso:3.2,marco:null,vidrio:'#4a3a30'})}
  yield
 }
 k.piso(n,'#8d8a83',()=>y+.05);yield
}
function* capilla(k){
 const [a,b,c,d]=nave,y=suelo(k,nave),h=9.4,cima=y+h+4.2,p=entre(a,d,.5),q=entre(b,c,.5),lad=k.n===2?'ladrilloFoto':'solid',col=lad==='solid'?'#b0664a':'#e6bfa2'
 yield* muros(k,nave,y,h,col,lad)
 cuesta(k,[a,b,q,p],[y+h,y+h,cima,cima],TEJA);cuesta(k,[p,q,c,d],[cima,cima,y+h,y+h],TEJA2)
 // Fachada de piedra hacia la Caracas: tres arcos, cornisa, cuerpo alto con triple ventana, aletas y frontón curvo.
 const e=frente(b,c,centro(nave)),L=e.largo,m=L/2,pie=pieDe(k,nave),o=.5
 const alto=y+13.2,curvo=Array.from({length:9},(_,i)=>{const t=PI*i/8;return [m+4.6*cos(t),alto+2.1*sin(t)]})
 silueta(k,e,[[-.2,pie],[L+.2,pie],[L+.2,y+8],[m+5,y+8.2],[m+4.8,y+9.6],[m+4.6,alto],...curvo.slice(1,8),[m-4.6,alto],[m-4.8,y+9.6],[m-5,y+8.2],[-.2,y+8]],o,PIEDRA,'#b9a985',.7);yield
 const pared=(u,v,l,w,col,z)=>k.paño(e,max(-.3,u),min(L+.3,v),y+l,w,col,'solid',o+z)
 pared(-.3,L+.3,7.7,.5,'#dccba3',.3);pared(m-5,m+5,12.9,.4,'#dccba3',.3);pared(-.3,L+.3,-.3,1,PIEDRA2,.12)
 if(!k.n){k.paño(e,m-1.5,m+1.5,y,5,'#3d2f26','solid',o+.05);return}
 for(const [u,r,w] of [[m-5,1.15,2.9],[m,1.65,3.5],[m+5,1.15,2.9]]){arco(k,e,u,y,r+.35,w,'#e0d0aa',o+.05);arco(k,e,u,y,r,w,'#33291f',o+.09);if(k.n===2){k.paño(e,u-r+.1,u-.03,y+.05,w-.3,'#5b3d28','solid',o+.12);k.paño(e,u+.03,u+r-.1,y+.05,w-.3,'#5b3d28','solid',o+.12)}yield}
 for(const u of [-.05,m-3,m+2.3,L-.65]){pared(u,u+.7,0,7.7,'#d8c69c',.14);if(k.n===2){pared(u-.1,u+.8,7.2,.5,'#e0d0aa',.2);pared(u-.1,u+.8,0,.8,PIEDRA2,.2)}}
 for(const u of [m-4.4,m+3.8])pared(u,u+.6,8.2,4.7,'#d8c69c',.14)
 for(const [u,w] of [[m-1.35,1.9],[m,2.6],[m+1.35,1.9]]){arco(k,e,u,y+9.2,.62,w,'#e0d0aa',o+.05);arco(k,e,u,y+9.2,.46,w,'#2f3a40',o+.09,k.n===2?'glass':'solid')}yield
 arco(k,e,m,y+13.5,.62,.05,'#a8926a',o+.05);k.rod(desde(e,m,.1),desde(e,m,.1),y+15.2,y+16.9,.08,'#d8c69c');k.rod(desde(e,m-.5,.1),desde(e,m+.5,.1),y+16.3,y+16.3,.08,'#d8c69c')
}
// ---------- La Valvanera: nave blanca de cabecera redonda, paredes con remate ondulado y frente de piedra crema ----------
const naveV=[[-398,11337.6],[-358.4,11349.6],[-362.6,11364.6],[-401.6,11353.4],[-404.7,11348.9],[-403.6,11342.4]],casaV=[[-395.3,11336.3],[-381.9,11338.4],[-380.8,11335.1],[-376.9,11334],[-376.4,11331.9],[-373.4,11329.9],[-353.7,11336.6],[-353,11339.3],[-356.8,11349.8],[-396,11338.2]],anexoV=[[-399.8,11354.2],[-362.6,11364.9],[-364.7,11372],[-368.2,11381.9],[-388.1,11375.5],[-395,11366.2]]
function* valvanera(k){
 const y=suelo(k,huellas[VALVANERA]),h=9.6,N=naveV,p=[-401,11345.6],q=[-360.5,11357.1],cima=y+h+3.1
 yield* muros(k,N,y,h,BLANCO,'solid',['#a89670',1.1])
 cuesta(k,[N[0],N[1],q,p],[y+h,y+h,cima,cima],'#8a5a40');cuesta(k,[p,q,N[2],N[3]],[cima,cima,y+h,y+h],'#7d5139');cuesta(k,[N[3],N[4],p],[y+h,y+h,cima],'#855640');cuesta(k,[N[4],N[5],p],[y+h,y+h,cima],'#8a5a40');cuesta(k,[N[5],N[0],p],[y+h,y+h,cima],'#7d5139');yield
 for(const [ring,c,t] of [[casaV,CREMA,'#a9a395'],[anexoV,CREMA,'#8c5b45']]){yield* muros(k,ring,y,6.4,c,'solid',['#a89670',1.1]);k.piso(ring,t,()=>y+6.4);if(k.n)for(const e of bordes(ring)){if(e.largo<4||[e.a,e.q].every(v=>dentro([[-406,11337],[-358,11351],[-362,11366],[-404,11355]],...v)))continue;vanos(k,e,y,{pisos:2,alto:3.1,desdeY:1.35,h:1.25,ancho:2,paso:4.2,marco:'#f2efe6',reja:true});k.paño(e,0,e.largo,y+6.2,.3,'#f2efe6','solid',.12)}yield}
 if(!k.n)return
 // Costados: cada tramo remata en curva y lleva una ventana alta y angosta.
 for(const [a,b] of [[N[0],N[1]],[N[2],N[3]]]){const e=frente(a,b,centro(N)),n=4,w=e.largo/n;for(let i=0;i<n;i++){const u=(i+.5)*w,M=k.n===2?6:3;for(let j=0;j<M;j++){const P=t=>k.punto(desde(e,u+w*.48*cos(t),.12),y+h-.2+1.5*sin(t));k.b.face('solid',[k.punto(desde(e,u,.12),y+h-.2),P(PI*j/M),P(PI*(j+1)/M)].reverse(),BLANCO)}
   arco(k,e,u,y+6.6,.55,2,'#d5d1c4',.06);arco(k,e,u,y+6.6,.4,1.95,'#39454b',.1,'glass');k.paño(e,max(0,u-w/2),max(0,u-w/2)+.5,y+1,h-1.2,'#dcd9cf','solid',.2)}yield}
 for(const e of [borde(N[3],N[4]),borde(N[4],N[5]),borde(N[5],N[0])].map(e=>frente(e.a,e.q,centro(N))))for(const g of [3.2,6.4])k.paño(e,e.largo*.2,e.largo*.8,y+g,1.1,'#59646a',k.n?'glass':'solid',.06)
 // Frente hacia la plazoleta del oriente: hastial escalonado de piedra crema.
 const e=frente(N[1],N[2],centro(N)),L=e.largo,m=L/2,o=.45,pie=pieDe(k,N),r=(x,z,g,a)=>Array.from({length:5},(_,i)=>{const t=a?PI*i/4:PI*(1-i/4);return [x+z*cos(t),g+z*.55*sin(t)]})
 silueta(k,e,[[-.3,pie],[L+.3,pie],[L+.3,y+10],...r(L-1.6,1.4,y+10.2,1),[m+3.6,y+12.4],...r(m,3.2,y+13.6,1),[m-3.6,y+12.4],...r(1.6,1.4,y+10.2,1),[-.3,y+10]],o,CREMA,'#c8bb95',.7);yield
 arco(k,e,m,y,1.9,3,PIEDRA2,o+.05);arco(k,e,m,y,1.5,3,'#4a3324',o+.1);for(const u of [m-4.8,m+4.8]){arco(k,e,u,y,1.1,2.6,PIEDRA2,o+.05);arco(k,e,u,y,.8,2.6,'#4a3324',o+.1)}
 arco(k,e,m,y+7.2,1.2,2.6,PIEDRA2,o+.05);arco(k,e,m,y+7.2,.95,2.6,'#4d6a78',o+.1,k.n===2?'glass':'solid');k.paño(e,-.3,L+.3,y+6,.3,'#ece2c4','solid',o+.14);k.paño(e,-.3,L+.3,pie,y+1.1-pie,'#a89670','solid',o+.12)
 cruz(k,desde(e,m,.1),y+15.2,2,'#5a4a3a',atan2(e.uz,e.ux))
}
// ---------- Iglesia rosada de Ciudad Berna: un abanico bajo y un cono que termina en aguja ----------
const ROSA=['#cf7f86','#e0a5a5'],EJE=[927.9,10892.1]
function* rosada(k){
 const y=suelo(k,huellas[ROSADA]),N=k.n===2?14:k.n?10:8,P=(t,r)=>[EJE[0]+r*cos(t),EJE[1]+r*sin(t)],arcoF=[[916,10894.2],[917.6,10885.6],[920,10875.1],[925.1,10873.5],[930.3,10873.4],[934,10874.3],[939.6,10877.6]]
 yield* muros(k,huellas[ROSADA],y,3.1,'#f0eee8','solid',['#a5583f',.45])
 // Techo del abanico: gajos alternos, del muro de afuera al pie del cono.
 for(let i=1;i<arcoF.length;i++){const [a,b]=[arcoF[i-1],arcoF[i]],f=q=>{const l=hypot(q[0]-EJE[0],q[1]-EJE[1]);return P(atan2(q[1]-EJE[1],q[0]-EJE[0]),l+.7)},g=q=>P(atan2(q[1]-EJE[1],q[0]-EJE[0]),4)
  for(let j=0;j<2;j++){const s=entre(a,b,j/2),t=entre(a,b,(j+1)/2);cuesta(k,[f(s),f(t),g(t),g(s)],[y+3.3,y+3.3,y+6.4,y+6.4],ROSA[(i*2+j)%2]);if(k.n){const F=f(s),G=f(t),c=frente(F,G,EJE);k.paño(c,0,c.largo,y+3.02,.3,'#b0626a')}}}yield
 const perfil=[[8.2,3.1],[4.6,5.2],[2,8.4],[.5,12.4],[.06,14.2]]
 for(let j=1;j<perfil.length;j++)for(let i=0;i<N;i++){const [r,h]=perfil[j-1],[R,H]=perfil[j],s=i/N*2*PI,t=(i+1)/N*2*PI;cuesta(k,[P(s,r),P(t,r),P(t,R),P(s,R)],[y+h,y+h,y+H,y+H],ROSA[i%2])}yield
 cruz(k,EJE,y+14,1.7,'#3f4244',.6);if(!k.n)return
 for(const e of bordes(huellas[ROSADA]))if(e.largo>3.2)for(let u=.7;u<e.largo-.9;u+=1.9)k.paño(e,u,u+.75,y+1,1.6,'#5f7078','glass',.05)
 // Puerta hacia el jardín de la esquina.
 const e=frente([933.9,10887.8],[935.3,10891],EJE);k.paño(e,.4,e.largo-.4,y,2.5,'#6a4630','solid',.08)
}
const arbusto=(k,[x,z],r,c)=>{const y=k.altura(x,z);k.box([x,z],y+.1,r*1.5,r*1.3,r*1.5,c,x);k.box([x,z],y+.1+r*.25,r*1.9,r*.8,r*1.1,c,x+.8)}
function* jardinRosado(k){
 k.ground([[920.6,10894],[917.6,10900],[929.8,10902.4],[936,10897.8],[938.8,10891.4],[941.8,10878],[940.4,10877.8],[934.6,10887.8],[936,10891],[935.8,10895],[934,10898],[931.4,10900],[927.8,10900.6],[924.4,10900]],.19,'#7f9c55','grass',true);yield
 if(k.n)for(const [i,p] of [[939.6,10881.4],[938.6,10885.6],[937.4,10889.6],[936.6,10894.6],[932.6,10900.8],[922.6,10899.6]].entries())arbusto(k,p,[.75,.6,.8,.7,.6,.65][i],['#4f7a3c','#6f8f46','#456b38'][i%3])
}
function verja(k,[a,b]){
 const e=borde(a,b),y=max(k.altura(...a),k.altura(...b)),pie=min(k.altura(...a),k.altura(...b))-.3
 for(const s of [1,-1]){const f=s>0?borde(b,a):e;k.paño(f,0,f.largo,pie,y+.75-pie,'#a0624a','solid',.12)}
 k.piso([desde(e,0,.12),desde(e,e.largo,.12),desde(e,e.largo,-.12),desde(e,0,-.12)],'#c9c4b8',()=>y+.75);if(k.n<2)return
 k.rod(a,b,y+2.05,y+2.05,.03,'#eeeeea');k.rod(a,b,y+.95,y+.95,.03,'#eeeeea');const n=max(1,round(e.largo/.24));for(let i=0;i<=n;i++){const p=entre(a,b,i/n);k.b.rod('solid','#eeeeea',k.punto(p,y+.75),k.punto(p,y+2.25),.02,.02,3)}
}
// ---------- San Gabriel: nave crema con cintas rojas en diagonal ----------
function* gabriel(k){
 const [a,b,c,,,d]=huellas[GABRIEL],y=suelo(k,[a,b,c,d]),h=5.6,H=7.8,r=huellas[GABRIEL],s=entre(a,b,.62),t=entre(d,c,.62)
 yield* muros(k,r,y,h,'#e6d9ae','solid',['#8f3b34',.7])
 cuesta(k,[a,s,t,d],[y+h,y+H,y+H,y+h],'#8f908c');cuesta(k,[s,b,c,t],[y+H,y+h+.6,y+h+.6,y+H],'#a3a39e');for(const [p,q,g] of [[a,b,s],[c,d,t]]){const e=frente(p,q,centro([a,b,c,d])),w=[g[0]-e.a[0],g[1]-e.a[1]],u=w[0]*e.ux+w[1]*e.uz;silueta(k,e,[[0,y+h-.1],[e.largo,y+h-.1],[u,y+H]],.02,'#e6d9ae','#d6c99e',.1)}yield
 cuesta(k,[[537,11949.8],[541.8,11951],[540.8,11955.2],[536,11954]],[y+h,y+h,y+h,y+h],'#8f908c');if(!k.n)return
 // Costado de la Carrera 12A: pilastras rojas, ventanas angostas y las cintas inclinadas de cada paño.
 const e=frente(a,d,centro([a,b,c,d])),n=7,w=e.largo/n
 for(let i=0;i<n;i++){k.paño(e,i*w,i*w+.55,y-.3,h+.35,'#8f3b34','solid',.16);for(const f of [.3,.62])k.paño(e,(i+f)*w,(i+f)*w+.42,y+1,3.9,'#39434a',k.n?'glass':'solid',.07)
  if(k.n===2)for(let j=0;j<4;j++){const u0=i*w+.55,u1=(i+1)*w,g=y+.9+j*1.15,P=(u,h)=>k.punto(desde(e,u,.05),h),z=min(y+h-.1,g+1.5);if(z-g>.4)k.b.face('solid',[P(u1,z-.09),P(u0,g-.09),P(u0,g+.05),P(u1,z+.05)],'#a8524a')}
  if(i%3===2)yield}
 k.paño(e,0,e.largo,y+h-.15,.3,'#5b5d5c','solid',.25)
 // Cuerpo alto del altar al sur y campanario delgado al norte.
 const sur=[entre(d,a,0),entre(d,a,.2),entre(c,b,.2),c];yield* muros(k,sur,y+h-.2,3.6,'#e6d9ae');k.piso(sur,'#7c7d7a',()=>y+h+3.4);for(const u of [2,4.2,6.4]){const g=frente(sur[0],sur[1],centro(sur));if(u<g.largo-.6)k.paño(g,u,u+.6,y+1,7,'#39434a','glass',.09)}
 const p=CAMPANARIO,ang=atan2(e.uz,e.ux);k.box(p,y-.4,3,10,1.1,'#ece2c0',ang);k.box(p,y+2,.6,6.6,1.16,'#39434a',ang);k.box(p,y+9.6,3.3,.25,1.4,'#8f3b34',ang);cruz(k,p,y+9.8,1.9,'#4a4d4e',ang)
}
// ---------- Santo Cura de Ars: abanico de cubierta parda con cúpula en el vértice ----------
const CUPULA=[-1241.2,10841.6]
function* cura(k){
 const y=suelo(k,huellas[CURA]),h=5,P=(t,r,c=CUPULA)=>[c[0]+r*cos(t),c[1]+r*sin(t)],t0=-.12,t1=PI+.42,n=k.n?14:7,B=['#a08a72','#927c66','#ab957d']
 const salon=[[-1253.1,10814.6],[-1236.4,10823.4],[-1220.6,10831.4],[-1222.8,10837.4],[-1236,10830.6],[-1243,10838],[-1259.7,10833],[-1261.9,10831.9]]
 yield* muros(k,huellas[CURA],y,h,'#d9ccb0','solid',['#8f5a44',.9])
 k.piso(salon,'#b1ada3',()=>y+h+.6);for(const e of bordes(salon)){k.paño(e,0,e.largo,y+h-.1,.7,'#c9bc9f');if(k.n&&e.largo>9&&hypot(...entre(e.a,e.q,.5).map((v,i)=>v-CUPULA[i]))>13)vanos(k,e,y,{pisos:1,desdeY:1.9,h:1.9,ancho:1.5,paso:3.2,marco:'#b8a98a'})}yield
 for(let i=0;i<n;i++){const s=t0+(t1-t0)*i/n,t=t0+(t1-t0)*(i+1)/n,g=a=>19.6+1.4*max(0,min(1,(a-.35)/.7)),r=g(s),q=g(t);cuesta(k,[P(s,r),P(t,q),P(t,3.6),P(s,3.6)],[y+h,y+h,y+9.4,y+9.4],B[floor(i*(k.n?.5:1))%3]);const e=frente(P(s,r),P(t,q),CUPULA);k.paño(e,0,e.largo,y+h-.35,.4,'#7a6552','solid',.05);if(k.n&&i>0&&i<n-1)for(const f of [.2,.55])k.paño(e,e.largo*f,e.largo*f+.9,y+1.2,2.9,'#4c5a60','glass',.12)}yield
 const N=k.n===2?14:8,F=k.n===2?4:2,q=j=>[3.7*cos(j/F*PI/2),9.3+3.5*sin(j/F*PI/2)];for(let j=0;j<F;j++)for(let i=0;i<N;i++){const s=i/N*2*PI,t=(i+1)/N*2*PI,[r,a]=q(j),[R,b]=q(j+1);if(R<.05)cuesta(k,[P(s,r),P(t,r),CUPULA],[y+a,y+a,y+b],'#c9c4b4');else cuesta(k,[P(s,r),P(t,r),P(t,R),P(s,R)],[y+a,y+a,y+b,y+b],i%2?'#c9c4b4':'#b9b4a4')}
 cruz(k,CUPULA,y+12.7,1.8)
}
// ---------- Plaza de mercado de Santander: locales hacia la calle bajo una marquesina, cerchas a la vista y cubierta en franjas ----------
const sala=[[-1491,11390.6],[-1458.2,11423.1],[-1510.2,11476.1],[-1543,11443.6]],FRENTES=['t7','ca_carnes','t0','t8','t9','t7','t3','t2']
function pieza(k,e,u,y,w,h,nombre){
 const [a,g,E,K,,,fam='']=piezas[nombre],m='carpinteria'+fam;if(!k.mats?.[m]){k.paño(e,u-w/2,u+w/2,y,h,'#5a5f5e','solid',.12);return}
 const A=desde(e,u-w/2,.12),B=desde(e,u+w/2,.12);k.b.face(m,[k.punto(B,y),k.punto(A,y),k.punto(A,y+h),k.punto(B,y+h)],new k.T.Color('#ffffff'),[a,1-K,E,1-K,E,1-g,a,1-g])
}
function* mercado(k){
 const r=huellas[MERCADO],y=max(...sala.map(q=>k.altura(...q)))-.2,[A,B,C,D]=sala,L=[[-1496.4,11385.2],[-1457.4,11423.9],[-1509.5,11476.9],[-1554.5,11432.7]]
 yield* muros(k,r,y,3.7,'#e2d8bd');k.piso(r,'#a3a39c',()=>y+3.7);yield
 k.ground([[-1457.2,11424.2],[-1455.2,11426.2],[-1507.3,11479.2],[-1509.3,11477.2]],.185,'#b0705a','pavers',true)
 // Sala: muro bajo, faja de cerchas y viga amarilla.
 for(const e of bordes(sala)){k.paño(e,0,e.largo,y+3.5,1.5,'#4d534f');k.paño(e,0,e.largo,y+4.9,.4,'#cfa23c','solid',.12);if(k.n===2){k.paño(e,0,e.largo,y+3.75,.09,'#8d9490','solid',.08);const n=round(e.largo/1.3);for(let i=0;i<n;i++){const u=e.largo*i/n,v=e.largo*(i+1)/n,[g,h]=i%2?[4.8,3.8]:[3.8,4.8];k.b.rod('solid','#8d9490',k.punto(desde(e,u,.08),y+g),k.punto(desde(e,v,.08),y+h),.035,.035,3)}yield}}
 // Cinco franjas a lo largo, verde y tejas claras, cada una en dos aguas suaves.
 const n=10;for(let i=0;i<n;i++){const p=entre(A,B,i/n),q=entre(A,B,(i+1)/n),s=entre(D,C,i/n),t=entre(D,C,(i+1)/n),[a,b]=i%2?[6.2,5.3]:[5.3,6.2];cuesta(k,[p,q,t,s],[y+a,y+b,y+b,y+a],floor(i/2)%2?'#d6ddd2':['#7f9a86','#87a28d'][i%2])}yield
 for(const [p,q,s] of [[A,B,0],[C,D,1]]){const e=frente(p,q,centro(sala)),w=e.largo/5;for(let i=0;i<5;i++)silueta(k,e,[[i*w,y+5.25],[(i+1)*w,y+5.25],[(i+.5)*w,y+6.2]],.02,'#c9c4b4','#c9c4b4',.05)}
 if(!k.n)return
 for(const [p,q] of [[L[1],L[2]],[L[2],L[3]],[L[0],L[1]]]){
  // La calle baja: cada local, su aviso y su tramo de marquesina siguen el andén.
  const e=frente(p,q,centro(sala)),c=round(e.largo/4.6),w=e.largo/c,P=(u,v,h)=>k.punto(desde(e,u,v),h)
  for(let i=0;i<c;i++){
   const u=(i+.5)*w,o=(i*3+round(e.largo))%8,a=i*w,b=a+w,g=max(k.altura(...desde(e,a,.1)),k.altura(...desde(e,b,.1)))+.16,z=g+3.2,f=1.5
   if((i+2)%7===3){k.paño(e,u-1.5,u+1.5,g-.3,2.8,'#3a3f3c','solid',.1);if(k.n===2)for(let j=0;j<7;j++)k.paño(e,u-1.4+j*.45,u-1.36+j*.45,g,2.5,'#2f7a4a','solid',.14)}else pieza(k,e,u,g,w-1,2.25,FRENTES[o])
   k.paño(e,a,b,min(...[a,b].map(v=>k.altura(...desde(e,v,.1))))-.3,1.4,'#8f2f2c','solid',.06);k.paño(e,a,a+.28,g-.5,3.7,'#d8ceb2','solid',.16);if((i*5)%3)k.paño(e,u-w*.36,u+w*.36,g+2.36,.55,['#27508c','#c9402f','#e4e2da','#2f7a4a','#e8c24a'][(i*2)%5],'solid',.09)
   {const q=[desde(e,a),desde(e,b),desde(e,b,f),desde(e,a,f)];cuesta(k,q,[z+.1,z+.1,z-.3,z-.3],'#a9bfa9');cuesta(k,q,[z+.07,z+.07,z-.33,z-.33],'#8d9a8d','solid',true)}k.b.face('solid',[P(b,f,z-.45),P(a,f,z-.45),P(a,f,z-.28),P(b,f,z-.28)],'#7f927f');if(i%4===3)yield
  }yield
 }
 const e=frente(L[1],L[2],centro(sala)),u=e.largo/2;k.paño(e,u-6,u+6,y+4.05,1.15,'#8f2f2c','solid',.3);poner(k.b,palabra('PLAZA SANTANDER','#f4ecd4',{w:.46,h:.66,g:.13}),(s,h,d)=>k.punto(desde(e,u-s,.33+d),y+h),0,4.28,1)
}
// ---------- Colegio de Luna Park: tres pisos verde menta con zócalo y esquina rojos, alrededor de un patio ----------
const patioMenta=[[249.6,10951.4],[306.4,10963.8],[301.6,10984.4],[245,10971.8]]
function* menta(k){
 const r=horario(huellas[MENTA]),y=suelo(k,r),h=10.4,pie=pieDe(k,r),M='#a6d0c0',Q='#8a3432'
 for(const [i,e] of bordes(r).entries()){k.paño(e,0,e.largo,pie,y+h-pie,M);if(k.n){k.paño(e,0,e.largo,pie,y+2-pie,Q,'solid',.05);if(e.largo>8)vanos(k,e,y,{pisos:3,alto:3.35,desdeY:2.05,h:1.3,ancho:2.5,paso:3.9,marco:'#7f8a86',vidrio:'#5a666a',reja:true,m0:3.4});k.paño(e,0,e.largo,y+h-.3,.4,'#6f7d78','solid',.3)}yield}
 const p=horario(patioMenta);for(const [i,a] of p.entries()){const e=borde(p[(i+1)%4],a);k.paño(e,0,e.largo,y,h,M);if(k.n===2)vanos(k,e,y,{pisos:3,alto:3.35,desdeY:1.1,h:1.4,ancho:2.4,paso:3.8,marco:null})}k.piso(p,'#a9a79f',()=>y+.05);yield
 // Cubierta en anillo.
 const o=[r[0],r[2]??r[1],r[4],r[6]].map(q=>q),lim=[[240.7,10940.6],[318,10956.6],[309.6,10994.6],[232.5,10978.4]],t=[[249.6,10951.4],[306.4,10963.8],[301.6,10984.4],[245,10971.8]]
 for(let i=0;i<4;i++){const j=(i+1)%4;cuesta(k,[lim[i],lim[j],t[j],t[i]],[y+h,y+h,y+h,y+h],i%2?'#b9b8b1':'#adaca5')}yield
 if(k.n){const e=frente([240.7,10940.6],[232.5,10978.4],centro(r)),f=frente([307.9,10995.1],[232.5,10978.4],centro(r));for(const g of [e,f]){const ini=hypot(g.a[0]-232.5,g.a[1]-10978.4)<1,u=ini?-.55:g.largo-3.6,v=u+4.15;k.prisma(horario([desde(g,u,-.1),desde(g,v,-.1),desde(g,v,.55),desde(g,u,.55)]),y+3.2,h-3,Q);k.paño(g,max(0,u),min(g.largo,v),pie,y+3.2-pie,Q,'solid',.1);for(const w of [4.3,7.6])k.paño(g,(ini?.7:u+.9),(ini?2.7:u+2.9),y+w,1.4,'#5a666a','glass',.6)}}
}
// ---------- María Montessori: pabellones largos de cubierta blanca con jardines entre ellos ----------
const pabellones=[[[319.4,11239.4],[379.4,11260.9],[375.7,11271.1],[319.8,11251.1]],[[317,11258.9],[365.4,11276.2],[361.7,11286.5],[313.7,11269.3]],[[310.2,11279.2],[346.4,11292.2],[340.4,11308.8],[303.8,11295.7]],[[258.7,11222.2],[287.6,11232.6],[284.4,11258.7],[247.2,11245.3]]]
function* montessori(k){
 const r=huellas[MONTESSORI],y=suelo(k,r),h=10.2;yield* muros(k,r,y,h,'#cfcac0','solid',['#8f5a44',.9]);k.piso(r,'#b5b3ac',()=>y+h);yield
 if(k.n)for(const e of bordes(r))if(e.largo>9){vanos(k,e,y,{pisos:3,alto:3.3,desdeY:1.1,h:1.5,ancho:3.1,paso:3.7,marco:'#e9e7e0',m0:.6});for(const f of [1,2])k.paño(e,0,e.largo,y+f*3.3-.1,.3,'#a85a45','solid',.12);yield}
 for(const p of pabellones){const [a,b,c,d]=p,m=entre(a,d,.5),q=entre(b,c,.5),H=y+h+.25;cuesta(k,[a,b,q,m],[H,H,H+1.1,H+1.1],'#eeefec');cuesta(k,[m,q,c,d],[H+1.1,H+1.1,H,H],'#e2e4e1');for(const [s,t] of [[a,b],[c,d]]){const e=frente(s,t,centro(p));k.paño(e,0,e.largo,H-.3,.35,'#d5d7d4','solid',.15)}for(const [s,t,z] of [[b,c,q],[d,a,m]]){const e=frente(s,t,centro(p));silueta(k,e,[[0,H],[e.largo,H],[e.largo/2,H+1.1]],.02,'#e2e4e1','#e2e4e1',.05)}yield}
}
// ---------- Plaza de la estrella ----------
function* estrella(k){
 const [x,z]=ESTRELLA;k.ground(aro(x,z,R+3.2),.186,'#b0644c','solid',true);yield;k.ground(aro(x,z,R),.2,'#d8d2c4','solid',true);yield
 if(!k.n)return
 for(let i=0;i<8;i++){const t=i*PI/4+.13,q=i%2?.62:.97,P=(a,r)=>[x+r*cos(a),z+r*sin(a)];for(const s of [-1,1]){const p=[[x,z],P(t+s*.32,R*.34),P(t,R*q)];k.ground(p,.212,(s>0)!==!!(i%2)?'#a4483c':'#8d8a84','solid',true)}yield}
 for(const r of [R-.25,R+3])for(let i=0,l=aro(x,z,r,28);i<28;i++)k.strip(l[i],l[(i+1)%28],.22,.214,r<R?'#8d8a84':'#d8d2c4','solid',true)
}
function* cremosa(k){
 const [a,b,c,d]=CREMOSA,P=(u,v)=>entre(entre(a,b,u),entre(d,c,u),v),raya=(p,q)=>k.strip(p,q,.12,.214,'#b0564a','solid',true);k.ground(CREMOSA,.2,'#ddd2bd','solid',true);yield;if(!k.n)return
 const l=[P(.04,.06),P(.96,.06),P(.96,.94),P(.04,.94)];for(let i=0;i<4;i++)raya(l[i],l[(i+1)%4]);raya(P(.5,.06),P(.5,.94));const m=centro(CREMOSA),t=aro(...m,2.4,14);for(let i=0;i<14;i++)raya(t[i],t[(i+1)%14])
 for(const u of [.04,.96]){const s=u<.5?.17:-.17;raya(P(u,.3),P(u+s,.3));raya(P(u+s,.3),P(u+s,.7));raya(P(u+s,.7),P(u,.7))}yield
}
function farol(k,[x,z]){const y=k.altura(x,z);k.rod([x,z],[x,z],y-.2,y+5.6,.08,'#4a5054');if(k.n===2){k.box([x,z],y,.36,.4,.36,'#8b8f8c');k.box([x,z],y+5.5,.7,.12,.34,'#e2dfce')}}
// Moto parqueada, de frente a la calzada: unas 110 caras.
const TINTAS=['#b3322c','#1f4f9c','#2b2d30','#d8dad8','#d9601f','#2b2d30','#3f7a55','#8c2226']
function moto(k,[x,z,a],i){
 const y=k.altura(x,z)+.17,F=[sin(a),-cos(a)],D=[cos(a),sin(a)],p=(f,d=0)=>[x+F[0]*f+D[0]*d,z+F[1]*f+D[1]*d],c=TINTAS[(i*3+floor(abs(x+z)))%8],caja=(f,h,w,al,l,t,d=0)=>k.box(p(f,d),y+h,w,al,l,t,a),v=(q,h,r,g,R,t,N=5)=>k.b.rod('solid',t,k.punto(q,y+h),k.punto(r,y+g),R,R,N)
 for(const f of [-.62,.62]){v(p(f,-.055),.3,p(f,.055),.3,.3,'#1b1c1e',10);v(p(f,-.065),.3,p(f,.065),.3,.16,'#a4a8a9',8);caja(f,.56,.14,.05,.42,f>0?c:'#232527')}
 caja(0,.24,.26,.32,.44,'#565b5e');caja(.14,.6,.28,.22,.5,c);caja(-.36,.68,.26,.1,.66,'#1d1e20');caja(-.7,.62,.2,.14,.24,c);caja(-.42,.46,.2,.2,.42,'#3a3d40')
 v(p(.62,-.09),.3,p(.4,-.09),1,.028,'#b4b8b9');v(p(.62,.09),.3,p(.4,.09),1,.028,'#b4b8b9');v(p(.38,-.34),1.02,p(.38,.34),1.02,.022,'#232527');v(p(-.1,.17),.22,p(-.74,.2),.3,.045,'#b4b8b9');caja(.54,.78,.2,.18,.12,'#efe9d2');for(const d of [-.3,.3])caja(.36,1.1,.12,.09,.03,'#232527',d)
}
const obras=[[COLEGIO,k=>claustro(k,claustros.grande,10.6,3.4)],[CAPILLA,function*(k){yield* claustro(k,claustros.norte,9.4,2);yield* capilla(k)}],[SURESTE,k=>claustro(k,claustros.sur,9.4,2)],[VALVANERA,valvanera],[ROSADA,function*(k){yield* rosada(k);yield* jardinRosado(k)}],[GABRIEL,gabriel],[CURA,cura],[MERCADO,mercado],[MENTA,menta],[MONTESSORI,montessori]]
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id,s=tools(b,altura,T,n),k={...s,...herramientas(b,altura,T),b,T,n,mats,box:s.box,ground:s.ground,strip:s.strip}
 for(const [p,f] of obras)if(S.deId.get(p)===id){yield* f(k);yield}
 if(n)for(const q of rejaEn.get(id)??[])verja(k,q);yield
 for(const q of pintadaEn.get(id)??[]){yield* cancha(s,q);yield}
 if(celdaDe(ESTRELLA)===id)yield* estrella(k)
 if(celdaDe(centro(CREMOSA))===id)yield* cremosa(k)
 if(n)for(const q of luzEn.get(id)??[])farol(k,q)
 if(n===2)for(const [i,q] of (motoEn.get(id)??[]).entries()){moto(k,q,i);if(i%6===5)yield}
 if(n===2)yield* dibujarParques(b,id,n,altura,muebleEn.get(id)??[])
}
