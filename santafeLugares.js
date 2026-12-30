// Lugares sueltos de Santa Fe: plazoleta de La Rebeca, terrazas del Parque Bicentenario y senderos del Parque de la Independencia,
// iglesia de Jesucristo Obrero y parque de La Perseverancia, centro comercial San Martín, y en el Parque Nacional las canchas de
// polvo de ladrillo, las areneras, las plazoletas redondas y el mapa de Colombia. Medidos sobre la aérea y las huellas de Catastro.
import {herramientas,borde,desde,entre,centro,horario} from './nacional.js'
import {dibujarParques} from './parques.js'
import {palabra} from './casasSantafe.js'
const {hypot,atan2,cos,sin,PI,floor,round,ceil,max,min,abs}=Math
const LAD='ladrilloFoto',CON='concretoFoto'
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256),largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
export function dentro(g,x,z){let s=false;for(let i=0,j=g.length-1;i<g.length;j=i++){const [a,c]=g[i],[e,h]=g[j];if((c>z)!==(h>z)&&x<(e-a)*(z-c)/(h-c)+a)s=!s}return s}
const ronda=([x,z],r,n=16,g=0)=>Array.from({length:n},(_,i)=>[x+r*cos(g+i*2*PI/n),z+r*sin(g+i*2*PI/n)])
const franja=(l,w)=>l.slice(1).map((c,i)=>{const a=l[i],k=largo(a,c)||1,u=(c[0]-a[0])/k,v=(c[1]-a[1])/k,x=w/2,e=i||l.length>2?x*.45:0;return [[a[0]-u*e+v*x,a[1]-v*e-u*x],[c[0]+u*e+v*x,c[1]+v*e-u*x],[c[0]+u*e-v*x,c[1]+v*e+u*x],[a[0]-u*e-v*x,a[1]-v*e+u*x]]})
const recorte=(p,id)=>{const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p;for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[entre(a,b,v/(v-w))]:[])]});return q.length>2?q:null}
// ---------- Sitios ----------
const rebeca=[1435.9,7339],plazoleta=[[1416,7309],[1432,7320.5],[1470.5,7340],[1479.5,7353.5],[1450,7363.5],[1412,7364],[1410.5,7356],[1415.5,7332]]
export const independencia=[[1690,7330],[1728,7212],[1790,7222],[1845,7215],[1885,7225],[1896,7290],[1850,7318],[1800,7330],[1765,7345],[1720,7332]]
// Terrazas de ladrillo del Bicentenario, escalonadas sobre la 26.
const terrazas=[[[1650.5,7333],[1661,7327],[1674,7350],[1690,7378],[1663,7383]],[[1679,7330],[1697.5,7335],[1712,7366],[1692,7378]],[[1704,7352],[1726,7342],[1734,7358],[1712,7369]],[[1720,7366],[1743.5,7350],[1752,7369],[1729,7384]],[[1738,7374],[1766,7354],[1775,7371],[1748,7392]],[[1754,7386],[1772,7371.5],[1793,7376],[1764,7403]]]
const iglesia={nave:[[1866,6460.3],[1898.5,6455],[1902.6,6477.8],[1870,6483.4]],casa:[[1870,6483.6],[1902.7,6478],[1904.6,6486.6],[1870.7,6493.7]]},PRED_IGLESIA=2070939267
const cancha=[[1832,6481.3],[1858,6476.5],[1861,6492.5],[1835,6497.3]],gaitan=[1837,6512]
const mall=[[1441,6485.6],[1464.7,6481.9],[1464.9,6483.4],[1504.9,6478.7],[1508.6,6512.8],[1479.2,6516.2],[1479.1,6529.2],[1446.7,6530.4]],PRED_MALL=2220353164
const tenis=[[[1398.2,5622.7],[1417.6,5620.4],[1421.8,5656.3],[1402.3,5658.6]],[[1417.6,5620.4],[1434.3,5618.4],[1438.3,5654.4],[1421.8,5656.3]],[[1436.5,5618.2],[1452.8,5616.4],[1456.6,5652.4],[1440,5654.2]],[[1455,5622.4],[1471.7,5620.5],[1475.5,5654],[1458.6,5656]],[[1471.7,5620.5],[1486.5,5618.6],[1490.4,5652.2],[1475.5,5654]],[[1486.5,5618.6],[1502.5,5616.7],[1506.4,5650.4],[1490.4,5652.2]],[[1589.9,5981.5],[1612.6,5971.4],[1622.6,5993.9],[1600,6004]],[[1612.6,5971.4],[1634.5,5961.8],[1644.5,5983.6],[1622.6,5993.9]]]
const areneras=[[1775.4,5824.1,6.5],[1798.9,5820.5,6],[1778.6,5846.7,5.5],[1809,5849,6.8]],redondas=[[1731.6,5730.3,6.5],[1725.1,5750.5,4.6],[1739,5748,4.4],[1753,5762,5.5]],mapa=[1812.5,5884.5]
const juegos=areneras.flatMap(([x,z,r],i)=>[['juego',x-1.6,z-1,i*1.4,i],...(i%2?[['gym',x+2.8,z+2,i,1]]:[])]),muebles=[...juegos,...redondas.flatMap(([x,z,r],i)=>[0,1,2].map(j=>['banca',x+(r-.9)*cos(j*2.1+i),z+(r-.9)*sin(j*2.1+i),j*2.1+i+PI/2,j]))]
// Patio de la plaza de mercado de La Perseverancia: mesas con parasol donde se almuerza.
const mesas=[[1744.5,6658.5],[1749,6659.8],[1753.5,6658.4],[1745,6664],[1749.6,6665],[1754,6663.6]],patio=[[1740.5,6656],[1757.3,6653.2],[1759.8,6667.5],[1743,6670.3]]
const pisos=[patio,plazoleta,...terrazas,...redondas.map(([x,z,r])=>ronda([x,z],r))]
export const celdasLugares=['5_29','6_22','6_23','6_24','6_26','6_29','7_23','7_26','7_29'].filter(id=>[rebeca,iglesia.nave[0],[1878,6474],mall[0],mall[4],mapa,...plazoleta,...terrazas.flat(),...independencia,...tenis.map(centro),...redondas,...areneras].some(p=>celdaDe(p)===id))
const mias=new Set(celdasLugares)
// Árboles nuevos: urapanes y palmas de la plazoleta y las terrazas.
const nuevos=[[1420,7350,11,4],[1424,7356,10,3],[1462,7350,6,1],[1456,7356,6,1],[1664,7352,9,6],[1684,7352,8,2],[1700,7345,9,3],[1722,7352,8,4],[1757,7366,8,2],[1768,7388,9,3],[1851,6503,9,4],[1862,6508,10,3],[1876,6509,11,5],[1890,6506,10,4]]
let macizos
const choques=()=>{if(!macizos){macizos=[];for(const id of celdasLugares)murosInstitucionales(id,(...m)=>macizos.push(m))}return macizos}
const estorba=(x,z,r=.5)=>choques().some(([X,Z,w,h,a])=>{const u=cos(a),v=sin(a),s=(x-X)*u+(z-Z)*v,t=(z-Z)*u-(x-X)*v;return abs(s)<w/2+r&&abs(t)<h/2+r})
export const sustituye=id=>id===PRED_MALL||id===PRED_IGLESIA
export const huellasCentro=id=>id===PRED_IGLESIA?[iglesia.nave,iglesia.casa]:id===PRED_MALL?[mall]:undefined
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.santafeLugares)return
 d.santafeLugares=true
 // Los senderos de La Independencia se hundían en la ladera. Se dibujan aquí, en ladrillo y con triángulos cortos que siguen el
 // terreno, igual que las terrazas y la plazoleta; al mapa le queda sólo el contorno.
 const mios=d.pisosLugares=[],quedan=[]
 for(const z of d[2]){
  const fuera=!(z[0]>=6&&z[0]<=8)||z[1].filter(p=>dentro(independencia,...p)||dentro(plazoleta,...p)||terrazas.some(t=>dentro(t,...p))).length<z[1].length*.6
  if(fuera)quedan.push(z);else if(!z[1].every(p=>dentro(plazoleta,...p)))mios.push(...franja(z[1],2.3).map(f=>recorte(f,id)).filter(Boolean))
 }
 for(const p of pisos){const q=recorte(p,id);if(q)mios.push(q)}
 d[2]=quedan;for(const q of mios)d[2].push([5,horario(q).map(v=>[...v]),'mapa'])
 d[2]=d[2].filter(z=>!(z[0]===4&&tenis.some(t=>dentro(t,...centro(z[1])))))
 const libres=[...tenis,...areneras.map(([x,z,r])=>ronda([x,z],r)),ronda(mapa,12),ronda(rebeca,9),iglesia.nave,iglesia.casa]
 d[3]=d[3].filter(([x,z])=>!libres.some(p=>dentro(p,x,z))&&!estorba(x,z))
 for(const a of nuevos)if(celdaDe(a)===id&&!estorba(a[0],a[1])&&d[3].every(p=>hypot(p[0]-a[0],p[1]-a[1])>3))d[3].push([...a])
}
const cruza=(rect,[a,b],w)=>rect((a[0]+b[0])/2,(a[1]+b[1])/2,largo(a,b),w,atan2(b[1]-a[1],b[0]-a[0]))
const abierta=[1844,6495.6]// entrada de la cancha
const rejaCancha=cancha.flatMap((a,i)=>{const b=cancha[(i+1)%4],n=max(1,round(largo(a,b)/4));return Array.from({length:n},(_,j)=>[entre(a,b,j/n),entre(a,b,(j+1)/n)])}).filter(([a,b])=>largo(entre(a,b,.5),abierta)>2.2)
const mallas=[...tenis.slice(0,6).flatMap(t=>[[t[0],t[1]],[t[2],t[3]]]),[tenis[0][3],tenis[0][0]],[tenis[5][1],tenis[5][2]],[tenis[6][3],tenis[6][0]],[tenis[7][1],tenis[7][2]],[tenis[6][0],tenis[6][1]],[tenis[7][0],tenis[7][1]]].map(([a,b],i)=>i===3?[a,entre(a,b,.7)]:[a,b])
export function murosInstitucionales(id,rect){
 if(!mias.has(id))return
 const aqui=p=>celdaDe(p)===id
 if(aqui(rebeca))for(let i=0;i<8;i++){const p=ronda(rebeca,7.6,8,PI/8),a=p[i],b=p[(i+1)%8];cruza(rect,[a,b],.7)}
 for(const p of [...rejaCancha,...mallas])if(aqui(entre(...p,.5)))cruza(rect,p,.15)
 for(const t of tenis){const a=entre(t[0],t[3],.5),b=entre(t[1],t[2],.5);if(aqui(entre(a,b,.5)))cruza(rect,[entre(a,b,.08),entre(a,b,.92)],.12)}
 if(aqui(gaitan))rect(...gaitan,1.5,1.5,-.2)
 if(aqui(mapa))rect(...mapa,17,13,-.45)
 for(const [t,x,z,a] of juegos)if(aqui([x,z]))rect(x,z,t==='juego'?1.6:1.2,t==='juego'?3:.8,a)
 for(const [x,z] of redondas)if(aqui([x,z]))rect(x,z,2,2,0)
 for(const p of mesas)if(aqui(p))rect(...p,1.5,1.5,.78)
}
// Contorno de Colombia en un cuadro de 10 por 12, con el norte arriba.
const COLOMBIA=[[2.9,11.2],[4.3,11],[5.2,11.9],[6,11.7],[5.3,10.6],[5.5,9.2],[6.6,8.5],[8.2,8.4],[8.9,7.6],[8.6,6.4],[9,5.4],[7.7,5.1],[7.6,4.2],[7.9,2.2],[7.3,0],[6.9,.2],[7,1.6],[5.6,1.9],[4.6,2.2],[3.6,3.2],[2.3,3.8],[1.1,4.5],[.4,5.1],[1.3,6.2],[1.5,7.4],[1.2,8.6],[1.6,9.5],[2.3,10.2]]
export function* dibujar(b,t,n,d,altura,T){
 if(!mias.has(t.id))return
 const k={...herramientas(b,altura,T),n},{punto}=k,aqui=p=>celdaDe(p)===t.id
 const caja=(e,u,v,s,w,y,h,c,tc=c,m='solid')=>k.prisma(horario([desde(e,u,s),desde(e,v,s),desde(e,v,w),desde(e,u,w)]),y,h,c,tc,m)
 // Lámina que sigue el terreno, en triángulos cortos; ocre, arena o agua.
 function* suelo(p,h,m,c,paso=n===2?6:14){
  const cola=T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(...q)),[]).map(f=>f.map(i=>p[i]));let i=0
  while(cola.length){const f=cola.pop(),l=f.map((a,j)=>largo(a,f[(j+1)%3])),j=l.indexOf(max(...l));if(l[j]>paso){const a=f[j],q=f[(j+1)%3],d=f[(j+2)%3],o=entre(a,q,.5);cola.push([a,o,d],[o,q,d]);continue}
   if((f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0])>0)f.reverse();b.face(m,f.map(q=>[q[0],h,q[1]]),c,f.flatMap(q=>[q[0]/3,q[1]/3]));if(++i%60===0)yield}
 }
 const malla=(a,c,h,color='#3f6b52')=>{// Reja de eslabón: postes, dos largueros y diagonales finas.
  if(!n)return;const e=borde(a,c),m=max(1,round(e.largo/3));for(let i=0;i<=m;i++){const o=desde(e,e.largo*i/m);k.b.rod('solid',parseInt(color.slice(1),16),punto(o,altura(...o)),punto(o,altura(...o)+h),.04,.04,4)}
  for(const y of [.15,h/2,h])b.rod('solid',parseInt(color.slice(1),16),punto(a,altura(...a)+y),punto(c,altura(...c)+y),.025,.025,3)
  if(n===2){const p=ceil(e.largo/1.5);for(let i=0;i<p;i++)for(const s of [0,1]){const A=desde(e,e.largo*(i+s)/p),B=desde(e,e.largo*(i+1-s)/p);b.rod('solid',0x8a9a90,punto(A,altura(...A)+.15),punto(B,altura(...B)+h),.009,.009,3)}}}
 for(const q of d.pisosLugares??[]){yield* suelo(horario(q),n===2?.2:n?.3:.45,'pavers','#c4bdb4',n===2?3.2:n?8:16);yield}
 // --- La Rebeca ---
 if(aqui(rebeca)){
  const y=altura(...rebeca)+.16;k.prisma(horario(ronda(rebeca,8,n===2?24:12)),y-.6,1.05,'#c9c3b4','#d8d2c4');yield
  if(n){k.piso(horario(ronda(rebeca,7.45,n===2?24:12)),'#4b6f63',()=>y+.47,'glass');for(let i=0;i<9;i++){const a=i*2.4,r=1+1.2*azar(i,3),o=[rebeca[0]+r*cos(a),rebeca[1]+r*sin(a)],w=.5+.5*azar(i,5);k.prisma(horario(ronda(o,w,6,i)),y,.45+.5*azar(i,9),['#8f8b80','#a29d90','#7d7a70'][i%3])}yield* mujer(b,punto,rebeca,y+.75,n)}
  else k.prisma(horario(ronda(rebeca,.7,6)),y,2.4,'#ece8dd')
  yield
 }
 // --- Jesucristo Obrero ---
 if(aqui([1884,6470])){
  const p=horario(iglesia.nave),q=horario(iglesia.casa),y=min(...p.map(v=>altura(...v)))-.6,Y=max(...p.map(v=>altura(...v)))+.15,h=8.2
  k.prisma(q,y,Y-y+6.2,'#c9c0ad','#8a857a',n?CON:'solid');yield
  const [A,B,C,D]=iglesia.nave,m0=entre(A,D,.5),m1=entre(B,C,.5),P=(o,v)=>punto(o,v);k.prisma(p,y,Y-y+h,'#d6cdb9','#6f6a62',n?CON:'solid')
  for(const [a,c] of [[A,B],[C,D]]){const r=[P(a,Y+h-.1),P(c,Y+h-.1),P(c===B?m1:m0,Y+h+3.4),P(a===A?m0:m1,Y+h+3.4)],[[x0,,z0],[x1,,z1],[x2,,z2]]=r,up=(z1-z0)*(x2-x0)-(x1-x0)*(z2-z0)>0;b.face('solid',up?r:r.reverse(),'#5d5a55')}
  // Frente al occidente: remate en gradas con la cruz, puerta y vitral; la culata del oriente, lisa.
  const f=borde(A,D),g=largo(desde(f,f.largo/2,1),centro(p))>largo(desde(f,f.largo/2,-1),centro(p))?f:borde(D,A),L=g.largo
  for(const [w,a] of [[L/2+.2,h+.6],[7.6,h+2],[5,h+3.4],[2.6,h+4.8]])caja(g,L/2-w,L/2+w,-.5,.12,Y+h-.6,a-h+.6,'#d6cdb9');yield
  {const e=borde(B,C),l=[P(B,Y+h),P(C,Y+h),P(m1,Y+h+3.3)];b.face('solid',l,'#d6cdb9');b.face('solid',[...l].reverse(),'#d6cdb9')}
  if(n){k.paño(g,L/2-1.4,L/2+1.4,Y,3.3,'#5a3a28','solid',.14);k.paño(g,L/2-1.9,L/2+1.9,Y+3.3,.35,'#cfc8b6','solid',.4);k.paño(g,L/2-1,L/2+1,Y+5,4.6,'#3f5a74','glass',.14)
   if(n===2){for(const [u,v,w,c] of [[-.05,5,.1,'#ece7da'],[-1,7.2,2,'#ece7da']])k.paño(g,L/2+u,L/2+u+w,Y+v,u<-.5?.1:4.6,c,'solid',.17);for(const s of [-1,1]){k.paño(g,L/2+s*6-.35,L/2+s*6+.35,Y,h+.4,'#d9d3c4','solid',.3);k.paño(g,L/2+s*3.8-.5,L/2+s*3.8+.5,Y+3.2,2.6,'#4a5a60','glass',.14)}}
   const o=desde(g,L/2,-.2);k.rod(o,o,Y+h+4.7,Y+h+7.2,.1,'#f1eee4');k.rod(desde(g,L/2-.7,-.2),desde(g,L/2+.7,-.2),Y+h+6.3,Y+h+6.3,.1,'#f1eee4')
   for(const [a,c] of [[A,B],[D,C]]){const e=borde(a,c),w=largo(desde(e,e.largo/2,1),centro(p))>largo(desde(e,e.largo/2,-1),centro(p))?e:borde(c,a);if(w.a===undefined)continue;for(let i=0;i<6;i++)k.paño(w,(i+.35)*w.largo/6,(i+.65)*w.largo/6,Y+3.6,3,'#4a5a60','glass',.05)}
   for(let i=0;i<4;i++){const e=borde(q[i],q[(i+1)%4]);if(e.largo>9)for(let j=0;j<(n===2?6:3);j++)for(const v of [1.1,4])k.paño(e,(j+.25)*e.largo/(n===2?6:3),(j+.75)*e.largo/(n===2?6:3),Y+v,1.4,'#4a5a60','glass',.05)}}
  yield
 }
 for(const [a,c] of rejaCancha)if(aqui(entre(a,c,.5)))malla(a,c,3.6)
 yield
 if(aqui(gaitan)){const y=altura(...gaitan)+.16;k.prisma(horario(ronda(gaitan,.95,4,.6)),y-.4,.7,'#8a4a34','#9a5a40');k.prisma(horario(ronda(gaitan,.6,4,.6)),y+.3,1.5,'#d9d3c4');if(n){const N=n===2?9:5,G=(a,r,v,s)=>b.rod('solid',0x4a4038,punto(gaitan,y+a),punto(gaitan,y+r),v,s,N);G(1.8,2.15,.34,.42);G(2.15,2.45,.4,.13);G(2.4,2.62,.13,.15);G(2.6,2.84,.17,.19);G(2.84,3,.19,.08)}yield}
 for(const [i,p] of mesas.entries())if(aqui(p)&&n){const y=altura(...p)+.21,c=['#b8432f','#d0a14e','#3f7a63','#ece6d6'][i%4];k.prisma(horario(ronda(p,.5,n===2?10:6)),y+.72,.05,'#a87a4a');b.rod('solid',0x5a5f60,punto(p,y),punto(p,y+2.35),.03,.03,4);const r=ronda(p,1.35,8,.39);for(let j=0;j<8;j++){const t=[punto(r[j],y+2.05),punto(r[(j+1)%8],y+2.05),punto(p,y+2.5)];b.face('solid',t,j%2?'#ece6d6':c);b.face('solid',[...t].reverse(),j%2?'#d8d0be':c)}
  if(n===2)for(let j=0;j<4;j++){const o=ronda(p,.95,4,.78)[j];b.rod('solid',0x8a5a34,punto(o,y),punto(o,y+.46),.17,.17,6)}yield}
 // --- Centro comercial San Martín ---
 if(aqui([1470,6505])){
  const p=horario(mall),y=min(...p.map(v=>altura(...v)))-.5,Y=altura(1443,6508)+.15,h=11.5;k.prisma(p,y,Y-y+h,'#a86a4e','#3f6a62',n?LAD:'solid');yield
  if(n)for(let i=0;i<p.length;i++){const e=borde(p[i],p[(i+1)%p.length]);if(e.largo<8)continue
   const frente=desde(e,e.largo/2)[0]<1446,m=max(1,round(e.largo/(n===2?4.6:9))),w=e.largo/m
   k.paño(e,0,e.largo,Y+3.9,.5,'#d8cfbe','solid',.12);k.paño(e,0,e.largo,Y+h-.6,.6,'#d8cfbe','solid',.12)
   for(let j=0;j<m;j++){k.paño(e,j*w+.35,(j+1)*w-.35,Y+.25,3.3,'#34454c','glass',.05);for(const v of [4.9,8])k.paño(e,j*w+.6,(j+1)*w-.6,Y+v,2.1,'#40525a','glass',.05);if(n===2){k.paño(e,j*w-.3+(j?0:.3),j*w+.3,Y,h-.6,'#955a42',LAD,.16);k.paño(e,(j+.5)*w-.04,(j+.5)*w+.04,Y+.25,3.3,'#c9c4b8','solid',.08)}}
   if(frente){const c=e.largo/2;caja(e,c-4.6,c+4.6,0,1.6,Y+3.6,.3,'#d8cfbe');k.paño(e,c-5.4,c+5.4,Y+4.45,1.35,'#7b2d2a','solid',.2);if(n===2){const {ancho,trazos}=palabra('SAN MARTÍN'),H=min(.85,9.6/ancho);for(const q of trazos)b.face('solid',q.map(([a,v])=>punto(desde(e,c-a*H,.23),Y+4.7+v*H)),'#f1ece0')}}
   yield}
 }
 // --- Parque Nacional ---
 for(const [i,c] of tenis.entries()){
  if(!aqui(centro(c)))continue
  yield* suelo(horario(c),.2,n?'old':'solid','#c4683f');if(!n)continue
  const [A,B,C,D]=c,P=(u,v)=>entre(entre(A,B,u),entre(D,C,u),v),raya=(a,q,w=.07)=>{const e=borde(a,q),m=max(1,round(e.largo/6));for(let j=0;j<m;j++){const l=[desde(e,e.largo*j/m,-w),desde(e,e.largo*j/m,w),desde(e,e.largo*(j+1)/m,w),desde(e,e.largo*(j+1)/m,-w)],r=horario(l);k.piso(r,'#f0ebe0',q2=>altura(...q2)+.225)}}
  // A lo largo va de A a D: fondo a fondo.
  for(const [a,q] of [[P(.2,.16),P(.2,.84)],[P(.8,.16),P(.8,.84)],[P(.2,.16),P(.8,.16)],[P(.2,.84),P(.8,.84)],[P(.27,.33),P(.73,.33)],[P(.27,.67),P(.73,.67)],[P(.5,.33),P(.5,.67)],[P(.27,.16),P(.27,.84)],[P(.73,.16),P(.73,.84)]])raya(a,q,n===2?.05:.09)
  const a=P(.1,.5),q=P(.9,.5),y=altura(...centro(c))+.2;for(const o of [a,q])b.rod('solid',0x3f5a4a,punto(o,y-.2),punto(o,y+1.05),.05,.05,5);{const e=borde(a,q);for(const s of [e,borde(q,a)]){k.paño(s,0,s.largo,y+.86,.08,'#f1eee4');k.paño(s,0,s.largo,y+.08,.03,'#22302a');if(n===2)for(let j=1;j<6;j++)k.paño(s,0,s.largo,y+.08+j*.14,.012,'#22302a')}}
  if(i===3||i===6)yield* silla(b,punto,P(.04,.52),y,k)
  yield
 }
 for(const [a,c] of mallas)if(aqui(entre(a,c,.5)))malla(a,c,3)
 for(const [x,z,r] of areneras){if(!aqui([x,z]))continue;yield* suelo(horario(ronda([x,z],r,18)),.2,n?'old':'solid','#d9c596');if(n){const p=ronda([x,z],r+.1,n===2?18:10);for(let i=0;i<p.length;i++){const e=borde(p[i],p[(i+1)%p.length]),y=altura(...p[i]);caja(e,0,e.largo,-.12,.12,y-.2,.5,'#a5533c','#b8654a')}
  if(n===2)yield* columpio(k,[x+r*.42,z-r*.5],azar(x,z)*3)}yield}
 for(const [x,z,r] of redondas){if(!aqui([x,z])||!n)continue;const y=altura(x,z)+.17;k.prisma(horario(ronda([x,z],1.35,12)),y-.3,.75,'#a5533c','#5a4634');for(let i=0;i<(n===2?9:4);i++){const a=i*2.4,q=.35+.6*azar(x+i,z),o=[x+q*cos(a),z+q*sin(a)];b.rod('solid',[0x4f7a3a,0x5f8a44,0x3f6a34][i%3],punto(o,y+.4),punto(o,y+.95+.4*azar(i,x)),.34,.1,6)}yield}
 {const lista=muebles.filter(([,x,z])=>aqui([x,z]));if(lista.length)yield* dibujarParques(b,t.id,n,altura,lista)}
 // Mapa de Colombia en relieve, dentro de su estanque.
 if(aqui(mapa)){
  const a=-.45,u=cos(a),v=sin(a),Q=(s,w)=>[mapa[0]+u*s-v*w,mapa[1]+v*s+u*w],y=altura(...mapa)+.16,R=(s,w)=>horario([Q(-s,-w),Q(s,-w),Q(s,w),Q(-s,w)])
  k.prisma(R(8.5,6.5),y-1.4,1.85,'#bdb8ac','#cfcabd');if(n){k.piso(R(8,6),'#3f7f96',()=>y+.47,'glass')
   const g=horario(COLOMBIA.map(([p,q])=>Q((q-6)*1.08,(p-4.8)*1.08)));k.prisma(g,y+.4,.32,'#7a6a4a','#6f9350')
   if(n===2)for(const [p,q,r,h,c] of [[3.2,7.6,.75,.5,'#8a7a55'],[2.9,6.4,.7,.6,'#8f7f5a'],[4,8.6,.6,.45,'#8a7a55'],[4.4,7.4,.62,.7,'#97876a'],[4.9,8.3,.6,.62,'#97876a'],[3.6,5.6,.7,.55,'#8a7a55'],[2.6,5,.6,.6,'#8f7f5a'],[4.2,10.6,.42,.75,'#e9ebe6'],[2.3,7.6,.45,.4,'#7f7050']]){const o=Q((q-6)*1.08,(p-4.8)*1.08);b.rod('solid',parseInt(c.slice(1),16),punto(o,y+.7),punto(o,y+.72+h),r,.08,7)}}
  yield}
}
/** La Rebeca: mujer arrodillada en mármol que recoge agua con un cuenco. */
function* mujer(b,punto,[x,z],y,n){
 const a=2.5,u=cos(a),v=sin(a),Q=(s,t,h)=>punto([x+u*s-v*t,z+v*s+u*t],y+h),N=n===2?9:5,R=(p,q,r,s=r)=>b.rod('solid',0xf0ede4,Q(...p),Q(...q),r,s,N)
 R([-.05,.16,.12],[-.62,.17,.1],.13,.09);R([-.05,.16,.12],[-.3,.16,.62],.15,.19);R([.42,-.16,.02],[.4,-.16,.6],.09,.12);R([.4,-.16,.6],[-.25,-.14,.66],.13,.19)
 R([-.28,0,.6],[-.2,0,.95],.27,.2);R([-.2,0,.95],[.06,0,1.36],.2,.25);R([.06,0,1.36],[.13,0,1.5],.24,.08);R([.13,0,1.48],[.2,.02,1.62],.07,.08);yield
 R([.2,.02,1.6],[.27,.03,1.78],.12,.13);R([.27,.03,1.78],[.29,.03,1.88],.13,.06);R([.13,.03,1.8],[.02,.03,1.7],.09,.05)
 R([.08,.25,1.36],[.3,.32,1],.08,.065);R([.3,.32,1],[.62,.12,.82],.065,.05);R([.08,-.25,1.36],[.36,-.33,1.04],.08,.065);R([.36,-.33,1.04],[.62,-.06,.84],.065,.05)
 b.rod('solid',0xddd8ca,Q(.68,.03,.74),Q(.68,.03,.88),.09,.19,N)
}
function* silla(b,punto,o,y,k){// Silla del juez.
 for(const [s,t] of [[-.35,-.3],[.35,-.3],[-.35,.3],[.35,.3]])b.rod('solid',0xe6e3da,punto([o[0]+s,o[1]+t],y),punto([o[0]+s*.7,o[1]+t*.7],y+1.7),.03,.03,4)
 k.prisma(horario([[o[0]-.32,o[1]-.28],[o[0]+.32,o[1]-.28],[o[0]+.32,o[1]+.28],[o[0]-.32,o[1]+.28]]),y+1.7,.07,'#3f6b52');yield
}
function* columpio({b,punto,altura},[x,z],a){
 const u=cos(a),v=sin(a),y=altura(x,z)+.2,Q=(s,t,h)=>punto([x+u*s-v*t,z+v*s+u*t],y+h),R=(p,q,r,c)=>b.rod('solid',c,Q(...p),Q(...q),r,r,5)
 for(const s of [-1.5,1.5])for(const t of [-.7,.7])R([s,t,0],[s,0,2.2],.045,0xc9782f);R([-1.55,0,2.2],[1.55,0,2.2],.05,0x3f6a9c)
 for(const s of [-.75,.75]){for(const d of [-.2,.2])R([s+d,0,2.2],[s+d,.05,.55],.012,0x777c7c);R([s-.24,.05,.55],[s+.24,.05,.55],.05,0x2e3234)}yield
}
