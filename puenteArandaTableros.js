// Letreros en trazos y dibujos de oficio para las calles comerciales de Puente Aranda: la letra, el dibujo, el tablero, la lona y el
// aviso de lado. Mismo trazo de los barrios de Bosa. Nada de textos ni de marcas: palabras de oficio hechas con cintas rectas.
import {piezas} from './casasPiezas.js'
const {min,max,floor,hypot,abs,cos,sin,PI}=Math
// ---------- Letra de tablero: pocos trazos por letra; cada negocio la lleva más gruesa, más ancha o inclinada ----------
const O=[[.2,0],[0,.24],[0,.76],[.2,1],[.52,1],[.72,.76],[.72,.24],[.52,0]],letras={
 A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.32],[.64,.32]]],B:[.7,[[.45,.53],[0,.53],[0,1],[.42,1],[.62,.86],[.62,.66],[.45,.53],[.7,.36],[.7,.14],[.48,0],[0,0],[0,.53]]],C:[.7,[[.7,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.7,.2]]],D:[.72,[[0,0],[0,1],[.45,1],[.72,.74],[.72,.26],[.45,0],[0,0]]],
 E:[.6,[[.6,1],[0,1],[0,0],[.6,0]],[[0,.52],[.5,.52]]],F:[.58,[[.58,1],[0,1],[0,0]],[[0,.5],[.48,.5]]],G:[.74,[[.72,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.74,.2],[.74,.46],[.42,.46]]],H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.5],[.7,.5]]],I:[0,[[0,0],[0,1]]],J:[.5,[[.5,1],[.5,.2],[.34,0],[.14,0],[0,.18]]],
 L:[.56,[[0,1],[0,0],[.56,0]]],M:[.92,[[0,0],[0,1],[.46,.3],[.92,1],[.92,0]]],N:[.72,[[0,0],[0,1],[.72,0],[.72,1]]],O:[.72,O],P:[.64,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.44],[0,.44]]],Q:[.72,O,[[.44,.26],[.76,-.06]]],R:[.68,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.46],[0,.46]],[[.36,.46],[.68,0]]],
 S:[.66,[[.64,.82],[.48,1],[.18,1],[0,.86],[0,.66],[.16,.54],[.5,.46],[.66,.34],[.66,.14],[.48,0],[.16,0],[0,.18]]],T:[.72,[[0,1],[.72,1]],[[.36,1],[.36,0]]],U:[.7,[[0,1],[0,.22],[.18,0],[.52,0],[.7,.22],[.7,1]]],V:[.78,[[0,1],[.39,0],[.78,1]]],X:[.72,[[0,0],[.72,1]],[[0,1],[.72,0]]],Y:[.74,[[0,1],[.37,.46],[.74,1]],[[.37,.46],[.37,0]]],Z:[.68,[[0,1],[.68,1],[0,0],[.68,0]]]}
const hechas=new Map()
const derecho=p=>p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-b*c},0)<0?p.slice().reverse():p
// Un trazo recto por tramo, con las puntas un poco pasadas para que cierren las esquinas.
const cinta=(p,g,cerrada)=>(cerrada?[...p,p[0]]:p).slice(1).map((b,i)=>{const a=p[i],l=hypot(b[0]-a[0],b[1]-a[1])||1,u=(b[0]-a[0])/l*g/2,v=(b[1]-a[1])/l*g/2,e=.42;return [[a[0]-u*e-v,a[1]-v*e+u],[a[0]-u*e+v,a[1]-v*e-u],[b[0]+u*e+v,b[1]+v*e-u],[b[0]+u*e-v,b[1]+v*e+u]]})
// Trazos de una palabra centrada en x=0, de alto 1, y su ancho. g: grueso; cae: inclinación.
export function palabra(t,g=.17,cae=0){
 const k=t+g+'/'+cae;if(hechas.has(k))return hechas.get(k)
 const l=[];let u=0
 for(const c of t.normalize('NFD')){
  if(c===' '){u+=.42;continue}
  if(c==='\u0301'){l.push([[u-.46-g,1.16],[u-.3-g,1.16],[u-.14-g,1.38],[u-.34-g,1.38]]);continue}
  if(c==='\u0303'){l.push([[u-.86,1.14],[u-.42,1.2],[u-.42,1.34],[u-.86,1.28]]);continue}
  const [w,...z]=letras[c]??[0];if(!z.length)continue
  for(const p of z)l.push(...cinta(p,g,p===O).map(q=>q.map(([x,y])=>[x+u,y])))
  u+=w+g+.13
 }
 const W=u-.13,o={ancho:W,trazos:l.map(q=>derecho(q.map(([x,y])=>[x-W/2+g/2+(y-.5)*cae,y])))}
 hechas.set(k,o);return o
}
// ---------- Dibujo de cada oficio, en un cuadro de 1 x 1; contorno y color: 1 el de la letra, 0 el del detalle, 2 el del fondo, 3 hueso, 4 carne ----------
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],bola=(x,y,r,s=r,n=10)=>Array.from({length:n},(_,i)=>[x+cos(i/n*2*PI)*r,y+sin(i/n*2*PI)*s])
export const dibujos={
 cruz:[[rect(.36,.04,.64,.96),0],[rect(.04,.36,.96,.64),0]],
 pan:[[bola(.5,.44,.5,.3),0],...[.26,.48,.7].map(x=>[[[x-.09,.42],[x-.01,.42],[x+.09,.68],[x+.01,.68]],2])],
 poste:[[rect(.34,.1,.66,.9),1],...[.14,.36,.58].map(y=>[[[.34,y],[.66,y+.14],[.66,y+.26],[.34,y+.12]],0]),[rect(.26,.88,.74,1),1],[rect(.26,0,.74,.12),1]],
 llave:[[[[.1,.04],[.22,.0],[.72,.62],[.6,.72]],1],[bola(.76,.8,.24,.22,8),1],[[[.68,.8],[.86,.76],[1,1],[.8,1.02]],2]],
 lapiz:[[[[.08,.08],[.3,.14],[.94,.8],[.8,.94],[.14,.3]],0],[[[.04,.04],[.24,.1],[.1,.24]],1]],
 olla:[[rect(.12,.1,.88,.6),0],[rect(.02,.44,.98,.54),0],[rect(.08,.64,.92,.74),1],[rect(.42,.74,.58,.86),1]],
 globo:[[bola(.34,.62,.28,.34),0],[bola(.7,.7,.24,.3),1],[[[.32,.0],[.36,.0],[.36,.3],[.32,.3]],1],[[[.67,.1],[.71,.1],[.72,.42],[.68,.42]],1]],
 res:[[[[.06,.42],[.2,.12],[.6,.06],[.94,.3],[.96,.66],[.66,.94],[.26,.9],[.08,.7]],3],[[[.14,.44],[.25,.2],[.58,.15],[.86,.34],[.88,.62],[.63,.85],[.3,.81],[.16,.66]],4],[rect(.42,.3,.5,.8),3],[rect(.24,.64,.7,.72),3]],
 fruta:[[bola(.5,.42,.42,.4),0],[[[.46,.78],[.54,.78],[.58,1],[.5,1]],1],[[[.56,.86],[.76,.84],[.94,.98],[.7,1.02]],1]],
 gancho:[[[[.0,.3],[.5,.62],[1,.3],[1,.2],[.0,.2]],1],[[[.14,.27],[.5,.5],[.86,.27]],2],[rect(.46,.58,.54,.92),1]],
 celular:[[rect(.24,.0,.76,1),1],[rect(.3,.14,.7,.88),0]],
 rueda:[[bola(.5,.5,.48,.48,12),1],[bola(.5,.5,.32,.32,12),2],[bola(.5,.5,.1,.1,6),1],[rect(.47,.16,.53,.84),1],[rect(.16,.47,.84,.53),1]],
 bolsa:[[[[.12,.0],[.88,.0],[.8,.66],[.2,.66]],0],[[[.3,.62],[.38,.62],[.42,.9],[.34,.9]],1],[[[.62,.62],[.7,.62],[.66,.9],[.58,.9]],1],[rect(.34,.84,.66,.92),1]]
}
// Las caras son de tres o cuatro puntas: los redondos se parten en abanico.
for(const k in dibujos)dibujos[k]=dibujos[k].flatMap(([q,t],i)=>{const p=derecho(q),r=[];for(let j=1;j<p.length-1;j+=2)r.push([[p[0],p[j],p[j+1],...p[j+2]?[p[j+2]]:[]],t,i]);return r})
const tono=c=>parseInt(c.slice(1),16)
const caja=(c,s0,s1,y0,y1,o0,o1,color)=>{const {b,P}=c;for(const q of [[P(s0,y0,o0),P(s0,y0,o1),P(s1,y0,o1),P(s1,y0,o0)],[P(s0,y1,o1),P(s0,y1,o0),P(s1,y1,o0),P(s1,y1,o1)],[P(s0,y0,o0),P(s0,y1,o0),P(s0,y1,o1),P(s0,y0,o1)],[P(s1,y0,o1),P(s1,y1,o1),P(s1,y1,o0),P(s1,y0,o0)]])b.face('solid',q,color)}
/** Tablero de un local. s0 y s1, sus puntas; y, la base; o, la cara de atrás. Con `pieza`, un aviso pintado de la lámina; si no, la
 *  palabra en trazos, con el dibujo del oficio a un lado, marco, franja o letras sueltas sobre la pared según `j`. */
export function tablero(c,s0,s1,y,h,o,[fondo,letra,detalle],texto,dibujo,j,pieza){
 const {b,n,P,cara,col,poner}=c,suelta=!pieza&&j>.82,D=suelta?.04:.12,L=s1-s0;cara('solid',col(fondo),s0,s1,y,y+h,o+D);if(n<2)return
 const F=tono(fondo),tinta=[tono(detalle),tono(letra),F,0xefe4cf,0xb8433c];caja(c,s0,s1,y,y+h,o,o+D,F)
 if(pieza){const w=min(L-.16,h*3.9);poner(pieza,(s0+s1)/2,y+(h-w*.2)/2,o+D+.012,w,w*.2);return}
 const raya=(a,e,l,t,k)=>cara('solid',col(k),a,e,l,t,o+D+.006)
 if(j<.24){raya(s0+.05,s1-.05,y+.05,y+.09,letra);raya(s0+.05,s1-.05,y+h-.09,y+h-.05,letra)}else if(j<.5)raya(s0,s1,y,y+.12,detalle)
 const con=dibujo&&L>2.3&&!(j>=.24&&j<.34),lado=con?min(h*.68,.62):0,grueso=[.19,.24,.28][floor(j*37)%3],cae=floor(j*53)%3?0:.2
 const {ancho,trazos}=palabra(texto,grueso,cae),util=L-.36-(con?lado+.16:0),H=min(h*(suelta?.6:.5),util/ancho*1.25);if(H<.09)return
 // P crece hacia la izquierda de quien mira el frente: el dibujo va del lado de s1.
 const k=min(H*(.98+.22*(floor(j*71)%2)),util/ancho),total=ancho*k+(con?lado+.16:0),izq=(s0+s1)/2+total/2,m=izq-(con?lado+.16:0)-ancho*k/2,y0=y+h*(j>=.24&&j<.5?.52:.47)-H/2,z=o+D+(suelta?.05:.012)
 for(const q of trazos)b.face('solid',q.map(([a,e])=>P(m-a*k,y0+e*H,z)),tinta[1])
 if(con)for(const [q,t,i] of dibujos[dibujo])b.face('solid',q.map(([a,e])=>P(izq-a*lado,y+(h-lado)/2+e*lado,z+i*.003)),tinta[t])
}
// Lona inclinada con su faldón, por debajo del tablero.
export function lona(c,s0,s1,y,o,color){
 const {b,P,cara,col,n}=c,f=o+.95,q=[P(s0,y,o),P(s0,y-.34,f),P(s1,y-.34,f),P(s1,y,o)];b.face('solid',[q[1],q[0],q[3],q[2]],col(color));cara('solid',col(color).multiplyScalar(.86),s0,s1,y-.55,y-.34,f)
 if(n===2)b.face('solid',q,col(color).multiplyScalar(.55))
}
// Aviso de lado, perpendicular a la fachada, con sus dos caras.
export function bandera({b,P,vuelo,col},pieza,s,y){
 const [a,g,e,k,,,fam='']=piezas[pieza],i=vuelo+.1,f=i+.55;for(const [A,E,d] of [[i,f,-.012],[f,i,.012]])b.face('carpinteria'+fam,[P(s+d,y,A),P(s+d,y+1.7,A),P(s+d,y+1.7,E),P(s+d,y,E)],col('#ffffff'),[e,1-g,e,1-k,a,1-k,a,1-g])
}
