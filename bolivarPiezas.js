// Piezas del sur de Usme (usmeSur.js): cuerpos de muro con ventanas por piso, cubiertas, puertas, gradas y pisos.
// En la ladera cada cuerpo se nivela en su punto y los muros bajan hasta el suelo más hondo; las ventanas que quedarían
// bajo tierra no se dibujan. De lejos, las ventanas las pone el sombreador de fachadas. Ni un material nuevo.
import {centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {lados} from './almacenesMarcas.js'
const {min,max,round,floor,ceil,hypot,cos,sin,PI}=Math
export const LAD='ladrilloFoto',CON='concretoFoto'
export const polo=(c,r,n,g=0)=>Array.from({length:n},(_,i)=>{const t=g+i*2*PI/n;return [c[0]+r*cos(t),c[1]+r*sin(t)]})
export const armar=(b,altura,T,n,mats)=>({...herramientas(b,altura,T),s:tools(b,altura,T,n),T,n,mats,piel:!mats||!!mats.urbano})
/** Piso de cerca en ladera: triángulos de menos de 4 m pegados al terreno. El de tools sube hasta la malla de 16 m del suelo lejano, que
 *  en estas cuadras no se usa (la suya es de 2 m), y dejaba los senderos hasta 45 cm arriba: el peatón se hundía en ellos. */
export function alRas(k){
 k.s={...k.s,ground(q,h,c,m='paving'){
  for(const f of k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[])){
   let t=f.map(i=>q[i]);if((t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0])>0)t.reverse()
   const cola=[t];while(cola.length){
    t=cola.pop();const l=t.map((a,i)=>hypot(a[0]-t[(i+1)%3][0],a[1]-t[(i+1)%3][1])),j=l.indexOf(max(...l))
    if(l[j]>3.9){const A=t[j],B=t[(j+1)%3],C=t[(j+2)%3],M=entre(A,B,.5);cola.push([A,M,C],[M,B,C])}
    else k.b.face(m,t.map(([x,z])=>[x,h,z]),c,t.flatMap(([x,z])=>[(x%32)/2,(z%32)/2]))
   }
  }
 }}
 return k
}
// Suelo bajo un contorno, cada seis metros: el más hondo y el más alto.
export function suelo(k,q){
 let a=1e9,b=-1e9
 for(const e of lados(q)){const m=max(1,ceil(e.largo/6));for(let i=0;i<m;i++){const h=k.altura(...desde(e,e.largo*i/m));a=min(a,h);b=max(b,h)}}
 return [a,b]
}
// Cara entera con las ventanas del sombreador: dos triángulos. uso 1 vivienda, 4 institución.
function piel(k,e,y,H,c,filas,uso,acabado=0){
 const P=min(15,max(1,filas)),u=2*1024+256+128,v=P*512+(uso*4+acabado)*16+.25,B=max(1,round(e.largo/3.2)),q=(s,h)=>k.punto(desde(e,s),h)
 if(!k.piel)return k.paño(e,0,e.largo,y,H,c)
 k.b.face('urbano',[q(e.largo,y),q(0,y),q(0,y+H),q(e.largo,y+H)],c,[u+B,v,u,v,u,v+P,u+B,v+P])
}
/** Muros rectos con cubierta plana tras su antepecho, o sin tapa si la cubierta va aparte.
 *  H alto, filas pisos, muro y mat; techo null lo deja abierto; nivel: de 0 (punto bajo) a 1 (punto alto) dónde queda el primer piso;
 *  franja y columnas: color de las vigas de entrepiso y de las pilastras; w, h, h0, paso: la ventana y su ritmo; ciegos: caras sin ventanas. */
export function* cuerpo(k,p,{H=7,filas=2,muro='#a9604a',mat=LAD,techo='#8f8d86',ante=.5,nivel=.75,franja=null,columnas=null,zocalo=null,remate=null,w=1.9,h=1.45,h0=1,paso=3.3,marco='#cfcabd',vidrio='#414e54',ciegos=[],uso=4,y}={}){
 const q=horario(p),L=lados(q),[bajo,alto]=suelo(k,q),y0=y??bajo+(alto-bajo)*nivel+.18,pie=bajo-.5-y0,dy=H/filas,cerca=k.n===2
 for(const [i,e] of L.entries()){
  if(cerca||ciegos.includes(i)){k.paño(e,0,e.largo,y0+pie,H-pie,muro,cerca?mat:'solid')}
  else{k.paño(e,0,e.largo,y0+pie,-pie,muro);piel(k,e,y0,H,muro,filas,uso)}
  if(k.n&&remate)k.paño(e,0,e.largo,y0+H-.35,.38,remate,'solid',.08)
  if(cerca){
   if(zocalo)k.paño(e,0,e.largo,y0+pie,.7-pie,zocalo,CON,.03)
   if(franja)for(let j=filas>1?1:0;j<filas;j++)k.paño(e,0,e.largo,y0+j*dy-.2,.4,franja,CON,.05)
   const m=max(1,round((e.largo-.8)/paso)),g=(e.largo-.8)/m
   if(columnas&&e.largo>3)for(let j=0;j<=m;j+=2){const s=min(e.largo-.2,max(.2,.4+j*g));k.paño(e,s-.2,s+.2,y0+pie,H-pie,columnas,CON,.06)}
   // Pisos que la pendiente deja a la vista por debajo del de la entrada también llevan ventana.
   if(!ciegos.includes(i)&&e.largo>2.4)for(let j=ceil(pie/dy);j<filas;j++)for(let s=0;s<m;s++){
    const c=.4+(s+.5)*g,a=min(w,g-.5)/2,v=y0+j*dy+h0;if(a<.25||k.altura(...desde(e,c,.3))>v-.35)continue
    if(marco)k.paño(e,c-a-.09,c+a+.09,v-.09,h+.18,marco,'solid',.05)
    k.paño(e,c-a,c+a,v,h,vidrio,'glass',.08)
   }
   if(ante&&techo){const A=desde(e,0),B=desde(e,e.largo);k.b.face('solid',[k.punto(A,y0+H-ante),k.punto(B,y0+H-ante),k.punto(B,y0+H),k.punto(A,y0+H)],'#a9a89f')}
  }
  if(i%3===2)yield
 }
 if(techo)k.piso(q,techo,()=>y0+H-(cerca?ante:0))
 yield
 return {q,L,y:y0,H,bajo}
}
/** Losa inclinada de puntos [x,z,cota], vista por las dos caras. */
export function losa(k,p,c,m='solid',doble=true){
 const s=p.reduce((t,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return t+x*v-z*u},0),q=(s>0?[...p].reverse():p).map(([x,z,h])=>k.punto([x,z],h)),uv=q.flatMap(([x,,z])=>[x*.3,z*.3])
 // La cara de abajo va unos centímetros más abajo: en el mismo plano se comía el color de la
 // teja. Empieza en la misma esquina para partirse por la misma diagonal: estas losas no siempre son planas.
 k.b.face(m,q,c,uv);if(doble)k.b.face('solid',[q[0],...q.slice(1).reverse()].map(([x,y,z])=>[x,y-.07,z]),'#6d6a62')
}
/** Dos aguas sobre a,b,c,d con la cumbrera a lo largo de a→b, y sus culatas. */
export function dosAguas(k,[a,b,c,d],y,alza,color,culata,{alero=.5,otra=color,mat='solid',material='solid'}={}){
 const L=hypot(b[0]-a[0],b[1]-a[1]),W=hypot(d[0]-a[0],d[1]-a[1]),t=alero/L,s=alero/W,G=(u,v)=>entre(entre(a,b,u),entre(d,c,u),v),P=(u,v,h)=>[...G(u,v),h],baja=alza*alero/(W/2)
 losa(k,[P(-t,-s,y-baja),P(1+t,-s,y-baja),P(1+t,.5,y+alza),P(-t,.5,y+alza)],color,material)
 losa(k,[P(-t,1+s,y-baja),P(1+t,1+s,y-baja),P(1+t,.5,y+alza),P(-t,.5,y+alza)],otra,material)
 for(const u of [0,1]){const q=[k.punto(G(u,0),y),k.punto(G(u,1),y),k.punto(G(u,.5),y+alza)],uv=[0,0,W*.4,0,W*.2,alza*.4];k.b.face(mat,q,culata,uv);k.b.face(mat,[...q].reverse(),culata,[0,0,W*.2,alza*.4,W*.4,0])}
}
/** Puerta a ras del suelo que hay al frente, con marco. s: metros desde el comienzo de la cara. */
export function puerta(k,e,s,w,h,c='#2f3538',{marco='#8d8a82',hojas=2}={}){
 if(!k.n)return
 const y=k.altura(...desde(e,s,.4))+.18
 k.paño(e,s-w/2-.15,s+w/2+.15,y-.3,h+.45,marco,'solid',.09);k.paño(e,s-w/2,s+w/2,y-.3,h+.3,c,'solid',.12)
 if(k.n===2)for(let i=1;i<hojas;i++)k.paño(e,s-w/2+w*i/hojas-.03,s-w/2+w*i/hojas+.03,y,h,marco,'solid',.14)
}
export const cruz=(k,p,y,h,c='#2c2f31')=>{k.rod(p,p,y,y+h,.09,c);k.rod([p[0]-h*.22,p[1]],[p[0]+h*.22,p[1]],y+h*.68,y+h*.68,.09,c)}
/** Disco plano que sigue el terreno; r0 lo vuelve anillo. */
export function redondo(k,c,r,h,color,m='solid',r0=0){
 const N=k.n===2?24:k.n?14:8
 const F=polo(c,r,N),D=r0&&polo(c,r0,N);for(let i=0;i<N;i++){const j=(i+1)%N;k.s.ground(r0?[D[i],F[i],F[j],D[j]]:[c,F[i],F[j]],h,color,m,true)}
}
/** Gradería de escalones de a→b, que sube hacia el lado de c. */
export function* graderia(k,[a,b,c,d],pasos,alza,color='#b7b3a6'){
 const m=k.n===2?max(1,round(hypot(b[0]-a[0],b[1]-a[1])/8)):k.n?4:2
 for(let j=0;j<m;j++){
  const A=entre(a,b,j/m),B=entre(a,b,(j+1)/m),C=entre(d,c,(j+1)/m),D=entre(d,c,j/m),y=max(...[A,B,C,D].map(q=>k.altura(...q)))+.05,P=k.n?pasos:1
  for(let i=0;i<P;i++){
   const q=[entre(A,D,i/P),entre(B,C,i/P),entre(B,C,(i+1)/P),entre(A,D,(i+1)/P)],h=y+(k.n?alza*(i+1):alza*pasos*.6)
   k.prisma(q,min(...q.map(v=>k.altura(...v)))-.3,h-min(...q.map(v=>k.altura(...v)))+.3,color,color)
  }
  if(j%3===2)yield
 }
 yield
}
/** Poste de luz de cancha: mástil y reflectores hacia el centro. */
export function mastil(k,p,hacia,alto=12){
 const y=k.altura(...p);k.b.rod('solid','#9aa0a1',[p[0],-.2,p[1]],[p[0],alto,p[1]],.15,.09,k.n===2?7:4)
 if(!k.n)return
 const a=Math.atan2(hacia[1]-p[1],hacia[0]-p[0]);for(const u of [-.8,0,.8]){const q=[p[0]-sin(a)*u,p[1]+cos(a)*u];k.b.box('solid','#d6dad8',q[0],y+alto-.1-k.altura(...q),q[1],.3,.45,.6,a)}
}
/** Piso grande que sigue el terreno: paños de 7,8 m de cerca, de 16 a media distancia y de 32 de lejos. */
export function explanada(k,p,h,color,m){
 if(k.n===2||p.length>20)return k.s.ground(p,h,color,m,true)
 const {T,s}=k,tope=k.n?16:32,sube=k.n?.05:.2,largo=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
 for(const f of T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])){
  let t=f.map(i=>p[i]);if((t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0])>0)t.reverse()
  const cola=[t];while(cola.length){
   t=cola.pop();const l=t.map((q,i)=>largo(q,t[(i+1)%3])),j=l.indexOf(max(...l))
   if(l[j]>tope){const A=t[j],B=t[(j+1)%3],C=t[(j+2)%3],M=entre(A,B,.5);cola.push([A,M,C],[M,B,C]);continue}
   k.b.face(m,t.map(q=>[q[0],h+sube+s.cota(q),q[1]]),color,t.flatMap(([x,z])=>[(x%32)/2,(z%32)/2]))
  }
 }
}
/** Rectángulo que envuelve un contorno, a lo largo de su lado más largo: punto (s,t) y medidas. */
export function envolvente(q){
 let m
 for(const e of lados(q)){if(e.largo<4)continue
  const S=q.map(p=>p[0]*e.ux+p[1]*e.uz),R=q.map(p=>-p[0]*e.uz+p[1]*e.ux),s0=min(...S),s1=max(...S),t0=min(...R),t1=max(...R),a=(s1-s0)*(t1-t0)
  if(!m||a<m.a)m={a,ux:e.ux,uz:e.uz,s0,s1,t0,t1}}
 if(m.s1-m.s0<m.t1-m.t0)m={a:m.a,ux:-m.uz,uz:m.ux,s0:m.t0,s1:m.t1,t0:-m.s1,t1:-m.s0}
 return {largo:m.s1-m.s0,fondo:m.t1-m.t0,G:(s,t)=>[(m.s0+s)*m.ux-(m.t0+t)*m.uz,(m.s0+s)*m.uz+(m.t0+t)*m.ux]}
}
/** Hilera de casas de conjunto: cada una a la cota de su puerta, así que en la ladera bajan escalonadas. Dos frentes si el fondo
 *  da para casas espalda con espalda. De lejos van de a cuatro. */
export function* hilera(k,q,pisos,semilla){
 const {largo,fondo,G}=envolvente(horario(q)),total=max(2,round(largo/5.6)),junta=k.n===2?1:k.n?2:4,N=ceil(total/junta),H=pisos*2.5+.2,azar=i=>{const v=sin(i*12.9898+semilla%997)*43758.5453;return v-floor(v)}
 const base=[['#b98a63','#c9b694'],['#ad7552','#c4a27c'],['#c3b79d','#b48f6c']][semilla%3],doble=fondo>10.5
 let antes
 for(let i=0;i<N;i++){
  const a=largo*i/N,b=largo*(i+1)/N,p=[G(a,0),G(b,0),G(b,fondo),G(a,fondo)],Y=p.map(v=>k.altura(...v)),y=max((Y[0]+Y[1])/2,(Y[2]+Y[3])/2)+.18,pie=min(...Y)-.4-y,c=base[azar(i)<.72?0:1],[f,r]=[p[0],p[3]].map((_,j)=>j?lados([p[2],p[3]])[0]:lados([p[0],p[1]])[0]),W=b-a
  for(const e of [f,r]){
   k.paño(e,0,e.largo,y+pie,H-pie,c,k.n===2?LAD:'solid')
   if(k.n===1)for(let j=0;j<pisos;j++)k.paño(e,.7,e.largo-.7,y+j*2.5+.95,1.25,'#5b6468','solid',.04)
   if(k.n<2)continue
   const suelo=k.altura(...desde(e,W*.25,.4))+.18
   if(e===f||doble){k.paño(e,W*.12,W*.12+1.05,max(y-.6,suelo)-.05,2.15,['#5a4636','#e0ddd3','#3f4b52','#7a4a34'][floor(azar(i+7)*4)],'solid',.06);k.paño(e,W*.48-.07,W*.9+.07,y+.83,1.44,'#dcd8cc','solid',.04);k.paño(e,W*.48,W*.9,y+.9,1.3,'#424e54','glass',.07)}
   else k.paño(e,W*.4,W*.7,y+1.2,.8,'#424e54','glass',.06)
   for(let j=1;j<pisos;j++)for(const [u,v] of [[.1,.42],[.56,.9]]){k.paño(e,W*u-.07,W*v+.07,y+j*2.5+.83,1.34,'#dcd8cc','solid',.04);k.paño(e,W*u,W*v,y+j*2.5+.9,1.2,'#424e54','glass',.07)}
   if(azar(i+3)<.18)k.paño(e,0,W,y+2.45,.14,'#8f8a7e',CON,.12)
  }
  // Medianera a la vista donde la casa de al lado queda más baja, y las dos culatas de la hilera.
  for(const [x,o] of [[[p[3],p[0]],antes],[[p[1],p[2]],null]]){const e=lados(x)[0];k.paño(e,0,e.largo,y+pie,H-pie,'#a88d72')}
  antes=y
  // Azar de cada dueño: placa con lavadero y teja traslúcida, o teja de fibrocemento a dos aguas.
  if(k.n===2&&azar(i+11)<.22){k.piso(horario(p),'#a5a197',()=>y+H);const s=[G(a+.3,fondo*.3),G(b-.3,fondo*.3),G(b-.3,fondo*.62),G(a+.3,fondo*.62)];k.prisma(horario(s),y+H,2.1,'#b5a68f','#8fa9b0')}
  else dosAguas(k,p,y+H,min(1.7,fondo*.12),azar(i+5)<.85?'#7b7d7a':'#8f5a45','#a88d72',{alero:k.n===2?.15:0})
  if(i%4===3)yield
 }
 yield
}
/** Nave a dos aguas sobre un contorno casi rectangular: templo de barrio o salón. */
export function* galpon(k,q,H,{muro='#a9694f',techo='#8f9290',alza=2.4,claras=null,puertaColor='#5a4636'}={}){
 const c=yield* cuerpo(k,q,{H,filas:1,muro,techo:null,nivel:.7,paso:4,w:1.3,h:2.4,h0:1.8,marco:'#c9c2b0'}),{largo,fondo,G}=envolvente(c.q),p=[G(0,0),G(largo,0),G(largo,fondo),G(0,fondo)]
 dosAguas(k,p,c.y+H,alza,techo,muro,{mat:LAD,alero:.2});yield
 // Tejas claras repartidas.
 if(claras&&k.n)for(let i=0;i<floor(largo/5);i++)for(const v of [.22,.78]){const s=3+i*5,h=c.y+H+alza*.44+.06,A=G(s,fondo*v-.8),B=G(s+1,fondo*v-.8),C=G(s+1,fondo*v+.8),D=G(s,fondo*v+.8),d=alza*1.6/fondo*(v<.5?1:-1);losa(k,[[...A,h-d],[...B,h-d],[...C,h+d],[...D,h+d]],claras,'solid',false)}
 const e=lados(c.q).filter(f=>f.largo>fondo*.6).sort((a,b)=>a.largo-b.largo)[0];puerta(k,e,e.largo/2,2.6,2.8,puertaColor);cruz(k,desde(e,e.largo/2,-.4),c.y+H+alza-.2,1.5);yield
 return c
}
