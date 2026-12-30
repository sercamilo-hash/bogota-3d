// Quiénes van por la ciclovía y cómo se mueven. Sin Three: recibe líneas y devuelve actores; se prueba en Node.
//
// De dónde salen los números
// · Mezcla: IDRD, conteo por modos de la ciclovía del 27-ago-2026 (2,0 millones de trayectos): bicicleta 77,2 %, a pie 20 %, patines
//   2,6 %, otros 0,3 %. El manual de conteo de la Universidad de los Andes (cicloviarecreativa.uniandes.edu.co, 16 puntos) da lo mismo:
//   77, 19 y 4 %. Eso es quién PASA; quién SE VE en la calle es paso ÷ velocidad (el lento se queda más rato): 53 % bici, 38 % a pie,
//   6 % trota, 3 % patina; la encuesta de 2009 a mil usuarios (Torres y otros, AJPH 2013) da 50, 36 y 9 %. Se pintan dos tercios en bici,
//   decisión de arte entre lo que pasa y lo que se ve.
// · Patineta contra patines, 1 a 5: Triana y otros, PLOS ONE 2019 (niños en la ciclovía: 4,1 y 19,7 %).
// · Velocidad en bici: Despacio.org 2025, video en la Séptima con 71: mediana 21,4 km/h, cuartiles 18,8 y 24, máxima 37,5; corriendo,
//   mediana 9,8, cuartiles 9 y 11, máxima 13,2. En familia y paseo se va más despacio (el manual de los Andes usa 10 km/h).
// · Hora: IDRD, encuesta de 2019 a 1.395 usuarios: 6–8 h 17,8 %, 8–10 h 62,7 %, 10–12 h 57,6 %, 12–14 h 16,9 %. El corredor con más gente
//   es Norte 1 (Boyacá norte) y el de menos, Centro 6 (Parque Nacional).
// · Supuestos sin fuente: niños, perros, grupos y pelotones, y el reparto por zona (más ruta en Boyacá y la 26, más familias en los
//   barrios, más corredores en el norte y el Parque Nacional).
const {sin,cos,atan2,hypot,abs,min,max,floor,round,sqrt,PI,sign,exp}=Math
const TAU=2*PI,PASO=2
// Metros que avanza el cuerpo en un ciclo completo de `fase` (dos pasos, una vuelta de biela, un empuje con cada pierna). La animación
// tiene que recorrer lo mismo o los pies patinan. Las ruedas no usan `fase`: giran con `rodado` (metros), aunque no se pedalee.
export const METROS={bici:4.2,biciNino:2.3,biciSilla:3.7,corre:2.65,trota:1.95,camina:1.38,patina:4.6,patineta:5.5,perro:.86}
export const METROS_RUTA=5.6 // la biela de una bici de ruta (`bici`=2)
//           largo/2 semiancho acelera frena  lateral  alat distancia tiempo
const FORMA={
 bici:     [.86,.31,1.1,1.9,.95,2.3,.55,.62],
 biciNino: [.62,.27,.8,1.6,.7,1.7,.5,.7],
 biciSilla:[.88,.32,.8,1.6,.75,1.8,.6,.8],
 corre:    [.27,.27,1.4,2,.7,3,.45,.5],
 trota:    [.26,.26,1.2,1.8,.6,3,.45,.5],
 camina:   [.25,.25,.9,1.5,.42,3,.4,.45],
 patina:   [.36,.33,.9,1.6,.8,2,.6,.75],
 patineta: [.4,.27,.8,1.5,.7,1.8,.6,.75],
 perro:    [.36,.14,2,2.5,.8,4,.2,.3]}
const CLASES=Object.keys(FORMA)
// Plantillas: quiénes salen juntos. peso = parte de los GRUPOS que se ven; los números son de la zona corriente.
//  m: [clase, tipo de bici, atrás, a la derecha]; v: velocidad de crucero en m/s; u: puesto en el carril (0 centro, 1 orilla)
const P=(nombre,peso,v0,v1,u0,u1,m)=>({nombre,peso,v0,v1,u0,u1,m})
const PLANTILLAS=[
 P('urbana',28,4.1,6,.3,.62,[['bici',0,0,0]]),
 P('monte',17,4.3,6.7,.24,.55,[['bici',1,0,0]]),
 P('ruta',7,6.9,8.8,.12,.32,[['bici',2,0,0]]),
 P('silla',2.6,3.5,4.6,.45,.68,[['biciSilla',0,0,0]]),
 P('biciPareja',6,3.6,5,.3,.46,[['bici',0,0,0],['bici',1,.25,1.15]]),
 P('familia',5,2.7,3.5,.42,.55,[['bici',0,0,0],['biciNino',0,-1.1,1.05]]),
 P('familia2',2.4,2.6,3.3,.4,.52,[['bici',1,0,0],['biciNino',0,-1.9,.75],['biciNino',0,2.1,.7]]),
 P('familiaSilla',1.6,2.9,3.6,.4,.5,[['biciSilla',0,0,0],['bici',0,.9,1.15]]),
 P('peloton',1.1,7.4,8.9,.14,.26,[['bici',2,0,0],['bici',2,2.15,.1],['bici',2,.5,.85],['bici',2,2.75,.95],['bici',2,4.35,.05]]),
 P('peloton2',.5,7,8.4,.14,.24,[['bici',2,0,0],['bici',2,2.1,.12],['bici',2,4.2,.02],['bici',2,.6,.85],['bici',2,2.8,.95],['bici',2,4.9,.88],['bici',2,6.4,.1]]),
 P('camina',8,1.12,1.6,.82,.97,[['camina',0,0,0]]),
 P('conversan',5,1.02,1.34,.72,.8,[['camina',0,0,0],['camina',0,.08,.68]]),
 P('perro',2.8,1.05,1.42,.68,.84,[['camina',0,0,0],['perro',0,-.35,.6]]),
 P('parejaPerro',.8,1,1.28,.58,.68,[['camina',0,0,0],['camina',0,.1,.68],['perro',0,-.4,1.28]]),
 P('paseo3',.9,.98,1.22,.64,.72,[['camina',0,0,0],['camina',0,.15,.7],['camina',0,1.15,.3]]),
 P('trota',5,2.2,2.8,.66,.86,[['trota',0,0,0]]),
 P('trotan2',1.1,2.2,2.65,.6,.7,[['trota',0,0,0],['trota',0,.1,.75]]),
 P('trotaPerro',.4,2.2,2.6,.62,.75,[['trota',0,0,0],['perro',0,-.3,.65]]),
 P('corre',2,2.9,3.65,.55,.78,[['corre',0,0,0]]),
 P('patina',2.6,3.3,5.1,.32,.62,[['patina',0,0,0]]),
 P('patinan2',.6,3.1,4.2,.3,.42,[['patina',0,0,0],['patina',0,1.5,1.1]]),
 P('patineta',.8,2.9,4.2,.4,.66,[['patineta',0,0,0]])]
// Los niños van en `biciNino` y `biciSilla`, siempre con un adulto; las demás clases son adultos. Un grupo con niños vive en un pedazo
// de calle entre dos cruces con carros: da la vuelta 25 m antes de la raya, nunca cruza ni nace en un cruce, y si aparece un
// peligro (un motor, un arma) a menos de 80 m, no está.
const CRIOS=PLANTILLAS.map(p=>p.m.some(m=>m[0]==='biciNino'||m[0]==='biciSilla')?1:0),SIN_NINOS=84,SIN_NACER=104,VUELTA=25,PEDAZO=110
// Zona del tramo oficial: cuánta gente hay y por cuánto se multiplica cada clase de grupo.
const Z=(gente,m)=>PLANTILLAS.map(p=>{let k=1;for(const t in m)if(p.nombre.startsWith(t))k=m[t];return k}).concat(gente)
const corriente=Z(1,{}),deRuta=Z(1.1,{ruta:2.6,peloton:4,monte:1.3}),barrio=Z(.72,{familia:2,silla:1.6,perro:1.4,ruta:.35,peloton:.15,paseo3:1.6}),
 norte=Z(1.1,{trota:1.9,corre:2.2,perro:1.2,ruta:1.2}),parque=Z(.55,{trota:2.4,corre:3,familia:1.6,ruta:1.4,peloton:.4,patina:.2,patineta:.3})
const ZONAS={1:Z(1.25,{ruta:2.6,peloton:4,monte:1.3}),2:norte,3:norte,4:barrio,5:corriente,6:deRuta,7:corriente,8:corriente,9:deRuta,10:deRuta,11:parque,12:barrio,13:deRuta,14:barrio,15:barrio,16:barrio}
// Afluencia según la hora, con el corredor lleno en 1. LLENO: personas por kilómetro (los dos sentidos) en 6,4 m de calzada; el manual
// de los Andes contó 176 en promedio de la red y aquí se pinta una mañana buena, una persona cada dos metros.
const HORAS=[[6.4,.1],[7,.26],[8,.62],[9,.9],[10,1],[11.3,1],[12,.8],[13,.42],[14,.16],[15,.05]],LLENO=480
export function afluencia(h){
 if(h<=HORAS[0][0])return HORAS[0][1]
 for(let i=1;i<HORAS.length;i++)if(h<HORAS[i][0]){const [a,p]=HORAS[i-1],[b,q]=HORAS[i];return p+(q-p)*(h-a)/(b-a)}
 return HORAS.at(-1)[1]
}
// Cruces controlados: cuánto pasan las bicicletas y cuánto espera la ciclovía a los carros. Todo sale de la hora y del sitio, así
// el guardián, el tráfico y la gente ven lo mismo sin hablarse. `t` en segundos (el reloj del flujo).
const VERDE=46,ROJO=20,LIBRA=4,PRISA=1.45
// Donde además se juntan dos ramales, todos los cruces de esa unión llevan el mismo ciclo: se espera una sola vez.
// Ahí la cinta se cierra menos rato, porque para a la gente de todos los ramales a la vez.
const ROJO_UNION=14,UNION=new WeakMap(),enCiclo=(c,t)=>{const m=UNION.get(c)??c;return (t+abs(m.x*.731+m.z*.417))%(VERDE+(UNION.has(c)?ROJO_UNION:ROJO))}
export const paso=(cruce,t)=>enCiclo(cruce,t)<VERDE
const quedaPaso=(c,t)=>VERDE-enCiclo(c,t) // segundos de paso que quedan; negativo, cerrado
// La raya de espera va a RETIRO metros del borde de la calle que cruza, detrás de la cinta del guardián. Cruces tan seguidos que
// entre uno y otro no cabe la espera (las dos calzadas de una avenida) son uno solo, con el ciclo del primero: {c,desde,hasta}.
export const RETIRO=6.6
export function regulados(l){
 const g=[]
 for(const c of l.cruces??[]){
  if(!c.principal)continue
  const a=c.s-(c.ancho||8)/2,b=c.s+(c.ancho||8)/2,u=g.at(-1)
  if(u&&a-u.hasta<2*RETIRO+4)u.hasta=max(u.hasta,b);else g.push({c,desde:a,hasta:b})
 }
 return g
}
// Donde se juntan dos ramales de ciclovía se turnan por corriente (no por carros).
// Donde se juntan dos ramales sin carros nadie hace turnos: se baja la velocidad, se busca el hueco y se sigue. A quien no puede andar en
// PACIENCIA segundos (o ESTORBO, lejos de una unión) se le ignoran los demás durante SUELTO metros: mejor un roce que una fila.
const PACIENCIA=1.8,ESTORBO=12,SUELTO=8,MEZCLA=2.7,CABEN=34

const angulo=a=>{a%=TAU;return a>PI?a-TAU:a<-PI?a+TAU:a}
const topa=(v,a,b)=>v<a?a:v>b?b:v
function azar(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

// Una línea lista para recorrer: puntos cada 2 m, esquinas redondeadas (media móvil de la posición) y tangente continua.
function preparar(l){
 const p=l.p,m=p.length/2,an=l.anchos,de=l.desnivel?.length?l.desnivel:null,ac=[0]
 for(let i=1;i<m;i++)ac.push(ac[i-1]+hypot(p[2*i]-p[2*i-2],p[2*i+1]-p[2*i-1]))
 const L=ac[m-1],n=max(3,round(L)+1),h=L/(n-1),sx=new Float64Array(n+1),sz=new Float64Array(n+1),qx=new Float64Array(n),qz=new Float64Array(n),wa=new Float32Array(n),ni=new Float32Array(n)
 for(let i=0,k=0;i<n;i++){
  const s=min(L,i*h);while(k<m-2&&ac[k+1]<s)k++
  const f=topa((s-ac[k])/(ac[k+1]-ac[k]||1),0,1);qx[i]=p[2*k]+f*(p[2*k+2]-p[2*k]);qz[i]=p[2*k+1]+f*(p[2*k+3]-p[2*k+1])
  wa[i]=an?.length?min(an[k],an[k+1]):l.ancho??3.5;ni[i]=de?de[k]+f*(de[k+1]-de[k]):0
 }
 // En una ciclorruta angosta las curvas se siguen de cerca, para no pisar el pasto; en una avenida se redondean más.
 // Los estrechamientos se anuncian: el ancho útil baja 12 cm por metro, para que la gente se acomode antes.
 for(let i=1;i<n;i++)wa[i]=min(wa[i],wa[i-1]+.12*h);for(let i=n-2;i>=0;i--)wa[i]=min(wa[i],wa[i+1]+.12*h)
 // Un pico que va y se devuelve en unos metros (ajuste del trazado) se corta derecho.
 for(let i=7;i<n-7;i++)if((qx[i+6]-qx[i-6])**2+(qz[i+6]-qz[i-6])**2<43*h*h){
  let j=i,m=1e9;for(let k=i;k<min(n-7,i+8);k++){const d=(qx[k+6]-qx[k-6])**2+(qz[k+6]-qz[k-6])**2;if(d<m){m=d;j=k}}
  const a=j-7,b=j+7;for(let k=a+1;k<b;k++){const f=(k-a)/(b-a);qx[k]=qx[a]+f*(qx[b]-qx[a]);qz[k]=qz[a]+f*(qz[b]-qz[a])}i=b}
 for(let pasada=0;pasada<2;pasada++){
  if(pasada)enderezar(qx,qz,wa,n,h)
  for(let i=0;i<n;i++){sx[i+1]=sx[i]+qx[i];sz[i+1]=sz[i]+qz[i]}
  for(let i=0;i<n;i++){const r=min(pasada?ceil((wa[i]<2.5?1:2.5)/h):ceil((wa[i]<2.5?.9*wa[i]:1.25*(wa[i]+1.6))/h),i,n-1-i),k=2*r+1;qx[i]=(sx[i+r+1]-sx[i-r])/k;qz[i]=(sz[i+r+1]-sz[i-r])/k}
 }
 const N=max(2,ceil(L/PASO)+1),H=L/(N-1),x=new Float64Array(N),z=new Float64Array(N),tx=new Float64Array(N),tz=new Float64Array(N),kap=new Float32Array(N),W=new Float32Array(N),niv=new Float32Array(N)
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9
 for(let i=0;i<N;i++){
  const u=min(n-1.0001,i*H/h),k=u|0,f=u-k;x[i]=qx[k]+f*(qx[k+1]-qx[k]);z[i]=qz[k]+f*(qz[k+1]-qz[k]);W[i]=wa[k]+f*(wa[k+1]-wa[k]);niv[i]=ni[k]+f*(ni[k+1]-ni[k])
  x0=min(x0,x[i]);x1=max(x1,x[i]);z0=min(z0,z[i]);z1=max(z1,z[i])
 }
 for(let i=0;i<N;i++){const a=max(0,i-1),b=min(N-1,i+1);tx[i]=(x[b]-x[a])/(b-a);tz[i]=(z[b]-z[a])/(b-a)}
 for(let i=1;i<N-1;i++)kap[i]=angulo(atan2(tx[i+1],-tz[i+1])-atan2(tx[i-1],-tz[i-1]))/max(.3,hypot(x[i+1]-x[i],z[i+1]-z[i])+hypot(x[i]-x[i-1],z[i]-z[i-1]))
 // Ancho de cada sentido: por dentro de una curva cerrada no se camina más allá de su centro.
 const WD=W.slice(),WI=W.slice()
 for(let i=0;i<N;i++){const k=abs(kap[i]);if(k>.05){const m=max(1,.72/k);if(kap[i]>0)WD[i]=min(WD[i],m);else WI[i]=min(WI[i],m)}}
 for(const w of [WD,WI]){for(let i=1;i<N;i++)w[i]=min(w[i],w[i-1]+.15*H);for(let i=N-2;i>=0;i--)w[i]=min(w[i],w[i+1]+.15*H)}
 return {id:l.id,src:l,L,N,H,x,z,tx,tz,kap,W,WD,WI,niv,pasa:l.pasa??[],pend:new Float32Array(N).fill(NaN),s0:l.s0??l.desde??0,zona:ZONAS[+String(l.tramo?.id??l.tramo??'').replace(/\D/g,'')]??corriente,x0,x1,z0,z1,lo:0,hi:L,lo0:0,hi0:L,ninos:[],malo:new Uint8Array(N),vuelta:{v:null,s:0,dir:1,a:0,fase:0},hitos:[]}
}
const ceil=Math.ceil
// Un quiebre más cerrado que el ancho de la calzada amontona a los de adentro en un punto: se suaviza sólo ahí hasta que quepan.
function enderezar(x,z,wa,n,h){
 for(let v=0;v<8;v++){
  let hay=false;const peso=new Float32Array(n),R=ceil(9/h)
  for(let i=2;i<n-2;i++){const a=x[i+2]-x[i],b=z[i+2]-z[i],c=x[i]-x[i-2],d=z[i]-z[i-2],q=a*d-b*c;if(abs(q)*(wa[i]<2.5?wa[i]*.8:wa[i]+.5)>2*h*sqrt((a*a+b*b)*(c*c+d*d))||a*c+b*d<0){hay=true;for(let j=max(0,i-R);j<=min(n-1,i+R);j++)peso[j]=max(peso[j],1-abs(j-i)/(R+1))}}
  if(!hay)return
  const X=x.slice(),Z=z.slice()
  for(let i=1;i<n-1;i++)if(peso[i]>0){const r=min(ceil(4/h),i,n-1-i);let a=0,b=0;for(let j=i-r;j<=i+r;j++){a+=X[j];b+=Z[j]}const c=2*r+1,f=min(1,peso[i]*1.5);x[i]+=(a/c-X[i])*f;z[i]+=(b/c-Z[i])*f}
 }
}
const anchoEn=(v,s)=>{const u=topa(s/v.H,0,v.N-1.000001),i=u|0;return v.W[i]+(u-i)*(v.W[i+1]-v.W[i])}
const anchoDe=(v,s,e)=>{const w=e>0?v.WD:v.WI,u=topa(s/v.H,0,v.N-1.000001),i=u|0;return w[i]+(u-i)*(w[i+1]-w[i])}
const nivelEn=(v,s)=>{const u=topa(s/v.H,0,v.N-1.000001),i=u|0;return v.niv[i]+(u-i)*(v.niv[i+1]-v.niv[i])}
// Dos vías se unen sólo si quedan a la misma altura (MISMO_PISO, en metros); si no, una pasa por encima: ni se empalman, ni se turnan, ni
// la gente de una ve a la de la otra (OTRO_PISO).
const MISMO_PISO=.5,OTRO_PISO=1.2
const aOtroNivel=(v,s)=>{for(let k=0;k<v.pasa.length;k+=2)if(s>v.pasa[k]&&s<v.pasa[k+1])return true;return false}
const O=new Float64Array(8) // salidas de lugar() y proyectar(): x,z,tx,tz | s,d,dist
function lugar(l,s,d){
 const u=topa(s/l.H,0,l.N-1.000001),i=u|0,f=u-i,g=1-f,a=l.x[i],b=l.x[i+1],c=l.z[i],e=l.z[i+1],m=l.tx[i],n=l.tx[i+1],o=l.tz[i],q=l.tz[i+1],
  h0=(1+2*f)*g*g,h1=f*g*g,h2=f*f*(3-2*f),h3=-f*f*g
 let tx=m*g+n*f,tz=o*g+q*f;const k=1/(hypot(tx,tz)||1);tx*=k;tz*=k
 // d positivo: a la derecha de la tangente. Más allá de la punta sigue derecho.
 const fuera=s<0?s:s>l.L?s-l.L:0
 O[0]=a*h0+m*h1+b*h2+n*h3-tz*d+tx*fuera;O[1]=c*h0+o*h1+e*h2+q*h3+tx*d+tz*fuera;O[2]=tx;O[3]=tz
}
function proyectar(l,x,z,s0=-1){
 // A saltos: si aquí está a d metros y el mejor a m, nada mejora antes de d−m metros de vía.
 let m=1e9,k=0
 if(s0>=0)k=round(s0/l.H);else for(let i=0;i<l.N;){const d=hypot(l.x[i]-x,l.z[i]-z);if(d<m){m=d;k=i}i+=max(1,(d-m)/(l.H*1.01)|0)}
 let s=k*l.H
 for(let j=0;j<3;j++){lugar(l,s,0);s=topa(s+(x-O[0])*O[2]+(z-O[1])*O[3],0,l.L)}
 lugar(l,s,0);O[4]=s;O[5]=-(x-O[0])*O[3]+(z-O[1])*O[2];O[6]=hypot(x-O[0],z-O[1])
}
// Dónde se juntan las líneas: puntas, empalmes, tes y cruces. Cada nudo guarda sus brazos (por dónde se puede salir).
function nudos(vias){
 for(const v of vias){v.lo0=0;v.hi0=v.L}
 const J=[],ajusta=(v,s)=>s<9?0:s>v.L-9?v.L:s,junto2=(n,y)=>n.brazos.every(b=>abs(nivelEn(b.v,b.s)-y)<=MISMO_PISO)
 const cerca=(x,z,v,w,y,y2=y)=>{for(const n of J)if(hypot(n.x-x,n.z-z)<26&&n.brazos.some(b=>b.v===v||b.v===w)&&junto2(n,y)&&junto2(n,y2))return n;const n={x,z,brazos:[],fases:1,c:null};J.push(n);return n}
 const pone=(n,v,s)=>{
  for(const b of n.brazos)if(b.v===v&&abs(b.s-s)<30)return
  s=ajusta(v,s);const ini=s===0,fin=s===v.L;lugar(v,s,0)
  const a=atan2(O[2],-O[3])
  if(!fin)n.brazos.push({v,s,dir:1,a,fase:0});if(!ini)n.brazos.push({v,s,dir:-1,a:angulo(a+PI),fase:0})
 }
 for(let i=0;i<vias.length;i++)for(let e=0;e<2;e++){
  const v=vias[i],s=e?v.L:0,k=e?v.N-1:0,x=v.x[k],z=v.z[k];const y=nivelEn(v,s),aPiso=(w,t)=>abs(nivelEn(w,ajusta(w,t))-y)<=MISMO_PISO;let mejor=null,ms=0,md=24 // sólo se empalman calzadas que casi se tocan: nadie cruza por el andén de una a otra
  for(const w of vias)if(w!==v&&x>w.x0-24&&x<w.x1+24&&z>w.z0-24&&z<w.z1+24){const junto=anchoEn(v,s)+3;proyectar(w,x,z);if(O[6]<min(md,junto+anchoEn(w,O[4]))&&aPiso(w,O[4])){md=O[6];mejor=w;ms=O[4]}
   for(const t of [0,w.N-1])if(hypot(w.x[t]-x,w.z[t]-z)<min(14,junto+w.W[t])&&md>1&&aPiso(w,t*w.H)){md=min(md,1);mejor=w;ms=t*w.H}}
  const n=cerca(x,z,v,mejor,y,mejor?nivelEn(mejor,ajusta(mejor,ms)):y);pone(n,v,s);if(mejor)pone(n,mejor,ms)
 }
 for(let i=0;i<vias.length;i++)for(let j=i+1;j<vias.length;j++){
  const v=vias[i],w=vias[j];if(v.x0>w.x1||v.x1<w.x0||v.z0>w.z1||v.z1<w.z0)continue
  for(let a=0;a<v.N-1;){const a2=min(v.N-1,a+4),ax=v.x[a],az=v.z[a],bx=v.x[a2]-ax,bz=v.z[a2]-az
   const lejos=max(w.x0-ax,ax-w.x1,w.z0-az,az-w.z1);if(lejos>10){a+=max(1,(lejos-9)/v.H|0);continue}
   for(let b=0;b<w.N-1;){const b2=min(w.N-1,b+4),cx=w.x[b],cz=w.z[b],di=hypot(cx-ax,cz-az);if(di>20){b+=max(1,(di-18)/w.H|0);continue}
    const dx=w.x[b2]-cx,dz=w.z[b2]-cz,q=bx*dz-bz*dx,b0=b;b+=4
    if(abs(q)<1e-9)continue
    const t=((cx-ax)*dz-(cz-az)*dx)/q,r=((cx-ax)*bz-(cz-az)*bx)/q
    if(t>=0&&t<1&&r>=0&&r<1&&abs(q)/(hypot(bx,bz)*hypot(dx,dz))>.3){const sv=(a+t*(a2-a))*v.H,sw=(b0+r*(b2-b0))*w.H;if(aOtroNivel(v,sv)||aOtroNivel(w,sw)||abs(nivelEn(v,ajusta(v,sv))-nivelEn(w,ajusta(w,sw)))>MISMO_PISO)continue
     const n=cerca(ax+t*bx,az+t*bz,v,w,nivelEn(v,ajusta(v,sv)),nivelEn(w,ajusta(w,sw)));pone(n,v,sv);pone(n,w,sw)}
   }
   a+=4
  }
 }
 // Una punta que sobresale menos de 30 m de una unión no es un ramal: la gente no se mete ahí a dar la vuelta.
 for(let i=J.length-1;i>=0;i--){const n=J[i],b=n.brazos[0];if(n.brazos.length!==1)continue
  const m=J.find(k=>k!==n&&k.brazos.some(c=>c.v===b.v&&abs(c.s-b.s)<30));if(!m)continue
  const k=m.brazos.findIndex(c=>c.v===b.v&&c.dir===-b.dir);if(k<0||m.brazos.length<3)continue
  const s=m.brazos[k].s;m.brazos.splice(k,1);if(b.dir>0)b.v.lo0=s;else b.v.hi0=s;J.splice(i,1)
 }
 for(const n of J){
  // Corrientes: dos brazos enfrentados comparten turno. Con dos brazos no hay nada que turnar.
  const B=n.brazos
  if(B.length>2){let f=0;const ya=new Set();for(const b of B){if(ya.has(b))continue;ya.add(b);b.fase=f;let o=null,m=.7;for(const c of B)if(!ya.has(c)){const e=abs(angulo(c.a-b.a-PI));if(e<m){m=e;o=c}}if(o){ya.add(o);o.fase=f}f++}n.fases=f}

 }
 return J
}

export function flujo({lineas=[],semilla=1,cupo=140,altura=null,hora=10.5,radio=0}){
 const rnd=azar(semilla),R=radio||(cupo>=100?192:cupo>=60?170:122),entre=(a,b)=>a+(b-a)*rnd()
 const nuevo=i=>({vivo:false,clase:'bici',variante:0,x:.1,z:.1,a:.1,v:.1,fase:.1,giro:.1,gesto:'',grupo:0,s:.1,linea:null,d:.1,
  // Aparte del contrato: `incl` inclinación en radianes (+ a la derecha), `rodado` metros de rueda, `bici` 0 urbana 1 monte 2 ruta,
  // `pedalea` si da biela, `quieto` segundos detenido, `pend` pendiente (+ sube), `lider` índice de quien guía el grupo,
  // `desnivel` metros sobre altura(x,z) (puentes y deprimidos).
  incl:.1,rodado:.1,bici:0,pedalea:true,quieto:.1,pend:.1,desnivel:.1,lider:i,
  // Interno: vía, sentido, lateral propio (0 centro, + derecha), velocidades y metas.
  _i:i,_v:null,_e:1,_u:.1,_w:.1,_m:.1,_c:.1,_p:.1,_f:0,_hl:.1,_r:.1,_am:.1,_b:.1,_wl:.1,_al:.1,_s0:.1,_t:.1,_gs:.1,_gu:.1,_n:1,_pl:0,
  _h:0,_sal:-1,_nudo:null,_g:0,_q:.1,_gl:.1,_ge:null,_go:null,_gd:1,_gS:.1,_gU:.1,_gv:.1,x0:.1,z0:.1,x1:.1,z1:.1,x2:.1,z2:.1,x3:.1,z3:.1,
  _de:.1,_re:0,_rt:.1,_gt:.1,_pb:.1,_ac:.1,_ze:.1,_bl:.1,_pa:.1,_as:.1,_yo:.1,_can:.1,_u0:.1,_sP:.1,_br:null,_v0:.1,_lw:.1,_wd:.1,_dp:.1,_nj:0,_j:new Int16Array(16),_vu:null,_pn:null,_ld:.1,_ry:.1,_cr:0,_na:.1,_nb:.1,_ga:false,_fa:.1,_pz:.1,_md:.1,_ce:false})
 const A=Array.from({length:cupo},(_,i)=>nuevo(i)),C=PLANTILLAS.map(()=>0)
 // La gente se reparte donde se ve: hasta R por delante de la cámara y hasta 0,58 R por detrás.
 const alcance=(dx,dz,d)=>dx*jug.fx+dz*jug.fz<-.34*d?R*.58:R
 let vias=[],J=[],t=0,grupos=0,yaVentana=0,llegada=0,L=0,meta=0,nr=0
 const guardadas=new Map(),RV=[],RS=new Float32Array(600),RQ=new Float32Array(600),RG=new Int16Array(600)
 // Vecinos del que se está moviendo: adelante, a la derecha, velocidad en mi rumbo y lateral, tamaño e índice (−1 jugador, −2 objeto).
 const M=cupo+24,ND=new Float64Array(M),NL=new Float64Array(M),NV=new Float64Array(M),NW=new Float64Array(M),NM=new Float64Array(M),NH=new Float64Array(M),NR=new Float64Array(M),NI=new Int16Array(M)
 const PX=new Float64Array(cupo),PZ=new Float64Array(cupo)
 const jug={hay:false,x:.1,z:.1,vx:.1,vz:.1,r:.4,hl:.4,a:.1,fx:.1,fz:.1,peligro:0,nv:0,v:[null,null,null],s:new Float64Array(3),d:new Float64Array(3)}
 const cuenta={toques:0,frenazos:0,atascos:0,nacen:0}
 let solidos=null
 const F={actores:A,n:0,avanzar,cambiar,hora,reloj:0,cuenta,paso:c=>paso(c,t),poner(s){solidos=s},get meta(){return meta},get metros(){return L},get vias(){terminar();return vias},get nudos(){terminar();return J}}

 let quiere=lineas
 function montar(ls){
  const V=[]
  for(const l of ls){let v=guardadas.get(l.id??l);if(!v||v.src!==l){v=preparar(l);guardadas.set(l.id??l,v)}V.push(v)}
  if(guardadas.size>40)for(const [k,v] of guardadas)if(!V.includes(v)){guardadas.delete(k);if(guardadas.size<=40)break}
  for(const v of vias)for(const h of v.hitos)for(const c of h.cs)UNION.delete(c)
  vias=V;J=nudos(V)
  for(const v of V){
   v.hitos.length=0;v.lo=v.lo0;v.hi=v.hi0
   // Un hito va de la raya `a` a la raya `b`; `s` es su centro (o el de la unión, si la calle cruza justo ahí).
   for(const g of regulados(v.src)){const d=g.desde-v.s0,h=g.hasta-v.s0;if(h>v.lo&&d<v.hi)v.hitos.push({tipo:0,s:(d+h)/2,a:d-RETIRO,b:h+RETIRO,d,h,cs:[g.c],bd:[{c:g.c,d,h}],n:null,fa:0,fb:0})}
  }
  for(const n of J){n.c=null
   for(const b of n.brazos){const v=b.v;if(v.hitos.some(h=>h.n===n))continue
    const na=b.s-1,nb=b.s+1,u={tipo:1,s:b.s,a:na,b:nb,na,nb,d:na,h:nb,cs:[],bd:[],n,fa:0,fb:0}
    for(let k=v.hitos.length-1;k>=0;k--){const h=v.hitos[k];if(h.tipo===0&&h.a<u.b+14&&h.b>u.a-14){u.a=min(u.a,h.a);u.b=max(u.b,h.b);u.d=min(u.d,h.d);u.h=max(u.h,h.h);u.cs.push(...h.cs);u.bd.push(...h.bd);v.hitos.splice(k,1)}}
    // Un ramal que muere justo en una calle con carros da la vuelta antes de cruzarla.
    if(n.brazos.length===1&&u.cs.length){u.s=b.s=b.dir<0?u.a:u.b;u.a=u.b=u.d=u.h=u.s;u.cs=[];u.bd=[];if(b.dir<0)v.hi=u.s;else v.lo=u.s}
    v.hitos.push(u)}
   // Si por la unión pasan carros, todos los ramales esperan antes de entrar a ella, también los que no tienen cinta propia.
   n.carros=n.brazos.length>1&&n.brazos.some(b=>b.v.hitos.some(h=>h.n===n&&h.bd.length))
   if(n.carros)for(const b of n.brazos){let w=6.5;for(const k of n.brazos)if(k.v!==b.v)w=max(w,anchoEn(k.v,k.s)+2)
    for(const h of b.v.hitos)if(h.n===n){h.a=min(h.a,b.s-w);h.b=max(h.b,b.s+w)}}
   if(n.fases>1)for(const b of n.brazos)for(const h of b.v.hitos)if(h.n===n)for(const c of h.cs){n.c??=c;UNION.set(c,n.c)}
  }
  for(const v of V)v.hitos.sort((a,b)=>a.s-b.s)
  pedazos(V)
 }
 // Pedazos de cada vía donde puede haber niños: lejos de todo cruce con carros (el propio o el de otra línea), de las uniones y las puntas.
 function pedazos(V){
  for(const v of V)v.malo.fill(0)
  for(const o of V)for(const g of regulados(o.src))for(let s=g.desde;s<g.hasta+3.9;s+=4){
   const u=min(s,g.hasta)-o.s0;lugar(o,u,0);const x=O[0],z=O[1],R=anchoEn(o,u)+19
   for(const v of V){if(x<v.x0-32||x>v.x1+32||z<v.z0-32||z>v.z1+32)continue
    for(let i=0;i<v.N;){const d=hypot(v.x[i]-x,v.z[i]-z)-R-v.W[i];if(d<0)v.malo[i]=1;i+=max(1,(d-6)/(v.H*1.02)|0)}}
  }
  for(const v of V){
   v.ninos.length=0;let a=-1
   for(let i=0;i<=v.N;i++){
    const s=i*v.H;let libre=i<v.N&&s>v.lo+16&&s<v.hi-16
    if(libre)for(const h of v.hitos){const m=h.n!==null&&h.n.fases>1?60:h.cs.length?VUELTA:16;if(s>h.a-m&&s<h.b+m){libre=false;break}}
    if(libre&&(v.malo[i]||v.W[i]<2.3))libre=false // ni en lo angosto, donde la vuelta tranca a todos
    if(libre){if(a<0)a=s}else if(a>=0){const b=s-v.H;if(b-a>=PEDAZO)v.ninos.push(a,b);a=-1}
   }
  }
 }
 const pedazoDe=(v,s)=>{for(let k=0;k<v.ninos.length;k+=2)if(s>=v.ninos[k]&&s<=v.ninos[k+1])return k;return -1}
 const siguiente=q=>{const H=q._v.hitos;if(q._e>0){q._h=0;while(q._h<H.length&&H[q._h].s<=q._s+.01)q._h++}else{q._h=H.length-1;while(q._h>=0&&H[q._h].s>=q._s-.01)q._h--}q._sal=-1;q._nudo=null}
 // Preparar una línea larga toma un par de milisegundos: se hace de a una por cuadro y, mientras tanto, todo sigue con las de antes.
 const terminar=()=>{if(quiere){const l=quiere;quiere=null;aplicar(l)}}
 function preparando(){
  if(!quiere)return
  for(const l of quiere){const v=guardadas.get(l.id??l);if(!v||v.src!==l){guardadas.set(l.id??l,preparar(l));return}}
  terminar()
 }
 function cambiar(ls){quiere=ls}
 function aplicar(ls){
  montar(ls)
  for(const q of A)if(q.vivo){if(!vias.includes(q._v)||(q._g===2&&!vias.includes(q._ge)))q.vivo=false;else if(q._g!==2){if(q._g===1)q._u0=0;q._g=0;siguiente(q)}}
  for(const q of A)if(q.vivo&&q._cr){const k=pedazoDe(q._v,topa(q._s,q._na,q._nb));if(k<0)retirar(q.lider);else{q._na=q._v.ninos[k];q._nb=q._v.ninos[k+1]}}
  for(const q of A)if(q.vivo&&!A[q.lider].vivo)suelto(q)
  yaVentana=0
 }
 const retirar=g=>{for(let k=0;k<cupo;k++)if(A[k].lider===g)A[k].vivo=false}
 // Quien se queda sin guía sigue por su cuenta; un perro nunca se queda solo.
 function suelto(q){if(q.clase==='perro'||q._cr){q.vivo=false;return}q.lider=q._i;q._n=1;q._gs=q._gu=0}
 function pendiente(l,s){
  if(!altura)return 0
  const i=min(l.N-1,(s/l.H/6|0)*6);let p=l.pend[i]
  if(p!==p){const a=max(0,i-4),b=min(l.N-1,i+4);p=(altura(l.x[b],l.z[b])+l.niv[b]-altura(l.x[a],l.z[a])-l.niv[a])/max(2,(b-a)*l.H);l.pend[i]=p=topa(p,-.2,.2)}
  return p
 }
 function ventana(x,z){
  nr=0;L=0;let g=0
  for(const v of vias){
   if(x<v.x0-R||x>v.x1+R||z<v.z0-R||z>v.z1+R)continue
   for(let i=2;i<v.N-2;i+=4){const a=v.x[i]-x,b=v.z[i]-z,q=a*a+b*b;if(q<R*R&&q<alcance(a,b,sqrt(q))**2){L+=4*v.H;g+=4*v.H*v.zona.at(-1)*min(1.1,v.W[i]/3.2);if(nr<600){RV[nr]=v;RS[nr]=i*v.H;RQ[nr]=sqrt(q);RG[nr++]=0}}}
  }
  meta=min(cupo,round(g*LLENO/1000*afluencia(F.hora)))
  for(const v of vias)for(const h of v.hitos)h.fa=h.fb=0
  for(let i=0;i<F.n;i++){const q=A[i];if(!q.vivo||q.v>.4||q._g!==0)continue;const h=q._v.hitos[q._h];if(h&&abs(h.s-q._s)<70){if(q._e>0)h.fa++;else h.fb++}}
 }
 // ---- peligros: carros con motor, armas y tiros que avisa quien llama; y el carro que quedó adentro
 let peligros=null
 function cercaDePeligro(x,z,r){
  if(peligros)for(let k=0;k<peligros.length;k++){const p=peligros[k],a=p.x-x,b=p.z-z;if(a*a+b*b<r*r)return true}
  return jug.peligro>0&&(jug.x-x)**2+(jug.z-z)**2<r*r
 }
 function guardarNinos(){
  if(jug.peligro<=0&&!(peligros&&peligros.length))return
  for(let i=0;i<F.n;i++){const q=A[i];if(q.vivo&&q._cr&&(cercaDePeligro(q.x,q.z,SIN_NINOS)||cercaDePeligro(q.x+sin(q.a)*9,q.z-cos(q.a)*9,SIN_NINOS+9)))retirar(q.lider)}
 }
 // ---- aparecer: sólo lejos o a espaldas; al llegar de golpe (o al abrir), toda la calle de una vez salvo alrededor del jugador
 function nacer(golpe){
  let vivos=0;C.fill(0);for(const q of A)if(q.vivo){vivos++;C[q._pl]++}
  let intentos=golpe?48:5
  while(vivos<meta&&intentos-->0&&nr){
   let k=rnd()*nr|0,ok=false
   for(let j=0;j<6&&!ok;j++){k=rnd()*nr|0;const d=RQ[k];if(golpe)ok=d>10;else{const v=RV[k],i=round(RS[k]/v.H),m=alcance(v.x[i]-jug.x,v.z[i]-jug.z,d);ok=d>m*(m<R?.74:.87)}}
   if(!ok)continue
   const v=RV[k],s=RS[k]+entre(0,6),zona=v.zona
   // Cerca de una unión no nacen más de los que caben andando.
   let lleno=false;for(let i=0;i<J.length&&!lleno;i++)if(J[i].fases>1){const jx=J[i].x,jz=J[i].z,xs=v.x[round(s/v.H)]-jx,zs=v.z[round(s/v.H)]-jz;if(xs*xs+zs*zs<2500){let n=0;for(const q of A)if(q.vivo&&(q.x-jx)**2+(q.z-jz)**2<2500)n++;lleno=n>=CABEN}}
   if(lleno)continue
   // La clase que más falta en esta zona.
   const conNinos=pedazoDe(v,s)>=0
   let suma=0,personas=0;for(let i=0;i<PLANTILLAS.length;i++){const p=PLANTILLAS[i];personas+=p.peso*zona[i]*p.m.length}
   const lib=cupo-vivos;let e=-1
   for(let i=0;i<PLANTILLAS.length;i++){const p=PLANTILLAS[i],w=max(0,meta*p.peso*zona[i]*p.m.length/personas-C[i])/p.m.length*(p.m.length<=lib&&(conNinos||!CRIOS[i])?1:0);suma+=w}
   let r=rnd()*suma;for(let i=0;i<PLANTILLAS.length;i++){const p=PLANTILLAS[i],w=max(0,meta*p.peso*zona[i]*p.m.length/personas-C[i])/p.m.length*(p.m.length<=lib&&(conNinos||!CRIOS[i])?1:0);if(w>0&&(r-=w)<=0){e=i;break}}
   if(e<0)continue
   lugar(v,s,0);const hacia=(jug.x-O[0])*O[2]+(jug.z-O[1])*O[3]>0?1:-1
   const sen=golpe?(rnd()<.5?1:-1):rnd()<.86?hacia:-hacia
   const c=poblar(e,v,s,sen,golpe);if(c){vivos+=c;C[e]+=c}
  }
 }
 function poblar(e,v,s,sen,golpe){
  const p=PLANTILLAS[e],m=p.m,cr=entre(p.v0,p.v1),W=anchoDe(v,s,sen)
  let v1=cr,anchoG=0;lugar(v,s,0);for(const x of m)anchoG=max(anchoG,x[3])
  const u=topa((p.u0+(p.u1-p.u0)*rnd())*W,.4,max(.4,W-.32-anchoG))
  let na=0,nb=0
  if(CRIOS[e]){const k=pedazoDe(v,s);if(k<0)return 0;na=v.ninos[k];nb=v.ninos[k+1];if(s<na+7||s>nb-7||cercaDePeligro(O[0],O[1],SIN_NACER))return 0;v1=min(v1,2)}
  // Todos caben y nadie queda sobre un cruce, un nudo ni encima de otro.
  for(const x of m){const sx=s-sen*x[2];if(sx<v.lo+4||sx>v.hi-4)return 0
   const ux=min(anchoDe(v,sx,sen)-.25,u+x[3])
   for(const h of v.hitos){
    const margen=golpe?0:cr*cr*.36;if(sx>h.a-3-(sen>0?margen:0)&&sx<h.b+3+(sen<0?margen:0))return 0
    // Al llegar de golpe se puede quedar cerca de una raya, ya frenando.
    const falta=sen>0?h.a-sx:sx-h.b;if(golpe&&falta>0)v1=min(v1,sqrt(1.6*max(0,falta-1.5)))
   }
   lugar(v,sx,sen*ux);const f=FORMA[x[0]]
   const piso=nivelEn(v,sx);for(const q of A)if(q.vivo&&(q._v===v||abs(q.desnivel-piso)<OTRO_PISO)){const a=q.x-O[0],b=q.z-O[1],rq=a*a+b*b;if(rq<900){const ad=(a*O[2]+b*O[3])*sen,la=(-a*O[3]+b*O[2])*sen,j=q._e*(q._v===v?1:0)
     if(rq<6||abs(la)<f[1]+q._r+.25&&(ad>0?ad<f[0]+q._hl+1+max(0,(golpe?min(cr,v1):cr)-q.v*(q._v===v&&q._e===sen?1:0))*(golpe?1.3:2.2)+cr*(golpe?.25:.4):-ad<f[0]+q._hl+1+max(0,q.v-cr)*2.2+q.v*.4))return 0}}
   if(jug.hay&&hypot(O[0]-jug.x,O[1]-jug.z)<(jug.peligro>0?62:10))return 0
   if(solidos)for(const o of solidos)if(hypot((o.X===undefined?o.x:(o.x+o.X)/2)-O[0],(o.X===undefined?o.z:(o.z+o.Z)/2)-O[1])<(o.r??.4)+1.6+(o.X===undefined?0:hypot(o.X-o.x,o.Z-o.z)/2))return 0
  }
  let guia=-1,hechos=0;grupos=grupos%30000+1
  for(let i=0;i<cupo&&hechos<m.length;i++){
   const q=A[i];if(q.vivo)continue
   const x=m[hechos],f=FORMA[x[0]];if(guia<0)guia=i
   q._cr=CRIOS[e];q._md=0;q._ce=false;q._na=na;q._nb=nb
   q.vivo=true;q.clase=x[0];q.bici=x[1];q.variante=rnd()*65536|0;q.grupo=m.length>1?grupos:0;q.lider=guia;q._pl=e;q._n=m.length;q._gs=-x[2];q._gu=x[3]
   q._f=CLASES.indexOf(x[0]);q._hl=f[0];q._r=f[1];q._am=f[2]*entre(.85,1.15);q._b=f[3];q._wl=f[4];q._al=f[5];q._s0=f[6]*entre(.85,1.2);q._t=f[7]*entre(.85,1.25)
   q._c=cr;q._v=v;q._e=sen;q._s=s+sen*q._gs;q._u=q._m=q._p=min(anchoDe(v,s-sen*x[2],sen)-.25,u+x[3]);q._w=0;q._pb=q._u/W;q._ac=0
   q._pa=0;q._bl=0;q._gt=entre(4,30);q._de=rnd()*.3;q._re=0;q._rt=0;q._ze=rnd()*TAU;q._as=entre(20,900);q._yo=0;q._can=0;q._fa=0;q._pz=0;q._g=0
   q.v=v1*pesoPend(q,pendiente(v,q._s)*sen);q.fase=rnd();q.rodado=rnd()*50;q.gesto='';q.giro=0;q.incl=0;q.quieto=0;q.pend=0;q.pedalea=true
   lugar(v,q._s,sen*q._u);q._dp=rnd()*.06;q._nj=0;q._v0=q.v;q._wd=0;q._lw=0;q.x=PX[i]=O[0];q.z=PZ[i]=O[1];q.a=atan2(O[2]*sen,-O[3]*sen);siguiente(q);publicar(q);hechos++;cuenta.nacen++
  }
  return hechos
 }
 const publicar=q=>{if(q._g===2){const f=q._q/q._gl,y=nivelEn(q._v,q._s);q.desnivel=y+(nivelEn(q._ge,q._gS)-y)*f}else q.desnivel=nivelEn(q._v,q._s);q.linea=q._v.id;q.s=q._v.s0+q._s;q.d=q._e*q._u}
 // La subida al Parque Nacional se sube a paso de hombre y se baja suelto; a pie, la regla de Tobler.
 function pesoPend(q,g){
  if(abs(g)<.006)return 1
  if(q._f<3||q._f===6||q._f===7)return g>0?1/(1+(q.bici===2?9:13)*g):min(q._f===1||q._f===2?1.05:1.32,1-4.5*g)
  return exp(-3.5*abs(g+.05))/.8395
 }
 // En una punta todos dan la vuelta sobre el mismo centro y cada uno conserva su puesto: es la misma calzada doblada. `centro` es
 // dónde empieza el medio círculo; `doblez`, metros recorridos a lo largo de ella para alguien que va a R metros del centro.
 const centro=n=>{const b=n.brazos[0];return b.s+b.dir*(anchoEn(b.v,b.s)+.05)}
 function doblez(o,n,R){
  const b=n.brazos[0];if(o._g===2)return o._vu===n?PI*R*o._q/o._gl:NaN
  if(o._v!==b.v)return NaN
  const d=(o._s-centro(n))*b.dir;if(d>16)return NaN
  return o._e===-b.dir?-d:PI*R+d
 }
 // Desde adentro de una curva, lo que hay adelante se mide a lo largo de ella: O[4] metros por recorrer, O[5] a la derecha.
 function enCurva(q,x,z){
  let m=1e9,ad=0,la=0,ax=q.x,az=q.z,l=0
  for(let k=0;k<=5;k++){
   const f=q._q/q._gl;bez(q,f+(1-f)*k/5);l+=hypot(O[0]-ax,O[1]-az);ax=O[0];az=O[1]
   const c=1/(hypot(O[2],O[3])||1),tx=O[2]*c,tz=O[3]*c,dx=x-ax,dz=z-az,e=dx*tx+dz*tz,d=dx*dx+dz*dz
   if(d<m||k===5&&e>0){m=d;ad=(k?l:0)+e;la=-dx*tz+dz*tx}
  }
  O[4]=ad;O[5]=la
 }
 // ---- quién está cerca, visto desde q: a lo largo de la línea si van por la misma, en línea recta si no
 function vecinos(q,tx,tz){
  let n=0,nj=0;const J=q._j,va=q._v,recta=q._g===2,pn=q._pn,px=pn?doblez(q,pn,max(.6,q._u)):NaN,x=q.x,z=q.z,e=q._e,s=q._s,u=q._u,lej=6+q.v*3.6,caja=max(13,lej)+1
  for(let j=0;j<F.n;j++){
   const dx=PX[j]-x,dz=PZ[j]-z;if(dx>caja||dx<-caja||dz>caja||dz<-caja)continue
   const o=A[j];if(!o.vivo||o===q||o._v!==va&&abs(o.desnivel-q.desnivel)>OTRO_PISO)continue
   if(dx<4&&dx>-4&&dz<4&&dz>-4){if(nj<16)J[nj++]=j}
   let ad,la,ve,vl,me;const po=px===px?doblez(o,pn,max(.6,q._u)):NaN
   if(po===po){ad=po-px;const c=o._g===2||recta?.24:0;la=o._u-q._u;if(c>0&&(o._f<3||q._f<3))la-=sign(la)*min(abs(la),c);ve=o.v;vl=0;me=la}
   // Por la misma curva, o recién salido de ella: se mide a lo largo de la curva.
   else if(recta&&o._g===2&&o._go===q._go&&o._ge===q._ge&&o._gd===q._gd){ad=(o._q/o._gl-q._q/q._gl)*q._gl;la=o._u0-q._u0;if(o._f<3||q._f<3)la-=sign(la)*min(abs(la),.2);ve=o.v;vl=0;me=la}
   else if(recta&&o._g!==2&&o._v===q._ge&&o._e===q._gd&&(o._s-q._gS)*q._gd>-1){ad=q._gl-q._q+(o._s-q._gS)*q._gd;la=o._u-q._gU;ve=o.v;vl=o._w;me=o._m-q._gU}
   else if(!recta&&o._g!==2&&o._v===va){
    ad=(o._s-s)*e;if(o._e===e){la=o._u-u;ve=o.v;vl=o._w;me=o._m-u}else{la=-o._u-u;ve=-o.v;vl=-o._w;me=-o._m-u}
   }else{
    const sa=sin(o.a),ca=-cos(o.a);if(recta&&dx*dx+dz*dz<200){enCurva(q,o.x,o.z);ad=O[4];la=O[5]-q._ld}else{ad=dx*tx+dz*tz;la=-dx*tz+dz*tx}
    ve=o.v*(sa*tx+ca*tz);vl=o.v*(-sa*tz+ca*tx);me=la+vl*1.2
   }
   if(ad>lej||ad<-14)continue
   ND[n]=ad;NL[n]=la;NV[n]=ve;NW[n]=vl;NM[n]=me;NH[n]=o._hl;NR[n]=o._r;NI[n++]=j
  }
  q._nj=nj
  if(jug.hay){const dx=jug.x-x,dz=jug.z-z;if(dx*dx+dz*dz<900){
   let ad=dx*tx+dz*tz,la=-dx*tz+dz*tx;if(recta){enCurva(q,jug.x,jug.z);ad=O[4];la=O[5]-q._ld}
   if(!recta)for(let k=0;k<jug.nv;k++)if(jug.v[k]===va){ad=(jug.s[k]-s)*e;la=jug.d[k]*e-u}
   const ve=jug.vx*tx+jug.vz*tz,vl=-jug.vx*tz+jug.vz*tx
   if(ad<lej+4&&ad>-12&&n<M){ND[n]=ad;NL[n]=la;NV[n]=ve;NW[n]=vl;NM[n]=la+vl*.9;NH[n]=jug.hl;NR[n]=jug.r+.12;NI[n++]=-1}}}
  if(solidos)for(const o of solidos){
   if(n>=M)break
   const caja=o.X!==undefined,ox=caja?(o.x+o.X)/2:o.x,oz=caja?(o.z+o.Z)/2:o.z,dx=ox-x,dz=oz-z;if(dx>30||dx<-30||dz>30||dz<-30)continue
   let hl=o.r??.3,r=o.r??.3;if(caja){const bx=(o.X-o.x)/2,bz=(o.Z-o.z)/2;hl+=abs(bx*tx+bz*tz);r+=abs(-bx*tz+bz*tx)}
   const ad=dx*tx+dz*tz,la=-dx*tz+dz*tx;if(ad>lej||ad<-6)continue
   ND[n]=ad;NL[n]=la;NV[n]=0;NW[n]=0;NM[n]=la;NH[n]=hl;NR[n]=r;NI[n++]=-2}
  return n
 }
 // Por dónde seguir: puestos posibles en el carril, cada uno con lo que frena y lo que incomoda. Antes de abrirse mira atrás.
 function carril(q,n,v0,W,eje){
  const pref=q._p,r=q._r,u=q._u,izq=eje||W>2.3?.07:topa(-(W-.9),-1.5,0),harto=q._bl>4||q.quieto>6&&q._ry>4,dentro=min(W-r,max(.35,W-r-.04)),lento=q._f===5||q._f===4 // sólo en lo angosto se pasa el eje; harto: lleva rato trancado y se mete con menos campo
  let mejor=u,cm=1e9
  for(let k=-1;k<14;k++){
   const c=k<0?topa(u,min(u,izq+r),dentro):k===0?topa(pref,izq+r,dentro):izq+r+(k-1)*(dentro-izq-r)/12
   let costo=abs(c-pref)*.1+abs(c-u)*(lento?.16:.12)+(c<r+.05?.5+(r+.05-c)*.7:0)
   if(k<0)costo+=eje&&u<r?3:-.05
   const lo=min(u,c)-r,hi=max(u,c)+r
   for(let i=0;i<n;i++){
    const j=NI[i],mio=j>=0&&A[j].lider===q.lider,la=NL[i]+u,ad=ND[i],ancho=r+NR[i]+(j===-1?(harto?.18:.42):j===-2?.25:.16),lm=topa(NM[i]+u,la-.9,la+.9),junta=q._hl+NH[i]
    if(j>=0&&(mio||q._fa>0))continue
    const en=abs(la-c)<ancho||abs(lm-c)<ancho
    // Al lado o llegando por detrás en el hueco que quiero: no se puede.
    if(abs(c-u)>.12&&la>lo-NR[i]-.1&&la<hi+NR[i]+.1&&abs(la-u)>=ancho*.8&&(c-u)*(la-u)>0||en&&abs(c-u)>.12){
     const atras=-ad-junta;if(abs(ad)<junta+.35)costo+=30
     else if(ad<0&&NV[i]>q.v&&atras<(NV[i]-q.v)*(harto?.9:2.4)+(harto?.3:.7))costo+=harto?5:22
    }
    if(en&&ad>0){
     const vj=NV[i],hueco=ad-junta,cierra=v0-vj
     if(cierra>.05){const tt=hueco/max(.3,cierra);costo+=(vj<-.2?2.2:1)*min(1.6,cierra/max(1,v0)*1.25+.12)*exp(-max(0,tt-1.2)/4.5)*(j===-1?1.6:1)}
     // Al otro lado del eje sólo con la vía libre de frente.
     if(c<r&&vj<-.2&&hueco<(v0-vj)*4.5+4)costo+=25
    }
   }
   if(costo<cm){cm=costo;mejor=c}
  }
  return mejor
 }
 // ---- giros: curva cúbica del puesto que lleva al que le toca en el otro ramal (un arco de círculo si los rumbos lo permiten)
 function curva(q,b,sP=q._s){
  const v=q._v,w=b.v,e=q._e
  lugar(v,sP,e*q._u);const x0=O[0],z0=O[1],tx=O[2]*e,tz=O[3]*e
  const wB=anchoEn(w,b.s);let uB=topa(q._u,min(.45,wB*.3),wB-q._r-.05)
  const vuelta=O[2]*e*sin(b.a)-O[3]*e*cos(b.a)<-.9;if(vuelta)uB=b===v.vuelta?topa(2-q._u,q._u,wB-q._r-.05):max(.35,q._u)
  const sB=vuelta&&w===v?sP:b.s // en la punta, medio círculo parejo: sale a la misma altura por la que entró
  lugar(w,sB,b.dir*uB);let bx=O[0],bz=O[1];const cx=O[2]*b.dir,cz=O[3]*b.dir,sn=tx*cz-tz*cx,co=tx*cx+tz*cz
  // Distancia de salida: donde se cortan las dos paralelas, más el radio del giro.
  let y
  if(co<-.9)y=w===v?0:2.5
  else if(abs(sn)>.3){y=((x0-bx)*tz-(z0-bz)*tx)/(cx*tz-cz*tx);y=topa(y,-14,14);const en=(bx+cx*y-x0)*tx+(bz+cz*y-z0)*tz;y+=topa(en,q._f<3?3:1.5,q._f<3?5:3)}
  else y=max(3.5,hypot(bx-x0,bz-z0)*.5+1,abs(q._u-uB)*2)
  q._gS=topa(sB+b.dir*y,.02,w.L-.02);q._gU=uB
  lugar(w,q._gS,b.dir*uB)
  const x3=O[0],z3=O[1],ux=O[2]*b.dir,uz=O[3]*b.dir,cu=hypot(x3-x0,z3-z0),th=max(.02,abs(atan2(tx*uz-tz*ux,tx*ux+tz*uz))),h=cu*min(.72,4/3*Math.tan(th/4)/(2*sin(th/2)))
  q.x0=x0;q.z0=z0;q.x1=x0+tx*h;q.z1=z0+tz*h;q.x2=x3-ux*h;q.z2=z3-uz*h;q.x3=x3;q.z3=z3
  let lar=0,ax=x0,az=z0;for(let i=1;i<=8;i++){bez(q,i/8);lar+=hypot(O[0]-ax,O[1]-az);ax=O[0];az=O[1]}
  q._ld=0;q._u0=q._u;q._gl=max(.3,lar);q._q=0;q._ge=w;q._gd=b.dir;q._gv=max(q._f<3?1.15:.8,sqrt(q._al*max(.5,cu/(2*sin(th/2)))))
 }
 function bez(q,f){
  const g=1-f,a=g*g*g,b=3*g*g*f,c=3*g*f*f,d=f*f*f
  O[0]=a*q.x0+b*q.x1+c*q.x2+d*q.x3;O[1]=a*q.z0+b*q.z1+c*q.z2+d*q.z3
  O[2]=3*(g*g*(q.x1-q.x0)+2*g*f*(q.x2-q.x1)+f*f*(q.x3-q.x2));O[3]=3*(g*g*(q.z1-q.z0)+2*g*f*(q.z2-q.z1)+f*f*(q.z3-q.z2))
 }
 // A mitad de cuadra dan la vuelta de a uno, primero el de adelante y con el medio círculo desocupado.
 function solo(q){
  for(let j=0;j<F.n;j++){const o=A[j];if(!o.vivo||o===q||(o.x-q.x)**2+(o.z-q.z)**2>49)continue
   if(o._g===2){if(o._go===q._v&&o._q<o._gl*.97)return false;continue}
   if(o._v!==q._v||o._e!==q._e)continue
   const ad=(o._s-q._s)*q._e,la=o._u-q._u // a la izquierda, negativo
   const ju=q._hl+o._hl;if(ad>-ju&&ad<q._u+o._hl+1.1&&la>-2*q._u-.9&&la<(ad<ju?0:.7))return false // de los que van a la par, sale primero el de la izquierda
  }
  return true
 }
 // Y sólo si todos los que vienen, por delante y por detrás, alcanzan a frenar sin apuro antes de su medio círculo.
 function hayCampo(q,k){
  const R=max(q._u,q._hl+.15);if(jug.hay){const tx=sin(q.a),tz=-cos(q.a),dx=jug.x-q.x,dz=jug.z-q.z,ad=dx*tx+dz*tz,la=-dx*tz+dz*tx;if(ad>-q._hl-.6&&ad<R+1.4&&la>-2*R-.9&&la<1)return false}
  for(let j=0;j<F.n;j++){const o=A[j];if(!o.vivo||o===q||o._v!==q._v||o._g===2||o._u>(o._e===q._e?q._u+.8:R+.58))continue
   const x=(q._s-o._s)*o._e,nece=(o.v*o.v/3+o.v*.5)*k
   if(o._e===q._e){if(x>0&&x-o._hl-(o.v<.3?q._hl+.03:.95)<nece)return false}
   else if(x>-(o._hl+q._hl+.6)&&x-R-o._hl-.6<nece)return false}
  return true
 }
 // Ni se entra a un cruce si al otro lado no hay dónde quedar: nadie espera en la mitad.
 function salidaLlena(q,h){
  // El último de la fila que hay al otro lado y cuántos van a llegar a ella antes que yo.
  const v=q._v,e=q._e,S=e>0?h.b:h.a,yo=(q._s-S)*e;let fila=99,antes=0
  // Si el cruce siguiente está cerca, entre los dos cabe un número de personas: no se entra cuando ya está completo.
  const z=v.hitos[q._h+e],L=z?(e>0?z.a-S:S-z.b):99
  if(L<34){let n=0;for(let j=0;j<F.n;j++){const o=A[j];if(o.vivo&&o._v===v&&o._e===e&&o._g===0){const d=(o._s-S)*e;if(d<L&&d>yo+.1&&d>-40)n+=o._f<3?1:.45}}
   if(n>=max(1,(anchoDe(v,S,e)/1.15|0)*max(0,L-1)/2.6))return true}
  for(let j=0;j<F.n;j++){const o=A[j];if(!o.vivo||o===q||o._v!==v||o._e!==e||o._g===2||o.v>.7||o._pa===2||abs(o._u-q._u)>q._r+o._r+.2)continue
   const d=(o._s-S)*e-o._hl;if(d>-4&&d<fila)fila=d}
  if(fila>26)return false
  for(let j=0;j<F.n;j++){const o=A[j];if(!o.vivo||o===q||o._v!==v||o._e!==e||o._g>0||o.v<=.7||abs(o._u-q._u)>q._r+o._r+.2)continue
   const d=(o._s-S)*e;if(d>yo&&d<fila)antes+=2*o._hl+.6}
  return fila-antes<2*q._hl+.6
 }
 function escoger(q,n){
  const g=A[q.lider]
  if(g!==q&&g.vivo&&g._nudo===n&&g._v===q._v)return g._sal
  const B=n.brazos,mia=q.a;let suma=0
  for(let k=0;k<B.length;k++){const b=B[k];if(b.v===q._v&&b.dir===-q._e)continue;suma+=peso(b,mia,q)}
  if(!suma){for(let k=0;k<B.length;k++)if(B[k].v===q._v&&B[k].dir===-q._e)return k;return -1}
  let r=rnd()*suma
  for(let k=0;k<B.length;k++){const b=B[k];if(b.v===q._v&&b.dir===-q._e)continue;if((r-=peso(b,mia,q))<=0)return k}
  return -1
 }
 // Donde el ramal muere en una te, los de la izquierda giran a la izquierda y los de la derecha, a la derecha: nadie se cruza.
 function porLado(q,n){let m=q._sal,mejor=9;const izq=q._u<anchoEn(q._v,q._s)*.5;for(let k=0;k<n.brazos.length;k++){const b=n.brazos[k];if(b.v===q._v)continue;const g=angulo(b.a-q.a);if(abs(g)>2.3)continue;const c=abs(abs(g)-1.57)+(g<0===izq?0:4);if(c<mejor){mejor=c;m=k}}return m}
 const peso=(b,a,q)=>{const e=abs(angulo(b.a-a));return e<.6?6:e<2.3?1:0}
 // ---- choque de dos cuerpos: distancia entre dos segmentos con su grosor
 function toca(x,z,a,hl,r,o){
  const dx=x-o.x,dz=z-o.z,ma=hl+o._hl;if(dx*dx+dz*dz>ma*ma)return 9
  return segmentos(x,z,a,max(.01,hl-r),o.x,o.z,o.a,max(.01,o._hl-o._r))-r-o._r
 }
 function segmentos(px,pz,a,p,qx,qz,b,q){
  const ax=sin(a),az=-cos(a),bx=sin(b),bz=-cos(b),wx=px-qx,wz=pz-qz,B=ax*bx+az*bz,D=ax*wx+az*wz,E=bx*wx+bz*wz,de=1-B*B
  let s=de>1e-6?topa((B*E-D)/de,-p,p):0,k=topa(B*s+E,-q,q);s=topa(B*k-D,-p,p);k=topa(B*s+E,-q,q)
  return hypot(wx+ax*s-bx*k,wz+az*s-bz*k)
 }
 // ---- un paso de un actor
 function mover(q,dt){
  const g=A[q.lider],guia=g===q,v=q._v,e=q._e,rueda=q._f<3||q._f===6||q._f===7,H=v.hitos
  let W=min(anchoDe(v,q._s,e),anchoDe(v,q._s+e*(1.5+q.v*1.2),e))
  let tx,tz
  if(q._g===2){bez(q,q._q/q._gl);const k=1/(hypot(O[2],O[3])||1);tx=O[2]*k;tz=O[3]*k}else{lugar(v,q._s,0);tx=O[2]*e;tz=O[3]*e}
  const n=vecinos(q,tx,tz)
  q.pend+=((q._g===2?0:pendiente(v,q._s)*e)-q.pend)*min(1,dt*1.5)
  let v0=q._c*pesoPend(q,q.pend),tope=1e9 // tope: metros hasta donde hay que quedar detenido
  // Curvas de la vía.
  if(q._g<2&&rueda)for(let k=1;k<=4;k++){const m=k*k*1.1,i=topa(round((q._s+e*m)/v.H),0,v.N-1),c=abs(v.kap[i]);if(c>.02)v0=min(v0,sqrt(q._al/c+1.6*m))}
  // Lo que viene: cruce con carros, unión con otro ramal o la punta.
  let pu=q._pb*W,caja=false,dentro=false,adentro=q._g>0 // adentro: en pleno cruce, nadie espera a nadie; caja: cerca de una raya no se invade el otro sentido; dentro: ya en la unión, nadie cambia de puesto
  if(q._g===0){
   const h=H[q._h],o=H[q._h-e]
   q._pn=h&&h.n&&h.n.brazos.length===1&&(h.s-q._s)*e<22?h.n:o&&o.n&&o.n.brazos.length===1&&(q._s-o.s)*e<16?o.n:null
   if(o!==undefined&&o.n!==null&&(e>0?q._s-o.b:o.a-q._s)<40)caja=true // recién salido de una unión tampoco se pasa el eje
   if(o!==undefined&&(e>0?q._s-o.b:o.a-q._s)<q._hl){adentro=true;if(!rueda&&o.cs.length)v0*=PRISA}
   q._ce=false
   // Quien ya está dentro de la unión y ve cerrada la calle que sigue se detiene antes de entrar a ella, si alcanza a frenar.
   for(let k=0;k<2;k++){const z=k?h:o;if(z!==undefined&&(k===0||(e>0?z.a-q._s:q._s-z.b)-q._hl-.35<=-.3))for(let m=0;m<z.bd.length;m++){
    const w=z.bd[m],falta=(e>0?w.d-q._s:q._s-w.h)-q._hl-.8;if(falta<-.4||falta>30)continue
    if(cierraAntes(q,w,falta,t)){tope=min(tope,falta);q._ce=true;q._ry=max(0,falta)}}}
   if(h!==undefined){
    const dc=(h.s-q._s)*e
    if(dc<=0){q._h+=e;q._sal=-1;q._nudo=null;if(!q._cr)q._can=0}
    else if(dc<60){
     const raya=(e>0?h.a-q._s:q._s-h.b)-q._hl-.35;caja=caja||raya<40;q._ry=raya;if(raya<0){adentro=true;if(!rueda&&h.cs.length&&q._yo===1)v0*=PRISA}
     if(h.tipo===1&&q._nudo!==h.n){q._sal=escoger(q,h.n);q._nudo=h.n}
     const b=h.n&&q._sal>=0?h.n.brazos[q._sal]:null,sigue=b&&b.v===v&&b.dir===e,une=h.n!==null&&h.n.fases>1
     if(une&&dc<14&&rueda)v0=min(v0,MEZCLA+max(0,dc-5)*.35) // a mezclarse se llega despacio
     // Las calles con carros que va a pasar: las de su vía hasta donde dobla y las de la vía a la que se va. `largo`, hasta librar la última.
     let corre=99,largo=0;const dobla=b&&!sigue
     if(raya>-.3){
      for(let k=0;k<h.bd.length;k++){const w=h.bd[k];if(dobla&&(e>0?w.d>h.s+2:w.h<h.s-2))continue;corre=min(corre,quedaPaso(w.c,t));largo=max(largo,e>0?w.h-h.a:h.b-w.d)}
      if(dobla)for(let k=0;k<b.v.hitos.length;k++){const w=b.v.hitos[k];if(w.n===h.n)for(let m=0;m<w.bd.length;m++){const y=w.bd[m];if(b.dir>0?y.h<w.s-2:y.d>w.s+2)continue;corre=min(corre,quedaPaso(y.c,t));largo=max(largo,(e>0?h.s-h.a:h.b-h.s)+(b.dir>0?y.h-w.s:w.s-y.d))}}
     }
     if(corre<99){
      // Cuánto queda de paso. A pie se aprieta el paso para alcanzar.
      largo+=2*q._hl;q._ce=corre<=0
      // Entra sólo si alcanza a salir; si ya no puede frenar sin clavarse, sigue.
      const llega=max(0,raya)/max(.8,q.v),vc=max(1,v0)*(rueda?1:PRISA),cruza=min(VERDE-12,largo/vc+max(0,vc-q.v)/(1.6*q._am)),frena=q.v*q.v/(2*max(.3,raya+.3))
      let pasa=corre>0&&(q._yo===1||corre>llega+cruza+1)
      // Un perro no cruza sin su dueño.
      if(q._f===8&&g.vivo&&g._v===v&&g._e===e&&g._g===0&&g._yo===0&&(g._s-q._s)*e<h.b-h.a&&g._h===q._h)pasa=false
      if(pasa&&!une&&q._yo===0&&raya<1.5+q.v*.6&&frena<3.2&&salidaLlena(q,h))pasa=false
      if(!pasa&&(frena<3.2||corre<0&&frena<5.2)){tope=min(tope,raya);q._ce=true}
      q._yo=pasa&&raya<1?1:0
     }
     if(b&&!sigue&&q._g===0){
      if(dc<26)W=min(W,anchoEn(b.v,b.s)) // si sigue más angosto, se acomodan antes de llegar
      const cd=cos(b.a-q.a),U=cd<-.9,izq=sin(b.a-q.a)<0
      // Se acomoda antes de girar: a la derecha o hacia el centro; en la punta deja lugar para dar la vuelta.
      if(abs(cd)<.86&&dc<45)pu=izq?min(pu,W*.42):max(pu,W*.68)
      if(U&&dc<40)pu=max(pu,min(W-.6,q._f<3?1.45:.6))
      const rueda3=q._f<3?3.2:1.6,ini=U?abs(centro(h.n)-h.s):abs(cd)<.86?max(1.2,min(12,rueda3+anchoEn(b.v,b.s)*(izq?-.25:.5))):3
      const falta=dc-ini,vg=U?max(.9,sqrt(q._al*max(.45,q._u))):abs(cd)<.86?(rueda?2.7:9):9
      v0=min(v0,sqrt(vg*vg+1.7*max(0,falta)))
      if(falta<=0){curva(q,b);q._g=2;q._go=v;q._vu=U?h.n:null;q._sal=-1}
     }
    }
   }
  }else{
   v0=min(v0,max(q._gv,1.2));q._ce=false
   // También en plena curva: si la calle a la que sale ya se cerró, no entra a ella.
   if(q._ge!==q._go)for(let k=0;k<q._ge.hitos.length;k++){const z=q._ge.hitos[k];for(let m=0;m<z.bd.length;m++){
    const w=z.bd[m],mas=q._gd>0?w.d-q._gS:q._gS-w.h,falta=q._gl-q._q+mas-q._hl-.8;if(falta<-.4||falta>30||mas<-w.h+w.d)continue
    if(cierraAntes(q,w,falta,t)){tope=min(tope,falta);q._ce=true;q._ry=max(0,falta)}}}
  }
  // A quien le cierran la cinta en plena calzada sale por donde iba, sin parar ni ceder: primero se despeja la calle.
  const sale=J.length>0&&!q._cr&&enCalzada(q,t);if(sale)q._fa=max(q._fa,3)
  // Con niños: la vuelta antes del cruce. El adulto la da apenas ve campo en los últimos 70 m, y los suyos con él; si no hay cómo,
  // esperan orillados al final. De ahí no pasan.
  // También se devuelve quien ve una fila de más de 25 personas detrás de la cinta.
  q._ga=false;if(q._md>0)q._md-=dt
  if(q._g===0){
   const z=H[q._h],lejos=z?(e>0?z.a-q._s:q._s-z.b):99,larga=!q._cr&&z&&lejos>34&&lejos<75&&(e>0?z.fa:z.fb)>25&&q._pa===0&&q._f!==8
   const falta=q._cr?e>0?q._nb-q._s:q._s-q._na:99,va=!guia&&g.vivo&&g._md>0&&g._v===v&&(g._g===2&&g._go===g._ge||g._g!==2&&g._e===-e)
   if(falta<70||va||larga&&guia){
    const fin=falta<30,quiere=va||fin&&falta<1.6||guia&&(larga||(e>0?q._s-q._na:q._nb-q._s)>30&&q._pa===0)
    pu=max(pu,min(1.3,W-q._r-.06));if(fin){pu=W-q._r-.06;v0=min(v0,sqrt(.9*.9+1.5*max(0,falta-.8)));tope=min(tope,max(0,falta))}
    if(va)v0=min(v0,1.2)
    if(quiere&&(q._u>.85||q.quieto>8)&&(abs(v.kap[round(q._s/v.H)])<.045||q.quieto>20)){
     q._ga=fin&&falta<1.6;if(q._ga&&!q.gesto&&q._can>1)q.gesto=q._i&1?'descansa':'toma'
     const b=v.vuelta;b.v=v;b.s=q._s;b.dir=-e;b.a=atan2(-tx,tz)
     if(q._can>12&&(q._fa=SUELTO)||solo(q)&&hayCampo(q,va?.8:q._can>12?.85:1)){curva(q,b);q._g=2;q._sP=q._s;q.gesto='';q._md=25;q._go=v;q._vu=null;q._sal=-1;q._can=0}else if(q._ga||va)q._can+=dt
    }
   }
  }
  // El grupo: quien sigue busca su puesto junto al guía; el guía espera a los suyos.
  if(!guia&&g.vivo){
   const dx=g.x-q.x,dz=g.z-q.z;let ad=dx*tx+dz*tz,la=-dx*tz+dz*tx
   if(q._g!==2&&g._g!==2&&g._v===v&&g._e===e){ad=(g._s-q._s)*e;la=g._u-q._u}
   if(abs(ad)<14&&abs(la)<9){
    // Si no caben de lado, en fila.
    const cabe=g._u+q._gu<W-q._r-.02&&W>1.6&&!(q._cr&&(e>0?q._nb-q._s:q._s-q._na)<30), // antes de la vuelta, en fila
     gs=cabe&&q._re===0?q._gs:min(q._gs,-(q._hl+g._hl+.35)),er=ad+gs
    v0=min(max(v0*.6,g.v+topa(er*.75,-1.4,1.8)),q._c*1.35+1);if(adentro)v0=max(v0,1.4);else if(ad<0&&ad>-9&&abs(la)<1.1&&g._pa===0)v0=max(v0,q._c*.7) // si quien guía viene justo detrás, esperarlo sería taparle el paso
    else if(er<-.4&&g.v<.3&&(g._pa>0||er<-4)&&q.quieto<9)v0=0;else if(g.v<.15&&abs(er)<.35)v0=0
    pu=topa(la+q._u+q._gu,q._r+.05,W-q._r-.02)
   }else v0=q._c*(ad>0?1.3:.75)
  }else if(q._n>1&&q._g!==2&&!adentro){
   let atras=0
   for(let k=q._i+1;k<F.n;k++){const o=A[k];if(o.vivo&&o.lider===q._i){const a=(q.x-o.x)*tx+(q.z-o.z)*tz+o._gs;if(a>atras)atras=a}}
   if(atras>2)v0*=max(.35,1-(atras-2)*.09)
  }
  // Orillarse un rato: a tomar algo, a descansar.
  if(guia&&q._g===0){
   q._as-=dt
   if(q._pa===0&&q._as<0&&W>2.2&&!juntoAUnion(q)){const h=H[q._h],o=H[q._h-e];if((!h||(e>0?h.a-q._s:q._s-h.b)>22)&&(!o||(e>0?q._s-o.b:o.a-q._s)>10+q._n*2.5)){q._pa=1;q._rt=entre(12,30)}else q._as=8}
   if(q._pa===1&&caja&&q._ry<7){q._pa=0;q._as=8}
   if(q._pa===1){pu=W-q._r-.06;v0=min(v0,abs(q._u-pu)<.35?0:1.8+abs(q._u-pu));if(q.v<.06){q._pa=2;q.gesto=q._f<3||q._f===6?'toma':'descansa'}}
   else if(q._pa===2){pu=q._u;v0=0;q._rt-=dt;if(q._rt<0){let libre=true;for(let i=0;i<n;i++)if(ND[i]<.5&&ND[i]>-13&&NV[i]>1&&abs(NL[i])<1.1&&-ND[i]<NV[i]*2.2)libre=false;if(libre){q._pa=0;q._as=entre(240,1200);q.gesto=''}}}
  }
  // Un carro que quedó adentro: se orillan y nadie se le acerca a menos de 50 m; los que él alcance ya no están (ver avanzar).
  if(jug.peligro>0){const dx=jug.x-q.x,dz=jug.z-q.z,d=hypot(dx,dz);if(d<80&&dx*tx+dz*tz>0&&q._g!==2){pu=W-q._r-.05;tope=min(tope,max(0,d-54))}}
  // Los niños serpentean suave; el resto apenas se mece.
  q._ze+=dt*q.v*(q._f===1?.55:.3);const ond=q._g===0&&q.v>.8&&q._pa===0?(q._f===1?.3*sin(q._ze):q._f===0&&q.bici<2?.07*sin(q._ze):0):0
  q._p=topa(pu+ond,min(.36,W*.4),max(.4,W-q._r-.05))
  // Puesto en el carril, cada tercio de segundo; abrirse para adelantar empieza con una mirada por encima del hombro.
  if(dentro&&q._u<q._r+.06)dentro=false // quien quedó sobre el eje vuelve a su lado donde sea
  if(dentro&&jug.hay&&abs(jug.x-q.x)<7&&abs(jug.z-q.z)<7)dentro=false // al jugador se le esquiva donde sea
  if(dentro)q._m=q._u
  if((q._de-=dt)<=0&&q._g===0&&!dentro){
   q._de=.24+.12*rnd()
   if(q.clase==='perro'&&q._bl<1.5)q._m=q._p
   else{
    const c=carril(q,n,max(v0,.8),W,caja)
    if(c<q._m-.45&&q.v>1.6&&rueda&&q._re!==2){q._re=2;q._de=.38;if(!q.gesto)q.gesto='mira'}
    else{if(q._re===2){q._re=0;if(q.gesto==='mira')q.gesto=''}q._m=c}
   }
  }else if(q.clase==='perro'&&!dentro&&q._bl<1.5)q._m=q._p
  if(tope<.04&&q.v<.3)v0=0 // en la raya se está quieto, no se va corriendo de a poquitos
  if(sale){v0=max(v0,rueda?min(q._c*1.3,3.8):2.5);tope=1e9;q._ce=false}
  // Velocidad: la que quiere, sin comerse al de adelante (modelo del conductor inteligente).
  let acc=v0>.05?q._am*(1-(q.v/v0)**(q.v>v0?2:4)):-1.2
  if(acc<-q._b)acc=-q._b
  const frenar=(hueco,vj,s0)=>{const dv=q.v-vj,se=s0+max(0,q.v*q._t+q.v*dv/(2*sqrt(q._am*q._b))),a=q._am*(1-(q.v/max(.3,v0))**4-(se/max(.12,hueco))**2);if(a<acc)acc=a}
  if(tope<1e8)frenar(tope+.35,0,.3)
  // A quien da la vuelta a mitad de cuadra se le deja terminar: frenan los que vienen detrás por su izquierda y los de frente.
  if(q._g===0&&q._fa<=0)for(let j=0;j<F.n;j++){
   const o=A[j];if(!o.vivo||o===q||o._v!==v&&o._go!==v)continue
   if(o._g!==2||o._go!==v||o._ge!==v||o._vu!==null)continue
   const x=(o._sP-q._s)*e,R=max(o._u0,o._hl+.15),mismo=e===-o._gd
   if(x<-1||x>30||q._u>R+(mismo?.75:.58))continue
   if(mismo){if(o._q<o._gl*.6&&x>0)frenar(max(.05,x-q._hl-.95),0,.2)}
   else if(x-R-q._hl>-.4)frenar(max(.05,x-R-q._hl-.55),0,.2)
  }
  for(let i=0;i<n;i++){
   const j=NI[i],o=j>=0?A[j]:null,mio=o&&o.lider===q.lider,ad=ND[i],ju=q._hl+NH[i];if(ad<=0||o&&q._fa>0)continue
   if(mio&&(q.clase==='perro'||o.clase==='perro'||abs(NL[i])>q._r+NR[i]+.03))continue
   // Los de frente por su propio lado no estorban, por angosta que sea la vía.
   if(o&&o._v===v&&o._e!==e&&q._g<2&&o._g<2&&q._u>=q._r+.03&&o._u>=o._r+.03&&q._m>=q._r+.03)continue
   if(o&&q._g===2&&q._ge===q._go&&q._vu===null&&o._g===0&&o.v<.6)continue // le están abriendo campo: da la vuelta sin titubear
   if(o&&vj0(NV[i])&&ad<ju*.8&&abs(NL[i])<(q._r+NR[i])*.8){acc=min(acc,-1.2);continue}
   const hueco=ad-ju,vj=NV[i],cierra=q.v-vj,an=q._r+NR[i]+(j===-1?.12:.07),la=NL[i],tt=cierra>.05?max(0,hueco)/cierra:9
   // Dónde estará cada uno, de lado, cuando lo alcance.
   const mi=topa(q._m-q._u,-q._wl*tt,q._wl*tt),su=o&&o._g!==2&&o._v===v?topa(NM[i]-la,-o._wl*tt,o._wl*tt):topa(NW[i]*min(tt,1.5),-3,3),l2=la+su-mi
   if((abs(la)<an&&(abs(l2)<an||hueco<.7+cierra*.55))||(abs(l2)<an&&tt<4)||la*l2<0&&tt<4){
    if(hueco<-.1&&abs(la)>an*.7)continue
    frenar(max(.05,hueco),vj,mio?.3:q._s0)
    if(vj<-.3&&hueco<9)acc=min(acc,-topa((q.v*q.v)/(2*max(.4,hueco*.45)),0,3.5))
   }else if(abs(vj)<abs(NW[i])*1.6&&o&&(o._g===2||q._g===2||o._v!==v)){
    // Se atraviesa: cede el que gira; entre dos que giran, el de número mayor.
    if(q._g===2&&(o._g!==2||j<q._i)||q._g!==2&&(o._g===2?hueco<2:o._v!==v&&j<q._i)){const tl=abs(NW[i])>.2?-la/NW[i]:99;if(tl>-.6&&tl<3.2&&abs(tl-ad/max(.8,q.v))<1.5)frenar(max(.05,hueco-.4),0,.3)}
   }
  }
  acc=topa(acc,q.v>4?-5.5:-4.2,q._am)
  q._ac=q._ac+topa(acc-q._ac,-38*dt,9*dt) // sin tirones
  q._v0=v0
  // De lado, lo que permite la velocidad: una bici quieta no se corre.
  const wl=q._lw=min(q._wl,rueda?(q._bl>3?.5:q._bl>1.2?.3:caja&&q._u<q._r+.6?.14:.03)+q.v*.24:.06+q.v*.5);let wd=q._g===2?0:topa((q._m-q._u)*1.7,-wl,wl)
  if(q._g!==2&&q._fa<=0)for(let i=0;i<n;i++){const ju=q._hl+NH[i]+.12,la=NL[i],su=q._r+NR[i];if(abs(ND[i])<ju&&abs(la)<su+.12+abs(q._w)*.25){if(abs(la)<su+.07)wd=-sign(la)*wl*.6;else if(la*wd>0)wd=0;break}}
  q._wd=wd
  // La paciencia: corta en una unión, más larga en otra parte. Detrás de la cinta, orillado o descansando se espera lo que toque.
  const zona=q._g===2&&q._ge!==q._go||cercaDeUnion(q)
  if(q.v>.9||q._pa>0||q._ga||tope<3||q._ce&&q._ry<60)q._pz=0
  else if(q.v<.5&&v0>.3&&(q._pz+=dt)>(zona?PACIENCIA:ESTORBO)){q._fa=SUELTO;q._pz=0}
  if(q.v<.05){q.quieto+=dt;if(q._pa===0&&tope>1e8)q._bl+=dt}else{q.quieto=0;if(q.v>.6)q._bl=0}
  // Gestos de paso.
  if((q._gt-=dt)<0){
   if(q.gesto==='conversa'||q.gesto==='saluda'){q.gesto='';q._gt=entre(3,12)}
   else if(!q.gesto){if(q._n>1&&q._f!==8&&q.bici!==2){q.gesto='conversa';q._gt=entre(3,9)}else{q._gt=entre(20,60);if(rnd()<.12&&q._f<6){q.gesto='saluda';q._gt=1.6}}}
  }
  if(tope<4&&q.v<.1){if(!q.gesto)q.gesto='espera'}else if(q.gesto==='espera'&&q.v>.4)q.gesto=''
 }
 // Nadie se orilla a descansar donde la gente se está mezclando.
 const juntoAUnion=q=>{for(let i=0;i<J.length;i++)if(J[i].fases>1&&(J[i].x-q.x)**2+(J[i].z-q.z)**2<6400)return true;return false}
 const vj0=v=>v>.4 // va para el mismo lado
 // ¿Se cierra la calle `w`, que está a `falta` metros, antes de que alcance a cruzarla? Sólo si todavía puede frenar sin clavarse.
 const cierraAntes=(q,w,falta,t)=>quedaPaso(w.c,t)<(falta+w.h-w.d+2*q._hl+.8)/max(q.v,min(q._c*.85*(q._f<3?1:PRISA),4))&&q.v*q.v/(2*max(.3,falta+.3))<4.2
 // ¿El cuerpo está en la calzada de unos carros que ya van a pasar? Mira la unión entera, porque una curva puede atravesarla de lado.
 function enCalzada(q,t){
  for(let i=0;i<J.length;i++){const n=J[i];if(!n.carros||abs(n.x-q.x)>45||abs(n.z-q.z)>45)continue
   for(let k=0;k<n.brazos.length;k++){const v=n.brazos[k].v;if(k&&v===n.brazos[k-1].v)continue
    for(let m=0;m<v.hitos.length;m++){const z=v.hitos[m];if(z.n!==n)continue
     for(let y=0;y<z.bd.length;y++){const w=z.bd[y];if(quedaPaso(w.c,t)>4)continue
      proyectar(v,q.x,q.z);if(O[4]>w.d-q._hl&&O[4]<w.h+q._hl&&O[6]<anchoEn(v,O[4])+.3)return true}}}}
  return false
 }
 const cercaDeUnion=q=>{const H=q._v.hitos,h=H[q._h],o=H[q._h-q._e];return h!==undefined&&h.n!==null&&h.n.brazos.length>1&&abs(h.s-q._s)<16||o!==undefined&&o.n!==null&&o.n.brazos.length>1&&abs(o.s-q._s)<16}
 // El patinador se va de un lado al otro con cada empuje; la patineta dibuja eses largas.
 const vaiven=q=>q._f===6?.1*sin(TAU*q.fase)*min(1,q.v*.4):q._f===7?.15*sin(q.rodado*.52)*min(1,q.v*.4):0
 // Decidir (mirar a los demás, escoger puesto, frenar) se hace 30 veces por segundo cerca y 16 lejos; moverse, en cada cuadro.
 function avanza(q,dt){
  let nv=q.v+q._ac*dt;if(nv<.02){nv=q._v0<.05||q._ac<=0?0:.02;if(q._ac<0)q._ac=0}
  if(q._ac>0&&nv>q._v0&&q.v<=q._v0)nv=q._v0
  const la=(q._f<3||q._f===6||q._f===7?1.5:2)*dt;q._w+=topa(q._wd-q._w,-la,la);if(abs(q._w)>q._lw)q._w=q._lw*sign(q._w)
  const v=q._v,e=q._e,ax=q.x,az=q.z,aa=q.a
  let s=q._s,u=q._u,qq=q._q,x,z,a,fin=false;const ld0=q._ld,vv=vaiven(q)
  if(q._g===2){
   bez(q,qq/q._gl);const k=hypot(O[2],O[3])/q._gl;qq+=(q.v+nv)/2*dt/max(.35,k)
   if(qq>=q._gl){qq=q._gl;fin=true}
   // En plena curva también se le abre campo al jugador, sin dejar la curva.
   let ld=0;if(jug.hay&&abs(jug.x-ax)<6&&abs(jug.z-az)<6){const c=1/(hypot(O[2],O[3])||1),cx=O[2]*c,cz=O[3]*c,dx=jug.x-O[0],dz=jug.z-O[1],ad=dx*cx+dz*cz,la=-dx*cz+dz*cx,f=q._r+jug.r+.35;if(ad>-1.2&&ad<5&&abs(la)<f){const izq=la-f,der=la+f;ld=q._u0>1.4||izq>-.5?izq:der}}
   q._ld+=topa((ld-q._ld)*2,-.25-nv*.3,.25+nv*.3)*dt
   bez(q,qq/q._gl);const c=1/(hypot(O[2],O[3])||1);x=O[0]-O[3]*c*(q._ld+vv);z=O[1]+O[2]*c*(q._ld+vv);a=atan2(O[2],-O[3])
  }else{
   lugar(v,s,e*u);const bx=O[0],bz=O[1];lugar(v,s+e*.4,e*u);const g=max(.3,hypot(O[0]-bx,O[1]-bz)/.4),wl=q._w,av=sqrt(max(0,((q.v+nv)/2)**2-wl*wl*.9))
   s=topa(s+e*av*dt/g,.01,v.L-.01);if(q._cr)s=e>0?min(s,max(q._s,q._nb+.8)):max(s,min(q._s,q._na-.8)) // un niño no pasa de su pedazo, pase lo que pase
   const lim=anchoDe(v,s,e)-q._r+.02;if(!(wl>0&&u>lim-.05))u+=wl*dt;if(u>lim)u=max(lim,u-.5*dt)
   lugar(v,s,e*(u+vv));x=O[0];z=O[1];const r=atan2(O[2]*e,-O[3]*e),ob=r+atan2(wl,max(.55,av))*topa(nv/.6,0,1);a=ob
  }
  // El cuerpo gira con la curva, con su propia pesadez.
  const da=angulo(a-aa),fr=1-exp(-dt*(q._f<3?7:8)),gm=(q._f<3?min(2.7,.35+nv*1.1):2.9)*dt;let gi=topa(da*(q._g===2?min(1,fr*1.8):fr),-max(gm,.4*dt),max(gm,.4*dt));if(nv<.05&&q._g!==2)gi*=min(1,nv*20)
  let na=aa+gi
  // Última palabra: nadie se mete en el cuerpo de nadie.
  let mal=choca(q,x,z,na,ax,az,aa)
  if(mal){cuenta.toques++;q._bl+=dt
   if(q._g!==2){lugar(v,s,e*(q._u+vv));if(!choca(q,O[0],O[1],na,ax,az,aa)){x=O[0];z=O[1];u=q._u;q._w=0;mal=false}}
   if(mal){q._w=0;q._ac=0;if(q.v>.5)cuenta.frenazos++;q._ld=ld0;nv=max(0,q.v-9*dt);s=q._s;u=q._u;qq=q._q;x=ax;z=az;na=aa;fin=false;gi=0}
  }
  const di=hypot(x-ax,z-az);if(q._fa>0)q._fa-=di
  q.x=PX[q._i]=x;q.z=PZ[q._i]=z;q.a=angulo(na);q.v=nv;q._s=s;q._u=u;q._q=qq
  const gr=gi/max(dt,1e-3);q.giro+=(gr-q.giro)*min(1,dt*6);const inc=q._f<3||q._f===6||q._f===7?atan2(topa(q.giro*nv,-5,5),9.81):q.giro*nv*.03;q.incl+=(inc-q.incl)*min(1,dt*6)
  q.rodado+=di;if(q.rodado>4e3)q.rodado-=4e3
  const bici=q._f<3;if(bici)q.pedalea=q._ac>-.35&&nv>.3&&!(q.pend<-.035)
  if(!bici||q.pedalea){q.fase+=di/(q.bici===2?METROS_RUTA:METROS[q.clase]);if(q.fase>=1)q.fase-=1}
  if(fin){q._v=q._ge;q._e=q._gd;q._s=q._gS;q._u=q._m=q._gU+q._ld;q._w=0;q._g=0;siguiente(q)}
  publicar(q)
 }
 function choca(q,x,z,a,ax,az,aa){
  if(q._fa>0)return false
  for(let k=0;k<q._nj;k++){const o=A[q._j[k]];if(!o.vivo)continue;const dx=o.x-x,dz=o.z-z;if(dx>2||dx<-2||dz>2||dz<-2)continue
   // Cuánto se aprietan: nada, salvo un perro con su dueño, una familia dando la vuelta, o dos que llevan rato trancados en una unión.
   const suyo=o.lider===q.lider,ap=(q._f===8||o._f===8)&&suyo?.55:suyo&&q._cr&&(q._g===2||o._g===2)&&q._bl<12?.5:(q._bl>5||o._bl>5)&&(q._g===2||o._g===2||o._v!==q._v)?(q._bl>12||o._bl>12?.25:.5):q._g===2&&o._g===2&&o._go===q._go&&o._ge===q._ge&&o._q/o._gl<q._q/q._gl||q._cr&&q._g===2&&q._ge===q._go&&q._q<q._gl*.3?.78:1,d=toca(x,z,a,q._hl,q._r*ap,o);if(d<.004&&d<toca(ax,az,aa,q._hl,q._r*ap,o)-1e-7)return true}
  return false
 }
 // ---- cada cuadro
 function avanzar(dt,j,despejar=false,riesgos=null){
  peligros=riesgos
  if(!(dt>0)){guardarNinos();return}
  dt=min(dt,.25);preparando()
  let golpe=false
  if(j){
   const dx=j.x-jug.x,dz=j.z-jug.z
   if(!jug.hay||hypot(dx,dz)>60){golpe=true;jug.vx=jug.vz=0}else{const k=min(1,dt*8);jug.vx+=(topa(dx/dt,-40,40)-jug.vx)*k;jug.vz+=(topa(dz/dt,-40,40)-jug.vz)*k}
   jug.hay=true;jug.x=j.x;jug.z=j.z;const am=j.camara??j.a??0;jug.fx=sin(am);jug.fz=-cos(am)
   const montado=!!j.seat;jug.r=j.r??(montado?.45:.35);jug.hl=j.hl??(montado?.9:.35)
   jug.peligro=despejar?3:max(0,jug.peligro-dt)
   if(jug.peligro>0){jug.r=1.1;jug.hl=2.4}
  }
  const pasos=max(1,ceil(dt/.05-1e-6)),h=dt/pasos
  if((yaVentana-=dt)<=0||golpe){yaVentana=.4;ventana(jug.x,jug.z);jug.nv=0
  }
  jug.nv=0;for(const v of vias)if(jug.nv<3&&jug.x>v.x0-12&&jug.x<v.x1+12&&jug.z>v.z0-12&&jug.z<v.z1+12){proyectar(v,jug.x,jug.z,jug.v[jug.nv]===v?jug.s[jug.nv]:-1);if(O[6]<12){jug.v[jug.nv]=v;jug.s[jug.nv]=O[4];jug.d[jug.nv++]=O[5]}}
  if(golpe)for(const q of A)q.vivo=false
  // Al llegar de golpe se puebla la calle en unos pocos cuadros, para no trancar ninguno.
  if(golpe)llegada=45;guardarNinos();contar();nacer(llegada>0);if(llegada>0&&nr)llegada--;contar()
  for(let k=0;k<pasos;k++){t+=h;if(k)guardarNinos();for(let i=0;i<F.n;i++){const q=A[i];if(!q.vivo)continue;q._dp+=h;if(q._dp>=(abs(q.x-jug.x)>65||abs(q.z-jug.z)>65?.06:.032)){mover(q,q._dp);q._dp=0}avanza(q,h)}}
  F.reloj=t;guardarNinos()
  // Se van donde ya no se ven: pasado el borde, y el grupo completo.
  for(let i=0;i<F.n;i++){const q=A[i];if(!q.vivo)continue
   if(jug.peligro>0&&hypot(q.x-jug.x,q.z-jug.z)<47){const g=q.lider;for(let k=g;k<F.n;k++)if(A[k].lider===g)A[k].vivo=false;continue}
   if(q.lider!==i)continue
   const d=hypot(q.x-jug.x,q.z-jug.z),espalda=(q.x-jug.x)*jug.fx+(q.z-jug.z)*jug.fz<-.3*d
   if(d>alcance(q.x-jug.x,q.z-jug.z,d)*1.07||(q._bl>25||q.quieto>25&&q._pa!==2&&!(q._ce&&q._ry<16))&&d>(espalda?25:60)||q._cr&&q._can>5&&d>(espalda?30:70)||jug.peligro>0&&d<60&&espalda){if(q._bl>25)cuenta.atascos++;for(let k=i;k<F.n;k++)if(A[k].lider===i)A[k].vivo=false}}
  contar()
 }
 function contar(){let n=0;for(let i=0;i<cupo;i++)if(A[i].vivo)n=i+1;F.n=n}
 return F
}
