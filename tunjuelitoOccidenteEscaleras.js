// Escaleras de la ladera, de Candelaria La Nueva a Potosí: los pasos peatonales que trepan entre las casas. En el mapa eran un sendero
// en rampa. Cada peldaño sigue el terreno; por eso se sube a pie sin piso propio. Llevan sardinel a los lados y pasamanos blanco, como
// los de Sierra Morena. Trazos: tunjuelitoOccidenteEscalerasDatos.js. El método es el de sanCristobalEscaleras.js.
import {cargarPagina} from './relieve.js'
import {escaleras} from './tunjuelitoOccidenteEscalerasDatos.js'
const {hypot,min,max,floor,ceil,round,abs}=Math
export const celdasEscaleras=Object.keys(escaleras).sort()
const puntos=([,...q])=>Array.from({length:q.length/2},(_,i)=>[q[2*i],q[2*i+1]])
const tramos=Object.fromEntries(celdasEscaleras.map(id=>[id,escaleras[id].map(e=>({w:e[0],p:puntos(e)}))]))
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const cerca=(id,x,z,m)=>tramos[id].some(({w,p})=>p.slice(1).some((b,i)=>seg(x,z,p[i],b)<w/2+m))
export async function prepararCelda(id){const [i,j]=id.split('_').map(Number);await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*150,j*256-115+b*150).catch(()=>{}))))}
export function arboladoOnce(id,d){
 if(!tramos[id]||d.escalerasTO)return
 d.escalerasTO=true
 // El sendero del mapa que corre por la escalera queda sólo para el minimapa; lo que sigue por fuera de ella se conserva.
 const resto=[]
 for(const z of d[2]){
  if(z[0]!==6||z[2]||z[1].length<2)continue
  const partes=[];let q=[],toca=false
  for(let i=1;i<z[1].length;i++){const a=z[1][i-1],b=z[1][i],n=ceil(hypot(b[0]-a[0],b[1]-a[1])/1.5)||1
   for(let k=0;k<n;k++){const f=t=>[a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n];if(cerca(id,...f(k+.5),.3)){toca=true;if(q.length)partes.push(q);q=[]}else{if(!q.length)q.push(f(k));if(k===n-1)q.push(b);else if(cerca(id,...f(k+1.5),.3))q.push(f(k+1))}}}
  if(!toca)continue
  if(q.length)partes.push(q);z[2]='mapa';for(const l of partes)if(l.length>1&&hypot(l.at(-1)[0]-l[0][0],l.at(-1)[1]-l[0][1])>1)resto.push([6,l])
 }
 d[2].push(...resto)
 d[3]=d[3].filter(([x,z])=>!cerca(id,x,z,.6))
}
const HUELLA='#c3beb2',FRENTE='#9b968b',CANTO='#aaa59a',TUBO='#dcdfdc',BORDE=['#b3aea3','#a8a399','#a24a46','#cfccc2']
export function* dibujar(b,t,n,d,altura){
 const lista=tramos[t.id];if(!lista||!n)return
 let hechos=0
 for(const {w,p} of lista){
  // En una de cada cuatro los vecinos pintaron el sardinel a tramos rojos.
  const rojo=abs(round(p[0][0]*3+p[0][1]))%4===0
  for(let i=1;i<p.length;i++){
   const a=p[i-1],q=p[i],L=hypot(q[0]-a[0],q[1]-a[1]);if(L<.05)continue
   const u=(q[0]-a[0])/L,v=(q[1]-a[1])/L,P=(s,o,h)=>[a[0]+u*s-v*o,h,a[1]+v*s+u*o],y=(s,o=0)=>altura(a[0]+u*s-v*o,a[1]+v*s+u*o),W=w/2
   const cara=(pts,c)=>{b.face('solid',pts.map(([x,h,z])=>[x,h-altura(x,z),z]),c)}
   if(n<2){// A media distancia, una rampa de concreto con el tono de los peldaños.
    for(let s=0,m=ceil(L/7);s<m;s++){const e=L*s/m,f=L*(s+1)/m;b.face('cement',[P(e,W,.2),P(f,W,.2),P(f,-W,.2),P(e,-W,.2)],'#b2ada1',[0,0,(f-e)/2,0,(f-e)/2,W,0,W])}
    continue}
   let s=0,previa=null
   while(s<L-.02){
    // Fondo del peldaño: el que da 17 cm de alzada con la pendiente de ahí, entre 28 cm y 1,4 m.
    const g=abs(y(min(L,s+.6))-y(s))/max(.05,min(.6,L-s)),f=min(L-s,max(.28,min(1.4,.17/max(.01,g)))),e=L-s-f<.2?L:s+f,h=(y(s)+y(e))/2+.24
    cara([P(s,W,h),P(e,W,h),P(e,-W,h),P(s,-W,h)],hechos%4?HUELLA:'#bbb6aa')
    if(previa!==null&&abs(h-previa)>.015){const sube=h>previa,lo=min(h,previa),hi=max(h,previa),c=[P(s,W,lo),P(s,W,hi),P(s,-W,hi),P(s,-W,lo)];cara(sube?c:c.reverse(),FRENTE)}
    if(w<=1.25)for(const o of [-W,W]){const lo=min(y(s,o),y(e,o))-.15;if(h-lo<.05)continue;const c=[P(s,o,lo),P(e,o,lo),P(e,o,h),P(s,o,h)];cara(o>0?c:c.reverse(),CANTO)}
    if(previa===null&&i===1){const lo=min(y(0,W),y(0,-W))-.2;cara([P(s,W,lo),P(s,W,h),P(s,-W,h),P(s,-W,lo)],FRENTE)}
    if(e>=L-.02&&i===p.length-1){const lo=min(y(L,W),y(L,-W))-.2;cara([P(e,-W,lo),P(e,-W,h),P(e,W,h),P(e,W,lo)],FRENTE)}
    previa=h;s=e;if(++hechos%60===0)yield
   }
   // Sardinel a los lados: sigue la pendiente, un poco más alto que las huellas.
   if(w>1.25)for(let k=0,m=ceil(L/2.4);k<m;k++){
    const e=L*k/m,f=L*(k+1)/m,Y=(s,o)=>y(s)+.2+(abs(y(L)-y(0))/L)*.16+.13,c=BORDE[rojo?k%2?2:3:k%5<3?0:1]
    for(const o of [-1,1]){const A=o*W,B=o*(W-.13),a=max(A,B),d=min(A,B);cara([P(e,a,Y(e)),P(f,a,Y(f)),P(f,d,Y(f)),P(e,d,Y(e))],c);const g=[P(e,B,Y(e)-.3),P(e,B,Y(e)),P(f,B,Y(f)),P(f,B,Y(f)-.3)];cara(o>0?g.reverse():g,c);const lo=s=>min(y(s,A),y(s))-.15,h=[P(e,A,lo(e)),P(f,A,lo(f)),P(f,A,Y(f)),P(e,A,Y(e))];cara(o>0?h:h.reverse(),CANTO)}
   }
   // Pasamanos de tubo por un lado, sólo donde de verdad se sube.
   if(w>1.5&&abs(y(0)-y(L))/L>.12&&L>3){const m=ceil(L/2.8),o=W-.1,A=k=>{const q=P(L*k/m,o,0);return [q[0],1.12,q[2]]};for(let k=0;k<=m;k++){const q=A(k);b.rod('solid',TUBO,[q[0],.1,q[2]],q,.028,.028,4);if(k)b.rod('solid',TUBO,A(k-1),q,.028,.028,4)}yield}
  }
  yield
 }
}
