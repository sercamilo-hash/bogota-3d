// Piezas del campo que comparten guaymaralZona.js y guaymaralNorte.js.
import {altura} from './relieve.js'
const {hypot,max,abs,floor,round,sin}=Math
export const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
// Un solo tono de pasto en toda la zona: [material, color, metros por repetición, clave].
export const PRADO=['grass',0x99d49d,7,'zonaPasto']
// Invernadero de plástico: naves en fila a lo largo del lado mayor, con cubierta de dos caídas y costados más opacos.
export function invernadero(b,r,n){
 const L=(p,q)=>hypot(p[0]-q[0],p[1]-q[1]);if(L(r[0],r[1])<L(r[1],r[2]))r=[r[1],r[2],r[3],r[0]]
 if((r[1][0]-r[0][0])*(r[2][1]-r[1][1])-(r[1][1]-r[0][1])*(r[2][0]-r[1][0])<0)r=[r[1],r[0],r[3],r[2]]
 const [A,B,C,D]=r,l=L(A,B),m=max(1,round(l/(n===2?8:n?24:40))),y0=altura((A[0]+C[0])/2,(A[1]+C[1])/2),P=(p,q,t,y)=>{const x=p[0]+(q[0]-p[0])*t,z=p[1]+(q[1]-p[1])*t;return [x,y+y0-altura(x,z),z]},T=[0xd9dee0,0xcdd4d7,0xe3e6e6]
 const cara=(c,...p)=>b.face('solid',p,c)
 for(let i=0;i<m;i++){
  const s=i/m,e=(i+1)/m,k=(s+e)/2,c=T[(i*5+round(abs(A[0])))%3]
  cara(c,P(D,C,s,2.9),P(D,C,k,4.7),P(A,B,k,4.7),P(A,B,s,2.9));cara(tenue(c),P(D,C,k,4.7),P(D,C,e,2.9),P(A,B,e,2.9),P(A,B,k,4.7))
  if(n===2){cara(0xaeb8b6,P(A,B,s,-.4),P(A,B,s,2.9),P(A,B,k,4.7),P(A,B,e,2.9));cara(0xaeb8b6,P(A,B,s,-.4),P(A,B,e,2.9),P(A,B,e,-.4));cara(0xaeb8b6,P(D,C,e,-.4),P(D,C,e,2.9),P(D,C,k,4.7),P(D,C,s,2.9));cara(0xaeb8b6,P(D,C,e,-.4),P(D,C,s,2.9),P(D,C,s,-.4))}
 }
 for(const [p,q] of [[D,A],[B,C]])cara(0xb9c1c0,P(p,q,0,-.4),P(p,q,0,2.9),P(p,q,1,2.9),P(p,q,1,-.4))
}
const tenue=c=>(c&0xfefefe)-((c>>3)&0x1f1f1f)
