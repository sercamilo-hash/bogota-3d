// SENA de Soacha, Centro de Tecnologías para la Construcción y la Madera: portería y taller de franjas verdes sobre la Autopista, los aviones
// de práctica, la nave de dientes de sierra y los dos edificios de aulas. Huellas medidas sobre la aérea; de adentro no hay nada.
import {LAD,aulas,caja,cara,cinta,cuerpo,dosAguas,frenteDe,hilera,lamina,nivel,plano,publico,ventanas} from './soachaPublicoPiezas.js'
import {cinta as trazo,arco,disco} from './almacenesMarcas.js'
const {min,max,round,cos,sin,PI}=Math
const claro='#e2e3dc',oliva='#a9ac83',verde='#417f5c',vidrio='#39474c',lad='#b0623f'
/** La figura del SENA: cabeza y brazos en dos arcos. Mide 1 × 1,2. */
const figura=c=>n=>n<2?[]:[...disco(c,0,1.05,.15,8),...trazo(arco(0,1.02,.5,.3,200,340,6),.12).map(q=>[c,q]),...trazo([[-.42,0],[0,.52],[.42,0]],.12).map(q=>[c,q])]
/** Franjas claras y oliva corridas, con recuadros verdes sueltos. */
function franjas(k,f,u0,u1,h0,h1,semilla=1){
 const m=max(2,round((h1-h0)/.82)),a=(h1-h0)/m;for(let i=0;i<m;i++)f.paño(u0,u1,h0+i*a,h0+(i+1)*a,i%2?oliva:claro,.05)
 if(k.n)for(let u=u0+1.2,i=semilla;u<u1-2;u+=k.n===2?2.9:5.8,i++){const w=i%3?1:1.9,q=(i*3)%m;f.paño(u,min(u1,u+w),h0+q*a+.06,min(h1,h0+(q+(i%3===1?2:1))*a),verde,.12)}
}
/** Avioneta de práctica, quieta sobre sus ruedas: nariz hacia giro. */
function avion(k,[x,z],giro,c,franja){
 const u=[cos(giro),sin(giro)],Q=(a,b)=>[x+u[0]*a-u[1]*b,z+u[1]*a+u[0]*b],y=k.altura(x,z)+.2,r=[[3.6,1.35,.32],[2.6,1.4,.62],[.4,1.55,.72],[-2.2,1.6,.42],[-4.2,1.75,.16]]
 for(let i=1;i<r.length;i++){const [a,h,p]=r[i-1],[b,g,q]=r[i],P=(s,t)=>s?[Q(b,q*cos(t)),y+g+q*sin(t)]:[Q(a,p*cos(t)),y+h+p*sin(t)],N=k.n===2?8:4;for(let j=0;j<N;j++){const t=j*2*PI/N,v=(j+1)*2*PI/N;lamina(k,[P(0,t),P(1,t),P(1,v),P(0,v)],j===0||j===N/2-1?franja:c)}}
 const ala=(p,h,co)=>lamina(k,p.map(([a,b])=>[Q(a,b),y+h]),co);ala([[1.5,-5],[1.5,5],[.1,4.8],[.1,-4.8]],2.35,c);ala([[-3.5,-1.7],[-3.5,1.7],[-4.3,1.6],[-4.3,-1.6]],1.8,c);lamina(k,[[Q(-3.1,0),y+1.8],[Q(-4.4,0),y+1.8],[Q(-4.7,0),y+3.2],[Q(-4,0),y+3.2]],franja)
 if(k.n<2)return
 lamina(k,[[Q(1.6,.5),y+2],[Q(1.6,-.5),y+2],[Q(.9,-.5),y+2.35],[Q(.9,.5),y+2.35]],'#2c3a42');for(const s of [-1,1]){k.rod(Q(.9,s*.7),Q(.9,s*2.6),y+1.1,y+2.3,.04,'#cfd2d2');k.rod(Q(1,s*.5),Q(1.1,s*1.1),y+1.1,y+.25,.05,'#5a5f61')}
 k.rod(Q(3.66,-.95),Q(3.66,.95),y+1.35,y+1.35,.05,'#26292b');for(const [a,b] of [[1.1,-1.1],[1.1,1.1],[3,0]])k.b.rod('solid','#1f2022',k.punto(Q(a,b-.07),y+.12),k.punto(Q(a,b+.07),y+.12),.24,.24,8)
}
const A=[-9370,15335.5],B=[-9399.6,15381.2],W=frenteDe(A,B,[-9263.3,15411])
const sena={
 nombre:'SENA, Construcción y Madera',predios:{
  2999400200:[[-9370,15335.5],[-9263.3,15411],[-9293,15456.6],[-9399.6,15381.2]],2999400201:[[-9371.4,15297],[-9359,15305],[-9374,15326],[-9382.4,15320.4]],
  2999400202:[[-9353.5,15307.5],[-9330,15319],[-9335.6,15332.8],[-9361.7,15320.4]],2999400203:[[-9283.4,15287.4],[-9145.9,15387.8],[-9161.5,15409.8],[-9298.5,15305.3]],
  2999400204:[[-9290.2,15338.3],[-9229.7,15363],[-9246.2,15396],[-9304,15367]],2999400205:[[-9211.9,15382.3],[-9163.7,15415.8],[-9189.9,15453.8],[-9238,15418]],
  2999400206:[[-9279.3,15466.6],[-9276.9,15463.4],[-9270.6,15468],[-9273,15471.3]]},
 pisos:{2999400200:3,2999400201:1,2999400202:1,2999400203:2,2999400204:3,2999400205:4,2999400206:1},quitar:[[[-9409,15370],[-9392,15361],[-9383,15372],[-9391,15387]]],
 dibujos:{
  // Taller grande. Hacia la avenida: columnas de franjas, vidrio oscuro y la banda alta con recuadros verdes.
  *2999400200(k){
   const p=sena.predios[2999400200],y=nivel(k,[-9385,15356]),c=[-9330,15396],H=9.4;yield* cuerpo(k,{p,h:H,y,muro:lad,mat:LAD,techo:'#e9e6dc',remate:'#c9c7b2'})
   const f=cara(k,p[0],p[3],c,y),n=cara(k,p[0],p[1],c,y),s=cara(k,p[3],p[2],c,y),e=cara(k,p[1],p[2],c,y);f.vidrio(0,f.W,-.2,4.7,.05,vidrio);franjas(k,f,0,f.W,4.7,H,2);franjas(k,n,0,16,4.7,H,5);franjas(k,s,0,24,4.7,H,3);yield
   if(k.n)for(let u=0,g=f.W/8;u<=f.W+.1;u+=g){const a=max(0,min(f.W-1.2,u-.6));for(let q=0;q<(k.n===2?6:2);q++){const h=4.7/(k.n===2?6:2);f.paño(a,a+1.2,q*h-(q?0:.6),(q+1)*h,q%2?oliva:claro,.35)}if(k.n===2&&u<f.W-1){f.paño(u+.6,u+g-.6,2.5,2.62,'#9aa5a4',.1);f.paño(u+g/2-.04,u+g/2+.04,-.2,4.7,'#9aa5a4',.1)}}yield
   for(const [a,b] of [[0,.5],[.5,1]]){const q=t=>[p[0][0]+(p[3][0]-p[0][0])*t,p[0][1]+(p[3][1]-p[0][1])*t],r=t=>[p[1][0]+(p[2][0]-p[1][0])*t,p[1][1]+(p[2][1]-p[1][1])*t];dosAguas(k,[q(a),r(a),r(b),q(b)],y+H-.4,2.6,'#e6e2d6',{muro:'#d9d5c6',vuelo:0})}
   for(const g of [n,s])ventanas(k,g,g===n?18:26,g.W-2,5.6,7.4,{paso:6,ancho:.7,partes:4,vidrio});ventanas(k,e,2,e.W-2,5.6,7.4,{paso:6,ancho:.7,partes:4,vidrio});if(k.n)e.paño(20,28,-.2,5,'#6b7276',.06);yield
   avion(k,W(14,-11),W.giro+2.9,'#a9b98a','#33507a');avion(k,W(30,-12.5),W.giro+3.3,'#e4e2da','#b5322c');yield
  },
  // Portería: muro de franjas, lucernario corrido y losa blanca volada.
  *2999400201(k){
   const p=sena.predios[2999400201],y=nivel(k,[-9378,15308]),c=[-9371.5,15312];yield* cuerpo(k,{p,h:4.3,y,muro:'#4c4f4b',techo:'#dedfd8',ante:.1});for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y);franjas(k,f,0,f.W,-.4,3.4,i)}
   const P=frenteDe(p[0],p[3],c);caja(k,P.rect(-1.2,P.L+1.2,-1.5,16),y+4.3,.35,'#eceee8','#e4e5de');const f=cara(k,p[0],p[3],c,y);f.vidrio(12.4,18.6,-.2,2.7,.16,'#7d9490');if(k.n){f.paño(12.4,18.6,1.05,1.55,'#c5d6cf',.18);for(const u of [13.6,15.5,17.4])f.logo(u,1.08,.36,figura('#3a5a4a'),.19);for(const u of [12.3,15.45,18.6])f.paño(u-.05,u+.05,-.2,2.75,'#4d6b58',.2);f.paño(12.3,18.7,2.65,2.8,'#4d6b58',.2)}yield
   if(k.n===2)for(const h of [.45,1.05])for(let u=1;u<24;u+=6){if(u>9&&u<18)continue;k.rod(P(u,-2.4),P(u+5,-2.4),y+h,y+h,.04,'#3f7a55')}},
  *2999400202(k){const p=sena.predios[2999400202],y=nivel(k,[-9345,15313]);yield* aulas(k,{p,h:3.8,y,pisos:1,muro:lad,mat:LAD,techo:'#e6e4da',remate:claro,viga:claro,paso:4,partes:3});dosAguas(k,p,y+3.8,1.2,'#e9e7dd',{muro:lad,vuelo:.6})},
  // Nave de dientes de sierra.
  *2999400203(k){
   const p=sena.predios[2999400203],y=nivel(k,[-9298,15306]),H=7.6,N=k.n===2?19:k.n?10:1;yield* cuerpo(k,{p,h:H,y,muro:lad,mat:LAD,techo:'#e2dfd4',remate:'#c9c5b6'});for(const [i,j] of [[0,1],[3,2],[0,3]]){const f=cara(k,p[i],p[j],[-9222,15348],y);if(k.n)f.paño(0,f.W,3.3,3.7,'#c9c5b6',.05);ventanas(k,f,1,f.W-1,4.4,6.2,{paso:7.2,ancho:.7,partes:4,vidrio})}yield
   if(k.n)for(let i=0;i<N;i++){const q=(s,t)=>[0,1].map(r=>(p[0][r]+(p[1][r]-p[0][r])*s)*(1-t)+(p[3][r]+(p[2][r]-p[3][r])*s)*t),a=i/N,b=(i+1)/N;plano(k,[[q(a,0),y+H-.7],[q(b,0),y+H+1.5],[q(b,1),y+H+1.5],[q(a,1),y+H-.7]],i>1&&i<9&&k.n===2?'#33414e':'#ece9df');lamina(k,[[q(b,0),y+H-.7],[q(b,1),y+H-.7],[q(b,1),y+H+1.5],[q(b,0),y+H+1.5]],'#7e8a8c');if(i%6===5)yield}},
  // Edificio de la malla metálica.
  *2999400204(k){
   const p=sena.predios[2999400204],y=nivel(k,[-9300,15362]);yield* aulas(k,{p,h:11.4,y,pisos:3,muro:'#a7aaa8',mat:'solid',techo:'#dcdcd4',remate:'#8f9492',viga:'#8f9492',paso:3.2,ancho:.8,partes:3,vidrio});const f=cara(k,p[3],p[2],[-9267,15366],y),o=cara(k,p[0],p[3],[-9267,15366],y);f.paño(f.W*.42,f.W,3.4,12.8,'#b3b6b4',.6);o.paño(0,o.W,3.4,12.8,'#b3b6b4',.6);if(k.n===2)for(const [g,a] of [[f,f.W*.42],[o,0]])for(let u=a+.6;u<g.W;u+=1.5)for(let q=0;q<7;q++)g.paño(u,u+.75,3.9+q*1.25,4.5+q*1.25,(q+round(u))%2?'#959997':'#a4a8a6',.63);yield},
  // Aulas de cuatro pisos, color ladrillo, con persianas.
  *2999400205(k){
   const p=sena.predios[2999400205],y=nivel(k,[-9214,15436]),c=[-9201,15418],H=14.4;yield* cuerpo(k,{p,h:H,y,muro:'#b4552f',mat:LAD,techo:'#dcdad0',remate:'#b4552f'});caja(k,[[-9216,15387],[-9186,15408],[-9196,15422],[-9226,15402]],y+H-.8,2.4,'#a9adab','#e6e4da')
   for(let i=0;i<4;i++){const f=cara(k,p[i],p[(i+1)%4],c,y);for(let q=0;q<4;q++){const h=q*3.5;f.vidrio(3,f.W-3,h+.9,h+2.9,.05,vidrio);if(!k.n)continue;f.paño(3,f.W-3,h+2.9,h+3.4,'#c9c3b6',.08);for(let u=3;u<f.W-3;u+=6)f.paño(u,u+.5,h+.9,h+2.9,'#b4552f',.12);if(k.n===2)for(const v of [1.35,1.8,2.25,2.6])f.paño(3,f.W-3,h+v,h+v+.1,'#a9aca8',.18)}yield}},
  // Garita de ladrillo de la entrada de carros.
  *2999400206(k){const p=sena.predios[2999400206],y=nivel(k,[-9277,15469]),c=[-9275,15467.3];yield* cuerpo(k,{p,h:2.9,y,muro:lad,mat:LAD,techo:'#d9d6cb',ante:.05});dosAguas(k,[p[1],p[2],p[3],p[0]],y+2.9,.7,'#d9d6cb',{muro:'#8f8a7e',vuelo:.7});for(const i of [0,3]){const f=cara(k,p[i],p[(i+1)%4],c,y);cinta(k,f,.7,f.W-.7,1.1,2.3,{vidrio});}}
 },
 muebles:[[...W(14,-11),2.2,7,W.giro+2.9+PI/2],[...W(30,-12.5),2.2,7,W.giro+3.3+PI/2]],
 cercos:[{tipo:'malla',h:2.5,z:.7,c:'#3f7a55',cz:lad,pts:[[-9329.8,15244],[-9368.6,15293.4]]},{tipo:'malla',h:2.5,z:.7,c:'#3f7a55',cz:lad,pts:[[-9384,15323],[-9388.6,15325],[-9417.4,15366.6]]},{tipo:'malla',h:2.7,c:'#3f7a55',pts:[[-9417.4,15366.6],[-9292.6,15457.6]]},{tipo:'malla',h:2.7,c:'#3f7a55',pts:[[-9288.8,15460],[-9279.6,15466.4]]},{tipo:'malla',h:2.7,c:'#3f7a55',pts:[[-9272.4,15471.8],[-9225.4,15507]]}],
 suelo:[['losa',[W(0,-1),W(52,-1),W(50,-15),W(0,-16)]],['pasto',[[-9367.5,15293],[-9331,15247],[-9299,15290],[-9284.4,15328],[-9303,15336],[-9334,15318],[-9354,15307]]]],
 arboles:[...hilera([-9352,15341],[-9285,15388.4],9,6.5,2),[-9377,15331,5,8],[-9345,15266,8,2],[-9339,15277,7,3],[-9320,15251,7,2]]
}
export const sitiosSena=[sena]
export const {celdas,sustituye,arboladoOnce,prepararCelda,murosInstitucionales,dibujar,predios,cercos,muebles}=publico('soachaPublicoSena',sitiosSena)
