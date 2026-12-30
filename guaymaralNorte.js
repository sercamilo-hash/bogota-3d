// Extremo norte: de la Calle 235 al río Bogotá, a los dos lados de la Autopista, y los potreros del sur, hasta la reserva Van der
// Hammen. Potreros y cultivos, Club Campestre Guaymaral, Canal de Torca, setos de los conjuntos, cercas e invernaderos. Donde esto no
// estaba, el piso base era una losa de concreto. Los datos salen de source/guaymaralNorte/campo.py.
import {campo,canal} from './guaymaralNorteDatos.js'
import {repartir,triangulos,superficie,esquina,base,dentro} from './ladoAire.js'
import {invernadero,PRADO,azar,celdaDe} from './guaymaralCampoPiezas.js'
import {altura,cargarPagina} from './relieve.js'
const {hypot,min,max,ceil,floor,round,sin,cos,PI}=Math
export const celdasNorte=Object.keys(campo),suyas=new Set(celdasNorte)
// [material, color, metros por repetición, clave, tierra suelta]
const pisos=[
 ['old',0x76604f,5.3,'zonaArada',1],['grass',0x78a872,7,'zonaOscuro'],['grass',0xabc48a,7,'zonaSeco'],['grass',0xc6d2a6,7,'zonaOcre'],['old',0xeee2cb,4.7,'zonaRecebo',1],
 ['grass',0x93ff86,7,'golfCalle'],['grass',0xb4ffa4,3.2,'golfGreen'],['old',0xfff6e2,4.7,'golfArena',1],['old',0xc98f72,5.3,'golfArcilla',1],['pavers',0xcdbdb0,5,'golfLadrillo'],['road',0xa9a8a4,6.3,'patioNorte']
]
const SUELTA=-32768 // la misma corrida de ciudad.js: le dice a suelos.js que es tierra y no concreto
const metros=(id,r)=>{const [X,Z]=esquina(id),q=[];for(let i=0;i<r.length;i+=2)q.push([r[i]/10+X,r[i+1]/10+Z]);return q}
const dentroDe=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const medio=r=>[r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length]
export const sustituye=()=>false
export const pradoBase=id=>suyas.has(id)?()=>true:null

// Calles de adoquín rojizo de los conjuntos de Hacienda San Simón y San Sebastián.
const ADOQUIN=['pavers',0xc9b5a8,5],ROJAS=/^(Carrera (52|55|72|77|104|105|106)|Calle (236|238|238A|239A|240|241)|Diagonal (235B|237|239 Bis))$/
export const pisoVia=(nombre,x,z)=>ROJAS.test(nombre)&&z<-13290&&x>-7820&&x<-5540?ADOQUIN:null

const RURAL=/^(Calle (224|232|234|242|245)|Carrera (70|120)|Avenida Carrera 7|Vía de servicio|Vía local)$/
export function arboladoOnce(id,d){
 const o=campo[id];if(!o||d.guaymaralNorte)return
 d.guaymaralNorte=true
 // Uno de cada dos árboles se dibuja sólo de cerca: lo que pesa la cuadra a media distancia y de lejos no crece.
 for(let k=1;k<d[3].length;k+=2){d[3][k][4]=undefined;d[3][k][5]='campo'}
 const [X]=esquina(id),lagos=(o.w??[]).map(w=>metros(id,w[0])),arcilla=(o.p??[]).filter(p=>p[0]===8).map(p=>metros(id,p[1]))
 // Quedan para el mapa; el prado y el agua los pone este módulo. Las canchas de tenis van en arcilla.
 d[2]=d[2].filter(z=>!(z[0]===4&&arcilla.some(r=>dentroDe(r,...medio(z[1])))))
 for(const z of d[2]){
  if(z[0]<3)z[2]='mapa'
  else if(z[0]===3&&lagos.some(r=>dentroDe(r,...medio(z[1]))||z[1].some(p=>dentroDe(r,...p))))z[2]='humedal'
  else if((z[0]===9||z[0]===10)&&z[1].every(([x,q])=>canal.some(c=>hypot(c[0]-x,c[1]-q)<22)))z[2]='humedal'
 }
 for(const q of o.i??[]){const r=metros(id,q);d[1]=d[1].filter(p=>!dentroDe(r,...medio(p[3])))}
 // Las vías rurales no llevan andén ni sardinel.
 if(d[4]&&id!=='-20_-52'){
  const u=d[4][0]?.[0]&&Math.abs(d[4][0][0][0]-X)>1500?.1:1,tramos=[],otras=[]
  for(const v of d[0])for(let k=1;k<v[3].length;k++)(RURAL.test(v[2])||v[2]==='Calle 235'&&v[0]<300?tramos:otras).push([v[3][k-1],v[3][k],v[0]/100])
  const lejos=(l,x,z)=>l.reduce((m,[a,b,w])=>{const e=b[0]-a[0],f=b[1]-a[1],t=max(0,min(1,((x-a[0])*e+(z-a[1])*f)/(e*e+f*f||1)));return min(m,hypot(x-a[0]-e*t,z-a[1]-f*t)-w)},99)
  const fuera=(a,b)=>{const x=(a[0]+b[0])/2*u,z=(a[1]+b[1])/2*u;return lejos(tramos,x,z)<4&&lejos(otras,x,z)>1.6}
  d[4]=d[4].flatMap(r=>{const partes=[[]];for(let q=0;q<r.length;q++){partes.at(-1).push(r[q]);if(q+1<r.length&&fuera(r[q],r[q+1]))partes.push([])}return partes.filter(t=>t.length>1)})
 }
}

const preparados=new WeakMap()
export function pisoCentro(i,j,T){
 const id=i+'_'+j,o=campo[id];if(!o)return null
 let clase,paso,lado
 const [X,Z]=esquina(id)
 return {
  // Cada cuadro cubierto del todo cambia el material del piso; en la orilla del potrero se tiende el recorte exacto.
  *preparar(n,b){
   paso=n===2?4:n?8:16;lado=256/paso;clase=new Int8Array(lado*lado).fill(-1)
   const piezas=new Map(),area=new Float32Array(lado*lado*pisos.length);let k=0
   for(const [c,...anillos] of o.p??[])for(const t of triangulos(T,anillos.map(r=>r.map((v,q)=>v/10+(q%2?Z:X))))){
    repartir(t,paso,X,Z,lado,(r,a,e)=>{const s=Math.abs(superficie(r)),q=a*lado+e;if(s<.01)return;area[q*pisos.length+c]+=s;let l=piezas.get(q);if(!l)piezas.set(q,l=[]);l.push(c,r)})
    if(++k%12===0)yield
   }
   // Lejos basta el cuadro que más pesa. A media distancia se conserva el contorno: es lo que se ve volando.
   for(let q=0;q<clase.length;q++)for(let c=0;c<pisos.length;c++)if(area[q*pisos.length+c]>paso*paso*(n?.997:.5)){clase[q]=c;piezas.delete(q)}

   if(n)preparados.set(b,piezas)
  },
  suelo(x,z){const c=clase?clase[((x-X)/paso|0)*lado+((z-Z)/paso|0)]:-1;return c>=0?pisos[c]:PRADO},
  bordes:b=>b,omitir:()=>false,calzada:()=>false
 }
}

// ---------- Agua ----------
const LECHO=0x2c3a30,FANGO=0x5b6a42,JUNCO=[0x5f7d3c,0x7d8a47,0x8a8c4c]
const filas=new Map();canal.forEach((q,k)=>{if(!k)return;const p=canal[k-1],id=celdaDe((p[0]+q[0])/2,(p[1]+q[1])/2);(filas.get(id)??filas.set(id,[]).get(id)).push(k)})
const normalCanal=k=>{const a=canal[max(0,k-1)],b=canal[min(canal.length-1,k+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]}
export async function prepararCelda(id){
 if(!filas.has(id))return
 const [i,j]=id.split('_').map(Number);await Promise.all([-1,1].flatMap(a=>[-1,1].map(b=>cargarPagina(i*256+a*140,j*256-115+b*140).catch(()=>{}))))
}
function mata(b,x,z,H,n,y=0){for(let r=0;r<n;r++){const w=azar(x,z,2)*6.3+r*2.4,l=.25+.3*azar(x,z,3+r);b.face('solid',[[x-sin(w)*.035,y-.1,z+cos(w)*.035],[x+sin(w)*.035,y-.1,z-cos(w)*.035],[x+cos(w)*l,y+H*(.75+.25*azar(x,z,9+r)),z+sin(w)*l]],JUNCO[floor(azar(x,z)*3)])}}
function* cauce(b,id,n,mats){
 let c=0
 for(const k of filas.get(id)??[]){
  const A=canal[k-1],B=canal[k];if(A[5]&&B[5])continue
  const nA=normalCanal(k-1),nB=normalCanal(k),P=(q,m,d,y)=>{const x=q[0]+m[0]*d,z=q[1]+m[1]*d;return [x,y-altura(x,z),z]}
  // La cota es absoluta: el agua queda plana y su borde es donde el talud la tapa.
  const tira=(m,co,y,uv)=>{const q=[P(A,nA,-A[2],A[4]+y),P(B,nB,-B[2],B[4]+y),P(B,nB,B[3],B[4]+y),P(A,nA,A[3],A[4]+y)];b.face(m,q,co,uv?q.flatMap(p=>[p[0],p[2]]):undefined)}
  if(mats?.estanque)tira('estanque',0xffffff,0,true);else tira('solid',LECHO,0)
  if(n===2)for(const s of [-1,1])for(let r=0;r<3;r++){
   const g=(r+azar(A[0],A[1],r+s))/3,x=A[0]+(B[0]-A[0])*g,z=A[1]+(B[1]-A[1])*g,w=s<0?A[2]:A[3],d=s*(w-1.2+1.6*azar(x,z,5));if(sin(x*.11+2*sin(z*.07))<-.3)continue
   const X=x+nA[0]*d,Z=z+nA[1]*d;mata(b,X,Z,1.2+1.1*azar(X,Z,1),4,max(0,A[4]-altura(X,Z)))
  }
  if(++c%6===0)yield
 }
}
function* lagos(b,id,o,n,T,mats){
 const [X,Z]=esquina(id),paso=[64,32,16][n];let k=0
 for(const w of o.w??[])for(const t of triangulos(T,w.map(r=>r.map((v,q)=>v/10+(q%2?Z:X))))){
  const caras=[];repartir(t,paso,X,Z,256/paso,r=>caras.push(superficie(r)>0?r.slice().reverse():r))
  for(const r of caras)for(let e=2;e<r.length;e++){const f=[r[0],r[e-1],r[e]];b.face(mats?.estanque?'estanque':'solid',f.map(([x,z])=>[x,.16,z]),mats?.estanque?0xffffff:LECHO,f.flatMap(p=>[p[0],p[1]]))}
  if(++k%20===0)yield
 }
 if(!n)return
 // Orilla: barro que entra al agua y un lomo de pasto, con juncos por manchones.
 for(const h of o.h??[]){
  const q=metros(id,h),N=q.map((_,i)=>{const a=q[max(0,i-1)],c=q[min(q.length-1,i+1)],l=hypot(c[0]-a[0],c[1]-a[1])||1;return [-(c[1]-a[1])/l,(c[0]-a[0])/l]})
  for(let i=1;i<q.length;i++){
   const a=q[i-1],c=q[i],P=(p,m,d,y)=>[p[0]+m[0]*d,y,p[1]+m[1]*d],banda=(d,y,D,Y,co)=>{let f=[P(a,N[i-1],d,y),P(a,N[i-1],D,Y),P(c,N[i],D,Y),P(c,N[i],d,y)];if((f[1][0]-f[0][0])*(f[2][2]-f[0][2])-(f[1][2]-f[0][2])*(f[2][0]-f[0][0])>0)f.reverse();b.face('grass',f,co,f.flatMap(p=>[p[0]/6.3,p[2]/6.3]))}
   banda(-1,.12,.5,.4,FANGO);banda(.5,.4,2.2,.13,0x7fc06d)
   if(n===2){const l=hypot(c[0]-a[0],c[1]-a[1]);for(let s=0;s<l;s+=2.2){const x=a[0]+(c[0]-a[0])*s/l,z=a[1]+(c[1]-a[1])*s/l;if(sin(x*.09+1.7*sin(z*.06))<.25)continue;const d=-.6+1.3*azar(x,z,5);mata(b,x+N[i][0]*d,z+N[i][1]*d,.7+.7*azar(x,z,1),4,.15)}}
   if(++k%16===0)yield
  }
 }
}

// ---------- Setos, cercas, tenis y hoyos ----------
const VERDES=[0x4f7d43,0x5b8a4a,0x466f3d],ALTO=2.3
// Cada tramo largo de cerca deja un portillo de 4,4 m: nadie queda encerrado en un potrero.
function cortes(q,hueco){
 const r=[];for(let i=1;i<q.length;i++){
  const [a,c]=[q[i-1],q[i]],l=hypot(c[0]-a[0],c[1]-a[1]);if(l<.3)continue
  const u=(c[0]-a[0])/l,v=(c[1]-a[1])/l,P=s=>[a[0]+u*s,a[1]+v*s],m=hueco&&l>24?max(1,round(l/90)):0
  let s=0;for(let k=0;k<m;k++){const h=l*(k+.5)/m;r.push([P(s),P(h-2.2)]);s=h+2.2}r.push([P(s),c,m>0])
 }
 return r
}
function* seto(b,q,n){
 let k=0
 for(let i=1;i<q.length;i++){
  const [a,c]=[q[i-1],q[i]],l=hypot(c[0]-a[0],c[1]-a[1]);if(l<.4)continue
  const u=(c[0]-a[0])/l,v=(c[1]-a[1])/l,m=n===2?ceil(l/3.5):1
  for(let e=0;e<m;e++){
   const s=l*e/m,S=l*(e+1)/m,h=ALTO*(.86+.3*azar(a[0]+s,a[1])),H=n===2?ALTO*(.86+.3*azar(a[0]+S,a[1])):h,w=.55,co=VERDES[floor(azar(a[0]+s,a[1],4)*3)],P=(t,d,y)=>[a[0]+u*t-v*d,y,a[1]+v*t+u*d]
   for(const s_ of [-1,1]){const f=[P(s,s_*w,0),P(S,s_*w,0),P(S,s_*w*.8,H),P(s,s_*w*.8,h)];if(s_<0)f.reverse();b.face('grass',f,co,[0,0,(S-s)/2,0,(S-s)/2,H/2,0,h/2])}
   b.face('grass',[P(s,w*.8,h),P(S,w*.8,H),P(S,-w*.8,H),P(s,-w*.8,h)],0x74a45c,[0,0,(S-s)/2,0,(S-s)/2,.5,0,.5])
   if(++k%24===0)yield
  }
 }
}
function* cerca(b,q){
 let k=0
 for(const [a,c,puerta] of cortes(q,true)){
  const l=hypot(c[0]-a[0],c[1]-a[1]);if(l<1)continue
  const m=ceil(l/4),u=(c[0]-a[0])/l,v=(c[1]-a[1])/l,P=(s,y)=>[a[0]+u*s,y,a[1]+v*s]
  for(let e=0;e<=m;e++){const s=l*e/m,g=(puerta&&!e||e===m)&&l>9;b.rod('solid',g?0x6d5236:0xa79f8e,P(s,-.2),P(s,g?1.7:1.4),g?.1:.055,g?.1:.05,4)}
  for(const y of [.45,.85,1.25])for(let e=0;e<m;e+=3){const f=[P(l*e/m,y),P(l*min(m,e+3)/m,y),P(l*min(m,e+3)/m,y+.025),P(l*e/m,y+.025)];b.face('solid',f,0x8c8f8c);b.face('solid',f.slice().reverse(),0x8c8f8c)}
  if(++k%4===0)yield
 }
}
function cancha(b,x,z,a,n){
 const u=cos(a),v=sin(a),P=(s,d,y)=>[x+u*s-v*d,y,z+v*s+u*d],W=n===2?.07:.14
 const raya=(s,d,S,D)=>{const f=s===S?[P(s-W,D,.165),P(s+W,D,.165),P(s+W,d,.165),P(s-W,d,.165)]:[P(s,d+W,.165),P(S,d+W,.165),P(S,d-W,.165),P(s,d-W,.165)];b.face('solid',f,0xf2efe6)}
 for(const d of [-5.48,-4.11,4.11,5.48])raya(-11.88,d,11.88,d)
 for(const s of [-11.88,11.88])raya(s,-5.48,s,5.48);for(const s of [-6.4,6.4])raya(s,-4.11,s,4.11);raya(-6.4,0,6.4,0)
 if(n<2)return
 for(const d of [-6.4,6.4])b.rod('solid',0x3b4a40,P(0,d,0),P(0,d,1.15),.05,.05,5)
 const r=[P(0,-6.4,.12),P(0,6.4,.12),P(0,6.4,1),P(0,-6.4,1)];b.face('solid',r,0x47534c);b.face('solid',r.slice().reverse(),0x47534c)
 const t=[P(.02,-6.4,.93),P(.02,6.4,.93),P(.02,6.4,1.02),P(.02,-6.4,1.02)];b.face('solid',t,0xeeeeea);b.face('solid',t.map(p=>[p[0]-u*.04,p[1],p[2]-v*.04]).reverse(),0xeeeeea)
}
export function* dibujar(b,t,n,d,cota,T,mats){
 const id=t.id,o=campo[id];if(!o)return
 const [X,Z]=esquina(id),piezas=preparados.get(b);let k=0
 if(piezas){
  for(const l of piezas.values()){
   for(let q=0;q<l.length;q+=2){
    const [m,c,rep,,suelta]=pisos[l[q]],p=superficie(l[q+1])>0?l[q+1].slice().reverse():l[q+1],y=base+(l[q]>4?.036:.03)
    for(let e=2;e<p.length;e++){const f=[p[0],p[e-1],p[e]];b.face(m,f.map(([x,z])=>[x,y,z]),c,f.flatMap(([x,z])=>[x/rep,z/rep+(suelta?SUELTA:0)]))}
   }
   if(++k%40===0)yield
  }
  preparados.delete(b)
 }
 yield
 yield* cauce(b,id,n,mats)
 yield* lagos(b,id,o,n,T,mats)
 for(const q of o.i??[]){invernadero(b,metros(id,q),n);yield}
 if(n)for(const q of o.s??[])yield* seto(b,metros(id,q),n)
 if(n)for(const [x,z,a] of o.t??[]){cancha(b,x/10+X,z/10+Z,a,n);yield}
 if(n<2)return
 for(const q of o.c??[])yield* cerca(b,metros(id,q))
 for(const [x,z] of o.g??[]){const u=x/10+X+1.5,v=z/10+Z-1;b.rod('solid',0xf0efe8,[u,0,v],[u,2.3,v],.02,.02,4);for(const f of [[[u,2.25,v],[u,1.85,v],[u+.6,2.05,v+.1]],[[u,2.25,v],[u+.6,2.05,v+.1],[u,1.85,v]]])b.face('solid',f,0xc8322c)}
}
export function murosInstitucionales(id,rect){
 const o=campo[id];if(!o)return
 const poner=(a,c,w)=>{const l=hypot(c[0]-a[0],c[1]-a[1]);if(l>.5)rect((a[0]+c[0])/2,(a[1]+c[1])/2,l,w,Math.atan2(c[1]-a[1],c[0]-a[0]))}
 for(const q of o.s??[]){const r=metros(id,q);for(let i=1;i<r.length;i++)poner(r[i-1],r[i],1.1)}
 for(const q of o.c??[])for(const [a,c] of cortes(metros(id,q),true))poner(a,c,.2)
 for(const q of o.i??[]){const r=metros(id,q);for(let i=0;i<4;i++)poner(r[i],r[(i+1)%4],.3)}
}
