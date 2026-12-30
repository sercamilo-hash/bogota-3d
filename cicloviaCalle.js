// La calle en ciclovía: vallas y conos que cierran las bocacalles y separan los sentidos, cruces con guardianes, servicio
// social y policía, y los puestos del andén. Todo sale de reglas sobre las líneas de cicloviaRuta.js y lo que el juego ya
// sabe del sitio (espacio.js), por pedazos de calle cercanos al jugador; nunca está la red entera en memoria.
// Dos lotes: uno para lo quieto y otro para la gente, cuyos gestos vienen horneados en calle/cicloviaCalle.bin
// (source/cicloviaCalle.mjs). Medidas y colores, de la señalización que el IDRD estrenó en 2023 y los módulos de 2025.
import {calleCercana,bloqueo} from './espacio.js'
import {offsetPuente} from './viaductos.js'
import {offsetPaso,pasoDeRuta} from './desniveles.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
import {trazar} from './letrasTrazo.js'
// La raya de espera y qué cruces cuentan como uno solo: la misma regla que mueve a las bicicletas.
import {RETIRO,regulados,paso as pasoFlujo} from './cicloviaFlujo.js'
const {abs,atan2,ceil,cos,floor,hypot,max,min,round,sin,PI}=Math

// Gente de turno en cada tramo un domingo (IDRD, geojson oficial): guardianes, servidores sociales y policías.
export const TURNO={TRM01:[20,26,5],TRM02:[17,6,5],TRM03:[15,0,2],TRM04:[18,2,2],TRM05:[16,2,2],TRM06:[19,6,6],TRM07:[19,5,6],TRM08:[20,5,5],
 TRM09:[17,7,5],TRM10:[18,7,3],TRM11:[12,0,0],TRM12:[15,3,8],TRM13:[18,14,5],TRM14:[15,9,0],TRM15:[12,0,3],TRM16:[21,0,2]}
// Metros entre conos, entre avisos, entre grupos de puestos; largo del pedazo que se arma de una vez.
const CONO=9.3,AVISO=112,GRUPO=420,PEDAZO=48
// Puntos fijos de RecreoVía junto a la ruta: x, z, rumbo hacia el que mira la tarima y tramo.
export const RECREOVIA=[[1397.5,6002,-1.18,'TRM08'],[112,480,-PI/2,'TRM03']]
const hash=(...n)=>{let h=0x9e3779b1;for(const v of n){h=Math.imul(h^(round(v*10)|0),0x85ebca6b);h^=h>>>13}h=Math.imul(h,0xc2b2ae35);return (h^h>>>16)>>>0}
const texto=s=>{let h=0;for(let i=0;i<s.length;i++)h=Math.imul(h,31)+s.charCodeAt(i)|0;return h}

/** Altura de lo que se apoya en (x,z) mirando a lo largo de la vía `a`: puente, paso deprimido, calzada o andén. */
export function piso(altura,x,z,a,desnivel){
 const h=altura(x,z)
 if(desnivel!==undefined)return h+desnivel+.19
 const sobre=offsetPuente(x,z,a,NaN)
 if(sobre>.05)return h+sobre+.19
 const bajo=pasoDeRuta(x,z,a)
 if(bajo<-.05)return h+bajo+.19
 return h+(calleCercana(x,z)[0]<0?.19:.315)
}

// ---------------------------------------------------------------------------
// Punto y rumbo a `s` metros del comienzo de una línea.
const Q={x:0,z:0,u:0,v:0,ancho:0,desnivel:0}
function largos(l){
 if(l.s?.length)return l.s
 const p=l.p,n=p.length>>1,c=new Float32Array(n)
 for(let i=1;i<n;i++)c[i]=c[i-1]+hypot(p[2*i]-p[2*i-2],p[2*i+1]-p[2*i-1])
 return c
}
const juntos=new WeakMap(),grupos=l=>{let g=juntos.get(l);if(!g)juntos.set(l,g=regulados(l));return g}
const medidas=new WeakMap()
function medida(l){let m=medidas.get(l);if(!m)medidas.set(l,m=largos(l));return m}
export function punto(l,s,q=Q){
 const c=medida(l),p=l.p,n=c.length;let i=1
 let a=1,b=n-1;while(a<b){const m=(a+b)>>1;if(c[m]<s)a=m+1;else b=m}i=a
 const L=c[i]-c[i-1]||1,t=(s-c[i-1])/L,x=p[2*i-2],z=p[2*i-1]
 q.u=(p[2*i]-x)/L;q.v=(p[2*i+1]-z)/L;q.x=x+(p[2*i]-x)*t;q.z=z+(p[2*i+1]-z)*t
 q.ancho=l.anchos?min(l.anchos[i-1],l.anchos[i]):l.ancho||4;q.desnivel=l.desnivel?l.desnivel[i-1]+(l.desnivel[i]-l.desnivel[i-1])*t:0
 return q
}

// ---------------------------------------------------------------------------
// Qué hay a cada lado de la calzada. lado: 1 a la derecha del avance, -1 a la izquierda.
const via=(x,z)=>calleCercana(x,z)[0]
/** Borde de la calzada desde el eje: distancia al sardinel de ese lado, o null si no aparece en `tope`. */
function sardinel(x,z,nx,nz,desde,tope){
 for(let d=desde;d<=tope;d+=.4)if(via(x+nx*d,z+nz*d)>=-.02)return d
 return null
}
/** Franja sin carros después del sardinel: [desde,hasta] y si del otro lado hay otra calzada (separador). */
function franja(x,z,nx,nz,e,tope=12){
 let d=e+.3;for(;d<=e+tope;d+=.4)if(via(x+nx*d,z+nz*d)<-.1)return [e,d,true]
 return [e,d,false]
}
// ---------------------------------------------------------------------------
/** Lo que va en un pedazo [s0,s1) de una línea. Devuelve null si el sitio todavía no está cargado. */
export function planear(l,s0,s1,otras){const g=planeo(l,s0,s1,otras);for(;;){const r=g.next();if(r.done)return r.value}}
// Lo mismo en turnos cortos: cada `next` es a lo sumo una bocacalle, media raya de cruce o un sitio de puesto.
export function* planeo(l,s0,s1,otras=[]){
 const cosas=[],gente=[],cerradas=[],solidos=[],conos=[],cruces=l.cruces??[],n=medida(l).at(-1),q={x:0,z:0,u:0,v:0,ancho:0,desnivel:0}
 for(const s of [s0,(s0+s1)/2,min(n,s1)]){punto(l,s,q);if(bloqueo(q.x,q.z,1.5,null,false)===2)return null}
 const clave=texto(String(l.id??''))+round(l.p[0]),turno=TURNO[l.tramo?.id]??TURNO['TRM'+String(l.tramo?.id??'').padStart(2,'0')]??[17,6,4]
 const poner=(que,x,z,a,extra)=>{cosas.push({que,x,z,a,...extra});if(que==='cono')conos.push({x,z})}
 const mios=grupos(l),libre=(s,margen=0)=>!mios.some(g=>s>g.desde-RETIRO-margen&&s<g.hasta+RETIRO+margen)&&!cruces.some(c=>abs(c.s-s)<(c.ancho||8)/2+margen)
 // Donde dos ramales se juntan, lo de uno no puede quedar en el carril del otro.
 const ajena=(x,z,aire=.3)=>otras.some(o=>{
  if(o===l)return false
  const p=o.p;for(let i=2;i<p.length;i+=2){
   const a=p[i-2],b=p[i-1],dx=p[i]-a,dz=p[i+1]-b,r=(o.anchos?.[i>>1]??o.ancho??4)+aire
   if(x<min(a,p[i])-r||x>max(a,p[i])+r||z<min(b,p[i+1])-r||z>max(b,p[i+1])+r)continue
   const t=max(0,min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)));if(hypot(x-a-dx*t,z-b-dz*t)<r)return true
  }
  return false
 })
 // Conos sobre el eje, separando los sentidos, y cada tanto una valla de aviso en la misma fila.
 const cada=(l.ancho||4)<3.4?CONO*2:CONO
 for(let i=ceil(s0/cada);i*cada<s1;i++){
  const s=i*cada;if(s<4||s>n-4||!libre(s,4))continue
  punto(l,s,q);const h=hash(clave,i),a=atan2(q.u,-q.v),desnivel=q.desnivel
  if(q.ancho<2.6)orillar(s,q,h)
  // En lo angosto, nada en la mitad: con una valla ahí no caben dos bicicletas.
  if(q.ancho<2.4||ajena(q.x,q.z))continue
  if(i%round(AVISO/cada)===3&&q.ancho>=2.9){
   const k=[0,1,0,2][floor(i/round(AVISO/cada))&3]
   poner('valla'+k,q.x,q.z,a+(h%9-4)*.012,{desnivel});solidos.push(capsula(q.x,q.z,a,.55,.12))
  }else poner('cono',q.x+((h>>>4)%9-4)*.012,q.z+((h>>>8)%9-4)*.012,(h%628)/100,{desnivel})
 }
 // Donde se cierra un solo carril (el deprimido de la 26, junto a TransMilenio), los conos van por el lado abierto.
 function orillar(s,{x,z,u,v,ancho,desnivel},h){
  for(const m of [1,-1]){
   const X=x-v*m*(ancho+.3),Z=z+u*m*(ancho+.3)
   const x1=X-v*m*1.3,z1=Z+u*m*1.3;if(via(x1,z1)>-.3&&!(pasoDeRuta(x1,z1,atan2(u,-v),true)<-.5)||ajena(X,Z))continue
   poner('cono',X,Z,(h%628)/100,{desnivel})
  }
 }
 for(const c of cruces){
  if(c.s<s0||c.s>=s1)continue
  punto(l,c.s,q)
  const u=q.u,v=q.v,a=atan2(u,-v),ancho=c.ancho||8,h=hash(clave,c.s,7),lados=c.lados??3,semi=q.ancho
  if(!c.principal){const x=q.x,z=q.z;for(const lado of [1,-1])if(lados&(lado>0?1:2)){yield;bocacalle(c,x,z,u,v,ancho,lado,h,semi)}}
 }
 for(const g of mios)if((g.desde+g.hasta)/2>=s0&&(g.desde+g.hasta)/2<s1)for(const d of [-1,1]){yield;cruce(g,d,hash(clave,g.c.s,7))}
 for(const [s,d] of [[1.5,-1],[n-1.5,1]])if(s>=s0&&s<s1)punta(s,d)
 yield* puestos()
 for(const [x,z,a,tramo] of RECREOVIA){
  if(l.tramo?.id!==tramo)continue
  // Cada tarima es del pedazo de calle más cercano.
  punto(l,(s0+s1)/2,q);if(hypot(x-q.x,z-q.z)>90)continue
  let m=Infinity,donde=0;for(let s=max(0,s0-100);s<=min(n,s1+100);s+=8){punto(l,s,q);const d=hypot(x-q.x,z-q.z);if(d<m){m=d;donde=s}}
  if(m>75||donde<s0||donde>=s1)continue
  poner('recreovia',x,z,a);const C=cos(a),S=sin(a)
  for(const [i,j,I,J,r] of [[-3,.2,-3,.21,.5],[3,.2,3,.21,.5],[-1.6,1.25,1.6,1.25,1.15]])solidos.push({x:x+C*i-S*j,z:z+S*i+C*j,X:x+C*I-S*J,Z:z+S*I+C*J,r})
  gente.push({quien:1,x:x-S*.9+C*.3,z:z+C*.9+S*.3,a,gesto:4,alza:.53})
 }
 for(const g of gente)solidos.push({x:g.x,z:g.z,r:g.r??.28})
 return {cosas,gente,cerradas,solidos,conos}

 function capsula(x,z,a,l2,r){const X=cos(a)*l2,Z=sin(a)*l2;return {x:x-X,z:z-Z,X:x+X,Z:z+Z,r}}
 // Donde la ciclovía empieza o termina sin empalmar con otra: valla hacia los carros y conos a los lados, con paso para salir.
 function punta(s,d){
  punto(l,s,q);if(ajena(q.x,q.z,30)||via(q.x+q.u*d*6,q.z+q.v*d*6)>-.3)return
  const {x,z,u,v,desnivel}=q,w=q.ancho-.35,a=atan2(u*d,-v*d)
  poner('valla3',x,z,a,{desnivel});solidos.push(capsula(x,z,a,.62,.12))
  for(const o of w>3?[-w,-w*.55,w*.55,w]:[-w,w])poner('cono',x-v*o,z+u*o,o*9,{desnivel})
  cerradas.push({x,z,a,ancho:2*w,x0:x+v*w,z0:z-u*w,x1:x-v*w,z1:z+u*w,s,linea:l.id,nombre:'Punta'})
 }
 // Calle que llega por un lado: doble cinta de sardinel a sardinel, un par de vallas y conos.
 function bocacalle(c,x,z,u,v,ancho,lado,h,semi){
  const nx=-v*lado,nz=u*lado
  // Fuera del cruce se mide el perfil de la avenida: sardinel, y si al frente hay separador con otra calzada.
  let e=null,doble=false,hasta=0
  for(const k of [ancho/2+9,-ancho/2-9,ancho/2+15,-ancho/2-15]){
   const X=x+u*k,Z=z+v*k,d=sardinel(X,Z,nx,nz,max(1,semi*.6),semi+6)
   if(d===null)continue
   const f=franja(X,Z,nx,nz,d);e=d;doble=f[2];hasta=f[1];break
  }
  if(e===null)e=semi+.6
  // En el separador, a la mitad; en una calle, detrás de la cebra.
  for(const D of doble?[e+min(1.2,(hasta-e)/2)]:[e+7.2,e+5.4,e+3.4]){
   const X=x+nx*D,Z=z+nz*D
   let t0=null
   for(const k of [0,1.5,-1.5,3,-3,4.5,-4.5])if(via(X+u*k,Z+v*k)<-.25){t0=k;break}
   if(t0===null)continue
   let A=t0,B=t0;const tope=ancho/2+11
   while(A>-tope&&via(X+u*(A-.3),Z+v*(A-.3))<-.02)A-=.3
   while(B<tope&&via(X+u*(B+.3),Z+v*(B+.3))<-.02)B+=.3
   if(B-A<2||B-A>26||pisa(X+u*A,Z+v*A,X+u*B,Z+v*B,c.s))continue
   cerrar([[X+u*A,Z+v*A],[X+u*B,Z+v*B]],B-A,nx,nz,c,h,!doble)
   return
  }
  // Si llega tan sesgada o tan ancha que ahí no cabe, sobre la boca: una hilera que sigue el borde de la ruta.
  // En una avenida ancha la calle sesgada desemboca más adelante o más atrás: se busca otra vez con más holgura.
  for(const holgura of [4,17]){
   let hilera=[],L=0,mejor=null
   const listo=()=>{if(L>1.6){const [a,b]=hilera[hilera.length>>1],f=hypot(a-x,b-z);if(holgura<9)cerrar(hilera,L,nx,nz,c,h,false);if(!mejor||f<mejor.f)mejor={hilera,L,f}}hilera=[];L=0}
   for(let k=-ancho/2-holgura;k<=ancho/2+holgura;k+=.6){
    const s=c.s+k;if(s<0||s>n)continue
    punto(l,s,q);const d=(q.ancho+.75)*lado,X=q.x-q.v*d,Z=q.z+q.u*d
    if(via(X,Z)>-.02){listo();continue}
    const p=hilera.at(-1),t=p?hypot(X-p[0],Z-p[1]):0
    if(p&&t<.25)continue
    hilera.push([X,Z]);L+=t
   }
   listo()
   if(!mejor)continue
   if(holgura>9)cerrar(mejor.hilera,mejor.L,nx,nz,c,h,false)
   return
  }
 }
 // ¿La valla caería sobre la ruta? (donde la calle llega de lado y la línea dobla)
 function pisa(x,z,X,Z,s){
  for(let k=-45;k<=45;k+=3){
   if(s+k<0||s+k>n)continue
   punto(l,s+k,q);const t=max(0,min(1,((q.x-x)*(X-x)+(q.z-z)*(Z-z))/((X-x)**2+(Z-z)**2)))
   if(hypot(q.x-x-(X-x)*t,q.z-z-(Z-z)*t)<q.ancho+.25)return true
  }
  return false
 }
 // Puestos de la hilera cada 2,9 m, con una o dos vallas; entre uno y otro, doble cinta. Mira a quien llega por la calle.
 function cerrar(camino,L,nx,nz,c,h,cuidada){
  const mira=atan2(nx,-nz),nv=L>9?2:1,m=max(2,round((L-1)/2.9)),puestos=[]
  let k=1,hecho=0,largo=hypot(camino[1][0]-camino[0][0],camino[1][1]-camino[0][1])
  for(let i=0;i<=m;i++){
   const t=min(.45,L*.15)+(L-2*min(.45,L*.15))*i/m
   while(hecho+largo<t&&k<camino.length-1){hecho+=largo;k++;largo=hypot(camino[k][0]-camino[k-1][0],camino[k][1]-camino[k-1][1])}
   const f=min(1,(t-hecho)/(largo||1)),[a,b]=camino[k-1],[d,e]=camino[k],valla=L>3.4&&(nv===2?i===floor(m/3)||i===ceil(m*2/3):i===round(m/2))
   puestos.push([a+(d-a)*f,b+(e-b)*f,valla])
  }
  if(puestos.some(([x,z])=>ajena(x,z)))return
  let ant=null
  for(const [i,[x,z,valla]] of puestos.entries()){
   if(valla){poner('valla'+(i%2?3:4),x,z,mira);solidos.push(capsula(x,z,mira,.62,.12))}
   else poner('cono',x,z,(h+i*97)%628/100)
   if(ant){
    const dx=x-ant[0],dz=z-ant[1],d=hypot(dx,dz),r=ant[2]?.6:.1,o=valla?.6:.1
    const P=[ant[0]+dx/d*r,ant[1]+dz/d*r],R=[x-dx/d*o,z-dz/d*o]
    if(d>r+o+.2)for(const y of [.46,.84])poner('cinta',P[0],P[1],0,{X:R[0],Z:R[1],y})
    solidos.push({x:ant[0],z:ant[1],X:x,Z:z,r:.1})
   }
   ant=[x,z,valla]
  }
  const [x0,z0]=camino[0],[x1,z1]=camino.at(-1)
  const [xm,zm]=puestos[m>>1];cerradas.push({x:xm,z:zm,a:mira,ancho:L,x0,z0,x1,z1,s:c.s,linea:l.id,nombre:c.nombre})
  // Un servidor social o un guardián cuida las bocacalles anchas.
  if(L>6&&cuidada&&h%90<turno[0]+turno[1])gente.push({quien:h%3?3+(h>>>5)%2:(h>>>6)%3,x:x0+(x1-x0)*.3-nx*1.5,z:z0+(z1-z0)*.3-nz*1.5,a:mira,gesto:(h>>>7)%3?0:1})
 }
 // Cruce regulado: las bicicletas esperan detrás de la cinta mientras pasan los carros.
 function cruce({c,desde,hasta},d,h){
   const S=d>0?hasta+RETIRO:desde-RETIRO
   if(S<2||S>n-2)return
   punto(l,S,q)
   const X0=q.x,Z0=q.z,U=q.u,V=q.v,Nx=-V,Nz=U,mira=atan2(-U*d,V*d),semi=q.ancho,desnivel=q.desnivel
   const bordes=[1,-1].map(m=>sardinel(X0,Z0,Nx*m,Nz*m,.8,semi+3)),D=bordes.map(b=>min(semi-.3,(b??semi)-.45))
   // Lo que no es la raya va arriba del sardinel: en la calzada estorbaría a las bicicletas que pasan.
   const orilla=(m,aire)=>{const b=bordes[m>0?0:1];if(b===null)return null;const o=(b+aire)*m,x=X0+Nx*o,z=Z0+Nz*o;return via(x,z)>0&&!bloqueo(x,z,.3,null,false)?o:null}
   const P=[[D[0],'cono'],[0,'cono'],[-D[1],'cono']]
   for(const [o,que] of P)poner(que,X0+Nx*o,Z0+Nz*o,h%628/100,{desnivel})
   // La cinta que se abre y se cierra está del lado por donde llegan las bicicletas: van por su derecha.
   const llega=d>0?-1:1,o=llega>0?D[0]:-D[1]
   for(const y of [.46,.84])poner('cinta',X0+Nx*.1*llega,Z0+Nz*.1*llega,0,{X:X0+Nx*(o-.1*llega),Z:Z0+Nz*(o-.1*llega),y,cruce:c,desnivel})
   // Del lado contrario salen; ahí va la valla que recuerda el horario, sobre el andén.
   const w=orilla(-llega,.8)
   if(w!==null){const f=X0+Nx*w+U*d*1.4,g=Z0+Nz*w+V*d*1.4;if(via(f,g)>.2){poner('valla'+(d>0?[5,1][h>>>4&1]:[1,2,0][(h>>>6)%3]),f,g,atan2(U*d,-V*d));solidos.push(capsula(f,g,mira,.62,.12))}}
   // Gente: el guardián en el eje, detrás del cono, con la paleta; servicio social y policía en las orillas.
   const suerte=(h>>>(d>0?3:9))%100,frente=atan2(U*d,-V*d),e=orilla(llega,.4),f=orilla(-llega,.35)
   gente.push({quien:suerte%3,x:X0-U*d*.75,z:Z0-V*d*.75,a:frente,cruce:c,desnivel,r:.16})
   if(turno[1]&&e!==null&&suerte<30+turno[1]*4)gente.push({quien:3+suerte%2,x:X0+Nx*e-U*d*.5,z:Z0+Nz*e-V*d*.5,a:frente,cruce:c})
   if(d>0&&f!==null&&suerte<turno[2]*14)gente.push({quien:7,x:X0+Nx*f-U*d*.6,z:Z0+Nz*f-V*d*.6,a:mira+.5,gesto:1})
 }
 // Módulos de venta y mecánicos: andén ancho o separador, dejando paso a pie, en grupos.
 function* puestos(){
  for(let g=floor(s0/GRUPO);g*GRUPO<s1;g++){
   const h=hash(clave,g,3),centro=(g+.25+(h%50)/100)*GRUPO,cuantos=2+(h>>>9)%3,lados=h&64?[1,-1]:[-1,1]
   if(centro<s0||centro>=s1)continue
   for(const lado of lados){
    let puestos=0,ultimo=-9
    for(let s=centro-24;s<centro+24&&puestos<cuantos;s+=1){
     yield
     if(s-ultimo<3.4||s<6||s>n-6||!libre(s,4))continue
     punto(l,s,q)
     if(abs(q.desnivel)>.4)continue
     const u=q.u,v=q.v,semi=q.ancho,nx=-v*lado,nz=u*lado,e=sardinel(q.x,q.z,nx,nz,max(1,semi*.6),semi+5);if(e===null)continue
     const [,hasta,doble]=franja(q.x,q.z,nx,nz,e,8);if(hasta-e<(doble?2.9:4.6))continue
     const d=e+(doble?(hasta-e)/2:1.55),x=q.x+nx*d,z=q.z+nz*d
     let cabe=true
     for(let m=0;m<25&&cabe;m++){const i=((m*7)%5-2)*.58,j=(floor(m/5)-2)*.55,X=x+u*i+nx*j,Z=z+v*i+nz*j;if(via(X,Z)<.1||bloqueo(X,Z,.32,null,false))cabe=false}
     // En el andén, por detrás debe caber quien camina.
     if(cabe&&!doble)for(const i of [-1.2,0,1.2])if(bloqueo(x+u*i+nx*2.1,z+v*i+nz*2.1,.5,null,false)){cabe=false;break}
     if(!cabe)continue
     // El mostrador mira a la calzada.
     const mira=atan2(-nx,nz),k=hash(clave,g,puestos,5),tipo=puestos===1&&h%2?2:['0','0','1','3','1'][k%5]
     poner('puesto'+tipo,x,z,mira);ultimo=s;puestos++
     solidos.push(capsula(x,z,mira,.75,.75))
     const atras=tipo==2?-.2:.02,al=tipo==2?1.05:(k>>>4)%5*.1-.2
     gente.push(tipo==2?{quien:6,x:x+cos(mira)*1.35,z:z+sin(mira)*1.35,a:mira-1.2,gesto:4}:{quien:5+(k>>>3)%2,x:x-sin(mira)*atras+cos(mira)*al,z:z+cos(mira)*atras+sin(mira)*al,a:mira,gesto:4})
    }
    if(puestos)break
   }
  }
 }
}

// ---------------------------------------------------------------------------
// Lámina de avisos: 1024×512, dibujada con trazos. La esquina de abajo a la derecha es blanca, para lo que va de color liso.
const LA=1024,LB=512,BLANCO=[1020/LA,508/LB]
const VALLAS=[['derecha',1.15,.8],['guardian',1.15,.8],['despacio',1.15,.8],['cerrada',1.15,.8],['nocarros',.85,.92],['horario',1.15,.8]]
const celda=i=>[(i%4)*256,floor(i/4)*200,256,i===4?200:178]
const FALDON=[512,200,256,128],CENEFA=[512,330,256,38],CENEFA2=[768,330,256,38],FALDON2=[768,200,256,128],CINTA=[0,404,512,14],CENEFA3=[512,372,256,38],CENEFA4=[768,372,248,38],FALDON3=[0,424,184,84],ARCO=[192,424,512,64]
function* lamina(T,telefono){
 const escala=telefono?.5:1,c=document.createElement('canvas');c.width=LA*escala;c.height=LB*escala
 yield
 const k=c.getContext('2d',{willReadFrequently:true});k.scale(escala,escala);k.fillStyle='#fff';k.fillRect(0,0,LA,LB)
 const letra=(t,x,y,em,color,op={},eje=0,angosto=1)=>{
  const {ancho,piezas}=trazar(t,em,op);k.fillStyle=color;k.beginPath()
  const x0=eje?x-ancho*angosto/2:x
  for(const p of piezas){p.forEach(([a,b],i)=>k[i?'lineTo':'moveTo'](x0+a*angosto,y-b));k.closePath()}
  k.fill('nonzero')
 }
 const redondo=(x,y,w,h,r,color)=>{k.fillStyle=color;k.beginPath();k.roundRect(x,y,w,h,r);k.fill()}
 // El nombre: letra ancha de trazo parejo, como en las vallas.
 const nombre=(cx,y,ancho)=>{
  const h=ancho*.118,g=h*.24,w=(ancho-7*h*.22)/7.35;k.strokeStyle='#17181a';k.lineWidth=g;k.lineJoin='round';k.lineCap='butt';let x=cx-ancho/2+g/2
  const t=(...p)=>{k.beginPath();p.forEach(([a,b],i)=>k[i?'lineTo':'moveTo'](x+a*W,y-b*(h-g)));k.stroke()};let W=w-g*.4
  const a=h*.22+w
  t([1,1],[.1,1],[0,.85],[0,.15],[.1,0],[1,0]);x+=a
  W=.001;t([0,-.15],[0,1.15]);x+=a*.36;W=w-g*.4
  t([1,1],[.1,1],[0,.85],[0,.15],[.1,0],[1,0]);x+=a
  t([0,1.15],[0,0],[1,0]);x+=a
  t([.1,1],[.9,1],[1,.85],[1,.15],[.9,0],[.1,0],[0,.15],[0,.85],[.1,1],[.2,1]);x+=a
  t([0,1.15],[.5,0],[1,1.15]);x+=a
  W=.001;t([0,-.15],[0,1.15]);k.beginPath();k.moveTo(x-g*.2,y-h*1.08);k.lineTo(x+g*1.3,y-h*1.36);k.lineWidth=g*.8;k.stroke();k.lineWidth=g;x+=a*.36;W=w-g*.4
  t([0,-.15],[0,.8],[.15,1],[.85,1],[1,.8],[1,-.15]);k.lineWidth=g*.85;t([0,.42],[1,.42])
 }
 const bici=(x,y,r,color,g)=>{k.strokeStyle=color;k.lineWidth=g;k.beginPath();k.arc(x-r*1.5,y,r,0,7);k.moveTo(x+r*2.5,y);k.arc(x+r*1.5,y,r,0,7);k.stroke()
  k.beginPath();k.moveTo(x-r*1.5,y);k.lineTo(x-r*.7,y-r*1.35);k.lineTo(x+r*1.05,y-r*1.35);k.lineTo(x,y);k.closePath();k.moveTo(x-r*.9,y-r*1.7);k.lineTo(x,y);k.moveTo(x-r*1.25,y-r*1.75);k.lineTo(x-r*.5,y-r*1.75);k.moveTo(x+r*1.5,y);k.lineTo(x+r*.95,y-r*1.9);k.lineTo(x+r*1.5,y-r*1.95);k.stroke()}
 const carro=(x,y,w,color)=>{k.fillStyle=color;k.beginPath();k.moveTo(x-w/2,y);k.lineTo(x-w/2,y-w*.2);k.lineTo(x-w*.34,y-w*.25);k.lineTo(x-w*.22,y-w*.45);k.lineTo(x+w*.2,y-w*.45);k.lineTo(x+w*.34,y-w*.25);k.lineTo(x+w/2,y-w*.2);k.lineTo(x+w/2,y);k.closePath();k.fill();k.beginPath();k.arc(x-w*.27,y,w*.1,0,7);k.arc(x+w*.27,y,w*.1,0,7);k.fill()}
 const prohibido=(x,y,r)=>{k.strokeStyle='#c8202b';k.lineWidth=r*.2;k.fillStyle='#fff';k.beginPath();k.arc(x,y,r,0,7);k.fill();k.stroke()}
 const raya=(x,y,r)=>{k.strokeStyle='#c8202b';k.lineWidth=r*.18;k.beginPath();k.moveTo(x-r*.68,y-r*.68);k.lineTo(x+r*.68,y+r*.68);k.stroke()}
 for(const [i,[que]] of VALLAS.entries()){
  yield
  const [x,y,w,h]=celda(i),b=h*.8,m=x+w/2
  k.fillStyle='#8a6a12';k.fillRect(x,y,w,h)
  k.save();k.beginPath();k.rect(x,y,w,h);k.clip()
  k.fillStyle='#f3b41b';k.fillRect(x,y,w,h);k.fillStyle='#f4f3ee';k.fillRect(x,y+b,w,h-b);k.restore()
  k.strokeStyle='#fbf3d8';k.lineWidth=2;k.beginPath();k.roundRect(x+6,y+6,w-12,b-10,12);k.stroke()
  letra('DOMINGOS Y FESTIVOS',m,y+b+(h-b)*.47,11,'#2a2a2a',{negrita:true},1);letra('DE 7:00 AM A 2:00 PM',m,y+b+(h-b)*.86,11,'#2a2a2a',{negrita:true},1)
  if(que==='derecha'){nombre(m,y+40,150);letra('TRANSITE POR',x+22,y+80,20,'#1c1c1c',{negrita:true});letra('SU DERECHA',x+22,y+106,20,'#1c1c1c',{negrita:true})
   k.strokeStyle='#1c1c1c';k.lineWidth=9;k.beginPath();k.moveTo(x+214,y+124);k.lineTo(x+214,y+80);k.stroke();k.fillStyle='#1c1c1c';k.beginPath();k.moveTo(x+214,y+58);k.lineTo(x+230,y+84);k.lineTo(x+198,y+84);k.fill()}
  if(que==='guardian'){
   k.save();k.beginPath();k.moveTo(x+166,y+8);k.lineTo(x+248,y+8);k.lineTo(x+248,y+b-6);k.lineTo(x+128,y+b-6);k.closePath();k.clip()
   k.fillStyle='#5db6e6';k.fillRect(x+100,y,156,b);k.fillStyle='#3f9a56';k.beginPath();k.moveTo(x+110,y+112);k.lineTo(x+160,y+62);k.lineTo(x+200,y+96);k.lineTo(x+236,y+56);k.lineTo(x+262,y+112);k.fill()
   k.fillStyle='#1d4f8c';for(const [a,t,e] of [[150,82,12],[166,92,16],[186,70,10],[200,86,16],[220,76,9],[234,90,16]])k.fillRect(x+a,y+t,e,60);k.fillStyle='#8b8f92';k.fillRect(x+100,y+112,156,40);k.restore()
   prohibido(x+226,y+30,15);letra('20',x+226,y+35,16,'#1c1c1c',{negrita:true},1);bici(x+192,y+122,9,'#15202c',2.4)
   nombre(x+84,y+36,132);letra('EL GUARDIÁN DE',x+16,y+70,14,'#1c1c1c',{negrita:true});letra('CICLOVÍA ESTÁ',x+16,y+89,14,'#1c1c1c',{negrita:true});letra('PARA AYUDARTE',x+16,y+108,14,'#1c1c1c',{negrita:true},0,.86)}
  if(que==='despacio'){nombre(m,y+40,150);prohibido(x+60,y+92,30);letra('20',x+60,y+102,30,'#1c1c1c',{negrita:true},1);letra('MÁXIMO',x+108,y+88,19,'#1c1c1c',{negrita:true});letra('20 KM/H',x+108,y+114,19,'#1c1c1c',{negrita:true})}
  if(que==='cerrada'){nombre(m,y+40,150);letra('VÍA CERRADA',m,y+86,25,'#1c1c1c',{negrita:true},1);letra('PASO DE CICLISTAS Y PEATONES',m,y+116,12,'#1c1c1c',{negrita:true},1,.95)}
  if(que==='nocarros'){nombre(m,y+36,140);prohibido(m,y+98,44);carro(m,y+112,56,'#1c1c1c');raya(m,y+98,44)}
  if(que==='horario'){nombre(m,y+40,150);redondo(x+30,y+56,64,76,8,'#1f6b45');redondo(x+36,y+62,52,48,4,'#fff');bici(x+62,y+96,8,'#1c1c1c',2.6);letra('CRUCE',x+108,y+84,20,'#1c1c1c',{negrita:true});letra('CONTROLADO',x+108,y+110,17,'#1c1c1c',{negrita:true},0,.95)}
 }
 yield
 // Faldones y cenefas de los módulos. Amarillo con punta naranja y una espiga clara; blanco de los viejos.
 const modulo=([x,y,w,h],alto)=>{k.fillStyle='#f7cf22';k.fillRect(x,y,w,h);k.fillStyle='#f29a26';k.beginPath();k.moveTo(x,y);k.lineTo(x+w*.4,y);k.lineTo(x+w*.24,y+h);k.lineTo(x,y+h);k.fill();k.fillStyle='#fdf6df';k.beginPath();k.moveTo(x+w*.4,y);k.lineTo(x+w*.45,y);k.lineTo(x+w*.36,y+h*.5);k.lineTo(x+w*.4,y+h*.5);k.lineTo(x+w*.24,y+h);k.lineTo(x+w*.31,y+h*.56);k.lineTo(x+w*.27,y+h*.56);k.fill()}
 modulo(FALDON);nombre(FALDON[0]+172,FALDON[1]+56,128);letra('ALIMENTOS Y BEBIDAS',FALDON[0]+172,FALDON[1]+86,12,'#1c1c1c',{negrita:true},1)
 modulo(CENEFA);letra('ALIMENTOS Y BEBIDAS',CENEFA[0]+168,CENEFA[1]+26,15,'#1c1c1c',{negrita:true},1,.95)
 yield
 {const [x,y,w,h]=FALDON2;k.fillStyle='#f1f0ea';k.fillRect(x,y,w,h);k.fillStyle='#e8762c';for(const [a,b,r] of [[42,64,24],[66,84,18]]){k.beginPath();k.arc(x+a,y+b,r,0,7);k.fill()}k.fillStyle='#f7b45a';k.beginPath();k.arc(x+42,y+64,17,0,7);k.fill();k.strokeStyle='#e8762c';k.lineWidth=2;for(let i=0;i<4;i++){const a=i*PI/4;k.beginPath();k.moveTo(x+42-17*cos(a),y+64-17*sin(a));k.lineTo(x+42+17*cos(a),y+64+17*sin(a));k.stroke()}letra('JUGO DE NARANJA',x+164,y+52,16,'#c4501a',{negrita:true},1,.95);letra('SALPICÓN · FRUTA',x+164,y+80,15,'#2f7a3a',{negrita:true},1,.95);letra('MANDARINA',x+164,y+104,13,'#c4501a',{negrita:true},1)}
 {const [x,y,w,h]=CENEFA2;k.fillStyle='#b8242c';k.fillRect(x,y,w,h);letra('TALLER · DESPINCHE',x+w/2,y+26,17,'#fff',{negrita:true},1)}
 {const [x,y,w,h]=CENEFA3;k.fillStyle='#f1f0ea';k.fillRect(x,y,w,h);letra('FRUTA Y JUGOS',x+w/2,y+26,17,'#2f7a3a',{negrita:true},1)}
 {const [x,y,w,h]=CENEFA4;k.fillStyle='#1f6fb5';k.fillRect(x,y,w,h);letra('HIDRATACIÓN',x+w/2,y+27,18,'#fff',{negrita:true},1)}
 {const [x,y,w,h]=FALDON3;k.fillStyle='#1f6fb5';k.fillRect(x,y,w,h);k.fillStyle='#8fd0f2';k.beginPath();k.moveTo(x+34,y+12);k.bezierCurveTo(x+66,y+48,x+52,y+72,x+34,y+72);k.bezierCurveTo(x+16,y+72,x+2,y+48,x+34,y+12);k.fill();letra('AGUA',x+116,y+44,30,'#fff',{negrita:true},1);letra('PARA LA RUTA',x+116,y+66,12,'#fff',{negrita:true},1)}
 {const [x,y,w,h]=ARCO;k.fillStyle='#c4202a';k.fillRect(x,y,w,h);letra('BIENVENIDOS A LA RECREOVÍA',x+w/2,y+44,30,'#fff',{negrita:true},1,.94)}
 {const [x,y,w,h]=CINTA;k.fillStyle='#ffd91c';k.fillRect(x,y,w,h);k.fillStyle='#efa92a';for(let i=0;i<8;i++){const a=x+8+i*64;k.fillRect(a,y+4,20,2);k.fillRect(a,y+8,14,2);k.beginPath();k.arc(a+36,y+7,4,0,7);k.fill()}}
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=telefono?2:8;m.flipY=false
 if(telefono)m.onUpdate=()=>{m.onUpdate=null;c.width=c.height=0;m.source.data={width:LA/2,height:LB/2}}
 return m
}

// ---------------------------------------------------------------------------
// Piezas. Origen en el piso; x a lo ancho, el frente hacia -z (rumbo 0), y arriba.
function taller(T){
 const C=new T.Color(),M=new T.Matrix4(),qt=new T.Quaternion(),E=new T.Euler(),V=(x,y,z)=>new T.Vector3(x,y,z),UNO=V(1,1,1),Y=V(0,1,0)
 let piezas=[]
 const tinte=(g,c)=>{C.setHex(c);const n=g.attributes.position.count,a=new Uint8Array(n*4);for(let i=0;i<n;i++)a.set([round(C.r*255),round(C.g*255),round(C.b*255),255],i*4);g.setAttribute('color',new T.BufferAttribute(a,4,true));return g}
 const agregar=(g,c,uv)=>{if(g.index)g=g.toNonIndexed();const n=g.attributes.position.count;if(!uv){const u=new Float32Array(n*2);for(let i=0;i<n;i++)u.set(BLANCO,i*2);g.setAttribute('uv',new T.BufferAttribute(u,2))}piezas.push(tinte(g,c));return g}
 const poner=(g,c,x,y,z,rx=0,ry=0,rz=0)=>agregar(g.applyMatrix4(M.compose(V(x,y,z),qt.setFromEuler(E.set(rx,ry,rz,'YXZ')),UNO)),c)
 const caja=(c,x,y,z,w,h,d,rx,ry,rz)=>poner(new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz)
 const tubo=(c,x,y,z,r,h,n=8,arriba=r,rx,ry,rz,abierto=false)=>poner(new T.CylinderGeometry(arriba,r,h,n,1,abierto),c,x,y,z,rx,ry,rz)
 const bola=(c,x,y,z,r,n=7,m=5)=>poner(new T.SphereGeometry(r,n,m),c,x,y,z)
 const barra=(c,a,b,r,n=5)=>{const A=V(...a),d=V(...b).sub(A),l=d.length(),g=new T.CylinderGeometry(r,r,l,n,1,true);g.applyQuaternion(qt.setFromUnitVectors(Y,d.normalize()));const m=V(...a).add(V(...b)).multiplyScalar(.5);g.translate(m.x,m.y,m.z);return agregar(g,c)}
 // Cuadrilátero con un recorte de la lámina; esquinas desde abajo a la izquierda (visto de frente), contra el reloj.
 const cartel=(r,p,c=0xffffff)=>{
  const [x,y,w,h]=r,g=new T.BufferGeometry(),u0=(x+1)/LA,u1=(x+w-1)/LA,v0=(y+1)/LB,v1=(y+h-1)/LB
  g.setAttribute('position',new T.Float32BufferAttribute([p[0],p[1],p[2],p[0],p[2],p[3]].flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute([u0,v1,u1,v1,u1,v0,u0,v1,u1,v0,u0,v0],2));g.computeVertexNormals();return agregar(g,c,true)
 }
 const paño=(c,...p)=>{const g=new T.BufferGeometry(),t=[];for(let i=1;i<p.length-1;i++)t.push(p[0],p[i],p[i+1]);g.setAttribute('position',new T.Float32BufferAttribute(t.flat(),3));g.computeVertexNormals();return agregar(g,c)}
 const listo=()=>{const g=mergeGeometries(piezas);for(const p of piezas)p.dispose();piezas=[];return g}
 return {T,V,caja,tubo,bola,barra,cartel,paño,listo,agregar,poner}
}
const NEGRO=0x17181b,LIMON=0x8fe81f
function cono(o,n){
 o.caja(NEGRO,0,.02,0,.37,.04,.37)
 const R=y=>.135-(y-.04)*.118,franjas=[[.04,.30,LIMON],[.30,.42,0xf3f4f0],[.42,.51,LIMON],[.51,.62,0xf3f4f0],[.62,.70,LIMON],[.70,.79,0xf3f4f0],[.79,.9,LIMON]]
 if(n<8){for(const [a,b,c] of [[.04,.32,LIMON],[.32,.75,0xd0f0a0],[.75,.9,LIMON]])o.tubo(c,0,(a+b)/2,0,R(a),b-a,n,R(b),0,0,0,true);return}
 for(const [a,b,c] of franjas)o.tubo(c,0,(a+b)/2,0,R(a),b-a,n,R(b),0,0,0,true)
 o.tubo(NEGRO,0,.899,0,R(.9),.004,n)
}
// Marco de tubo negro: U invertida cuyos extremos se doblan hacia atrás y hacen de patín.
function valla(o,i,cerca){
 const [,w,h]=VALLAS[i],W=w/2+.075,H=1.08,r=.019,n=cerca?7:3,z=0
 for(const l of [-1,1]){
  const x=l*W,pie=l>0?.55:-.55
  o.barra(NEGRO,[x*1.03,.1,z],[x,H-.09,z],r,n);o.barra(NEGRO,[x,H-.09,z],[x-l*.09,H,z],r,n)
  o.barra(NEGRO,[x*1.03,.1,z],[x*1.03,.022,z+.08*Math.sign(pie)],r,n);o.barra(NEGRO,[x*1.03,.022,z+.08*Math.sign(pie)],[x*1.03,.022,z+pie],r,n)
  if(cerca){o.caja(NEGRO,l*w*.27,H-.04,0,.07,.1,.012);for(const k of [-1,1])o.tubo(0xb9b9b4,l*w*.27+k*.018,H-.075,0,.006,.022,6,.006,PI/2)}
 }
 o.barra(NEGRO,[-W+.09,H,z],[W-.09,H,z],r,n)
 // Tablero de esquinas recortadas, impreso por las dos caras.
 const y1=H-.075,y0=y1-h,k=cerca?.07:0,cel=celda(i)
 for(const s of [-1,1]){
  const Z=s*.004,p=(x,y)=>[-s*x*-1,y,Z]
  if(!k){o.cartel(cel,s<0?[[w/2,y0,Z],[-w/2,y0,Z],[-w/2,y1,Z],[w/2,y1,Z]]:[[-w/2,y0,Z],[w/2,y0,Z],[w/2,y1,Z],[-w/2,y1,Z]]);continue}
  const c=[],r=.075;for(const [cx,cy,a] of [[w/2-r,y0+r,-90],[w/2-r,y1-r,0],[-w/2+r,y1-r,90],[-w/2+r,y0+r,180]])for(let j=0;j<=3;j++){const t=(a+j*30)*PI/180;c.push([cx+r*cos(t),cy+r*sin(t)])}
  const pos=[],uv=[];for(let j=1;j<c.length-1;j++)for(const q of s>0?[c[0],c[j],c[j+1]]:[c[0],c[j+1],c[j]]){pos.push(q[0],q[1],Z);const f=(q[0]/w)*(s>0?1:-1)+.5;uv.push((cel[0]+1+f*(cel[2]-2))/LA,(cel[1]+1+(y1-q[1])/h*(cel[3]-2))/LB)}
  const g=new o.T.BufferGeometry();g.setAttribute('position',new o.T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new o.T.Float32BufferAttribute(uv,2));g.computeVertexNormals();o.agregar(g,0xffffff,true)
 }
}
// Cinta de un metro en x que cuelga; se estira entre sus dos puntas. Lleva 4 repeticiones del impreso.
function cinta(o,n){
 const f=t=>-.09*(1-(2*t-1)**2),A=.036
 for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,[x,y,w,h]=CINTA;o.cartel([x+(i%2)*w/2,y,w/2,h],[[a,f(a)-A,0],[b,f(b)-A,0],[b,f(b)+A,0],[a,f(a)+A,0]])}
}
// Carpa de punta 2×2: cuatro patas, cenefa, techo y paredes con franja negra.
function carpa(o,tela,cenefa,cerca,paredes=true){
 const W=1.02,I=.94,H=2.12,C=.3,P=2.92,n=cerca?6:3,blanco=0xe9e8e3
 for(const x of [-W,W])for(const z of [-W,W])o.barra(0xd9dadb,[x*.985,-.12,z*.985],[x*.985,H+C-.03,z*.985],.02,n)
 const e=[[-W,-W],[W,-W],[W,W],[-W,W]],q=[[-.34,-.34],[.34,-.34],[.34,.34],[-.34,.34]]
 for(let i=0;i<4;i++){
  const [a,b]=e[i],[c,d]=e[(i+1)%4],[f,g]=q[i],[h,j]=q[(i+1)%4]
  // El techo cae en curva: tendido abajo y empinado hacia la punta.
  o.paño(tela,[c,H+C,d],[a,H+C,b],[f,H+C+.26,g],[h,H+C+.26,j]);o.paño(tela,[h,H+C+.26,j],[f,H+C+.26,g],[0,P,0])
  o.cartel(cenefa,[[c,H,d],[a,H,b],[a,H+C,b],[c,H+C,d]])
  // Por dentro la cenefa es tela lisa: el letrero no se lee al revés.
  const m=.985;o.paño(tela,[a*m,H,b*m],[c*m,H,d*m],[c*m,H+C,d*m],[a*m,H+C,b*m])
 }
 if(cerca)for(const [a,b] of [[[-W,H+.05,-I],[W,H+.32,-I]],[[-W,H+.32,-I],[W,H+.05,-I]],[[-W,H+.05,I],[W,H+.32,I]],[[-W,H+.32,I],[W,H+.05,I]],[[-I,H+.05,-W],[-I,H+.32,W]],[[I,H+.05,-W],[I,H+.32,W]]])o.barra(0xaeb0b2,a,b,.009,4)
 if(!paredes)return
 const muro=(a,b)=>{const p=(t,y)=>[a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t];o.paño(blanco,p(0,.12),p(1,.12),p(1,1.62),p(0,1.62));o.paño(0x202226,p(0,1.62),p(1,1.62),p(1,1.86),p(0,1.86));o.paño(blanco,p(0,1.86),p(1,1.86),p(1,H+.04),p(0,H+.04))}
 muro([W*.97,W*.97],[-W*.97,W*.97]);muro([-W*.97,W*.97],[-W*.97,-W*.2]);muro([W*.97,-W*.2],[W*.97,W*.97])
}
const azar=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
function mostrador(o,rec,color,cerca){
 const w=.93,z=-.92,d=.52,y=.9
 o.cartel(rec,[[w,0,z],[-w,0,z],[-w,y,z],[w,y,z]])
 for(const l of [-1,1])o.paño(color,[l*w,-.08,z],[l*w,-.08,z+d],[l*w,y,z+d],[l*w,y,z])
 o.caja(0xf0efe9,0,y+.012,z+d/2,2*w+.04,.03,d+.04)
}
function botellas(o,x,y,z,n,c,tapa,cerca){for(let i=0;i<n;i++){o.tubo(c,x+i*.085,y+.09,z,.031,.18,cerca?8:4);if(cerca){o.tubo(c,x+i*.085,y+.2,z,.03,.05,8,.013);o.tubo(tapa,x+i*.085,y+.232,z,.014,.02,6)}}}
function naranjas(o,x,y,z,nx,nz,r,c,s){const f=azar(s);for(let h=0;h<2;h++)for(let i=0;i<nx-h;i++)for(let j=0;j<nz-h;j++)o.bola(c[floor(f()*c.length)],x+(i+h/2)*r*1.95,y+r+h*r*1.5,z+(j+h/2)*r*1.95,r,6,4)}
// Prensa de palanca para naranjas.
function prensa(o,x,y,z){o.tubo(0x9da2a6,x,y+.015,z,.1,.03,10);o.barra(0x8d9296,[x,y,z+.07],[x,y+.46,z+.07],.018,7);o.tubo(0xb7bbbe,x,y+.2,z,.055,.06,10,.07);o.tubo(0xb7bbbe,x,y+.33,z,.05,.06,10,.03);o.barra(0x8d9296,[x,y+.46,z+.07],[x,y+.44,z-.02],.016,6);o.barra(0x2b2c2e,[x,y+.46,z+.07],[x+.2,y+.7,z-.02],.013,6);o.bola(0xb42025,x+.2,y+.71,z-.02,.024)}
function vasos(o,x,y,z,n,c){for(let i=0;i<n;i++){const X=x+(i%4)*.1,Z=z+floor(i/4)*.1;o.tubo(c,X,y+.06,Z,.03,.12,8,.039);o.tubo(0xf6f6f2,X,y+.122,Z,.04,.006,8)}}
function* puesto(o,tipo,cerca){
 const Y=.93
 if(tipo===0){
  // Módulo amarillo de alimentos y bebidas.
  carpa(o,0xf5cb1e,CENEFA,cerca);mostrador(o,FALDON,0xf7cf22,cerca)
  yield
  if(cerca){botellas(o,-.78,Y,-.72,4,0xb9d8e6,0x2f6bc4,1);botellas(o,-.78,Y,-.6,4,0x3b1c14,0xc7322c,1);prensa(o,.08,Y,-.62);naranjas(o,.4,Y,-.8,5,3,.04,[0xf0891c,0xea7d17,0xf39a2c],7);vasos(o,-.36,Y,-.78,4,0xf2a43a);yield
   o.caja(0x2f6bc4,.55,.2,.35,.6,.4,.4);o.caja(0xf3f3ef,.55,.42,.35,.62,.05,.42)}
 }else if(tipo===1){
  // Carpa blanca de los módulos viejos: fruta picada, salpicón y jugos, con canastas de naranja.
  carpa(o,0xecebe6,CENEFA3,cerca,false);mostrador(o,FALDON2,0xf1f0ea,cerca)
  yield
  if(cerca){naranjas(o,-.8,Y,-.82,5,4,.042,[0xf0891c,0xea7d17,0xf39a2c],3);vasos(o,-.3,Y,-.8,8,0xe0503c);vasos(o,.14,Y,-.8,4,0xf2c33a);prensa(o,.68,Y,-.62);yield
   for(const [x,c] of [[.3,0xd8433a],[.46,0xf2a43a]]){o.tubo(0xcfe0e4,x,Y+.12,-.55,.07,.24,10);o.tubo(c,x,Y+.1,-.55,.072,.18,10);o.tubo(0xf3f3ef,x,Y+.25,-.55,.074,.02,10)}
   for(const [x,z] of [[-.62,.2],[-.62,.62]]){o.caja(0xc0392b,x,.16,z,.5,.32,.36);naranjas(o,x-.17,.3,z-.11,5,3,.044,[0xf0891c,0xea7d17],9)}}
 }else if(tipo===2){
  // Taller: carpa roja sin paredes, mesa, herramienta, bicicleta en el caballete, otra volteada e inflador.
  carpa(o,0xb8242c,CENEFA2,cerca,false)
  o.caja(0x6f7376,-.45,.74,.45,1,.03,.55);if(cerca)for(const x of [-.9,0])for(const z of [.22,.68])o.barra(0x55585b,[x,.74,z],[x,0,z],.014,4)
  yield
  if(cerca){
   o.caja(0xb42025,-.7,.86,.45,.4,.2,.22);o.caja(0x2b2c2e,-.7,.98,.45,.2,.03,.03);for(let i=0;i<4;i++)o.caja(0x9da2a6,-.35+i*.07,.765,.42,.02,.015,.18,0,.2*i);o.tubo(0x2c6e49,.0,.8,.5,.03,.1,8)
   for(let i=0;i<3;i++)rueda(o,-.45+.12*i,1.75,.95,.33,false)
   yield
   bicicleta(o,.35,.62,-.3,0xc9222b,false);o.barra(0x2b2c2e,[.35,0,-.3],[.35,1.05,-.3],.022,7);for(const [x,z] of [[.75,-.3],[.15,.02],[.15,-.62]])o.barra(0x2b2c2e,[.35,.12,-.3],[x,.0,z],.014,5)
   o.tubo(0x2b2c2e,-.72,.02,-.62,.09,.03,8);o.tubo(0xd8a51c,-.72,.3,-.62,.022,.52,8);o.barra(0x9da2a6,[-.72,.5,-.62],[-.72,.72,-.62],.008,5);o.barra(0x17181b,[-.86,.72,-.62],[-.58,.72,-.62],.014,6)
  }
 }else{
  // Punto de hidratación: carpa blanca, botellones y una mesa azul.
  carpa(o,0xf1f0ec,CENEFA4,cerca);mostrador(o,FALDON3,0x1f6fb5,cerca)
  yield
  if(cerca){for(const x of [-.6,-.2]){o.tubo(0x8fc4de,x,Y+.2,-.62,.135,.36,12);o.tubo(0x8fc4de,x,Y+.41,-.62,.13,.07,12,.05);o.tubo(0x2f6bc4,x,Y+.46,-.62,.045,.04,8)}vasos(o,.2,Y,-.8,8,0xe9f3f7);botellas(o,.2,Y,-.55,6,0xb9d8e6,0x2f6bc4,1);o.caja(0x2f6bc4,.4,.2,.4,.7,.4,.45);o.caja(0xf3f3ef,.4,.42,.4,.72,.05,.47)}
 }
}
// Tarima de la RecreoVía: arco inflable rojo, piso de medio metro, telón, dos parlantes y un escalón. 6 m de frente.
function recreovia(o,cerca){
 const R=.42,n=cerca?12:6,rojo=0xc4202a,p=[[-3,.3],[-3,2.9],[-2.55,3.55],[-1.9,3.8],[1.9,3.8],[2.55,3.55],[3,2.9],[3,.3]]
 for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];o.barra(rojo,[a[0],a[1],.2],[b[0],b[1],.2],R,n);if(cerca&&i<p.length-1)o.bola(rojo,b[0],b[1],.2,R*.995,12,8)}
 for(const x of [-3,3])o.tubo(0x8f1820,x,0,.2,R*1.12,.64,n)
 const z=.2-R-.012;o.cartel(ARCO,[[2.1,3.44,z],[-2.1,3.44,z],[-2.1,4.02,z],[2.1,4.02,z]])
 o.caja(0x26282c,0,.1,1.25,4.9,.8,2.3);o.caja(0x3a3d42,0,.515,1.25,5,.03,2.4);o.caja(0x26282c,-1.6,0,-.05,1,.48,.36)
 o.paño(0xb01c26,[-2.5,.5,2.38],[2.5,.5,2.38],[2.5,3.3,2.38],[-2.5,3.3,2.38])
 for(const x of [-2.05,2.05]){o.caja(0x17181b,x,1.12,.5,.5,1.15,.45);if(cerca)for(const y of [.85,1.35])o.tubo(0x3c3f44,x,y,.27,.17,.02,14,.17,PI/2)}
}
function rueda(o,x,y,z,r,radios=true){
 o.poner(new o.T.TorusGeometry(r,.019,5,18),0x17181b,x,y,z);o.poner(new o.T.TorusGeometry(r-.024,.008,4,18),0xaeb2b5,x,y,z)
 if(radios)for(let i=0;i<8;i++){const a=i*PI/8;o.barra(0xb9bdbf,[x-r*cos(a),y-r*sin(a),z],[x+r*cos(a),y+r*sin(a),z],.0022,3)}
}
function bicicleta(o,x,y,z,c){
 const r=.335,p=(a,b)=>[x+a,y+b,z],B=(a,b,g=.015)=>o.barra(c,p(...a),p(...b),g,6)
 rueda(o,x-.52,y,z,r);rueda(o,x+.52,y,z,r)
 B([-.52,0],[-.08,-.05],.009);B([-.52,0],[-.2,.42],.008);B([-.08,-.05],[-.22,.5]);B([-.2,.42],[.36,.44]);B([-.08,-.05],[.38,.34],.019);B([.38,.34],[.33,.52],.017);o.barra(NEGRO,p(.38,.34),p(.52,0),.013,6)
 o.barra(NEGRO,p(-.22,.5),p(-.26,.62),.012,5);o.caja(NEGRO,x-.27,y+.64,z,.26,.05,.13);o.barra(NEGRO,[x+.32,y+.56,z-.3],[x+.32,y+.56,z+.3],.012,6);o.tubo(0x9da2a6,x-.08,y-.05,z-.03,.09,.006,14,.09,PI/2)
}

// ---------------------------------------------------------------------------
const TIPOS={huesos:Float32Array,posicion:Float32Array,normal:Int8Array,uv:Uint16Array,hueso:Uint8Array,peso:Uint8Array,indice:Uint16Array,lamina:Uint8Array}
async function traerGente(){
 const r=await fetch(new URL('./calle/cicloviaCalle.bin',import.meta.url));if(!r.ok)throw Error('cicloviaCalle.bin '+r.status)
 let d=await r.arrayBuffer();if(new Uint8Array(d)[0]===31)d=await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 return abrirGente(d)
}
export function abrirGente(d){
 const n=new DataView(d).getUint32(0,true),q=JSON.parse(new TextDecoder().decode(new Uint8Array(d,4,n)))
 for(const [k,[o,l]] of Object.entries(q.sitios))q[k]=new TIPOS[k](d,4+n+o,l/TIPOS[k].BYTES_PER_ELEMENT)
 return q
}
const QUIETO=0,ATRAS=1,PARE=2,SIGA=3

export function calle({T,scene,altura,telefono=false,paso=pasoFlujo,traer=traerGente}){
 const ALCANCE=telefono?95:190,CERCA=telefono?14:34,CUPO=telefono?260:900,PERSONAS=telefono?8:26,LEJOS_GENTE=telefono?55:120,MEDIA=telefono?9:22
 const raiz=new T.Group();raiz.name='Calle en ciclovía';raiz.userData.anticiparMateriales=true;scene.add(raiz)
 const solidos=[],conos=[],cerradas=[],bloques=new Map(),cola=[],M=new T.Matrix4(),X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),color=new T.Color()
 let prisa=false,lineas=[],vivo=true,reloj=0,turno=0,espera=0,px=0,pz=0,sucio=false
 // El alias evita que Three r178 reevalúe el programa en cada dibujo (ver vendedores.js).
 const lote=(cupo,vertices,indices,material,nombre)=>{
  const m=new T.BatchedMesh(cupo,vertices,indices,material)
  if(!('colorTexture' in m)&&'_colorsTexture' in m)Object.defineProperty(m,'colorTexture',{get(){return this._colorsTexture}})
  m.name=nombre;m.castShadow=m.receiveShadow=true;m.sortObjects=false;m.frustumCulled=false;m.raycast=()=>{};raiz.add(m);return m
 }
 // --- Lo quieto. El taller arma cada pieza en su turno: ninguna pasa de unos milisegundos.
 const o=taller(T),piezas=new Map(),recetas=[['cono',c=>cono(o,c?14:5)],...VALLAS.map((_,i)=>['valla'+i,c=>valla(o,i,c)]),['cinta',c=>cinta(o,c?8:4)],...[0,1,2,3].map(i=>['puesto'+i,c=>puesto(o,i,c)]),['recreovia',c=>recreovia(o,c)]]
 let muebles=null,mapa=null,pintando=null,armando=null,hechas=[]
 function fabricar(){
  if(muebles)return true
  const i=hechas.length
  if(i<recetas.length*2){
   // Los puestos se arman por partes.
   if(!armando){armando=recetas[i>>1][1](!(i&1));if(armando?.next)return false}
   if(armando?.next&&!armando.next().done)return false
   armando=null;hechas.push(o.listo());return false
  }
  if(!mapa){pintando??=lamina(T,telefono);const r=pintando.next();if(r.done)mapa=r.value;return false}
  const material=new T.MeshLambertMaterial({map:mapa,vertexColors:true,side:T.DoubleSide});material.name='Señalización de ciclovía'
  let nv=0;for(const g of hechas)nv+=g.attributes.position.count
  muebles=lote(CUPO,nv,0,material,'Vallas, conos y puestos')
  for(const [k,g] of hechas.entries()){const id=muebles.addGeometry(g),[n]=recetas[k>>1];if(!piezas.has(n))piezas.set(n,[]);piezas.get(n).push(id);g.dispose()}
  hechas=[];return true
 }
 // --- La gente.
 let grupo=null,datos=null,pidiendo=false,textura=null,huesos=null,silueta=null
 const plazas=[],vertice=(s,cuerpo)=>{
  s.uniforms.huesosCiclovia={value:huesos}
  s.vertexShader='attribute vec4 huesoC;attribute vec4 pesoC;uniform highp sampler2D huesosCiclovia;\n'+s.vertexShader
   .replace('void main() {',`mat3x4 huesoEn(float h,ivec2 f,float k){int x=int(h+.5)*3;
 return mat3x4(mix(texelFetch(huesosCiclovia,ivec2(x,f.x),0),texelFetch(huesosCiclovia,ivec2(x,f.y),0),k),mix(texelFetch(huesosCiclovia,ivec2(x+1,f.x),0),texelFetch(huesosCiclovia,ivec2(x+1,f.y),0),k),mix(texelFetch(huesosCiclovia,ivec2(x+2,f.x),0),texelFetch(huesosCiclovia,ivec2(x+2,f.y),0),k));}
void main() {
 vec3 gestoC=getBatchingColor(getIndirectIndex(gl_DrawID)).xyz;ivec2 filasC=ivec2(gestoC.xy+.5);
 mat3x4 poseC=huesoEn(huesoC.x,filasC,gestoC.z)*pesoC.x;
 if(pesoC.y>0.)poseC+=huesoEn(huesoC.y,filasC,gestoC.z)*pesoC.y;
 if(pesoC.z>0.)poseC+=huesoEn(huesoC.z,filasC,gestoC.z)*pesoC.z;
 if(pesoC.w>0.)poseC+=huesoEn(huesoC.w,filasC,gestoC.z)*pesoC.w;`)
   .replace('#include <color_vertex>',cuerpo?'vColor=vec3(1.);':'')
   .replace('#include <beginnormal_vertex>','vec3 objectNormal=vec4(normal,0.)*poseC;')
   .replace('#include <begin_vertex>','vec3 transformed=vec4(position,1.)*poseC;')
 }
 async function armarGente(){
  const q=await traer()
  if(!vivo)return
  const imagen=await createImageBitmap(new Blob([q.lamina],{type:'image/webp'}),{premultiplyAlpha:'none',colorSpaceConversion:'none',...(telefono?{resizeWidth:768,resizeHeight:432,resizeQuality:'high'}:{})})
  if(!vivo){imagen.close();return}
  textura=new T.Texture(imagen);textura.flipY=false;textura.colorSpace=T.SRGBColorSpace;textura.anisotropy=telefono?1:4;textura.needsUpdate=true
  if(telefono)textura.onUpdate=()=>{const {width,height}=imagen;textura.onUpdate=null;textura.source.data={width,height};imagen.close()}
  huesos=new T.DataTexture(q.huesos.slice(),q.porCuadro*3,q.filas*q.modelos.length,T.RGBAFormat,T.FloatType);huesos.needsUpdate=true
  const material=new T.MeshStandardMaterial({map:textura,roughness:.82,metalness:0,alphaTest:.45});material.name='Gente de la ciclovía'
  material.onBeforeCompile=s=>vertice(s,true);material.customProgramCacheKey=()=>'gente-calle-ciclovia'
  silueta=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});silueta.onBeforeCompile=s=>vertice(s,false);silueta.customProgramCacheKey=()=>'gente-calle-ciclovia-sombra'
  // Dos versiones de cada persona, cada una con sólo sus vértices.
  const geos=[]
  for(const m of q.modelos)for(const [desde,n] of [[m.desde,m.indices],[m.desde+m.indices,m.lejos]]){
   const lugar=new Map(),ind=new Uint16Array(n);for(let i=0;i<n;i++){const v=q.indice[desde+i];if(!lugar.has(v))lugar.set(v,lugar.size);ind[i]=lugar.get(v)}
   const g=new T.BufferGeometry(),campo=(a,k,C,norma)=>{const r=new C(lugar.size*k);for(const [v,i] of lugar)for(let e=0;e<k;e++)r[i*k+e]=a[(m.base+v)*k+e];return new T.BufferAttribute(r,k,norma)}
   g.setAttribute('position',campo(q.posicion,3,Float32Array));g.setAttribute('normal',campo(q.normal,4,Int8Array,true));g.setAttribute('uv',campo(q.uv,2,Uint16Array,true));g.setAttribute('huesoC',campo(q.hueso,4,Uint8Array));g.setAttribute('pesoC',campo(q.peso,4,Uint8Array,true))
   g.setIndex(new T.BufferAttribute(ind,1))
   // La esfera incluye brazos levantados y paleta.
   g.boundingSphere=new T.Sphere(new T.Vector3(0,1.1,0),1.45);g.boundingBox=new T.Box3(new T.Vector3(-1,0,-1),new T.Vector3(1,2.4,1));geos.push(g)
   await new Promise(r=>setTimeout(r))
   if(!vivo)return
  }
  let nv=0,ni=0;for(const g of geos){nv+=g.attributes.position.count;ni+=g.index.count}
  const l=lote(PERSONAS,nv,ni,material,'Guardianes y vendedores');l.customDepthMaterial=silueta
  const ids=geos.map(g=>l.addGeometry(g));for(const g of geos)g.dispose()
  datos={cuadros:q.cuadros,filas:q.filas,ciclo:q.ciclo,ids}
  for(let i=0;i<PERSONAS;i++){const id=l.addInstance(ids[0]);l.setVisibleAt(id,false);l.setColorAt(id,color.setRGB(0,0,0));plazas.push({id,g:null,nivel:-1,quien:-1,d2:Infinity})}
  grupo=l
 }
 const pedirGente=()=>{if(grupo||pidiendo||performance.now()<espera)return;pidiendo=true;armarGente().catch(e=>{console.warn('Gente de la ciclovía',e);espera=performance.now()+8000}).finally(()=>{pidiendo=false})}

 // --- Bloques de calle.
 function nivelar(x,z,a,des){
  // Base de la pieza: acostada sobre la pendiente de la calle.
  const h=piso(altura,x,z,a,des),u=sin(a),v=-cos(a),gu=(piso(altura,x+u*.5,z+v*.5,a,des)-piso(altura,x-u*.5,z-v*.5,a,des)),gn=(piso(altura,x-v*.5,z+u*.5,a,des)-piso(altura,x+v*.5,z-u*.5,a,des))
  const t=k=>abs(k)>.16?0:k;X.set(-v,t(gn),u).normalize();Z.set(-u,-t(gu),-v).normalize();Y.crossVectors(Z,X).normalize();X.crossVectors(Y,Z)
  return h
 }
 // Adelanta un pedazo hasta que se acabe el turno. true: quedó puesto o todavía no se puede.
 function montar(b,limite){
  b.tarea??=planeo(b.l,b.s0,b.s1,lineas)
  let r;do r=b.tarea.next();while(!r.done&&performance.now()<limite)
  if(!r.done)return false
  b.tarea=null;const plan=r.value
  if(!plan)return true
  b.plan=plan;b.ids=[]
  for(const c of plan.cosas){
   const [cerca]=piezas.get(c.que);let id
   try{id=muebles.addInstance(cerca)}catch{break}
   if(c.que==='cinta'){
    const a=atan2(b.u,-b.v),y0=piso(altura,c.x,c.z,a,c.desnivel)+c.y,y1=piso(altura,c.X,c.Z,a,c.desnivel)+c.y
    X.set(c.X-c.x,y1-y0,c.Z-c.z);const L=X.length();Y.set(0,min(1.6,L*.42),0);Z.set(-X.z/L,0,X.x/L);M.makeBasis(X,Y,Z).setPosition(c.x,y0,c.z)
   }else{
    // Los conos no tienen rumbo de calle: la inclinación se toma con el de la línea.
    const grande=c.que==='recreovia',recto=grande||c.que.startsWith('puesto'),k=grande?2.6:1,a=c.a
    if(recto){let h=Infinity;const C=cos(a),S=sin(a);for(const [i,j] of [[-1,-1],[1,-1],[-1,1],[1,1],[0,0]])h=min(h,piso(altura,c.x+C*i*k-S*j*k,c.z+S*i*k+C*j*k,b.a)+(i?.06:0));M.makeRotationY(-a).setPosition(c.x,h,c.z)}
    else{const h=nivelar(c.x,c.z,c.que==='cono'?b.a:a,c.desnivel);M.makeBasis(X,Y,Z).setPosition(c.x,h,c.z)}
   }
   muebles.setMatrixAt(id,M);c.id=id;c.nivel=0;b.ids.push(c)
  }
  for(const g of plan.gente){g.y=piso(altura,g.x,g.z,b.a,g.desnivel)+(g.alza??0);g.fase=(hash(g.x,g.z)%100)/100;g.plaza=null}
  sucio=true
  return true
 }
 function desmontar(b){
  b.tarea=null
  if(!b.plan)return
  for(const c of b.ids){muebles.deleteInstance(c.id);c.id=undefined}
  for(const g of b.plan.gente)if(g.plaza){g.plaza.g=null;grupo.setVisibleAt(g.plaza.id,false);g.plaza=null}
  b.plan=null;sucio=true
 }
 function repasar(){
  // Qué pedazos hacen falta alrededor del jugador; los que quedaron lejos se desarman.
  for(const b of bloques.values())b.vigente=false
  for(const l of lineas){
   const c=medida(l),n=c.at(-1),id=l.id??l
   for(let k=0;k*PEDAZO<n;k++){
    const s0=k*PEDAZO,s1=k*PEDAZO+PEDAZO>=n-1?n+.01:(k+1)*PEDAZO
    punto(l,min(n,s0+PEDAZO/2));const d=hypot(Q.x-px,Q.z-pz)
    const clave=id+'|'+k,b=bloques.get(clave)
    if(d>ALCANCE+(b?36:0))continue
    if(b){b.vigente=true;b.d=d;b.l=l}else bloques.set(clave,{l,s0,s1,d,u:Q.u,v:Q.v,a:atan2(Q.u,-Q.v),x:Q.x,z:Q.z,vigente:true,plan:null,ids:null,intento:0})
    if(s1>n)break
   }
  }
  for(const [k,b] of bloques)if(!b.vigente){desmontar(b);bloques.delete(k)}
  cola.length=0;for(const b of bloques.values())if(!b.plan)cola.push(b)
  cola.sort((a,b)=>b.d-a.d)
 }
 function recoger(){
  solidos.length=cerradas.length=conos.length=0
  for(const b of bloques.values())if(b.plan&&b.d<120){for(const s of b.plan.solidos)solidos.push(s);for(const c of b.plan.conos)conos.push(c)}
  for(const b of bloques.values())if(b.plan)for(const c of b.plan.cerradas)cerradas.push(c)
  sucio=false
 }
 // Los de siempre conservan su plaza; las libres van al más cercano que no tenga.
 function repartir(){
  for(const q of plazas){
   if(!q.g)continue
   q.d2=(q.g.x-px)**2+(q.g.z-pz)**2
   if(q.d2>(LEJOS_GENTE*1.1)**2){q.g.plaza=null;q.g=null;grupo.setVisibleAt(q.id,false)}
  }
  for(let vuelta=0;vuelta<4;vuelta++){
   let mejor=null,d=LEJOS_GENTE**2
   for(const b of bloques.values())if(b.plan)for(const g of b.plan.gente){if(g.plaza)continue;const e=(g.x-px)**2+(g.z-pz)**2;if(e<d){d=e;mejor=g}}
   if(!mejor)return
   let q=null;for(const p of plazas)if(!p.g){q=p;break}
   if(!q){for(const p of plazas)if(!q||p.d2>q.d2)q=p;if(q.d2<d*1.3)return;q.g.plaza=null}
   q.g=mejor;mejor.plaza=q;q.d2=d;q.nivel=-1
   M.makeRotationY(PI-mejor.a).setPosition(mejor.x,mejor.y,mejor.z);grupo.setMatrixAt(q.id,M);grupo.setVisibleAt(q.id,true)
  }
 }
 const abierto=c=>paso(c,reloj)
 function animar(){
  const {cuadros,filas,ciclo,ids}=datos
  for(const q of plazas){
   const g=q.g;if(!g)continue
   const nivel=q.d2<MEDIA*MEDIA?0:1
   if(nivel!==q.nivel||q.quien!==g.quien){q.nivel=nivel;q.quien=g.quien;grupo.setGeometryIdAt(q.id,ids[g.quien*2+nivel])}
   const gesto=g.cruce?(abierto(g.cruce)?SIGA:PARE):g.gesto??QUIETO
   if(g.hace===undefined)g.hace=g.viene=gesto
   const t=((reloj/(ciclo*(gesto===SIGA?.55:1))+g.fase)%1)*cuadros,j=floor(t),base=g.quien*filas
   // Al cambiar de gesto, el brazo va de una pose a la otra en medio segundo.
   if(gesto!==g.viene){g.hace=g.viene;g.viene=gesto;g.cambio=0}
   if(g.cambio<1){g.cambio=min(1,g.cambio+paso_dt/.5);const k=g.cambio*g.cambio*(3-2*g.cambio);color.r=base+g.hace*cuadros+j%cuadros;color.g=base+g.viene*cuadros+j%cuadros;color.b=k}
   else{color.r=base+gesto*cuadros+j%cuadros;color.g=base+gesto*cuadros+(j+1)%cuadros;color.b=t-j}
   grupo.setColorAt(q.id,color)
  }
 }
 let paso_dt=0,indice=0,lista=[]
 // Cada cuadro mira un puñado: de cerca la pieza completa, de lejos la sencilla; y la cinta del cruce se quita o se pone.
 function detallar(){
  if(indice>=lista.length){indice=0;lista.length=0;for(const b of bloques.values())if(b.plan)for(const c of b.ids)lista.push(c)}
  const hasta=min(lista.length,indice+80)
  for(;indice<hasta;indice++){
   const c=lista[indice];if(c.id===undefined)continue
   const g=c.que==='recreovia'?2.4:c.que.startsWith('puesto')?1.9:1,d2=(c.x-px)**2+(c.z-pz)**2,n=d2<(CERCA*g)**2?0:1
   if(n!==c.nivel){c.nivel=n;muebles.setGeometryIdAt(c.id,piezas.get(c.que)[n])}
   if(c.cruce){const v=!abierto(c.cruce);if(v!==c.puesta){c.puesta=v;muebles.setVisibleAt(c.id,v)}}
  }
 }
 return {
  raiz,solidos,conos,cerradas,
  get listo(){return !!muebles&&!cola.length},get gente(){return !!grupo},
  get cuenta(){let n=0,g=0;for(const b of bloques.values())if(b.plan){n+=b.ids.length;g+=b.plan.gente.length}return {bloques:bloques.size,piezas:n,gente:g,plazas:plazas.filter(q=>q.g).length,cola:cola.length}},
  // Para las pruebas: todo lo puesto en la calle.
  get cosas(){return [...bloques.values()].flatMap(b=>b.plan?.cosas??[])},
  // El ciclo de los cruces puede llegar después (cicloviaFlujo.js).
  set paso(f){if(f)paso=f},
  // Con la pantalla de carga encima se arma más rápido.
  set prisa(v){prisa=v},
  mostrar(l,p){lineas=l??[];if(p){px=p.x;pz=p.z}repasar()},
  actualizar(dt,p){
   px=p.x;pz=p.z;reloj+=dt;paso_dt=dt
   const limite=performance.now()+(prisa?10:0)
   while(!fabricar())if(performance.now()>=limite)return
   pedirGente()
   turno=(turno+1)%24
   if(turno===0&&!cola.at(-1)?.tarea)repasar()
   else if(cola.length){
    // Un pedazo a la vez y a lo sumo un milisegundo y medio por cuadro; el que aún no carga vuelve a intentar en el próximo repaso.
    do{const b=cola.at(-1);if(b.plan||!b.vigente||montar(b,max(limite,performance.now()+1.5)))cola.pop()}while(cola.length&&performance.now()<limite)
   }else if(sucio||turno===12){for(const b of bloques.values())b.d=hypot(b.x-px,b.z-pz);recoger();lista.length=indice=0}
   if(grupo){if(turno%6===3)repartir();animar()}
   detallar()
  },
  liberar(){
   vivo=false;scene.remove(raiz);solidos.length=cerradas.length=conos.length=0;bloques.clear()
   if(muebles){muebles.material.dispose();muebles.dispose()}
   if(grupo){grupo.material.dispose();grupo.dispose();silueta.dispose()}
   mapa?.dispose();textura?.dispose();huesos?.dispose();for(const g of hechas)g.dispose()
  }
 }
}
