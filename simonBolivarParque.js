// Parque Simón Bolívar, lo que le faltaba: la Plaza de Eventos con sus gradas de pasto, la cascada del lago, el parqueadero de la
// Calle 53 con hileras de árboles, botes, porterías, y el escenario Vive Claro del lote de enfrente con sus dos graderías.
// Trazado: imagen aérea y OpenStreetMap (ODbL). Lago, templete, juegos y senderos siguen en simonBolivar.js.
import {tools} from './parquesSalitre.js'
import {cupo} from './cupos.js'
import {C,R,orilla} from './simonBolivarPlano.js'
import {palabra} from './simonBolivarComercio.js'
const {hypot,atan2,ceil,floor,round,min,max,sin,cos,PI,abs}=Math
export const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),giro=(a,b)=>atan2(b[1]-a[1],b[0]-a[0])
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
export const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const aLinea=(l,x,z)=>l.slice(1).reduce((m,b,i)=>{const a=l[i],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return min(m,hypot(x-a[0]-u*t,z-a[1]-v*t))},1e9)
const enCelda=(p,id)=>{
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p
 for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[mezcla(a,b,v/(v-w))]:[])]})
 return q.length>2?q:null
}
// ---------- Plaza de Eventos ----------
const disco=Array.from({length:40},(_,i)=>[C[0]+R*cos(i*PI/20),C[1]+R*sin(i*PI/20)])
const norte=[[-3003.5,3416],[-2966,3420],[-2927,3513],[-2949,3519]],sur=[[-2901,3594],[-2881,3585],[-2814,3684],[-2797,3730],[-2836,3752],[-2866,3697]]
const lente=[...orilla.o,...[...orilla.e].reverse()],duro=(x,z,m=0)=>hypot(x-C[0],z-C[1])<R+m||dentro(norte,x,z)||dentro(sur,x,z)
// Escalones de pasto: paralelas a la orilla, hacia adentro, cortadas donde empieza el piso duro.
const correr=(l,d)=>l.map((p,i)=>{const a=l[max(0,i-1)],b=l[min(l.length-1,i+1)],L=largo(a,b);return [p[0]-(b[1]-a[1])/L*d,p[1]+(b[0]-a[0])/L*d]})
const partir=(l,paso)=>l.slice(1).flatMap((q,i)=>{const a=l[i],n=max(1,ceil(largo(a,q)/paso));return Array.from({length:n},(_,j)=>[mezcla(a,q,j/n),mezcla(a,q,(j+1)/n)])})
const gradas=[['o',-1],['e',1]].flatMap(([k,s])=>[5,9,13,17,21].flatMap((d,i)=>partir(correr(orilla[k],s*d),7.5).filter(([a,b])=>[a,b,mezcla(a,b,.5)].every(p=>!duro(...p,2.5)&&dentro(lente,...p))).map(t=>({t,i}))))
const anden=['o','e'].flatMap(k=>partir(orilla[k],7.5))
const escaleras=[[-2978,3524,.3],[-2961,3556,.35],[-2948,3578,.45],[-2927.5,3610.6,.6],[-2880.6,3539,.6],[-2893,3517,.65],[-2845,3638.8,.3]]
const mastiles=['o','e'].flatMap(k=>[.09,.27,.45,.63,.81].map(t=>{const l=correr(orilla[k],k==='o'?2.6:-2.6),g=t*(l.length-1),i=floor(g);return mezcla(l[i],l[i+1],g-i)}))
// Espigas del pavimento a lo largo de los dos ejes, como en la foto aérea.
const espigas=[[[-2984,3418],[-2938,3516],[17,9.6]],[[-2840,3734],[-2891,3590],[20,9.6]]].flatMap(([a,b,[w0,w1]])=>{const L=largo(a,b),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],l=[];for(let s=4;s<L-13;s+=8.5)for(const k of [-1,1]){const w=(w0+(w1-w0)*(s+8)/L)*.86;l.push([[a[0]+u[0]*s,a[1]+u[1]*s],[a[0]+u[0]*(s+10)-u[1]*w*k,a[1]+u[1]*(s+10)+u[0]*w*k]])}return l})
const emblema=[4,3,2,1].flatMap((n,f)=>Array.from({length:n},(_,i)=>[C[0]+4+(i-(n-1)/2)*4.7,C[1]+6-f*4.2,['#c9c6bc','#4a78ad','#b54a40','#d6a63a','#e6e2d6'][(f*2+i)%5]]))
// ---------- Parqueadero ----------
const lote=[[-2724,4258],[-2676,4264],[-2668,4300],[-2672,4350],[-2688,4392],[-2722,4422],[-2766,4431],[-2808,4428],[-2814,4398],[-2786,4376],[-2762,4342],[-2740,4300]]
const r=[-.43,.903],q=[.903,.43],eje0=[-2733,4300],fila=(i,s)=>[eje0[0]+q[0]*i*17.5+r[0]*s,eje0[1]+q[1]*i*17.5+r[1]*s]
const hileras=[],puestos=[]
for(let i=-2;i<5;i++)for(let s=-70;s<170;s+=2.8){const p=fila(i,s);if(!dentro(lote,...p))continue
 if(round(s/2.8)%3===0&&dentro(lote,...fila(i,s+3))&&dentro(lote,...fila(i,s-3)))hileras.push(p)
 for(const k of [-1,1]){const c=[p[0]+q[0]*4.2*k,p[1]+q[1]*4.2*k];if(i>=-1&&i<4&&[-4,4].every(e=>dentro(lote,c[0]+q[0]*e+r[0]*e*.4,c[1]+q[1]*e+r[1]*e*.4)))puestos.push([...c,k])}}
const taquilla=[-2754,4322]
export const parqueaderos=[{id:'simonBolivar.calle53',suelo:.17,cupos:puestos.map(([x,z,k])=>cupo(x,z,atan2(q[0]*k,-q[1]*k),{ocupado:azar(x,z)<.36}))}]
// ---------- Cascada ----------
const caida=[[-2873,4379],[-2851.5,4431]],pozo=[[-2858,4428],[-2851,4430],[-2845.5,4436],[-2845,4446],[-2848.5,4456],[-2852,4462],[-2853.5,4452],[-2857,4441]]
// El sendero del borde del lago cruza por encima entre el segundo y el cuarto tramo.
const vasos=Array.from({length:9},(_,i)=>({a:mezcla(...caida,i/9),b:mezcla(...caida,(i+1)/9),h:1.15-i*.11})).filter((_,i)=>i!==2&&i!==3)
const botes=[[-2856,4323,.4,0],[-2860,4328,1.2,1],[-3096,3990,2.1,0],[-3120,4032,.6,2],[-3040,4180,1.7,1],[-3172,4120,2.6,0],[-2985,4262,.2,2],[-3154,3880,1.1,1],[-3132,3745,2.4,0],[-3210,4080,.9,2]]
// ---------- Porterías ----------
const porterias=[{p:[-2988,3405],a:.45,ancho:26,letrero:true},{p:[-2672,3924],a:1.62,ancho:16},{p:[-3302,4392],a:.13,ancho:12},{p:[-3418,3354],a:1.37,ancho:14}]
// ---------- Vive Claro ----------
const tribunas=[{id:2214061568,celda:'-12_18',fuera:[[-3191.5,4627.5],[-3114.4,4554.2],[-3074.6,4555.6],[-3040.5,4601.5]],dentro:[[-3169.7,4660.5],[-3102.2,4598.6],[-3089.7,4599],[-3065,4616.4]]},
 {id:2214065664,celda:'-12_19',fuera:[[-3023.2,4610],[-2983.8,4652],[-2984.8,4691.6],[-3067.4,4769.3]],dentro:[[-3052.6,4637.3],[-3028.2,4664.5],[-3028.5,4677.2],[-3094.8,4740.4]]}]
const tarima={p:[-3156,4757],a:.71,w:52,d:18},campo=[[-3150,4694],[-3100,4650],[-3078,4650],[-3052,4672],[-3052,4686],[-3108,4737]]
const recinto=[[-3258,4640],[-3232,4627],[-3122,4527],[-3088,4527],[-2972,4642],[-2972,4700],[-3066,4800],[-3118,4866],[-3160,4888],[-3252,4888]]
const potrero=[[-3262,4498],[-3122,4512],[-2900,4541],[-2806,4553],[-2790,4562],[-2935,4730],[-3060,4875],[-3075,4902],[-3120,4902],[-3112,4866],[-2972,4700],[-2972,4642],[-3088,4527],[-3122,4527],[-3232,4627]]
// Pasto a los lados de la carrilera, entre la Avenida 60 y la Calle 53: salía como una losa de veinte metros.
const carrilera=[[-2698,4406],[-2675,4402],[-2673,4411],[-2757,4506],[-2778,4506]]
const taquillas=[[-3068,4522],[-3052,4524],[-3036,4526]]
export const predios=new Map([...tribunas.map(t=>[t.id,t.celda]),...[2214426112,2214426113,2214426114,2214426115].map(i=>[i,'-11_15'])])
export const sustituye=(id,celda)=>predios.get(id)===celda
// Museo de los Niños: chocaba el lote entero y no sus tres pabellones (simonBolivar.js).
const pabellones=[[-2723,3407,12.5,66,1.62],[-2725,3451,13.4,32,1.6],[-2716.2,3472,24.2,24.1,1.64]].map(([x,z,w,d,a])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+u*d/2*cos(a)+v*w/2*sin(a),z-u*d/2*sin(a)+v*w/2*cos(a)]))
// Oficinas del parque: cuatro naves de cubierta azul. Catastro las trae corridas 77 m al suroriente, encima de los senderos.
const CORRE=[-39.5,-66.5],naves=[[2214426112,[[-2752.5,3645.6],[-2747.8,3636.7],[-2719,3652],[-2723.7,3660.9]]],[2214426113,[[-2696.6,3691.3],[-2720,3639.1],[-2710.4,3634.8],[-2687,3687]]],[2214426114,[[-2737.5,3673.2],[-2716.8,3664.9],[-2712.5,3674.3],[-2733.2,3682.6]]],[2214426115,[[-2741.5,3689.6],[-2722.6,3682.4],[-2720.8,3687.2],[-2739.7,3694.6]]]].map(([id,p])=>({id,p:p.map(([x,z])=>[x+CORRE[0],z+CORRE[1]])}))
const huellas=Object.fromEntries(tribunas.map(t=>[t.id,[[...t.fuera,...[...t.dentro].reverse()]]]))
huellas[2214422016]=pabellones;for(const q of naves)huellas[q.id]=[q.p]
/** Las graderías chocan por su contorno dibujado. */
export const huellasCentro=predio=>huellas[predio]
const cajas=[lente,norte,sur,lote,recinto,potrero,carrilera,pozo,...tribunas.map(t=>t.fuera),taquillas,...naves.map(q=>q.p)]
export const celdasParque=[...new Set([...cajas.flatMap(p=>{const X=p.map(q=>q[0]),Z=p.map(q=>q[1]),l=[];for(let i=floor((min(...X)+128)/256);i<=floor((max(...X)+128)/256);i++)for(let j=floor((min(...Z)+243)/256);j<=floor((max(...Z)+243)/256);j++){const id=i+'_'+j;if(enCelda(p,id))l.push(id)}return l}),...botes.map(b=>celdaDe(b)),...porterias.map(b=>celdaDe(b.p))])].sort()
const mias=new Set(celdasParque)
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.simonBolivarParque)return
 d.simonBolivarParque=true
 // Sobran los senderos sueltos del mapa dentro de la plaza, la vía suelta del parqueadero y el dibujo común de la cascada.
 d[2]=d[2].filter(z=>!(z[0]>=6&&z[0]<=8&&z[1].length&&z[1].every(p=>dentro(lente,...p)||duro(...p,3))))
 for(const z of d[2])if(z[0]===9&&z[1].length&&z[1].every(p=>aLinea(caida,...p)<9))z[2]='simonBolivar'
 for(const v of d[0])if(v[2]==='Vía de servicio'&&v[3].every(p=>p[0]>-2790&&p[0]<-2660&&p[1]>4280&&p[1]<4430))v.sobra=true
 // Sus andenes también; a esta altura los bordes siguen en decímetros.
 if(id==='-11_17'||id==='-11_18'||id==='-10_17'||id==='-10_18')d[4]=d[4].filter(l=>!l.every(([x,z])=>x>-27900&&x<-26600&&z>42800&&z<44300))
 if(d[0].some(v=>v.sobra)){const {zonaTM,bajoTablero,sinAnden,tonoPasto}=d[0];d[0]=d[0].filter(v=>!v.sobra);for(const [k,v] of Object.entries({zonaTM,bajoTablero,sinAnden,tonoPasto}))if(v!==undefined)d[0][k]=v}
 for(const [t,p,m] of [[1,lente],[5,norte,'losa'],[5,sur,'losa'],[5,disco,'losa'],[1,potrero],[1,carrilera],[5,recinto,'recebo'],[5,lote,'recebo']]){const g=enCelda(p,id);if(g)d[2].push(m?[t,g,m]:[t,g])}
 d[3]=d[3].filter(([x,z])=>!dentro(lente,x,z)&&!duro(x,z,2)&&!dentro(lote,x,z)&&aLinea(orilla.o,x,z)>3&&aLinea(orilla.e,x,z)>3&&aLinea(caida,x,z)>4&&!dentro(pozo,x,z)&&!dentro(recinto,x,z)&&!naves.some(q=>dentro(q.p,x,z)||aLinea([...q.p,q.p[0]],x,z)<2.2)&&porterias.every(o=>hypot(o.p[0]-x,o.p[1]-z)>9))
 for(const [x,z] of hileras)if(celdaDe([x,z])===id&&azar(x,z,3)<.8)d[3].push([round(x*10)/10,round(z*10)/10,5+floor(5*azar(x,z,1)),floor(5*azar(x,z,2))])
}
export function murosInstitucionales(id,rect){
 const pon=(x,z,w,f,a=0)=>{if(celdaDe([x,z])===id)rect(x,z,w,f,a)}
 for(const [x,z] of mastiles)pon(x,z,.6,.6)
 for(const {a,b} of vasos)pon(...mezcla(a,b,.5),largo(a,b),4.4,giro(a,b))
 pon(...taquilla,3,2.4,giro([0,0],q));pon(...tarima.p,tarima.w,tarima.d,tarima.a);for(const [x,z] of taquillas)pon(x,z,5,3,.13)
 for(const {p,a,ancho} of porterias)for(const s of [-1,1])pon(p[0]+cos(a)*s*(ancho/2+1.4),p[1]+sin(a)*s*(ancho/2+1.4),2.8,.8,a)
}
const rgb=c=>typeof c==='number'?c:parseInt(c.slice(1),16)
export function* dibujar(b,t,n,_d,altura,T,mats={}){
 const id=t.id;if(!mias.has(id))return
 const k=tools(b,altura,T,n),aqui=p=>celdaDe(p)===id,medio=([a,c])=>mezcla(a,c,.5),P=(x,y,z)=>[x,y-altura(x,z),z]
 const caja=(p,y,w,h,d,c,a=0,m='solid')=>b.box(m,rgb(c),p[0],y+h/2-altura(...p),p[1],w,h,d,a)
 const pared=(a,c,y0,y1,color,m='solid',e=2)=>{const l=largo(a,c)/e;b.face(m,[P(a[0],y0,a[1]),P(a[0],y1,a[1]),P(c[0],y1,c[1]),P(c[0],y0,c[1])],rgb(color),[0,y0/e,0,y1/e,l,y1/e,l,y0/e])}
 // Piso tendido en triángulos cortos, sin el corte de textura de las piezas comunes y siempre por encima del prado de base.
 function* tender(p,h,color,m='paving',rep=2.4,paso=7.8){const g=enCelda(p,id);if(!g)return;const x0=round(g[0][0]/48)*48,z0=round(g[0][1]/48)*48,cola=T.ShapeUtils.triangulateShape(g.map(q=>new T.Vector2(...q)),[]).map(f=>f.map(i=>g[i]));let c=0
  while(cola.length){const f=cola.pop(),l=f.map((a,i)=>largo(a,f[(i+1)%3])),j=l.indexOf(max(...l));if(l[j]>paso){const a=f[j],e=f[(j+1)%3],o=mezcla(a,e,.5);cola.push([a,o,f[(j+2)%3]],[o,e,f[(j+2)%3]]);continue}
   if((f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0])>0)f.reverse();b.face(m,f.map(q=>[q[0],h+k.cota(q),q[1]]),color,f.flatMap(([x,z])=>[(x-x0)/rep,(z-z0)/rep]));if(++c%90===0)yield}}
 if(n)for(const [p,h] of [[norte,.196],[sur,.196],[disco,.2]])yield* tender(p,h,0xb4b7bd)
 // El campo del escenario: grama sobre el recebo.
 if(n)yield* tender(campo,.2,0x86ad68,'grass',5)
 // Plaza de Eventos: orilla en losa, escalones, espigas, emblema, escaleras amarillas y mástiles de luz.
 for(const [i,s] of anden.entries())if(aqui(medio(s))){k.strip(...s,3.4,.2,0xb4b7bd,'paving',true);if(i%8===7)yield}
 for(const [i,{t:s}] of gradas.entries())if(n&&aqui(medio(s))){const [a,c]=s,l=largo(a,c)||1,v=[-(c[1]-a[1])/l*.21,(c[0]-a[0])/l*.21],h=.27
  k.strip(a,c,.42,h,0x8d8c7e,'solid',true);if(n===2)for(const e of [-1,1]){const A=[a[0]+v[0]*e,a[1]+v[1]*e],B=[c[0]+v[0]*e,c[1]+v[1]*e],o=e<0?[A,B]:[B,A];pared(...o,altura(...o[0])+.1,altura(...o[0])+h,0x77766a)}
  if(i%10===9)yield}
 if(n){for(const [i,s] of espigas.entries())if(aqui(medio(s))){for(const p of partir(s,3.6))k.strip(...p,.64,.23,0x7d8086,'paving',true);if(i%6===5)yield}
  for(const f of [R-.8,R-9])for(let i=0;i<40;i++){const p=g=>[C[0]+f*cos(g*PI/20),C[1]+f*sin(g*PI/20)],s=[p(i),p(i+1)];if(aqui(medio(s)))k.strip(...s,.5,.232,0x7d8086,'paving',true)}yield}
 if(n)for(const [x,z,c] of emblema)if(aqui([x,z]))for(let i=0;i<(n===2?6:1);i++){if(n<2){k.ground(Array.from({length:6},(_,g)=>[x+2.2*cos(g*PI/3),z+2.2*sin(g*PI/3)]),.24,rgb(c),'solid',true);continue}
  const g=i*PI/3,o=[x+1.45*cos(g),z+1.45*sin(g)];k.ground(Array.from({length:6},(_,e)=>[o[0]+.78*cos(e*PI/3),o[1]+.78*sin(e*PI/3)]),.24,rgb(c),'solid',true);if(!i)k.ground(Array.from({length:6},(_,e)=>[x+.62*cos(e*PI/3),z+.62*sin(e*PI/3)]),.246,rgb('#d6a63a'),'solid',true)}
 yield
 if(n)for(const [x,z,a] of escaleras)if(aqui([x,z])){const d=x<C[0]?1:-1;for(let i=0;i<7;i++){const o=[x+d*i*1.1*cos(a*d*.5),z-i*.55*sin(a)];k.strip([o[0]-sin(a)*2.4*d*.5,o[1]-2.4],[o[0]+sin(a)*2.4*d*.5,o[1]+2.4],.4,.285,rgb('#d3a638'),'solid',true)}yield}
 for(const p of mastiles)if(aqui(p)){const y=altura(...p);k.segment(p,y,p,y+15,.16,'#8d9290');if(n){caja(p,y+14.4,2.6,.16,.3,'#6e7472',atan2(C[1]-p[1],C[0]-p[0])+PI/2);const g=atan2(C[1]-p[1],C[0]-p[0]);for(const s of [-.95,0,.95])caja([p[0]-sin(g)*s+cos(g)*.25,p[1]+cos(g)*s+sin(g)*.25],y+14.5,.4,.55,.7,'#d9dbd4',g)}yield}
 // Parqueadero: rayas, cordones de las hileras y taquilla con talanquera.
 if(n===2)for(const [i,[x,z]] of puestos.entries())if(aqui([x,z])){k.strip([x-r[0]*1.4-q[0]*2.2,z-r[1]*1.4-q[1]*2.2],[x-r[0]*1.4+q[0]*2.2,z-r[1]*1.4+q[1]*2.2],.09,.2,0xdedace,'solid',true);if(i%30===29)yield}
 if(aqui(taquilla)){const y=altura(...taquilla),a=giro([0,0],q);caja(taquilla,y+.15,2.8,2.4,2.2,'#cfcabd',a);caja(taquilla,y+2.55,4.2,.22,3.6,'#e6e4dc',a);if(n){caja(taquilla,y+1.15,2.86,1,2.26,'#4c5f66',a);const p=[taquilla[0]+q[0]*2.4,taquilla[1]+q[1]*2.4],e=[p[0]+q[0]*4.6,p[1]+q[1]*4.6];caja(p,y+.15,.35,1.05,.35,'#d3a638',a);for(let i=0;i<5;i++)k.segment(mezcla(p,e,i/5),y+1.12,mezcla(p,e,(i+1)/5),y+1.12,.05,i&1?'#c0392b':'#eceae3')}yield}
 // Cascada: vasos de concreto que bajan del lago al pozo azul.
 const agua=mats.estanque?'estanque':'solid'
 for(const {a,b:c,h} of vasos)if(aqui(mezcla(a,c,.5))){const m=mezcla(a,c,.5),y=altura(...m),g=giro(a,c),l=largo(a,c),v=[-sin(g),cos(g)]
  caja(m,y-.2,l,h+.05,4,'#8b877b',g);for(const s of [-1,1])caja([m[0]+v[0]*2.05*s,m[1]+v[1]*2.05*s],y-.2,l,h+.55,.32,'#a39e90',g);caja(c,y-.2,.34,h+.42,4.1,'#a39e90',g)
  const f=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,s])=>[m[0]+cos(g)*(l/2-.2)*e+v[0]*1.85*s,m[1]+sin(g)*(l/2-.2)*e+v[1]*1.85*s]);b.face(agua,[...f].reverse().map(p=>P(p[0],y+h+.06,p[1])),agua==='solid'?0x6f8f95:0xffffff,f.flatMap(p=>[p[0],p[1]]))
  if(n)b.face('solid',[P(c[0]-v[0]*1.8+cos(g)*.2,y+h-.32,c[1]-v[1]*1.8+sin(g)*.2),P(c[0]-v[0]*1.8+cos(g)*.18,y+h+.2,c[1]-v[1]*1.8+sin(g)*.18),P(c[0]+v[0]*1.8+cos(g)*.18,y+h+.2,c[1]+v[1]*1.8+sin(g)*.18),P(c[0]+v[0]*1.8+cos(g)*.2,y+h-.32,c[1]+v[1]*1.8+sin(g)*.2)].reverse(),0xc9d8da);yield}
 if(aqui([-2851,4444])){k.ground(pozo,.2,rgb('#2f59b8'),'solid',true);if(agua!=='solid'&&n)k.ground(pozo,.24,0x6f9bea,agua,true);if(n)for(let i=0;i<pozo.length;i++)k.strip(pozo[i],pozo[(i+1)%pozo.length],.5,.33,0xcfccc2,'solid',true);yield}
 // Botes de pedal: casco, dos sillas y toldo.
 for(const [x,z,a,c] of botes)if(aqui([x,z])){const y=altura(x,z)+.36,p=[x,z],tono=['#d6a63a','#4a78ad','#c4574a'][c];caja(p,y,2.7,.38,1.5,tono,a);if(n){caja([x+cos(a)*1.45,z+sin(a)*1.45],y+.05,.5,.3,1,tono,a);for(const s of [-.38,.38])caja([x-sin(a)*s-cos(a)*.35,z+cos(a)*s-sin(a)*.35],y+.38,.5,.55,.5,'#ece8dd',a);for(const [e,s] of [[-1,-1],[-1,1],[1,-1],[1,1]]){const o=[x+cos(a)*.95*e-sin(a)*.62*s,z+sin(a)*.95*e+cos(a)*.62*s];k.segment(o,y+.38,o,y+1.55,.03,'#d9d9d2')}caja(p,y+1.55,2.3,.07,1.5,'#ece8dd',a)}yield}
 // Porterías: muros bajos de ladrillo a los lados del paso y, en la principal, el nombre del parque.
 for(const {p,a,ancho,letrero} of porterias)if(aqui(p)){const y=altura(...p),u=[cos(a),sin(a)]
  for(const s of [-1,1]){const o=[p[0]+u[0]*s*(ancho/2+1.4),p[1]+u[1]*s*(ancho/2+1.4)];caja(o,y-.2,2.8,1.55,.8,'#a8694f',a);caja(o,y+1.35,3,.14,1,'#d5cfc0',a)
   if(letrero&&n){const e=1,texto=s>0?'SIMÓN':'BOLÍVAR',{ancho:W,trazos}=palabra(texto,.2),h=min(.46,2.4/W),v=[sin(a)*e*.42,-cos(a)*e*.42]
    for(const g of trazos)b.face('solid',g.map(([X,Y])=>P(o[0]+v[0]-u[0]*X*h,y+.55+Y*h,o[1]+v[1]-u[1]*X*h)),0xefece2)}}
  if(n)for(let s=-ancho/2+1.6;s<ancho/2-.6;s+=1.7)caja([p[0]+u[0]*s,p[1]+u[1]*s],y+.1,.16,.85,.16,'#4a5552',a);yield}
 // Oficinas del parque.
 for(const {p} of naves){const c=mezcla(p[0],p[2],.5);if(!aqui(c))continue;const y=altura(...c),q=p.reduce((s,a,i)=>{const e=p[(i+1)%4];return s+a[0]*e[1]-e[0]*a[1]},0)>0?p:[...p].reverse(),L=largo(q[0],q[1])>largo(q[1],q[2])?0:1,A=[q[L],q[(L+1)%4]],B=[q[(L+3)%4],q[(L+2)%4]],alto=3.3,cima=[mezcla(A[0],B[0],.5),mezcla(A[1],B[1],.5)]
  q.forEach((a,i)=>{const e=q[(i+1)%4];pared(a,e,y-.4,y+alto,'#dcd8cb');if(n){const l=largo(a,e),u=[(e[0]-a[0])/l,(e[1]-a[1])/l],v=[u[1]*.04,-u[0]*.04];pared([a[0]+v[0],a[1]+v[1]],[e[0]+v[0],e[1]+v[1]],y-.4,y+.75,'#8f5a48');if(n===2)for(let s=1.6;s<l-2.6;s+=3.1)pared([a[0]+u[0]*s+v[0],a[1]+u[1]*s+v[1]],[a[0]+u[0]*(s+2)+v[0],a[1]+u[1]*(s+2)+v[1]],y+1.1,y+2.5,'#3f5058')}})
  for(const [s,e,m,o] of [[A[0],A[1],cima[1],cima[0]],[B[1],B[0],cima[0],cima[1]]]){const f=[P(s[0],y+alto-.05,s[1]),P(o[0],y+alto+1.2,o[1]),P(m[0],y+alto+1.2,m[1]),P(e[0],y+alto-.05,e[1])];b.face('solid',f,rgb('#6fa3b8'));if(n)b.face('solid',[...f].reverse(),rgb('#5a6a70'))}
  for(const [s,e,o] of [[A[1],B[1],cima[1]],[B[0],A[0],cima[0]]])b.face('solid',[P(s[0],y+alto,s[1]),P(o[0],y+alto+1.2,o[1]),P(e[0],y+alto,e[1])],rgb('#dcd8cb'));yield}
 // ---------- Vive Claro: graderías sobre andamio, tarima con pantallas y taquillas ----------
 for(const o of tribunas)if(o.celda===id)yield* tribuna(o)
 for(const p of taquillas)if(aqui(p)){const y=altura(...p);caja(p,y,5,2.7,3,'#d9d7cf',.13);if(n){caja([p[0]+.2,p[1]-1.53],y+1,3.6,1.1,.08,'#3c4a52',.13);caja(p,y+2.7,5.4,.5,3.4,'#a92d2f',.13)}yield}
 if(aqui(tarima.p)){const {p,a,w,d}=tarima,y=altura(...p),u=[cos(a),sin(a)],v=[sin(a),-cos(a)],L=(s,f)=>[p[0]+u[0]*s+v[0]*f,p[1]+u[1]*s+v[1]*f]
  caja(p,y-.3,w,2.1,d,'#2b2d30',a);caja(L(0,-d/2+.4),y+1.8,w-14,13,.5,'#1b1c1f',a);yield
  for(const s of [-1,1])for(const f of [-1,1]){const o=L(s*(w/2-7),f*(d/2-1));if(n)for(const [e,g] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){const c=[o[0]+e,o[1]+g];k.segment(c,y+1.8,c,y+17,.07,'#8d9294')}else k.segment(o,y+1.8,o,y+17,.4,'#8d9294');if(n===2)for(let h=2.4;h<16.5;h+=1.6)for(const e of [-.5,.5]){k.segment([o[0]+e,o[1]-.5],y+h,[o[0]+e,o[1]+.5],y+h+1.6,.04,'#8d9294');k.segment([o[0]-.5,o[1]+e],y+h,[o[0]+.5,o[1]+e],y+h+1.6,.04,'#8d9294')}yield}
  caja(L(0,0),y+16.6,w-12,1.1,d+2,'#34373b',a)
  for(const s of [-1,1]){const o=L(s*(w/2-3),d/2-.6);caja(o,y+4.2,7.4,8.4,.4,'#16181c',a);if(n){const f=L(s*(w/2-3),d/2-.36);caja(f,y+4.6,6.9,7.6,.06,'#28384e',a)}for(let i=0;i<(n?6:1);i++)caja(L(s*(w/2-8.4),d/2+.2),y+15-i*1.05,1.5,.98,.9,'#24262a',a)}
  if(n){const o=L(0,d/2+1.05),{trazos}=palabra('VIVE CLARO',.24),h=1;for(const g of trazos)b.face('solid',g.map(([X,Y])=>P(o[0]-u[0]*X*h,y+16.75+Y*.8,o[1]-u[1]*X*h)),0xd8403c)}
  yield}
 function* tribuna({fuera:F,dentro:D}){
  // Cuatro esquinas por lado: el largo se reparte igual y cada fila va del borde de adentro al de afuera.
  const filas=n===2?16:n?8:4,partes=n===2?5:n?3:2,alto=11.5,en=(i,j,f)=>mezcla(mezcla(D[i],D[i+1],j),mezcla(F[i],F[i+1],j),f)
  for(let i=0;i<3;i++)for(let j=0;j<partes;j++){
   const y=altura(...en(i,(j+.5)/partes,.5)),j0=j/partes,j1=(j+1)/partes
   for(let f=0;f<filas;f++){const h=y+1.2+(f+1)*(alto-1.2)/filas,h0=f?h-(alto-1.2)/filas:y+.1,a=en(i,j0,f/filas),c=en(i,j1,f/filas),A=en(i,j0,(f+1)/filas),B=en(i,j1,(f+1)/filas),tono=(i*partes+j+floor(f/4))%3?'#3f5670':'#8f3236'
    // Cada escalón se ve desde el campo: contrahuella y huella con sillas.
    const cara=(p,e)=>{const N=(p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0]);b.face('solid',e&&N>0?[...p].reverse():p,rgb(tono))}
    const g=[P(a[0],h0,a[1]),P(a[0],h,a[1]),P(c[0],h,c[1]),P(c[0],h0,c[1])],m=mezcla(a,c,.5),o=mezcla(A,B,.5),nx=-(c[1]-a[1]),nz=c[0]-a[0];b.face('solid',(nx*(o[0]-m[0])+nz*(o[1]-m[1])>0)?g:g.reverse(),rgb(f?'#6d7377':'#4a4f54'))
    cara([P(a[0],h,a[1]),P(c[0],h,c[1]),P(B[0],h,B[1]),P(A[0],h,A[1])],true)}
   // Espalda y costados: malla sobre andamio.
   const a=en(i,j0,1),c=en(i,j1,1),m=mezcla(a,c,.5),z=en(i,(j0+j1)/2,0),fuera=(-(c[1]-a[1])*(z[0]-m[0])+(c[0]-a[0])*(z[1]-m[1]))>0,[g,e]=fuera?[a,c]:[c,a]
   pared(g,e,y-.3,y+alto+1.1,'#565d62');if(n)for(let s=0;s<=2;s++){const o=mezcla(a,c,s/2),v=[(o[0]-z[0])*.012,(o[1]-z[1])*.012],p=[o[0]+v[0],o[1]+v[1]];k.segment(p,y,p,y+alto+1.4,.07,'#a9aeb0')}
   // Tirantes del andamio, zócalo y franja alta; en el paño del medio, el nombre del escenario.
   if(n){const v=[(m[0]-z[0])*.013,(m[1]-z[1])*.013],A=[g[0]+v[0],g[1]+v[1]],E=[e[0]+v[0],e[1]+v[1]];pared(A,E,y+alto-1.2,y+alto+1.2,'#a92d2f');for(let h=.4;h<alto-2;h+=3.2){k.segment(A,y+h,E,y+h+3.2,.045,'#a9aeb0');k.segment(E,y+h,A,y+h+3.2,.045,'#a9aeb0');k.segment(A,y+h,E,y+h,.05,'#a9aeb0')}
    if(j===floor(partes/2)){const M=mezcla(A,E,.5),l=largo(A,E),u=[(E[0]-A[0])/l,(E[1]-A[1])/l],{ancho,trazos}=palabra('VIVE CLARO',.22),t=min(1.25,(l-.8)/ancho);for(const f of trazos)b.face('solid',f.map(([X,Y])=>P(M[0]-u[0]*X*t+v[0]*.6,y+alto-.62+Y*t,M[1]-u[1]*X*t+v[1]*.6)),0xf1ede4)}}
   yield
  }
  for(const [i,j] of [[0,0],[2,1]]){const a=en(i,j,0),c=en(i,j,1),y=altura(...a),l=[P(a[0],y,a[1]),P(a[0],y+1.3,a[1]),P(c[0],y+alto+1,c[1]),P(c[0],y,c[1])];b.face('solid',l,0x3a3e42);b.face('solid',[...l].reverse(),0x3a3e42)}
 }
}
/** Lo que la gente y las pruebas necesitan saber del plano. */
export const plano={C,R,orilla,lente,lote,duro,porterias,campo,taquillas,hileras,puestos,vasos}
