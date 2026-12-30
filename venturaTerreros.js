// Ventura Terreros: el frente de franjas de colores con la torre de vidrio y el cuadro rojo, la caja blanca de los cines, los muros
// rosados y el parqueadero de la Calle 38.
import {cara,frase,lote,mover,palabra,placa} from './almacenesMarcas.js'
import {caja,cuerpo,hito,nivel,vidriera} from './hitosSoacha.js'
const {floor,cos,sin,PI}=Math
/** El cuadro rojo de dos tonos, VENTURA y «Terreros». Mide 8 × 7,4. */
export function logoVentura(n=2){
 const O='#a3172f',R='#ee1230',a=2.05,i=.8,y=5.35,c='#f4f4f2'
 const q=(k,p)=>[k,p.map(([u,v])=>[u,v+y]),0]
 return [q(O,[[-a,a],[-i,i],[i,i],[a,a]]),q(O,[[-a,-a],[-i,-i],[-i,i],[-a,a]]),q(R,[[a,a],[i,i],[i,-i],[a,-a]]),q(R,[[a,-a],[i,-i],[-i,-i],[-a,-a]]),
  ...n<2?[placa(c,-3.7,3.7,1.7,2.3),placa(c,-1.9,1.9,.3,.7)]:[...mover(palabra('VENTURA',c,{w:.82,h:1.15,g:.17,r:.34,aire:.26}),0,1.5),...mover(frase('Terreros',c,{w:.52,x:.56,g:.13,aire:.08,H:.86}),0,.1)]]
}
const predios={
 2999400001:[[-9626.2,15885.5],[-9612.2,15964.6],[-9610.4,15980.9],[-9601.2,16049.1],[-9570.2,16040.7],[-9568.4,16010.7],[-9575.3,16010.2],[-9587.2,15930.5],[-9581.1,15930],[-9588,15886.2]],
 2999400002:[[-9619.1,15865.9],[-9608,15859.6],[-9586.9,15876.2],[-9588.2,15885.7],[-9626,15885]],
 2999400003:[[-9572.7,15816],[-9512.9,15857.5],[-9552.9,15902.8],[-9608.1,15859]],
 2999400004:[[-9586.3,15877.4],[-9552.7,15903.9],[-9512,15858.4],[-9435.3,15913.5],[-9563.8,16072],[-9600.8,16050],[-9569.4,16041.3],[-9567.6,16010.1],[-9574.7,16009.5],[-9586.5,15931.1],[-9580.3,15930.6],[-9587.3,15886.3]]
}
const parqueadero=lote({id:'ventura',
 pisos:[[[-9722,16011],[-9707,15985],[-9632,15981.5],[-9627,16000],[-9622,16032],[-9615,16049],[-9604,16060],[-9580,16074],[-9592,16102],[-9604,16101]],[[-9661,15914],[-9638,15895],[-9634,15916],[-9630,15960],[-9633,15971],[-9698,15975],[-9693,15962]]],
 filas:[[[-9704,15996],[-9635,15993],2,.7],[[-9700,16012],[-9632,16009],2,.75],[[-9691,16028],[-9630,16025.4],2,.6],[[-9671,16044],[-9625,16042],2,.55],[[-9650,16060],[-9617,16058.6],2,.5],[[-9631,16076],[-9592,16074.3],2,.3],[[-9685,15965],[-9637,15963],2,.35],[[-9671,15949],[-9637,15947.5],2,.25]],
 postes:[[-9690,15996],[-9655,15994],[-9690,16012],[-9650,16010],[-9660,16044],[-9620,16058],[-9660,15964]]})
const colores=['#e0696c','#e3a452','#98513f','#3fc4a8','#80447a','#d2525c','#e58a4e'],rosa='#d9767a',crema='#ded8c4'
// Tablas de color corridas; cada módulo de 13 m arranca en otro tono, como en la fachada.
function franjas(k,f,u0,u1,h0,h1,z=.1){
 if(!k.n){f.paño(u0,u1,h0,h1,'#c95a50',z);f.paño(u0,u1,h0+(h1-h0)*.55,h0+(h1-h0)*.7,colores[3],z+.02);return}
 const alto=k.n===2?.95:1.9,m=Math.max(1,Math.round((u1-u0)/13)),g=(u1-u0)/m,r=Math.round((h1-h0)/alto),a=(h1-h0)/r
 for(let i=0;i<m;i++)for(let j=0;j<r;j++)f.paño(u0+i*g,u0+(i+1)*g,h0+j*a,h0+(j+1)*a,colores[(j*2+i*3+(i*j)%2)%7],z)
}
function ala(k,f,u0,u1){
 const W=u1-u0
 franjas(k,f,u0,u1,-.8,8.6)
 // Balcón con listones de colores, terraza de vidrio y alero que vuela.
 f.vidrio(u0,u1,8.6,10.2,.12,'#5a6a70');f.vidrio(u0,u1,12.4,16.6,.12,'#4d5a5f')
 if(k.n)for(let i=0,m=floor(W/(k.n===2?1.7:5)),g=W/m;i<m;i++)f.paño(u0+i*g,u0+(i+1)*g,10.2,12.4,colores[(i*3+1)%7],.5)
 else f.paño(u0,u1,10.2,12.4,'#b0604f',.5)
 f.paño(u0,u1,16.6,18.1,crema,1.2)
 if(k.n<2)return
 f.caja((u0+u1)/2,.6,W,1.3,17.7,18.1,crema)
 for(let i=0,m=floor(W/9);i<m;i++){const u=u0+(i+.35)*W/m;f.paño(u,u+3.4,12.4,14.8,colores[(i*2+4)%7],.3);f.vidrio(u-2,u+2.6,-.2,2.4,.16,'#2c3438')}
 f.paño(u0,u1,12.4,12.5,'#d9dcdb',.6)
}
const dibujos={
 *2999400001(k){
  const p=predios[2999400001],c=[-9590,15970],y=nivel(k,[-9622,15972]),H=18;yield* cuerpo(k,{p,h:H,y,muro:'#cfc8b4',techo:'#ece6d2'})
  const n=cara(k,p[0],p[1],c,y),s=cara(k,p[2],p[3],c,y);ala(k,n,0,n.W);yield;ala(k,s,0,s.W);yield
  // Torre de la entrada: vidrio con perfiles oscuros y remate gris.
  const t=[[-9619.6,15964.6],[-9611.4,15963.6],[-9609.6,15981.6],[-9618.4,15981.8]],f=cara(k,t[0],t[3],c,y),W=f.W,os='#4a4f55'
  caja(k,t,y-.8,24.8,'#6b767b','#c9cbc9');caja(k,t.map(([x,z])=>[x+(x+9614.7)*-.12,z+(z-15972.9)*-.12]),y+24,3,'#8b9195','#b9bdbd')
  f.vidrio(.3,W-.3,-.3,24,.1,'#7d8f94');f.logo(W/2,9.2,1.62,logoVentura,1.1);yield
  if(!k.n)return
  for(const [a,b] of [[0,.5],[W-.5,W]])f.paño(a,b,-.8,24.4,os,.9)
  for(let h=8;h<24.5;h+=k.n===2?1.7:5.1)f.paño(0,W,h,h+.24,os,.95)
  f.vidrio(W*.2,W*.8,-.2,3.2,.2,'#2a3033');f.paño(W*.18,W*.82,3.2,3.7,'#c9ccca',.5);yield
  if(k.n<2)return
  for(let u=1.6;u<W-1;u+=2.1)f.paño(u,u+.1,-.3,24,'#59636a',.2)
  // Domo de alambre sobre la puerta: meridianos y dos anillos.
  const [ox,oz]=f.en(W/2,3.4),r=5.6,P=(a,b)=>[ox+r*cos(b)*cos(a),y+.4+r*sin(b)*1.05,oz+r*cos(b)*sin(a)],V=(a,b)=>k.b.rod('solid','#e3e5e4',k.punto([a[0],a[2]],a[1]),k.punto([b[0],b[2]],b[1]),.05,.05,3)
  for(let i=0;i<12;i++){const a=i*PI/6;for(const [q,w] of [[.62,.95],[.95,1.28],[1.28,1.57]])V(P(a,q),P(a+.25,w));for(const h of [.62,.95])V(P(a,h),P(a+PI/6,h))}yield
 },
 *2999400002(k){
  const p=predios[2999400002],c=[-9603,15878],y=nivel(k,[-9626,15878]),H=17;yield* cuerpo(k,{p,h:H,y,muro:rosa,techo:'#6d6660'})
  const f=cara(k,p[4],p[0],c,y),g=cara(k,p[0],p[1],c,y);f.paño(7,13,-.6,13,'#7d3f86',.1);if(!k.n)return
  g.paño(2,9,-.6,H-2,'#c75f68',.08);f.paño(0,f.W,H-1.2,H,'#e9e2d2',.14);yield
 },
 // Cines: abajo rosado y morado, arriba la caja blanca.
 *2999400003(k){
  const p=predios[2999400003],c=[-9560,15860],y=nivel(k,[-9592,15836]),H=24;yield* cuerpo(k,{p,h:H,y,muro:'#e7e8e6',techo:'#efead9'})
  for(const [i,j] of [[0,1],[3,0],[1,2]]){const f=cara(k,p[i],p[j],c,y),W=f.W;f.paño(0,W,-1.6,15.5,rosa,.1);f.paño(W*.62,W*.8,-1.6,15.5,'#7d3f86',.13);if(k.n){f.paño(0,W,15.5,15.8,'#b9bcbb',.16);if(k.n===2)for(let u=6;u<W;u+=6)f.paño(u,u+.06,15.8,H,'#c9cbca',.05)}yield}
 },
 // Resto del centro: cubierta con parqueadero y el muro largo de la Avenida San Mateo.
 *2999400004(k){
  const p=predios[2999400004],c=[-9540,15960],y=nivel(k,[-9500,15990]),H=12.6;yield* cuerpo(k,{p,h:H,y,muro:'#c9c4b6',techo:'#c5c6c4'})
  const e=cara(k,p[3],p[4],c,y),s=cara(k,p[4],p[5],c,y);e.paño(0,e.W,-1.6,H+.2,rosa,.1);s.paño(0,s.W,-1.2,17,rosa,.1);caja(k,[[-9600.4,16049.9],[-9563.9,16071.7],[-9555.8,16061.4],[-9569.2,16041.6]],y+H-.8,5.2,rosa,'#ece6d2')
  s.logo(s.W*.5,7.4,.95,logoVentura,.16);yield
  if(!k.n)return
  for(let u=16,i=0;u<e.W-10;u+=k.n===2?26:52,i++)e.paño(u,u+5,-1.2,H-1,['#7d3f86','#dd9a45','#35bfa3'][i%3],.13);yield
  if(k.n<2)return
  for(const u of [58,118,172]){e.vidrio(u,u+8,-.6,3,.16,'#2c3438');e.paño(u-.4,u+8.4,3,3.5,'#e9e2d2',.7)}
  vidriera(k,s,4,14,-.4,3.2);for(let u=8;u<e.W;u+=8)e.paño(u,u+.06,-1,H,'#c4666b',.12);yield
 }
}
export const {celdas,sustituye,arboladoOnce,prepararCelda,parqueaderos,murosInstitucionales,dibujar}=hito({nombre:'venturaTerreros',predios,pisos:{2999400001:5,2999400002:5,2999400003:7,2999400004:4},lotes:[parqueadero],dibujos})
export {predios}
