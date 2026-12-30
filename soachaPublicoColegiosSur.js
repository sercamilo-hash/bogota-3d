// Colegios de Terreros, San Mateo y la ladera: Liceo Mayor, Julio César Turbay, Mariscal Sucre, Camilo Torres y los colegios de barrio. Huellas
// medidas sobre la aérea; de adentro no hay nada.
import {LAD,aulas,boveda,cara,caja,cinta,cuerpo,dosAguas,hilera,mover,nivel,placa,publico,puerta,texto,ventanas} from './soachaPublicoPiezas.js'
const {max,min,round,ceil}=Math
const tablero=(fondo,c,ancho,...r)=>n=>{const H=r.reduce((s,[,x])=>s+x*2,.3);let y=H;return [placa(fondo,-ancho/2,ancho/2,0,H),...r.flatMap(([t,x])=>{y-=x*2;return mover(texto(t,c,x)(n),0,y+x*.35,1,1)})]}
// ---------- Liceo Mayor de Soacha: caja de paneles naranja sobre un piso abierto ----------
const paneles=['#d9662c','#d9662c','#a8432b','#d9662c','#b59a3a','#a8432b','#cf5a2a']
function mosaico(k,f,h0,h1,semilla){
 const W=f.W,g=k.n===2?1.25:k.n?5:99,m=max(1,round(W/g)),a=(h1-h0)/3;f.paño(0,W,h0,h1,'#d0602b',.55)
 if(k.n)for(let q=0;q<3;q++)for(let i=0;i<m;i++){const c=paneles[(i*3+q*5+semilla+(i*i)%4)%7];if(c!=='#d9662c')f.paño(W*i/m,W*(i+1)/m,h0+q*a,h0+(q+1)*a,c,.57)}
 f.paño(0,W,h1,h1+.3,'#d9d6cc',.6);f.paño(0,W,h0-.3,h0,'#c9c6bc',.6)
}
const pabellon=(k,p,pisos)=>{const y=nivel(k,p[0]),H=pisos*3.2;return function*(){yield* aulas(k,{p,h:H,y,pisos,muro:'#b9b3a4',techo:'#2f55ae',remate:'#d9d6cc',viga:'#d3cfc2',machon:7,paso:3.6,ancho:.8,bajo:1,alto:2.5,partes:3,ante:.05});dosAguas(k,p,y+H,1.1,'#2c50a8',{muro:'#b9b3a4',vuelo:.6})}()}
const bloquesLiceo={
 2999400222:[[-9241.2,16497],[-9221.3,16519.3],[-9212.4,16511.8],[-9232.3,16489.3]],2999400223:[[-9211,16513],[-9188.7,16524.8],[-9193.4,16533.9],[-9215.6,16522]],2999400224:[[-9245.4,16515],[-9221.1,16526.6],[-9225.3,16535.6],[-9249.6,16524.6]],
 2999400225:[[-9217.4,16529.2],[-9199.9,16542.5],[-9205.7,16549.9],[-9223.2,16537.2]],2999400226:[[-9252.8,16526.8],[-9229.2,16546.3],[-9236.2,16554.2],[-9259.8,16534.8]],2999400227:[[-9228.4,16548],[-9212.4,16556],[-9215.8,16564.5],[-9232.2,16556.6]],
 2999400228:[[-9259.8,16546.9],[-9243.6,16557.4],[-9248.1,16565.2],[-9264.3,16554.1]],2999400229:[[-9240.1,16560],[-9224.7,16576.3],[-9230.6,16582.4],[-9246,16566]],2999400230:[[-9273.8,16556.5],[-9281.5,16563.8],[-9275.4,16569.6],[-9268.4,16562.4]],
 2999400231:[[-9267.2,16561.4],[-9254,16573.6],[-9259.8,16579.6],[-9272.8,16568.6]],2999400232:[[-9253,16574.4],[-9239.7,16582.1],[-9244,16591.5],[-9257.8,16583.2]]}
const liceo={
 nombre:'Liceo Mayor de Soacha',predios:{2999400220:[[-9256.1,16427.1],[-9248.7,16433],[-9242.2,16435.5],[-9199.6,16457.8],[-9192,16464.5],[-9199.1,16472.4],[-9204.6,16467.4],[-9224.9,16456.4],[-9234.7,16474.8],[-9247.2,16468.4],[-9243.1,16458.4],[-9237.3,16450],[-9253.2,16442.2],[-9262.6,16434.3]],
  ...bloquesLiceo},
 pisos:{2999400220:2,2999400222:1,2999400223:1,2999400224:1,2999400225:1,2999400226:1,2999400227:1,2999400228:2,2999400229:2,2999400230:2,2999400231:2,2999400232:2},
 quitar:[[[-9236.4,16562.5],[-9234.2,16558.3],[-9218.4,16568.5],[-9223.6,16575.7]]],
 dibujos:{
  *2999400220(k){
   const p=liceo.predios[2999400220],y=max(nivel(k,[-9256,16428]),nivel(k,[-9225,16444])),H=8.2;yield* cuerpo(k,{p,h:H,y,muro:'#8e8b82',techo:'#2f55ae',remate:'#d9d6cc'})
   for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length],u=[b[0]-a[0],b[1]-a[1]],f=cara(k,a,b,[a[0]-u[1]*.02+u[0]*.5,a[1]+u[0]*.02+u[1]*.5],y);mosaico(k,f,3.7,H,i)
    // Piso abierto en la punta de la entrada: vidrio al fondo y columnas; en el resto, bloque gris.
    if(i<2||i===13||i===12){f.paño(0,f.W,-.4,3.4,'#2f3436',.04);if(k.n)for(let v=.4;v<f.W;v+=4)f.caja(min(f.W-.3,v),.35,.45,.45,-.5,3.5,'#b9b5aa')}
    else if(k.n&&f.W>9)ventanas(k,f,2,f.W-2,2.2,3,{paso:7,ancho:.4,marco:null})
    if(k.n&&f.W>8)for(const v of f.W>30?[f.W*.3,f.W*.36,f.W*.7]:[f.W*.5])f.vidrio(v,v+1.6,5.4,6.9,.6,'#3f4c52');if(i%3===2)yield
   }
   const s=cara(k,p[0],p[1],[-9254,16434],y);s.vidrio(.2,3.2,5.4,6.9,.62,'#3f4c52');const o=cara(k,p[13],p[0],[-9254,16434],y);o.vidrio(o.W-3.4,o.W-.4,5.4,6.9,.62,'#3f4c52');yield
  },
  ...Object.fromEntries(Object.entries(bloquesLiceo).map(([id,p])=>[id,function*(k){yield* pabellon(k,p,+id>2999400227?2:1)}]))
 },
 cercos:[{tipo:'malla',h:2.6,c:'#2f3436',pts:[[-9190,16464],[-9187.2,16464.8],[-9155,16491]]},{tipo:'malla',h:2.6,c:'#2f3436',pts:[[-9284,16562],[-9307,16574.4],[-9252,16615.4],[-9196,16548]]}],
 suelo:[['losa',[[-9250,16471],[-9235,16477],[-9226,16459],[-9204,16471],[-9190,16481],[-9168,16508],[-9190,16521],[-9211,16509],[-9231,16487]]],['pasto',[[-9268,16500],[-9246,16500],[-9225,16522],[-9200,16538],[-9212,16562],[-9228,16585],[-9256,16612],[-9304,16574],[-9284,16545]]]],
 arboles:[[-9262,16506,7,2],[-9270,16538,8,2],[-9284,16552,7,2],[-9264,16590,8,3],[-9243,16600,7,2]]
}
// ---------- I. E. Julio César Turbay ----------
const conc='#a59f8e',azulT='#2d3c80',ladT='#b27453'
const turbay={
 nombre:'I. E. Julio César Turbay',predios:{
  2999400235:[[-8897,16069.5],[-8873.5,16062.5],[-8861.5,16101.5],[-8884,16110]],2999400236:[[-8905.6,16034.8],[-8889.4,16030.6],[-8884,16054.6],[-8898.4,16059.4]],2999400237:[[-8887.4,16031.8],[-8845,16022.2],[-8837.8,16040.2],[-8881.6,16053.6]],
  2999400238:[[-8915,16008.2],[-8895.6,16002.6],[-8889.8,16022.4],[-8909.4,16027.8]],2999400239:[[-8895,16001],[-8876.6,15996],[-8870.4,16017],[-8888.8,16022.2]],2999400240:[[-8875.6,15995.6],[-8857.6,15990.6],[-8843.6,16010.4],[-8869.4,16016.8]]},
 pisos:{2999400235:2,2999400236:2,2999400237:3,2999400238:3,2999400239:3,2999400240:3},quitar:[[[-8902,16071],[-8896.8,16069.6],[-8892.6,16080],[-8898.6,16082]]],
 dibujos:{
  // Coliseo: galería baja de ladrillo y cinta de ventanas; encima, la nave con su techo azul.
  *2999400235(k){
   const p=turbay.predios[2999400235],y=nivel(k,[-8896,16078]);yield* aulas(k,{p,h:4.2,y,pisos:1,muro:ladT,mat:LAD,techo:'#d3cfc4',remate:conc,viga:conc,machon:5.4,paso:5.4,ancho:.86,bajo:2.2,alto:3.6,partes:5,vidrio:'#5b666a'})
   const q=[[-8894,16072.6],[-8879.6,16068.4],[-8868.4,16105],[-8882.6,16108.4]];caja(k,q,y+3.4,5.6,ladT,ladT,LAD);for(let i=0;i<4;i++){const f=cara(k,q[i],q[(i+1)%4],[-8881,16089],y);if(!k.n)continue;for(const h of [4.3,8.6])f.paño(0,f.W,h,h+.4,conc,.05);if(i%2)cinta(k,f,.8,f.W-.8,5.4,7.8,{paso:1.4,marco:'#c5c9c6',vidrio:'#6b797e'});for(let u=0;u<=f.W;u+=k.n===2?5.2:10.4)f.paño(min(u,f.W-.4),min(u,f.W-.4)+.4,3.4,9,conc,.08)}yield
   dosAguas(k,[q[1],q[2],q[3],q[0]],y+9,1.7,'#2b4bb0',{muro:ladT,vuelo:.8})},
  // Frente de la avenida: pórticos de concreto, viga azul, balcón y bóvedas rojas.
  *2999400236(k){
   const p=turbay.predios[2999400236],y=nivel(k,[-8903,16048]),c=[-8894,16045],H=6.8;yield* cuerpo(k,{p,h:H,y,muro:'#b0aa98',techo:'#a9a597',remate:conc});const f=cara(k,p[0],p[3],c,y),W=f.W
   f.paño(0,W,3.3,3.9,azulT,.5);f.vidrio(.4,W-.4,.4,2.4,.05,'#59666b');f.paño(.4,W-.4,2.4,3.3,'#c3bcaa',.08);f.vidrio(.4,W-.4,4.8,6.2,.05,'#59666b')
   if(k.n){for(let i=0;i<4;i++){const u=min(W-.7,W*i/3);f.caja(u+.35,.4,.7,.9,-.5,6.9,conc);f.paño(u+.1,u+.6,-.3,3.3,azulT,.88)}if(k.n===2)for(const h of [4.3,4.75])k.rod(f.en(.4,.75),f.en(W-.4,.75),y+h,y+h,.03,'#dcdedb');puerta(k,f,W/2,2,2.3,'#e4e4de',azulT,{z:.1})}yield
   for(let i=0;i<3;i++){const t=(a,b,s)=>[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s],a=i/3+.02,b=(i+1)/3-.02;boveda(k,[t(p[0],p[3],a),t(p[1],p[2],a),t(p[1],p[2],b),t(p[0],p[3],b)],y+H,1.7,'#b8453a',{tapas:'#59666b'})}yield
   for(const [i,j] of [[0,1],[3,2]]){const g=cara(k,p[i],p[j],c,y);ventanas(k,g,1,g.W-1,1,2.5,{paso:3.6});ventanas(k,g,1,g.W-1,4.4,5.9,{paso:3.6})}
  },
  *2999400237(k){const p=turbay.predios[2999400237],y=nivel(k,[-8866,16027]);yield* aulas(k,{p,h:7.4,y,pisos:2,muro:'#b0aa98',techo:'#8f9a90',remate:conc,viga:conc,machon:7,paso:3.6,partes:3});for(const q of [[[-8885,16034.6],[-8868.6,16030.6],[-8866.4,16038],[-8882.6,16042.4]],[[-8864.6,16029.6],[-8848,16025.6],[-8846,16033.4],[-8861.6,16037.4]],[[-8880,16045.6],[-8865.6,16041.6],[-8864,16046.8],[-8878.6,16051]],[[-8861,16040.4],[-8844.4,16035.8],[-8842.4,16039.4],[-8859,16045]]])boveda(k,q,y+7,1.6,'#b8453a',{tapas:'#59666b'});yield},
  ...Object.fromEntries([2999400238,2999400239,2999400240].map((id,i)=>[id,function*(k){
   // Aulas amarillas escalonadas en la loma.
   const p=turbay.predios[id],y=nivel(k,[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]);yield* aulas(k,{p,h:9,y,pisos:3,muro:'#bfa673',techo:'#7d7a70',remate:'#a98b52',viga:'#a88a50',anchoViga:.16,paso:4.6,ancho:.5,bajo:1,alto:2.5,marco:'#8f8a78',vidrio:'#59666b',partes:2})
   const t=(a,b,s)=>[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s];dosAguas(k,[t(p[0],p[3],.02),t(p[1],p[2],.02),t(p[1],p[2],.46),t(p[0],p[3],.46)],y+8.6,1.4,'#2b4bb0',{muro:'#bfa673',vuelo:.4});dosAguas(k,[t(p[0],p[3],.54),t(p[1],p[2],.54),t(p[1],p[2],.98),t(p[0],p[3],.98)],y+8.6,1.4,'#2b4bb0',{muro:'#bfa673',vuelo:.4})
   if(!i&&k.n){const f=cara(k,p[0],p[3],[-8900,16015],y);f.paño(1,8,.2,8.6,'#8a6a34',.04);for(const h of [2.9,5.8])f.paño(1,8,h,h+.9,'#a88a50',.2);yield}}]))
 },
 cercos:[{tipo:'malla',h:2.8,z:.5,c:'#33473c',cz:'#a9805f',pts:[[-8919.4,16010.5],[-8913.4,16033]]},{tipo:'reja',h:2.6,c:'#e4e5e2',pts:[[-8913.4,16033],[-8906.6,16057]]},{tipo:'malla',h:2.8,z:.5,c:'#33473c',cz:'#a9805f',pts:[[-8903.4,16065],[-8891,16111]]},{tipo:'malla',h:2.8,z:.5,c:'#33473c',cz:'#a9805f',pts:[[-8887,16113],[-8860,16105.4],[-8834,16097]]}],
 arboles:[...hilera([-8899,16074],[-8892.6,16095],3,5.5,2),[-8915.6,16024,4,2]]
}
// ---------- I. E. San Mateo, sede Mariscal Sucre ----------
const pardo='#6d4337',marfil='#e6e4dc'
const sucre={
 nombre:'I. E. San Mateo, sede Mariscal Sucre',predios:{2999400243:[[-10467.8,17082],[-10472.4,17091.6],[-10496,17080.8],[-10486.7,17061.2],[-10478.9,17065],[-10485,17078],[-10475.9,17082.3],[-10474.2,17079]],2999400244:[[-10468.4,17061.6],[-10472.3,17072.4],[-10480.4,17069.6],[-10478.6,17065.2],[-10478,17061.6]]},pisos:{2999400243:2,2999400244:1},
 dibujos:{
  *2999400243(k){
   const p=sucre.predios[2999400243],y=nivel(k,[-10484,17087]);yield* aulas(k,{p,h:6.8,y,pisos:2,muro:pardo,mat:LAD,techo:'#6b675f',remate:marfil,viga:marfil,anchoViga:.5,machon:6,paso:6,ancho:.86,bajo:1.2,alto:2.5,marco:marfil,vidrio:'#59666b',partes:6,ante:.1});dosAguas(k,[[-10496,17080.8],[-10486.7,17061.2],[-10479,17065],[-10488.4,17084.4]],y+6.8,1.4,'#6b675f',{muro:pardo,vuelo:.5});dosAguas(k,[[-10472.4,17091.6],[-10492,17082.6],[-10487.6,17074],[-10468.2,17083]],y+6.8,1.4,'#6b675f',{muro:pardo,vuelo:.5})
   const f=cara(k,p[0],p[1],[-10478,17084],y);f.paño(0,f.W,2.9,4.2,marfil,.12);f.logo(f.W/2,3,.86,tablero('#d7dbe2','#454b57',5.6,['Sede Mariscal Sucre',.3]),.16)},
  *2999400244(k){const p=sucre.predios[2999400244],y=nivel(k,[-10470,17067]);yield* cuerpo(k,{p,h:3.2,y,muro:'#c9c3b5',techo:'#7d786d'})}},
 cercos:[{tipo:'muro',h:2.6,c:'#8fb0c2',pts:[[-10466.4,17080.6],[-10462.2,17071],[-10466.6,17062.6]]}]
}
// ---------- I. E. General Santander, sede Camilo Torres ----------
const camilo={
 nombre:'I. E. General Santander, sede Camilo Torres',predios:{2999400246:[[-10933.9,17128.9],[-10950.6,17109.2],[-10942.6,17102.6],[-10926,17122.3]]},pisos:{2999400246:2},
 dibujos:{*2999400246(k){
  const p=camilo.predios[2999400246],y=nivel(k,[-10933,17112]),c=[-10938,17116];yield* aulas(k,{p,h:6.4,y,pisos:2,muro:'#e3e1da',techo:'#6f6c64',remate:'#8d8a80',viga:'#c9c6bc',anchoViga:.25,paso:3.7,ancho:.84,bajo:1.1,alto:2.5,marco:'#6f746f',vidrio:'#6a777b',partes:4,reja:'#c9cccb',ante:.1});for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y);f.paño(0,f.W,-.6,.95,'#3f6650',.12)}
  dosAguas(k,[p[1],p[0],p[3],p[2]],y+6.4,1.1,'#6b685f',{muro:'#e3e1da',vuelo:.8});puerta(k,cara(k,p[2],p[3],c,y),12,1.8,2.3,'#e4e4de','#3f6650',{z:.15,reja:'#dfe1df'})}},
 cercos:[{tipo:'muro',h:3,c:'#2f6f5a',pts:[[-10935,17130.4],[-10944.6,17138.4],[-10959.4,17121],[-10951.4,17113.4]]}]
}
// ---------- Liceo Los Ángeles: ladrillo de cuatro pisos y mural azul en la esquina ----------
const mural=(k,f,h=2.75)=>{f.paño(0,f.W,-.7,h,'#4f9fd6',.05);f.paño(0,f.W,-.7,.85,'#6f9a48',.08);if(!k.n)return;for(let u=1.2,i=0;u<f.W-1.6;u+=k.n===2?2.3:4.6,i++){if(i%3===1){f.paño(u+.35,u+.6,.3,1.5,'#7a4f32',.1);f.paño(u-.1,u+1.05,1.35,2.3,'#4f8f3c',.11)}else{const P=(a,b)=>k.punto(f.en(a,.1),f.y+b);k.b.face('solid',[P(u-.3,.4),P(u+1.3,.4),P(u+.5,1.9)],i%3?'#2f5f3a':'#3f7a45')}}}
const angeles={
 nombre:'Liceo Los Ángeles',predios:{2999400248:[[-9656.8,16979.6],[-9648.2,16986.4],[-9634.4,16968.2],[-9642.8,16961.6]],2999400249:[[-9657.6,16979],[-9665.4,16972.9],[-9658.3,16964.3],[-9650.2,16970.6]]},pisos:{2999400248:4,2999400249:2},
 dibujos:{
  *2999400248(k){
   const p=angeles.predios[2999400248],y=nivel(k,[-9648,16985]),c=[-9645.5,16974],H=12.4;yield* aulas(k,{p,h:H,y,pisos:4,muro:'#b06f4a',mat:LAD,techo:'#b9b3a4',remate:'#cfcabb',viga:'#cfcabb',anchoViga:.3,paso:3.9,ancho:.64,bajo:.8,alto:2.5,marco:'#ecece8',vidrio:'#8b979a',partes:4,reja:'#ecece8',desdePiso:1})
   const s=cara(k,p[0],p[1],c,y),e=cara(k,p[1],p[2],c,y);for(const f of [s,e]){mural(k,f);f.paño(0,f.W,2.75,3.15,'#cfcabb',.3);if(k.n)ventanas(k,f,1,f.W-1,.9,2.2,{paso:5.6,ancho:.42,marco:'#ecece8',vidrio:'#6f8086',reja:'#ecece8',z:.12})}
   puerta(k,e,8.6,1.5,2.3,'#3f7fc0','#ecece8',{z:.14});e.logo(10,5.72,1,n=>[placa('#5a3a33',-7.6,-3.8,0,1.35),...mover(texto('LICEO LOS ÁNGELES','#a9d84f',.62,.3)(n),2.2,.2,1,1)],.12);yield},
  *2999400249(k){const p=angeles.predios[2999400249],y=nivel(k,[-9661,16975]),c=[-9658,16972];yield* aulas(k,{p,h:6.4,y,pisos:2,muro:'#b57a55',mat:LAD,techo:'#7d786d',remate:'#8d8475',viga:null,paso:3.3,ancho:.66,bajo:.9,alto:2.6,marco:'#ecece8',vidrio:'#7d898c',partes:4,reja:'#ecece8',ante:.1,desdePiso:1});for(const i of [0,1]){const f=cara(k,p[i],p[(i+1)%4],c,y);f.paño(0,f.W,-.7,2.9,'#e6e4dc',.04);f.paño(0,f.W,-.7,.8,'#7a3f2c',.07);ventanas(k,f,.8,f.W-.8,1,2.4,{paso:3.4,ancho:.5,vidrio:'#7d898c',reja:'#ecece8',z:.1});f.paño(0,f.W,2.9,3.2,'#cfcabb',.35)}}
 }
}
// ---------- Liceo Dirigentes del Futuro y Liceo María Inmaculada, frente a la cancha ----------
const azulD='#2553b8',amarillo='#e8c93a',pizarra='#5d7388'
const dirigentes={
 nombre:'Liceo Dirigentes del Futuro',predios:{2999400251:[[-9569.7,16886.8],[-9562.5,16877.2],[-9571.8,16870.1],[-9579,16879.6]]},pisos:{2999400251:3},
 dibujos:{*2999400251(k){
  const p=dirigentes.predios[2999400251],y=nivel(k,[-9565,16883]),c=[-9570.7,16878.5],H=8.8;yield* cuerpo(k,{p,h:H,y,muro:azulD,techo:'#a9a69b',remate:amarillo})
  for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y),W=f.W;f.paño(0,W,2.9,H,azulD,.35);if(!k.n)continue;for(const h of [2.9,5.7,H-.25])f.paño(0,W,h,h+.22,amarillo,.38);for(const s of [3.5,6.3])ventanas(k,f,.6,W-.6,s,s+1.9,{cuantas:2,ancho:.76,marco:amarillo,vidrio:'#5f7078',partes:3,reja:'#dfe3e4',z:.38})
   if(k.n===2)for(const [u,h] of [[W*.5,5],[W*.08,7.4],[W*.94,4.2],[W*.52,7.8]])f.paño(u-.16,u+.16,h,h+.32,'#7fc0ea',.4)}yield
  const f=cara(k,p[0],p[1],c,y);f.logo(f.W/2,2.75,.8,tablero('#a9dcec','#2f5a9c',11.4,['LICEO DIRIGENTES',.42],['DEL FUTURO',.38]),.42);if(!k.n)return;ventanas(k,f,.8,5.6,.8,2.3,{cuantas:1,ancho:1,marco:amarillo,partes:4,reja:'#f0f0ec'});puerta(k,f,8.4,3,2.4,'#4f97cf',amarillo);puerta(k,f,6.2,.8,2.1,'#1f4690',amarillo)
 }}
}
const inmaculada={
 nombre:'Liceo María Inmaculada',predios:{2999400253:[[-9573.2,16891.7],[-9577,16896.8],[-9586.4,16889.5],[-9582.5,16884.5]]},pisos:{2999400253:4},
 dibujos:{*2999400253(k){
  const p=inmaculada.predios[2999400253],y=nivel(k,[-9574,16895]),c=[-9580,16890.5],H=11.2;yield* cuerpo(k,{p,h:H,y,muro:pizarra,techo:'#a9a69b',remate:'#e4e5e2'})
  for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y),W=f.W;f.paño(0,W,2.8,H,pizarra,.35);if(!k.n)continue;f.paño(0,W,2.7,2.9,'#e4e5e2',.38);for(const s of [5.9,8.7])ventanas(k,f,.5,W-.5,s,s+1.4,{cuantas:W<8?2:3,ancho:.62,marco:'#eef0ee',vidrio:'#7b8b92',partes:2,z:.38});ventanas(k,f,.8,W-.8,1,2.2,{cuantas:W<8?1:2,ancho:.5,marco:'#eef0ee',reja:'#eef0ee'});if(W>8)for(const [u,c2] of [[.6,'#c9a23a'],[4.4,'#c5453a'],[8.8,'#e4e5e2']])f.paño(u,u+.9,.1,.9,c2,.06)}yield
  const f=cara(k,p[0],p[1],c,y);f.logo(f.W/2,4.3,.62,texto('LICEO MARÍA INMACULADA','#eef0ee',.4,.2),.4);puerta(k,f,5.4,1.1,2.2,'#e4e5e2','#8b97a0')
 }}
}
// ---------- Colegio Militar Almirante Padilla ----------
const almirante={
 nombre:'Colegio Militar Almirante Padilla',predios:{2999400255:[[-9567.6,16849.4],[-9562.1,16842],[-9543.2,16856.9],[-9548.9,16864]]},pisos:{2999400255:3},
 dibujos:{*2999400255(k){
  const p=almirante.predios[2999400255],y=nivel(k,[-9558,16858]),c=[-9555.4,16853],H=9.2;yield* cuerpo(k,{p,h:H,y,muro:'#a97a6c',mat:LAD,techo:'#d9d2c0',remate:'#cfcabb'})
  const s=cara(k,p[0],p[3],c,y),n=cara(k,p[1],p[2],c,y),o=cara(k,p[0],p[1],c,y),e=cara(k,p[3],p[2],c,y);for(const f of [s,n,o,e]){f.paño(0,f.W,-.7,2.8,'#e6e6e2',.05);f.paño(0,f.W,2.8,3.4,'#e6e6e2',.32);f.paño(0,f.W,3.4,H,'#a97a6c',.3,LAD);if(k.n)for(const h of [3.9,6.6])ventanas(k,f,1,f.W-1,h,h+1.5,{paso:4.2,ancho:.46,marco:'#4a4f4c',vidrio:'#4b565a',partes:4,z:.33})}yield
  if(!k.n)return
  // Mural de cintas de colores, portón camuflado y placa del colegio.
  for(const [f,u0,u1] of [[s,3.4,s.W],[n,.4,n.W-1],[o,.4,o.W-.4]])for(let i=0,m=ceil((u1-u0)/2.4);i<m;i++){const a=u0+(u1-u0)*i/m,b=u0+(u1-u0)*(i+1)/m,h=q=>.35+.45*Math.sin(q*2.1),P=(u,v)=>k.punto(f.en(u,.09),f.y+v);for(const [j,co] of ['#e8c93a','#2f5fae','#c5382f'].entries())k.b.face('solid',[P(a,h(i)+j*.26-.1),P(b,h(i+1)+j*.26-.1),P(b,h(i+1)+j*.26+.16),P(a,h(i)+j*.26+.16)],co);if(i%2&&k.n===2)f.paño(a+.3,a+1.4,1.6,2.4,['#8f7fae','#e08a3a','#6fae7a','#e6a0b0'][(i>>1)%4],.08)}yield
  puerta(k,s,1.7,2.7,2.5,'#3f5a38','#2f3a2c');if(k.n===2)for(const [u,h] of [[.8,.4],[1.9,1.1],[1.2,1.8],[2.4,.3]])s.paño(u,u+.6,h,h+.35,'#7a7448',.13);ventanas(k,s,6,20,.95,2.4,{cuantas:3,ancho:.5,marco:'#2f3a2c',vidrio:'#39434a',partes:5,z:.1});s.logo(1.7,1.55,.52,tablero('#e9ebe8','#2b3330',5,['COLEGIO MILITAR',.24],['ALMIRANTE PADILLA',.24]),.16);yield
 }}
}
export const sitiosSur=[liceo,turbay,sucre,camilo,angeles,dirigentes,inmaculada,almirante]
export const {celdas,sustituye,arboladoOnce,prepararCelda,murosInstitucionales,dibujar,predios,cercos,muebles}=publico('soachaPublicoColegiosSur',sitiosSur)
