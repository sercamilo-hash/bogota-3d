// Mercurio: el muro de ladrillo con los avisos y el portal de vidrio que miran a la plazoleta de la Autopista, y las naves de atrás.
import {arco,cara,cinta,disco,frase,inclinar,logoMetro,mover,palabra,placa} from './almacenesMarcas.js'
import {LAD,caja,cuerpo,hito,nivel,vidriera} from './hitosSoacha.js'
const {cos,sin,PI}=Math
/** Trébol de tres trazos sueltos: azul, verde y amarillo. Mide 2,6 × 2,6. */
function trebol(n){
 const o=[],giro=(p,t)=>p.map(([x,y])=>[x*cos(t)-y*sin(t),x*sin(t)+y*cos(t)])
 for(const [i,c] of ['#1f8fd0','#46b04a','#f0b81e'].entries())for(const q of cinta(arco(.18,.42,.42,.86,-60,235,n===2?9:4),.2))o.push([c,giro(q,i*PI*2/3+.35),0])
 return mover(o,0,1.3)
}
/** MERCURIO centro comercial sobre placa negra, con «vívelo» en colores. Mide 11,4 × 3,8. */
export function logoMercurio(n=2){
 const c='#f3f4f3',o=[placa('#121315',-5.7,5.7,0,3.8),...mover(trebol(n),-4.1,.75,.95,1)]
 if(n<2)return [...o,placa(c,-2.4,5,1.95,3,1)]
 o.push(...mover(palabra('MERCURIO',c,{w:.66,h:1.15,g:.25,r:.24,aire:.09}),1.35,2.05,1,1),...mover(palabra('CENTRO COMERCIAL',c,{w:.31,h:.5,g:.085,r:.14,aire:.08}),1.5,1.32,1,1))
 const V=['#f0b81e','#f0b81e','#8fc63f','#46b04a','#2aa7b8','#1f8fd0'];let x=-.2
 for(const [i,l] of [...'Vivelo'].entries()){o.push(...mover(inclinar(frase(l,V[i],{w:.46,x:.46,g:.13,H:.74}),.2),x+(l==='l'?.02:.1),.34,1,1));x+=l==='i'||l==='l'?.3:.52}
 o.push([V[1],[[.36,1.02],[.48,1.02],[.66,1.24],[.52,1.24]],1])
 return o
}
/** Cine Colombia: las dos ces enlazadas y el nombre en blanco. Mide 9,4 × 1,6. */
export function logoCineColombia(n=2){
 const o=[]
 for(const [x,c] of [[-4,'#2b3f9e'],[-3.05,'#2b3f9e']]){if(n===2)o.push(...disco('#f1f2f3',x,.8,.8,14));for(const q of cinta(arco(x,.8,.46,.46,40,320,n===2?9:4),.3))o.push([c,q,1])}
 return [...o,...n<2?[placa('#f1f2f3',-1.9,4.7,.5,1.1)]:mover(palabra('CINE COLOMBIA','#f1f2f3',{w:.42,h:.92,g:.15,r:.2,aire:.07}),1.45,.34)]
}
const predios={
 2999400020:[[-10697.5,16321.4],[-10579,16344.9],[-10606,16459.6],[-10639.9,16453],[-10675,16384.6]],
 2999400021:[[-10577.7,16345.2],[-10459.2,16367.2],[-10469.9,16428],[-10590.3,16400.9]],
 2999400022:[[-10591.3,16402.4],[-10498.9,16424.4],[-10511,16482],[-10561.8,16470],[-10602.3,16460.3]],
 2999400023:[[-10458,16367.2],[-10343.5,16398.5],[-10364.2,16486.5],[-10373.5,16514.9],[-10508.4,16483.8],[-10497,16425.4],[-10468.6,16429.2]]
}
const naranja='#b8623c',claro='#c98a5e'
function* pilastras(k,f,H,paso=9){
 if(!k.n)return
 f.paño(0,f.W,H-1.1,H-.4,'#8e4a2f',.08);if(k.n<2)return
 for(let u=paso/2;u<f.W-1;u+=paso)f.paño(u,u+.8,-1.4,H-1.1,'#a4552f',.16);yield
}
const dibujos={
 *2999400020(k){
  const p=predios[2999400020],c=[-10630,16390],y=nivel(k,[-10620,16459]),H=10.4;yield* cuerpo(k,{p,h:H,y,muro:'#cdbfa6',techo:'#eceae0'})
  const f=cara(k,p[2],p[3],c,y);f.logo(f.W/2,4.8,2,logoMetro,.12);for(const [i,j] of [[0,1],[3,4],[4,0],[2,3]])yield* pilastras(k,cara(k,p[i],p[j],c,y),H,11)
  if(k.n===2){for(let i=1;i<9;i++){const t=i/9,a=[-10697.5+22*t+4,16321.4+63*t+1],q=[-10579-20*t-3,16344.9+80*t];if(i<8)k.rod(a,q,y+H-.7,y+H-.7,.22,'#d3d0c4')}yield}
 },
 *2999400021(k){
  const p=predios[2999400021],c=[-10525,16385],y=nivel(k,[-10520,16357]),H=9.6;yield* cuerpo(k,{p,h:H,y,muro:claro,mat:LAD,techo:'#d3cab6',remate:'#c5bba6'});yield* pilastras(k,cara(k,p[0],p[1],c,y),H,12)
 },
 *2999400022(k){
  const p=predios[2999400022],c=[-10550,16440],y=nivel(k,[-10560,16472]),H=13;yield* cuerpo(k,{p,h:H,y,muro:naranja,mat:LAD,techo:'#f0eee5',remate:'#c5bba6'});if(!k.n)return
  const f=cara(k,p[3],p[2],c,y),g=cara(k,p[4],p[3],c,y);f.paño(6,40,-.6,4.2,'#3b4246',.1);f.paño(5,41,4.2,5,'#e6e4dc',.9);f.logo(f.W/2,6.4,1.1,logoMercurio,.12);yield* pilastras(k,g,H)
  if(k.n===2){vidriera(k,f,7,39,-.2,4,2.6,1,.14);yield;for(const q of [[[-10558,16416],[-10505,16429],[-10511,16452],[-10565,16438]],[[-10590,16412],[-10573,16416],[-10578,16434],[-10595,16430]]])caja(k,q,y+H-.7,2,'#dcdad1','#c3c6c7')}yield
 },
 // Frente de la Autopista.
 *2999400023(k){
  const p=predios[2999400023],c=[-10430,16440],y=nivel(k,[-10352,16440]),H=12;yield* cuerpo(k,{p,h:H,y,muro:naranja,mat:LAD,techo:'#f0eee5',remate:'#cfc6b4'})
  caja(k,[[-10411,16380.8],[-10350.5,16397.4],[-10368.5,16472],[-10411,16462]],y+H-.9,5.6,claro,'#e9e6db',LAD);yield
  const f=cara(k,p[1],p[2],c,y),g=cara(k,p[2],p[3],c,y),s=cara(k,p[3],p[4],c,y),n=cara(k,p[0],p[1],c,y),W0=33,W1=49,os='#3a4552'
  // Portal: dos aletas azul oscuro, vidrio a toda altura y visera curva.
  for(const u of [W0,W1])f.caja(u,.9,1.6,2.6,-1,15.4,os);f.vidrio(W0+.8,W1-.8,-.3,14.8,.9,'#6f8189');f.paño(W0-2.6,W1+2.6,15.2,16.1,'#c3c8ca',3)
  {const P=(u,z,h)=>k.punto(f.en(u,z),y+h),a=W0-2.6,b=W1+2.6,m=(a+b)/2;for(const q of [[P(a,-2,15.6),P(m,-2,17.4),P(m,3,17),P(a,3,16.1)],[P(m,-2,17.4),P(b,-2,15.6),P(b,3,16.1),P(m,3,17)]]){k.b.face('solid',q,'#aeb5b8');k.b.face('solid',[...q].reverse(),'#aeb5b8')}}yield
  // Avisos hacia la izquierda de quien mira, en el orden de la calle.
  f.logo(59.5,5.6,1.16,logoMercurio,.12);f.logo(71,5,3,logoMetro,.12);f.paño(76.4,80.6,5.4,10.4,'#f0bd1c',.1);f.paño(77.2,79.8,6.8,9.2,'#1f5fa8',.13);g.logo(9,6.6,1.15,logoCineColombia,.12);s.logo(22,6,1.1,logoMercurio,.2);yield
  if(!k.n)return
  f.paño(0,W0-1,H-1.2,H-.3,'#8e4a2f',.08);f.paño(W1+1,f.W,H-1.2,H-.3,'#8e4a2f',.08);f.paño(W0+3,W1-3,3.2,5,'#c8202a',1.1);yield* pilastras(k,s,H,8);yield* pilastras(k,cara(k,p[4],p[5],c,y),H,9)
  // Costado de la Calle 31: volúmenes blancos bajos y vitrinas.
  for(const [u,v,h] of [[40,66,8.6],[72,104,7.4]]){s.paño(u,v,-1,h,'#e4e1d7',.3);s.paño(u+2,v-2,-.4,3.2,'#39444a',.34)}for(let u=4;u<36;u+=8)s.vidrio(u+1.4,u+6.6,.2,3,.1,'#3b464c');yield* pilastras(k,n,H,10)
  if(k.n<2)return
  for(let u=W0+2.9;u<W1-1;u+=2.05)f.paño(u,u+.12,-.3,14.8,'#d9dcdc',.98);for(const h of [3.1,6.2,9.2,12.2])f.paño(W0+.8,W1-.8,h,h+.16,'#d9dcdc',.99);yield
  for(let u=4;u<W0-4;u+=8)f.vidrio(u,u+5,.2,3,.1,'#3b464c')
  caja(k,[[-10449,16374],[-10422,16381.4],[-10438,16440],[-10462,16434]],y+H-.7,2.2,'#dcdad1','#f3f1ea');yield
 }
}
export const {celdas,sustituye,arboladoOnce,prepararCelda,parqueaderos,murosInstitucionales,dibujar}=hito({nombre:'mercurioSoacha',predios,pisos:{2999400020:3,2999400021:3,2999400022:4,2999400023:4},dibujos})
export {predios}
