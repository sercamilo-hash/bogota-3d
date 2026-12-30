// Patios del Portal Tunal: asfalto, articulados parqueados en espiga y la carpa blanca del taller. Medidas de la aérea.
// Los buses que operan los pone la flota de TransMilenio; éstos están quietos.
import {marco,piezas,registro,celdaDe} from './hitosOccidentePiezas.js'
import {altura} from './relieve.js'
const {cos,sin,PI,max,min,hypot,round,abs}=Math
// Píxel de la aérea de 520 m y 1024 píxeles centrada en (-3180,14900).
const A=(u,v)=>{const e=(u-512)*520/1024,n=(512-v)*520/1024;return [-3180+.889*e-.4579*n,14900-.4579*e-.889*n]}
export const patios=[[[398,472],[436,398],[455,398],[480,476],[507,602],[452,684],[428,640],[402,545]],[[246,330],[284,240],[268,150],[345,112],[398,182],[412,300],[384,330],[352,392],[300,428],[250,420]]].map(p=>p.map(q=>A(...q)))
const enPatio=([x,z])=>patios.some(r=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s})
// Cada grupo: centro en la aérea, filas de buses a lo ancho y a lo largo.
const grupos=[[444,446,5,2],[408,503,2,2],[486,572,4,2],[458,612,4,2],[350,306,8,3],[292,338,3,2],[362,360,3,1]]
const U=[-.229,-.973],V=[.973,-.229],GIRO=Math.atan2(U[1],U[0])
export const quietos=grupos.flatMap(([u,v,n,m],g)=>{const c=A(u,v);return Array.from({length:n*m},(_,i)=>{const a=(i%n-(n-1)/2)*3.5,b=((i/n|0)-(m-1)/2)*19.4+a*.55;return [c[0]+V[0]*a+U[0]*b,c[1]+V[1]*a+U[1]*b,(i*5+g*3)%13]})}).filter(([x,z,k])=>k!==5&&k!==9&&[[-9.4,-1.6],[9.4,-1.6],[9.4,1.6],[-9.4,1.6]].every(([a,b])=>enPatio([x+U[0]*a+V[0]*b,z+U[1]*a+V[1]*b]))&&hypot(x+3268,z-14866)>24&&hypot(x+3334,z-14785)>38).filter(([x,z],i,l)=>!l.slice(0,i).some(([a,b])=>abs((a-x)*V[0]+(b-z)*V[1])<3&&abs((a-x)*U[0]+(b-z)*U[1])<18.6))
const ROJO='#c0272d',NEGRO='#202326',AMARILLO='#e8b62c'
// Articulado de 18 m visto de fuera: dos cuerpos, fuelle, franja de vidrio, puertas y llantas.
function bus(b,n,T,[x,z,k]){
 const m=marco(x,z,U[0],U[1]),y=altura(x,z)+.2,p=piezas(b,altura,T,n,m,y),col=k===3?'#d9b22e':ROJO
 for(const [u,L] of [[4.05,9.6],[-5.35,7.2]]){
  p.caja('solid',col,u,0,L,2.55,.38,2.72);if(!n)continue
  for(const s of [-1,1])p.caja('solid',NEGRO,u,s*1.275,L-.7,.03,1.45,1.05)
  p.caja('solid','#d8d8d4',u+.4,0,min(3,L*.4),1.7,3.1,.22)
  if(n===2)for(const s of [-1,1])for(const d of u>0?[2.9,-2.4]:[-1.4]){const c=[u+d,s*1.2,.5];p.barra('solid','#17181a',[c[0],s*1.08,.5],[c[0],s*1.3,.5],.5,9)}
 }
 p.caja('solid','#3a3d40',-1.25,0,1.1,2.35,.5,2.5)
 if(!n)return
 p.caja('solid',NEGRO,8.86,0,.03,2.2,1.25,1.35);p.caja('solid',AMARILLO,8.87,0,.03,1.5,2.68,.26);p.caja('solid',NEGRO,-8.96,0,.03,1.9,1.6,.95)
 if(n===2)for(const s of [-.95,.95])p.caja('solid','#eceae2',8.88,s,.03,.3,.72,.2)
}
// Carpa tensada de tres puntas sobre mástiles, con las fosas a los lados.
const CARPA=marco(-3334,14785,.765,.643)
function* carpa(k){
 const L=48,W=38,N=3,b='#eeece4'
 for(let i=0;i<N;i++){
  const u0=-L/2+L*i/N,u1=u0+L/N,m=(u0+u1)/2,e=[[u0,-W/2],[u1,-W/2],[u1,W/2],[u0,W/2]],q=e.map(([u,v],j)=>k.P(u,v,5.6))
  // Cada paño baja en curva: un anillo intermedio más hundido.
  const r=e.map(([u,v])=>k.P(m+(u-m)*.45,v*.45,7.4)),c=k.P(m,0,11.2)
  for(let j=0;j<4;j++){const h=(j+1)%4;for(const l of [[q[j],q[h],r[h],r[j]],[r[j],r[h],c]]){k.b.face('solid',l,j%2?b:'#dfddd4');k.b.face('solid',[...l].reverse(),'#b9b7ae')}}
  k.barra('solid','#9a9fa1',[m,0,0],[m,0,11],.16,6);if(k.n)for(const v of [-W/2,W/2])k.barra('solid','#9a9fa1',[u0+.4,v,0],[u0+.4,v,5.6],.12,5)
  yield
 }
 if(k.n)for(const v of [-W/2,W/2])k.barra('solid','#9a9fa1',[L/2-.4,v,0],[L/2-.4,v,5.6],.12,5)
 k.caja('cement','#b9b5aa',0,0,L-8,1.2,0,.9);yield
}
export const sitios=[{nombre:'Carpa del patio Portal Tunal',m:CARPA,predios:[2213778947],celda:celdaDe([-3334,14785]),cota:()=>max(...[[0,0],[24,19],[-24,19],[24,-19],[-24,-19]].map(q=>altura(...CARPA.p(...q))))+.12,cuerpos:{banco:[-20,20,-.6,.6]},arma:carpa,muebles:[-23.6,-7.6,8.4,23.6].flatMap(u=>[-19,19].map(v=>[u,v,.3,.3]))}]
const base=registro(sitios)
export const celdasPortal=[...new Set([...quietos.map(q=>celdaDe(q)),...patios.flat().map(q=>celdaDe(q)),sitios[0].celda])]
export const {sustituye,huellasCentro,prepararCelda}=base
export function arboladoOnce(id,d){base.arboladoOnce(id,d);d[3]=d[3].filter(a=>!enPatio(a));d[2]=d[2].filter(z=>!(z[0]>=6&&z[0]<9&&z[1].every(enPatio)))}
export function murosInstitucionales(id,rect){base.murosInstitucionales(id,rect);for(const [x,z] of quietos)if(celdaDe([x,z])===id)rect(x,z,18.1,2.6,GIRO,0,false)}
export function* dibujar(b,t,n,d,h,T,mats){
 yield* base.dibujar(b,t,n,d,h,T,mats)
 const [i,j]=t.id.split('_').map(Number),k=piezas(b,h,T,n,marco(0,0,1,0),0)
 // El asfalto se corta por celda; las juntas van con la misma textura.
 for(const p of patios){let r=p;for(const [e,v,g] of [[0,i*256-128,1],[0,i*256+128,-1],[1,j*256-243,1],[1,j*256+13,-1]])r=r.flatMap((q,m)=>{const o=r[(m+r.length-1)%r.length],a=(o[e]-v)*g,c=(q[e]-v)*g,s=[];if(a*c<0){const t=a/(a-c);s.push([o[0]+(q[0]-o[0])*t,o[1]+(q[1]-o[1])*t])}if(c>=0)s.push(q);return s});if(r.length>2){k.pisoLibre(r,'#93969a','road',.205,8);yield}}
 let c=0;for(const q of quietos)if(celdaDe(q)===t.id){bus(b,n,T,q);if(++c%3===0)yield}
}
