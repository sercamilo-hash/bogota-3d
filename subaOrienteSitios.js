// Sitios del oriente de Suba: colegios Nuevo San Luis Gonzaga, Veintiún Ángeles y Militar Antonio Nariño, el jardín de la granja,
// el cementerio Renacer, los parques Casablanca, Altos de Bacatá y El Pinar, y la torre de telecomunicaciones de la Carrera 80.
// Volúmenes, canchas y pisos los arma colegiosNorte.js con los datos de subaOrienteSitiosDatos.js; aquí van las piezas propias.
import {crear,dibujarConjunto} from './colegiosNorte.js'
import {frase,palabra,poner,gasolinera,columnasDe} from './almacenesMarcas.js'
import {palabra as trazar} from './subaOrienteLetras.js'
import {triangulos,olimpica,d1} from './centrosSurLogos.js'
import {juegos} from './colina.js'
import {LAD,equipo,rgb,largo,partir,porCelda,corona,suelo,reja,muro,banca,farol,enCirculo,celdaDe,dentro,centro,entre,horario,borde,desde,hacia,azar} from './subaPiezas.js'
import {sitios as crudos,parques,cercas,vivienda,antena,tiendas,bomba} from './subaOrienteSitiosDatos.js'
const {hypot,atan2,ceil,round,max,min,cos,sin,PI,abs}=Math
export const sitios=crudos.map(c=>({ligero:true,quita:[],puertas:[],calles:[],edificios:[],pisos:[],anillos:[],canchas:[],vias:[],techos:[],buses:[],bahias:[],arboles:[],extras:[],...c}))
const S=Object.assign(crear(sitios,2999720001,'subaOriente'),{propias:{}})
export const {edificios,sustituye,parqueaderos}=S
const tramos=porCelda(cercas.flatMap(([t,h,c,l])=>partir(l,12).map(p=>({t,h,c,p}))),q=>entre(...q.p,.5))
const enC=l=>porCelda(l,q=>[q[0],q[1]]),suyos=Object.fromEntries(Object.entries(parques).map(([k,l])=>[k,enC(l)]))
const torres=new Set(vivienda),celdasTorres=['-27_-25','-25_-24','-26_-24']
export const celdasSitios=[...new Set([...S.celdasColegios,...tramos.keys(),...Object.values(suyos).flatMap(m=>[...m.keys()]),...celdasTorres,...tiendas.map(q=>celdaDe(entre(q[1],q[2],.5))),celdaDe(centro(bomba.p)),celdaDe(antena)])].sort()
const mias=new Set(celdasSitios),super_=porCelda(tiendas,q=>entre(q[1],q[2],.5))
const enLote=(x,z)=>sitios.some(c=>c.id!=='casablanca'&&dentro(c.lindero,x,z))
export const pradoBase=id=>S.pradoBase(id)
export const prepararCelda=id=>S.prepararCelda(id)
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.subaOrienteSitios)return
 d.subaOrienteSitios=true
 d[1]=d[1].filter(p=>p[0]!==bomba.id)
 for(const p of d[1])if(torres.has(p[0]))p[2]=1
 S.arboladoOnce(id,d)
 // Vías de servicio que se meten a un lote: se quedan en la entrada, que adentro el patio lo pone el sitio.
 for(let i=d[0].length-1;i>=0;i--){const v=d[0][i];if(v[2]!=='Vía de servicio'||!v[3].some(q=>enLote(...q)))continue;v[3]=v[3].filter(q=>!enLote(...q));if(v[3].length<2)d[0].splice(i,1)}
 // Los senderos del mapa dentro de Casablanca se cambian por los pisos de ladrillo de aquí.
 const cb=sitios.find(c=>c.id==='casablanca').lindero
 d[2]=d[2].filter(z=>!(z[0]>=6&&z[0]<=8&&z[1].length&&z[1].every(q=>dentro(cb,...q))))
 const l=[...suyos.juegos.get(id)??[]].map(q=>[q,6]),m=[...suyos.gimnasios.get(id)??[]].map(q=>[q,3.6]),o=[...suyos.bancas.get(id)??[],...suyos.luces.get(id)??[]].map(q=>[q,1.6])
 d[3]=d[3].filter(([x,z])=>![...l,...m,...o].some(([[a,b],r])=>hypot(x-a,z-b)<r)&&hypot(x-antena[0],z-antena[1])>6)
}
// ---------- Piezas propias ----------
const caja=(k,e,u,v,s,t,y,h,c,tc=c,m)=>k.prisma(horario([desde(e,u,s),desde(e,v,s),desde(e,v,t),desde(e,u,t)]),y,h,c,tc,m)
// Borde a-b visto desde la calle: la normal sale hacia el lado contrario del sitio.
const haciaCalle=(e,c)=>{const f=borde(...e.p);return dentro(c.lindero,...desde(f,f.largo/2,3))?borde(f.q,f.a):f}
const sobre=(k,f,y)=>(s,h,o)=>k.punto(desde(f,f.largo/2-s,o),y+h)
Object.assign(S.propias,{
 // Portón de lámina azul con dos torreones y el tablero en ángulo sobre el muro.
 *entradaAzul(k,e,c){
  const f=haciaCalle(e,c),L=f.largo,y=k.altura(...desde(f,L/2))+.15,A='#234f9e'
  for(const [u,v] of [[-1.6,0],[L-3.2,L-1.8]])caja(k,f,u,v,-.4,.4,y-.5,3.5,A)
  if(!k.n)return
  k.paño(f,L-1.8,L,y+.1,2.5,A,'solid',0);if(k.n===2)for(let i=1;i<8;i++)k.paño(f,L-1.8+i*.22,L-1.77+i*.22,y+.1,2.5,'#1b3f80','solid',.03)
  // Una hoja abierta contra el patio.
  {const a=desde(f,.1,0),b=desde(f,.1,-3.4);for(const g of [borde(a,b),borde(b,a)])k.paño(g,0,3.4,y+.1,2.5,A,'solid',.03)}
  yield
  const a=desde(f,L+1,.1),b=desde(f,L+8.4,.1);for(const p of [a,entre(a,b,.5),b])k.rod(p,p,y-.3,y+5.2,.06,'#7d8488')
  caja(k,f,L+.9,L+8.5,0,.16,y+3,2.2,'#3f7fb8');if(k.n===2){const P=(s,h,o)=>k.punto(desde(f,L+4.7-s,.18+o),y+h);{const {ancho,trazos}=trazar('SAN LUIS GONZAGA',.15);for(const q of trazos)k.b.face('solid',q.map(([a,h])=>P(.5+a*5.2/ancho,3.72+h*5.2/ancho,.02)),'#f2f4f4')};poner(k.b,frase('Colegio Nuevo','#f2f4f4',{w:.52,x:.6,g:.11}),P,.5,4.6,.6);k.b.face('solid',[P(-3.1,3.6,.01),P(-2.4,3.6,.01),P(-2.4,4.6,.01),P(-2.75,4.9,.01)],'#e9eef0')}
  yield
 },
 *torreRedonda(k,e){
  const c=entre(...e.p,.5),y=k.altura(...c)+.18,N=k.n===2?18:8,r=4.4
  for(let i=0;i<N;i++){const a=enCirculo(c,r,i*2*PI/N),b=enCirculo(c,r,(i+1)*2*PI/N);k.b.face('solid',[k.punto(a,y-1),k.punto(b,y-1),k.punto(b,y+e.h),k.punto(a,y+e.h)],i%2?'#dedacf':'#d6d2c6');k.b.face('solid',[k.punto(enCirculo(c,r+.3,i*2*PI/N),y+e.h),k.punto(enCirculo(c,r+.3,(i+1)*2*PI/N),y+e.h),k.punto(c,y+e.h+2.6)],i%2?'#e4e5e2':'#d3d5d2')
   if(k.n===2&&i%3===0){const m=enCirculo(c,r+.05,(i+.5)*2*PI/N),u=[-(m[1]-c[1])/r,(m[0]-c[0])/r],P=(s,h)=>k.punto([m[0]+u[0]*s,m[1]+u[1]*s],y+h);k.b.face('glass',[P(-.45,3.6),P(.45,3.6),P(.45,7),P(-.45,7)],'#4a5c62')}}
  yield
 },
 // Portón de tablas rojas con frontón de granero y el molino de viento detrás.
 *granero(k,e,c){
  const f=haciaCalle(e,c),L=f.largo,y=k.altura(...desde(f,L/2))+.15,R='#a52a28',N='#2c2624',P=(u,h,o)=>k.punto(desde(f,u,o),y+h),m=L*.62
  if(!k.n){k.paño(f,0,m+2.4,y,3,R);return}
  const n=k.n===2?22:7;for(let i=0;i<n;i++){const u=.1+i*(L-.2)/n;if(u>m-2&&u<m+.6)continue;k.paño(f,u,u+(L-.2)/n*.62,y+.12,2.6,R,'solid',.02)}
  for(const o of [.06,-.06]){const q=[P(m-2.6,2.9,o),P(m+2.6,2.9,o),P(m+2.6,3.7,o),P(m+1.7,4.6,o),P(m,5.2,o),P(m-1.7,4.6,o),P(m-2.6,3.7,o)];for(let i=1;i<6;i++)k.b.face('solid',[q[0],q[i],q[i+1]],'#9b2524')}
  if(k.n===2){const l=[[-2.6,2.9],[-2.6,3.7],[-1.7,4.6],[0,5.2],[1.7,4.6],[2.6,3.7],[2.6,2.9],[-2.6,2.9]];for(let i=1;i<l.length;i++)k.b.rod('solid',rgb(N),P(m+l[i-1][0],l[i-1][1],.08),P(m+l[i][0],l[i][1],.08),.07,.07,4)
   for(const o of [.09]){k.b.face('solid',[P(m-.55,3.6,o),P(m+.55,3.6,o),P(m+.55,4.4,o),P(m-.55,4.4,o)],'#e9e6dc');k.b.face('solid',[P(m-.42,3.7,o+.01),P(m+.42,3.7,o+.01),P(m+.42,4.3,o+.01),P(m-.42,4.3,o+.01)],'#4a5c62')}
   for(const u of [0,m-2.7,m+2.7])k.paño(f,max(0,u-.12),u+.12,y,3,N,'solid',.06)}
  yield
  const [x,z]=e.molino,g=k.altura(x,z);for(const [a,b] of [[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9]])k.b.rod('solid',rgb('#6d6a62'),[x+a,-.2,z+b],[x+a*.12,8,z+b*.12],.05,.04,4)
  const q=desde({...f,a:[x,z]},0,.4);if(k.n===2)for(const h of [2.4,4.6,6.6]){const s=.9*(1-h/9);for(const [a,b,u,v] of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])k.b.rod('solid',rgb('#6d6a62'),[x+a*s,h,z+b*s],[x+u*s,h,z+v*s],.03,.03,4)}
  const A=k.n===2?12:6;for(let i=0;i<A;i++){const t=i*2*PI/A,R2=(r,w)=>k.punto([q[0]+f.ux*r*cos(w),q[1]+f.uz*r*cos(w)],g+8+r*sin(w));k.b.face('solid',[R2(.25,t),R2(1.25,t-.12),R2(1.25,t+.22)],i%2?'#b9b7ae':'#9a9890')}
  yield
 },
 // Portada blanca del cementerio, con cruz.
 *portada(k,e,c){
  const f=haciaCalle(e,c),L=f.largo,y=k.altura(...desde(f,L/2))+.15,B='#efece3'
  for(const [u,v] of [[0,1.5],[L-1.5,L]])caja(k,f,u,v,-.5,.5,y-.6,4.4,B);caja(k,f,0,L,-.5,.5,y+3.2,.9,B,'#b5564a');yield
  if(k.n<2)return
  const o=desde(f,L/2);k.rod(o,o,y+4,y+5.5,.06,'#6d6a62');k.rod(desde(f,L/2-.4),desde(f,L/2+.4),y+5,y+5,.06,'#6d6a62')
  {const Q=sobre(k,f,y);poner(k.b,palabra('RENACER','#6b5a44',{w:.66,h:1,g:.15}),(s,h,o)=>Q(s,h,o+.52),0,3.38,.52)};yield
 },
 // Malla alta detrás de los arcos y a los lados de la sintética.
 *mallaAlta(k,e){if(k.n)for(const [a,b] of partir(e.p,8))reja(k,a,b,e.h,'#7f8a86',{zocalo:0,t:'malla'});yield}
})
const LOGOS={olimpica,d1}
// Frente de supermercado: vidrio corrido, cortina, banda del color de la casa y el logo.
function* tienda(k,[que,a,b,Y,H,o,c,dentro_]){
 const e0=borde(a,b),e=largo(desde(e0,e0.largo/2,2),dentro_)>largo(desde(e0,e0.largo/2,-2),dentro_)?e0:borde(b,a),L=e.largo,n=k.n,y=k.altura(...desde(e,L/2,1))+.16;if(!n)return
 k.paño(e,0,L,y-.4,Y+.45,'#d9d6cc','solid',.1);k.paño(e,L*.08,L*.6,y+.35,Y-.65,'#33434c','glass',.13);k.paño(e,L*.68,L*.94,y+.02,Y-.35,'#2b3036','glass',.13)
 if(n===2){for(let i=0;i<=5;i++)k.paño(e,L*(.08+.104*i)-.04,L*(.08+.104*i)+.04,y+.35,Y-.65,'#c9ccca','solid',.16);k.paño(e,L*.81-.04,L*.81+.04,y+.02,Y-.35,'#c9ccca','solid',.16)}
 const q=(u,s)=>desde(e,u,s);k.prisma(horario([q(.1,.05),q(L-.1,.05),q(L-.1,o+.2),q(.1,o+.2)]),y+Y,H,c);yield
 const P=(s,h,d=0)=>k.punto(q(L/2-s,o+.22+d),y+Y+h)
 if(que==='ara'){k.b.face('solid',[P(-3.4,.08),P(3.4,.08),P(3.4,H-.08),P(-3.4,H-.08)],'#1d4f91');if(n===2)poner(k.b,frase('ara','#f4f2ee',{w:.62,x:.7,g:.17}),(s,h,d)=>P(s,h,d+.02),0,.34,1.1)}
 else{const m=LOGOS[que],z=(H-.1)/m.h*(que==='d1'?1.35:1);for(const [col,capa,t] of triangulos(m,k.T,n===2))if(capa||que==='d1')k.b.face('solid',t.map(([u,v])=>P((u-m.w/2)*z,(que==='d1'?H*1.18:H-.05)-v*z,.012+capa*.01)),col)}
 yield
}
// Filas de lápidas en las caras de los osarios, sólo de cerca.
function* nichos(k,ed){
 const y=k.altura(...centro(ed.p))+.18,m=centro(ed.p)
 for(const [i,a] of ed.p.entries()){
  const q=ed.p[(i+1)%ed.p.length],e=borde(a,q),f=largo(desde(e,e.largo/2,1),m)>largo(desde(e,e.largo/2,-1),m)?e:borde(q,a);if(f.largo<5)continue
  for(let r=0;r<4;r++){k.paño(f,.15,f.largo-.15,y+.2+r*.6,.5,'#bdb8ac','solid',.03);for(let u=.2;u<f.largo-.7;u+=.62){const z=azar(u+a[0],r,i);if(z<.55)k.paño(f,u,u+.5,y+.24+r*.6,.42,z<.12?'#5d5f62':z<.35?'#f2f0e8':'#d8d2c2','solid',.045);if(z<.05)k.paño(f,u+.12,u+.36,y+.22+r*.6,.18,z<.025?'#c9475a':'#e0b33a','solid',.07)}}
  yield
 }
}
function* torreAntena(k){
 const [x,z,H]=antena,n=k.n,m=n===2?16:n?8:5,w=y=>2.6*(1-y/H)+.45,R=['#c0392f','#e6e4dc'],P=(i,y)=>{const s=w(y)/2;return [x+[-s,s,s,-s][i%4],y,z+[-s,-s,s,s][i%4]]}
 for(let j=0;j<m;j++){const a=H*j/m,b=H*(j+1)/m,c=rgb(R[(j*8/m|0)%2]);for(let i=0;i<4;i++){k.b.rod('solid',c,P(i,a),P(i,b),.11,.1,4);if(n){k.b.rod('solid',c,P(i,a),P(i+1,b),.05,.05,4);if(n===2){k.b.rod('solid',c,P(i+1,a),P(i,b),.05,.05,4);k.b.rod('solid',c,P(i,b),P(i+1,b),.05,.05,4)}}}if(j%4===3)yield}
 k.b.rod('solid',rgb('#c0392f'),[x,H,z],[x,H+5,z],.06,.03,4);k.b.box('solid',rgb('#b9b4a8'),x,.3,z,4,.7,4)
 if(n)for(const [y,a] of [[H*.72,.4],[H*.8,2.4],[H*.9,4.2]]){const s=w(y)/2+.6;k.b.rod('solid',rgb('#e4e4de'),[x+s*cos(a),y,z+s*sin(a)],[x+(s+.5)*cos(a),y,z+(s+.5)*sin(a)],.95,.85,n===2?12:6)}
 yield
}
// Lo que choca de colina.js/juegos.
export function juego(rect,x,z,a){for(const [s,o,w,d] of [[-2.9,0,1.7,1.7],[-.8,0,2.6,.9],[1.6,0,.2,1.9],[4.4,0,.2,1.9],[-3,4.4,1.8,.6],[2.6,4.4,1.8,.6]])rect(x+cos(a)*s-sin(a)*o,z+sin(a)*s+cos(a)*o,w,d,a)}
const aparato=(k,[x,z,f])=>{const P=(u,y,v)=>[x+u*cos(f)-v*sin(f),y,z+u*sin(f)+v*cos(f)],r=(c,a,b,g=.045)=>k.b.rod('solid',rgb(c),P(...a),P(...b),g,g,5);for(const u of [-2,0,2]){r('#e0a63a',[u,0,-.6],[u,2.1,-.6],.06);r('#e0a63a',[u,0,.6],[u,2.1,.6],.06);r('#3a5f8c',[u,2.05,-.6],[u,2.05,.6]);r('#3a5f8c',[u,.75,-.6],[u,.75,.6])}r('#3a5f8c',[-2,2.05,-.6],[2,2.05,-.6])}
export function murosInstitucionales(id,rect){
 S.murosInstitucionales(id,rect)
 for(const {p:[a,b],t} of tramos.get(id)??[])rect(...entre(a,b,.5),largo(a,b)+.05,/reja|malla/.test(t)?.16:.3,atan2(b[1]-a[1],b[0]-a[0]))
 for(const [x,z,f] of suyos.bancas.get(id)??[])rect(x,z,1.8,.6,f)
 for(const [x,z] of suyos.luces.get(id)??[])rect(x,z,.25,.25,0)
 // Torre del tobogán, columpio y bancas de cada juego (colina.js), y los parales del gimnasio.
 for(const [x,z,a] of suyos.juegos.get(id)??[])juego(rect,x,z,a)
 for(const [x,z,f] of suyos.gimnasios.get(id)??[])for(const u of [-2,0,2])for(const v of [-.6,.6])rect(x+u*cos(f)-v*sin(f),z+u*sin(f)+v*cos(f),.2,.2,f)
 if(celdaDe(centro(bomba.p))===id)for(const q of columnasDe(bomba.p))rect(...q,1.2,4.4,1.36)
 if(celdaDe(antena)===id)rect(antena[0],antena[1],4,4,0)
 for(const c of sitios)for(const e of c.extras){
  const f=borde(...e.p),m=entre(...e.p,.5),g=atan2(f.uz,f.ux);if(celdaDe(m)!==id)continue
  if(e.t==='entradaAzul'){const h=haciaCalle(e,c),G=atan2(h.uz,h.ux),L=h.largo;for(const [u,v] of [[-1.6,0],[L-3.2,L-1.8],[L-1.8,L]])rect(...desde(h,(u+v)/2),v-u,.8,G);rect(...desde(h,.1,-1.7),.12,3.4,G);rect(...desde(h,L+4.7,.1),7.6,.3,G)}
  if(e.t==='torreRedonda')rect(...m,8.2,8.2,PI/8)
  if(e.t==='granero'){const h=haciaCalle(e,c),G=atan2(h.uz,h.ux),L=h.largo,q=L*.62;rect(...desde(h,(q-2)/2),q-2,.3,G);rect(...desde(h,(q+.6+L)/2),L-q-.6,.3,G);rect(...e.molino,1.9,1.9,0)}
  if(e.t==='portada')for(const [u,v] of [[0,1.5],[f.largo-1.5,f.largo]])rect(...desde(f,(u+v)/2),v-u,1,g)
  if(e.t==='mallaAlta')rect(...m,f.largo,.16,g)
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id;if(!mias.has(id))return
 yield* dibujarConjunto(S,b,t,n,d,altura,T,mats)
 const k=equipo(b,altura,T,n,mats)
 if(n===2)for(const ed of edificios)if(ed.colegio==='renacer'&&ed.v==='ciego'&&celdaDe(centro(ed.p))===id)yield* nichos(k,ed)
 for(const {t:q,h,c,p} of tramos.get(id)??[]){
  if(!n)continue
  if(q==='reja'||q==='malla')reja(k,...p,h,c,{t:q})
  else muro(k,...p,h,q==='ladrillo'?'#a5624c':c,{m:n===2&&q!=='blanco'?LAD:'solid',remate:q==='blanco'?'#b5564a':'#6f463c'})
  yield
 }
 if(celdaDe(antena)===id)yield* torreAntena(k)
 for(const q of super_.get(id)??[])yield* tienda(k,q)
 if(celdaDe(centro(bomba.p))===id){gasolinera(k,bomba.p,'#e8e9e7','#d8a72c');if(n)yield* suelo(k,bomba.p.map((q,i)=>entre(q,centro(bomba.p),-.35)),.2,'#8d8b86','solid')}
 if(!n)return
 for(const [x,z,r,c] of suyos.discos.get(id)??[])yield* corona(k,[x,z],0,r,c==='#7d8a6a'?.226:.216,c,'solid')
 for(const [x,z] of suyos.luces.get(id)??[])farol(k,x,z,6)
 if(n<2)return
 for(const q of suyos.juegos.get(id)??[]){juegos(b,...q,T);yield}
 for(const q of suyos.gimnasios.get(id)??[])aparato(k,q)
 for(const q of suyos.bancas.get(id)??[])banca(k,...q)
}
