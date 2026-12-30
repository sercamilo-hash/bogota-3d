// Patio de la carrilera entre el convento de Sanfaçon y la Estación de la Sabana, según la aérea: la vía principal que llega a los andenes,
// el apartadero con vagones viejos, la trocha de tierra, el prado con su bosque, las dos carpas blancas, las bodegas de techo verde y, tras
// la tapia, el patio de asfalto del colegio con su jardín, su cancha, su cobertizo y sus carros. Al oriente, la cancha de fútbol de pasto, el
// triángulo donde daban la vuelta las locomotoras con su ramal a la Calle 16, el patio de tierra de la Carrera 17 y el potrero del otro lado
// de la Calle 18. Las piezas de dibujo son las de centroHitos.js y parquesSalitre.js.
import {tools} from './parquesSalitre.js'
import {cancha,explanada} from './predioPolicia.js'
import {dibujarRieles} from './crucesEspeciales.js'
import {herramientas} from './nacional.js'
import {lote,dibujarLote} from './almacenesMarcas.js'
import {taller,fachada,P} from './centroHitos.js'
import {orienta} from './martiresSitios.js'
const {hypot,atan2,PI,max,min,round,floor,cos,sin}=Math
const PATIO='2_32',SUR='2_33',ESTE='3_32',LINDE=640
export const celdasPatio=[PATIO,SUR,ESTE]
// Un lote de dos pisos que el catastro pone sobre la cancha del colegio: en la aérea no hay nada.
// Tampoco las dos casas en medio del bosque del triángulo, una de ellas sobre la vía.
// El último es el corredor del ramal a la Calle 16, que el catastro trae como edificio: hay dos vías, árboles y ruinas.
const sobra={2219238925:PATIO,2219238928:PATIO,2219238929:PATIO,2219558523:ESTE}
export const sustituye=(id,celda)=>sobra[id]===celda
export const huellasCentro=id=>sobra[id]?[]:undefined
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
const azar=(a,b=0)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
const aTramo=(x,z,[a,b],[c,d])=>{const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-t*u,z-b-t*v)}
const aLinea=(x,z,l)=>l.slice(1).reduce((m,q,i)=>min(m,aTramo(x,z,l[i],q)),1e9)

// ---------- Trazo ----------
// Vías: la principal empata con la que baja de la Calle 19 (calle19.js) y se abre en dos hacia los andenes de la estación (patrimonioCentro.js).
const cruceV=[576.4,8052]
export const vias=[
 [[588.4,7979.1],[588.6,7990],[587.4,8004],[584.4,8020],[580.6,8036],cruceV,[572.6,8072],[569.6,8092],[565.6,8122],[560.4,8160],[554.2,8201],[546.6,8252.2]],
 [cruceV,[574.6,8072],[573.2,8092],[570.8,8122],[567.6,8160],[563.4,8203],[556.2,8253.6]],
 [[569.6,8092],[566.4,8098],[562.6,8106],[560,8116],[557.2,8130],[553.4,8152],[551.6,8162],[548.4,8173],[543.4,8185],[536,8197],[527,8208]],
 [[546,8179.4],[538,8186.6],[528,8193],[519,8199.6],[511,8208]],
 // Triángulo de vuelta: costado norte con su punta entre los árboles, costado sur y las dos vías que bajan a la Calle 16.
 [[588.6,7990],[590.2,7998],[593.8,8007.6],[601.6,8021.9],[604.6,8028.1],[609.9,8037],[616.9,8044.8],[625.9,8051.7],[632.8,8055.6],[640,8058],[649.7,8060],[659,8060.2],[668,8059.4],[676,8057.4],[684,8053.8]],
 [[668,8059.4],[660.4,8062.6],[652,8068.8],[644,8075.8],[636,8084],[628,8092.2],[620,8099.6],[612,8107.4],[604.4,8116],[598,8124.4],[590,8134.2],[580.6,8144],[572.6,8153.6],[568.4,8161.6],[566.8,8168]],
 [[660.4,8062.6],[655,8071.4],[650.4,8082],[647,8094],[644.4,8108],[641.4,8124],[639.2,8137],[636.6,8160],[634,8183]],
 [[647,8094],[647.2,8101],[647,8109],[645.4,8124],[643.4,8137],[640.6,8160],[638,8183.6]]
]
// Donde una vía se acaba hay un tope de traviesas: [vía].
export const topes=[4,6,7]
const tapia=[[572,7975],[573.6,7992],[573.6,8010],[572.4,8028],[569.4,8046],[563.8,8066],[556,8082.6],[549.4,8093.4],[520,8091.4],[492.6,8089.6]]
const prado=[[572.4,7976.4],[597.6,7976.4],[597,7949.4],[607,7949.4],[620.6,7962],[LINDE,7971.4],[LINDE,8194.2],[612,8189.9],[606.8,8189],[611.2,8161.6],[606,8158],[578.8,8156.6],[575.2,8183],[568.8,8196.4],[567.8,8205],[482,8205],[474.6,8184],[470.8,8160],[473,8130],[478.4,8108],[484,8094],[492.6,8090.2],[520,8092],[549.8,8094],[556.6,8083],[564.4,8066.2],[570,8046],[573,8028],[574.2,8010],[574.2,7992]]
const pradoEste=[[LINDE,7971.4],[644.6,7973.8],[643.6,7987.3],[642.2,8000.1],[670,8004.4],[694,8008.1],[738,8014.9],[732.6,8047.5],[728,8080],[725.4,8098.6],[708,8099.4],[690,8096.4],[677,8092.8],[671.4,8094.4],[670,8100],[671.6,8106.8],[665.4,8152],[659.4,8196.4],[LINDE,8194.2]]
// Potrero seco del costado norte de la Calle 18.
const potrero=[[663.2,7955.6],[703.8,7962.4],[720.4,7964.2],[722.2,7953.6],[745.8,7956.2],[745.4,7972],[741.2,7998.6],[738,8001],[712,7997],[659,7988.8]]
const pradoSur=[[482,8205],[567.8,8205],[561.4,8250],[559,8253.6],[543.6,8252.4],[536,8234.4],[528.4,8234.4],[525.6,8254.4],[516.8,8254],[529,8206],[503,8206],[498.6,8246],[489.6,8246]]
const trocha=[[554.6,8186],[555.4,8172],[557,8154],[566,8145],[581,8148],[592,8139.6],[602,8127.6],[612,8115.6],[622,8105.4],[631,8096.4],[632.6,8090],[632,8082.8],[639,8074.4],[647,8066.6],[655,8062.6]]
const trochaEste=[[716.4,8020],[712.6,8027],[708,8035.6],[702,8045],[694,8055],[684,8066.4],[677.6,8076],[676.4,8084]]
const asfalto=[[525,8036.6],[536,8033.6],[548,8035.4],[562,8042],[568.4,8046.4],[562.8,8065.6],[555,8082],[548.6,8092.6],[520,8090.6],[493,8088.8],[491,8076],[490.4,8060],[491.8,8037]]
const jardin=[[536,7996.4],[550.6,7995.4],[566,8000],[570.6,8008],[570,8026],[567,8038],[561,8040.4],[548,8033.6],[536.4,8031.6],[533.4,8022],[535,8008]]
const atrio=[[544,7961],[552.6,7962.6],[551.6,7994],[540.6,7992.6],[545,7985]],entrada=[[552.8,7962.6],[566.4,7964],[571.4,7980],[571.6,7998],[556,7996.6],[551.8,7994]]
const cobertizo=[[552.8,8044.6],[565.6,8049.4],[546.8,8089.6],[534.8,8084]]
const bodegas=[[[[579,8157.4],[598.6,8160],[596.2,8184.6],[575.6,8182]],6.4,'#5f8a6e','#b9b7a6'],[[[600.2,8160.4],[610.6,8162],[606.2,8188.6],[597.4,8187.2]],5.2,'#7d9468','#b9b7a6'],[[[608,8141.8],[615.6,8142.6],[613.8,8159.4],[606.8,8158.6]],3.8,'#8fa3ad','#9a8f7c']]
// Cancha de fútbol: centro, dirección del largo, largo y ancho. Va a los dos lados de la linde de las celdas.
export const futbol={c:[650.3,8022.7],x:[.992,.126],L:56.4,W:36.5}
const enCancha=(u,v)=>[futbol.c[0]+futbol.x[0]*u-futbol.x[1]*v,futbol.c[1]+futbol.x[1]*u+futbol.x[0]*v]
const rectoCancha=(u,v,w,d)=>[enCancha(u-w/2,v-d/2),enCancha(u+w/2,v-d/2),enCancha(u+w/2,v+d/2),enCancha(u-w/2,v+d/2)]
const sobreCancha=(x,z,m)=>{const a=x-futbol.c[0],b=z-futbol.c[1];return Math.abs(a*futbol.x[0]+b*futbol.x[1])<futbol.L/2+m&&Math.abs(b*futbol.x[0]-a*futbol.x[1])<futbol.W/2+m}
// Muros y tapias: [trazo, alto, color, remate].
const muros=[[tapia,2.8,'#ddd3bb',1],[[[643.8,7979],[642.4,8000.3]],2.2,'#e4e2da',1],[[[642.4,8000.3],[668,8004.3],[695.6,8008.6]],1.1,'#cbc4b2',0],[[[724.4,8013.6],[711.8,8041.6]],2.4,'#c39c88',1],[[[718.4,8012.4],[706.2,8033.6]],1.6,'#a08d76',0],
 [[[664,7956.4],[659.4,7988.2]],2.3,'#b5735a',0],[[[745,7957],[744.6,7972],[740.6,7998.4]],2.4,'#d3d0c8',1],[[[659.4,7988.6],[700,7994.9]],.9,'#a79f8f',0],[[[711,7996.6],[737.6,8000.6]],.9,'#a79f8f',0],
 [[[650.6,8113],[661.6,8114.6],[660.4,8123.4]],.7,'#99907f',0],[[[648.4,8146],[657.6,8147.2],[656.2,8157.4]],.7,'#99907f',0],[[[646,8164],[654.8,8165.4]],.6,'#99907f',0]]
// Chatarra: [x, z, giro, tamaño].
const chatarra=[[626.6,8110.8,.9,4.6],[655.6,8136.6,1.45,5],[652.6,8171.6,.2,4],[590.6,8150.6,.5,3.6]]
const caseta=[[613.4,8125.6],[618,8126.2],[617.2,8132],[612.6,8131.4]]
const banca=()=>rectoCancha(-12.4,20.9,5.6,1.7)
const carpa={c:[496.7,8148.8],a:28.6,b:19,g:.33,picos:[[481.8,8143.2],[502.8,8150.6]]},carpita=[[477.4,8168.4],[499.2,8176],[495.6,8184],[473.6,8176.6]]
const parqueo=lote({id:'Patio de Sanfaçon',pisos:[],suelo:.2,filas:[[[570.4,7981],[570.6,7996],1,.8]]}),parqueoVia=lote({id:'Patio de la carrilera',pisos:[],suelo:.16,filas:[[[531.6,8182],[533.4,8161],1,.75]]}),parqueoTierra={...lote({id:'Patio de tierra de la Carrera 17',pisos:[],suelo:.17,filas:[[[705.4,8070],[704.2,8078.6],1,1]]}),cajones:[]}
export const parqueaderos=[parqueo,parqueoVia,parqueoTierra]
// Vagones del apartadero: [vía, metros desde el arranque, largo, tipo]. 0 furgón, 1 góndola, 2 plataforma.
const vagones=[[2,18,11.4,0],[2,30.4,11.4,1],[2,42.8,12.6,0],[2,56,9.6,2]]
const enVia=(l,s)=>{for(let i=1;i<l.length;i++){const [a,b]=[l[i-1],l[i]],h=hypot(b[0]-a[0],b[1]-a[1]);if(s<=h||i===l.length-1)return [[a[0]+(b[0]-a[0])*s/h,a[1]+(b[1]-a[1])*s/h],[(b[0]-a[0])/h,(b[1]-a[1])/h]];s-=h}}
const rumbo=([v,s,l])=>{const [a]=enVia(vias[v],s),[b]=enVia(vias[v],s+l);return [a,b]}
const planta=q=>{const F=orienta(q[0],q[1]),w=hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),d=hypot(q[3][0]-q[0][0],q[3][1]-q[0][1]);return {F,u:w/2,v:d/2,w,d}}
const caja=(F,u,v,w,d)=>[P(F,u-w/2,v-d/2),P(F,u+w/2,v-d/2),P(F,u+w/2,v+d/2),P(F,u-w/2,v+d/2)]

// ---------- Árboles ----------
// Bosque del centro, hilera de la tapia, jardín del colegio y árboles sueltos del potrero de las carpas.
const macizos=[[[[586,8030],[600,8030],[611,8046],[628,8057.6],[650,8063],[643,8071],[630,8084],[618,8096],[604,8111],[590,8126],[584,8126],[582,8100],[587,8070],[588,8040]],44,4.6],[[[600,7951],[606,7951],[620,7965],[641,7975],[640,7986],[636,7999],[612,8002],[600,7996]],19,5],[jardin,8,5],[[[494,8093],[548,8096],[546,8112],[500,8110]],9,5.4],[[[512,8112],[546,8114],[541,8150],[530,8176],[516,8182],[528,8150]],12,6],[[[600,8006],[614,8008],[617,8032],[610,8034]],5,5],[[[500,8186],[540,8190],[536,8203],[498,8203]],6,7],
 // Entre la cancha y el patio de tierra, el corredor de la Calle 16 a los dos lados de las vías y el potrero del norte.
 [[[678,8046],[692,8033],[703,8033],[699,8042],[689,8054],[682,8063],[672,8067],[670,8064],[676,8053]],13,4.4],[[[697,8014],[712,8016],[706,8024],[699,8021]],2,8],[[[649,8076],[664,8070],[672,8090],[668,8106],[652,8104]],11,5.4],[[[623,8114],[638,8108],[634,8140],[630,8162],[627,8187],[618,8186],[620.6,8160],[619.6,8144],[621,8126]],20,4.8],[[[651,8108],[667,8110],[661,8150],[656,8192],[640,8190],[645,8160]],15,5.6],
 [[[664,7961],[684,7965],[682,7980],[662,7984]],8,5],[[[684,7982],[702,7984],[700,7991],[686,7990]],4,5.6],[[[702,7966],[710,7966],[709,7972],[703,7972]],1,5]]
const estorba=(x,z)=>vias.some(l=>aLinea(x,z,l)<3.4)||aLinea(x,z,trocha)<3||aLinea(x,z,trochaEste)<3.4||muros.some(m=>aLinea(x,z,m[0])<1.6)||sobreCancha(x,z,2.6)||chatarra.some(c=>hypot(x-c[0],z-c[1])<c[3]*.8)||dentro(caseta,x,z)||aLinea(x,z,[...caseta,caseta[0]])<2||dentro(cobertizo,x,z)||bodegas.some(b=>aLinea(x,z,[...b[0],b[0][0]])<2.4||dentro(b[0],x,z))||hypot((x-carpa.c[0])/31,(z-carpa.c[1])/23)<1
export const arboles=[]
for(const [k,[r,cuantos,lejos]] of macizos.entries()){
 const x0=min(...r.map(q=>q[0])),x1=max(...r.map(q=>q[0])),z0=min(...r.map(q=>q[1])),z1=max(...r.map(q=>q[1]));let n=0
 for(let i=0;i<900&&n<cuantos;i++){const x=round((x0+(x1-x0)*azar(i+k*31,1))*10)/10,z=round((z0+(z1-z0)*azar(i+k*17,2))*10)/10;if(!dentro(r,x,z)||estorba(x,z)||arboles.some(q=>hypot(q[0]-x,q[1]-z)<lejos))continue;arboles.push([x,z,k===2||k===12?5+floor(azar(i,3)*3):k===8?14:7+floor(azar(i,3)*6),[0,3,5,1][floor(azar(i,4)*4)]]);n++}
}
arboles.push([647.6,8050.6,8,3],[709,8066,6,0],[721.6,8071,7,5])
export function arboladoOnce(id,d){
 if(!celdasPatio.includes(id))return
 // Fuera de la lista, para que la bodega vecina levante el costado que tenía pegado al que sobra.
 d[1]=d[1].filter(p=>!sobra[p[0]])
 const lisos=[prado,pradoSur,pradoEste,potrero,asfalto,entrada]
 d[3]=d[3].filter(([x,z])=>!lisos.some(r=>dentro(r,x,z)))
 for(const q of arboles)if(celdaDe(q)===id)d[3].push([...q])
}

// ---------- Dibujo ----------
const partir=(l,paso)=>l.slice(1).reduce((o,b,i)=>{const a=l[i],n=max(1,Math.ceil(hypot(b[0]-a[0],b[1]-a[1])/paso));for(let j=1;j<=n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]);return o},[l[0]])
// Lo que cae en cada celda: el punto medio de cada tramo manda.
const deCelda=(l,id)=>{const o=[];let q=[];for(let i=1;i<l.length;i++){if(celdaDe([(l[i][0]+l[i-1][0])/2,(l[i][1]+l[i-1][1])/2])===id){if(!q.length)q.push(l[i-1]);q.push(l[i])}else if(q.length){o.push(q);q=[]}}if(q.length)o.push(q);return o}
function* cinta(s,l,ancho,h,c,m){for(let i=1;i<l.length;i++){const [a,b]=[l[i-1],l[i]],u=b[0]-a[0],v=b[1]-a[1],n=hypot(u,v),p=-v/n*ancho/2,q=u/n*ancho/2;yield* explanada(s,[[a[0]+p,a[1]+q],[b[0]+p,b[1]+q],[b[0]-p,b[1]-q],[a[0]-p,a[1]-q]],h,c,m)}}
// De lejos el prado va en triángulos grandes, un poco más altos para que el terreno no los corte.
function* pasto(s,q,c){
 if(s.n===2){yield* explanada(s,q,.12,c,'grass');return}
 const tope=s.n?34:58,cola=s.T.ShapeUtils.triangulateShape(q.map(p=>new s.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i]))
 while(cola.length){const t=cola.pop(),l=t.map((p,i)=>hypot(p[0]-t[(i+1)%3][0],p[1]-t[(i+1)%3][1])),j=l.indexOf(max(...l));if(l[j]>tope){const a=t[j],b=t[(j+1)%3],e=t[(j+2)%3],o=[(a[0]+b[0])/2,(a[1]+b[1])/2];cola.push([a,o,e],[o,b,e]);continue}s.ground(t,s.n?.124:.16,c,'grass')}
 yield
}
// Una pieza que cruza la linde se parte en x=640 y cada celda dibuja su lado.
const recorte=(q,id)=>{const s=id===ESTE?1:-1,o=[];for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],m=(a[0]-LINDE)*s,n=(b[0]-LINDE)*s;if(m>=0)o.push(a);if(m*n<0)o.push([LINDE,a[1]+(b[1]-a[1])*m/(m-n)])}return o}
function* juego(k,s,id){
 // Pasto de cancha con el centro pelado, cal corrida en las líneas y dos arcos de tubo.
 const {L,W}=futbol,n=s.n,verde=recorte(rectoCancha(0,0,L,W),id);if(n===0){s.ground(verde,.19,'#7fa05c','grass');return}
 yield* explanada(s,verde,.16,'#7fa05c','grass')
 const gasta=(u,v,a,b,m)=>recorte(Array.from({length:m},(_,i)=>{const t=i*2*PI/m,r=1+.16*sin(3*t+1)+.09*sin(5*t);return enCancha(u+cos(t)*a*r,v+sin(t)*b*r)}),id)
 for(const [u,v,a,b,h,c] of [[-1,-3,19,8.6,.172,'#a3a765'],[1,-4,13.4,5.6,.184,'#b89f68']])yield* explanada(s,gasta(u,v,a,b,n===2?22:12),h,c,'grass')
 for(const [a,b] of [[[-L/2,-W/2],[L/2,-W/2]],[[L/2,-W/2],[L/2,W/2]],[[L/2,W/2],[-L/2,W/2]],[[-L/2,W/2],[-L/2,-W/2]]])for(const q of deCelda(partir([enCancha(...a),enCancha(...b)],n===2?4:8),id))for(let i=1;i<q.length;i++){s.strip(q[i-1],q[i],.7,.196,'#b9c39a','grass',true);if(n===2)s.strip(q[i-1],q[i],.14,.208,'#e6e9dc','solid',true)}
 yield
 for(const g of [-1,1]){const P=(u,v)=>enCancha(g*(L/2+u),v);if(celdaDe(P(0,0))!==id)continue
  for(const v of [-3.6,3.6]){s.segment(P(0,v),0,P(0,v),2.4,.06,'#eceee9',true);s.segment(P(0,v),2.4,P(1,v),2.3,.04,'#d9dcd6',true);s.segment(P(1,v),2.3,P(2.1,v),.1,.04,'#d9dcd6',true)}
  for(const [u,h] of [[0,2.4],[1,2.3],[2.1,.1]])s.segment(P(u,-3.6),h,P(u,3.6),h,u?.035:.06,'#eceee9',true)
  // Malla vista desde cerca.
  if(n===2)for(let i=1;i<12;i++){const v=-3.6+i*.6;s.segment(P(1,v),2.3,P(2.1,v),.1,.012,'#c9cdc6',true);if(i<4)s.segment(P(1+i*.28,-3.6),2.3-i*.55,P(1+i*.28,3.6),2.3-i*.55,.012,'#c9cdc6',true)}
 }
 yield
}
function tope(k,v){
 const l=vias[v],a=l.at(-2),b=l.at(-1),F=orienta(b,[b[0]*2-a[0],b[1]*2-a[1]]),y=k.altura(...b)
 k.caja(F,.3,0,.34,2.5,y+.75,y+1.25,'solid','#5a4637');if(k.n)for(const s of [-.8,.8])k.caja(F,.3,s,.3,.3,y-.3,y+1.4,'solid','#4a3a2e')
}
function trastos(k,id){
 // Pilas de chatarra, la caseta de lámina y la banca techada de la cancha.
 for(const [x,z,g,m] of chatarra)if(celdaDe([x,z])===id){const F=orienta([x,z],[x+cos(g),z+sin(g)]),y=k.altura(x,z);k.caja(F,0,0,m,m*.55,y-.3,y+.55,'solid','#6b5a4c')
  if(k.n)for(let i=0;i<(k.n===2?11:4);i++){const u=(azar(i,x)-.5)*m*.7,v=(azar(i,z)-.5)*m*.34,w=.5+azar(i,7)*.9;k.caja(F,u,v,w,.35+azar(i,8)*.4,y+.5,y+.75+azar(i,9)*.7,'solid',['#8a4a36','#5d6468','#c9cac4','#74604c','#46596a'][i%5])}}
 if(id!==PATIO)return
 {const r=planta(caseta),y=k.altura(...caseta[0]);k.caja(r.F,r.u,r.v,r.w,r.d,y-.4,y+2.5,'solid','#5f6a6e',null);k.aguas(r.F,r.u,r.v,r.w,r.d,y+2.5,.5,false,'#70797c','#5f6a6e',.25,'solid')}
 {const q=banca(),r=planta(q),y=k.altura(...q[0])+.12;k.caja(r.F,r.u,r.v,r.w+.3,r.d+.3,y+2.15,y+2.27,'solid','#eef0ec');k.caja(r.F,r.u,r.d-.06,r.w,.1,y-.3,y+2.15,'solid','#dfe2dd');if(k.n){k.caja(r.F,r.u,r.d-.5,r.w-.4,.4,y+.38,y+.46,'solid','#6d7f8c');for(const u of [.1,r.w-.1])k.vara(P(r.F,u,.1),y-.2,y+2.2,.05,'#9aa09c')}}
}
function vagon(k,q){
 const [a,b]=rumbo(q),F=orienta(a,b),L=q[2]-.5,y=max(k.altura(...a),k.altura(...b))+.24,c=['#6b4030','#7a4a36','#5a4a40'][q[1]%3|0],n=k.n
 k.caja(F,L/2,0,L,2.5,y+.62,y+.95,'solid','#2c2a28');if(n===2)k.losa(k.rect(F,L/2,0,L,2.5),y+.62,'solid','#201f1e',false)
 if(q[3]===0){k.caja(F,L/2,0,L-.3,2.5,y+.95,y+3.3,'solid',c,null);k.aguas(F,L/2,0,L-.3,2.5,y+3.3,.35,true,'#4d3a30',c,.06,'solid')}
 else if(q[3]===1){for(const s of [-1,1]){k.caja(F,L/2,s*1.2,L-.3,.12,y+.95,y+2.1,'solid',c);k.caja(F,L/2+s*(L/2-.2),0,.12,2.5,y+.95,y+2.1,'solid',c)}k.caja(F,L/2,0,L-.5,2.3,y+.9,y+1.5,'solid','#4a4038')}
 else if(n)for(const u of [.24,.5,.72])k.caja(F,L*u,.1,1.7,1.9,y+.95,y+1.6+u,'solid',['#5d5a56','#7a4a36','#66605a'][round(u*4)%3])
 if(!n)return
 for(const s of [-1,1]){const f=fachada(P(F,0,s*1.25),F.ax,[F.ay[0]*s,F.ay[1]*s])
  if(q[3]===0){k.panel(f,L/2-1.1,L/2+1.1,y+1.05,y+3.05,.05,'solid','#54342a');if(n===2){for(let u=.8;u<L-.5;u+=1.25)if(Math.abs(u-L/2)>1.3)k.panel(f,u-.05,u+.05,y+.98,y+3.25,.04,'solid','#50342a');k.plano(f,[[1.2,y+1.2],[3.4,y+1.1],[3,y+2.1],[1.5,y+2.2]],.045,'solid','#8a5a40')}}
  if(n===2)for(const u of [1.5,2.9,L-2.9,L-1.5]){k.disco(f,u,y+.42,.42,-.12,'solid','#3a302b',14);k.disco(f,u,y+.42,.12,-.1,'solid','#7a6a5c',6)}}
}
function toldo(k){
 // Carpa ovalada de dos mástiles: del borde sube tensa hasta la línea entre los picos.
 const {c,a,b,g,picos:[p,q]}=carpa,n=k.n,N=n===2?32:n?18:10,y=k.altura(...c)+.1,E=[q[0]-p[0],q[1]-p[1]],l2=E[0]**2+E[1]**2
 const borde=i=>{const t=i*2*PI/N,u=cos(t)*a,v=sin(t)*b;return [c[0]+cos(g)*u-sin(g)*v,c[1]+sin(g)*u+cos(g)*v]},cima=m=>{const t=max(0,min(1,((m[0]-p[0])*E[0]+(m[1]-p[1])*E[1])/l2));return [p[0]+E[0]*t,p[1]+E[1]*t,y+8.6+3.6*Math.abs(2*t-1)**1.5]}
 const punto=(m,s)=>{const [X,Z,H]=cima(m),h=y+3.8+(H-y-3.8)*s**1.55;return [m[0]+(X-m[0])*s,h,m[1]+(Z-m[1])*s]},ref=[c[0],y-6,c[1]],cortes=n===2?[0,.45,.78,1]:n?[0,.6,1]:[0,1]
 for(let i=0;i<N;i++){
  const A=borde(i),B=borde(i+1);k.muro(A,B,y-.5,y+3.8,c,'solid',i%2?'#dedfda':'#d3d5d0')
  for(let j=1;j<cortes.length;j++){const w=[punto(A,cortes[j-1]),punto(B,cortes[j-1]),punto(B,cortes[j]),punto(A,cortes[j])],f=hypot(w[2][0]-w[3][0],w[2][2]-w[3][2])<.02?w.slice(0,3):w;k.poli('solid',i%2?'#eceee9':'#e2e5e0',f,ref)}
 }
 if(n)for(const m of [p,q]){k.tubo(m[0],m[1],[[y+11.9,1.5],[y+12.9,1.5],[y+14,.01]],n===2?8:6,'solid','#f0f1ec',PI/8);if(n===2)k.vara(m,y+13.8,y+15.4,.05,'#8d9392')}
 const r=planta(carpita),h=k.altura(...carpita[0])+.1;k.aguas(r.F,r.u,r.v,r.w,r.d,h+2.9,1.9,true,'#eceee9','#dfe1dc',.3,'solid');if(n)for(const [u,v] of [[.3,.3],[r.w-.3,.3],[r.w-.3,r.d-.3],[.3,r.d-.3],[r.w/2,.3],[r.w/2,r.d-.3]])k.vara(P(r.F,u,v),h-.2,h+3,.07,'#c9ccc8')
}
function* colegio(k,s){
 const n=k.n
 if(!n){for(const q of [entrada,asfalto])s.ground(q,.2,'#a9a9ac','road');s.ground(jardin,.18,'#c9a57c','paving')}
 else{yield* explanada(s,entrada,.2,'#a9a9ac','road');yield* explanada(s,asfalto,.2,'#a9a9ac','road');yield* explanada(s,atrio,.205,'#d9cfbd','paving');yield* explanada(s,jardin,.18,'#c9a57c','paving')}
 if(n){yield* explanada(s,[[550.6,7996],[554.4,7996],[553.6,8016],[549.4,8033.6],[546,8032.6],[550,8014]],.2,'#b9745c','pavers')
  const F=orienta([497,8033.4],[521,8036.6]);yield* cancha({...s,n:n===2?2:0,ground:(a,h,...r)=>s.ground(a,h+.05,...r),strip:(a,e,w,h,...r)=>s.strip(a,e,w,h+.05,...r)},['asfalto',caja(F,12.6,12.6,23.4,14.4)])}
 yield
 // Cobertizo gris contra la tapia.
 {const r=planta(cobertizo),e=caja(r.F,r.u,r.v,r.w,r.d).map(q=>k.altura(...q)),y=max(...e)+.1;k.caja(r.F,r.u,r.v,r.w,r.d,min(...e)-.4,y+3.6,'solid','#c9c2b0',null);k.aguas(r.F,r.u,r.v,r.w,r.d,y+3.6,1.3,false,'#878b8c','#c9c2b0',.5,'solid')
  if(n){const f=fachada(P(r.F,0,0),r.F.ay,[-r.F.ax[0],-r.F.ax[1]]),m=round(r.d/5.4);for(let i=0;i<m;i++){const t=r.d*(i+.5)/m;k.vano(f,t,y+(i%3?.9:0),i%3?2.6:1.6,i%3?1.5:2.5,.05,i%3?'#46535a':'#4a3a30','#e6dfcd','recto',i%3?'glass':'solid')}}}
}
function tapias(k,id){
 for(const [trazo,alto,color,remate] of muros){const l=partir(trazo,8);for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i];if(celdaDe([(a[0]+b[0])/2,(a[1]+b[1])/2])!==id)continue
  const F=orienta(a,b),L=hypot(b[0]-a[0],b[1]-a[1]),y=max(k.altura(...a),k.altura(...b)),z=min(k.altura(...a),k.altura(...b))-.5;k.caja(F,L/2,0,L+.04,.3,z,y+alto,'solid',color)
  if(k.n===2&&remate){k.caja(F,L/2,0,L+.04,.46,y+alto,y+alto+.15,'cement','#b9ae98');if(trazo===tapia)k.caja(F,.2,0,.42,.44,z,y+2.95,'solid','#d2c7ad')}}}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id;if(!celdasPatio.includes(id))return
 const s=tools(b,altura,T,n),k=taller(b,altura,T,n)
 // Los rieles suben lo mismo que la malla gruesa del suelo; si no, el prado los tapa donde el terreno ondula.
 const alSuelo={face:(m,p,...r)=>b.face(m,p.map(([x,y,z])=>[x,y+s.cota([x,z]),z]),...r)}
 yield* pasto(s,{[PATIO]:prado,[SUR]:pradoSur,[ESTE]:pradoEste}[id],'#93ac70');yield
 // La tierra va en color liso: el material de los pisos le pinta adoquín y el del pasto le siembra briznas.
 // Balasto y tierra apisonada bajo las vías, y la trocha que cruza hacia las bodegas.
 if(n){for(const q of deCelda(partir(trocha,7),id))yield* cinta(s,q,3.8,.146,'#a08a6c','solid')
  if(id===PATIO){yield* explanada(s,[[576,8184],[579.4,8157],[606,8158.6],[607,8141],[616,8141.4],[612,8126],[598,8133],[584,8142],[572,8150],[569,8180]],.136,'#8c7a62','solid');yield* explanada(s,[[615.8,8142],[620.4,8142.8],[618.6,8164],[616,8190.2],[607.2,8188.8],[611.4,8161.8],[614,8160]],.136,'#77716a','paving')}
  if(id===ESTE){
   yield* explanada(s,[[718.8,8013.2],[737.4,8016],[732.4,8047.5],[727.8,8080],[725.4,8097.6],[715,8096],[718,8066],[706,8058],[701,8047],[708,8034]],.136,'#a98d6d','solid')
   yield* explanada(s,[[701,8047],[706,8058],[718,8066],[715,8096],[690,8096.2],[677.2,8092.6],[676,8084],[679,8071],[690,8059]],.136,'#a99b66','grass')
   for(const q of deCelda(partir(trochaEste,7),id))yield* cinta(s,q,4.6,.146,'#b3885c','solid')}}
 if(id===ESTE)yield* pasto(s,potrero,'#a9a067')
 for(const l of vias)for(const q of deCelda(partir(l,n===2?4:n?14:40),id)){if(n)yield* cinta(s,q,3.4,.156,'#8d7d69','solid');if(n)yield* dibujarRieles(alSuelo,q,n===2?1:0);else for(let i=1;i<q.length;i++)s.strip(q[i-1],q[i],2.7,.2,'#776d60','road');yield}
 if(id!==SUR){yield* juego(k,s,id);trastos(k,id);yield}
 for(const v of topes)if(celdaDe(vias[v].at(-1))===id)tope(k,v)
 tapias(k,id);yield
 if(id===PATIO){
  for(const v of vagones)vagon(k,v);yield
  toldo(k);yield
  yield* colegio(k,s);yield
  for(const [q,h,techo,color] of bodegas){const r=planta(q),e=q.map(p=>altura(...p)),y=max(...e)+.1;k.caja(r.F,r.u,r.v,r.w,r.d,min(...e)-.5,y+h,'solid',color,null);k.aguas(r.F,r.u,r.v,r.w,r.d,y+h,r.w>14?2.6:1.5,false,techo,color,.4,'solid')
   if(n){const f=fachada(P(r.F,r.w,0),r.F.ax,[-r.F.ay[0],-r.F.ay[1]]),g=fachada(P(r.F,0,0),r.F.ay,[-r.F.ax[0],-r.F.ax[1]]);k.vano(fachada(P(r.F,0,0),r.F.ax,[-r.F.ay[0],-r.F.ay[1]]),r.w/2,y,min(4.4,r.w*.5),min(4.2,h-.8),.06,'#4d5a52','#8d8a7c');for(let u=4;u<r.d-2;u+=5.6)k.vano(g,u,y+h-1.8,2.4,.9,.05,'#46535a','#8d8a7c','recto','glass')}
   yield}
 }
 const h={...herramientas(b,altura,T),T,n};if(n)for(const L of parqueaderos)yield* dibujarLote(h,s,L,id,mats)
}
// ---------- Lo que choca ----------
const ovalo=Array.from({length:20},(_,i)=>{const t=i*2*PI/20,u=cos(t)*carpa.a,v=sin(t)*carpa.b;return [carpa.c[0]+cos(carpa.g)*u-sin(carpa.g)*v,carpa.c[1]+sin(carpa.g)*u+cos(carpa.g)*v]})
export function murosInstitucionales(id,rect){
 const tramo=(a,b,w)=>{const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;if(celdaDe([x,z])===id)rect(x,z,hypot(b[0]-a[0],b[1]-a[1]),w,atan2(b[1]-a[1],b[0]-a[0]))}
 for(const [trazo] of muros){const l=partir(trazo,8);for(let i=1;i<l.length;i++)tramo(l[i-1],l[i],.34)}
 for(const v of topes){const b=vias[v].at(-1),a=vias[v].at(-2),h=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/h,w=(b[1]-a[1])/h,c=[b[0]+u*.3,b[1]+w*.3];tramo([c[0]-w*1.25,c[1]+u*1.25],[c[0]+w*1.25,c[1]-u*1.25],.4)}
 for(const [x,z,g,m] of chatarra)if(celdaDe([x,z])===id)rect(x,z,m,m*.55,g)
 if(id!==PATIO)return
 {const [,,c,d]=banca();tramo(c,d,.3)}
 for(const v of vagones){const [a,b]=rumbo(v);tramo(a,b,2.5)}
 for(let i=0;i<20;i++)tramo(ovalo[i],ovalo[(i+1)%20],.4)
 for(const q of [cobertizo,caseta,...bodegas.map(b=>b[0])]){const r=planta(q),[x,z]=P(r.F,r.u,r.v);rect(x,z,r.w,r.d,atan2(r.F.ax[1],r.F.ax[0]))}
}
