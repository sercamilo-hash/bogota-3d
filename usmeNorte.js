// Norte de Usme: colegios Paulo Freire, La Salle, San Agustín y jardín de La Aurora, iglesias de Diana Turbay y
// Libertadores, y la ladrillera del borde de la Caracas. Plantas de la aérea y de Catastro; lo que no se ve desde
// la calle va sobrio.
import {registro,redondo} from './hitosOccidentePiezas.js'
import {marco,NORTE,BRI,CON,VIDRIO,casa,cotaDe,pabellon,cubierta,hondo,canchaPintada,postesCancha,camino,lados} from './usmeNortePiezas.js'
import {altura} from './relieve.js'
const {max,min,round,ceil,cos,sin,PI,hypot}=Math
const AZUL='#2f55a8',AZULC='#3d66bb',LADRILLO='#a65f42',PLACA='#bfbcb2',BLANCO='#e8e8e4'

// ---------- Colegio Paulo Freire ----------
// Cuatro naves de aulas y una fila de cuatro bloques sobre la carrera, todas bajo teja azul, con placas de concreto entre ellas.
const PF=NORTE(978,17437)
const aulasPF={H:7.4,pisos:2,muro:LADRILLO,pilastra:'#b9b6ac',teja:AZUL,clara:AZULC,sube:.09,alero:.35,zocalo:'#aeaca3'}
const bloque=o=>(k,c)=>pabellon(k,c,{...aulasPF,...o})
const placa=(k,c)=>pabellon(k,c,{H:3.5,pisos:1,mat:CON,muro:'#bdbab0',plana:'#b4b2a9',vano:3.6})
const portadaPF=function*(k,c){
 yield* pabellon(k,c,{...aulasPF,H:8.4,clara:'#d9dde0'})
 // Nombre sobre el costado de la carrera.
 if(k.n){const f=k.cara([c[0],c[2]],[c[0],c[3]]);f.pa(CON,'#cfccc2',9,6.6,24,1.4,.24);f.letrero('COLEGIO PAULO FREIRE',21,6.95,.72,.29,'#2c4a86',{romano:false,grueso:.13})}
 yield
}
const paulo=[
 casa('Colegio Paulo Freire',PF,[-31.5,-13,-48.5,-6.7],portadaPF,{predios:[2220013058],celdas:['4_68','4_69']}),
 ...[[-1.7,5],[18.7,33],[37.3,53.7]].map(([a,b],i)=>casa('Paulo Freire bloque '+(i+2),PF,[-31.5,-13,a,b],bloque({}))),
 ...[[-3,7,-6,55.3],[16.3,25.7,-6,55.3],[35.3,45.3,-6,56.7]].map((c,i)=>casa('Paulo Freire nave '+(i+1),PF,c,bloque({}))),
 casa('Paulo Freire nave 4',PF,[24,33.3,-63.7,-7.2],bloque({})),
 casa('Paulo Freire oficinas',PF,[37.7,47.7,-46,-20.7],(k,c)=>pabellon(k,c,{H:3.8,pisos:1,mat:CON,muro:'#d8d6cd',plana:BLANCO})),
 casa('Paulo Freire enlace occidental',PF,[8,16.7,46.7,66.7],placa),
 casa('Paulo Freire enlace oriental',PF,[26.7,35.3,46.7,66.7],placa)
]
// Patio con el ajedrez pintado y las dos canchas del fondo.
function* patioPF(k){
 k.piso(-8.3,19.3,-50,-10.7,'#a9a79e','cement',.2,4);yield
 if(k.n===2)for(let i=0;i<8;i++)for(let j=0;j<8;j++)k.piso(-1+i*1.2,.2+i*1.2,-20.3+j*1.2,-19.1+j*1.2,(i+j)%2?'#e6e4dc':'#3c3f41','solid',.214)
 yield
 k.piso(-30,38,69.6,80,'#ab9488','pavers',.2,4);yield
 for(const u of [8.3,37.2])yield* canchaPintada(k,u,97.5,PI/2,29,15,{base:'#8f9291',llave:'#7f8483',centro:'#a5a7a4',borde:1.2,franja:'#a3a49f'})
 // Carros de los profesores: el lote es de asfalto con su raya.
 k.piso(-26,-10,68.5,96,'#8b8d8d','road',.196,4);if(k.n)for(let i=0;i<9;i++)k.piso(-15.6,-10.4,70+i*2.8,70.1+i*2.8,'#e4e3da','solid',.21);yield
}
// ---------- Colegio La Salle Juan Luis Londoño ----------
// Tres manzanas de aulas de techo blanco alrededor de patios azules, coliseo gris y dos canchas pintadas junto a la carrera.
const LS=marco(1284,17504,.9765,-.2156)
const aulasLS={H:6.4,pisos:2,muro:'#b06a49',pilastra:'#e2ded2',marcos:'#3a64ad',teja:'#eceeee',sube:.1,alero:.4,vano:3.9,banda:'#3a64ad'}
const salon=(k,c)=>pabellon(k,c,aulasLS)
const patio=(k,[a,b,c,d])=>pabellon(k,[a,b,c,d],{H:3.3,pisos:1,mat:'cement',muro:'#4169ae',pilastra:'#36589a',plana:'#3f66ab',marcos:'#d9dee6'})
function* coliseo(k,c){
 yield* pabellon(k,c,{H:9.6,pisos:1,muro:'#b06a49',pilastra:'#cfd3d4',teja:'#a9b4bd',clara:'#bcc6cd',sube:.11,alero:.9,vano:5.6,ciegos:[1,0,1,0],banda:'#3a64ad'})
 if(k.n){const f=k.cara([c[0],c[2]],[c[0],c[3]]);f.pa('solid','#e9e7dd',7,6.7,22,1.7,.24);f.letrero('COLEGIO LA SALLE',18,7.1,.95,.29,'#23478c',{romano:false,grueso:.13})}
 yield
}
const cajasLS=[[12.3,25.4,-43.5,-32.8],[12,25.4,-31.1,-22.8],[26.7,39.6,-46.7,-37],[39.8,55.2,-42.3,-19.9],[26.2,39.6,-25.6,-17.4],[20.9,31.7,-10.4,12.1],[40.8,54.2,-8.2,.8],[40.3,53.4,3.3,12.9],[12.2,24.6,31,39.9],[12.3,24.6,43.1,53.7],[25.5,38.6,27.9,36.6],[39.4,54.2,31.6,55],[25.5,38.7,49,58]]
const patiosLS=[[25.6,39.6,-36.8,-25.8],[31.9,40.2,-7.8,11.5],[24.8,39.2,36.8,48.8]]
const lasalle=[
 casa('Colegio La Salle',LS,[-17.8,3.8,-20,15.9],coliseo,{predios:[2220279323,2220279324,2220279325,2220279326,2220279328,2220279329,2220279330],celdas:['5_68','5_69']}),
 casa('La Salle administración',LS,[-20,2.2,-41.9,-22.9],(k,c)=>pabellon(k,c,{...aulasLS,plana:'#d3d9dd'})),
 ...cajasLS.map((c,i)=>casa('La Salle aulas '+(i+1),LS,c,salon)),
 ...patiosLS.map((c,i)=>casa('La Salle galería '+(i+1),LS,c,patio))
]
const canchasLS=[[-28,47.4,PI/2,26,15.4],[-4,45.6,PI/2,26,14.6]]
function* patiosSalle(k){
 k.piso(-37,-20.6,-21.5,15.9,'#a48577','pavers',.2,4);yield
 yield* canchaPintada(k,...canchasLS[0],{base:'#4666ab',llave:'#e07b39',centro:'#e3bf45',borde:.8,franja:'#c0694c'})
 yield* canchaPintada(k,...canchasLS[1],{base:'#3f7f5c',llave:'#4a7fb0',centro:'#d9c04e',borde:.8,franja:'#b9b7ae'})
 // Plaza de ladrillo del parque vecino, con sus tres ruedos.
 k.piso(-29.5,34,68.6,82,'#a98a7c','pavers',.2,4);yield
 for(const [u,v] of [[-8,75.9],[9.7,74.5],[28,74.8]]){k.pisoLibre(redondo(u,v,5.2,16),'#77787a','cement',.214,4);if(k.n===2)k.pisoLibre(redondo(u,v,1,10),'#c9b45c','solid',.226,4)}
 yield
}
// Jardín infantil de La Aurora: un bloque de cubierta crema y un salón en abanico.
function* abanico(k){
 const N=k.n===2?12:6,R=11.4,B=-3,H=4.1,q=Array.from({length:N+1},(_,i)=>{const t=PI/2+PI*i/N;return [-2.6+6.6*cos(t),103.3+R*sin(t)]})
 k.prisma(q.map(p=>p),B,H,BRI,'#b0714f',null,f=>{f.pa(BRI,'#b0714f',0,B,f.L,H-B);if(k.n&&f.L<8)f.pa('solid','#4a575d',.25,1,f.L-.5,1.9,.05);return true});yield
 const o=[-2.4,103.3];for(let i=0;i<N;i++)k.b.face('solid',[k.P(...q[i+1],H),k.P(...q[i],H),k.P(...o,H+1.5)],i%2?'#d5d1c3':'#c6c2b4')
 yield
}
const jardin=[
 casa('Jardín infantil de La Aurora',LS,[2.2,19.3,87.7,115.2],(k,c)=>pabellon(k,c,{H:4.6,pisos:1,muro:'#b0714f',teja:'#d3cfc2',clara:'#e4e1d6',pilastra:'#c8c4b8'}),{predios:[2220279327]}),
 {...casa('Jardín salón en abanico',LS,[-8.6,-2.6,92.4,114.2],abanico,{cuerpos:{centro:[-8.8,-2.6,98,108.6],norte:[-6.4,-2.6,93.8,98],sur:[-6.4,-2.6,108.6,112.8]}})}
]

// ---------- Colegio San Agustín ----------
// Barras de tres pisos en ladrillo con pilastras y vidrio corrido alrededor de dos patios. Techo claro al norte y azul al sur.
const SA={H:9.9,pisos:3,muro:'#a4613f',pilastra:'#b06c4a',marcos:'#55615e',tono:0x3f5a58,vano:3.9,sube:.1}
const barraSA=(nombre,[x,z,c,s,L,w],o,extra)=>casa(nombre,marco(x,z,c,s),[0,L,-w/2,w/2],(k,q)=>pabellon(k,q,{...SA,...o}),extra)
const claro={teja:'#c3d3d2',clara:'#dbe6e4'},azul={teja:'#2b45a0',clara:'#3a57b4',H:6.8,pisos:2}
const agustin=[
 barraSA('Colegio San Agustín',[518.6,15839.5,.5131,-.8583,46.7,13.6],claro,{predios:[2219362019],celdas:['2_62']}),
 barraSA('San Agustín ala norte',[484.9,15821.4,.4108,-.9117,34,7.6],claro),
 barraSA('San Agustín ala occidental',[490.5,15823.6,.7819,.6235,30.5,10],{...claro,H:9.7}),
 barraSA('San Agustín azul occidental',[525.9,15847.8,.838,.5457,30,9.6],azul),
 barraSA('San Agustín azul sur',[554.4,15863.1,.5095,-.8604,37,10.8],{...azul,H:6.95}),
 barraSA('San Agustín azul oriental',[553.6,15816.3,.8727,.4882,22.8,10.6],{...azul,H:6.6})
]

// ---------- Iglesia Santo Toribio de Mogrovejo ----------
// u corre por la fachada de la Calle 49 Bis Sur; el templo queda hacia v negativo y la torre en la esquina occidental.
const TO=marco(737.9,15793.8,.4201,-.9075),cajaTO=[1.3,31.2,-18.5,-.5]
function* toribio(k){
 const {n}=k,lad='#ad6b47',B=-hondo(k,cajaTO),H=7,[a,b,c]=cajaTO
 for(const [i,[p,q]] of lados(cajaTO).entries()){
  const f=k.cara(p,q),L=f.L
  if(i){f.pa(BRI,lad,0,B,L,H-B);if(n&&i!==2)for(const s of [L*.25,L*.62])f.pa('solid','#2f3b40',s,2,.9,3.6,.04);continue}
  // Ranuras altas a los lados del portón y dos ventanas pequeñas encima.
  const E=16.4,R=[6.8,11.6,20.4,24.4,28.2],V=n===2?R.map(s=>[s,1.1,1.2,4.1]):[]
  f.muro(BRI,lad,B,H,V)
  if(n===2)for(const [s,y,w,h] of V){f.pa('solid','#26333a',s,y,w,h,-.22);f.vano(BRI,'#8d5538',s,y,w,h,.22);for(let j=1;j<4;j++)f.pa('solid','#6d5a49',s,y+h*j/4,w,.06,-.18)}
  else if(n)for(const s of R)f.pa('solid','#26333a',s,1.1,1.2,4.1,.04)
  if(n){
   const [x,,z]=f.Q(E,0,0),y=altura(x,z)-k.base+.17;f.pa('solid','#23272a',E-1.7,y,3.4,3.25-y,.05);for(let j=1;j<4;j++)f.pa('solid','#4b5053',E-1.7+j*.85-.03,y,.06,3.25-y,.09)
   for(const s of [E-1.2,E+.55])f.pa('solid','#26333a',s,4.3,.65,.65,.05)
   f.saliente('cement','#b7b2a6',E-2.1,3.3,4.2,.2,.7)
  }
  f.pa('cement','#c1a98f',0,H-.18,L,.18,.07);yield
 }
 cubierta(k,cajaTO,H,{teja:'#8ea08a',clara:'#a4ad95',sube:.15,alero:.4,muro:lad});yield
 // Torre de ladrillo con sus ranuras y la cruz.
 const T=16,u0=1.4,u1=5.6,v0=-4.9,v1=-.1
 for(const [i,[p,q]] of lados([u0,u1,v0,v1]).entries()){const f=k.cara(p,q);f.pa(BRI,'#a5633f',0,B,f.L,T-B);if(n){f.pa('solid','#2a3136',f.L/2-.35,T-4.4,.7,3,.04);if(i===0||i===3)f.pa('solid','#2a3136',f.L/2-.25,6,.5,3.4,.04)}}
 k.tapa([[u0,v1],[u1,v1],[u1,v0],[u0,v0]],T,'solid','#8c8a82');yield
 k.barra('solid','#33383a',[3.5,-2.1,T-.1],[3.5,-2.1,T+2.6],.08,5);k.barra('solid','#33383a',[2.7,-2.1,T+1.8],[4.3,-2.1,T+1.8],.08,5);yield
}

// ---------- Parroquia Santa Catalina Labouré ----------
// Muro crema con ventanas redondas de aro rojo sobre la diagonal, zócalo y remate rojos, dos bóvedas blancas.
const CA=marco(3741.8,15904.6,.9925,.1223),cajaCA=[.1,21.3,-21,0]
function* catalina(k){
 const {n}=k,B=-hondo(k,cajaCA),H=5.6,cr='#d9d2c0',ro='#9c3a35'
 const ojo=(f,s,y,r)=>{const N=n===2?14:8,a=(R,d,c)=>{const q=Array.from({length:N},(_,i)=>f.Q(s+R*cos(i*2*PI/N),y+R*sin(i*2*PI/N),d));for(let i=1;i<N-1;i++)k.b.face('solid',[q[0],q[i],q[i+1]],c)};a(r+.13,.05,ro);a(r,.08,'#39454a');if(n===2){f.pa('solid','#8d9494',s-r,y-.03,2*r,.06,.1);f.pa('solid','#8d9494',s-.03,y-r,.06,2*r,.1)}}
 for(const [i,[p,q]] of lados(cajaCA).entries()){
  const f=k.cara(p,q),L=f.L,calle=i===0||i===3
  f.pa('cement',cr,0,B,L,H-B);if(!calle||!n)continue
  const g=s=>{const [x,,z]=f.Q(s,0,0);return altura(x,z)-k.base}
  // El zócalo baja con la calle.
  for(let j=0,N=n===2?8:4;j<N;j++){const p=L*j/N,q=L*(j+1)/N;k.b.face('cement',[f.Q(p,g(p)-.4,.04),f.Q(q,g(q)-.4,.04),f.Q(q,g(q)+.75,.04),f.Q(p,g(p)+.75,.04)],ro)}
  f.saliente('cement',ro,-.05,H-.05,L+.1,.22,.12,-.12)
  if(i===3){
   // Portal sobre la calle: arco, dos hojas de madera y la cruz.
   const s=L/2,N=10,y=g(s)+.17;f.pa('solid','#5b3a26',s-1.5,y,3,2.6,.05);for(let j=0;j<N;j++){const t=PI*j/N,e=PI*(j+1)/N;k.b.face('solid',[f.Q(s,y+2.6,.05),f.Q(s+1.5*cos(t),y+2.6+1.5*sin(t),.05),f.Q(s+1.5*cos(e),y+2.6+1.5*sin(e),.05)],'#6b7f8c')}
   f.pa('solid','#3f291b',s-.03,y,.06,2.6,.08);for(const e of [-6,6])ojo(f,s+e,3,.72)
  }else for(let j=0;j<6;j++)ojo(f,2+j*(L-4)/5,3,.72)
  yield
 }
 // Las dos bóvedas de cubierta, a lo largo de la nave.
 for(const [v,w] of [[-21,10.4],[-10.4,10.2]]){
  const N=n===2?8:n?5:3,Y=j=>H+.1+1.7*sin(PI*j/N),V=j=>v+w*(1-cos(PI*j/N))/2
  for(let j=0;j<N;j++)k.b.face('solid',[k.P(.2,V(j+1),Y(j+1)),k.P(21.8,V(j+1),Y(j+1)),k.P(21.8,V(j),Y(j)),k.P(.2,V(j),Y(j))],j%2?'#e6e6e1':'#efefeb')
  for(const [u,e] of [[.2,1],[21.8,-1]]){const q=Array.from({length:N+1},(_,j)=>k.P(u,V(j),Y(j)));for(let j=1;j<N;j++)k.b.face('solid',e>0?[q[0],q[j],q[j+1]]:[q[0],q[j+1],q[j]],cr)}
 }
 yield
 k.caja('cement',cr,.6,-10.4,.5,3.2,H-.3,3.2);k.barra('solid',ro,[.6,-10.4,H+2.8],[.6,-10.4,H+5],.09,5);k.barra('solid',ro,[.6,-11.2,H+4.3],[.6,-9.6,H+4.3],.09,5);yield
}

// ---------- Ladrillera Santa Fe ----------
// La nave larga del secadero en diagonal y su alero blanco. Los hornos del costado de la Caracas ya son obra de la Ciudadela.
const LA=marco(640,17090,.3477,-.9376),TEJA={teja:'#87847b',clara:'#a3a197'}
const secadero=(k,c)=>pabellon(k,c,{H:5.8,pisos:1,muro:'#9e5b3f',pilastra:'#8f8b80',...TEJA,sube:.16,alero:.8,vano:8.8,tono:0x2b2a27,marcos:'#7d7a70'})
function* alero(k,[a,b,c,d]){
 const H=5.2,N=k.n===2?16:k.n?8:1
 for(let i=0;i<N;i++){const s=a+(b-a)*i/N,e=a+(b-a)*(i+1)/N;k.b.face('solid',[k.P(s,d,H-.9),k.P(e,d,H-.9),k.P(e,c,H),k.P(s,c,H)],i%2?'#e2e3df':'#edeeea');k.b.face('solid',[k.P(s,c,H-.06),k.P(e,c,H-.06),k.P(e,d,H-.96),k.P(s,d,H-.96)],'#b9bab5')}
 yield
 if(k.n)for(let i=0;i<=12;i++){const s=a+.2+(b-a-.4)*i/12;k.barra('solid','#6e6a62',[s,d-.3,-hondo(k,[a,b,c,d])],[s,d-.3,H-.85],.1,5)}
 yield
}
const ladrillera=[
 casa('Ladrillera Santa Fe',LA,[-96.4,81.6,-38,-24.4],secadero,{predios:[2400001000,2400001001],celdas:['2_66','2_67','2_68']}),
 casa('Ladrillera segunda nave',LA,[-96.4,81.6,-24.2,-11.4],secadero),
 {...casa('Ladrillera alero blanco',LA,[-36.3,47.6,-11.3,-1],alero),cuerpos:{}}
]

const suelto=(nombre,m,centro,celdas,arma,muebles=[],libres=[],extra={})=>({nombre,m,predios:[],celda:celdas[0],celdas,cota:()=>altura(...m.p(...centro))+.1,cuerpos:{},arma,muebles,libres,piso:true,...extra})
export const sitios=[
 ...paulo,suelto('Patios de Paulo Freire',PF,[5,-30],['4_69','4_68'],patioPF,[8.3,37.2].flatMap(u=>postesCancha(u,97.5,PI/2,29)),[[-9,20,-51,-10],[-30,46,67,113]]),
 ...lasalle,suelto('Patios de La Salle',LS,[-10,45],['5_69','5_68'],patiosSalle,canchasLS.flatMap(([u,v,g,L])=>postesCancha(u,v,g,L)),[[-38,4,-22,16],[-37,5,31,63],[-30,35,68,83]],{zonas:[[1,[[-38,-50],[60,-50],[62,62],[-38,64]]],[1,[[-34,84],[36,84],[36,118],[-24,118]]]]}),
 ...jardin,...agustin,
 casa('Iglesia Santo Toribio de Mogrovejo',TO,cajaTO,toribio,{predios:[2219681488],cuerpos:{templo:cajaTO,torre:[1.4,5.6,-4.9,-.1]}}),
 casa('Parroquia Santa Catalina Labouré',CA,cajaCA,catalina,{predios:[2222507856]}),
 ...ladrillera
]
const base=registro(sitios)
export const celdasUsmeNorte=[...base.celdasHitos]
export const {sustituye,huellasCentro,murosInstitucionales,arboladoOnce,prepararCelda,dibujar}=base
