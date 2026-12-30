// Autopista Sur, de la 30 al límite con Soacha: separadores, pisos de los lotes, frentes, la obra
// de los puentes de la Avenida Bosa y los puestos del andén. De Soacha en adelante la avenida va en las celdas (source/soacha).
import {borde,desde,entre,herramientas,horario,recta} from './nacional.js'
import {cargarPagina} from './relieve.js'
import {sectorUrbano} from './urbana.js'
import {crearSeparador,dibujarSeparador} from './separadorAvenida.js'
import {bandas,contornos,copas,medio,pasto,sueltos} from './autopistaSurSeparador.js'
import {huellas,pilasSolas,puenteBosa,puestos} from './autopistaSurDatos.js'
import {abiertos,columnasBomba,cuerpoFerrea,dibujarFrentes,frentes,sustituye} from './autopistaSurFrentes.js'
import {pasarelasAutopista} from './autopistaSurPasarelas.js'
import {pisos} from './autopistaSurPisos.js'
const {PI,abs,atan2,cos,floor,hypot,max,min,sin}=Math
export {sustituye}
export const separadorVerde=crearSeparador({contornos,bandas,medio,x0:-2900})
const enCelda=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256),centro=r=>r.reduce(([u,v],[x,z])=>[u+x/r.length,v+z/r.length],[0,0])
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const nuevas=Object.entries(huellas).filter(([,r])=>r).map(([id,r])=>[+id,r,enCelda(centro(r))])
// Las cuadras de la avenida y las de sus lotes.
export const celdasAutopista=[...new Set([...medio.filter(Boolean).flatMap(([x,z,m])=>[-m,0,m].map(d=>enCelda([x,z+d]))),...Object.keys(pisos),...Object.keys(pasto),...Object.keys(copas),...Object.keys(sueltos),...nuevas.map(q=>q[2]),...puestos.map(enCelda),...puenteBosa.eje.map(enCelda),...pilasSolas.map(enCelda),
 '-21_50','-26_54','-27_54','-24_53','-23_52','-29_55','-30_55','-34_56','-33_57','-22_52'])].filter(id=>sectorUrbano(...id.split('_').map(Number)))
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const tableros=pasarelasAutopista.flatMap(p=>p[3].flatMap(([,w,l])=>l.slice(1).map((b,i)=>[l[i],b,w/2+1.4]))),aTramo=(x,z,[a,b,w])=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)<w}
const abiertosDe=new Map()
export function arboladoOnce(id,d){
 if(!celdasAutopista.includes(id)||d[2].some(z=>z[3]==='autopistaSur'))return
 // Los retazos se buscan en decímetros: esto corre antes de pasar los bordes a metros.
 if(sueltos[id])d[4]=d[4].filter(b=>!(b.length<12&&sueltos[id].some(([x,z])=>b[0][0]===x&&b[0][1]===z)))
 const antes=new Map(d[1].map(p=>[p[0],p]));d[1]=d[1].filter(p=>!(p[0] in huellas))
 for(const [n,r,c] of nuevas)if(c===id)d[1].push([n,frentes[n]?.[1]??antes.get(n)?.[1]??1,antes.get(n)?.[2]??6,horario(r).map(q=>[...q]),[]])
 const mios=nuevas.filter(q=>q[2]===id),lotes=(pisos[id]??[]).filter(z=>z[2]==='asfalto'||z[2]==='recebo')
 d[3]=d[3].filter(([x,z])=>!mios.some(q=>dentro(q[1],x,z))&&!lotes.some(q=>dentro(q[1],x,z)))
 for(const q of copas[id]??[])if(!d[3].some(([x,z])=>(x-q[0])**2+(z-q[1])**2<9))d[3].push([...q])
 // El pasto viejo que queda entero debajo de un piso no se dibuja.
 const duros=(pisos[id]??[]).filter(z=>z[0]===5);d[2]=d[2].filter(z=>!(z[0]<3&&z[1].length&&duros.some(q=>z[1].every(p=>dentro(q[1],...p)))))
 for(const z of pisos[id]??[])d[2].push([z[0],z[1].map(q=>[...q]),...z.slice(2)])
 // Ningún árbol atraviesa una pasarela.
 d[3]=d[3].filter(([x,z])=>!tableros.some(t=>aTramo(x,z,t)))
 d[2].push([5,[],'mapa','autopistaSur'])
 abiertosDe.set(id,d[1].filter(p=>abiertos.has(p[0])).map(p=>p[3]))
}
// ---------- Choques ----------
// La estación férrea choca donde se ven sus muros, no en la huella del catastro.
export const huellasCentro=(id,ring)=>abiertos.has(id)?[]:id===2204739117?[cuerpoFerrea(ring)]:undefined
const ANCHO=2.6,FONDO=1.5
export function obstaculosTerrazas(id,rect){
 for(const r of abiertosDe.get(id)??[])for(const [x,z] of columnasBomba(r))rect(x,z,1.1,1.1)
 for(const [x,z,g] of puestos)if(enCelda([x,z])===id)rect(x,z,ANCHO,FONDO,g)
 for(const [x,z] of puenteBosa.pilas)if(enCelda([x,z])===id)rect(x,z,PILA[0],PILA[1])
 for(const [x,z,g] of pilasSolas)if(enCelda([x,z])===id)rect(x,z,PILA[0],PILA[1],g)
}
// ---------- Puestos del andén ----------
const PILA=[5.2,1.3]
const caja=(k,[x,z],g,w,l,y,h,c,t=c)=>k.prisma(recta(borde([x,z],[x+cos(g),z+sin(g)]),0,0,w,l),y,h,c,t)
function puesto(k,[x,z,g,c],i){
 const e=borde([x,z],[x+cos(g),z+sin(g)]),y=k.altura(x,z)+.17,P=(u,v,h)=>k.punto(desde(e,u,v),y+h),w=ANCHO/2+.35,f=FONDO/2+.4
 for(const s of [1,-1]){const p=[P(-w,f,2.05),P(w,f,2.05),P(w,-f,2.55),P(-w,-f,2.55)];k.b.face('solid',s>0?p:p.reverse(),s>0?c:'#4a4d4e')}
 if(k.n<2)return
 for(const [u,v] of [[-w+.1,f-.1],[w-.1,f-.1],[w-.1,-f+.1],[-w+.1,-f+.1]]){const q=desde(e,u,v);k.rod(q,q,y,y+2.1,.035,'#6b6f70')}
 caja(k,desde(e,0,FONDO*.2),g,ANCHO,FONDO*.6,y,.95,['#b9bcbb','#8a5f3f','#c9c3b2'][i%3],'#d5d3ca')
 k.paño(e,-ANCHO/2,ANCHO/2,y,2.1,c,'solid',-FONDO*.5);for(let s=0;s<4;s++)caja(k,desde(e,-ANCHO*.36+s*ANCHO*.24,FONDO*.2),g,.4,.45,y+.95,.22,['#c2452f','#dcae35','#5f8a3c','#d7d3c6'][(i+s)%4])
}
// ---------- Puentes de la Avenida Bosa, en obra ----------
function* puenteEnObra(k,id){
 const {eje,alto,ancho,pilas}=puenteBosa,c='#b5b2a8',lado='#a19e94',n=eje.length,u=eje.map((p,i)=>{const a=eje[max(0,i-1)],b=eje[min(n-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return [(b[0]-a[0])/l,(b[1]-a[1])/l]})
 const y=eje.map((p,i)=>k.altura(...p)+alto[i]),A=ancho/2,Q=(i,s,h)=>[[eje[i][0]-u[i][1]*s,eje[i][1]+u[i][0]*s],y[i]+h],mezcla=([p,a],[q,b],t)=>k.punto(entre(p,q,t),a+(b-a)*t)
 for(let i=1;i<n;i++){
  const l=hypot(eje[i][0]-eje[i-1][0],eje[i][1]-eje[i-1][1]),m=Math.ceil(l/12)
  for(let j=0;j<m;j++){
   const medio=entre(eje[i-1],eje[i],(j+.5)/m);if(enCelda(medio)!==id)continue
   const F=(s,h,t)=>mezcla(Q(i-1,s,h),Q(i,s,h),t),a=j/m,b=(j+1)/m,cara=(p,q,h,g,col)=>k.b.face('solid',[F(p,h,a),F(p,h,b),F(q,g,b),F(q,g,a)],col)
   cara(-A,A,0,0,'#aaa79d');cara(A-1.6,-A+1.6,-1.5,-1.5,'#7f7d76');cara(A,A-1.6,0,-1.5,lado);cara(-A+1.6,-A,-1.5,0,lado)
   if(!k.n)continue
   // Barreras de concreto ya fundidas en el tramo sur; en el resto, varillas de espera.
   if(eje[i][1]>14270)for(const s of [A-.4,-A]){cara(s+.4,s+.4,0,.9,c);cara(s,s,.9,0,c);cara(s,s+.4,.9,.9,c)}
   else if(k.n===2)for(const s of [A-.2,-A+.2])for(let v=.1;v<1;v+=.2){const p=entre(Q(i-1,s,0)[0],Q(i,s,0)[0],a+(b-a)*v),h=y[i-1]+(y[i]-y[i-1])*(a+(b-a)*v);k.rod(p,p,h,h+.8,.03,'#8a4a32')}
  }
  yield
 }
 for(const s of [0,n-1])if(enCelda(eje[s])===id){const q=[Q(s,-A+1.6,-1.5),Q(s,A-1.6,-1.5),Q(s,A,0),Q(s,-A,0)].map(([p,h])=>k.punto(p,h));k.b.face('solid',s?q.reverse():q,'#8f8c83')}
 const altoEn=p=>{let m=1e9,h=0;for(let i=1;i<n;i++){const a=eje[i-1],b=eje[i],w=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*w+(p[1]-a[1])*v)/(w*w+v*v))),d=hypot(p[0]-a[0]-w*t,p[1]-a[1]-v*t);if(d<m){m=d;h=y[i-1]+(y[i]-y[i-1])*t}}return h}
 for(const p of pilas)if(enCelda(p)===id){const g=k.altura(...p);caja(k,p,0,PILA[0],PILA[1],g-.4,altoEn(p)-2.6-g+.4,c);caja(k,p,0,ancho-3,1.7,altoEn(p)-2.6,1.12,c)}
 // Pilas del otro puente, con la viga cabezal y las varillas.
 for(const [x,z,a] of pilasSolas)if(enCelda([x,z])===id){const g=k.altura(x,z);caja(k,[x,z],a,PILA[0],PILA[1],g-.4,5.9,c);caja(k,[x,z],a,ancho-3,1.7,g+5.5,1.1,c);if(k.n===2)for(let s=-4;s<=4;s+=.8){const q=[x+cos(a)*s,z+sin(a)*s];k.rod(q,q,g+6.6,g+7.3,.03,'#8a4a32')}}
 yield
}
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasAutopista.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n}
 yield* dibujarSeparador(b,n,T,pasto[t.id],sueltos[t.id])
 yield* dibujarFrentes(k,d)
 yield* puenteEnObra(k,t.id)
 if(n){let i=0;for(const p of puestos)if(enCelda(p)===t.id)puesto(k,p,i++);yield}
}
