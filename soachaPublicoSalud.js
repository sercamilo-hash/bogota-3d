// Salud y bienestar de Soacha: Hospital Cardiovascular, ESE Los Olivos, el centro médico de la Autopista, Centro Vida, los dos CDI de León
// XIII y el ICBF. Huellas medidas sobre la aérea; de adentro no hay nada.
import {LAD,barrotes,cara,caja,cinta,cuerpo,dosAguas,faja,frenteDe,hilera,lamina,largoDe,nivel,plano,publico,puerta,sobre,suave,texto,ventanas,mover,placa} from './soachaPublicoPiezas.js'
import {arco,cinta as trazo,inclinar} from './almacenesMarcas.js'
const {min,ceil}=Math
// ---------- Hospital Cardiovascular ----------
const curva=[[-9744.3,16778.3],[-9749.9,16775.3],[-9754.4,16773.4],[-9759.1,16772],[-9768.9,16770.6],[-9779.9,16771.3],[-9784.3,16772.3],[-9794.3,16776.1],[-9803.2,16782],[-9806.3,16784.8],[-9810.2,16789],[-9816,16797.8],[-9818,16802.2],[-9820.7,16811.5],[-9821.5,16817.9]]
const ladrilloH='#b9623f',blancoH='#e8e8e4',vidrioH='#3d4c53'
function* torre(k){
 const y=nivel(k,[-9795,16773]),c=[-9785,16795],l=suave(curva,k.n===2?4:k.n?2:1),L=largoDe(l),H=24,E=3.75,P=4.9,cortes=[]
 // Tramos de la fachada curva: ladrillo al centro, balcones a los lados, machón gris y puntas blancas.
 const zonas=[[-L/2,-24,'b'],[-24,-22,'g'],[-22,-13,'l'],[-13,13,'c'],[13,22,'l'],[22,24,'g'],[24,L/2,'b']],tope=[18,9,4.4][k.n]
 for(const [a,b,t] of zonas)for(let i=0,m=ceil((b-a)/tope);i<m;i++)cortes.push([a+(b-a)*i/m,a+(b-a)*(i+1)/m,t])
 const borde=[...cortes.map(q=>sobre(l,q[0]+L/2)),l.at(-1)],planta=[...borde,[-9814.3,16816],[-9750.2,16783.1]],pie=min(y,...planta.map(p=>k.altura(...p)))-y-.5
 for(const [i,[,,t]] of cortes.entries()){
  const f=cara(k,borde[i],borde[i+1],c,y),W=f.W,alto=t==='c'||t==='l'?H+1.3:H
  if(t==='b'){f.paño(0,W,pie,P-.4,ladrilloH,0,LAD);f.paño(0,W,P-.4,alto,blancoH,0);for(let q=0;q<5;q++)f.vidrio(0,W,P+E*q+1.5,P+E*q+2.7,.03,vidrioH)}
  else if(t==='g')f.paño(0,W,pie,alto,'#a9aaa6',.12)
  else{
   f.paño(0,W,pie,alto,ladrilloH,0,LAD)
   if(t==='c'){f.vidrio(0,W,.1,3.6,.05,'#33403f');for(let q=0;q<4;q++)f.vidrio(0,W,P+E*(q+.55),P+E*(q+.55)+1.15,.05,vidrioH)}
   else{f.paño(0,W,P-.3,P+E*5-.6,'#5a6266',.02);for(let q=0;q<5;q++){f.paño(0,W,P+E*q-.3,P+E*q+1.05,'#e4e4df',.3);if(k.n===2)f.paño(W*.46,W*.54,P+E*q+1.05,P+E*q+E-.3,ladrilloH,.05)}}
  }
  if(k.n===2&&t==='b')for(let q=0;q<5;q++)f.paño(W/2-.04,W/2+.04,P+E*q+1.5,P+E*q+2.7,'#cfd3d2',.05)
  if(i%6===5)yield
 }
 // Cara recta de atrás: marco de ladrillo y dos paños blancos con sus ventanas.
 const a=cara(k,[-9814.3,16816],[-9750.2,16783.1],[-9790,16785],y);a.paño(0,a.W,pie,H+1.3,ladrilloH,0,LAD)
 for(const [u,v] of [[5,33],[38,a.W-5]]){a.paño(u,v,P+E,P+E*5-.7,blancoH,.06);for(let q=1;q<5;q++)if(k.n)ventanas(k,a,u+.6,v-.6,P+E*q+1.3,P+E*q+2.7,{paso:2.7,ancho:.72,marco:null,vidrio:vidrioH,z:.06});else a.vidrio(u,v,P+E*q+1.3,P+E*q+2.7,.09,vidrioH)}yield
 for(const [p,q] of [[l.at(-1),[-9814.3,16816]],[[-9750.2,16783.1],l[0]]]){const f=cara(k,p,q,c,y);f.paño(0,f.W,pie,H+1.3,ladrilloH,0,LAD)}
 k.piso(planta,'#cfcdc4',()=>y+H-.6);caja(k,[[-9775,16776.5],[-9798,16785],[-9803,16795.5],[-9764,16776.5]],y+H-.6,3.6,ladrilloH,'#d8d6cd',LAD);yield
}
/** Aviso del muro de la entrada: dos renglones oscuros sobre el gris. */
const avisoHospital=n=>[placa('#c3c4bd',-5.6,5.6,0,1.75),...n<2?[placa('#565b5d',-3,3,1.05,1.35,1),placa('#565b5d',-4.4,4.4,.35,.65,1)]:[...mover(texto('Hospital Cardiovascular','#43494c',.33,0.21)(n),0,1.02,1,1),...mover(texto('de Cundinamarca Luis Carlos Galán','#43494c',.33,0.21)(n),0,.32,1,1)]]
const hospital={
 nombre:'Hospital Cardiovascular',
 predios:{
  2999400100:[[-9744.3,16778.3],[-9749.9,16775.3],[-9754.4,16773.4],[-9759.1,16772],[-9768.9,16770.6],[-9779.9,16771.3],[-9784.3,16772.3],[-9794.3,16776.1],[-9803.2,16782],[-9806.3,16784.8],[-9810.2,16789],[-9816,16797.8],[-9818,16802.2],[-9820.7,16811.5],[-9821.5,16817.9],[-9814.3,16816],[-9750.2,16783.1]],
  2999400101:[[-9785.9,16801.6],[-9780,16798.6],[-9746.5,16785.5],[-9741.6,16795],[-9726.2,16827.4],[-9721.8,16833.5],[-9789.7,16868.3],[-9798.3,16851.6],[-9796.7,16850.8],[-9812.8,16819.5]],
  2999400102:[[-9734.1,16856.4],[-9741.7,16863],[-9749.6,16847.9],[-9727.2,16836.5],[-9725.6,16843.8],[-9730.8,16852.5]],
  2999400103:[[-9799.6,16746.4],[-9796.4,16748.9],[-9801.4,16755.4],[-9804.6,16752.9]]
 },
 pisos:{2999400100:7,2999400101:2,2999400102:1,2999400103:1},
 dibujos:{
  2999400100:torre,
  *2999400101(k){
   const p=hospital.predios[2999400101],y=nivel(k,[-9797,16852]),c=[-9767,16826],H=8.6;yield* cuerpo(k,{p,h:H,y,muro:ladrilloH,mat:LAD,techo:'#e9e8e2',remate:'#d9d7cf'})
   // Las tres naves blancas de la cubierta y la calle de máquinas.
   if(k.n)for(const [d0,d] of [[2.5,30],[38,68]])caja(k,faja([-9746.5,16786],[-9722.4,16833],d,2,50,d0),y+H-.8,1.6,'#dfddd4','#f1f0ea')
   if(!k.n)return
   for(const [i,j] of [[4,5],[6,7],[7,8],[8,9]]){const f=cara(k,p[i],p[j],c,y);if(f.W<6)continue;f.paño(0,f.W,3.9,4.3,'#d5d2c7',.05);ventanas(k,f,1.5,f.W-1.5,1,2.6,{paso:4.6,ancho:.5,vidrio:vidrioH});ventanas(k,f,1.5,f.W-1.5,5.2,6.7,{paso:4.6,ancho:.5,vidrio:vidrioH});yield}
  },
  *2999400102(k){const p=hospital.predios[2999400102],y=nivel(k,[-9735,16858]);yield* cuerpo(k,{p,h:4.6,y,muro:ladrilloH,mat:LAD,techo:'#eceae3',remate:'#d9d7cf'})
   if(k.n)for(const i of [0,4,5]){const f=cara(k,p[i],p[(i+1)%6],[-9738,16849],y);cinta(k,f,.6,f.W-.6,1,3,{vidrio:vidrioH})}},
  // Portería, marquesina inclinada hasta la torre y muro con el nombre.
  *2999400103(k){
   const p=hospital.predios[2999400103],y=nivel(k,[-9800,16745]);yield* cuerpo(k,{p,h:3.1,y,muro:'#e6e6e2',techo:'#d8d8d2',ante:.3})
   const f=cara(k,p[0],p[3],[-9799,16751.5],y);cinta(k,f,2.6,7.6,1.05,2.5,{vidrio:'#2f3a3e'})
   const q=[[-9805.4,16752.2],[-9788,16738.6],[-9781.5,16771.4],[-9797.5,16777.4]],h=[y+4.5,y+4.5,y+6.4,y+6.4]
   plano(k,q.map((v,i)=>[v,h[i]+.7]),'#e9e9e5');plano(k,q.map((v,i)=>[v,h[i]+.7]),'#e9e9e5');if(k.n)k.b.face('solid',[...q].map((v,i)=>k.punto(v,h[i])),'#a3a6a5')
   for(let i=0;i<4;i++){const j=(i+1)%4;lamina(k,[[q[i],h[i]],[q[j],h[j]],[q[j],h[j]+.7],[q[i],h[i]+.7]],'#d9dad6')}yield
   if(!k.n)return
   for(const v of [[-9791,16743.6],[-9786.5,16757.5],[-9796.5,16763]])k.rod(v,v,y-.4,y+5,.2,'#7c4a37')
   const m=[[-9810.4,16754.2],[-9818.7,16764.6]],w=caja(k,[m[0],m[1],[m[1][0]+.5,m[1][1]-.4],[m[0][0]+.5,m[0][1]-.4]],y-.5,3.6,ladrilloH,'#cfccc2',LAD),g=cara(k,m[0],m[1],[-9800,16770],y);g.logo(g.W/2,1.1,.92,avisoHospital,.05);yield
  }
 },
 quitar:[[[-9808.1,16775.7],[-9791.4,16755.2],[-9782.8,16771.9],[-9794.3,16776.1],[-9804.4,16783]]],
 muebles:[[-9791,16743.6,.5,.5,0],[-9786.5,16757.5,.5,.5,0],[-9796.5,16763,.5,.5,0],[-9814.3,16759.2,13.3,.6,.9]],
 suelo:[['pasto',[[-9741.7,16935.5],[-9662.2,16835.2],[-9715,16792],[-9708,16830],[-9716,16858],[-9740,16884],[-9770,16896]]],['pasto',[[-9786.4,16728.5],[-9771.5,16765],[-9745,16771],[-9731,16771]]]],
 cercos:[{tipo:'reja',h:2.7,z:.7,c:'#8a7a4c',cz:'#a7a397',pts:[[-9818.9,16765],[-9871.4,16831.7],[-9816.4,16876.6],[-9744.8,16933],[-9668.4,16836.4]]},{tipo:'reja',h:2.7,z:.7,c:'#8a7a4c',cz:'#a7a397',pts:[[-9661.6,16821.6],[-9786.4,16724.2],[-9792.6,16731.8]]}]
}
// ---------- ESE Los Olivos ----------
/** Tablero blanco: la figura de aros azul y morada, y el nombre. Mide 2,6 × 1,7. */
const avisoOlivos=n=>[placa('#f3f3f2',-1.3,1.3,0,1.7),...n<2?[placa('#3a55a8',-.95,-.3,.5,1.4,1),placa('#34406f',.05,1.05,.95,1.15,1)]:[
 ...trazo(arco(-.62,1.18,.24,.22,-60,250,12),.11).map(q=>['#3a55a8',q,1]),...trazo(arco(-.62,.74,.3,.26,-240,70,12),.12).map(q=>['#7a4f9c',q,1]),placa('#8a8f96',-.13,-.11,.4,1.4,1),...mover(texto('Los Olivos','#34406f',.17,0.26)(n),.58,.98,1,1),placa('#c5392f',.1,1.05,.86,.9,1)]]
const olivos={
 nombre:'ESE Los Olivos',predios:{2999400106:[[-10496.4,15551.5],[-10498.4,15538.1],[-10476,15538.5],[-10475.6,15542],[-10480,15547.9],[-10481.3,15548.5]]},pisos:{2999400106:2},
 dibujos:{*2999400106(k){
  const p=olivos.predios[2999400106],c=[-10487,15543],y=nivel(k,[-10481,15549]),H=6.6,R='#c23a33',A='#27409a',B='#e7e6e1',V='#4e5a5e';yield* cuerpo(k,{p,h:H,y,muro:B,techo:'#e9e8e2'})
  const s=cara(k,p[5],p[0],c,y),d=cara(k,p[4],p[3],c,y),o=cara(k,p[0],p[1],c,y),e=cara(k,p[3],p[2],c,y)
  // Cinta alta volada; el pórtico rojo de la entrada y los zócalos azules.
  for(const [f,u,v] of [[s,0,s.W],[d,0,d.W],[o,0,o.W],[e,0,e.W]])f.paño(u,v,4.9,H,B,.32)
  d.paño(0,5.4,-.8,H,R,.1);d.paño(0,5.4,4.9,H,R,.36);s.paño(0,1.6,-.8,H,R,.1);s.paño(1.6,9.4,-.8,2.5,A,.06);o.paño(0,6.6,-.8,4.9,R,.06);o.paño(6.6,o.W,-.8,4.9,A,.06);o.paño(0,6.6,2.7,H,R,.36);o.paño(6.6,o.W,2.7,H,A,.36);yield
  if(!k.n)return
  ventanas(k,s,3,5.6,3,4.8,{cuantas:1,ancho:1,vidrio:V,partes:4,reja:'#e9eae6',z:.08});ventanas(k,s,9.8,12.4,3,4.8,{cuantas:1,ancho:1,vidrio:V,partes:4,reja:'#e9eae6',z:.08});ventanas(k,d,.7,4.6,3,4.8,{cuantas:1,ancho:1,vidrio:V,partes:4,reja:'#e9eae6',z:.12});ventanas(k,d,5.7,7.2,.9,2.4,{cuantas:1,ancho:1,vidrio:V,reja:'#e9eae6'});ventanas(k,o,1.6,5.6,3.5,5.1,{cuantas:1,ancho:1,vidrio:V,partes:4,reja:'#e9eae6',z:.38});ventanas(k,o,7,12.8,3.5,5.1,{cuantas:2,vidrio:V,partes:3,reja:'#e9eae6',z:.38});ventanas(k,o,1.4,12.6,1.8,2.5,{cuantas:3,ancho:.6,vidrio:V,partes:3,z:.09});puerta(k,o,9.4,.9,2.1,'#dcdcd6',A,{z:.09})
  puerta(k,d,1.9,2.5,2.5,'#3a4247','#e9eae6',{z:.13,reja:'#e9eae6'});puerta(k,s,3.2,1,2.1,A,'#1d3078',{z:.08});d.logo(3,2.72,1,avisoOlivos,.42);yield
 }}
}
// ---------- Centro médico de la Autopista ----------
/** Salud Total: letra inclinada con la raya debajo. Mide 5,6 × 1,5. */
const saludTotal=(c,r)=>n=>[...n<2?[placa(c,-2.6,2.6,.5,1.15)]:mover(inclinar(texto('SaludTotal',c,.56,0.27)(n),.2),-.05,.5),[r,[[-2.5,.12],[2.5,.24],[2.58,.36],[-2.46,.24]],0]]
const medico={
 nombre:'Centro médico Salud Total',predios:{
  2999400108:[[-10047.3,16231.7],[-10037.9,16218.6],[-10016,16233.9],[-10025.7,16246.7]],
  2999400109:[[-10025.7,16246.7],[-10016,16233.9],[-9987.5,16253.9],[-9997.7,16268.4]],
  2999400110:[[-10052.5,16255.7],[-10061,16249.5],[-10063.2,16252.6],[-10054.7,16258.8]]},
 pisos:{2999400108:5,2999400109:4,2999400110:1},quitar:[[[-10051.3,16253.7],[-10050.1,16258.4],[-10052.5,16261.8],[-10064.9,16252.4],[-10060.4,16246.1]]],
 dibujos:{
  *2999400108(k){
   const p=medico.predios[2999400108],c=[-10032,16233],y=nivel(k,[-10043,16225]),H=17.4,G='#a5a7a5',V='#3d4f63';yield* cuerpo(k,{p,h:H,y,muro:G,techo:'#e9e9e4'})
   const f=cara(k,p[0],p[1],c,y),s=cara(k,p[0],p[3],c,y),n=cara(k,p[1],p[2],c,y),W=f.W
   // Fachada: tres cintas de vidrio entre losas voladas; abajo, la caja negra de las puertas.
   f.vidrio(.9,W,4.6,H-.5,.05,V);n.vidrio(0,4.6,4.6,H-.5,.05,V)
   for(const h of [8.6,12.8]){f.caja(W/2+.4,.8,W+.4,1.6,h,h+.42,'#dcdcd8');n.caja(2.2,.6,4.6,1.2,h,h+.42,'#dcdcd8')}
   if(k.n)for(const h of [5,9.2,13.4]){f.paño(.9,W,h+2.9,h+3.35,'#8f979b',.09);n.paño(0,4.6,h+2.9,h+3.35,'#8f979b',.09)}
   caja(k,[f.en(-.2,-.1),f.en(W-.2,-.1),f.en(W-.2,2.4),f.en(-.2,2.4)],y-.6,5.2,'#33383a','#55595a');yield
   // Cubierta ondulada que vuela sobre la avenida: sube hacia el muro ciego.
   {const N=k.n===2?6:3,P=(t,z)=>f.en(-.4+(W+3)*t,z),A=t=>H+.3+2.4*(1-t)**2,q=y
    for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N;plano(k,[[P(a,4.6),q+A(a)+1.5],[P(b,4.6),q+A(b)+1.5],[P(b,-26.4),q+A(b)+1.5],[P(a,-26.4),q+A(a)+1.5]],'#d9d9d3')
     k.b.face('solid',[P(a,4.6),P(b,4.6),P(b,-26.4),P(a,-26.4)].map((v,j)=>k.punto(v,q+(j===0||j===3?A(a):A(b)))),'#9b9d9a');k.b.face('solid',[P(a,-26.4),P(b,-26.4),P(b,4.6),P(a,4.6)].map((v,j)=>k.punto(v,q+(j===0||j===3?A(a):A(b)))),'#9b9d9a')
     for(const z of [4.6,-26.4])lamina(k,[[P(a,z),q+A(a)],[P(b,z),q+A(b)],[P(b,z),q+A(b)+1.5],[P(a,z),q+A(a)+1.5]],'#c9cac5')}
    for(const t of [0,1])lamina(k,[[P(t,4.6),q+A(t)],[P(t,-26.4),q+A(t)],[P(t,-26.4),q+A(t)+1.5],[P(t,4.6),q+A(t)+1.5]],'#c9cac5')}yield
   s.paño(0,s.W,H-.1,H+2.6,G);s.vidrio(17.5,19.6,3.5,H-1,.06,'#41608f');n.paño(4.8,17.6,-.6,H+.6,'#2446ad',.5)
   s.logo(8.4,11.6,1.55,saludTotal('#3f6fc0','#d8b92e'),.08);n.logo(11.2,13.2,1.5,saludTotal('#f0f2f5','#f0f2f5'),.56);yield
   if(!k.n)return
   for(const [u,v,h] of [[6,16.6,15.8],[6,16.6,11.4]])for(let i=0;i<4;i++)n.paño(u+i*2.7,u+i*2.7+1.8,h,h+.35,'#c9ced6',.54);n.vidrio(17.8,n.W,8.8,H-1,.06,V)
   for(let u=2.6;u<W;u+=2.3)if(k.n===2)f.paño(u,u+.06,4.6,H-.5,'#6f7b86',.1)
   const g=cara(k,f.en(-.2,2.4),f.en(W-.2,2.4),c,y);g.vidrio(5,8.2,-.2,2.9,.05,'#20272a');g.vidrio(11.2,14,-.2,2.9,.05,'#20272a');g.logo(12.6,3.15,.62,saludTotal('#f0f1f0','#f0f1f0'),.05);g.logo(6.4,3.5,.62,n=>n<2?[placa('#e6e7e5',-3.2,3.2,.1,.6)]:texto('Urgencias de Baja Complejidad','#e6e7e5',.32,0.23)(n),.05);yield
  },
  *2999400109(k){
   const p=medico.predios[2999400109],c=[-10006,16251],y=nivel(k,[-9997,16268]),H=14.2;yield* cuerpo(k,{p,h:H,y,muro:'#a9aaa7',techo:'#cfc7b6',remate:'#dcdad2'})
   const s=cara(k,p[0],p[3],c,y),n=cara(k,p[1],p[2],c,y);n.paño(6,n.W,4.6,7.6,'#7cc04a',.5);n.paño(6,n.W,-1,4.6,'#4b4f50',.06);if(!k.n)return
   for(let q=0;q<4;q++)ventanas(k,s,2,s.W-2,1.2+q*3.5,2.6+q*3.5,{paso:5.4,ancho:.55,marco:'#c9ccca',vidrio:'#3d4f63'});for(let q=2;q<4;q++)cinta(k,n,2,n.W-2,1.1+q*3.5,2.5+q*3.5,{vidrio:'#3d4f63'});yield
   if(k.n===2)for(let h=5;h<7.5;h+=.45)n.paño(6,n.W,h,h+.06,'#69a83c',.53)
  },
  // Puesto azul de la entrada, bajo la marquesina curva de lámina verdeazul.
  *2999400110(k){
   const p=medico.predios[2999400110],y=nivel(k,[-10057,16252]),c=[-10058,16254],q=frenteDe(p[1],p[0],[-10060,16258]);yield* cuerpo(k,{p,h:2.7,y,muro:'#2a52a5',techo:'#c9cbc4',ante:.05});const f=cara(k,p[1],p[2],c,y);if(k.n)f.paño(.5,3.2,1,2.2,'#22282c',.05)
   const N=k.n===2?6:3,h=t=>y+3.3+1.3*(1-(1.6*t-.6)**2);for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N,r=[[q(-1.5,-2.6+a*8.6),h(a)],[q(12.5,-2.6+a*8.6),h(a)],[q(12.5,-2.6+b*8.6),h(b)],[q(-1.5,-2.6+b*8.6),h(b)]];plano(k,r,'#3f9fa8','solid',true)}
   if(k.n)for(const [u,d] of [[-1,-2],[12,-2],[-1,5.4],[12,5.4]])k.rod(q(u,d),q(u,d),y-.3,h((d+2.6)/8.6),.07,'#4d5556')
  }},
 cercos:[{tipo:'reja',h:2.6,z:.3,c:'#2f3436',cz:'#6f7170',pts:[[-10054.5,16237.5],[-10057.2,16241.2]]},{tipo:'reja',h:2.6,z:.3,c:'#2f3436',cz:'#6f7170',pts:[[-10063.4,16250],[-10066.8,16254.7]]}]
}
// ---------- Centro Vida León XIII ----------
const teal='#2f9c93',zocaloV='#9c5a3d'
const vida={
 nombre:'Centro Vida León XIII',predios:{2999400112:[[-9968.5,15228.6],[-9915.1,15198.7],[-9925.2,15181.7],[-9941.1,15190.3],[-9938.9,15195.7],[-9952.7,15203],[-9955.7,15198.6],[-9972.5,15208.4],[-9970,15211.9],[-9977.6,15216.7],[-9970.3,15227.1]]},pisos:{2999400112:1},
 dibujos:{*2999400112(k){
  const p=vida.predios[2999400112],c=[-9950,15212],y=nivel(k,[-9974,15213]),H=4.7;yield* cuerpo(k,{p,h:H,y,muro:zocaloV,mat:LAD,techo:'#6f9a4a',remate:teal,ante:.5})
  for(let i=0;i<p.length;i++){const j=(i+1)%p.length,f=cara(k,p[i],p[j],c,y),W=f.W;f.paño(0,W,2.85,H,teal,.12);if(i&&k.n){f.paño(.3,W-.3,1.05,2.85,'#e7e7e1',.04);if(W>4)cinta(k,f,.7,W-.7,1.2,2.6,{paso:1.3,marco:'#e9eae6',vidrio:'#56636a',z:.07});if(k.n===2&&W>4)for(let u=0;u<W;u+=W/Math.max(1,Math.round(W/4.5)))f.paño(u,min(W,u+.32),-.6,2.85,'#e4e4de',.1)}yield}
  // Entrada: vidriera completa y tablero gris con el nombre.
  const f=cara(k,p[8],p[9],c,y);f.vidrio(.6,f.W-.6,-.2,2.75,.13,'#6a7d80');puerta(k,f,f.W/2,2.4,2.4,'#5d6f73','#eceded',{z:.15});f.logo(f.W/2,2.9,1,n=>[placa('#b9bdbc',-1.7,1.7,0,1.55),...n<2?[placa('#4a5154',-1.2,1.2,.4,1.1,1)]:[...mover(texto('Centro Vida','#3d4447',.33,0.27)(n),0,.88,1,1),...mover(texto('León XIII','#3d4447',.33,0.27)(n),0,.3,1,1)]],.16);yield
 }},
 cercos:[{tipo:'malla',h:2.5,z:.5,c:'#9aa19f',cz:'#9c6246',pts:[[-9914.2,15196.6],[-9924.6,15179.2],[-9954.4,15196.4]]},{tipo:'malla',h:2.5,z:.5,c:'#9aa19f',cz:'#9c6246',pts:[[-9957.6,15198.2],[-9971.4,15206.3]]}]
}
// ---------- CDI León XIII, sede de la Calle 47 ----------
const azul='#2a63b8',celeste='#6fb4d6'
const cdi47={
 nombre:'CDI León XIII',predios:{
  2999400115:[[-9930.9,15263.5],[-9918.8,15271.4],[-9929.7,15284.8],[-9940.5,15276.4]],2999400116:[[-9921.2,15285.3],[-9909.4,15294.2],[-9915.1,15302.5],[-9927.3,15293.3]],
  2999400117:[[-9908.9,15297],[-9900.5,15303.9],[-9904.7,15307.3],[-9913,15300.6]],2999400118:[[-9886.8,15269.3],[-9878.4,15276],[-9899.3,15304.6],[-9907.8,15297.7]],
  2999400119:[[-9906.5,15248.3],[-9890.9,15263.9],[-9896.3,15270.2],[-9914.8,15257.4]],2999400120:[[-9916.3,15278.7],[-9904,15287.8],[-9906.8,15291.4],[-9919.3,15282.7]]},
 pisos:{2999400115:1,2999400116:1,2999400117:1,2999400118:1,2999400119:1,2999400120:1},quitar:[[[-9950.9,15276.5],[-9902.2,15311.6],[-9870.2,15274.8],[-9902,15243.4],[-9941.6,15263]]],
 dibujos:{
  // Ala azul de tres franjas.
  *2999400115(k){const p=cdi47.predios[2999400115],y=nivel(k,[-9935,15281]),c=[-9930,15274];yield* cuerpo(k,{p,h:3.7,y,muro:azul,techo:'#efeee8'});for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y);f.paño(0,f.W,1.1,2.3,celeste,.03);ventanas(k,f,.8,f.W-.8,1.6,2.4,{paso:3.2,ancho:.62,partes:4,reja:'#eceded'});if(k.n)f.paño(0,f.W,3.5,3.75,'#e8e8e3',.08)}},
  // Cuerpo blanco de la puerta, con los dos pórticos azules.
  *2999400116(k){
   const p=cdi47.predios[2999400116],y=nivel(k,[-9921,15299]),c=[-9918,15293];yield* cuerpo(k,{p,h:5,y,muro:'#e9eae6',techo:'#efeee8'});const f=cara(k,p[3],p[2],c,y);if(!k.n)return
   ventanas(k,f,1.4,6.2,1.7,2.6,{cuantas:1,ancho:1,partes:6,reja:'#eceded'});f.vidrio(9.6,14.6,-.2,2.9,.05,'#74868a');for(const u of [9.3,12])f.caja(u+.3,.5,.62,1.1,-.3,5.1,azul);for(const u of [10.1,12.8])f.paño(u,u+.5,-.2,5,celeste,.06);puerta(k,f,11.2,1.6,2.4,'#6c7d82','#eceded',{z:.09})
   for(const [i,j] of [[0,3],[1,2]]){const g=cara(k,p[i],p[j],c,y);ventanas(k,g,1,g.W-1,1.7,2.6,{paso:4,partes:4,reja:'#eceded'})}
   // Pilón de concreto del andén.
   const q=f.en(14.2,3.4),d=.45;caja(k,[[q[0]-d,q[1]-d],[q[0]+d,q[1]-d],[q[0]+d,q[1]+d],[q[0]-d,q[1]+d]],y-.4,7.4,'#c4c5c0')},
  *2999400117(k){const p=cdi47.predios[2999400117],y=nivel(k,[-9909,15304]),f=cara(k,p[3],p[2],[-9906,15302],y);yield* cuerpo(k,{p,h:3.7,y,muro:azul,techo:'#efeee8'});f.paño(0,f.W,1.1,2.3,celeste,.03);ventanas(k,f,1,f.W-1,1.4,2.5,{paso:3,partes:3,reja:'#eceded'})},
  *2999400118(k){const p=cdi47.predios[2999400118],y=nivel(k,[-9903,15302]),c=[-9893,15287];yield* cuerpo(k,{p,h:4.2,y,muro:'#b8663f',mat:LAD,techo:'#efeee8',remate:'#cfcabd'});for(const [i,j] of [[1,2],[3,0]]){const f=cara(k,p[i],p[j],c,y);if(k.n)f.paño(0,f.W,3.2,3.45,'#cfc9bb',.04);ventanas(k,f,1,f.W-1,1.2,2.7,{paso:4.2,ancho:.6,partes:3});yield}ventanas(k,cara(k,p[2],p[3],c,y),1.4,9.4,1.2,2.7,{cuantas:2,partes:3})},
  *2999400119(k){const p=cdi47.predios[2999400119],y=nivel(k,[-9905,15263]),c=[-9902,15260];yield* cuerpo(k,{p,h:4,y,muro:'#e6e7e3',techo:'#efeee8'});for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y);f.paño(0,f.W,-.6,1,azul,.04);ventanas(k,f,1,f.W-1,1.3,2.7,{paso:4,partes:3})}},
  *2999400120(k){const p=cdi47.predios[2999400120],y=nivel(k,[-9912,15285]),c=[-9911.5,15285];yield* cuerpo(k,{p,h:3.4,y,muro:celeste,techo:'#efeee8'});for(let i=0;i<4;i+=2)ventanas(k,cara(k,p[i],p[i+1],c,y),1,14,1.2,2.4,{cuantas:4,partes:3})}},
 suelo:[['pasto',[[-9950,15276.5],[-9941,15264],[-9902,15244.6],[-9870,15272],[-9874,15277],[-9890,15263],[-9906,15247],[-9916,15257],[-9896,15271],[-9908,15288],[-9919,15272],[-9931,15262]]],['pasto',[[-9949.5,15277.2],[-9940.8,15277.4],[-9929,15286],[-9928.5,15291.5]]]],
 cercos:[{tipo:'reja',h:2.6,c:'#c9cfd2',pts:[[-9940.5,15276.6],[-9950.4,15276.2],[-9941.6,15263.4],[-9902,15244],[-9869.2,15272],[-9899.5,15307.5]]}]
}
// ---------- CDI de la Carrera 9: casa baja de techo azul entre árboles ----------
const cdi9={
 nombre:'CDI de la Carrera 9',predios:{2999400122:[[-9812.9,15349.2],[-9797.3,15363.7],[-9809.7,15381.1],[-9828.1,15368],[-9822.7,15360.6]],2999400123:[[-9806,15342.6],[-9799,15335.5],[-9794.7,15339.9],[-9801.8,15347]]},pisos:{2999400122:1,2999400123:1},
 dibujos:{
  *2999400122(k){const p=cdi9.predios[2999400122],y=nivel(k,[-9820,15375]),c=[-9813,15365];yield* cuerpo(k,{p,h:3.2,y,muro:'#d9dde0',techo:'#2f52a8',ante:.05});dosAguas(k,[[-9813.3,15349.8],[-9828,15368],[-9809.7,15381.1],[-9797.6,15363.8]],y+3.2,1.5,'#2c4fae',{muro:'#cfd6da',vuelo:.7})
   for(let i=0;i<5;i++){const f=cara(k,p[i],p[(i+1)%5],c,y);f.paño(0,f.W,-.6,.9,'#4a7fb4',.04);ventanas(k,f,.8,f.W-.8,1.2,2.5,{paso:3.4,partes:3,reja:'#d9dcdb'});yield}puerta(k,cara(k,p[2],p[3],c,y),11,1.4,2.3,'#3c5c86')},
  *2999400123(k){const p=cdi9.predios[2999400123],y=nivel(k,[-9803,15343]);yield* cuerpo(k,{p,h:2.8,y,muro:'#5a93c4',techo:'#2f52a8',ante:.05});dosAguas(k,p,y+2.8,1,'#2c4fae',{muro:'#5a93c4',vuelo:.5});ventanas(k,cara(k,p[0],p[1],[-9800,15341],y),1,9,1.1,2.2,{cuantas:3})}},
 suelo:[['pasto',[[-9758.5,15358.5],[-9796,15330.5],[-9829.5,15364],[-9794,15391]]]],
 arboles:[[-9786,15341,9,2],[-9778,15349,11,3],[-9790,15352,8,2],[-9768,15360,10,3],[-9780,15372,12,3],[-9789,15380,9,2],[-9812,15346.6,7,2],[-9821,15356.5,7,2]],
 cercos:[{tipo:'malla',h:3,z:.9,c:'#2f5a48',cz:'#a7664a',pts:[[-9820,15373.4],[-9793.7,15392.4],[-9757.5,15358.3],[-9796.1,15329.1],[-9830.2,15363.6],[-9826,15368.8]]}]
}
// ---------- ICBF ----------
const icbf={
 nombre:'ICBF Soacha',predios:{2999400125:[[-10432,16166.9],[-10419.4,16163.4],[-10410.6,16200.9],[-10419.2,16199.8]],2999400126:[[-10417.4,16168.6],[-10412,16167.3],[-10404.4,16199.5],[-10410.3,16200.6]],2999400127:[[-10413.1,16162],[-10397.2,16157.7],[-10394.3,16168.9],[-10398.5,16169.9],[-10396.4,16178.4],[-10392.1,16177.3],[-10388.8,16195.9],[-10385.2,16206.4],[-10403.5,16202.8]]},
 pisos:{2999400125:2,2999400126:2,2999400127:2},
 dibujos:{
  *2999400125(k){const p=icbf.predios[2999400125],y=nivel(k,[-10415,16201]),c=[-10420,16182],H=7;yield* cuerpo(k,{p,h:H,y,muro:'#d6d6d0',techo:'#d9d6cc'});const s=cara(k,p[3],p[2],c,y),o=cara(k,p[3],p[0],c,y),n=cara(k,p[1],p[0],c,y);s.paño(0,s.W,-1,3.2,'#6d6c63',.04);n.paño(0,n.W,-1,3.2,'#8d8a80',.04)
   if(!k.n)return
   s.paño(5.2,6.6,1.9,2.3,'#23282a',.07);o.paño(0,o.W,3.1,3.5,'#c5c4bc',.5);cinta(k,o,1,o.W-6,3.9,6.2,{vidrio:'#4a565b'});cinta(k,o,1,o.W-6,.3,2.7,{vidrio:'#39434a'});if(k.n===2)barrotes(k,o,1,o.W-6,3.5,4.5,'#4a4d4c',.55)},
  *2999400126(k){const p=icbf.predios[2999400126],y=nivel(k,[-10407,16201]),f=cara(k,p[3],p[2],[-10411,16184],y);yield* cuerpo(k,{p,h:6.4,y,muro:'#7b8486',techo:'#5f6a6a'});cinta(k,f,.1,f.W-.1,-.2,6.1,{paso:1,marco:'#3c4244',vidrio:'#5f7176'});if(k.n)f.paño(0,f.W,3,3.2,'#3c4244',.12);puerta(k,f,f.W/2,1.8,2.4,'#2a3134','#3c4244',{z:.12})},
  *2999400127(k){
   const p=icbf.predios[2999400127],y=nivel(k,[-10394,16206]),c=[-10400,16184],H=7.6;yield* cuerpo(k,{p,h:H,y,muro:'#d2d3ce',techo:'#cdd2cf',remate:'#bfc0ba'});const s=cara(k,p[8],p[7],c,y),e=cara(k,p[7],p[6],c,y),e2=cara(k,p[6],p[5],c,y),n=cara(k,p[0],p[1],c,y)
   s.paño(3.6,s.W,-1,3,'#4f4d49',.05);e.paño(0,e.W,-1,3,'#4f4d49',.05);n.paño(0,n.W,-1,2.6,'#77746b',.05);s.paño(.5,3.5,-.5,6.1,'#c9a73a',.08);if(!k.n)return
   // Calado amarillo.
   if(k.n===2)for(let i=0;i<5;i++)for(let j=0;j<9;j++)s.paño(.72+i*.55,.72+i*.55+.34,-.2+j*.7,.22+j*.7,'#5b4d22',.1)
   ventanas(k,s,9.4,12.4,3.9,6,{cuantas:1,ancho:1,marco:'#8f9492',partes:2});for(let u=14;u<s.W-1&&k.n===2;u+=.7)s.paño(u,u+.34,3.2,4.2,'#8fb0a4',.09)
   cinta(k,e2,1,e2.W-1,4,6,{vidrio:'#4a565b'});cinta(k,n,2,n.W-2,4,6,{vidrio:'#4a565b'});yield
  }},
 suelo:[['adoquin',[[-10424,16200.6],[-10405,16202.4],[-10391,16205.8],[-10395,16209.5],[-10409,16213.5],[-10421,16213]]]],
 cercos:[{tipo:'reja',h:2.4,c:'#33383a',pts:[[-10419.6,16199.9],[-10425.2,16199.2],[-10433,16168]]}],
 arboles:[...hilera([-10430,16152],[-10394,16150],5,10,3),[-10434.5,16181,8,2],[-10382,16172,8,2]]
}
export const sitiosSalud=[hospital,olivos,medico,vida,cdi47,cdi9,icbf]
export const {celdas,sustituye,arboladoOnce,prepararCelda,murosInstitucionales,dibujar,predios,cercos,muebles}=publico('soachaPublicoSalud',sitiosSalud)
