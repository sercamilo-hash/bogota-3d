// Pueblo de Usaquén: parroquia de Santa Bárbara con sus claustros, plaza fundacional, terrazas y mercado de las pulgas.
// La iglesia tiene una sola torre, corrida hacia el norte sobre un portal de piedra; la nave va detrás, a dos aguas, y al
// lado el ala de dos pisos con ventanas de arco. Plantas de Catastro; alturas, por pisos. Plano de la calle en usaquenPlano.js.
import {marco,piezas,registro,celdaDe,recortar} from './hitosOccidentePiezas.js'
import {altura} from './relieve.js'
import {brillo,materiales,rotulo,prepararCelda as motor} from './usaquenCasas.js'
import {adoquinDeNoche,charcos} from './adoquinDeNoche.js'
import {lote} from './almacenesMarcas.js'
import {mesas} from './usaquenTerrazas.js'
import {plaza,cancha,jardineras,fuente,bancas,faroles,guirnaldas,busto,artesanos,carpas,enLote,giroLote,comidas,suerte} from './usaquenPlano.js'
const {min,max,abs,round,floor,ceil,hypot,cos,sin,atan2,PI}=Math
const CON='concretoFoto',LAD='ladrilloFoto',LUZ='calMonserrate',TEJA='tejaUsaquen',MAD='maderaUsaquen'
const CREMA=0xdfd3b4,PIEDRA=0xc2a884,BLANCO=0xf0e9d8,HIERRO=0x26241f,T0=0xb78a74
const oscurece=(c,t)=>{const f=s=>max(0,min(255,round((c>>s&255)*t)));return f(16)<<16|f(8)<<8|f(0)}

// ---------- Piezas ----------
/** Tejado a dos aguas sobre la parte del contorno que cae en una caja; `eje` dice hacia dónde corre la cumbrera. */
function tejado(k,r,[u0,u1,v0,v1],H,pend,eje,c=T0){
 for(const l of [0,1]){
  const [a,z]=eje==='u'?[v0,v1]:[u0,u1],md=(a+z)/2,q=eje==='u'?recortar(r,u0,u1,l?md:a,l?z:md):recortar(r,l?md:a,l?z:md,v0,v1)
  const lim=q.filter((p,i)=>hypot(p[0]-q[(i+1)%q.length][0],p[1]-q[(i+1)%q.length][1])>.02);if(lim.length<3)continue
  const s=p=>eje==='u'?p[1]:p[0],y=p=>H+pend*max(0,l?z-s(p):s(p)-a)
  // Muro que sube del alero a la teja donde el contorno corta el agua: sin él la cubierta parece flotar.
  for(let i=0;i<lim.length;i++){const p=lim[i],w=lim[(i+1)%lim.length],h=y(p),t=y(w);if(h<H+.03&&t<H+.03||abs(s(p)-md)<.02&&abs(s(w)-md)<.02)continue;k.b.face('solid',[k.P(...p,H-.02),k.P(...w,H-.02),k.P(...w,t-.02),k.P(...p,h-.02)],CREMA)}
  for(const t of k.T.ShapeUtils.triangulateShape(lim.map(p=>new k.T.Vector2(...p)),[])){let w=t.map(i=>lim[i]);const x=(w[1][0]-w[0][0])*(w[2][1]-w[0][1])-(w[1][1]-w[0][1])*(w[2][0]-w[0][0]);if(abs(x)<.004)continue;if(x>0)w=w.reverse();k.b.face(TEJA,w.map(p=>k.P(...p,y(p))),c,w.flatMap(p=>[(eje==='u'?p[0]:p[1])/1.85,(l?z-s(p):s(p)-a)/1.1]))}
 }
}
/** Vano de medio punto pegado al muro: s es el centro e y el piso. */
function arco(f,b,s,y,w,h,d,fondo,marcoC,m='solid',luz){
 const r=w/2,N=8,q=[...Array(N+1)].map((_,i)=>[s+r*cos(i*PI/N),y+h-r+r*sin(i*PI/N)])
 f.pa(m,fondo,s-r,y,w,h-r,d,luz);for(let i=0;i<N;i+=2)b.face(m,[f.Q(s,y+h-r,d),f.Q(...q[i],d),f.Q(...q[i+1],d),f.Q(...q[i+2],d)],fondo,luz)
 if(marcoC!=null){const R=r+.16,p=i=>[s+R*cos(i*PI/N),y+h-r+R*sin(i*PI/N)];for(let i=0;i<N;i++)b.face(CON,[f.Q(...q[i],d+.05),f.Q(...p(i),d+.05),f.Q(...p(i+1),d+.05),f.Q(...q[i+1],d+.05)],marcoC);for(const x of [s-r-.16,s+r])f.pa(CON,marcoC,x,y,.16,h-r,d+.05)}
}
/** Ventana de arco con carpintería. */
const ventana=(f,b,n,s,y,w,h,c=0x5a3a26)=>{arco(f,b,s,y,w,h,.02,0x3f4a4e,BLANCO);if(n===2){f.pa('solid',c,s-.03,y,.06,h,.04);for(const t of [.33,.62])f.pa('solid',c,s-w/2,y+h*t,w,.05,.04);f.pa(CON,PIEDRA,s-w/2-.24,y-.14,w+.48,.13,.12)}}

// ---------- Parroquia ----------
// u sigue la Carrera 6 de norte a sur y v entra al cerro... en este marco la calle queda en v<0.
const IG=marco(1277.6,-2870.7,-.1403,-.9901) // u hacia el norte, v hacia el oriente
const nave=[[1277.6,-2870.7],[1275.6,-2884.8],[1316.2,-2889.4],[1317.7,-2875.1]].map(IG.local)
const norte=[[1275.6,-2884.8],[1273.9,-2898.8],[1273,-2917.2],[1279.5,-2920.9],[1282.7,-2921.8],[1311.5,-2926.3],[1312.8,-2917.9],[1316.2,-2889.4]].map(IG.local)
// El terreno sube siete metros de la Carrera 6 a la 5: el ala de la Calle 119 y la parte de atrás del claustro sur van más arriba.
const alta=[[1311.5,-2926.3],[1353.9,-2932.6],[1355.8,-2919.8],[1339.8,-2917.8],[1339.4,-2920.8],[1312.8,-2917.9]].map(IG.local)
const sur=[[1277.6,-2870.7],[1291.5,-2872.2],[1294.2,-2851.8],[1295.6,-2844.1],[1281.4,-2841.8]].map(IG.local),atras=[[1294.2,-2851.8],[1305.6,-2853],[1303,-2873.5],[1317.7,-2875.1],[1318,-2871.6],[1307.4,-2870.4],[1310.5,-2846.5],[1295.6,-2844.1]].map(IG.local)
const patio=[[1287.4,-2896.4],[1302.6,-2898],[1301.2,-2915.6],[1286,-2913.8]].map(IG.local)
function* parroquia(k){
 const {b,n}=k,HN=8.3,HP=7.4,HS=4.5,cotas=r=>r.map(p=>altura(...IG.p(...p))-k.base),pie=r=>min(...cotas(r))-.6,tope=r=>max(...cotas(r))
 let B=pie(nave)
 // Nave: muros claros, piedra abajo en la fachada y cubierta de teja con la cumbrera hacia el cerro.
 const ux=nave.map(p=>p[0]),u0=min(...ux),u1=max(...ux),um=(u0+u1)/2,cum=HP+.46*(u1-u0)/2
 const f=k.cara([14.24,0],[0,0]),LF=f.L // s crece hacia el sur, de izquierda a derecha para quien mira desde la plaza
 k.prisma(nave,B,HP,CON,CREMA,null,(g,p,q)=>{if(abs(p[1])<.8&&abs(q[1])<.8)return true});yield
 for(const [v,s] of [[.02,1],[max(...nave.map(p=>p[1])),-1]]){const q=[[u0,v,HP],[um,v,cum],[u1,v,HP]];for(const w of [q,[...q].reverse()])b.face(CON,w.map(p=>k.P(...p)),CREMA,[0,0,2.4,1.1,4.8,0])}
 tejado(k,nave,[u0-.1,u1+.1,-.5,45],HP,.46,'v');yield
 f.pa(CON,PIEDRA,0,B,LF,4.6-B);f.pa(CON,CREMA,0,4.6,LF,HP-4.6);f.saliente(CON,BLANCO,0,4.55,LF,.2,.14)
 if(n===2)for(let j=0;j<8;j++)for(let i=0;i<13;i++){const s=i*1.13+(j%2)*.5,t=suerte(i,j);if(s>1.2&&s<6.2||s+1>LF||t<.35)continue;f.pa(CON,oscurece(PIEDRA,.82+.36*t),s,.1+j*.55,1.02,.48,.018)}
 // Ventana grande de arco al lado del portal.
 arco(f,b,10.4,1.5,3.1,2.3,.05,0x2b3236,BLANCO);if(n===2)for(let i=1;i<6;i++)f.pa('solid',0x5a3a26,8.85+i*.52,1.5,.05,1.7,.07)
 if(n===2)rotulo(f,b,'Parroquia Santa Bárbara',10.2,5.2,.42,6.6,.03,0x5a4632,2,{serifa:true,negrita:true});yield
 // Torre: portal, tres cuerpos que se angostan, cornisas, remate y cruz.
 const cuerpo=(s0,s1,y0,y1,fondo,c)=>{const v0=-.55+(fondo?.0:0),q=[[14.24-s0,v0],[14.24-s1,v0],[14.24-s1,v0+(s1-s0)],[14.24-s0,v0+(s1-s0)]];k.prisma(q,y0,y1,CON,c,c);return [k.cara(q[0],q[1]),k.cara(q[1],q[2]),k.cara(q[2],q[3]),k.cara(q[3],q[0])]}
 const c1=cuerpo(1.1,6.3,B,8.7,0,CREMA)[0]
 for(const s of [0,4.5])c1.saliente(CON,oscurece(PIEDRA,1.05),s,B,.7,4.7-B,.16);c1.pa(CON,PIEDRA,.7,3.9,3.8,.8,.04)
 arco(c1,b,2.6,-.05,2.5,3.9,.06,0x241c16,BLANCO,LUZ,[.5,0,.5,0,.9,0,.9,0]);if(n){c1.pa(MAD,0x4a2f20,1.38,-.05,2.44,2.5,.09);if(n===2)for(let i=1;i<9;i++)c1.pa('solid',i%4?0x33221a:0x9a8048,1.38+i*.27,.02,.03,2.38,.11)}
 c1.saliente(CON,BLANCO,-.12,4.7,5.44,.28,.26);for(const e of [-.62,.62])arco(c1,b,2.6+e,5.5,.85,1.9,.04,0x2b2622,BLANCO);c1.saliente(CON,BLANCO,-.16,8.5,5.52,.34,.32);yield
 for(const [i,g] of cuerpo(1.35,6.05,8.8,13.2,1,CREMA).entries()){for(const e of [-.85,.85])arco(g,b,2.35+e,9.6,1.1,2.7,.04,0x2b2622,BLANCO,LUZ,brillo(i?0:.8).slice(0,8));g.saliente(CON,BLANCO,-.14,13,4.98,.32,.28)}
 for(const g of cuerpo(1.65,5.75,13.3,17.1,1,CREMA)){for(const e of [-1.15,0,1.15])arco(g,b,2.05+e,14.1,.72,2.2,.04,0x2b2622,BLANCO);g.saliente(CON,BLANCO,-.12,16.95,4.34,.28,.24)}yield
 {const a=14.24-1.6,e=14.24-5.8,p=[[a,-.6],[e,-.6],[e,3.6],[a,3.6]],c=[(a+e)/2,1.5,19];for(let i=0;i<4;i++)b.face(CON,[k.P(...p[i],17.2),k.P(...p[(i+1)%4],17.2),k.P(...c)],i%2?oscurece(CREMA,.92):CREMA,[0,0,1.4,0,.7,.8])
  k.barra('solid',HIERRO,[c[0],c[1],18.8],[c[0],c[1],21],.06,5);k.barra('solid',HIERRO,[c[0]-.5,c[1],20.3],[c[0]+.5,c[1],20.3],.05,5)}
 // Reflectores: de noche la torre se ve desde toda la plaza.
 if(n)for(const [s,y,h,l] of [[.72,4.98,3.4,.9],[.5,8.9,.6,.6]])c1.pa(LUZ,CREMA,s,y,3.76,.45,.015,brillo(l*2))
 B=pie(norte)
 // Ala norte: dos pisos de arcos entre pilastras, frontón al centro y claustro adentro.
 k.prisma(norte,B,HN,CON,CREMA,null);yield
 k.prisma([...patio],0,.02,CON,CREMA,0xb0704e);for(let i=0;i<4;i++){const g=k.cara(patio[(i+1)%4],patio[i]);if(n)for(let s=1.6,L=g.L;s<L-1;s+=2.9)arco(g,b,s,.1,1.9,2.9,.03,0x4a3a2c,BLANCO);g.pa(CON,CREMA,0,.02,g.L,HN)}
 const bn=[...norte],pu=patio.map(p=>p[0]),pv=patio.map(p=>p[1]),A=min(...pu),Z=max(...pu),C=min(...pv),D=max(...pv),nu=norte.map(p=>p[0]),nv=norte.map(p=>p[1])
 const u0n=min(...nu)-.1,u1n=max(...nu)+.1,v0n=min(...nv)-.1,v1n=max(...nv)+.1
 tejado(k,bn,[A,Z,v0n,C],HN,.4,'u');tejado(k,bn,[u0n,A,v0n,v1n],HN,.4,'v');tejado(k,bn,[A,Z,D,v1n],HN,.4,'u');tejado(k,bn,[Z,u1n,v0n,v1n],HN,.4,'v');yield
 for(let i=0;i<norte.length;i++){
  const p=norte[i],q=norte[(i+1)%norte.length];if(hypot(q[0]-p[0],q[1]-p[1])<5||i===5)continue
  const g=k.cara(q,p),g2=k.cara(p,q),F=norte.reduce((s,[a,c],j)=>{const [d,e]=norte[(j+1)%norte.length];return s+a*e-d*c},0)>0?g:g2,L=F.L,N=max(1,round(L/3.6)),w=L/N
  if(i===7)continue
  const suelo=s=>{const [x,,z]=F.Q(s,0,.4);return altura(x,z)-k.base}
  F.saliente(CON,BLANCO,0,HN-.3,L,.34,.22);if(n)F.saliente(CON,BLANCO,0,4.35,L,.18,.12)
  for(let j=0;j<N;j++){const s=(j+.5)*w,y=max(suelo(s),-3.2);if(n){ventana(F,b,n,s,max(y+1,.35),1.05,2.2);ventana(F,b,n,s,5.3,1.05,2)}else{F.pa('solid',0x3f4a4e,s-.5,5.3,1,1.9,.03);F.pa('solid',0x3f4a4e,s-.5,1,1,2,.03)};if(n)F.pa(CON,oscurece(CREMA,1.05),j*w-.16,B,.32,HN-B-.3,.07)}
  if(n&&i<2){const c=L/2;b.face(CON,[F.Q(c-3,HN+.04,.12),F.Q(c+3,HN+.04,.12),F.Q(c,HN+1.35,.12)],BLANCO,[0,0,2,0,1,.5])}
  yield
 }
 // Alas de un piso: ventanas cuadradas, zócalo de piedra y alero de madera.
 for(const [r,H] of [[sur,HS],[atras,tope(atras)+3.9],[alta,tope(alta)+3.8]]){
  B=pie(r)
  k.prisma(r,B,H,CON,CREMA,null,F=>{F.pa(CON,CREMA,0,B,F.L,H-B);if(!n||F.L<7)return true;const N=round(F.L/3.9),w=F.L/N,s0=s=>{const [x,,z]=F.Q(s,0,.4);return altura(x,z)-k.base}
   for(let j=0;j<N;j++){const s=(j+.5)*w,g=s0(s);F.pa(CON,PIEDRA,j*w,B,w,g+.7-B,.03);for(let y=max(H-2.6,g+1.05);y>g+.8;y-=3)if(y+1.5<H){F.pa(CON,BLANCO,s-.72,y-.12,1.44,1.74,.035);F.vidriera(s-.55,y,1.1,1.5,.05,.55,.75,'#5a3a26',0x3d474a)}}F.saliente(MAD,0x5a3f2e,0,H-.14,F.L,.12,.35);return true})
  const su=r.map(p=>p[0]),sv=r.map(p=>p[1]),a=min(...su),e=max(...su),c=min(...sv),d=max(...sv)
  if(r===sur)tejado(k,r,[a-1,e+1,c-.5,d+.5],H,.42,'u');else if(r===alta)tejado(k,r,[a-.5,e+.5,c-1,d+1],H,.4,'v');else{tejado(k,r,[a-1,a+7.4,c-1,d+1],H,.42,'v');tejado(k,r,[a+7.4,e+1,c-1,d+1],H,.42,'u')}
  yield
 }
 }

// ---------- Plaza ----------
const PZ=marco(0,0,1,0),centro=r=>r.reduce(([a,b],[x,z])=>[a+x/r.length,b+z/r.length],[0,0])
function banca(k,[x,z,a]){
 const {n}=k;k.mueble(MAD,0x8a5a38,x,z,1.7,.48,.44,.07,-a);if(n<2)return
 const u=cos(a),v=-sin(a),bx=-sin(a)*.22,bz=-cos(a)*.22;k.mueble(MAD,0x7a4c30,x+bx,z+bz,1.7,.05,.6,.32,-a);for(const s of [-.7,.7])k.mueble('solid',HIERRO,x+u*s,z+v*s,.07,.46,.12,.36,-a),k.mueble('solid',HIERRO,x+u*s+bx,z+v*s+bz,.05,.05,.48,.46,-a)
}
function farol(k,x,z){
 // Poste de hierro con dos linternas, como los de la plaza.
 k.poste('solid',HIERRO,[x,z,.12],[x,z,.7],.13,7,.09);k.poste('solid',HIERRO,[x,z,.7],[x,z,4.3],.055,6,.045);if(k.n<2){k.mueble(LUZ,0xf6e2b4,x,z,1.1,.2,3.75,.4);return}
 k.poste('solid',HIERRO,[x-.55,z,3.7],[x+.55,z,3.7],.03,4)
 for(const d of [-.55,.55]){k.poste('difusorVirrey',0xf2e4c4,[x+d,z,3.78],[x+d,z,4.16],.09,6,.15);k.poste('solid',HIERRO,[x+d,z,4.16],[x+d,z,4.36],.2,6,.03);k.poste('solid',HIERRO,[x+d,z,3.7],[x+d,z,3.78],.1,6)}
}
export function hilo(k,[x,z,h],[X,Z,H],n=k.n){
 const L=hypot(X-x,Z-z),N=max(5,round(L/2.8)),q=t=>[x+(X-x)*t,z+(Z-z)*t,h+(H-h)*t-L*.035*sin(PI*t)*1.6]
 for(let j=0;j<N;j++){const a=q(j/N),c=q((j+1)/N);k.poste('hilo',0x2a2826,a,c,.01,3);if(j)k.mueble('warm',0xffe2ad,a[0],a[1],.09,.09,a[2]-.17,.13)}
}
// Ladrillo que de noche recibe la luz de faroles y puestos: el largo de la normal lleva la fuerza (adoquinDeNoche.js).
const luz=charcos([...faroles.map(([x,z])=>[x,z,1.5,4.6]),...artesanos.map(([x,z])=>[x,z,.8,2.6]),[1272,-2878,1,6]],.12,2)
let deNoche=false
function pisoLuz(k,anillo,c){
 if(!deNoche){k.pisoLibre(anillo,0xcfae9e,'pavers',.205,8);return}
 const x=anillo.map(p=>p[0]),z=anillo.map(p=>p[1]),x0=min(...x),z0=min(...z),paso=k.n===2?4:9
 for(let a=x0;a<max(...x);a+=paso)for(let e=z0;e<max(...z);e+=paso){
  const q=recortar(anillo,a,a+paso,e,e+paso).filter((p,i,l)=>hypot(p[0]-l[(i+1)%l.length][0],p[1]-l[(i+1)%l.length][1])>.02)
  for(let i=1;i<q.length-1;i++){let t=[q[0],q[i],q[i+1]];const s=(t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0]);if(abs(s)<.01)continue;if(s>0)t=t.reverse();k.b.face('baldosaT',t.map(p=>k.S(...p,.205)),c,t.flatMap(([u,v])=>[u*.5,v*.5]),t.map(p=>[0,1+luz(...p),0]))}
 }
}
function* plazaFundacional(k){
 const {b,n}=k
 // El ladrillo rodea la cancha: por debajo asomaba en la pendiente.
 for(const q of [[1190,cancha[0],-2930,-2820],[cancha[1],1280,-2930,-2820],[cancha[0],cancha[1],-2930,cancha[2]],[cancha[0],cancha[1],cancha[3],-2820]]){const r=recortar(plaza.slice().reverse(),...q);if(r.length>2)pisoLuz(k,r,0xa8604c);yield}
 // Franjas de piedra que arman la retícula del ladrillo.
 if(n===2){for(let x=1206;x<1264;x+=9.6)for(const [a,z] of [[-2911,-2896],[-2861,-2832]]){const q=recortar(plaza,x,x+.42,a,z);if(q.length>2)k.pisoLibre(q,0xb8b0a2,'cement',.212,8)}for(let z=-2908;z<-2832;z+=9.6){const q=recortar(plaza,1225.6,1269,z,z+.42);if(q.length>2)k.pisoLibre(q,0xb8b0a2,'cement',.213,8)}yield}
 // Cancha pintada, con su murete de ladrillo para sentarse.
 const [x0,x1,z0,z1]=cancha,linea=(a,c,d,e)=>k.piso(a,c,d,e,0xe6e0cc,'solid',.234,3);k.piso(x0,x1,z0,z1,0x8e8b84,'cement',.212,3)
 if(n){const m=(x0+x1)/2,h=(z0+z1)/2;for(const x of [x0+.4,x1-.5])linea(x,x+.1,z0+.4,z1-.4);for(const z of [z0+.4,h,z1-.5])linea(x0+.4,x1-.4,z,z+.1);for(const z of [z0,z1]){const s=z===z0?1:-1;linea(m-2.4,m+2.4,z+s*5.8,z+s*5.8+.1);for(const x of [m-2.4,m+2.3])linea(x,x+.1,min(z+s*.4,z+s*5.8),max(z+s*.4,z+s*5.8))}
  for(let i=0;i<16;i++){const a=i*PI/8,c=(i+1)*PI/8,q=[[1.8,a],[1.8,c],[1.92,c],[1.92,a]].map(([r,t])=>[m+r*cos(t),h+r*sin(t)]);b.face('solid',q.reverse().map(([x,z])=>k.S(x,z,.236)),0xe6e0cc)}
  for(const [z,s] of [[z0+1,1],[z1-1,-1]]){// Arco azul con tablero encima.
   for(const x of [m-1.5,m+1.5])k.poste('solid',0x3f7fc0,[x,z,.2],[x,z,2.2],.05,5);k.poste('solid',0x3f7fc0,[m-1.5,z,2.2],[m+1.5,z,2.2],.05,5);k.poste('solid',0x8a9094,[m,z-s*.9,.2],[m,z-s*.9,3.2],.06,5);k.poste('solid',0x8a9094,[m,z-s*.9,3.2],[m,z-s*.1,3.35],.05,5);k.mueble('solid',0xeae6da,m,z-s*.05,1.8,.05,2.9,1.05);k.mueble('solid',0xc8402f,m,z+s*.2,.45,.45,3.02,.03)}}
 yield
 for(const [i,r] of jardineras.entries()){
  // Prado alto con borde de piedra y mata menuda en el filo.
  const c=centro(r);k.pisoLibre(r,0x6f9a68,'grass',.46,7)
  for(let j=0;j<r.length;j++){const p=r[j],q=r[(j+1)%r.length],L=hypot(q[0]-p[0],q[1]-p[1]),N=ceil(L/5),g=atan2(q[1]-p[1],q[0]-p[0]);for(let a=0;a<N;a++){const t=(a+.5)/N;k.mueble(CON,(a+j)%2?0x9a8f7f:0x8b8172,p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,L/N+.05,.38,.08,.46,g)}
   if(n===2)for(let s=.7;s<L-.4;s+=1.25){const t=s/L,d=.55,nx=c[0]-(p[0]+(q[0]-p[0])*t),nz=c[1]-(p[1]+(q[1]-p[1])*t),l=hypot(nx,nz),x=p[0]+(q[0]-p[0])*t+nx/l*d,z=p[1]+(q[1]-p[1])*t+nz/l*d,e=suerte(s*7,i+j),flor=e>.74
    for(let w=0;w<5;w++){const a=w*1.26+e*6,h=.2+.24*suerte(w,s),r=.12+.2*suerte(s,w),X=x+cos(a)*r,Z=z+sin(a)*r;b.face('solid',[k.S(x-sin(a)*.05,z+cos(a)*.05,.46),k.S(x+sin(a)*.05,z-cos(a)*.05,.46),k.S(X,Z,.46+h)],[0x4f7a3c,0x668f48,0x3f6b34][w%3]);if(flor&&w%2)k.mueble('solid',[0xb8607a,0xe0c040,0xe8e2d6][floor(e*40)%3],X,Z,.07,.07,.43+h,.06)}}}
  yield
 }
 // Escalones largos de piedra hacia la iglesia, tendidos sobre la pendiente.
 for(let i=0;i<4;i++){const x=1259.4+i*1.55;k.piso(x,x+1.45,-2881.4,-2876,i%2?0xa9a192:0xb5ad9d,'cement',.222+i*.004,6);if(n===2)k.piso(x,x+.09,-2881.4,-2876,0x5f594f,'solid',.232+i*.004,6)}
 // Fuente redonda de piedra.
 {const [x,z]=fuente,aro=(r,y0,y1,c,R=r)=>{const N=n===2?14:8;for(let i=0;i<N;i++){const a=i*2*PI/N,e=(i+1)*2*PI/N;b.face(CON,[k.S(x+r*cos(a),z+r*sin(a),y0),k.S(x+R*cos(a),z+R*sin(a),y1),k.S(x+R*cos(e),z+R*sin(e),y1),k.S(x+r*cos(e),z+r*sin(e),y0)],c)}},disco=(r,y,c,m)=>{const N=12;for(let i=0;i<N;i+=2)b.face(m,[k.S(x,z,y),k.S(x+r*cos((i+2)*PI/6),z+r*sin((i+2)*PI/6),y),k.S(x+r*cos((i+1)*PI/6),z+r*sin((i+1)*PI/6),y),k.S(x+r*cos(i*PI/6),z+r*sin(i*PI/6),y)],c)}
  aro(2.6,.1,.72,0xa39886);aro(2.6,.72,.72,0xb5aa97,2.25);aro(2.25,.72,.3,0x8a8172);disco(2.25,.56,0x5f8a90,'aguaUsaquen');k.poste(CON,0xb5aa97,[x,z,.4],[x,z,1.7],.24,8,.16);k.poste(CON,0xa39886,[x,z,1.62],[x,z,1.82],.3,10,.85);k.poste(CON,0xb5aa97,[x,z,1.8],[x,z,2.4],.12,7,.07)}
 yield
 {const [x,z]=busto;k.mueble(CON,0xa39886,x,z,1.5,1.5,.1,.3);k.mueble(CON,0xc4baa6,x,z,.8,.8,.4,1.5);k.mueble('solid',0x3f3a30,x,z,.5,.32,1.9,.42);k.poste('solid',0x3f3a30,[x,z,2.3],[x,z,2.72],.13,7,.12)}
 for(const q of bancas)banca(k,q)
 for(const [x,z] of faroles)farol(k,x,z);yield
 if(n===2)for(const [i,j] of guirnaldas){hilo(k,[...faroles[i],4.4],[...faroles[j],4.4]);yield}
}

// Parqueadero al norte del mercado, con sus carros (cupos.js).
const parqueo=[enLote(-1.2,53),enLote(-44,53),enLote(-56,20),enLote(-56,3),enLote(-1.2,1.6)]
export const parqueaderos=[lote({id:'Parqueadero de la Carrera 5',pisos:[],suelo:.2,filas:[[enLote(-44,16.5),enLote(-6,16.5),1,.6],[enLote(-40,30),enLote(-6,30),2,.62],[enLote(-36,46),enLote(-6,46),1,.55]]})]
// ---------- Puestos ----------
const VIVOS=[0xc8402f,0xe0a02c,0x2f7f8f,0x7b3f7a,0x3f8f55,0xe4dccb,0x2a4f86,0xd96a8a]
/** Mercancía sobre una mesa de 2,2 m. m es el marco del puesto: u a lo largo y v hacia quien compra. */
function surtido(k,q,tipo,i){
 const {b}=k,caja=(mat,c,s,d,w,l,y,h)=>{const [x,z]=q(s,d);k.mueble(mat,c,x,z,w,l,y,h,q.giro)},P=(s,y,d)=>{const [x,z]=q(s,d);return k.S(x,z,y)}
 const cara=(q,c)=>b.face(LUZ,q,c,brillo(1.6))
 const col=j=>VIVOS[(i*3+j)%8]
 if(tipo===0)for(let j=0;j<6;j++){const s=-.9+j*.36;cara([P(s-.14,1.05,.5),P(s+.14,1.05,.5),P(s+.17,1.4,.3),P(s-.17,1.4,.3)],col(j));cara([P(s-.13,1.18,.44),P(s+.13,1.18,.44),P(s+.14,1.24,.4),P(s-.14,1.24,.4)],col(j+3));if(j%2)caja(LUZ,col(j+5),s,-.1,.26,.3,1,.12)}
 else if(tipo===1){caja(LUZ,0x2a2430,0,.1,2,.7,.99,.03);for(let j=0;j<14;j++){const s=-.9+j%7*.27,d=.3-floor(j/7)*.34;cara([P(s,1.035,d),P(s+.13,1.035,d),P(s+.13,1.035,d-.17),P(s,1.035,d-.17)],[0xd9b04a,0xd8dcde,0x1f9a5a,0xb5623a][(j+i)%4])}}
 else if(tipo===2)for(let j=0;j<5;j++){for(let h=0;h<2;h++)caja(LUZ,col(j+h*3),-.84+j*.42,0,.36,.44,.99+h*.15,.14)}
 else if(tipo===3)for(let j=0;j<9;j++){const [x,z]=q(-.85+j%5*.42,.25-floor(j/5)*.36);k.poste(LUZ,[0xb5623a,0x2f3230,0xd8c49a,0x2f5f86][(j+i)%4],[x,z,.99],[x,z,1.2+.12*suerte(j,i)],.1,5,.06)}
 else if(tipo===4)for(let j=0;j<4;j++){const s=-.8+j*.53;cara([P(s-.21,1,.1),P(s+.21,1,.1),P(s+.21,1.56,-.08),P(s-.21,1.56,-.08)],0x4a3226);cara([P(s-.17,1.05,.115),P(s+.17,1.05,.115),P(s+.17,1.51,-.045),P(s-.17,1.51,-.045)],col(j));cara([P(s-.17,1.05,.125),P(s+.17,1.05,.125),P(s,1.34,.04)],col(j+4))}
 else if(tipo===5)for(let j=0;j<6;j++){const [x,z]=q(-.75+j%3*.72,.22-floor(j/3)*.44);k.poste(LUZ,0xe6d3a2,[x,z,.99],[x,z,1.01],.23,7,.23);k.poste(LUZ,j%3?0xe6d3a2:0x5a4632,[x,z,1.01],[x,z,1.13],.12,6,.1)}
 else if(tipo===6)for(let j=0;j<6;j++)caja(LUZ,[0x8a5a2f,0xe8c25a,0xf0ead8,0xc8402f,0x5a9a3f][(j+i)%5],-.75+j%3*.75,.24-floor(j/3)*.44,.6,.34,.99,.1+.06*(j%3))
 else for(let j=0;j<7;j++){const [x,z]=q(-.85+j*.28,.1*(j%2));k.poste(LUZ,0x6a4a30,[x,z,.99],[x,z,1.12],.06,5);k.poste(LUZ,[0xe8d6a8,0xd9b04a,0xb5623a][j%3],[x,z,1.12],[x,z,1.36+.1*(j%3)],.11,6,.07)}
}
/** Mesa de artesano con sombrilla cuadrada. */
function puesto(k,x,z,a,tipo,i,carpa){
 const {b,n}=k,u=cos(a),v=-sin(a),q=(s,d)=>[x+u*s+sin(a)*d,z+v*s+cos(a)*d];q.giro=-a
 const tela=carpa?0xf0ede4:[0xe8e0cf,0x2c4a63,0x7a2a26,0x24453a][i%4],r=carpa?1.5:1.35,Q=carpa?2.35:2.3,cima=Q+(carpa?.85:.45),e=[[-r,r],[r,r],[r,-r],[-r,-r]],P=([s,d],y)=>{const [X,Z]=q(s,d);return k.S(X,Z,y)}
 for(let j=0;j<4;j++){const c=j%2?tela:oscurece(tela,.92);b.face(LUZ,[P(e[j],Q),P(e[(j+1)%4],Q),P([0,0],cima)],c,[.5,0,.5,0,1.6,0]);if(n)b.face(LUZ,[P(e[j],Q-.2),P(e[(j+1)%4],Q-.2),P(e[(j+1)%4],Q),P(e[j],Q)],c,brillo(.5))}
 const paño=VIVOS[(i*5+tipo)%8];k.mueble(LUZ,oscurece(paño,.72),x,z,2.2,.95,.12,.86,-a)
 if(!n)return
 if(carpa)for(const [s,d] of e)k.poste('solid',0xc9cccc,[...q(s,d),.15],[...q(s,d),Q],.025,4);else k.poste('solid',0x8a6a48,[...q(0,-.6),.15],[...q(0,0),cima-.05],.03,5)
 if(n===2){surtido(k,q,tipo,i);const [X,Z]=q(0,0);k.mueble('warm',0xffe2ad,X,Z,.1,.1,Q-.12,.14)
  // Telas y ruanas colgadas del fondo de la carpa.
  if(carpa&&i%2===0)for(let j=0;j<5;j++)b.face(LUZ,[P([-1.3+j*.54,-1.42],1.15),P([-.84+j*.54,-1.42],1.15),P([-.84+j*.54,-1.42],2.2),P([-1.3+j*.54,-1.42],2.2)],VIVOS[(i+j*3)%8],[.8,0,.8,0,1.8,0,1.8,0])}
}
function* mercado(k){
 const {b,n}=k,en=enLote
 const lote=[en(-1,1.6),en(50,1.6),en(50,53),en(-1,53)].reverse();k.pisoLibre(lote,0x8f8c86,'road',.205,8);yield
 k.pisoLibre(parqueo.slice(),0x8f8c86,'road',.205,8);yield
 if(n===2)for(const c of parqueaderos[0].cajones)for(const [p,q] of c.rayas){const l=hypot(q[0]-p[0],q[1]-p[1]),x=(q[1]-p[1])/l*.05,z=-(q[0]-p[0])/l*.05;b.face('solid',[k.S(p[0]-x,p[1]-z,.228),k.S(p[0]+x,p[1]+z,.228),k.S(q[0]+x,q[1]+z,.228),k.S(q[0]-x,q[1]-z,.228)],0xe0ddd2)}
 yield
 // Zócalo azul con baranda hacia la carrera y la Calle 119; dos entradas francas.
 const AZ=0x7fb2cf,cerca=(s0,d0,s1,d1)=>{const L=hypot(s1-s0,d1-d0),N=ceil(L/3),g=giroLote+atan2(-(d1-d0),s1-s0);for(let j=0;j<N;j++){const t=(j+.5)/N,p=en(s0+(s1-s0)*t,d0+(d1-d0)*t);k.mueble(CON,AZ,...p,L/N+.02,.22,.05,.62,g);if(!n)continue;k.mueble('solid',0x5f93b4,...p,L/N+.02,.05,1.36,.06,g);const m=n===2?round(L/N/.5):1;for(let i=0;i<m;i++){const w=(j+(i+.5)/m)/N;k.poste('solid',0x5f93b4,[...en(s0+(s1-s0)*w,d0+(d1-d0)*w),.6],[...en(s0+(s1-s0)*w,d0+(d1-d0)*w),1.36],.018,3)}}}
 cerca(6,1,50,1);cerca(50.6,1,50.6,20);cerca(50.6,28,50.6,53);yield
 // Portal de madera con el nombre.
 if(n){for(const s of [-1.2,5])k.poste(MAD,0x6a4228,[...en(s,1),.1],[...en(s,1),4.1],.14,6);const p=en(1.9,1);k.mueble(MAD,0x5a3725,...p,7,.16,3.35,.75,giroLote)
  if(n===2){const [x,z]=en(5.1,.9),[X,Z]=en(-1.3,.9),y0=altura(...p),L=hypot(X-x,Z-z),f={Q:(s,y,d)=>{const w=[x+(X-x)*s/L+(Z-z)/L*-d,z+(Z-z)*s/L+(X-x)/L*d];return [w[0],y0+y-altura(...w),w[1]]}};for(const t of [1,-1]){const g=t>0?{Q:(s,y,d)=>f.Q(s,y,-d)}:f;rotulo(t>0?{Q:(s,y,d)=>f.Q(L-s,y,d)}:g,b,'Mercado de las Pulgas',L/2,3.55,.46,L-.5,t>0?.1:.1,0xf3e5cb,3)}}}
 yield
 // Comida: tres toldos rojos con parrilla y mesones.
 for(const [i,[s,d]] of comidas.entries()){const [x,z]=en(s*2.6+4,d),a=atan2(en(s,d-1)[0]-en(s,d)[0],en(s,d-1)[1]-en(s,d)[1]);puesto(k,x,z,a,6,i*4+2,true);if(n===2){const [X,Z]=en(s*2.6+7,d);k.mueble('solid',0x3a3d40,X,Z,1.2,.6,.15,.8,giroLote);k.mueble('warm',0xff9a4a,X,Z,1,.4,.95,.03,giroLote)}}
 yield
 if(n===2)for(const d of [10.6,23.8,37])for(let i=0;i<3;i++)hilo(k,[...en(2+i*15.5,d-1.8),3.2],[...en(17.5+i*15.5,d+1.8),3.2])
}

// ---------- Terrazas ----------
/** Mesa de dos o cuatro sillas, con parasol si el andén da. a: rumbo de la silla a la silla. */
function terraza(k,[x,z,a,tipo,,par],i){
 const {b,n}=k,u=cos(a),v=sin(a),c=[0x8f5c38,0x4a7a66,0x9a4c3a][tipo%3];k.mueble(MAD,oscurece(c,1.1),x,z,.72,.72,.72,.045,a)
 if(n<2)return
 k.poste('solid',HIERRO,[x,z,.18],[x,z,.72],.035,5);k.mueble('solid',HIERRO,x,z,.42,.42,.16,.03,a);k.poste('solid',0xe8d9a8,[x+.1,z,.76],[x+.1,z,.86],.03,5);k.mueble('warm',0xffd79a,x-.08,z+.05,.05,.05,.77,.07)
 for(const t of [1,-1]){const X=x+u*.74*t,Z=z+v*.74*t;k.mueble(MAD,c,X,Z,.4,.42,.43,.04,a);k.mueble(MAD,c,X+u*.19*t,Z+v*.19*t,.035,.42,.5,.42,a);for(const g of [-.16,.16])k.poste('solid',HIERRO,[X-u*.15-v*g,Z-v*.15+u*g,.17],[X+u*.15-v*g,Z+v*.15+u*g,.44],.018,3)}
 if(par){const tela=[0x7a2a26,0xe8dfcb,0x24453a,0x2c4a63][par-1],r=1.35,e=[[-r,r],[r,r],[r,-r],[-r,-r]];k.poste('solid',0x6a4a30,[x,z,.7],[x,z,2.75],.03,5);for(let j=0;j<4;j++){const p=e[j],q=e[(j+1)%4],P=([s,d],y)=>k.S(x+u*s-v*d,z+v*s+u*d,y);b.face(LUZ,[P(p,2.35),P(q,2.35),P([0,0],2.8)],j%2?tela:oscurece(tela,.9),[.7,0,.7,0,2,0])}}
}
/** Bolardo, matera y demás piezas sueltas del andén. */
export function matera(k,x,z,i){
 k.poste(CON,[0xa7573b,0x8a8478,0x9a4f36][i%3],[x,z,.15],[x,z,.68],.22,8,.32);if(!k.n)return
 for(let j=0,N=k.n===2?9:4;j<N;j++){const a=j*2.4+i,l=.34+.26*suerte(i,j),h=.4+.5*suerte(j,i);k.b.face('solid',[k.S(x-sin(a)*.09,z+cos(a)*.09,.66),k.S(x+sin(a)*.09,z-cos(a)*.09,.66),k.S(x+cos(a)*l+sin(a)*.12,z+sin(a)*l-cos(a)*.12,.7+h),k.S(x+cos(a)*l-sin(a)*.12,z+sin(a)*l+cos(a)*.12,.7+h)],[0x3f6b32,0x55823c,0x6b9443,0x2f5629][j%4])}
}

// ---------- Registro ----------
const enSitio=(s,d,w,l)=>[...enLote(s,d),w,l,giroLote]
const muebles=[
 ...jardineras.flatMap(r=>r.map((p,j)=>{const q=r[(j+1)%r.length];return [(p[0]+q[0])/2,(p[1]+q[1])/2,hypot(q[0]-p[0],q[1]-p[1]),.42,atan2(q[1]-p[1],q[0]-p[0])]})),
 ...bancas.map(([x,z,a])=>[x,z,1.7,.55,-a]),...faroles.map(([x,z])=>[x,z,.24,.24]),[...fuente,4.6,4.6,.4],[...busto,1.5,1.5],
 ...artesanos.map(([x,z,a])=>[x,z,2.2,.95,-a])]
const mueblesMercado=[...carpas.map(([s,d])=>enSitio(s,d,2.2,.95)),...comidas.map(([s,d])=>enSitio(s*2.6+4,d,2.2,.95)),enSitio(28,1,44,.25),[...enLote(50.6,10.5),.25,19,giroLote],[...enLote(50.6,40.5),.25,25,giroLote],enSitio(-1.2,1,.3,.3),enSitio(5,1,.3,.3)]
const PARROQUIA=[911401794,430300483,1413516113],LOTES=[1511726664,666963707]
const caja=(r)=>{const x=r.map(p=>p[0]),z=r.map(p=>p[1]);return [min(...x)-1,max(...x)+1,min(...z)-1,max(...z)+1]}
export const sitios=[
 {nombre:'Parroquia de Santa Bárbara',m:IG,predios:PARROQUIA,celda:'5_-11',cota:()=>altura(1276.4,-2878)+.17,cuerpos:{},arma:parroquia},
 {nombre:'Plaza fundacional',m:PZ,predios:[],celda:'5_-11',cota:()=>0,cuerpos:{},arma:plazaFundacional,muebles,plaza:[caja(plaza)],quitar:[[1,caja(plaza)],[4,caja(plaza)]]},
 {nombre:'Mercado de las pulgas',m:PZ,predios:LOTES,celda:'5_-11',celdas:['5_-11'],cota:()=>0,cuerpos:{},arma:mercado,muebles:mueblesMercado}
]
const base=registro(sitios)
export const celdasPlaza=[...new Set(['5_-11','6_-11',...mesas.map(celdaDe)])]
export const {sustituye}=base
export const prepararCelda=id=>Promise.all([motor(),base.celdasHitos.includes(id)&&base.prepararCelda(id)])
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
const piso=[enLote(50,1.6),enLote(50,53),enLote(-1.2,53),enLote(-44,53),enLote(-56,20),enLote(-56,3),enLote(-1.2,1.6)]
export function arboladoOnce(id,d){
 base.arboladoOnce(id,d)
 // En la plaza los árboles quedan en las jardineras o en el borde; ninguno en la cancha, en un paso ni entre las carpas.
 d[3]=d[3].filter(([x,z,,,h])=>!dentro(piso,x,z)&&!(x>cancha[0]-.6&&x<cancha[1]+.6&&z>cancha[2]&&z<cancha[3])&&!(dentro(plaza,x,z)&&(hypot(x-fuente[0],z-fuente[1])<3.4||hypot(x-busto[0],z-busto[1])<1.6||bancas.some(q=>hypot(x-q[0],z-q[1])<1)||artesanos.some(q=>hypot(x-q[0],z-q[1])<2)))&&!mesas.some(q=>hypot(x-q[0],z-q[1])<1.2))
 if(d[6])d[6]=d[6].filter(([x,z])=>!dentro(piso,x/10,z/10))
}
// La colisión es la de los volúmenes que se ven: el claustro con su patio, no el lote entero.
export const huellasCentro=(id,ring)=>id===PARROQUIA[0]?[norte,alta].map(r=>r.map(p=>IG.p(...p))):id===PARROQUIA[1]?[nave.map(p=>IG.p(...p)),[[7.94,-.6],[13.14,-.6],[13.14,1],[7.94,1]].map(p=>IG.p(...p))]:id===PARROQUIA[2]?[sur,atras].map(r=>r.map(p=>IG.p(...p))):base.huellasCentro(id)
export function murosInstitucionales(id,rect){
 base.murosInstitucionales(id,rect)
 for(const q of mesas)if(celdaDe(q)===id)rect(q[0],q[1],1.9,.72,q[2],0,false)
}
export function* dibujar(b,t,n,d,h,T,mats){
 materiales(T,mats);if(typeof document!=='undefined')adoquinDeNoche(T,mats,suerte);deNoche=!!mats.baldosaT;yield* base.dibujar(b,t,n,d,h,T,mats)
 const k=piezas(b,h,T,n,PZ,0);let i=0
 // Las carpas del mercado van con la celda donde caen.
 for(const [j,[s,d,lado,tipo]] of carpas.entries()){const [x,z]=enLote(s,d);if(celdaDe([x,z])!==t.id)continue;const a=atan2(enLote(s,d+lado)[0]-x,enLote(s,d+lado)[1]-z);puesto(k,x,z,a,tipo,j,true);if(j%4===3)yield}
 if(!n)return
 for(const q of mesas)if(celdaDe(q)===t.id){terraza(k,q,i++);if(i%5===0)yield}
 if(t.id==='5_-11')for(const [j,[x,z,a,tipo]] of artesanos.entries()){puesto(k,x,z,a,tipo,j,false);yield}
}
