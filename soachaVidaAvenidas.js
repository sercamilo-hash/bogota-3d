// Comercio, industria y estaciones de servicio de Soacha sobre la Autopista Sur y las avenidas Terreros y Calle 38. Los logos van en
// vector y sólo llevan lo que se lee en la calle. Huellas y marquesinas © colaboradores de OpenStreetMap (ODbL); las demás huellas salen de source/soacha/datos/edificios.json.gz.
import {arco,cara,cinta,disco,frase,inclinar,mover,palabra,placa,totem} from './almacenesMarcas.js'
import {nivel,cuerpo,vidriera} from './hitosSoacha.js'
import {LAD,borde,boveda,caja,centro,cuad,cuadro,desde,dosAguas,entre,horario,vida} from './soachaVida.js'
const {PI,cos,sin,atan2,hypot,round,max,min}=Math

// ---------- Logos ----------
/** Cámara de Comercio de Bogotá: símbolo de eslabones rojos y nombre en gris. Mide 5,6 × 1,2. */
export function logoCamara(n=2){
 const r='#c8202e',o=[];for(const [x,y] of [[-2.35,.62],[-2.05,.18]])for(const q of cinta([[x-.3,y],[x+.3,y],[x+.3,y+.38],[x-.3,y+.38]],.11,true))o.push([r,q,0])
 if(n<2)return [...o,placa('#8a8c8d',-1.4,2.6,.35,.85)]
 return [...o,...mover(frase('Camara de Comercio','#77797b',{w:.23,x:.24,g:.05,aire:.03}),.62,.68),['#77797b',[[-1.06,1.0],[-.98,1.0],[-.9,1.12],[-1,1.12]],0],...mover(frase('de Bogota','#77797b',{w:.23,x:.24,g:.05,aire:.03}),-.42,.2),['#77797b',[[.52,.5],[.6,.5],[.68,.62],[.58,.62]],0]]
}
/** MAXcerámica, en azul sobre el muro amarillo. Mide 9,4 × 1,9. */
export function logoMaxceramica(n=2){
 const a='#22306f',b='#3f4f98';if(!n)return [placa(a,-4.6,4.6,.3,1.2)]
 return [...mover(inclinar(palabra('MAX',a,{w:.82,h:1.25,g:.34,r:.2,aire:.04}),.1),-2.95,.25),...mover(frase('ceramica',b,{w:.68,x:.72,g:.2,aire:.05}),1.65,.25),[b,[[1.3,1.12],[1.52,1.12],[1.78,1.42],[1.56,1.42]],0]]
}
/** Socoda, en blanco. Mide 4 × 1,1. */
export const logoSocoda=(n=2)=>n?frase('Socoda','#efecec',{w:.6,x:.62,g:.17,aire:.05,H:.9}):[placa('#efecec',-1.9,1.9,.1,.7)]
/** Petrobras: nombre azul en cursiva. Mide 6 × ,8. */
export const logoPetrobras=(n=2)=>n?inclinar(palabra('PETROBRAS','#2456a4',{w:.46,h:.66,g:.13,r:.14,aire:.06}),.2):[placa('#2456a4',-2.8,2.8,.1,.6)]
/** vanti con su visto bueno amarillo. Mide 3,4 × ,9. */
export const logoVanti=(n=2)=>n?[...mover(frase('vanti','#f2f3f4',{w:.46,x:.5,g:.11,aire:.05}),-.35,.05),...cinta([[1.05,.4],[1.25,.12],[1.6,.75]],.16).map(q=>['#f0b323',q,0])]:[placa('#f2f3f4',-1.4,.8,.1,.55),placa('#f0b323',1,1.6,.1,.6)]
const estrella=(c,x,y,R,z)=>{const P=i=>{const r=i%2?R*.4:R,t=PI/2+i*PI/5;return [x+r*cos(t),y+r*sin(t)]};return Array.from({length:5},(_,i)=>[c,[[x,y],P(2*i-1),P(2*i),P(2*i+1)],z])}
const cifras=(y,n,m=3,x=.95,c='#1f7a4b')=>Array.from({length:m},(_,i)=>[placa('#17191b',-x,x,y-i*.95,y+.7-i*.95,1),...n===2?[placa(c,-x*.1,x*.9,y+.12-i*.95,y+.56-i*.95,2),placa('#c9ccca',-x*.92,-x*.25,y+.25-i*.95,y+.42-i*.95,2)]:[]]).flat()
const panelTexaco=n=>[placa('#1a1b1e',-1.3,1.3,0,6.6),...disco('#c6212f',0,5.35,1.05,n===2?20:10,1),...estrella('#f4f4f2',0,5.35,.98,2),...estrella('#c6212f',0,5.35,.72,3),...n?[placa('#f4f4f2',-.33,.33,5.5,5.66,4),placa('#f4f4f2',-.1,.1,4.95,5.6,4)]:[],...cifras(3.1,n,3,1.05,'#3c7a68')]
const panelPetrobras=n=>[placa('#e9ebe8',-1.3,1.3,0,8.2),placa('#1f8a4c',-1.15,1.15,4.4,8,1),['#f0bd2d',[[-1.15,7.1],[1.15,7.6],[1.15,8],[-1.15,8]],2],...cifras(3.4,n,3,1.05,'#3fbf5a'),placa('#26315c',-1.15,1.15,.35,1.3,1),...n===2?mover(logoVanti(2),-.02,.55,.6,2):[]]
const panelTerpel=n=>{const o=[...disco('#3fae8d',0,8.1,1.15,n===2?20:10),placa('#3fae8d',-1.15,1.15,5.9,8.1),...disco('#eef0ee',0,8.1,.85,n===2?18:8,1),...disco('#eef0ee',0,6.6,.5,n===2?14:8,1),placa('#c3202f',-1.15,1.15,2.9,5.7),...cifras(1.9,n,2,1.1,'#dfe3ea')]
 for(let i=0;i<(n?5:0);i++)for(const q of cinta(arco(.12*cos(i*1.257),4.72+.12*sin(i*1.257),.5,.5,i*72,i*72+110,n===2?5:3),.19))o.push([i%2?'#f39a1f':'#f7c51f',q,1])
 if(n)o.push(...mover(frase('Terpel','#f5f4f0',{w:.29,x:.3,g:.075,aire:.03,H:.44}),0,3.2,1,1));return o}
const panelOctano=n=>[placa('#53606b',-1.35,1.35,0,9),placa('#d2432c',-1.2,1.2,7.5,8.8,1),placa('#d2432c',-1.2,1.2,5.9,7.2,1),placa('#c9c3ba',-1.2,1.2,4.7,5.6,1),placa('#d2432c',-1.2,1.2,3.3,4.4,1),placa('#1b2140',-.2,1.1,3.45,4.25,2),placa('#d8c625',-1.2,1.2,.3,3,1),...n===2?[...mover(palabra('OCTANO','#f3f2ee',{w:.22,h:.32,g:.07,r:.07,aire:.03}),.1,7.95,1,2),...mover(palabra('CAZUCA','#f3f2ee',{w:.2,h:.28,g:.06,r:.06,aire:.03}),.2,6.05,1,2)]:[]]
const panelUnisur=n=>[placa('#4c4f53',-1.35,1.35,0,8.4),placa('#e0622a',-1.2,1.2,6.1,8.2,1),placa('#d9d5cc',-1.2,1.2,4.9,5.8,1),...cifras(3.8,n,4,1.1,'#d9a02e')]

// ---------- Estaciones de servicio ----------
/** Islas a lo largo de la marquesina, cada `cada` metros: columna, dos surtidores y su bordillo. */
const islas=(q,cada)=>{const a=entre(q[0],q[3],.5),b=entre(q[1],q[2],.5),L=hypot(b[0]-a[0],b[1]-a[1]),n=max(2,round(L/cada));return Array.from({length:n},(_,i)=>entre(a,b,(i+.5)/n))}
const muroIslas=(q,cada)=>{const g=atan2(q[1][1]-q[0][1],q[1][0]-q[0][0]);return islas(q,cada).map(p=>[...p,4.3,1.2,g])}
/** Marquesina: caja con sus franjas, cielo claro e islas. franjas: [[de,a,color], …] sobre el canto de `canto` metros. */
function* marquesina(k,q,{alto=5,canto=.95,cada=8,franjas,columna='#c9cccb',techo='#d3d6d4',surtidor='#e8e9e7',copete}){
 const y=max(...q.map(p=>k.altura(...p)))+alto,e=borde(q[0],q[1]),c=centro(q)
 caja(k,q,y,canto,franjas[0][2],techo)
 for(let i=0;i<4;i++){const f=cara(k,q[i],q[(i+1)%4],c,y);if(k.n)for(const [a,b,col] of franjas.slice(1))f.paño(0,f.W,a,b,col,.03)}
 yield
 for(const p of islas(q,cada)){
  const g=k.altura(...p);caja(k,cuadro(p,e,.42),g-.3,y-g+.3,columna);if(!k.n)continue
  caja(k,cuadro(p,e,4.3,1.2),g-.3,.48,'#bdb9ae')
  for(const s of [-1.35,1.35]){const o=[p[0]+e.ux*s,p[1]+e.uz*s];caja(k,cuadro(o,e,.95,.6),g+.18,1.85,surtidor,copete??franjas[0][2]);if(k.n===2){const f=cara(k,...cuadro(o,e,.95,.6).slice(0,2),o,g+.18);f.paño(.12,.83,.95,1.5,'#23292d',.02);const h=cara(k,...cuadro(o,e,.95,.6).slice(2,4),o,g+.18);h.paño(.12,.83,.95,1.5,'#23292d',.02)}}
  if(k.n===2)caja(k,cuadro(p,e,2.1,1.1),y-.12,.1,'#f6f6f1')
  yield
 }
 return y
}
/** Tienda de la estación: un piso con vitrina corrida y antepecho de color. */
function* tienda(k,p,h,muro,faja,frente,{vid=true,mat='solid',cortinas=false}={}){
 const c=centro(p),y=nivel(k,c);yield* cuerpo(k,{p,h,y,muro,mat,techo:'#bdbab2',ante:.4});if(!k.n)return
 for(const [i,a] of p.entries()){const g=cara(k,a,p[(i+1)%p.length],c,y);g.paño(0,g.W,h-.9,h-.05,faja,i===frente?.12:.06);if(cortinas&&g.W>4)for(let u=.6;u<g.W-2;u+=3.4){const v=Math.min(u+2.8,g.W-.5);g.paño(u,v,-.2,2.4,'#a4a8aa',.06);if(k.n===2)for(let q=.15;q<2.4;q+=.36)g.paño(u,v,q,q+.05,'#7d8284',.08)}}
 const f=cara(k,p[frente],p[(frente+1)%p.length],c,y);if(vid)vidriera(k,f,.6,f.W-.6,.1,2.6,2,1,.08);yield
}
/** Aviso de precios de canto a la vía; mide es la altura de su panel. */
const aviso=(k,p,giro,alto,panel,mide,color)=>totem(k,{p,giro,alto,ancho:2.7,fondo:.45,color,logo:panel,y0:alto-mide})
const Q={
 texaco:[[-10438.6,15998.2],[-10470.4,16000.9],[-10471.1,15992.7],[-10439.3,15989.9]],
 sur:[[-10078.9,16286.1],[-10073.6,16278.8],[-10043.1,16300.8],[-10048.4,16308.1]],
 norte:[[-10301.2,16371.5],[-10274.3,16335.5],[-10266.7,16341.1],[-10293.5,16377.1]],
 vanti:[[-10293.8,16377.5],[-10298.6,16383.9],[-10306.2,16378.2],[-10301.5,16371.8]],
 octano:[[-9465.3,15468],[-9443.1,15482.5],[-9434.5,15470],[-9456.5,15455.4]],
 unisur:[[-10482,16823.7],[-10448.6,16848.1],[-10443.9,16841.7],[-10477.3,16817.3]],
 terpel:[[-9666.2,16171.4],[-9653.7,16181.3],[-9648.2,16174.5],[-9660.7,16164.6]]
}
function* texaco(k){
 const q=Q.texaco,y=yield* marquesina(k,q,{alto:5,canto:1.15,cada:8,franjas:[[0,1.15,'#e4e4e0'],[.42,.95,'#c6212f'],[.95,1.15,'#33363a']],columna:'#5a5d60',surtidor:'#2b2d30',copete:'#c6212f'})
 const f=cara(k,q[3],q[2],centro(q),y);f.logo(f.W-4.6,.5,.62,n=>n?palabra('TEXACO','#f4f4f2',{w:.6,h:.72,g:.17,r:.18,aire:.1}):[placa('#f4f4f2',-2.4,2.4,.1,.6)],.05)
 yield* tienda(k,[[-10424.2,16003],[-10471.6,16007.4],[-10471.6,16011],[-10424,16007]],4,'#e6e5e0','#c8cac8',0);aviso(k,[-10422.5,15990.6],1.35,9,panelTexaco,6.6,'#1a1b1e')
}
const PETRO={alto:5,canto:1.05,franjas:[[0,1.05,'#e7e9e6'],[0,.5,'#1f8a5a'],[.72,1.05,'#ecbd4a']],columna:'#dfe1de',surtidor:'#e9ebe8',copete:'#1f8a5a'}
function rotular(k,q,i,j,y,logo,u,h,e,placaC){const f=cara(k,q[i],q[j],centro(q),y);if(placaC&&k.n)f.paño(...placaC,.05);f.logo(u<0?f.W+u:u,h,e,logo,.08)}
function* petroSur(k){
 const q=Q.sur,y=yield* marquesina(k,q,{...PETRO,cada:7.4});rotular(k,q,0,1,y,logoPetrobras,4.5,.22,.95,[0,9,0,1.05,'#e7e9e6']);yield
 // El tramo de gas natural, azul y amarillo, sigue la misma línea.
 const e=borde(q[1],q[2]),g=[desde(e,e.largo+.2,0),desde(e,e.largo+9,0),desde(e,e.largo+9,-9),desde(e,e.largo+.2,-9)],z=yield* marquesina(k,g,{alto:4.8,canto:.95,cada:8,franjas:[[0,.95,'#26315c'],[0,.32,'#f0b323']],columna:'#33363a',surtidor:'#26315c',copete:'#f0b323'});rotular(k,g,0,1,z,logoVanti,4,.3,.6)
 yield* tienda(k,[[-10063.2,16265.8],[-10049.9,16274.7],[-10046.4,16269.5],[-10059.7,16260.6]],4,'#eceeea','#1f8a5a',0)
 aviso(k,[-10082.8,16281.6],.64,9.6,panelPetrobras,8.2,'#dfe1de')
}
function* petroNorte(k){
 const q=Q.norte,y=yield* marquesina(k,q,{...PETRO,cada:7.5});rotular(k,q,2,3,y,logoPetrobras,-5,.4,.85,[36,45,0,1.05,'#ecbd4a']);yield
 const g=Q.vanti,z=yield* marquesina(k,g,{alto:5.3,canto:1.15,cada:9,franjas:[[0,1.15,'#26315c']],columna:'#f0b323',surtidor:'#26315c',copete:'#f0b323'});rotular(k,g,0,1,z,logoVanti,3.4,.3,.75,[6.6,8,0,1.15,'#f0b323']);rotular(k,g,1,2,z,logoVanti,4.5,.3,.75,[0,1.6,0,1.15,'#f0b323']);yield
 // Local de ladrillo de dos pisos con el costado azul y el quiosco de la esquina.
 yield* tienda(k,[[-10292.1,16337.3],[-10285.8,16328.8],[-10281.9,16332],[-10288.1,16340.4]],6.2,'#a9583f','#2b3f8f',2,{mat:LAD});if(k.n===2){const f=cara(k,[-10288.1,16340.4],[-10281.9,16332],[-10287,16334.6],nivel(k,[-10287,16334.6]));for(let u=1.6;u<f.W-2;u+=3.6)f.vidrio(u,u+2.2,3.5,4.7,.08)}
 yield* tienda(k,[[-10299.8,16346.8],[-10294.6,16339.8],[-10289.2,16343.6],[-10295,16350.6]],3.8,'#26315c','#f0b323',2,{vid:false})
 yield* tienda(k,[[-10301.6,16395],[-10298.8,16387.2],[-10286.6,16391.4],[-10289.4,16399.2]],3.5,'#54565b','#c4262e',3,{vid:false,cortinas:true});aviso(k,[-10274.6,16363.5],.64,8.6,panelPetrobras,8.2,'#dfe1de')
}
function* octano(k){
 const q=Q.octano;yield* marquesina(k,q,{alto:5.2,canto:1,cada:8.5,franjas:[[0,1,'#d2432c'],[0,.26,'#e8e6e0']],columna:'#3b3e42',techo:'#d8d4ca',surtidor:'#d2432c',copete:'#e8e6e0'})
 yield* tienda(k,[[-9436.9,15466.1],[-9425.4,15474],[-9437.9,15492.1],[-9448.1,15485]].map((p,i)=>i===0||i===3?[p[0]+4.4,p[1]+2.8]:p),4.2,'#ecebe6','#d2432c',3);yield* tienda(k,[[-9433.3,15438.6],[-9418.7,15448.7],[-9424,15456.4],[-9438.6,15446.2]],4.2,'#ecebe6','#d2432c',2)
 yield* tienda(k,[[-9444.3,15501.8],[-9445.9,15504],[-9467.6,15489.8],[-9465.9,15487.4]],3,'#4a3f6a','#c9c3ba',3,{vid:false,cortinas:true})
 // Isla de pasto con su murete de ladrillo; el aviso va de canto a la Autopista.
 const o=[-9476.6,15450.4],e=borde([-9488,15465.5],[-9466,15436]);if(k.n)caja(k,cuadro(o,e,17,3.4),k.altura(...o)-.3,.8,'#a4553d','#6f8a45',LAD);aviso(k,o,.64,10.2,panelOctano,9,'#53606b')
}
function* unisur(k){
 const q=Q.unisur,y=yield* marquesina(k,q,{alto:5.3,canto:1.1,cada:8.3,franjas:[[0,1.1,'#dd6530'],[0,.12,'#f0ece4']],columna:'#33363a',techo:'#c46a40',surtidor:'#e8e6e0',copete:'#dd6530'})
 rotular(k,q,3,0,y,()=>[placa('#7b3a1e',-1.5,1.5,.1,.75)],4,.15,1);aviso(k,[-10493,16846],.64,9.2,panelUnisur,8.4,'#4c4f53')
}
function* terpel(k){
 const q=Q.terpel;yield* marquesina(k,q,{alto:5,canto:1.05,cada:7.5,franjas:[[0,1.05,'#e4e4e0'],[.1,.62,'#c3202f']],columna:'#d9dbd8',surtidor:'#e9e9e6',copete:'#c3202f'});aviso(k,[-9640.5,16166.3],.92,9.6,panelTerpel,9.3,'#2c62b4')
}

// ---------- Comercio e industria ----------
function* camara(k){
 const p=[[-9072.8,14910.7],[-9086,14928.4],[-9076.6,14938.2],[-9061.3,14918.6]],y=nivel(k,p[0]),c=centro(p),gris='#b5b1a8',H=6.4;yield* cuerpo(k,{p,h:H,y,muro:gris,techo:'#a9a79f',remate:'#cfccc4',ante:.6})
 const f=cara(k,p[0],p[1],c,y),W=f.W;if(!k.n){f.paño(8.4,11.2,0,H,'#d0222d',.15);f.paño(13,18,2,H-.6,'#d0222d',.15);return}
 f.paño(11.2,W,.9,H,'#e9e8e3',.12);vidriera(k,f,.7,8,2.7,4.3,1.5,0,.1);f.paño(0,8.4,2.35,2.65,'#8f8c84',.12)
 // Portal rojo, puerta de vidrio y tambor rojo.
 for(const u of [8.6,11])f.caja(u,.35,.55,.9,-.6,H+.1,'#d0222d');f.caja(9.8,.35,2.95,.9,H-.9,H+.1,'#d0222d');f.vidrio(8.9,10.7,.9,5.4,.14,'#2c3236');yield
 {const n=k.n===2?8:4,P=(i,h)=>{const t=i/n,u=13+4.9*t;return [...f.en(u,.14+.95*sin(PI*t)),y+h]};for(let i=0;i<n;i++)cuad(k,[P(i,2.2),P(i+1,2.2),P(i+1,5.1),P(i,5.1)],'#cf2430',[...c,y]);cuad(k,[P(0,5.1),...Array.from({length:3},(_,i)=>P(round((i+1)*n/4),5.1)),P(n,5.1)].slice(0,4),'#9d1a24',[...c,y-9])}
 f.logo(15,5.35,.88,logoCamara,.16);yield
 // Escalera, rampas blancas y jardineras.
 for(let i=0;i<(k.n===2?6:3);i++){const s=k.n===2?1:2;f.caja(10.6,1.1+(6-i*s)*.17,5.4,2.2+(5-i*s)*.34,-.5,i*s*.15+.15,'#a8a59c')}
 for(const [u,w,z,h] of [[3.6,8.4,3.1,.95],[4.4,6.8,1.6,1.3],[16.4,5,1.7,1.15]])f.caja(u,z,w,.22,-.5,h,'#eceae5');f.caja(16.4,.9,4.8,1.4,-.4,.95,'#6f8a45');if(k.n===2){for(const h of [1.9,1.55])k.rod(f.en(-.4,3.1),f.en(7.8,3.1),y+h,y+h,.03,'#b9bcbc');f.paño(13.2,18.4,1.25,1.75,'#f3f2ee',1.85)}
 yield
}
function* blanco(k){
 const B='#edeeec',N='#26282b',y=nivel(k,[-9243,15164]),alas=[[[-9227,15144.2],[-9239.6,15161],[-9230.8,15167.5],[-9218.2,15150.8]],[[-9243.8,15166.6],[-9256.4,15183.4],[-9247.6,15190],[-9235,15173.2]]]
 for(const [i,p] of alas.entries()){
  const c=centro(p),H=7.2;yield* cuerpo(k,{p,h:H,y,muro:B,techo:'#b9bab6',remate:N,ante:.5});const f=cara(k,p[0],p[1],c,y),W=f.W;if(!k.n)continue
  f.paño(0,W,H-1.05,H-.75,N,.06);f.paño(0,W,3.3,3.55,N,.05)
  for(let u=1.4;u<W-2;u+=i?3.3:4.4){f.vidrio(u,u+(i?1.5:3),4.3,5.9,.08,'#2f383e');f.vidrio(u,u+(i?1.5:3),.9,2.7,.08,'#2f383e');if(k.n===2&&!i)f.paño(u+1.42,u+1.58,4.3,5.9,B,.12)}
  if(i){f.paño(W-5.4,W-3.2,-.2,3.3,'#1d1f22',.1);f.paño(W-6.4,W-2.2,5.9,H+1.1,B,.16);f.caja(W-6.6,.2,.6,.7,3.3,H+1.4,B);f.caja(W-2,.2,.6,.7,3.3,H+1.4,B)}
  yield
 }
 // Puente sobre el pasaje, con sus tres remates negros.
 const f=cara(k,alas[0][0],alas[1][1],[-9232,15170],y),a=20.8,b=28.4;f.caja((a+b)/2,-3,b-a,6,3.9,7.9,B);f.paño(a,b,6.4,7.7,N,.05)
 if(k.n){for(let i=0;i<3;i++){const u=a+.6+i*2.3;f.logo(u+1,6.5,1,()=>[[ '#9fb0b8',[[-.75,0],[.75,0],[0,.95]],0]],.08)}for(let u=a+1;u<b-1;u+=2.2)f.vidrio(u,u+1.2,4.4,5.8,.06,'#2f383e')}
 yield
}
function* paneles(k){
 // Oficinas de tres pisos revestidas en láminas grises y café.
 const p=[[-9278.7,15218],[-9294.7,15238],[-9306.6,15253],[-9299,15258.7],[-9287,15243.3],[-9284.2,15245.3],[-9268.7,15225.4]],y=nivel(k,[-9288,15235]),c=[-9288,15240],H=9.4,gris='#7d8084';yield* cuerpo(k,{p,h:H,y,muro:'#8b7767',techo:'#8d8b85',remate:gris,ante:.6})
 const f=cara(k,p[0],p[2],c,y),W=f.W,U=21;f.paño(0,U,H-1.1,H,gris,.12);f.paño(U,W,0,H,'#3a4045',.06)
 if(k.n){
  f.vidrio(0,U,5.9,8.2,.1,'#3a4348');f.paño(0,U,4.9,5.9,'#d8d4ca',.16);f.vidrio(0,U,3,4.9,.1,'#3a4348');f.paño(0,U,2.4,3,'#5d4a3e',.16);for(let u=.4;u<U;u+=3.1)f.paño(u,u+.7,-.4,2.4,'#5d4a3e',.12)
  if(k.n===2)for(let u=0;u<U;u+=2)f.paño(u,u+.12,3,8.2,'#c9c6bd',.18);for(let i=0;i<(k.n===2?6:0);i++)f.caja(1.8+i*3.4,-.4,.9,1,H,H+.35,gris)
  yield
  for(const [u,v,t] of [[21,24.2,1],[24.9,28.3,0],[29.3,31,1],[31.7,33.6,0],[34,36.6,1],[37,38.6,0]].map(q=>q.map((x,i)=>i<2?U+(x-21)*(W-U)/17.6:x)))f.caja((u+v)/2,.25,v-u,.9,-.6,H+(t?.5:.35),t?'#6b4232':'#74777b')
 }
 yield;f.caja(12,-5.5,13,6,H-.6,H+1.6,'#c9a07e','#a9a79f');if(k.n)f.caja(16,-5.2,4,6.8,H-.6,H+1.2,'#54463c');yield
}
function* maxceramica(k){
 const A='#bd8c33',Z='#26347c',p=[[-9523.2,15291.4],[-9498.8,15284],[-9488.3,15280.7],[-9485.6,15301.5],[-9492.1,15309.1],[-9508.2,15329.1],[-9513.3,15328.5]],y=nivel(k,[-9512,15322]),c=[-9503,15302],H=7.4
 yield* cuerpo(k,{p,h:H,y,muro:A,mat:LAD,techo:'#c9c6bd',ante:.6})
 // Esquina alta con la vitrina y el portal azul sobre la Calle 52.
 const f=cara(k,p[0],p[6],c,y),W=f.W;f.caja(W-4.2,-3.6,8.6,7.4,-1,10.2,A,A,LAD);f.logo(W/2-4,5.4,1.08,logoMaxceramica,.12)
 if(k.n){vidriera(k,f,W-14.5,W-1.4,.2,4,4.3,0,.24);f.paño(W-14.9,W-14.5,.2,4.2,Z,.26);f.paño(W-14.9,W-1.2,4,4.25,Z,.26);f.paño(1.2,5,-.4,3.6,Z,.12);if(k.n===2)f.paño(W/2-9,W/2+5,4.25,4.95,'#e9e6df',.14)
  if(k.n===2)for(const [i,q] of ['#26347c','#c9a53a','#8c8f92','#c4473a','#8c8f92','#1f2326'].entries())f.paño(W/2-8.7+i*2.3,W/2-7+i*2.3,4.4,4.8,q,.16)}
 yield
 const g=cara(k,p[6],p[5],c,y);g.paño(0,g.W,-.4,5.6,Z,.3);const h=cara(k,p[5],p[4],c,y);if(k.n){h.paño(.2,3,-.4,5.6,Z,.2);h.logo(8.6,7.9-1.6,.8,logoMaxceramica,.12);for(const u of [7,14])h.paño(u,u+4,-.4,3.8,Z,.12)}
 // Nave de la Calle 53, escalonada, y la esquina roja de Socoda.
 const m=[[-9502.6,15270.7],[-9477.9,15262.8],[-9474.1,15276.2],[-9498.8,15284]],o=nivel(k,m[2]);yield* cuerpo(k,{p:m,h:7.6,y:o,muro:A,mat:LAD,techo:'#c9c6bd',ante:.6});const n=cara(k,m[2],m[1],centro(m),o)
 if(k.n){n.caja(n.W*.45,-.4,n.W*.55,.8,7.5,8.6,A,A,LAD);n.paño(n.W-5.4,n.W-.8,-.5,4.6,Z,.12);n.logo(n.W*.42,5.8,.78,logoMaxceramica,.14);if(k.n===2)for(let q=.2;q<4.5;q+=.45)n.paño(n.W-5.2,n.W-1,q,q+.06,'#1c2760',.16)}yield
 const r=[[-9480.9,15278.3],[-9474.1,15276.2],[-9472.7,15284.6],[-9476.7,15291.9],[-9485.6,15301.5],[-9488.3,15280.7]],R='#c02c33';yield* cuerpo(k,{p:r,h:9.4,y:o,muro:R,techo:'#a9a79f',ante:.6})
 for(const [a,b,e,u] of [[r[2],r[1],.95,.5],[r[3],r[2],.95,.5]]){const t=cara(k,a,b,centro(r),o);t.paño(0,t.W,4.1,6.1,'#8f7f86',.14);t.logo(t.W*u,4.7,e,logoSocoda,.18);if(k.n===2){for(let q=6.5;q<9;q+=.35)t.paño(.3,t.W-.3,q,q+.12,'#8d1d24',.08);t.paño(t.W*.35,t.W*.6,-.4,2.6,'#8d1d24',.06)}yield}
}
function* ferreterias(k){
 // Bodegas de la Carrera 7 frente a la estación León XIII, desde la Calle 48.
 const K=[-9573.4,15424.2],F=[-9609.8,15475.8],e=borde(K,F),P=(u,s)=>[K[0]+e.ux*u+e.uz*-s,K[1]+e.uz*u+e.ux*s],q=(a,b,d)=>[P(a,0),P(b,0),P(b,d),P(a,d)]
 const L=[[0,9.7,12,6.4,'#d9562c'],[9.7,15,12,6.1,'#e4e2dc'],[15,19.6,12,5.8,'#d9562c'],[19.6,32.6,11,7.4,'#3c7a34'],[32.6,41.5,11,7.2,'#3a3b3e'],[41.5,63,20,6.6,'#2d2f33']]
 for(const [i,[a,b,d,h,c]] of L.entries()){
  const p=q(a,b,d),m=centro(p),y=nivel(k,P((a+b)/2,0)),g=cara(k,p[1],p[0],m,y),W=g.W,X=u=>W-u // u desde la Calle 48
  yield* cuerpo(k,{p,h,y,muro:c,techo:'#a9a79f',ante:.4});if(!k.n)continue
  const porton=(u,v,H,col)=>{g.paño(X(v),X(u),-.4,H,col,.08);if(k.n===2){for(let s=X(v)+.4;s<X(u);s+=.75)g.paño(s,s+.07,-.4,H,'#8e2a1c',.1);g.paño(X(v)+.2,X(u)-.2,H-.75,H-.2,'#2b2522',.12)}}
  if(i===0){porton(3.6,8.9,4.5,'#c93a22');porton(.4,2.2,4.5,'#c93a22');g.paño(X(9.3),X(.3),5,6.2,'#d8c23a',.14);if(k.n===2)g.logo(X(5.2),5.3,1,()=>palabra('TECHOS Y PUERTAS EN PVC','#23366e',{w:.2,h:.5,g:.08,r:.06,aire:.03}),.18)}
  if(i===1){porton(1.5,5.1,4.4,'#bf2f2a');g.paño(0,W,4.75,5.9,'#c3262c',.14);g.paño(W-1.5,W,4.75,5.9,'#2a4fa0',.16);if(k.n===2)g.logo(W/2-.2,5.05,1,()=>palabra('SAPOLIN','#f2f0ec',{w:.32,h:.5,g:.1,r:.09,aire:.04}),.18)}
  if(i===2){porton(.5,3.6,4.4,'#d2482a');g.paño(.2,W-.2,4.8,5.6,'#d2a83a',.14)}
  if(i===3){dosAguas(k,[P(a,0),P(b,0),P(b,d),P(a,d)],y+h,1.5,'#7d7f78',{muro:'#3c7a34',alero:.3});g.paño(X(12),X(8),-.4,3.6,'#2c5a78',.08);g.paño(X(6),X(3),-.4,3.6,'#2f4f2b',.08);g.vidrio(X(5.5),X(3.2),5,6.2,.08,'#3c4a3a');g.paño(X(9),X(4),3.9,4.7,'#c8b24a',.14)}
  if(i===4){g.paño(0,W,3.9,7.2,'#a7a6a1',.35);vidriera(k,g,1.2,W-1.2,4.9,6.1,1.6,0,.42);for(const u of [2.2,4.8,7.2]){g.vidrio(u-.8,u+.8,2.3,3.4,.06,'#59646a');g.vidrio(u-.8,u+.8,.6,1.7,.06,'#59646a')}}
  if(i===5){
   // Fábrica de furgones: cubierta de cañón, mural y portón gris.
   boveda(k,[P(a+3.6,-.06),P(a+3.6,d),P(b-.5,d),P(b-.5,-.06)],y+h-.4,2.7,'#8c9196','#44474c');g.paño(X(3.4),X(.3),-.4,5.4,'#a9adad',.08);g.paño(X(21),X(4),.3,4.7,'#8fb4c6',.06);if(k.n===2){const onda=(u0,u1,h,c,w,f,z)=>g.logo(0,0,1,()=>cinta(Array.from({length:13},(_,j)=>[X(u1)+(u1-u0)*j/12,h+.42*sin(j*.95+f)]),w).map(q=>[c,q,0]),z)
    // Mural sin letras: cintas de color que ondean y un robot.
    onda(4.6,20.4,1.15,'#33363d',.95,0,.08);onda(4.6,20.4,1.2,'#d9a9a4',.7,0,.084);onda(5,17,2.35,'#33363d',.9,2.1,.088);onda(5,17,2.4,'#e3cf8e',.66,2.1,.092);onda(8,20.4,3.5,'#c98f92',.5,4,.096)
    for(const [u0,h0,w,h1,c] of [[6.9,.9,2.3,2.2,'#33363d'],[7.1,1.1,1.9,1.8,'#56737f'],[7.4,3,1.3,1.1,'#33363d'],[7.5,3.1,1.1,.9,'#7f98a3'],[7.65,3.4,.3,.3,'#f0ece0'],[8.15,3.4,.3,.3,'#f0ece0'],[7.5,1.5,1.1,.5,'#e3cf8e']])g.paño(X(u0+w),X(u0),h0,h0+h1,c,.1+h0*.002+(c==='#33363d'?0:.006))
   g.paño(X(15),X(4.4),5,6.3,'#e9e6de',.16);g.logo(X(9.7),5.35,1,()=>palabra('FABRICA DE FURGONES','#2b3f8f',{w:.28,h:.6,g:.1,r:.08,aire:.04}),.2)}
  }
  yield
 }
 // Valla alta sobre su mástil blanco, detrás del local de pinturas.
 const o=P(12.3,6),y=k.altura(...o);k.rod(o,o,y,y+15.5,.42,'#e4e5e3');const v=cuadro(o,borde([0,0],[.55,.83]),11,.5);caja(k,v,y+15,4.6,'#5f4a8a','#77797b');if(k.n)for(const [i,j] of [[0,1],[2,3]]){const f=cara(k,v[i],v[j],o,y+15);f.paño(.3,10.7,.3,4.3,'#54408a',.04);f.paño(6,10.4,1.4,3.2,'#e6b62e',.06)}yield
}

const T9=[-9640.5,16166.3],punto=([x,z],g,w=2.9)=>[x,z,w,.8,g]
const sitios=[
 {id:2999400320,p:[[-9072.8,14910.7],[-9086,14928.4],[-9076.6,14938.2],[-9061.3,14918.6]],pisos:2,dibuja:camara},
 {id:2999400321,en:[-9240,15166],p:[[-9227,15144.2],[-9239.6,15161],[-9230.8,15167.5],[-9218.2,15150.8]],pisos:2,mas:[[2999400322,2,[[-9243.8,15166.6],[-9256.4,15183.4],[-9247.6,15190],[-9235,15173.2]]]],dibuja:blanco},
 {id:2999400323,p:[[-9278.7,15218],[-9294.7,15238],[-9306.6,15253],[-9299,15258.7],[-9287,15243.3],[-9284.2,15245.3],[-9268.7,15225.4]],pisos:3,quita:[[[-9280,15216],[-9308,15252],[-9299,15260],[-9286,15247],[-9266,15225]]],dibuja:paneles},
 {id:2999400324,p:[[-9523.2,15291.4],[-9498.8,15284],[-9488.3,15280.7],[-9485.6,15301.5],[-9492.1,15309.1],[-9508.2,15329.1],[-9513.3,15328.5]],pisos:2,mas:[[2999400325,2,[[-9502.6,15270.7],[-9477.9,15262.8],[-9474.1,15276.2],[-9498.8,15284]]],[2999400326,3,[[-9480.9,15278.3],[-9474.1,15276.2],[-9472.7,15284.6],[-9476.7,15291.9],[-9485.6,15301.5],[-9488.3,15280.7]]]],dibuja:maxceramica},
 (()=>{const K=[-9573.4,15424.2],e=borde(K,[-9609.8,15475.8]),P=(u,s)=>[K[0]+e.ux*u-e.uz*s,K[1]+e.uz*u+e.ux*s];return {id:2999400327,en:P(20,6),p:[P(0,0),P(19.6,0),P(19.6,12),P(0,12)],pisos:2,mas:[[2999400328,2,[P(19.6,0),P(41.5,0),P(41.5,11),P(19.6,11)]],[2999400329,2,[P(41.5,0),P(63,0),P(63,20),P(41.5,20)]]],quita:[[P(-1,-1),P(63.2,-1),P(63.2,21),P(43,21),P(43,13),P(-1,13)]],dibuja:ferreterias}})(),
 {id:2999400330,en:[-10450,15998],p:[[-10424.2,16003],[-10471.6,16007.4],[-10471.6,16011],[-10424,16007]],pisos:1,quita:[[[-10420,15998],[-10473,16004],[-10473,16013],[-10420,16009]],Q.texaco],muros:[...muroIslas(Q.texaco,8),punto([-10422.5,15990.6],1.35)],dibuja:texaco},
 {id:2999400331,en:[-10060,16290],p:[[-10063.2,16265.8],[-10049.9,16274.7],[-10046.4,16269.5],[-10059.7,16260.6]],pisos:1,quita:[[[-10063.2,16265.8],[-10049.9,16274.7],[-10046.4,16269.5],[-10059.7,16260.6]],[[-10082,16282],[-10073,16270],[-10040,16298],[-10052,16312]]],muros:[...muroIslas(Q.sur,7.4),punto([-10082.8,16281.6],.64)],dibuja:petroSur},
 {id:2999400332,en:[-10285,16355],p:[[-10292.1,16337.3],[-10285.8,16328.8],[-10281.9,16332],[-10288.1,16340.4]],pisos:2,mas:[[2999400333,1,[[-10299.8,16346.8],[-10294.6,16339.8],[-10289.2,16343.6],[-10295,16350.6]]],[2999400334,1,[[-10301.6,16395],[-10298.8,16387.2],[-10286.6,16391.4],[-10289.4,16399.2]]]],quita:[[[-10299,16373],[-10273,16336],[-10265,16343],[-10290,16379]],[[-10304,16395],[-10298,16379],[-10284,16385],[-10290,16400]],[[-10286,16331],[-10280,16331],[-10286,16342],[-10294,16338]],[[-10301,16347],[-10294.6,16339],[-10288,16342],[-10295,16352]]],muros:[...muroIslas(Q.norte,7.5),...muroIslas(Q.vanti,9),punto([-10274.6,16363.5],.64)],dibuja:petroNorte},
 {id:2999400335,en:[-9450,15469],p:[[-9432.5,15468.9],[-9425.4,15474],[-9437.9,15492.1],[-9443.7,15487.8]],pisos:1,mas:[[2999400336,1,[[-9433.3,15438.6],[-9418.7,15448.7],[-9424,15456.4],[-9438.6,15446.2]]],[2999400337,1,[[-9444.3,15501.8],[-9445.9,15504],[-9467.6,15489.8],[-9465.9,15487.4]]]],quita:[Q.octano,[[-9437,15465],[-9424,15474],[-9438,15494],[-9449,15486]],[[-9433.3,15438.6],[-9418.7,15448.7],[-9424,15456.4],[-9438.6,15446.2]],[[-9443,15501],[-9446,15505],[-9469,15490],[-9466,15486]]],muros:[...muroIslas(Q.octano,8.5),punto([-9476.6,15450.4],.64)],concreto:[[-9512,15486],[-9464,15418],[-9398,15462],[-9420,15522]],dibuja:octano},
 {id:2999400338,en:[-10463,16832],quita:[[[-10482,16823.7],[-10448.6,16848.1],[-10441,16841],[-10476,16815]]],muros:[...muroIslas(Q.unisur,8.3),punto([-10493,16846],.64)],dibuja:unisur},
 {id:2999400339,en:[-9657,16173],quita:[Q.terpel],muros:[...muroIslas(Q.terpel,7.5),punto(T9,.92)],dibuja:terpel}
]
export const {celdas,prepararCelda,sustituye,arboladoOnce,murosInstitucionales,dibujar}=vida({nombre:'soachaVidaAvenidas',sitios})
export {sitios}
