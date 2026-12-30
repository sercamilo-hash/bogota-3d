// Gran Plaza Soacha, frente a la estación San Mateo: el muro de concreto arena con la estrella, la galería de vidrio y celosía hacia la
// Autopista y las cajas de ladrillo de los cines.
import {cara,logoExito} from './almacenesMarcas.js'
import {logoGranPlaza} from './centrosRestantesLogos.js'
import {LAD,caja,cuerpo,hito,nivel,vidriera} from './hitosSoacha.js'
const predios={
 2999400010:[[-10573,16554.4],[-10548,16551.6],[-10518,16559.5],[-10492,16562.5],[-10464,16573],[-10504,16630],[-10510,16636],[-10572,16726],[-10574,16738],[-10607,16779],[-10622,16778],[-10625.5,16768],[-10624,16704],[-10621.5,16696],[-10619,16672],[-10614,16640],[-10609,16628],[-10607,16609],[-10591,16587]]
}
const arena='#b9a98a',ladrillo='#a4553f',celosia='#8d9396'
const logo=logoGranPlaza('Soacha')
// Galería que mira a la Autopista: zócalo de piedra, vitrinas, cinta de vidrio y celosía con marcos.
function* galeria(k,f,H){
 const W=f.W;f.paño(0,W,-1,.9,'#8b7a63',.08);f.vidrio(0,W,.9,4,.1,'#36424a');f.paño(0,W,4,4.7,'#e3e1da',.5);f.vidrio(0,W,5.6,8.6,.1,'#5a6b73');f.paño(0,W,9.4,H-1,celosia,.1)
 if(!k.n)return
 for(let u=0,g=W/Math.max(1,Math.round(W/10.8));u<W-1;u+=g)f.paño(u,u+1.1,-1,H-1,arena,.26);yield
 if(k.n<2)return
 f.caja(W/2,1.2,W,2.4,4.3,4.6,'#d7d9d8');for(let h=9.7;h<H-1.2;h+=.55)f.paño(0,W,h,h+.16,'#6f7679',.14);yield
 for(let u=2.4;u<W-1;u+=2.7)f.paño(u,u+.08,.9,4,'#c9cdcc',.13);for(let u=2;u<W;u+=2)f.paño(u,u+.07,5.6,8.6,'#aeb6b8',.13);yield
}
const dibujos={
 *2999400010(k){
  const p=predios[2999400010],c=[-10560,16660],y=nivel(k,[-10486,16606]),H=14;yield* cuerpo(k,{p,h:H,y,muro:ladrillo,mat:LAD,techo:'#eeeadd',remate:'#c9c5b8'})
  // Cajas de los cines y del almacén, por encima de la cubierta.
  const cine=[[-10571.6,16556],[-10548,16553],[-10518.5,16561.4],[-10502,16566],[-10536,16615.5],[-10589.6,16587]],alm=[[-10492,16571.5],[-10473.5,16583],[-10499.5,16623.5],[-10517.5,16609]]
  caja(k,cine,y+H-.9,8.4,ladrillo,'#f1eee4',LAD);caja(k,alm,y+H-.9,5.4,'#c3c5c3','#f3f1ea');yield
  // Esquina arena de la Calle 31, con la estrella a los dos lados.
  const esquina=[[-10492.6,16562],[-10463.5,16572.9],[-10472.2,16585.6],[-10497,16572]];caja(k,esquina,y-1,18.6,arena,'#d8d2c2')
  const n=cara(k,esquina[0],esquina[1],c,y),e=cara(k,esquina[1],esquina[2],c,y)
  n.logo(n.W*.6,9.4,1.75,logo,.12);e.logo(e.W*.5,10.6,1.2,logo,.12);yield
  if(k.n){n.paño(1,7.4,9.6,14.6,'#f2c21a',.1);if(k.n===2)n.logo(4.2,11.2,1.25,logoExito,.14);else n.paño(2,6.4,11.6,12.8,'#161513',.13);n.paño(0,n.W,-1.2,4.4,'#8a7860',.07);vidriera(k,n,n.W*.42,n.W*.72,-.2,4,2.2,1,.14);if(k.n===2)for(let h=6;h<17;h+=2.3)for(const f of [n,e])f.paño(0,f.W,h,h+.05,'#9d8f72',.05)}yield
  yield* galeria(k,cara(k,[-10473,16585.8],p[5],c,y),H);yield* galeria(k,cara(k,p[6],p[7],c,y),H);yield* galeria(k,cara(k,p[8],p[9],c,y),H)
  // Aviso alto sobre los cines y puerta principal con su pórtico de ladrillo.
  const a=cara(k,cine[3],cine[4],c,y);a.logo(9,H+1.2,1.35,logo,.12);cara(k,cine[1],cine[2],c,y).logo(12,H+1.4,1.35,logo,.12);const g=cara(k,p[6],p[7],c,y);g.caja(24,1.2,15,3.4,-.6,11.4,ladrillo,'#c9c5b8',LAD);g.vidrio(18.4,29.6,-.2,7,3,'#2d383e');g.logo(24,7.8,.85,logo,3);yield
  if(!k.n)return
  // Costados de la Calle 31 y de la Carrera 5: ladrillo con pilastras y rejillas del parqueadero.
  for(const [i,j] of [[0,1],[1,2],[18,0],[17,18],[11,12],[13,14],[14,15],[16,17]]){const f=cara(k,p[i],p[j],c,y);for(let u=2.5,m=0;u<f.W-4;u+=7.5,m++){f.paño(u,u+4.6,1,2.6,'#3d3f40',.08);if(k.n===2)f.paño(u-1.4,u-.8,-1.5,H,'#8f4836',.14)}yield}
  if(k.n<2)return
  for(const q of [[[-10586,16639],[-10592,16634],[-10584,16628],[-10577,16632]],[[-10601,16643],[-10591,16646],[-10599,16693],[-10611,16688]],[[-10546,16647],[-10532,16658],[-10555,16690],[-10568,16681]],[[-10591,16694],[-10570,16699],[-10579,16713],[-10596,16704]]])caja(k,q,y+H-.7,1.5,'#cfccc0','#8d9496')
  for(let i=0;i<2;i++)caja(k,[[-10618,16729],[-10592,16747],[-10597,16756],[-10625,16740]].map(([x,z])=>[x-1.5*i,z+15*i]),y+H-.7,.5,'#30384a','#26304a');yield
 }
}
export const {celdas,sustituye,arboladoOnce,prepararCelda,parqueaderos,murosInstitucionales,dibujar}=hito({nombre:'granPlazaSoacha',predios,pisos:{2999400010:4},dibujos,obstaculos:[]})
export {predios}
