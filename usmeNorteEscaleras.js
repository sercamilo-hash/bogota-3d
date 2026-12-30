// Escaleras de la ladera en el norte de Usme: Danubio, Palermo Sur, Diana Turbay, Libertadores, La Belleza y Juan Rey.
// Las huellas van a nivel y suben con el terreno, con canto, sardinel a los lados y baranda por pedazos. El trazo y el
// ancho salen de source/usmeNorte/escaleras.mjs, que ya descuenta las casas y la calzada.
import {altura,cargarPagina} from './relieve.js'
import {escaleras} from './usmeNorteEscalerasDatos.js'
const {hypot,round,max,min,abs,ceil,atan2}=Math
const HUELLA=['#b9b6ad','#b1aea5','#c0bdb3'],CANTO='#8a877f',BAJO='#96928a',BORDE='#a5a299',TUBOS=['#4f7d5f','#c39c3b','#4a6f97','#8f9496']
const PIEZA=4,SOBRE=.17
export const celdasEscaleras=Object.keys(escaleras)
const leer=q=>{const [a,b,c,d]=q.map(v=>v/10),L=hypot(c-a,d-b);return {a,b,L,u:(c-a)/L,v:(d-b)/L,w:q[4]/100}}
const semilla=e=>abs(round(e.a*7+e.b*13))
// Baranda en pedazos de 7 m con pasos de 2,5 m, sólo donde la subida es fuerte y sobra ancho.
function* barandas(e,h){
 if(e.w<.95||e.L<6||abs(h(e.a+e.u*e.L,e.b+e.v*e.L)-h(e.a,e.b))/e.L<.1)return
 for(let s=.8;s<e.L-3;s+=9.5)yield [s,min(e.L-.6,s+7)]
}
function* tramo(b,h,n,q){
 const e=leer(q),{a,b:c,L,u,v,w}=e,P=(s,d)=>[a+u*s-v*d,c+v*s+u*d],N=ceil(L/PIEZA),k=semilla(e)
 // y es la cota sobre el nivel del mar del juego; b.face la espera sobre el terreno de cada vértice.
 const cara=(m,p,co)=>b.face(m,p.map(([s,d,y])=>{const [x,z]=P(s,d);return [x,y-h(x,z),z]}),co)
 const suelo=(p,co)=>b.face('cement',p.map(([s,d,y])=>{const [x,z]=P(s,d);return [x,y,z]}),co)
 if(n===1){for(let i=0;i<N;i++){const s=L*i/N,t=L*(i+1)/N;suelo([[s,w,.185],[t,w,.185],[t,-w,.185],[s,-w,.185]],HUELLA[(k+i)%3])}return}
 let antes=null,piezas=0
 for(let i=0;i<N;i++){
  const s0=L*i/N,s1=L*(i+1)/N,H=s=>h(...P(s,0)),g=(H(s1)-H(s0))/(s1-s0),M=abs(g)<.06?1:max(1,min(round((s1-s0)/.32),round(abs(H(s1)-H(s0))/.165)))
  for(let j=0;j<M;j++){
   const p=s0+(s1-s0)*j/M,q=s0+(s1-s0)*(j+1)/M,co=HUELLA[(k+i+(j&1))%3]
   if(M===1&&abs(g)<.06){suelo([[p,w,SOBRE],[q,w,SOBRE],[q,-w,SOBRE],[p,-w,SOBRE]],co);antes=null;continue}
   const y=H((p+q)/2)+SOBRE
   cara('cement',[[p,w,y],[q,w,y],[q,-w,y],[p,-w,y]],co)
   if(antes!==null&&abs(y-antes)>.02){
    const sube=y>antes,lo=min(y,antes),hi=max(y,antes)
    cara('cement',sube?[[p,-w,lo],[p,w,lo],[p,w,hi],[p,-w,hi]]:[[p,w,lo],[p,-w,lo],[p,-w,hi],[p,w,hi]],BAJO)
    const f=sube?[p,p+.07]:[p-.07,p];cara('cement',[[f[0],w,hi+.004],[f[1],w,hi+.004],[f[1],-w,hi+.004],[f[0],-w,hi+.004]],CANTO)
   }
   antes=y
  }
  // Sardinel: tapa y cara interior a cada lado.
  for(const r of [-1,1]){const d=r*w,f=r*(w+.14);suelo(r>0?[[s0,f,.3],[s1,f,.3],[s1,d,.3],[s0,d,.3]]:[[s0,d,.3],[s1,d,.3],[s1,f,.3],[s0,f,.3]],BORDE);suelo(r>0?[[s0,d,.02],[s1,d,.02],[s1,d,.3],[s0,d,.3]].reverse():[[s0,d,.02],[s1,d,.02],[s1,d,.3],[s0,d,.3]],BORDE);suelo(r>0?[[s0,f,.02],[s1,f,.02],[s1,f,.3],[s0,f,.3]]:[[s0,f,.02],[s1,f,.02],[s1,f,.3],[s0,f,.3]].reverse(),BORDE)}
  if((piezas+=M*3+6)>110){piezas=0;yield}
 }
 const tubo=TUBOS[k%4]
 for(const [s,t] of barandas(e,h)){
  const m=max(1,round((t-s)/2.3)),Q=(i,y)=>{const [x,z]=P(s+(t-s)*i/m,w+.07);return [x,y,z]}
  for(let i=0;i<=m;i++){b.rod('solid',tubo,Q(i,.25),Q(i,1.1),.028,.028,4);if(i)for(const y of [1.1,.68])b.rod('solid',tubo,Q(i-1,y),Q(i,y),.026,.026,4)}
  yield
 }
 yield
}
export const sustituye=()=>false
export const huellasCentro=()=>null
export function murosInstitucionales(id,rect){
 for(const q of escaleras[id]??[]){const e=leer(q);for(const [s,t] of barandas(e,altura)){const m=(s+t)/2,d=e.w+.07;rect(e.a+e.u*m-e.v*d,e.b+e.v*m+e.u*d,t-s,.1,atan2(e.v,e.u),0,false)}}
}
export function arboladoOnce(id,d){
 const l=(escaleras[id]??[]).map(leer);if(!l.length)return
 d[3]=d[3].filter(([x,z])=>!l.some(e=>{const s=(x-e.a)*e.u+(z-e.b)*e.v,r=(z-e.b)*e.u-(x-e.a)*e.v;return s>-.5&&s<e.L+.5&&abs(r)<e.w+.6}))
 // El sendero del mapa asomaría entre las huellas: se corta donde ya hay escalera.
 const tapa=(x,z)=>l.some(e=>{const s=(x-e.a)*e.u+(z-e.b)*e.v,r=(z-e.b)*e.u-(x-e.a)*e.v;return s>.1&&s<e.L-.1&&abs(r)<.8})
 const sueltos=[];for(const z of d[2]){
  if(z[0]!==6){sueltos.push(z);continue}
  let r=[],corte=false;const cierra=()=>{if(r.length>1)sueltos.push([z[0],r,...z.slice(2)]);r=[]}
  for(let i=1;i<z[1].length;i++){
   const [a,b]=z[1][i-1],[c,f]=z[1][i],n=max(1,ceil(hypot(c-a,f-b)))
   for(let j=0;j<n;j++){const t=(j+.5)/n;if(tapa(a+(c-a)*t,b+(f-b)*t)){corte=true;if(r.length){r.push([a+(c-a)*j/n,b+(f-b)*j/n]);cierra()}}else if(!r.length)r.push([a+(c-a)*j/n,b+(f-b)*j/n])}
   if(r.length)r.push([c,f])
  }
  if(corte)cierra();else sueltos.push(z)
 }
 d[2]=sueltos
}
export async function prepararCelda(id){const [i,j]=id.split('_').map(Number);await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*150,j*256-115+b*150))))}
export function* dibujar(b,t,n,d,h){
 if(!n)return
 for(const q of escaleras[t.id]??[])yield* tramo(b,h,n,q)
}
export const sitios=[]
