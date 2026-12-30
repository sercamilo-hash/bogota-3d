// Sitios de barrio alrededor de El Campín: la iglesia de Santa Teresita, San Gerardo Mayela, Santa Marta y Corpus Christi, la Clínica
// Palermo, las torres de ladrillo de Rafael Núñez junto a la Universidad Nacional, y los parques Nicolás de Federmán, Antiguo Hipódromo,
// Benjamín Herrera y Santa Marta. Volúmenes, colores y ritmo de ventanas según la calle y la aérea; las alturas son estimadas.
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {celdaDe,lote,dibujarLote} from './almacenesMarcas.js'
import {torres,vivienda,manzanas,plazoletas,parques,iglesias,estadio,bajos} from './campinBarrioDatos.js'
const {min,max,round,floor,ceil,hypot,atan2,cos,sin,PI}=Math
const ladrillo='#eec3ab',crema='#d3b984',blanco='#e4e1d8',cobre='#8aa58a',teja='#a4523a',oscuro='#2c3438'
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const aLinea=(a,b,x,z)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const deTorre=new Map(Object.entries(torres).flatMap(([c,l])=>l.map(i=>[i,c])))
const sedes=new Map([[iglesias.teresita,'2_21'],[iglesias.gerardo,'-2_15'],[iglesias.marta[0],'0_19'],[iglesias.marta[1],'0_19'],[iglesias.corpus,'-6_17'],[iglesias.clinica,'0_20']])
// Parqueaderos de la arena, al norte del estadio, y de la Calle 53B, al sur: asfalto con hileras dobles de cajones amarillos.
const norte=[[-1053,4121],[-922.5,4065.2],[-886.8,4176.5],[-1014.8,4231.5]],hilera=(v,a,b)=>[a,b].map(u=>[-1053+.919*u+.36*v,4121-.394*u+.933*v])
export const parqueaderos=[lote({id:'Estadio El Campín',pisos:[norte],suelo:.2,raya:'#c9a83a',tono:'#a9a9ad',filas:[...[13,31,49].map(v=>[...hilera(v,8,130),2,.3]),[...hilera(67,46,130),2,.22],[...hilera(85,50,128),2,.2],[...hilera(102,8,124),2,.12]],postes:[31,67,102].flatMap(v=>[20,70,118].map(u=>hilera(v,u,u)[0]))}),
 lote({id:'El Campín Calle 53B',pisos:[[[-871,4520.5],[-759,4476.5],[-744,4517],[-866.5,4556]]],suelo:.2,raya:'#c9a83a',tono:'#a9a9ad',filas:[[8,8,106],[25,12,108]].map(([v,a,b])=>[...[a,b].map(u=>[-871+.931*u+.33*v,4520.5-.366*u+.944*v]),2,.24]),postes:[[-842,4524],[-795,4506],[-765,4500]]})]
const patios=parqueaderos.flatMap(l=>l.pisos)
const marcos=[...manzanas,...plazoletas.map(([x,z])=>[[x,z]]),...Object.values(parques).flatMap(p=>[p.plaza,...(p.caminos??[]).map(c=>c.slice(0,2)),p.pista?.slice(0,2),...(p.juegos??[]).map(j=>[j]),...(p.bancas??[]).map(j=>[j]),...(p.postes??[]).map(j=>[j])]).filter(Boolean),estadio.borde,...patios]
const celdasDe=r=>{const X=r.map(p=>p[0]),Z=r.map(p=>p[1]),l=[];for(let i=floor((min(...X)+128)/256);i<=floor((max(...X)+128)/256);i++)for(let j=floor((min(...Z)+243)/256);j<=floor((max(...Z)+243)/256);j++)l.push(i+'_'+j);return l}
export const celdasBarrio=[...new Set([...Object.keys(torres),...sedes.values(),...marcos.flatMap(celdasDe),'-1_16','-1_20','-2_20','-5_17','-5_24'])].sort()
const mias=new Set(celdasBarrio)
export const sustituye=(id,celda)=>deTorre.get(id)===celda||sedes.get(id)===celda
const recorta=(p,id)=>{const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;let q=p;for(const [e,l,s] of [[0,X,1],[0,X+256,-1],[1,Z,1],[1,Z+256,-1]])q=q.flatMap((a,h)=>{const b=q[(h+1)%q.length],v=s*(a[e]-l),w=s*(b[e]-l);return [...(v>=0?[a]:[]),...(v*w<0?[entre(a,b,v/(v-w))]:[])]});return q.length>2?q:null}
/** Donde no puede quedar un árbol: parqueadero, pistas, plazoletas, juegos y senderos. */
export const estorba=(x,z)=>patios.some(p=>dentro(p,x,z))||plazoletas.some(([a,b,w,d,g])=>{const u=(x-a)*cos(g)+(z-b)*sin(g),v=(z-b)*cos(g)-(x-a)*sin(g);return Math.abs(u)<w/2&&Math.abs(v)<d/2})||Object.values(parques).some(p=>p.pista&&aLinea(p.pista[0],p.pista[1],x,z)<p.pista[2]+1.2||(p.canchas??[]).some(([a,b,g,L,W])=>{const u=(x-a)*cos(g)+(z-b)*sin(g),v=(z-b)*cos(g)-(x-a)*sin(g);return Math.abs(u)<L/2+1&&Math.abs(v)<W/2+1})||(p.juegos??[]).some(([a,b,r])=>hypot(a-x,b-z)<r)||(p.caminos??[]).some(([a,b,w])=>aLinea(a,b,x,z)<w/2))
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.campinBarrio)return
 d.campinBarrio=true
 for(const p of d[1]){if(vivienda.has(p[0]))p[2]=1;if(p[0] in bajos)p[1]=bajos[p[0]]}
 const mza=manzanas.map(m=>recorta(m,id)).filter(Boolean);for(const g of mza)d[2].push([1,g])
 // Alrededor de las torres los jardines son un bosque: árboles nuevos lejos de muros, plazoletas y calzadas.
 for(const g of mza){const X=g.map(p=>p[0]),Z=g.map(p=>p[1]);for(let x=ceil(min(...X)/9)*9;x<max(...X);x+=9)for(let z=ceil(min(...Z)/9)*9;z<max(...Z);z+=9){
  const h=sin(x*12.9898+z*78.233)*43758.5453,a=h-floor(h),px=round((x+a*5)*10)/10,pz=round((z+(a*7%1)*5)*10)/10;if(a>.45||!dentro(g,px,pz)||celdaDe([px,pz])!==id)continue
  if(d[1].some(p=>dentro(p[3],px,pz)||p[3].some((q,i)=>aLinea(q,p[3][(i+1)%p[3].length],px,pz)<3.6))||d[0].some(v=>v[3].some((q,i)=>i&&aLinea(v[3][i-1],q,px,pz)<v[0]/100+2.4))||d[3].some(t=>hypot(t[0]-px,t[1]-pz)<6))continue
  d[3].push([px,pz,7+floor(a*9),floor(a*31)%5])}}
 d[3]=d[3].filter(([x,z])=>!estorba(x,z))
 for(const [i,p] of estadio.palmas.entries())if(celdaDe(p)===id&&d[3].every(t=>hypot(t[0]-p[0],t[1]-p[1])>4))d[3].push([...p,5+i%3,6])
}
export function murosInstitucionales(id,rect){
 const pon=(x,z,w,f,a=0)=>{if(celdaDe([x,z])===id)rect(x,z,w,f,a,0,false)}
 for(const p of Object.values(parques)){for(const [x,z,r] of p.juegos??[]){pon(x-r*.3,z,2.4,1.6);pon(x+r*.4,z+r*.2,2.6,1.2)}for(const [x,z,a] of p.bancas??[])pon(x,z,1.9,.6,a);for(const [x,z] of p.postes??[])pon(x,z,.35,.35)}
}
// ---------- Piezas ----------
/** Muro con las ventanas del sombreador de fachadas: dos triángulos. tipo: uso por cuatro más acabado. */
function piel(k,e,y,H,c,filas,tipo){
 const P=min(15,filas),u=2*1024+256+128,v=P*512+tipo*16+.25,B=max(1,round(e.largo/3.1)),q=(s,h)=>k.punto(desde(e,s),h)
 k.b.face('urbano',[q(e.largo,y),q(0,y),q(0,y+H),q(e.largo,y+H)],c,[u+B,v,u,v,u,v+P,u+B,v+P])
}
const rgb=c=>typeof c==='number'?c:parseInt(c.slice(1),16)
/** Marco propio de un sitio: s hacia afuera del frente, f a la derecha de quien mira la fachada, y altura sobre `y0`. */
function marco(k,O,u,y0){
 const v=[u[1],-u[0]],L=(s,f)=>[O[0]+u[0]*s+v[0]*f,O[1]+u[1]*s+v[1]*f],P=(s,f,h)=>k.punto(L(s,f),y0+h)
 const cara=(m,c,p,uv)=>k.b.face(m,p.map(q=>P(...q)),rgb(c),uv??p.flatMap(([s,f,h])=>[(s+f)*.5,h*.5]))
 // Plano de frente en s fijo, mirando afuera (o adentro con dos): contorno [f,h] en cualquier sentido.
 const frente=(m,c,s,p,dos)=>{const a=p.reduce((t,[f,h],i)=>{const [g,j]=p[(i+1)%p.length];return t+f*j-g*h},0),q=a>0?p:[...p].reverse();for(let i=1;i<q.length-1;i++){const t=[q[0],q[i],q[i+1]];if(!dos||dos<2)cara(m,c,t.map(([f,h])=>[s,f,h]));if(dos)cara(m,c,[...t].reverse().map(([f,h])=>[s,f,h]))}}
 // Plano de costado en f fijo; lado 1 mira a la derecha.
 const costado=(m,c,f,p,lado)=>{const a=p.reduce((t,[s,h],i)=>{const [g,j]=p[(i+1)%p.length];return t+s*j-g*h},0),q=(a>0)===(lado<0)?p:[...p].reverse();for(let i=1;i<q.length-1;i++)cara(m,c,[q[0],q[i],q[i+1]].map(([s,h])=>[s,f,h]))}
 const techo=(m,c,p)=>{const [A,B,C]=p.map(q=>L(q[0],q[1])),x=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);cara(m,c,x>0?[...p].reverse():p)}
 const cajon=(m,c,s0,s1,f0,f1,h0,h1,tapa=c)=>{frente(m,c,s1,[[f0,h0],[f1,h0],[f1,h1],[f0,h1]]);frente(m,c,s0,[[f0,h0],[f1,h0],[f1,h1],[f0,h1]],2);costado(m,c,f1,[[s0,h0],[s1,h0],[s1,h1],[s0,h1]],1);costado(m,c,f0,[[s0,h0],[s1,h0],[s1,h1],[s0,h1]],-1);techo('solid',tapa,[[s0,f0,h1],[s1,f0,h1],[s1,f1,h1],[s0,f1,h1]])}
 return {L,P,cara,frente,costado,techo,cajon}
}
const ojiva=(f,w,h0,h1,n=4)=>{const r=[[f-w/2,h0],[f+w/2,h0]],m=h1-w*.95;for(let i=0;i<=n;i++){const t=i/n;r.push([f+w/2*(1-t*t),m+(h1-m)*sin(t*PI/2)])}for(let i=n-1;i>=0;i--){const t=i/n;r.push([f-w/2*(1-t*t),m+(h1-m)*sin(t*PI/2)])}return r}
const rueda=(f,h,r,n=12)=>Array.from({length:n},(_,i)=>[f+r*cos(i*2*PI/n),h+r*sin(i*2*PI/n)])
const suelo=(k,r)=>min(...r.map(p=>k.altura(...p)))
// ---------- Santa Teresita: nave de ladrillo con techo de cobre, torre de aguja al frente y pórtico de gablete ----------
function* teresita(k){
 const n=k.n,y0=k.altura(407,5362)+.18,pie=suelo(k,[[405,5354],[410,5371],[366,5384],[362,5366]])-y0-.4,M=marco(k,[407.2,5361.6],[.958,-.286],y0),{frente,costado,techo,cajon}=M,Lm='brick',l=42
 // Naves: central alta y laterales bajas.
 for(const f of [-1,1]){
  costado(Lm,ladrillo,f*10,[[-l,pie],[0,pie],[0,8.4],[-l,8.4]],f);costado(Lm,ladrillo,f*5.2,[[-l,10.6],[0,10.6],[0,15.2],[-l,15.2]],f)
  techo('solid','#7b7f7c',[[-l,f*10.3,8.4],[0,f*10.3,8.4],[0,f*5.2,11],[-l,f*5.2,11]]);techo('solid',f>0?cobre:'#7f9b80',[[-l+4,f*5.6,15.1],[.2,f*5.6,15.1],[.2,0,20.8],[-l+4,0,20.8]])
  techo('solid','#86a187',[[-l-.2,f*5.6,15.1],[-l+4,f*5.6,15.1],[-l+4,0,20.8]])
 }
 techo('solid','#86a187',[[-l-.2,-5.6,15.1],[-l+4,0,20.8],[-l-.2,5.6,15.1]]);frente(Lm,ladrillo,-l,[[-10,pie],[10,pie],[10,8.4],[5.2,11],[5.2,15.2],[-5.2,15.2],[-5.2,11],[-10,8.4]],2);yield
 frente(Lm,ladrillo,0,[[-5.2,pie],[5.2,pie],[5.2,15.2],[0,20.9],[-5.2,15.2]])
 // Cabeceras de las laterales: gablete crema, balaustrada, ojiva doble y pináculo.
 for(const f of [-1,1]){
  frente(Lm,ladrillo,.02,[[f*5.2,pie],[f*10,pie],[f*10,10.6],[f*7.6,13.4],[f*5.2,10.6]]);costado(Lm,ladrillo,f*10,[[-2,8.4],[0,8.4],[0,10.6],[-2,10.6]],f)
  if(!n)continue
  for(const [a,b] of [[[f*5.2,10.6],[f*7.6,13.5]],[[f*7.6,13.5],[f*10.1,10.6]]])frente('solid',crema,.12,[a,b,[b[0],b[1]-.45],[a[0],a[1]-.45]])
  frente('solid',crema,.08,[[f*5.5,8.3],[f*9.8,8.3],[f*9.8,9.5],[f*5.5,9.5]]);if(n===2)for(let i=0;i<8;i++)frente('solid','#7a5a42',.11,[[f*5.75+f*i*.52,8.5],[f*5.95+f*i*.52,8.5],[f*5.95+f*i*.52,9.3],[f*5.75+f*i*.52,9.3]])
  frente('solid',crema,.06,ojiva(f*7.6,2.5,3.1,7.8));for(const e of [-.52,.52])frente('solid',oscuro,.1,ojiva(f*7.6+e,.85,3.3,6));frente('solid','#3c4a52',.1,rueda(f*7.6,6.65,.5,8));frente('solid','#5a3222',.07,[[f*7.6-.8,.1],[f*7.6+.8,.1],[f*7.6+.8,2.4],[f*7.6-.8,2.4]])
  cajon('solid',crema,-.9,.1,f*10-.5*(f>0?1:0)-(f>0?0:0),f*10+.5*(f>0?0:1),8.4,12.6);k.b.rod('solid',rgb(crema),M.P(-.4,f*9.9,12.6),M.P(-.4,f*9.9,15.4),.34,.03,4)
 }
 yield
 // Torre: cuerpo con contrafuertes, rosetón, campanario de ojivas y aguja de ocho caras.
 cajon(Lm,ladrillo,-3.2,3,-3.1,3.1,pie,27);if(n){
  for(const f of [-3.1,2.5])cajon('solid',crema,2.7,3.35,f,f+.6,0,24.5);frente('solid',crema,3.06,rueda(0,16.6,2.05,14));frente('solid',oscuro,3.1,rueda(0,16.6,1.7,14))
  if(n===2)for(let i=0;i<6;i++){const a=i*PI/3;frente('solid',crema,3.13,[[-.09*sin(a),16.6+.09*cos(a)],[1.75*cos(a)-.07*sin(a),16.6+1.75*sin(a)+.07*cos(a)],[1.75*cos(a)+.07*sin(a),16.6+1.75*sin(a)-.07*cos(a)],[.09*sin(a),16.6-.09*cos(a)]])}
  for(const [s,m] of [[1,frente],[0,costado]])for(const e of [-.85,.85]){if(s)m('solid',oscuro,3.08,ojiva(e,1.1,20,25));else for(const f of [-1,1])m('solid',oscuro,f*3.16,ojiva(e-.1,1.1,20,25),f)}
  for(const h of [13.6,19,26.6])cajon('solid',crema,-3.3,3.2,-3.25,3.25,h,h+.35)
  // Imagen de la santa en su hornacina.
  frente('solid',crema,3.12,ojiva(0,2.3,9.4,14));frente('solid','#6d4a3a',3.16,ojiva(0,1.8,9.6,13.5));cajon('solid','#e9e6dc',3.1,3.5,-.42,.42,9.8,12.4)}
 {const A=Array.from({length:8},(_,i)=>{const a=(i+.5)*PI/4;return [-.1+3.15*cos(a),3.15*sin(a)]});for(let i=0;i<8;i++){const a=A[i],b=A[(i+1)%8];techo('solid',i%2?'#b98f6a':'#c9a676',[[a[0],a[1],27],[b[0],b[1],27],[-.1,0,43]])}
  if(n){for(const s of [-2.9,2.7])for(const f of [-2.8,2.8])k.b.rod('solid',rgb(crema),M.P(s,f,27),M.P(s,f,31.4),.42,.03,4);k.b.rod('solid',rgb('#d9cba4'),M.P(-.1,0,42.6),M.P(-.1,0,45),.07,.07,4);k.b.rod('solid',rgb('#d9cba4'),M.P(-.1,-.6,44.2),M.P(-.1,.6,44.2),.06,.06,4)}}
 yield
 // Pórtico abierto con gablete, columnas crema y escudo.
 for(const f of [-1,1]){costado(Lm,ladrillo,f*3,[[3,pie],[6.6,pie],[6.6,6.9],[3,6.9]],f);costado(Lm,'#7f4e3b',f*2.35,[[3,pie],[6.6,pie],[6.6,6.9],[3,6.9]],-f);frente(Lm,ladrillo,6.6,[[f*3,pie],[f*1.75,pie],[f*1.75,3.6],[f*1.35,5],[0,6.4],[0,10.8],[f*3,6.9]]);techo('solid',crema,[[2.8,f*3.25,6.75],[6.9,f*3.25,6.75],[6.9,0,11.1],[2.8,0,11.1]])
  if(n){cajon('solid',crema,6.2,6.95,f*3-.3,f*3+.3,0,8.6);k.b.rod('solid',rgb(crema),M.P(6.55,f*3,8.6),M.P(6.55,f*3,11.6),.34,.03,4)}}
 frente('solid','#2a201b',3.05,ojiva(0,3.4,.05,6));if(n){frente('solid','#eceae2',6.66,rueda(0,8.3,.95,8));frente('solid','#8a4a35',6.7,rueda(0,8.3,.55,6))
  // Costados: contrafuertes, ojivas en pareja abajo y en trío arriba, con su balaustrada.
  for(let i=0;i<8;i++){const s=-4.6-i*4.8;for(const f of [-1,1]){costado('solid',crema,f*10.3,[[s-2.6,4.6],[s-2.2,4.6],[s-2.2,8.2],[s-2.6,8.2]],f)
    for(const e of [-.85,.85])costado('solid',oscuro,f*10.05,ojiva(s+e,.95,2.4,6.2,n===2?3:1),f)
    costado('solid',crema,f*5.25,[[s-2,11],[s+2,11],[s+2,11.9],[s-2,11.9]],f);for(const e of n===2?[-1,0,1]:[0])costado('solid',oscuro,f*5.27,ojiva(s+e,n===2?.75:2.6,12.1,14.7,n===2?3:1),f)}
   if(i%3===2)yield}}
 yield
}
// ---------- San Gerardo Mayela: caja blanca con aletas grises, techo plano que vuela y cilindro ----------
function* gerardo(k){
 const n=k.n,a=[-506.8,3666],b=[-489.8,3679.6],l=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[1]-a[1])/l,-(b[0]-a[0])/l],y0=k.altura(-497,3671)+.16,M=marco(k,entre(a,b,.5),u,y0),{frente,cajon,L}=M,pie=suelo(k,[a,b,[-502,3696],[-522,3680]])-y0-.4
 cajon('solid',blanco,-21.5,-.9,-l/2,l/2,pie,9.4,'#c9ccca');cajon('solid','#5a6066',-22.2,1.7,-l/2-.6,l/2+.6,9.4,10.5,'#d6d8d5');yield
 if(n){
  frente('solid','#4a5057',-.85,[[-l/2,0],[l/2,0],[l/2,9.4],[-l/2,9.4]])
  for(const f of [-7.4,-.6,6.4]){cajon('solid','#e9e7e0',-.9,.2,f-2.3,f+2.3,.2,9.2);if(n===2)for(let i=0;i<4;i++)frente('solid','#8b9298',.24,[[f-1.9+i*1.05,1],[f-1.35+i*1.05,1],[f-1.35+i*1.05,8.9],[f-1.9+i*1.05,8.9]])}
  for(const f of [-4,2.9,9.6])frente('glass','#39464d',-.7,[[f-.8,2.6],[f+.8,2.6],[f+.8,8.6],[f-.8,8.6]]);cajon('solid','#3a3f45',-.9,2.4,1.6,4.6,2.5,2.9);frente('solid','#4a3428',-.68,[[2,.05],[4.2,.05],[4.2,2.4],[2,2.4]])
 }
 {const C=[-1.6,l/2+2.3],r=2.2,m=n===2?14:8;for(let i=0;i<m;i++){const p=j=>[C[0]+r*cos(j*2*PI/m),C[1]+r*sin(j*2*PI/m)],A=p(i),B=p(i+1);M.cara('solid',i&1&&n===2?'#c9ccca':'#e4e2da',[[B[0],B[1],pie],[A[0],A[1],pie],[A[0],A[1],7.9],[B[0],B[1],7.9]].reverse());M.cara('solid',i&1&&n===2?'#c9ccca':'#e4e2da',[[B[0],B[1],pie],[A[0],A[1],pie],[A[0],A[1],7.9],[B[0],B[1],7.9]]);M.techo('solid','#b9bdbb',[[A[0],A[1],7.9],[B[0],B[1],7.9],[C[0],C[1],7.9]])}}
 yield
 // Casa cural y colegio de tres pisos hacia la Calle 63.
 const casa=horario([[-533.7,3659],[-509,3677.6],[-522.9,3681.2],[-541.9,3666.3]]);for(let i=0;i<4;i++){const e=borde(casa[i],casa[(i+1)%4]);k.piel?piel(k,e,y0,8.6,rgb('#dcd8cc'),3,19):k.paño(e,0,e.largo,y0,8.6,'#dcd8cc');k.paño(e,0,e.largo,y0+pie,-pie,'#9a9c98')}k.piso(casa,'#9da09c',()=>y0+8.6);yield
 // Cruz sobre el techo.
 const c=L(-1,-l/2+3);k.rod(c,c,y0+10.4,y0+13.4,.1,'#3a3f45');k.rod(L(-1,-l/2+2.2),L(-1,-l/2+3.8),y0+12.5,y0+12.5,.09,'#3a3f45')
}
// ---------- Santa Marta: gablete blanco con siete rasgaduras, marquesina negra y ala baja con jardinera ----------
function* marta(k){
 const n=k.n,y0=k.altura(-54,4709)+.16,u=[.305,.952],M=marco(k,[-49.4,4707.4],u,y0),{frente,costado,techo,cajon}=M,pie=suelo(k,[[-44,4706],[-63,4712],[-72,4684],[-49,4690]])-y0-.4,w=4.9,l=24.5
 // El frente mide unos diez metros y da a la Calle 51; f crece hacia el oriente de quien mira.
 frente('solid',blanco,0,[[-w,pie],[w,pie],[w,6.9],[0,10.2],[-w,6.9]]);for(const f of [-1,1]){costado('solid','#d6d3c9',f*w,[[-l,pie],[0,pie],[0,6.9],[-l,6.9]],f);techo('solid',f>0?teja:'#96503b',[[-l,f*(w+.5),6.65],[.7,f*(w+.5),6.65],[.7,0,10.5],[-l,0,10.5]])}frente('solid','#d6d3c9',-l,[[-w,pie],[w,pie],[w,6.9],[0,10.2],[-w,6.9]],2)
 cajon('solid','#dedbd2',-l,-.4,-w-9.2,-w,pie,5.4,'#8f928f');yield
 if(!n)return
 for(const f of [-1,1])frente('solid','#f1efe8',.12,[[f*w,6.2],[f*w,6.95],[0,10.3],[0,9.45]])
 for(const [i,h] of [6.3,6.9,7.3,8.9,7.3,6.9,6.3].entries())frente('solid','#23292d',.05,[[(i-3)*1.2-.24,4.4],[(i-3)*1.2+.24,4.4],[(i-3)*1.2+.24,h],[(i-3)*1.2-.24,h]]);frente('solid','#1c1f22',.09,[[-.75,7.6],[.75,7.6],[.75,7.95],[-.75,7.95]])
 cajon('solid','#24282b',0,1.5,-w-.6,w+.2,3.75,4.05);frente('glass','#4a4038',.05,[[-1.6,.05],[2.6,.05],[2.6,3.5],[-1.6,3.5]]);for(const f of [-1.6,-.2,1.2,2.55])frente('solid','#8f9496',.08,[[f,.05],[f+.07,.05],[f+.07,3.5],[f,3.5]])
 // Jardinera de ladrillo con cipreses bajos.
 cajon('brick',ladrillo,.9,1.35,-w-8.6,-2.3,-.2,.75);k.piso([M.L(.9,-w-8.6),M.L(.9,-2.3),M.L(-.3,-2.3),M.L(-.3,-w-8.6)],'#6f8a4e',()=>y0+.62);if(n===2)for(const f of [-11.4,-7.4,-3.6])k.b.rod('grass',rgb('#4f6a3a'),M.P(.3,f,.6),M.P(.3,f,2.5),.5,.04,6);yield
}
// ---------- Corpus Christi: media rueda de ladrillo con teja, vitrales verticales y sagrario ----------
function* corpus(k,ring){
 const n=k.n,q=horario(ring),C=[-1467.4,4316.4],y0=k.altura(...C)+.16,pie=suelo(k,q)-y0-.4
 for(const [i,a] of q.entries()){
  const b=q[(i+1)%q.length],e=borde(a,b);k.paño(e,0,e.largo,y0+pie,6.4-pie,ladrillo,'brick');if(e.largo>1&&n)k.paño(e,0,e.largo,y0+5.9,.85,blanco,'solid',.55)
  if(n&&e.largo>4&&hypot(...entre(a,b,.5).map((v,j)=>v-C[j]))>6)for(let s=1.5;s<e.largo-1;s+=2.7){k.paño(e,s-.48,s+.48,y0+.8,4.3,'#2a2f33','solid',.05);k.paño(e,s-.34,s+.34,y0+.95,4,['#2f5f9a','#3f8a6a','#2f7f9a'][floor(s)%3],'glass',.09)}
  const N=[C[0],C[1]],t=[k.punto(a,y0+6.4),k.punto(b,y0+6.4),k.punto(N,y0+10.4)];if((b[0]-a[0])*(N[1]-a[1])-(b[1]-a[1])*(N[0]-a[0])>0)t.reverse();k.b.face('solid',t,rgb(i%2?'#9c5a40':'#a56247'),[0,0,1,0,.5,1])
  if(i%5===4)yield
 }
 k.rod(C,C,y0+10,y0+13.6,.1,'#d9d6cc');k.rod([C[0]-.7,C[1]-.3],[C[0]+.7,C[1]+.3],y0+12.6,y0+12.6,.09,'#d9d6cc');yield
}
// ---------- Clínica Palermo: cuatro alas de ladrillo con teja y buhardillas alrededor de dos patios ----------
const alas=[[-64.6,5070.6,101,13.2,0],[-34.5,5068.4,24,12.6,1],[-13,5062.1,86,12.4,0],[-41.5,5107.5,36,11,1],[-29.2,5139.9,38.6,12.4,1]]
const pq=[[.293,.956],[.956,-.293]]
const ala=([x,z,l,w,eje])=>{const u=pq[eje],v=eje?[pq[0][0],pq[0][1]]:pq[1];return [[x,z],[x+u[0]*l,z+u[1]*l],[x+u[0]*l+v[0]*w,z+u[1]*l+v[1]*w],[x+v[0]*w,z+v[1]*w]]}
export const alasClinica=alas.map(ala)
function* clinica(k){
 const n=k.n,H=11.4,y0=k.altura(-36,5063)+.16
 for(const [i,p] of alasClinica.entries()){
  const q=horario(p),pie=suelo(k,q)-y0-.4,L=q.map((a,j)=>borde(a,q[(j+1)%4])),largoL=hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])
  for(const e of L){k.paño(e,0,e.largo,y0+pie,-pie,'#7d5141');k.piel?piel(k,e,y0,H,rgb('#b27a63'),3,16):k.paño(e,0,e.largo,y0,H,ladrillo)
   if(n===2&&e.largo>20){for(let s=2;s<e.largo-1;s+=6.4)k.paño(e,s-.22,s+.22,y0+.1,H-.3,'#c9b98f','solid',.09);k.paño(e,0,e.largo,y0+3.6,.3,'#d9d6cc','solid',.16)}
   k.paño(e,0,e.largo,y0+H-.25,.3,'#d3cbb6','solid',.35)}
  // Teja a cuatro aguas suaves: dos faldones largos y dos culatas inclinadas.
  const [a,b,c,d]=p,m=largoL,r=min(.5,6.2/m),A=entre(entre(a,d,.5),entre(b,c,.5),r),B=entre(entre(a,d,.5),entre(b,c,.5),1-r),y=y0+H
  for(const [f,c1] of [[[a,b,B,A],teja],[[c,d,A,B],'#954a35'],[[b,c,B],'#9c4e38'],[[d,a,A],'#9c4e38']]){const t=f.map(q=>k.punto(q,q===A||q===B?y+3.7:y)),s=(f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0]);k.b.face('solid',s>0?t.reverse():t,rgb(c1),t.flatMap((_,j)=>[j&1,j>>1]))}
  yield
  if(n&&i!==3)for(let s=8;s<m-6;s+=n===2?6.2:12.4)for(const f of [.2,.8]){const o=entre(entre(a,b,s/m),entre(d,c,s/m),f),g=atan2(b[1]-a[1],b[0]-a[0]);k.b.box('solid',rgb('#b9684c'),o[0],y+1.9-k.altura(...o),o[1],1.7,1.7,1.5,g);if(n===2){const v=[(d[0]-a[0])/hypot(d[0]-a[0],d[1]-a[1])*(f<.5?-1:1),(d[1]-a[1])/hypot(d[0]-a[0],d[1]-a[1])*(f<.5?-1:1)],w=[o[0]+v[0]*.76,o[1]+v[1]*.76];k.b.box('glass',rgb(oscuro),w[0],y+1.85-k.altura(...w),w[1],1.1,1,.08,g)}}
  yield
 }
 // Torreón del costado oriental y puerta de urgencias con marquesina.
 const t=[4,5112];k.b.box('brick',rgb(ladrillo),t[0],y0+7.6-k.altura(...t),t[1],6.4,15.6,6.4,-.297);k.b.box('solid',rgb('#d3cbb6'),t[0],y0+15.6-k.altura(...t),t[1],7,.5,7,-.297);yield
}
const caja4=(O,u,s0,s1,f0,f1)=>{const v=[u[1],-u[0]];return [[s0,f0],[s1,f0],[s1,f1],[s0,f1]].map(([s,f])=>[O[0]+u[0]*s+v[0]*f,O[1]+u[1]*s+v[1]*f])}
// Lo que choca es lo que se dibuja, no el lote del catastro.
const chocan={[iglesias.clinica]:[...alasClinica,caja4([4,5112],[.956,-.293],-3.2,3.2,-3.2,3.2)],
 [iglesias.teresita]:[caja4([407.2,5361.6],[.958,-.286],-42,0,-10,10),caja4([407.2,5361.6],[.958,-.286],0,6.6,-3,3)],
 [iglesias.gerardo]:[caja4([-498.3,3672.8],[.625,-.781],-21.5,.2,-10.9,10.9),caja4([-498.3,3672.8],[.625,-.781],-3.6,.5,11,15.2),[[-533.7,3659],[-509,3677.6],[-522.9,3681.2],[-541.9,3666.3]]],
 [iglesias.marta[0]]:[caja4([-49.4,4707.4],[.305,.952],-24.5,0,-4.9,4.9),caja4([-49.4,4707.4],[.305,.952],-24.5,1.3,-14.1,-4.9)],[iglesias.marta[1]]:[]}
export const huellasCentro=id=>chocan[id]
// ---------- Torres de Rafael Núñez ----------
// De lejos sobran los quiebres de menos de dos metros: se quita la punta que menos se nota mientras la huella no cambie de forma.
function sencillo(r,tol){const q=[...r];for(;;){let m=tol,j=-1;for(let i=0;i<q.length&&q.length>6;i++){const d=aLinea(q[(i+q.length-1)%q.length],q[(i+1)%q.length],...q[i]);if(d<m){m=d;j=i}}if(j<0)return q;q.splice(j,1)}}
/** Bloque quebrado de ladrillo: los paños largos en ladrillo con ventanas y los retiros en blanco; arriba, los puntos fijos. */
function* torre(k,[id,pisos,,ring]){
 const n=k.n,q=n===2?horario(ring):sencillo(horario(ring),n?1.9:2.6),H=pisos*2.62+.7,y0=max(...q.map(p=>k.altura(...p)))+.12,pie=suelo(k,q)-y0-.4,alta=pisos>10
 const claro=alta?'#c08a66':['#dcd6ca','#d9d2c4'][id%2],rojo=['#b5735a','#ad6b52','#ba7a60'][id%3]
 for(const [i,a] of q.entries()){
  const e=borde(a,q[(i+1)%q.length]);if(e.largo<.05)continue
  if(n===2)k.paño(e,0,e.largo,y0+pie,-pie,'#8a5a48')
  const liso=e.largo<2.1||!k.piel,c=liso?(i%3?claro:rojo):e.largo>5.2||i%4?rojo:claro
  if(liso||!n&&!k.piel)k.paño(e,0,e.largo,y0+(n===2?0:pie),H-(n===2?0:pie),c,c===rojo&&n===2?'brick':'solid');else piel(k,e,y0+(n===2?0:pie),H-(n===2?0:pie),rgb(c),pisos,c===claro?7:4+id%3)
  if(n)k.paño(e,0,e.largo,y0+H,.75,claro,'solid',.04)
  if(i%8===7)yield
 }
 k.piso(q,'#a9a7a1',()=>y0+H+(n?.1:0));yield
 // Puntos fijos cada dos cuerpos: cubos de ladrillo con tapa clara.
 if(n){const paso=max(6,round(q.length/5));for(let i=0;i<q.length;i+=paso){const o=[0,1,2].map(j=>q[(i+j*2)%q.length]).reduce((s,p)=>[s[0]+p[0]/3,s[1]+p[1]/3],[0,0]),c=centro(q),p=entre(o,c,.12);if(!dentro(q,...p))continue;const e=borde(q[i],q[(i+1)%q.length]),g=atan2(e.uz,e.ux);k.b.box('solid',rgb(rojo),p[0],y0+H+1.35-k.altura(...p),p[1],3.4,2.7,3.4,g);k.b.box('solid',rgb('#c9c6bd'),p[0],y0+H+2.8-k.altura(...p),p[1],3.8,.2,3.8,g)}}
 yield
}
// ---------- Plazoleta de El Campín ----------
// El estadio es una cápsula: radio r y rectas de 48 m a cada lado del centro. Distancia de un punto a su eje.
const alEje=(x,z)=>{const u=x-estadio.o[0],v=z-estadio.o[1],a=-estadio.a,X=u*cos(a)-v*sin(a),Z=u*sin(a)+v*cos(a);return hypot(X,max(0,Math.abs(Z)-48))}
const HUECO=55.6
const corona=(()=>{// Abanico desde el centro: del borde del estadio al de la plazoleta, con un rayo por cada punta.
 const [ox,oz]=estadio.o,B=estadio.borde,A=[...new Set([...Array.from({length:56},(_,i)=>i*PI/28-PI),...B.map(p=>atan2(p[1]-oz,p[0]-ox))])].sort((a,b)=>a-b)
 const fuera=t=>{const c=cos(t),s=sin(t);let m=0;B.forEach((a,i)=>{const b=B[(i+1)%B.length],u=b[0]-a[0],v=b[1]-a[1],D=c*v-s*u;if(Math.abs(D)<1e-9)return;const q=((a[0]-ox)*v-(a[1]-oz)*u)/D,w=((a[0]-ox)*s-(a[1]-oz)*c)/D;if(q>0&&w>=-1e-6&&w<=1+1e-6)m=max(m,q)});return m}
 const adentro=t=>{let a=50,b=140;for(let i=0;i<22;i++){const m=(a+b)/2;alEje(ox+cos(t)*m,oz+sin(t)*m)<HUECO?a=m:b=m}return a}
 return A.map((t,i)=>{const T=A[(i+1)%A.length],P=(t,r)=>[ox+cos(t)*r,oz+sin(t)*r],r=[adentro(t),adentro(T)],R=[fuera(t),fuera(T)];return R[0]>r[0]+.3&&R[1]>r[1]+.3?[P(t,r[0]),P(t,R[0]),P(T,R[1]),P(T,r[1])]:null}).filter(Boolean)
})()
// Bandas de concreto que cruzan la plazoleta en diagonal, por tramos.
const bandas=(()=>{const u=[.975,.221],v=[-u[1],u[0]],l=[];for(let f=-150;f<=150;f+=14.5)for(let s=-170;s<170;s+=6){const p=t=>[estadio.o[0]+u[0]*t+v[0]*f,estadio.o[1]+u[1]*t+v[1]*f],a=p(s),b=p(s+6);if([a,b].every(q=>dentro(estadio.borde,...q)&&alEje(...q)>HUECO+.8))l.push([a,b])}return l})()
function* plazaEstadio(t,id){
 for(const q of corona){const g=recorta(q,id);if(g){t.ground(g,t.n?.188:.5,rgb('#ecd0bd'),'pavers',!!t.n);yield}}
 if(t.n)for(const [i,[a,b]] of bandas.entries())if(celdaDe(entre(a,b,.5))===id){t.strip(a,b,1.5,.2,rgb('#bdb6a8'),'paving',true);if(i%20===19)yield}
 yield
}
// ---------- Parques ----------
function* parque(t,p,id){
 const {n,altura}=t,aqui=q=>celdaDe(q)===id,caja=(q,y,w,h,d,c,a=0,m='solid')=>t.b.box(m,rgb(c),q[0],y+h/2-altura(...q),q[1],w,h,d,a)
 const corto=(a,b,f)=>{const l=hypot(b[0]-a[0],b[1]-a[1]),m=ceil(l/7);for(let i=0;i<m;i++){const A=entre(a,b,i/m),B=entre(a,b,(i+1)/m);if(aqui(entre(A,B,.5)))f(A,B)}}
 if(p.plaza){const g=recorta(p.plaza,id);if(g){t.ground(g,.2,rgb('#e8c9b5'),'pavers',true);yield}}
 for(const [a,b,w] of p.caminos??[])corto(a,b,(A,B)=>t.strip(A,B,w,.196,rgb('#e8c9b5'),'pavers',true))
 yield
 if(p.pista){const [a,b,r]=p.pista,g=atan2(b[1]-a[1],b[0]-a[0]),R=(r,N=n===2?10:6)=>[...Array.from({length:N+1},(_,i)=>{const t=g-PI/2+PI*i/N;return [b[0]+r*cos(t),b[1]+r*sin(t)]}),...Array.from({length:N+1},(_,i)=>{const t=g+PI/2+PI*i/N;return [a[0]+r*cos(t),a[1]+r*sin(t)]})]
  if(aqui(entre(a,b,.5))){t.ground(R(r+1),.225,rgb('#5b5e60'),'paving',true);t.ground(R(r),.25,rgb('#dcdad2'),'paving',true);if(n){const o=R(r+1);for(let i=0;i<o.length;i++)t.segment(o[i],altura(...o[i])+1,o[(i+1)%o.length],altura(...o[(i+1)%o.length])+1,.035,'#c9a02c')}yield}}
 // Canchas que caen dentro de la plazoleta: se repintan encima, con sus rayas.
 for(const [x,z,g,L,W] of p.canchas??[])if(aqui([x,z])){
  const q=(u,v)=>[x+u*cos(g)-v*sin(g),z+u*sin(g)+v*cos(g)],a=L/2,c=W/2,raya=(A,B)=>t.strip(q(...A),q(...B),.09,.262,rgb('#dcdccf'),'solid',true)
  t.ground([q(-a,-c),q(a,-c),q(a,c),q(-a,c)],.235,rgb('#75777b'),'road',true);if(!n){yield;continue}
  const A=a-.7,C=c-.7;for(const [P,Q] of [[[-A,-C],[A,-C]],[[A,-C],[A,C]],[[A,C],[-A,C]],[[-A,C],[-A,-C]],[[0,-C],[0,C]]])raya(P,Q)
  if(n===2){for(let i=0;i<10;i++)raya([1.8*cos(i*PI/5),1.8*sin(i*PI/5)],[1.8*cos((i+1)*PI/5),1.8*sin((i+1)*PI/5)]);for(const s of [-1,1]){raya([s*A,-2.4],[s*(A-5.4),-2.4]);raya([s*(A-5.4),-2.4],[s*(A-5.4),2.4]);raya([s*(A-5.4),2.4],[s*A,2.4]);const o=q(s*(A+.4),0),y=altura(...o);t.segment(o,y,o,y+3.3,.06,'#5a6064');caja(q(s*(A-.2),0),y+2.7,.08,1,1.7,'#e2e0d6',g)}}
  yield}
 for(const [x,z,r] of p.juegos??[])if(aqui([x,z])){
  t.ground(Array.from({length:14},(_,i)=>[x+r*cos(i*PI/7),z+r*sin(i*PI/7)]),.215,rgb('#4f7f9a'),'paving',true);const y=altura(x,z)+.2
  // Torre con techo y rodadero, y columpio de dos sillas.
  const o=[x-r*.3,z];if(n){for(const [u,v] of [[-.7,-.7],[.7,-.7],[.7,.7],[-.7,.7]]){const q=[o[0]+u,o[1]+v];t.segment(q,y,q,y+2.7,.06,'#c0392b')}caja(o,y+1.2,1.5,.1,1.5,'#e0a12a');caja(o,y+2.7,1.9,.14,1.9,'#2f6fa3');t.segment([o[0]+.8,o[1]],y+1.25,[o[0]+2.5,o[1]],y+.25,.3,'#e0a12a')
   const c=[x+r*.4,z+r*.2];for(const s of [-1.3,1.3])for(const v of [-.7,.7])t.segment([c[0]+s,c[1]+v],y,[c[0]+s,c[1]],y+2.2,.05,'#3f7a4c');t.segment([c[0]-1.3,c[1]],y+2.2,[c[0]+1.3,c[1]],y+2.2,.05,'#3f7a4c');if(n===2)for(const s of [-.6,.6]){t.segment([c[0]+s,c[1]],y+2.2,[c[0]+s,c[1]],y+.6,.02,'#6f7579');caja([c[0]+s,c[1]],y+.55,.45,.06,.25,'#24262a')}}else caja(o,y,1.8,2.7,1.8,'#c0392b')
  yield}
 if(n)for(const [x,z,a] of p.bancas??[])if(aqui([x,z])){const y=altura(x,z)+.2;caja([x,z],y,1.8,.44,.5,'#b9b5aa',a);caja([x,z],y+.44,1.8,.07,.56,'#8a6540',a)}
 for(const [x,z] of p.postes??[])if(aqui([x,z])){const y=altura(x,z);t.segment([x,z],y,[x,z],y+6.4,.08,'#5a6064');if(n)for(const s of [-.5,.5])caja([x+s,z],y+6.3,.7,.12,.28,'#e2e0d6')}
 yield
}
export function* dibujar(b,t,n,d,altura,T,mats={}){
 const id=t.id;if(!mias.has(id))return
 const k={...herramientas(b,altura,T),T,n,piel:!!mats.urbano},p=tools(b,altura,T,n)
 for(const e of d?.[1]??[]){
  if(deTorre.get(e[0])===id){yield* torre(k,e);continue}
  if(sedes.get(e[0])!==id)continue
  if(e[0]===iglesias.teresita)yield* teresita(k);else if(e[0]===iglesias.gerardo)yield* gerardo(k);else if(e[0]===iglesias.marta[0])yield* marta(k);else if(e[0]===iglesias.corpus)yield* corpus(k,e[3]);else if(e[0]===iglesias.clinica)yield* clinica(k)
 }
 for(const [x,z,w,l,a] of plazoletas)if(celdaDe([x,z])===id){const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+u*w/2*cos(a)-v*l/2*sin(a),z+u*w/2*sin(a)+v*l/2*cos(a)]);p.ground(q,.2,rgb('#e8c9b5'),'pavers',true);if(n){const y=altura(x,z)+.2;p.box([x,z],y,3,.5,3,rgb('#a9a49a'),a);p.box([x,z],y+.5,2.6,.12,2.6,rgb('#6f8a4e'),a,'grass')}yield}
 for(const q of Object.values(parques))yield* parque(p,q,id)
 yield* plazaEstadio(p,id)
 for(const l of parqueaderos){const g=recorta(l.pisos[0],id);if(!g)continue;p.ground(g,.19,rgb(l.tono),'road',true);yield;yield* dibujarLote(k,p,{...l,pisos:[]},id,n===2?mats:null)}
}
