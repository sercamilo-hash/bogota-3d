// Carreras 15 y 19 y las calles de San Patricio y Santa Bárbara: árboles de andén, setos de antejardín, bancas, materas y
// bolardos, y el canal de la 19, que es una caja de concreto con un hilo de agua y no un río. Los edificios de esas avenidas
// ya tienen su modelo; aquí va lo que se camina. Datos en usaquenCallesDatos.js (source/usaquen/calles.mjs).
import {marco,piezas,celdaDe} from './hitosOccidentePiezas.js'
import {materiales,prepararCelda as motor} from './usaquenCasas.js'
import {matera} from './usaquenPlaza.js'
import {seto} from './pinceles.js'
import {arboles,setos,bancas,materas,bolardos,canal} from './usaquenCallesDatos.js'
const {cos,sin,hypot,max,min,round,ceil}=Math
const CON='concretoFoto',LAD='ladrilloFoto',MAD='maderaUsaquen'
const porCelda=(l,p=q=>q)=>{const m={};for(const q of l)(m[celdaDe(p(q))]??=[]).push(q);return m}
const mios={setos:porCelda(setos),bancas:porCelda(bancas),materas:porCelda(materas),bolardos:porCelda(bolardos)},lecho={}
for(const l of canal)for(let i=1;i<l.length;i++){const [a,b]=l[i-1],L=hypot(l[i][0]-a,l[i][1]-b),n=max(1,ceil(L/6)),u=(l[i][0]-a)/L,v=(l[i][1]-b)/L;for(let k=0;k<n;k++){const s=L*k/n,e=L*(k+1)/n,m=[a+u*(s+e)/2,b+v*(s+e)/2];(lecho[celdaDe(m)]??=[]).push([a+u*(s-.1),b+v*(s-.1),a+u*(e+.1),b+v*(e+.1),u,v])}}
export const celdasCalles=[...new Set([...Object.keys(arboles),...Object.values(mios).flatMap(Object.keys),...Object.keys(lecho)])]
export const sustituye=()=>false,prepararCelda=motor
export function arboladoOnce(id,d){
 if(d.calles15)return;d.calles15=true
 // Los arbustos sueltos del mapa que caen sobre un seto o un mueble sobran.
 const S=mios.setos[id]??[],B=[...mios.bancas[id]??[],...mios.materas[id]??[]]
 d[3]=d[3].filter(([x,z,h])=>h>2.2||!S.some(([a,b,g,l])=>{const s=(x-a)*cos(g)+(z-b)*sin(g),t=(z-b)*cos(g)-(x-a)*sin(g);return Math.abs(s)<l/2+.4&&Math.abs(t)<.8})&&!B.some(q=>hypot(q[0]-x,q[1]-z)<1.3))
 for(const a of arboles[id]??[])if(d[3].every(q=>hypot(q[0]-a[0],q[1]-a[1])>4))d[3].push([...a])
}
// Cabezal donde el canal se mete bajo la 127.
const cabezal=[-1052.9,-3006.4,-.34]
export function murosInstitucionales(id,rect){
 if(celdaDe(cabezal)===id)rect(cabezal[0],cabezal[1],10.4,.35,cabezal[2],0,false)
 for(const [x,z,g,l] of mios.setos[id]??[])rect(x,z,l,.62,g,0,false)
 for(const [x,z,g] of mios.bancas[id]??[])rect(x,z,1.8,.5,g,0,false)
 for(const [x,z] of mios.materas[id]??[])rect(x,z,.66,.66,0,0,false)
}
const VERDES=['#6f9a4e','#5f8a48','#7fa352','#56803f'],PZ=marco(0,0,1,0)
export function* dibujar(b,t,n,d,h,T,mats){
 materiales(T,mats);const id=t.id,k=piezas(b,h,T,n,PZ,0);let c=0
 // Canal: talud de concreto a cada lado y el agua, que ya corre debajo, sólo en la cuneta del medio.
 for(const [x,z,X,Z,u,v] of lecho[id]??[]){
  // El agua se tiende entre sus dos orillas, a 3,5 m del eje: de ahí sale el nivel, y no del fondo de la vaguada.
  const W=[[x,z],[X,Z]].map(([a,c])=>(h(a-v*3.5,c+u*3.5)+h(a+v*3.5,c-u*3.5))/2+.17),P=(s,e,y)=>{const a=(e?X:x)-v*s,c=(e?Z:z)+u*s,g=h(a,c),q=W[e]+y;return [a,s*s>9?max(.12,min(.3,q-g)):q-g,c]}
  for(const l of [-1,1]){const cara=(s0,y0,s1,y1,col)=>{const q=[P(l*s0,0,y0),P(l*s0,1,y0),P(l*s1,1,y1),P(l*s1,0,y1)];b.face('cement',l>0?q.reverse():q,col,[0,0,1.6,0,1.6,s1/4,0,s1/4])};cara(.9,.1,3.4,.42,0xb9b4a6);cara(3.4,.42,4.6,1.15,0xa9a497);if(n)cara(4.6,1.15,5,1.15,0xc9c4b6)}
  if(z>-3059&&z< -3015&&mats.corriente)b.face('corriente',[P(1,0,.02),P(1,1,.02),P(-1,1,.02),P(-1,0,.02)],0xffffff,[z,1,Z,1,Z,-1,z,-1])
  if(++c%20===0)yield
 }
 if(celdaDe(cabezal)===id){
  // La lámina del catálogo se pasa diez metros del cabezal y salía en medio del andén: ahí va piso.
  k.pisoLibre([[-1049.1,-3008.2],[-1057.2,-3005.4],[-1056.9,-3000],[-1049.1,-3001]].reverse(),0xc6cace,'pavers',.25,3)
  k.mueble(CON,0xb9b4a6,cabezal[0],cabezal[1],10.4,.35,-.1,1.05,cabezal[2]);if(n===2)k.mueble('solid',0x5a6064,cabezal[0],cabezal[1],10.2,.06,1.35,.06,cabezal[2])}
 if(!n)return
 for(const [i,[x,z,g,l,tipo]] of (mios.setos[id]??[]).entries()){
  if(n<2&&i%2)continue
  const u=cos(g)*l/2,v=sin(g)*l/2
  if(tipo===1)k.mueble(LAD,0xa8604a,x,z,l,.6,.05,.5,g);else if(tipo===3)k.mueble(CON,0xb9b2a4,x,z,l,.6,.05,.45,g)
  seto(b,T,mats,x-u*.98,z-v*.98,x+u*.98,z+v*.98,.5,tipo===1||tipo===3?.98:.92,VERDES[tipo]);if(++c%30===0)yield
 }
 if(n<2)return
 for(const [i,[x,z]] of (mios.materas[id]??[]).entries())matera(k,x,z,i+n*0)
 yield
 for(const [x,z,g] of mios.bancas[id]??[]){k.mueble(MAD,0x8a5f3e,x,z,1.8,.48,.44,.07,g);if(n===2)for(const s of [-.65,.65])k.mueble(CON,0x9a958a,x+cos(g)*s,z+sin(g)*s,.16,.44,.1,.36,g)}
 if(n===2)for(const [x,z] of mios.bolardos[id]??[])k.poste('solid',0x1f2224,[x,z,.1],[x,z,.92],.07,6,.06)
 yield
}
