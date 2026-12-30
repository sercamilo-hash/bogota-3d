// Iglesias de Soacha hasta San Mateo: la Catedral, Sagrado Corazón, San Antonio María Claret, San Mateo Apóstol, Federico Ozanam y la
// capilla de los mormones. Huellas © colaboradores de OpenStreetMap (ODbL); las demás salen de source/soacha/datos/edificios.json.gz. De adentro no hay nada.
import {cara} from './almacenesMarcas.js'
import {nivel,cuerpo} from './hitosSoacha.js'
import {LAD,borde,boveda,caja,centro,cruz,cuad,cuadro,desde,dosAguas,entre,punta,ventanaArco,vida} from './soachaVida.js'
const {PI,cos,sin}=Math
// Muro recto entre dos puntos, sin volumen: de cerca y de lejos, un solo paño.
const muro=(k,f,u,v,h0,h1,c,m)=>f.paño(u,v,h0,h1,c,0,m)
const marfil='#e2d6bb',ladrillo='#b8744f',crema='#d9c9a6'

function* catedral(k){
 // Va de la Calle 47 al costado; la fachada mira a la Carrera 9.
 const A=[-9880,15325.5],B=[-9848.5,15346.6],C=[-9835,15326.8],D=[-9866.5,15305.8],c=centro([A,B,C,D]),y=nivel(k,B),q=t=>[entre(A,D,t),entre(B,C,t)]
 const [a1,b1]=q(.2),[a2,b2]=q(.8),e=borde(B,C)
 // Naves laterales bajas y nave central con su hastial.
 yield* cuerpo(k,{p:[A,B,C,D],h:5.4,y,muro:marfil,techo:'#a9a294',remate:'#b0673f',ante:.5})
 const N=caja;N(k,[a1,b1,b2,a2],y+4.6,3.4,marfil);dosAguas(k,[a1,b1,b2,a2],y+8,2.5,'#9d968a',{muro:marfil,alero:.3});yield
 const f=cara(k,B,C,c,y),s=cara(k,A,B,c,y),W=f.W,m=W/2
 // Hastial: cornisa inclinada, tres ventanas de arco y puerta con dintel de piedra.
 if(k.n){
  const g=k.punto,P=(u,h,z)=>[...f.en(u,z),y+h],ad=[...c,y]
  for(const [u,v] of [[W*.2,m],[W*.8,m]])cuad(k,[P(u,7.85,.28),P(v,10.35,.28),P(v,10.75,.28),P(u,8.25,.28)],'#c6a77c',ad)
  for(const [u,v,h] of [[0,W*.2,5.5],[W*.8,W,5.5]])f.paño(u,v,h-.3,h,'#c6a77c',.14)
  ventanaArco(k,f,m,5.2,1.5,3.6,{marco:'#c9a987'});for(const u of [m-3.9,m+3.9])ventanaArco(k,f,u,5.2,1.15,2.4,{marco:'#c9a987'});yield
  f.paño(m-2.6,m+2.6,-.3,4.3,'#cdb48f',.12);f.paño(m-3,m+3,4.1,4.55,'#b99a72',.3);f.paño(m-1.6,m+1.6,-.2,3.2,'#6b4a34',.2)
  if(k.n===2){for(let u=m-1.5;u<m+1.7;u+=.5)f.paño(u-.03,u+.03,-.2,3.2,'#4b3223',.24);f.paño(m-1.6,m+1.6,2.45,2.55,'#4b3223',.25)}
  ventanaArco(k,f,W-2.6,1.4,1.1,2.2,{marco:'#c9a987'})
  // Esquinas dentadas de ladrillo.
  if(k.n===2)for(const [u,H] of [[W*.8,8],[W-.3,5.4]])for(let h=.4;h<H;h+=.8)f.paño(u-.3,u+.3,h,h+.4,ladrillo,.16)
 }
 yield
 // Zócalo de ladrillo, ventanas del costado y óculos de la nave alta sobre la Calle 47.
 s.paño(0,s.W,-1.2,1.1,ladrillo,.06,LAD);const alta=cara(k,a1,b1,c,y)
 if(k.n)for(let u=3.4;u<s.W-6;u+=5.6){ventanaArco(k,s,u,1.5,.95,2.7,{marco:'#c9a987'});if(k.n===2){s.paño(u+2.5,u+3,1.1,5.3,'#d2c3a0',.18);alta.paño(u-.9,u+.9,6.2,7.4,'#c6a77c',.06);alta.vidrio(u-.75,u+.75,6.35,7.25,.1,'#47545b')}}
 yield
 // Espadaña de la esquina: dos cuerpos con vanos de campana y remate curvo.
 const t=[f.en(-.6,.7),f.en(4.4,.7),f.en(4.4,-1.7),f.en(-.6,-1.7)];caja(k,t,y-1,10.2,ladrillo,ladrillo,LAD)
 for(const u of [-.6,1.45,3.6])f.caja(u+.4,-.5,.85,2.4,9.2,14.4,'#d8b48c')
 f.caja(1.9,-.5,5,2.4,14.2,14.8,'#d8b48c')
 {const p=u=>f.en(u,.7),r=u=>f.en(u,-1.7);boveda(k,[p(4.4),r(4.4),r(-.6),p(-.6)],y+14.8,1.5,'#c69064','#d8b48c')}
 if(k.n===2){for(const u of [.7,3.05]){const q=f.en(u,-.5);k.rod(q,q,y+12.6,y+13.4,.32,'#6d5a34');k.rod(q,q,y+13.4,y+14.2,.04,'#3c3c3a')}for(let h=.3;h<14;h+=.9)for(const u of [-.45,4.1])f.paño(u,u+.42,h,h+.45,'#e0c39c',.76)}
 yield
}
function* sagrado(k){
 const p=[[-10351.7,15231.5],[-10352.1,15238.6],[-10346.4,15246.7],[-10327.6,15235.6],[-10323.8,15232.9],[-10310,15224],[-10310,15221],[-10327.4,15225.3]],y=nivel(k,p[2]),c=[-10334,15230]
 // La sala baja en abanico: el muro mide lo mismo y el techo cae hacia el fondo.
 const h=[8.6,8.9,8.6,6.6,6.2,4.4,4.4,6.4],q=p.map((a,i)=>[...a,y+h[i]]),pie=Math.min(y,...p.map(a=>k.altura(...a)))-.4
 for(let i=0;i<p.length;i++){const a=q[i],b=q[(i+1)%8];cuad(k,[[a[0],a[1],pie],[b[0],b[1],pie],b,a],'#c08a66',[...c,y],LAD)}
 for(let i=0;i<p.length;i++)cuad(k,[q[i],q[(i+1)%8],[...c,y+7.4]],'#8e5a48',[...c,y-9]);yield
 // Vitrales morados con parales rojizos sobre el ladrillo.
 const vitral=(i,j,h0,h1a,h1b,m)=>{const f=cara(k,p[i],p[j],c,y),ad=[...c,y];for(let t=0;t<m;t++){const u=f.W*(t+.06)/m,v=f.W*(t+.94)/m,H=s=>h1a+(h1b-h1a)*s/f.W-.45,P=(s,g,z)=>[...f.en(s,z),y+g];cuad(k,[P(u,h0,.08),P(v,h0,.08),P(v,H(v),.08),P(u,H(u),.08)],'#2c2f5c',ad);if(k.n<2)continue
   for(let s=1;s<6;s++){const w=u+(v-u)*s/6;cuad(k,[P(w-.05,h0,.12),P(w+.05,h0,.12),P(w+.05,H(w),.12),P(w-.05,H(w),.12)],s===3?'#6b7a3c':'#5a5fae',ad)}
   cuad(k,[P(u-f.W*.06/m,h0-.12,.14),P(v+f.W*.06/m,h0-.12,.14),P(v+f.W*.06/m,h0+.05,.14),P(u-f.W*.06/m,h0+.05,.14)],'#8d4438',ad);cuad(k,[P(u-.35,h0,.16),P(u-.02,h0,.16),P(u-.02,H(u),.16),P(u-.35,H(u),.16)],'#8d4438',ad)}}
 vitral(0,1,4.6,8.6,8.9,2);vitral(1,2,4.6,8.9,8.6,2);yield;vitral(2,3,4.6,8.6,6.6,4);yield
 // Torre de la esquina con cruces de vitral y techo de teja.
 const e=borde(p[2],p[3]),o=desde(e,2.1,-1.2),t=cuadro(o,e,4.6);caja(k,t,pie,y+14.6-pie,'#c8926c','#8f4a3a',LAD);punta(k,t,y+14.6,2.9,'#9c4b39',.35);cruz(k,o,y+17.4,2.4,'#8f8f8c',e)
 if(k.n)for(let i=0;i<4;i++){const f=cara(k,t[i],t[(i+1)%4],o,y);f.paño(f.W/2-.28,f.W/2+.28,10.4,13.6,'#2f3a52',.08);f.paño(f.W/2-.95,f.W/2+.95,12.2,12.7,'#2f3a52',.08);if(k.n===2){for(const u of [0,f.W-.35])f.paño(u,u+.35,-.4,14.6,'#b59d84',.06);f.paño(0,f.W,8.1,8.45,'#b59d84',.07);f.paño(0,f.W,14.25,14.6,'#b59d84',.1)}}
 yield
 // Portón con marquesina sobre la Carrera 20 y el costado bajo.
 const g=cara(k,p[4],p[5],c,y);g.paño(1.5,5.5,-.6,3.1,'#5b4a35',.1);g.caja(3.5,.7,5.4,1.6,3.2,3.4,'#d9d8d2');if(k.n===2)for(let u=1.7;u<5.5;u+=.45)g.paño(u,u+.08,-.6,3.1,'#8c7650',.14)
 const r=cara(k,p[2],p[3],c,y);if(k.n===2){for(let u=5;u<r.W;u+=4.2)r.paño(u,u+.3,-.6,4.4,'#a7917c',.07);r.logo(7,2.3,1,()=>Array.from({length:7},(_,i)=>{const P=j=>[.7*cos(j*PI/8+PI/16),.7+.7*sin(j*PI/8+PI/16)];return ['#3d4c74',[P(i),P(i+1),P(14-i),P(15-i)],0]}),.1)}
 yield
}
function* claret(k){
 const A=[-9295.9,14940.4],B=[-9302.1,14914.4],C=[-9318.4,14918.4],D=[-9312.1,14944.5],c=centro([A,B,C,D]),y=nivel(k,A),lad='#c49a72',gris='#b9b8b1'
 yield* cuerpo(k,{p:[A,B,C,D],h:8.6,y,muro:lad,mat:LAD,techo:'#8c8a83',remate:gris,ante:.6})
 dosAguas(k,[entre(A,D,.12),entre(B,C,.12),entre(B,C,.88),entre(A,D,.88)],y+7.9,2,'#8f8d86',{muro:lad})
 // Costado de la Calle 56, de izquierda a derecha: hastial curvo con cruz, arcos y puerta verde.
 const f=cara(k,A,B,c,y),W=f.W
 if(k.n){
  for(let u=0;u<W;u+=W/7)f.paño(u,u+.32,-.6,8.6,gris,.08);f.paño(0,W,4.2,4.6,gris,.1);f.paño(0,W,8.3,8.6,gris,.1)
  for(const u of [W*.21,W*.5,W*.64])f.vidrio(u-.75,u+.75,1.2,3.4,.09,'#4a4338');for(const u of [W*.5,W*.64])ventanaArco(k,f,u,4.9,1.5,2.5,{marco:'#a98a66',vidrio:'#5a5347'})
  f.paño(W*.785,W*.86,-.5,2.7,'#2d6b45',.1);yield
  if(k.n===2)for(const u of [W*.21,W*.5,W*.64])for(let i=-2;i<3;i++)f.paño(u+i*.3-.025,u+i*.3+.025,1.2,3.4,'#8b7a5e',.13)
 }
 {const m=W*.57,p=[f.en(m+2.6,0),f.en(m+2.6,-.5),f.en(m-2.6,-.5),f.en(m-2.6,0)];boveda(k,p,y+8.6,2.2,gris,lad);cruz(k,f.en(m,-.25),y+10.7,2.4,'#5c4a3a',f.e)}
 yield
 // Torreones: cuadrado en la esquina de la Carrera 10 y redondo, con cono de teja, sobre la Carrera 11.
 const t=cuadro(f.en(2.1,-1.9),f.e,4.2);caja(k,t,y-1,13.2,lad,gris,LAD);punta(k,t,y+12.2,1.9,'#a7583f',.45)
 if(k.n)for(let i=0;i<4;i++){const g=cara(k,t[i],t[(i+1)%4],centro(t),y);ventanaArco(k,g,g.W/2,9.1,1.7,2.5,{marco:'#a98a66',vidrio:'#4a4a45'});g.paño(0,g.W,8.4,8.7,gris,.06)}
 yield
 const o=f.en(W-1.7,-1.7),n=k.n===2?10:8,anillo=R=>Array.from({length:n},(_,i)=>[o[0]+R*cos(i*2*PI/n),o[1]+R*sin(i*2*PI/n)]);caja(k,anillo(1.75),y-1,14.2,lad,gris,LAD);caja(k,anillo(1.95),y+10.2,.35,'#b08a66');punta(k,anillo(1.75),y+13.2,1.7,'#a7583f',.35)
 if(k.n===2)for(let i=0;i<n;i+=2){const q=anillo(1.75),g=cara(k,q[i],q[(i+1)%n],o,y);g.paño(.3,g.W-.3,11,12.6,'#4a3f36',.05)}
 yield
}
function* sanMateo(k){
 const A=[-9774.8,16974.5],B=[-9765.1,16962.5],y=nivel(k,A),lad='#bd8258',blanco='#e4e1d8',nave=[[-9789.1,16974.4],[-9808.2,16959.4],[-9785.8,16930.9],[-9768,16945.5],[-9774.5,16955],[-9765.7,16962.5],[-9774.8,16974.3],[-9777.2,16972.4],[-9775.8,16969.8],[-9781.9,16965.4]],c=[-9784.1,16955]
 yield* cuerpo(k,{p:nave,h:6.2,y,muro:lad,mat:LAD,techo:'#8f8b82',remate:blanco,ante:.6})
 // Cuerpo de la fachada, con hastial blanco de poca pendiente.
 const f=cara(k,A,B,c,y),W=f.W,T=3.7,q=[f.en(T,.05),f.en(W,.05),f.en(W,-9),f.en(T,-9)];caja(k,q,y-1,8.1,lad,'#8f8b82',LAD);dosAguas(k,[entre(q[0],q[1],0),q[3],q[2],q[1]],y+7.1,1.5,'#8f8b82',{muro:blanco,alero:.1});yield
 if(k.n){const w=cara(k,q[1],q[2],c,y);for(const u of [2.3,6.4])for(const h of [.8,3.9])ventanaArco(k,w,u,h,1.6,1.9,{marco:'#8a6f4a',vidrio:'#4a433a',g:.08});w.paño(0,w.W,3.1,3.45,blanco,.1);w.paño(0,w.W,6.7,7.1,blanco,.1)}
 const X=u=>T+(W-T)*u
 if(k.n){
  for(const u of [0,.27,.69,.96])f.paño(X(u),X(u)+.38,0,7.1,blanco,.16);f.paño(T,W,3.5,4.4,blanco,.2);f.paño(T,W,6.9,7.3,blanco,.22)
  ventanaArco(k,f,X(.5),4.45,3.3,2.35,{marco:'#8a6f4a',vidrio:'#3e3a34'});for(const u of [.155,.85])ventanaArco(k,f,X(u),4.45,1.75,2.3,{marco:'#8a6f4a',vidrio:'#3e3a34'})
  f.paño(X(.5)-1.9,X(.5)+1.9,-.2,3,'#6f5c3f',.12);for(const u of [.155,.85])f.paño(X(u)-.85,X(u)+.85,.9,3.1,'#4b4236',.1);yield
  if(k.n===2){for(let u=X(.5)-1.8;u<X(.5)+1.9;u+=.42)f.paño(u,u+.06,-.2,3,'#a78a58',.16);f.paño(X(.5)-1.9,X(.5)+1.9,2.1,2.2,'#a78a58',.17);for(const u of [.155,.5,.85])for(let i=-2;i<3;i++)f.paño(X(u)+i*.36-.02,X(u)+i*.36+.02,4.5,6.3,'#8a6f4a',.2)}
 }
 // Campanario de la izquierda: cinco cuerpos con arcos enrejados y dinteles blancos.
 const o=f.en(T/2,-T/2+.4),t=cuadro(o,f.e,T);caja(k,t,y-1,17,lad,blanco,LAD);punta(k,t,y+16,2.2,'#a9583f',.35);cruz(k,o,y+18.1,1.9,'#d9d8d2',f.e);yield
 if(k.n)for(let i=0;i<4;i++){const g=cara(k,t[i],t[(i+1)%4],o,y);for(const h of [4.9,8.4,11.9]){ventanaArco(k,g,T/2,h,1.6,2.3,{marco:'#8a6f4a',vidrio:'#4a433a',g:.06});g.paño(T*.18,T*.82,h-.75,h-.3,blanco,.08)}if(k.n===2)g.paño(0,T,15.6,16,blanco,.1);yield}
 // Costado del parque: dos hileras de ventanas de arco entre fajas y machones blancos.
 if(k.n)for(const [i,j] of [[2,3],[3,4],[4,5]]){
  const w=cara(k,nave[i],nave[j],c,y);w.paño(0,w.W,3,3.35,blanco,.1);w.paño(0,w.W,5.7,6.2,blanco,.1);const n=Math.max(2,Math.round(w.W/3.6))
  for(let q=0;q<n;q++){const u=(q+.5)*w.W/n;ventanaArco(k,w,u,.8,1.5,1.9,{marco:'#8a6f4a',vidrio:'#4a433a',g:.08});ventanaArco(k,w,u,3.6,1.5,1.8,{marco:'#8a6f4a',vidrio:'#4a433a',g:.08});if(k.n===2)w.paño(q*w.W/n,q*w.W/n+.3,-.4,6.2,blanco,.08)}yield
 }
 // Nave del costado, con ventana de arco y puerta de reja sobre el atrio.
 const g=cara(k,[-9789.1,16974.5],[-9781.9,16965.2],[-9797.1,16964],y);if(k.n)ventanaArco(k,g,g.W*.35,1.1,2.6,2.6,{marco:'#8a6f4a',vidrio:'#4a433a'});if(k.n)g.paño(g.W*.6,g.W*.95,-.3,3,'#6b5a42',.1);yield
}
function* ozanam(k){
 const A=[-10172.4,15702],B=[-10176.9,15686.2],C=[-10204.6,15693.2],D=[-10201.4,15709],c=centro([A,B,C,D]),y=nivel(k,A),ocre='#b9734a',osc='#8f5a41'
 yield* cuerpo(k,{p:[A,B,C,D],h:6.6,y,muro:ocre,techo:'#8d8a82',remate:osc,ante:.1});dosAguas(k,[D,A,B,C],y+6.6,3,'#87837a',{muro:ocre,alero:.35});yield
 const f=cara(k,A,B,c,y),s=cara(k,D,A,c,y),W=f.W
 if(k.n){
  // Portal de arco apuntado, ventanas del hastial y arcos corridos de la nave.
  ventanaArco(k,f,W*.62,-.3,3.4,5.2,{marco:osc,vidrio:'#4a2f25',g:.3,cruces:false});for(const u of [.42,.82])ventanaArco(k,f,W*u,4.4,.9,2,{marco:osc});f.paño(0,W,-.4,.8,osc,.07);yield
  for(let u=1.4;u<s.W-5.2;u+=2.35)ventanaArco(k,s,u,4.2,1.15,1.5,{marco:'#8a4f36',g:.12,cruces:false});s.paño(0,s.W-4,3.7,3.95,osc,.08)
 }
 yield
 // Campanario de cuatro cuerpos con machones, arcos abiertos y cúpula.
 const o=f.en(1.6,-1.9),t=cuadro(o,f.e,4.2);caja(k,t,y-1,14.8,ocre,osc);for(const q of t)caja(k,cuadro(q,f.e,.7),y-1,14.1,osc)
 if(k.n)for(let i=0;i<4;i++){const g=cara(k,t[i],t[(i+1)%4],o,y);for(const [h,w,a] of [[2.8,1.5,2],[6.6,1.4,1.9],[10,1,1.5]])ventanaArco(k,g,g.W/2,h,w,a,{marco:'#8a4f36',vidrio:'#4e4f4c'});for(const h of [5.6,9.2,12.6])g.paño(0,g.W,h,h+.3,osc,.1);yield}
 {const m=cuadro(o,f.e,3.2);for(const q of m)caja(k,cuadro(q,f.e,.6),y+13.8,2.6,ocre);caja(k,cuadro(o,f.e,3.9),y+16.2,.5,osc,ocre);const n=8,an=R=>Array.from({length:n},(_,i)=>[o[0]+R*cos(i*2*PI/n),o[1]+R*sin(i*2*PI/n)]);caja(k,an(1.6),y+16.7,.7,ocre);punta(k,an(1.6),y+17.4,1.5,'#a8684a',.1);cruz(k,o,y+18.8,1.4,'#6d4a3a',f.e)}
 yield
}
function* mormones(k){
 const muroP='#8b8780',ocre='#b99a63'
 for(const [i,[A,B,C,D]] of [[[-9779.1,16616.2],[-9749.5,16638.3],[-9755.7,16646.7],[-9785.4,16624.6]],[[-9772.6,16602.5],[-9740.5,16626.3],[-9746.8,16634.7],[-9778.9,16610.9]]].entries()){
  const p=[A,B,C,D],c=centro(p),y=nivel(k,B);yield* cuerpo(k,{p,h:3.5,y,muro:muroP,techo:'#7b4a3d',ante:0});dosAguas(k,p,y+3.5,2.5,'#7b4a3d',{muro:ocre,alero:.6});yield
  // Hastial: marco ocre, piedra partida y nicho blanco con su arco.
  const f=cara(k,C,B,c,y),m=f.W/2,P=(u,h)=>[...f.en(u,.1),y+h],ad=[...c,y];f.paño(0,f.W,-.4,3.5,ocre,.06)
  cuad(k,[P(.5,-.2),P(f.W-.5,-.2),P(f.W-.5,3.2),P(.5,3.2)],muroP,ad);cuad(k,[P(1.2,3.2),P(f.W-1.2,3.2),P(m,5.3)],muroP,ad)
  if(k.n){f.paño(m-1.5,m+1.5,-.2,4.3,'#e7e4da',.2);f.paño(m-1.05,m+1.05,-.2,3.3,ocre,.26);f.logo(m,3.3,1,()=>[[ocre,[[-1.05,0],[1.05,0],[0,.55]],0]],.26)}
  if(k.n===2)for(const [a,b] of [[A,B],[D,C]]){const s=cara(k,a,b,c,y);for(let u=3;u<s.W-2;u+=4.4){s.vidrio(u,u+1.4,.9,2.6,.06);s.paño(u-.35,u-.1,-.3,3.4,ocre,.08)}}
  yield
  if(!i){// Aguja blanca detrás del primer hastial.
   const e=borde(A,B),o=desde(e,e.largo-8,-5.2);caja(k,cuadro(o,e,2.4),y+5,1.6,'#e9e9e6');caja(k,cuadro(o,e,1.7),y+6.6,1,'#dfe0de');caja(k,cuadro(o,e,1.1),y+7.6,1.1,'#eef0ef');punta(k,cuadro(o,e,.8),y+8.7,6.6,'#eef0ef',0)
  }
 }
}
const sitios=[
 {id:2999400300,p:[[-9880,15325.5],[-9848.5,15346.6],[-9835,15326.8],[-9866.5,15305.8]],pisos:2,dibuja:catedral},
 {id:2999400301,p:[[-10351.7,15231.5],[-10352.1,15238.6],[-10346.4,15246.7],[-10327.6,15235.6],[-10323.8,15232.9],[-10310,15224],[-10310,15221],[-10327.4,15225.3]],pisos:2,dibuja:sagrado,quita:[[[-10354,15220],[-10354,15248],[-10340,15249],[-10298,15224],[-10299,15219]]]},
 {id:2999400302,p:[[-9295.9,14940.4],[-9302.1,14914.4],[-9318.4,14918.4],[-9312.1,14944.5]],pisos:3,dibuja:claret},
 {id:2999400303,p:[[-9789.1,16974.4],[-9808.2,16959.4],[-9785.8,16930.9],[-9768,16945.5],[-9774.5,16955],[-9765.7,16962.5],[-9774.8,16974.3],[-9777.2,16972.4],[-9775.8,16969.8],[-9781.9,16965.4]],pisos:2,dibuja:sanMateo},
 {id:2999400304,p:[[-10172.4,15702],[-10176.9,15686.2],[-10204.6,15693.2],[-10201.4,15709]],pisos:2,dibuja:ozanam},
 {id:2999400305,en:[-9765,16631],p:[[-9779.1,16616.2],[-9749.5,16638.3],[-9755.7,16646.7],[-9785.4,16624.6]],pisos:1,mas:[[2999400306,1,[[-9772.6,16602.5],[-9740.5,16626.3],[-9746.8,16634.7],[-9778.9,16610.9]]]],dibuja:mormones}
]
export const {celdas,prepararCelda,sustituye,arboladoOnce,murosInstitucionales,dibujar}=vida({nombre:'soachaVidaIglesias',sitios})
export {sitios}
