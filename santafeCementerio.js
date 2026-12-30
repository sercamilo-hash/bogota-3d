// Cementerio Central: portada y muro de la Calle 26, elipse con su galería, galerías rectas, capilla y calles de mausoleos.
// Al otro lado de la calle, los columbarios con las siluetas de los cargueros, el Centro de Memoria con su monolito y sus dos
// espejos de agua, el parque El Renacimiento, y los cementerios Alemán y Británico.
// Plano: imagen aérea y huellas de Catastro (source/santafe/cementerio.mjs). Las inscripciones no se copian: las lápidas van lisas.
import {herramientas,borde,desde,entre,centro,horario} from './nacional.js'
import {palabra} from './casasSantafe.js'
import {lindero,elipse,galerias,capilla,senderos,rumbos,afuera,filas} from './santafeCementerioDatos.js'
const {hypot,atan2,cos,sin,PI,floor,round,ceil,max,min,abs}=Math
const CRE='#e9dfc6',LAD='#a5533c',CAL='#efeadd',TEJA='#9c4f38',PIEDRA=['#cfcabd','#bdb8ac','#dcd8cc','#a9a69c','#c9bda6','#e6e2d6','#8f8f8a','#d6cbb4']
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export function dentro(g,x,z){let s=false;for(let i=0,j=g.length-1;i<g.length;j=i++){const [a,c]=g[i],[e,h]=g[j];if((c>z)!==(h>z)&&x<(e-a)*(z-c)/(h-c)+a)s=!s}return s}
const largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
// ---------- Plano ----------
const C=[891,7105],hacia=(p,d)=>{const l=largo(p,C);return [p[0]+(C[0]-p[0])/l*d,p[1]+(C[1]-p[1])/l*d]}
// Contornos: columbarios y Centro de Memoria, Renacimiento, Alemán y Británico.
const globoB=[[586,6874],[812,6945],[785,6940],[667,7143],[660,7141],[484,7054],[444,7028],[560,6890]]
const renacimiento=[[545,6842],[508,6831],[513,6821],[507,6792],[499,6788],[451,6762],[430,6795],[398,6844],[444,6873],[366,6991],[392,7008],[455,6900],[560,6860]]
export const contornos={central:lindero,globoB:[[586,6874],[752,6934],[782,6941],[667,7143],[484,7054],[460,7037]],renacimiento:[[507,6830],[541,6848],[547,6842],[582,6861],[585,6868],[456,7034],[366,6991],[444,6873]],aleman:[[451,6763],[499,6788],[507,6792],[513,6821],[507,6830],[444,6873],[398,6844],[431,6793]],britanico:[[1012,7155],[1048,7166],[1021,7244],[990,7243],[973,7243],[960,7290],[981,7232]]}
const cajas=Object.values(contornos)
export const enSitio=(x,z)=>x>360&&x<1080&&z>6755&&z<7310&&cajas.some(g=>dentro(g,x,z))
// Naves de los columbarios: [centro del lado, centro del otro, ancho], de la huella de Catastro.
export const columbarios=[[[677,6899.7],[611.6,7019.1]],[[692.7,6907.3],[626.9,7027.1]],[[707.6,6915.8],[642,7034.6]],[[723,6923.2],[657.1,7042.6]]]
const portal=[929,7029.5],frentePortal=borde([943,7036],[915,7022])// mira a la Calle 26
export const monolito=[[581.8,6937],[585.5,6931.1],[607.5,6944.9],[603.7,6950.9]]
const espejos=[[[569,6951],[578,6956],[550,7001],[541,6996]],[[592,6963],[601,6968],[574,7012],[565,7007]]]
// Muros: [puntos, alto, estilo].
export const muros=[
 [[[787,6941],[917.6,7008.8]],3.1,'rombos'],[[[951.1,7026.3],[1073.9,7088.4]],3.1,'rombos'],[[[917.6,7008.8],[915.4,7021]],3.1,'cal'],[[[951.1,7026.3],[943.2,7035.4]],3.1,'cal'],
 [[[787,6941],[711.5,7067.5]],2.9,'cal'],[[[707.5,7074],[665.5,7151.5],[674,7159],[799.5,7224.5],[951,7301]],2.9,'cal'],
 [[[1073.9,7088.4],[1049.6,7161.7],[1008,7149]],2.9,'cal'],
 [[[451,6763],[431,6793],[398,6844],[444,6873],[507,6830],[513,6821]],2.7,'ladrillo'],[[[499,6788],[451,6763]],2.7,'ladrillo'],
 [[[1048,7166],[1021,7244],[973,7243]],2.8,'cal']
]
const reja=[[[667,7141],[779,6942]],[[609,6884],[752,6934]]]
const tramos=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,round(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[entre(a,q,j/n),entre(a,q,(j+1)/n)])})
const muretes=muros.flatMap(([l,h,e])=>tramos(l,7).map(p=>({p,h,e}))),rejas=reja.flatMap(l=>tramos(l,6))
// La elipse se abre en la portada y en la capilla.
const anillo=elipse.slice(0,-1).map((p,i)=>[p,elipse[i+1]]).flatMap(q=>tramos(q,11)).filter(([a,b])=>{const m=entre(a,b,.5);return largo(hacia(m,6),capilla[1])>8.5})
// ---------- Pisos ----------
const franja=(l,w)=>l.slice(1).map((c,i)=>{const a=l[i],k=largo(a,c)||1,u=(c[0]-a[0])/k,v=(c[1]-a[1])/k,x=w/2;return [[a[0]-u*x*.4+v*x,a[1]-v*x*.4-u*x],[c[0]+u*x*.4+v*x,c[1]+v*x*.4-u*x],[c[0]+u*x*.4-v*x,c[1]+v*x*.4+u*x],[a[0]-u*x*.4-v*x,a[1]-v*x*.4+u*x]]})
const ladrillos=[...senderos.flatMap(s=>franja(s.slice(0,-1),s.at(-1))),...anillo.map(([a,b])=>[a,b,hacia(b,-5),hacia(a,-5)]),
 [[912,7018],[946,7033],[938,7052],[904,7036]],
 // Renacimiento: alameda desde la 26, plaza redonda y plazoleta de la esquina.
 ...franja([[575,6874],[486,6925],[428,6985]],15),Array.from({length:18},(_,i)=>[416+31*cos(i*PI/9),6985+25*sin(i*PI/9)]),[[541,6850],[582,6862],[584,6870],[566,6894],[540,6878]],
 ...franja([[560,6896],[540,6925],[505,6965],[470,7005]],3),...franja([[520,6858],[480,6890],[452,6915]],3)]
const recorte=(p,id)=>{const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p;for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[entre(a,b,v/(v-w))]:[])]});return q.length>2?q:null}
// ---------- Árboles ----------
const cipreses=[];{
 // Los pinos y cipreses de la elipse y los que bordean las calles, donde los muestra la aérea.
 for(const [x,z,h] of [[848,7072,13],[856,7062,12],[842,7090,14],[838,7104,13],[846,7128,15],[852,7138,14],[868,7168,15],[882,7170,16],[874,7160,13],[905,7040,12],[916,7052,11],[940,7122,11],[930,7082,9],[803,7118,14],[797,7108,13],[806,7126,12],[869,7204,15],[858,7196,14],[878,7212,13],[843,7222,14],[850,7232,13],[934,7186,12],[826,6986,13],[834,6992,12]])cipreses.push([x,z,h,7])
 for(const s of [0,1,3,7])for(const [a,b] of tramos(senderos[s].slice(0,-1),9))for(const l of [1,-1]){const k=largo(a,b)||1,w=senderos[s].at(-1)/2+.5,x=a[0]+(b[1]-a[1])/k*w*l,z=a[1]-(b[0]-a[0])/k*w*l;if(dentro(lindero,x,z)&&!dentro(elipse,x,z)&&azar(x,z)<.5)cipreses.push([+x.toFixed(1),+z.toFixed(1),4+3*azar(x,z,1),7])}
}
const palmas=tramos([[566,6872],[486,6918]],9).flatMap(([a])=>[[a[0]-3.6,a[1]-6,10,6],[a[0]+4.2,a[1]+7,10,6]])
const jardin=[[610,6915,9,4],[622,6900,10,3],[640,6905,8,1],[560,7040,12,4],[575,7060,13,5],[590,7080,12,4],[606,7062,11,3],[620,7090,12,5],[600,7100,13,4],[632,7108,10,3],[548,7050,11,4],[640,7075,9,1],[1000,7185,12,4],[1016,7200,11,7],[1030,7180,12,7],[1008,7222,11,4],[430,6815,13,7],[452,6795,14,7],[470,6810,13,4],[440,6840,14,7],[476,6830,12,7],[420,6838,12,4]]
const nuevos=[...cipreses,...palmas,...jardin]
// Dónde no puede nacer un árbol: tumbas, galerías, caminos y naves.
const enFila=(x,z)=>filas.some(([a,b,L],i)=>{const [u,v]=rumbos[i<afuera?0:1],s=(x-a)*u+(z-b)*v,t=(z-b)*u-(x-a)*v;return abs(s)<L/2+.6&&abs(t)<1.7})
const enNave=(x,z)=>[...columbarios.map(q=>[...q,11]),...galerias].some(([a,b,w])=>{const e=borde(a,b),s=(x-a[0])*e.ux+(z-a[1])*e.uz,t=(x-a[0])*e.uz-(z-a[1])*e.ux;return s>-1&&s<e.largo+1&&abs(t)<w/2+1})
export const celdasCementerio=['1_27','2_27','2_28','3_27','3_28','3_29','4_28','4_29']
const mias=new Set(celdasCementerio)
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.santafeCementerio)return
 d.santafeCementerio=true
 d[1]=d[1].filter(p=>{const m=centro(p[3]);return !(enSitio(...m)||p[0]>=2219542060&&p[0]<=2219542065)})
 // El concreto de fondo hace de piso entre las tumbas: el pasto de antes queda sólo para el mapa.
 d[2]=d[2].filter(z=>!(z[0]>=6&&z[0]<=8&&z[1].every(p=>enSitio(...p))))
 for(const z of d[2]){
  if(z[0]>2)continue
  const X=z[1].map(p=>p[0]),Z=z[1].map(p=>p[1]),x0=min(...X),x1=max(...X),z0=min(...Z),z1=max(...Z);let todos=0,suyos=0
  for(let i=1;i<12;i++)for(let j=1;j<12;j++){const x=x0+(x1-x0)*i/12,y=z0+(z1-z0)*j/12;if(dentro(z[1],x,y)){todos++;suyos+=enSitio(x,y)}}
  // Tipo 2, bosque: con el 1 el parque pone sus bancas a lo largo de los senderos viejos.
  if(suyos>todos*.6){z[0]=2;z[2]='mapa'}
 }
 for(const p of ladrillos){const q=recorte(p,id);if(q)d[2].push([5,horario(q).map(v=>[...v])])}
 const previo=d[0].sinAnden,verdes=[contornos.globoB,contornos.renacimiento,contornos.aleman,contornos.britanico]
 d[0].sinAnden=(x,z)=>previo?.(x,z)||enSitio(x,z)&&!dentro(lindero,x,z)&&verdes.some(g=>[[3,0],[-3,0],[0,3],[0,-3]].every(([u,v])=>dentro(g,x+u,z+v)))
 const duros=ladrillos.filter(p=>p.some(q=>celdaDe(q)===id))
 d[3]=d[3].filter(([x,z])=>!enSitio(x,z)||!estorba(x,z)&&!dentro(lindero,x,z)&&!enNave(x,z)&&!duros.some(p=>dentro(horario(p),x,z))&&!espejos.some(p=>dentro(horario(p),x,z))&&!dentro(horario(monolito),x,z)&&!(z>6957&&x>608&&x<735&&enNave(x,z)))
 for(const a of nuevos)if(celdaDe(a)===id&&!estorba(a[0],a[1])&&!enFila(a[0],a[1])&&!enNave(a[0],a[1])&&(a[3]===6||a[3]===7||!duros.some(p=>dentro(horario(p),a[0],a[1]))))d[3].push([...a])
}
export const sustituye=()=>false
// ---------- Choques ----------
const cruza=(rect,[a,b],w,m=0)=>rect((a[0]+b[0])/2,(a[1]+b[1])/2,largo(a,b)+m,w,atan2(b[1]-a[1],b[0]-a[0]))
export function murosInstitucionales(id,rect){
 if(!mias.has(id))return
 const aqui=(a,b)=>celdaDe(entre(a,b,.5))===id
 for(const {p} of muretes)if(aqui(...p))cruza(rect,p,.45)
 for(const p of rejas)if(aqui(...p))cruza(rect,p,.2)
 for(const [a,b] of anillo){const p=[hacia(a,4.6),hacia(b,4.6)];if(aqui(...p))cruza(rect,p,4.6,.3)}
 for(const [a,b,w] of galerias)for(const p of tramos([a,b],14))if(aqui(...p))cruza(rect,p,w*.42)
 for(const [a,b] of columbarios)for(const p of tramos([a,b],14))if(aqui(...p))cruza(rect,p,4.4)
 filas.forEach(([x,z,L],i)=>{if(celdaDe([x,z])===id){const [u,v]=rumbos[i<afuera?0:1];rect(x,z,L,2.5,atan2(v,u))}})
 for(const l of [...espejos,monolito]){const q=[entre(l[0],l[3],.5),entre(l[1],l[2],.5)],e=[entre(l[0],l[1],.5),entre(l[3],l[2],.5)];if(aqui(...e))cruza(rect,e,largo(...q))}
 {const [a,b]=capilla;if(aqui(a,b))cruza(rect,[a,b],capilla[2])}
 for(const p of flores)if(celdaDe(p)===id)rect(...p,2.6,.8,atan2(rumboFlores[1],rumboFlores[0]))
 if(celdaDe(portal)===id)for(const [s,w,d] of pilas)rect(...desde(frentePortal,s,-d/2),w,d,atan2(frentePortal.uz,frentePortal.ux))
 // Sede blanca y espejo de El Renacimiento.
 if(aqui([437,6946],[461,6912]))cruza(rect,[[437,6946],[461,6912]],6);if(aqui([481,6910],[503,6878]))cruza(rect,[[481,6910],[503,6878]],7)
 if(celdaDe(caballo)===id)rect(...caballo,3.4,2,.6)
 if(celdaDe(TARIMA)===id)rect(...TARIMA,9,5,atan2(-.5,.86))
}
// ¿Hay algo que choca a menos de 60 cm? Se arma una vez con los choques de todo el sitio.
let todos
const estorba=(x,z)=>{if(!todos){todos=[];for(const id of celdasCementerio)murosInstitucionales(id,(...m)=>todos.push(m))}return todos.some(([X,Z,w,h,a])=>{const u=cos(a),v=sin(a),s=(x-X)*u+(z-Z)*v,t=(z-Z)*u-(x-X)*v;return abs(s)<w/2+.6&&abs(t)<h/2+.6})}
// Ventas de flores contra el muro, a lado y lado de la portada (la gente, en santafeGente.js).
export const flores=[[913.0,7005.1],[908.3,7002.6],[954.7,7026.9],[959.5,7029.4]],rumboFlores=[.885,.466]
const caballo=[535,6822],TARIMA=[397,6984]
// Portada: machones a lado y lado del arco y las dos alas, medidos desde la punta oriental: [centro, ancho, fondo].
const PW=frentePortal.largo,pilas=[[PW/2-4.3,4.6,3.4],[PW/2+4.3,4.6,3.4],[PW/2-10.6,8.2,2.6],[PW/2+10.6,8.2,2.6]]
// ---------- Dibujo ----------
export function* dibujar(b,t,n,_d,altura,T){
 if(!mias.has(t.id))return
 const k={...herramientas(b,altura,T),n},{punto}=k,aqui=p=>celdaDe(p)===t.id
 const caja=(e,u,v,s,w,y,h,c,tc=c,m='solid')=>k.prisma(horario([desde(e,u,s),desde(e,v,s),desde(e,v,w),desde(e,u,w)]),y,h,c,tc,m)
 const F=(p,c,m='solid')=>b.face(m,p,c),q4=(e,s,u,v,y,h,c,m='solid',z=.03)=>k.paño(e,max(0,u),min(e.largo,v),y,h,c,m,s+z)
 // --- Muros ---
 for(const {p:[a,c],h,e} of muretes){
  if(!aqui(entre(a,c,.5)))continue
  const f=borde(a,c),L=f.largo,y=min(altura(...a),altura(...c)),alto=max(altura(...a),altura(...c))-y+h,base=e==='rombos'?CRE:e==='cal'?'#e2d8c0':LAD
  caja(f,0,L,-.18,.18,y-.5,alto+.5,base,e==='ladrillo'?'#8a4632':LAD,e==='ladrillo'?'ladrilloFoto':'solid')
  if(n){caja(f,-.02,.62,-.3,.3,y-.5,alto+.75,LAD,'#8a4632','ladrilloFoto')
   // El motivo del muro de la 26: cuadro de ladrillo con cruz clara en cada paño.
   if(e==='rombos'&&n===2)for(const g of [f,borde(c,a)]){const m=L/2+(g===f?.3:-.3),Y=y+alto/2-.1,P=(u,v,z=.2)=>punto(desde(g,m+u,z),Y+v),R=(u,v,U,V,co,z)=>F([P(u,v,z),P(U,v,z),P(U,V,z),P(u,V,z)].reverse(),co)
    R(-1.5,-.36,1.5,.36,LAD,.2);R(-.75,-.72,.75,.72,LAD,.205);R(-.95,-.1,.95,.1,CRE,.215);R(-.11,-.52,.11,.52,CRE,.215);F([P(0,-.33,.22),P(-.33,0,.22),P(0,.33,.22),P(.33,0,.22)],CRE)}}
 }
 yield
 for(const [a,c] of rejas){if(!n||!aqui(entre(a,c,.5)))continue;const f=borde(a,c),y=altura(...entre(a,c,.5));for(const h of [.12,1.9])k.rod(a,c,altura(...a)+h,altura(...c)+h,.03,'#3b4340');if(n===2)for(let i=0;i<f.largo;i+=.42){const o=desde(f,i);k.b.rod('solid',0x3b4340,punto(o,altura(...o)),punto(o,altura(...o)+2.05),.014,.014,3)}k.rod(a,a,altura(...a),altura(...a)+2.2,.05,'#3b4340')}
 yield
 // --- Galerías de bóvedas: cuerpo de nichos con corredor a lado y lado bajo teja ---
 const nichos=(e,s,y,h,semilla)=>{// Cara de nichos: hileras hundidas, parales y lápidas sueltas.
  const f=5,H=(h-.35)/f;if(!n)return
  for(let r=0;r<f;r++)q4(e,s,.06,e.largo-.06,y+.3+r*H,H-.12,r%2?'#b9b2a2':'#aea796')
  if(n<2)return
  for(let u=.1,i=0;u<e.largo;u+=1.02,i++){if(i%2<1)q4(e,s,u-.06,u+.06,y+.15,h-.2,CAL,'solid',.05);for(let r=0;r<f;r++){const v=azar(e.a[0]+u,e.a[1]+r,semilla);if(v>.36)continue;q4(e,s,u+.13,u+.9,y+.34+r*H,H-.2,['#f1eee4','#7d7f80','#d5cdbd','#e4dfd2'][floor(v*11)],'solid',.055);if(v<.09)q4(e,s,u+.3,u+.56,y+.36+r*H,.2,['#c0485a','#d9ac3a','#d8d2de'][floor(v*33)],'solid',.09)}}
 }
 // Agua de un techo: por encima la teja y, de cerca, el envés de madera.
 const teja=(p,co=TEJA)=>{const [[a,,c],[d,,e],[f,,g]]=p,q=(e-c)*(f-a)-(d-a)*(g-c)>0?p:[...p].reverse();F(q,co);if(n)F([...q].reverse().map(v=>[v[0],v[1]-.08,v[2]]),'#6d4a3a')}
 const galeria=(a,c,w,i)=>{// a→c por el eje; w: ancho del techo
  const e=borde(a,c),L=e.largo,y=max(altura(...a),altura(...c))+.15,z0=min(altura(...a),altura(...c))-.4,B=w*.21,h=4.1
  caja(e,0,L,-B,B,z0,y+h+.5-z0,CAL,'#8a4632')
  const f=borde(desde(e,0,B),desde(e,L,B)),g=borde(desde(e,L,-B),desde(e,0,-B));nichos(f,0,y,h,i);nichos(g,0,y,h,i+7)
  const Q=(u,s,v)=>punto(desde(e,u,s),v);for(const s of [1,-1])teja([Q(0,0,y+h+1.7),Q(0,s*w/2,y+h-.35),Q(L,s*w/2,y+h-.35),Q(L,0,y+h+1.7)])
  if(n)for(const s of [1,-1]){const m=n===2?max(1,round(L/4.6)):1;for(let j=0;j<m;j++){const o=desde(e,(j+.5)*L/m,s*(w/2-.55));k.rod(o,o,z0,y+h-.3,.16,CAL);if(n===2)caja(e,(j+.5)*L/m-.26,(j+.5)*L/m+.26,s*(w/2-.55)-.26,s*(w/2-.55)+.26,z0,y+.45-z0,'#cfc8b6')}
   // Antepecho de los hastiales.
  }
 }
 for(const [i,[a,c,w]] of galerias.entries())for(const [j,p] of tramos([a,c],n?17:60).entries())if(aqui(entre(...p,.5))){galeria(...p,w,i*9+j);yield}
 for(const [a,c] of n?galerias:[])for(const [p,q] of [[a,c],[c,a]])if(aqui(p)){const w=galerias.find(g=>g[0]===a)[2],e=borde(p,q),y=altura(...p)+4.25;F([punto(desde(e,-.05,-w/2+.5),y-.3),punto(desde(e,-.05,w/2-.5),y-.3),punto(desde(e,-.05),y+1.6)],CAL);F([punto(desde(e,-.05,w/2-.5),y-.3),punto(desde(e,-.05,-w/2+.5),y-.3),punto(desde(e,-.05),y+1.6)],CAL)}
 yield
 // --- Elipse ---
 for(const [j,[a,c]] of anillo.entries()){
  const m=entre(a,c,.5);if(!aqui(m))continue
  const p=d=>[hacia(a,d),hacia(c,d)],y=altura(...m)+.15,z0=y-.9,h=4.2,[A,D]=p(2.4),[E,G]=p(6.9),[R0,R1]=p(-.4),[S0,S1]=p(4.6),[I0,I1]=p(10.4)
  k.prisma(horario([A,D,G,E]),z0,h+1.3,CAL,'#8a4632')
  let f=borde(A,D);if(largo(desde(f,f.largo/2,1),C)<largo(desde(f,f.largo/2,-1),C))f=borde(D,A)
  let g=borde(E,G);if(largo(desde(g,g.largo/2,1),C)>largo(desde(g,g.largo/2,-1),C))g=borde(G,E)
  nichos(f,0,y,h,j);nichos(g,0,y,h,j+50)
  teja([punto(R0,y+h-.4),punto(R1,y+h-.4),punto(S1,y+h+1.7),punto(S0,y+h+1.7)]);teja([punto(S0,y+h+1.7),punto(S1,y+h+1.7),punto(I1,y+h-.4),punto(I0,y+h-.4)])
  if(n){// Arcada de adentro: columna, dintel claro y antepecho; por fuera, pie derecho.
   const N=n===2?3:1;for(let i=0;i<N;i++){const t=(i+.5)/N,o=entre(...p(9.8),t),v=entre(...p(.3),t);k.rod(o,o,z0,y+h-.3,.19,CAL);k.rod(v,v,z0,y+h-.3,.15,CAL)}
   const w=borde(I0,I1);for(const e of [w,borde(I1,I0)])k.paño(e,0,e.largo,y+h-.95,.5,CAL,'solid',.02)}
  yield
 }
 // --- Capilla ---
 {const [a,c,w]=capilla;if(aqui(entre(a,c,.5))){
  const e=borde(a,c),L=e.largo,y=altura(...a)+.15,h=8.2,Q=(u,s,v)=>punto(desde(e,u,s),v);caja(e,0,L,-w/2,w/2,y-.8,h+.8,CAL,'#8a4632')
  for(const s of [1,-1])teja([Q(-.4,0,y+h+3.3),Q(-.4,s*(w/2+.7),y+h-.3),Q(L+.4,s*(w/2+.7),y+h-.3),Q(L+.4,0,y+h+3.3)])
  for(const u of [0,L]){const p=[Q(u,-w/2,y+h),Q(u,w/2,y+h),Q(u,0,y+h+3)];F(p,CAL);F([...p].reverse(),CAL)}
  const f=borde(desde(e,0,-w/2),desde(e,0,w/2)),g=largo(desde(f,w/2,1),c)>largo(desde(f,w/2,-1),c)?f:borde(f.q,f.a)
  if(n){q4(g,0,w/2-1.3,w/2+1.3,y+.05,3.6,'#4a3426');q4(g,0,w/2-1.7,w/2+1.7,y+3.7,.3,'#cfc8b6','solid',.2);for(const s of [-1,1]){q4(g,0,w/2+s*3.9-.5,w/2+s*3.9+.5,y+1.6,3,'#3d4448','glass');q4(g,0,w/2+s*5.5-.4,w/2+s*5.5+.4,y,h,'#dcd6c6','solid',.14)}
   q4(g,0,w/2-.7,w/2+.7,y+5,1.7,'#3d4448','glass');q4(g,0,0,w,y+h-.5,.4,'#cfc8b6','solid',.18)
   for(const s of [1,-1]){const q=s>0?borde(desde(e,0,w/2),desde(e,L,w/2)):borde(desde(e,L,-w/2),desde(e,0,-w/2));for(let i=0;i<4;i++)q4(q,0,(i+.5)*L/4-.5,(i+.5)*L/4+.5,y+4.6,2,'#3d4448','glass')}}
  const o=desde(e,.2);k.rod(o,o,y+h+3,y+h+5,.07,'#5d5a54');k.rod(desde(e,.2,-.5),desde(e,.2,.5),y+h+4.3,y+h+4.3,.07,'#5d5a54')
 }}
 yield
 // --- Portada de la 26 ---
 if(aqui(portal))yield* portada(k,caja,q4)
 for(const [i,p] of flores.entries())if(n&&aqui(p)){yield* puestoFlores(k,caja,p,i)}
 // --- Calles de mausoleos ---
 let cuenta=0
 for(const [i,[x,z,L]] of filas.entries()){
  if(!n&&(i%2||L<9)||!aqui([x,z]))continue
  const [u,v]=rumbos[i<afuera?0:1],e=borde([x-u*L/2,z-v*L/2],[x+u*L/2,z+v*L/2]);yield* mausoleos(k,caja,q4,e,L);if(++cuenta%12===0)yield
 }
 // Monumento en el cruce de la avenida de la elipse.
 if(aqui([895,7092])){const o=[895,7092],y=altura(...o)+.15,B=(w,h0,h,c)=>k.prisma([[o[0]-w,o[1]-w],[o[0]-w,o[1]+w],[o[0]+w,o[1]+w],[o[0]+w,o[1]-w]],y+h0,h,c);B(2.4,-.5,.8,'#bdb8ac');B(1.6,.3,.5,'#d6d1c4');B(.95,.8,2.6,'#e6e2d6');B(1.15,3.4,.25,'#cfcabd');if(n){k.rod(o,o,y+3.65,y+5,.3,'#e9e6dc');k.b.rod('solid',0xe9e6dc,punto(o,y+5),punto(o,y+5.5),.2,.14,6)}else B(.4,3.6,1.8,'#e6e2d6')}
 yield* memoria(k,caja,q4,aqui);yield* parque(k,caja,q4,aqui);yield* vecinos(k,caja,aqui)
}
// Puesto de flores: mesón en gradas con baldes y ramos, bajo un toldo a rayas.
function* puestoFlores({n,altura,b,punto,rod},caja,p,i){
 const [u,v]=rumboFlores,e=borde([p[0]-u*1.3,p[1]-v*1.3],[p[0]+u*1.3,p[1]+v*1.3]),s=desde(e,1.3,1)[1]<p[1]?1:-1,y=altura(...p)+.17,F=['#c0485a','#d9ac3a','#e7e3ea','#a8508f','#d0703a','#ecccd8']
 caja(e,0,2.6,-.4,0,y,.9,'#5f7f63');caja(e,0,2.6,0,.4,y,.5,'#5f7f63');for(const o of [.06,2.54])rod(desde(e,o,s*.38),desde(e,o,s*.38),y,y+2.15,.03,'#d8d8d2')
 const T=(a,c,o0,h0,o1,h1,co)=>{const l=[punto(desde(e,a,o0),y+h0),punto(desde(e,c,o0),y+h0),punto(desde(e,c,o1),y+h1),punto(desde(e,a,o1),y+h1)];b.face('solid',l,co);b.face('solid',[...l].reverse(),co)}
 for(let j=0;j<(n===2?6:1);j++){const w=2.7/(n===2?6:1);T(j*w-.05,(j+1)*w-.05,-s*.42,2.5,s*.75,2.1,j%2?'#ece6d6':['#3f7a4f','#b0443c'][i%2])}
 if(n===2)for(let r=0;r<2;r++)for(let j=0;j<6;j++){const o=desde(e,.25+j*.42,s*(r?-.2:.2)),h=y+(r?.9:.5),q=azar(o[0],o[1]);b.rod('solid',0x4f7a45,punto(o,h),punto(o,h+.32),.06,.13,5);for(let f=0;f<5;f++){const t=f*2.4+q*6,R=f?.11:0,m=[o[0]+R*cos(t),o[1]+R*sin(t)],c=F[floor(azar(j,r,i)*6)];b.rod('solid',parseInt(c.slice(1),16),punto(m,h+.3+.05*(f%2)),punto(m,h+.42+.05*(f%2)),.03,.075,5)}}
 yield
}
function* mausoleos(k,caja,q4,e,L){
 const {n,altura,b,punto}=k
 if(n<2){const m=desde(e,L/2),y=altura(...m)+.12;for(let u=0;u<L-.5;u+=n?7:L){const w=min(L-u,n?6.4:L);caja(e,u,u+w,-1.1,1.1,y-.5,1.6+1.1*azar(e.a[0]+u,e.a[1]),PIEDRA[floor(azar(e.a[0],e.a[1]+u,1)*8)],'#a8a498')}return}
 for(let u=0;u<L-.9;){
  const s=azar(e.a[0]+u,e.a[1],2),clase=s<.3?0:s<.78?1:2,w=min(L-u,[2,2.8,3.3][clase]+.5*azar(e.a[0],e.a[1]+u,3)),o=desde(e,u+w/2),y=altura(...o)+.12,c=PIEDRA[floor(azar(...o,4)*8)],h=[.5,1.7,2.5][clase]*(.85+.4*azar(...o,5)),D=[1,1.15,1.25][clase]
  // Sin cara de abajo: son cientos.
  {const q=horario([desde(e,u+.08,-D),desde(e,u+w-.08,-D),desde(e,u+w-.08,D),desde(e,u+.08,D)]);for(let i=0;i<4;i++){const f=borde(q[i],q[(i+1)%4]);k.paño(f,0,f.largo,y-.4,h+.4,c)}if(clase<2)k.piso(q,clase?'#b3afa4':c,()=>y+h)}
  if(clase){const f=azar(...o,6)<.5,g=f?borde(desde(e,u,D),desde(e,u+w,D)):borde(desde(e,u+w,-D),desde(e,u,-D));q4(g,0,w*.27,w*.73,y+.12,h*.7,azar(...o,7)<.6?'#4f5558':'#8c8f8c');q4(g,0,.1,w-.1,y+h-.28,.2,'#efece2','solid',.08)
   if(clase===2){const P=(a,z,v)=>punto(desde(e,u+a,z),y+v),A=[P(.02,D+.08,h),P(w-.02,D+.08,h),P(w/2,D+.08,h+.75)],B=[P(w-.02,-D-.08,h),P(.02,-D-.08,h),P(w/2,-D-.08,h+.75)];b.face('solid',A.reverse(),c);b.face('solid',B.reverse(),c);b.face('solid',[P(.02,-D-.08,h),P(w/2,-D-.08,h+.75),P(w/2,D+.08,h+.75),P(.02,D+.08,h)].reverse(),'#9a968b');b.face('solid',[P(w/2,-D-.08,h+.75),P(w-.02,-D-.08,h),P(w-.02,D+.08,h),P(w/2,D+.08,h+.75)].reverse(),'#a39f94')}
  }
  if(azar(...o,8)<.3){const t=y+h+(clase===2?.7:0),a=desde(e,u+w/2,clase?0:-.75),j=clase?0:.4;caja(e,u+w/2-.045,u+w/2+.045,(clase?0:-.75)-.045,(clase?0:-.75)+.045,t,.85+j,'#efece2');caja(e,u+w/2-.26,u+w/2+.26,(clase?0:-.75)-.04,(clase?0:-.75)+.04,t+.5+j,.09,'#efece2')}
  if(azar(...o,9)<.2)caja(e,u+w*.35,u+w*.65,-.2,.2,y+h,.22,['#b9475a','#d9ac3a','#6f8f4a','#e4dfe6'][floor(azar(...o,10)*4)])
  u+=w
 }
}
/** Portada blanca: arco entre pilastras, frontón curvo con cruz y dos alas bajas con reja. */
function* portada(k,caja,q4){
 const {n,altura,punto,b}=k,e=frentePortal,y=altura(...portal)+.12,c='#f1ede2',m=PW/2
 for(const [u,w,d] of pilas){const alto=w<5?7.4:4.3;caja(e,u-w/2,u+w/2,-d,0,y-.7,alto+.7,c,'#cfc8b8','concretoFoto');yield}
 // Cierre sobre el arco y ático.
 caja(e,m-2.1,m+2.1,-3.2,-.15,y+5.6,1.8,c,'#cfc8b8');caja(e,m-6.8,m+6.8,-3.6,.22,y+7.3,.4,'#e2dccc');if(!n)return
 for(const g of [e,borde(e.q,e.a)]){const D=g===e?0:3.4,P=(u,h,z=0)=>punto(desde(g,u,D+z),y+h)
  // Enjutas del arco.
  for(const s of [-1,1])for(let i=0;i<5;i++){const f=t=>[m+s*2.05*cos(t),3.6+2.05*sin(t)],A=f(i*PI/10),B=f((i+1)*PI/10),l=[P(m+s*2.05,5.7,-.02),P(...A,-.02),P(...B,-.02)];b.face('solid',s>0?l.reverse():l,c)}
  // Frontón por tramos.
  const R=t=>[m+4.6*cos(t),7.7+2.5*sin(t)];for(let i=0;i<8;i++){const A=R(i*PI/8),B=R((i+1)*PI/8);b.face('solid',[P(m,7.7,-.1),P(...A,-.1),P(...B,-.1)],'#ece7da')}
  if(n===2){for(const s of [-1,1])for(const u of [2.6,5.9]){q4(g,D,m+s*u-.42,m+s*u+.42,y+.4,6.4,'#e2dccc','solid',.16);q4(g,D,m+s*u-.56,m+s*u+.56,y+6.5,.45,'#d6cfbd','solid',.22);q4(g,D,m+s*u-.56,m+s*u+.56,y,.5,'#d6cfbd','solid',.22)}
   for(const s of [-1,1]){q4(g,D,m+s*4.25-.75,m+s*4.25+.75,y+1.4,3.2,'#ddd6c6','solid',.05);for(let i=0;i<4;i++)q4(g,D-(g===e?0:.8),m+s*(7.6+i*2)-.55,m+s*(7.6+i*2)+.55,y+1,2.2,'#6b6f6c','solid',.05)}
   q4(g,D,m-1.1,m+1.1,y+8.1,1,'#d6cfbd','solid',-.04)}
 }
 const o=desde(e,m,-1.7);caja(e,m-.8,m+.8,-2.5,-.9,y+9.8,1,'#e2dccc');k.rod(o,o,y+10.6,y+12.6,.09,'#5a5a56');k.rod(desde(e,m-.6,-1.7),desde(e,m+.6,-1.7),y+11.9,y+11.9,.09,'#5a5a56');yield
 if(n===2){for(const s of [-1,1]){// Hojas de la reja, abiertas contra los machones.
   const f=borde(desde(e,m+s*1.98,-3.3),desde(e,m+s*1.98,-1.2));for(let i=0;i<=7;i++){const p=desde(f,i*f.largo/7);b.rod('solid',0x2e3432,punto(p,y),punto(p,y+3.4),.02,.02,3)}for(const h of [.2,1.6,3.2])k.rod(f.a,f.q,y+h,y+h,.03,'#2e3432')}
  for(const s of [-1,1]){const p=desde(e,m+s*10.6,-1.3);for(const g of [-3.2,0,3.2]){const v=desde(e,m+s*10.6+g,-1.3);caja(e,m+s*10.6+g-.35,m+s*10.6+g+.35,-1.65,-.95,y+4.3,.5,'#e2dccc');b.rod('solid',0xd6cfbd,punto(v,y+4.8),punto(v,y+5.5),.3,.12,6)}}}
 yield
}
/** Columbarios y Centro de Memoria. */
function* memoria(k,caja,q4,aqui){
 const {n,altura,punto,b}=k
 for(const [j,[A,B]] of columbarios.entries())for(const [i,[a,c]] of tramos([A,B],n?15:70).entries()){
  if(!aqui(entre(a,c,.5)))continue
  const e=borde(a,c),L=e.largo,y=max(altura(...a),altura(...c))+.15,z0=min(altura(...a),altura(...c))-.4,h=4.4,w=10.6,claro=(i*3+j*2)%7<2
  caja(e,0,L,-2.2,2.2,z0,y+h+.6-z0,CAL,'#7d6a5c')
  const Q=(u,s,v)=>punto(desde(e,u,s),v);for(const s of [1,-1]){let p=[Q(.02,0,y+h+1.5),Q(.02,s*w/2,y+h-.1),Q(L-.02,s*w/2,y+h-.1),Q(L-.02,0,y+h+1.5)];{const [[a,,c],[d,,e],[f,,g]]=p;if((e-c)*(f-a)-(d-a)*(g-c)<0)p.reverse()}b.face('solid',p,claro?'#c9c4bb':TEJA);if(n)b.face('solid',[...p].reverse().map(v=>[v[0],v[1]-.1,v[2]]),'#6d5a4a')}
  if(n)for(const [s,g] of [[1,borde(desde(e,0,2.2),desde(e,L,2.2))],[-1,borde(desde(e,L,-2.2),desde(e,0,-2.2))]]){
   // Cinco hileras de lápidas blancas; en cada una, la silueta de dos cargueros con su carga.
   const f=5,H=(h-.4)/f;for(let r=0;r<f;r++)k.paño(g,.05,L-.05,y+.3+r*H,H-.1,'#f1efe8','solid',.03)
   for(let r=0;r<2;r++){const o=desde(e,(r+.5)*L/2,s*(w/2-.4));caja(e,(r+.5)*L/2-.24,(r+.5)*L/2+.24,s*(w/2-.4)-.24,s*(w/2-.4)+.24,z0,y+h-z0,'#d8d1bf')}
   if(n===2){const p=1.5,N=floor(L/p),afuera=j===0&&s*1||j===3;for(let q=0;q<=N;q++)k.paño(g,q*L/N-.04,min(L,q*L/N+.04),y+.2,h-.2,'#cfc8b6','solid',.045)
    for(let r=0;r<f;r++)for(let q=0;q<N;q++){if(!afuera&&(q+r*2+j)%4)continue;const u=(q+.5)*L/N,v=y+.36+r*H,d=(q+r)%4,K=(x,z,X,Z)=>{const o=(t,g2)=>punto(desde(g,u+t,.055),v+g2);b.face('solid',[o(x,z),o(X,z),o(X,Z),o(x,Z)].reverse(),'#1e1e20')}
     const g1=d*.02;K(-.5,.02,-.4,.5-g1);K(.4,.02,.5,.5-g1);K(-.42,.2+g1,.42,.3+g1);if(d%2)K(-.2,.13+g1,.2,.22+g1)}}
  }
  yield
 }
 // Monolito de tierra apisonada: capas de ocres, ventanas mínimas y remate cortado en diagonal.
 if(aqui(centro(monolito))){const p=horario(monolito),y=altura(...centro(p))+.1,T0=['#b99a72','#a8875f','#c4a881','#9c7c58','#b4946c','#cbb18c'],N=n===2?18:n?6:2;for(let i=0;i<N;i++)k.prisma(p,y-1+i*20/N,20/N+.01,T0[(i*(n===2?1:2))%6]);yield
  if(n)for(let i=0;i<4;i++){const e=borde(p[i],p[(i+1)%4]);for(let r=0,c=max(2,round(e.largo/2.6));r<c*7;r++){if(azar(i+r*1.7,r*3.1,5)<.45)continue;const u=.4+(r%c+.2+.5*azar(i*5+r,r,1))*(e.largo-1)/c,v=2.4+floor(r/c)*2.3+1.2*azar(r,i*7+r,2);k.paño(e,u,u+.34+.3*azar(r*2,i+r,3),y+v,.34+.4*azar(r,r+i*3,4),'#2b2a28','glass',.03)}if(e.largo>20)k.paño(e,e.largo/2-1.4,e.largo/2+1.4,y,3.2,'#26282a','glass',.05)}}
 yield
 for(const q of espejos)if(aqui(centro(q))){const p=horario(q),y=max(...p.map(v=>altura(...v)));k.prisma(p,y-1,1.35,'#4a4c4c','#33383a');if(n){const c=centro(p),d=p.map(v=>entre(v,c,.045));k.piso(d,'#2c3a42',()=>y+.37,'glass')}yield}
}
/** Parque El Renacimiento: bandas de la plaza redonda, tarima, espejo con palmas y el jinete de Botero. */
function* parque(k,caja,q4,aqui){
 const {n,altura,punto,b}=k
 if(n&&aqui([416,6985])){// Bandas concéntricas alrededor de la tarima.
  const o=TARIMA;for(let r=8;r<44;r+=6)for(let i=0;i<(n===2?16:8);i++){const N=n===2?16:8,a=-1.05+i*2.1/N,c=-1.05+(i+1)*2.1/N,P=(t,R)=>{const x=o[0]+R*cos(t+.03),z=o[1]+R*.86*sin(t+.03);return [x,z]},q=[P(a,r),P(a,r+2.4),P(c,r+2.4),P(c,r)];if(!q.every(([x,z])=>((x-416)/30.5)**2+((z-6985)/24.5)**2<1))continue;b.face('pavers',q.map(([x,z])=>[x,.19,z]),'#6b4238',q.flatMap(([x,z])=>[x/3,z/3]))}
  yield}
 if(aqui(TARIMA)){const [x,z]=TARIMA,y=altura(x,z)+.15,p=Array.from({length:14},(_,i)=>[x+5.4*cos(i*PI/7),z+5.4*sin(i*PI/7)]);k.prisma(horario(p),y-.5,1.1,'#d8d5cc','#e6e3da');if(n){const N=10;for(let i=0;i<N;i++){const f=t=>{const a=PI*.62+t*PI*.76;return [x+5.4*cos(a),z+5.4*sin(a)]},A=f(i/N),B=f((i+1)/N),M=[x+2.4,z],h=y+.6;const l=[punto(A,h),punto(B,h),punto(entre(B,M,.35),h+4.2),punto(entre(A,M,.35),h+4.2)];b.face('solid',l,'#e9ebea');b.face('solid',[...l].reverse(),'#cdd2d4');const u=[punto(entre(A,M,.35),h+4.2),punto(entre(B,M,.35),h+4.2),punto(M,h+5.4)];b.face('solid',u,'#dfe3e4');b.face('solid',[...u].reverse(),'#c4cacd')}}yield}
 // Sede blanca y espejo de agua.
 if(aqui([446,6930])){const e=borde([437,6946],[461,6912]),y=altura(...e.a)+.15;caja(e,0,e.largo,-3,3,y-.8,4.6,'#e6e3da','#c4c1b8');if(n){for(const [g,L] of [[borde(desde(e,0,3),desde(e,e.largo,3)),e.largo],[borde(desde(e,e.largo,-3),desde(e,0,-3)),e.largo]])for(let i=0;i<8;i++)q4(g,0,(i+.15)*L/8,(i+.85)*L/8,y+.3,2.4,'#4a5a60','glass')}yield}
 if(aqui([492,6893])){const q=horario([[478,6908],[484,6912],[506,6880],[500,6876]]),y=max(...q.map(v=>altura(...v)));k.prisma(q,y-.6,.95,'#c9c4b8','#5d7f8c');if(n)k.piso(q.map(v=>entre(v,centro(q),.05)),'#4d7484',()=>y+.37,'glass');yield}
 if(aqui(caballo)&&n)yield* jinete(k,caballo)
 else if(aqui(caballo)){const y=altura(...caballo);k.prisma([[533.6,6821],[533.6,6823],[536.6,6823],[536.6,6821]],y,4.6,'#34302c')}
}
// Caballo y jinete rollizos en bronce, a la manera del maestro: volúmenes de revolución sobre pedestal bajo.
function* jinete({b,punto,altura,n,prisma},o){
 const y=altura(...o)+.15,a=.6,u=cos(a),v=sin(a),c=0x3a352f,Q=(s,t,h)=>punto([o[0]+u*s-v*t,o[1]+v*s+u*t],y+h),N=n===2?10:6,R=(p,q,r,g)=>b.rod('solid',c,Q(...p),Q(...q),r,g,N)
 prisma(horario([[-2,-1.1],[2,-1.1],[2,1.1],[-2,1.1]].map(([s,t])=>[o[0]+u*s-v*t,o[1]+v*s+u*t])),y-.4,.9,'#9a968c','#aaa69b')
 for(const s of [-.85,.85])for(const t of [-.38,.38]){R([s,t,.5],[s*.95,t,1.25],.2,.3);R([s*.95,t,1.25],[s*.9,t*.8,1.9],.3,.36)}
 // Vientre: tres troncos de cono hacen el volumen redondo.
 R([-1.35,0,2.15],[-.9,0,2.2],.35,.72);R([-.9,0,2.2],[.7,0,2.25],.72,.76);R([.7,0,2.25],[1.2,0,2.4],.76,.45);yield
 R([.95,0,2.5],[1.45,0,3.5],.46,.34);R([1.35,0,3.55],[2.05,0,3.2],.3,.2);R([-1.35,0,2.2],[-1.75,0,1.2],.12,.2)
 R([0,0,2.85],[0,0,3.6],.42,.46);R([0,0,3.6],[0,0,3.95],.46,.2);R([0,0,3.95],[0,0,4.4],.24,.26);R([0,0,4.38],[0,0,4.44],.46,.44);R([0,0,4.44],[0,0,4.7],.24,.2)
 for(const t of [-1,1]){R([.1,t*.62,2.9],[.35,t*.8,1.9],.22,.17);R([0,t*.46,3.6],[.6,t*.3,3.1],.16,.13)}
 yield
}
/** Lápidas en el prado de los cementerios Alemán y Británico, con su portada. */
function* vecinos(k,caja,aqui){
 const {n,altura,b,punto}=k
 for(const [g,u,v] of [[contornos.aleman,.86,.5],[contornos.britanico,.95,.31]]){
  if(n)for(let i=-60;i<60;i+=n===2?2.6:5.2)for(let j=-60;j<60;j+=5.4){const c=centro(g),x=c[0]+u*i-v*j,z=c[1]+v*i+u*j;if(!aqui([x,z])||azar(x,z)<.3||!dentro(g,x,z)||![[4,0],[-4,0],[0,4],[0,-4]].every(([p,q])=>dentro(g,x+p,z+q)))continue
   const y=altura(x,z),e=borde([x-u*.4,z-v*.4],[x+u*.4,z+v*.4]);caja(e,0,.8,-.09,.09,y-.2,.75+.5*azar(x,z,1),PIEDRA[floor(azar(x,z,2)*8)]);if(n===2&&azar(x,z,3)<.4)caja(e,.05,.75,.1,1.7,y+.02,.24,'#c4bfb2')}
  yield
 }
 // Portadas: arco sencillo de ladrillo y nombre en trazos.
 for(const [A,B,t,c] of [[[499,6788],[507,6792],'CEMENTERIO ALEMÁN','#8a4632'],[[1012,7151.5],[1021,7154],'CEMENTERIO BRITÁNICO','#d9d2c0']])if(aqui(entre(A,B,.5))){
  const e=borde(A,B),y=altura(...entre(A,B,.5))+.1,L=e.largo;for(const u of [0,L-1])caja(e,u,u+1,-.6,.6,y-.6,4.4,c,c,n?'ladrilloFoto':'solid');caja(e,0,L,-.5,.5,y+3.6,.9,c)
  if(n===2)for(const g of [e,borde(B,A)]){const {ancho,trazos}=palabra(t),H=min(.42,(L-.8)/ancho);for(const q of trazos)b.face('solid',q.map(([a,h])=>punto(desde(g,L/2-a*H,.52),y+3.84+h*H)),'#efe9da')}
  yield}
}
