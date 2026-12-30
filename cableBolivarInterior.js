// Lo de adentro de las estaciones del TransMiCable: acabados, torniquetes, taquilla, señales, cintas, bancas, armadura de la cubierta,
// luminarias y gente. Mirado en fotos públicas de 2019; ninguna entra al juego. Las medidas, los pisos y lo que choca son los de
// cableBolivar.js; el cascarón, el de cableBolivarEstaciones.js. Se arma por turnos al acercarse a una estación y se suelta al alejarse.
import {estaciones,GRADA,LARGOGRADA,PARED,BORDE,CINTA,FINCINTA,PASILLO,POSTE,orilla,pisosEn} from './cableBolivar.js'
import {obra,emblema,renglon,FOSO,BOCA} from './cableBolivarEstaciones.js'
import {anchoDe} from './salitreBTrazos.js'
const {abs,atan2,ceil,cos,floor,hypot,max,min,round,sin,PI}=Math
const M='calMonserrate'
// El cielo tiñe de azul lo que mira arriba y el suelo de pardo lo que mira abajo: el terrazo va más cálido y el cielo raso más frío.
const TERRAZO=['#e8dac0','#e2d4ba','#ecdec5','#e5d7bd'],TACTIL='#c9a545',TACTIL2='#b8943a',BORDEB='#f6ead2',BLOQUE=['#cbbfa6','#c4b89f','#d0c5ad','#c8bca3','#beb299'],PANEL=['#d8d4c9','#d3cfc4','#dbd7cc']
const ACERO='#a9afb1',OSCURO='#2a2d30',PLACA='#c9ccca',LIMA='#a9c23a',BLANCO='#f3f2ee',ROJO='#c32a2c',TUBO='#8b9194'
const azar=(i,j)=>{const v=sin(i*127.1+j*311.7)*43758.5453;return v-floor(v)}
// Punto de la orilla: a `o` metros del foso, recorrida desde la mitad de la media vuelta (l=0) hacia el lado m.
function borde(e,l,m,o){
 const R=BORDE+o
 if(e.eje===undefined)return [l,m*R]
 const arco=PI/2*BORDE;if(l<arco){const a=l/BORDE;return [e.eje-R*cos(a),m*R*sin(a)]}
 return [e.eje+l-arco,m*R]
}
function piezas(k,e){
 const o=obra(k,e),{W,cara,quad,signo}=o
 // Plano de un letrero en un muro lateral o de lado: mira hacia el centro (fd=−1 desde d>0) o hacia afuera.
 const lateral=(t,d,y,fd)=>(u,v,s=0)=>W(t+u*signo*(fd<0?1:-1),y+v,d+fd*s)
 const lamina=(q,luz=1.6)=>(pts,c,s=0)=>{const p=pts.map(([u,v])=>q(u,v,s));k.b.face(M,p,typeof c==='number'?'#'+c.toString(16).padStart(6,'0'):c,p.flatMap(()=>[luz,0]))}
 const tubo=(c,a,b,r,s=r,l=5)=>k.b.rod(M,c,W(...a),W(...b),r,s,l)
 const piso=(c,t0,t1,d0,d1,y,luz=1.5)=>quad(c,W(t0,y,d0),W(t1,y,d0),W(t1,y,d1),W(t0,y,d1),luz)
 const caja=(c,t0,t1,y0,y1,d0,d1,luz=1.4)=>o.caja(c,t0,t1,y0,y1,d0,d1,luz)
 return {...o,lateral,lamina,tubo,piso,caja}
}
const rect=(l,c,u,v,w,h,s=0)=>l([[u,v],[w,v],[w,h],[u,h]],c,s)
function flecha(l,x,y,h,giro,c,s){const a=giro*PI/180,R=([u,v])=>[x+(u*cos(a)-v*sin(a))*h,y+(u*sin(a)+v*cos(a))*h];l([[-.09,-.45],[.09,-.45],[.09,.1],[-.09,.1]].map(R),c,s);l([[-.36,.02],[0,.5],[0,.26],[-.22,-.06]].map(R),c,s);l([[0,.5],[.36,.02],[.22,-.06],[0,.26]].map(R),c,s)}
// Tablero: flecha o emblema a un lado, dos renglones y franja lima. giro: 0 arriba, 90 izquierda, −90 derecha, 180 abajo.
const largo=({texto,abajo})=>max(anchoDe(texto)*.24,abajo?anchoDe(abajo)*.15:0)+.95
function* tablero(p,q,{giro=null,texto,abajo=null},w=0){
 const l=p.lamina(q,1.8);w=max(w,largo({texto,abajo}));const a=-w/2,b=w/2
 rect(l,OSCURO,a,0,b,.62,0);rect(l,LIMA,a,0,b,.05,.012)
 if(giro===null)emblema(l,a+.37,.12,.4,BLANCO,.016);else flecha(l,a+.37,.33,.4,giro,BLANCO,.016)
 yield;yield* renglon(l,texto,{x:a+.76,y:abajo?.3:.21,alto:.24,color:BLANCO,d:.018});if(abajo)yield* renglon(l,abajo,{x:a+.77,y:.12,alto:.13,color:'#cfe07a',d:.018})
}
// Colgado del techo y con dos caras: lo que lee quien entra y lo que lee quien sale.
function* colgante(p,t,d,y,entra,sale={giro:0,texto:'Salida'},techo=null){
 const w=max(largo(entra),largo(sale)),G=.05;yield* tablero(p,p.plano(t-G,d,y,-1),entra,w);yield* tablero(p,p.plano(t+G,d,y,1),sale,w)
 p.caja(OSCURO,t-G+.002,t+G-.002,y+.004,y+.616,d-w/2,d+w/2,1.2)
 if(techo!==null)for(const s of [-1,1])p.tubo(TUBO,[t,y+.6,d+s*(w/2-.3)],[t,techo,d+s*(w/2-.3)],.016,.016,4)
}
function* suelos(p,e){
 const {quad,W,piso}=p,i0=e.W-PARED,A=e.anden,G=e.piso,L=1.5,j=.008
 let n=0
 // Losas de terrazo claro con junta. La curva de la media vuelta se cubre en sectores.
 function* paño(t0,t1,d0,d1,y,luz){
  const a=max(1,round((t1-t0)/L)),b=max(1,round((d1-d0)/L));for(let i=0;i<a;i++)for(let q=0;q<b;q++){const u=t0+(t1-t0)*i/a,v=t0+(t1-t0)*(i+1)/a,f=d0+(d1-d0)*q/b,g=d0+(d1-d0)*(q+1)/b;piso(TERRAZO[floor(azar(i+t0,q+d0)*4)],u+j,v-j,f+j,g-j,y,luz);if(++n%90===0)yield}
 }
 if(!e.sube){
  yield* paño(-1.1,e.eje-BORDE-.02,-i0,i0,G,1.6)
  for(const m of [-1,1]){const f=[BORDE+.02,i0].map(d=>d*m).sort((a,b)=>a-b);yield* paño(e.eje,e.fondo-.3,...f,A,1.6)
   // Entre la recta y la media vuelta.
   const N=10,q=i=>{const a=i*PI/2/N;return [e.eje-(BORDE+.02)*cos(a),m*(BORDE+.02)*sin(a)]};for(let i=0;i<N;i++){const [t,d]=q(i),[u,f]=q(i+1),x=e.eje-BORDE-.02;if(i)quad(TERRAZO[i%4],W(x,A,d),W(t,A,d),W(u,A,f),W(x,A,f),1.6);else quad(TERRAZO[0],W(x,A,d),W(x,A,d+.001*m),W(u,A,f),W(x,A,f),1.6)}
   const D=[(BORDE+.02)*m,i0*m].sort((a,b)=>a-b);yield* paño(e.eje-BORDE-.02,e.eje,...D,A,1.6)}
 }else{
  const V=e.va,[g]=GRADA(e);yield* paño(-1.1,V,-i0,i0,G,1.6)
  for(const m of [-1,1]){const L=LARGOGRADA(e,m),R=V+L,[,h1]=GRADA(e,m);yield* paño(R,e.fondo-.3,...[BORDE+.02,i0].map(d=>d*m).sort((a,b)=>a-b),A,1.6)
   // Huella oscura de cada peldaño y pasamanos a los dos lados.
   const N=ceil(e.sube/.168);for(let i=0;i<N;i++){const t=V+i*L/N,y=G+(i+1)*e.sube/N+.004;piso(i===0||i===N-1?TACTIL:'#6d6a63',t+.01,t+.06,...[g+.02,h1-.02].map(d=>d*m).sort((a,b)=>a-b),y,1.6)}
   const n=e.id==='manitas'?8:4;for(let i=0;i<=n;i++){const a=V+L*i/n,y=G+e.sube*i/n;for(const [d,s] of [[g+.07,-1],[h1-.08,1]]){p.tubo(ACERO,[a,y+.6,m*(d+s*.05)],[a,y+.95,m*d],.014,.014,4);for(const h of [.62,.95])if(i<n)p.tubo(ACERO,[a,y+h,m*d],[V+L*(i+1)/n,G+e.sube*(i+1)/n+h,m*d],.024)}}yield
   for(const d of [g+.07,h1-.08])for(const h of [.62,.95])p.tubo(ACERO,[V-.3,G+h,m*d],[V,G+h,m*d],.024)
   piso(TACTIL,V-.45,V-.1,...[g+.1,h1-.1].map(d=>d*m).sort((a,b)=>a-b),G+.004)
   // Baranda del andén sobre la grada.
   baranda(p,e,[[R,m*(BORDE+.05)],[R,m*(g-.06)]],A);baranda(p,e,[[V+.25,m*(g-.13)],[R,m*(g-.13)]],A);if(h1<i0-.1){baranda(p,e,[[V+.25,m*(h1+.11)],[R,m*(h1+.11)]],A);baranda(p,e,[[R,m*(h1+.11)],[R,m*(i0-.05)]],A)}yield}
 }
 // Canto claro y franja táctil siguiendo la orilla.
 const fin=e.eje!==undefined?PI/2*BORDE+e.fondo-.5-e.eje:e.fondo-.5,paso=e.eje!==undefined?.55:2.4
 for(const m of [-1,1]){let l=e.eje!==undefined?0:e.va+LARGOGRADA(e,m)+.1,i=0;while(l<fin-.01){const u=min(fin,l+(e.eje!==undefined&&l<PI/2*BORDE?paso:2.4)),q=(o,x,y)=>{const [t,d]=borde(e,x,m,o);return W(t,A+y,d)},f=(c,o,r,y)=>{const v=[q(o,l,y),q(r,l,y),q(r,u,y),q(o,u,y)];quad(c,...(m<0?v:v.reverse()),1.7)}
   f(BORDEB,-.02,.3,.004);f(TACTIL,.3,.56,.006);f(TACTIL2,.39,.41,.008);f(TACTIL2,.46,.48,.008);l=u;if(++i%8===0)yield}}
 // Canto del andén hacia el foso.
 yield
}
function baranda(p,e,pts,y,alto=1.06){
 for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,round(l/1.5)),q=s=>[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s]
  // En el codo de Manitas la baranda larga se parte para seguir la curva.
  const tr=e.id==='manitas'?n:1;for(const h of [.3,.55,.8,alto])for(let j=0;j<tr;j++){const [t,d]=q(j/tr),[T,D]=q((j+1)/tr);p.tubo(ACERO,[t,y+h,d],[T,y+h,D],h===alto?.026:.014,h===alto?.026:.014,h===alto?6:4)}
  for(let j=0;j<=n;j++){const [t,d]=q(j/n);p.tubo('#8f9698',[t,y,d],[t,y+alto,d],.022,.022,5)}}
}
function* muros(p,e){
 const {lamina,lateral,plano,caja,quad,W}=p,i0=e.W-PARED,G=e.piso,A=e.anden,zoc=e.id==='paraiso'?G+2.9:A+.85,F=e.fondo;let n=0
 // Hiladas de bloque a la vista, o paneles de concreto claro donde el muro sube dos pisos.
 function* hiladas(l,u0,u1,y0,y1,alto,largo,col,luz){rect(l,'#a89c84',u0,y0,u1,y1,-.008);const f=max(1,round((y1-y0)/alto)),h=(y1-y0)/f;for(let i=0;i<f;i++){let u=u0-(i%2?largo/2:0),j=0;for(;u<u1-.02;u+=largo,j++){const a=max(u,u0),b=min(u+largo,u1);if(b-a<.04)continue;rect(l,col[floor(azar(i*7+u0,j*3+y0)*col.length)],a+.008,i*h+.008,b-.008,(i+1)*h-.004,0);if(++n%80===0)yield}}}
 for(const m of [-1,1]){
  // Costados. En Manitas van por tramos para seguir la curva.
  const T=e.id==='manitas'?13:1;for(let i=0;i<T;i++){const a=.3+(F-.6)*i/T,b=.3+(F-.6)*(i+1)/T,c=(a+b)/2,x=(b-a)/2,q=e.id==='manitas'?(u,v,s=0)=>{const t=c+u*p.signo*(m>0?1:-1);return W(t,G+v,m*(i0-s))}:lateral(c,m*i0,G,-m)
   yield* hiladas(lamina(q,1.5),-x,x,0,zoc-G,e.sube?.8:.42,e.sube?1.6:.84,e.sube?PANEL:BLOQUE,1.5)}
  caja('#8f9698',.3,F-.3,zoc,zoc+.05,m>0?i0-.12:-i0,m>0?i0:-i0+.12);yield
  // Fondo, a los lados de la boca.
  yield* hiladas(lamina(plano(F-.31,m*(i0+BOCA+.45)/2,A,-1),1.4),-(i0-BOCA-.45)/2,(i0-BOCA-.45)/2,0,zoc-A,.42,.84,BLOQUE,1.4)
 }
 // Frente por dentro, entre las puertas.
 const top=e.sube?A-FOSO-.02:e.id==='paraiso'?zoc:G+3.2;let d=-i0;const cierra=function*(a,b){if(b-a<.1)return;yield* hiladas(lamina(plano(.31,(a+b)/2,G,1),1.5),-(b-a)/2,(b-a)/2,0,top-G,.42,.84,BLOQUE,1.5)}
 for(const [c,v] of e.puertas){yield* cierra(d,c-v);d=c+v}yield* cierra(d,i0)
 if(e.sube){
  // Muro de los cuartos técnicos con su puerta metálica, y costado de cada grada.
  const V=e.va,[g]=GRADA(e)
  for(const m of [-1,1]){
   const L=LARGOGRADA(e,m),R=V+L,[,h1]=GRADA(e,m),x0=2.45,x1=g-.03,l=lamina(plano(V-.012,m*(x0+x1)/2,G,-1),1.7);yield* hiladas(l,-(x1-x0)/2,(x1-x0)/2,0,A-FOSO-G,.42,.84,BLOQUE,1.7)
   if(m>0){const q=lamina(plano(V-.02,3.86,G,-1),1.5);rect(q,'#7c8487',-.48,0,.48,2.05,0);rect(q,'#c9ccca',.3,1,.38,1.06,.03)}
   for(const f of h1<i0-.1?[g-.005,h1+.005]:[g-.005])for(let i=0,N=e.id==='manitas'?12:6;i<N;i++){const t=V+L*i/N,u=V+L*(i+1)/N,y=G+e.sube*i/N,z=G+e.sube*(i+1)/N,D=m*f,q=[W(t,y-.05,D),W(u,z-.05,D),W(u,A,D),W(t,A,D)];quad(PANEL[i%3],...(m>0?q:q.reverse()),1.5)}
   if(h1<i0-.1)yield* hiladas(lamina(plano(V-.012,m*(h1+i0)/2,G,-1),1.7),-(i0-h1)/2,(i0-h1)/2,0,A-.03-G,.42,.84,BLOQUE,1.7)
   caja('#8f9698',V,R,A,A+.04,m>0?g-.25:-g,m>0?g:-g+.25);yield
  }
 }
 yield
}
function* techo(p,e){
 const {W,quad,caja,tubo,k}=p,i0=e.W-PARED,H=e.cable+2.83,F=e.fondo,A=e.anden
 // Lámina clara acanalada y cerchas de tubo.
 const N=ceil((F-.6)/2.6);for(let i=0;i<N;i++){const a=.3+(F-.6)*i/N,b=.3+(F-.6)*(i+1)/N;for(let j=0;j<6;j++){const c=-i0+2*i0*j/6,d=c+2*i0/6;quad(j%2?'#dce8f7':'#e8f1fc',W(a,H,d),W(b,H,d),W(b,H,c),W(a,H,c),.9)}if(i%6===5)yield}
 const n=max(3,round((F-1)/5.2)),y=H-.12,z=H-.95
 for(let i=0;i<=n;i++){const t=.6+(F-1.2)*i/n
  tubo(TUBO,[t,y,-i0],[t,y,i0],.07,.07,6);tubo(TUBO,[t,z,-i0+.3],[t,z,i0-.3],.06,.06,6)
  for(let j=0,q=8;j<q;j++){const a=-i0+.3+(2*i0-.6)*j/q,b=-i0+.3+(2*i0-.6)*(j+1)/q;tubo(TUBO,[t,j%2?y:z,a],[t,j%2?z:y,b],.034,.034,5)}
  for(const m of [-1,1])tubo('#9d988d',[t,A,m*(i0-.02)],[t,y,m*(i0-.02)],.13,.13,8);yield
 }
 for(const d of [-i0*.66,-i0*.33,0,i0*.33,i0*.66])for(let i=0;i<n;i++){const a=.6+(F-1.2)*i/n,b=.6+(F-1.2)*(i+1)/n;tubo(TUBO,[a,y,d],[b,y,d],.045,.045,5)}yield
 // Luminarias colgadas.
 for(let i=0;i<n;i++)for(const m of [-1,1]){const t=.6+(F-1.2)*(i+.5)/n;for(const d of [5.4,i0-1.6]){if(d<5.5&&i0<10&&i%2)continue;lampara(p,t,m*d,z-.35,H)}if(i%3===2)yield}
 if(e.sube){
  // Vestíbulo: bajo la bandeja de las cabinas el cielo es liso, con tubos de luz.
  const Y=A-FOSO-.14;quad('#e8f1fc',W(.3,Y,BOCA),W(e.va,Y,BOCA),W(e.va,Y,-BOCA),W(.3,Y,-BOCA),2.2)
  for(const d of [-2.6,0,2.6]){caja('#cfd2d1',.9,e.va-.5,Y-.07,Y,d-.09,d+.09,2);k.b.face('warm',[W(.95,Y-.075,d+.06),W(e.va-.55,Y-.075,d+.06),W(e.va-.55,Y-.075,d-.06),W(.95,Y-.075,d-.06)],'#ffffff')}
 }
 yield
}
function lampara(p,t,d,y,H){const {W,caja,tubo}=p;tubo(TUBO,[t,y+.1,d],[t,H,d],.01,.01,4);caja('#d4d7d6',t-.32,t+.32,y,y+.1,d-.16,d+.16,2);p.k.b.face('warm',[W(t-.29,y-.004,d+.13),W(t+.29,y-.004,d+.13),W(t+.29,y-.004,d-.13),W(t-.29,y-.004,d-.13)],'#ffffff')}
function* torniquetes(p,e){
 const {caja,tubo,plano,lamina}=p,G=e.piso,f=e.filtro
 for(const q of e.pasos){
  for(let i=0;i<=q.n;i++){const x=q.d0+i*PASILLO
   caja('#c4c8c9',f-.42,f+.42,G,G+1.02,x-POSTE,x+POSTE);caja('#8f9698',f-.43,f+.43,G+1.02,G+1.05,x-POSTE-.01,x+POSTE+.01);for(const t of [f-.38,f+.38])tubo('#b5babb',[t,G+1.04,x],[t,G+2.18,x],.03,.03,6)
   // Peine de barras recogido contra el poste: el paso queda libre.
   for(let j=0;j<7;j++)tubo('#9aa1a3',[f-.36,G+1.14+j*.15,x],[f+.36,G+1.14+j*.15,x],.013,.013,4)
   const l=lamina(plano(f-.425,x,G,-1),2);rect(l,'#1d4f8f',-.08,.72,.08,.94,.004);rect(l,BLANCO,-.045,.8,.045,.87,.008);yield}
  caja('#c4c8c9',f-.2,f+.2,G+2.16,G+2.4,q.d0-POSTE,q.d1+POSTE)
  for(let i=0;i<q.n;i++){const x=q.d0+(i+.5)*PASILLO,sale=i===q.n-1;for(const h of [-1,1]){const l=lamina(plano(f+h*.2,x,G+2.18,h),3.4);rect(l,'#1b1e21',-.2,.02,.2,.2,.004);if(h<0===sale){l([[-.07,.05],[-.045,.05],[.07,.17],[.045,.17]],'#e0393a',.01);l([[.045,.05],[.07,.05],[-.045,.17],[-.07,.17]],'#e0393a',.01)}else flecha(l,0,.11,.15,0,'#58c24a',.01)}}
  yield
 }
 for(const [a,b,c,d] of e.barandas)baranda(p,e,[[a,c],[b,d]],G,1.1)
 yield
}
// Mapa de la línea: las cuatro estaciones sobre el trazo lima, con la de aquí en rojo.
function* mapa(p,q,k){
 const l=p.lamina(q,2);rect(l,'#5d6467',-1.42,-.04,1.42,1.36,0);rect(l,'#f4f3ee',-1.36,.02,1.36,1.3,.01);rect(l,OSCURO,-1.36,1.04,1.36,1.3,.014);emblema(l,-1.18,1.07,.19,BLANCO,.018);yield* renglon(l,'TransMiCable',{x:-.98,y:1.11,alto:.13,color:BLANCO,d:.018})
 const P=[[-1.05,.28],[-.35,.45],[.35,.6],[1.05,.86]];for(let i=1;i<4;i++){const [a,b]=P[i-1],[c,d]=P[i];l([[a,b-.022],[c,d-.022],[c,d+.022],[a,b+.022]],LIMA,.016)}
 for(let i=0;i<4;i++){const [x,y]=P[i],n=10,r=i===k?.075:.055;for(const [R,c,s] of [[r,i===k?ROJO:'#4d5a1c',.02],[r*.55,'#ffffff',.024]])for(let j=1;j<n-1;j++){const v=a=>[x+R*cos(a*2*PI/n),y+R*sin(a*2*PI/n)];l([v(0),v(j),v(j+1)],c,s)}
  yield* renglon(l,estaciones[i].nombre,{x:i===3?x-.25:x,y:y+(i===3?.09:-.19),alto:.075,color:i===k?ROJO:OSCURO,d:.018,centro:true})}
}
// Mostrador con vidrio, su cuarto iluminado y el letrero. q lleva (a lo largo, alto, hacia el público) al mundo.
function* taquilla(p,q,vidrio,ancho,fondo,m){
 const l=p.lamina(q,2.1),a=ancho/2,V=(u,v,s)=>q(u,v,s),c=(co,pts,luz=2)=>p.k.b.face(M,pts.map(x=>V(...x)),co,pts.flatMap(()=>[luz,0]))
 c('#d9d6cb',[[-a,.02,-fondo],[a,.02,-fondo],[a,2.4,-fondo],[-a,2.4,-fondo]]);for(const s of [-1,1])c('#cfcabd',[[s*a,.02,-fondo],[s*a,.02,0],[s*a,2.4,0],[s*a,2.4,-fondo]]);c('#eceae3',[[-a,2.4,-fondo],[a,2.4,-fondo],[a,2.4,0],[-a,2.4,0]],3)
 p.k.b.face('warm',[[-a*.6,2.39,-fondo*.6],[a*.6,2.39,-fondo*.6],[a*.6,2.39,-fondo*.45],[-a*.6,2.39,-fondo*.45]].map(x=>V(...x)),'#ffffff');yield
 // Antepecho, mostrador y montantes.
 c('#c4b89f',[[-a,0,0],[a,0,0],[a,1.02,0],[-a,1.02,0]],1.8);c('#8f9698',[[-a,1.02,.16],[a,1.02,.16],[a,1.02,-.5],[-a,1.02,-.5]]);c('#7c8285',[[-a,.96,.16],[a,.96,.16],[a,1.02,.16],[-a,1.02,.16]]);c('#7c8285',[[-a,.96,0],[a,.96,0],[a,.96,.16],[-a,.96,.16]])
 const n=max(2,round(ancho/1.2));for(let i=0;i<=n;i++){const u=-a+ancho*i/n;rect(l,'#5d6467',u-.03,1.02,u+.03,2.4,.012)}rect(l,'#5d6467',-a,2.05,a,2.11,.012)
 for(let i=0;i<n;i++){const u=-a+ancho*(i+.5)/n;rect(l,'#1b1e21',u-.17,1.03,u+.17,1.1,.02);c('#23272b',[[u-.24,1.12,-.42],[u+.24,1.12,-.42],[u+.24,1.46,-.46],[u-.24,1.46,-.46]],1);rect(l,LIMA,u-.12,1.8,u+.12,1.98,.004)}
 if(vidrio)p.k.b.face(vidrio,[V(-a,1.02,.002),V(a,1.02,.002),V(a,2.4,.002),V(-a,2.4,.002)],'#9fb4bb',[0,0,1,0,1,1,0,1]);yield
 rect(l,OSCURO,-a,2.4,a,2.86,.03);rect(l,LIMA,-a,2.4,a,2.45,.04);yield* renglon(l,'Taquilla',{x:0,y:2.53,alto:.25,color:BLANCO,d:.045,centro:true})
}
function* andenes(p,e,vidrio){
 const {caja,tubo,plano,lamina,quad,W,piso}=p,A=e.anden,i0=e.W-PARED,F=e.fondo
 // Cinta roja en parales negros, donde no se aborda: la media vuelta y la punta por donde salen las cabinas.
 const parales=pts=>{for(let i=0;i<pts.length;i++){const [t,d]=pts[i];tubo('#1b1c1e',[t,A,d],[t,A+.025,d],.16,.15,8);tubo('#1b1c1e',[t,A,d],[t,A+.96,d],.03,.03,6);if(i){const [u,f]=pts[i-1];quad(ROJO,W(u,A+.86,f),W(t,A+.86,d),W(t,A+.92,d),W(u,A+.92,f),1.6)}}}
 for(const m of [-1,1]){
  const R=e.sube?e.va+LARGOGRADA(e,m):e.eje
  if(e.eje!==undefined){const l=PI/2*BORDE+FINCINTA;parales(Array.from({length:6},(_,i)=>borde(e,l*i/5,m,CINTA+.03)));yield}
  parales([F-3.1,F-1.7,F-.45].map(t=>[t,m*(BORDE+CINTA+.03)]));yield
  // Aquí se aborda: flechas amarillas en el piso hacia la cabina, a lo largo del tramo de puertas abiertas.
  const t0=R+FINCINTA+1.2,t1=F-4.2,N=max(3,round((t1-t0)/2.3)),sale=e.eje===undefined||m>0===e.entra<0
  for(let i=0;i<=N;i++){const t=t0+(t1-t0)*i/N;for(const [o,c] of [[1.25,sale?'#e2c62f':'#2f66a8']]){const v=(u,w)=>{const x=(BORDE+o+(sale?-w:w))*m;return W(t+u,A+.009,x)},f=q=>{const r=q.map(([a,b])=>v(a,b));quad(c,...(m<0===sale?r:r.reverse()),2)}
    f([[-.06,-.3],[.06,-.3],[.06,.1],[-.06,.1]]);f([[-.24,.02],[0,.32],[0,.14],[-.15,-.05]]);f([[0,.32],[.24,.02],[.15,-.05],[0,.14]])}}yield
  // Bancas contra el costado, canecas y extintor.
  for(const [t,d0,d1,y,alto] of e.bancas.filter(q=>q[1]*m>0)){caja('#a5612d',t,t+2.1,y+.42,y+.47,d0,d1);caja('#96562a',t,t+2.1,y+.58,y+.9,m>0?d1-.06:d0,m>0?d1:d0+.06);for(const q of [t+.25,t+1.85])caja('#4a4f52',q-.04,q+.04,y,y+.42,d0+.06,d1-.06)}yield
 }
 for(const [t,d,y] of e.canecas)for(const [i,c] of ['#4b5054','#2560a8','#2f7d46'].entries()){const x=t+i*.55;caja(c,x,x+.46,y,y+.8,d,d+.46);caja('#24272a',x-.01,x+.47,y+.8,y+.9,d-.01,d+.47);caja(BLANCO,x+.1,x+.36,y+.35,y+.6,d>0?d-.008:d+.46,d>0?d:d+.468,1.6)}
 yield
 if(e.control){
  // Puesto de control: bloque a media altura, vidrio alrededor y rejilla arriba.
  const [a,b,c,d]=e.control;caja('#cbbfa6',a,b,A,A+1.12,c,d);caja('#b8bcbc',a,b,A+2.2,A+2.7,c,d,1.8);for(let i=0;i<5;i++)caja('#969c9e',a-.02,b+.02,A+2.26+i*.08,A+2.3+i*.08,d-.02,d+.02);for(const [t,x] of [[a,d],[b,d],[a,c],[b,c]])caja('#b8bcbc',t-(t===a?0:.12),t+(t===a?.12:0),A+1.12,A+2.2,x-(x===d?.12:0),x+(x===d?0:.12))
  for(const t of [a+(b-a)/3,a+2*(b-a)/3])caja('#8f9698',t-.03,t+.03,A+1.12,A+2.2,d-.05,d);caja('#4a5054',a+.2,b-.2,A+1.12,A+1.4,d-1.1,d-.5);caja('#dfe9ee',a+.5,a+1.2,A+1.42,A+1.8,d-.86,d-.82,4);caja('#dfe9ee',a+1.6,a+2.3,A+1.42,A+1.8,d-.86,d-.82,4)
  if(vidrio){const f=(...v)=>k5(p,vidrio,v);f(W(a+.12,A+1.12,d-.02),W(b-.12,A+1.12,d-.02),W(b-.12,A+2.2,d-.02),W(a+.12,A+2.2,d-.02));f(W(a+.02,A+1.12,c+.12),W(a+.02,A+1.12,d-.12),W(a+.02,A+2.2,d-.12),W(a+.02,A+2.2,c+.12))}
  yield
 }
 // El eje de la máquina de Manitas atraviesa el andén dentro de un tubo de vidrio.
 if(e.id==='manitas'){tubo('#b98a32',[13,A-FOSO,0],[13,e.cable-.12,0],.36,.36,12);caja('#9d988d',12,14,A-FOSO,A-FOSO+.25,-1,1);for(const q of [0,1,2,3]){const a=q*PI/2+.78;tubo(ACERO,[13+.62*cos(a),A-FOSO,.62*sin(a)],[13+.62*cos(a),e.cable-.12,.62*sin(a)],.03,.03,5)}yield}
}
const k5=(p,m,v)=>p.k.b.face(m,v,'#9fb4bb',[0,0,1,0,1,1,0,1])
function* senales(p,e,k){
 const {plano}=p,G=e.piso,A=e.anden,H=e.cable+2.75,i0=e.W-PARED,F=e.fondo
 if(!e.sube){
  // Al entrar: a la derecha se aborda, a la izquierda llegan.
  const l=-e.entra,destino='Hacia '+(e.id==='tunal'?'Mirador del Paraíso':'Portal Tunal'),aqui={giro:0,texto:'Aborde aquí',abajo:destino},llega={giro:null,texto:'Llegadas'}
  yield* colgante(p,e.filtro+.1,l*4.6,G+2.52,{giro:-90,texto:'Abordaje',abajo:destino});yield* colgante(p,e.filtro+.1,-l*4.6,G+2.52,{giro:90,texto:'Llegadas'})
  for(const t of [e.eje+3.4,e.eje+13]){yield* colgante(p,t,l*(BORDE+2.2),A+2.7,aqui,undefined,H);yield* colgante(p,t,-l*(BORDE+2.2),A+2.7,llega,undefined,H)}
  // El mapa va sobre la baranda de los torniquetes, en dos parales.
  const d=(e.pasos[0].d0-i0)/2-.2;yield* mapa(p,plano(e.filtro+.06,d,G+.9,-1),k);for(const s of [-1.2,1.2])p.tubo('#5d6467',[e.filtro+.1,G,d+s],[e.filtro+.1,G+2.2,d+s],.03,.03,5)
 }else{
  const V=e.va
  for(const m of [-1,1]){
   const R=V+LARGOGRADA(e,m),[g,h]=GRADA(e,m),c=(g+h)/2
   const abajo='Hacia '+(m>0?'Mirador del Paraíso':'Portal Tunal')
   const k=e.pasos.findIndex(q=>(q.d0+q.d1)*m>0)
   // Sobre los torniquetes de cada puerta, o al pie de la grada que no tiene puerta.
   if(k<0)yield* colgante(p,V+.1,m*c,A-.05,{giro:0,texto:'Suba al andén',abajo},undefined,H);else yield* colgante(p,e.filtro+.05,(e.pasos[k].d0+e.pasos[k].d1)/2,G+2.42,{giro:0,texto:'Suba al andén',abajo})
   for(const t of [R+4.6,F-7])yield* colgante(p,t,m*(BORDE+2.6),A+2.7,{giro:m*e.entra>0?-90:90,texto:'Aborde aquí',abajo},undefined,H)
  }
  // En el muro del fondo: para dónde queda el otro andén, donde hay una sola puerta; y la salida, por dentro, sobre cada una.
  if(e.puertas.length===1)yield* tablero(p,plano(V-.03,3.8,G+2.13,-1),{giro:90*e.entra,texto:'Otro andén',abajo:'Hacia Mirador del Paraíso'})
  for(const [d] of e.puertas)yield* tablero(p,plano(.34,d,min(A-.5,G+2.75)+.02,1),{giro:0,texto:'Salida'})
  yield* mapa(p,plano(V-.03,-3.86,G+.8,-1),k)
 }
}
// Todo lo quieto de la estación k. b: Batch en coordenadas del mundo; vidrio: material transparente, o null.
export function* interior(b,k,vidrio=null){
 const e=estaciones[k],p=piezas({b,altura:()=>0},e);p.k={b}
 yield* suelos(p,e);yield* muros(p,e);yield* techo(p,e);yield* torniquetes(p,e);yield* andenes(p,e,vidrio)
 if(e.sube)yield* taquilla(p,p.plano(e.va,0,e.piso,-1),vidrio,4.8,2.2)
 else{const [a,c,d]=e.taquilla;caja0(p,e);yield* taquilla(p,p.lateral((a+c)/2,d,e.piso,-1),vidrio,c-a,2.9)}
 yield* senales(p,e,k)
}
function caja0(p,e){const [a,b,c,d]=e.taquilla,G=e.piso;p.quad('#d6d3c9',p.W(a,G+2.88,c),p.W(b,G+2.88,c),p.W(b,G+2.88,d),p.W(a,G+2.88,d),1.4);p.caja('#cbbfa6',b-.06,b,G,G+2.88,c,d,1.6);p.caja('#cbbfa6',a,a+.02,G,G+2.88,c,d,1.6)}

// ---------- Gente ----------
const PERSONAS=['mujer07','hombre17','mujer14','hombre07','mujer11','hombre04'],GUARDA='obrero01'
// Quietos, de cableBolivar.js, y unos pocos que caminan de la puerta al andén y vuelven.
export function gente(k,serie=k*5){
 const e=estaciones[k],l=[],rumbo=(t,d,T,D)=>{const [x,z]=e.L.xz(e.s(t),d),[X,Z]=e.L.xz(e.s(T),D);return atan2(X-x,z-Z)}
 const cota=(t,d,y)=>{let h=null;pisosEn(e,t,d,q=>{if(h===null||abs(q-y)<abs(h-y))h=q});return h}
 for(const [t,d,T,D,alto,quien] of e.quietos){const [x,z]=e.L.xz(e.s(t),d),y=cota(t,d,alto?e.anden:e.piso);l.push({x,z,y:y??(alto?e.anden:e.piso),a:rumbo(t,d,T,D),v:0,persona:quien??PERSONAS[serie++%6],fase:serie*.37%1})}
 for(const r of e.rutas){
  const X=[],Z=[],Y=[];let y=e.piso;for(let i=1;i<r.length;i++){const [a,b]=r[i-1],[c,d]=r[i],n=max(1,round(hypot(c-a,d-b)/.4));for(let q=i>1?1:0;q<=n;q++){const t=a+(c-a)*q/n,f=b+(d-b)*q/n;y=cota(t,f,y)??y;const [x,z]=e.L.xz(e.s(t),f);X.push(x);Z.push(z);Y.push(y)}}
  l.push({ruta:{X,Z,Y,n:X.length-1},s:azar(k,l.length)*(X.length-1),va:1,paso:1.05+.2*azar(l.length,k),pausa:0,x:X[0],z:Z[0],y:Y[0],a:0,v:0,persona:PERSONAS[serie++%6],fase:serie*.61%1})
 }
 return l
}
export function andar(o,dt){
 const r=o.ruta;if(!r)return
 if(o.pausa>0){o.pausa-=dt;o.v=0;return}
 o.s+=o.va*o.paso*dt/.4;if(o.s>=r.n||o.s<=0){o.s=max(0,min(r.n-.001,o.s));o.va*=-1;o.pausa=3+5*azar(o.s,o.paso*9)}
 const i=min(r.n-1,floor(o.s)),f=o.s-i,x=r.X[i]+(r.X[i+1]-r.X[i])*f,z=r.Z[i]+(r.Z[i+1]-r.Z[i])*f
 const a=atan2((r.X[i+1]-r.X[i])*o.va,-(r.Z[i+1]-r.Z[i])*o.va);let g=a-o.a;g-=2*PI*round(g/2/PI);o.a+=g*min(1,dt*7)
 o.x=x;o.z=z;o.y=r.Y[i]+(r.Y[i+1]-r.Y[i])*f;o.v=o.paso
}
