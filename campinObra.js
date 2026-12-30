// Obra del nuevo estadio Nemesio Camacho, al norte del que hoy funciona: en marzo de 2026 empezaron los trabajos en el lote de la
// cancha auxiliar, el Campincito y los clubes de tenis, ya demolidos. A finales de diciembre iban en excavación y en la plataforma de
// pilotaje, con los primeros pilotes en el patio y el campamento a medio armar; las piloteadoras llegan en 2027. Lote, cerca y huella
// del estadio: © colaboradores de OpenStreetMap (ODbL). La posición de máquinas, casetas y arrumes es supuesta.
import {tools} from './parquesSalitre.js'
import {palabra} from './campinComercio.js'
const {hypot,atan2,cos,sin,floor,round,max,min,PI,ceil}=Math
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256),mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
export const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
export const lote=[[-886.6,4198.5],[-698,4261.9],[-613.2,4022],[-889.8,3906.7],[-921.2,3971.6],[-926.8,3986.5],[-928.4,4000.3],[-927.5,4015.9],[-922.9,4029.6],[-870.1,4183.1],[-870,4186.1],[-871,4188.5],[-872.2,4191],[-874.5,4192.8]]
// Huella del estadio nuevo: es la plataforma compactada.
export const huella=[[-763,3974.5],[-795.9,3968.2],[-828.4,3975.8],[-856.2,3994.7],[-872.8,4022.7],[-875.4,4046.4],[-862.8,4095.8],[-840.6,4142.9],[-806.5,4182.6],[-771.6,4201.2],[-742.4,4197.4],[-716.4,4183.8],[-693.1,4163.4],[-684,4123.4],[-700,4070],[-728,4000]]
const LV=3 // cada tramo de cerca, de unos tres metros
const puertas=[[-896,4108,9],[-792,4230.3,10]]
const cerca=lote.flatMap((a,i)=>{const b=lote[(i+1)%lote.length],n=max(1,round(largo(a,b)/LV));return Array.from({length:n},(_,j)=>[mezcla(a,b,j/n),mezcla(a,b,(j+1)/n)])}).filter(([a,b])=>{const m=mezcla(a,b,.5);return puertas.every(([x,z,w])=>hypot(m[0]-x,m[1]-z)>w/2+.4)})
// Tierra sacada: [x,z,radio,alto].
const montones=[[-672,4040,13,4.6],[-655,4062,11,3.8],[-660,4092,9,3],[-690,4024,10,3.4],[-706,4232,9,2.8],[-722,4240,7,2.2],[-846,3938,8,2.6],[-829,3932,6,2],[-846,4042,7,2.6],[-836,4030,6,2.1],[-880,4152,5,1.7]]
// Cajones de la excavación, con el talud a la vista.
const cavas=[[[-812,4006],[-772,3994],[-752,4046],[-794,4060]],[[-742,4096],[-712,4104],[-722,4140],[-752,4132]]]
// Arrumes de pilotes prefabricados y conos del patio: [x,z,rumbo].
const pilotes=[[-826,4148,1.1],[-816.5,4153,1.1],[-807,4158,1.1],[-832,4132,1.1],[-822.5,4137,1.1],[-813,4142,1.1],[-866,4128,1.25],[-862.5,4138,1.25]]
const casetas=[[-893,4056,1.25,2,'#e6e4dc'],[-889.6,4066,1.25,2,'#e6e4dc'],[-886.2,4076,1.25,1,'#2f5d8a'],[-901,4034,1.25,1,'#e6e4dc'],[-846,4176,-.6,1,'#b4532f']]
const banos=[[-897,4046],[-895.6,4048.4]]
const maquinas=[['retro',-766,4062,.6,1],['retro',-676,4052,2.6,.4],['retro',-736,4090,-2,1.3],['retro',-852,4054,.9,-.7],['volqueta',-862,4066,1.9],['cilindro',-800,4100,1.2],['volqueta',-782,4070,2.4],['volqueta',-694,4066,-2.5],['volqueta',-842,4096,1.25],['tractomula',-838,4120,1.1]]
const torresLuz=[[-868,4110],[-760,3986],[-704,4128],[-790,4206]]
export const maquinaria=maquinas,arrumes=pilotes,campamento=casetas
const vallas=[[-900,4128.5],[-776,4238]]
const cajas=[...lote],X=lote.map(p=>p[0]),Z=lote.map(p=>p[1]),mias=new Set()
for(let i=floor((min(...X)+128)/256);i<=floor((max(...X)+128)/256);i++)for(let j=floor((min(...Z)+243)/256);j<=floor((max(...Z)+243)/256);j++)mias.add(i+'_'+j)
export const celdasObra=[...mias]
const recorta=(p,id)=>{const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p;for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[mezcla(a,b,v/(v-w))]:[])]});return q.length>2?q:null}
const medio=r=>r.reduce((s,p)=>[s[0]+p[0]/r.length,s[1]+p[1]/r.length],[0,0])
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.campinObra)return
 d.campinObra=true
 // Lo que había: tribuna, camerinos, casa club y canchas.
 d[1]=d[1].filter(p=>!dentro(lote,...medio(p[3])))
 d[2]=d[2].filter(z=>!(z[0]!==5&&z[1].length&&dentro(lote,...medio(z[1]))))
 const g=recorta(lote,id);if(g)d[2].push([5,g,'recebo'])
 d[3]=d[3].filter(([x,z])=>!dentro(lote,x,z)&&cerca.every(([a,b])=>hypot((a[0]+b[0])/2-x,(a[1]+b[1])/2-z)>2.4))
}
export const sustituye=()=>false
const giro=(a,b)=>atan2(b[1]-a[1],b[0]-a[0])
export function murosInstitucionales(id,rect){
 const pon=(x,z,w,f,a=0)=>{if(celdaDe([x,z])===id)rect(x,z,w,f,a,0,false)}
 for(const [a,b] of cerca)pon(...mezcla(a,b,.5),largo(a,b)+.1,.18,giro(a,b))
 for(const [x,z,r] of montones){pon(x,z,r*1.56,r*.84);pon(x,z,r*.84,r*1.56)}
 for(const [x,z,a] of pilotes)pon(x,z,12,3.4,a)
 for(const [x,z,a] of casetas)pon(x,z,12.2,2.5,a)
 for(const [x,z] of banos)pon(x,z,1.2,1.2,1.25)
 for(const [m,x,z,a] of maquinas)pon(x,z,m==='tractomula'?16:m==='volqueta'?7.6:4.6,2.7,a)
 for(const [x,z] of torresLuz)pon(x,z,1.9,1);for(const [i,[x,z]] of vallas.entries())for(const s of [-2.6,2.6])pon(x+cos(i?.33:1.24)*s,z+sin(i?.33:1.24)*s,.3,.3)
}
export function* dibujar(b,t,n,_d,altura,T){
 const id=t.id;if(!mias.has(id))return
 const k=tools(b,altura,T,n),aqui=p=>celdaDe(p)===id,P=(x,y,z)=>[x,y-altura(x,z),z],rgb=c=>parseInt(c.slice(1),16)
 const caja=(p,y,w,h,d,c,a=0,m='solid')=>b.box(m,rgb(c),p[0],y+h/2-altura(...p),p[1],w,h,d,a)
 const pared=(a,c,y0,y1,color,dos)=>{const f=[P(a[0],y0,a[1]),P(a[0],y1,a[1]),P(c[0],y1,c[1]),P(c[0],y0,c[1])];b.face('solid',f,rgb(color));if(dos){const l=largo(a,c)||1,v=[-(c[1]-a[1])/l*.05,(c[0]-a[0])/l*.05];b.face('solid',[[a,y0],[a,y1],[c,y1],[c,y0]].map(([q,y])=>P(q[0]+v[0],y,q[1]+v[1])).reverse(),rgb(dos))}}
 // ---------- Suelo: plataforma compactada, cajones de excavación y huellas de las máquinas ----------
 if(n){
  const g=recorta(huella,id);if(g){k.ground(g,.215,0xb09c7c,'paving',true);yield}
  for(const c of cavas)if(aqui(medio(c))){
   const o=medio(c),grande=c.map(p=>mezcla(o,p,1.16));k.ground(grande,.235,0x9a7a55,'paving',true);k.ground(c,.255,0x6d543c,'paving',true)
   for(let i=0;i<4;i++){const a=grande[i],e=grande[(i+1)%4];k.strip(a,e,1.7,.42,0xa88b63,'paving',true)}yield
  }
  for(const [a,c] of [[[-896,4110],[-842,4098]],[[-842,4098],[-782,4074]],[[-782,4074],[-694,4068]],[[-792,4228],[-800,4150]],[[-800,4150],[-806,4104]]])for(const s of [-1.1,1.1]){
   const l=largo(a,c),v=[-(c[1]-a[1])/l*s,(c[0]-a[0])/l*s],m=ceil(l/8);for(let i=0;i<m;i++){const p=mezcla(a,c,i/m),q=mezcla(a,c,(i+1)/m),o=mezcla(p,q,.5);if(aqui(o))k.strip([p[0]+v[0],p[1]+v[1]],[q[0]+v[0],q[1]+v[1]],.55,.268,0x7f6a4e,'paving',true)}
   yield}
 }
 for(const [x,z,r,h] of montones)if(aqui([x,z])){
  // Montón de tierra: dos coronas irregulares y una punta corrida.
  const N=n===2?12:n?8:6,y=altura(x,z),R=(i,f,j)=>{const a=i/N*2*PI,q=r*f*(.86+.28*azar(x+i%N,z,j));return [x+cos(a)*q,z+sin(a)*q]},H=(i,f,j)=>y+h*f*(.88+.24*azar(z+i%N,x,j)),A=[],B=[]
  for(let i=0;i<=N;i++){A.push(R(i,1,1));B.push(R(i,.52,2))}
  for(let i=0;i<N;i++){const c=['#9a7c56','#8b6e4b','#a3865f'][i%3],a=A[i],e=A[i+1],p=B[i],q=B[i+1],h0=H(i,.66,3),h1=H(i+1,.66,3)
   b.face('solid',[P(e[0],altura(...e)-.2,e[1]),P(a[0],altura(...a)-.2,a[1]),P(p[0],h0,p[1]),P(q[0],h1,q[1])],rgb(c));b.face('solid',[P(q[0],h1,q[1]),P(p[0],h0,p[1]),P(x+r*.08,y+h,z)],rgb(c))}
  yield
 }
 // ---------- Cerca de lámina clara sobre parales, con franja verde ----------
 for(const [i,[a,c]] of cerca.entries())if(aqui(mezcla(a,c,.5))){
  const y0=min(altura(...a),altura(...c))-.1,y1=max(altura(...a),altura(...c))+2.4
  pared(a,c,y0,y1-.42,'#d9d8d0','#a9a79f');pared(a,c,y1-.42,y1,'#2f7a55','#2a6b4b')
  if(n===2){k.segment(a,y0,a,y1+.08,.045,'#8d9294');if(i%3===0){const l=largo(a,c),v=[(c[1]-a[1])/l*.9,-(c[0]-a[0])/l*.9],s=dentro(lote,a[0]+v[0],a[1]+v[1])?1:-1;k.segment([a[0]+v[0]*s,a[1]+v[1]*s],altura(...a)+.1,a,y1-.5,.03,'#8d9294')}}
  if(i%12===11)yield
 }
 // Puertas de malla abiertas hacia adentro y talanquera.
 for(const [x,z,w] of puertas)if(aqui([x,z])){
  const o=cerca.flat().sort((a,b)=>hypot(a[0]-x,a[1]-z)-hypot(b[0]-x,b[1]-z)),a=o[0],c=o.find(p=>largo(p,a)>w*.6)??o[1],C=medio(lote),l=hypot(C[0]-x,C[1]-z),v=[(C[0]-x)/l*w*.45,(C[1]-z)/l*w*.45]
  for(const p of [a,c]){const q=[p[0]+v[0],p[1]+v[1]],y=altura(...p);k.segment(p,y,p,y+2.7,.09,'#c9a02c');for(const h of [.25,1.3,2.35])k.segment(p,y+h,q,altura(...q)+h,.035,'#8d9294');k.segment(q,altura(...q)+.25,q,altura(...q)+2.35,.035,'#8d9294')}
  yield
 }
 // ---------- Pilotes, casetas, baños y luces ----------
 for(const [x,z,a] of pilotes)if(aqui([x,z])){
  const y=altura(x,z)+.2,u=[cos(a),sin(a)],v=[-u[1],u[0]]
  for(const s of [-4,4])caja([x+u[0]*s,z+u[1]*s],y,.3,.18,3.2,'#6f5236',a)
  if(n<2)caja([x,z],y+.18,12,1.4,2.9,'#bdbab0',a);else for(let f=0;f<3;f++)for(let i=0;i<5-f;i++){const s=(i-(4-f)/2)*.6,p=[x+v[0]*s,z+v[1]*s];caja(p,y+.18+f*.5,12,.45,.45,['#c3c0b6','#b8b5aa','#cbc8be'][(i+f)%3],a);caja([p[0]+u[0]*6.03,p[1]+u[1]*6.03],y+.25+f*.5,.05,.3,.3,'#4a4d50',a)}
  yield
 }
 for(const [x,z,a,pisos,c] of casetas)if(aqui([x,z]))for(let p=0;p<pisos;p++){
  const y=altura(x,z)+.25+p*2.65,u=[cos(a),sin(a)],v=[-u[1],u[0]],O=(s,f)=>[x+u[0]*s+v[0]*f,z+u[1]*s+v[1]*f]
  caja([x,z],y,12,2.55,2.44,c,a);if(!n)continue
  for(const s of [-5.95,5.95])caja(O(s,0),y,.12,2.6,2.5,'#8d9294',a);for(const f of [-1,1]){caja(O(0,f*1.23),y+2.45,12.05,.14,.06,'#8d9294',a)
   if(c==='#e6e4dc'){for(const s of [-3.6,.4,3.8])caja(O(s,f*1.235),y+1,1.4,1,.05,'#46565d',a);if(f>0)caja(O(-1.6,1.24),y+.05,.95,2.05,.06,'#5a6a74',a)}else if(n===2)for(let i=0;i<22;i++)caja(O(-5.6+i*.53,f*1.24),y+.15,.09,2.2,.05,c,a)}
  if(n===2&&pisos>1&&!p){// Escalera de tubo al segundo nivel.
   for(let i=0;i<9;i++)caja(O(2+i*.36,1.75),y+.2+i*.3,.34,.05,.9,'#8d9294',a);k.segment(O(1.8,2.2),y+1,O(5.1,2.2),y+3.7,.03,'#c9a02c')}
  yield
 }
 for(const [x,z] of banos)if(aqui([x,z])){const y=altura(x,z)+.2;caja([x,z],y,1.15,2.2,1.15,'#2f6fa3',1.25);if(n)caja([x,z],y+2.2,1.2,.16,1.2,'#e6e4dc',1.25)}
 for(const [x,z] of torresLuz)if(aqui([x,z])){const y=altura(x,z)+.2;caja([x,z],y+.3,1.9,.9,1,'#c9a02c');k.segment([x,z],y+1.2,[x,z],y+7.6,.07,'#8d9294');if(n)for(const [u,v] of [[-.45,-.2],[.45,-.2],[-.45,.25],[.45,.25]])caja([x+u,z+v],y+7.3,.55,.4,.22,'#e8e6d8');yield}
 // Valla de la obra: el nombre en trazos.
 for(const [i,[x,z]] of vallas.entries())if(aqui([x,z])){
  const y=altura(x,z),a=i?.33:1.24,u=[cos(a),sin(a)],f=i?-1:1,v=[-u[1]*f,u[0]*f],Q=s=>[x+u[0]*s,z+u[1]*s]
  for(const s of [-2.6,2.6])k.segment(Q(s),y,Q(s),y+5.6,.09,'#6f7579');caja([x,z],y+2.7,6.4,3,.14,'#eceae2',a);if(!n)continue
  for(const e of [-1,1]){const w=[v[0]*e*.085,v[1]*e*.085],D=u[0]*w[1]-u[1]*w[0]>0?1:-1,plano=(s0,s1,h0,h1,c)=>{const q=[P(x+u[0]*s0+w[0],y+h0,z+u[1]*s0+w[1]),P(x+u[0]*s0+w[0],y+h1,z+u[1]*s0+w[1]),P(x+u[0]*s1+w[0],y+h1,z+u[1]*s1+w[1]),P(x+u[0]*s1+w[0],y+h0,z+u[1]*s1+w[1])];b.face('solid',D>0?q:q.reverse(),rgb(c))}
   plano(-3.2,3.2,2.7,3.25,'#2f7a55');plano(-3.2,3.2,5.45,5.7,'#c9a02c')
   if(n===2)for(const [texto,h,alto] of [['NUEVO ESTADIO',4.75,.42],['EL CAMPÍN',3.65,.68]]){const {ancho,trazos}=palabra(texto,.2),g=min(alto*1.05,5.8/ancho);for(const q of trazos){const r=q.map(([X,Y])=>P(x+u[0]*X*g*D+w[0]*1.2,y+h+Y*alto,z+u[1]*X*g*D+w[1]*1.2));b.face('solid',r,0x24363f)}}}
  yield
 }
 // ---------- Máquinas ----------
 for(const [m,x,z,a,g=0] of maquinas)if(aqui([x,z])){
  const y=altura(x,z)+.2,O=(s,f,q=a)=>[x+cos(q)*s-sin(q)*f,z+sin(q)*s+cos(q)*f],am='#e0a12a',ne='#26282b'
  if(m==='retro'){// Orugas, cuerpo que gira, cabina, pluma en dos brazos y balde.
   const q=a+g;for(const f of [-1.15,1.15])caja(O(0,f),y,4.2,.85,.6,ne,a);caja([x,z],y+.85,3.3,1.15,2.5,am,q);caja(O(-1.5,0,q),y+.95,.9,1.3,2.5,'#3a3d40',q);caja(O(.75,-.72,q),y+2,1.5,1.35,1,n?'#3f5058':am,q);if(n)caja(O(.75,-.72,q),y+3.35,1.6,.12,1.1,am,q)
   const p=O(1.2,.35,q),c=O(4.1,.35,q),e=O(6.1,.35,q);k.segment(p,y+1.7,c,y+4.4,.22,am);k.segment(c,y+4.4,e,y+1.5,.17,am);caja(O(6,.35,q),y+.6,1,.95,1.1,ne,q);if(n===2)k.segment(O(1.6,.35,q),y+1.4,O(3,.35,q),y+3.2,.08,'#c3c7c9')}
  else if(m==='cilindro'){caja(O(-.6,0),y+.7,2.8,1.1,1.7,am,a);caja(O(-.5,0),y+1.8,1.4,1.2,1.5,n?'#3f5058':am,a);k.segment(O(1.7,-1),y+.75,O(1.7,1),y+.75,.75,'#9a9da0');for(const f of [-.95,.95])k.segment(O(-1.2,f-.2),y+.7,O(-1.2,f+.2),y+.7,.7,ne)}
  else{const mula=m==='tractomula',L=mula?15.5:7.4,c=mula?'#8f2f2a':['#c9cdce','#2f5d8a'][floor(azar(x,z)*2)]
   caja(O(0,0),y+.75,L,.3,.9,ne,a);caja(O(L/2-1.1,0),y+.9,2.1,2.1,2.4,c,a);if(n)caja(O(L/2-.04,0),y+1.85,.06,.85,2.1,'#3f5058',a)
   if(mula){caja(O(-1.6,0),y+1.05,12,.22,2.45,'#5a5e62',a);if(n)for(let i=0;i<4;i++)caja(O(-1.6,-.9+i*.6),y+1.3,11.6,.45,.45,'#c3c0b6',a)}
   else{caja(O(-1.2,0),y+1.05,4.7,.2,2.4,'#5a5e62',a);for(const f of [-1.15,1.15])caja(O(-1.2,f),y+1.2,4.7,1.25,.12,am,a);for(const s of [-3.5,1.1])caja(O(s,0),y+1.2,.12,1.4,2.4,am,a);caja(O(-1.2,0),y+1.2,4.4,.95,2.15,'#8b6e4b',a)}
   for(const s of mula?[L/2-1.3,L/2-4,-L/2+1,-L/2+2.3]:[L/2-1.3,-L/2+.9,-L/2+2.2])for(const f of [-1.05,1.05])k.segment(O(s,f-.17),y+.52,O(s,f+.17),y+.52,.52,ne)}
  yield
 }
}
