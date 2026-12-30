// TransMiCable, del Portal Tunal al Mirador del Paraíso: trazado, marcha de las cabinas, andenes y viaje a bordo. Módulo puro, sin dibujo.
// Las cabinas no paran nunca: en la estación pasan despacio, con la puerta abierta del lado del andén, y uno sube y baja caminando.
// En cada estación, s avanza hacia el sur por el eje del cable y d mide a la derecha del que sube a Paraíso.
// Los pisos son capas de pisosCerro.js; el dibujo está en cableBolivarEstaciones.js.
import {linea} from './cableBolivarDatos.js'
const {abs,atan2,ceil,cos,floor,hypot,max,min,round,sin,PI}=Math
export const CARRIL=3.1,CUELGA=3.5                    // del eje a cada cable; del cable al piso de la cabina
const RECTA=9,LENTO=.85,FRENO=30,ENTRE=6              // m/s en línea y en estación, metros de frenada, segundos entre cabinas
export const LARGO=2.26,ANCHO=2.06
export const BORDE=CARRIL+ANCHO/2-.02                        // orilla del andén

// ---------- Eje de cada estación ----------
const recta=(x,z,u,v)=>{const l=hypot(u,v);u/=l;v/=l;return {xz:(s,d)=>[x+u*s-v*d,z+v*s+u*d],sd:(X,Z)=>[(X-x)*u+(Z-z)*v,(Z-z)*u-(X-x)*v],rumbo:()=>atan2(v,u)}}
// Manitas dobla dentro de la estación: recta, arco de radio R y recta. s=0 queda en la mitad del arco.
function codo(a,b,c,e,R){
 const n=(p,q)=>{const l=hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/l,(q[1]-p[1])/l]},p=n(a,b),q=n(c,e)
 const k=((c[0]-a[0])*q[1]-(c[1]-a[1])*q[0])/(p[0]*q[1]-p[1]*q[0]),I=[a[0]+p[0]*k,a[1]+p[1]*k]
 let g=atan2(q[1],q[0])-atan2(p[1],p[0]);g-=2*PI*round(g/2/PI)
 const m=g>0?1:-1,t=R*Math.tan(abs(g)/2),L=R*abs(g),A=[I[0]-p[0]*t,I[1]-p[1]*t],B=[I[0]+q[0]*t,I[1]+q[1]*t]
 const C=[A[0]-p[1]*m*R,A[1]+p[0]*m*R],g0=atan2(p[1],p[0]),antes=recta(...A,...p),luego=recta(...B,...q)
 const rumbo=s=>g0+m*max(0,min(1,(s+L/2)/L))*abs(g)
 return {rumbo,xz(s,d){if(s<-L/2)return antes.xz(s+L/2,d);if(s>L/2)return luego.xz(s-L/2,d);const h=rumbo(s);return [C[0]+sin(h)*m*(R-m*d),C[1]-cos(h)*m*(R-m*d)]},
  sd(X,Z){const u=antes.sd(X,Z);if(u[0]<=0)return [u[0]-L/2,u[1]];const w=luego.sd(X,Z);if(w[0]>=0)return [w[0]+L/2,w[1]]
   const x=X-C[0],z=Z-C[1];let h=atan2(x*m,-z*m)-g0;h-=2*PI*round(h/2/PI);return [m*h*R-L/2,m*(R-hypot(x,z))]}}
}
const P=linea,sur=(a,b)=>[P[b][0]-P[a][0],P[b][1]-P[a][1]]
// En el Tunal y en el Mirador se entra a nivel del andén, como en las estaciones de verdad; en Juan Pablo II y Manitas el andén va
// un piso arriba y cada puerta tiene su grada de frente.
// s0..s1: largo de la nave. entra: la punta por donde se entra (1, la del sur). piso: cota del vestíbulo. W: medio ancho.
// puertas: [centro, medio ancho] de cada entrada. filtro: t de los torniquetes. va: t donde arrancan las gradas y se cierra el vestíbulo.
// vuelta: s del centro de la media vuelta en las dos terminales. rampa: metros de la subida desde la plaza hasta la puerta.
export const estaciones=[
 {id:'tunal',nombre:'Portal Tunal',L:recta(P[0][0],P[0][1],...sur(0,1)),s0:-21.5,s1:21.5,W:13,entra:-1,filtro:3.4,cable:P[0][3],piso:11.45,vuelta:-8,puertas:[[0,4]],acceso:6},
 {id:'juan',nombre:'Juan Pablo II',L:recta(P[12][0],P[12][1],...sur(11,13)),s0:-26,s1:12,W:12,entra:1,filtro:2.5,va:6.6,cable:P[12][3],piso:119.05,puertas:[[-7.6,2.8],[7.6,2.8]]},
 {id:'manitas',nombre:'Manitas',L:codo(P[16],P[17],P[18],P[19],16),s0:-26,s1:13,W:11.5,entra:1,filtro:1.7,va:3.9,cable:P[17][3],piso:140.4,puertas:[[-7.6,2.8]],acceso:3},
 {id:'paraiso',nombre:'Mirador del Paraíso',L:recta(-4027.6,17886.9,...sur(24,25)),s0:-19.5,s1:16.5,W:9.6,entra:1,filtro:3.4,cable:P[25][3],piso:272.55,vuelta:3,puertas:[[0,4]]}
]
export const PARED=.35                                // de la cara de afuera a la de adentro
for(const e of estaciones){
 ;[e.puerta,e.vano]=e.puertas[0]
 e.anden=e.cable-CUELGA;e.sube=e.anden-e.piso;if(e.sube<.05)e.sube=0
 // t: metros hacia adentro desde la entrada.
 e.t=s=>e.entra>0?e.s1-s:s-e.s0;e.s=t=>e.entra>0?e.s1-t:e.s0+t;e.fondo=e.s1-e.s0
 e.centro=e.L.xz((e.s0+e.s1)/2,0)
 if(e.vuelta!==undefined)e.eje=e.t(e.vuelta)          // t del centro de la media vuelta
}
// Gradas de Juan Pablo II y Manitas, una por lado m: de la baranda del andén al muro, tan anchas como la puerta, y su largo en t.
// Manitas dobla ahí: por dentro de la curva los metros de t se encogen, así que esa grada es más larga y más angosta, y la de afuera, más corta.
const CURVA={1:[8.4,8.6],[-1]:[4.4]}
export const GRADA=(e,m=1)=>[5.3,e.id==='manitas'&&CURVA[m][1]||e.W-PARED]
export const LARGOGRADA=(e,m=1)=>e.id==='manitas'?CURVA[m][0]:e.sube*1.6
for(const e of estaciones)e.rampa=e.sube?max(LARGOGRADA(e,1),LARGOGRADA(e,-1)):0
// Orilla del andén: distancia al foso, positiva sobre el andén. En las terminales sigue la media vuelta de las cabinas.
export const orilla=(e,t,d)=>(e.eje!==undefined&&t<e.eje?hypot(t-e.eje,d):abs(d))-BORDE
// Cinta que bordea la media vuelta: por ahí no se sube ni se baja, y lleva a quien entra hacia los dos andenes.
export const CINTA=.6,FINCINTA=1
const encintado=(e,t,d)=>e.eje!==undefined&&t<e.eje+FINCINTA&&t>e.eje-9&&orilla(e,t,d)>=0&&orilla(e,t,d)<CINTA

// ---------- Torniquetes ----------
// Pasos de PASILLO metros de centro a centro frente a cada puerta; el resto del ancho lo cierra una baranda.
export const PASILLO=1.35,POSTE=.11
for(const e of estaciones)e.pasos=e.puertas.map(([d,v])=>{const n=floor((2*v+.4)/PASILLO);return {n,d0:d-n*PASILLO/2,d1:d+n*PASILLO/2}})
// Lo de adentro que choca: [t0,t1,d0,d1,alto,base], con alto y base sobre el piso del vestíbulo. Lo dibuja cableBolivarInterior.js.
for(const e of estaciones){
 const w=e.W-PARED,f=e.filtro,m=e.muebles=[],b=e.barandas=[]
 // Frente: lo que queda entre las puertas.
 let d=-w;for(const [c,v] of e.puertas){m.push([-.02,.3,d,c-v,9,-1]);d=c+v}m.push([-.02,.3,d,w,9,-1])
 // Torniquetes, y baranda que cierra a los lados: en las terminales hasta los muros; donde hay grada, también de vuelta al frente.
 for(const p of e.pasos)for(let i=0;i<=p.n;i++){const x=p.d0+i*PASILLO;m.push([f-.45,f+.45,x-POSTE,x+POSTE,2.3,-1])}
 if(e.eje!==undefined){
  b.push([f,f,-w,e.pasos[0].d0],[f,f,e.pasos[0].d1,w])
  // Taquilla junto a la puerta, y puesto de control en el andén de llegada, junto a la media vuelta.
  e.taquilla=[.3,f,w-3.4,w];e.control=[e.eje-1.6,e.eje+2.2,-w,-w+2.4]
  m.push([...e.taquilla,2.7,-1],[...e.control,2.7,-1])
 }else for(const p of e.pasos){const l=p.d0>0?1:-1,x=l>0?p.d0:-p.d1,y=l>0?p.d1:-p.d0;b.push(l>0?[f,f,y,w]:[f,f,-w,-y],[.3,f,l*x,l*x])}
 for(const [p,q,r,t] of b)m.push([p-.08,q+.08,r-.06,t+.06,1.15,-1])
}

// Bancas [t,d0,d1,cota] y canecas [t,d,cota], contra los costados; gente quieta [t,d, hacia t,d, en el andén?, quién] y rutas de quien
// camina de la puerta al andén. A nadie se le tapa el paso.
for(const e of estaciones){
 const w=e.W-PARED,A=e.anden,m=e.muebles,R=e.sube?e.va+e.rampa:e.eje,F=e.fondo;e.bancas=[];e.canecas=[]
 for(const l of [-1,1])for(let t=(e.sube?e.va+LARGOGRADA(e,l)+5:R+8);t<F-6;t+=5.6)e.bancas.push([t,...(l>0?[w-.62,w-.1]:[-w+.1,-w+.62]),A])
 e.canecas.push(e.sube?[R+2.4,w-.6,A]:[e.filtro+1.4,-w+.14,A])
 const pasa=(q,i=0)=>{const p=e.pasos[q];return p.d0+((p.n>>1)-i+.5)*PASILLO},B=BORDE,q=e.quietos=[],r=e.rutas=[]
 if(e.sube)for(const l of [-1,1]){
  const c=l*(B+2.1),R=e.va+LARGOGRADA(e,l);q.push([R+7,c,R+7,0,1],[R+7.9,c+l*.5,R+7,c,1],[R+14,l*(B+1.7),R+14,0,1])
  const k=e.puertas.findIndex(([d])=>d*l>0),i=max(0,k),g=l*(GRADA(e)[0]+(k<0?1.6:3.4));r.push([[-.9,pasa(i)],[e.filtro+1,pasa(i)],...(k<0?[[e.va-.8,pasa(i)+.6],[e.va-.8,g]]:[[e.va-.6,g]]),[R+.6,g],[R+10,l*(B+3.3)]])
 }else{
  const l=-e.entra,[a,b,c]=e.taquilla;q.push([e.eje+6,l*(B+1.9),e.eje+6,0],[e.eje+6.9,l*(B+2.4),e.eje+6,l*(B+1.9)],[e.eje+12.5,l*(B+1.8),e.eje+12.5,0],[e.eje+9,-l*(B+2.6),e.eje+4,-l*(B+2.4)],[(a+b)/2,c-.75,(a+b)/2,w])
  q.push([e.filtro+1.5,-l*4.4,0,0,0,'obrero01'])
  r.push([[-.9,pasa(0)],[e.filtro+1,pasa(0)],[e.eje-1,l*6],[e.eje+17,l*(B+3.1)]],[[-.9,pasa(0,1)],[e.filtro+1,pasa(0,1)],[e.eje-1,-l*5.9],[e.eje+15,-l*(B+1.5)]])
 }
 for(const [t,d,,,alto] of q){const y=alto?e.sube:0;m.push([t-.2,t+.2,d-.2,d+.2,y+1.75,y-1])}
 for(const [t,a,b] of e.bancas)m.push([t,t+2.1,a,b,e.sube+.5,e.sube-1]);for(const [t,d] of e.canecas)m.push([t,t+1.56,d,d+.46,e.sube+.9,e.sube-1])
 // Quien atiende, detrás del vidrio, y quien opera la máquina.
 if(e.sube)q.push([e.va+1,.6,0,.6]);else q.push([(e.taquilla[0]+e.taquilla[1])/2,w-1.6,(e.taquilla[0]+e.taquilla[1])/2,0],[e.eje+.6,-w+.9,e.eje,0])
}

// ---------- Pisos ----------
// Cotas que hay en el punto (t,d) de la estación e, con `r` por cada una.
export function pisosEn(e,t,d,r){
 const w=e.W-PARED,a=abs(d)
 if(t<-1.1){if(e.acceso&&t>=-1.1-e.acceso&&abs(d-e.puerta)<=e.vano+1.4)r(rampaAcceso(e,t,d));return}
 if(a>w||t>e.fondo-PARED)return
 if(!e.sube){if(orilla(e,t,d)>=0)r(e.anden);return}
 const m=d<0?-1:1,[g,h]=GRADA(e,m),V=e.va,L=LARGOGRADA(e,m),R=V+L
 if(t<=V)r(e.piso)
 if(a>=g&&a<=h&&t>=V&&t<=R)r(e.piso+e.sube*(t-V)/L)
 if(t>=R&&a>=BORDE)r(e.anden)
}
// Subida suave de la plaza del Tunal a la puerta.
export function rampaAcceso(e,t,d){const [x,z]=e.L.xz(e.s(-1.1-e.acceso),d),y=suelo(x,z)+.2;return y+(e.piso-y)*(t+1.1+e.acceso)/e.acceso}
// Escalinata pintada del Mirador, de la Carrera 27A a la puerta: [x0,x1,z0,z1,cota abajo,cota arriba] y el rellano que sigue hasta x2.
// Donde el terreno de la ladera sube más que la grada, la grada va sobre él.
export const ESCALINATA=[-4066,-4050,17884.2,17900,269.6,272.55],RELLANO=-4036
export const HUELLA=16/17 // diecisiete gradas largas
export function cotaEscalinata(x,z,altura,liso=false){
 const [x0,x1,z0,z1,y0,y1]=ESCALINATA;if(x<x0||z<z0||z>z1||x>RELLANO)return null
 if(x>=x1)return y1
 const f=(x-x0)/(x1-x0);return max(y0+(y1-y0)*(liso?f:(floor((x-x0)/HUELLA)+1)/17),altura(x,z)+.2)
}

// ---------- Trazado del circuito ----------
// Apoyos del cable: bocas de las estaciones y pilonas. Entre dos apoyos cuelga; dentro de la estación va a nivel.
export const tramos=[]
{
 const [T,J,M,Z]=estaciones,boca=(e,s)=>[...e.L.xz(s,0),e.cable],pil=(a,b)=>P.slice(a,b+1).filter(p=>p[4]).map(p=>[p[0],p[1],p[3]])
 const sueltos=[[boca(T,T.s1),...pil(1,11),boca(J,J.s0)],[boca(J,J.s1),...pil(13,16),boca(M,M.s0)],[boca(M,M.s1),...pil(19,24),boca(Z,Z.s0)]]
 for(const [i,l] of sueltos.entries())for(let k=1;k<l.length;k++)tramos.push({i,a:l[k-1],b:l[k],l:hypot(l[k][0]-l[k-1][0],l[k][1]-l[k-1][1])})
}
export const flecha=l=>min(5.1,l*l*.000108)
const normal=(a,b)=>{const l=hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l,(b[0]-a[0])/l]}
// La normal de cada apoyo es la media de sus dos tramos: los carriles no se quiebran en las pilonas.
const junta=new Map()
for(const {a,b} of tramos)for(const p of [a,b]){const k=p[0].toFixed(1)+p[1].toFixed(1),[x,z]=normal(a,b),q=junta.get(k)??junta.set(k,[0,0]).get(k);q[0]+=x;q[1]+=z}
for(const q of junta.values()){const l=hypot(...q);q[0]/=l;q[1]/=l}
const nudo=p=>junta.get(p[0].toFixed(1)+p[1].toFixed(1))
// Punto del cable del lado d a la fracción t de un tramo.
export function colgado({a,b,l},t,d){const m=nudo(a),n=nudo(b),k=(p,q)=>p+(q-p)*t;return [k(a[0]+m[0]*d,b[0]+n[0]*d),k(a[2],b[2])-4*flecha(l)*t*(1-t),k(a[1]+m[1]*d,b[1]+n[1]*d)]}
// Muestras del circuito cerrado: x, z, cota del piso, estación (o -1) y, al final, el segundo en que pasa la cabina cero.
const X=[],Z=[],Y=[],E=[]
{
 const poner=(x,z,y,e)=>{X.push(x);Z.push(z);Y.push(y-CUELGA);E.push(e)}
 const nave=(i,s0,s1,d)=>{const e=estaciones[i],n=ceil(abs(s1-s0)/.8);for(let k=0;k<n;k++)poner(...e.L.xz(s0+(s1-s0)*k/n,d),e.cable,i)}
 const vano=(i,d)=>{const l=tramos.filter(t=>t.i===i);for(const t of d>0?l:l.slice().reverse()){const n=ceil(t.l/2);for(let k=0;k<n;k++){const [x,y,z]=colgado(t,d>0?k/n:1-k/n,d);poner(x,z,y,-1)}}}
 const giro=(i,m)=>{const e=estaciones[i];for(let k=0;k<12;k++){const g=k/12*PI;poner(...e.L.xz(e.vuelta+m*CARRIL*sin(g),m*CARRIL*cos(g)),e.cable,i)}}
 const [T,J,M,F]=estaciones,c=CARRIL
 nave(0,T.vuelta,T.s1,c);vano(0,c);nave(1,J.s0,J.s1,c);vano(1,c);nave(2,M.s0,M.s1,c);vano(2,c);nave(3,F.s0,F.vuelta,c);giro(3,1)
 nave(3,F.vuelta,F.s0,-c);vano(2,-c);nave(2,M.s1,M.s0,-c);vano(1,-c);nave(1,J.s1,J.s0,-c);vano(0,-c);nave(0,T.s1,T.vuelta,-c);giro(0,-1)
}
const N=X.length,D=new Float64Array(N+1),S=new Float64Array(N+1)
for(let i=0;i<N;i++)D[i+1]=D[i]+hypot(X[(i+1)%N]-X[i],Z[(i+1)%N]-Z[i])
// Distancia a la estación más cercana por el circuito, para frenar y arrancar.
const lejos=new Float64Array(N).fill(1e9),bocas=[];for(let i=0;i<N;i++)if(E[i]>=0&&(E[(i+1)%N]<0||E[(i+N-1)%N]<0))bocas.push(D[i])
for(let i=0;i<N;i++)if(E[i]<0)for(const b of bocas){const l=abs(D[i]-b);lejos[i]=min(lejos[i],l,D[N]-l)}else lejos[i]=0
const veloz=i=>{const f=min(1,lejos[i]/FRENO);return Math.sqrt(LENTO*LENTO+(RECTA*RECTA-LENTO*LENTO)*f)}
for(let i=0;i<N;i++)S[i+1]=S[i]+(D[i+1]-D[i])/((veloz(i)+veloz((i+1)%N))/2)
export const VUELTA=S[N],CABINAS=round(VUELTA/ENTRE),METROS=D[N]
const PASO=VUELTA/CABINAS
// Tramo del circuito en el segundo q, con búsqueda binaria.
function lugar(q,o){
 q-=floor(q/VUELTA)*VUELTA;let a=0,b=N;while(b-a>1){const m=a+b>>1;if(S[m]<=q)a=m;else b=m}
 const j=(a+1)%N,f=(q-S[a])/(S[a+1]-S[a]);o.i=a;o.x=X[a]+(X[j]-X[a])*f;o.z=Z[a]+(Z[j]-Z[a])*f;o.y=Y[a]+(Y[j]-Y[a])*f;o.e=E[a]
 // Rumbo entre los puntos medios: gira sin saltos en las curvas.
 const h=(a+N-1)%N,k=(a+2)%N,u=(X[j]-X[h])*(1-f)+(X[k]-X[a])*f,v=(Z[j]-Z[h])*(1-f)+(Z[k]-Z[a])*f,l=hypot(u,v)||1;o.u=u/l;o.v=v/l
 // La puerta se abre entrando a la nave y se cierra antes de salir.
 o.puerta=o.e<0?0:max(0,min(1,(puertas[a]+(puertas[j]-puertas[a])*f)))
 return o
}
// Metros dentro de la nave hasta la boca, menos 1,6; en 1,2 m se abre del todo.
const puertas=new Float64Array(N);for(let i=0;i<N;i++){if(E[i]<0)continue;let l=1e9;for(const b of bocas){const g=abs(D[i]-b);l=min(l,g,D[N]-g)}puertas[i]=(l-1.6)/1.2}
let hora=0
export const cabinas=Array.from({length:CABINAS},(_,k)=>lugar(k*PASO,{k}))
const enNave=estaciones.map(()=>[])
function mover(dt){
 hora=(hora+dt)%VUELTA;for(const l of enNave)l.length=0
 for(const c of cabinas){lugar(hora+c.k*PASO,c);if(c.e>=0)enNave[c.e].push(c)}
}
mover(0)

// ---------- A bordo ----------
let bordo=null
const local=(c,x,z)=>[(x-c.x)*c.u+(z-c.z)*c.v,(z-c.z)*c.u-(x-c.x)*c.v]
const abierta=c=>c.puerta>.75
function salon(c,x,z,r=0){const [a,b]=local(c,x,z);return abs(a)<LARGO/2-.1-r&&abs(b)<ANCHO/2-r}
// Lo que se pisa desde afuera: el ancho de la puerta, a la derecha de la marcha, hasta pasar la mitad de la cabina.
function umbral(c,x,z){const [a,b]=local(c,x,z);return abs(a)<.86&&b>-ANCHO/2&&b<ANCHO/2+.12}
const pie={y:0,c:null}
// Piso a la mano en un punto de la estación e: el más cercano a la cota y.
function apoyo(e,x,z,y,tope=.45){
 let m=tope+1e-6,h=null;pie.c=null
 const probar=(q,c)=>{const g=abs(q-y);if(g<m){m=g;h=q;pie.c=c}}
 if(bordo&&!abierta(bordo.c)){if(salon(bordo.c,x,z))probar(bordo.c.y,bordo.c);return h}
 for(const c of enNave[e.k])if(bordo?.c===c?salon(c,x,z)||umbral(c,x,z):!bordo&&abierta(c)&&umbral(c,x,z))probar(c.y,c)
 const [s,d]=e.L.sd(x,z),t=e.t(s);pisosEn(e,t,d,q=>probar(q,null))
 if(e.id==='paraiso'&&t<.2){const g=cotaEscalinata(x,z,suelo,true);if(g!==null)probar(g,null)}
 return h
}
estaciones.forEach((e,k)=>e.k=k)
let suelo=()=>0,tr=t=>t // los pone preparar(): así las cuadras no cargan la interfaz
const RUEDA=Array.from({length:8},(_,i)=>[cos(i*PI/4),sin(i*PI/4)]),ALTO=.25
const adentro=(e,x,z,r=0)=>{const [s,d]=e.L.sd(x,z),t=e.t(s);return t>-r&&t<e.fondo+r&&abs(d)<e.W+r}
const mueble=(e,t,d,y)=>e.muebles.some(q=>t>q[0]&&t<q[1]&&d>q[2]&&d<q[3]&&y<e.piso+q[4]&&y>e.piso+q[5])
// Lo que no deja estar en (x,z) con los pies en h: un muro, un mueble o la falta de piso.
function tapado(e,x,z,h){
 const [s,d]=e.L.sd(x,z),t=e.t(s)
 if(encintado(e,t,d)||!bordo&&mueble(e,t,d,h))return true
 if(apoyo(e,x,z,h,.62)!==null)return false
 // Afuera de la nave se puede salir a donde el terreno quede a un escalón.
 return !(!bordo&&!adentro(e,x,z)&&abs(suelo(x,z)+ALTO-h)<.5)
}
// El cuerpo choca con un margen corto y soltar() lo aparta después: así se resbala por muros, barandas y orillas en cualquier rumbo
// en vez de quedarse pegado cuando el muro va en diagonal a los ejes del mapa.
const FIRME=.13,CUERPO=.27
let jugador=null,ix=0,iz=0 // ix, iz: hacia dónde intentó andar en este cuadro
function chocaEn(e,x,z,r,y){
 if(jugador&&r>.25){if(abs(x-jugador.x)>1e-4)ix=x-jugador.x;if(abs(z-jugador.z)>1e-4)iz=z-jugador.z}
 const h=apoyo(e,x,z,y)
 if(h===null){
  if(adentro(e,x,z,min(r,.2)))return true
  if(e.id==='paraiso'){const g=cotaEscalinata(x,z,suelo,true);if(g!==null)return g-y>.45&&g-y<3}
  return false
 }
 const q=bordo?r*.8:min(r,FIRME)
 for(const [a,b] of RUEDA)if(tapado(e,x+a*q,z+b*q,h))return true
 return false
}
// Aparta al jugador de lo que tenga a menos de CUERPO y, si camina hacia un torniquete, lo encarrila en el paso más cercano.
const CARRILES=1.15
function soltar(e,p,dt,y){
 let u=0,v=0,n=0
 for(const [a,b] of RUEDA)if(tapado(e,p.x+a*CUERPO,p.z+b*CUERPO,y)){u-=a;v-=b;n++}
 // Quien aparece ya metido contra un mueble sale por donde estorbe menos.
 const l=hypot(u,v),roce=(x,z)=>RUEDA.reduce((n,[a,b])=>n+tapado(e,x+a*FIRME,z+b*FIRME,y),0),ya=roce(p.x,p.z),valido=(x,z)=>apoyo(e,x,z,y)!==null&&!tapado(e,x,z,y)&&roce(x,z)<=ya
 const correr=(x,z)=>{for(const k of [1,.4])if(valido(p.x+x*k,p.z+z*k)){p.x+=x*k;p.z+=z*k;return}}
 if(n&&l>.3){const k=min(.16,3.2*dt)/l;correr(u*k,v*k)}
 if(ix||iz){
  const [s,d]=e.L.sd(p.x,p.z),t=e.t(s),[S,D]=e.L.sd(p.x+ix,p.z+iz),va=e.t(S)-t,vd=D-d
  const hacia=(c,sobra,k)=>{const g=c-d;if(abs(g)<=sobra+.03)return;const m=Math.sign(g)*min(abs(g)-sobra,k*dt),[a,b]=e.L.xz(s,d+m);correr(a-p.x,b-p.z)}
  if(abs(va)>.35*hypot(ix,iz)){
   const f=e.filtro-t
   // El paso que va a cruzar según su rumbo.
   if(abs(f)<CARRILES&&f*va>0)for(const q of e.pasos)if(d>q.d0-.5&&d<q.d1+.5){const x=d+max(-.8,min(.8,vd/va*f));hacia(q.d0+(max(0,min(q.n-1,floor((x-q.d0)/PASILLO)))+.5)*PASILLO,.15,4+abs(vd)/hypot(ix,iz)*5);break}
   // Boca de la grada, abajo y arriba.
   if(e.sube){const m=Math.sign(d)||1,[g,h]=GRADA(e,m),a=abs(d),V=e.va-t,R=t-e.va-LARGOGRADA(e,m);if(va>0&&V>0&&V<CARRILES||va<0&&R>0&&R<CARRILES){if(a<g+.3&&a>g-1.1)hacia(m*(g+.35),0,5);else if(a>h-.3&&a<h+1.1&&h<e.W-1)hacia(m*(h-.35),0,5)}}
  }
 }
 ix=iz=0
}
const caja=e=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const t of [-2-(e.acceso??0),e.fondo/3,e.fondo/2,e.fondo*2/3,e.fondo+2])for(const w of [-e.W-1,e.W+1]){const [x,z]=e.L.xz(e.s(t),w);a=min(a,x);b=max(b,x);c=min(c,z);d=max(d,z)}if(e.id==='paraiso'){a=min(a,ESCALINATA[0]-1);c=min(c,ESCALINATA[2]-1);d=max(d,ESCALINATA[3]+1)}return {x0:a,x1:b,z0:c,z1:d}}
// La cámara se queda dentro de la cabina o, si el jugador está bajo techo, dentro de la estación: ni muros, ni gradas, ni losas.
let dentroDe=null
function camaraEn(x,z,r,ojos){
 if(bordo)return !salon(bordo.c,x,z,min(r,.2))
 const e=dentroDe;if(!e)return false
 const [s,d]=e.L.sd(x,z),t=e.t(s),w=e.W-PARED-r,y=ojos-e.piso
 if(t<.3+r)return !e.puertas.some(([c,v])=>abs(d-c)<v-r)||y>2.5
 if(abs(d)>w||t>e.fondo-PARED-r)return true
 if(e.sube){const m=d<0?-1:1,[g,h]=GRADA(e,m),L=LARGOGRADA(e,m),R=e.va+L;if(t>e.va-r&&y<e.sube+.25&&(abs(d)<g+r||abs(d)>h-r||y<e.sube*min(1,(t-e.va)/L)+.25))return true;if(t<R&&t>e.va&&abs(d)<g+r&&y<e.sube+1.1)return true}
 return e.muebles.some(q=>q[4]>2.5&&q[4]<9&&y<q[4]&&t>q[0]-r&&t<q[1]+r&&d>q[2]-r&&d<q[3]+r&&q[3]-q[2]>.5)
}
export const capas=estaciones.map(e=>({...caja(e),solo:true,e,
 piso:(x,z,y)=>apoyo(e,x,z,y),choca:(x,z,r,y)=>chocaEn(e,x,z,r,y),camara:camaraEn}))
const bajo=e=>{const [s,d]=e.L.sd(jugador.x,jugador.z),t=e.t(s);return t>.3&&t<e.va&&abs(d)<BORDE+.6}
const refugio=e=>e.id==='paraiso'?[ESCALINATA[0]-2.5,17891]:e.L.xz(e.s(-2.4-(e.acceso??0)),e.puerta)
const tiempo=s=>floor(s/60)+':'+String(floor(s%60)).padStart(2,'0')
// Segundos hasta la próxima estación y cuál es, desde la muestra de la cabina.
function falta(c){
 let i=c.i,n=0;const de=c.e;while(n<N&&(E[i]<0||E[i]===de)){i=(i+1)%N;n++}
 let q=S[i]-(hora+c.k*PASO)%VUELTA;if(q<0)q+=VUELTA;return [q,E[i]]
}
// La capa del viaje sólo existe alrededor de quien va en una cabina.
export const viaje={
 get x0(){return bordo?bordo.c.x-3:1e9},get x1(){return bordo?bordo.c.x+3:-1e9},get z0(){return bordo?bordo.c.z-3:1e9},get z1(){return bordo?bordo.c.z+3:-1e9},solo:true,
 piso(x,z,y){return bordo&&salon(bordo.c,x,z)&&abs(bordo.c.y-y)<=.45?bordo.c.y:null},
 choca(x,z,r){return !!bordo&&!abierta(bordo.c)&&!salon(bordo.c,x,z,min(r,.3))},
 camara:camaraEn,
 // Bajo la bandeja de las cabinas el vestíbulo de Juan Pablo II y Manitas es bajo.
 techo:()=>bordo?1.95:dentroDe?.sube&&jugador&&bajo(dentroDe)?dentroDe.sube-.5:Infinity,
 abordo:()=>bordo?bordo.c.y:null,
 llevar(p,dt,cota){
  // Lejos de la línea no hay quien vea las 178 cabinas: se quedan quietas.
  if(!bordo&&(p.x<-7100||p.x>-60||p.z<12000||p.z>20930)){dentroDe=null;return null}
  let a=0,b=0;const previa=bordo;bordo=null
  if(cota!==null&&cota!==undefined){
   const probar=c=>{if(bordo||abs(c.y-cota)>.6||!salon(c,p.x,p.z))return;[a,b]=local(c,p.x,p.z);bordo={c}}
   if(previa)probar(previa.c)
   if(!bordo)for(const l of enNave)for(const c of l)if(abierta(c))probar(c)
  }
  const y=bordo?.c.y;mover(dt)
  jugador=p;dentroDe=null
  if(!bordo&&!p.seat)for(const e of estaciones)if(abs(p.x-e.centro[0])<32&&abs(p.z-e.centro[1])<32){
   const [s,d]=e.L.sd(p.x,p.z),t=e.t(s);if(t<-6||t>e.fondo+1||abs(d)>e.W+1)break
   const sinPiso=cota===null||cota===undefined
   // Quien aparece adentro sin piso debajo o dentro de un mueble (un viaje del mapa, una caída) sale a la calle, donde no hay ninguna losa por encima.
   if(t>.35&&t<e.fondo-.7&&abs(d)<e.W-.5&&(sinPiso||mueble(e,t,d,cota)||encintado(e,t,d))){[p.x,p.z]=refugio(e);break}
   if(sinPiso)break
   if(t>.1&&t<e.fondo&&abs(d)<e.W)dentroDe=e
   soltar(e,p,dt,cota)
  }
  if(!bordo)return null
  const c=bordo.c;a=max(-.78,min(.78,a));if(!abierta(c))b=max(-.72,min(.72,b))
  const x=c.x+c.u*a-c.v*b,z=c.z+c.v*a+c.u*b,r=[x-p.x,c.y-y,z-p.z];p.x=x;p.z=z
  return r
 },
 letrero(p){
  if(bordo){
   const [q,k]=falta(bordo.c),n=estaciones[k].nombre
   return 'TransMiCable · '+(abierta(bordo.c)?tr('Puertas abiertas'):tr('Próxima estación: {n}',{n}))+' · '+tiempo(q)
  }
  for(const e of estaciones)if(abs(p.x-e.centro[0])<40&&abs(p.z-e.centro[1])<40&&adentro(e,p.x,p.z))return 'TransMiCable · '+tr('Estación {nombre}',{nombre:e.nombre})
  return null
 }
}
export const aBordo=()=>bordo?.c??null
export function preparar(altura,traducir){suelo=altura;if(traducir)tr=traducir}
// Para fotos y pruebas.
export function adelantar(s){mover(s)}
