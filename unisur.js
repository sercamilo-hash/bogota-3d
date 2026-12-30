// Unisur: dos pisos blancos con cintas rojas alrededor del patio cubierto, el gran aviso inclinado que se ve desde el puente peatonal y el
// parqueadero de la Avenida Calle 30.
import {cara,frase,inclinar,lote,mover,palabra,placa} from './almacenesMarcas.js'
import {caja,cuerpo,hito,nivel,vidriera} from './hitosSoacha.js'
const {cos,sin,PI}=Math
const ovalo=(c,x,y,a,b,n,capa)=>Array.from({length:n/2-1},(_,i)=>{const P=k=>[x+a*cos(k*2*PI/n+PI/n),y+b*sin(k*2*PI/n+PI/n)];return [c,[P(i),P(i+1),P(n-2-i),P(n-1-i)],capa]})
/** Óvalo azul con la flecha roja, «Unisur» inclinado y «con todo para ti» a mano. Mide 7 × 5. */
export function logoUnisur(n=2){
 const A='#1f55b5',R='#c62f2c',o=[...ovalo(A,-1.25,3.9,1.15,.98,n===2?16:8,0),['#f4f5f4',[[-1.75,3],[-.2,3.85],[-1.5,4.75]],1],[R,[[-1.62,3.2],[-.42,3.86],[-1.44,4.55]],2]]
 if(n<2)return [...o,placa(A,-3.3,3.4,1.4,2.3),placa(R,-2,3.2,.3,.6)]
 o.push(...mover(inclinar([...mover(palabra('U',A,{w:.95,h:1.42,g:.32,r:.42}),-2.62,0),...mover(frase('nisur',A,{w:.98,x:1.02,g:.27,aire:.17}),.55,0)],.2),-.15,1.35))
 o.push(...mover(frase('Centro Comercial',A,{w:.23,x:.24,g:.07,aire:.045,H:.36}),1.75,2.95))
 o.push(...mover(inclinar(frase('Con todo para ti',R,{w:.36,x:.4,g:.075,aire:.07,H:.66}),.28),.7,.42))
 return o
}
/** Olímpica: llama blanca y nombre sobre rojo. Mide 6 × 1,5. */
export const logoOlimpica=(n=2)=>[placa('#cf2230',-3,3,0,1.5),['#f4f4f2',[[-2.6,.4],[-2,.3],[-1.65,.65],[-2.1,1.2]],1],...(n<2?[placa('#f4f4f2',-1.2,2.6,.5,1,1)]:mover(inclinar(palabra('OLIMPICA','#f4f4f2',{w:.4,h:.78,g:.17,r:.18,aire:.05}),.14),.6,.36,1,1))]
/** Cafam en blanco sobre azul. Mide 4,4 × 1,8. */
export const logoCafam=(n=2)=>[placa('#1c74b8',-2.2,2.2,0,1.8),...(n<2?[placa('#f3f5f6',-1.6,1.6,.65,1.15,1)]:mover(frase('Cafam','#f3f5f6',{w:.62,x:.64,g:.17,aire:.09,H:.96}),0,.45,1,1))]
const predios={
 2999400030:[[-10480.1,16891.2],[-10412.2,16880.8],[-10395.5,16880.8],[-10389.2,16918.4],[-10388.1,16929.9],[-10397.5,16946.6],[-10426.8,16986.4],[-10455,16996.4],[-10483.3,16999.3],[-10490.6,16984.3],[-10496.9,16915.3],[-10487.5,16900.6]]
}
const parqueadero=lote({id:'unisur',pisos:[[[-10484,16883],[-10417,16873.8],[-10397,16873.8],[-10385,16881],[-10380,16918],[-10387,16918],[-10394,16879.4],[-10412.4,16879.4],[-10480.4,16889.8]]],
 filas:[[[-10483,16883],[-10419,16874.2],1,.75],[[-10384.6,16884],[-10380.6,16914],1,.6]],postes:[[-10450,16878],[-10384,16900]]})
const blanco='#e9e8e3',rojo='#a8322c'
/** Dos pisos: zócalo rojo, vitrinas, cinta y alero rojos, ventanas arriba. */
function* frente(k,f){
 const W=f.W;f.paño(0,W,-1.2,.9,rojo,.06);f.paño(0,W,3.6,4.5,rojo,.9);f.paño(0,W,7.6,8.3,rojo,.5)
 if(!k.n)return
 f.vidrio(.6,W-.6,.9,3.3,.08,'#38454b');for(let u=2;u<W-2.6;u+=k.n===2?5.2:10.4)f.vidrio(u,u+2.6,5.3,6.7,.08,'#3f4c52');yield
 if(k.n<2)return
 for(let u=0;u<=W;u+=5.2)f.paño(Math.max(0,u-.35),Math.min(W,u+.35),-1.2,3.6,blanco,.14);f.caja(W/2,.5,W,1,4.2,4.5,rojo,'#8f2a25');yield
}
const dibujos={
 *2999400030(k){
  const p=predios[2999400030],c=[-10440,16940],y=nivel(k,[-10492,16906]),H=8.2;yield* cuerpo(k,{p,h:H,y,muro:blanco,techo:'#8b8a82',remate:rojo})
  for(const [i,j] of [[11,0],[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[8,9],[9,10]])yield* frente(k,cara(k,p[i],p[j],c,y))
  // Patio cubierto con teja translúcida, más alto que el anillo, y las tejas rojas de las esquinas.
  caja(k,[[-10465.5,16932],[-10457.1,16920.5],[-10416.4,16915.3],[-10401.7,16927.8],[-10437.3,16969.6],[-10442.5,16982.2],[-10459.2,16971.7]],y+H-.8,3.4,'#c5cccd','#cfd6d6');yield
  // Torre del aviso: el tablero blanco de marco rojo se abre hacia arriba.
  const a=p[10],b=p[11],f=cara(k,a,b,c,y),W=f.W,P=(u,h,z)=>k.punto(f.en(u,z),y+h),q=(z,m,r,l)=>{const v=[P(W*.5-l+m*.6,4.6+m,z),P(W*.5+l-m*.8,4.6+m,z),P(W*.5+l+1-m,17.6-m,z),P(W*.5-l-1+m,16-m,z)];return [v,r]}
  {const t=[f.en(1.6,-.2),f.en(W-1.6,-.2),f.en(W-1.6,-6),f.en(1.6,-6)];caja(k,t,y-1,15.6,'#d9d5cd','#8f2a25')}
  const izq=((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))>0
  for(const [v,r] of [q(.5,0,rojo,7),q(.62,.8,'#f1f2f0',7)]){k.b.face('solid',izq?[...v].reverse():v,r);if(r===rojo)k.b.face('solid',izq?v:[...v].reverse(),'#7d2521')}
  f.logo(W/2,6.6,1.5,logoUnisur,.72);yield
  // Marquesina de la puerta y avisos de los almacenes.
  f.caja(W/2,2.6,W-1,5.2,3.6,5,rojo,'#8f2a25');f.vidrio(2,W-2,-.2,3.4,.1,'#2c363b')
  const o=cara(k,p[0],p[1],c,y),w=cara(k,p[9],p[10],c,y);if(!k.n)return
  o.caja(9,-.4,13,.5,H,H+2.3,'#cf2230');o.logo(9,H+.2,1.4,logoOlimpica,.05);o.logo(20,5,1.2,logoCafam,.16);w.caja(w.W-10,-.4,13,.5,H,H+2.3,'#cf2230');w.logo(w.W-10,H+.2,1.4,logoOlimpica,.05);yield
  if(k.n<2)return
  for(const u of [4,W-4])k.rod(f.en(u,4.8),f.en(u,4.8),y-.3,y+3.7,.18,blanco)
  for(const [x,z] of [[-10478,16915],[-10483,16985],[-10449,16998],[-10411,16883]]){const s=3.6,h=y+H,t=[[x-s,z-s],[x+s,z-s],[x+s,z+s],[x-s,z+s]];if(z>16995)continue;caja(k,t,h-.8,2.2,blanco,'#a8432f')}yield
 }
}
export const {celdas,sustituye,arboladoOnce,prepararCelda,parqueaderos,murosInstitucionales,dibujar}=hito({nombre:'unisur',predios,pisos:{2999400030:2},lotes:[parqueadero],dibujos,obstaculos:[]})
export {predios}
