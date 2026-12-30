// Distrito Grafiti, en las bodegas de las Carreras 53F y 54 con Avenida de las Américas: murales de composición propia, dibujados en
// vector con caras planas sobre el muro. No copian ninguna obra de la calle: temas de Bogotá y de sus cerros, con doce dibujos, seis
// juegos de color y espejo. De cerca llevan todo; a media distancia, las figuras grandes; de lejos, un paño del color de fondo.
// Muros y sitios: source/puenteAranda/muros.mjs.
import {muros} from './puenteArandaMurosDatos.js'
const {sin,cos,PI,min,max,hypot,floor,abs}=Math
export const celdasGrafiti=Object.keys(muros)
const azarDe=k=>{let s=Math.imul(k|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// [fondo, medio, fuerte, claro, oscuro, acento]
const paletas=[['#1d5a63','#2f8f8c','#d9542f','#f0d9a0','#14252e','#e8a62e'],['#8c2f3f','#c9553b','#e8a62e','#f4e2c0','#2a1822','#3f8f8a'],['#2c3a6e','#4f6fb0','#e0607e','#f0e6cf','#151b33','#f0b83c'],['#d19a32','#e3b95a','#b8432f','#f7ead0','#3a2416','#2f6f73'],['#3d6b3f','#74a04c','#e27a34','#f1e7bf','#15281c','#d6486a'],['#5a3a78','#8d5fa8','#f0a03a','#f3e3d6','#1f1530','#45b0a4']]
// ---------- Trazos: cada uno devuelve caras de tres o cuatro puntas, en metros sobre el muro ----------
const abanico=p=>{const r=[];for(let j=1;j<p.length-1;j+=2)r.push([p[0],p[j],p[j+1],...p[j+2]?[p[j+2]]:[]]);return r}
const elipse=(x,y,a,b=a,n=14,g=0,t0=0,t1=2*PI)=>{const m=abs(t1-t0)>6.2?n:n+1;return Array.from({length:m},(_,i)=>{const t=t0+(t1-t0)*i/n,u=a*cos(t),v=b*sin(t);return [x+u*cos(g)-v*sin(g),y+u*sin(g)+v*cos(g)]})}
const ovalo=(...q)=>abanico(elipse(...q))
const anillo=(x,y,a,b,g,n=12,t0=0,t1=2*PI)=>Array.from({length:n},(_,i)=>{const P=(k,f)=>{const t=t0+(t1-t0)*k/n;return [x+(a-f)*cos(t),y+(b-f)*sin(t)]};return [P(i,0),P(i+1,0),P(i+1,g),P(i,g)]})
const caja=(a,b,c,d)=>[[[a,b],[c,b],[c,d],[a,d]]]
// Hoja o pluma de (x,y) a (X,Y), de ancho w en la panza.
const hoja=(x,y,X,Y,w,f=.42)=>{const l=hypot(X-x,Y-y)||1,u=-(Y-y)/l*w/2,v=(X-x)/l*w/2,P=(t,s)=>[x+(X-x)*t+u*s,y+(Y-y)*t+v*s];return [[P(0,0),P(f*.45,-.78),P(f*.45,.78)],[P(f*.45,-.78),P(f,-1),P(f,1),P(f*.45,.78)],[P(f,-1),P(.78,-.62),P(.78,.62),P(f,1)],[P(.78,-.62),P(1,0),P(.78,.62)]]}
// Cinta por una línea, de ancho a en la punta de salida y b en la de llegada.
const cinta=(p,a,b=a)=>p.slice(1).map((q,i)=>{const o=p[i],n=p.length-1,l=hypot(q[0]-o[0],q[1]-o[1])||1,u=-(q[1]-o[1])/l,v=(q[0]-o[0])/l,s=(a+(b-a)*i/n)/2,e=(a+(b-a)*(i+1)/n)/2;return [[o[0]-u*s,o[1]-v*s],[q[0]-u*e,q[1]-v*e],[q[0]+u*e,q[1]+v*e],[o[0]+u*s,o[1]+v*s]]})
const curva=(a,b,c,n=8)=>Array.from({length:n+1},(_,i)=>{const t=i/n,s=1-t;return [s*s*a[0]+2*s*t*b[0]+t*t*c[0],s*s*a[1]+2*s*t*b[1]+t*t*c[1]]})
// Flor de pétalos; d: detalle del centro.
const flor=(f,x,y,r,n,c,c2,d,g=0)=>{for(let i=0;i<n;i++){const t=g+i/n*2*PI;f(c,hoja(x,y,x+r*cos(t),y+r*sin(t),r*2.6/n*1.35),1)}for(let i=0;i<n;i++){const t=g+(i+.5)/n*2*PI;f(c2,hoja(x,y,x+r*.62*cos(t),y+r*.62*sin(t),r*1.5/n),2)}f(d,ovalo(x,y,r*.2,r*.2,8),1)}
const mata=(f,x,y,h,n,c,c2,r)=>{for(let i=0;i<n;i++){const t=(i/(n-1)-.5)*2.1+(r()-.5)*.2,L=h*(.75+.35*r());f(i%2?c:c2,hoja(x,y,x+L*sin(t),y+L*cos(t),h*.2),1)}}
// ---------- Doce dibujos. f(color, caras, nivel): 0 se ve también de lejos, 1 de cerca y 2 es filigrana ----------
const dibujos=[
 // Colibrí frente a unas fucsias.
 (f,W,H,[a,b,c,d,e,g],r)=>{const x=W*.44,y=H*.56,k=min(H/4.4,W/9);f(b,ovalo(W*.46,H*.5,W*.4,H*.44,18),0);f(a,ovalo(W*.46,H*.5,W*.33,H*.34,18),1)
  mata(f,.2,0,H*.62,7,b,g,r);mata(f,W-.3,0,H*.7,7,c,b,r)
  for(const [t,L] of [[2.25,2.1],[2.5,2.3],[2.75,2.2],[3,1.9]])f(t<2.6?g:c,hoja(x-.1*k,y,x+L*k*cos(t),y+L*k*sin(t),.5*k,.6),0)
  for(const [t,L] of [[1.2,2],[1.45,2.1],[1.7,1.9]])f(t<1.3?d:b,hoja(x+.2*k,y+.1*k,x+L*k*cos(t),y+L*k*sin(t),.45*k,.6),0)
  for(const t of [3.85,4.05,4.25])f(e,hoja(x-.5*k,y-.4*k,x-.5*k+1.7*k*cos(t),y-.4*k+1.7*k*sin(t),.24*k,.6),1)
  f(g,ovalo(x+.12*k,y-.12*k,.92*k,.46*k,14,.62),0);f(d,ovalo(x+.34*k,y-.12*k,.55*k,.24*k,12,.7),1);f(c,ovalo(x+.86*k,y+.52*k,.4*k,.36*k,12),0);f(e,hoja(x+1.05*k,y+.55*k,x+2.6*k,y+.2*k,.14*k,.2),0);f(d,ovalo(x+.95*k,y+.6*k,.12*k,.12*k,8),1);f(e,ovalo(x+.97*k,y+.61*k,.065*k,.065*k,6),1)
  flor(f,W*.8,H*.42,.8*k,6,c,d,e,.3);flor(f,W*.88,H*.78,.5*k,6,d,c,g,.1)},
 // Rostro de mujer con los ojos cerrados y el pelo hecho de ríos.
 (f,W,H,[a,b,c,d,e,g],r)=>{const k=H/4.4,x=W*.4,y=H*.48;const l=[e,b,c,g,b,e];for(let i=0;i<6;i++){const o=i*.34*k;f(l[i],cinta(curva([x-.7*k+o*.35,y+1.5*k-o*.1],[x+1.6*k+o,y+2.2*k-o*.3],[W-.15,H*(.92-i*.15)],10),.5*k,.42*k),i<4?0:1)}
  for(let i=0;i<4;i++)f(l[i+1],cinta(curva([x-.8*k,y+1.2*k-i*.2*k],[x-1.7*k,y+.6*k-i*.3*k],[.1,H*(.7-i*.2)],8),.42*k,.34*k),1)
  f('#b9744c',caja(x-.36*k,0,x+.4*k,y-.8*k),0);f('#c98556',ovalo(x,y,1.02*k,1.4*k,18),0);f('#b9744c',ovalo(x+.42*k,y-.1*k,.5*k,1.12*k,12),1);f(e,cinta(curva([x-1.05*k,y+.35*k],[x-.3*k,y+1.75*k],[x+1.02*k,y+.5*k],8),.34*k,.3*k),0)
  for(const s of [-1,1]){f(e,cinta(curva([x+s*.2*k,y+.16*k],[x+s*.45*k,y-.06*k],[x+s*.76*k,y+.18*k],6),.07*k),1);f(e,cinta(curva([x+s*.16*k,y+.44*k],[x+s*.48*k,y+.64*k],[x+s*.82*k,y+.42*k],5),.1*k,.05*k),1);f(c,ovalo(x+s*.55*k,y-.28*k,.24*k,.13*k,8),2);for(let i=0;i<4;i++)f(e,cinta([[x+s*(.32+i*.13)*k,y+.06*k],[x+s*(.36+i*.16)*k,y-.08*k]],.035*k),2)}
  f('#a8623f',cinta([[x+.02*k,y+.2*k],[x+.14*k,y-.34*k],[x-.08*k,y-.4*k]],.08*k),1);f(c,hoja(x-.3*k,y-.74*k,x+.34*k,y-.74*k,.26*k,.5),1);f(e,cinta([[x-.28*k,y-.74*k],[x+.32*k,y-.74*k]],.035*k),2)
  for(const s of [-1,1])f(g,ovalo(x+s*1.02*k,y-.52*k,.14*k,.22*k,8),1);flor(f,x-.62*k,y+1.12*k,.62*k,7,d,g,c);flor(f,x+.1*k,y+1.42*k,.46*k,6,g,d,e,.4)},
 // Jaguar de frente, en planos.
 (f,W,H,[a,b,c,d,e,g],r)=>{const k=H/4.4,x=W*.5,y=H*.5,o='#d9902f',q='#f0bf5e';mata(f,W*.12,0,H*.95,8,b,'#3f7f56',r);mata(f,W*.88,0,H*.95,8,'#3f7f56',b,r);f(g,ovalo(x,y+.1*k,2.35*k,2.1*k,20),0)
  for(const s of [-1,1]){f(o,ovalo(x+s*1.12*k,y+1.12*k,.5*k,.5*k,10),0);f(e,ovalo(x+s*1.12*k,y+1.14*k,.27*k,.29*k,8),1)}
  f(o,abanico([[-1.55,.1],[-1.2,-.9],[-.55,-1.55],[.55,-1.55],[1.2,-.9],[1.55,.1],[1.35,.95],[.6,1.45],[-.6,1.45],[-1.35,.95]].map(([u,v])=>[x+u*k,y+v*k])),0)
  f(q,abanico([[-.42,.2],[-.3,-.6],[.3,-.6],[.42,.2],[.3,1.4],[-.3,1.4]].map(([u,v])=>[x+u*k,y+v*k])),1);f(d,ovalo(x-.42*k,y-.86*k,.52*k,.42*k,12),0);f(d,ovalo(x+.42*k,y-.86*k,.52*k,.42*k,12),0);f(d,ovalo(x,y-1.28*k,.42*k,.26*k,10),1)
  f(c,abanico([[-.34,-.42],[0,-.8],[.34,-.42],[.2,-.32],[-.2,-.32]].map(([u,v])=>[x+u*k,y+v*k])),0);f(e,cinta([[x,y-.78*k],[x,y-1.02*k]],.06*k),1);for(const s of [-1,1]){f(e,cinta(curva([x,y-1.02*k],[x+s*.3*k,y-1.2*k],[x+s*.55*k,y-.98*k],5),.06*k),1)
   f(e,hoja(x+s*.36*k,y+.06*k,x+s*1.16*k,y+.42*k,.52*k,.5),0);f('#9fd05c',ovalo(x+s*.76*k,y+.24*k,.2*k,.19*k,10),0);f(e,ovalo(x+s*.76*k,y+.24*k,.07*k,.17*k,6),1)
   for(let i=0;i<3;i++)f(d,cinta([[x+s*.6*k,y-(.78+i*.13)*k],[x+s*(1.75-i*.1)*k,y-(.6+i*.28)*k]],.03*k),2)
   for(const [u,v,m] of [[1.12,-.2,.14],[1.28,.18,.13],[.98,-.52,.12],[1.02,.72,.13],[.62,.98,.14],[.3,1.18,.1],[1.24,.46,.1]]){f(e,ovalo(x+s*u*k,y+v*k,m*k,m*.8*k,7),1);f(o,ovalo(x+s*u*k,y+v*k,m*.45*k,m*.36*k,5),2)}}},
 // Cerros orientales con sol, niebla y frailejones.
 (f,W,H,[a,b,c,d,e,g],r)=>{f(b,caja(0,H*.45,W,H),0);f(g,caja(0,H*.45,W,H*.6),1);const x=W*.66;for(let i=0;i<14;i++){const t=i/14*2*PI;f(d,cinta([[x+1.05*cos(t),H*.68+1.05*sin(t)],[x+1.5*cos(t),H*.68+1.5*sin(t)]],.12,.03),2)}f(c,ovalo(x,H*.68,.95,.95,18),0);f(g,ovalo(x,H*.68,.66,.66,16),1)
  const cerro=(col,p,n)=>f(col,p.slice(1).map((q,i)=>[[p[i][0],0],[q[0],0],q,p[i]]),n);cerro('#3f6f78',[[0,H*.55],[W*.14,H*.74],[W*.26,H*.58],[W*.4,H*.86],[W*.52,H*.62],[W*.7,H*.52],[W*.86,H*.66],[W,H*.5]],0);cerro('#2f5a4a',[[0,H*.4],[W*.12,H*.5],[W*.3,H*.36],[W*.46,H*.56],[W*.62,H*.38],[W*.8,H*.48],[W,H*.34]],0);cerro(e,[[0,H*.2],[W*.2,H*.3],[W*.42,H*.18],[W*.68,H*.28],[W,H*.16]],0)
  f(d,caja(W*.385,H*.84,W*.4,H*.93),1);f(d,caja(W*.36,H*.84,W*.42,H*.875),1);f(d,[[[W*.05,H*.47],[W*.34,H*.44],[W*.4,H*.47],[W*.1,H*.505]]],1)
  for(const [u,h] of [[.1,1.5],[.24,1.1],[.55,1.7],[.72,1.2],[.9,1.6]]){const X=W*u;f('#6b4a32',caja(X-.11,0,X+.11,h*.62),1);for(let i=0;i<9;i++){const t=PI*(i/8);f(i%2?'#b9c98a':'#8fae72',hoja(X,h*.6,X+.62*cos(t),h*.6+.62*sin(t),.2),1)}f(g,ovalo(X,h*.6+.74,.1,.1,6),2)}},
 // Letras de estilo, sólo formas y flechas.
 (f,W,H,[a,b,c,d,e,g],r)=>{for(let i=0;i<9;i++){const x=W*r(),y=H*r(),m=.4+r()*.9;f(i%2?b:c,ovalo(x,y,m,m*.8,10),i<4?0:1)}const n=max(4,floor(W/1.9)),w=(W-1)/n
  for(const [col,s,o,q] of [[e,.98,.16,-.12],[d,.84,.0,0],[g,.62,0,0]])for(let i=0;i<n;i++){const z=azarDe(i*97+floor(W*13)),L0=floor(W*13)%5,x=.5+(i+.5)*w+o,y=H*.5+q+(z()-.5)*.35,h=H*.36,T=(L0+i*2)%5,B=(p,k)=>f(col,cinta(p.map(([u,v])=>[x+u*w*.52,y+v*h]),k*s),col===g?1:0),k=.62
   if(T===0){B([[-.6,-.9],[-.5,.9],[.55,.7],[-.3,.05],[.62,-.9]],k)}else if(T===1){B([[.6,.75],[-.3,.95],[-.65,.1],[-.2,-.9],[.7,-.7]],k)}else if(T===2){B([[-.7,-.9],[0,.95],[.7,-.9]],k);B([[-.4,-.2],[.95,-.05]],k*.7)}else if(T===3){B([[-.65,.9],[-.45,-.8],[.6,-.85],[.55,.9]],k)}else{B([[.65,.85],[-.55,.8],[.5,-.1],[-.6,-.95],[.8,-.8]],k)}
   if(i%2===0){const X=x+w*.4,Y=y+h*.95;f(col,[[[X-.3*s,Y-.1],[X+.42*s,Y+.12],[X+.05,Y+.6*s]]],1)}}
  for(let i=0;i<10;i++)f(d,ovalo(.4+r()*(W-.8),.3+r()*(H-.6),.05+r()*.06,.05+r()*.06,6),2)},
 // Ojo grande con rayos y lágrima.
 (f,W,H,[a,b,c,d,e,g],r)=>{const x=W/2,y=H*.52,n=18;for(let i=0;i<n;i++){const t=i/n*2*PI,s=(i+1)/n*2*PI,R=W;const P=q=>{const u=cos(q)*R,v=sin(q)*R,k=min(1,abs(x/(u||1e-6)),abs((v>0?H-y:y)/(v||1e-6)));return [x+u*k,y+v*k]};if(i%2)f(i%4===1?b:c,[[[x,y],P(t),P(s)]],0)}
  const w=min(W*.42,3.4),h=H*.34,L=[...curva([x-w,y],[x,y+h*2],[x+w,y],10),...curva([x+w,y],[x,y-h*2],[x-w,y],10).slice(1,-1)];f(e,abanico(L.map(([u,v])=>[x+(u-x)*1.12,y+(v-y)*1.16])),0);f(d,abanico(L),0);f(g,ovalo(x,y,h*.92,h*.92,18),0);for(let i=0;i<16;i++){const t=i/16*2*PI;f(i%2?c:b,cinta([[x+h*.4*cos(t),y+h*.4*sin(t)],[x+h*.86*cos(t),y+h*.86*sin(t)]],.05,.13),2)}f(e,ovalo(x,y,h*.46,h*.46,14),0);f(d,ovalo(x+h*.2,y+h*.24,h*.15,h*.13,8),1)
  for(let i=0;i<9;i++){const t=PI*(.14+.72*i/8);f(e,hoja(x+w*.92*cos(t),y+h*1.12*sin(t),x+w*1.16*cos(t),y+h*1.7*sin(t),.16),1)}f(b,ovalo(x+w*.42,y-h*1.45,.24,.34,10),1);f(b,[[[x+w*.42-.2,y-h*1.4],[x+w*.42+.2,y-h*1.4],[x+w*.42,y-h*.8]]],1)},
 // Rana dorada sobre bromelias.
 (f,W,H,[a,b,c,d,e,g],r)=>{const k=H/4.4,x=W*.5,y=H*.42,o='#e8b23a',s2='#c98a24';for(const u of [.1,.32,.7,.92])mata(f,W*u,0,H*(.5+.3*r()),6,b,c,r)
  for(const s of [-1,1]){f(s2,cinta([[x+s*.7*k,y-.4*k],[x+s*1.9*k,y+.35*k],[x+s*1.4*k,y-1.2*k],[x+s*2.2*k,y-1.3*k]],.42*k,.2*k),0);f(o,cinta([[x+s*.6*k,y+.1*k],[x+s*1.15*k,y-.6*k],[x+s*.75*k,y-1.35*k]],.34*k,.2*k),0);for(let i=0;i<3;i++){f(o,ovalo(x+s*(.55+i*.2)*k,y-1.42*k,.1*k,.1*k,6),1);f(s2,ovalo(x+s*(2.05+i*.17)*k,y-(1.22+i*.08)*k,.1*k,.1*k,6),1)}}
  f(o,ovalo(x,y,1.15*k,.95*k,16),0);f('#f3d27a',ovalo(x,y-.25*k,.8*k,.62*k,14),1);f(o,ovalo(x,y+.78*k,1.12*k,.62*k,16),0);for(const s of [-1,1]){f(o,ovalo(x+s*.72*k,y+1.24*k,.38*k,.38*k,10),0);f(d,ovalo(x+s*.74*k,y+1.27*k,.26*k,.26*k,10),1);f(e,ovalo(x+s*.74*k,y+1.27*k,.17*k,.13*k,8),1)}
  f(e,cinta(curva([x-.86*k,y+.78*k],[x,y+.38*k],[x+.86*k,y+.78*k],8),.07*k),1);for(const [u,v,m] of [[-.5,.2,.14],[.55,.3,.12],[-.2,1.02,.1],[.3,1.06,.09],[.75,-.1,.1],[-.8,-.05,.11]])f(s2,ovalo(x+u*k,y+v*k,m*k,m*k,7),2);flor(f,W*.16,H*.72,.6*k,7,c,g,d);flor(f,W*.86,H*.76,.52*k,6,g,d,c)},
 // Geometría de mola: rombos y escalones.
 (f,W,H,[a,b,c,d,e,g],r)=>{const n=max(2,round(W/3.1)),w=W/n;for(let i=0;i<n;i++){const x=(i+.5)*w,y=H/2;for(const [q,col,m] of [[1,e,0],[.84,i%2?c:b,0],[.66,d,0],[.5,i%2?b:c,1],[.34,g,1],[.17,e,1]])f(col,[[[x-w*.5*q,y],[x,y-H*.5*q],[x+w*.5*q,y],[x,y+H*.5*q]]],m)
   for(const [s,t] of [[-1,-1],[1,-1],[1,1],[-1,1]])for(let j=0;j<4;j++){const X=x+s*w*.5,Y=y+t*H*.5,A=w*(.24-j*.055),B=H*(.24-j*.055);f([b,d,c,e][j],[[[X,Y],[X-s*A,Y],[X,Y-t*B]].slice(0,3)],j<2?0:1)}}
  for(let i=0;i<=n;i++)f(g,ovalo(min(W-.2,max(.2,i*w)),H/2,.16,.16,8),2)},
 // Guacamaya con las alas abiertas.
 (f,W,H,[a,b,c,d,e,g],r)=>{const k=min(H/4.6,W/9.5),x=W*.5,y=H*.5,R='#c8352c',A='#e9b22d',Z='#2b62ad';f(b,ovalo(x,y,3.6*k,2.05*k,20),0);for(const s of [-1,1]){for(let i=0;i<8;i++){const t=.16+i*.17,L=(3.7-i*.24)*k;f(i<3?Z:i<5?'#3f8f5a':A,hoja(x+s*.35*k,y+.35*k,x+s*L*cos(t-.35),y+.3*k+L*sin(t-.35)*.9,.62*k,.66),0)}f(R,hoja(x+s*.15*k,y+.2*k,x+s*2.05*k,y+1.05*k,1*k,.5),0);for(let i=0;i<4;i++)f(A,hoja(x+s*(.6+i*.35)*k,y+(.42+i*.12)*k,x+s*(1.05+i*.38)*k,y+(.38+i*.2)*k,.2*k),2)}
  for(let i=-2;i<=2;i++)f(i%2?Z:R,hoja(x+i*.1*k,y-.6*k,x+i*.34*k,y-2.15*k,.34*k,.6),0);f(R,ovalo(x,y+.05*k,.56*k,1.02*k,14),0);f(R,ovalo(x+.06*k,y+1.14*k,.52*k,.48*k,14),0);f(d,ovalo(x+.22*k,y+1.14*k,.3*k,.3*k,10),1);f(e,ovalo(x+.22*k,y+1.22*k,.08*k,.08*k,6),1);f(e,abanico([[.46,1.42],[.92,1.2],[.86,.78],[.68,.92],[.5,.94]].map(([u,v])=>[x+u*k,y+v*k])),1);for(let i=0;i<4;i++)f(R,cinta([[x+.1*k,y+(1.02+i*.07)*k],[x+.4*k,y+(.99+i*.08)*k]],.025*k),2);mata(f,W*.07,0,H*.8,6,'#3f7f56',g,r);mata(f,W*.93,0,H*.8,6,g,'#3f7f56',r)},
 // Tren de la carrilera del sur con humo que se vuelve pájaros.
 (f,W,H,[a,b,c,d,e,g],r)=>{f(b,caja(0,H*.34,W,H),0);f(e,caja(0,0,W,H*.12),0);for(let x=.2;x<W-.4;x+=.8)f('#7a5a3c',caja(x,H*.1,x+.45,H*.15),2);f(d,caja(0,H*.15,W,H*.175),1);const k=min(1,W/10),x=W*.1,y=H*.24;f(c,caja(x,y+.35*k,x+3.4*k,y+1.35*k),0);f(e,caja(x+3.4*k,y+.35*k,x+4.9*k,y+2.05*k),0);f(g,caja(x+3.65*k,y+1.2*k,x+4.6*k,y+1.8*k),1);f(d,caja(x+3.2*k,y+2.05*k,x+5.1*k,y+2.2*k),1);f(e,caja(x+.55*k,y+1.35*k,x+.95*k,y+2.1*k),0);f(g,caja(x+.42*k,y+2.1*k,x+1.08*k,y+2.3*k),1);f(g,ovalo(x+2.1*k,y+1.35*k,.3*k,.3*k,8),1);f(d,ovalo(x+.02*k,y+.95*k,.2*k,.24*k,8),1);f(e,[[[x-.5*k,y],[x+.1*k,y],[x+.1*k,y+.5*k]]],1)
  for(const u of [.55,1.5,2.45,3.7,4.5]){f(e,ovalo(x+u*k,y+.18*k,.42*k,.42*k,12),0);f(d,ovalo(x+u*k,y+.18*k,.3*k,.3*k,10),1);f(c,ovalo(x+u*k,y+.18*k,.13*k,.13*k,8),1)}f(g,cinta([[x+.5*k,y+.18*k],[x+2.5*k,y+.18*k]],.08*k),1);for(let q=x+5.3*k;q<W-1.6;q+=2.7*k){const e2=min(W-.15,q+2.4*k);f(q%2>1?g:c,caja(q,y+.4*k,e2,y+1.7*k),0);f(e,caja(q+.25,y+.95*k,e2-.25,y+1.4*k),1);for(const u of [.4,1.9])if(q+u*k<e2)f(e,ovalo(q+u*k,y+.16*k,.32*k,.32*k,10),1)}
  for(let i=0;i<7;i++){const X=x+(.8+i*1.05)*k,Y=min(H-.45,y+(2.6+sin(i*1.3)*.25+i*.1)*k);f(d,ovalo(X,Y,(.5-.03*i)*k,(.36-.02*i)*k,10),i<4?0:1);if(i>2){f(e,hoja(X,Y,X+.55*k,Y+.3*k,.14*k),1);f(e,hoja(X,Y,X-.5*k,Y+.34*k,.14*k),1)}}},
 // Orquídeas de mayo.
 (f,W,H,[a,b,c,d,e,g],r)=>{for(let i=0;i<5;i++)f(b,cinta(curva([W*i/5,0],[W*(i/5+.14),H*.6],[W*(i/5-.03),H],8),.24,.1),1);const n=max(2,round(W/3.6));for(let i=0;i<n;i++){const x=(i+.5)*W/n,y=H*(i%2?.62:.44),k=H/4.6*(i%2?.9:1.12),A=i%2?'#d98bb8':'#b06fb4',B=i%2?'#f0c3da':'#d9a5d6';for(const t of [PI/2,PI*1.18,PI*1.82])f(B,hoja(x,y,x+1.5*k*cos(t),y+1.5*k*sin(t),.62*k,.5),0);for(const t of [.35,PI-.35]){f(A,hoja(x,y,x+1.55*k*cos(t),y+1.55*k*sin(t),1.15*k,.55),0);for(let j=-1;j<2;j++)f(B,cinta([[x+.3*k*cos(t),y+.3*k*sin(t)],[x+1.25*k*cos(t+j*.17),y+1.25*k*sin(t+j*.17)]],.05*k,.02*k),2)}
   f('#7a2a6a',abanico([[-.3,.12],[-.62,-.55],[-.4,-1.1],[0,-1.25],[.4,-1.1],[.62,-.55],[.3,.12]].map(([u,v])=>[x+u*k,y+v*k])),0);f(g,ovalo(x,y-.38*k,.26*k,.4*k,10),1);f(d,ovalo(x,y+.02*k,.16*k,.2*k,8),1);for(let j=0;j<5;j++)f('#e8a0c8',ovalo(x+(-.36+j*.18)*k,y-(1.02-.06*abs(j-2))*k,.05*k,.05*k,5),2)}
  mata(f,W*.04,0,H*.6,6,'#3f7f56',b,r);mata(f,W*.96,0,H*.6,6,b,'#3f7f56',r)},
 // Manos que sostienen la ciudad.
 (f,W,H,[a,b,c,d,e,g],r)=>{const k=H/4.4,x=W/2;f(g,ovalo(x,H*.6,2.2*k,1.9*k,20),0);f(b,ovalo(x,H*.6,1.75*k,1.5*k,18),1);let q=x-1.75*k;for(let i=0;q<x+1.6*k;i++){const w=(.3+.26*r())*k,h=(.7+1.5*r()*(1-abs(q-x)/(2.4*k)))*k,y=H*.4;f(i%3?i%2?e:c:d,caja(q,y,q+w,y+h),0);for(let j=0;j<floor(h/(.3*k));j++)f(i%3?g:e,caja(q+.06*k,y+(.1+j*.28)*k,q+w-.06*k,y+(.2+j*.28)*k),2);q+=w+.03*k}
  for(const s of [-1,1]){const m=s<0?'#b9744c':'#8a5236',M=s<0?'#c98556':'#a0643f';f(m,cinta([[x+s*W*.49,0],[x+s*2.6*k,.7*k],[x+s*1.9*k,1.25*k]],1.1*k,.85*k),0);f(M,ovalo(x+s*1.55*k,1.35*k,.95*k,.5*k,12,-s*.5),0);for(let i=0;i<4;i++)f(i%2?m:M,cinta(curva([x+s*(1.35-i*.3)*k,(1.4-i*.13)*k],[x+s*(.95-i*.27)*k,(1.55-i*.1)*k],[x+s*(.55-i*.13)*k,(1.62-i*.12)*k],4),.25*k,.17*k),1);f(M,cinta([[x+s*2*k,1.6*k],[x+s*2.05*k,2.2*k],[x+s*1.8*k,2.62*k]],.3*k,.2*k),0)}
  for(let i=0;i<8;i++){const t=PI*(.12+.76*i/7);f(d,cinta([[x+2.35*k*cos(t),H*.6+2.05*k*sin(t)],[x+2.8*k*cos(t),H*.6+2.45*k*sin(t)]],.1*k,.04*k),1)}}
]
const round=Math.round
export const cuantosDibujos=dibujos.length
// ---------- Al muro ----------
const cruz=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
// Recorta una cara convexa a un lado del muro, para que nada se salga del paño.
function recorta(p,e,lim,s){const o=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],A=(a[e]-lim)*s,B=(b[e]-lim)*s;if(A>=0)o.push(a);if(A>=0!==B>=0){const t=A/(A-B);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return o}
/** Un mural entre (x,z) y (X,Z), con la calle hacia (v,-u). También viste la plaza de mercado (puenteArandaHitos.js). */
export function mural(b,n,altura,[x,z,X,Z,H,cual,semilla]){
  const W=hypot(X-x,Z-z),u=(X-x)/W,v=(Z-z)/W,r=azarDe(semilla*7919),P=paletas[(semilla*5+cual)%6],espejo=semilla%2?1:0,base=max(altura(x,z),altura(X,Z),altura((x+X)/2,(z+Z)/2))+.32
  // Cara hacia la calle: la normal es (v,-u). Visto de frente, el eje va de X a x.
  const punto=(s,y,o)=>{const q=espejo?W-s:s,a=x+u*q+v*o,c=z+v*q-u*o;return [a,base+y-altura(a,c),c]}
  const cara=(p,c,o)=>{let q=p;if(q.some(([s,y])=>s<0||s>W||y<0||y>H)){q=recorta(recorta(recorta(recorta(q,0,0,1),0,W,-1),1,0,1),1,H,-1)}
   q=q.filter((a,i)=>{const e=q[(i+1)%q.length];return hypot(a[0]-e[0],a[1]-e[1])>.012});if(q.length<3)return
   for(let i=1;i+1<q.length;i+=2){const f=[q[0],q[i],q[i+1],...q[i+2]?[q[i+2]]:[]],k=cruz(f[0],f[1],f[2]);if(abs(k)<4e-4){if(f.length<4)continue;f.splice(1,1);if(abs(cruz(...f))<4e-4)continue}
    if((cruz(f[0],f[1],f[2])>0)===!espejo)f.reverse();b.face('solid',f.map(([s,y])=>punto(s,y,o)),c)}}
  if(!n){cara([[0,0],[W,0],[W,H],[0,H]],P[1],.09);return}
  // El paño tiene canto: se ve pintado sobre el muro y no como una lámina suelta.
  cara([[0,0],[W,0],[W,H],[0,H]],P[0],.07);for(const s of [0,W]){const q=[punto(s,0,-.05),punto(s,0,.07),punto(s,H,.07),punto(s,H,-.05)];b.face('solid',(s>0)===!espejo?q:q.reverse(),P[0])}b.face('solid',[punto(0,H,.07),punto(W,H,.07),punto(W,H,-.05),punto(0,H,-.05)],P[0])
  let capa=0;const f=(c,caras,k)=>{if(n<2&&k)return;const o=.073+min(150,++capa)*.0007;for(const q of caras)cara(q,c,o)}
  dibujos[cual](f,W,H,P,r)
}
export const sustituye=()=>false
export function* dibujar(b,t,n,d,altura){for(const m of muros[t.id]??[]){mural(b,n,altura,m);yield}}
