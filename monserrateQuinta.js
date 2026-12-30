// Jardín y corredor de la Quinta de Bolívar: senderos de piedra, fuente de mármol, setos, eras de flores, la tapia crema
// de zócalo rojo con su portón, y el corredor de pies derechos de la casa. Contra fotos de calle de 2012 y 2026.
// `k` es el taller de oro.js; los trazos, en metros del juego. El sitio exacto de cada era es supuesto.
const {abs,cos,hypot,max,min,sin,PI}=Math
export const FUENTE=[2752.4,7877.6]
const borde=(a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],l=hypot(u,v);return {l,p:(s,d=0)=>[a[0]+(u*s+v*d)/l,a[1]+(v*s-u*d)/l]}}
const aro=(x,z,r,n)=>Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)])
// Tapia: del edificio de la calle 21 hacia el norte y el oriente, con el portón entre el metro 1,5 y el 3,9.
const TAPIAS=[[[2746.6,7894.6],[2709.4,7821.6]],[[2709.4,7821.6],[2776.4,7788]]],PORTON=[1.5,3.9]
export function murosQuinta(rect){
 TAPIAS.forEach(([a,b],i)=>{const e=borde(a,b),g=Math.atan2(b[1]-a[1],b[0]-a[0]);for(const [s,t] of i?[[0,e.l]]:[[0,PORTON[0]],[PORTON[1],e.l]]){const [x,z]=e.p((s+t)/2);rect(x,z,t-s,.4,g)}})
 rect(...FUENTE,2.9,2.9)
 const e=casa;for(const [s,t] of BARANDAS){const [x,z]=e.p((s+t)/2,2.1);rect(x,z,t-s,.24,Math.atan2(2756.2-2769,7850.6-7875.6)+PI/2)}
}
// Frente de la casa que mira al jardín.
const casa=borde([2769,7875.6],[2756.2,7850.6]),BARANDAS=[[.2,6.4],[8.8,17.4],[19.8,27.8]] // los huecos son las dos entradas
const HONDO=2.2,GRADA=1.25,pasos=[[6.4,8.8],[17.4,19.8]]
let suelo=null
const cotaCorredor=altura=>suelo??=max(...[0,7,14,21,28].map(s=>altura(...casa.p(s,1.1))))+.22
// Piso del corredor y de sus dos entradas en grada: lo pone subidaMonserrate.js entre las capas de pisosCerro.js.
export function capaQuinta(altura){
 const L=casa.l,U=[(2756.2-2769)/L,(7850.6-7875.6)/L],en=(x,z)=>{const a=x-2769,b=z-7875.6;return [a*U[0]+b*U[1],a*U[1]-b*U[0]]},puerta=s=>pasos.some(([a,b])=>s>a&&s<b)
 return {x0:2752,x1:2772,z0:7848,z1:7879,
  piso(x,z,y){const [s,d]=en(x,z);if(s<0||s>L||d<0||d>HONDO+GRADA||d>HONDO&&!puerta(s))return null;const c=cotaCorredor(altura),h=d<=HONDO?c:c+(altura(x,z)+.2-c)*(d-HONDO)/GRADA;return abs(h-y)>.45?null:h},
  choca(x,z,r,y){const [s,d]=en(x,z);if(y>cotaCorredor(altura)+3||s<-r||s>L+r||d<0||d>HONDO+r)return false;return d<.12+r||(d>HONDO-.25-r&&!puerta(s-r)&&!puerta(s+r)&&d<HONDO+.05+r)||s<.05+r&&d<HONDO||s>L-.05-r&&d<HONDO}}
}
const SENDAS=[[1.3,[[2744.9,7892.6],[2747,7887.5],[2747.6,7882],[2749.6,7878.8]]],[1.1,[[2753.8,7874.8],[2756.8,7870.8],[2763,7870]]],[1,[[2750.4,7875.2],[2748.6,7868],[2749.4,7860.5],[2749,7852],[2752.6,7845.2]]],
 [1,[[2749,7852],[2741,7849],[2736.5,7841.5],[2729.5,7836]]],[1,[[2752.6,7845.2],[2757,7834],[2756.6,7823.6],[2750,7815.5],[2740,7816],[2733,7823],[2729.5,7836]]],[1,[[2758,7860.3],[2749.4,7860.5]]]]
const FLORES=['#c23a4a','#e0a93a','#d9dfe6','#a0558f','#e2c7cf']
export function* quinta(k,n){
 const H=(p,y,m,c)=>k.horizontal(p,q=>k.altura(...q)+y,m,c),ladoDe=(e,s,d)=>e.p(s,d)
 // Donde se cruza otro sendero no van setos ni eras.
 const cruza=(i,q)=>SENDAS.some(([w,p],j)=>j!==i&&p.some((b,k)=>{if(!k)return false;const a=p[k-1],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((q[0]-a[0])*u+(q[1]-a[1])*v)/(u*u+v*v)));return hypot(q[0]-a[0]-u*t,q[1]-a[1]-v*t)<w+.95}))
 for(const [i,[w,p]] of SENDAS.entries()){
  for(let j=1;j<p.length;j++){
   const e=borde(p[j-1],p[j]),t=max(1,Math.ceil(e.l/(n>1?1.5:4)))
   for(let a=0;a<t;a++){const s=e.l*a/t,f=e.l*(a+1)/t+.04;H([e.p(s,-w),e.p(s,w),e.p(f,w),e.p(f,-w)].reverse(),.205+.004*(j%2),'paving',['#9b9384','#a69d8d','#8f8878','#a39a86'][(a*7+j*3+i)%4])
    if(!n)continue
    // Bordillo de piedra, y a un lado y otro setos bajos o eras de flores.
    for(const g of [-1,1]){
     if(cruza(i,ladoDe(e,s,g*(w+.5)))||cruza(i,ladoDe(e,f,g*(w+.5))))continue
     const A=ladoDe(e,s,g*(w+.12)),alto=(a+j+i)%5===4?0:.55
     if(alto&&hypot(A[0]-FUENTE[0],A[1]-FUENTE[1])>3.6)k.caja(e,(s+f)/2,g*(w+.5),k.altura(...e.p((s+f)/2,g*(w+.5)))-.1,f-s,alto+.1,.55,'grass',(a+i)%2?'#5f7a45':'#567040')
     else if(n>1&&!alto){const [X,Z]=e.p((s+f)/2,g*(w+.55)),y=k.altura(X,Z)+.1;k.volumen(aro(X,Z,.42,8),y,.2,'grass','#5f7a45');k.volumen(aro(X,Z,.3,8),y+.2,.08,'grass','#6b8750');for(let q=0;q<15;q++){const r=.05+.026*q,A=q*2.4,x=X+r*cos(A),z=Z+r*sin(A),t=y+(q<9?.28:.2);k.volumen(aro(x,z,.012,3),t,.05+.03*(q%3),'solid','#4c6a3a');k.volumen(aro(x,z,.034,5),t+.05+.03*(q%3),.03,'solid',FLORES[(q*2+a+i)%5])}}
    }
   }
   yield
  }
 }
 // Fuente de mármol: pila baja, pedestal, copa y agua.
 const [x,z]=FUENTE,y=k.altura(x,z)+.1,N=n>1?16:8,blanco='#e9e5da'
 H(aro(x,z,3.1,N),.215,'paving','#a39a88')
 k.volumen(aro(x,z,1.45,N),y,.5,'solid',blanco,'#d8d3c5');k.horizontal(aro(x,z,1.25,N),y+.515,'solid','#56757a')
 k.volumen(aro(x,z,.28,8),y+.4,.85,'solid',blanco);k.volumen(aro(x,z,.68,N),y+1.2,.16,'solid',blanco,'#56757a');k.volumen(aro(x,z,.13,8),y+1.3,.55,'solid',blanco);k.volumen(aro(x,z,.26,8),y+1.8,.09,'solid',blanco)
 yield
 // Corredor de la casa: faldón de teja sobre pies derechos, antepecho blanco y baranda roja; los vanos dan al jardín.
 const e=casa,suelo=cotaCorredor(k.altura),alero=suelo+2.75,D=HONDO
 {const P=(s,d,h)=>[e.p(s,d),h],teja=(q)=>k.cara('clay','#a4614a',q,q.flatMap(([p])=>[p[0]*.35%64,p[1]*.35%64])),A=[P(-.5,-.2,alero+.8),P(e.l+.5,-.2,alero+.8),P(e.l+.5,D+.55,alero),P(-.5,D+.55,alero)]
  for(const q of [A,A.slice().reverse()])teja(q)
  for(const f of [0,1]){const q=[P(-.5,D+.55,alero-.13),P(e.l+.5,D+.55,alero-.13),P(e.l+.5,D+.55,alero+.02),P(-.5,D+.55,alero+.02)];k.cara('solid','#4d2b22',f?q.reverse():q)}
  k.horizontal([e.p(0,0),e.p(0,D),e.p(e.l,D),e.p(e.l,0)],suelo,'pavers','#a9705a')
  k.paño(e,0,e.l,suelo-1.2,1.2,'solid','#efe9da',D)}
 for(let i=0;i<=9;i++)k.caja(e,.15+(e.l-.3)*i/9,D-.1,suelo-.3,.17,alero-suelo+.3,.17,'solid','#5a2f26')
 if(n)for(const [s,t] of BARANDAS){k.caja(e,(s+t)/2,D-.1,suelo-.4,t-s,.75,.2,'solid','#f1ecdf');k.caja(e,(s+t)/2,D-.1,suelo+.92,t-s,.07,.1,'solid','#8c3328');if(n>1)for(let a=s+.12;a<t;a+=.24)k.caja(e,a,D-.1,suelo+.35,.05,.58,.05,'solid','#8c3328')}
 if(n)for(const [a,b] of pasos)for(let i=0;i<3;i++){const p=k.altura(...e.p((a+b)/2,D+GRADA*(i+.5)/3))+.2;k.caja(e,(a+b)/2,D+GRADA*(i+.5)/3,p-.4,b-a,.4+(suelo-p)*(1-(i+.5)/3),GRADA/3+.02,'cement','#b3aa98')}
 yield
 // Tapia con zócalo, caballete de teja y portón de dos pilares.
 for(const [i,[a,b]] of TAPIAS.entries()){
  const e=borde(a,b),t=Math.ceil(e.l/4)
  for(let j=0;j<t;j++)for(const [s,f] of i||j?[[e.l*j/t,e.l*(j+1)/t]]:[[0,PORTON[0]],[PORTON[1],e.l/t]]){
   const alto=max(k.altura(...e.p(s)),k.altura(...e.p(f)))+2.3,p=[e.p(s,-.17),e.p(f,-.17),e.p(f,.17),e.p(s,.17)],bajo=min(k.altura(...e.p(s)),k.altura(...e.p(f)))-.3
   k.volumen(p,bajo,alto-bajo,'solid','#eee2c0');k.volumen([e.p(s,-.2),e.p(f,-.2),e.p(f,.2),e.p(s,.2)],bajo,1.05,'solid','#94403a')
   for(const g of [-1,1]){const q=[[e.p(s,0),alto+.28],[e.p(f,0),alto+.28],[e.p(f,g*.38),alto-.02],[e.p(s,g*.38),alto-.02]];k.cara('clay','#a4614a',g>0?q:q.reverse(),[0,0,1,0,1,.3,0,.3])}
  }
  if(!i){const y=k.altura(...e.p(2.7));for(const s of PORTON){k.caja(e,s,0,y-.3,.55,3,.6,'solid','#d9cba6');k.caja(e,s,0,y+2.7,.72,.16,.76,'solid','#b5a27c')}
   for(const s of [PORTON[0]+.06,PORTON[1]-.06])if(n)k.caja(e,s,.62,y+.12,.07,2.3,1.1,'solid','#5d3324')}
  yield
 }
}
