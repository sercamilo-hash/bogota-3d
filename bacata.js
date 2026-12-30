import {reflejar} from './metal.js'
import {logoSmartFit,palabra,frase,placa,mover,poner} from './almacenesMarcas.js'
const {round,max,min,hypot,cos,sin,PI}=Math

// BD Bacatá, entre las calles 19 y 20 y al occidente de la Quinta. La torre sur son siete cajas de vidrio separadas por pisos
// hundidos, contra dos cuchillas de concreto; la norte es de concreto, con oficinas de vidrio abajo y apartamentos con balcón
// arriba. Alturas: 216 y 167 m. Despiece contado en fotos de 2016 a 2025; huella del catastro y retiros de OpenStreetMap.
// Metros propios: u crece hacia la Quinta y v hacia la 19. Las cotas salen del andén de la 19 frente a la puerta.
export const PREDIO=2220615188
export const sustituye=(id,sector)=>sector==='7_32'&&id===PREDIO
const ox=1884.45,oz=7949.1,giro=.068
export const mundo=(u,v)=>[ox+u-giro*v,oz+v+giro*u]
const concreto='#99958b',losaClara='#aca89e',junta='#65625b',acero='#5b666a',aluminio='#d3dada',sombra='#2b3235',cubierta='#8a8982'
const vidrioSur='#4a6263',vidrioNorte='#456067',hundido='#22323a',baranda='#8da39f',cuarto='#46565b',piel='#3b504f',esmeril='#9aaca7',vitrina='#3d484b',negro='#191b1d'
const cristal='cristalBacata'
// Clases del vidrio: cada una ocupa 512 unidades de u en las UV y el sombreador la reconoce por ahí.
export const SUR=0,OFICINA=1,BALCON=2,PIEL=3,LOCAL=4,GIMNASIO=5,VIVIENDA=6,FORRO=7,RESTAURANTE=8
const TOPE=14.6,PISO=3.19

// Las torres se midieron con el origen 3 m al occidente del de la base: sobre la Quinta el catastro invade el andén.
export const CORRE=-3

// --- Volúmenes ------------------------------------------------------------------------------------------------------
const S0=43.7,S1=61,ESTE=63.6
export const cajas=[ // piso, techo, borde occidental
 [16.5,42.6,15],[45.2,71.3,24.6],[73.9,100,32.1],[102.6,128.7,37.2],[131.3,157.4,42.4],[160.2,183.4,47.8],[187.2,206.1,53.1]
]
export const ALTO_SUR=216,ALTO_NORTE=167
const N0=-3.4,N1=19,NE=57.2,NO=40.5,medio=4.6
// Gradas del occidente: borde y techo de la mitad norte. La mitad sur sólo tiene dos.
export const gradas=[[32.3,115],[24.1,92.9],[15.9,70.9],[7.7,48.9]]
const gradasSur=[[24.1,92.9],[7.7,48.9]]

// --- Base: huella y puertas -----------------------------------------------------------------------------------------
const PO=-4.5,PN=-4.5,PS=63.4,fondo=v=>55.2+9.4*(v-PN)/(PS-PN)
export const puertaSur=[30.2,37.3],puertaNorte=[21,26.7],garaje=[-3.5,3.7]
const patio={o0:2.2,o1:7.2,e:38.8,n:18.3,s:42.2}
export const huellas=[
 // Costado noroccidental, con la boca del parqueadero entrante.
 [[PO,PN],[garaje[0],PN],[garaje[0],PN+5],[garaje[1],PN+5],[garaje[1],PN],[puertaNorte[0],PN],[puertaNorte[0],patio.n],[patio.o0,patio.n]],
 // Costado oriental y torre: rodea la plazoleta por la Quinta.
 [[puertaNorte[1],PN],[fondo(PN),PN],[fondo(PS),PS],[puertaSur[1],PS],[puertaSur[1],patio.s],[patio.e,patio.s],[patio.e,patio.n],[puertaNorte[1],patio.n]],
 [[9.3,PS],[puertaSur[0],PS],[puertaSur[0],patio.s],[patio.o1,patio.s]],
 // Muro contra los vecinos del occidente.
 [[patio.o0,patio.n],[patio.o0+.3,patio.n],[patio.o1+.3,patio.s],[patio.o1,patio.s]]
]
export const huellasCentro=id=>id===PREDIO?huellas.map(r=>r.map(p=>mundo(...p))):undefined
// Mobiliario del andén: kiosco de anuncios, hidrantes, bolardos y materas de la plazoleta.
const kiosco=[39.8,70.9],hidrantes=[[15.5,71],[66.2,68.6],[53.6,-8.2]]
const materas=[[10.4,24],[10.4,36],[36,23.4],[36,37.2]]
const bolardos=[...[8,10.4,12.8].map(u=>[u,-9.6]),...[-6.2,5.4].map(u=>[u,-6.4])]
export function murosInstitucionales(id,rect){
 if(id!=='7_32')return
 const a=Math.atan(giro),p=(q,w,l=w)=>{const [x,z]=mundo(...q);rect(x,z,w,l,a)}
 p(kiosco,1.5);for(const h of hidrantes)p(h,.4);for(const m of materas)p(m,1.7);for(const c of bolardos)p(c,.22)
}

function taller(b,altura,n){
 const cota=altura(...mundo(34,66)),k={b,n,corre:0};let serie=0
 // Cotas: número, metros sobre el andén de referencia; función, cota absoluta según el terreno.
 const punto=(u,y,v)=>{const [x,z]=mundo(u+k.corre,v);return [x,(typeof y==='function'?y(x,z):cota+y)-altura(x,z),z]}
 // Borde [u,v,du,dv,largo] con el exterior a la izquierda de su avance; `s` sale hacia la calle.
 const en=(e,p,s=0)=>[e[0]+p*e[2]+s*e[3],e[1]+p*e[3]-s*e[2]]
 // A y D: el borde llega hasta la esquina, donde se junta con el de la otra calle.
 const cuatro=(e,a,d,y0,y1,s,t,A=0,D=0)=>[punto(...con(en(e,d+D*s,s),y0)),punto(...con(en(e,a-A*s,s),y0)),punto(...con(en(e,a-A*t,t),y1)),punto(...con(en(e,d+D*t,t),y1))]
 const con=([u,v],y)=>[u,y,v]
 Object.assign(k,{punto,en})
 k.pano=(e,a,d,y0,y1,m,c,s=0,t=s)=>{
  const h=typeof y0==='number'?y0:0,H=typeof y1==='number'?y1:h+2
  b.face(m,cuatro(e,a,d,y0,y1,s,t),c,[d*.35,h*.35,a*.35,h*.35,a*.35,H*.35,d*.35,H*.35])
 }
 k.vidrio=(e,a,d,y0,y1,clase,c,s=0,{mod=1.35,h=PISO,t=s,A=0,D=0}={})=>{
  const m=max(1,round((d-a)/mod)),abajo=typeof y0==='number'?y0:y1-h,f=max(1,round((y1-abajo)/h)),x=512*clase+4+serie*37%420,y=serie++*71%900
  b.face(cristal,cuatro(e,a,d,y0,y1,s,t,A,D),c,[x+m,y,x,y,x,y+f,x+m,y+f])
 }
 k.losa=(p,y,m,c,abajo=false)=>{const q=abajo?p.slice().reverse():p;b.face(m,q.map(([u,v])=>punto(u,y,v)),c,q.flatMap(([u,v])=>[u*.33,v*.33]))}
 k.techo=(u0,v0,u1,v1,y,m,c,abajo=false)=>k.losa([[u0,v0],[u0,v1],[u1,v1],[u1,v0]],y,m,c,abajo)
 // Piso por losas de cinco metros, para que siga el terreno.
 k.piso=(u0,v0,u1,v1,y,m,c)=>{const a=max(1,round((u1-u0)/5)),l=max(1,round((v1-v0)/5));for(let i=0;i<a;i++)for(let j=0;j<l;j++)k.techo(u0+(u1-u0)*i/a,v0+(v1-v0)*j/l,u0+(u1-u0)*(i+1)/a,v0+(v1-v0)*(j+1)/l,y,m,c)}
 k.caja=(u0,v0,u1,v1,y0,y1,m,c)=>{for(const e of caras(u0,v0,u1,v1))k.pano(e,0,e[4],y0,y1,m,c);k.techo(u0,v0,u1,v1,y1,m,c)}
 // Tapa horizontal pegada a un borde, entre dos salidas.
 k.repisa=(e,a,d,y,s,t,m,c,abajo=false)=>k.losa([en(e,a,s),en(e,d,s),en(e,d,t),en(e,a,t)],y,m,c,abajo)
 // Costado de un entrante: del plano s al plano t en la abscisa p.
 k.canto=(e,p,y0,y1,s,t,m,c)=>{const A=en(e,p,s),B=en(e,p,t),h=typeof y0==='number'?y0:0,l=Math.abs(t-s),P=[punto(A[0],y0,A[1]),punto(B[0],y0,B[1]),punto(B[0],y1,B[1]),punto(A[0],y1,A[1])],w=[0,h*.35,l*.35,h*.35,l*.35,y1*.35,0,y1*.35];b.face(m,P,c,w)
  // `solid` se ve por las dos caras; el concreto con textura, no.
  if(m!=='solid')b.face(m,[P[1],P[0],P[3],P[2]],c,w)}
 // Logo con su base centrada en la abscisa p. Quien mira de frente ve crecer p hacia su izquierda.
 k.logo=(l,e,p,y,escala,s)=>poner(b,l,(x,h,d)=>{const q=en(e,p-x,s+d);return punto(q[0],h,q[1])},0,y,escala)
 return k
}
const caras=(u0,v0,u1,v1)=>[[u0,v0,1,0,u1-u0],[u1,v0,0,1,v1-v0],[u1,v1,-1,0,u1-u0],[u0,v1,0,-1,v1-v0]]
const borde=(a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],l=hypot(u,v);return [a[0],a[1],u/l,v/l,l]}

// Muro de concreto con la junta de cada vaciado.
function muro(k,e,a,d,y0,y1,s=0,c=concreto){
 k.pano(e,a,d,y0,y1,'concretoFoto',c,s)
 if(k.n===2&&d-a>1.5)for(let y=max(y0,TOPE)+PISO;y<y1-1;y+=PISO)k.pano(e,a,d,y,y+.07,'solid',junta,s+.015)
}
// Pisos de vivienda: vidrio al fondo, losa que sale y baranda de vidrio. De lejos, el mismo ritmo pintado en el cristal.
function balcones(k,e,a,d,y0,pisos,{h=3.17,f=1.35,division=4.1,abre=-1}={}){
 const y1=y0+pisos*h
 if(!k.n){k.vidrio(e,a,d,y0,y1,BALCON,vidrioNorte,0,{mod:1.6,h});return}
 k.vidrio(e,a,d,y0,y1,VIVIENDA,cuarto,-f,{mod:1.37,h})
 // `abre`: el extremo donde el balcón voltea la esquina no lleva costado.
 for(const p of [a,d])if(p!==abre)k.canto(e,p,y0,y1,0,-f,'solid',losaClara)
 for(let i=0;i<=pisos;i++){
  const y=y0+i*h
  k.pano(e,a,d,y-.17,y+.17,'solid',losaClara)
  if(i<pisos)k.vidrio(e,a,d,y+.17,y+1.12,PIEL,baranda,-.04,{mod:1.9,h:9})
  if(k.n===2||i===pisos)k.repisa(e,a,d,y-.17,0,-f,'solid','#98948b',true)
  if(k.n===2){
   if(i<pisos){k.repisa(e,a,d,y+.17,0,-f,'solid','#a7a399');k.pano(e,a,d,y+1.1,y+1.17,'solid',acero,-.02)}
  }
 }
 if(k.n===2){const m=round((d-a)/division);for(let i=1;i<m;i++)k.canto(e,a+(d-a)*i/m,y0,y1,-.15,-f,'solid',losaClara)}
}
// Escalera de emergencia forrada en bandas blancas y negras: medio cilindro, una banda por piso.
function escalera(k,[u,v],r,desde,hasta,y0,y1){
 const lados=k.n===2?7:4,P=(j,q)=>{const a=desde+(hasta-desde)*j/lados;return [u+q*cos(a),v+q*sin(a)]}
 const pisos=round((y1-y0)/PISO),h=(y1-y0)/pisos
 for(let j=0;j<lados;j++){
  const e=borde(P(j,r),P(j+1,r)),d=borde(P(j,r-.28),P(j+1,r-.28))
  if(!k.n){k.pano(e,0,e[4],y0,y1,'solid','#a9aaa7');continue}
  k.pano(d,0,d[4],y0,y1,'solid',negro)
  for(let i=0;i<pisos;i++){
   // La banda sube con los peldaños, así que cae un poco hacia un lado.
   const y=y0+i*h+.12*sin(PI*j/lados);k.pano(e,0,e[4],y+.55,y+h-.42,'solid','#dfe0dc')
  }
 }
}

// --- Torre sur ------------------------------------------------------------------------------------------------------
function* torreSur(k){
 const {n}=k,GAP=55.8,alto=206.1,CUCHILLA=57.2,frente=[ESTE,S1,-1,0,ESTE],p=u=>ESTE-u,este=[ESTE-.15,S0,0,1,S1-S0]
 const atras=[0,S0,1,0,ESTE]
 // Cuchillas de concreto, de la base al cielo.
 muro(k,frente,0,p(CUCHILLA),TOPE,ALTO_SUR,.25);muro(k,atras,56.3,ESTE,TOPE,ALTO_SUR)
 k.canto(frente,p(CUCHILLA),TOPE,ALTO_SUR,.25,-1.1,'concretoFoto',concreto)
 k.canto(frente,0,TOPE,ALTO_SUR,.25,-.9,'concretoFoto',concreto);k.pano(este,0,.45,TOPE,ALTO_SUR,'concretoFoto',concreto,.15);for(const p of [.45,S1-S0-.9])k.canto(este,p,TOPE,alto,.15,-1.3,'concretoFoto',concreto)
 k.canto(atras,56.3,TOPE,ALTO_SUR,0,-2,'concretoFoto',concreto)
 // La franja de vidrio oscuro que las despega de las cajas.
 k.vidrio(frente,p(CUCHILLA),p(GAP),TOPE,206.1,SUR,hundido,-1.1,{mod:1.4})
 yield
 // Núcleo del nivel: por dónde va su muro occidental.
 const nucleo=i=>cajas[i][2]+1.3
 for(const [i,[y0,y1,u0]] of cajas.entries()){
  const arriba=cajas[i+1]?.[0]??y1,sigue=cajas[i+1]?.[2]??GAP,oeste=[u0,S1,0,-1,8],angosta=i===6,hondo=angosta?3:8
  // Piso hundido debajo de la caja.
  const antes=i?cajas[i-1][1]:TOPE
  k.vidrio(frente,p(GAP),p(u0+1.3),antes,y0,SUR,hundido,-1.4);k.vidrio([u0+1.3,S1-1.4,0,-1,hondo],0,hondo-1.4,antes,y0,SUR,hundido)
  k.vidrio(este,.5,S1-S0-.9,antes,y0,SUR,hundido,-1.3)
  k.techo(u0,S1-hondo,GAP,S1,y0,'solid','#a5a49d',true)
  // Frente a la 19. Las dos primeras cajas llevan la canal vertical que las parte.
  if(i<2){
   k.vidrio(frente,p(GAP),p(32.1),y0,y1,SUR,vidrioSur);k.vidrio(frente,p(32.1),p(29.8),y0,y1+.4,SUR,hundido,-1);k.vidrio(frente,p(29.8),p(u0),y0,y1,SUR,vidrioSur)
   for(const u of [32.1,29.8])k.canto(frente,p(u),y0,y1,0,-1,'solid',aluminio)
  }else k.vidrio(frente,p(GAP),p(u0),y0,y1,SUR,vidrioSur)
  k.vidrio(oeste,0,hondo,y0,y1,SUR,vidrioSur,0)
  k.vidrio([u0,S1-hondo,1,0,GAP-u0],0,nucleo(i)-u0+.6,y0,y1,SUR,vidrioSur)
  k.canto(frente,p(GAP),y0,y1,0,-1.1,'solid',aluminio)
  // Frente a la Quinta.
  k.vidrio(este,.45,S1-S0-.9,y0,y1,SUR,vidrioSur)
  k.repisa(este,.45,S1-S0-.9,y0,0,-1.3,'solid','#a5a49d',true);k.repisa(este,.45,S1-S0-.9,y1,0,-1.3,'solid',cubierta)
  if(n){
   // Perfiles claros en los filos y cornisa de cada caja.
   for(const u of i<2?[u0,29.8,32.1,GAP]:[u0,GAP])k.pano(frente,p(u)-(u===u0||u===32.1?.16:0),p(u)+(u===u0||u===32.1?0:.16),y0,y1,'solid',aluminio,.05)
   for(const y of [y0,y1-.24]){k.pano(frente,p(GAP),p(u0),y,y+.24,'solid',aluminio,.06);k.pano(oeste,0,hondo,y,y+.24,'solid',aluminio,.06);k.pano(este,.45,S1-S0-.9,y,y+.24,'solid',aluminio,.06)}
  }
  // Terraza del retiro y su baranda.
  k.techo(u0,S1-hondo,i<6?sigue+1.3:GAP,S1,y1,'solid',cubierta)
  if(i<6)k.repisa(frente,p(GAP),p(sigue+1.3),y1,0,-1.4,'solid',cubierta)
  if(n&&i<6){k.vidrio(frente,p(sigue),p(u0),y1,y1+1.1,PIEL,baranda,-.12,{mod:1.9,h:9});k.vidrio(oeste,.1,hondo,y1,y1+1.1,PIEL,baranda,-.12,{mod:1.9,h:9})}
  yield
  // Mitad de atrás: muro del núcleo, escalera metálica y las losas en voladizo que quedaron sin cerrar.
  const c0=nucleo(i),desde=i?cajas[i-1][1]:TOPE,techo=i<6?y1:206.1,muroO=[c0,angosta?S1-3:S1-8,0,-1,(angosta?S1-3:S1-8)-S0-1.8]
  if(angosta){
   muro(k,muroO,0,3.6,y0,techo);k.vidrio(muroO,3.6,7.4,y0,techo,SUR,cuarto,-.05);muro(k,muroO,7.4,muroO[4],y0,techo)
   k.pano(muroO,0,muroO[4],desde,y0,'concretoFoto',concreto)
  }else muro(k,muroO,0,muroO[4],desde,techo)
  const patioN=[c0,S0+1.8,1,0,56.3-c0]
  k.pano(patioN,0,patioN[4],desde,techo,'solid','#63686a');k.techo(c0,S0+1.8,min(56.3,i<6?nucleo(i+1)+.3:56.3),S1-hondo,techo,'solid',cubierta)
  const pisos=round((techo-desde)/PISO)
  for(let f=0;f<=pisos;f++){
   const y=desde+(techo-desde)*f/pisos,q=[c0-.2,S0,1,0,56.3-c0]
   if(n||f%2===0)k.pano(q,0,q[4],y-(n?.15:.3),y+(n?.15:.3),'solid',losaClara)
   if(n===2){k.repisa(q,0,q[4],y-.15,0,-1.8,'solid','#8f8b82',true);k.repisa(q,0,q[4],y+.15,0,-1.8,'solid','#a19d94')}
   if(n)k.pano([c0-.2,S0+1.8,0,-1,1.8],0,1.8,y-.15,y+.15,'solid',losaClara)
   if(n&&!angosta&&f<pisos){
    const lados=n===2?5:3,r=1.9
    for(let j=0;j<lados;j++){
     const P=t=>[c0-r*sin(PI*t/lados),50.9+r*cos(PI*t/lados)],e=borde(P(j),P(j+1))
     k.pano(e,0,e[4],y-.13,y+.13,'solid',acero)
     if(n===2){k.pano(e,0,e[4],y+.98,y+1.05,'solid','#7c8487');k.losa([P(j),P(j+1),[c0,50.9]],y+.13,'solid','#6c7376');k.losa([P(j),P(j+1),[c0,50.9]],y-.13,'solid','#4e5558',true)}
    }
   }
  }
  yield
 }
 // Remate: marco abierto de tres vigas entre las dos cuchillas y losa de equipos.
 const oeste=[54,S1-.25,0,-1,S1-S0-.35],sur=[CUCHILLA,S1-.3,-1,0,3.2]
 k.techo(54,S0+.1,ESTE-.15,S1-.25,alto,'solid',cubierta)
 for(const [y0,y1] of [[alto,207.1],[210.3,211.5],[214.6,ALTO_SUR]])for(const [e,l] of [[oeste,oeste[4]],[[ESTE-.15,S0,0,1,0],S1-S0-.2],[sur,3.2],[[54,S0+.1,1,0,0],2.4]]){
  k.pano(e,0,l,y0,y1,'concretoFoto',concreto)
  if(n){k.repisa(e,0,l,y1,0,-1,'concretoFoto',concreto);k.repisa(e,0,l,y0,0,-1,'solid','#7d7a73',true);k.pano(e,0,l,y0,y1,'solid','#8f8b82',-1)}
 }
 for(const [u,v] of [[54.5,44.3],[54.5,60]])k.caja(u-.5,v-.6,u+.5,v+.6,alto,ALTO_SUR-.05,'concretoFoto',concreto)
 // Casa de máquinas, tanque y mástil.
 k.caja(57,47,62,55,alto,211.4,'solid','#77797a');if(n)k.caja(57.6,56,60.4,58.8,alto,209,'solid','#a7aaa8')
 k.caja(56.85,52.85,57.15,53.15,211.4,230,'solid','#8d9294');if(n)k.caja(56.7,52.7,57.3,53.3,229.6,230.3,'solid','#c0392f')
 yield
}

// --- Torre norte ----------------------------------------------------------------------------------------------------
function* torreNorte(k){
 const {n}=k,V=156.6,base=TOPE-.2
 const norte=[0,N0,1,0,NE],este=[NE,N0,0,1,N1-N0],oeste=[NO,N1,0,-1,N1-N0]
 // Oficinas y apartamentos frente a la Quinta: la esquina voltea 4 m sobre la Calle 20.
 for(const [e,a,d] of [[este,0,N1-N0],[norte,53.2,NE]]){
  k.vidrio(e,a,d,base,43.2,OFICINA,vidrioNorte);k.vidrio(e,a,d,43.2,47.8,OFICINA,hundido,-1.4)
  k.vidrio(e,a,d,47.8,85.3,OFICINA,vidrioNorte);k.vidrio(e,a,d,85.3,90,OFICINA,hundido,-1.4)
  for(const y of [43.2,85.3])k.repisa(e,a,d,y,0,-1.4,'solid','#b7b5ad')
  for(const y of [47.8,90])k.repisa(e,a,d,y,0,-1.4,'solid','#8c8a83',true)
  if(n){
   for(const y of [43.2,85.3])for(const h of [y-.24,y+4.6])k.pano(e,a,d,h,h+.24,'solid',aluminio,.05)
   k.pano(e,e===norte?a:d-.18,e===norte?a+.18:d,base,85.3,'solid',aluminio,.06)
  }
  balcones(k,e,a,d,90,21,{abre:e===norte?NE:0})
  yield
 }
 // Corona de concreto con las ventanas del cuarto de máquinas.
 muro(k,este,0,N1-N0,V+.1,ALTO_NORTE);muro(k,norte,53.2,NE,V+.1,ALTO_NORTE)
 if(n)for(const a of [4.2,8.6,15.6])k.pano(este,a,a+(a===8.6?3.4:2.2),160.2,162.6,'solid',sombra,.08)
 muro(k,norte,NO,53.2,base,ALTO_NORTE);k.canto(norte,53.2,base,V+.1,0,-1.4,'concretoFoto',concreto)
 // Cara occidental: portal de concreto con los balcones adentro y una fila de ventanas pequeñas.
 muro(k,oeste,0,5.9,92.9,ALTO_NORTE);muro(k,oeste,16.3,N1-N0,92.9,ALTO_NORTE);muro(k,oeste,5.9,16.3,V,ALTO_NORTE)
 balcones(k,oeste,5.9,16.3,93.2,20)
 if(n)for(let i=0;i<13;i++)k.pano(oeste,18.6,19.4,117+i*3.17,118.5+i*3.17,'solid',i%4===1?'#c9b98a':sombra,.03)
 muro(k,[NE,N1,-1,0,NE-NO],0,NE-NO,133.6,ALTO_NORTE)
 k.techo(NO,N0,NE,N1,ALTO_NORTE-.9,'solid',cubierta)
 if(n){
  for(const e of caras(NO,N0,NE,N1))k.pano(e,.3,e[4]-.3,ALTO_NORTE-.9,ALTO_NORTE,'solid','#9b978d',-.3)
  k.caja(45,4,52,10,ALTO_NORTE-.9,ALTO_NORTE+2.6,'solid','#9a978f');k.caja(43,12,45.4,14.4,ALTO_NORTE-.9,ALTO_NORTE+1.2,'solid','#c8cac6');k.caja(48,13,53,15.2,ALTO_NORTE-.9,ALTO_NORTE+.9,'solid','#8d9294')
 }
 yield
 // Gradas. Los balcones de la 20 corren de lado a lado, y cada siete pisos la fachada pierde una crujía.
 let y=base+.2
 for(const [i,[u0,alto]] of [...gradas].reverse().entries()){
  const pisos=i?7:11,h=(alto-y-(i?0:.9))/pisos
  balcones(k,norte,u0,NO,y,pisos,{h});if(!i)muro(k,norte,u0,NO,alto-.9,alto)
  y=alto-(i?0:.9)+(i?0:.9)
  yield
 }
 for(const [i,[u0,alto]] of gradas.entries()){
  const o=[u0,medio,0,-1,medio-N0],abajo=gradas[i+1]?.[1]??base
  muro(k,o,0,o[4],abajo,alto+.9);if(n&&i<3)for(let j=0;j<6;j++)k.vidrio(o,1.6,4.2,abajo+1+j*3.17,abajo+2.7+j*3.17,VIVIENDA,'#5b7d92',.03,{mod:1.3})
  k.techo(u0,N0,gradas[i-1]?.[0]??NO,medio,alto,'solid',cubierta)
  // El costado que mira a la plazoleta, donde la mitad sur ya quedó abajo.
  const libre=i===0?92.9:i===2?48.9:0
  if(libre)muro(k,[gradas[i-1]?.[0]??NO,medio,-1,0,8.2],0,8.2,libre,alto+.9)
 }
 yield
 for(const [i,[u0,alto]] of gradasSur.entries()){
  const o=[u0,N1,0,-1,N1-medio],abajo=gradasSur[i+1]?.[1]??base,s=[i?gradasSur[0][0]:NO,N1,-1,0,i?16.4:16.4]
  muro(k,o,0,1,abajo,alto+.9);muro(k,o,9.6,o[4],abajo,alto+.9);muro(k,o,1,9.6,alto-1.2,alto+.9)
  balcones(k,o,1,9.6,abajo+.4,i?10:13,{h:(alto-1.6-abajo)/(i?10:13)})
  muro(k,s,0,2.2,base,alto+.9);muro(k,s,14.2,s[4],base,alto+.9);muro(k,s,2.2,14.2,alto-1.2,alto+.9);k.vidrio(s,2.2,14.2,base,alto-1.2,VIVIENDA,cuarto,0,{mod:1.5,h:3.17})
  k.techo(u0,medio,i?gradasSur[0][0]:NO,N1,alto,'solid',cubierta)
 }
 escalera(k,[24.1,6.6],1.75,PI*.5,PI*1.5,48.9,95.6)
 k.caja(21.9,5,25.2,8.3,95.6,96.1,'solid','#e2e3df')
 yield
 // Cuerpo del sur, pegado al fuste: escalera de bandas hacia la Quinta y balcones hacia la torre vecina.
 const E=58.4,S=33,q=[E,N1,0,1,S-N1],sur=[E,S,-1,0,E-40.5],o=[40.5,S,0,-1,S-N1],T=134
 k.pano([NE-.3,N1,0,1,4.8],0,4.8,base,132,'solid','#6a6c6a')
 muro(k,q,4.6,10.5,base,T);k.canto(q,4.6,base,T,0,-1.6,'concretoFoto',concreto)
 k.vidrio(q,10.5,14,base,62,OFICINA,vidrioNorte);k.vidrio(sur,0,E-43,base,62,OFICINA,vidrioNorte);k.vidrio(sur,0,E-43,62,66,OFICINA,hundido,-1.4);k.vidrio(q,10.5,14,62,66,OFICINA,hundido,-1.4)
 balcones(k,q,10.5,14,66,20,{abre:14});balcones(k,sur,0,E-43,66,20,{abre:0})
 muro(k,q,10.5,14,129.5,T);muro(k,sur,0,E-43,129.5,T);muro(k,sur,E-43,sur[4],base,T);muro(k,o,0,o[4],base,T)
 muro(k,[40.5,N1,1,0,E-40.5],E-40.5-1.4,E-40.5,base,T)
 k.techo(40.5,N1,E,S,T-.8,'solid',cubierta)
 escalera(k,[57.2,21.3],2.25,-PI/2,PI/2,base,132)
 k.losa([[55,19.05],[55,23.6],[59.4,23.6],[59.4,19.05]],132.1,'solid','#a9a8a2')
 yield
 // Puentes de vidrio entre las torres, a la altura de los pisos hundidos.
 for(const y0 of [40.3,68.5]){
  const y1=y0+6.2
  for(const e of [[56,S,0,1,S0+1.8-S],[50,S0+1.8,0,-1,S0+1.8-S]]){
   k.vidrio(e,0,e[4],y0,y1,OFICINA,hundido,0,{mod:1.7})
   for(const [a,c] of [[y0-.45,y0],[y1,y1+.4]])k.pano(e,0,e[4],a,c,'solid','#8b8f8d',.06)
   if(n){k.pano(e,e[4]/2-.18,e[4]/2+.18,y0,y1,'solid','#e6e8e4',.08);if(n===2)for(const [a,c] of [[y0,y1],[y1,y0]]){const A=k.en(e,.3,.1),B=k.en(e,2.6,.1);k.b.face('solid',[k.punto(A[0],a,A[1]),k.punto(B[0],c,B[1]),k.punto(B[0],c+.22,B[1]),k.punto(A[0],a+.22,A[1])],'#c9cdca')}}
  }
  k.techo(50,S,56,S0+1.8,y0-.45,'solid','#77736b',true);k.techo(50,S,56,S0+1.8,y1+.4,'solid',cubierta)
 }
 yield
}

// --- Base comercial -------------------------------------------------------------------------------------------------
const GIM0=3.45,GIM1=6.4
function letreroBacata(){
 const oro='#d9b45c',l=palabra('BACATA',oro,{w:.34,h:.56,g:.055,r:.12,aire:.2})
 const x=max(...l.flatMap(([,p])=>p.map(q=>q[0])));return [...l,[oro,[[x-.27,.62],[x-.2,.62],[x-.08,.76],[x-.17,.76]],0]]
}
function* base(k,altura,mats){
 const {n}=k,suelo=(x,z)=>altura(x,z)-.13,piso=(x,z)=>altura(x,z)+.215,ras=(x,z)=>altura(x,z)+.225
 const norte=[PO,PN,1,0,fondo(PN)-PO],este=borde([fondo(PN),PN],[fondo(PS),PS]),sur=[fondo(PS),PS,-1,0,fondo(PS)-9.3]
 const pS=u=>fondo(PS)-u,pN=u=>u-PO,pE=v=>(v-PN)*este[4]/(PS-PN)
 // Los dos niveles de local: vitrina baja, franja esmerilada y ventanal corrido.
 const locales=(e,a,d,arriba,c=negro)=>{
  k.vidrio(e,a,d,suelo,GIM0-1.05,LOCAL,vitrina,0,{mod:3.1,h:2.4});k.vidrio(e,a,d,GIM0-1.05,GIM0,PIEL,esmeril,.05,{mod:1.55,h:9})
  k.vidrio(e,a,d,GIM0,GIM1,arriba,c,0,{mod:3.1,h:2.95})
  if(!n)return
  for(const [y,g] of [[GIM0-1.12,.13],[GIM0-.04,.13],[GIM1-.08,.2]])k.pano(e,a,d,y,y+g,'solid',aluminio,.1)
  const m=round((d-a)/3.1);for(let i=0;i<=m;i++){const p=min(d-.12,a+(d-a)*i/m);k.pano(e,p,p+.12,suelo,GIM1,'solid',aluminio,.08)}
 }
 // Piel exterior: tres hojas de vidrio traslapadas, cada una con el pie más afuera, sobre botones de acero.
 const pieles=(e,a,d,A=0,D=0)=>{
  k.pano(e,a,d,GIM1,TOPE,'solid','#5c6a6a',.02)
  for(let i=0;i<3;i++){
   const y=6.15+i*3.02,s=1.05-i*.13
   k.vidrio(e,a,d,y,y+3.06,FORRO,piel,s+.12,{mod:1.9,h:3.06,t:s-.14,A,D})
   if(n){k.repisa(e,a-A*s,d+D*s,y+3.04,s-.14,s-.02,'solid','#c4d2cf');k.pano(e,a-A*s,d+D*s,y+2.98,y+3.05,'solid','#8fa19f',s-.1)}
   if(n===2){const m=round((d-a)/1.9);for(let j=0;j<=m;j++){const p=min(d-.09,max(a+.09,a+(d-a)*j/m));k.pano(e,p-.09,p+.09,y+.02,y+.2,'solid','#e6e9e7',s+.15);if(!i&&j<m)k.canto(e,p,y+.1,y+.24,0,s+.1,'solid','#7f8b8b')}}
  }
  k.repisa(e,a-A,d+D,6.15,.02,1.17,'solid','#7f928f',true);k.repisa(e,a-A*.8,d+D*.8,TOPE,0,.8,'solid','#7d8583')
  if(!A)k.canto(e,a,6.15,15.2,0,1.05,'solid','#a4b5b1');if(!D)k.canto(e,d,6.15,15.2,0,1.05,'solid','#a4b5b1')
 }
 // Calle 19.
 const s0=pS(puertaSur[1]),s1=pS(puertaSur[0]),s2=pS(12.3)
 locales(sur,0,s0,GIMNASIO);locales(sur,s1,s2,GIMNASIO);pieles(sur,0,s2,1);yield
 k.pano(sur,s2,sur[4],suelo,GIM0,'solid','#4f5a68',.12);k.pano(sur,s2,sur[4],GIM0,GIM1+.3,'concretoFoto','#c2c1ba',.12);k.pano(sur,s2,sur[4],GIM1+.3,TOPE,'concretoFoto',concreto,-1.2);k.repisa(sur,s2,sur[4],GIM1+.3,.12,-1.2,'solid',cubierta)
 if(n){
  k.logo(logoSmartFit(n),sur,pS(41.2),GIM0+.42,1.33,.14);k.logo(logoSmartFit(n),sur,pS(60.7),GIM0+.42,1.33,.14)
  k.logo([placa('#c3242c',-1.75,1.75,0,.62),...(n===2?mover(frase('smartfit.com.co','#f5f3ef',{w:.2,x:.22,g:.052,aire:.028}),0,.2,1,1):[])],sur,pS(53),GIM0+1.1,1,.14)
 }
 // Quinta: restaurante en la esquina de la 20, muro blanco con la puerta de servicio y otra vez el gimnasio.
 const w0=pE(12),w1=pE(20)
 locales(este,0,w0,RESTAURANTE,vitrina);locales(este,w1,este[4],GIMNASIO);pieles(este,0,este[4],1,1);yield
 k.pano(este,w0,w1,suelo,GIM1+.1,'solid','#e1e2de',.12)
 if(n){
  const q=(w0+w1)/2;k.pano(este,q-1.15,q+1.15,suelo,(x,z)=>altura(x,z)+2.5,'solid',negro,.16);if(n===2){k.pano(este,q-.02,q+.02,suelo,(x,z)=>altura(x,z)+2.5,'solid','#4a4e52',.18);for(const s of [-.2,.14])k.pano(este,q+s,q+s+.06,(x,z)=>altura(x,z)+.95,(x,z)=>altura(x,z)+1.35,'solid','#b8bdbf',.19)}
  k.logo(logoSmartFit(n),este,pE(24),GIM0+.42,1.33,.14)
  if(n===2)k.logo(frase('Patacones','#e8dfc8',{w:.34,x:.34,g:.07,aire:.05}),este,pE(3.4),GIM0+1.75,1,.12)
 }
 // Calle 20: parqueadero, cuarto técnico y locales a los lados de la entrada.
 const g0=pN(garaje[0]),g1=pN(garaje[1]),t0=pN(5),t1=pN(13),e0=pN(puertaNorte[0]),e1=pN(puertaNorte[1])
 locales(norte,t1,e0,LOCAL,'#2c3437');locales(norte,e1,norte[4],LOCAL,'#2c3437');k.vidrio(norte,t0,t1,GIM0,GIM1,LOCAL,'#2c3437',0,{mod:3.1,h:2.95});k.pano(norte,t0,t1,GIM0-1.1,GIM0,'solid',esmeril,.05)
 pieles(norte,t0,norte[4],0,1);yield
 k.pano(norte,t0,t1,suelo,GIM0-1.1,'solid','#9c9d99',.05)
 k.pano(norte,0,t0,5,9.9,'concretoFoto','#a7a59d',1);k.pano(norte,0,t0,9.96,TOPE+.4,'concretoFoto','#a7a59d',1);k.pano(norte,0,t0,9.88,9.98,'solid',junta,1.01)
 k.canto(norte,0,5,TOPE+.4,1,0,'concretoFoto',concreto);k.canto(norte,t0,5,TOPE+.4,1.02,0,'concretoFoto',concreto);k.repisa(norte,0,t0,5,1,-5,'solid','#8b8a84',true);k.repisa(norte,0,t0,TOPE+.4,1,0,'solid',cubierta)
 k.pano(norte,0,g0,suelo,5,'solid','#c4a233',.06);k.canto(norte,g0,suelo,5,.06,-5,'solid','#c4a233');k.pano(norte,g1,t0,suelo,5,'concretoFoto','#a7a59d',.06);k.canto(norte,g1,suelo,5,.06,-5,'concretoFoto','#96948c')
 k.pano(norte,g0,g1,suelo,5,'solid','#26282a',-4.98);k.repisa(norte,g0,g1,ras,.4,-4.98,'solid','#55575a')
 if(n){
  k.repisa(norte,g0+1.4,g0+1.7,4.93,-.6,-4,'difusorVirrey','#f4f1e6',true);k.repisa(norte,g1-1.7,g1-1.4,4.93,-.6,-4,'difusorVirrey','#f4f1e6',true)
  const B=(p,y0,y1,s,l,c)=>{const a=k.en(norte,p,s);k.caja(a[0]-l,a[1]-.05,a[0]+l,a[1]+.05,y0,y1,'solid',c)}
  // Talanquera levantada, para que el paso se lea abierto.
  k.caja(garaje[1]-.55,PN+1,garaje[1]-.15,PN+1.4,-.6,.75,'solid','#d8b02c');const A=k.en(norte,g1-.35,-1.2);k.caja(A[0]-.05,A[1]-.05,A[0]+.05,A[1]+.05,.6,4,'solid','#e9e7e1')
  if(n===2){for(let i=0;i<4;i++)k.caja(A[0]-.06,A[1]-.06,A[0]+.06,A[1]+.06,.9+i*.8,1.25+i*.8,'solid','#c23a30')
   B(pN(6.9),-.5,1.9,.12,.95,'#7e898d');B(pN(10.6),-.5,1.9,.12,.55,'#a9b0b1');for(const u of [8.6,9.2])B(pN(u),.35,.6,.2,.12,'#b98f3d')}
 }
 yield
 // Pasajes: de la 19 y de la 20 a la plazoleta. Se caminan de lado a lado.
 const pasaje=(u0,u1,v0,v1,alto)=>{
  for(const e of [[u0,v0,0,1,v1-v0],[u1,v1,0,-1,v1-v0]]){
   k.vidrio(e,0,e[4],suelo,alto-.45,LOCAL,vitrina,0,{mod:2.6,h:3});k.pano(e,0,e[4],alto-.55,alto,'solid','#2e3233',.05)
   if(n){const m=round(e[4]/5.2);for(let i=0;i<=m;i++){const p=min(e[4]-.35,e[4]*i/m);k.pano(e,p,p+.35,suelo,alto,'solid','#8c8a84',.06)}}
  }
  k.techo(u0,v0,u1,v1,alto,'solid','#d7d5cd',true);k.piso(u0,v0,u1,v1,piso,'paving','#c9c5bb')
  if(n)for(let v=v0+2;v<v1-1;v+=4)k.techo((u0+u1)/2-1.3,v,(u0+u1)/2+1.3,v+.3,alto-.03,'difusorVirrey','#f6f2e8',true)
 }
 pasaje(...puertaSur,patio.s,PS-3,3.7);pasaje(...puertaNorte,PN+1.2,patio.n,3)
 // Portal de la 19: vano alto, dintel oscuro y el nombre en dorado.
 k.piso(puertaSur[0],PS-3,puertaSur[1],PS,piso,'paving','#c9c5bb');k.techo(puertaSur[0],PS-3,puertaSur[1],PS,6.15,'solid','#57595a',true)
 k.pano(sur,s0,s1,3.7,6.15,'solid','#1d1f20',-3);k.canto(sur,s0,suelo,6.15,0,-3,'solid','#4a4d4e');k.canto(sur,s1,suelo,6.15,0,-3,'solid','#4a4d4e')
 if(n)k.logo(letreroBacata(),sur,(s0+s1)/2,4.35,1.75,-2.96)
 k.piso(puertaNorte[0],PN,puertaNorte[1],PN+1.2,piso,'paving','#c9c5bb')
 k.pano(norte,e0,e1,3,GIM0,'solid','#1d1f20',.06);k.repisa(norte,e0,e1,3,.06,-1.2,'solid','#57595a',true);k.vidrio(norte,e0,e1,GIM0,GIM1,LOCAL,'#2c3437',0,{mod:2.8,h:2.95})
 for(const p of [e0,e1])k.canto(norte,p,suelo,3,0,-1.2,'solid','#4a4d4e')
 if(n===2)k.logo(frase('Entrada Calle 20','#ece7da',{w:.2,x:.19,g:.04,aire:.035}),norte,(e0+e1)/2,3.1,1,.09)
 yield
 // Plazoleta: tres caras de local y muro de los vecinos; arriba, los pisos de la base.
 const P=patio,interior=[[[P.o1,P.s,1,0,P.e-P.o1],puertaSur.map(u=>u-P.o1)],[[P.e,P.s,0,-1,P.s-P.n],null],[[P.e,P.n,-1,0,P.e-P.o0],puertaNorte.map(u=>P.e-u).reverse()]]
 for(const [e,puerta] of interior){
  const alto=e===interior[0][0]?3.7:3
  for(const [a,d] of puerta?[[0,puerta[0]],[puerta[1],e[4]]]:[[0,e[4]]])k.vidrio(e,a,d,suelo,alto,PIEL,'#71807d',0,{mod:2.7,h:3})
  k.pano(e,0,e[4],alto,alto+.7,'solid','#a4a199',.12);if(n)k.repisa(e,0,e[4],alto,.12,0,'solid','#6d6b65',true)
  k.vidrio(e,0,e[4],alto+.7,TOPE,FORRO,piel,.02,{mod:1.9,h:3.3})
 }
 const vecino=borde([P.o0,P.n],[P.o1,P.s]);k.pano([P.o1,P.s,-vecino[2],-vecino[3],vecino[4]],0,vecino[4],suelo,4.2,'concretoFoto','#b9b4a8',-.3);k.pano(vecino,0,vecino[4],suelo,4.2,'concretoFoto','#b9b4a8')
 k.piso(P.o1,P.n,P.e,P.s,piso,'paving','#beb9ae');for(let i=0;i<5;i++){const v=j=>P.n+(P.s-P.n)*j/5,u=j=>P.o0+(P.o1-P.o0)*j/5;k.losa([[u(i),v(i)],[u(i+1),v(i+1)],...(i<4?[[P.o1,v(i+1)]]:[]),[P.o1,v(i)]],piso,'paving','#beb9ae')}
 if(n){
  for(let u=12;u<38;u+=5.2)k.piso(u,P.n+.1,u+.28,P.s-.1,ras,'solid','#8e8a80');for(let v=23;v<42;v+=5.2)k.piso(7.2,v,P.e-.1,v+.28,ras,'solid','#8e8a80')
  for(const [u,v] of materas){
   k.caja(u-.8,v-.8,u+.8,v+.8,-1,.75,'solid','#8d8b84');k.techo(u-.68,v-.68,u+.68,v+.68,.77,'solid','#4a3c2e')
   // Lengua de suegra: hojas en punta que se abren desde la tierra.
   for(let i=0;i<(n===2?16:5);i++){const a=i*2.4,l=.16+.5*(i%5)/5,q=[u+l*cos(a),v+l*sin(a)],h=1.35+.18*(i*7%5),s=[-sin(a*1.7)*.07,cos(a*1.7)*.07];k.b.face('solid',[k.punto(q[0]-s[0],.75,q[1]-s[1]),k.punto(q[0]+s[0],.75,q[1]+s[1]),k.punto(q[0]+s[0]*1.3+.1*cos(a),(h+.75)/2+.2,q[1]+s[1]*1.3+.1*sin(a)),k.punto(q[0]+.26*cos(a),h,q[1]+.26*sin(a))],['#5f7d45','#4c6a3a','#73904f'][i%3])}
  }
 }
 yield
 // Cubierta de la base, con los equipos de aire del centro comercial.
 k.techo(PO,PN,P.e,P.n,TOPE,'solid',cubierta);k.losa([[P.e,PN],[P.e,PS],[fondo(PS),PS],[fondo(PN),PN]],TOPE,'solid',cubierta);k.losa([[P.o1,P.s],[9.3,PS],[P.e,PS],[P.e,P.s]],TOPE,'solid',cubierta)
 k.pano([9.3,PS,...borde([9.3,PS],[P.o1,P.s]).slice(2)],0,21.3,suelo,TOPE,'concretoFoto',concreto);k.pano(borde([P.o0,P.n],[PO,PN]),0,23.7,suelo,TOPE,'concretoFoto',concreto)
 if(n)for(const [u,v] of [[42,37],[46,37],[42,40]]){k.caja(u,v,u+2.6,v+1.8,TOPE,TOPE+1.7,'solid','#a9adac');if(n===2)k.techo(u+.4,v+.3,u+2.2,v+1.5,TOPE+1.73,'solid','#4d5356')}
 yield
 if(!n)return
 // Andén: franja táctil de aproximación, kiosco de tres caras, hidrantes y bolardos.
 const C=(p,r,y0,y1,m,c,lados=6)=>{for(let i=0;i<lados;i++){const Q=j=>[p[0]+r*cos(2*PI*j/lados),p[1]+r*sin(2*PI*j/lados)],e=borde(Q(i),Q(i+1));k.pano(e,0,e[4],y0,y1,m,c)}}
 const sobre=h=>(x,z)=>altura(x,z)+h
 C(kiosco,.72,suelo,sobre(.45),'solid','#3a3d40',3);C(kiosco,.74,sobre(.45),sobre(2.35),'solid','#b63a3f',3);C(kiosco,.7,sobre(2.35),sobre(2.6),'solid','#3a3d40',3)
 k.losa([0,1,2,3,4,5].map(j=>[kiosco[0]+1.35*cos(-PI*j/3),kiosco[1]+1.35*sin(-PI*j/3)]),sobre(2.68),'solid','#d9dad6');k.losa([0,1,2,3,4,5].map(j=>[kiosco[0]+1.35*cos(-PI*j/3),kiosco[1]+1.35*sin(-PI*j/3)]),sobre(2.6),'solid','#8f918e',true)
 if(n===2)for(let i=0;i<3;i++){const Q=j=>[kiosco[0]+.76*cos(2*PI*j/3),kiosco[1]+.76*sin(2*PI*j/3)],e=borde(Q(i),Q(i+1));for(let f=0;f<4;f++)for(let c=0;c<3;c++)k.pano(e,.14+c*.36,.44+c*.36,sobre(.55+f*.44),sobre(.92+f*.44),'solid',['#e9e4d6','#3f6fae','#e0b13a','#5b3f77','#d9d9d4','#2f7d5b','#c65a2e'][(f*3+c+i*2)%7],.01)}
 for(const h of hidrantes){C(h,.13,suelo,sobre(.72),'solid','#b8332c');C(h,.19,sobre(.5),sobre(.6),'solid','#b8332c');k.losa([0,1,2,3,4,5].map(j=>[h[0]+.14*cos(-PI*j/3),h[1]+.14*sin(-PI*j/3)]),sobre(.76),'solid','#c94a40')}
 for(const c of bolardos){C(c,.1,suelo,sobre(.95),'solid','#55595b');k.losa([0,1,2,3,4,5].map(j=>[c[0]+.1*cos(-PI*j/3),c[1]+.1*sin(-PI*j/3)]),sobre(.95),'solid','#8a8e90')}
 yield
}

// --- Vidrio ---------------------------------------------------------------------------------------------------------
// Un solo material para las dos torres y la base. Perfiles, vetas, cortinas y ventanas prendidas salen de las UV: caben más
// de mil módulos en un paño por cara, y al alejarse cada raya se vuelve su promedio en vez de titilar.
export function materiales(T,mats){
 if(!mats||mats[cristal])return
 const m=new T.MeshPhongMaterial({vertexColors:true,envMap:mats.env,reflectivity:.3,shininess:88,specular:0x2a3238}),conSol=!!mats.sonda?.value
 m.customProgramCacheKey=()=>'bacata-clases'+(conSol?'-sol':'')
 m.onBeforeCompile=s=>{
  s.uniforms.nocheBD=mats.noche??{value:0}
  s.vertexShader='varying vec2 panoBD;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\npanoBD=uv;')
  s.fragmentShader=`varying vec2 panoBD;uniform float nocheBD;
  // Parte del píxel que cubre una raya de ancho p en cada unidad.
  float rayaBD(float x,float p,float w){float d=abs(fract(x+.5)-.5),c=clamp(((w+p)*.5-d)/w,0.,min(1.,p/w));return mix(c,p,smoothstep(.45,1.,w));}
  float azarBD(vec2 c){return fract(sin(dot(c,vec2(127.1,311.7)))*43758.54);}
  float cajaBD(vec2 p,vec2 a,vec2 b,vec2 s){vec2 m=smoothstep(a-s,a+s,p)*(1.-smoothstep(b-s,b+s,p));return m.x*m.y;}
  // Interiores en metros: x a lo largo de la fachada, y desde el piso. s es medio píxel.
  // Gimnasio: espejo corrido, tubo violeta y, más cerca del vidrio, una fila de trotadoras, bicicletas y mancuernas.
  vec3 gimnasioBD(vec2 m,vec2 t,vec2 s,float azul){
   vec3 c=vec3(.034,.032,.050)*smoothstep(-.05,.10,m.y);
   float e=cajaBD(vec2(fract(m.x/2.2)*2.2,m.y),vec2(.05,.40),vec2(2.15,2.10),s);
   c=mix(c,vec3(.080,.088,.118)+.030*step(.55,fract(m.x*.41+m.y*.30)),e);
   c+=(vec3(.030,.022,.115)+azul*vec3(.030,.032,.240))*exp(-1.6*abs(m.y-2.62));
   c+=vec3(.16,.14,.62)*(.55+1.6*azul)*cajaBD(vec2(fract(m.x/2.9)*2.9,m.y),vec2(.25,2.58),vec2(2.65,2.66),s);
   float n=floor(t.x/1.5),k=azarBD(vec2(n,3.7)),a=0.,luzP=0.;
   vec2 o=vec2(fract(t.x/1.5)*1.5,t.y);
   if(k<.55){
    a=cajaBD(o,vec2(.10,.08),vec2(1.22,.25),s);
    a=max(a,cajaBD(vec2(o.x-(o.y-.25)*.16,o.y),vec2(.98,.20),vec2(1.06,1.24),s));
    a=max(a,cajaBD(o,vec2(.66,.90),vec2(1.14,.96),s));
    a=max(a,cajaBD(o,vec2(.98,1.16),vec2(1.32,1.44),s));
    luzP=cajaBD(o,vec2(1.03,1.22),vec2(1.27,1.38),s);
   }else if(k<.80){
    float R=length(o-vec2(.98,.42));
    a=1.-smoothstep(.27-s.x,.27+s.x,R);
    a=max(a,cajaBD(o,vec2(.22,.05),vec2(1.20,.11),s));
    a=max(a,cajaBD(vec2(o.x+(o.y-.4)*.22,o.y),vec2(.48,.10),vec2(.55,.98),s));
    a=max(a,cajaBD(o,vec2(.22,.96),vec2(.56,1.04),s));
    a=max(a,cajaBD(vec2(o.x-(o.y-.4)*.10,o.y),vec2(.96,.40),vec2(1.02,1.22),s));
    a=max(a,cajaBD(o,vec2(.84,1.18),vec2(1.16,1.25),s));
   }else{
    for(float i=0.;i<2.;i+=1.){
     float y=.42+i*.44;
     a=max(a,cajaBD(o,vec2(.12,y-.05),vec2(1.38,y),s));
     a=max(a,cajaBD(vec2(fract(o.x/.21)*.21,o.y),vec2(.03,y),vec2(.18,y+.15),s)*step(.16,o.x)*step(o.x,1.34));
    }
    a=max(a,cajaBD(o,vec2(.12,.02),vec2(.18,.92),s));a=max(a,cajaBD(o,vec2(1.32,.02),vec2(1.38,.92),s));
   }
   c=mix(c,vec3(.011,.011,.014)+azul*vec3(.004,.004,.022),a);
   return c+luzP*vec3(.05,.13,.17);
  }
  // Restaurante: pared de madera con una franja de matas, lámparas colgantes y mesas con sus sillas.
  vec3 restauranteBD(vec2 m,vec2 t,vec2 s,float noche){
   vec3 c=vec3(.088,.052,.030)*(.82+.18*step(.5,fract(m.x*2.3)))*smoothstep(-.05,.10,m.y);
   float mata=cajaBD(vec2(fract(m.x/5.2)*5.2,m.y),vec2(.3,.9),vec2(2.5,2.2),s);
   c=mix(c,vec3(.024,.046,.022)*(.80+.40*azarBD(floor(m*vec2(15.,17.)))),mata);
   vec2 l=vec2(fract(t.x/1.7)*1.7-.85,t.y);
   float d=length(vec2(l.x,l.y-2.12));
   c+=vec3(.30,.16,.06)*exp(-5.*d)*(.6+noche);
   c=mix(c,vec3(.015),cajaBD(l,vec2(-.012,2.2),vec2(.012,2.95),s));
   c=mix(c,vec3(.95,.60,.26)*(.55+.45*noche),1.-smoothstep(.12-s.x,.12+s.x,d));
   vec2 o=vec2(abs(fract(t.x/2.)*2.-1.),t.y);
   float a=cajaBD(o,vec2(-.1,.72),vec2(.42,.77),s);
   a=max(a,cajaBD(o,vec2(-.1,.02),vec2(.035,.74),s));
   a=max(a,cajaBD(o,vec2(.52,.42),vec2(.86,.47),s));a=max(a,cajaBD(o,vec2(.81,.02),vec2(.86,.96),s));a=max(a,cajaBD(o,vec2(.52,.02),vec2(.56,.44),s));
   return mix(c,vec3(.040,.024,.014),a)*(1.+1.4*noche);
  }
  // Local desocupado: piso, pared del fondo, una columna y el hueco de la trastienda.
  vec3 vacioBD(vec2 m,vec2 s){
   vec3 c=m.y<0.?vec3(.040,.038,.034):vec3(.030,.031,.032)+.006*m.y;
   c=mix(c,vec3(.050,.050,.048),cajaBD(vec2(fract(m.x/7.3)*7.3,m.y),vec2(2.,0.),vec2(2.5,3.4),s));
   c=mix(c,vec3(.010),cajaBD(vec2(fract(m.x/7.3)*7.3,m.y),vec2(4.6,0.),vec2(5.5,2.1),s));
   return c;
  }
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
  {
   float clase=floor(panoBD.x/512.);
   vec2 q=vec2(mod(panoBD.x,512.),panoBD.y),w=max(fwidth(panoBD),vec2(.0004)),f=fract(q),celda=floor(q);
   float ver=1.-smoothstep(.16,.8,max(w.x,w.y)),h=azarBD(celda),g=fract(h*57.31);
   vec3 luz=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(diffuseColor.rgb,vec3(.02));
   float cortina=step(.55,g)*smoothstep(1.-.8*h-.03-w.y,1.-.8*h+.03+w.y,f.y);
   float noche=${conSol?'prendidas(nocheBD)':'nocheBD'};
   vec3 perfil=luz*vec3(.40,.44,.43),prendida=mix(vec3(1.22,.80,.40),vec3(.90,.94,.96),step(.84,h));
   float marco=0.,prob=0.,brillo=.55;
   // Lo de adentro de la base se corre con la mirada: cuánto se aparta, en metros, por cada metro de fondo.
   vec2 fuga=vec2(0.);
   if(clase>3.5&&clase<5.5||clase>7.5){
    vec3 aX=dFdx(vWorldPosition),aY=dFdy(vWorldPosition);
    vec2 bX=dFdx(panoBD),bY=dFdy(panoBD);
    float signo=bX.x*bY.y-bX.y*bY.x<0.?-1.:1.;
    vec3 eU=(aX*bY.y-aY*bX.y)*signo,eV=(aY*bX.x-aX*bY.x)*signo;
    eU/=max(length(eU),1e-9);eV/=max(length(eV),1e-9);
    vec3 rayo=normalize(vWorldPosition-cameraPosition);
    fuga=vec2(dot(rayo,eU),dot(rayo,eV))/max(abs(dot(rayo,cross(eU,eV))),.24);
   }
   if(clase<1.5){
    // Muro cortina: vetas claras de piso a techo, transom ancho y hoja a hoja un tono distinto.
    outgoingLight*=1.+ver*.26*(h-.5);
    outgoingLight=mix(outgoingLight,luz*vec3(.27,.32,.31),.36*rayaBD(q.x*7.,.36,w.x*7.));
    outgoingLight=mix(outgoingLight,luz*vec3(.30,.31,.29),ver*.34*cortina);
    outgoingLight*=1.-.20*rayaBD(q.y-.13,.16,w.y);
    marco=max(rayaBD(q.x,.045,w.x),.85*rayaBD(q.y,.075,w.y));
    prob=clase<.5?.015:.16;brillo=.42;
   }else if(clase<2.5){
    // Balcones vistos de lejos: losa, baranda y cuarto en sombra.
    outgoingLight=mix(outgoingLight*.55,luz*vec3(.30,.34,.33),.75*rayaBD(q.y-.21,.31,w.y));
    marco=rayaBD(q.y,.12,w.y);prob=.36;brillo=.6;
   }else if(clase<3.5){
    // Piel de la base y barandas: cristal claro con los parales blancos de atrás.
    outgoingLight=mix(outgoingLight,luz*vec3(.36,.43,.41),.22);
    outgoingLight*=1.+ver*.12*(h-.5);
    marco=max(.55*rayaBD(q.x-.5,.045,w.x),rayaBD(q.x,.014,w.x));
    outgoingLight+=noche*vec3(.035,.045,.055);
   }else if(clase<4.5){
    // Locales cerrados o desocupados: película esmerilada, papel pegado por dentro, o el salón vacío y a oscuras.
    vec2 m=vec2(q.x*3.1,f.y*2.6),s=vec2(.6*w.x*3.1,.6*w.y*2.6)+.002;
    if(h<.36)outgoingLight=mix(outgoingLight,luz*vec3(.150,.178,.170)*(.92+.08*f.y),.72);
    else if(h<.50)outgoingLight=mix(outgoingLight,luz*vec3(.205,.185,.150)*(1.-.10*rayaBD(q.x*3.,.05,w.x*3.)),.80*step(f.y,.90));
    else outgoingLight+=mix(vec3(.032),vacioBD(m+fuga*4.2,s*2.5),ver)*(1.-.45*nocheBD)+noche*step(.86,h)*vec3(.060,.052,.038);
    marco=rayaBD(q.x,.02,w.x);
   }else if(clase<5.5||clase>7.5){
    vec2 m=vec2(q.x*3.1,f.y*2.95),s=vec2(.6*w.x*3.1,.6*w.y*2.95)+.002;
    float azul=smoothstep(.45,.95,nocheBD);
    if(clase<5.5)outgoingLight+=mix(vec3(.045,.044,.085)+azul*vec3(.030,.032,.170),gimnasioBD(m+fuga*4.4,m+fuga*1.1,s*1.6,azul),ver);
    else outgoingLight+=mix(vec3(.080,.052,.032)*(1.+1.4*noche),restauranteBD(m+fuga*4.,m+fuga*1.,s*1.6,noche),ver);
    marco=rayaBD(q.x,.02,w.x);
   }else if(clase>6.5){
    // Forro de la base: detrás de la hoja se adivinan los parales blancos y el canto de cada losa.
    float paral=rayaBD(q.x+.36,.05,w.x),canto=rayaBD(q.y-.06,.13,w.y);
    outgoingLight*=1.+ver*.16*(h-.5);
    outgoingLight+=luz*(vec3(.085,.10,.10)*canto+vec3(.10,.11,.108)*paral*(1.-canto))+ver*luz*.02*step(.6,g);
    outgoingLight+=noche*(.35+.65*step(.45,fract(h*7.7)))*vec3(.034,.040,.044)*(1.-.6*paral);
    marco=.6*rayaBD(q.x,.016,w.x);
   }else{
    // Ventana de apartamento detrás del balcón: hojas corredizas y cortinas.
    outgoingLight*=.72+ver*.3*(h-.5);
    outgoingLight=mix(outgoingLight,luz*vec3(.34,.33,.29),ver*.55*step(.62,g));
    marco=max(rayaBD(q.x,.07,w.x),rayaBD(q.y,.12,w.y));perfil=luz*vec3(.42,.42,.40);prob=.36;brillo=.95;
   }
   if(prob>0.){
    float cual=azarBD(floor(vec2(q.x*(clase<1.5?.25:.34),q.y))+7.3),si=mix(prob,step(1.-prob,cual),ver);
    outgoingLight+=noche*si*brillo*prendida*(.6+.4*h);
   }
   outgoingLight=mix(outgoingLight,perfil,marco);
   // El sol de la tarde pega de frente en la 19: se comprime el brillo para que el vidrio no quede blanco.
   if(clase<1.5||clase>6.5&&clase<7.5)outgoingLight/=1.+.42*max(outgoingLight-.25,vec3(0.));
  }
  #include <opaque_fragment>`)
 }
 mats[cristal]=reflejar(m,mats.sonda)
}

export function* dibujar(b,{id},n,_datos,altura,T,mats){
 if(id!=='7_32')return
 materiales(T,mats)
 const k=taller(b,altura,n)
 yield* base(k,altura,mats)
 k.corre=CORRE
 yield* torreNorte(k)
 yield* torreSur(k)
}
