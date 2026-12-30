// Tunjuelito: iglesia y colegio de San Carlos, plaza de mercado de San Carlos, parque central, Alcaldía de
// Ciudad Bolívar y talleres del cuero de San Benito. Plantas de Catastro; lo demás, de la aérea y de la calle.
import {marco,piezas,registro,celdaDe,BRI} from './hitosOccidentePiezas.js'
import {altura} from './relieve.js'
import {llano,torreJuego,columpio} from './parqueTunal.js'
const {max,min,abs,ceil,round,hypot,cos,sin,PI}=Math
const NEGRO='#2b2e30',BLANCO='#e6e3da',ZINC='#8b8f90'
const alto=(m,q)=>max(...q.map(p=>altura(...m.p(...p))))+.16

// ---------- Iglesia Natividad de Nuestra Señora ----------
// u corre por la fachada sobre la avenida y v entra al templo. Torre corrida hacia un lado y muros en pendiente.
const SC=marco(-2040.6,14760,.831,.556)
const LSC=23.2,FSC=36.5,eje=11
const colegio=[[-2062.5,14788.8],[-2066.7,14795.1],[-2084.5,14783.2],[-2065.3,14754.5],[-2057,14749.5],[-2042.9,14758.5],[-2047.3,14765.1],[-2057.7,14758.1],[-2076.3,14786],[-2070.9,14789.6]].map(SC.local)
function* iglesia(k){
 const {n}=k,lad='#a75a3d',cum=10.2,ale=5.6,B=-1.2,teja='#b9483a'
 // Naves: muros laterales y cubierta roja a dos aguas con la cumbrera sobre la torre.
 k.prisma([[0,FSC],[LSC,FSC],[LSC,1],[0,1]],B,ale,BRI,lad,null);yield
 const plano=(q,c)=>{k.b.face('solid',q.map(p=>k.P(...p)),c)}
 for(let i=0,N=n===2?6:2;i<N;i++){const a=.4+(FSC+.4)*i/N,b=.4+(FSC+.4)*(i+1)/N,c=i%2?teja:'#b24336';plano([[-.5,b,ale-.1],[eje,b,cum],[eje,a,cum],[-.5,a,ale-.1]],c);plano([[eje,b,cum],[LSC+.5,b,ale-.1],[LSC+.5,a,ale-.1],[eje,a,cum]],c)}
 for(const [v,s] of [[1,1],[FSC,-1]]){const q=[[0,v,ale],[LSC,v,ale],[eje,v,cum]];k.b.face(BRI,(s>0?q.reverse():q).map(p=>k.P(...p)),lad,[0,0,4,2,8,0])}
 yield
 // Fachada: marco blanco en pendiente y paños de ladrillo. s=0 es el costado sur.
 const f=k.cara([LSC,1],[0,1]),S=u=>LSC-u,alt=s=>s<S(eje)?ale+(cum-ale)*s/S(eje):ale+(cum-ale)*(LSC-s)/(LSC-S(eje))
 const pieza=(m,q,c,d)=>k.b.face(m,q.map(([s,y])=>f.Q(s,y,d)),c,q.flatMap(([s,y])=>[s/3,y/3]))
 for(const [a,b] of [[0,S(eje)-2.1],[S(eje)+2.1,LSC]]){
  pieza('solid',[[a,3.4],[b,3.4],[b,alt(b)+.25],[a,alt(a)+.25]],BLANCO,.14)
  const x=a?a+.1:a+2.4,y=b>LSC-1?b-2.2:b-.1;pieza(BRI,[[x,4.2],[y,4.2],[y,alt(y)-1.1],[x,max(4.3,alt(x)-1.1)]],lad,.18)
 }
 k.b.face('solid',[f.Q(-.4,alt(0)+.1,.7),f.Q(S(eje),alt(S(eje))+.3,.7),f.Q(S(eje),alt(S(eje))+.45,.7),f.Q(-.4,alt(0)+.35,.7)],'#3f4d48')
 k.b.face('solid',[f.Q(S(eje),alt(S(eje))+.3,.7),f.Q(LSC+.4,alt(LSC)+.1,.7),f.Q(LSC+.4,alt(LSC)+.35,.7),f.Q(S(eje),alt(S(eje))+.45,.7)],'#3f4d48')
 k.caja('cement','#d3cfc4',LSC/2,-.2,LSC,2.4,3.1,.3);yield
 if(n){
  // Portones de madera, vitrales bajos y crucetas caladas del paño largo.
  for(const [s,w] of [[3,3.6],[S(eje)-1.5,3],[S(eje)+4.6,3]]){f.pa('solid','#5c4030',s,-.1,w,2.95,.06);if(n===2)for(let i=1;i<6;i++)f.pa('solid','#46301f',s+w*i/6,0,.06,2.8,.09)}
  if(n===2)for(const [s,y] of [[4.6,4.9],[6,5.5],[7.4,4.9],[8.6,6.3],[S(eje)+4,5],[S(eje)+5.6,5]]){f.pa('solid',BLANCO,s,y,.52,.52,.2);f.pa('solid',NEGRO,s+.12,y+.12,.28,.28,.21)}
  f.pa('solid','#33518c',S(eje)+4.2,4.6,3.4,.62,.2)
 }
 yield
 // Torre: caja de ladrillo entre dos cantos blancos, ranuras, capuchón y cruz de hierro.
 const T=14.2;k.caja(BRI,lad,eje,.9,3.8,3.2,B,T-B)
 for(const u of [-2.05,2.05])k.caja('solid',BLANCO,eje+u,.75,.32,3.7,B+4.2,T-B-4)
 const p=[[eje-2.4,2.8],[eje+2.4,2.8],[eje+2.4,-1.2],[eje-2.4,-1.2]];for(let i=0;i<4;i++)k.b.face('solid',[k.P(...p[i],T),k.P(...p[(i+1)%4],T),k.P(eje,.8,T+1.5)],i%2?'#46544f':'#3f4d48')
 if(n===2)for(const s of [-1.2,-.85,-.5,.5,.85,1.2]){const g=k.cara([eje+1.9,-.7],[eje-1.9,-.7]);g.pa('solid',NEGRO,1.9+s-.07,T-3,.14,1.3,.03)}
 k.barra('solid','#4a4038',[eje,.8,T+1.3],[eje,.8,T+4],.1,5);k.barra('solid','#4a4038',[eje-.85,.8,T+3.1],[eje+.85,.8,T+3.1],.1,5);yield
 // Colegio parroquial detrás, de dos pisos y cubierta roja.
 k.prisma(colegio,B,6.4,BRI,'#a8623f','#a9473a',f=>{f.pa(BRI,'#a8623f',0,B,f.L,6.4-B);if(n&&f.L>6)for(let y=.9;y<5;y+=3)for(let s=1.2,i=0;s<f.L-2.2;s+=3.3,i++){if(n===2&&f.L<24)f.vidriera(s,y,2,1.4,.04,1,1.4,'#e3e0d6',0x47535a);else f.pa('solid','#47535a',s,y,2,1.4,.04)}return true});yield
}

// ---------- Plaza de mercado de San Carlos ----------
const MC=marco(-2151.87,14448.46,.638,-.77),LMC=35.7,HMC=4.3,naves=[[0,11.9,-39.6],[11.9,23.8,-37.6],[23.8,35.7,-34.8]]
function* mercado(k){
 const {n}=k,B=-1,r='#93402f',ve='#3f8a70',am='#d0a03c',zoc=2.7,dy=2.7
 for(const [i,[a,b,v]] of naves.entries()){
  const c=(a+b)/2,ta=HMC-.1,tc=HMC+dy
  const lado=(p,q)=>{const f=k.cara(p,q);f.pa(BRI,ve,0,B,f.L,zoc-B);f.pa(BRI,r,0,zoc,f.L,HMC-zoc)}
  if(i===0)lado([a,v],[a,0]);if(i===2)lado([b,0],[b,v]);lado([b,v],[a,v])
  for(let j=0,N=n===2?6:2;j<N;j++){const g=v+(-v)*j/N,h=v+(-v)*(j+1)/N,t=(p,q)=>k.b.face('solid',[[p[0],h,p[1]],[q[0],h,q[1]],[q[0],g,q[1]],[p[0],g,p[1]]].map(e=>k.P(...e)),(i+j)%2?'#5f6262':'#575a5b');t([a,ta],[c,tc]);t([c,tc],[b,ta])}
  // Hastial: zócalo verde, ladrillo rojo y cinta amarilla en el filo.
  const f=k.cara([a,0],[b,0]),L=f.L,D=i===1?[[3.4,4.6,2.6]]:i===2?[[1,6,3.5]]:[]
  f.muro(BRI,ve,B,zoc,D.map(([s,w])=>[s,-.1,w,2.7]));f.pa(BRI,r,0,zoc,L,HMC-zoc)
  k.b.face(BRI,[f.Q(0,HMC,0),f.Q(L,HMC,0),f.Q(L/2,HMC+dy,0)],r,[0,0,L/3,0,L/6,dy/3])
  k.b.face(BRI,[k.P(b,v,HMC),k.P(a,v,HMC),k.P(c,v,HMC+dy)],r,[0,0,4,0,2,1])
  if(n)for(const [s0,y0,s1,y1] of [[0,HMC,L/2,HMC+dy],[L/2,HMC+dy,L,HMC]])k.b.face('solid',[f.Q(s0,y0-.14,.1),f.Q(s1,y1-.14,.1),f.Q(s1,y1+.12,.1),f.Q(s0,y0+.12,.1)],am)
  for(const [s,w,h] of D){f.pa('solid','#1f2223',s,-.1,w,2.7,-.5);f.vano('solid','#50635a',s,-.1,w,2.7,.5);if(n){f.pa('solid',am,s-.3,2.6,w+.6,.35,.05);f.pa('solid',am,s-.3,-.2,.3,2.8,.05);f.pa('solid',am,s+w,-.2,.3,2.8,.05);f.pa('solid','#2f7d4c',s+w*.52,-.1,w*.48,2.6,-.2);if(n===2)for(let g=0;g<3;g++)for(let q=0,Q=round(w*.48/.34);q<Q;q++){const c=['#d98a34','#b83a32','#5f8f3a','#d9b84a','#8a5a34'][(q+g*2)%5],x=s+.08+q*.34,y=.25+g*.42;f.pa('solid','#7a5a3a',x,y,.31,.16,-.42+(2-g)*.07);f.pa('solid',c,x+.02,y+.14,.27,.14,-.41+(2-g)*.07)}}}
  yield
 }
}

// ---------- Alcaldía de Ciudad Bolívar y Casa de Justicia ----------
const AL=marco(-3355.7,15483.1,.0803,.9968)
const piedra=[[-3350.3,15550.1],[-3355.7,15483.1],[-3328.9,15479.7],[-3327,15494.4],[-3339.6,15496.1],[-3336,15541],[-3323,15548.6]].map(AL.local)
const viejo=[[-3315.8,15562.6],[-3327.3,15476.7],[-3318.4,15475.7],[-3307.2,15567.2]].map(AL.local)
const torreAL=(()=>{const [u,v]=AL.local([-3345.4,15546]);return [[u-3.6,v-3.8],[u+3.6,v-3.8],[u+3.6,v+3.8],[u-3.6,v+3.8]]})()
function* alcaldia(k){
 const {n}=k,B=-1.5,p='#c9c1b0',osc='#4b4741',H=12.6
 k.tapa(piedra,H,'solid','#8f9291')
 const giro=piedra.reduce((s,[a,b],i)=>{const [c,d]=piedra[(i+1)%piedra.length];return s+a*d-c*b},0)>0?[...piedra].reverse():piedra
 for(let i=0;i<giro.length;i++){
  const f=k.cara(giro[i],giro[(i+1)%giro.length]);f.pa('cement',p,0,B,f.L,H-B);if(f.L<9)continue
  const larga=f.L>60,c=f.L
  // Primer piso recogido en vidrio, celosía oscura arriba y una faja de vidrio en el cuerpo de piedra.
  const tramo=larga?[[1,c*.38,1],[c*.4,c*.62,0],[c*.64,c-9,1]]:[[1,c-1,1]]
  for(const [a,b,cel] of tramo){
   f.vidriera(a,.1,b-a,3.3,.05,2.6,3.3,'#5d605f',0x3a4448)
   if(!cel){f.vidriera(a+1,8.6,b-a-2,2.4,.06,2,2.4,'#d9d5ca',0x55626a);continue}
   f.pa('solid','#33383a',a,4.2,b-a,H-4.9,.05);if(!n)continue
   for(let s=a;s<b;s+=n===2?.9:2.4)f.saliente('solid',osc,s,4.2,.16,H-4.9,.34,.05)
   for(const y of [6.9,9.6])f.pa('solid','#5a554d',a,y,b-a,.22,.36)
   yield
  }
  yield
 }
 // Torre de la escalera en el extremo sur.
 const [u,v]=AL.local([-3345.4,15546]);k.caja('cement','#d3cbba',u,v,7.2,7.6,B,17.6);if(n){const f=k.cara([u-3.6,v+3.8],[u+3.6,v+3.8]);for(let y=5;y<14;y+=2.8)f.vidriera(1.6,y,3.4,1.5,.04,1.7,1.5,'#d9d5ca',0x4b585f)}
 yield
 // Bloque antiguo: dos pisos con ventanas corridas y cubierta verde a dos aguas.
 const r=viejo,h=7.2;k.prisma(r,B,h,'cement','#c7b795',null,f=>{f.pa('cement','#c7b795',0,B,f.L,h-B);if(f.L<20)return true;const N=round(f.L/7.2),w=f.L/N;for(let i=0;i<N;i++){for(const y of [.9,4.5])if(n===2)f.vidriera(i*w+.35,y,w-.7,1.7,.04,1.15,.85,'#d8d6cc',0x59666b);else f.pa('solid','#59666b',i*w+.35,y,w-.7,1.7,.03);if(n)f.pa('cement','#a99c7e',i*w-.15,B,.3,h-B,.1)}return true});yield
 {const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],q=[m(r[1],r[2]),m(r[0],r[3])],c=h+1.7
  k.b.face('solid',[k.P(...r[0],h),k.P(...r[1],h),k.P(...q[0],c),k.P(...q[1],c)].reverse(),'#8fa58f');k.b.face('solid',[k.P(...r[2],h),k.P(...r[3],h),k.P(...q[1],c),k.P(...q[0],c)].reverse(),'#97ad96')
  k.b.face('cement',[k.P(...r[1],h),k.P(...r[2],h),k.P(...q[0],c)].reverse(),'#c7b795');k.b.face('cement',[k.P(...r[3],h),k.P(...r[0],h),k.P(...q[1],c)].reverse(),'#c7b795')}
 yield
}

// ---------- Parque central de Tunjuelito ----------
// u sigue la Calle 54 Sur; las tres plazoletas quedan entre calles.
const PT=marco(-1585.7,15085.2,.797,.604)
const plazoletas=[[4.6,45.8,5,20.6],[4.6,20.6,-20.6,-5],[30.4,45.8,-20.6,-5]]
const VIVOS=['#c9443a','#d9ab35','#3e78ad']
const rampa=([u0,u1,v0,v1],r=3)=>[[u0+r,v0],[u1-r,v0],[u1,v0+r],[u1,v1-r],[u1-r,v1],[u0+r,v1],[u0,v1-r],[u0,v0+r]].reverse()
const bancasPT=[[12,8,0],[20,8,0],[28,8,0],[36,8,0],[14,18,0],[24,18,0],[34,18,0],[34,-8,0],[42,-8,0]]
const muretes=plazoletas.flatMap(([a,b,c,d],i)=>i===1?[]:[[(a+b)/2-(b-a)*.28,c+.35,(b-a)*.22,.36],[(a+b)/2+(b-a)*.28,c+.35,(b-a)*.22,.36],[(a+b)/2-(b-a)*.28,d-.35,(b-a)*.22,.36],[(a+b)/2+(b-a)*.28,d-.35,(b-a)*.22,.36]])
function* parqueCentral(k){
 const {n}=k
 for(const [i,q] of plazoletas.entries()){k.pisoLibre(rampa(q),['#a9614e','#b9b5a9','#7fae93'][i],'pavers',.212,6);yield}
 // Figuras pintadas de la plazoleta oriental y ruedo claro de la occidental.
 const disco=(u,v,r,c,y)=>k.pisoLibre(Array.from({length:12},(_,i)=>[u+r*cos(-i*PI/6),v+r*sin(-i*PI/6)]),c,'cement',y,6)
 disco(35.4,-14.6,3.6,'#c98a96',.226);disco(41,-11,3.1,'#d9bd5c',.232);disco(40.5,-16.8,2.3,'#6f9fc4',.238);disco(41.4,13,3.4,'#d2cdbf',.226);yield
 if(!n)return
 for(const [j,[u,v,w,d]] of muretes.entries())for(let i=0,N=4;i<N;i++)k.mueble('cement',VIVOS[(i+j)%3],u+w*((i+.5)/N-.5),v,w/N,d,.1,.42)
 for(const [u,v] of bancasPT){k.mueble('cement','#c2bdb0',u,v,1.9,.5,.5,.12);for(const s of [-.7,.7])k.mueble('cement','#a9a498',u+s,v,.2,.44,.1,.42)}
 yield
 const [x,z]=PT.p(12.6,-12.8),g=llano(k.b,n,k.T,x,z,k.m.giro);torreJuego(g,-3.4,-1.5,0,0);yield;columpio(g,3.4,1.6,1.57,1);torreJuego(g,-3,3.6,0,2);yield
 for(const [u,v] of [[25,13],[12.6,-19.4],[38,-19.4]]){k.poste('solid','#8f9697',[u,v,.1],[u,v,7.6],.08,6,.05);k.mueble('solid','#d3d6d0',u,v,.9,.3,7.6,.12)}
 yield
}

// ---------- Talleres del cuero de San Benito ----------
// Predios grandes entre la Avenida 19B y el río: muro cerrado abajo y secadero calado arriba, bajo zinc.
export const talleres={2214995619:0,2214999600:1,2214999623:2,2214999656:3,2214999660:0,2214999696:2,2215384582:1,2215384607:3,2215384647:0,2215384648:2,2215384678:1,2215384681:3,2215384715:2,2215384719:0,2215769789:1,2215769838:2,2215769884:3,2215773729:0,2215773773:1,2215773791:2,2215773837:3}
const TAL=[['#77905a','#a4553c'],['#a4553c','#a4553c'],['#b9ae98','#a85f44'],['#5f8d8a','#9c5a45']]
const LLANO=marco(0,0,1,0)
function* taller(k,ring,tipo,frente){
 const {n}=k,[bajo,arr]=TAL[tipo],B=min(-1,...ring.map(q=>altura(...q)-k.base-.5)),Z=3.5,H=tipo===3?6:6.9
 const c=ring.reduce(([a,b],[x,z])=>[a+x/ring.length,b+z/ring.length],[0,0])
 k.prisma(ring,B,H,BRI,arr,null,(f,p,q)=>{
  const calle=f.L>3.4&&frente((p[0]+q[0])/2,(p[1]+q[1])/2)
  f.pa(BRI,arr,0,B,f.L,H-B);if(!calle)return true
  f.pa('cement',bajo,0,B,f.L,Z-B,.03);f.pa('cement','#b5ad9c',0,Z,f.L,.28,.12)
  // Portón metálico y puerta; el calado va en paños de bloque con su sombra detrás.
  const s=min(1,f.L*.12),w=min(3.6,f.L*.42);f.pa('solid','#6d7274',s,-.1,w,2.9,.07);if(n===2)for(let y=.3;y<2.7;y+=.32)f.pa('solid','#5b6062',s,y,w,.05,.09)
  if(f.L>7)f.pa('solid','#8a3b30',s+w+.9,-.1,1,2.2,.07)
  const N=max(1,round(f.L/3.2)),e=f.L/N
  for(let i=0;i<N;i++){const a=i*e+.25,l=e-.5,h=H-Z-1.1;f.pa('solid','#3a332c',a,Z+.55,l,h,.03);if(!n)continue
   const m=n===2?max(3,round(l/.42)):3,t=n===2?max(3,round(h/.42)):2
   for(let j=0;j<=m;j++)f.pa('cement','#b09a7c',a+(l-.09)*j/m,Z+.55,.09,h,.06);for(let j=0;j<=t;j++)f.pa('cement','#b09a7c',a,Z+.55+(h-.09)*j/t,l,.09,.065)}
  return true});yield
 // Cubierta de zinc en abanico hacia una cumbrera baja, con su claraboya de ventilación.
 const r=ring.reduce((s,[a,b],i)=>{const [d,e]=ring[(i+1)%ring.length];return s+a*e-d*b},0)>0?[...ring].reverse():ring
 for(let i=0;i<r.length;i++)k.b.face('solid',[k.P(...r[i],H),k.P(...r[(i+1)%r.length],H),k.P(...c,H+1.1)],i%2?ZINC:'#9b8f84')
 if(n){k.caja('solid','#6b6e6c',...c,2.4,2.4,H+.7,1);k.caja('solid','#a5a8a6',...c,3,3,H+1.7,.12)}
 yield
}

// ---------- Feria de la Carrera 19D, San Francisco ----------
// Puestos de ropa y zapatos bajo lonas y zinc, en hileras con pasillo, junto a la calle.
const FE=marco(-3219,16076,.316,.949),LONAS=['#3b62ad','#b8b9b4','#3b62ad','#c2443c','#d9d6cc','#4f8a78','#8d8f8c'],TELAS=['#b52f4a','#2f5f8f','#e0b84a','#3a3c40','#7aa08a','#e8e4da','#c9674a','#6a4a86']
const loteFeria=[[-3236,16092],[-3219.5,16077],[-3199.6,16137],[-3224,16137],[-3231,16114],[-3240,16111]]
const enFeria=(x,z)=>{let s=false;for(let i=0,j=loteFeria.length-1;i<loteFeria.length;j=i++){const [a,b]=loteFeria[i],[c,e]=loteFeria[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
export const puestosFeria=[];for(let f=0;f<12;f++)for(let i=-2;i<24;i++){const u=1.6+i*2.75,v=2.2+f*2.35+(f>>1)*1.9,P=[[-1.3,-1.15],[1.3,-1.15],[1.3,1.15],[-1.3,1.15]].map(([a,b])=>FE.p(u+a,v+b));if(P.every(q=>enFeria(...q))&&hypot(FE.p(u,v)[0]+3230,FE.p(u,v)[1]-16104)>5)puestosFeria.push([u,v,f%2?1:-1,(i*5+f*3+40)%7])}
function* feria(k){
 const {n}=k
 for(const [i,[u,v,g,c]] of puestosFeria.entries()){
  // g: hacia qué pasillo da el puesto.
  const a=2.35+(i%3)*.12,q=(s,t,y)=>k.S(u+s,v+t*g,y),lona=LONAS[c],col=l=>{const [e,f,h]=l,ny=(f[2]-e[2])*(h[0]-e[0])-(f[0]-e[0])*(h[2]-e[2]);return ny<0?[...l].reverse():l},T=col([q(-1.38,-1.2,a+.3),q(1.38,-1.2,a+.3),q(1.38,1.5,a),q(-1.38,1.5,a)])
  k.b.face('solid',T,lona);k.b.face('solid',[...T].reverse(),lona);if(!n)continue
  for(const s of i%2?[-1.3]:[-1.3,1.3])for(const t of [-1.1,1.1])k.poste('solid','#8b8e90',[u+s,v+t*g,.1],[u+s,v+t*g,a+.1],.025,4)
  k.mueble('solid','#7c6a54',u,v+.45*g,2.4,.9,.2,.62);if(n<2)continue
  for(let j=0;j<4;j++)k.mueble('solid',TELAS[(i*3+j)%8],u-.9+j*.6,v+.45*g,.54,.7,.82,.1+(j%3)*.05)
  // Ropa colgada al fondo.
  for(let j=0;j<5;j++){const s=-1.2+j*.49,y=1.25+(j%2)*.12,l=[q(s,-1,y),q(s+.42,-1,y),q(s+.42,-1,a),q(s,-1,a)];k.b.face('solid',l,TELAS[(i+j*3)%8]);k.b.face('solid',[...l].reverse(),TELAS[(i+j*3)%8])}
  if(i%5===4)yield
 }
 yield
}

// ---------- Plaza de mercado de San Benito ----------
// Una manzana baja de casetas bajo teja de zinc: muro azul con frutas pintadas y puestos de cortina de colores.
const MURO=['#5f8fc0','#d9849a','#7aa85a','#d9b04a','#c9674a','#6fa8a0']
const OVALO=(f,s,y,a,b,c,d=.05)=>{const v=t=>f.Q(s+a*cos(t*PI/4+PI/8),y+b*sin(t*PI/4+PI/8),d);for(const l of [[0,1,2,3],[3,4,7,0],[4,5,6,7]])k0(f,l.map(v),c)}
const k0=(f,l,c)=>f.b.face('solid',l,c)
// Catastro la trae al ras de la calzada de la Carrera 16D: ese costado se corre 1,2 m para que quede andén.
const retirada=r=>r.map(([x,z])=>abs((x+1961.3)*.973+(z-15145.2)*.23)<4?[x-1.2,z-.25]:[x,z])
function* sanBenito(k,ring,frente){
 const {n}=k,H=3.1,r=ring.reduce((s,[a,b],i)=>{const [d,e]=ring[(i+1)%ring.length];return s+a*e-d*b},0)>0?[...ring].reverse():ring
 for(let i=0;i<r.length;i++){
  const f=k.cara(r[i],r[(i+1)%r.length]),L=f.L;f.b=k.b;f.pa('cement','#c9c2b2',0,-2.2,L,H+2.2);if(L<4)continue
  const N=max(1,round(L/4.4)),w=L/N
  for(let j=0;j<N;j++){
   const c=MURO[(i*2+j)%6],s=j*w;f.pa('cement',c,s,-1,w,2.2,.02);f.pa('cement',MURO[(i*2+j+3)%6],s,1.2,w,H-1.2,.02);if(!n)continue
   if(i%2===0&&j<2){// Mural: limones, uvas, patilla y naranja.
    f.pa('cement','#6b93c4',s,-1,w,H+1,.03)
    if(n===2){OVALO(f,s+w*.2,.75,.42,.42,'#5f9a3c');OVALO(f,s+w*.2,.75,.33,.33,'#cfe08a',.06);for(let q=0;q<7;q++)OVALO(f,s+w*.5+(q%3)*.26-.2,.5+(q/3|0)*.28,.16,.16,q%2?'#4f7f3a':'#6b9a48',.05+q*.002);f.b.face('solid',[f.Q(s+w*.7,.3,.05),f.Q(s+w*.95,.3,.05),f.Q(s+w*.9,1.15,.05),f.Q(s+w*.72,.85,.05)],'#d9534a');OVALO(f,s+w*.82,1.75,.36,.36,'#e08a34')}
    continue}
   if((i+j)%4===3){f.pa('solid','#7d8a5a',s+w*.3,-.05,1,2.15,.05);f.pa('solid','#dcd6c8',s+w*.62,1,1,1,.05)}
   else{f.pa('solid','#a9acaa',s+.5,-.05,w-1,2.35,.05);if(n===2)for(let y=.15;y<2.2;y+=.24)f.pa('solid','#8d908f',s+.5,y,w-1,.04,.06)}
  }
  yield
 }
 // Teja de zinc con alero sobre el andén y dos tanques negros.
 k.tapa(r,H,'solid','#8d8f8c');const m=r.reduce((s,q)=>[s[0]+q[0]/r.length,s[1]+q[1]/r.length],[0,0])
 for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],L=hypot(b[0]-a[0],b[1]-a[1]);if(L<7)continue;const f=k.cara(a,b),N=max(1,ceil(L/3));for(let j=0;j<N;j++){const l=[f.Q(L*j/N,H-.18,.3),f.Q(L*(j+1)/N,H-.18,.3),f.Q(L*(j+1)/N,H+.3,-1.2),f.Q(L*j/N,H+.3,-1.2)];k.b.face('solid',l,j%2?'#9a9d9b':'#86898a');k.b.face('solid',[...l].reverse(),'#6d706f')}yield}
 if(n)for(const [x,z] of [[2.2,0],[-1.4,1.2]])k.barra('solid','#1c1e20',[m[0]+x,m[1]+z,H],[m[0]+x,m[1]+z,H+1.5],.75,10,.68)
 yield
}
const casa=(nombre,m,centro,predios,cuerpos,arma,o={})=>({nombre,m,predios,celda:celdaDe(m.p(...centro)),cota:()=>alto(m,Object.values(cuerpos).flatMap(([a,b,c,d])=>[[a,c],[b,d],[a,d],[b,c]])),cuerpos,arma,...o})
export const sitios=[
 casa('Iglesia Natividad de Nuestra Señora',SC,[12,18],[2215761462],{templo:[0,LSC,1,FSC],torre:[eje-2.2,eje+2.2,-1.1,1]},iglesia),
 casa('Plaza de mercado de San Carlos',MC,[18,-18],[2215757312],{a:[0,11.9,-39.6,0],b:[11.9,23.8,-37.6,0],c:[23.8,35.7,-34.8,0]},mercado),
 {...casa('Alcaldía de Ciudad Bolívar',AL,[35,-14],[2213791304],{},alcaldia,{celdas:['-13_61']}),cota:()=>alto(AL,[[2,-2],[60,-2],[2,-26],[64,-12]])},
 {nombre:'Feria de la Carrera 19D',m:FE,predios:[],celda:'-13_63',cota:()=>altura(-3222,16100)+.1,cuerpos:{},arma:feria,muebles:puestosFeria.map(([u,v,g])=>[u,v+.45*g,2.4,.9]),libres:[[-4,64,-1,34]]},
 {nombre:'Parque central de Tunjuelito',m:PT,predios:[],celda:celdaDe(PT.p(25,3)),celdas:['-6_59','-6_60'],cota:()=>altura(...PT.p(25,3))+.1,cuerpos:{},arma:parqueCentral,
  muebles:[...muretes,...bancasPT.map(([u,v])=>[u,v,1.9,.5]),[25,13,.25,.25],[12.6,-19.4,.25,.25],[38,-19.4,.25,.25],[10.9,-14.3,4.4,2],[11.3,-9.2,4.4,2],[16,-11.2,2,4.4]],libres:plazoletas,
  copas:[[8.6,9.4,9,5],[9.6,15.6,8,4],[15.8,12.6,9,5],[21,15.4,6,3]]}
]
const base=registro(sitios)
export const celdasTunjuelito=[...new Set([...sitios.flatMap(s=>s.celdas??[s.celda]),'-10_60','-10_61','-9_61','-8_60','-8_61'])]
export const {arboladoOnce,prepararCelda}=base
const PLAZA_SB=2215769668
export const sustituye=id=>base.sustituye(id)||id in talleres||id===PLAZA_SB
// Los talleres chocan por su planta de Catastro.
export const huellasCentro=(id,ring)=>id===PLAZA_SB&&ring?[retirada(ring)]:id===2215761462?[colegio.map(p=>SC.p(...p))]:id===2213791304?[piedra,viejo,torreAL].map(r=>r.map(p=>AL.p(...p))):base.huellasCentro(id)
export const murosInstitucionales=base.murosInstitucionales
// La cota de la mitad de las esquinas: un lomo del relieve en una punta no levanta la casa.
const cotaDe=(r,h)=>{const c=r.map(q=>h(...q)).sort((a,b)=>a-b);return c[c.length>>1]+.16}
export function* dibujar(b,t,n,d,h,T,mats){
 yield* base.dibujar(b,t,n,d,h,T,mats)
 const vias=d[0]??[],frente=(x,z)=>vias.some(([w,,,l])=>l.some((q,i)=>{if(!i)return false;const [a,c]=l[i-1],u=q[0]-a,v=q[1]-c,e=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-e*u,z-c-e*v)<w/100+5.5}))
 for(const [id,,,r] of d[1]??[])if(id in talleres){
  const k=piezas(b,h,T,n,LLANO,cotaDe(r,h));yield* taller(k,r,talleres[id],frente)
 }else if(id===PLAZA_SB)yield* sanBenito(piezas(b,h,T,n,LLANO,cotaDe(r,h)),retirada(r),frente)
}
