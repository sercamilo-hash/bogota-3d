// Planta del acceso al Portal del Norte: puente peatonal de la Calle 174, mezanine de taquillas y escaleras a las dos
// plataformas. Sólo números, sin mallas: lo usan el piso (pasarelas.js y pisoTM.js), el choque y el dibujo (portalNorteAcceso.js).
// Trazado del puente: © colaboradores de OpenStreetMap, ODbL. El mezanine sale del esquema de TransMilenio S.A.
// s va a lo largo de las plataformas (crece hacia el norte) y w a lo ancho (crece hacia el oriente), en metros desde el ancla.
const ancla=[-3266,-7951.91],a=-.2842,sa=Math.sin(a),ca=Math.cos(a)
export const rumbo=a,ESTACION=2000
export const P=(s,w)=>[+(ancla[0]+s*sa+w*ca).toFixed(3),+(ancla[1]-s*ca+w*sa).toFixed(3)]
// Junto al núcleo no van ni las cerchas ni el mobiliario corriente de la plataforma.
export const sinMuebles=(e,x,z)=>{if(e.id!==ESTACION)return false;const s=local(x,z)[0];return s>-15.4&&s<16.4}
export const local=(x,z)=>[(x-ancla[0])*sa-(z-ancla[1])*ca,(x-ancla[0])*ca+(z-ancla[1])*sa]
// Tablero a 6,45 m sobre el terreno: pasa por encima de la cubierta de las plataformas y deja 5,9 m libres en la Autopista.
export const DESPEJE=6.45,ANCHO=5
export const puntas=[[-3319.1,-7917.8],[-3205.4,-7950.3]]
const [O,E]=puntas,largoTablero=Math.hypot(E[0]-O[0],E[1]-O[1]),ux=(E[0]-O[0])/largoTablero,uz=(E[1]-O[1])/largoTablero
export const enTablero=t=>[+(O[0]+ux*t).toFixed(3),+(O[1]+uz*t).toFixed(3)]
export const LARGO=largoTablero
// Punto del tablero frente al mezanine (w=0) y su abscisa s.
const centro=(-(O[0]-ancla[0])*ca-(O[1]-ancla[1])*sa)/(ux*ca+uz*sa)
export const TABLERO_S=local(...enTablero(centro))[0]
// Mástiles: uno en cada separador, entre la Autopista y la calzada de los articulados.
export const mastiles=[30.2,88.2].map(t=>({t,p:enTablero(t)}))
// Mezanine
export const HALL={s0:TABLERO_S+ANCHO/2,s1:3,w:6.2},TORNOS=[-11.2,-10.05,-8.9,-7.75,-6.6]
export const VANOS=[-3.65,0,3.65],VANO=3.3
export const CORREDOR={w:9.6,medio:2.2,s0:HALL.s0+.9,s1:3.4}
export const ESCALERA={s0:3.4,s1:13.2,medio:2.05,w:9.6}
// Núcleo de concreto bajo el corredor, sobre la mitad interior de cada plataforma. El paso a nivel lo parte en dos.
export const NUCLEO={afuera:12.35,sur:[-12.2,-2.32],norte:[2.36,13.2],adentro:[-6.72,6.42]}
const f=v=>+v.toFixed(4)
// Piezas con tipo «interior»: son piso, pero las dibuja portalNorteAcceso.js.
function interior(){
 const hall=[P(HALL.s0+.55,0),P(-8.9,0),P(-3.6,0)].map(p=>[...p,1]),r=[['interior',10.6,hall,[]]]
 // Tres vanos entre las columnas de la portada.
 for(const w of VANOS)r.push(['interior',VANO,w?[[...P(HALL.s0-1.2,w),1],[...P(HALL.s0+1.1,w),1]]:[[...enTablero(centro),1],hall[0]],[]])
 for(const l of [-1,1]){
  const W=l*CORREDOR.w
  for(const s of TORNOS)r.push(['interior',.8,[s===-8.9?hall[1]:[...P(s,l*4.6),1],[...P(s,l*5.4),1],[...P(s,l*7.7),1],[...P(s,s===-8.9?W:l*8.6),1]],[]])
  const c=[[...P(CORREDOR.s0,W),1],[...P(-8.9,W),1],[...P(ESCALERA.s0,W),1]]
  r.push(['interior',CORREDOR.medio*2,c,[]])
  // Dos tramos con descanso; el último punto toma la cota de la plataforma.
  const {s0,s1}=ESCALERA,m=(s0+s1)/2
  const pie=[...P(s1,W),.15,ESTACION]
  r.push(['interiorGradas',ESCALERA.medio*2,[c[2],[...P(m-.65,W),.578,0],[...P(m+.65,W),.578,0],pie],[]],['interior',ESCALERA.medio*2,[pie,[...P(s1+.6,W),.15,ESTACION]],[]])
 }
 return r
}
// Bajadas a la calle: escalera hacia el norte en dos tramos y rampa que sale al sur y se devuelve por fuera.
function bajada([x,z],[dx,dz],fuera,separa,ida,vuelta){
 const n=[dz*fuera,-dx*fuera],q=(d,l=0)=>[+(x+dx*d+n[0]*l).toFixed(3),+(z+dz*d+n[1]*l).toFixed(3)]
 const total=ida+separa+vuelta,g=d=>f(1-d/total)
 const rampa=[[...q(0),1]]
 for(const d of [ida/3,ida*2/3,ida])rampa.push([...q(d),g(d),0])
 rampa.push([...q(ida,separa),g(ida+separa),0])
 for(const k of [.2,.4,.6,.8])rampa.push([...q(ida-vuelta*k,separa),g(ida+separa+vuelta*k),0])
 rampa.push([...q(ida-vuelta,separa),0,0])
 const e=ANCHO/2,gradas=[[...q(0),1],[...q(-e+.1),1]],baja=[[-e+.1,1],[-e-5.7,.5],[-e-7.4,.5],[-e-13.2,0]].map(([d,v])=>[...q(d),v,0])
 baja[0]=gradas[1]
 return {p:[x,z],d:[dx,dz],n,separa,largoIda:ida,pie:ida-vuelta,total,q,ida:rampa.slice(0,4),cruce:rampa.slice(3,5),vuelta:rampa.slice(4),rellano:gradas,gradas:baja}
}
export const lados=[
 {...bajada(O,[.2908,.9568],-1,3.0,29.6,23.4),nombre:'occidente'},
 {...bajada(E,[.3036,.9528],1,3.6,30.4,23.6),nombre:'oriente'}
]
const pilasTablero=[...mastiles.map(m=>m.t)]
function tablero(){
 const c=[-1.5,0,15,...pilasTablero,centro-9.6,centro,centro+9.6,103,LARGO,LARGO+1.5].sort((p,q)=>p-q)
 return c.map(t=>[...enTablero(t),1])
}
const ejeTablero=tablero()
// Los extremos del tablero y los ramales comparten el mismo punto.
for(const [i,l] of lados.entries()){const p=ejeTablero[i?ejeTablero.length-2:1];l.ida[0]=p;l.rellano[0]=p}
export const pasarelaPortalNorte=['Portal del Norte',false,[[...enTablero(centro),DESPEJE,1]],[
 ['footway',ANCHO,ejeTablero,[]],
 ...lados.flatMap(l=>[['footway',2.5,l.ida,[1,2,3]],['footway',2.5,l.cruce,[]],['footway',2.5,l.vuelta,[]],['footway',3,l.rellano,[]],['steps',3,l.gradas,[]]]),
 ...interior()
]]
// Puente de la Calle 178: tablero recto con una escalera doblada en cada punta.
const Q=[-3412.8,-8250.5],R=[-3317.3,-8279.4]
const t178=k=>[+(Q[0]+(R[0]-Q[0])*k).toFixed(3),+(Q[1]+(R[1]-Q[1])*k).toFixed(3)]
const piso178=[0,.283,.52,.77,1].map(k=>[...t178(k),1])
const gradas178=(p,d,n)=>{ // baja 5 m, descansa, gira y se devuelve
 const q=(a,b)=>[+(p[0]+d[0]*a+n[0]*b).toFixed(3),+(p[1]+d[1]*a+n[1]*b).toFixed(3)]
 return [['steps',2,[p,[...q(1.05,0),1],[...q(6.1,0),.52,0]],[2]],['footway',2,[[...q(6.1,0),.52,0],[...q(7.3,0),.52,0],[...q(7.3,2.25),.52,0],[...q(6.1,2.25),.52,0]],[]],['steps',2,[[...q(6.1,2.25),.52,0],[...q(.6,2.25),0,0]],[]]]
}
export const pasarelaCalle178=['Autopista Norte · Calle 178',false,[[...t178(.12),5.75,1],[...t178(.88),5.75,1]],[
 ['footway',2.6,piso178,[0,1,2,3,4]],
 ...gradas178(piso178[0],[.3036,.9528],[.9528,-.3036].map(v=>-v)),
 ...gradas178(piso178[4],[.3036,.9528],[.9528,-.3036])
]]
export const pasarelasPortalNorte=[pasarelaPortalNorte,pasarelaCalle178]

// La plataforma sale del esquema oficial como un rectángulo con una muesca para el paso a nivel. Aquí se le quita además el
// núcleo de concreto, y la escalera queda como una boca más.
export function ajustarPlanta(e){
 if(e.id!==ESTACION)return e
 const piezas=e.piezas.map(p=>[p[0],p[1],p[2]]),bordes=[],entradas=[...e.entradas]
 const lado=[1,-1] // pieza 0, oriental; pieza 1, occidental
 for(const b of e.bordes){
  const l=lado[b[5]],m=l&&local((b[1]+b[3])/2,(b[2]+b[4])/2)
  // Los bordes interiores (hacia la calzada de alimentadores) se rehacen con los cortes del núcleo.
  if(l&&b[0]===2&&Math.abs(Math.abs(m[1])-6.57)<1.2)continue
  bordes.push(b)
 }
 for(const i of [0,1]){
  const l=lado[i],q=e.piezas[i][1].map(p=>local(...p)),w=q.map(p=>p[1]*l),s=q.map(p=>p[0])
  const dentro=Math.min(...w),fuera=Math.max(...w),sur=Math.min(...s),norte=Math.max(...s)
  const real=(k,W)=>{let d=1e9,r;for(const p of q)if(Math.hypot(p[0]-k,p[1]-W*l)<d){d=Math.hypot(p[0]-k,p[1]-W*l);r=p}return r}
  const A=real(sur,fuera),B=real(norte,fuera),C=real(norte,dentro),D=real(sur,dentro),N=NUCLEO,{sur:[a0,a1],norte:[b0,b1],afuera}=N,z=dentro
  // Fondo del paso a nivel: su propia muesca del esquema.
  const fondo=Math.max(...e.piezas[i?2:3][1].map(p=>local(...p)[1]*l))
  const V=[A,B,C,[b1,z*l],[b1,afuera*l],[b0,afuera*l],[b0,fondo*l],[a1,fondo*l],[a1,afuera*l],[a0,afuera*l],[a0,z*l],D].map(p=>P(...p))
  piezas[i]=[5,V,e.piezas[i][2]]
  const pon=(tipo,p,q,k=i)=>bordes.push([tipo,...p,...q,k])
  pon(2,V[2],V[3]);pon(2,V[10],V[11])                       // abordaje de alimentadores, al norte y al sur
  const x0=P(b1,(ESCALERA.w-ESCALERA.medio)*l),x1=P(b1,(ESCALERA.w+ESCALERA.medio)*l)
  pon(0,V[3],x0);pon(1,x0,x1);pon(0,x1,V[4]);pon(0,V[4],V[5]) // pie de la escalera y costado norte del núcleo
  pon(0,V[8],V[9]);pon(0,V[9],V[10])                        // costado y frente sur
  const p=i?2:3
  pon(0,V[5],P(b0,z*l),p);pon(0,P(a1,z*l),V[8],p)             // muros del paso a nivel
  entradas.push([...P(b1,ESCALERA.w*l),+(rumbo+Math.PI).toFixed(4),ESCALERA.medio*2,1,i])
 }
 return {...e,piezas,bordes,entradas,techo:3.75,claro:[NUCLEO.sur[0],NUCLEO.norte[1]]}
}
