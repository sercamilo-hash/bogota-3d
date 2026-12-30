// Seguridad y centro cívico de Soacha: Comando de Policía, Palacio de Justicia, Comisaría de Familia, Bomberos, CAI San Mateo, Inspección de
// León XIII y los dos coliseos. Huellas medidas sobre la aérea; de adentro no hay nada.
import {LAD,bandera,boveda,caja,cara,cinta,cuatroAguas,cuerpo,dosAguas,frenteDe,hilera,lamina,mover,nivel,placa,plano,publico,puerta,texto as letras,ventanas} from './soachaPublicoPiezas.js'
import {disco} from './almacenesMarcas.js'
const {sin,cos,PI,max,min,round}=Math
/** Escudo de la Policía Nacional: corona de laurel verde, aro claro y estrella. Mide 2,6 × 2,6. */
const escudoPolicia=n=>[...disco('#2f6b3f',0,1.3,1.3,n===2?18:8),...disco('#ece9dc',0,1.3,1,n===2?18:8,1),...disco('#2f6b3f',0,1.3,.84,n===2?16:8,2),...(n===2?[0,1,2,3,4].map(i=>{const a=PI/2+i*PI*2/5,p=(r,t)=>[r*cos(t),1.3+r*sin(t)];return ['#e7d9a0',[p(.66,a),p(.24,a+PI/5),p(0,0),p(.24,a-PI/5)],3]}):[])]
// ---------- Comando de Policía ----------
const F=frenteDe([-9675.8,15766.9],[-9702.7,15803.7],[-9660,15800])
const gris='#8b9197',blanco='#e9e9e6',vidrio='#3f4c55'
/** Antena de tramos rojos y blancos. */
function antena(k,q,y,alto){
 const R='#c4483a',B='#e6e4df',m=k.n===2?8:k.n?4:2,r=(h)=>.95*(1-h/alto)+.28,P=(i,h)=>{const a=i*PI*2/3+.4;return [q[0]+r(h)*cos(a),q[1]+r(h)*sin(a)]}
 for(let s=0;s<m;s++){const a=alto*s/m,b=alto*(s+1)/m,c=s%2?B:R;if(!k.n){k.rod(q,q,y+a,y+b,.34,c);continue}for(let i=0;i<3;i++){k.rod(P(i,a),P(i,b),y+a,y+b,.07,c);if(k.n===2)k.rod(P(i,a),P((i+1)%3,b),y+a,y+b,.035,c)}}
}
// Vallas azules con el escudo, a lo largo del parqueadero de la avenida.
function* vallas(k){for(let i=0;i<14;i++){const u=8+i*2.5+(i>6?3.4:0),a=F(u,-12),b=F(u+2.3,-12),f=cara(k,a,b,F(u,0),k.altura(...a)+.1);for(const s of [f,cara(k,a,b,F(u,-20),f.y)]){s.paño(0,s.W,.45,1.25,'#24357f',.03);s.paño(0,s.W,.1,.45,'#eceded',.03);if(k.n===2)s.logo(1.15,.55,.22,escudoPolicia,.05)}if(i%5===4)yield}}
const comando={
 nombre:'Comando de Policía',predios:{
  2999400130:[[-9677.3,15768],[-9704.2,15804.8],[-9693.1,15810.6],[-9666.2,15773.8]],
  2999400131:[[-9677.9,15809.3],[-9643.8,15834.5],[-9620.1,15802.5],[-9612.5,15811.5],[-9628.3,15832.5],[-9643.3,15848.5],[-9682.9,15819]],
  2999400132:[[-9652.3,15774.7],[-9624,15795.5],[-9628.6,15801.7],[-9656.8,15780.8]],
  2999400133:[[-9663.5,15749.3],[-9651.2,15758],[-9661.2,15771.6],[-9673.4,15763.3]]},
 pisos:{2999400130:3,2999400131:3,2999400132:1,2999400133:1},quitar:[[[-9679,15771.2],[-9669.3,15778.2],[-9666,15773.9],[-9675.8,15766.9]]],
 dibujos:{
  *2999400130(k){
   const y=nivel(k,[-9700,15798]),H=10.6,c=[-9682,15792],L=F.L;yield* cuerpo(k,{p:F.rect(0,L,1.8,11.9),h:H-.5,y,muro:'#c9cbca',techo:'#c4c5c1'})
   const f=cara(k,F(0,1.8),F(L,1.8),c,y);f.vidrio(.8,32,-.2,H-1,.06,vidrio)
   if(k.n){for(const h of [3.4,6.8])f.paño(.8,32,h-.16,h+.16,'#7d878d',.12);for(let u=.8,g=k.n===2?1.56:4.7;u<=32.1;u+=g)f.paño(u-.045,u+.045,-.2,H-1,'#97a1a6',.11);if(k.n===2)for(const h of [1.6,5.1,8.5])f.paño(.8,32,h-.04,h+.04,'#97a1a6',.11)}yield
   // Losa gris que se dobla: cubierta volada y testero blanco del lado norte.
   caja(k,F.rect(-1,33,-1.4,12.4),y+H-.9,1,gris,'#9aa0a3');caja(k,F.rect(-1,-.5,-1.4,12.2),y-.5,H,gris,gris);const t=cara(k,F(-.5,-1.4),F(-.5,1.8),F(-3,0),y);t.paño(0,t.W,-.4,H-1,blanco,.03);yield
   // Torre de la escalera con la celosía y el escudo.
   caja(k,F.rect(33,45.6,.2,9.5),y-.5,14.2,blanco,'#b9bcbb');caja(k,F.rect(31.6,46.2,-1.8,10),y+13.6,1,gris,'#9aa0a3');caja(k,F.rect(45,46.2,-1.6,9.8),y-.5,14.2,gris,gris);const g=cara(k,F(33,.2),F(45,.2),c,y);g.paño(.9,7.2,-.3,12.9,'#f0efea',.12);g.paño(8,11.8,-.3,13.2,'#4f565a',.06)
   if(k.n){const N=k.n===2?14:7;for(let i=0;i<N;i++){const w=6.3/N,u=.9+i*w,a=(i*5)%7;g.paño(u+.05,u+w*.62,-.3+a*.42,8.6-((i*3)%5)*.5,'#9a5c43',.17);g.paño(u+.05,u+w*.62,10.4+((i*3)%4)*.3,12.9,'#9a5c43',.17)}if(k.n===2)for(let h=1.2;h<13;h+=1.7)g.paño(8,11.8,h,h+.22,'#c9cccb',.1)}
   g.logo(4,8.4,.95,escudoPolicia,.2);g.logo(4,7.2,1,letras('Policía Nacional','#4a3a30',.42),.2);yield
   antena(k,F(43.5,12.4),y,31);caja(k,F.rect(41.6,45.4,10.6,14.2),y-.5,8.5,gris,'#a9adae');yield;if(k.n)yield* vallas(k)
  },
  *2999400131(k){
   const p=comando.predios[2999400131],y=nivel(k,[-9645,15833]),c=[-9640,15838],H=10.2;yield* cuerpo(k,{p,h:H,y,muro:blanco,techo:'#aeb3a8',remate:gris})
   for(const [i,j] of [[0,1],[1,2],[3,4],[4,5],[5,6]]){const f=cara(k,p[i],p[j],i<2?[-9630,15840]:[-9655,15825],y);for(let q=0;q<3;q++){if(k.n)cinta(k,f,1.4,f.W-1.4,1+q*3.4,2.6+q*3.4,{paso:k.n===2?2:99,vidrio})}if(k.n)f.paño(0,f.W,H-.7,H,gris,.25);yield}
  },
  *2999400132(k){const p=comando.predios[2999400132],y=nivel(k,[-9640,15782]),c=[-9640,15788];yield* cuerpo(k,{p,h:4.2,y,muro:blanco,techo:'#8f9a86',remate:gris});for(const [i,j] of [[0,1],[3,2]]){const f=cara(k,p[i],p[j],c,y);if(k.n)f.paño(0,f.W,3.4,4.2,gris,.5);cinta(k,f,1.5,f.W*.45,.9,2.7,{vidrio});cinta(k,f,f.W*.55,f.W-1.5,-.2,2.7,{vidrio})}},
  // Pabellón de la entrada: marcos blancos y vidrio.
  *2999400133(k){const p=comando.predios[2999400133],y=nivel(k,[-9657,15754]),c=[-9662,15760];yield* cuerpo(k,{p,h:4.4,y,muro:'#cfd1cf',techo:'#93a08c',remate:blanco});for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y);if(!k.n)continue;f.vidrio(.8,f.W-.8,-.1,3.2,.05,vidrio);f.paño(0,f.W,3.3,4.4,blanco,.6);for(let u=0,m=round(f.W/3.6);u<=m;u++){const v=min(f.W-.35,f.W*u/m);f.paño(v,v+.35,-.4,3.4,blanco,.5)}}
   for(const [i,q] of [[-9655.5,15743.5],[-9652.8,15745.4],[-9650.1,15747.3]].entries())bandera(k,q,9,[['#f2c81e','#f2c81e','#24479a','#c5232d'],['#2f8a45','#e9e9e4','#c5232d'],['#2f8a45','#f2f2ee']][i])}
 },
 muebles:[[-9661.7,15744,20.5,.35,.62],...[0,1].map(i=>[...F(16+i*18,-11.9),16,.35,F.giro])],
 suelo:[['pasto',[F(-6,-32),F(48,-30),F(48,-3),F(-6,-3)]]],
 cercos:[{tipo:'reja',h:2.7,c:'#a4a9ab',pts:[F(-14,-5),F(47,-5),F(47,0)]}],
 arboles:[...hilera(F(3,-2.9),F(30,-2.9),6,3.6,2),...hilera(F(38,-3),F(44,-3),2,3.4,2)]
}
// ---------- Palacio de Justicia ----------
const J=frenteDe([-9658.8,15863.4],[-9687.3,15900.8],[-9650,15890]),taupe='#968d7b'
const justicia={
 nombre:'Palacio de Justicia',predios:{2999400136:[[-9658.8,15863.4],[-9670.3,15878.3],[-9671.7,15877.2],[-9677.5,15884.8],[-9676,15885.9],[-9687.3,15900.8],[-9669.7,15914.4],[-9641.1,15877.1]]},pisos:{2999400136:5},
 dibujos:{*2999400136(k){
  const p=justicia.predios[2999400136],y=nivel(k,[-9678,15888]),H=17.2,c=[-9660,15890],E=3.4;yield* cuerpo(k,{p,h:H,y,muro:'#e4e4e0',techo:'#c9c9c4'})
  const f=cara(k,J(0),J(J.L),c,y),L=J.L
  const cortina=(g,u,v)=>{g.vidrio(u,v,.2,H-.8,.08,'#5b6f78');if(!k.n)return;for(let q=1;q<5;q++)g.paño(u,v,q*E-.14,q*E+.14,'#cdd1d0',.12);if(k.n===2)for(let i=0,m=round((v-u)/1.25);i<=m;i++){const w=u+(v-u)*i/m;g.paño(w-.05,w+.05,.2,H-.8,'#d9dcdb',.2)}}
  cortina(f,2.4,12.6);cortina(f,33.6,38.6);yield
  // Marco pardo del centro, caja blanca colgada y puertas de vidrio.
  for(const [u,v] of [[12.8,18.2],[28.4,33.4]])caja(k,J.rect(u,v,-4.4,.4),y-.5,H+.9,taupe,'#a59d8c');caja(k,J.rect(18.2,28.4,-4,.4),y+8.6,8.4,'#ecece9','#d9d9d4');const g=cara(k,J(18.2,-2.4),J(28.4,-2.4),c,y);g.vidrio(0,g.W,-.2,8.4,.04,'#4b5a61');if(k.n){g.paño(0,g.W,3.2,3.7,'#e4e4e0',.3);for(let u=0;u<=g.W;u+=k.n===2?1.7:5.1)g.paño(max(0,u-.05),min(g.W,u+.05),-.2,8.4,'#cfd2d0',.1)}
  const h=cara(k,J(18.2,-4),J(28.4,-4),c,y);h.logo(5.1,10.2,1,n=>[...disco('#3b3d3f',0,.75,.62,n===2?16:8),...disco('#e9e4d2',0,.75,.4,8,1),placa('#6b6d6e',-1.5,1.5,-.12,-.02)],.06);yield
  // Persianas rojas del extremo sur.
  f.paño(38.8,L,3,H,'#a5402f',.35);if(k.n===2)for(let i=0;i<18;i++){const u=38.9+i*(L-39)/18;f.paño(u,u+.16,3,H,'#7f2f23',.42)}if(k.n)for(const q of [2,3,4])f.paño(38.8,L,q*E-.1,q*E+.1,'#e4e4e0',.44);cinta(k,f,38.8,L-.4,.2,2.8,{vidrio:'#4b5a61'});yield
  const s=cara(k,p[5],p[6],c,y),n=cara(k,p[7],p[0],c,y),e=cara(k,p[6],p[7],c,y);s.paño(0,s.W,3,H,'#a5402f',.1);if(k.n===2)for(let u=.3;u<s.W;u+=.55)s.paño(u,u+.16,3,H,'#7f2f23',.16)
  for(let q=0;q<5&&k.n;q++){ventanas(k,e,1.5,e.W-1.5,1+q*E,2.7+q*E,{paso:3.2,ancho:.72,vidrio:'#4b5a61'});ventanas(k,n,2,n.W-2,1+q*E,2.7+q*E,{paso:3.6,ancho:.6,vidrio:'#4b5a61'});yield}
 }},
 suelo:[['losa',[J(8,-13),J(38,-13),J(38,0),J(8,0)]]]
}
// ---------- Comisaría de Familia, Inspección 5 y Centro de Conciliación: casa de ladrillo con teja ----------
const Q=frenteDe([-9713.3,15810.1],[-9677.3,15834.9],[-9700,15832]),lad='#a9583c'
const comisaria={
 nombre:'Comisaría de Familia',predios:{2999400138:[[-9713.3,15810.1],[-9677.3,15834.9],[-9682.7,15842],[-9688.7,15837.5],[-9691.4,15841.1],[-9712.8,15825.2],[-9710.1,15821.7],[-9717.3,15816.4]],2999400139:[[-9688.7,15838.2],[-9682.7,15842.6],[-9692.5,15855.2],[-9698.5,15850.7]]},pisos:{2999400138:1,2999400139:1},
 dibujos:{
  *2999400138(k){const p=comisaria.predios[2999400138],y=nivel(k,[-9702,15835]),c=[-9697,15827],H=3.3;yield* cuerpo(k,{p,h:H,y,muro:lad,mat:LAD,techo:'#5e5850',ante:.05});cuatroAguas(k,Q.rect(0,Q.L,0,9.4),y+H,2.4,'#5e5850',.7);cuatroAguas(k,[[-9713,15825.2],[-9691.6,15841],[-9687.6,15835.4],[-9709,15819.6]],y+H,2,'#665f56',.6);yield
   for(const [i,j,m] of [[0,1,8],[4,5,6],[6,7,2],[7,0,1]])ventanas(k,cara(k,p[i],p[j],c,y),1.2,cara(k,p[i],p[j],c,y).W-1.2,1,2.5,{cuantas:m,ancho:.55,partes:3,marco:'#d8d4c8',reja:'#dcdad2'});puerta(k,cara(k,p[4],p[5],c,y),13.4,1.7,2.4,'#5a4334','#d8d4c8')},
  *2999400139(k){const p=comisaria.predios[2999400139],y=nivel(k,[-9696,15853]),c=[-9690.6,15846.7],H=3.3;yield* cuerpo(k,{p,h:H,y,muro:lad,mat:LAD,techo:'#5e5850',ante:.05});cuatroAguas(k,[p[1],p[2],p[3],p[0]],y+H,2.1,'#5e5850',.7);for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y);ventanas(k,f,.8,f.W-.8,1,2.5,{paso:3.4,partes:3,marco:'#d8d4c8',reja:'#dcdad2'})}
   // Tablero de la entrada, sobre la reja.
   const a=[-9724.2,15817.4],b=[-9727.8,15814.6],q=cara(k,a,b,[-9715,15812],k.altura(...a));for(const s of [q,cara(k,a,b,[-9735,15825],q.y)]){s.paño(0,s.W,1.1,3.7,'#c3c7c6',.05);s.logo(s.W/2,2.15,.86,letras('Centro de','#3d4346',.36),.08);s.logo(s.W/2,1.5,.86,letras('Conciliación','#3d4346',.42),.08)}}
 },
 cercos:[{tipo:'reja',h:2.3,z:1,c:'#4b4f4e',cz:'#a65b41',pts:[[-9727.4,15814.8],[-9717.6,15801.6],[-9714,15808]]},{tipo:'reja',h:2.3,z:1,c:'#4b4f4e',cz:'#a65b41',pts:[[-9723.6,15817.9],[-9708.6,15828.6],[-9710,15838],[-9700,15849.4]]}],
 suelo:[['pasto',[[-9726.4,15815],[-9717.8,15803],[-9713.8,15809.6],[-9717.6,15816.4],[-9711,15821.7],[-9713,15825]]]],
 arboles:[[-9720,15812,5.5,2],[-9715.6,15806.4,6.5,2],[-9715.6,15819.6,4.5,2],[-9712,15806,6,2]]
}
// ---------- Bomberos ----------
const B=frenteDe([-11182.3,17131.5],[-11160,17169.6],[-11150,17140]),rojoB='#c4312e',bloque='#a39a8a'
/** Carro de bomberos en su puesto: cabina, cajón y escalera. */
function carro(k,u,d){
 const q=(a,b,e,f)=>B.rect(u+a,u+b,d+e,d+f),y=k.altura(...B(u,d))+.12
 caja(k,q(-1.2,1.2,2.2,7.4),y+.55,2.35,'#b9252a','#c9cccb');caja(k,q(-1.15,1.15,0,2.15),y+.5,1.95,'#c02a2e','#c02a2e');if(k.n<2)return
 const f=cara(k,B(u-1.15,d),B(u+1.15,d),B(u,d+3),y);f.vidrio(.15,2.15,1.45,2.25,.03,'#26313a');f.paño(.1,2.2,.5,.78,'#e6e7e6',.06);f.paño(.75,1.55,.85,1.3,'#2b2d2f',.04);f.paño(.12,.5,.88,1.15,'#f0eee0',.05);f.paño(1.8,2.18,.88,1.15,'#f0eee0',.05);f.paño(.4,1.9,2.45,2.62,'#2f5fc0',-.4)
 for(const s of [-1.05,1.05])for(const e of [1,5.8])k.b.rod('solid','#1d1e20',k.punto(B(u+s-.14,d+e),y+.42),k.punto(B(u+s+.14,d+e),y+.42),.42,.42,8)
}
const bomberos={
 nombre:'Bomberos de Soacha',predios:{2999400142:[[-11182.3,17131.5],[-11177.8,17139.3],[-11164.8,17131.7],[-11157.2,17144.7],[-11145.1,17137.7],[-11157.3,17116.9]],2999400143:[[-11169.2,17154],[-11160,17169.6],[-11146.4,17161.6],[-11155.6,17146]]},pisos:{2999400142:2,2999400143:2},
 quitar:[[[-11177.8,17139.3],[-11169.2,17154],[-11155.6,17146],[-11164.8,17131.7]],[[-11151.7,17118.7],[-11139.8,17139.5],[-11144.2,17142.4],[-11155,17125]]],
 dibujos:{
  *2999400142(k){
   const p=bomberos.predios[2999400142],y=nivel(k,[-11180,17135]),c=B(6,8),H=7.4;yield* cuerpo(k,{p,h:H,y,muro:'#e8e8e4',techo:'#ecebe4',remate:'#8f877a'})
   for(let i=0;i<6;i++){const f=cara(k,p[i],p[(i+1)%6],i<2||i===5?c:B(10,22),y);f.paño(0,f.W,5.9,H,bloque,.04);if(k.n)ventanas(k,f,1,f.W-1,3.7,5,{paso:4.4,ancho:.5,partes:3,vidrio:'#4c585c'});if(k.n&&i>2)ventanas(k,f,1,f.W-1,1,2.2,{paso:4.4,ancho:.5,partes:3,vidrio:'#4c585c'});yield}
   // Marco rojo de la esquina y nombre.
   const f=cara(k,p[0],p[1],c,y);f.paño(0,.55,-.5,5.9,rojoB,.5);f.paño(0,f.W,5.3,5.9,rojoB,.5);f.paño(1.2,f.W,.3,2.7,'#dddcd6',.1);f.logo(4.9,2.35,.8,letras('Cuerpo Oficial','#3f6f8c',.4),.14);f.logo(4.9,1.65,.8,letras('de Bomberos','#3f6f8c',.4),.14);puerta(k,f,8,1,2.2,'#8f9796','#c9cccb',{z:.14});yield
   // Hangar de cerchas curvas con los carros adentro.
   const Y=y+5.6;boveda(k,[B(9.1,-1),B(9.1,15),B(26,15),B(26,-1)],Y,2.4,'#d9d5c3',{abajo:true});if(k.n){for(const d of k.n===2?[-.9,4,9,14]:[-.9])for(let i=0,N=k.n===2?10:5;i<N;i++){const X=t=>B(9.1+16.9*t,d),a=i/N,b=(i+1)/N,h=t=>Y+2.4*(1-(2*t-1)**2)-.08,l=t=>Y-.75+1.5*(1-(2*t-1)**2);k.rod(X(a),X(b),h(a),h(b),.07,'#dfe1e0');k.rod(X(a),X(b),l(a),l(b),.07,'#dfe1e0');if(k.n===2||i%2)k.rod(X(a),X(b),i%2?h(a):l(a),i%2?l(b):h(b),.045,'#dfe1e0')}for(const [u,d] of [[9.6,-.8],[25.5,-.8]])k.rod(B(u,d),B(u,d),y-.4,Y,.16,'#e4e5e3')}yield
   const r=cara(k,B(9,14.9),B(24,14.9),B(15,22),y);r.paño(0,r.W,3,3.5,rojoB,.2);if(k.n){ventanas(k,r,.6,r.W-.6,3.8,5,{paso:3,vidrio:'#4c585c'});r.paño(.4,r.W-.4,-.2,2.8,'#4a4d4e',.03);for(const u of [11.4,15,18.6,22.2])carro(k,u,4)}yield},
  *2999400143(k){
   const p=bomberos.predios[2999400143],y=nivel(k,[-11165,17162]),c=B(35,8),H=8.2;yield* cuerpo(k,{p,h:H,y,muro:'#e8e8e4',techo:'#ecebe4',remate:'#8f877a'})
   for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y);f.paño(0,f.W,6.2,H,bloque,.04);f.paño(0,f.W,5.7,6.3,rojoB,i?.1:.5);f.paño(0,f.W,-.8,.55,'#b5302c',.05);if(!k.n)continue;ventanas(k,f,i?1:3.4,f.W-1,3.9,5.3,{paso:4.8,ancho:.62,partes:4,vidrio:'#4c585c'});if(!i){f.paño(.3,2.3,-.2,2.6,'#a9adad',.08);ventanas(k,f,.4,2.4,4,5.2,{cuantas:1,partes:2,vidrio:'#4c585c'});for(let u=3.6;u<f.W-2;u+=4.8)f.paño(u,u+3,1.9,3.4,'#dcdbd4',.08);f.paño(f.W-.6,f.W,-.5,6.2,rojoB,.5)}yield}}
 },
 muebles:[...[11.4,15,18.6,22.2].map(u=>[...B(u,7.7),2.4,7.4,B.giro]),[...B(9.6,-.8),.4,.4,0],[...B(25.5,-.8),.4,.4,0]],
 cercos:[{tipo:'reja',h:2.7,z:.35,c:'#a9afb1',cz:'#b9b5aa',pts:[B(-.6,1),B(-9.6,1)]}],
 suelo:[['losa',[B(8.6,-7),B(27,-7),B(27,0),B(26,15),B(9,15),B(8.6,0)]]]
}
// ---------- CAI San Mateo ----------
const cai={
 nombre:'CAI San Mateo',predios:{2999400146:[[-9739,17110.8],[-9743.9,17116.8],[-9750.3,17111.5],[-9745.7,17105.5]]},pisos:{2999400146:1},
 dibujos:{*2999400146(k){
  const p=cai.predios[2999400146],y=nivel(k,[-9742,17108]),c=[-9744.7,17111.2],H=2.75;yield* cuerpo(k,{p,h:H,y,muro:'#e4e4df',techo:'#8b8d89',ante:.05});dosAguas(k,p,y+H,.75,'#8f928c',{muro:'#e4e4df',vuelo:.45})
  for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y);f.paño(0,f.W,-.6,.85,'#5d6a7c',.04);ventanas(k,f,.8,f.W-.8,1,2.15,{cuantas:i%2?2:1,ancho:1.3,reja:'#3a4147'})}
  const f=cara(k,p[3],p[0],c,y);puerta(k,f,4.1,1,2.15,'#2e5a3f','#e4e4df');f.logo(f.W/2,2.3,.62,n=>[placa('#2f6b3f',-3,3,0,.85),...mover(letras('CAI San Mateo','#f1f1ec',.42)(n),0,.2,1,1)],.12)
  for(const [i,q] of [[-9741.3,17101.6],[-9739.3,17103.9],[-9737.3,17106.2]].entries())bandera(k,q,6.5,[['#2f8a45','#f2f2ee'],['#f2c81e','#f2c81e','#24479a','#c5232d'],['#2f8a45','#e9e9e4','#c5232d']][i])
 }},
 arboles:[[-9752.5,17104,6.5,2],[-9747,17119.6,5,2]]
}
// ---------- Inspección de Policía de León XIII ----------
const inspeccion={
 nombre:'Inspección de León XIII',predios:{2999400148:[[-9696.5,15342.2],[-9687.7,15329.6],[-9674.4,15338.8],[-9683.2,15351.3]]},pisos:{2999400148:1},
 dibujos:{*2999400148(k){
  const p=inspeccion.predios[2999400148],y=nivel(k,[-9680,15333]),c=[-9685.4,15340.5],H=3.1;yield* cuerpo(k,{p,h:H,y,muro:'#e3e3dd',techo:'#a7b7ae',ante:.05});dosAguas(k,[p[1],p[2],p[3],p[0]],y+H,1.1,'#a9b8b0',{muro:'#e3e3dd',vuelo:.8});yield
  for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y);f.paño(0,f.W,-.6,.95,'#77746e',.04);if(i===1||!k.n)continue;ventanas(k,f,.8,f.W-.8,1.2,2.3,{paso:4,partes:4,reja:'#3a3f42'})}
  const f=cara(k,p[1],p[2],c,y);ventanas(k,f,.7,6.6,1.15,2.35,{cuantas:2,ancho:.86,partes:4,vidrio:'#2f3a40',reja:'#2f3336'});ventanas(k,f,10.4,15.4,1.15,2.35,{cuantas:2,ancho:.86,partes:4,vidrio:'#2f3a40',reja:'#2f3336'});puerta(k,f,7.6,1,2.2,'#cfcfc8','#77746e');puerta(k,f,9.3,1.1,2.2,'#2b2f32','#77746e',{reja:'#c9cccb'})
  f.caja(7.7,.95,4.2,.12,3,4.6,'#c9d2d6');f.logo(7.7,3.95,.62,letras('Inspección','#33506b',.42),1.03);f.logo(7.7,3.3,.62,letras('Municipal de Policía','#33506b',.34),1.03);yield
 }},
 arboles:[[-9692,15326,11,3],[-9685.5,15324,9.5,2],[-9676,15331.5,10,3],[-9670.4,15334.4,8.5,2]],
 suelo:[['pasto',[[-9693,15325.5],[-9688.2,15329.2],[-9682.6,15333],[-9679.2,15328.2],[-9684,15322]]],['pasto',[[-9679.6,15335],[-9674.6,15338.4],[-9668.4,15334],[-9676.4,15330.4]]]]
}
// ---------- Coliseo León XIII ----------
const ladC='#b06a48',conc='#8f8b80'
const coliseo={
 nombre:'Coliseo León XIII',predios:{2999400150:[[-9789.6,15283],[-9787,15267.2],[-9785,15247.5],[-9788.9,15229.4],[-9797,15226.2],[-9808,15224.2],[-9820.5,15223.6],[-9830.1,15224.6],[-9841,15228.6],[-9843.8,15240],[-9845,15257],[-9843.2,15271],[-9839.4,15283],[-9830,15287.4],[-9818,15290],[-9806,15290],[-9796,15287.6]]},pisos:{2999400150:3},
 dibujos:{*2999400150(k){
  const p=coliseo.predios[2999400150],y=nivel(k,[-9783,15257]),c=[-9815,15257],H=6.6;yield* cuerpo(k,{p,h:H,y,muro:ladC,mat:LAD,techo:'#a9a48e',remate:'#c9b9a4'})
  // Nave central: muros claros, bóveda de lámina y arcos metálicos en las puntas.
  caja(k,[[-9831,15229.4],[-9807,15229.4],[-9807,15289],[-9831,15289]],y+H-.8,2.8,'#dcdcd6','#a9a48e');boveda(k,[[-9831,15228],[-9831,15290],[-9807,15290],[-9807,15228]],y+8.4,6.4,'#a39f86',{tapas:'#7f8790'});yield
  if(k.n)for(const z of [15227.4,15290.6])for(let i=0,N=k.n===2?14:7;i<N;i++){const h=t=>y+8.4+6.6*(1-(2*t-1)**2),X=t=>[-9831.2+24.4*t,z],a=i/N,b=(i+1)/N;k.rod(X(a),X(b),h(a),h(b),.1,'#5d666b');k.rod(X(a),X(b),h(a)-.9,h(b)-.9,.08,'#5d666b');if(k.n===2)k.rod(X(a),X(b),h(a)-(i%2?.9:0),h(b)-(i%2?0:.9),.05,'#5d666b')}yield
  caja(k,[[-9842,15238],[-9831,15238],[-9831,15278],[-9842,15276]],y+H-.8,1.8,'#c5c2b4','#8e8c80')
  // Módulos de concreto y ladrillo del frente de la plaza.
  for(const [z0,z1,x,s] of [[15231,15247.6,-9785.6,0],[15248.6,15265.6,-9781.2,3.3],[15266.6,15282.4,-9786.4,0]]){
   caja(k,[[-9800,z0],[x,z0],[x,z1],[-9800,z1]],y+(s||-.5),10.6-(s||-.5),conc,'#b5b1a3');const f=cara(k,[x,z0],[x,z1],[-9800,(z0+z1)/2],y),W=z1-z0,n=cara(k,[x,z0],[-9800,z0],[-9793,z0+5],y),m=cara(k,[x,z1],[-9800,z1],[-9793,z1-5],y)
   f.paño(W*.34,W*.66,s,10.6,ladC,.05,LAD);if(s)f.paño(W*.34,W*.66,3.3,10.6,ladC,.06,LAD);if(!k.n)continue
   for(const h of [3.3,6.7,10.1])f.paño(0,W,h,h+.42,'#a5a194',.09);for(const h of [4.4,7.8])for(const [a,b] of [[.8,W*.3],[W*.7,W-.8]]){f.vidrio(a,b,h,h+1.7,.07,'#3f4a4e');f.paño(a,b,h-.5,h-.1,'#b6452f',.16);if(k.n===2)for(let u=a+1.2;u<b;u+=1.2)f.paño(u-.04,u+.04,h,h+1.7,'#8f2f22',.1)}
   for(const g of [n,m]){for(const h of [4.4,7.8])ventanas(k,g,1,5,h,h+1.5,{cuantas:1,ancho:.7,marco:'#a5a194',vidrio:'#3f4a4e'})}
   if(s){f.logo(W/2,6.3,1,n=>[...disco('#a5a194',0,1.5,1.55,n===2?18:8),...disco('#3a6f9c',0,1.5,1.3,n===2?18:8,1),placa('#d9d6ca',-.06,.06,.2,2.8,2),placa('#d9d6ca',-1.3,1.3,1.44,1.56,2)],.12);if(k.n)f.logo(W/2,3.55,1,n=>[placa('#eceae2',-3.6,3.6,0,.85),...mover(letras('Coliseo León XIII','#b5332c',.42)(n),0,.2,1,1)],.14);for(const v of [z0+.6,z0+W*.34,z0+W*.66,z1-.6])caja(k,[[x-.9,v-.3],[x-.3,v-.3],[x-.3,v+.3],[x-.9,v+.3]],y-.5,3.9,'#a5a194')}
   yield}
  const f=cara(k,[-9785,15247.5],[-9787,15267.2],c,y);f.paño(4,16,-.3,3,'#3b4245',.06);puerta(k,f,10,4,2.6,'#8f2f22','#a5a194',{z:.1})
  // Esquinas curvas: óculo y portón rojo.
  for(const [a,b] of [[p[3],p[4]],[p[0],p[16]]]){const g=cara(k,a,b,c,y);g.logo(g.W*.5,3.7,.8,n=>[...disco('#7a4a35',0,1,1,n===2?16:8),...disco('#30383b',0,1,.86,n===2?16:8,1),placa('#7a4a35',-.05,.05,.1,1.9,2),placa('#7a4a35',-.9,.9,.95,1.05,2)],.08)}
  for(const [a,b] of [[p[4],p[5]],[p[16],p[15]]]){const g=cara(k,a,b,c,y);puerta(k,g,2.6,2.4,2.6,'#a53027','#d9d4c6')}
  if(k.n)for(let i=4;i<16;i++){const g=cara(k,p[i],p[i+1],c,y);if(g.W>4)for(let u=1.2;u<g.W-1.6;u+=3.4)for(const h of [4.7,5.6])if(k.n===2||h<5)g.paño(u,u+1.7,h,h+.42,'#5c3a2b',.05);if(i%4===0)yield}
 }},
 quitar:[[[-9784.2,15263.6],[-9785.8,15245.2],[-9781.5,15244.9],[-9779.9,15263.3]]],
 suelo:[['losa',[[-9790,15217],[-9776,15222],[-9768,15252],[-9771,15278],[-9780,15292],[-9790,15289],[-9780,15266],[-9779,15247],[-9786,15229]]],['adoquin',[[-9850,15216],[-9790,15214],[-9790,15224],[-9820,15221],[-9843,15226],[-9848,15256],[-9843,15286],[-9818,15293],[-9792,15291],[-9792,15299],[-9820,15301],[-9851,15293]]]]
}
// ---------- Coliseo cubierto de Terreros: cubierta de cerchas abierta por los cuatro lados ----------
const T=[[-9323,16428.8],[-9282.7,16448],[-9300.1,16483.2],[-9338.6,16463.6]],terreros={
 nombre:'Coliseo de Terreros',predios:{2999400153:[[-9299.4,16483.9],[-9293.6,16487.6],[-9286.2,16497.2],[-9293.4,16511.4],[-9302.6,16503.4]]},pisos:{2999400153:1},quitar:[[[-9323,16428.8],[-9309,16429],[-9282.7,16448],[-9300.1,16483.2],[-9338.6,16463.6]],[[-9278,16490],[-9264,16496],[-9268,16504],[-9282,16497]]],
 dibujos:{*2999400153(k){
  const p=terreros.predios[2999400153],y=nivel(k,[-9294,16497]);yield* cuerpo(k,{p,h:3.6,y,muro:'#a9633f',mat:LAD,techo:'#a6503a'})
  // Gran cubierta: dos faldones de teja translúcida sobre una malla de cerchas doradas y cuatro patas por lado.
  const z=nivel(k,[-9311,16456]),o='#b7a77c',e=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],q=(s,t)=>e(e(T[0],T[1],s),e(T[3],T[2],s),t),h=(s)=>z+8.6+2.8*(1-(2*s-1)**2),N=k.n===2?8:k.n?4:2
  for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N,r=[[q(a,0),h(a)],[q(b,0),h(b)],[q(b,1),h(b)],[q(a,1),h(a)]];plano(k,r,'#a9d9d6','solid');k.b.face('solid',r.map(([v,y])=>k.punto(v,y-.05)),'#cfe0dc');k.b.face('solid',[...r].reverse().map(([v,y])=>k.punto(v,y-.05)),'#cfe0dc')}yield
  for(const t of k.n===2?[0,.2,.4,.6,.8,1]:[0,1])for(let i=0,M=k.n===2?10:k.n?5:1;i<M;i++){const a=i/M,b=(i+1)/M;if(!k.n){lamina(k,[[q(a,t),h(a)-1.6],[q(b,t),h(b)-1.6],[q(b,t),h(b)],[q(a,t),h(a)]],o);continue}k.rod(q(a,t),q(b,t),h(a)-.2,h(b)-.2,.09,o);k.rod(q(a,t),q(b,t),h(a)-1.7,h(b)-1.7,.09,o);k.rod(q(a,t),q(b,t),i%2?h(a)-.2:h(a)-1.7,i%2?h(b)-1.7:h(b)-.2,.06,o);if(k.n===2)k.rod(q(a,t),q(a,t),h(a)-1.7,h(a)-.2,.05,o)}yield
  for(const s of [0,1])for(let i=0,M=k.n===2?8:3;i<M&&k.n;i++){k.rod(q(s,i/M),q(s,(i+1)/M),h(s)-.2,h(s)-.2,.09,o);k.rod(q(s,i/M),q(s,(i+1)/M),h(s)-1.7,h(s)-1.7,.09,o);k.rod(q(s,i/M),q(s,(i+1)/M),i%2?h(s)-.2:h(s)-1.7,i%2?h(s)-1.7:h(s)-.2,.06,o)}
  for(const s of [.03,.97])for(const t of [.02,.34,.66,.98])k.rod(q(s,t),q(s,t),z-.4,h(s)-1.6,.28,'#c9c5b8');yield
 }},
 muebles:[.03,.97].flatMap(s=>[.02,.34,.66,.98].map(t=>{const e=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];return [...e(e(T[0],T[1],s),e(T[3],T[2],s),t),.6,.6,0]})),
 suelo:[['adoquin',[[-9299,16400.5],[-9260,16418],[-9269,16436],[-9280,16456],[-9280.5,16466],[-9256,16480],[-9262,16492],[-9284,16487],[-9300,16484],[-9282,16448],[-9308,16430],[-9322,16427]]],['losa',[[-9322,16430],[-9283.6,16448.4],[-9300.4,16482.2],[-9337.6,16463.3]]]]
}
export const sitiosSeguridad=[comando,justicia,comisaria,bomberos,cai,inspeccion,coliseo,terreros]
export const {celdas,sustituye,arboladoOnce,prepararCelda,murosInstitucionales,dibujar,predios,cercos,muebles}=publico('soachaPublicoSeguridad',sitiosSeguridad)
