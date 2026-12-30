// Casas del pueblo de Usaquén y locales de las Calles 109 y 125. En el pueblo: tapia encalada o de color, zócalo, teja de
// barro a dos aguas, alero con canes, carpintería de madera, y abajo el negocio de cada una con lo que vende a la vista.
// En la 109 y la 125: casas de los setenta vueltas local, con vitrina de piso a techo. Fichas en usaquenCasasDatos.js
// (source/usaquen/casas.mjs). De noche alumbran por dentro con el material que ya usa Monserrate. Sin materiales nuevos.
import {marco,piezas,recortar} from './hitosOccidentePiezas.js'
import {trazar} from './letrasTrazo.js'
import {materialesUsaquen} from './hacienda.js'
import {marcas} from './calle63Marcas.js'
import {caras} from './zonaTMarcas.js'
import {casas} from './usaquenCasasDatos.js'
const {min,max,abs,floor,round,hypot,cos,sin,PI,ceil}=Math
const CON='concretoFoto',LAD='ladrilloFoto',LUZ='calMonserrate',MAD='maderaUsaquen',TEJA='tejaUsaquen'
export const celdasCasasUsaquen=Object.keys(casas)
const deId=new Map(celdasCasasUsaquen.map(c=>[c,new Map(casas[c].map(f=>[f[0],f]))]))
export const sustituye=(id,c)=>!!deId.get(c)?.has(id)
// render.js no abre sin página: se pide aparte, como en casasPopulares.js.
let render=null
export const prepararCelda=()=>render?undefined:import('./render.js').then(m=>{render=m},()=>{})
export const materiales=(T,mats)=>{if(!mats.calMonserrate)render?.calDeNoche?.();if(!mats.adoquinUsaquen)materialesUsaquen(T,mats)}
const azar=(a,k)=>{const h=Math.imul(a^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
const uno=(l,a,k)=>l[floor(azar(a,k)*l.length)]
export const brillo=f=>[f,0,f,0,f,0,f,0]
const oscurece=(c,t)=>{const f=s=>max(0,min(255,round((c>>s&255)*t)));return f(16)<<16|f(8)<<8|f(0)}
// Los avisos genéricos de la cartografía sobran donde la casa ya trae su tablero.
export function arboladoOnce(id,d){
 const mias=deId.get(id);if(!mias||!d[6]?.length)return
 const lados=[...mias.values()].flatMap(f=>f[3].map((p,i)=>[p,f[3][(i+1)%f[3].length]]))
 d[6]=d[6].filter(([x,z])=>!lados.some(([a,b])=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-t*u,z-a[1]-t*v)<22}))
}

// ---------- Acabados ----------
// [muro, zócalo, madera]. Blanco sobre todo; ocres, ladrillo y dos o tres colores fuertes, como en las Calles 118 y 119B.
const PIELES=[[0xe3dccd,0x7d6a54,0x5a3725],[0xe4ded1,0x8d4a34,0x6f3426],[0xdfd6c2,0x3d5c50,0x2f5145],[0xe2dccf,0x5a6470,0x2f4d63],[0xe6cf9f,0x8a5a36,0x5a3725],[0xe3dccd,0xb07c34,0x4a3226],[0xd9a878,0x7a4030,0x4c2f22],[0xe0d8c8,0x6b6862,0x3a3230],[0xc6765a,0x6e3a2c,0xe9dfcc],[0xd8c9a8,0x4f5b48,0x3f5a48],[0xe3ddd0,0x2f5f86,0x2f5f86],[0x55453c,0x352b26,0xb2592f]]
const MODERNAS=[[0xeceae4,0x3a3d40,CON],[0x84888a,0x2c2e30,CON],[0xb5674a,0x2c2e30,LAD],[0xd6cfc0,0x4a3a2e,CON],[0xf0eee9,0x8a6a48,CON],[0x9c5a42,0xe4e0d6,LAD],[0x565b5f,0xb58a56,CON],[0xc9c6be,0x2c2e30,CON]]
// Tablero: fondo y letra. Donde el fondo es 0 las letras van sueltas sobre el muro.
const TABLEROS=[[0x3a2a20,0xecdcb8],[0x24453a,0xf0e6cc],[0x6d2f26,0xf3e5cb],[0,0x3f2c22],[0x1f2326,0xe9e4d8],[0x2c4a63,0xf0ece0],[0,0x6d2f26]]
const TABLEROS1=[[0x1d1f21,0xf4f2ec],[0xf0eeea,0x1d1f21],[0,0x1d1f21],[0x7a1f26,0xf6f1e8],[0x21455e,0xf4f2ec],[0x46382c,0xf0dfb9]]
export const palabraDe={restaurante:['Cocina de Casa','Fogón de Leña','Brasa','La Cosecha','Mesa Larga'],cafe:['Café de Origen','Tinto y Pan','Café','Tostadora'],bar:['Taberna','Bar','Cervecería'],artesanias:['Artesanías','Mochilas y Hamacas','Hecho a Mano','Tejidos'],joyeria:['Joyería','Plata y Esmeraldas','Orfebre'],galeria:['Galería de Arte','Galería','Taller de Arte'],moda:['Diseño Local','Boutique','Lino y Cuero'],antiguedades:['Antigüedades','Anticuario'],heladeria:['Heladería','Helados','Paletas'],flores:['Flores','Floristería'],pasteleria:['Pastelería','Panadería','Hojaldres'],libreria:['Librería','Libros'],tienda:['Mercado','Víveres'],drogueria:['Droguería'],optica:['Óptica'],
 muebles:['Muebles','Salas y Comedores','Diseño Interior'],iluminacion:['Iluminación','Lámparas'],cocinas:['Cocinas','Cocinas Integrales'],alfombras:['Alfombras','Tapetes'],decoracion:['Decoración','Hogar'],colchones:['Colchones','Descanso'],persianas:['Persianas','Cortinas y Persianas'],banco:['Banco'],peluqueria:['Peluquería','Salón de Belleza'],gimnasio:['Gimnasio'],bicicletas:['Bicicletas']}

// ---------- Letras ----------
const hechas=new Map()
// Las curvas vienen en tramos muy cortos para un tablero: de cada dos seguidos sale uno, si el vértice que se pierde casi no se nota.
const igual=(a,b)=>abs(a[0]-b[0])<1e-6&&abs(a[1]-b[1])<1e-6,lejosDe=(p,a,b)=>abs((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))/(hypot(b[0]-a[0],b[1]-a[1])||1)
function aligerar(l){
 const o=[];let junto=false
 for(const q of l){
  const p=o.at(-1);let m=null
  if(p&&!junto&&p.length===4&&q.length===4)for(let i=0;i<4&&!m;i++)for(let j=0;j<4&&!m;j++)if(igual(p[i],q[(j+1)%4])&&igual(p[(i+1)%4],q[j])){const c=[p[(i+2)%4],p[(i+3)%4],q[(j+2)%4],q[(j+3)%4]];if(lejosDe(p[i],c[1],c[2])<.032&&lejosDe(p[(i+1)%4],c[0],c[3])<.032)m=c}
  if(m){o[o.length-1]=m;junto=true}else{o.push(q);junto=false}
 }
 return o
}
function letras(t,o){const k=t+JSON.stringify(o);if(!hechas.has(k)){const {ancho,piezas}=trazar(t,1,o);hechas.set(k,{ancho,piezas:aligerar(piezas.map(p=>p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-b*c},0)<0?[...p].reverse():p))})}return hechas.get(k)}
/** Letrero en trazos centrado en s, con la base en y. No pasa de `tope` metros de ancho ni de `em` de tamaño. */
export function rotulo(f,b,t,s,y,em,tope,d,c,luz=2.2,o={negrita:true}){
 const {ancho,piezas}=letras(t,o),e=min(em,tope/ancho),x=s-ancho*e/2,q=y+(em-e)*.36
 for(const p of piezas)for(let i=1;i<p.length-1;i+=2){const l=[p[0],p[i],p[i+1],p[min(i+2,p.length-1)]],m=l[2]===l[3]?l.slice(0,3):l;b.face(LUZ,m.map(([u,v])=>f.Q(x+u*e,q+v*e,d)),c,m.flatMap(()=>[luz,0]))}
 return ancho*e
}

// Fondo de cada marca dibujada en vector. El nombre llega como #clave.
const FONDOS={cruzverde:0xf1f3ef,colsubsidio:0x4a3a7a,oxxo:0xb8242c,mcdonalds:0xa82422,bancolombia:0x26282b,davivienda:0xb8242c,dominos:0xe9ebea,bbva:0x1c3f86,avvillas:0xb8242c,ara:0xd8662c,hornitos:0x4a2c1e,bodytech:0x26282b,smartfit:0x26282b}
const rgb=c=>parseInt(c.slice(1),16)
/** Logo centrado en s, entre y e y+h, sin pasar de W de ancho. */
export function logo(f,b,clave,s,y,h,W,d,luz=2.4){
 const l=marcas[clave];let a=1e9,z=-1e9,p0=1e9,p1=-1e9;for(const [g,,p] of l)for(const [x,q] of p){a=min(a,x-g/2);z=max(z,x+g/2);p0=min(p0,q-g/2);p1=max(p1,q+g/2)}
 const e=min(W/(z-a),h/(p1-p0));l.forEach((w,i)=>{for(const [c,q] of caras(w))b.face(LUZ,q.map(([x,v])=>f.Q(s+(x-(a+z)/2)*e,y+h/2+(v-(p0+p1)/2)*e,d+i*.002)),rgb(c),brillo(luz))})
 return (z-a)*e
}
// ---------- Lo que se vende ----------
// Cada oficio dibuja en un cajón: r(s0,s1,y0,y1,color,fondo,luz) es un paño de frente a `fondo` metros detrás del vidrio.
function taller(f,b,g,F){
 const k={F,g,luz:2.6}
 k.r=(a,e,y,h,c,d=F-.02,l=2.6)=>b.face(LUZ,[f.Q(a,g+y,-d),f.Q(e,g+y,-d),f.Q(e,g+h,-d),f.Q(a,g+h,-d)],c,brillo(l))
 // El lote de dibujo recibe caras de tres o cuatro puntos: lo demás va en abanico.
 k.p=(q,c,d=F-.02,l=2.6)=>{for(let i=1;i<q.length-1;i+=2){const t=i+2<q.length?[q[0],q[i],q[i+1],q[i+2]]:[q[0],q[i],q[i+1]];b.face(LUZ,t.map(([s,y])=>f.Q(s,g+y,-d)),c,t.flatMap(()=>[l,0]))}}
 // Tapa horizontal entre dos fondos: mesones y mesas.
 k.t=(a,e,y,c,d0,d1,l=2.4)=>b.face(LUZ,[f.Q(a,g+y,-d0),f.Q(e,g+y,-d0),f.Q(e,g+y,-d1),f.Q(a,g+y,-d1)],c,brillo(l))
 k.o=(s,y,a,h,c,d=F-.02,l=2.6)=>{const N=a>.13?8:a>.075?6:4;k.p([...Array(N)].map((_,i)=>[s+a*cos((i+.5)*2*PI/N),y+h*sin((i+.5)*2*PI/N)]),c,d,l)}
 k.lampara=(s,y,d,c=0x2a2622,w=.22)=>{k.r(s-.008,s+.008,y+.2,2.95,0x201c1a,d,0);k.p([[s-w,y],[s+w,y],[s+w*.45,y+.2],[s-w*.45,y+.2]],c,d,1.2);b.face('warm',[f.Q(s-w*.7,g+y-.03,-d+.01),f.Q(s+w*.7,g+y-.03,-d+.01),f.Q(s+w*.7,g+y+.015,-d+.01),f.Q(s-w*.7,g+y+.015,-d+.01)],0xffffff)}
 k.mesa=(s,d,c=0x7a5030)=>{k.r(s-.42,s+.42,.7,.76,c,d,2);k.t(s-.42,s+.42,.76,oscurece(c,1.25),d,d+.7);k.r(s-.03,s+.03,.02,.7,0x2a2622,d+.3,1);for(const e of [-.62,.62])k.r(s+e-.19,s+e+.19,.42,.92,0x4a3326,d+.35,1.6),k.r(s+e-.17,s+e-.13,0,.42,0x3a2a20,d+.35,1),k.r(s+e+.13,s+e+.17,0,.42,0x3a2a20,d+.35,1);k.r(s-.06,s,.76,.98,0x7e2a34,d+.3);k.r(s+.12,s+.3,.765,.8,0xf4efe4,d+.3)}
 k.estante=(a,e,ys,c,paso,col,alto=.2,d=F-.05)=>{for(const [j,y] of ys.entries()){k.r(a,e,y-.05,y,c,d-.02,1.6);for(let i=0,n=max(1,floor((e-a-.1)/paso));i<n;i++){const s=a+.05+(i+.5)*(e-a-.1)/n;k.r(s-paso*.36,s+paso*.36,y,y+alto*(.6+.4*azar(i*7+j*31,g*10|0)),col[(i*3+j*5)%col.length],d)}}}
 k.maniqui=(s,d,ropa,falda)=>{k.o(s,1.62,.085,.12,0xd8c8b4,d);k.p([[s-.17,.95],[s+.17,.95],[s+.22,1.45],[s-.22,1.45]],ropa,d);k.p([[s-.2,.25],[s+.2,.25],[s+.16,.95],[s-.16,.95]],falda,d);k.r(s-.02,s+.02,0,.25,0x6a6a68,d,1)}
 return k
}
const VIVOS=[0xc8402f,0xe0a02c,0x2f7f8f,0x7b3f7a,0x3f8f55,0xe4dccb,0x2a4f86,0xd96a8a],BOTELLAS=[0x3f5a2c,0x7a4a1c,0xc9a24a,0x2c4a3a,0xd8d2c0,0x8a2f2a],LIBROS=[0x7a2f2a,0x2f4a63,0xc9a24a,0x3f5a48,0xe0d8c4,0x4a2f4a,0xb0623a]
const oficios={
 restaurante(k,W,h){const m=[0xb4552f,0xd8b27a,0x7f8a6a][h%3];k.r(0,W,0,2.95,m,k.F-.01,2.2);k.r(0,W,0,1,0x5a3a28,k.F-.03,1.8);for(let i=0,n=floor(W/.9);i<n;i++)if((i+h)%3)k.r(.3+i*.9,.8+i*.9,1.5,2.1,[0xe8dcc0,0x3f5a63,0xc98a3a][(i+h)%3],k.F-.05,2.6);for(let i=0,n=max(1,floor(W/2));i<n;i++){k.mesa((i+.5)*W/n,1+(i%2)*.9);k.lampara((i+.5)*W/n,2.05,1.3)}},
 cafe(k,W,h){k.r(0,W,0,2.95,0xd9cbb4,k.F-.01,2.2);k.r(W*.1,W*.9,1.95,2.7,0x23282a,k.F-.04,1.6);for(let i=0;i<9;i++)k.r(W*.14+i%3*W*.26,W*.14+i%3*W*.26+W*(.12+.06*azar(i,h)),2.52-floor(i/3)*.22,2.56-floor(i/3)*.22,0xeae4d6,k.F-.06);k.r(.2,W-.2,0,1.02,0x7a5436,1.5,2);k.t(.2,W-.2,1.02,0xe6ded0,1.5,2.1);k.r(W*.14,W*.5,1.02,1.45,0xb9ccd0,1.55,2.4);for(let i=0;i<6;i++)k.o(W*.17+i*W*.06,1.14,.07,.05,[0xc98a3e,0x8a5a2f,0xe4c48a][i%3],1.53);k.r(W*.62,W*.78,1.02,1.5,0xb8bcbe,1.7,2.4);k.r(W*.64,W*.76,1.1,1.2,0x1f2224,1.68,1);k.estante(.2,W*.55,[1.5],0x6a4a30,.2,[0x8a5a2f,0xe4dccb,0x3a2a20],.26);for(let i=0,n=max(2,round(W/1.3));i<n;i++)k.lampara((i+.5)*W/n,2.15,1.6,[0x2a2622,0xb5672f][h%2],.17)},
 bar(k,W,h){k.r(0,W,0,2.95,0x3a261b,k.F-.01,1.7);for(const y of [1.35,1.75,2.15]){k.r(.2,W-.2,y-.05,y+.36,0xd08a3a,k.F-.03,3.2);k.r(.2,W-.2,y-.05,y,0x2a1a12,k.F-.05,1);for(let i=0,n=floor((W-.5)/.21);i<n;i++)k.r(.27+i*.21,.39+i*.21,y,y+.2+.1*azar(i,y*10|0),BOTELLAS[(i*3+h+y*10|0)%6],k.F-.07,3)}k.r(.15,W-.15,0,1.1,0x54331f,1.5,1.9);k.t(.15,W-.15,1.1,0x7a4c2c,1.4,2);for(let i=0,n=floor(W/.75);i<n;i++){const s=.5+i*.75;k.r(s-.17,s+.17,.72,.78,0x8a2f2a,1.1,2);k.r(s-.02,s+.02,0,.72,0x24201d,1.1,1)}for(let i=0;i<3;i++)k.r(W*.4+i*.16,W*.4+i*.16+.05,1.1,1.5,[0xd9b04a,0x8a2f2a,0xe6e0d2][i],1.38,2.6);for(let i=0,n=max(2,round(W/1.4));i<n;i++)k.lampara((i+.5)*W/n,2.2,1.4,0x8a5a2f,.16)},
 artesanias(k,W,h){k.r(0,W,0,2.95,0xe9dfca,k.F-.01,2.3);
  // Hamaca colgada, mochilas, sombreros vueltiaos y ruanas dobladas.
  for(let i=0;i<7;i++){const a=.15+i*(W*.5-.15)/7,e=(W*.5-.15)/7,q=t=>2.55-.55*sin(PI*t),s=(a-.15)/(W*.5-.15),z=s+1/7;k.p([[a,q(s)-.42],[a+e,q(z)-.42],[a+e,q(z)],[a,q(s)]],VIVOS[(i+h)%8],k.F-.06)}
  for(let j=0;j<2;j++)for(let i=0,n=floor(W*.44/.4);i<n;i++){const s=W*.54+i*.4+.15,y=1.62+j*.62;k.r(s-.012,s+.012,y+.1,y+.42,VIVOS[(i+j+1+h)%8],k.F-.05);k.o(s,y,.15,.17,VIVOS[(i*3+j*2+h)%8],k.F-.06);k.r(s-.13,s+.13,y-.03,y+.04,VIVOS[(i*3+j+4+h)%8],k.F-.08)}
  k.r(.1,W-.1,0,.8,0x8a6238,.9,2);k.t(.1,W-.1,.8,0xa67a48,.9,1.7);for(let i=0,n=floor(W/.5);i<n;i++){const s=.35+i*.5;if(i%3===0){k.o(s,.86,.2,.05,0xe8d6a8,.88);k.o(s,.95,.1,.08,0xe8d6a8,.87);k.r(s-.1,s+.1,.9,.93,0x2a2420,.86)}else if(i%3===1)for(let j=0;j<4;j++)k.r(s-.17,s+.17,.81+j*.08,.88+j*.08,VIVOS[(i+j*3+h)%8],.88);else{k.o(s,.98,.11,.17,[0xb5623a,0x2f3230][i%2],.88);k.r(s-.05,s+.05,1.12,1.2,0x8a4a2c,.87)}}},
 joyeria(k,W,h){k.r(0,W,0,2.95,[0x2c3a3c,0x4a2230][h%2],k.F-.01,2);for(let i=0,n=max(2,floor(W/.7));i<n;i++){const s=(i+.5)*W/n;k.r(s-.24,s+.24,1.25,2.05,0xeee6d8,k.F-.05,3);k.p([[s-.12,1.9],[s,1.55],[s+.12,1.9],[s,1.6]],0xd9b04a,k.F-.07,4);k.o(s,1.5,.04,.05,[0x1f9a5a,0xd9b04a,0xcfd6da][i%3],k.F-.08,4)}k.r(.15,W-.15,0,.75,0x3a2a22,.7,1.8);k.r(.15,W-.15,.75,1.05,0xc9d8d8,.7,3);for(let i=0,n=floor(W/.3);i<n;i++)k.r(.28+i*.3,.36+i*.3,.83,.89,[0xd9b04a,0xe8ecee,0x1f9a5a,0xd9b04a][i%4],.68,5);k.t(.15,W-.15,1.05,0xdfe8e8,.7,1.2)},
 galeria(k,W,h){k.r(0,W,0,2.95,0xf3f0ea,k.F-.01,2.8);k.t(0,W,.01,0xb9a68a,.05,k.F);for(let i=0,n=max(1,round(W/1.5));i<n;i++){const s=(i+.5)*W/n,w=min(.52,W/n*.4),c=VIVOS[(i*3+h)%8];k.r(s-w,s+w,.95,2.15,0x2a2622,k.F-.05,1);k.r(s-w+.05,s+w-.05,1,2.1,[0xe9e2d2,0xd9c9a8,0x24313a][(i+h)%3],k.F-.07);if((i+h)%2){k.o(s-.1,1.65,w*.45,.26,c,k.F-.09);k.r(s-w*.6,s+w*.7,1.2,1.42,VIVOS[(i+h+4)%8],k.F-.1)}else{k.p([[s-w*.8,1.1],[s+w*.8,1.1],[s+w*.1,1.75]],c,k.F-.09);k.o(s+w*.35,1.85,.12,.12,0xe0a02c,k.F-.1)}}k.r(W*.42,W*.58,0,.95,0xe4e0d8,1,2.4);k.o(W*.5,1.2,.16,.26,0x6a4a32,1)},
 moda(k,W,h){k.r(0,W,0,2.95,[0xcfc6b6,0xb8ab98][h%2],k.F-.01,2.4);k.r(W*.3,W*.95,1.72,1.76,0x2a2622,k.F-.3,1);for(let i=0,n=floor(W*.6/.13);i<n;i++)k.r(W*.33+i*.13,W*.33+i*.13+.1,.75+.15*azar(i,h),1.7,[0xe8e0d0,0x2c3a4a,0x9a5a3a,0x6a7a5a,0x2a2826,0xc9a878][(i*5+h)%6],k.F-.32);for(let i=0,n=max(1,floor(W/1.2));i<n;i++)k.maniqui(.5+i*1.2,.6,[0xc9a878,0x8a3b35,0x3f5a63,0xe8e0d0][(i+h)%4],[0x2c3a4a,0x4a3a2e,0xd8cdb8][(i*2+h)%3])},
 antiguedades(k,W,h){k.r(0,W,0,2.95,0xc9b08a,k.F-.01,2);k.o(W*.25,1.95,.34,.44,0xb58a3a,k.F-.05);k.o(W*.25,1.95,.27,.37,0xb9ccd2,k.F-.07);k.o(W*.66,2.1,.2,.2,0x3a2a20,k.F-.05);k.o(W*.66,2.1,.16,.16,0xf0ead8,k.F-.07);k.r(W*.66-.01,W*.66+.01,2.1,2.22,0x24201d,k.F-.09);k.r(W*.05,W*.45,0,.85,0x6a4028,1.2,2);for(const y of [.2,.42,.64])k.r(W*.08,W*.42,y,y+.15,0x7f5236,1.18,2),k.r(W*.24,W*.26,y+.06,y+.1,0xd9b04a,1.16,3);k.o(W*.14,1.08,.1,.2,0x2f5f86,1.15);k.r(W*.33,W*.35,.85,1.15,0xb58a3a,1.15);k.p([[W*.34-.2,1.12],[W*.34+.2,1.12],[W*.34+.1,1.4],[W*.34-.1,1.4]],0xe8d6a8,1.13,4);k.r(W*.6,W*.6+.5,.42,.5,0x7a2f2a,.9,2.2);k.r(W*.6,W*.6+.5,.5,1.15,0x54331f,1.3,1.8);k.o(W*.6+.25,.86,.18,.24,0x7a2f2a,1.28,2);for(const s of [0,.44])k.r(W*.6+s,W*.6+s+.06,0,.42,0x54331f,.9,1.6)},
 heladeria(k,W,h){const c=[0xf3c9cf,0xbfe0d8][h%2];k.r(0,W,0,2.95,0xf6f0e6,k.F-.01,2.6);for(let i=0,n=floor(W/.36);i<n;i+=2)k.r(i*W/n,(i+1)*W/n,1.25,2.95,c,k.F-.03);k.r(.12,W-.12,0,.75,c,.8,2.4);k.r(.12,W-.12,.75,1.2,0xcfe0e2,.8,3);for(let i=0,n=floor(W/.32);i<n;i++)k.o(.32+i*.32,.98,.12,.09,[0xf0a0a8,0x7a4a2c,0xf4ead0,0x9ac07a,0xe8a03c,0xb58ac8][(i+h)%6],.78,3);const s=W*.5;k.p([[s,1.5],[s+.17,2.05],[s-.17,2.05]],0xd9a35a,k.F-.06);k.o(s,2.15,.2,.16,0xf0a0a8,k.F-.07);k.o(s,2.36,.14,.13,0xf4ead0,k.F-.08)},
 flores(k,W,h){k.r(0,W,0,2.95,0x4a5a45,k.F-.01,1.9);for(let j=0;j<3;j++)for(let i=0,n=floor(W/.42);i<n;i++){const s=.26+i*.42+(j%2)*.1,y=.1+j*.55,d=.6+j*.6,c=[0xd8405a,0xf0c03a,0xf0ece0,0xd98ab0,0xe0702c,0x8a5ab0][(i*2+j+h)%6];k.p([[s-.1,y],[s+.1,y],[s+.14,y+.26],[s-.14,y+.26]],[0x8a9294,0xb5623a][j%2],d,2);k.o(s,y+.33,.2,.13,0x4a7a3a,d-.01);k.o(s-.07,y+.42,.09,.08,c,d-.02,3);k.o(s+.08,y+.4,.09,.08,c,d-.03,3);k.o(s,y+.5,.08,.07,c,d-.02,3)}},
 pasteleria(k,W,h){k.r(0,W,0,2.95,0xefe2c8,k.F-.01,2.5);for(const [j,y] of [1.45,1.85,2.25].entries()){k.r(.15,W-.15,y-.05,y,0x9a6a3c,k.F-.05,1.8);for(let i=0,n=floor((W-.4)/.36);i<n;i++)k.o(.38+i*.36,y+.08,.15,.08,[0xc98a3e,0xb9742f,0xe0b06a,0x9a5a28][(i+j*2+h)%4],k.F-.07,3)}k.r(.12,W-.12,0,.6,0xe6ddd0,.8,2.2);k.r(.12,W-.12,.6,1.2,0xcfdcdc,.8,3);for(const y of [.68,.94])for(let i=0,n=floor(W/.38);i<n;i++){const s=.35+i*.38,c=[0xf4ead8,0x5a3320,0xf0b0b8,0xe8c25a][(i+h+(y>.8?1:0))%4];k.r(s-.12,s+.12,y,y+.13,c,.78,3);k.o(s,y+.16,.03,.03,0xc8303a,.77,3)}k.t(.12,W-.12,1.2,0xeee6da,.8,1.4)},
 libreria(k,W,h){k.r(0,W,0,2.95,0x6a4a30,k.F-.01,1.9);k.estante(.1,W-.1,[.25,.68,1.11,1.54,1.97,2.4],0x4a3220,.1,LIBROS,.32);k.r(W*.25,W*.75,0,.72,0x8a6238,1,2);k.t(W*.25,W*.75,.72,0xa67a48,1,1.8);for(let i=0;i<5;i++)k.r(W*.28+i*W*.09,W*.28+i*W*.09+.2,.73,.8+.05*(i%3),LIBROS[(i+h)%7],.98)},
 tienda(k,W,h){k.r(0,W,0,2.95,0xe9e4d6,k.F-.01,2.4);k.estante(.1,W-.1,[1.2,1.6,2,2.4],0xb9b2a4,.17,VIVOS,.26);for(let i=0,n=floor(W/.55);i<n;i++){k.r(.1+i*.55,.6+i*.55,.45,.75,0x9a7248,.9,2);for(let j=0;j<3;j++)k.o(.2+i*.55+j*.15,.8,.09,.08,[0xd8402f,0xe8a02c,0x5a9a3f,0xf0c83a,0x7a4a8a][(i+h)%5],.88,3)}},
 drogueria(k,W,h){k.r(0,W,0,2.95,0xf0f3f1,k.F-.01,2.8);k.estante(.1,W-.1,[1.15,1.5,1.85,2.2],0xc4ccca,.15,[0xffffff,0x3f9a6a,0x2f6fae,0xe8ecee,0xd85a4a,0xe8c94a],.24);k.r(.12,W-.12,0,1,0xf4f6f4,1.2,2.6);k.r(.12,W-.12,.72,.84,0x2f9a62,1.18,3);k.t(.12,W-.12,1,0xe4e9e7,1.2,1.8);const s=W-.5;k.r(s-.07,s+.07,2.42,2.86,0x1f9a52,k.F-.2,5);k.r(s-.22,s+.22,2.57,2.71,0x1f9a52,k.F-.21,5)},
 optica(k,W,h){k.r(0,W,0,2.95,0xf0f1f1,k.F-.01,2.8);for(let j=0;j<4;j++){const y=1.1+j*.36;k.r(.15,W-.15,y-.1,y-.07,0xb0bcc0,k.F-.05,2);for(let i=0,n=floor((W-.4)/.38);i<n;i++){const s=.4+i*.38,c=[0x23262a,0x7a3a2c,0x2f4f7a][(i+j+h)%3];for(const e of [-.07,.07])k.o(s+e,y,.055,.04,c,k.F-.07,2);k.r(s-.02,s+.02,y,y+.014,c,k.F-.07,2)}}k.r(.15,W-.15,0,.85,0x27508c,1,2);k.t(.15,W-.15,.85,0xdfe6ec,1,1.6)},
 muebles(k,W,h){k.r(0,W,0,2.95,[0x8a8078,0xe4dccf,0x4a4f52][h%3],k.F-.01,2);const t=[0xd8cdb8,0x3f5a63,0xb0623a][h%3],s=W*.4,w=min(1.15,W*.34);k.t(s-w-.2,s+w+.6,.02,0xc9b89a,.7,2.4);k.r(s-w,s+w,.12,.48,t,1.3,2.2);k.t(s-w,s+w,.48,oscurece(t,1.12),1.3,1.9);k.r(s-w,s+w,.48,.92,t,1.9,2.4);for(const e of [-1,1])k.r(s+e*w-.12,s+e*w+.12,.12,.68,oscurece(t,.9),1.28,2.2);k.o(s-w*.5,.66,.17,.15,0xe0a02c,1.8);k.o(s+w*.5,.66,.17,.15,0xe9e2d2,1.8);k.r(s-.4,s+.4,.3,.36,0x7a5030,.8,2);k.t(s-.4,s+.4,.36,0x9a6a42,.8,1.1);const l=min(W-.4,s+w+.5);k.r(l-.015,l+.015,0,1.5,0x2a2622,1.6,1);k.p([[l-.2,1.5],[l+.2,1.5],[l+.13,1.8],[l-.13,1.8]],0xf0dcae,1.58,5);k.r(s-w*.7,s+w*.7,1.35,2.2,0x24313a,k.F-.05,1.6);k.o(s,1.78,.25,.25,0xe0a02c,k.F-.07);k.lampara(s,2.3,1.2,0xd9b04a,.3)},
 iluminacion(k,W,h){k.r(0,W,0,2.95,0x33363a,k.F-.01,1.8);for(let i=0,n=max(3,floor(W/.5));i<n;i++)k.lampara((i+.5)*W/n,1.45+.9*azar(i,h),.8+1.4*azar(i,h+3),[0xd9b04a,0xe9e2d2,0x8a5a2f,0x2f5f6a,0x1f2224][(i+h)%5],.13+.12*azar(i,h+5));for(let i=0,n=floor(W/1.3);i<n;i++){const s=.6+i*1.3;k.r(s-.012,s+.012,0,1.25,0xb58a3a,1.4,2);k.p([[s-.17,1.25],[s+.17,1.25],[s+.12,1.5],[s-.12,1.5]],0xf6e2b4,1.38,6)}},
 cocinas(k,W,h){const c=[0xf0eee8,0x3f4a4a,0xc9b89a][h%3];k.r(0,W,0,2.95,0xdedad2,k.F-.01,2.6);k.r(.1,W-.1,.08,.9,c,k.F-.6,2.4);k.r(.1,W-.1,.9,.95,0x2c2e30,k.F-.62,2);k.r(.1,W-.1,1.55,2.35,c,k.F-.35,2.4);for(let i=0,n=floor(W/.6);i<n;i++)for(const [a,e] of [[.1,.88],[1.57,2.33]])k.r(.1+i*.6,.115+i*.6,a,e,0x8a8a86,a<1?k.F-.62:k.F-.37,1.6);k.r(W*.6,W*.6+.6,.2,.8,0x24282a,k.F-.64,1.2);k.r(W*.2,W*.75,0,.92,0x8a6238,1,2.2);k.t(W*.18,W*.77,.94,0xf2efe8,.95,1.8,3);for(const s of [.32,.5,.66])k.lampara(W*s,1.95,1.3,0x2a2622,.14);for(let i=0;i<4;i++)k.o(W*.42+i*.12,1,.06,.06,[0x8ab03a,0xe0a02c][i%2],1.2)},
 alfombras(k,W,h){k.r(0,W,0,2.95,0xe4dccd,k.F-.01,2.3);for(let i=0,n=max(1,round(W/1.4));i<n;i++){const s=(i+.5)*W/n,w=.55,c=VIVOS[(i*3+h)%8];k.r(s-w,s+w,.35,2.65,c,k.F-.05);k.r(s-w+.09,s+w-.09,.46,2.54,oscurece(c,.62),k.F-.06);k.p([[s,.7],[s+w*.6,1.5],[s,2.3],[s-w*.6,1.5]],0xe8dcc0,k.F-.08);k.p([[s,1],[s+w*.36,1.5],[s,2],[s-w*.36,1.5]],c,k.F-.1)}for(let i=0,n=floor(W/.34);i<n;i++)k.o(.25+i*.34,.17,.15,.15,VIVOS[(i+h)%8],.8,2),k.o(.25+i*.34,.17,.07,.07,0xe8dcc0,.79,2)},
 decoracion(k,W,h){k.r(0,W,0,2.95,0xefe8dc,k.F-.01,2.5);k.estante(.15,W*.55,[.9,1.35,1.8,2.25],0xa67a48,.3,[0x2f5f6a,0xe9e2d2,0xb5623a,0xc9a24a,0x4a5a45],.3);k.o(W*.78,1.8,.36,.36,0xb58a3a,k.F-.05);k.o(W*.78,1.8,.3,.3,0xbfd0d4,k.F-.07);k.r(W*.62,W*.94,0,.7,0x7a5030,1,2);k.t(W*.62,W*.94,.7,0x9a6a42,1,1.5);for(const [s,c] of [[.68,0x2f5f86],[.78,0xe9e2d2],[.88,0xb5623a]])k.o(W*s,.92,.1,.2,c,1.05)},
 colchones(k,W,h){k.r(0,W,0,2.95,[0xdfe6ec,0x2f4a63][h%2],k.F-.01,2.4);for(let i=0,n=max(1,floor(W/2.2));i<n;i++){const s=(i+.5)*W/n,w=min(.85,W*.4);k.r(s-w,s+w,.08,.32,0x5a4636,.9,2);k.r(s-w,s+w,.32,.62,0xf6f4ee,.9,3);k.t(s-w,s+w,.62,0xffffff,.9,2.4,3);k.r(s-w,s+w,.42,1.25,0x7a6a5c,2.45,2);for(const e of [-.45,.45])k.o(s+e*w,.76,.28,.13,0xffffff,2.2,3);k.t(s-w,s+w,.635,[0x3f5a63,0xb0623a][i%2],.9,1.4,2.4)}},
 persianas(k,W,h){k.r(0,W,0,2.95,0xe9e4da,k.F-.01,2.4);for(let i=0,n=max(1,round(W/1.1));i<n;i++){const a=i*W/n+.1,e=(i+1)*W/n-.1,c=[0xf4f0e6,0xc9b08a,0x8a9294,0xb5623a][(i+h)%4];if(i%2)for(let j=0;j<13;j++)k.r(a,e,.75+j*.16,.86+j*.16,c,k.F-.08);else for(let j=0,m=floor((e-a)/.12);j<m;j++)k.r(a+j*.12,a+j*.12+.1,.3,2.8,j%2?c:oscurece(c,.86),k.F-.08);k.r(a,e,2.8,2.88,0x6a5a4a,k.F-.1,2)}}
,
 banco(k,W,h){k.r(0,W,0,2.95,0xe9ecee,k.F-.01,2.8);k.r(.1,W*.62,0,1.05,0xc9ced2,1.7,2.4);k.t(.1,W*.62,1.05,0xf4f5f5,1.7,2.2);for(let i=0,n=max(1,floor(W*.6/.9));i<n;i++)k.r(.25+i*.9,.85+i*.9,1.15,2,0xbcd0d8,1.72,3);for(let i=0;i<2;i++){const s=W-.45-i*.75;k.r(s-.3,s+.3,0,1.75,[0x2c4a63,0x3a3d40][h%2],k.F-.3,2);k.r(s-.18,s+.18,1.05,1.4,0x9fc4d8,k.F-.32,4)}},
 peluqueria(k,W,h){k.r(0,W,0,2.95,[0xe6dade,0x3a3c40][h%2],k.F-.01,2.2);for(let i=0,n=max(1,floor(W/1.1));i<n;i++){const s=(i+.5)*W/n;k.r(s-.38,s+.38,.95,2.1,0xf2dca8,k.F-.05,3.4);k.r(s-.32,s+.32,1,2.05,0xb8d0d8,k.F-.07,2.6);k.r(s-.25,s+.25,.45,1.05,0x24262a,1.3,2);k.r(s-.3,s+.3,.4,.5,0x8a2f2a,1.28,2);k.r(s-.03,s+.03,0,.4,0xb0b4b6,1.3,2)}},
 gimnasio(k,W,h){k.r(0,W,0,2.95,0x2c2f33,k.F-.01,2);k.r(0,W,1.1,1.25,0xe0a02c,k.F-.03,3);for(let i=0,n=max(1,floor(W/1.3));i<n;i++){const s=(i+.5)*W/n;k.r(s-.4,s+.4,.1,.24,0x15171a,1.2,2);k.p([[s+.25,.2],[s+.34,.2],[s+.42,1.35],[s+.33,1.35]],0xb0b4b6,1.2);k.r(s+.12,s+.52,1.32,1.42,0x15171a,1.18,2)}},
 bicicletas(k,W,h){k.r(0,W,0,2.95,0xe4e6e4,k.F-.01,2.5);for(let j=0;j<2;j++)for(let i=0,n=max(1,floor(W/1.5));i<n;i++){const s=(i+.5)*W/n,y=.42+j*1.35,d=j?k.F-.1:1.1,c=VIVOS[(i+j*3+h)%8];for(const e of [-.42,.42]){k.o(s+e,y,.32,.32,0x1f2224,d,2);k.o(s+e,y,.27,.27,0xe4e6e4,d-.02,2)}k.p([[s-.42,y],[s-.38,y],[s-.08,y+.42],[s-.12,y+.42]],c,d-.04);k.p([[s-.12,y+.4],[s+.32,y+.44],[s+.32,y+.5],[s-.12,y+.46]],c,d-.04);k.p([[s+.42,y],[s+.38,y],[s+.28,y+.62],[s+.33,y+.62]],c,d-.04);k.r(s-.2,s,y+.5,y+.56,0x24262a,d-.05)}}
}
oficios.alcaldia=null

// Lo que cuelga o se apila en los costados de cada oficio: colores, alturas, alto y ancho de cada pieza.
const ROPA=[0xe0d8c8,0x2c3a4a,0x9a5a3a,0x6a7a5a,0x2a2826,0xb89a70]
const costados={tienda:[VIVOS,[.7,1.2,1.7,2.2],.24,.3],moda:[ROPA,[.75],.95,.17],artesanias:[VIVOS,[.6,1.65],.62,.36],antiguedades:[[0x7a5232,0xa8843a,0x2f5f86,0xd8c8a0,0x54331f],[.75,1.45,2.1],.34,.5],drogueria:[[0xffffff,0x3f9a6a,0x2f6fae,0xe8ecee],[.7,1.1,1.5,1.9],.2,.22],pasteleria:[[0xc98a3e,0xe0b06a,0x9a5a28],[.8,1.25,1.7],.2,.34],joyeria:[[0xd9b04a,0xe8e0d0,0x8a7a5a],[1.2,1.8],.2,.42],libreria:[LIBROS,[.4,.85,1.3,1.75,2.2],.32,.12],flores:[[0xd8405a,0x4a7a3a,0xf0c03a,0x5a8a45,0xd98ab0],[.4,1.1],.4,.34],heladeria:[[0xf0b8c0,0xbfe0d8,0xf4ead0],[1.3],.6,.5],optica:[[0x23262a,0x7a3a2c,0x2f4f7a],[1.05,1.4,1.75],.07,.26],iluminacion:[[0xf0dcae,0xb58a3a,0xe9e2d2],[1.1,1.9],.32,.5],alfombras:[VIVOS,[.5],1.9,.6],decoracion:[[0x2f5f6a,0xe9e2d2,0xb5623a,0xc9a24a],[.9,1.5,2.1],.34,.42],persianas:[[0xf4f0e6,0xc9b08a,0x8a9294],[.6],1.9,.5]}

/** Local detrás de un vano: piso, cielo, costados y lo que vende. s0..s1 en metros de fachada, g la cota del piso.
 *  Los fondos de cada oficio están medidos para 2,7 m; en un local menos hondo se encogen, para que lo que vende se vea al pasar de lado. */
export function local(f,b,s0,s1,g,H,oficio,h,{hondo=1.7}={}){
 const W=s1-s0,e=hondo/2.7,sub={Q:(s,y,d=0)=>f.Q(s0+s,y,d*e)},k=taller(sub,b,g,2.7),Q=(s,y,d)=>f.Q(s0+s,g+y,d)
 b.face(LUZ,[Q(0,0,.02),Q(W,0,.02),Q(W,0,-hondo),Q(0,0,-hondo)],0x8d6f52,brillo(1.1))
 b.face(LUZ,[Q(0,H,-hondo),Q(W,H,-hondo),Q(W,H,0),Q(0,H,0)],0x6a5a4a,brillo(1.6))
 const pinta=oficios[oficio]??oficios.cafe,r=k.r;let fondo=null
 // La primera pieza de cada oficio es su pared del fondo: da el color de los costados. Nada asoma por encima del vano.
 k.r=(a,z,y,t,c,...q)=>{if(fondo===null){fondo=c;r(0,W,0,H,c,...q);return}if(y<H)r(a,z,y,min(t,H),c,...q)}
 pinta(k,W,h)
 for(const [s,t] of [[0,1],[W,-1]]){
  const lado=(d0,d1,y0,y1,c,l,o=0)=>{if(y0>=H)return;y1=min(y1,H);const q=[Q(s+t*o,y0,-d0),Q(s+t*o,y0,-d1),Q(s+t*o,y1,-d1),Q(s+t*o,y1,-d0)];b.face(LUZ,t>0?q:q.reverse(),c,brillo(l))}
  lado(0,hondo,0,H,oscurece(fondo,.9),1.8)
  // Repisas con mercancía, o cuadros y zócalo donde se come.
  if(['restaurante','cafe','bar'].includes(oficio)){lado(0,hondo,0,1,0x5a3a28,1.5,.012);for(let i=0;i<2;i++)lado(hondo*(.16+i*.44),hondo*(.46+i*.44),1.4,2.05,[0xe8dcc0,0x3f5a63,0xc98a3a,0x7a2f2a][(i+h+(t>0?1:0))%4],2.4,.03)}
  else if(!['galeria','cocinas','colchones','muebles'].includes(oficio)){const [col,filas,alto,ancho]=costados[oficio]??costados.tienda;for(let j=0;j<filas.length;j++){const y=filas[j];if(alto>.6)lado(.1,hondo-.05,y+alto,y+alto+.04,0x2a2622,1.4,.02);else lado(.1,hondo-.05,y-.05,y,0x7a5a3c,1.6,.02);for(let i=0,n=max(2,min(alto>.6?7:3,round(hondo/ancho)));i<n;i++){const d=.12+i*(hondo-.22)/n;lado(d,d+(hondo-.22)/n*.74,y+(alto>.6?.12*azar(i,h):0),y+alto*(alto>.6?1:.6+.4*azar(i+j*5,h)),col[(i*2+j+h)%col.length],2,.02)}}}
  else lado(hondo*.2,hondo*.8,1.2,2.1,VIVOS[(h+(t>0?3:0))%8],2.4,.03)
 }
}

// ---------- Casa del pueblo ----------
const PASO=8.6
export function cubierta(r,H,h,n=2){
 // Crujías paralelas a la calle, cada una a dos aguas; las de adentro a veces son terraza.
 const fondo=max(3,-min(...r.map(p=>p[1]))),frente=max(...r.map(p=>p[1])),N=n?max(1,round((fondo+frente)/PASO)):1,w=(fondo+frente)/N,PEND=n?.4:min(.4,3.4/w),plana=i=>i>0&&azar(h,i+40)<.36
 const y=v=>{const t=frente-v,i=min(N-1,max(0,floor(t/w-1e-6))),q=t-i*w;return plana(i)?H-.25:H+PEND*min(q,w-q)}
 return {N,w,frente,y,plana,PEND,cortes:[...Array(N*2+1)].map((_,i)=>frente-i*w/2)}
}
// Lo que asoma por encima del vecino: ladrillo a la vista con su estructura, ventanas altas con bajante, enredadera o mural.
const MURALES=[[0x2f5f6a,0x3f8f7a,0xe0a02c,0xc8503a],[0x24445a,0x7a9a5a,0xd9b04a,0xd98a6a],[0x5a3f6a,0x2f7f8f,0xe8c25a,0xd96a5a]]
function culata(k,f,id,i,vecino,{H,B,P1,pisos}){
 const {b,n}=k,L=f.L,h=floor(azar(id,60+i)*100),y0=vecino?P1+(vecino-1)*2.85+.5:max(k.suelo(f,L/2)+.1,B+.4),y1=H-.32;if(n!==2||y1-y0<1.4)return
 if(h<45){// Vigas y columnas de concreto sobre el ladrillo.
  for(let p=vecino;p<pisos;p++){const y=P1+(p-1)*2.85+.02;if(y>y0&&y<y1)f.pa(CON,0xa9a498,0,y,L,.24,.02)}const N=max(1,round(L/4.2));for(let j=0;j<=N;j++)f.pa(CON,0xa9a498,max(0,min(L-.26,j*L/N-.13)),y0,.26,y1-y0,.018)
  if(azar(id,70+i)<.6)f.pa('solid',0x3a4448,L*.62,y1-1.5,.7,.5,.025)
 }else if(h<72){for(let p=max(1,vecino);p<pisos;p++){const y=P1+(p-1)*2.85+1.25;for(const s of L>7?[L*.28,L*.68]:[L*.45])if(y>y0){f.pa(CON,0xcfc8b8,s-.52,y-.12,1.04,1,.02);f.pa('glass',0x46535a,s-.42,y,.84,.76,.035,[3,-1024,4,-1024,4,-1023,3,-1023]);f.pa('solid',0x8f8c84,s-.02,y,.04,.76,.045)}}f.pa('solid',0x8a8c8a,L*.9,y0,.1,y1-y0+.3,.09)}
 else if(h<86||L<6){// Enredadera: manchas de hoja que bajan del alero.
  for(let j=0,N=round(L*2.6);j<N;j++){const x=.4+(L-.8)*azar(id,80+j),t=y1-.1-(y1-y0-.6)*azar(id,182+j)**1.7,a=.28+.4*azar(id,81+j),e=.25+.4*azar(id,283+j),K=v=>[max(.05,min(L-.05,x+v[0]*a)),max(y0,min(y1,t+v[1]*e))];b.face('solid',[[-1,-.2],[-.1,-1.1],[1,.1],[.2,.95]].map(v=>f.Q(...K(v),.02+.01*(j%5))),[0x4a6a38,0x5a7c42,0x3f5c30,0x6a8a4c,0x48663a][j%5])}
 }else{// Mural: cerros, sol y una franja de tejido.
  const c=MURALES[id%3],q=(l,col,d)=>b.face('solid',l.map(([s,y])=>f.Q(s,y,d)),col),g=y1-y0,P=(t,e)=>[t*L,y0+e*g];q([P(.04,.02),P(.96,.02),P(.96,.98),P(.04,.98)],0xe6dcc6,.015)
  q([P(.04,.3),P(.34,.72),P(.62,.3)],c[0],.02);q([P(.4,.3),P(.68,.6),P(.96,.3)],c[1],.024);q([P(.04,.2),P(.96,.2),P(.96,.32),P(.04,.32)],c[1],.028)
  const [x,y]=P(.72,.78),R=min(L*.09,g*.13);for(let j=0;j<8;j+=2)q([[x,y],...[0,1,2].map(e=>[x+R*cos((j+e)*PI/4),y+R*sin((j+e)*PI/4)])],c[2],.02)
  for(let j=0,N=max(5,round(L/.9)),w=.92/N;j<N;j++)q([P(.04+j*w,.03),P(.04+(j+1)*w,.03),P(.04+(j+.5)*w,.19)],c[j%2?3:2],.02)
 }
}
function* casa(k,[id,,pisos,,frentes,culatas=[]],r,F0,mats){
 const {n,b}=k,h=id>>>0,[muro,zoc,mad]=PIELES[floor(azar(id,1)**1.25*PIELES.length)],ladrillo=azar(id,2)<.13,m=ladrillo?LAD:'solid',c=ladrillo?0xb0684a:muro
 const P1=3.55,H=(pisos>1?P1+(pisos-1)*2.85:3.75)+.25*azar(id,3),C=cubierta(r,H,h,n),{PEND}=C,teja=uno([0xc29480,0xb08470,0xa67c6a,0xba8c74],id,4),deLado=new Map(frentes.map(f=>[f[0],f])),libres=new Map(culatas)
 const suelo=k.suelo,B=k.fondo
 // Tejas: un paño por agua, recortado contra el contorno. El alero vuela medio metro sobre la calle.
 for(let i=0;i<C.N;i++){
  if(C.plana(i)){const q=recortar(r,-1e3,1e3,C.frente-(i+1)*C.w,C.frente-i*C.w);if(q.length>2)k.tapa(q,H-.25,'cement',0xb3aa9c);continue}
  for(const l of [0,1]){
   const v1=C.frente-(i+l*.5)*C.w,v0=v1-C.w/2,q=recortar(r,-1e3,1e3,v0,v1).filter((p,j,a)=>hypot(p[0]-a[(j+1)%a.length][0],p[1]-a[(j+1)%a.length][1])>.02);if(q.length<3)continue
   const alto=l?v=>H+PEND*(v-v0):v=>H+PEND*(v1-v)
   for(const t of k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[])){let a=t.map(j=>q[j]);if((a[1][0]-a[0][0])*(a[2][1]-a[0][1])-(a[1][1]-a[0][1])*(a[2][0]-a[0][0])>0)a=a.reverse();if(abs((a[1][0]-a[0][0])*(a[2][1]-a[0][1])-(a[1][1]-a[0][1])*(a[2][0]-a[0][0]))<.004)continue;b.face(TEJA,a.map(([u,v])=>k.P(u,v,alto(v))),teja,a.flatMap(([u,v])=>[u/1.85,(l?v-v0:v1-v)/1.1]))}
  }
 }
 yield
 for(let i=0;i<r.length;i++){
  const p=r[i],q=r[(i+1)%r.length],f=k.cara(p,q);if(f.L<.05)continue
  const dato=deLado.get(i),vecino=libres.get(i),vista=vecino!==undefined&&floor(azar(id,60+i)*100)<45,mw=vista?LAD:m,cw=vista?0xb06a4e:c
  // Remate del muro contra la cubierta.
  const y=s=>C.y(p[1]+(q[1]-p[1])*s/f.L),cs=[0,f.L,...C.cortes.filter(v=>(v-p[1])*(v-q[1])<0).map(v=>(v-p[1])/(q[1]-p[1])*f.L)].sort((a,z)=>a-z)
  // De lejos el muro va entero, del suelo a la cubierta.
  if(!n){if(f.L>2.6)for(let j=1;j<cs.length;j++){const a=cs[j-1],e=cs[j];b.face(mw,[f.Q(a,B),f.Q(e,B),f.Q(e,max(H,y(e-.001))),f.Q(a,max(H,y(a+.001)))],cw,[a/3,B/3,e/3,B/3,e/3,H/3,a/3,H/3])}continue}
  for(let j=1;j<cs.length;j++){const a=cs[j-1],e=cs[j],t=[[a,H-.3],[e,H-.3],[e,y(e-.001)],[a,y(a+.001)]].filter(([,v],z)=>z<2||v>H-.299);if(t.length>2)b.face(mw,t.map(([s,v])=>f.Q(s,v)),cw,t.flatMap(([s,v])=>[s/3,v/3]))}
  if(!dato||n<1){f.pa(mw,cw,0,B,f.L,H-.3-B);if(n)f.pa(CON,zoc,0,B,f.L,suelo(f,f.L/2)+.6-B,.03);if(vecino!==undefined)culata(k,f,id,i,vecino,{H,B,P1,pisos});continue}
  yield* frente(k,f,dato,{id,h,m,c,zoc,mad,H,P1,pisos,B,ladrillo,principal:dato===frentes[0]})
  yield
 }
}
function* frente(k,f,[,oficio,nombre,D],o){
 const {n,b}=k,{id,h,m,c,zoc,mad,H,P1,pisos,B}=o,L=f.L,clave=h^(f.L*100|0),G=s=>k.suelo(f,s),corto=D<16,vuelo=corto?.05:.16
 // Vanos del primer piso.
 const vanos=[],abierto=['restaurante','bar','cafe','heladeria','flores'].includes(oficio)&&azar(clave,5)<.75
 if(oficio&&oficio!=='alcaldia'){const N=max(1,round(L/(abierto?3.7:3.1))),w=L/N;for(let i=0;i<N;i++)vanos.push({s:i*w+(abierto?.3:.48),w:w-(abierto?.6:.96),a:abierto?2.62:2.3,t:'local'});if(N>2||!abierto&&N>1){const i=floor(azar(clave,6)*N),q=vanos[i],x=q.s+q.w/2;q.s=x-.62;q.w=1.24;q.a=2.35;q.t='puerta'}}
 else{const N=max(1,round(L/2.9)),w=L/N,puerta=floor(azar(clave,7)*N),garaje=L>8&&oficio!=='alcaldia'&&azar(clave,8)<.4?(puerta+1)%N:-1;for(let i=0;i<N;i++){const x=(i+.5)*w;vanos.push(i===puerta?{s:x-.62,w:1.24,a:2.4,t:'porton'}:i===garaje?{s:x-1.2,w:2.4,a:2.35,t:'garaje'}:{s:x-.55,w:1.1,a:1.45,y:.85,t:'ventana'})}}
 const bajo=vanos.filter(q=>q.s>.05&&q.s+q.w<L-.05&&q.w>.5).map(q=>({...q,g:G(q.s+q.w/2)})).map(q=>({...q,y:q.g+(q.y??.03)}))
 // Más de medio metro de desnivel: el vano baja su dintel para no pasar del entrepiso.
 for(const q of bajo)q.a=min(q.a,(pisos>1?P1:H-.5)-.18-q.y)
 const ok=bajo.filter(q=>q.a>1.1),arriba=pisos>1?P1+.1:H-.3
 if(n<2){f.pa(m,c,0,B,L,H-.3-B);for(const q of ok)f.pa(q.t==='local'?LUZ:'solid',q.t==='local'?0xc9995c:q.t==='ventana'?0x4a565a:mad,q.s,q.y,q.w,q.a,.03,q.t==='local'?brillo(1.6):undefined);if(oficio&&oficio!=='alcaldia')f.pa('solid',uno(TABLEROS.filter(t=>t[0]),clave,9)[0],L*.2,arriba-.75,L*.6,.5,.05);for(let p=1;p<pisos;p++)for(let i=0,N=max(1,round(L/2.8));i<N;i++)f.pa('solid',0x4a565a,(i+.5)*L/N-.5,P1+(p-1)*2.85+.75,1,1.4,.03);f.pa('solid',0x4a3328,0,H-.34,L,.1,.1);return}
 f.muro(m,c,B,arriba,ok.map(q=>[q.s,q.y,q.w,q.a]));if(pisos>1)f.pa(m,c,0,arriba,L,H-.3-arriba)
 // Zócalo pintado, por tramos entre vanos para seguir la calle.
 const lim=[0,...ok.flatMap(q=>q.t==='ventana'?[]:[q.s-.06,q.s+q.w+.06]),L]
 for(let i=0;i<lim.length;i+=2){const w=lim[i+1]-lim[i];if(w>.05)for(let j=0,N=ceil(w/4.5);j<N;j++){const s=lim[i]+w*j/N,g=G(s+w/N/2);f.pa(CON,zoc,s,B,w/N,g+.78-B,.035);b.face('solid',[f.Q(s,g+.78,.035),f.Q(s+w/N,g+.78,.035),f.Q(s+w/N,g+.78,0),f.Q(s,g+.78,0)],oscurece(zoc,1.2))}}
 yield
 const claro=azar(id,12)<.2?0xe9dfcc:mad
 for(const [j,q] of ok.entries()){
  const {s,y,w,a}=q
  // Jambas hondas: el muro de tapia tiene treinta centímetros.
  f.vano('solid',oscurece(c,.86),s,y,w,a,.28)
  if(q.t==='local'){
   f.saliente(MAD,claro,s-.09,y+a,w+.18,.14,.07);for(const x of [s-.09,s+w])f.pa(MAD,claro,x,y,.09,a,.05)
   const e={Q:(u,v,d=0)=>f.Q(u,v,d-.28)}
   local(e,b,s,s+w,y,a,oficio,(clave>>>3)+j*6)
   // Hojas plegadas a los lados si está abierto; si no, vidriera de madera con cojinetes.
   if(abierto){for(const [x,t] of [[s,1],[s+w,-1]]){const l=min(.62,w*.2);b.face(MAD,[f.Q(x,y,-.24),f.Q(x+t*l*.25,y,.1),f.Q(x+t*l*.25,y+a-.05,.1),f.Q(x,y+a-.05,-.24)],claro);}if(D>20&&w>2.2)f.pa(MAD,claro,s+.1,y+.86,0,0)}
   else{const N=max(2,round(w/.85));f.pa(MAD,claro,s,y,w,.5,-.2);for(let i=0;i<=N;i++)f.pa(MAD,claro,s+i*(w-.06)/N,y+.5,.06,a-.5,-.19);f.pa(MAD,claro,s,y+a-.62,w,.06,-.185)}
  }else if(q.t==='ventana'){
   f.vidriera(s,y,w,a,-.22,w/2,a/2,'#'+claro.toString(16).padStart(6,'0'),0x3d474a)
   f.saliente(CON,oscurece(c,.9),s-.14,y-.12,w+.28,.1,corto?.06:.14)
   // Reja volada de hierro, y por fuera los postigos en algunas.
   const d=corto?.07:.15;for(let i=0,N=round(w/.24);i<=N;i++)f.pa('solid',0x26241f,s+i*(w-.02)/N,y,.02,a,d);for(const v of [.12,.5,.88])f.pa('solid',0x26241f,s-.03,y+a*v,w+.06,.025,d+.005)
   if(azar(id,13)<.4)for(const x of [s-.46,s+w+.06])if(x>.05&&x+.4<L)f.pa(MAD,mad,x,y,.4,a,.045)
  }else if(q.t==='garaje'){f.pa(MAD,mad,s,y,w,a,-.2);for(let i=1;i<6;i++)f.pa('solid',oscurece(mad,.6),s+i*w/6,y,.025,a,-.19)}
  else{
   // Portón de tablones con clavos y aldaba, o puerta de vidrio si es negocio.
   f.saliente(MAD,claro,s-.12,y+a,w+.24,.16,.08);for(const x of [s-.12,s+w])f.pa(MAD,claro,x,y,.12,a,.06)
   if(q.t==='puerta'){local({Q:(u,v,d=0)=>f.Q(u,v,d-.28)},b,s,s+w,y,a,oficio,(clave>>>4)+3,{hondo:1.3});for(const [x,l] of [[s,.32],[s+w-.32,.32]])f.pa(MAD,claro,x,y,l,a,-.2)}
   else{f.pa(MAD,mad,s,y,w,a,-.2);f.pa('solid',oscurece(mad,.5),s+w/2-.012,y,.024,a,-.19);for(const v of [.4,1.9])for(let i=0;i<4;i++)if(v<a)f.pa('solid',0x8a7a5a,s+.14+i*(w-.32)/3,y+v,.04,.04,-.18);f.pa('solid',0xa88a4a,s+w*.6,y+1.05,.06,.16,-.17)}
  }
  if(j%2)yield
 }
 // Tablero, letras sobre el muro o las dos cosas.
 if(oficio){
  const marca=nombre&&nombre[0]==='#'?nombre.slice(1):0,t=marca?'':nombre||uno(palabraDe[oficio]??['Café'],clave,14),alcaldia=oficio==='alcaldia',[fondo,letra]=marca?[FONDOS[marca],0xe9e4d8]:alcaldia?[0,0x3f2c22]:uno(TABLEROS,clave,15),alto=max(...ok.map(q=>q.y+q.a),G(L/2)+2.4)+.24,sitio=min(alto,arriba-.62+(pisos>1?.32:0)),W=min(L-.5,max(1.9,t.length*.3+.5)),em=alcaldia?.36:.44
  if(sitio+.42<H-.32){
   if(fondo){f.saliente(MAD,fondo,L/2-W/2,sitio-.04,W,.52,vuelo-.01);for(const y of [sitio-.02,sitio+.43])f.pa('solid',letra,L/2-W/2+.05,y,W-.1,.02,vuelo)}
   if(marca)logo(f,b,marca,L/2,sitio+.02,.4,W-.3,vuelo+.006);else rotulo(f,b,t,L/2,sitio+.1,em,W-.3,fondo?vuelo+.005:.035,fondo||!(c<0x700000)?letra:0xecdcb8,2.6,{serifa:azar(clave,16)<.45,negrita:true})
   // Dos brazos con bombillo alumbran el tablero.
   for(const e of [-.3,.3]){const s=L/2+W*e,y=sitio+.66;if(y<H-.3){b.rod('solid',0x24201d,f.Q(s,y,0),f.Q(s,y+.05,vuelo+.2),.012,.012,3);b.face('warm',[f.Q(s-.05,y-.03,vuelo+.2),f.Q(s+.05,y-.03,vuelo+.2),f.Q(s+.05,y+.04,vuelo+.2),f.Q(s-.05,y+.04,vuelo+.2)],0xffffff)}}
  }
  // Bandera de hierro: el aviso perpendicular a la calle, por encima de la cabeza.
  if(D>14&&!alcaldia&&!marca&&azar(clave,17)<.24){const s=.35,y=G(s)+2.5,A=[f.Q(s,y,.12),f.Q(s,y,.92),f.Q(s,y+.5,.92),f.Q(s,y+.5,.12)];if(y+.6<H-.3){b.face('solid',A,fondo||0x3a2a20);b.rod('solid',0x24201d,f.Q(s,y+.56,0),f.Q(s,y+.56,1),.014,.014,3);const q=(t,l)=>rotulo({Q:(u,v,d)=>f.Q(s+t*.012,v,t>0?.92-u:.12+u)},b,l,.4,y+.16,.24,.7,0,letra===0x3f2c22||letra===0x6d2f26?0xecdcb8:letra,2.4);q(1,t.split(' ')[0]);q(-1,t.split(' ')[0])}}
  // Toldo de lona en uno de cada cuatro.
  if(D>17&&abierto&&azar(clave,18)<.42){const y=G(L/2)+2.75,d=1.25,col=uno([0x7a2a26,0x24453a,0xd9cdb4,0x2c4a63,0x1f2326],clave,19),a=ok[0].s-.1,e=ok.at(-1).s+ok.at(-1).w+.1;if(y+.35<H-.3)for(let i=0,N=max(2,round((e-a)/.8)),w=(e-a)/N;i<N;i++){const s=a+i*w,q=i%2?0xefe6d4:col;b.face(LUZ,[f.Q(s,y,d),f.Q(s+w,y,d),f.Q(s+w,y+.38,.04),f.Q(s,y+.38,.04)],q,[1.4,0,1.4,0,.4,0,.4,0]);b.face(LUZ,[f.Q(s,y-.17,d),f.Q(s+w,y-.17,d),f.Q(s+w,y,d),f.Q(s,y,d)],q,brillo(.6))}}
 }
 yield
 // Pisos altos: ventanas de madera; en el segundo, balcones con baranda torneada donde el andén da.
 for(let p=1;p<pisos;p++){const y=P1+(p-1)*2.85+.62,N=max(1,round(L/2.7));for(let i=0;i<N;i++){const s=(i+.5)*L/N,bal=p===1&&D>12&&azar(clave,30+i)<.45,w=1.05
  if(bal){const Y=P1+.28;f.saliente(MAD,mad,s-.85,Y-.12,1.7,.12,.62);f.vidriera(s-w/2,Y,w,2.05,.02,w/2,1,'#'+claro.toString(16).padStart(6,'0'),0x3d474a);f.pa(MAD,claro,s-.8,Y+.85,1.6,.07,.6);for(let j=0;j<=5;j++)f.pa(MAD,claro,s-.8+j*.31,Y,.05,.85,.59);for(const t of [-.8,.8])b.face(MAD,[f.Q(s+t,Y,.02),f.Q(s+t,Y,.6),f.Q(s+t,Y+.9,.6),f.Q(s+t,Y+.9,.02)],claro);if(azar(clave,50+i)<.6)for(let j=0;j<5;j++)f.pa('solid',[0xc8405a,0x4a7a3a,0xd98ab0][j%3],s-.7+j*.3,Y+.62+(j%2)*.08,.24,.26,.63)}
  else{f.pa(MAD,claro,s-w/2-.08,y-.08,w+.16,1.56,.03);f.vidriera(s-w/2,y,w,1.4,.045,w,.7,'#'+claro.toString(16).padStart(6,'0'),0x3d474a);f.pa(CON,oscurece(c,.88),s-w/2-.14,y-.16,w+.28,.09,.1)}}yield}
 // Alero: faldón de teja, tabla y canes.
 const A=min(.55,max(.18,D/10+.1)),t0=H-A*.4
 b.face(TEJA,[f.Q(-.05,t0,A),f.Q(L+.05,t0,A),f.Q(L+.05,H,0),f.Q(-.05,H,0)],0xba8c74,[0,0,L/1.85,0,L/1.85,A,0,A])
 b.face(MAD,[f.Q(0,H-.04,0),f.Q(L,H-.04,0),f.Q(L,t0-.04,A),f.Q(0,t0-.04,A)],0x5a3f2e);f.pa('solid',0x7a4a34,-.05,t0-.05,L+.1,.07,A)
 if(A>.3)for(let s=.3;s<L-.1;s+=1.4){b.face('solid',[f.Q(s,H-.32,0),f.Q(s+.1,H-.32,0),f.Q(s+.1,H-.32,A*.8),f.Q(s,H-.32,A*.8)],0x3f2a1e);b.face('solid',[f.Q(s,H-.32,0),f.Q(s,H-.32,A*.8),f.Q(s,H-.18,A*.8),f.Q(s,H-.05,0)],0x4a3226)}
}

// ---------- Local moderno ----------
function* moderno(k,[id,,pisos,,frentes],r,F0,mats){
 const {n,b}=k,h=id>>>0,[muro,bis,m]=uno(MODERNAS,id,1),P1=3.9,H=P1+(pisos-1)*2.95+(pisos>1?.7:.9),deLado=new Map(frentes.map(f=>[f[0],f])),B=k.fondo
 k.tapa(r,H-.35,'cement',0x9a978f)
 for(let i=0;i<r.length;i++){
  const f=k.cara(r[i],r[(i+1)%r.length]),dato=deLado.get(i);if(f.L<.05)continue
  f.pa(m,muro,0,P1,f.L,H-P1);if(n===2)b.face('cement',[f.Q(0,H,0),f.Q(f.L,H,0),f.Q(f.L,H,-.2),f.Q(0,H,-.2)],bis),f.pa(m,muro,0,H-.4,f.L,.4,-.2)
  if(!dato||f.L<3){f.pa(m,muro,0,B,f.L,P1-B);continue}
  const [,oficio,nombre,D]=dato,L=f.L,g=k.suelo(f,L/2),clave=h^(L*100|0),marca=nombre&&nombre[0]==='#'?nombre.slice(1):0,t=nombre||(oficio?uno(palabraDe[oficio]??['Diseño'],clave,14):0),alto=min(3.05,P1-.75-g)
  // Volumen de arriba: paño liso con ventanas anchas, o tablones de madera a un lado.
  for(let p=1;p<pisos;p++){const y=P1+(p-1)*2.95+.75,tipo=floor(azar(id,21)*3);if(n<2){f.pa('solid',0x4b5a60,.6,y,max(.4,L-1.2),1.5,.03);continue}
   if(tipo===0)f.vidriera(.5,y,L-1,1.55,.03,1.4,1.55,'#2c2e30',0x44525a);else{const N=max(1,round(L/3.2)),w=L/N;for(let j=0;j<N;j++){f.vidriera(j*w+.5,y-(tipo>1?.5:0),w-1,tipo>1?2.1:1.5,.03,1.2,2.2,tipo>1?'#e6e2d8':'#2c2e30',0x44525a);if(tipo>1)f.saliente(CON,bis,j*w+.4,y-.68,w-.8,.12,.16)}}
   if(azar(id,22)<.4){const w=min(2.2,L*.24);for(let j=0;j<w/.16;j++)f.pa('solid',j%2?0x8a6242:0x9c7350,j*.16+.05,P1+.05,.14,H-P1-.5,.05)}yield}
  if(!oficio){f.pa(m,muro,0,B,L,P1-B);if(n){const N=max(1,round(L/3.9)),w=L/N,q=floor(azar(id,31)*N);for(let j=0;j<N;j++){const s=k.suelo(f,(j+.5)*w);if(j===q)f.pa(MAD,bis,(j+.5)*w-1.25,s,2.5,2.4,.04);else if(j===(q+1)%N)f.pa('solid',0x3a2c22,(j+.5)*w-.55,s,1.1,2.3,.04),f.pa('solid',bis,(j+.5)*w-.75,s+2.42,1.5,.12,.4);else{f.vidriera((j+.5)*w-1,s+.85,2,1.4,.04,1,1.4,'#d9d6cd',0x44525a);if(n===2)f.pa(CON,bis,(j+.5)*w-1.1,s+.72,2.2,.1,.1)}}}continue}
  const a=.35,e=L-.35,[fondo,letra]=uno(TABLEROS1,clave,15)
  if(n<2){f.pa(m,muro,0,B,L,P1-B);f.pa(LUZ,0xcbb694,a,g+.05,e-a,alto,.03,brillo(1.7));f.pa('solid',fondo||bis,a,g+alto+.15,e-a,.6,.06);continue}
  f.muro(m,muro,B,P1,[[a,g+.03,e-a,alto]])
  const N=max(1,round((e-a)/6)),W=(e-a)/N;for(let j=0;j<N;j++)local(f,b,a+j*W+.03,a+(j+1)*W-.03,g+.03,alto,oficio,(clave>>>3)+j*7,{hondo:2.7})
  // Perfiles negros o de aluminio y la puerta de vidrio.
  const per=azar(id,24)<.6?0x1f2123:0xb9bcbd,M=max(2,round((e-a)/1.7));for(let j=0;j<=M;j++)f.pa('solid',per,a+j*(e-a-.06)/M,g+.03,.06,alto,-.03);f.pa('solid',per,a,g+.03,e-a,.12,-.03);f.pa('solid',per,a,g+alto-.6,e-a,.06,-.03);const q=a+floor(M/2)*(e-a)/M;for(const s of [.75,.9])f.pa('steel',0xd8dada,q+s*(e-a)/M/1.7*1.0,g+.85,.035,.9,.03)
  yield
  const w=min(e-a,max(2.4,t.length*.42+.8)),y=g+alto+.16
  if(marca){f.saliente('solid',FONDOS[marca],L/2-w/2,y,w,.68,.12);logo(f,b,marca,L/2,y+.09,.5,w-.4,.13)}else if(fondo){f.saliente('solid',fondo,L/2-w/2,y,w,.62,.12);rotulo(f,b,t,L/2,y+.14,.5,w-.4,.13,letra,3.2)}else rotulo(f,b,t,L/2,y+.12,.56,w-.2,.05,m===CON&&muro<0x606060?0xf0eee8:letra,3.2)
  if(azar(id,25)<.45&&D>16){const c=uno([0x1f2123,0x7a1f26,0xd9d4c8],id,26),d=1.1;b.face('solid',[f.Q(a,g+alto,d),f.Q(e,g+alto,d),f.Q(e,g+alto+.12,0),f.Q(a,g+alto+.12,0)],c);f.pa('solid',c,a,g+alto-.1,e-a,.1,d)}
  yield
 }
}

export function* dibujar(b,t,n,d,altura,T,mats){
 const mias=deId.get(t.id);if(!mias)return
 materiales(T,mats)
 for(const p of d[1]??[]){
  const ficha=mias.get(p[0]);if(!ficha)continue
  const [,estilo,,anillo,frentes]=ficha,r=anillo.map(q=>[q[0]/10,q[1]/10]),i=frentes[0][0],A=r[i],Z=r[(i+1)%r.length]
  // u sigue la fachada principal y v sale hacia la calle: adentro, v es negativo.
  const m=marco(...A,Z[0]-A[0],Z[1]-A[1]),cotas=r.map(q=>altura(...q)),base=max(...cotas)
  const k=piezas(b,altura,T,n,m,base);k.fondo=min(...cotas)-base-.5;k.T=T
  k.suelo=(f,s)=>{const [x,,z]=f.Q(s,0,.3);return altura(x,z)-base+.17}
  yield* (estilo?moderno:casa)(k,ficha,r.map(m.local),i,mats)
  yield
 }
}
