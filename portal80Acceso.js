// Dibujo del acceso al Portal de la 80: la rotonda de taquillas con su aro de concreto, la cercha azul de la plazoleta, la galería,
// los torniquetes, las cebras y las escaleras de cada plataforma. La planta y los pisos están en portal80Plano.js.
// Volúmenes y colores mirados en fotos de calle de 2025 y en la aérea; el interior de la rotonda, que no se alcanza a ver, va sobrio.
import {herramientas} from './nacional.js'
import {poner} from './almacenesMarcas.js'
import {letras} from './portal80Letras.js'
import {cuadros,ESCALERA,ESTACION,GALERIA as G,PASO,ROTONDA,enRotonda,marco,pasos,tramos} from './portal80Plano.js'
import {ANDEN,cotaPiso,estacionesTM} from './pisoTM.js'
const {PI,abs,asin,atan2,ceil,cos,floor,hypot,max,min,round,sin}=Math
const lerp=(a,b,t)=>a+(b-a)*t,azar=i=>{const v=sin(i*127.1+3.7)*43758.5453;return v-floor(v)}
export const CELDA='-29_0'
const cemento='#a7a49b',cementoClaro='#c4c0b2',viga='#928c80',borde='#d9dbd8',morado='#574387',moradoOscuro='#2b2148',azulCercha='#285f92',acero='#8b9498',carbon='#2a2e31',rojo='#c01f2d',amarillo='#e0a21c',gris='#6d7478',inox='#c6cbca'
// Lo que mira al suelo sólo recibe el rebote cálido: un tono frío hace que se lea gris (igual que en estacionTM.js).
const raso='#bcd0de'
export const R=8.6,ALTO={panel:2.85,viga:4.75,vidrio:5.05,alero:5.95,aro:6.55,cupula:7.7}
// Puertas en el tambor: rumbo desde el centro y medio ancho en metros.
const haciaGaleria=G.P(-5.2),puerta=(x,z,w)=>({g:atan2(x-ROTONDA.c[0],-(z-ROTONDA.c[1])),w})
export const PUERTAS=[{...puerta(-7435.3,-226.7,1.9),nombre:'calle'},{...puerta(-7446.9,-228.9,1.9),nombre:'centro comercial'},{...puerta(...haciaGaleria,2.55),nombre:'galería'}]
const vuelta=a=>{a%=2*PI;return a<0?a+2*PI:a}
// Muros del tambor entre puerta y puerta: [desde, hasta] en radianes, en el sentido del reloj.
export const arcos=PUERTAS.map(p=>({...p,m:asin(p.w/R)})).sort((a,b)=>vuelta(a.g)-vuelta(b.g)).map((p,i,l)=>{const q=l[(i+1)%l.length],a=vuelta(p.g)+p.m;let b=vuelta(q.g)-q.m;if(b<a)b+=2*PI;return [a,b]})
// ---------- Torniquetes: una línea en la rotonda, frente a la galería ----------
// Siete vías de torniquete y, en el medio, la ancha para silla de ruedas, coche o bicicleta.
export const LINEA={s:-7.4,mueble:.3},enLinea=marco(G.P(LINEA.s),G.P(LINEA.s+1))
const cuerda=()=>{const [s,w]=enLinea.de(ROTONDA.c),m=Math.sqrt(max(0,(R-.35)**2-s*s));return [w-m,w+m]}
export const bordesLinea=cuerda(),vias=[.78,.78,.78,1.5,.78,.78,.78]
const anchoLinea=vias.reduce((a,v)=>a+v,0)+LINEA.mueble*(vias.length+1)
let punta=(bordesLinea[0]+bordesLinea[1]-anchoLinea)/2
const inicioVias=punta,finVias=punta+anchoLinea
/** Centro de cada mueble y de cada vía a lo ancho de la línea. */
export const muebles=[],centros=[]
for(let i=0;i<=vias.length;i++){muebles.push(punta+LINEA.mueble/2);punta+=LINEA.mueble;if(i<vias.length){centros.push(punta+vias[i]/2);punta+=vias[i]}}
// ---------- Taquillas: bloque gris al oriente, con ventanillas hacia la plazoleta ----------
export const TAQUILLA=[[-7429.2,-229.4],[-7425.8,-227.2],[-7423.8,-230.4],[-7420.1,-228.1],[-7413.1,-239.4],[-7420.4,-243.6]]
const MARQUESINA={...marco([-7431.4,-225.6],[-7423.4,-223.6]),largo:9,fondo:3.4}
// ---------- Cercha azul: arco de la plazoleta ----------
const arcoCercha=(()=>{ // círculo por tres puntos
 const [A,B,C]=[[-7470,-237.5],[-7455.4,-219],[-7434,-206.2]],d=2*(A[0]*(B[1]-C[1])+B[0]*(C[1]-A[1])+C[0]*(A[1]-B[1])),q=p=>p[0]**2+p[1]**2
 const x=(q(A)*(B[1]-C[1])+q(B)*(C[1]-A[1])+q(C)*(A[1]-B[1]))/d,z=(q(A)*(C[0]-B[0])+q(B)*(A[0]-C[0])+q(C)*(B[0]-A[0]))/d
 const g=p=>atan2(p[0]-x,-(p[1]-z)),r=hypot(A[0]-x,A[1]-z),a=g(A);let c=g(C);if(c>a+PI)c-=2*PI;if(c<a-PI)c+=2*PI
 return {r,largo:abs(c-a)*r,P:(t,o=0)=>{const k=a+(c-a)*t;return [x+(r+o)*sin(k),z-(r+o)*cos(k)]}}
})()
export const pilares=[.02,.5,.98].map(t=>({p:arcoCercha.P(t),giro:(()=>{const a=arcoCercha.P(t-.01),b=arcoCercha.P(t+.01);return atan2(b[1]-a[1],b[0]-a[0])})()}))

const maquinas=[0,1,2].map(i=>enRotonda(-.32-i*.2,R-.75))
// ---------- Choque a ras de la calle ----------
const cajaEntre=(rect,a,b,g)=>rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),g,atan2(b[1]-a[1],b[0]-a[0]))
export function choques(rect){
 for(const [a,b] of arcos){const n=ceil((b-a)*R/1.5);for(let i=0;i<n;i++)cajaEntre(rect,enRotonda(lerp(a,b,i/n),R),enRotonda(lerp(a,b,(i+1)/n),R),.4)}
 for(const w of muebles)rect(...enLinea.P(0,w),1.2,LINEA.mueble,enLinea.giro)
 for(const [a,b] of cierres)cajaEntre(rect,a,b,.25)
 for(const [a,b] of [[bordesLinea[0]-.2,inicioVias],[finVias,bordesLinea[1]+.2]])if(b-a>.3)cajaEntre(rect,enLinea.P(0,a),enLinea.P(0,b),.12)
 for(const [a,b,w] of murosGaleria)cajaEntre(rect,G.P(a,w),G.P(b,w),.3)
 for(let i=0;i<TAQUILLA.length;i++){const a=TAQUILLA[i],b=TAQUILLA[(i+1)%TAQUILLA.length];cajaEntre(rect,a,b,.4)}
 for(const p of maquinas){const M=marco(p,ROTONDA.c);rect(...p,.7,.9,M.giro)}
 for(const q of pilares)rect(...q.p,1.5,.6,q.giro)
 for(const [s,w] of postesMarquesina)rect(...MARQUESINA.P(s,w),.24,.24,0)
}
// La galería se abre hacia la plataforma: su muro oriental termina antes.
const m=G.ancho/2-.15
export const murosGaleria=[[-4.9,G.largo-.2,-m],[-4.9,G.largo-5.2,m]]
// Lo que cierra el recinto pagado entre la rotonda, las taquillas, la galería y la reja, y el fondo del cicloparqueadero.
const haciaTaquilla=atan2(TAQUILLA[0][0]-ROTONDA.c[0],-(TAQUILLA[0][1]-ROTONDA.c[1]))
export const cierres=[[enRotonda(haciaTaquilla,R),TAQUILLA[0]],[TAQUILLA[5],G.P(5.2,G.ancho/2-.1)],[G.P(24,-G.ancho/2+.1),[-7419.8,-270.9]]]
const postesMarquesina=[[.4,-1.4],[4.5,-1.4],[8.6,-1.4]]

// ---------- Rotonda ----------
function* rotonda(k,y0){
 const {n,b}=k,Q=enRotonda,paso=n===2?.13:n?.26:.4
 const cara=(m,p,c,uv)=>b.face(m,p.map(([q,y])=>k.punto(q,y)),c,uv)
 // Franja vertical del tambor entre dos rumbos; por dentro va el otro lado.
 const banda=(g0,g1,r0,r1,h0,h1,c,dentro=c)=>{const N=max(1,round((g1-g0)/paso));for(let i=0;i<N;i++){const a=lerp(g0,g1,i/N),e=lerp(g0,g1,(i+1)/N)
  cara('solid',[[Q(a,r0),y0+h0],[Q(e,r0),y0+h0],[Q(e,r1),y0+h1],[Q(a,r1),y0+h1]].reverse(),c)
  if(dentro)cara('solid',[[Q(a,r0-.3),y0+h0],[Q(e,r0-.3),y0+h0],[Q(e,r1-.3),y0+h1],[Q(a,r1-.3),y0+h1]],dentro)}}
 const anillo=(r0,r1,h0,h1,c,abajo=false,g0=0,g1=2*PI)=>{const N=max(6,round((g1-g0)/paso));for(let i=0;i<N;i++){const a=lerp(g0,g1,i/N),e=lerp(g0,g1,(i+1)/N),p=[[Q(a,r1),y0+h1],[Q(e,r1),y0+h1],...(r0>.05?[[Q(e,r0),y0+h0]]:[]),[Q(a,r0),y0+h0]];cara('solid',abajo?p:p.reverse(),c)}}
 // Piso de tableta gris con franjas de ladrillo.
 const suelo=r=>p=>k.altura(...p)+.215+r
 for(const q of cuadros(Array.from({length:28},(_,i)=>Q(-i*2*PI/28,R)),6))k.piso(q,'#b9b3a8',suelo(0),'paving')
 if(n)for(const r of [3.1,6.4]){const N=n===2?28:14;for(let i=0;i<N;i++){const a=i*2*PI/N,e=(i+1)*2*PI/N;k.piso([Q(a,r),Q(e,r),Q(e,r+.28),Q(a,r+.28)],'#8d5c47',suelo(.008))}}
 yield
 // Tambor: mural abajo, lámina calada morada arriba.
 for(const [a,e] of arcos){
  banda(a,e,R,R,-.3,.55,'#2a3f52',cemento);banda(a,e,R,R,.55,ALTO.panel,'#28565a',cementoClaro);banda(a,e,R+.06,R+.06,ALTO.panel,ALTO.viga,morado,cementoClaro)
  // Columnas de concreto en los bordes de cada puerta y repartidas en los paños largos.
  const N=max(1,round((e-a)*R/5.2))
  for(let i=0;i<=N;i++){const g=lerp(a,e,i/N),h=.42/R;banda(g-h,g+h,R+.2,R+.2,-.3,ALTO.viga,viga,null);if(n)for(const s of [-1,1])cara('solid',[[Q(g+s*h,R-.05),y0-.3],[Q(g+s*h,R+.2),y0-.3],[Q(g+s*h,R+.2),y0+ALTO.viga],[Q(g+s*h,R-.05),y0+ALTO.viga]][s>0?'slice':'reverse'](),viga)}
  yield
  if(n===2){
   // Mural propio: hojas y flores sobre el fondo verde. No calca el de verdad.
   const largo=(e-a)*R,pt=(u,h,o)=>k.punto(Q(a+u/R,R+o),y0+h)
   for(let u=.9;u<largo-.8;u+=.34){
    const j=floor(u*7.3+a*9)%7,h=.5+(j*37%11)*.07,t=.55+(j*5%4)*.28,g=((j*3)%5-2)*.22,c=['#3f7f55','#4c9468','#2d6b5a','#6f9f58','#3a6480','#56895a','#2a5d50'][j],q=(l,o)=>pt(u+sin(g)*l*t+cos(g)*o,h+cos(g)*l*t-sin(g)*o,.02+j*.0012)
    b.face('solid',[q(0,0),q(.42,.1),q(1,0),q(.42,-.1)],c)
   }
   for(let u=1.9;u<largo-1.4;u+=3.3){const h=1.75;for(let i=0;i<7;i++){const g=(i-3)*.42,c=i%2?'#e79bc0':'#f0c3d8';b.face('solid',[pt(u,h,.03+i*.002),pt(u+sin(g-.16)*.42,h+cos(g-.16)*.42,.03+i*.002),pt(u+sin(g)*.6,h+cos(g)*.6,.03+i*.002),pt(u+sin(g+.16)*.42,h+cos(g+.16)*.42,.03+i*.002)],c)}}
   // Calado de la lámina morada: puntos claros más juntos arriba.
   for(let i=0,N=round(largo*17);i<N;i++){const v=azar(i*3+a)**.7,u=.5+azar(i*7+a+2)*(largo-1),r=.02+((i*13)%5)*.009,h=lerp(ALTO.panel+.12,ALTO.viga-.12,v);b.face('solid',[pt(u-r,h,.075),pt(u,h-r,.075),pt(u+r,h,.075),pt(u,h+r,.075)].reverse(),i%3?moradoOscuro:'#a99bd0')}
   yield
  }
 }
 // Sobre cada puerta: dintel, aviso y el resto de la lámina.
 for(const p of PUERTAS){
  const h=asin(p.w/R);banda(p.g-h,p.g+h,R+.06,R+.06,ALTO.panel,ALTO.viga,morado,cementoClaro)
  if(n&&p.nombre!=='galería'){
   const F=marco(Q(p.g,R+.22),Q(p.g,R+1)),en=(u,v,d)=>k.punto(F.P(d,-u),y0+v),cuadro=(u0,u1,v0,v1,d,c)=>b.face('solid',[en(u0,v0,d),en(u1,v0,d),en(u1,v1,d),en(u0,v1,d)],c)
   cuadro(-1.85,1.85,2.62,3.16,.02,'#e9ebe7');cuadro(-1.85,1.85,2.62,2.68,.03,rojo)
   poner(b,letras('PORTAL DE LA 80',carbon),(u,v,d)=>en(u,v,d+.04),0,2.78,.25)
  }
 }
 yield
 // Viga anular, ventanería alta y alero que se abre hacia arriba.
 banda(0,2*PI,R+.12,R+.12,ALTO.viga,ALTO.vidrio,viga,viga);banda(0,2*PI,R,R,ALTO.vidrio,ALTO.alero,'#3d4c55','#6c7d86')
 if(n)for(let i=0,N=n===2?36:18;i<N;i++){const g=i*2*PI/N,p=Q(g,R+.04);k.rod(p,p,y0+ALTO.vidrio,y0+ALTO.alero,.045,viga)}
 anillo(R-.1,ROTONDA.r-.25,5.72,ALTO.alero,raso,true);banda(0,2*PI,ROTONDA.r-.25,ROTONDA.r,ALTO.alero,ALTO.aro,borde,null)
 anillo(R-.3,ROTONDA.r,ALTO.aro-.1,ALTO.aro,'#c9ccca');yield
 // Cúpula rebajada de lámina azul clara, con costillas.
 anillo(4.2,R-.3,ALTO.cupula-.4,ALTO.aro-.1,'#a9cde6');anillo(0,4.2,ALTO.cupula,ALTO.cupula-.4,'#b8d6ea')
 anillo(0,R-.3,ALTO.alero-.1,ALTO.alero-.1,raso,true)
 if(n)for(let i=0;i<12;i++){const g=i*PI/6;k.rod(Q(g,.3),Q(g,4.2),y0+ALTO.cupula+.03,y0+ALTO.cupula-.36,.05,'#dfe8ec');k.rod(Q(g,4.2),Q(g,R-.3),y0+ALTO.cupula-.36,y0+ALTO.aro-.06,.05,'#dfe8ec')}
 if(n===2)for(let i=0;i<8;i++){const g=i*PI/4+.2,a=Q(g,4.6),c=Q(g+.16,4.6);k.rod(a,c,y0+ALTO.alero-.16,y0+ALTO.alero-.16,.06,'#fbfaf2')}
 yield
}
const caja=(k,F,s0,s1,w0,w1,y,g,c,t=c)=>k.prisma([F.P(s0,w0),F.P(s1,w0),F.P(s1,w1),F.P(s0,w1)],y,g,c,t)
// Letrero sobre un plano perpendicular a s, que se lee mirando hacia donde crece s (lado=1) o al revés.
function letrero(k,F,txt,s,w,y,alto,c,lado=1){
 poner(k.b,letras(txt,c),(u,v,d)=>k.punto(F.P(s-lado*(d+.02),w+lado*u),v),0,y,alto)
}
function* control(k,y0){
 const {n}=k,F=enLinea
 for(const [i,w] of muebles.entries()){
  const g=LINEA.mueble/2
  caja(k,F,-.6,.6,w-g,w+g,y0-.1,1.02,inox,'#b3b8b8');if(!n)continue
  caja(k,F,-.62,.62,w-g-.01,w+g+.01,y0+.92,.05,rojo)
  if(n===2){caja(k,F,-.45,-.2,w-.08,w+.08,y0+.97,.24,carbon);caja(k,F,-.44,-.42,w-.05,w+.05,y0+1.06,.1,'#58c06a')
   if(vias[i]&&vias[i]<1)for(const [d,h] of [[0,.86],[.2,.5]])k.rod(F.P(.1,w+g),F.P(.1+d,w+g+.5),y0+h,y0+h,.022,'#dfe3e3')}
 }
 // Cierre de vidrio hasta el tambor y aviso colgante.
 for(const [a,c] of [[bordesLinea[0],inicioVias],[finVias,bordesLinea[1]]])if(c-a>.3){caja(k,F,-.03,.03,a,c,y0+.1,1.5,'#8fa7ae');if(n)for(const w of [a+.05,c-.05])k.rod(F.P(0,w),F.P(0,w),y0,y0+1.75,.04,gris)}
 if(n){
  const c=(bordesLinea[0]+bordesLinea[1])/2;caja(k,F,-.07,.07,c-3.1,c+3.1,y0+2.62,.56,carbon)
  for(const w of [c-2.8,c+2.8])k.rod(F.P(0,w),F.P(0,w),y0+3.18,y0+ALTO.alero-.12,.03,acero)
  if(n===2){letrero(k,F,'BIENVENIDOS',-.07,c,y0+2.76,.28,'#f4f4ef');letrero(k,F,'SALIDA',.07,c,y0+2.76,.28,'#f2c230',-1)}
 }
 yield
 // Máquinas de recarga contra el muro del norte y mapa de la red.
 for(const p of maquinas){const M=marco(p,ROTONDA.c);caja(k,M,-.35,.35,-.45,.45,y0,1.85,'#1f5fa8');if(n){caja(k,M,.35,.37,-.32,.32,y0+1.05,.55,'#c8dbe4');caja(k,M,.35,.38,-.2,.2,y0+.7,.16,'#e8eceb')}}
 if(n===2){const M=marco(enRotonda(-1.3,R-.36),ROTONDA.c);caja(k,M,0,.06,-1.3,1.3,y0+.85,1.5,carbon);caja(k,M,.06,.07,-1.2,1.2,y0+.95,1.3,'#eceee9');for(let i=0;i<6;i++)caja(k,M,.07,.08,-1+i*.36,-.94+i*.36,y0+1.05,1.05-.1*i,[rojo,'#5fa832','#1f4f9e','#f2b61b','#e8752a','#7a4a9e'][i])}
 yield
}
function* galeria(k){
 const {n,b}=k,suelo=s=>k.altura(...G.P(s)),ini=-4.9,fin=G.largo-.1,N=max(6,ceil((fin-ini)/(n===2?6:9)))
 // Sigue el terreno por tramos rectos; el piso va a ras de la plazoleta.
 for(let i=0;i<N;i++){
  const a=lerp(ini,fin,i/N),c=lerp(ini,fin,(i+1)/N),y=min(suelo(a),suelo(c)),e=G.ancho/2
  k.piso([G.P(a,-e),G.P(c,-e),G.P(c,e),G.P(a,e)],'#bdb8ae',p=>k.altura(...p)+.212,'paving')
  // Cubierta plana con canto y raso.
  k.piso([G.P(a,-e-.35),G.P(c,-e-.35),G.P(c,e+.35),G.P(a,e+.35)],'#6b7174',()=>y+3.42)
  k.piso([G.P(a,-e+.1),G.P(c,-e+.1),G.P(c,e-.1),G.P(a,e-.1)],raso,()=>y+3.0,'solid',true)
  for(const l of [-1,1])caja(k,G,a,c,l>0?e-.3:-e-.35,l>0?e+.35:-e+.3,y+3.0,.42,'#7d8386')
  for(const [s0,s1,w] of murosGaleria){const u=max(a,s0),v=min(c,s1);if(v-u<.1)continue
   caja(k,G,u,v,w-.14,w+.14,y-.3,1.45,cemento,cementoClaro)
   caja(k,G,u,v,w-.1,w+.1,y+2.55,.5,cemento)
   if(!n){caja(k,G,u,v,w-.05,w+.05,y+1.1,1.5,'#76858b');continue}
   // Persiana de lamas entre el murete y la viga.
   const lamas=n===2?6:2;for(let j=0;j<lamas;j++){const h=y+1.22+1.3*j/lamas;caja(k,G,u,v,w-.05,w+.05,h,n===2?.09:.3,'#8b979c')}
   for(let s=u+1.2;s<v;s+=3)caja(k,G,s-.08,s+.08,w-.12,w+.12,y+1.1,1.5,'#59626a')
  }
  if(n===2){caja(k,G,a+1.2,c-1.2,-.12,.12,y+2.92,.07,'#fbfaf2');for(const w of [-.55,-.35])k.piso([G.P(a,w),G.P(c,w),G.P(c,w+.1),G.P(a,w+.1)],'#e2b53a',p=>k.altura(...p)+.222)}
  if(i%2)yield
 }
 if(n){ // Mapa y avisos: hacia adentro, plataformas; hacia la calle, salida.
  for(const [s,t,l] of [[.6,'PLATAFORMAS',1],[G.largo-7,'SALIDA CALLE 80',-1]]){const y=suelo(s);caja(k,G,s-.06,s+.06,-1.7,1.7,y+2.5,.42,carbon);if(n===2)letrero(k,G,t,s-l*.06,0,y+2.61,.2,l>0?'#f4f4ef':'#f2c230',l)}
  const s=G.largo-.1,y=suelo(s);caja(k,G,s,s+.12,-2.5,2.5,y+3.02,.4,rojo);if(n===2)letrero(k,G,'PORTAL DE LA 80',s+.12,0,y+3.12,.2,'#f4f4ef',-1)
 }
 yield
}
function* taquillas(k){
 const {n,b}=k,y=min(...TAQUILLA.map(p=>k.altura(...p)))+.2
 k.prisma(TAQUILLA,y-.5,3.95,'#9c9a93','#86878a')
 for(const [a,c] of cierres){const F=marco(a,c),z=min(k.altura(...a),k.altura(...c));k.prisma([F.P(0,-.12),F.P(F.largo,-.12),F.P(F.largo,.12),F.P(0,.12)],z-.3,3.1,'#8b8983','#75777a')}
 yield
 if(!n)return
 // Ventanillas en las dos caras que miran a la plazoleta.
 for(const [a,c,q] of [[TAQUILLA[0],TAQUILLA[1],3],[TAQUILLA[2],TAQUILLA[3],3]]){
  const F=marco(a,c),L=F.largo
  const afuera=F.de([-7430,-215])[1]>0?1:-1,box=(u,v,d0,d1,h,g,col)=>caja(k,F,u,v,min(afuera*d0,afuera*d1),max(afuera*d0,afuera*d1),y+h,g,col)
  box(.15,L-.15,0,.05,2.3,.5,'#4b3a7d');box(.15,L-.15,0,.26,.95,.07,inox)
  for(let i=0;i<q;i++){const u=.3+(L-.6)*i/q,v=.3+(L-.6)*(i+1)/q-.18;box(u,v,0,.04,1.05,1.1,'#31444c');box(u+(v-u)/2-.16,u+(v-u)/2+.16,.04,.06,1.08,.16,'#0f1416');if(n===2)for(let j=1;j<5;j++)box(u+(v-u)*j/5-.012,u+(v-u)*j/5+.012,.04,.06,1.05,1.1,'#a9b0b2')}
  if(n===2)poner(b,letras('RECARGAS','#f4f4ef'),(u,v,d)=>k.punto(F.P(L/2+(afuera>0?u:-u),afuera*(.06+d)),v),0,y+2.42,.26)
 }
 yield
 // Marquesina ondulada de vidrio sobre tres postes.
 const M=MARQUESINA,z=k.altura(...M.P(4.5))+.2,ondas=3,pasoS=n===2?.5:1.5
 for(const [s,w] of postesMarquesina){const p=M.P(s,w);k.rod(p,p,z-.2,z+2.95,.09,'#c9cfd0');k.rod(p,M.P(s,-3),z+2.7,z+3.05,.05,'#c9cfd0');k.rod(p,M.P(s,.5),z+2.7,z+3.05,.05,'#c9cfd0')}
 const h=s=>z+2.98+.42*abs(sin(PI*s*ondas/M.largo))
 for(let s=0;s<M.largo-.01;s+=pasoS){const p=[M.P(s,-3.1),M.P(s+pasoS,-3.1),M.P(s+pasoS,.6),M.P(s,.6)],Y=[h(s),h(s+pasoS),h(s+pasoS),h(s)],F=p.map((q,i)=>k.punto(q,Y[i]));b.face('solid',F,'#b9cbd3');b.face('solid',[...F].reverse(),'#a9bfca')}
 yield
}
// ---------- Cercha espacial azul ----------
function* cercha(k){
 const {n}=k,A=arcoCercha,y=min(...pilares.map(q=>k.altura(...q.p)))+.2,h0=4.25,h1=5.6,N=n===2?26:n?14:8,g=n===2?.055:.08
 for(const q of pilares){const F=marco(q.p,[q.p[0]+cos(q.giro),q.p[1]+sin(q.giro)]);caja(k,F,-.75,.75,-.3,.3,k.altura(...q.p)-.3,h0+.75,'#a9abab','#bfc1bf')}
 yield
 for(let i=0;i<N;i++){
  const a=i/N,c=(i+1)/N,m=(a+c)/2,p=(t,o)=>A.P(t,o)
  for(const o of [-.55,.55])k.rod(p(a,o),p(c,o),y+h1,y+h1,g,azulCercha)
  k.rod(p(a,0),p(c,0),y+h0,y+h0,g*1.15,azulCercha)
  if(!n)continue
  for(const o of [-.55,.55]){k.rod(p(a,o),p(m,0),y+h1,y+h0,g*.7,azulCercha);k.rod(p(m,0),p(c,o),y+h0,y+h1,g*.7,azulCercha)}
  k.rod(p(a,-.55),p(a,.55),y+h1,y+h1,g*.7,azulCercha)
  if(i%6===5)yield
 }
 yield
}
// ---------- Escaleras de las plataformas ----------
const estacion=()=>estacionesTM.find(e=>e.id===ESTACION)
function* escaleras(k){
 const {n}=k,e=estacion()
 for(const [i,t] of tramos.entries()){
  const p=e.piezas[tramos.length+i],F=marco(t.boca,[t.boca[0]-sin(t.sube),t.boca[1]+cos(t.sube)]),y=s=>cotaPiso(e,p,...F.P(s),k.altura),e0=ESCALERA.ancho/2,L=ESCALERA.largo
  const bajo=y(0),alto=y(L),q=n===2?7:n?4:1
  for(let j=0;j<q;j++){const a=L*j/q,h=lerp(bajo,alto,(j+1)/q);caja(k,F,a,L,-e0,e0,h-(alto-bajo)/q-(j?0:.35),(alto-bajo)/q+(j?0:.35),'#8f8b82','#a19d93');if(n===2)caja(k,F,a,a+.06,-e0,e0,h,.008,amarillo)}
  if(!n)continue
  // Pasamanos a los lados y en el centro.
  for(const w of [-e0+.08,0,e0-.08]){k.rod(F.P(.1,w),F.P(L,w),bajo+.98,alto+.95,.03,'#b9c0c2');for(const s of [.1,L])k.rod(F.P(s,w),F.P(s,w),y(s),y(s)+.96,.03,'#b9c0c2')}
  yield
 }
 // Muros del paso y baranda del fondo.
 for(const q of pasos){const E=q.eje,h=PASO/2,s=q.s1-.12
  if(q.grupo===0){const y=k.altura(...E.P(s))+.2;for(const z of [.35,.7,1.05])k.rod(E.P(s,-h),E.P(s,h),y+z,y+z,.03,amarillo);for(const w of [-h,0,h])k.rod(E.P(s,w),E.P(s,w),y-.2,y+1.05,.035,amarillo)}
  if(n===2)for(const l of [-1,1])for(const s of [q.s0+.6,q.s1-.6]){const p=E.P(s,l*(h-.08)),y=k.altura(...p);k.rod(p,p,y,y+1.1,.05,amarillo)}
 }
 yield
}
// ---------- Cubierta: lo que falta entre los dos tramos de cada codo, columnas de concreto y armazón blanco por encima ----------
export const TECHO=4.5
function* cubiertas(k){
 const {n,b}=k,e=estacion()
 for(const q of pasos){
  const E=q.eje,h=PASO/2+1.5,s0=q.s0-1.5,s1=q.s1+1.5,cota=E.P((q.s0+q.s1)/2),y=k.altura(...cota)+ANDEN+TECHO+1
  const F=[E.P(s0,-h),E.P(s1,-h),E.P(s1,h),E.P(s0,h)];k.piso(F,'#cfe0ea',()=>y+.12);k.piso(F,raso,()=>y,'solid',true)
  for(let i=0;i<4;i++){const a=F[i],c=F[(i+1)%4],M=marco(a,c);caja(k,M,0,M.largo,-.06,.06,y-.22,.36,'#dfe5e6')}
  if(n)for(const s of [q.s0+.4,q.s1-.4])caja(k,E,s-.12,s+.12,-h,h,y-.3,.28,acero)
 }
 yield
 for(const t of tramos){
  // Eje del tramo: el lado de abordaje más largo, llevado al centro del ancho.
  let L=0,A,B;t.planta.forEach((p,i)=>{const c=t.planta[(i+1)%t.planta.length],l=hypot(c[0]-p[0],c[1]-p[1]);if(l>L){L=l;A=p;B=c}})
  const F=marco(A,B),w=t.planta.map(p=>F.de(p)),dw=w.map(p=>p[1]),c=(min(...dw)+max(...dw))/2,ls=w.map(p=>p[0]),a=min(...ls),z=max(...ls),N=max(1,ceil((z-a)/12-1e-6)),r=(max(...dw)-min(...dw))/2
  const p=e.piezas[tramos.indexOf(t)]
  for(let i=0;i<N;i++){
   const s=a+(z-a)*(i+.5)/N,q=F.P(s,c),y=cotaPiso(e,p,...q,k.altura)
   caja(k,F,s-.46,s+.46,c-.36,c+.36,y-.05,TECHO+.1,'#a5a195','#a5a195')
   if(!n)continue
   // Armazón triangular blanco que asoma sobre la lámina.
   for(const d of [-3,3]){const S=s+d*(z-a)/N/6*1,Y=y+TECHO;for(const l of [-1,1])k.rod(F.P(S,c+l*r*.62),F.P(S,c),Y+.5,Y+2.05,n===2?.05:.08,'#e6eaea');k.rod(F.P(S,c),F.P(S,c),Y+.1,Y+2.05,n===2?.04:.07,'#e6eaea')}
   k.rod(F.P(s-(z-a)/N/2,c),F.P(s+(z-a)/N/2,c),y+TECHO+2.05,y+TECHO+2.05,n===2?.045:.07,'#e6eaea')
  }
  yield
 }
}
export function* dibujarAcceso(b,n,altura,T){
 const h=herramientas(b,altura,T),k={...h,n,T,rod:(p,q,y,g,r,c)=>b.rod('solid',c,h.punto(p,y),h.punto(q,g),r,r,n===2?r>.1?10:6:r>.1?6:4)},y0=altura(...ROTONDA.c)+.2
 yield* rotonda(k,y0);yield* taquillas(k);yield* cercha(k);yield* galeria(k)
 if(n)yield* control(k,y0)
 yield* cubiertas(k);yield* escaleras(k)
}
