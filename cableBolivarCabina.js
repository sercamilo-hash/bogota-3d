// Cabina del TransMiCable (CWA Omega IV de diez puestos): cuerpo en barril con vidrio oscuro, cantos rojos, puertas negras
// que corren hacia los lados, dos bancas de listones de madera frente a frente y paneles solares en el techo. Mirada en fotos
// públicas; ninguna entra al juego. Origen en el centro del piso; x hacia adelante y la puerta a la derecha (z positivo).
import {palabra} from './salitreBTrazos.js'
import {emblema} from './cableBolivarEstaciones.js'
const {cos,sin,PI,max,min}=Math
const M='calMonserrate',NEGRO='#1a1d20',ROJO='#c32a2c',MADERA=['#a5612d','#96562a','#b06a33'],LAMINA='#7f8587'
// Nivel: [y, medio largo, medio ancho]. El barril es más ancho a la altura de los puestos.
const NIVELES=[[-.2,.84,.78],[.02,.99,.93],[.52,1.1,1],[1,1.13,1.03],[1.5,1.09,1.01],[1.92,.97,.93],[2.13,.84,.83]],CANTO=.15
const caras=(b,m)=>{
 const c=(co,p,g=0)=>b.face(m,p,co,m===M?p.flatMap(()=>[g,0]):[0,0,1,0,1,1,0,1].slice(0,p.length*2))
 const caja=(co,x0,x1,y0,y1,z0,z1,g=0)=>{
  c(co,[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],g);c(co,[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],g)
  c(co,[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],g);c(co,[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]],g)
  c(co,[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],g);c(co,[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],g)
 }
 return {c,caja}
}
const en=y=>{let i=1;while(i<NIVELES.length-1&&NIVELES[i][0]<y)i++;const [a,b,c]=NIVELES[i-1],[d,e,f]=NIVELES[i],t=(y-a)/(d-a);return [b+(e-b)*t,c+(f-c)*t]}
// Tira entre dos alturas de una de las cuatro caras: frente (x) o costado (z), de u0 a u1 (fracción o metros desde el canto).
const frente=(s,y,z,o=0)=>{const [X]=en(y);return [s*(X+o),y,z]}
const costado=(s,y,x,o=0)=>{const [,Z]=en(y);return [x,y,s*(Z+o)]}
const anchoF=y=>en(y)[1]-CANTO,anchoC=y=>en(y)[0]-CANTO
const cortes=(y0,y1)=>[y0,...NIVELES.map(n=>n[0]).filter(y=>y>y0+.01&&y<y1-.01),y1]
function paño(c,co,cara,s,y0,y1,a,b,g=0,o=0){
 const l=cortes(y0,y1),f=(v,y)=>typeof v==='function'?v(y):v
 for(let i=1;i<l.length;i++){const p=[cara(s,l[i-1],f(a,l[i-1]),o),cara(s,l[i-1],f(b,l[i-1]),o),cara(s,l[i],f(b,l[i]),o),cara(s,l[i],f(a,l[i]),o)];c(co,p,g)}
}
const menos=f=>y=>-f(y)
export function cabina(b,n){
 const {c,caja}=caras(b,M),g=.5
 if(!n){
  // De lejos: volumen oscuro con los cuatro cantos rojos.
  const l=[-.2,1,2.13]
  for(let i=1;i<3;i++){const y=l[i-1],Y=l[i],co=i>1?'#242c31':NEGRO
   for(const s of [-1,1]){c(co,[frente(s,y,-anchoF(y)),frente(s,y,anchoF(y)),frente(s,Y,anchoF(Y)),frente(s,Y,-anchoF(Y))],i>1?.35:.1);c(co,[costado(s,y,-anchoC(y)),costado(s,y,anchoC(y)),costado(s,Y,anchoC(Y)),costado(s,Y,-anchoC(Y))],i>1?.35:.1)
    for(const q of [-1,1])c(ROJO,[frente(s,y,q*anchoF(y)),costado(q,y,s*anchoC(y)),costado(q,Y,s*anchoC(Y)),frente(s,Y,q*anchoF(Y))],.2)}}
  const [X,Z]=en(2.13);c('#2c3134',[[-X,2.13,Z],[X,2.13,Z],[X,2.13,-Z],[-X,2.13,-Z]]);c(NEGRO,[[-.84,-.2,-.78],[.84,-.2,-.78],[.84,-.2,.78],[-.84,-.2,.78]])
  b.rod(M,'#8d9294',[0,2.13,0],[0,3.4,0],.05,.05,4);return
 }
 // Cantos rojos, dobles: se ven por fuera y por dentro.
 for(const s of [-1,1])for(const q of [-1,1]){const l=cortes(-.2,2.13);for(let i=1;i<l.length;i++){const y=l[i-1],Y=l[i],f=(y,o)=>frente(s,y,q*(anchoF(y)-.05),o),k=(y,o)=>costado(q,y,s*(anchoC(y)-(q>0?0:.05)),o);const A=[frente(s,y,q*anchoF(y),.02),costado(q,y,s*anchoC(y),.02),costado(q,Y,s*anchoC(Y),.02),frente(s,Y,q*anchoF(Y),.02)];c(ROJO,A,g);c(ROJO,[f(y,.012),A[0],A[3],f(Y,.012)],g);if(q<0)c(ROJO,[k(y,.012),A[1],A[2],k(Y,.012)],g)}
  // Defensa negra a media altura.
  const p=frente(s,1.02,q*(anchoF(1.02)+.05),.045);caja(NEGRO,p[0]-.03,p[0]+.03,.82,1.22,p[2]-.055,p[2]+.055)}
 for(const s of [-1,1]){
  // Frente y espalda: base negra con el nombre, y marcos del vidrio.
  paño(c,NEGRO,frente,s,-.2,.74,menos(anchoF),anchoF,.15);paño(c,'#3a4044',frente,s,.03,.42,menos(anchoF),anchoF,g,-.03)
  paño(c,NEGRO,frente,s,1.9,2.13,menos(anchoF),anchoF,.15)
  if(n===2){
   const lamina=(q,co,d)=>c(co,q.map(([u,v])=>frente(s,v,-s*u,.02+d*.02)),1.5)
   emblema(lamina,-.67,.47,.21,'#f3f2ee',.4);palabra(lamina,'TransMiCable',{x:-.5,y:.49,alto:.19,peso:.19,color:'#f3f2ee',d:.4,izq:true})
  }
 }
 // Costado sin puerta: base, larguero y dos montantes.
 paño(c,NEGRO,costado,-1,-.2,.5,menos(anchoC),anchoC,.15);paño(c,NEGRO,costado,-1,1.9,2.13,menos(anchoC),anchoC,.15)
 for(const x of [-.32,.32])paño(c,NEGRO,costado,-1,.5,1.9,x-.03,x+.03,.2,.008)
 paño(c,NEGRO,costado,-1,1.12,1.18,menos(anchoC),anchoC,.2,.008)
 // Costado de la puerta: umbral, dintel con su riel y marcos.
 paño(c,NEGRO,costado,1,-.2,.02,menos(anchoC),anchoC,.15);paño(c,NEGRO,costado,1,1.94,2.13,menos(anchoC),anchoC,.15);caja('#3a4044',-1.32,1.32,2,2.06,1,1.05)
 for(const s of [-1,1])paño(c,NEGRO,costado,1,.02,1.94,y=>s*anchoC(y),s*.76,.2)
 caja(LAMINA,-.74,.74,-.05,.004,.86,1.1,g)
 // Piso de lámina, cielo con su lámpara, y fondo.
 c(LAMINA,[[-.98,.006,.92],[.98,.006,.92],[.98,.006,-.92],[-.98,.006,-.92]],.9);c('#d6d4cc',[[-.93,1.98,-.9],[.93,1.98,-.9],[.93,1.98,.9],[-.93,1.98,.9]],1.3);c('#ffffff',[[-.5,1.972,-.06],[.5,1.972,-.06],[.5,1.972,.06],[-.5,1.972,.06]],7)
 c(NEGRO,[[-.84,-.2,-.78],[.84,-.2,-.78],[.84,-.2,.78],[-.84,-.2,.78]])
 // Bancas de listones.
 for(const s of [-1,1]){
  for(let i=0;i<4;i++){const x=s*(.93-.105*i),q=s*.088,co=MADERA[i%3];c(co,[[x,.46,-.82],[x-q,.46,-.82],[x-q,.46,.8],[x,.46,.8]],.9);if(i===3)c('#7d4620',[[x-q,.425,-.82],[x-q,.425,.8],[x-q,.46,.8],[x-q,.46,-.82]],.8)}
  for(let i=0;i<4;i++){const y=.54+.105*i,x=s*(1.02+.02*i);c(MADERA[(i+1)%3],[[x,y,-.8],[x,y,.8],[x+s*.012,y+.088,.8],[x+s*.012,y+.088,-.8]],.9)}
  for(const z of [-.6,.6])caja(NEGRO,min(s*.54,s*1.02),max(s*.54,s*1.02),.39,.425,z-.02,z+.02,.4)
 }
 b.rod(M,'#b9bdbe',[-.72,1.86,-.5],[.72,1.86,-.5],.016,.016,4)
 // Techo, paneles solares, soporte y brazo hasta la pinza.
 const [X,Z]=en(2.13);c('#2c3134',[[-X,2.13,Z],[X,2.13,Z],[X,2.13,-Z],[-X,2.13,-Z]],.2)
 for(const s of [-1,1]){const x=s*.34,x1=s*.98;c('#1b2740',[[x,2.44,-.52],[x1,2.17,-.52],[x1,2.17,.52],[x,2.44,.52]],.5);if(n===2)for(const z of [-.26,0,.26])c('#8f9aa5',[[x,2.444,z-.006],[x1,2.174,z-.006],[x1,2.174,z+.006],[x,2.444,z+.006]],.5)}
 caja('#b7bcbd',-.6,.6,2.13,2.26,-.13,.13,.6);for(const x of [-.5,.5])b.rod(M,'#8d9294',[x,2.2,0],[x,2.36,0],.055,.055,6)
 b.rod(M,'#b7bcbd',[0,2.26,0],[0,2.86,-.24],.06,.055,6);b.rod(M,'#b7bcbd',[0,2.86,-.24],[0,3.34,0],.055,.05,6);caja('#596064',-.42,.42,3.3,3.52,-.1,.1,.4)
}
// Vidrio de la cabina: frente, espalda y costado cerrado.
export function vidrios(b,m){
 const {c}=caras(b,m)
 for(const s of [-1,1])paño(c,'#161d22',frente,s,.74,1.9,menos(anchoF),anchoF)
 paño(c,'#161d22',costado,-1,.5,1.9,menos(anchoC),anchoC)
}
// Una hoja de la puerta: marco negro con peldaños, siguiendo el barril. Corre hacia atrás o hacia adelante.
const HOJA=.37
export function hoja(b){
 const {c}=caras(b,M),p=(y0,y1,a,d,o=.035)=>paño(c,NEGRO,costado,1,y0,y1,a,d,.25,o)
 p(-.12,.12,-HOJA,HOJA);p(1.86,2.02,-HOJA,HOJA);for(const s of [-1,1])p(.12,1.86,s*HOJA,s*(HOJA-.055))
 for(const y of [.5,.9,1.3,1.62])p(y,y+.035,-HOJA,HOJA,.045)
}
export function vidrioHoja(b,m){const {c}=caras(b,m);paño(c,'#161d22',costado,1,.12,1.86,-HOJA+.05,HOJA-.05,0,.03)}
// Pasajeros adultos sentados: [banca (1 adelante, −1 atrás), z, saco, pantalón, pelo, piel, morral].
const PASAJE=[
 [[1,-.5,'#2f3c55','#23262c','#1d1712','#b98362'],[-1,.42,'#7b2f35','#33415a','#2a1c14','#a87252',1],[-1,-.34,'#4d5a45','#2b2d33','#5d5a56','#c4916f']],
 [[1,.3,'#30343a','#4a5d7c','#19140f','#a06b4b',1],[-1,-.1,'#a58a5c','#26282d','#2b1d15','#c79675']],
 [[1,-.1,'#8a8f94','#2a2f3c','#241a13','#b58060'],[1,.55,'#3f6470','#22252b','#6a665f','#c08b69'],[-1,.1,'#5b3550','#3a4049','#17120e','#9c6a4c',1],[-1,-.6,'#22262d','#53607a','#201711','#bb8666']]
]
export const VARIANTES=PASAJE.length
export function pasajeros(b,v){
 const {caja}=caras(b,M),r=(co,a,d,p,q=p,l=6)=>b.rod(M,co,a,d,p,q,l)
 for(const [s,z,saco,pant,pelo,piel,morral] of PASAJE[v]){
  const x=s*.82,f=-s,P=(u,y,w)=>[x+f*u,y,z+w] // u: hacia donde mira
  r(saco,P(-.02,.5,0),P(-.07,.84,0),.155,.185,7);r(saco,P(-.07,.84,0),P(-.06,1,0),.185,.075,7);r(piel,P(-.05,.98,0),P(-.03,1.09,0),.052,.05,5)
  // Cabeza en tres tramos y pelo.
  r(piel,P(0,1.05,0),P(0,1.12,0),.055,.09,7);r(piel,P(0,1.12,0),P(-.005,1.24,0),.09,.093,7);r(pelo,P(-.022,1.225,0),P(-.022,1.29,0),.1,.08,7);r(pelo,P(-.022,1.29,0),P(-.02,1.325,0),.08,.01,7);r(pelo,P(-.045,1.09,0),P(-.045,1.235,0),.066,.075,6)
  for(const w of [-1,1]){
   r(saco,P(-.06,.93,w*.17),P(.03,.68,w*.225),.058,.05);r(saco,P(.03,.68,w*.225),P(.25,.6,w*.11),.048,.038);r(piel,P(.25,.6,w*.11),P(.32,.585,w*.08),.034,.026,5)
   r(pant,P(-.03,.535,w*.09),P(.42,.52,w*.12),.085,.065);r(pant,P(.42,.52,w*.12),P(.4,.1,w*.12),.062,.045);const [X,,Z]=P(.45,0,w*.12);caja('#1c1c1f',X-.12,X+.12,.012,.09,Z-.045,Z+.045)
  }
  if(morral){const [X,,Z]=P(.2,0,0);caja('#2d3440',X-.09,X+.09,.6,.9,Z-.15,Z+.15)}
 }
}
