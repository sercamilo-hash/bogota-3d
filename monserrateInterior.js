// Nave de la basílica de Monserrate, de puertas adentro: arcos apuntados, bóveda de crucería, pilares forrados en
// madera, bancas, coro y el altar del Señor Caído. Mirada en fotos libres de Wikimedia Commons (2012 a 2018); las medidas
// salen de la cáscara de santuarioMonserrate.js. El crucero y la rotonda no se abren: ahí no hay referencia.
// La primera parte es pura (piso y choques, para monserrate.js); la segunda la dibuja subidaMonserrate.js junto al jugador.
import {aMundo,haciaMundo,PISO} from './santuarioMonserrate.js'
const {abs,cos,sin,hypot,max,min,sqrt,PI}=Math
// El piso va 20 cm sobre el atrio: en la esquina nororiental el cerro sube hasta ahí.
export const SUELO=.2,PRESBITERIO=.65
const V0=6.3,V1=51.5,PASO=5.6,P0=7,EJE=13.15,MITAD=7.45,PARED=[5.7,20.6],TARIMA=45.5
export const PUERTA=[13.1,15.9],PUERTA_ESTE=[23.2,24.6]
const ESTE=[21.1,26.1,12.4],OESTE=[.6,5.2,35.1],TECHO=5.55
export const enInterior=(u,v)=>u>PUERTA[0]-.05&&u<PUERTA[1]+.05&&v>4.85&&v<=V0||u>4.5&&u<21.3&&v>V0-.1&&v<V1||u>=20.9&&u<ESTE[1]+.1&&v>12.15&&v<V1||u>OESTE[0]-.1&&u<=5.6&&v>OESTE[2]&&v<V1
export const cotaInterior=(u,v)=>PISO+(u>7.2&&u<19.1?SUELO+.15*max(0,min(3,Math.floor((v-(TARIMA-.9))/.3+1e-6))):SUELO)
const BANCAS=[[12.6,27],[28.6,43]],LADOS=[[7.4,11.8],[14.6,18.9]]
const pilares=Array.from({length:9},(_,k)=>P0+PASO*k)
// Muros en el marco del templo: [u0,v0,u1,v1,alto,grueso].
export function murosInterior(){
 const r=[[4.25,4.9,PUERTA[0],4.9],[PUERTA[1],4.9,21.3,4.9],[4.5,V0,PUERTA[0],V0],[PUERTA[1],V0,21,V0]]
 for(const u of PUERTA)r.push([u,4.9,u,V0])
 r.push([21.3,12.2,PUERTA_ESTE[0],12.2],[PUERTA_ESTE[1],12.2,26.4,12.2],[.4,V1,26.4,V1])
 r.push([4.5,V0,4.5,OESTE[2]],[OESTE[0],OESTE[2],5.2,OESTE[2]],[OESTE[0],OESTE[2],OESTE[0],V1],[21.05,V0,21.05,12.2])
 for(const v of pilares)for(const u of [5.45,20.85])r.push([u,v-.3,u,v+.3,9,.5])
 for(const v of pilares.slice(1,-1))r.push([26.1,v,26,v,9,.4]);for(const v of pilares.slice(6,-1))r.push([.6,v,.7,v,9,.4])
 for(const [a,b] of BANCAS)for(const [c,d] of LADOS)r.push([c,a,d,a,1],[c,b,d,b,1],[c,a,c,b,1],[d,a,d,b,1])
 // Altar, ambón, y la baranda que cierra el fondo.
 r.push([11.6,47.4,14.7,47.4,1.6,.45],[8.6,46.6,8.7,46.6,1.6,.3],[9.6,50.4,16.7,50.4,3,.1],[7.2,TARIMA+.2,7.2,V1,1.2],[19.1,TARIMA+.2,19.1,V1,1.2])
 // Retablo de la Virgen Morena al fondo de la nave occidental.
 r.push([1.1,50.6,4.7,50.6,3,.1])
 return r
}

// ---------- Dibujo ----------
const CAL=0xefe9da,CREMA=0xe9ddb4,AMARILLO=0xe6cf93,NERVIO=0xc3a98a,CAOBA=0x4a2a1e,CAOBA2=0x583425,NEGRO=0x1b1c21,PIEDRA=0xb5a48c,OSCURO=0x2c1b14,BANCA=0x7c5636,BANCA2=0x68452b,GRIS=0xaaa69d,ORO=0xb9974a
// Arco apuntado de dos centros, normalizado: 0 en el arranque y 1 en la clave.
const E=.6,TOPE=sqrt(1-(E/(1+E))**2),punta=t=>sqrt(max(0,1-((min(1,abs(t))+E)/(1+E))**2))/TOPE
const ARRANQUE=6.65,CLAVE=4.9,LUNETO=3.4
// Bóveda de un tramo: x desde el eje de la nave, s desde el centro del tramo.
export function boveda(x,s){
 const a=min(1,abs(x)/MITAD),c=min(1,abs(s)/(PASO/2))
 if(c>=a)return ARRANQUE+CLAVE*punta(a)
 return ARRANQUE+(CLAVE-(CLAVE-LUNETO)*a*(1-(c/a)**2))*punta(c)
}
// Va en cinco partes, una por turno, para que armarla no frene el cuadro.
export const PARTES=5
export function dibujarInterior(b,parte=null){
 const toca=i=>parte===null||parte===i
 const W=(u,y,v)=>{const p=aMundo(u,v);return [p[0],y+PISO+SUELO,p[1]]}
 const M='calMonserrate',luz=y=>max(.9,2.3-abs(y-3.6)*.17)
 // Cuatro o tres puntos [u,y,v] ordenados para mirar hacia N; baño: la luz de las lámparas, de noche.
 function cara(q,N,c,l=null,ns=null){
  const e=(i,k)=>q[i][k]-q[0][k],z=q.length-1,n=[e(1,1)*e(z,2)-e(1,2)*e(z,1),e(1,2)*e(z,0)-e(1,0)*e(z,2),e(1,0)*e(z,1)-e(1,1)*e(z,0)]
  // El marco (u,y,v) y el del mundo tienen la misma mano que (x,y,z) reflejada: se decide en el mundo.
  const p=q.map(r=>W(...r)),f=(i,k)=>p[i][k]-p[0][k],g=[f(1,1)*f(z,2)-f(1,2)*f(z,1),f(1,2)*f(z,0)-f(1,0)*f(z,2),f(1,0)*f(z,1)-f(1,1)*f(z,0)],D=haciaMundo(...N),dl=hypot(...D)||1,m=D.map(v=>v/dl)
  if(!hypot(...n))return
  const o=g[0]*D[0]+g[1]*D[1]+g[2]*D[2]<0?q.map((_,i)=>z-i):q.map((_,i)=>i)
  b.face(M,o.map(i=>p[i]),c,o.flatMap(i=>[typeof l==='number'?l:luz(q[i][1]),0]),o.map(i=>ns?haciaMundo(...ns[i]):m))
 }
 const caja=(u0,u1,v0,v1,y0,y1,c,l=null,sin='')=>{
  for(const [k,q,N] of [['f',[[u0,y0,v0],[u1,y0,v0],[u1,y1,v0],[u0,y1,v0]],[0,0,-1]],['d',[[u0,y0,v1],[u1,y0,v1],[u1,y1,v1],[u0,y1,v1]],[0,0,1]],['i',[[u0,y0,v0],[u0,y0,v1],[u0,y1,v1],[u0,y1,v0]],[-1,0,0]],['r',[[u1,y0,v0],[u1,y0,v1],[u1,y1,v1],[u1,y1,v0]],[1,0,0]],['t',[[u0,y1,v0],[u1,y1,v0],[u1,y1,v1],[u0,y1,v1]],[0,1,0]]])if(!sin.includes(k))cara(q,N,c,l)
  if(sin.includes('B'))cara([[u0,y0,v0],[u1,y0,v0],[u1,y0,v1],[u0,y0,v1]],[0,-1,0],c,l)
 }
 // Prisma de n lados con radios propios: pilares, basas, floreros y lámparas.
 const torno=(u,v,perfil,c,n=8,ru=1,rv=1,giro=PI/8,l=null)=>{
  for(let i=1;i<perfil.length;i++){const [r,y]=perfil[i-1],[s,z]=perfil[i];for(let k=0;k<n;k++){
   const A=giro+k*2*PI/n,B=giro+(k+1)*2*PI/n,H=(A+B)/2,P=(r,y,t)=>[u+r*ru*cos(t),y,v+r*rv*sin(t)],q=[P(r,y,A),P(r,y,B),P(s,z,B),P(s,z,A)]
   const N=abs(z-y)<1e-4?[0,r>s?1:-1,0]:[cos(H)*rv,(r-s)/(z-y)*.8,sin(H)*ru];cara(s<.002?q.slice(0,3):r<.002?q.slice(1):q,N,Array.isArray(c)?c[k%c.length]:c,l)}}
 }
 const calido=(u,y,v,r)=>{const p=W(u,y,v);b.box('warm',0xffffff,p[0],p[1],p[2],r,r*1.4,r)}

 if(toca(0)){
 // --- Piso: franja central de granito gris entre cenefas vinotinto, a losas grandes ---
 const losas=(u0,u1,v0,v1,de)=>{const n=max(1,Math.round((u1-u0)/1.5)),m=max(1,Math.round((v1-v0)/1.5));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=u0+(u1-u0)*i/n,c=u0+(u1-u0)*(i+1)/n,e=v0+(v1-v0)*j/m,f=v0+(v1-v0)*(j+1)/m,g=.012;cara([[a+g,0,e+g],[c-g,0,e+g],[c-g,0,f-g],[a+g,0,f-g]],[0,1,0],de(i,j,n),1.25)}
  cara([[u0,-.004,v0],[u1,-.004,v0],[u1,-.004,v1],[u0,-.004,v1]],[0,1,0],0x25211f,1)}
 const vino=[0x54332d,0x4c2e29,0x5a3831],gris=[0x77736d,0x6f6b66,0x7e7a73]
 losas(4.5,21.1,V0,V1,(i,j)=>i===5||i===6?gris[(i+j*2)%3]:vino[(i*2+j)%3])
 losas(ESTE[0],26.4,12.2,V1,(i,j)=>i===1&&j%3?gris[j%3]:vino[(i+j)%3]);losas(.3,4.5,OESTE[2],V1,(i,j)=>i===1&&j%3?gris[j%3]:vino[(i+j)%3])
 cara([[PUERTA[0],0,4.9],[PUERTA[1],0,4.9],[PUERTA[1],0,V0],[PUERTA[0],0,V0]],[0,1,0],gris[1]);cara([[PUERTA[0],-SUELO,4.9],[PUERTA[1],-SUELO,4.9],[PUERTA[1],0,4.9],[PUERTA[0],0,4.9]],[0,0,-1],PIEDRA)
 cara([[PUERTA_ESTE[0],-SUELO,12.18],[PUERTA_ESTE[1],-SUELO,12.18],[PUERTA_ESTE[1],0,12.18],[PUERTA_ESTE[0],0,12.18]],[0,0,-1],PIEDRA)
 }

 // --- Tramos de la nave ---
 const CORTES=[-2.8,-1.95,-1.75,-1.4,-.8,-.4,0,.4,.8,1.4,1.75,1.95,2.8],arcoN=s=>2.75+2.6*punta(s/1.95)
 for(let k=0;k<8;k++)if(toca(k>>2)){
  const vc=P0+PASO*(k+.5)
  for(const lado of [0,1]){
   const u=PARED[lado],N=[lado?-1:1,0,0],atras=lado?21.1:5.2,x=MITAD
   const ciego=lado?k<1:k<5
   for(let i=1;i<CORTES.length;i++){
    const s=CORTES[i-1],t=CORTES[i],m=(s+t)/2,techo=q=>boveda(x,q),ventana=abs(m)<.8
    const abajo=q=>abs(m)<1.95?arcoN(q):2.7,P=(q,y)=>[u,y,vc+q]
    if(ventana){cara([P(s,abajo(s)),P(t,abajo(t)),P(t,8.4),P(s,8.4)],N,CAL);cara([P(s,9.6),P(t,9.6),P(t,techo(t)),P(s,techo(s))],N,CAL)}
    else cara([P(s,abajo(s)),P(t,abajo(t)),P(t,techo(t)),P(s,techo(s))],N,CAL)
    if(abs(m)<1.95){
     // Intradós y moldura del arco; la cara que da a la nave lateral.
     cara([[u,abajo(s),vc+s],[u,abajo(t),vc+t],[atras,abajo(t),vc+t],[atras,abajo(s),vc+s]],[0,-1,-m*.8],CAL)
     const e=lado?-.05:.05,g=.13;cara([[u+e,abajo(s),vc+s],[u+e,abajo(t),vc+t],[u+e,abajo(t)+g,vc+t*(1+g/2.6)],[u+e,abajo(s)+g,vc+s*(1+g/2.6)]],N,NERVIO)
    }
    if(!ciego)cara([[atras,abajo(s),vc+s],[atras,abajo(t),vc+t],[atras,TECHO,vc+t],[atras,TECHO,vc+s]],[-N[0],0,0],CREMA)
   }
   if(ciego){ // Nicho ciego: la pared de la galería o del pórtico oriental queda al otro lado.
    const f=lado?21.08:4.5;cara([[f,0,vc-2.8],[f,0,vc+2.8],[f,TECHO,vc+2.8],[f,TECHO,vc-2.8]],N,CREMA)
    if(!lado){cara([[4.5,TECHO,vc-2.8],[5.2,TECHO,vc-2.8],[5.2,TECHO,vc+2.8],[4.5,TECHO,vc+2.8]],[0,-1,0],OSCURO);caja(4.5,4.56,vc-1.9,vc+1.9,0,1.25,CAOBA2)
     // Confesionario o cuadro grande, alternados.
     if(k%2){caja(4.5,5.35,vc-1.1,vc+1.1,0,2.5,CAOBA);caja(5.35,5.39,vc-.45,vc+.45,.15,2.2,0x3a1a10);caja(4.5,5.45,vc-1.2,vc+1.2,2.5,2.68,CAOBA2)}
     else{caja(4.5,4.58,vc-.85,vc+.85,1.75,3.9,0x3b2417);caja(4.58,4.6,vc-.7,vc+.7,1.9,3.75,0x5b4c3c);caja(4.6,4.61,vc-.2,vc+.2,2.3,3.4,0x8e6b4f)}}
   }
   // Derrame y reja de la ventana alta, hasta el muro de afuera.
   const w=lado?20.9:5.4,L=[lado?-1:1,0,0]
   cara([[u,8.4,vc-.8],[u,8.4,vc+.8],[w,8.4,vc+.8],[w,8.4,vc-.8]],[0,1,0],CAL);cara([[u,9.6,vc-.8],[u,9.6,vc+.8],[w,9.6,vc+.8],[w,9.6,vc-.8]],[0,-1,0],CAL)
   for(const s of [-.8,.8])cara([[u,8.4,vc+s],[w,8.4,vc+s],[w,9.6,vc+s],[u,9.6,vc+s]],[0,0,-s],CAL)
   const o=lado?u-.06:u,O=lado?u:u+.06;caja(o,O,vc-.95,vc-.8,8.27,9.72,0x2b1a13);caja(o,O,vc+.8,vc+.95,8.27,9.72,0x2b1a13);caja(o,O,vc-.95,vc+.95,8.27,8.4,0x2b1a13);caja(o,O,vc-.95,vc+.95,9.6,9.72,0x2b1a13)
   // Cuadro sobre la clave del arco.
   caja(lado?u-.08:u,lado?u:u+.08,vc-.62,vc+.62,6.05,7.75,0x6b5326);const c=lado?u-.1:u+.08;caja(c,c+.02,vc-.5,vc+.5,6.17,7.63,[0x4b3b2e,0x3d3a30,0x54402f][k%3]);caja(c+(lado?-.01:.02),c+(lado?0:.03),vc-.2,vc+.18,6.4,7.3,[0x8c6e55,0x7b5b4a,0x6e6a5c][k%3])
  }
  // Bóveda: cuatro paños que se cortan en las diagonales.
  const h=PASO/2,nn=(x,s)=>{const d=.04,a=boveda(x+d,s)-boveda(x-d,s),c=boveda(x,s+d)-boveda(x,s-d);return [a/(2*d),-1,c/(2*d)]},n=6,m=5
  for(const [ax,g] of [['x',1],['x',-1],['s',1],['s',-1]])for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const Q=(i,j)=>{const t=i/n,w=(j/m*2-1)*t;return ax==='x'?[g*t*MITAD,w*h]:[w*MITAD,g*t*h]},q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(p=>Q(...p)),l=i?q:q.slice(1)
   // La normal se toma un poco adentro del paño para que la arista quede viva.
   const cx=q.reduce((a,p)=>a+p[0]/4,0),cs=q.reduce((a,p)=>a+p[1]/4,0)
   cara(l.map(([x,s])=>[EJE+x,boveda(x,s),vc+s]),[0,-1,0],CAL,null,l.map(([x,s])=>nn(x*.94+cx*.06,s*.94+cs*.06)))
  }
  for(const g of [-1,1])for(let i=0;i<14;i++){ // nervios diagonales
   const a=i/7-1,c=(i+1)/7-1,P=(t,d,y)=>[EJE+t*MITAD+d*.35,boveda(t*MITAD,t*h*g)-y,vc+t*h*g-d*g*.94]
   cara([P(a,-.09,.11),P(c,-.09,.11),P(c,.09,.11),P(a,.09,.11)],[0,-1,0],NERVIO);for(const e of [-.09,.09])cara([P(a,e,.11),P(c,e,.11),P(c,e,-.06),P(a,e,-.06)],[e,0,-e*g],NERVIO)
  }
  torno(EJE,vc,[[.02,11.25],[.3,11.35],[.22,11.6]],NERVIO,8)
 }
 // Arcos fajones, medias columnas y pilares forrados.
 if(toca(2))for(const v of pilares){
  for(let i=0;i<18;i++){
   const a=(i/9-1)*MITAD,c=((i+1)/9-1)*MITAD,Y=x=>boveda(x,PASO/2),P=(x,e,y)=>[EJE+x*(1-y/40),Y(x)-y,v+e]
   cara([P(a,-.17,.24),P(c,-.17,.24),P(c,.17,.24),P(a,.17,.24)],[0,-1,0],NERVIO);for(const e of [-.17,.17])cara([P(a,e,.24),P(c,e,.24),P(c,e,-.05),P(a,e,-.05)],[0,0,e],0xd9c9ad)
  }
  for(const [u,g] of [[5.45,1],[20.85,-1]]){
   torno(u,v,[[1,0],[1,.42],[.95,.44]],NEGRO,8,.86,.95);torno(u,v,[[.95,.42],[.95,2.55]],[CAOBA,CAOBA2],8,.86,.95);torno(u,v,[[.98,2.55],[1.02,2.62],[.94,2.72],[.86,2.86],[0,2.86]],PIEDRA,8,.86,.95)
   const f=u+g*.25;caja(min(f,f+g*.22),max(f,f+g*.22),v-.15,v+.15,2.86,ARRANQUE+.2,NERVIO)
   if(v>50)continue
   // Farol de brazo sobre cada pilar.
   const e=f+g*.75;caja(min(f,e),max(f,e),v-.02,v+.02,5.5,5.54,NEGRO);caja(e-.015,e+.015,v-.015,v+.015,4.95,5.5,NEGRO);torno(e,v,[[.05,4.95],[.13,4.8],[.17,4.62]],0xf2ead0,6);calido(e,4.68,v,.13)
  }
 }
 if(toca(3)){
 // Del coro a la primera columna, bóveda corrida.
 for(let i=0;i<18;i++){const a=(i/9-1)*MITAD,c=((i+1)/9-1)*MITAD;cara([[EJE+a,boveda(a,PASO/2),V0],[EJE+c,boveda(c,PASO/2),V0],[EJE+c,boveda(c,PASO/2),P0],[EJE+a,boveda(a,PASO/2),P0]],[-a/9,-1,0],CAL)}
 for(const [u,N] of [[5.7,1],[20.6,-1]])cara([[u,0,V0],[u,0,P0],[u,ARRANQUE,P0],[u,ARRANQUE,V0]],[N,0,0],CAL)

 // --- Testeros: tiras verticales bajo el perfil de la bóveda ---
 const arriba=u=>boveda(u-EJE,PASO/2)
 function testero(v,N,c,cortes,vanos){
  for(let i=1;i<cortes.length;i++){const a=cortes[i-1],e=cortes[i],m=(a+e)/2;let y=0
   for(const [p,q,h0,h1] of vanos.filter(o=>m>o[0]&&m<o[1]).sort((a,b)=>a[2]-b[2])){if(h0>y)cara([[a,y,v],[e,y,v],[e,h0,v],[a,h0,v]],[0,0,N],c);y=h1}
   cara([[a,y,v],[e,y,v],[e,arriba(e),v],[a,arriba(a),v]],[0,0,N],c)}
 }
 const seis=Array.from({length:6},(_,i)=>[9.05+1.4*i,10.25+1.4*i,7.75,9.15]),cortes=[5.7,6.2,7,8,...seis.flatMap(o=>[o[0],o[1]]),...PUERTA,17.9,18.9,19.6,20.6].sort((a,c)=>a-c)
 testero(V0,1,CAL,cortes,[...seis,[...PUERTA,0,3.5]])
 for(const [a,e,y,z] of seis){cara([[a,y,5.6],[e,y,5.6],[e,y,V0],[a,y,V0]],[0,1,0],CAL);cara([[a,z,5.6],[e,z,5.6],[e,z,V0],[a,z,V0]],[0,-1,0],CAL);for(const [u,s] of [[a,1],[e,-1]])cara([[u,y,5.6],[u,y,V0],[u,z,V0],[u,z,5.6]],[s,0,0],CAL);for(const u of [a+.4,a+.8])caja(u-.02,u+.02,5.62,5.66,y,z,0x2b1a13)}
 testero(V1,-1,AMARILLO,[5.7,6.2,7,8,9.2,10.4,11.6,12.6,13.15,13.7,14.7,15.9,17.1,18.3,19.3,20.1,20.6],[])
 // Cancel de la puerta mayor, con las dos hojas abiertas contra los lados.
 cara([[PUERTA[0],3.5,4.9],[PUERTA[1],3.5,4.9],[PUERTA[1],3.5,V0],[PUERTA[0],3.5,V0]],[0,-1,0],CAOBA)
 for(const [u,g] of [[PUERTA[0],1],[PUERTA[1],-1]]){cara([[u,-SUELO,4.9],[u,-SUELO,V0],[u,3.5,V0],[u,3.5,4.9]],[g,0,0],CAOBA)
  const o=min(u,u+g*.07),O=max(u,u+g*.07);caja(o,O,4.98,6.26,.02,3.42,0x80542f);for(let i=0;i<2;i++)for(let j=0;j<5;j++)caja(min(u+g*.07,u+g*.1),max(u+g*.07,u+g*.1),5.08+i*.6,5.56+i*.6,.14+j*.66,.68+j*.66,0x94653b)
  caja(u-(g>0?.28:0),u+(g>0?0:.28),V0,V0+.08,0,3.75,CAOBA)}
 caja(PUERTA[0]-.28,PUERTA[1]+.28,V0,V0+.08,3.5,3.78,CAOBA)
 // Coro sobre la entrada: tablado oscuro y baranda de madera.
 const C0=4.15,C1=10.1;caja(5.7,20.6,V0,C1,C0,C0+.2,OSCURO,null,'fB');for(let u=6.4;u<20.6;u+=1.42)caja(u-.09,u+.09,V0,C1,C0-.2,C0,CAOBA,null,'ftB')
 caja(5.7,20.6,C1-.12,C1,C0-.12,C0+1.05,CAOBA,null,'B');for(let u=6.1;u<20.2;u+=1.18)caja(u,u+.9,C1,C1+.03,C0+.18,C0+.86,CAOBA2);caja(5.7,20.6,C1-.16,C1+.06,C0+1.05,C0+1.13,0x3f1b10,null,'B')
 // Tubos del órgano, detrás de la baranda.
 for(let i=0;i<9;i++){const u=EJE-1.6+i*.4,h=2.6-abs(i-4)*.22;torno(u,7.5,[[.13,C0+.2],[.13,C0+.2+h],[0,C0+.24+h]],0xb9b6ab,6)}
 }

 if(toca(3)){
 // --- Naves laterales ---
 function lateral(u,dentro,v0,ventanas,desde){
  const N=[dentro-u>0?1:-1,0,0],[a,e]=[min(u,dentro),max(u,dentro)],c=(a+e)/2,w=(e-a)/2,fin=V1,g=.06*N[0]
  // Muro de afuera con zócalo de piedra y ventanales de marco oscuro.
  let v=v0;const pared=(p,q,y,z,k=CREMA)=>q-p>.02&&cara([[u,y,p],[u,y,q],[u,z,q],[u,z,p]],N,k)
  for(const [p,q,y,z] of [...ventanas,[fin,fin,1,1]]){
   pared(v,p,0,1.35,GRIS);pared(v,p,1.35,TECHO)
   if(q>p){pared(p,q,0,min(1.35,y),GRIS);pared(p,q,min(1.35,y),y);pared(p,q,z,TECHO)
    const f=u-N[0]*.35;cara([[u,y,p],[u,y,q],[f,y,q],[f,y,p]],[0,1,0],CAOBA);cara([[u,z,p],[u,z,q],[f,z,q],[f,z,p]],[0,-1,0],CREMA);for(const [s,t] of [[p,1],[q,-1]])cara([[u,y,s],[f,y,s],[f,z,s],[u,z,s]],[0,0,t],CREMA)
    const o=min(u,u+g),O=max(u,u+g);for(const [s,t,h,k] of [[p-.14,p,y-.14,z+.14],[q,q+.14,y-.14,z+.14],[p,q,y-.14,y],[p,q,z,z+.14]])caja(o,O,s,t,h,k,0x3a1c13)}
   v=q
  }
  cara([[a,TECHO,v0],[e,TECHO,v0],[e,TECHO,fin],[a,TECHO,fin]],[0,-1,0],OSCURO,.9)
  for(let s=v0+.7;s<fin;s+=1.4)caja(a,e,s-.06,s+.06,TECHO-.12,TECHO,0x3a241a,.9,'tB')
  // Arcos de través en cada pilar.
  for(const p of pilares.slice(desde,-1)){
   const A=w*.76,Y=x=>abs(x)<A?2.75+2.35*punta(x/A):2.7
   for(let i=0;i<12;i++){const r=[-w,-A,-A*.9,-A*.7,-A*.45,-A*.2,0,A*.2,A*.45,A*.7,A*.9,A,w],x=r[i],y=r[i+1],m=(x+y)/2,q=abs(m)<A?Y:()=>2.7
    for(const s of [-1,1])cara([[c+x,q(x),p+s*.18],[c+y,q(y),p+s*.18],[c+y,TECHO,p+s*.18],[c+x,TECHO,p+s*.18]],[0,0,s],CREMA)
    if(abs(m)<A){cara([[c+x,q(x),p-.18],[c+y,q(y),p-.18],[c+y,q(y),p+.18],[c+x,q(x),p+.18]],[-m,-1,0],CAL);for(const s of [-1,1])cara([[c+x,q(x),p+s*.21],[c+y,q(y),p+s*.21],[c+y*1.05,q(y)+.13,p+s*.21],[c+x*1.05,q(x)+.13,p+s*.21]],[0,0,s],NERVIO)}}
   const f=u+N[0]*.2;torno(f,p,[[.6,0],[.6,.42]],NEGRO,8,.8,1);torno(f,p,[[.55,.42],[.55,2.55]],[CAOBA,CAOBA2],8,.8,1);torno(f,p,[[.58,2.55],[.6,2.64],[.5,2.78],[0,2.78]],PIEDRA,8,.8,1)
   // Banca contra el muro, entre dos pilares.
   const o=u+N[0]*.08,O=u+N[0]*.55;if(p<44){caja(min(o,O),max(o,O),p+1,p+4.4,.4,.46,BANCA,null,'B');caja(min(o,o+N[0]*.06),max(o,o+N[0]*.06),p+1,p+4.4,.4,1.05,BANCA2);for(const s of [p+1,p+4.36])caja(min(o,O),max(o,O),s,s+.05,0,.95,BANCA2)}
  }
  cara([[a,0,fin],[e,0,fin],[e,TECHO,fin],[a,TECHO,fin]],[0,0,-1],CREMA)
 }
 const este=[];for(let v=13.8;v<48;v+=5.6)este.push([v,v+2.7,1.3,3.6])
 lateral(ESTE[1],ESTE[0],ESTE[2],este,2);lateral(OESTE[0],OESTE[1],OESTE[2],[[41,42.6,1.6,3.6],[46,47.6,1.6,3.6]],6)
 // Testeros de entrada: al oriente, la puerta lateral.
 const [p0,p1]=PUERTA_ESTE,v=ESTE[2];for(const [a,e,y] of [[ESTE[0],p0,0],[p0,p1,2.3],[p1,ESTE[1],0]])cara([[a,y,v],[e,y,v],[e,TECHO,v],[a,TECHO,v]],[0,0,1],CREMA)
 for(const [u,g] of [[p0,1],[p1,-1]]){cara([[u,-SUELO,12.2],[u,-SUELO,v],[u,2.3,v],[u,2.3,12.2]],[g,0,0],CAOBA);caja(u-(g>0?.16:0),u+(g>0?0:.16),v,v+.06,0,2.46,CAOBA);caja(min(u-g*.02,u-g*.72),max(u-g*.02,u-g*.72),v+.06,v+.12,.03,2.26,0x80542f)}
 caja(p0,p1,v,v+.06,2.3,2.46,CAOBA)
 cara([[OESTE[0],0,OESTE[2]],[OESTE[1],0,OESTE[2]],[OESTE[1],TECHO,OESTE[2]],[OESTE[0],TECHO,OESTE[2]]],[0,0,1],CREMA)
 }
 if(!toca(4))return

 // --- Bancas: asiento, espaldar y costados redondeados ---
 for(const [v0,v1] of BANCAS)for(let v=v0+.1;v<v1-.5;v+=1.03)for(const [a,e] of LADOS){
  caja(a+.05,e-.05,v,v+.42,.42,.47,BANCA,null,'B');caja(a+.05,e-.05,v,v+.05,.47,.98,BANCA2,null,'')
  caja(a+.05,e-.05,v-.02,v+.08,.95,1,BANCA);caja(a+.05,e-.05,v-.24,v-.1,.14,.2,BANCA2)
  for(const u of [a,e-.05]){caja(u,u+.05,v-.05,v+.46,0,.62,BANCA2);cara([[u,.62,v-.05],[u,.62,v+.46],[u,.86,v+.2],[u,1.04,v+.06],[u,1.04,v-.05]].slice(0,4),[u===a?-1:1,0,0],BANCA2);cara([[u+.05,.62,v-.05],[u+.05,.62,v+.46],[u+.05,.86,v+.2],[u+.05,1.04,v+.06]],[u===a?-1:1,0,0],BANCA2)}
 }

 // --- Presbiterio ---
 const T=PRESBITERIO-SUELO
 for(let i=0;i<3;i++)caja(7.2,19.1,TARIMA-.9+i*.3,V1,i*.15,(i+1)*.15,i===2?0x69282a:PIEDRA,1.6)
 for(const u of [7.2,19.1]){caja(u-.05,u+.05,TARIMA+.2,V1,0,T+.75,0x3f423f);caja(u-.09,u+.09,TARIMA+.15,V1,T+.75,T+.83,PIEDRA)}
 // Mesa del altar en piedra labrada, con mantel y velas.
 caja(11.5,14.8,47,47.8,T,T+.95,0xcabfa6,1.9);for(let i=0;i<5;i++)caja(11.68+i*.63,12.1+i*.63,46.96,47,T+.2,T+.75,0xa8997c,1.9);caja(11.35,14.95,46.85,47.95,T+.95,T+1.03,0xf5f1e6,2.2)
 for(const u of [11.7,12,14.3,14.6]){torno(u,47.4,[[.05,T+1.03],[.03,T+1.12],[.035,T+1.14],[.035,T+1.42],[0,T+1.43]],0xf4efe0,6);calido(u,T+1.47,47.4,.035)}
 torno(8.65,46.6,[[.32,T],[.3,T+.05],[.1,T+.1],[.1,T+.95],[.3,T+1.02],[.34,T+1.15],[0,T+1.2]],ORO,8);caja(8.3,9,46.5,46.56,T+.35,T+1.05,0x1f3a6b)
 // Retablo de piedra gris: pedestal, pórtico y nicho dorado con la cruz de Jerusalén.
 caja(9.4,16.9,50.3,V1,T,2.6,0xb3aca0,2,'d');caja(9.2,17.1,50.2,V1,2.6,2.78,0xcac3b5,2,'dB')
 for(const u of [11.1,14.6])caja(u,u+.6,50.75,V1,2.78,6.15,0xbab3a6,2.1,'d');caja(10.85,15.45,50.65,V1,6.15,6.5,0xc9c2b4,2.1,'dB');caja(11.1,15.2,50.7,V1,6.5,6.68,0xada698,2,'dB')
 cara([[10.95,6.68,51],[15.35,6.68,51],[EJE,7.35,51]],[0,0,-1],0xc9c2b4,2);cara([[11.7,2.78,51.4],[14.6,2.78,51.4],[14.6,6.15,51.4],[11.7,6.15,51.4]],[0,0,-1],0xc2a254,3)
 for(let i=0;i<7;i++)for(let j=0;j<8;j++)if((i+j)%2)caja(11.74+i*.41,12.08+i*.41,51.36,51.4,2.86+j*.41,3.2+j*.41,0xab8c42,2.8)
 const cruz=(c,g,v)=>{caja(EJE-.72-g,EJE+.72+g,v,51.4,4.98-.13-g,4.98+.13+g,c,2.4);caja(EJE-.13-g,EJE+.13+g,v,51.4,4.98-.72-g,4.98+.72+g,c,2.4);for(const s of [-1,1]){caja(EJE+s*.66-.12-g,EJE+s*.66+.12+g,v,51.4,4.98-.36-g,4.98+.36+g,c,2.4);caja(EJE-.36-g,EJE+.36+g,v,51.4,4.98+s*.66-.12-g,4.98+s*.66+.12+g,c,2.4)}}
 cruz(0xd9c27a,.05,51.3);cruz(0x17233f,0,51.24)
 // El Señor Caído, recostado sobre su urna de plata: bulto sobrio, de túnica oscura.
 caja(12.1,14.2,50.8,51.3,2.78,3.2,0xc9ccca,2.8);caja(12,14.3,50.74,51.3,3.2,3.27,0xe2e4e0,2.8)
 const bulto=(a,e,r,c)=>{const n=7,P=(q,i)=>[q[0],q[1]+r*sin(i*2*PI/n),q[2]+r*cos(i*2*PI/n)];for(let i=0;i<n;i++)cara([P(a,i),P(a,i+1),P(e,i+1),P(e,i)],[0,sin((i+.5)*2*PI/n),cos((i+.5)*2*PI/n)],c,2.6)}
 bulto([12.3,3.4,51],[13.2,3.46,51],.13,0x4c1d24);bulto([13.2,3.46,51],[13.72,3.72,51],.16,0x5a232b);bulto([13.66,3.72,50.94],[13.9,3.42,50.82],.05,0xb78a68);torno(13.86,51,[[.04,3.74],[.11,3.82],[.12,3.94],[.06,4.03],[0,4.05]],0x5b3a28,7,1,1,0,2.6)
 // Ángeles dorados, flores y sedes.
 for(const s of [-1,1]){
  const u=EJE+s*2.75;torno(u,50.75,[[.24,2.78],[.2,3.1],[.13,3.6],[.19,3.95],[.07,4.1],[.11,4.2],[.1,4.34],[0,4.42]],ORO,8,1,1,0,2.4)
  cara([[u+s*.08,3.55,50.88],[u+s*.5,4.45,51],[u+s*.42,3.7,50.96]],[0,0,-1],0xcfae5c,2.4)
  const f=EJE+s*2.1;torno(f,50,[[.16,T],[.2,T+.4],[.12,T+.55]],0xd8d2c4,7);for(let i=0;i<14;i++){const a=i*2.4,r=.1+.028*i;torno(f+r*cos(a),50+r*sin(a),[[0,T+.95-r*.5],[.085,T+1.03-r*.5],[0,T+1.13-r*.5]],[0xb3262c,0xd9485a,0xf0e9e0,0x3f6b34][i%4],5)}
  caja(EJE+s*4.6-.35,EJE+s*4.6+.35,49.8,50.2,T,T+.5,CAOBA);caja(EJE+s*4.6-.35,EJE+s*4.6+.35,50.14,50.22,T+.5,T+1.35,CAOBA2)
 }

 // --- Lámparas de cristal ---
 for(const [v,h] of [[15.4,7.9],[26.6,7.7],[37.8,7.6]]){
  caja(EJE-.015,EJE+.015,v-.015,v+.015,h+1.1,11.5,0x4a4a48);torno(EJE,v,[[.02,h-.55],[.16,h-.3],[.09,h],[.2,h+.25],[.08,h+.6],[.05,h+1.1]],0xdfe6ea,8,1,1,0,2.6)
  for(const [n,r,y] of [[12,1.05,h+.05],[8,.62,h+.55]])for(let i=0;i<n;i++){const a=i*2*PI/n,u=EJE+r*cos(a),w=v+r*sin(a),q=(t,d)=>[EJE+t*r*cos(a),y-.2*sin(t*PI)+d,v+t*r*sin(a)]
   for(let k=0;k<3;k++)cara([q(k/3,0),q((k+1)/3,0),q((k+1)/3,.035),q(k/3,.035)],[-sin(a),0,cos(a)],0xd4dde2,2.6)
   torno(u,w,[[.07,y],[.02,y+.05],[.025,y+.16],[0,y+.17]],0xeef2f4,5,1,1,0,2.6);calido(u,y+.22,w,.055)}
 }
 // Virgen Morena de Monserrate en su retablo dorado y rojo, al fondo de la nave occidental.
 {const c=2.9,z=50.5,k=2
  caja(1,4.8,z-.1,V1,0,1.05,0xb48f42,k,'d');for(let i=0;i<6;i++)caja(1.15+i*.6,1.6+i*.6,z-.14,z-.1,.2,.85,0x7b2a2b,k);caja(.9,4.9,z-.25,V1,1.05,1.13,0xf3efe4,k)
  cara([[1,1.13,51.1],[4.8,1.13,51.1],[4.8,4.4,51.1],[1,4.4,51.1]],[0,0,-1],0x7b2a2b,k);caja(.9,4.9,50.85,V1,4.4,4.75,ORO,k,'dB')
  for(const u of [1.05,2.05,3.6,4.6])torno(u+.08,50.95,[[.13,1.13],[.09,1.3],[.1,2.6],[.09,4.2],[.15,4.4]],ORO,7,1,1,0,2.3)
  caja(2.25,3.55,51,51.1,1.35,3.95,0xe5d9b6,2.6);caja(2.35,3.45,50.97,51,1.45,3.8,0x5d4a2a,2.4)
  caja(2.5,3.3,50.75,51,1.45,1.75,ORO,2.4);torno(c,50.85,[[.3,1.75],[.27,2.2],[.17,2.75],[.2,2.95],[.06,3.02]],0xc9a24c,9,1,.7,0,2.6);torno(c,50.85,[[.04,3],[.095,3.08],[.1,3.2],[.05,3.29]],0x2a1d18,7,1,1,0,2.6);torno(c,50.85,[[.1,3.27],[.14,3.42],[0,3.42]],0xe0c062,7,1,1,0,2.8);torno(c+.02,50.66,[[.09,2.35],[.07,2.55],[.02,2.6]],0xb68c3e,6,1,1,0,2.6);torno(c+.02,50.65,[[.03,2.58],[.055,2.64],[.05,2.72],[0,2.76]],0x2a1d18,6,1,1,0,2.6)
  for(const u of [1.65,4.15]){caja(u-.24,u+.24,51.04,51.1,1.5,3.7,0x8c3434,2);cara([[u-.02,3.3,51],[u+.2,1.9,51],[u-.2,1.9,51]],[0,0,-1],0xe8c335,2.2);cara([[u-.02,3,50.98],[u+.18,1.9,50.98],[u-.02,1.9,50.98]],[0,0,-1],u<c?0xb7282e:0x2a4f9c,2.2)}
  for(let i=0;i<9;i++)torno(c-.8+i*.2,50.42,[[.035,1.13],[.035,1.25+.05*(i%3)]],[0xc23a34,0xe8e2d2,0xd9a33c][i%3],6);for(let i=0;i<9;i++)calido(c-.8+i*.2,1.29+.05*(i%3),50.42,.03)
 }
}
