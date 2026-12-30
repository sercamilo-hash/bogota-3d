// Lo que se reconoce de Puente Aranda desde la calle: el terminal de combustibles de la Carrera 50 con sus tanques, diques y tubería; la
// planta de aceites de la Carrera 36; los silos de la concretera de la Calle 20; la plaza de mercado La Trinidad, con su frente en
// zigzag; el Outlet Factory de Las Américas; las parroquias San Rafael Arcángel y Santa Águeda; y el paseo del río Fucha en Milenta.
// Datos: puenteArandaHitosDatos.js, de source/puenteAranda/hitos.mjs. Ni un material nuevo.
import {herramientas,horario,borde,desde,centro} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {sede,celdaDe,dibujarLote,lote,palabra,poner,dentro,frente} from './almacenesMarcas.js'
import {dibujarParques} from './parques.js'
import {piezas} from './casasPiezas.js'
import {mural} from './puenteArandaGrafiti.js'
import {tanques,sobran,origen,paseo,faroles,bancas} from './puenteArandaHitosDatos.js'
const {sin,cos,PI,min,max,hypot,round,floor,ceil,abs,atan2}=Math
const aro=(x,z,r,n=16)=>Array.from({length:n},(_,i)=>[x+r*cos(i/n*2*PI),z+r*sin(i/n*2*PI)])
// ---------- Predios ----------
const TRINIDAD=2212775546,OUTLET=2212283904,RAFAEL=2214500044,AGUEDA=2215298771,CARMELO=2210817655,LARGO=2214090244,CUBO=2999721001
const huellas={
 [TRINIDAD]:[[-3822.5,8700.1],[-3791.3,8706.6],[-3787.8,8692.8],[-3774.5,8696.4],[-3783.5,8739.2],[-3839.5,8729.3],[-3833.3,8699.5]],
 [OUTLET]:[[-4019.6,7851],[-4013.6,7828.6],[-4005,7831],[-4007.8,7842],[-3980.2,7849.3],[-3976.5,7829],[-3945.7,7837.5],[-3983.2,7976.6],[-4002,8046.2],[-4029.4,8057],[-4039,8032.8],[-4063.9,8046.3],[-4070,8047.4],[-4077.5,8045.9],[-4084.7,8041.6],[-4088.9,8035.4],[-4092.1,8025.9],[-4092.5,8018.4],[-4090,8007.3],[-4043.1,7844.7]],
 [RAFAEL]:[[-2874.2,8447.5],[-2903.1,8443.2],[-2897.6,8421.2],[-2889.3,8423],[-2887.3,8413.1],[-2872.3,8416.5],[-2869.6,8423.4]],
 [CARMELO]:[[-4863.6,8798.8],[-4854.4,8798.1],[-4840.5,8791],[-4832.9,8808.6],[-4828.3,8810.1],[-4822.4,8825.3],[-4823.6,8829.9],[-4832.4,8835.3],[-4841.8,8825.2],[-4836.9,8821.5],[-4855,8830.3],[-4860.5,8816.1],[-4864.4,8814.9],[-4860.7,8806]],
 [LARGO]:[[-3242.5,6149.4],[-3103.8,6190.7],[-3113.1,6219.9],[-3252.2,6174.9]],
 [CUBO]:[[-3283.5,6162],[-3255.3,6168.9],[-3262.9,6191.1],[-3289.9,6184.5]],
 [AGUEDA]:[[-2223.4,9984.8],[-2203.8,9988.4],[-2204.3,10000.1],[-2198.6,10008.3],[-2200.8,10020.1],[-2209,10025.7],[-2220.8,10023.5],[-2226.5,10015.3],[-2224.6,10005.6],[-2243.4,10002.3],[-2240.8,9983.4],[-2223.6,9985.6]]
}
const deTanque=new Map(tanques.map(t=>[t[0],t]))
for(const [id,x,z,r] of tanques)huellas[id]=aro(x,z,r)
for(const id of sobran)huellas[id]=null
// Patio de carros inmovilizados sobre la Calle 19, al lado del terminal.
export const parqueaderos=[lote({id:'patio de la Calle 19',pisos:[[[-2957,6738],[-2900,6749],[-2877,6762],[-2869,6812],[-2957,6795]]],suelo:.2,tono:'#c0b3a0',raya:'#c0b3a0',filas:[[[-2952,6746],[-2884,6764],2,.9],[[-2953,6762],[-2880,6779],2,.92],[[-2953,6779],[-2876,6796],2,.88]]})]
const S=sede({predios:huellas,pisos:{[TRINIDAD]:2,[OUTLET]:4,[RAFAEL]:3,[AGUEDA]:2,[CARMELO]:2,[LARGO]:3,[CUBO]:3,...Object.fromEntries(tanques.map(([id,,,,h])=>[id,round(h/3)]))},lotes:parqueaderos,nombre:'puenteArandaHitos',otras:[...origen,'-15_35','-16_31','-11_33','-9_40','-19_35','-12_25']})
// ---------- Obras menores: diques, muro de la Carrera 50, materas y paseo ----------
const diques=[[[-3042,6671],[-2922,6634],[-2911,6701],[-2925,6734],[-3037,6709]],[[-2868,6641],[-2826,6629],[-2766,6652],[-2766,6690],[-2852,6712]],[[-2806,6606],[-2768,6596],[-2759,6628],[-2797,6641]],[[-2852,6590],[-2822,6585],[-2812,6616],[-2840,6625]]]
const muro=[[-2682,6706],[-2701,6800]],verdes=[[[-2896,6640],[-2871,6646],[-2856,6716],[-2866,6758],[-2898,6744]],[[-2866,6742],[-2838,6738],[-2832,6790],[-2842,6822],[-2864,6817]],[[-3036,6634],[-2978,6624],[-2928,6630],[-3036,6665]],[[-2770,6722],[-2752,6712],[-2716,6706],[-2699,6716],[-2708,6796],[-2766,6796]],[[-2898,6598],[-2860,6590],[-2858,6628],[-2892,6634]]]
const materas=[[-4086,8058],[-4078,8061],[-4070,8063],[-4062,8064],[-4054,8063],[-4046,8062],[-4040,8066],[-4032,8068],[-4024,8067]]
// Plazoleta de adoquín frente al Outlet Factory, con sus arcos claros.
const atrio=[[-4095,8030],[-4091.5,8037],[-4086,8043.5],[-4078,8048.2],[-4066,8049],[-4040,8036],[-4031,8059.4],[-4003,8048.6],[-4003,8063],[-4040,8077],[-4086,8094],[-4106,8078],[-4106,8050]]
const lados=p=>p.map((a,i)=>[a,p[(i+1)%p.length]]),mitad=([a,b])=>[(a[0]+b[0])/2,(a[1]+b[1])/2]
const partir=(l,m)=>l.flatMap(([a,b])=>{const n=max(1,ceil(hypot(b[0]-a[0],b[1]-a[1])/m)),q=t=>[a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n];return Array.from({length:n},(_,i)=>[q(i),q(i+1)])})
const murete=partir(diques.flatMap(lados),12),paños=partir([muro],6)
const por=(l,de)=>{const m=new Map();for(const q of l){const k=celdaDe(de(q));(m.get(k)??m.set(k,[]).get(k)).push(q)}return m}
const tanqueEn=por(tanques,t=>[t[1],t[2]]),muretes=por(murete,mitad),pañosEn=por(paños,mitad),materaEn=por(materas,p=>p),fajaEn=por(paseo,([x,z,X,Z])=>[(x+X)/2,(z+Z)/2]),farolEn=por(faroles,p=>p),bancaEn=por(bancas,p=>p),juegos=[[-3850,9905,.4],[-3838,9912,1.2],[-4806,8876,.3],[-4798,8880,1.6]],gym=[[-3868,9912,.2],[-3864,9917,1.4],[-3859,9911,2.2]]
const plaza=[[-3997,9737],[-4017,9761],[-4006,9778],[-3982,9790],[-3970,9776],[-3975,9764],[-3989,9749]]
const tuberia=[[-3028,6716],[-2925,6741],[-2880,6727],[-2856,6716],[-2768,6697],[-2744,6676]]
const tuboEn=por(partir(tuberia.slice(1).map((b,i)=>[tuberia[i],b]),14),mitad)
const CRUZ=[-2893.5,8411.5],suyas=[...verdes.map(r=>celdaDe(centro(r))),...tanqueEn.keys(),...muretes.keys(),...pañosEn.keys(),...materaEn.keys(),...fajaEn.keys(),...farolEn.keys(),...bancaEn.keys(),...tuboEn.keys(),celdaDe(plaza[0]),celdaDe(centro(atrio)),celdaDe(CRUZ),celdaDe(juegos[0]),celdaDe(gym[0])]

export const sustituye=S.sustituye
export function arboladoOnce(id,d){
 S.arboladoOnce(id,d)
 for(const r of verdes)if(celdaDe(centro(r))===id&&!d[2].some(z=>z[3]==='verde puenteAranda'))d[2].push([1,r.map(p=>[...p]),'mapa','verde puenteAranda'])
 d[3]=d[3].filter(([x,z])=>!dentro(plaza,x,z)&&!pista.some(([a,b])=>hypot(x-(a[0]+b[0])/2,z-(a[1]+b[1])/2)<4.6)&&!(dentro(atrio,x,z)&&materas.some(([a,b])=>hypot(x-a,z-b)<2))&&!tanques.some(([,a,b,r])=>hypot(x-a,z-b)<r+1.5)&&!murete.some(([a,b])=>hypot(x-(a[0]+b[0])/2,z-(a[1]+b[1])/2)<2))
}
export function murosInstitucionales(id,rect){
 const tira=([a,b],w)=>rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),w,atan2(b[1]-a[1],b[0]-a[0]),0,false)
 for(const q of muretes.get(id)??[])tira(q,.3)
 for(const q of pañosEn.get(id)??[])tira(q,.25)
 for(const [x,z] of materaEn.get(id)??[])rect(x,z,1.5,1.5,0,0,false)
 for(const [x,z] of farolEn.get(id)??[])rect(x,z,.26,.26,0,0,false)
 for(const [x,z,a] of bancaEn.get(id)??[])rect(x,z,1.7,.6,a,0,false)
 for(const [x,z] of luzEn.get(id)??[])rect(x,z,.3,.3,0,0,false)
 if(celdaDe(CRUZ)===id)rect(...CRUZ,1.2,1.2,0,0,false)
 for(const [x,z] of [...juegos,...gym])if(celdaDe([x,z])===id)rect(x,z,1.4,1.4,0,0,false)
}
// ---------- Tanques ----------
function* tanque(k,[id,x,z,r,h,c,sitio]){
 const {b,n,T}=k,N=n===2?(r>4?22:10):r<3?6:n?12:8,y=k.altura(x,z)-.3,H=h+.3,P=(t,R,q)=>k.punto([x+R*cos(t),z+R*sin(t)],q),m=t=>[cos(t),0,sin(t)],tono=q=>new T.Color(c).multiplyScalar(q)
 const franja=(y0,y1,R,col)=>{for(let i=0;i<N;i++){const s=i/N*2*PI,e=(i+1)/N*2*PI;b.face('solid',[P(e,R,y0),P(s,R,y0),P(s,R,y1),P(e,R,y1)],col,undefined,[m(e),m(s),m(s),m(e)])}}
 const cono=(R,y0,y1,col)=>{for(let i=0;i<N;i++){const s=i/N*2*PI,e=(i+1)/N*2*PI;b.face('solid',[k.punto([x,z],y1),P(e,R,y0),P(s,R,y0)],col)}}
 if(sitio===2){// silo de concreto: cono abajo sobre cuatro patas
  if(n<1){franja(y,y+H,r,tono(1));return}
  franja(y+5.4,y+H,r,tono(1));cono(r,y+H,y+H+.5,tono(.9));for(let i=0;i<N;i++){const s=i/N*2*PI,e=(i+1)/N*2*PI;b.face('solid',[P(e,.35,y+3.2),P(s,.35,y+3.2),P(s,r,y+5.4),P(e,r,y+5.4)],tono(.85),undefined,[m(e),m(s),m(s),m(e)])}
  if(n===2)for(let i=0;i<4;i++){const t=PI/4+i*PI/2,q=[x+r*.94*cos(t),z+r*.94*sin(t)];k.rod(q,q,y,y+5.6,.13,'#7c8280')};return
 }
 franja(y,y+H,r,tono(1));cono(r,y+H,y+H+r*(sitio?.2:.07),tono(.93))
 if(!n)return
 // Virolas: la costura de cada anillo de lámina, y el borde de arriba.
 if(n===2)for(let q=2.4;q<h-.8;q+=2.4)franja(y+q,y+q+.07,r+.02,tono(.84))
 franja(y+H-.16,y+H+.03,r+.07,tono(.8));yield
 if(n<2||r<4)return
 if(sitio){// escalera de gato con su canastilla
  const q=d=>[x+(r+d)*cos(1),z+(r+d)*sin(1)],g=.028;for(const o of [-1,1]){const w=[x+(r+.25)*cos(1+o*g),z+(r+.25)*sin(1+o*g)];k.rod(w,w,y+.4,y+H+1,.035,'#8f9695')}for(let i=0;i<h;i+=1.2)k.b.rod('solid','#8f9695',k.punto(q(.3),y+1+i),k.punto(q(1),y+1+i),.03,.03,4);return
 }
 // Escalera de caracol pegada al tanque, con su baranda.
 const vueltas=(h+1)/(r*2*PI*.62),pasos=max(10,round(vueltas*26)),t0=id%7;let a=null
 for(let i=0;i<=pasos;i++){const t=t0+vueltas*2*PI*i/pasos,q=y+.3+(H-.3)*i/pasos,A=[P(t,r+.05,q),P(t,r+.8,q),P(t,r+.8,q+1)];if(a){b.face('solid',[a[0],a[1],A[1],A[0]],'#8f9695');b.face('solid',[a[0],A[0],A[1],a[1]],'#6d7473');b.rod('solid','#d8b23f',a[2],A[2],.03,.03,4);if(i%3===0)b.rod('solid','#d8b23f',A[1],A[2],.025,.025,4)}a=A;if(i%14===13)yield}
 // Baranda de la tapa y tubo de respiro.
 for(let i=0;i<N;i++){const s=i/N*2*PI,e=(i+1)/N*2*PI;b.rod('solid','#c4c8c6',P(s,r-.1,y+H+.95),P(e,r-.1,y+H+.95),.025,.025,4);if(i%2===0)b.rod('solid','#c4c8c6',P(s,r-.1,y+H),P(s,r-.1,y+H+.95),.025,.025,4)}
 k.rod([x,z],[x,z],y+H,y+H+r*.07+.9,.11,'#a3a8a6');yield
}
// Tubos del corredor del terminal, tres en paralelo sobre soportes bajos.
function tubos(k,[a,b]){
 const l=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,q=(p,d)=>[p[0]-v*d,p[1]+u*d]
 for(const [d,r,c] of k.n===2?[[-.45,.13,'#c9ccc9'],[0,.17,'#dedfdb'],[.45,.13,'#b9803c']]:[[0,.4,'#cfd1cd']])k.rod(q(a,d),q(b,d),k.altura(...a)+.75,k.altura(...b)+.75,r,c)
 if(k.n===2){const y=k.altura(...a);k.rod(q(a,-.7),q(a,.7),y+.55,y+.55,.07,'#7c8280');for(const d of [-.6,.6])k.rod(q(a,d),q(a,d),y-.1,y+.6,.07,'#7c8280')}
}
const tapia=(k,[a,b],h,w,c,tapa)=>{// murete de concreto con sus dos caras y su lomo
 const e=borde(a,b),y=max(k.altura(...a),k.altura(...b)),pie=min(k.altura(...a),k.altura(...b))-.4
 for(const s of [1,-1]){const f=s>0?borde(b,a):e;k.paño(f,0,f.largo,pie,y+h-pie,c,k.n===2?'cement':'solid',w/2)}
 const A=desde(e,0,w/2),B=desde(e,e.largo,w/2),C=desde(e,e.largo,-w/2),D=desde(e,0,-w/2);k.piso([A,B,C,D],tapa,()=>y+h)
}
// ---------- Cubiertas por franjas: el alto sale de lo que se avanza por el eje de la fachada ----------
function recorta(r,lim,s){const o=[];for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],A=(a[0]-lim)*s,B=(b[0]-lim)*s;if(A>=0)o.push(a);if(A>=0!==B>=0){const t=A/(A-B);o.push([lim,a[1]+(b[1]-a[1])*t])}}return o}
/** Techo quebrado y los muros que lo alcanzan. e: borde de la fachada; perfil: [[s,alto],...] a lo largo de ella; muro(i,L) da su color. */
function* quebrada(k,ring,e,perfil,y,techo,muro,material='solid'){
 const R=ring.map(([x,z])=>[(x-e.a[0])*e.ux+(z-e.a[1])*e.uz,-(x-e.a[0])*e.uz+(z-e.a[1])*e.ux]),de=(s,t)=>[e.a[0]+s*e.ux-t*e.uz,e.a[1]+s*e.uz+t*e.ux]
 const en=s=>{for(let i=1;i<perfil.length;i++){const [a,h]=perfil[i-1],[b,g]=perfil[i];if(s<=b||i===perfil.length-1)return h+(g-h)*(max(a,min(b,s))-a)/(b-a||1)}}
 const pie=min(...ring.map(p=>k.altura(...p)))-.4
 for(let i=1;i<perfil.length;i++){
  const a=i===1?-1e4:perfil[i-1][0],b=i===perfil.length-1?1e4:perfil[i][0],q=recorta(recorta(R,a,1),b,-1).filter((p,j,l)=>{const w=l[(j+1)%l.length];return hypot(p[0]-w[0],p[1]-w[1])>.03});if(q.length<3)continue
  k.piso(q.map(([s,t])=>de(s,t)),typeof techo==='function'?techo(i):techo,([x,z])=>y+en((x-e.a[0])*e.ux+(z-e.a[1])*e.uz),'solid')
  if(i%4===0)yield
 }
 for(let i=0;i<R.length;i++){
  const A=R[i],B=R[(i+1)%R.length],L=hypot(B[0]-A[0],B[1]-A[1]);if(L<.05)continue
  const c=[0,1];if(abs(B[0]-A[0])>.2)for(const [s] of perfil){const t=(s-A[0])/(B[0]-A[0]);if(t>.003&&t<.997)c.push(t)}c.sort((a,b)=>a-b)
  const col=muro(i,L),P=(t,h)=>k.punto(de(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t),h)
  for(let j=1;j<c.length;j++){const s=c[j-1],t=c[j],h=en(A[0]+(B[0]-A[0])*s),g=en(A[0]+(B[0]-A[0])*t);k.b.face(material,[P(t,pie),P(s,pie),P(s,y+h),P(t,y+g)],col,[L*t*.5,0,L*s*.5,0,L*s*.5,(y+h-pie)*.5,L*t*.5,(y+g-pie)*.5])}
  if(i%5===4)yield
 }
}
// Pieza de la lámina de vitrinas sobre una fachada, si la celda la trae cargada; si no, una reja oscura.
function vitrina(k,e,u,y,w,h,nombre){
 const [a,g,E,K,,,fam='']=piezas[nombre],m='carpinteria'+fam
 if(!k.mats?.[m]){k.paño(e,u-w/2,u+w/2,y,h,'#4a4f50','solid',.1);return}
 const A=desde(e,u-w/2,.1),B=desde(e,u+w/2,.1);k.b.face(m,[k.punto(B,y),k.punto(A,y),k.punto(A,y+h),k.punto(B,y+h)],new k.T.Color('#ffffff'),[a,1-K,E,1-K,E,1-g,a,1-g])
}
// ---------- Plaza de mercado La Trinidad ----------
const OCRE='#c98f3c'
function* trinidad(k){
 const ring=horario(huellas[TRINIDAD]),e=frente([-3783.5,8739.2],[-3839.5,8729.3],centro(ring)),y=k.altura(...mitad([e.a,e.q]))+.16,n=6,w=e.largo/n,perfil=[[-14,4.9]];for(let i=0;i<=n;i++){perfil.push([i*w,4.9]);if(i<n)perfil.push([(i+.5)*w,7.2])}perfil.push([e.largo+14,4.9])
 yield* quebrada(k,ring,e,perfil,y,i=>i%2?'#a9a8a2':'#9b9a95',()=>'#c4b9a2')
 if(!k.n){k.paño(e,0,e.largo,y+3.6,.7,OCRE,'solid',.2);return}
 // Tejas claras a lo largo de cada nave, como en la cubierta de verdad.
 for(let i=0;i<n;i++)for(const f of [.26,.74]){const s=(i+f)*w,h=4.9+2.3*(f<.5?f:1-f)*2+.05,q=[-4,-30].map(t=>desde(e,s,t));if(!q.every(p=>dentro(ring,...p)))continue;k.piso([desde(e,s-.45,-4),desde(e,s+.45,-4),desde(e,s+.45,-29),desde(e,s-.45,-29)],'#d9ddd8',([x,z])=>{const a=(x-e.a[0])*e.ux+(z-e.a[1])*e.uz,g=a/w-i;return y+4.9+2.3*(g<.5?g:1-g)*2+.05})}yield
 // Entre la viga y el techo, vidriera de marcos ocres que sube y baja con las naves.
 for(let i=0;i<n;i++)for(const s of [0,1]){
  const a=(i+s*.5)*w,b=a+w*.5,ha=s?7.2:4.9,hb=s?4.9:7.2,P=(u,h,o)=>k.punto(desde(e,u,o),y+h),V=(o,l,c,m)=>k.b.face(m,[P(b,l,o),P(a,l,o),P(a,ha-.2,o),P(b,hb-.2,o)],c)
  V(.05,4.3,'#5b6a6e','glass');k.b.face('solid',[P(b,hb-.3,.22),P(a,ha-.3,.22),P(a,ha+.08,.22),P(b,hb+.08,.22)],OCRE);k.b.face('solid',[P(a,ha+.08,-.1),P(a,ha+.08,.22),P(b,hb+.08,.22),P(b,hb+.08,-.1)].reverse(),'#a5732d')
  if(k.n===2)for(let j=0;j<4;j++){const u=a+(b-a)*j/4,h=ha+(hb-ha)*j/4;if(h>4.95)k.paño(e,u,u+.16,y+4.3,h-4.5,OCRE,'solid',.14)}
 }yield
 k.paño(e,0,e.largo,y+3.75,.58,OCRE,'solid',.2);k.piso([desde(e,0,.2),desde(e,e.largo,.2),desde(e,e.largo,-.1),desde(e,0,-.1)],'#a5732d',()=>y+4.33)
 // Entradas y murales alternados; la verdura asoma por las puertas.
 const u0=[.5,2.5,3.5,5.5].map(v=>v*w),cosas=['t7','ca_carnes','t7','t0']
 for(const [i,u] of u0.entries()){vitrina(k,e,u,y,4.2,3.1,cosas[i]);k.paño(e,u-2.35,u-2.1,y,3.4,'#3f7f6a','solid',.16);k.paño(e,u+2.1,u+2.35,y,3.4,'#3f7f6a','solid',.16);k.paño(e,u-2.35,u+2.35,y+3.1,.55,'#dfe3e0','solid',.18)}yield
 for(const [i,[u,W,cual]] of [[1.5*w,min(10,w*1.05),10],[3*w,3.8,6],[4.5*w,min(10,w*1.05),0],[w*5.98-w*.12,1.4,7],[w*.13,1.6,7]].entries()){const a=desde(e,max(.1,u-W/2),.05),b=desde(e,min(e.largo-.1,u+W/2),.05);mural(k.b,k.n,k.altura,[...a,...b,3.25,cual,61+i]);if(i%2)yield}
 // Letrero sobre la entrada principal.
 const q=2.5*w;k.paño(e,q-5.6,q+5.6,y+4.42,1.05,'#2c7f8c','solid',.3);poner(k.b,palabra('PLAZA LA TRINIDAD','#f4f1e4',{w:.42,h:.62,g:.12}),(s,h,d)=>k.punto(desde(e,q-s,.33+d),y+h),0,4.62,1)
 if(k.n<2)return
 // Cajas de fruta a los lados de las puertas.
 const fruta=['#d9742c','#c23b2e','#e0b33a','#6f9a3c','#8a3f5a']
 for(const [i,u] of u0.entries())for(const s of [-1,1])for(let j=0;j<3;j++){const p=desde(e,u+s*(2.9+j*.62),.75),a=atan2(e.uz,e.ux),h=.28+(j%2)*.26;k.b.box('solid','#a37b4c',p[0],y+h/2-k.altura(...p),p[1],.56,h,.42,a);k.b.box('solid',fruta[(i*2+j+(s>0?2:0))%5],p[0],y+h+.05-k.altura(...p),p[1],.5,.12,.36,a)}
}
// ---------- Outlet Factory ----------
const ROJO='#b3262c'
function* outlet(k){
 const ring=horario(huellas[OUTLET]),c=centro(ring),y=k.altura(-4050,8050)+.16,H=13,pie=min(...ring.map(p=>k.altura(...p)))-.4,L=ring.map((a,i)=>borde(a,ring[(i+1)%ring.length]))
 k.piso(ring,k.n?'#4f9a55':'#548f58',()=>y+H-(k.n?.8:0));yield
 for(const [i,e] of L.entries()){
  // Da al público por la Carrera 65, por la esquina curva y por la plazoleta; lo demás son culatas.
  const m=mitad([e.a,e.q]),bueno=m[1]>8000||m[0]<-4040&&e.uz*e.uz>.5
  k.paño(e,0,e.largo,pie,y+H-pie,bueno?ROJO:'#c9cac5')
  if(k.n){const a=desde(e,0,-.3),q=desde(e,e.largo,-.3);k.b.face('solid',[k.punto(a,y+H-.8),k.punto(q,y+H-.8),k.punto(q,y+H),k.punto(a,y+H)],'#b9bbb9');k.b.face('solid',[k.punto(e.q,y+H),k.punto(e.a,y+H),k.punto(a,y+H),k.punto(q,y+H)],bueno?'#d8d8d2':'#b5b6b1')}
  if(!bueno||e.largo<2)continue
  const w=e.largo-.24;k.paño(e,.12,w,y+.35,3.5,'#47565c',k.n?'glass':'solid',.06);k.paño(e,.12,w,y+6.5,2.6,'#47565c',k.n?'glass':'solid',.06)
  if(!k.n)continue
  k.paño(e,0,e.largo,y+4,.24,'#e8e8e2','solid',.16);k.paño(e,0,e.largo,y+9.15,.2,'#e8e8e2','solid',.14);k.paño(e,0,e.largo,y+H-.35,.38,'#8f1d23','solid',.12)
  if(k.n===2){const p=max(1,round(e.largo/4.2));for(let j=0;j<=p;j++){const u=min(e.largo-.3,max(0,e.largo*j/p-.15));k.paño(e,u,u+.3,y,4,'#dcdcd6','solid',.13);k.paño(e,u+.1,u+.18,y+6.5,2.6,'#c9cbc8','solid',.1)}if(e.largo>30)for(let j=0;j<p*2;j++)k.paño(e,e.largo*(j+.5)/p/2,e.largo*(j+.5)/p/2+.05,y+9.4,3.1,'#8f1d23','solid',.03)}
  if(i%3===2)yield
 }
 if(!k.n)return
 // Paneles solares en dos paños, claraboyas y equipos, según la cubierta.
 const u=borde([-4043.1,7844.7],[-4090,8007.3]),q=(s,t)=>[u.a[0]+u.ux*s-u.uz*t,u.a[1]+u.uz*s+u.ux*t],dentroT=p=>dentro(ring,...p);let puestos=0
 for(let s=34;s<172;s+=6.4)for(let t=8;t<58;t+=8.6){const r=[q(s,-t),q(s+5.6,-t),q(s+5.6,-t-7.6),q(s,-t-7.6)];if(!r.every(dentroT)||(floor(s/26)%4===2&&t>26&&t<44))continue;k.piso(horario(r),'#22303c',()=>y+H-.45);if(++puestos%24===0)yield}
 for(const [s,t] of [[70,34],[118,34],[24,20]]){const p=q(s,-t);if(dentroT(p))k.b.box('solid','#c9c6bb',p[0],y+H+.9-k.altura(...p),p[1],9,2.6,6,atan2(u.uz,u.ux))}yield
 // Letrero en la esquina curva y en la plazoleta.
 const logo=palabra('OUTLET FACTORY','#f6f4ee',{w:.92,h:1.45,g:.3});for(const [a,b,esc] of [[[-4090,8007.3],[-4043.1,7844.7],1.25],[[-4002,8046.2],[-4029.4,8057],1]]){const e=frente(a,b,c),s=esc>1?(hypot(e.a[0]-a[0],e.a[1]-a[1])<1?16:e.largo-16):e.largo/2;poner(k.b,logo,(x,h,d)=>k.punto(desde(e,s-x,.12+d),h),0,y+10.2,esc)}
}
// ---------- Parroquia San Rafael Arcángel: nave de ladrillo arena con ranuras verticales y cinta de ventanas ----------
const ARENA='#cdab7e'
function* rafael(k){
 const ring=horario(huellas[RAFAEL]),e=frente([-2869.6,8423.4],[-2874.2,8447.5],centro(ring)),y=k.altura(...mitad([e.a,e.q]))+.16,s0=hypot(e.a[0]+2869.6,e.a[1]-8423.4)<1,L=e.largo,cima=s0?L*.66:L*.34
 yield* quebrada(k,ring,e,[[-12,5.4],[0,s0?5.6:6.4],[cima,9.2],[L,s0?6.4:5.6],[L+12,5.4]],y,'#6b4c42',()=>ARENA)
 if(!k.n)return
 // Cinta de ventanas, cornisa corrida y, arriba, las ranuras.
 for(let i=0;i<4;i++){const a=1+i*(L-2)/4;k.paño(e,a,a+(L-2)/4-.5,y+1.5,1.1,'#48575c','glass',.06);k.paño(e,a-.08,a+(L-2)/4-.42,y+1.38,.12,'#8a6a4c','solid',.12)}
 k.paño(e,0,L,y+3,.22,'#b98a5c','solid',.35);k.piso([desde(e,0,.35),desde(e,L,.35),desde(e,L,-.05),desde(e,0,-.05)],'#a87a4e',()=>y+3.22)
 for(let i=0;i<6;i++){const u=L*(i+.7)/6.4;k.paño(e,u-.22,u+.22,y+3.7,1.7,'#3a4448','glass',.06)}yield
 // Entrada por la plazoleta del norte.
 const f=frente([-2872.3,8416.5],[-2887.3,8413.1],centro(ring));k.paño(f,f.largo/2-1.6,f.largo/2+1.6,y,3,'#6a4630','solid',.08);k.paño(f,f.largo/2-1.9,f.largo/2+1.9,y+3,.3,'#8a6a4c','solid',.2);if(k.n===2)k.paño(f,f.largo/2-.03,f.largo/2+.03,y,3,'#3d291c','solid',.1)
}
function cruz(k){const y=k.altura(...CRUZ),[x,z]=CRUZ;k.box(CRUZ,y,1.2,.5,1.2,'#b9b4a6');k.box(CRUZ,y+.5,.42,9,.42,'#e4e1d6');k.box(CRUZ,y+7.2,2.6,.42,.42,'#e4e1d6',.24)}
// ---------- Parroquia Santa Águeda: nave de ocho lados, blanca, con techo rojo ----------
function* agueda(k){
 const nave=horario([[-2223.4,9984.8],[-2203.8,9988.4],[-2204.3,10000.1],[-2198.6,10008.3],[-2200.8,10020.1],[-2209,10025.7],[-2220.8,10023.5],[-2226.5,10015.3]]),anexo=horario([[-2243.4,10002.3],[-2240.8,9983.4],[-2223.6,9985.6],[-2224.6,10005.6]]),c=centro(nave),y=k.altura(...c)+.16,pie=min(...[...nave,...anexo].map(p=>k.altura(...p)))-.4,B='#e6e4dc',R='#b43a30'
 for(const [i,a] of nave.entries()){const e=borde(a,nave[(i+1)%nave.length]);k.paño(e,0,e.largo,pie,y+4.6-pie,B);if(k.n){k.paño(e,.6,e.largo-.6,y+3.5,.75,'#5a3a38','glass',.05);k.paño(e,0,e.largo,pie,y+.6-pie,'#b9b5aa','solid',.05)}
  const f=q=>[c[0]+(q[0]-c[0])*1.07,c[1]+(q[1]-c[1])*1.07],A=f(e.a),Q=f(e.q);k.b.face('solid',[k.punto(c,y+8.4),k.punto(Q,y+4.45),k.punto(A,y+4.45)],new k.T.Color(R).multiplyScalar(i%2?.94:1));if(k.n)k.b.face('solid',[k.punto(Q,y+4.2),k.punto(A,y+4.2),k.punto(A,y+4.45),k.punto(Q,y+4.45)],'#8f2c26')}yield
 for(const [i,a] of anexo.entries()){const e=borde(a,anexo[(i+1)%4]);k.paño(e,0,e.largo,pie,y+3.6-pie,B);if(k.n===2&&e.largo>12&&i%2)for(let u=2;u<e.largo-2;u+=3.4)k.paño(e,u,u+1.4,y+1.2,1.3,'#48575c','glass',.05)}k.piso(anexo,'#a8a59c',()=>y+3.6);yield
 // Frente blanco con arco rojo y espadaña, hacia el sendero de la Carrera 38A.
 const e=frente([-2224.6,10005.6],[-2226.5,10015.3],c),m=e.largo/2,T=y+6.6;k.b.face('solid',[k.punto(desde(e,m+3.4,.4),pie),k.punto(desde(e,m-3.4,.4),pie),k.punto(desde(e,m-3.4,.4),y+5),k.punto(desde(e,m+3.4,.4),y+5)],B);k.b.face('solid',[k.punto(desde(e,m+3.4,.4),y+5),k.punto(desde(e,m-3.4,.4),y+5),k.punto(desde(e,m,.4),T)],B)
 if(!k.n)return
 const arco=(r,h,o,col)=>{k.paño(e,m-r,m+r,y,h,col,'solid',o);for(let i=0;i<8;i++){const P=t=>k.punto(desde(e,m+r*cos(t),o),y+h+r*sin(t));k.b.face('solid',[P(i*PI/8),k.punto(desde(e,m,o),y+h),P((i+1)*PI/8)].reverse(),col)}}
 arco(1.75,2.5,.43,'#d8d4c8');arco(1.45,2.5,.47,'#8f2c26');if(k.n===2)k.paño(e,m-.03,m+.03,y,3.9,'#5a1c18','solid',.5)
 const t=desde(e,m+4.6,-.4),a=atan2(e.uz,e.ux);k.box(t,pie,1.5,y+8.6-pie,.7,B,a);k.box(t,y+8.6,1.9,.25,1,R,a);k.rod(t,t,y+8.8,y+10.4,.06,'#4a4d4e');k.rod(desde(e,m+4.6-.45,-.4),desde(e,m+4.6+.45,-.4),y+9.9,y+9.9,.06,'#4a4d4e');if(k.n===2)k.box(desde(e,m+4.6,-.02),y+6.6,.7,1.1,.1,'#3a3d3e',a)
}
// ---------- Parroquia Madre y Reina del Carmelo: ladrillo, cinta de ventanas y techo gris plegado, junto al parque La Igualdad ----------
const templo=[[-4863.6,8798.8],[-4854.4,8798.1],[-4840.5,8791],[-4832.9,8808.6],[-4836.9,8821.5],[-4855,8830.3],[-4860.5,8816.1],[-4864.4,8814.9],[-4860.7,8806]],casaCural=[[-4832.9,8808.6],[-4828.3,8810.1],[-4822.4,8825.3],[-4823.6,8829.9],[-4832.4,8835.3],[-4841.8,8825.2],[-4836.7,8822.8],[-4835.6,8819.8]]
function* carmelo(k){
 const y=k.altura(...centro(templo))+.16,m=k.n===2?'ladrilloFoto':'solid',col=m==='solid'?'#a5614a':'#e0b79c'
 for(const [r,H,cima,tonos] of [[templo,4.7,9.4,['#74787a','#686c6e']],[casaCural,3.4,5.6,['#a8452f','#9a3d29']]]){
  const q=horario(r),c=centro(q),pie=min(...q.map(p=>k.altura(...p)))-.4,f=p=>[c[0]+(p[0]-c[0])*1.04,c[1]+(p[1]-c[1])*1.04]
  for(const [i,a] of q.entries()){const e=borde(a,q[(i+1)%q.length]),A=f(e.a),Q=f(e.q);k.paño(e,0,e.largo,pie,y+H-pie,col,m)
   if(k.n&&e.largo>4){k.paño(e,.8,e.largo-.8,y+H*.55,1.1,'#3f4c51','glass',.06);k.paño(e,.5,e.largo-.5,y+H-.6,.18,'#d8d3c6','solid',.16)}
   // Cada paño del techo sube hacia una punta: en el templo queda plegado, como en la aérea.
   const h=r===templo?[i%2?.9:0,i%2?0:.9]:[0,0];if((Q[0]-A[0])*(c[1]-A[1])-(Q[1]-A[1])*(c[0]-A[0])>.05){k.b.face('solid',[k.punto(c,y+cima),k.punto(Q,y+H+h[1]),k.punto(A,y+H+h[0])],tonos[i%2]);k.b.face('solid',[k.punto(Q,y+H-.3),k.punto(A,y+H-.3),k.punto(A,y+H+h[0]),k.punto(Q,y+H+h[1])],'#55595b')}
  }yield
 }
}
// Edificio largo y cubo blanco de la Carrera 57 con Calle 22A, con su plazoleta de jardines curvos: Catastro lo trae como un bloque macizo
// de seis pisos. Sin letrero: no se alcanzó a leer.
const jardines=[[-3269.5,6197.6,7],[-3218.4,6207.4,8],[-3192.6,6213.6,8.5],[-3163.2,6213.4,6],[-3135.1,6230.5,9]],explanada=[[-3250.9,6175.3],[-3114.8,6221.9],[-3122.8,6250.8],[-3258.2,6202.4]]
function* largo(k){
 const q=horario(huellas[LARGO]),y=k.altura(...centro(q))+.16,pie=min(...q.map(p=>k.altura(...p)))-.4,H=9.6
 k.ground(explanada,.17,'#b7a596','solid',true);yield
 if(k.n)for(const [x,z,r] of jardines){const a=x*.7,g=Array.from({length:14},(_,i)=>{const t=i/14*2*PI,R=r*(.72+.28*cos(2*(t-a)));return [x+R*cos(t),z+R*.8*sin(t)]});k.ground(g,.2,'#6f8f4d','solid',true);if(k.n===2)for(const [i,p] of g.entries())k.strip(p,g[(i+1)%14],.5,.24,'#e4e0d6','solid',true);yield}
 for(const [i,a] of q.entries()){const e=borde(a,q[(i+1)%4]);k.paño(e,0,e.largo,pie,y+H-pie,'#dcd2c4');for(const h of [1,5.4])k.paño(e,.8,e.largo-.8,y+h,2.6,'#48575c',k.n?'glass':'solid',.06);if(k.n===2)for(let u=2;u<e.largo-1;u+=3.2)k.paño(e,u,u+.35,y+.6,7.8,'#cfc4b4','solid',.22);yield}
 k.piso(q,'#cbb9a8',()=>y+H);if(!k.n)return
 const e=borde([-3242.5,6149.4],[-3103.8,6190.7]);for(const [u,w] of [[52,24],[100,28]])k.piso([desde(e,u,-10),desde(e,u+w,-10),desde(e,u+w,-15),desde(e,u,-15)],'#5f7378',()=>y+H+.06)
}
function* cubo(k){const q=horario(huellas[CUBO]),y=k.altura(...centro(q))+.16,pie=min(...q.map(p=>k.altura(...p)))-.4;for(const [i,a] of q.entries()){const e=borde(a,q[(i+1)%4]);k.paño(e,0,e.largo,pie,y+3.4-pie,'#48575c',k.n?'glass':'solid');k.paño(e,0,e.largo,y+3.4,6.6,'#e6e7e3','solid',.3);if(k.n===2)for(let h=3.9;h<9.8;h+=.7)k.paño(e,.1,e.largo-.1,y+h,.12,'#b9bdbb','solid',.34)}yield;k.piso(q,'#d6d9d7',()=>y+10)}
// Pista de trote, faroles y cancha sintética del parque La Igualdad.
const CANCHA=[[-4785.8,8826.3],[-4752.6,8919.4],[-4693.9,8898.3],[-4727.2,8805.3]],ovalo=(d,r=9)=>{const p=horario(CANCHA),o=[];for(let i=0;i<4;i++){const a=p[(i+3)%4],b=p[i],c=p[(i+1)%4],u=borde(a,b),v=borde(b,c),s=d-r;const C=[b[0]+u.uz*s+v.uz*s,b[1]-u.ux*s-v.ux*s],t0=atan2(-u.ux,u.uz);for(let j=0;j<=5;j++){const t=t0+PI/2*j/5;o.push([C[0]+r*cos(t),C[1]+r*sin(t)])}}return o}
const pista=partir(lados(ovalo(5.2)),8),luces=[0,1,2,3,4,5].map(i=>{const [a,b,c,d]=horario(CANCHA),l=i<3?borde(a,b):borde(c,d),L=l.largo>70?l:i<3?borde(b,c):borde(d,a);return desde(L,L.largo*(.12+.38*(i%3)),9)})
const pistaEn=por(pista,mitad),luzEn=por(luces,p=>p)
// ---------- Paseo ----------
function farol(k,[x,z,a]){const y=k.altura(x,z),u=-sin(a),v=cos(a);k.rod([x,z],[x,z],y-.2,y+5.2,.075,'#4f5655');if(k.n<2)return;k.box([x,z],y,.34,.35,.34,'#8b8f8c',a);k.rod([x,z],[x+u*.9,z+v*.9],y+5,y+5.2,.04,'#4f5655');k.box([x+u*1.1,z+v*1.1],y+5.16,.28,.09,.62,'#d9d6c4',a)}
export const celdasHitos=[...new Set([...S.celdas,...suyas,...pistaEn.keys(),...luzEn.keys(),'-19_35'])]
export async function prepararCelda(id){await S.prepararCelda?.(id)}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id,s=tools(b,altura,T,n),h=herramientas(b,altura,T),k={...s,...h,b,T,n,mats,box:s.box}
 for(const q of tanqueEn.get(id)??[]){yield* tanque(k,q);yield}
 for(const q of n?muretes.get(id)??[]:[])tapia(k,q,.95,.3,'#c3beb1','#d3cec1');yield
 for(const [i,q] of (pañosEn.get(id)??[]).entries()){tapia(k,q,3,.22,i%2?'#aaa79d':'#b2afa5','#c9c5b9');if(i%6===5)yield}
 for(const q of n?tuboEn.get(id)??[]:[])tubos(k,q);yield
 for(const [p,f] of [[TRINIDAD,trinidad],[OUTLET,outlet],[RAFAEL,rafael],[AGUEDA,agueda],[CARMELO,carmelo],[LARGO,largo],[CUBO,cubo]])if(S.deId.get(p)===id){yield* f(k);yield}
 for(const [a,c] of pistaEn.get(id)??[])k.strip(a,c,3.6,.176,'#6f6360','solid',true);yield
 for(const [x,z] of n?luzEn.get(id)??[]:[]){const y=altura(x,z);k.rod([x,z],[x,z],y-.2,y+13,.14,'#8b9190');if(n===2)for(const s of [-1,1])k.box([x+s*.7,z],y+12.7,.9,.5,.3,'#d9dcd8',.4*s)}
 if(n&&celdaDe(CRUZ)===id)cruz(k)
 for(const L of parqueaderos)yield* dibujarLote(k,s,L,id,mats)
 if(celdaDe(centro(atrio))===id){k.ground(atrio,.17,'#a98e80','solid',true);yield;if(n===2)for(const r of [14,24,34]){let a=null;for(let i=0;i<=30;i++){const t=-.4+i*.115,p=[-4072+r*cos(t),8050+r*sin(t)];if(a&&dentro(atrio,...p)&&dentro(atrio,...a))k.strip(a,p,.7,.183,'#cfc8bb','solid',true);a=p}yield}}
 for(const [x,z] of n?materaEn.get(id)??[]:[]){k.box([x,z],altura(x,z)+.16,1.5,.5,1.5,ROJO);k.box([x,z],altura(x,z)+.66,1.1,.35,1.1,'#5c7f45')}yield
 for(const [i,[x,z,X,Z]] of (fajaEn.get(id)??[]).entries()){k.strip([x,z],[X,Z],2.28,.171,'#ab7b69',n?'pavers':'solid',true);if(i%8===7)yield}
 if(n)for(const [i,q] of (farolEn.get(id)??[]).entries()){farol(k,q);if(i%6===5)yield}
 if(celdaDe(plaza[0])===id){k.ground(plaza,.18,'#a08275',n?'pavers':'solid',true);yield}
 if(n===2)yield* dibujarParques(b,id,n,altura,[...(bancaEn.get(id)??[]).map(([x,z,a],i)=>['banca',x,z,a,i]),...juegos.filter(p=>celdaDe(p)===id).map((p,i)=>['juego',...p,i]),...gym.filter(p=>celdaDe(p)===id).map((p,i)=>['gym',...p,i])])
}
