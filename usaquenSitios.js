// Usaquén fuera del pueblo: parroquias de San Norberto, Nuestra Señora de Torcoroma y Cristo Maestro, y el parque de San
// Patricio. Corrige además el catastro de la zona: torres de apartamentos vestidas de oficina (las que caen en un edificio o
// conjunto residencial de OpenStreetMap), fosos de ascensor con la altura de su torre y casitas de La Calera con cinco pisos.
import {marco,piezas,registro,celdaDe} from './hitosOccidentePiezas.js'
import {altura} from './relieve.js'
import {brillo,materiales,prepararCelda as motor} from './usaquenCasas.js'
const {min,max,cos,sin,PI,round,hypot}=Math
const CON='concretoFoto',LUZ='calMonserrate',BLANCO=0xf1eee6,CREMA=0xe3dac4,ROJO=0xa83a32
const cotaDe=r=>max(...r.map(p=>altura(...p)))+.16

// ---------- San Norberto: volumen de concreto claro con la cruz al frente y campanario calado ----------
const NO=marco(-1450,-3172.4,-.276,-.961)
function* norberto(k){
 const {n}=k,B=-1.6,C=0xdfd9cb,juntas=(f,y1)=>{if(n===2)for(let y=1.1;y<y1;y+=1.1)f.pa('solid',0xc4bdae,0,y,f.L,.035,.012)},caja=(u0,u1,v0,v1,H,c=C)=>{const q=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];k.prisma(q,B,H,CON,c,0xe9e6de);return k.cara([u1,v1],[u0,v1])}
 // La calle mira desde v>0; en este marco s crece hacia el sur.
 juntas(k.cara([6,-9],[24,-9]),9.4);caja(6,24,-28,-9,9.6);caja(0,6,-26,-11,5.2);caja(24,30.5,-28,-12.4,7.4);yield
 const f=k.cara([24,-9],[6,-9]),g=[f,k.cara([6,-9],[24,-9])].find(e=>{const a=e.Q(0,0,0),b=e.Q(0,0,1);return hypot(b[0]+1440,b[2]+3190)<hypot(a[0]+1440,a[2]+3190)})
 if(n){g.saliente('solid',0x4a4744,g.L*.5-.17,1.9,.34,6.3,.22,.06);g.saliente('solid',0x4a4744,g.L*.5-1.9,6.1,3.8,.32,.22,.06);g.pa(LUZ,0xf6e6c4,g.L*.5-.3,1.8,.6,6.5,.03,brillo(1.2));g.pa(LUZ,0xf6e6c4,g.L*.5-2.05,5.98,4.1,.56,.03,brillo(1.2))}
 {const h=k.cara([26,-9.4],[24,-9.4]),e=k.cara([24,-9.4],[26,-9.4]);for(const q of [h,e])q.vidriera(.1,.2,1.8,7,.02,1,1.4,'#6d7a7c',0x4f6a72)}
 // Campanario: dos machones y un dintel que dejan pasar el cielo.
 k.caja(CON,C,28,-10.6,3.4,3,B,11.4-B);for(const u of [26.7,29.3])k.caja(CON,C,u,-10.6,.8,3,11.4,2.2);k.caja(CON,C,28,-10.6,3.4,3,13.6,.7);yield
 k.caja(CON,0xcfc8b8,18.5,-7.3,21,.5,B,1-B);k.caja('solid',0x6a3a26,3,-10.9,3.4,.3,.1,2.4)
 k.piso(0,31.8,-8.9,2.6,0xd8d2c6,'cement',.21,6);if(n===2)for(let u=2.6;u<31;u+=2.6)k.piso(u,u+.06,-8.9,2.6,0xa9a294,'solid',.222,6);yield
}

// ---------- Torcoroma: nave baja con cubierta a franjas y pórtico hacia el parque ----------
const TO=marco(879.2,-3384,.989,-.15)
const cural=[[854.8,-3405.9],[874.9,-3409.1],[876.6,-3398.8],[861.4,-3396],[863,-3383.6],[851.4,-3383],[848.4,-3399.3],[854.9,-3400.3]].map(TO.local)
function* torcoroma(k){
 const {b,n}=k,B=-1.8,W=16,F=-25.5,plano=(q,c)=>b.face('solid',q.map(p=>k.P(...p)),c)
 k.prisma([[0,F],[W,F],[W,0],[0,0]],B,5.6,CON,CREMA,null);yield
 for(const [u0,u1,y0,y1,c] of [[-.4,4,5.5,6.7,ROJO],[12,16.4,6.7,5.5,ROJO],[4,8,7.4,8.3,0xe9e6df],[8,12,8.3,7.4,0xe9e6df]])plano([[u0,.3,y0],[u1,.3,y1],[u1,F-.3,y1],[u0,F-.3,y0]],c)
 for(const u of [4,12])plano([[u,.3,6.6],[u,F-.3,6.6],[u,F-.3,7.45],[u,.3,7.45]],0x5a6a70)
 for(const v of [0,F])for(const q of [[[0,v,5.5],[4,v,6.7],[4,v,5.5]],[[4,v,5.5],[4,v,7.4],[8,v,8.3],[12,v,7.4]],[[4,v,5.5],[12,v,7.4],[12,v,5.5]],[[12,v,5.5],[12,v,6.7],[16,v,5.5]]])plano(q,CREMA)
 yield
 // Pórtico: losa clara sobre columnas cuadradas; detrás, la puerta y dos vidrieras.
 k.caja(CON,BLANCO,W/2,3.1,W+1.4,7,4.1,.55);for(const u of [.4,5.4,10.6,15.6])k.caja(CON,CREMA,u,5.7,.55,.55,B,4.1-B)
 const f=k.cara([0,.02],[W,.02]),g=[f,k.cara([W,.02],[0,.02])].find(e=>e.Q(0,0,1)[2]>e.Q(0,0,0)[2])
 g.vidriera(1.2,.1,4,3.2,.04,1,1.6,'#5a4632',0x54666c);g.vidriera(W-5.2,.1,4,3.2,.04,1,1.6,'#5a4632',0x54666c);g.pa('solid',0x5a3524,W/2-1.6,.05,3.2,3,.06);if(n){g.pa(LUZ,0xf2dcae,W/2-1.6,3.15,3.2,.3,.06,brillo(3));for(let i=1;i<4;i++)g.pa('solid',0x3f2418,W/2-1.6+i*.8,.05,.04,3,.075);g.pa('solid',0x6a5a48,W/2-.09,4.75,.18,2.2,.1);g.pa('solid',0x6a5a48,W/2-.7,6.1,1.4,.18,.1)}
 k.piso(-1,W+1,.1,8.6,0xc99a86,'pavers',.21,6);yield
 k.caja(CON,CREMA,13.4,-23,4.6,4.6,B,11.6-B);if(n)for(const s of [[15.72,-24,15.72,-22],[12.4,-20.68,14.4,-20.68]]){const e=k.cara(s.slice(0,2),s.slice(2));e.pa('solid',0x3a3430,.4,9,1.2,1.7,.03)}
 k.prisma(cural,B,5.9,CON,0xe6dfce,0x9a958b,e=>{e.pa(CON,0xe6dfce,0,B,e.L,5.9-B);if(n&&e.L>4)for(let j=0,N=round(e.L/3.2);j<N;j++)for(const y of [.9,3.6])if(n===2)e.vidriera((j+.5)*e.L/N-.7,y,1.4,1.3,.04,.7,1.3,'#d9d6cd',0x44525a);else e.pa('solid',0x44525a,(j+.5)*e.L/N-.7,y,1.4,1.3,.04);return true});yield
}

// ---------- Cristo Maestro: muros blancos con remate rojo almenado, torre redonda y cúpulas ----------
const CM=marco(0,0,1,0),bajo=[[716.5,-3799.8],[723,-3803],[728.3,-3790.1],[724.6,-3774.2],[721.7,-3774.8],[719,-3778.9],[715,-3778.6],[707.6,-3785.3],[706.4,-3796.7],[710,-3798.4]],alto=[[713.5,-3797],[722.4,-3800.6],[726.6,-3790],[723.4,-3777.6],[716.4,-3780.6],[711.4,-3787]]
function* maestro(k){
 const {b,n}=k,B=-1.6,H=4.4
 k.prisma(bajo,B,H,CON,BLANCO,0xb9b4aa,f=>{
  f.pa(CON,BLANCO,0,B,f.L,H-B);if(!n)return true
  f.saliente('solid',ROJO,0,H-.12,f.L,.26,.14,-.1);if(n===2)for(let s=.2;s<f.L-.7;s+=1.35)f.saliente('solid',ROJO,s,H+.14,.68,.34,.14,-.1)
  for(let j=0,N=round(f.L/2.1);j<N;j++)f.pa('solid',0x35424a,(j+.5)*f.L/N-.24,1.3,.48,1.7,.03);return true});yield
 k.prisma(alto,H,8.6,CON,BLANCO,0xa9a59c,f=>{f.pa(CON,BLANCO,0,H,f.L,8.6-H);f.saliente('solid',ROJO,0,8.45,f.L,.28,.16,-.1);return true});yield
 const N=n===2?16:9,vuelta=(x,z,perfil,m,c)=>{for(let j=1;j<perfil.length;j++){const [r0,y0]=perfil[j-1],[r1,y1]=perfil[j];for(let i=0;i<N;i++){const a=i*2*PI/N,e=(i+1)*2*PI/N;b.face(m,[k.P(x+r0*cos(e),z+r0*sin(e),y0),k.P(x+r0*cos(a),z+r0*sin(a),y0),k.P(x+r1*cos(a),z+r1*sin(a),y1),k.P(x+r1*cos(e),z+r1*sin(e),y1)],c)}}}
 // Torre con cebolla de plomo y aguja; ábside con media naranja dorada.
 vuelta(709.4,-3798,[[2.4,B],[2.4,9.6]],CON,BLANCO);vuelta(709.4,-3798,[[2.6,9.5],[2.6,9.9],[.8,10.7]],'solid',ROJO);vuelta(709.4,-3798,[[.75,10.6],[.8,11.1],[1.3,11.7],[1.35,12.3],[.9,13],[.35,13.6],[.12,14.6],[.02,17]],'solid',0x4d565c);yield
 if(n)for(let i=0;i<4;i++){const a=i*PI/2+.6;k.caja('solid',0x35424a,709.4+2.36*cos(a),-3798+2.36*sin(a),.12,.5,7,1.5,a)}
 vuelta(708.2,-3784.6,[[2.3,B],[2.3,4.9]],CON,BLANCO);vuelta(708.2,-3784.6,[[2.42,4.8],[2.42,5]],'solid',ROJO);vuelta(708.2,-3784.6,[[2.1,5],[1.95,5.75],[1.5,6.4],[.8,6.85],[.02,7]],'solid',0x9a7434)
 // Muro de piedra bajo alrededor del jardín.
 if(n)for(const [p,q] of [[[704.2,-3798.6],[705.2,-3785]],[[705.2,-3785],[713.6,-3776.6]],[[713.6,-3776.6],[720.6,-3775.4]]]){const g=Math.atan2(q[1]-p[1],q[0]-p[0]);k.mueble(CON,0xb39a78,(p[0]+q[0])/2,(p[1]+q[1])/2,hypot(q[0]-p[0],q[1]-p[1])+.3,.35,.05,.75,g)}
 yield
}

// ---------- Parque de San Patricio ----------
const SP=marco(0,0,1,0),ronda=[104,-2071],losa=[[150,-2092],[172,-2097],[178,-2084],[166,-2079],[153,-2084]],asientos=[[100.6,-2071,PI/2],[104,-2067.6,PI],[107.4,-2071,-PI/2],[104,-2074.4,0],[131,-2066,.6],[150,-2057,2.4],[172,-2099.4,PI],[148.6,-2087,1.9],[196,-2054,-.8],[126,-2098,.3]]
const luces=[[110,-2064],[110.6,-2078],[131,-2088],[152,-2071.4],[147,-2099],[179.6,-2090],[176,-2060],[200,-2046],[205,-2098],[134,-2050]]
const senderos=[[[94,-2042],[99.4,-2055],[103.6,-2063]],[[103.6,-2079],[108,-2093],[104,-2103]],[[111.6,-2070],[130,-2069],[150,-2084]],[[176.6,-2090],[196,-2096],[214,-2104]]]
function* sanPatricio(k){
 const {b,n}=k,[x,z]=ronda,disco=(r,y,c,m)=>{const N=16;for(let i=0;i<N;i++)b.face(m,[k.S(x,z,y),k.S(x+r*cos((i+1)*PI/8),z+r*sin((i+1)*PI/8),y),k.S(x+r*cos(i*PI/8),z+r*sin(i*PI/8),y)],c,[0,0,r*.4,0,r*.4,.6])}
 disco(8,.215,0xc9a08e,'pavers');disco(2.6,.23,0xb5aa97,'cement');k.poste(CON,0xb5aa97,[x,z,.2],[x,z,1.1],.9,10,.7);k.poste('solid',0x4a463c,[x,z,1.1],[x,z,2.6],.32,8,.12);yield
 k.pisoLibre(losa,0xc4bcae,'pavers',.215,7)
 if(!n)return
 for(const l of senderos)for(let i=1;i<l.length;i++){const [p,q]=[l[i-1],l[i]],L=hypot(q[0]-p[0],q[1]-p[1]),u=(q[0]-p[0])/L,v=(q[1]-p[1])/L,N=max(1,round(L/6));for(let j=0;j<N;j++){const a=L*j/N-.2,e=L*(j+1)/N+.2,P=(s,d)=>k.S(p[0]+u*s-v*d,p[1]+v*s+u*d,.214);b.face('pavers',[P(a,1.05),P(e,1.05),P(e,-1.05),P(a,-1.05)],0xc9a08e,[a*.4,.4,e*.4,.4,e*.4,-.4,a*.4,-.4])}}
 yield
 for(const [X,Z,a] of asientos){k.mueble('solid',0x8a5a38,X,Z,1.8,.5,.44,.07,-a);if(n<2)continue;const s=-sin(a)*.24,c=-cos(a)*.24;k.mueble('solid',0x7a4c30,X+s,Z+c,1.8,.05,.6,.34,-a);for(const t of [-.7,.7])k.mueble('solid',0x2a2c2d,X+cos(a)*t,Z-sin(a)*t,.08,.46,.1,.36,-a)}
 for(const [X,Z] of luces){k.poste('solid',0x33383a,[X,Z,.1],[X,Z,4.4],.07,6,.05);k.poste('difusorVirrey',0xf2e8d0,[X,Z,4.4],[X,Z,4.72],.2,8,.26);k.poste('solid',0x33383a,[X,Z,4.72],[X,Z,4.82],.32,8,.12)}
 yield
}

// ---------- Piezas para lo que sigue ----------
const dentroDe=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
const recto=(k,l,w,c,mat='pavers',y=.214)=>{for(let i=1;i<l.length;i++){const [p,q]=[l[i-1],l[i]],L=hypot(q[0]-p[0],q[1]-p[1]),u=(q[0]-p[0])/L,v=(q[1]-p[1])/L,N=max(1,round(L/5));for(let j=0;j<N;j++){const a=L*j/N-.2,e=L*(j+1)/N+.2,P=(s,d)=>k.S(p[0]+u*s-v*d,p[1]+v*s+u*d,y);k.b.face(mat,[P(a,w/2),P(e,w/2),P(e,-w/2),P(a,-w/2)],c,[a*.4,w*.2,e*.4,w*.2,e*.4,-w*.2,a*.4,-w*.2])}}}
const asiento=(k,X,Z,a)=>{k.mueble('solid',0x8a5a38,X,Z,1.8,.5,.44,.07,-a);if(k.n<2)return;const s=-sin(a)*.24,c=-cos(a)*.24;k.mueble('solid',0x7a4c30,X+s,Z+c,1.8,.05,.6,.34,-a);for(const t of [-.7,.7])k.mueble('solid',0x2a2c2d,X+cos(a)*t,Z-sin(a)*t,.08,.46,.1,.36,-a)}
const lampara=(k,X,Z)=>{k.poste('solid',0x33383a,[X,Z,.1],[X,Z,4.4],.07,6,.05);k.poste('difusorVirrey',0xf2e8d0,[X,Z,4.4],[X,Z,4.72],.2,8,.26);k.poste('solid',0x33383a,[X,Z,4.72],[X,Z,4.82],.32,8,.12)}
const giroDe=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0])
/** Techo a dos aguas sobre un contorno: la cumbrera sigue su lado más largo. */
function aguas(k,r,H,pend,c,mat='solid',muro=0xe3dac4,vuelo=.35){
 let m=0,g=0;for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length],L=hypot(q[0]-p[0],q[1]-p[1]);if(L>m){m=L;g=giroDe(p,q)}}
 const o=r.reduce(([a,b],[x,z])=>[a+x/r.length,b+z/r.length],[0,0]),M=marco(...o,cos(g),sin(g)),l=r.map(M.local),u=l.map(p=>p[0]),v=l.map(p=>p[1]),[u0,u1,v0,v1]=[min(...u)-vuelo,max(...u)+vuelo,min(...v)-vuelo,max(...v)+vuelo],vm=(v0+v1)/2,h=H+pend*(v1-vm),um=(max(...u)+min(...u))/2,recta=(lado,otro)=>{const q=l.filter(([a])=>(a<um)===lado).sort((a,b)=>a[1]-b[1]);if(l.length!==4||q.length!==2)return()=>otro;const [a,c]=q;return e=>a[0]+(c[0]-a[0])*(e-a[1])/(c[1]-a[1])},m0=recta(true,u0+vuelo),m1=recta(false,u1-vuelo),U0=e=>m0(e)-vuelo,U1=e=>m1(e)+vuelo,P=(a,e,y)=>{const [x,z]=M.p(a,e);return [x,k.base+y-altura(x,z),z]}
 for(const s of [0,1]){const e=s?v1:v0,q=[P(U0(e),e,H-.08),P(U0(vm),vm,h),P(U1(vm),vm,h),P(U1(e),e,H-.08)];k.b.face(mat,s?q:q.reverse(),c,[0,0,0,3,(u1-u0)/1.8,3,(u1-u0)/1.8,0])}
 for(const a of [m0,m1])for(const q of [[P(a(v0+vuelo),v0+vuelo,H-.1),P(a(vm),vm,h-.1),P(a(v1-vuelo),v1-vuelo,H-.1)]])k.b.face('solid',q,muro)
}
const azarS=(a,b)=>{const v=sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)}
// ---------- Monte Carmelo: iglesia de piedra amarilla y casa cural blanca, en la ladera de Bella Suiza ----------
const MC=marco(1280.1,-3889.5,.773,-.635),templo=[[1280.1,-3889.5],[1287.1,-3895.2],[1302.8,-3881.2],[1296.2,-3873.6]],salon=[[1302.8,-3881.2],[1308.8,-3876],[1302.6,-3868.8],[1296.2,-3873.6]],cura=[[1300.2,-3886.6],[1288.4,-3899.2],[1296.6,-3909],[1309.5,-3896.7]]
function* carmelo(k){
 const {b,n}=k,l=templo.map(MC.local),z=r=>r.map(p=>altura(...p)-k.base),B=min(...z(templo))-.6,H=8.8,PI2=0xc9a668
 k.prisma(l,B,H,CON,PI2,null,f=>{f.pa(CON,PI2,0,B,f.L,H-B);if(!n)return true
  // Sillares de tonos distintos y ventanas ojivales angostas.
  if(n===2)for(let j=0;j<60&&f.L>4;j++){const s=(f.L-1)*azarS(j,f.L),y=.1+(H-.8)*azarS(j+90,f.L);f.pa(CON,[0xb58f52,0xd8b87c,0xa88450,0xc0a070][j%4],s,y,.8,.42,.012)}
  for(let j=0,N=round(f.L/3.4);j<N&&f.L>6;j++){const s=(j+.5)*f.L/N;if(f.L<9.6&&Math.abs(s-f.L/2)<1.4)continue;f.pa('solid',0x2f2a26,s-.28,3,.56,2.4,.03);b.face('solid',[f.Q(s-.28,5.4,.03),f.Q(s+.28,5.4,.03),f.Q(s,6,.03)],0x2f2a26)}return true});yield
 aguas(k,templo,H,.5,0x2f5a9a,'solid',PI2)
 // La ladera sube nueve metros: el salón de atrás va en su propio escalón.
 {const t=max(...z(salon)),B1=min(...z(salon))-.6;k.prisma(salon.map(MC.local),B1,t+3.4,CON,PI2,null);aguas(k,salon,t+3.4,.45,0x2f5a9a,'solid',PI2)}yield
 // Portada ojival en la culata de la calle, y la cruz.
 const [p,q]=[l[0],l[1]],f=[k.cara(p,q),k.cara(q,p)].find(e=>{const a=e.Q(0,0,0),c=e.Q(0,0,1);return hypot(c[0]-1274,c[2]+3900)<hypot(a[0]-1274,a[2]+3900)}),m=f.L/2,g=max(-.4,altura(...[1281.6,-3894.6])-k.base+.1)
 f.pa('solid',0x3f2a1e,m-1.1,g,2.2,2.6,.05);b.face('solid',[f.Q(m-1.1,g+2.6,.05),f.Q(m+1.1,g+2.6,.05),f.Q(m,g+4,.05)],0x3f2a1e);if(n){for(const s of [-1.35,1.1])f.pa(CON,0xe0c890,m+s,g,.25,2.7,.09);f.pa(LUZ,0xf2dcae,m-.9,g+4.25,1.8,.18,.06,brillo(3))}
 k.barra('solid',0x4a463c,[...l[0].map((v,i)=>(v+l[1][i])/2),H+2],[...l[0].map((v,i)=>(v+l[1][i])/2),H+4.4],.07,5);{const o=l[0].map((v,i)=>(v+l[1][i])/2);k.barra('solid',0x4a463c,[o[0]-.7,o[1],H+3.6],[o[0]+.7,o[1],H+3.6],.06,5)}yield
 // Casa cural: tres pisos blancos, el segundo volado, sobre base de piedra.
 const c=cura.map(MC.local),B2=min(...z(cura))-.6,T=max(...z(cura));k.prisma(c,B2,T+7.6,'solid',0xe9e6df,0xa9a59c,e=>{e.pa('solid',0xe9e6df,0,B2,e.L,T+7.6-B2);if(!n)return true;const s0=s=>{const [x,,Z]=e.Q(s,0,.4);return altura(x,Z)-k.base};e.pa(CON,0xcdb487,0,B2,e.L,s0(e.L/2)+1-B2,.04);for(const y of [T+2.35,T+5])e.pa('solid',0x8f8c86,0,y,e.L,.09,.03);for(let j=0,N=max(2,round(e.L/3.4));j<N;j++)for(let y=T+5.5;y>s0((j+.5)*e.L/N)+1;y-=2.65)e.vidriera((j+.5)*e.L/N-.75,y,1.5,1.2,.05,.75,1.2,'#d9d6cd',0x44525a);return true});yield
 // Gradas rojas al andén.
 if(n)for(let i=0;i<4;i++){const o=MC.p(4.5,-(1+i*.42)*-1);k.mueble('cement',i%2?0x9a4a3a:0x8a4032,...MC.p(4.5,-.35-i*.42),9.6,.42,-.2,.62-i*.13,MC.giro)}
 yield
}
// ---------- Plaza de Santa Beatriz ----------
const plazaSB=[[-193.6,-2615.6],[-187.6,-2628.6],[-181.6,-2626.2],[-170.4,-2602.4],[-175.8,-2592.4],[-183.8,-2595.8]],pasoSB=[[-221.4,-2603.2],[-193.6,-2615.6],[-196.2,-2621.2],[-224,-2608.8]]
const bancasSB=[[-189.4,-2622.6,-.45],[-176.2,-2599.6,-2.1],[-205,-2612.6,.43]],lucesSB=[[-186.6,-2621.4],[-176.6,-2605.4],[-208.4,-2613.8]]
function* beatriz(k){
 k.pisoLibre([...plazaSB].reverse(),0xc99a88,'pavers',.218,6);k.pisoLibre([...pasoSB],0xc99a88,'pavers',.216,6);if(!k.n)return;yield
 if(k.n===2)for(const t of [.25,.5,.75]){const a=[-193.6+t*9.8,-2615.6+t*19.8],e=[a[0]+11,a[1]-5.2];recto(k,[a,e],.4,0xb8b0a2,'cement',.232)}
 for(const q of bancasSB)asiento(k,...q);for(const q of lucesSB)lampara(k,...q);yield
}
// ---------- Parque de Santa Bárbara ----------
const canchaPB=[[116.4,-2617.6],[135,-2624.6],[143.2,-2602],[124.4,-2594.8]],bancasPB=[[88,-2611.4,.4],[95.6,-2600.6,-2.4],[110.4,-2619,1.2],[78.6,-2598.6,1.2],[113.8,-2602.8,1.2],[107,-2628.6,.4]],lucesPB=[[82,-2612.6],[96.8,-2597],[112.4,-2624.6],[122.4,-2590.4],[76,-2590]]
const sendasPB=[[[69,-2611],[80,-2607.6],[89.4,-2604],[95,-2596.6],[92,-2583]],[[89.4,-2604],[103,-2608.4],[112.6,-2614.6],[112.4,-2628.8]]]
function* santaBarbara(k){
 const {b,n}=k;k.pisoLibre([...canchaPB],0x6f7478,'cement',.216,4);if(!n)return
 for(const l of sendasPB)recto(k,l,2,0xc99a88);k.pisoLibre([[86,-2607.6],[93.4,-2604.6],[91.4,-2600],[85,-2602.4]],0xc99a88,'pavers',.22,6);yield
 // Rayas y tableros de la cancha.
 const [A,B,C,D]=canchaPB,mz=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],R=(s,t)=>mz(mz(A,D,s),mz(B,C,s),t),raya=(p,q)=>recto(k,[p,q],.1,0xe6e2d4,'solid',.236)
 for(const [p,q] of [[[.04,.05],[.96,.05]],[[.96,.05],[.96,.95]],[[.96,.95],[.04,.95]],[[.04,.95],[.04,.05]],[[.5,.05],[.5,.95]]])raya(R(...p),R(...q))
 for(const s of [.06,.94]){const [x,z]=R(s,.5),g=giroDe(A,B);k.poste('solid',0x8a9094,[x,z,.2],[x,z,3.3],.06,5);k.mueble('solid',0xeae6da,x,z,1.7,.06,2.8,1,g);k.mueble('solid',0xc8402f,x+(s<.5?.35:-.35)*sin(-g),z+(s<.5?.35:-.35)*cos(g),.45,.45,2.95,.03,g)}
 for(const q of bancasPB)asiento(k,...q);for(const q of lucesPB)lampara(k,...q);yield
}
// ---------- Colegio Usaquén ----------
// Pabellones de un piso entre árboles, cada uno con su cubierta: rojas las de aulas, azules las largas. [predio, cubierta, contorno].
const ROJA=0xb8392e,AZUL=0x3f74a8,pabellones=[
 [2016551790,ROJA,[[304.4,-3804.4],[299.2,-3802.6],[292.4,-3822.6],[297.6,-3824.4]]],[1074582156,ROJA,[[314.2,-3759.4],[308.9,-3757.6],[301.8,-3777.8],[307.1,-3779.6]]],
[1717088977,AZUL,[[320.7,-3836.8],[332.8,-3802.1],[325.3,-3799.4],[313.2,-3834.1]]],[731377126,AZUL,[[333.2,-3834.8],[340.8,-3837.4],[350.8,-3808.6],[343.4,-3806]]],
 [2218817033,0x2f57a0,[[355.7,-3845],[363.4,-3847.7],[370.9,-3827.6],[365.7,-3825.7],[359.8,-3842.3]]],[2218817027,ROJA,[[261.6,-3857.4],[277.8,-3862.7],[279.2,-3858.4],[263,-3853.1]]],[2218817029,ROJA,[[257.9,-3830.5],[249.1,-3855.6],[256.4,-3858.2],[265.2,-3833]]],
 [2218817028,ROJA,[[315.2,-3860.4],[321.5,-3862.7],[329.6,-3841.6],[323.1,-3839.6]]],[2218817026,0xe9e6df,[[336.3,-3879.8],[334.8,-3885.6],[354.2,-3890.5],[355.7,-3884.7]]]]
const sinCasa=[2218817030,2218817031,2218817032,2218817034,1656536158,198476584]
const patioCU=[[292,-3841],[312.4,-3847.4],[307,-3864],[287,-3857.6]],canchaCU=[[356,-3798],[368,-3801.8],[374,-3783],[362,-3779.2]],carrosCU=[[282,-3874.6],[322,-3884.6],[325,-3873],[284.6,-3862.8]].map(([x,z])=>[x,z-1])
const senderosCU=[[[262,-3864],[280,-3861],[289.4,-3857]],[[303,-3845],[306,-3834],[308,-3812],[318,-3790],[316,-3782]],[[305.6,-3837.6],[313,-3837],[322,-3838],[331,-3839.4],[346,-3846],[353,-3822],[352,-3804]]]
// El colegio queda entre árboles grandes: sembrados al azar fijo, lejos de aulas, patio y senderos.
const lejosDe=(x,z)=>pabellones.every(([,,r])=>!dentroDe(r,x,z)&&r.every((p,i)=>{const q=r[(i+1)%r.length],u=q[0]-p[0],v=q[1]-p[1],t=max(0,min(1,((x-p[0])*u+(z-p[1])*v)/(u*u+v*v)));return hypot(x-p[0]-u*t,z-p[1]-v*t)>3.6}))&&[patioCU,canchaCU,carrosCU].every(r=>!dentroDe(r,x,z)&&r.every(p=>hypot(p[0]-x,p[1]-z)>2.5))&&senderosCU.every(l=>l.every((p,i)=>{if(!i)return true;const q=l[i-1],u=p[0]-q[0],v=p[1]-q[1],t=max(0,min(1,((x-q[0])*u+(z-q[1])*v)/(u*u+v*v)));return hypot(x-q[0]-u*t,z-q[1]-v*t)>2.2}))
const predioCU=[[248,-3868],[330,-3892],[372,-3872],[392,-3806],[384,-3776],[350,-3752],[300,-3748],[290,-3800],[262,-3812]]
const copasCU=[];for(let i=0;i<420&&copasCU.length<74;i++){const a=v=>{const q=sin(i*12.9898+v*78.233)*43758.5453;return q-Math.floor(q)},x=round((246+148*a(1))*10)/10,z=round((-3892+146*a(2))*10)/10;if(dentroDe(predioCU,x,z)&&lejosDe(x,z)&&copasCU.every(q=>hypot(q[0]-x,q[1]-z)>6))copasCU.push([x,z,round(7+9*a(3)),...[[5,4],[4,2],[3,11],[5,6],[3,12]][Math.floor(a(4)*5)].slice(0,1)])}
function* colegio(k,celda){
 const {n}=k
 if(celda==='1_-15'){k.pisoLibre([...patioCU],0xc2bcae,'cement',.21,6);k.pisoLibre([...carrosCU].reverse(),0xb3a88f,'old',.21,6);yield}else{k.pisoLibre([...canchaCU].reverse(),0x8a94a0,'cement',.21,6)}
 if(n)for(const l of senderosCU)for(let i=1;i<l.length;i++)if(celdaDe([(l[i][0]+l[i-1][0])/2,(l[i][1]+l[i-1][1])/2])===celda)recto(k,[l[i-1],l[i]],1.8,0xc2bcae,'cement',.216)
 yield
 for(const [id,c,r] of pabellones){if(celdaDe(r[0])!==celda)continue;const z=r.map(p=>altura(...p)),y=max(...z)+.18,q=piezas2(k,y),B=min(...z)-y-.4
  q.prisma(r,B,3.1,CON,0xe6dcc4,null,f=>{f.pa(CON,0xe6dcc4,0,B,f.L,3.1-B);if(!n)return true;f.pa(CON,c===AZUL?0x6f8fae:0xb06a52,0,B,f.L,.85-B,.03);if(f.L>5)for(let j=0,N=round(f.L/3.2);j<N;j++)f.vidriera((j+.5)*f.L/N-1.1,1.1,2.2,1.4,.04,1.1,1.4,'#f0ece2',0x4a5a60);return true})
  aguas(q,r,3.1,.42,c,'solid',0xe6dcc4,.6);yield}
}
const piezas2=(k,base)=>Object.assign(piezas(k.b,altura,k.T,k.n,CM,base),{T:k.T})
// ---------- Registro y correcciones del catastro ----------
export const sitios=[
 {nombre:'Parroquia San Norberto',m:NO,predios:[897802579],celda:'-6_-12',cota:()=>cotaDe([[6,-9],[24,-9],[15,-27]].map(p=>NO.p(...p))),cuerpos:{nave:[6,24,-28,-9],anexo:[0,6,-26,-11],norte:[24,30.5,-28,-12.4],torre:[26.3,29.7,-12.1,-9.1]},arma:norberto,muebles:[[18.5,-7.3,21,.5]]},
 {nombre:'Nuestra Señora de Torcoroma',m:TO,predios:[774935115],celda:'3_-13',cota:()=>cotaDe([[0,0],[16,0],[8,-24]].map(p=>TO.p(...p))),cuerpos:{},arma:torcoroma,muebles:[.4,5.4,10.6,15.6].map(u=>[u,5.7,.55,.55]),libres:[[-1,17,0,8.6]]},
 {nombre:'Cristo Maestro',m:CM,predios:[59701280],celda:'3_-14',cota:()=>cotaDe([[716,-3799],[707.6,-3785],[722,-3776]]),cuerpos:{},arma:maestro,muebles:[[[704.2,-3798.6],[705.2,-3785]],[[705.2,-3785],[713.6,-3776.6]],[[713.6,-3776.6],[720.6,-3775.4]]].map(([p,q])=>[(p[0]+q[0])/2,(p[1]+q[1])/2,hypot(q[0]-p[0],q[1]-p[1]),.35,Math.atan2(q[1]-p[1],q[0]-p[0])])},
 {nombre:'Parque de San Patricio',m:SP,predios:[],celda:'0_-8',celdas:['0_-8','1_-8'],cota:()=>0,cuerpos:{},arma:sanPatricio,muebles:[...asientos.map(([x,z,a])=>[x,z,1.8,.5,-a]),...luces.map(([x,z])=>[x,z,.2,.2]),[...ronda,1.8,1.8]],libres:[[97,111,-2078,-2064],[153,175,-2095,-2081]]},
 {nombre:'Monte Carmelo',m:MC,predios:[851628579,1842791597,2044549771],celda:'5_-15',cota:()=>altura(1282.4,-3893.4)+.35,cuerpos:{},arma:carmelo},
 {nombre:'Plaza de Santa Beatriz',m:CM,predios:[],celda:'-1_-10',cota:()=>0,cuerpos:{},arma:beatriz,muebles:[...bancasSB.map(([x,z,a])=>[x,z,1.8,.5,-a]),...lucesSB.map(([x,z])=>[x,z,.2,.2])],quitar:[[6,[-240,-180,-2627,-2598]]]},
 {nombre:'Parque de Santa Bárbara',m:CM,predios:[],celda:'0_-10',celdas:['0_-10','1_-10'],cota:()=>0,cuerpos:{},arma:santaBarbara,muebles:[...bancasPB.map(([x,z,a])=>[x,z,1.8,.5,-a]),...lucesPB.map(([x,z])=>[x,z,.2,.2])],libres:[[84,94,-2609,-2599]],quitar:[[4,[110,150,-2632,-2590]]]},
 ...['1_-14','1_-15'].map((c,i)=>({nombre:'Colegio Usaquén',m:CM,predios:i?[]:[...pabellones.map(p=>p[0]),...sinCasa],celda:c,cota:()=>0,cuerpos:{},arma:k=>colegio(k,c),celdas:[c],copas:copasCU.filter(q=>celdaDe(q)===c)}))
]
// Torres que el catastro trae como oficina y en OpenStreetMap son vivienda.
const vivienda=new Set([1258527852,1812297116,227757818,19201102,1075701552,569923879,1656253935,1351165391,586654936,755634628,76314995,141817778,851582502,753798613,282236388,2218153475,2218153482,2217801216,2217801223,2217801225,2217801227,2217444868,2217444869,2217444871,2217444872,2217444873,2217444874,2217444879,2217444880,2216338958,2216338960,2218817041,2218817052,2219152927,2219152928,2219152929,2219152933,2219152934,2219791992,2219787782,2220078592,2220078594,2220336640,2220332544,2220332545,2220332546,2220332548,2220332549,2220590592,2220590593,2220590594,2220586496])
// Fosos y casetas de 19 a 43 m² con ocho a diecinueve pisos, y casitas de vereda con cinco.
const bajar={2217801226:1,2217444870:1,2217444878:1,2216711688:1,2216711695:1,3271122192:2,1515617210:2,2121430286:2,1536270391:2}
const base=registro(sitios)
export const corregidos={vivienda,bajar}
export const celdasSitios='5_-15 -1_-10 0_-10 1_-10 1_-14 -6_-12 3_-13 3_-14 0_-8 1_-8 2_-11 2_-7 3_-6 3_-9 4_-6 -2_-12 5_-13 5_-14 -1_-14 -2_-14 -3_-13 -6_-13 1_-15 2_-12 4_-12 4_-16 5_-12 6_-12 6_-13 7_-12 7_-13 -5_-13 12_-5 14_-5 15_-3 16_-4'.split(' ')
export const {sustituye,murosInstitucionales}=base
// San Norberto ocupa medio lote: las casas de atrás muestran su culata completa.
export const noTapa=[897802579]
// El relieve vecino sólo hace falta donde hay algo que posar; en el borde del mapa faltan páginas.
export const prepararCelda=id=>Promise.all([motor(),base.celdasHitos.includes(id)&&base.prepararCelda(id)])
const pabellon=new Map(pabellones.map(([id,,r])=>[id,r]))
export const huellasCentro=(id,ring)=>pabellon.has(id)?[pabellon.get(id)]:id===851628579?[templo]:id===1842791597?[salon]:id===2044549771?[cura]:id===774935115?[[[0,-25.5],[16,-25.5],[16,0],[0,0]].map(p=>TO.p(...p)),cural.map(p=>TO.p(...p))]:id===59701280?[bajo,[...Array(8)].map((_,i)=>[709.4+2.4*cos(i*PI/4),-3798+2.4*sin(i*PI/4)]),[...Array(8)].map((_,i)=>[708.2+2.3*cos(i*PI/4),-3784.6+2.3*sin(i*PI/4)])]:base.huellasCentro(id)
export function arboladoOnce(id,d){
 base.arboladoOnce(id,d)
 if(id==='0_-10'||id==='1_-10')d[3]=d[3].filter(([x,z])=>!dentroDe(canchaPB,x,z)&&hypot(x-79,z+2617.8)>1&&hypot(x-83.5,z+2619.5)>1)
 for(const p of d[1]){if(vivienda.has(p[0])&&p[2]===2)p[2]=1;if(p[0] in bajar)p[1]=bajar[p[0]]}
}
export function* dibujar(b,t,n,d,h,T,mats){materiales(T,mats);yield* base.dibujar(b,t,n,d,h,T,mats)}
