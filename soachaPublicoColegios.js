// Colegios de León XIII, La Despensa y El Nogal, y el salón comunal de La Despensa. Huellas medidas sobre la aérea; de adentro no hay nada.
import {LAD,aulas,cara,caja,cinta,cuerpo,dosAguas,hilera,mover,nivel,placa,plano,porticos,publico,puerta,texto,ventanas} from './soachaPublicoPiezas.js'
const {cos,sin,PI,max,min,round}=Math
const lad='#b06a45',crema='#cfc7b4'
/** Placa con uno o dos renglones. */
const tablero=(fondo,c,ancho,...r)=>n=>{const H=r.reduce((s,[,x])=>s+x*2,.3);let y=H;return [placa(fondo,-ancho/2,ancho/2,0,H),...r.flatMap(([t,x])=>{y-=x*2;return mover(texto(t,c,x)(n),0,y+x*.35,1,1)})]}
// ---------- I. E. León XIII, sede principal ----------
const leon={
 nombre:'I. E. León XIII',predios:{
  2999400160:[[-9736.7,15373.7],[-9707,15395.7],[-9733.9,15427.5],[-9761.5,15407]],2999400161:[[-9707,15339],[-9681.5,15357.4],[-9702,15382.2],[-9726.8,15364.5]],
  2999400162:[[-9662.4,15344],[-9641.1,15366],[-9649.6,15375],[-9672,15354.6]],2999400163:[[-9637.6,15371.6],[-9626,15384.4],[-9654,15426.2],[-9665.4,15418.2]],2999400164:[[-9683,15374.4],[-9665.2,15386.5],[-9677.3,15405.6],[-9695.7,15392]]},
 pisos:{2999400160:3,2999400161:2,2999400162:3,2999400163:3,2999400164:1},quitar:[[[-9655,15357],[-9677,15349],[-9706,15408],[-9663,15430],[-9624,15384]]],
 dibujos:{
  // Bloque de tres pisos de la Calle 47, con la torre de vidrio curva en la esquina.
  *2999400160(k){
   const p=leon.predios[2999400160],y=nivel(k,[-9750,15417]);yield* aulas(k,{p,h:10.8,y,pisos:3,muro:'#b0856b',mat:LAD,techo:'#efeee9',remate:'#c6c0b0',viga:'#a9a698',machon:8.6,paso:4.3,ancho:.86,bajo:1.1,alto:2.7,partes:4,vidrio:'#4a5a62'})
   const [x,z]=p[3],r=4.2,N=k.n===2?12:k.n?8:5,a=Array.from({length:N},(_,i)=>{const t=PI*.55+i*PI*1.25/(N-1);return [x+4.4+r*cos(t),z-1.6+r*sin(t)]});caja(k,a,y-.5,11.9,'#6f8790','#8d9a9e');if(k.n===2)for(let i=1;i<N;i++){const f=cara(k,a[i-1],a[i],[x+4.4,z-1.6],y);if(f.W<4){f.paño(0,.08,-.3,11.2,'#a9b7bb',.03);for(const h of [3.4,7])f.paño(0,f.W,h,h+.3,'#8f9ea3',.03)}}yield
   if(k.n)caja(k,[[-9728,15381.6],[-9713,15392.6],[-9735.5,15419.4],[-9750.4,15408.4]],y+10,1.4,'#5b676a','#4d5a5e')},
  *2999400161(k){const p=leon.predios[2999400161],y=nivel(k,[-9704,15361]);yield* aulas(k,{p,h:7,y,pisos:2,muro:lad,mat:LAD,techo:'#efeee9',remate:'#d5d1c4',viga:'#a9a698',machon:7,paso:3.6,partes:3});if(k.n)k.piso([[-9706,15349.6],[-9694.6,15358],[-9703.4,15369],[-9714.8,15361]],'#7c8471',()=>y+6.4)},
  // Bloque de la Calle 48: ladrillo con aletas y testero de concreto junto a la portería.
  *2999400162(k){const p=leon.predios[2999400162],y=nivel(k,[-9652,15352]),c=[-9656,15360];yield* aulas(k,{p,h:10.8,y,pisos:3,muro:'#b9623c',mat:LAD,techo:'#efeee9',remate:'#c6c0b0',viga:'#a9a698',lados:[1,2],paso:3.6,partes:3})
   const f=cara(k,p[0],p[1],c,y),t=cara(k,p[3],p[0],c,y);t.paño(1.5,t.W-3.5,-.6,9.6,'#a3a39d',.08);t.paño(0,t.W,10.2,10.8,'#c6c0b0',.1);if(!k.n)return;f.paño(0,f.W,3.2,3.6,'#a9a698',.1);cinta(k,f,1,f.W-1,.8,2.9,{vidrio:'#46545a'});for(let u=2;u<f.W-1;u+=k.n===2?1.5:3){f.vidrio(u,u+.9,4.2,10,.04,'#3f4b50');f.paño(u-.3,u-.05,3.6,10.4,'#a4502f',.34)}yield},
  // Bloque de la Carrera 8, con la esquina de aletas de ladrillo.
  *2999400163(k){
   const p=leon.predios[2999400163],y=nivel(k,[-9640,15405]),c=[-9646,15400];yield* aulas(k,{p,h:10.8,y,pisos:3,muro:'#b9623c',mat:LAD,techo:'#efeee9',remate:'#c6c0b0',viga:'#a9a698',lados:[3],paso:4.2,partes:3});if(!k.n)return
   const f=cara(k,p[1],p[2],c,y),n=cara(k,p[0],p[1],c,y);for(let s=0;s<3;s++){f.paño(0,f.W,s*3.6+3.2,s*3.6+3.6,'#a9a698',.08);cinta(k,f,6,f.W-1,s*3.6+.9,s*3.6+2.9,{paso:1.5,marco:'#dfe1df',vidrio:'#46545a'})}
   for(let u=0;u<f.W;u+=6.2)f.paño(u,u+.5,-.6,10.8,'#a9a698',.12);for(const h of [3.2,6.8,10.4])n.paño(0,n.W,h,h+.4,'#a9a698',.08);for(let u=1;u<n.W-1;u+=3.6){n.caja(u+.5,.5,.4,1,-.4,10.4,'#a4502f');n.vidrio(u+1.1,u+2.8,.6,10,.04,'#3f4b50')}yield},
  *2999400164(k){const p=leon.predios[2999400164],y=nivel(k,[-9680,15390]);yield* aulas(k,{p,h:6.4,y,pisos:1,muro:lad,mat:LAD,techo:'#f1f0ec',remate:'#d5d1c4',viga:'#a9a698',paso:4,bajo:3.4,alto:5,partes:4});dosAguas(k,p,y+6.4,1.5,'#e9e8e2',{muro:'#d5d1c4',vuelo:.6})}
 },
 cercos:[{tipo:'malla',h:3,z:1,c:'#2f5f4c',cz:'#a7664a',pts:[[-9758.6,15359.4],[-9793.2,15393.6],[-9764,15413.4]]},{tipo:'malla',h:3,z:1,c:'#2f5f4c',cz:'#a7664a',pts:[[-9733.6,15430.6],[-9712.4,15446]]},{tipo:'reja',h:2.6,z:.7,c:'#2f5f4c',cz:'#a7664a',pts:[[-9623.6,15387.5],[-9650.8,15428.4]]}],
 arboles:[...hilera([-9621,15389],[-9640,15417],4,7,2),...hilera([-9641,15357],[-9629.5,15369],3,8,3),...hilera([-9768,15408],[-9788,15394.6],3,6,2)]
}
// ---------- Colegio Benedicto XVI ----------
const ocre='#a67f5e',granate='#6d2f2a'
const benedicto={
 nombre:'Colegio Benedicto XVI',predios:{2999400166:[[-9667.3,15428.4],[-9658.4,15435],[-9682.8,15469],[-9708.6,15450.6],[-9701.8,15441],[-9685,15453.6]]},pisos:{2999400166:2},
 dibujos:{*2999400166(k){
  const p=benedicto.predios[2999400166],y=nivel(k,[-9681,15468]),c=[-9682,15458],H=7.4;yield* cuerpo(k,{p,h:H,y,muro:ocre,mat:LAD,techo:'#8d857a',remate:'#c9c0ab',ante:.4})
  for(const [i,j,o] of [[1,2,1],[2,3,1],[3,4,0],[5,0,0],[0,1,0],[4,5,0]]){
   const f=cara(k,p[i],p[j],i===5?[-9662,15448]:i===4?[-9694,15452]:c,y);f.paño(0,f.W,-.8,2.9,granate,.04);if(!k.n){f.paño(0,f.W,3.2,3.7,'#c9c0ab',.05);continue}
   porticos(k,f,H,{alturas:[3.2,H-.4],alto:.5,paso:6,ancho:.4,c:'#c9c0ab',z:.06});ventanas(k,f,.6,f.W-.6,1.2,2.7,{paso:6,ancho:.55,partes:5,vidrio:'#4a565a',reja:'#d9d8cf'});ventanas(k,f,.6,f.W-.6,4.8,6.2,{paso:6,ancho:.55,partes:5,vidrio:'#4a565a',reja:'#d9d8cf'});yield
  }
  const f=cara(k,p[1],p[2],c,y);f.logo(5,3.26,.8,texto('CARING','#b5372f',.36),.09);f.logo(10.6,3.28,.8,texto('CITIZENSHIP','#3b332c',.32),.09);puerta(k,f,24,2.4,2.5,'#6b2b26','#c9c0ab',{z:.1});f.logo(24,5,.9,tablero('#efeee6','#33456f',5.6,['Colegio Benedicto XVI',.36]),.1);yield
 }},
 arboles:[[-9652.4,15432,7.5,2]]
}
// ---------- I. E. Manuela Beltrán ----------
const azulM='#a9c1c4'
const manuela={
 nombre:'I. E. Manuela Beltrán',predios:{2999400168:[[-9327,14981.7],[-9334.5,14950.1],[-9326.2,14948],[-9321.9,14965.4],[-9298.9,14959.6],[-9303.2,14942.3],[-9295.9,14940.4],[-9288.4,14972.5]]},pisos:{2999400168:4},
 dibujos:{*2999400168(k){
  const p=manuela.predios[2999400168],y=nivel(k,[-9308,14979]),c=[-9311,14968];yield* aulas(k,{p,h:12.6,y,pisos:4,muro:'#a9583c',mat:LAD,techo:'#7f7d72',remate:'#8f938d',viga:azulM,anchoViga:.5,machon:5.6,paso:5.6,ancho:.66,bajo:.8,alto:2.35,marco:'#b9a878',vidrio:'#7d7558',partes:4,reja:'#b9a878'})
  const s=cara(k,p[0],p[7],c,y),o=cara(k,p[0],p[1],c,y);s.paño(0,6.4,-.7,2.6,'#2f5aa0',.14);o.paño(0,3.4,-.7,2.6,'#2f5aa0',.14);if(!k.n)return
  const g=tablero('#35509b','#f0f1f4',4.4,['I. E. Manuela Beltrán',.27]);s.logo(s.W-9,3.75,1,g,.16);o.logo(6.6,3.75,1,g,.16);puerta(k,s,s.W-9,2.2,2.5,'#3a4a50',azulM,{z:.18});s.paño(s.W-5.4,s.W-2,-.2,2.7,'#dfe4e4',.18);const e=cara(k,p[7],p[6],c,y);puerta(k,e,6,2.4,2.5,'#3a4a50',azulM,{z:.18})
  if(k.n===2)for(const f of [s,o,e])for(let i=0,m=round(f.W/5.6);i<=m;i++){const u=min(f.W-.4,max(.1,f.W*i/m-.2));k.rod(f.en(u+.2,-.2),f.en(u+.2,-.2),y+12.5,y+13.6,.05,'#5a5550')}yield
 }}
}
// ---------- I. E. La Despensa, sede B: herradura de ladrillo alrededor de la cancha ----------
const O=[-10308.4,15276.2]
const despensa={
 nombre:'I. E. La Despensa, sede B',predios:{2999400170:[[-10308.4,15252],[-10300.1,15253.5],[-10292.8,15257.6],[-10287.4,15264.1],[-10284.6,15272],[-10284.6,15280.4],[-10287.4,15288.3],[-10292.8,15294.8],[-10300.1,15298.4],[-10308.4,15298.4],[-10308.4,15290.5],[-10303.5,15289.6],[-10299.2,15287.2],[-10296,15283.3],[-10294.3,15278.6],[-10294.3,15273.8],[-10296,15269.1],[-10299.2,15265.2],[-10303.5,15262.8],[-10308.4,15261.9]],2999400171:[[-10309,15290.2],[-10309,15297.9],[-10338.9,15296.6],[-10338.9,15288.6]],2999400172:[[-10290.5,15256.2],[-10295.8,15251.6],[-10292.6,15245.8],[-10286,15250.8]]},
 pisos:{2999400170:2,2999400171:2,2999400172:1},
 dibujos:{
  *2999400170(k){const p=despensa.predios[2999400170],y=nivel(k,[-10286,15276]);yield* aulas(k,{p,h:7.2,y,pisos:2,muro:'#b9805a',mat:LAD,techo:'#c98a72',remate:crema,viga:crema,anchoViga:.32,paso:3.8,ancho:.56,bajo:1.3,alto:2.6,partes:4,vidrio:'#4a565a',lados:[0,2,4,6,8,10,11,12,13,14,15,16,17,18]});if(k.n)for(let i=0;i<8;i++){const f=cara(k,p[i],p[i+1],O,y);f.caja(.15,.2,.35,.5,-.6,7.9,'#a9684a',crema,LAD);f.paño(.5,f.W,-.6,2.5,['#3f74b5','#b9ab98','#8a86a6','#b0a48f'][i%4],.12);if(k.n===2)for(const [u,h,q] of [[1.4,.3,'#c96f4a'],[3.6,.7,'#e0b23c'],[5.6,.2,'#5f9f8a']])f.paño(u,u+1.3,h,h+1.2,q,.14)}},
  *2999400171(k){const p=despensa.predios[2999400171],y=nivel(k,[-10324,15299.5]);yield* aulas(k,{p,h:7.2,y,pisos:2,muro:'#b9805a',mat:LAD,techo:'#2f52b0',remate:crema,viga:crema,machon:5,paso:5,partes:4,ante:.1});dosAguas(k,p,y+7.2,.9,'#2f52b0',{muro:'#b9805a',vuelo:.6})},
  *2999400172(k){const p=despensa.predios[2999400172],y=nivel(k,[-10289,15252]);yield* cuerpo(k,{p,h:3.4,y,muro:crema,techo:'#2f52b0',ante:.05});dosAguas(k,p,y+3.4,.8,'#2f52b0',{muro:crema,vuelo:.5});ventanas(k,cara(k,p[2],p[3],[-10291,15251],y),1,7,1.2,2.4,{cuantas:2})}},
 cercos:[{tipo:'muro',h:2.7,c:'#b9ab98',pts:[[-10283.4,15239],[-10283.4,15265]]},{tipo:'muro',h:2.7,c:'#5f86a8',pts:[[-10283.6,15236.4],[-10309,15250.2],[-10330.8,15262],[-10339,15266.4]]},{tipo:'muro',h:2.7,c:'#c2b39c',pts:[[-10339.4,15268],[-10339.4,15288]]}],
 suelo:[['losa',[[-10309,15262.6],[-10298,15267],[-10295,15276],[-10298,15285],[-10309,15289.8],[-10340,15288],[-10340,15269],[-10329,15262.6]]]]
}
// ---------- Colegio Nuestra Señora de las Misericordias: claustro de ladrillo con alero azul detrás del muro ----------
const claustro=(k,o)=>aulas(k,{h:7.2,pisos:2,muro:'#ab6c4d',mat:LAD,techo:'#6f6d66',remate:'#2c4fa0',viga:'#2c4fa0',anchoViga:.32,machon:8,paso:4,ancho:.72,partes:3,marco:'#e9eae6',ante:.1,...o})
const misericordias={
 nombre:'Colegio Nuestra Señora de las Misericordias',predios:{
  2999400174:[[-10265.2,15609.9],[-10229.7,15601.3],[-10227.7,15611.7],[-10252.5,15617.7],[-10246.4,15643.4],[-10256.7,15645.6]],2999400175:[[-10256.5,15646.6],[-10246.2,15644.2],[-10238.9,15674.1],[-10207.6,15666.6],[-10205,15677.4],[-10246.8,15686.8]],
  2999400176:[[-10207.4,15666.8],[-10177.5,15659.5],[-10175,15669.6],[-10205,15676.7]],2999400177:[[-10214.3,15640.4],[-10206.9,15638.5],[-10200.9,15662.4],[-10208.2,15664.2]],2999400178:[[-10216,15623.7],[-10193.4,15618.3],[-10191.5,15626.4],[-10214,15631.8]]},
 pisos:{2999400174:2,2999400175:2,2999400176:2,2999400177:1,2999400178:1},quitar:[[[-10229.2,15669.7],[-10235.2,15645.6],[-10227.9,15643.8],[-10221.8,15667.8]]],
 dibujos:{
  *2999400174(k){const p=misericordias.predios[2999400174],y=nivel(k,[-10247,15604]);yield* claustro(k,{p,y});
   // Kiosco redondo de techo azul en medio del jardín.
   const [x,z]=[-10219.5,15636],s=nivel(k,[x,z]),N=k.n===2?12:6,P=(r,i)=>[x+r*cos(i*2*PI/N),z+r*sin(i*2*PI/N)];for(let i=0;i<N;i++)plano(k,[[P(5.2,i),s+3],[P(5.2,i+1),s+3],[[x,z],s+5.2]],i%2?'#2a4c9d':'#3158b2','solid',true);if(k.n)for(let i=0;i<6;i++){const q=P(4.8,i*N/6);k.rod(q,q,s-.3,s+3.1,.09,'#e4e4de')}yield},
  *2999400175(k){const p=misericordias.predios[2999400175],y=nivel(k,[-10226,15683]);yield* claustro(k,{p,y})},
  *2999400176(k){const p=misericordias.predios[2999400176],y=nivel(k,[-10190,15674]);yield* claustro(k,{p,y,techo:'#a9a69b'})},
  *2999400177(k){const p=misericordias.predios[2999400177],y=nivel(k,[-10210,15650]);yield* claustro(k,{p,y,h:4,pisos:1});dosAguas(k,[p[1],p[2],p[3],p[0]],y+4,1.1,'#2f52b0',{muro:'#ab6c4d'})},
  *2999400178(k){const p=misericordias.predios[2999400178],y=nivel(k,[-10204,15628]);yield* claustro(k,{p,y,h:4.2,pisos:1,techo:'#e9e8e2'})}},
 cercos:[{tipo:'muro',h:2.7,c:'#a89a84',pts:[[-10267.4,15606.6],[-10226,15596.2],[-10170,15583.6],[-10170,15668.2],[-10170.6,15673.4],[-10204,15680.8],[-10249.6,15690.2]]},{tipo:'muro',h:2.7,c:'#b3a58d',pts:[[-10249.6,15690.2],[-10259.6,15646],[-10267.4,15613]]}],
 suelo:[['pasto',[[-10227,15599],[-10172,15586],[-10172,15619],[-10191,15616.4],[-10217,15621],[-10227,15611]]],['pasto',[[-10246,15643],[-10251.4,15619],[-10228,15613.4],[-10222,15640]]]],
 arboles:[...hilera([-10172.6,15590],[-10172.6,15616],4,6,2),[-10240,15624,6,2],[-10238,15636,5,2],[-10232,15619,5.5,2],[-10190,15641,7,2]]
}
// ---------- I. E. Manuela Beltrán, sede Paulo VI ----------
const paulo={
 nombre:'I. E. Manuela Beltrán, sede Paulo VI',predios:{2999400180:[[-10295.6,15611.4],[-10273,15606.2],[-10270.8,15615.6],[-10293.2,15620.6]],2999400181:[[-10289.9,15624.6],[-10270.4,15620.4],[-10268,15630],[-10287.6,15634.2]],2999400182:[[-10285.2,15644.7],[-10265.6,15640.6],[-10263.2,15650.2],[-10282.8,15654.5]]},pisos:{2999400180:2,2999400181:2,2999400182:2},
 quitar:[[[-10275.2,15641.8],[-10277.5,15632.6],[-10270.1,15631],[-10267.9,15640.2]]],
 dibujos:Object.fromEntries([2999400180,2999400181,2999400182].map(id=>[id,function*(k){
  const p=paulo.predios[id],y=nivel(k,p[0]);yield* aulas(k,{p,h:7,y,pisos:2,muro:'#bd8566',mat:LAD,techo:'#b5564a',remate:'#c9bfa8',viga:'#c9bfa8',anchoViga:.55,paso:5.6,ancho:.88,bajo:.95,alto:2.75,marco:'#8d8a80',vidrio:'#3f474a',partes:5,reja:'#7d7a70',ante:.1});dosAguas(k,p,y+7,1.1,'#b04a42',{muro:'#bd8566',vuelo:.35})}])),
 cercos:[{tipo:'malla',h:5,c:'#4c5a48',pts:[[-10283.6,15657.6],[-10277.8,15682.6],[-10253,15690]]}],
 suelo:[['losa',[[-10283.4,15656],[-10262.6,15651.6],[-10254,15688],[-10277.4,15682]]]]
}
// ---------- Gimnasio Moderno Robinson Crusoe ----------
const verde='#5f9f3c',ladR='#a86a5c'
const robinson={
 nombre:'Gimnasio Moderno Robinson Crusoe',predios:{2999400184:[[-10199.5,16122],[-10169.9,16119.5],[-10170.8,16105.8],[-10182.6,16106.8],[-10182.2,16112.5],[-10194.2,16113.5],[-10194.7,16107.8],[-10200.7,16108.3]]},pisos:{2999400184:5},
 dibujos:{*2999400184(k){
  const p=robinson.predios[2999400184],y=nivel(k,[-10176,16121]),c=[-10183,16115.5],H=14;yield* cuerpo(k,{p,h:H,y,muro:ladR,mat:LAD,techo:'#8d8378',remate:verde})
  for(const [i,j] of [[0,1],[1,2],[7,0]]){
   const f=cara(k,p[i],p[j],c,y),W=f.W;f.paño(0,W,-.6,2.7,'#b06f43',.03,LAD);f.paño(0,W,2.7,H,ladR,.45,LAD);f.paño(0,W,2.7,3.5,verde,.5)
   for(let s=1;s<5;s++){f.paño(0,W,s*2.8+2.35,s*2.8+2.75,'#a9b59c',.5);for(let u=0,m=max(1,round(W/6)),g=W/m,q=0;q<m;q++,u+=g){f.vidrio(u+.5,u+g-1.2,s*2.8+.9,s*2.8+2.3,.52,'#3f5a4a');if(!k.n)continue;f.paño(u+g-1.1,u+g+.4>W?W:u+g+.4,s*2.8-.1,s*2.8+2.4,(q+s)%2?verde:'#6fb046',.53);if(k.n===2)for(let v=u+1.3;v<u+g-1.3;v+=1.1)f.paño(v,v+.05,s*2.8+.9,s*2.8+2.3,'#d3dccb',.55)}}
   if(k.n){for(let u=2;u<W-3.4;u+=5.4){f.paño(u,u+2.7,-.2,2.4,'#3f8f3a',.08);if(k.n===2)f.paño(u+1.3,u+1.4,-.2,2.4,'#2f6f2c',.1)}}yield
  }
  const s=cara(k,p[1],p[2],c,y);s.logo(4.4,3.6,.86,tablero('#3f74b5','#f2f3f4',5.4,['MATRÍCULAS',.38],['ABIERTAS',.38]),.62)
  if(k.n===2){const f=cara(k,p[0],p[1],c,y);for(const g of [f,s])for(let u=0;u<=g.W;u+=3.6)k.rod(g.en(min(u,g.W-.1),.2),g.en(min(u,g.W-.1),.2),y+H,y+H+2.4,.04,'#8f9698')}yield
 }}
}
// ---------- Colegio León Magno ----------
const magno={
 nombre:'Colegio León Magno',predios:{2999400186:[[-10260.8,15919.1],[-10260.9,15906.5],[-10248.9,15906.4],[-10248.9,15919]]},pisos:{2999400186:5},
 dibujos:{*2999400186(k){
  const p=magno.predios[2999400186],y=nivel(k,[-10255,15905]),c=[-10255,15913],H=14.6;yield* cuerpo(k,{p,h:H,y,muro:'#b8a07a',mat:LAD,techo:'#a4513f',remate:'#c9c0a8'});const f=cara(k,p[1],p[2],c,y),t=cara(k,p[3],p[0],c,y)
  for(const g of [f,t])for(let s=1;s<5;s++){g.paño(0,g.W,s*2.9-.12,s*2.9+.12,'#3f7358',.4);if(s===1)g.paño(0,g.W,2.9,H,'#b8a07a',.36,LAD);cinta(k,g,.4,g.W-.4,s*2.9+1,s*2.9+2.5,{paso:1.5,marco:'#ecedea',vidrio:'#6b7d84',z:.38})}yield
  if(!k.n)return;f.paño(0,f.W,-.6,2.6,'#c2a878',.05);for(const u of [2.4,6,9.6])puerta(k,f,u,2.6,2.3,'#b99a4e','#3f7358',{z:.08,reja:'#e0d6b4'})
 }}
}
// ---------- Centro de Formación Marceliano Pérez Páez ----------
const marceliano={
 nombre:'Centro de Formación Marceliano Pérez Páez',predios:{2999400188:[[-9655.9,15224.2],[-9628.9,15251.4],[-9619.4,15243],[-9644,15216.2]],2999400189:[[-9639.6,15217],[-9627.4,15213],[-9619.9,15237.4],[-9621.4,15239]],2999400190:[[-9670,15210],[-9648,15203],[-9644.6,15214.4],[-9657,15223]]},pisos:{2999400188:2,2999400189:1,2999400190:1},
 dibujos:{
  *2999400188(k){
   const p=marceliano.predios[2999400188],y=nivel(k,[-9643,15239]),c=[-9637,15234];yield* aulas(k,{p,h:7.2,y,pisos:2,muro:'#dcd9d2',techo:'#8f8b82',remate:'#9d978b',viga:null,paso:5.4,ancho:.5,bajo:1.5,alto:2.7,marco:'#6d6a63',vidrio:'#39434a',partes:5,reja:'#8d8a80'})
   for(const [i,j] of [[0,1],[1,2]]){const f=cara(k,p[i],p[j],c,y);f.paño(0,f.W,-.7,1.35,'#7b322c',.04);if(k.n){f.paño(0,f.W,3.5,3.75,'#b7b2a8',.12);f.paño(0,f.W,6.95,7.2,'#7d766a',.12)}}
   const f=cara(k,p[0],p[1],c,y);puerta(k,f,13,1.2,2.2,'#2b3236','#7b322c');if(k.n)for(const [u,a,b,q] of [[7,.1,1.3,'#6fa3c4'],[21,.1,1.25,'#7fb0cc'],[29,.2,1.3,'#a9b0b4']])for(let i=0;i<4;i++)f.paño(u+i*1.1,u+i*1.1+.8,a+(i%2)*.15,b-(i%3)*.12,q,.06)},
  *2999400189(k){const p=marceliano.predios[2999400189],y=nivel(k,[-9626,15225]);yield* cuerpo(k,{p,h:3.3,y,muro:'#c9c5bb',techo:'#dddbd3'})},
  // Patio cubierto de muro azul y portón gris.
  *2999400190(k){const p=marceliano.predios[2999400190],y=nivel(k,[-9664,15217]),f=cara(k,p[0],p[3],[-9655,15212],y);yield* cuerpo(k,{p,h:4.8,y,muro:'#3f63b0',techo:'#8f7f70'});puerta(k,f,f.W-3.4,4.6,3.6,'#5b6063','#3f63b0');if(k.n)f.vidrio(f.W-5.5,f.W-1.3,2.9,3.5,.14,'#c9d0d2')}},
 arboles:[[-9646.6,15240.4,5,2]]
}
// ---------- Salón comunal de La Despensa ----------
const salon={
 nombre:'Salón comunal de La Despensa',predios:{2999400191:[[-9248.8,14952.4],[-9238.6,14949.4],[-9235.9,14958.6],[-9246,14961.6]]},pisos:{2999400191:3},
 dibujos:{*2999400191(k){
  const p=salon.predios[2999400191],y=nivel(k,[-9241,14962]),c=[-9242.3,14955.5],H=6.6;yield* cuerpo(k,{p,h:H,y,muro:'#ecebe6',techo:'#b9b5aa',ante:.1})
  for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y),W=f.W;f.paño(0,W,2.9,H+1.1,'#ecebe6',.4);f.paño(0,W,-.6,1.3,'#b9afa0',.05);if(!k.n)continue;f.paño(0,W,5.7,5.95,'#d3d1c9',.43);ventanas(k,f,.8,W-.8,3.9,5.1,{cuantas:3,ancho:.62,marco:'#4c7a45',vidrio:'#6b7268',reja:'#8fa388',z:.42});ventanas(k,f,1,W-1,2.05,2.6,{cuantas:2,ancho:.5,marco:null,vidrio:'#2f3634'})
   if(k.n===2)for(let u=0;u<=W;u+=W/4)k.rod(f.en(min(W-.1,u+.05),.2),f.en(min(W-.1,u+.05),.2),y+H+1,y+H+2.9,.05,'#3f6b40')}yield
  dosAguas(k,p,y+H+2.9,1.4,'#6f7a70',{muro:'#59645a',vuelo:.5});const f=cara(k,p[1],p[2],c,y),s=cara(k,p[2],p[3],c,y)
  f.logo(6.9,5.95,.62,tablero('#e9ecee','#5a5fa0',7.2,['Centro de Ayuda',.36],['para la Mujer',.36]),.46);f.logo(2.4,5.95,.62,tablero('#d9e6cf','#b5372f',5.6,['JAC La Despensa',.29],['SALÓN COMUNAL',.29]),.46);puerta(k,f,7,1.1,2.2,'#23282a','#8d8a80',{z:.1});puerta(k,f,2.6,1.7,2.2,'#3f7a3f','#3f6b40',{z:.1});yield
 }}
}
export const sitiosColegios=[leon,benedicto,manuela,despensa,misericordias,paulo,robinson,magno,marceliano,salon]
export const {celdas,sustituye,arboladoOnce,prepararCelda,murosInstitucionales,dibujar,predios,cercos,muebles}=publico('soachaPublicoColegios',sitiosColegios)
