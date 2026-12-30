// Lo que el mapa dejaba en concreto entre Fontibón y el río: la ronda verde del río Bogotá, del Fucha y de los canales, con su monte; prados;
// patios de recebo de camiones; el patio de contenedores de la Cali; y el patio de TransMilenio del Portal El Dorado con los articulados
// parqueados en espiga. Los que ruedan los pone la flota; éstos están quietos. Datos: fontibonRondaDatos.js.
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {caja,celdaDe,dentro} from './almacenesMarcas.js'
import {enCelda,tender} from './fontibonHumedales.js'
import {orillas,prados,patios,patioTM,filas,contenedores,ajenas} from './fontibonRondaDatos.js'
const {hypot,min,max,floor,ceil,sin,atan2,PI}=Math
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const aSeg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const cajaDe=p=>{const X=p.map(q=>q[0]),Z=p.map(q=>q[1]);return [min(...X),max(...X),min(...Z),max(...Z)]},enCaja=([a,b,c,d],x,z,m=0)=>x>=a-m&&x<=b+m&&z>=c-m&&z<=d+m
const RONDA=34,suelos=[...patios,[patioTM,'#93969a']].map(([p,c])=>({p,c,caja:cajaDe(p)})),campos=prados.map(p=>({p,caja:cajaDe(p)}))
const tramos=orillas.flatMap(l=>l.slice(1).map((b,i)=>[l[i],b])),celdas=new Set(),porCelda=new Map()
const toca=(id,q)=>{celdas.add(id);if(q){if(!porCelda.has(id))porCelda.set(id,[]);porCelda.get(id).push(q)}}
const enArea=([a,b,c,d],m,f)=>{for(let i=floor((a-m+128)/256);i<=floor((b+m+128)/256);i++)for(let j=floor((c-m+243)/256);j<=floor((d+m+243)/256);j++)f(i+'_'+j)}
for(const q of tramos)enArea(cajaDe(q),RONDA,id=>toca(id,q))
for(const {caja:c} of [...suelos,...campos])enArea(c,0,id=>toca(id))
// Buses: del primero al último de cada fila, con el morro hacia la primera punta.
export const quietos=filas.flatMap(([a,b,c,n],f)=>Array.from({length:n},(_,i)=>{const u=[(c[0]-a[0])*i/(n-1),(c[1]-a[1])*i/(n-1)],p=entre(a,b,.5);return [p[0]+u[0],p[1]+u[1],atan2(a[1]-b[1],a[0]-b[0]),(i*5+f*3)%7]})).filter((q,i)=>i%11!==7&&[-9,0,9].every(a=>[-1.3,1.3].every(o=>dentro(patioTM,q[0]+Math.cos(q[2])*a-sin(q[2])*o,q[1]+sin(q[2])*a+Math.cos(q[2])*o))))
 // Donde dos filas se pisan se queda la primera.
 .reduce((l,p)=>{const pisa=(p,q)=>{for(let a=-8.5;a<=8.5;a+=.5){const x=p[0]+Math.cos(p[2])*a-q[0],z=p[1]+sin(p[2])*a-q[1];if(Math.abs(x*Math.cos(q[2])+z*sin(q[2]))<=9.2&&Math.abs(z*Math.cos(q[2])-x*sin(q[2]))<=2)return true}return false};if(!l.some(q=>pisa(p,q)||pisa(q,p)))l.push(p);return l},[])
// La orilla sigue en celdas de otras zonas o que no existen: ahí no se toca nada.
const AJENAS=new Set(ajenas)
export const celdasRonda=[...celdas].filter(c=>!AJENAS.has(c)).sort()
const mias=new Set(celdasRonda),aOrilla=(id,x,z)=>(porCelda.get(id)??[]).reduce((m,[a,b])=>min(m,aSeg(x,z,a,b)),1e9)
const enPatio=(x,z,m=0)=>suelos.some(s=>enCaja(s.caja,x,z)&&dentro(s.p,x,z)),enCampo=(x,z)=>campos.some(s=>enCaja(s.caja,x,z)&&dentro(s.p,x,z))
export const sustituye=()=>false
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.fontibonRonda)return
 d.fontibonRonda=true
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,aguas=d[2].filter(z=>z[0]===3&&z[1].length>2).map(z=>z[1]),duras=d[2].filter(z=>z[0]===4||z[0]===5).map(z=>z[1]).filter(r=>r.length>2),casas=d[1].map(p=>p[3]),vias=d[0].filter(v=>!v[6]).flatMap(v=>v[3].slice(1).map((b,k)=>[v[3][k],b,v[0]/100]))
 d[3]=d[3].filter(([x,z])=>!enPatio(x,z)&&!aguas.some(p=>dentro(p,x,z)))
 let n=0;for(let x0=X+3;x0<X+256;x0+=7.5)for(let z0=Z+3;z0<Z+256;z0+=7.5){
  const x=x0+5*(azar(x0,z0)-.5),z=z0+5*(azar(x0,z0,1)-.5),h=x<-7300?aOrilla(id,x,z):1e9,p=h>3.5&&h<RONDA-4?.3:enCampo(x,z)&&x<-7600&&z>5900?(.5+.5*sin(x*.03+2*sin(z*.02))>.72?.34:.05):0
  if(!p||n>200||azar(x,z,3)>p||enPatio(x,z)||aguas.some(q=>dentro(q,x,z))||duras.some(q=>dentro(q,x,z))||vias.some(([a,b,w])=>aSeg(x,z,a,b)<w+3)||casas.some(q=>dentro(q,x,z)||q.some((a,i)=>aSeg(x,z,a,q[(i+1)%q.length])<3))||d[3].some(q=>hypot(q[0]-x,q[1]-z)<5))continue
  n++;d[3].push([x,z,6+floor(6*azar(x,z,2)),floor(5*azar(x,z,1))])
 }
}
export function pradoBase(id){
 if(!mias.has(id))return
 return (x,z)=>!enPatio(x,z)&&(aOrilla(id,x,z)<RONDA||enCampo(x,z))
}
// Articulado de 18 m: dos cuerpos, fuelle, vidrio corrido, parabrisas y llantas.
const ROJO='#b8252b',AMA='#d9b22e',NEGRO='#202326'
function bus(k,[x,z,g,t]){
 const e=borde([x-Math.cos(g)*9,z-sin(g)*9],[x+Math.cos(g)*9,z+sin(g)*9]),y=k.altura(x,z)+.2,c=t===2||t===5?AMA:ROJO,Q=(u0,u1,w)=>[desde(e,u0,-w),desde(e,u1,-w),desde(e,u1,w),desde(e,u0,w)]
 for(const [a,b] of [[0,7.3],[8.3,18]]){caja(k,Q(a,b,1.27),y+.35,2.75,c);if(!k.n)continue;caja(k,Q(a+.3,b-.3,1.3),y+1.45,1.05,NEGRO);if(k.n===2){caja(k,Q((a+b)/2-1.4,(a+b)/2+1.4,.85),y+3.1,.22,'#d8d8d4');for(const u of a?[b-2.6,a+1.6]:[a+2.4])caja(k,Q(u-.5,u+.5,1.29),y,.98,'#17181a')}}
 if(!k.n)return
 caja(k,Q(7.3,8.3,1.15),y+.5,2.45,'#3a3d40');caja(k,Q(17.98,18.05,1.1),y+1.2,1.4,NEGRO);if(k.n===2)caja(k,Q(18,18.06,.8),y+2.68,.26,'#e8b62c')
}
const COLOR=['#a8323a','#2f5f8f','#8f4a2c','#4f6f5a','#b9b3a4','#7a2f35']
export function murosInstitucionales(id,rect){
 for(const [x,z,g] of quietos)if(celdaDe([x,z])===id)rect(x,z,18.1,2.6,g,0,false)
 for(const [x,z] of contenedores)if(celdaDe([x,z])===id)rect(x,z,2.5,12.2,-.38,0,false)
}
export function* dibujar(b,t,n,_d,altura,T){
 const id=t.id;if(!mias.has(id))return
 const s=tools(b,altura,T,n),k={...herramientas(b,altura,T),T,n,s,b,altura}
 for(const q of suelos){const r=enCaja(q.caja,(+id.split('_')[0])*256,(+id.split('_')[1])*256-115,130)&&enCelda(q.p,id);if(r)yield* tender(k,r,n===2?7.8:n?16:34,n===2?(q.p===patioTM?.2:.168):n?.24:.3,'road',q.c)}
 let c=0;for(const q of quietos)if(celdaDe(q)===id){bus(k,q);if(++c%4===0)yield}
 for(const [i,[x,z]] of contenedores.entries())if(celdaDe([x,z])===id){const g=-.38,u=[Math.cos(g),sin(g)],v=[-sin(g),Math.cos(g)],Q=[[-1.22,-6.05],[1.22,-6.05],[1.22,6.05],[-1.22,6.05]].map(([a,b])=>[x+u[0]*a+v[0]*b,z+u[1]*a+v[1]*b]),y=altura(x,z)+.2;for(let h=0;h<1+(i*7%3);h++)caja(k,Q,y+h*2.6,2.55,COLOR[(i*5+h*2)%6])}
 yield
}
