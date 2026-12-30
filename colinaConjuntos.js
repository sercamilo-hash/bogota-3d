// Conjuntos cerrados alrededor de Colina Campestre: Mazurén, Cantalejo, Gilmar, Britalia, Gratamira, Iberia, La Sultana, Provenza,
// Niza IX, Santa Coloma y Cedritos. Cada uno con sus bloques de un mismo tipo, reja o seto, portería, prado, pasillos con carros y
// árboles. Las piezas (torre, cerca, porteria) son las de colina.js; aquí van los tipos vistos en estas calles y los tejados de las
// hileras. Datos por predio y por celda: source/colinaConjuntos/datos.py.
import {torres,casetas,cierres,porterias,asfaltos,adoquines,prados,cupos,arboles} from './colinaConjuntosDatos.js'
import {tipos,estilosCierre,torre,cerca,porteria,prepararCelda} from './colina.js'
import {chocarCierre} from './colinaChoque.js'
import {materialesFamilia,hayLamina} from './casasPopulares.js'
import {pieles} from './casasPieles.js'
import {cupo} from './cupos.js'
const {hypot,max,min,round,abs,atan2}=Math
export {prepararCelda}
export const celdasConjuntos=[...new Set([torres,cierres,asfaltos,adoquines,prados,arboles].flatMap(Object.keys))].sort()
export const sustituye=(id,celda)=>!!torres[celda]?.[id]&&hayLamina('-media')
export const parqueaderos=[{id:'predio.colinaConjuntos',cupos:cupos.map(([x,z,a],i)=>cupo(x,z,a,{ocupado:(i*29+round(abs(x+z)))%23<13}))}]
// Anillos guardados como primer punto y diferencias, en decímetros.
export const anillos=t=>(t??'').split('/').filter(Boolean).map(s=>{const v=s.split(' ').map(Number),r=[];let x=0,z=0;for(let i=0;i<v.length;i+=2)r.push([(x+=v[i])/10,(z+=v[i+1])/10]);return r})
const tramos=new Map()
export function tramosDe(id){
 if(!tramos.has(id)){const l=[];for(const e in cierres[id]??{})for(const r of anillos(cierres[id][e]))for(let i=0;i<r.length;i+=2)l.push([e,...r[i],...r[i+1]]);tramos.set(id,l)}
 return tramos.get(id)
}
const bajas=new Set(casetas)
export function arboladoOnce(id,d){
 for(const p of d[1])if(bajas.has(p[0]))p[1]=1
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
 // Prado, asfalto y adoquín van como zonas más del mapa: se ven igual de cerca y desde el aire.
 if(!d[2].some(z=>z[3]==='colinaConjuntos'))for(const [t,l,piso] of [[1,prados,'prado'],[5,asfaltos,'asfalto'],[5,adoquines,'colina']])for(const r of anillos(l[id]))d[2].push([t,r,piso,'colinaConjuntos'])
}
export function murosInstitucionales(id,rect){
 for(const l of tramosDe(id))chocarCierre(rect,l)
 for(const [,x,z,u,v,caseta] of porterias[id]??[]){
  const g=atan2(v,u);for(const s of [-3.05,3.05])rect(x+u*s,z+v*s,.45,.45,g,0,false)
  if(caseta)rect(x+u*5-v*2.6,z+v*5+u*2.6,2.6,2.6,g,0,false)
 }
}

// --- Tipos: columnas como en colina.js ---
const rojo='#a4553d',lad='#a9654a',claro='#b57b5c',cafe='#86695a',crema='#d9ccac',blanco='#dedad0',losa='#c9c4b8',gris='#96989a',humo='#55595c'
const v=(w,pieza,ancho,y=.85,alto=1.45,o={})=>({w,v:[pieza,ancho,y,alto],...o}),muro=(w,o={})=>({w,...o}),bal=(w,pieza,ancho,b,o={})=>({w,v:[pieza,ancho,.06,2.2],b,...o})
const propios={
 // Torres de San Lucas y San Esteban: blanco con aletas de ladrillo en las puntas y ventanas pareadas.
 lucas:{muro:blanco,punta:'#b2553a',largo:[v(2.4,'me_s0',1.4),v(2.4,'me_s0',1.4),v(1.8,'me_s0',.9,1,1.2,{p:'#b2553a',o:.25}),v(2.4,'me_s0',1.4),v(2.4,'me_s0',1.4)],corto:[v(3,'me_s0',1.2)],pretil:.9,sube:1},
 // Nilo, Portus y vecinos sobre la 159: ladrillo café, balcones claros de losa y ventana grande.
 nilo:{muro:cafe,largo:[v(2.5,'me_u0',1.9,.8,1.5),bal(3.5,'me_u3',2.8,{o:1,c:losa}),v(2.2,'me_s0',1.3),v(2.5,'me_u0',1.9,.8,1.5,{o:.4})],corto:[v(3,'me_s0',1.4)],pretil:1.1,atico:'#6f6f6c'},
 // Portales del Norte y Del Monte: cinco pisos de ladrillo liso, ventana corrida en caja blanca y ventanas chicas.
 monte:{muro:lad,largo:[v(3.2,'me_u0',2.3,.8,1.35,{o:.4}),v(2.4,'me_s2',.8,1,1),v(2.8,'me_s0',1.4)],corto:[v(3.6,'me_s2',.8,1,1),v(3.4,'me_s0',1.3)],pretil:.4,cornisa:[.25,.16,'#6d4f42']},
 // Quintas de Santa María: tres pisos de ladrillo, culata lisa y teja.
 quintas:{muro:rojo,largo:[v(3.2,'me_s0',1.5),v(2.8,'me_u0',2,.85,1.35),v(2.4,'me_s2',.8,1,1)],corto:[v(5,'me_s2',.8,1,1)],pretil:.3},
 // Hacienda Iberia: ladrillo con cuerpos en pañete gris oscuro.
 iberia:{muro:'#ad6a4c',largo:[v(3,'me_s0',1.5),v(3.2,'me_u0',2.6,.8,1.4,{p:humo,o:.35}),v(2.4,'me_s0',1.2)],corto:[v(4,'me_s0',1.3)],pretil:.4,cornisa:[.12,.14,'#5a5d5f']},
 // Santa Coloma: pañete crema, ventanas oscuras de madera y teja.
 coloma:{muro:crema,largo:[v(3.4,'me_u3',2.5,.8,1.35),v(2.6,'me_s1',1.4),v(3,'me_u1',2,.8,1.35,{o:.45})],corto:[v(4,'me_s1',1.3)],pretil:.2,faldon:'me_tejaRoja'},
 // Niza IX: bloques bajos de cubierta blanca en la aérea; el ladrillo claro con antepecho crema es supuesto.
 nizaix:{muro:'#bb8d70',cubierta:'#dedcd6',largo:[v(3.4,'me_u0',2.7,.9,1.35,{ante:'#d8cdb4'}),v(2.4,'me_s0',1.3,.9,1.35,{ante:'#d8cdb4'}),v(1.8,'me_s2',.7,1.1,1)],corto:[v(5,'me_s2',.8,1,1.1)],pretil:.6},
 // Torres de la 160 y Picasso: ladrillo naranja, franja gris y balcón hundido.
 naranja:{muro:'#b0603f',dos:[gris,12],largo:[v(2.6,'me_s0',1.6),v(2.6,'me_u0',2,.8,1.5,{p:gris}),bal(3.1,'me_u3',2.4,{o:.4,c:'#a5583b'}),v(2.4,'me_s0',1.3)],corto:[v(3,'me_s0',1.4)],pretil:1,atico:'#7d8184'},
 balcon:{muro:lad,largo:[v(2.5,'me_s0',1.5),bal(3.6,'me_u3',2.9,{o:1.1,c:losa}),v(2.5,'me_s0',1.5),v(1.7,'me_s2',.7,1.1,1)],corto:[v(2.9,'me_s0',1.4)],pretil:1},
 crema:{muro:'#cdbf9f',dos:['#a8624a',11],largo:[v(2.7,'me_u0',2,.85,1.4,{p:'#a8624a'}),bal(3,'me_u3',2.3,{o:.9,c:'#bfb296'}),v(2.3,'me_s0',1.4)],corto:[v(3,'me_s0',1.4)],pretil:.9},
 aleta:{muro:claro,dos:['#cbc5b8',10],largo:[v(2.2,'me_s0',1.4,.8,1.5,{p:'#cbc5b8'}),muro(1.2,{o:.45}),bal(3.1,'me_u3',2.4,{o:.9,c:humo}),v(2.3,'me_s0',1.4)],corto:[v(3.1,'me_s0',1.3)],pretil:1.1},
 franja:{muro:'#a86049',dos:[gris,11],largo:[v(2.6,'me_s0',1.6),v(2.5,'me_u0',1.9,.8,1.5,{p:gris}),v(2.6,'me_s0',1.6),bal(2.9,'me_u3',2.2,{o:.6,c:losa})],corto:[v(2.9,'me_s0',1.4)],pretil:.8},
 corrido:{muro:'#a4644c',largo:[v(3.7,'me_u0',3.2,.85,1.4),v(3.7,'me_u3',3.2,.85,1.4,{o:.45}),v(1.9,'me_s2',.7,1.1,.9)],corto:[v(3.3,'me_u0',2.1)],pretil:.7},
 salido:{muro:'#b0745a',largo:[v(3.2,'me_u0',2.5,.75,1.5,{o:.7}),v(2.4,'me_s0',1.4),bal(2.8,'me_u3',2.1,{o:.8,c:'#a5674f',m:1})],corto:[v(3,'me_s0',1.4)],pretil:.8,buitron:'#8d4f3d'},
 caja:{muro:'#b98d5c',largo:[v(2.6,'me_s0',1.5,.95,1.35,{caja:'#8a4f3a'}),v(3.2,'me_u0',2.5,.95,1.35,{caja:'#8a4f3a'}),v(2.2,'me_s0',1.1)],corto:[v(3.6,'me_s0',1.3)],pretil:.7},
 pares:{muro:rojo,largo:[v(2.2,'me_s1',1.3,.9,1.35),v(2.2,'me_s1',1.3,.9,1.35),v(2.7,'me_u3',2.2,.5,1.8,{p:'#c8b48c',o:.12})],corto:[v(3.4,'me_s1',1.2)],pretil:.6},
 villa:{muro:'#d5cab2',largo:[v(3.2,'me_u0',2.2,.8,1.4,{p:'#a8624a'}),v(2.6,'me_s0',1.4)],corto:[v(4,'me_s0',1.3)],pretil:.4},
 antepecho:{muro:claro,largo:[v(3.2,'me_u0',2.4,.9,1.3,{ante:crema}),v(2.4,'me_s0',1.3,.9,1.3)],corto:[v(3.8,'me_s0',1.3)],pretil:.4},
 // Colegios: ladrillo con ventana corrida y franja clara. El seminario: claustro de ladrillo oscuro, ventana angosta repetida.
 aulas:{muro:'#a86850',cubierta:'#d3d4d0',largo:[v(3.6,'me_u3',3.1,.95,1.5,{ante:'#d9d5c8'}),v(3.6,'me_u3',3.1,.95,1.5,{ante:'#d9d5c8'}),muro(.8,{p:'#d9d5c8',o:.15})],corto:[v(4,'me_s1',1.6)],pretil:.4,cornisa:[.35,.2,'#8d9092']},
 claustro:{muro:'#8f5a47',cubierta:'#8b8e8c',largo:[v(2.1,'me_s2',.9,.9,1.6),v(2.1,'me_s2',.9,.9,1.6),v(2.1,'me_s2',.9,.9,1.6),muro(.7,{o:.3})],corto:[v(3,'me_s2',.9,.9,1.6)],pretil:.3,cornisa:[.4,.2,'#6f5a50']},
 salon:{muro:lad,largo:[v(3.4,'me_u3',2.7,.5,1.8)],corto:[v(3,'me_s0',1.3)],pretil:.45,cornisa:[.15,.18,'#8d9092']}
}
const negro='#1d1f21'
Object.assign(estilosCierre,{cj_plinto:{h:.4,m:'#a2573f',r:negro,R:2.2},cj_pilares:{h:.5,m:lad,r:negro,R:2.1,pil:7},cj_gris:{h:.55,m:'#a7a59c',r:'#6d7276',R:2.5},cj_tapia:{h:2,m:'#d6cba8'}})
// Cubierta: teja, zinc verde o zinc azul [lámina, tinte de cerca, color de lejos]. Con tejado no hay pretil, ático ni buitrones.
const cubiertas=[null,['teja','#f0cdb8','#a55c44'],['zinc','#4f8a7d','#6f8f88'],['zinc','#4f76ab','#5f7da3']]
for(const k in propios){tipos['cj_'+k]=propios[k];tipos['cj_'+k+'_t']={...propios[k],aguas:.4,pretil:.12,sube:0,faldon:undefined,atico:undefined,buitron:undefined,cornisa:undefined}}

// --- Bloques: la huella sale del predio de la celda; los datos sólo traen los lados y los vértices que quedan de lejos ---
const fichas=new Map()
export function fichaDe(id,p,[clase,pisos,techo,lados,grueso,techos]){
 if(fichas.has(id))return fichas.get(id)
 let r=p[3].map(q=>[...q]);if(r.length>2&&r[0][0]===r.at(-1)[0]&&r[0][1]===r.at(-1)[1])r.pop()
 if(r.reduce((s,[x,z],i)=>{const [X,Z]=r[(i+1)%r.length];return s+x*Z-X*z},0)<0)r.reverse()
 const cod=[...lados].map(Number),g=grueso||r.map((_,i)=>i),cg=g.map((i,k)=>{let m=0;for(let j=i;j!==g[(k+1)%g.length];j=(j+1)%r.length)m=max(m,min(1,cod[j]??0));return m})
 const f=['cj_'+clase+(techo?'_t':''),techo?{techos}:{},[[0,pisos,r.flat(),cod,g.flatMap(i=>r[i]),cg]],techo];fichas.set(id,f);return f
}
// Dos aguas sobre cada rectángulo [x, z, eje x, eje z, medio largo, medio fondo].
function tejados(b,n,[clave,op,cuerpos,techo],altura,T){
 const st=tipos[clave],r=cuerpos[0][2];let piso=0;for(let i=0;i<r.length;i+=2)piso+=altura(r[i],r[i+1])*2/r.length
 const [lamina,tinte,deLejos]=cubiertas[techo],lejos=n<2,y=piso+.12+3+(cuerpos[0][1]-1)*2.7+st.pretil,cM=new T.Color(st.muro),teja=new T.Color(lejos?deLejos:tinte),e=lejos?.1:.4,[k,E,fam]=pieles[lamina],hoja='pielPopular'+(fam??'')
 const pon=(m,p,c,uv)=>b.face(m,p.map(([x,q,z])=>[x,q-altura(x,z),z]),c,uv)
 for(const [x,z,u,w,A,B] of op.techos){
  const giro=B>A,[a,c,U,V]=giro?[B,A,-w,u]:[A,B,u,w],h=min(c*st.aguas,2.8),i=h/c,Q=(s,t,q)=>[x+U*s-V*t,y+q,z+V*s+U*t],X=a+(lejos?0:.25),g=hypot(c+e,h+e*i)
  for(const s of [-1,1]){
   const p=[Q(-X*s,-(c+e)*s,-e*i),Q(-X*s,0,h),Q(X*s,0,h),Q(X*s,-(c+e)*s,-e*i)]
   if(lejos)pon('urbano',p,teja,[0,-9,0,-8,a*3,-8,a*3,-9]);else pon(hoja,p,teja,[0,0,0,g,2*X,g,2*X,0].map((q,j)=>j%2?q/E:k*128+64+q/E))
   pon(lejos?'urbano':cM.r>2.6*cM.b?'ladrilloFoto':'concretoFoto',[Q(a*s,-c*s,-.03),Q(a*s,0,h-.03),Q(a*s,c*s,-.03)],cM,lejos?[0,-2,0,-2,0,-2]:[0,0,c/3,h/3,2*c/3,0])
  }
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!hayLamina('-media'))return
 materialesFamilia(T,mats)
 const mios=torres[t.id];let k=0
 if(mios)for(const p of d[1]){
  const m=mios[p[0]];if(!m)continue
  const f=fichaDe(p[0],p,m);torre(b,n,p[0],[f[0],{...f[1],fino:3},f[2]],altura,T,mats);if(f[3])tejados(b,n,f,altura,T)
  if(++k%2===0)yield
 }
 if(!n)return
 for(const l of tramosDe(t.id)){cerca(b,n,l,T,mats);if(++k%12===0)yield}
 for(const p of porterias[t.id]??[]){porteria(b,n,p,T,mats);yield}
}
