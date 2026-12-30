// Escaleras de barrio de Ciudad Bolívar: los pasos que trepan entre las casas de Juan Pablo II, Manitas, El Paraíso, Illimaní, Bella Flor
// y El Tesoro. Cada peldaño va a nivel y sigue el terreno, con sus costados cerrados, sardinel y baranda por pedazos; cerca del cable y
// del parque Illimaní las contrahuellas van pintadas. Trazo y ancho: source/ciudadBolivar/escaleras.mjs.
import {altura as suelo,cargarPagina} from './relieve.js'
import {escaleras} from './bolivarEscalerasDatos.js'
const {hypot,round,max,min,abs,atan2,ceil}=Math
const SOBRE=.175 // el prado de los parques va a 14 cm
const HUELLA=['#c3beb2','#bab5a9','#c8c3b8'],FRENTE='#98948a',CANTO='#a29e94',TUBOS=['#4f7d5f','#c39c3b','#4a6f97','#8f9496']
const PINTURA=['#3f7fae','#d8a23f','#4c9c84','#c2607f','#8a6bab','#cf7443']
export const celdasEscaleras=Object.keys(escaleras)
const leer=q=>{const [a,b,c,d]=q.map(v=>v/10),L=hypot(c-a,d-b);return {a,b,L,u:(c-a)/L,v:(d-b)/L,w:q[4]/100,color:q[5]}}
const semilla=e=>abs(round(e.a*7+e.b*13))
// Baranda en pedazos de 7 m con pasos de 2,5 m, sólo donde la subida es fuerte y sobra ancho.
function* barandas(e,h){
 if(e.w<.95||e.L<6||abs(h(e.a+e.u*e.L,e.b+e.v*e.L)-h(e.a,e.b))/e.L<.1)return
 for(let s=.8;s<e.L-3;s+=9.5)yield [s,min(e.L-.6,s+7)]
}
function* tramo(b,h,n,q){
 const e=leer(q),{a,b:c,L,u,v,w}=e,k=semilla(e),P=(s,d)=>[a+u*s-v*d,c+v*s+u*d],y=(s,d=0)=>h(...P(s,d))
 // Las cotas van sobre el nivel del juego; b.face las espera sobre el terreno de cada vértice.
 const cara=(p,co)=>b.face('solid',p.map(([s,d,f])=>{const [x,z]=P(s,d);return [x,f-h(x,z),z]}),co)
 if(n===1){// A media distancia, una rampa del tono de los peldaños.
  for(let s=0,m=ceil(L/7);s<m;s++){const f=L*s/m,g=L*(s+1)/m;b.face('cement',[[f,w],[g,w],[g,-w],[f,-w]].map(([s,d])=>{const [x,z]=P(s,d);return [x,.21,z]}),e.color&&s%2?'#b9a9a4':'#b2ada1',[0,0,(g-f)/2,0,(g-f)/2,w,0,w])}
  return}
 let s=0,antes=0,previa=null,i=0
 while(s<L-.02){
  // Fondo del peldaño: el que da 17 cm de alzada con la pendiente de ahí, entre 28 cm y 1,4 m.
  const g=abs(y(min(L,s+.6))-y(s))/max(.05,min(.6,L-s)),f=min(L-s,max(.28,min(1.4,.17/max(.01,g)))),t=L-s-f<.2?L:s+f
  // Cada orilla queda por encima de su punto más alto: el prado va 14 cm sobre el terreno y se metía en dientes. A lo ancho sigue la
  // ladera; si el terreno se comba en la mitad, sube todo el peldaño.
  const D=max(y(s,w),y(t,w)),E=max(y(s,-w),y(t,-w)),comba=max(0,max(y(s),y(t))-(D+E)/2),H=[D+comba+SOBRE,E+comba+SOBRE],h=(d,p=H)=>d>0?p[0]:p[1]
  const pinta=e.color?PINTURA[(k+(i>>1))%6]:null
  cara([[s,w,H[0]],[t,w,H[0]],[t,-w,H[1]],[s,-w,H[1]]],HUELLA[(k+i)%3])
  if(previa!==null&&abs(H[0]+H[1]-previa[0]-previa[1])>.03){
   const sube=H[0]+H[1]>previa[0]+previa[1],lo=sube?previa:H,hi=sube?H:previa,r=[[s,w,lo[0]],[s,w,hi[0]],[s,-w,hi[1]],[s,-w,lo[1]]];cara(sube?r:r.reverse(),pinta??FRENTE)
   // El canto va pintado sobre la huella de arriba: así la pintura se ve también bajando.
   if(pinta){const q=sube?min(t,s+.13):s,c=sube?s:s-min(.13,s-antes);cara([[c,w,hi[0]+.006],[q,w,hi[0]+.006],[q,-w,hi[1]+.006],[c,-w,hi[1]+.006]],pinta)}
  }
  for(const o of [-w,w]){const l0=min(y(s,o),y(t,o))-.2,r=[[s,o,l0],[t,o,l0],[t,o,h(o)],[s,o,h(o)]];cara(o>0?r:r.reverse(),CANTO)}
  const pie=s=>min(y(s,w),y(s,-w))-.25
  if(previa===null)cara([[0,-w,pie(0)],[0,w,pie(0)],[0,w,H[0]],[0,-w,H[1]]].reverse(),FRENTE)
  if(t>=L-.02)cara([[L,-w,pie(L)],[L,w,pie(L)],[L,w,H[0]],[L,-w,H[1]]],FRENTE)
  previa=H;antes=s;s=t;if(++i%22===0)yield
 }
 // Sardinel bajo a los dos lados, donde queda campo.
 if(w>.85)for(let j=0,m=ceil(L/2.6);j<m;j++)for(const r of [-1,1]){const f=L*j/m,g=L*(j+1)/m,o=r*w,O=r*(w+.13),Y=(s,d)=>y(s,d)+.4,t=r>0?[[f,O,Y(f,o)],[g,O,Y(g,o)],[g,o,Y(g,o)],[f,o,Y(f,o)]]:[[f,o,Y(f,o)],[g,o,Y(g,o)],[g,O,Y(g,o)],[f,O,Y(f,o)]];cara(t,'#aca89e')
  for(const [d,m] of [[O,r],[o,-r]]){const c=[[f,d,y(f,d)-.1],[g,d,y(g,d)-.1],[g,d,Y(g,o)],[f,d,Y(f,o)]];cara(m>0?c:c.reverse(),CANTO)}
  if(j%8===7)yield}
 const tubo=TUBOS[k%4]
 for(const [s0,t0] of barandas(e,h)){
  const m=max(1,round((t0-s0)/2.3)),Q=(i,f)=>{const [x,z]=P(s0+(t0-s0)*i/m,w+.07);return [x,f,z]}
  for(let i=0;i<=m;i++){b.rod('solid',tubo,Q(i,.25),Q(i,1.18),.028,.028,4);if(i)for(const f of [1.18,.74])b.rod('solid',tubo,Q(i-1,f),Q(i,f),.026,.026,4)}
  yield
 }
 yield
}
export const sustituye=()=>false
export function murosInstitucionales(id,rect){
 for(const q of escaleras[id]??[]){const e=leer(q);for(const [s,t] of barandas(e,suelo)){const m=(s+t)/2,d=e.w+.07;rect(e.a+e.u*m-e.v*d,e.b+e.v*m+e.u*d,t-s,.1,atan2(e.v,e.u),0,false)}}
}
export function arboladoOnce(id,d){
 const l=(escaleras[id]??[]).map(leer);if(!l.length||d.escalerasCB)return
 d.escalerasCB=true
 const en=(e,x,z)=>[(x-e.a)*e.u+(z-e.b)*e.v,(z-e.b)*e.u-(x-e.a)*e.v]
 d[3]=d[3].filter(([x,z])=>!l.some(e=>{const [s,r]=en(e,x,z);return s>-.5&&s<e.L+.5&&abs(r)<e.w+.7}))
 // El sendero del mapa asomaría entre las huellas: se corta donde ya hay escalera y queda sólo para el minimapa.
 const tapa=(x,z)=>l.some(e=>{const [s,r]=en(e,x,z);return s>.1&&s<e.L-.1&&abs(r)<.8}),resto=[]
 for(const z of d[2]){
  if(z[0]!==6||z[2]||z[1].length<2)continue
  const partes=[];let r=[],corte=false;const cierra=()=>{if(r.length>1&&hypot(r.at(-1)[0]-r[0][0],r.at(-1)[1]-r[0][1])>1)partes.push([6,r]);r=[]}
  for(let i=1;i<z[1].length;i++){
   const [a,b]=z[1][i-1],[c,f]=z[1][i],n=max(1,ceil(hypot(c-a,f-b))),p=t=>[a+(c-a)*t/n,b+(f-b)*t/n]
   for(let j=0;j<n;j++)if(tapa(...p(j+.5))){corte=true;if(r.length){r.push(p(j));cierra()}}else if(!r.length)r.push(p(j))
   if(r.length)r.push([c,f])
  }
  if(corte){cierra();z[2]='mapa';resto.push(...partes)}
 }
 d[2].push(...resto)
}
export async function prepararCelda(id){const [i,j]=id.split('_').map(Number);await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*127,j*256-115+b*127).catch(()=>{}))))}
export function* dibujar(b,t,n,d,h){if(n)for(const q of escaleras[t.id]??[])yield* tramo(b,h,n,q)}
