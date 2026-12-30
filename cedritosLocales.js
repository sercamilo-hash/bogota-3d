// Locales de Cedritos: vitrina, puerta, tablero y terraza de cada negocio de la 140, la 147, la Carrera 11, la 12 y la Séptima.
// Todo son caras de color sobre la fachada, sin láminas ni materiales nuevos; de media distancia queda el vidrio y el tablero.
// Lo que se ve adentro va con lo que dice el aviso. Las letras salen de calle63Marcas.js y zonaTMarcas.js.
//   k={b,n,P(s,y,o),Q(s,y,o)}: s crece hacia la izquierda de quien mira, o sale hacia la calle; P mide desde el piso de la casa y
//   Q desde el terreno; seto(puntos,uv,luz), si viene, viste las matas con la piel de seto. Lo usan cedritosComercio.js (casas y edificios de la receta) y cedritos.js (centros comerciales).
import {letras,bajas,mover,marcas} from './calle63Marcas.js'
import {caras} from './zonaTMarcas.js'
import './calle53Marcas.js' // suma sus marcas a las de la 63
const {min,max,floor,round,cos,sin,PI,hypot}=Math
export const azar=(a,k)=>{const h=Math.imul(a^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
const N='#efece4',NEGRO='#1f2124'
// ---------- Letras ----------
const hechas=new Map()
const girar=p=>p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-b*c},0)<0?[...p].reverse():p
/** Una línea de texto: ancho y caras de cuatro puntos, desde x=0 y con la mayúscula de alto 1. */
export function trazar(t,{g=.17,aire=.2,ancho=1,suave=false}={}){
 const clave=[t,g,aire,ancho,suave].join();if(hechas.has(clave))return hechas.get(clave)
 const q=[];let x=0
 for(const letra of t.normalize('NFC')){
  if(letra===' '){x+=.46;continue}
  const [c,tilde]=[...letra.normalize('NFD')],chica=suave&&c>='a'&&c<='z',l=chica?'vxjq'.includes(c)?mover(letras(c.toUpperCase(),{g:g/.68,ancho,color:0}),0,0,.68):bajas(c,{g,color:0}):letras(c.toUpperCase(),{g,ancho,color:0})
  let a=1e9,b=-1e9;for(const [,,p] of l)for(const [u] of p){a=min(a,u);b=max(b,u)}
  const en=x+g/2-a,m=x+g/2+(b-a)/2,h=chica?.86:1.14
  for(const [,p] of l.flatMap(caras))q.push(girar(p.map(([u,v])=>[u+en,v])))
  if(tilde==='\u0301')q.push(girar([[m-.08,h],[m+.08,h],[m+.24,h+.22],[m+.04,h+.22]]));else if(tilde)q.push(girar([[m-.24,h],[m+.24,h+.06],[m+.24,h+.2],[m-.24,h+.14]]))
  x+=b-a+g+aire
 }
 const o={ancho:x-aire,q};hechas.set(clave,o);return o
}
// ---------- Herramientas ----------
export function taller(k,o=0){
 const {b,P}=k,t={k,o,
  r(s0,s1,y0,y1,c,d=0,m='solid'){if(s1-s0>.01&&y1>y0)b.face(m,[P(s0,y0,o+d),P(s0,y1,o+d),P(s1,y1,o+d),P(s1,y0,o+d)],c)},
  p(q,c,d=0){const a=q.reduce((s,[x,y],i)=>{const [X,Y]=q[(i+1)%q.length];return s+x*Y-X*y},0);b.face('solid',(a>0?[...q].reverse():q).map(([s,y])=>P(s,y,o+d)),c)},
  ovalo(s,y,a,e,c,d=0){if(a<.08&&e<.1){t.p([[s-a,y-e*.55],[s+a*.55,y-e],[s+a,y+e*.55],[s-a*.55,y+e]],c,d);return}const v=i=>[s+a*cos(i*PI/4+PI/8),y+e*sin(i*PI/4+PI/8)];t.p([v(0),v(1),v(2),v(3)],c,d);t.p([v(3),v(4),v(7),v(0)],c,d);t.p([v(4),v(5),v(6),v(7)],c,d)}}
 return t
}
// Volumen de cuatro lados apoyado en el terreno: s y o son su centro.
export function cajon({b,Q},s,o,w,l,y0,y1,c,tapa=c,piel=null){
 const v=[[s-w/2,o-l/2],[s-w/2,o+l/2],[s+w/2,o+l/2],[s+w/2,o-l/2]]
 for(let i=0;i<4;i++){const [a,d]=[v[i],v[(i+1)%4]];const q=[Q(d[0],y1,d[1]),Q(a[0],y1,a[1]),Q(a[0],y0,a[1]),Q(d[0],y0,d[1])],g=i%2?w:l;if(piel)piel(q,[0,y1,g,y1,g,y0,0,y0],.8);else b.face('solid',q,c)}
 const q=v.map(([x,z])=>Q(x,y1,z)).reverse();if(piel)piel(q,[0,0,0,l,w,l,w,0],1);else b.face('solid',q,tapa)
}
export function sombrilla({b,Q},s,o,c,r=1.25){
 const v=Array.from({length:6},(_,i)=>[s+r*cos(i*PI/3),o+r*sin(i*PI/3)]),y=2.15
 for(let i=0;i<6;i++){const [a,d]=[v[i],v[(i+1)%6]],q=[Q(a[0],y,a[1]),Q(d[0],y,d[1]),Q(s,y+.52,o)];b.face('solid',q,i%2?c:N);b.face('solid',[...q].reverse(),'#8d877c')}
 cajon({b,Q},s,o,.06,.06,.15,y+.45,'#6b5a48')
}
export function mesa(k,s,o,c='#6b4a30'){
 cajon(k,s,o,.72,.72,.88,.93,c);cajon(k,s,o,.08,.08,.17,.88,'#2c2e30')
 for(const d of [-.62,.62]){cajon(k,s+d,o,.4,.42,.6,.65,'#33363a');cajon(k,s+d,o,.34,.36,.17,.6,'#26282b');cajon(k,s+d*1.3,o,.05,.42,.62,1.05,'#33363a')}
}
export function matera(k,s,o,w,l,h=.62,verde='#5f7a48',caja='#3a3c3e'){cajon(k,s,o,w,l,.1,h,caja,'#3b2f26');if(k.n===2)cajon(k,s,o,w-.12,l-.1,h-.02,h+.42,verde,'#738f57',k.seto)}
/** Terraza de un restaurante sobre la franja dura del frente, de s0 a s1: materas en el borde, mesas y sombrillas. o: fondo libre. */
export function terraza(k,s0,s1,o,semilla,choca){
 const w=s1-s0,f=min(o-.35,3.4);if(f<2.2||w<3.2)return
 const c=['#8f3b32','#2f4a3c','#3a3c40','#c08a3c'][floor(azar(semilla,91)*4)],m=max(1,floor((w-.6)/2.7)),g=(w-.4)/m
 k.b.face('solid',[k.Q(s0,.285,f),k.Q(s0,.285,.05),k.Q(s1,.285,.05),k.Q(s1,.285,f)],'#8a6a4c')
 for(let i=0;i<m;i++){const s=s0+.2+(i+.5)*g;mesa(k,s,f*.5,['#7a5638','#5c4030'][i%2]);choca?.(s-.8,s+.8,f*.5-.36,f*.5+.36);if(i%2===0||m<2)sombrilla(k,s,f*.5,c)}
 // Las materas cierran el frente y dejan un paso en el medio.
 const paso=1.3,l=(w-paso)/2;for(const s of [s0+l/2,s1-l/2]){matera(k,s,f-.18,l-.1,.36);choca?.(s-l/2+.05,s+l/2-.05,f-.36,f)}
}
// ---------- Lo que se ve adentro. s0..s1 es el vano, y su piso; mide 2,3 m de alto ----------
const FRASCO=['#ffffff','#dfe8ea','#3f9a6a','#2f6fae','#ffffff','#d85a4a','#e8c94a'],PAN=['#c98a3e','#b9742f','#d9a35a','#a8662c'],LIBRO=['#c2473c','#2f6fae','#e0bd4a','#3f8a62','#7a4f94','#ece7da','#22456f'],TELA=['#b9c4c9','#8f3b42','#2f4a66','#d8c7a6','#4a4d50','#7f9a86']
const pared=(t,s0,s1,y,c)=>t.r(s0,s1,y,y+2.3,c)
const estantes=(t,s0,s1,y,m,paso,ancho,alto,cs,g,c='#a9a49a')=>{for(let j=0;j<m;j++){const h=y+.95+j*(1.2/m);t.r(s0,s1,h-.035,h,c,.004);for(let i=0,n=floor((s1-s0-.1)/paso);i<n;i++){const a=s0+.06+i*paso;t.r(a,a+ancho,h,h+alto*(.7+((i*5+j*3+g)%4)*.1),cs[(i*3+j*2+g)%cs.length],.008)}}}
const lamparas=(t,s0,s1,y,c='#2a2622')=>{for(let i=0,n=max(1,round((s1-s0)/1.3));i<n;i++){const s=s0+(s1-s0)*(i+.5)/n;t.r(s-.012,s+.012,y+1.9,y+2.3,'#1c1b1a',.01);t.p([[s-.07,y+1.92],[s+.07,y+1.92],[s+.17,y+1.74],[s-.17,y+1.74]],c,.012);t.r(s-.12,s+.12,y+1.7,y+1.74,'#ffe3a8',.013,'warm')}}
const sentados=(t,s0,s1,y,c)=>{for(let i=0,n=max(1,floor((s1-s0)/1.5));i<n;i++){const s=s0+(s1-s0)*(i+.5)/n;t.r(s-.36,s+.36,y+.72,y+.77,c,.016);t.r(s-.03,s+.03,y,y+.72,'#24262a',.014);for(const d of [-.55,.55]){t.r(s+d-.17,s+d+.17,y+.42,y+.48,'#2b2723',.015);t.r(s+d*1.28-.03,s+d*1.28+.03,y,y+.92,'#2b2723',.015)}}}
const mostrador=(t,s0,s1,y,h,c,tapa)=>{t.r(s0,s1,y,y+h,c,.018);t.r(s0,s1,y+h,y+h+.05,tapa,.022)}
const V={
 cafe(t,s0,s1,y,g){const m=(s0+s1)/2;pared(t,s0,s1,y,'#5a4030');t.r(s0,s1,y+1.05,y+1.72,'#2b2a29',.004);for(let i=0;i<3;i++)for(let j=0;j<4;j++)t.r(m-1+i*.7,m-1+i*.7+.45-(i+j)%3*.09,y+1.18+j*.12,y+1.22+j*.12,N,.008);lamparas(t,s0,s1,y);mostrador(t,m,s1,y,.98,'#8a6040','#d9d2c4');t.r(s1-.95,s1-.4,y+1.03,y+1.38,'#b9bcbe',.024);sentados(t,s0,m,y,'#a87a4c')},
 restaurante(t,s0,s1,y,g){pared(t,s0,s1,y,['#6b4d3a','#3f4a42','#7c5a46'][g%3]);for(let i=0,n=max(1,floor((s1-s0)/1.6));i<n;i++){const s=s0+(s1-s0)*(i+.5)/n;t.r(s-.3,s+.3,y+1.15,y+1.62,'#d9cdb4',.004);t.r(s-.24,s+.24,y+1.21,y+1.56,['#a5573c','#4f7a5c','#c69a4a'][(i+g)%3],.008)}lamparas(t,s0,s1,y,'#a8743c');sentados(t,s0,s1,y,'#c39a68');for(const s of [s0+.22,s1-.22]){t.r(s-.13,s+.13,y,y+.34,'#c9c2b4',.02);t.ovalo(s,y+.72,.2,.4,'#4f7a45',.018)}},
 rapida(t,s0,s1,y,g){pared(t,s0,s1,y,'#e9e0d0');for(let i=0,n=max(2,floor((s1-s0)/.95));i<n;i++){const a=s0+.1+i*(s1-s0-.2)/n,e=a+(s1-s0-.2)/n-.06;t.r(a,e,y+1.5,y+2.08,'#2a2725',.004);t.ovalo((a+e)/2,y+1.83,.2,.13,['#c97a36','#b5482f','#e0b44c'][(i+g)%3],.008);t.r(a+.12,e-.12,y+1.57,y+1.61,N,.008)}mostrador(t,s0+.1,s1-.1,y,1.02,['#b5342c','#2f3a3c','#c97a2c'][g%3],'#e6e2d8');for(const s of [s0+.6,s1-.6])t.r(s-.17,s+.17,y+1.07,y+1.34,'#2b2d30',.026)},
 panaderia(t,s0,s1,y,g){const w=s1-s0;pared(t,s0,s1,y,'#6a4a32');for(let j=0;j<3;j++){const h=y+1.12+j*.36;t.r(s0+.08,s1-.08,h-.04,h,'#a67a48',.004);for(let i=0,n=floor(w/.36);i<n;i++)t.ovalo(s0+.24+i*(w-.48)/max(1,n-1),h+.08,.13,.08,PAN[(i+j*2+g)%4],.008)}t.r(s0,s1,y+.44,y+.94,'#c4d6da',.014);for(let i=0,n=floor(w/.34);i<n;i++)t.ovalo(s0+.2+i*.34,y+.6,.11,.07,PAN[(i+g)%4],.02);t.r(s0,s1,y,y+.44,'#e9e2d2',.016);t.r(s0,s1,y+.94,y+.99,'#c9ccce',.022);t.r(s0+.1,s1-.1,y+2.14,y+2.19,'#fff0c4',.006,'warm')},
 drogueria(t,s0,s1,y,g){pared(t,s0,s1,y,'#edf1ef');estantes(t,s0+.05,s1-.05,y,4,.26,.2,.24,FRASCO,g,'#b9c4c2');mostrador(t,s0,s1,y,.86,'#f4f6f4','#cfd6d4');t.r(s0,s1,y+.58,y+.7,'#2f9a62',.02);t.r(s0+.1,s1-.1,y+2.18,y+2.23,'#f4fbff',.006,'warm')},
 mercado(t,s0,s1,y,g){pared(t,s0,s1,y,'#e6e4da');estantes(t,s0+.05,s1-.05,y,3,.23,.19,.32,LIBRO,g);const w=s1-s0,n=max(2,round(w/.6)),e=w/n;for(let i=0;i<n;i++){t.r(s0+i*e+.02,s0+(i+1)*e-.02,y+.1,y+.5,'#8a6844',.014);for(let j=0;j<3;j++)t.ovalo(s0+(i+.2+j*.3)*e,y+.56,e*.17,.12,['#d9772c','#c23a30','#e3c33c','#6f9a3e','#8a4a7a'][(i+g)%5],.018)}t.r(s0+.1,s1-.1,y+2.18,y+2.23,'#f4fbff',.006,'warm')},
 peluqueria(t,s0,s1,y,g){const w=s1-s0,n=max(1,floor(w/1.05));pared(t,s0,s1,y,g%2?'#3a3c40':'#e9e2de');for(let i=0;i<n;i++){const s=s0+w*(i+.5)/n;t.ovalo(s,y+1.55,.31,.46,'#c79a4a',.004);t.ovalo(s,y+1.55,.27,.42,'#bcd3da',.008);t.r(s-.4,s+.4,y+.94,y+.99,'#8a6a4a',.01);t.r(s-.21,s+.21,y+.44,y+.98,NEGRO,.014);t.r(s-.27,s+.27,y+.38,y+.5,g%2?'#a8423a':'#2b2d30',.018);t.r(s-.04,s+.04,y+.06,y+.38,'#b9bcbd',.014)}},
 banco(t,s0,s1,y,g){pared(t,s0,s1,y,'#dfe4e6');t.r(s0,s1,y+.95,y+1.38,'#c3ccd0',.004);const c=s1-.7;t.r(c-.42,c+.42,y+.1,y+1.95,'#4a5560',.012);t.r(c-.28,c+.28,y+1.15,y+1.6,'#8fc4de',.016);t.r(c-.3,c+.3,y+.85,y+1,'#c9ced2',.018);mostrador(t,s0+.2,max(s0+.6,c-.8),y,1,'#b9a58a','#eceae4')},
 moda(t,s0,s1,y,g){pared(t,s0,s1,y,['#e8e2d6','#d9d4cc','#33343a'][g%3]);const w=s1-s0;t.r(s0+w*.45,s1-.12,y+1.58,y+1.62,'#6a6d70',.006);for(let i=0,n=floor(w*.5/.17);i<n;i++){const s=s0+w*.47+i*.17;t.p([[s-.05,y+1.57],[s+.09,y+1.57],[s+.12,y+.78],[s-.08,y+.78]],TELA[(i*2+g)%6],.008+.002*(i%2))}for(const [i,s] of [s0+.42,s0+1.02].entries())if(s<s0+w*.45){t.ovalo(s,y+1.76,.08,.11,'#d5c3ae',.016);t.p([[s-.2,y+1.58],[s+.2,y+1.58],[s+.15,y+1],[s-.15,y+1]],TELA[(g+i*2+1)%6],.016);t.p([[s-.16,y+1],[s+.16,y+1],[s+.22,y+.4],[s-.22,y+.4]],TELA[(g+i)%6],.016);t.r(s-.03,s+.03,y+.15,y+.4,'#d5c3ae',.014)}t.r(s0,s1,y,y+.15,'#8a8478',.012);t.r(s0+.1,s1-.1,y+2.18,y+2.23,'#fff6e0',.006,'warm')},
 calzado(t,s0,s1,y,g){pared(t,s0,s1,y,'#d8d2c6');for(let j=0;j<5;j++){const h=y+.5+j*.33;t.r(s0+.08,s1-.08,h-.03,h,'#8a7a66',.004);for(let i=0,n=floor((s1-s0-.2)/.42);i<n;i++){const a=s0+.14+i*.42,c=['#2b2a29','#8a4f30','#e6e2da','#a83a34','#3a5470'][(i*2+j+g)%5];t.r(a-.01,a+.28,h,h+.022,'#efece4',.008);t.p([[a,h+.02],[a+.27,h+.02],[a+.25,h+.065],[a+.13,h+.11]],c,.009);t.p([[a,h+.02],[a+.13,h+.11],[a+.09,h+.13],[a,h+.13]],c,.009)}}},
 lavanderia(t,s0,s1,y,g){const w=s1-s0,n=max(1,floor(w/.85));pared(t,s0,s1,y,'#dfe9ec');for(let i=0;i<n;i++){const s=s0+w*(i+.5)/n;t.r(s-.36,s+.36,y+.05,y+.98,'#f3f5f5',.006);t.ovalo(s,y+.5,.26,.26,'#8a9498',.012);t.ovalo(s,y+.5,.2,.2,'#3f5a66',.016);t.r(s-.3,s+.3,y+.85,y+.92,'#4f8ab0',.012)}t.r(s0+.1,s1-.1,y+2.02,y+2.05,'#7a8084',.004);for(let i=0,m=floor(w/.24);i<m;i++){const s=s0+.2+i*.24;t.p([[s-.05,y+2],[s+.05,y+2],[s+.1,y+1.2],[s-.1,y+1.2]],['#ffffff','#a9c4d6','#e8e2d2','#3f5068'][(i+g)%4],.008)}},
 mascotas(t,s0,s1,y,g){pared(t,s0,s1,y,'#e9e4d2');estantes(t,s0+.05,s1-.05,y,3,.34,.29,.32,['#c2473c','#e0a63a','#2f6fae','#3f8a62','#7a5a94'],g);const m=(s0+s1)/2;mostrador(t,s0,s1,y,.8,'#4f9aa0','#eceae4');t.ovalo(m,y+.34,.15,.12,N,.024);for(const [a,h] of [[-.17,.5],[-.06,.58],[.06,.58],[.17,.5]])t.ovalo(m+a,y+h,.05,.065,N,.024)},
 optica(t,s0,s1,y,g){pared(t,s0,s1,y,'#f0f2f2');for(let j=0;j<4;j++){const h=y+1+j*.29,w=s1-s0;t.r(s0+.1,s1-.1,h-.1,h-.08,'#aeb8bc',.004);for(let i=0,n=floor(w/.44);i<n;i++){const s=s0+.27+i*(w-.54)/max(1,n-1),c=['#23262a','#7a3a2c','#2f4f7a'][(i+j+g)%3];for(const e of [-.065,.065])t.ovalo(s+e,h,.052,.036,c,.008);t.r(s-.02,s+.02,h,h+.012,c,.01)}}mostrador(t,s0,s1,y,.84,'#c9d6da','#ffffff')},
 salud(t,s0,s1,y,g){pared(t,s0,s1,y,'#e4ecec');t.r(s0,s1,y+.6,y+1.5,'#c6d8da',.004);const m=(s0+s1)/2;mostrador(t,m-.2,s1-.3,y,1.05,'#f6f7f6','#9ab9bc');t.r(m+.2,m+.62,y+1.1,y+1.38,'#33383c',.024);for(const s of [s0+.45,s0+.95]){t.r(s-.2,s+.2,y+.4,y+.48,'#5a8a90',.016);t.r(s-.2,s+.2,y+.48,y+.9,'#6b9aa0',.012);t.r(s-.17,s-.14,y,y+.4,'#8a9094',.014);t.r(s+.14,s+.17,y,y+.4,'#8a9094',.014)}t.r(s0+.1,s1-.1,y+2.18,y+2.23,'#f4fbff',.006,'warm')},
 gimnasio(t,s0,s1,y,g){pared(t,s0,s1,y,'#2a2c30');t.r(s0,s1,y+1.75,y+1.83,'#e08a2c',.004);for(let i=0,n=max(1,floor((s1-s0)/1.1));i<n;i++){const s=s0+(s1-s0)*(i+.5)/n;t.p([[s-.42,y+.12],[s+.4,y+.12],[s+.4,y+.22],[s-.42,y+.22]],'#5a5e63',.01);t.p([[s+.26,y+.2],[s+.34,y+.2],[s+.42,y+1.2],[s+.34,y+1.2]],'#8a8f94',.012);t.r(s+.2,s+.46,y+1.2,y+1.42,'#7fc0dc',.016)}t.r(s0+.1,s1-.1,y+2.18,y+2.23,'#f4fbff',.006,'warm')},
 ferreteria(t,s0,s1,y,g){pared(t,s0,s1,y,'#c9b48c');for(let j=0;j<3;j++)for(let i=0,n=floor((s1-s0-.2)/.3);i<n;i++){const s=s0+.24+i*.3,h=y+1.12+j*.36,c=['#b5342c','#3a3d40','#d8a53a','#2f6fae'][(i+j*2+g)%4];if((i+j)%2){t.r(s-.02,s+.02,h-.12,h+.12,'#7a5a3a',.006);t.r(s-.08,s+.08,h+.08,h+.15,c,.008)}else{t.r(s-.09,s+.09,h+.02,h+.13,c,.006);t.r(s-.03,s+.03,h-.12,h+.02,c,.006)}}for(let i=0,n=floor((s1-s0)/.32);i<n;i++)t.r(s0+.06+i*.32,s0+.32+i*.32,y+.05,y+.42+(i*3+g)%3*.1,['#e8e6e0','#c2473c','#e0bd4a','#4f7fae'][(i+g)%4],.012)},
 tecnologia(t,s0,s1,y,g){pared(t,s0,s1,y,'#eef1f2');for(let j=0;j<2;j++)for(let i=0,n=max(1,floor((s1-s0)/.9));i<n;i++){const s=s0+(s1-s0)*(i+.5)/n,h=y+1.12+j*.52;t.r(s-.36,s+.36,h,h+.42,'#17191b',.006);t.r(s-.33,s+.33,h+.03,h+.39,['#5fa8d8','#8a6fc0','#58b09a','#d88a5a'][(i+j+g)%4],.01)}mostrador(t,s0,s1,y,.86,'#dfe3e5','#ffffff');for(let i=0,n=floor((s1-s0)/.3);i<n;i++)t.r(s0+.12+i*.3,s0+.24+i*.3,y+.93,y+1.06,'#22252a',.026)},
 bar(t,s0,s1,y,g){pared(t,s0,s1,y,'#26211e');for(let j=0;j<3;j++){const h=y+1.12+j*.34;t.r(s0+.15,s1-.15,h-.04,h,'#e0a04a',.004,'warm');for(let i=0,n=floor((s1-s0-.4)/.2);i<n;i++){const s=s0+.24+i*.2;t.r(s,s+.08,h,h+.18,['#7a4a24','#3f6a4a','#c9a25a','#5a2f2a'][(i*3+j+g)%4],.008);t.r(s+.025,s+.055,h+.18,h+.26,'#c9b48a',.008)}}mostrador(t,s0+.1,s1-.1,y,1.02,'#4a3324','#a87a4c');for(let i=0,n=floor((s1-s0)/.8);i<n;i++){const s=s0+.5+i*.8;t.r(s-.14,s+.14,y+.7,y+.76,'#8a3f30',.03);t.r(s-.02,s+.02,y,y+.7,'#9a9c9e',.028)}},
 papeleria(t,s0,s1,y,g){pared(t,s0,s1,y,'#efe8d6');estantes(t,s0+.05,s1-.05,y,3,.16,.125,.32,LIBRO,g,'#9a7a52');mostrador(t,s0,s1,y,.88,'#d9d2bd','#8a6a4a');t.r(s0+.2,s0+.95,y+.93,y+1.2,'#c9ccce',.026)},
 licores(t,s0,s1,y,g){pared(t,s0,s1,y,'#4a3428');for(let j=0;j<4;j++){const h=y+.95+j*.31;t.r(s0+.06,s1-.06,h-.035,h,'#8a6242',.004);for(let i=0,n=floor((s1-s0-.2)/.19);i<n;i++){const s=s0+.12+i*.19,c=['#2f4a30','#7a3a24','#d9b45a','#e6e0d0','#4a1f2a'][(i*2+j+g)%5];t.r(s,s+.085,h,h+.16,c,.008);t.r(s+.028,s+.057,h+.16,h+.24,c,.008)}}mostrador(t,s0,s1,y,.84,'#2b2723','#a87a4c')},
 heladeria(t,s0,s1,y,g){const w=s1-s0;pared(t,s0,s1,y,['#f0d9da','#d9ecea','#f3e8cc'][g%3]);for(let i=0,n=max(2,floor(w/.55));i<n;i++){const s=s0+w*(i+.5)/n;t.p([[s-.09,y+1.62],[s+.09,y+1.62],[s+.01,y+1.24],[s-.01,y+1.24]],'#c98f4a',.006);t.ovalo(s,y+1.72,.13,.13,['#c9667a','#f0e6cc','#7a4a30','#8fc0a0'][(i+g)%4],.008)}t.r(s0+.1,s1-.1,y+.52,y+1.02,'#c4dade',.014);for(let i=0,n=floor((w-.2)/.3);i<n;i++)t.r(s0+.14+i*.3,s0+.4+i*.3,y+.6,y+.74,['#e58a9a','#f3e6b0','#8a5638','#a4cfae','#e8a860'][(i+g)%5],.02);t.r(s0+.1,s1-.1,y,y+.52,'#f4f2ec',.016)},
 carnes(t,s0,s1,y,g){const w=s1-s0;pared(t,s0,s1,y,'#f1efe8');t.r(s0+.06,s1-.06,y+2,y+2.04,'#9a9c9e',.004);for(let i=0,n=floor((w-.3)/.42);i<n;i++){const s=s0+.36+i*.42;t.p([[s-.1,y+1.98],[s+.1,y+1.98],[s+.15,y+1.3],[s-.13,y+1.24]],['#a8423a','#c9665a','#8f3630'][(i+g)%3],.008);t.r(s-.03,s+.05,y+1.4,y+1.9,'#ecd8c4',.012)}t.r(s0,s1,y+.42,y+1.02,'#c4dade',.014);for(let i=0,n=floor((w-.1)/.36);i<n;i++)t.r(s0+.08+i*.36,s0+.38+i*.36,y+.52,y+.76,['#b5473c','#d98a80','#8f3630','#e0b0a0'][(i+g)%4],.018);t.r(s0,s1,y,y+.42,'#f4f3ee',.016);t.r(s0,s1,y+.3,y+.38,'#b5342c',.02)},
 flores(t,s0,s1,y,g){const w=s1-s0;pared(t,s0,s1,y,'#3f4f40');for(let j=0;j<3;j++)for(let i=0,n=floor(w/.5);i<n;i++){const s=s0+.28+i*.5,h=y+.1+j*.52;t.p([[s-.12,h],[s+.12,h],[s+.16,h+.26],[s-.16,h+.26]],['#8a9498','#b98a5a','#4f7f8a'][(i+j)%3],.02-.004*j);t.ovalo(s,h+.38,.18,.14,'#4a7a3c',.021-.004*j);for(const [a,e] of [[-.09,.42],[.02,.48],[.1,.4]])t.ovalo(s+a,h+e,.062,.062,['#d8415a','#f0c93c','#f2ece4','#a85ab0','#ee8a3c'][(i*2+j+g)%5],.024-.004*j)}},
 envios(t,s0,s1,y,g){pared(t,s0,s1,y,'#e6e2da');for(let j=0;j<3;j++)for(let i=0,n=floor((s1-s0-.3)/.5);i<n;i++)if((i*3+j+g)%4){const a=s0+.2+i*.5;t.r(a,a+.42,y+1.08+j*.36,y+1.36+j*.36,['#b98a58','#c99c68','#a87a4a'][(i+j)%3],.006);t.r(a+.18,a+.24,y+1.08+j*.36,y+1.36+j*.36,'#dfc79a',.009)}mostrador(t,s0,s1,y,.98,'#d9d4c8','#8a8478')},
 oficina(t,s0,s1,y,g){pared(t,s0,s1,y,['#8fa0a2','#b7a68c','#7d8a7c'][g%3]);for(let i=0,n=max(1,floor((s1-s0)/.75));i<n;i++){const s=s0+(s1-s0)*(i+.5)/n;t.r(s-.28,s+.28,y+1.05,y+1.45,'#ffffff',.006);t.r(s-.25,s+.25,y+1.18,y+1.42,['#9ab4c0','#c0a98a','#8fa58a'][(i+g)%3],.01);t.r(s-.28,s+.28,y+1.55,y+1.92,'#ffffff',.006);t.r(s-.25,s+.25,y+1.66,y+1.89,['#a8b8a0','#9aa8c0','#c9b49a'][(i+g)%3],.01)}mostrador(t,s0+.3,s1-.3,y,.76,'#8a6a4c','#c9b494')},
 juguetes(t,s0,s1,y,g){pared(t,s0,s1,y,'#f2e2b8');estantes(t,s0+.05,s1-.05,y,4,.32,.26,.26,['#d8443c','#2f6fae','#e8c23c','#3f9a6a','#c0609a'],g,'#c98f4a');for(let i=0,n=floor((s1-s0)/.6);i<n;i++)t.ovalo(s0+.4+i*.6,y+.32,.2,.2,['#d8443c','#3f9a6a','#2f6fae'][(i+g)%3],.014)}
}
export const interiores=Object.keys(V)
// ---------- Marcas y tableros ----------
const M=(k,fondo)=>({fondo,caras:()=>marcas[k].flatMap((c,i)=>caras(c).map(q=>[...q,i*.25]))}) // cada trazo, un pelo delante del anterior
const T=(t,fondo,letra,o={})=>({t,fondo,letra,...o})
// Los logos cuadrados de Banco de Bogotá y Caja Social, en fila para un tablero: el emblema a la izquierda y las dos líneas a su altura. La
// primera cara es la placa, que aquí pone el tablero; [x,y], el centro del emblema.
const enFila=(l,[x,y])=>{
 const i=l.findIndex(([,p],j)=>j&&p.some(([u,v])=>hypot(u-x,v-y)>.75)),caja=q=>{const X=q.flatMap(([,p])=>p.map(a=>a[0])),Y=q.flatMap(([,p])=>p.map(a=>a[1]));return [min(...X),min(...Y),max(...X),max(...Y)]}
 const e=l.slice(1,i),t=l.slice(i),[,b,c,d]=caja(e),[A,B,,D]=caja(t),k=(d-b)/(D-B);return [...e,...t.map(([o,p,z])=>[o,p.map(([u,v])=>[c+.35+(u-A)*k,b+(v-B)*k]),z])]
}
/** Cadenas que el juego ya tiene dibujadas en vector: su aviso es el logo, {fondo, caras()}. */
export const cadenas={
 mcdonalds:M('mcdonalds','#b5201f'),oxxo:M('oxxo','#c8202c'),cruzverde:M('cruzverde','#f2f1ec'),colsubsidio:M('colsubsidio63','#2b2f74'),bancolombia:M('bancolombia','#26272a'),davivienda:M('davivienda53','#f1efe8'),avvillas:M('avvillas','#c4202a'),bbva:M('bbva','#0a2f6b'),
 ara:M('ara','#e5702a'),dollarcity:M('dollarcity','#1f7a3f'),smartfit:M('smartfit63','#26272a'),bodytech:M('bodytech','#26272a'),steren:M('steren','#1f4f9a'),panamericana:M('panamericana','#e8e8e6'),claro:M('claro','#c8202c'),romulo:M('romulo','#26282b'),calimio:M('calimio','#e8622c')
}
/** Tres logos más viven con los centros comerciales, que arrastran medio juego: llegan con la primera cuadra que los lleva y no al abrir. */
export const prepararLogos=()=>cadenas.olimpica?null:Promise.all([import('./centrosNorteLogos.js'),import('./centrosRestantesLogos.js')]).then(([{piezasLogo},{logoCajaSocial,logoBancoBogota}])=>{Object.assign(cadenas,{
 olimpica:{fondo:'#c4202a',caras:()=>piezasLogo('olimpica',4,2).piezas.map(p=>[p.c,p.q])},cajasocial:{fondo:'#1d5fae',caras:()=>enFila(logoCajaSocial(2),[-.8,1.55])},bancobogota:{fondo:'#1f3f94',caras:()=>enFila(logoBancoBogota(2),[0,1.95])}})}).catch(e=>console.warn('Sin logos',e))
// Los datos salen del mapa abierto con el nombre del negocio. La cadena que no tiene logo en vector dice su oficio, como los demás: ninguna
// marca se escribe en letra corriente.
const enMapa={Panamericana:'panamericana',Claro:'claro','Calzado Romulo':'romulo','Banco de Bogotá':'bancobogota'}
const sinLogo={olimpica:'MERCADO',cajasocial:'BANCO',bancobogota:'BANCO',oma:'CAFÉ',valdez:'Café',tostao:'Café y pan',crepes:'RESTAURANTE',lilipink:'LENCERÍA',carulla:'MERCADO',farmatodo:'Farmacia',locatel:'Farmacia',servientrega:'Envíos',subway:'Sánduches',kfc:'Pollo frito',Frisby:'POLLO','Cali Vea':'Pollo asado','El Corral':'HAMBURGUESAS','Sierra Nevada':'HAMBURGUESAS','Don Jacobo':'Postres',
 'LA REBAJA':'DROGUERÍA','LA REBAJA PLUS':'DROGUERÍA','Justo y Bueno':'MERCADO','Metro Express':'MERCADO',Tigo:'CELULARES','Books & Books':'LIBROS',Federópticos:'ÓPTICA','Banco ProCredit':'BANCO','Banco Corpbanca':'BANCO','Banco Popular':'BANCO','Banco Pichincha':'BANCO','Baincode Bogota':'BANCO',
 Lafayette:'CAMISAS','Nike Outlet':'DEPORTES',Stop:'JEANS',"Women'secret":'LENCERÍA',Bosi:'ROPA',Fiorenzi:'CALZADO','Pat Primo':'ROPA','Seven seven':'JEANS',Facol:'CAMISAS','Wise Up':'JUGUETERÍA'}
/** Lo que un aviso termina diciendo en letras; nada, si es un logo. */
export const seEscribe=aviso=>cadenas[enMapa[aviso]??aviso]?'':sinLogo[aviso]??aviso
/** Logo de una cadena, centrado en el origen y sin pasar de W por H. P([x,y],z) ubica cada punto y pon(cara,color) la dibuja. */
export function logo({caras},W,H,P,pon){
 const l=caras();let a=1e9,d=-1e9,e=1e9,f=-1e9;for(const [,p] of l)for(const [x,z] of p){a=min(a,x);d=max(d,x);e=min(e,z);f=max(f,z)}
 const k=min(W/(d-a),H/(f-e));for(const [col,p,z=0] of l)pon(girar(p).map(([u,v])=>P([(u-(a+d)/2)*k,(v-(e+f)/2)*k],z*.004)),col)
}
/** Letrero de un local de s0 a s1. Devuelve lo que mide la palabra. aviso: clave de cadena o texto. */
export function tablero(k,s0,s1,y,h,o,aviso,[fondo,letra],estilo=0){
 const c=cadenas[enMapa[aviso]??aviso]??T(seEscribe(aviso),fondo,letra,[{g:.17},{g:.15,suave:true},{g:.13,ancho:1.08,aire:.3},{g:.21},{g:.17,suave:true}][estilo%5]),D=.12,t=taller(k,o),B=c.fondo,{b,P}=k
 t.r(s0,s1,y,y+h,B,D);if(k.n<2)return
 b.face('solid',[P(s0,y+h,o+D),P(s0,y+h,o),P(s1,y+h,o),P(s1,y+h,o+D)],B);b.face('solid',[P(s0,y,o),P(s0,y,o+D),P(s1,y,o+D),P(s1,y,o)],'#2a2b2c')
 b.face('solid',[P(s0,y,o),P(s0,y+h,o),P(s0,y+h,o+D),P(s0,y,o+D)],B);b.face('solid',[P(s1,y,o+D),P(s1,y+h,o+D),P(s1,y+h,o),P(s1,y,o)],B)
 const m=(s0+s1)/2,W=s1-s0-.3,pon=(q,e,x,y0,col,cu=0)=>{for(const p of q)b.face('solid',p.map(([u,v])=>P(m-(u+v*cu)*e-x,y0+v*e,o+D+.012)),col)}
 if(c.caras)return logo(c,W,h*.74,([u,v],z)=>P(m-u,y+h/2+v,o+D+.012+z),(p,col)=>b.face('solid',p,col))
 const w=trazar(c.t,c),esc=min(W/w.ancho,h*(c.suave?.5:.46)),y0=y+(h-esc)/2+(c.suave?esc*.06:0),x0=-w.ancho*esc/2
 pon(w.q,esc,x0,y0,c.letra,c.cursiva??0)
}
/** Un local completo de s0 a s1: zócalo, vidriera con su puerta y tablero. y: su piso; o: plano del muro; tope: hasta dónde sube. */
export function local(k,{s0,s1,y,o,oficio,aviso,par,semilla,alto=2.3,tab=.6,marco='#2c2e30'}){
 const w=s1-s0,t=taller(k,o);if(w<1.4)return
 if(k.n<2){t.r(s0+.06,s1-.06,y+.1,y+alto,'#4d5c62',.02,'glass');if(aviso)tablero(k,s0+.04,s1-.04,y+alto+.02,tab,o,aviso,par);return}
 const g=floor(azar(semilla,13)*12),pon=V[oficio]??V.oficina,u0=s0+.09,u1=s1-.09
 pon(taller(k,o+.012),u0,u1,y,g)
 // Marco, travesaño, parales y la puerta de vidrio con su manija.
 const f=.07,d=.06,puerta=w>2.2?(azar(semilla,17)<.5?u0+.12:u1-1.12):null
 for(const s of [s0+.02,s1-.02-f])t.r(s,s+f,y,y+alto,marco,d);t.r(s0,s1,y+alto-.09,y+alto,marco,d);t.r(s0,s1,y,y+.09,marco,d)
 for(let i=1,m=max(1,round(w/1.7));i<m;i++){const s=s0+w*i/m;if(puerta===null||s<puerta-.12||s>puerta+1.12)t.r(s-.025,s+.025,y+.09,y+alto-.09,marco,d)}
 if(puerta!==null){for(const s of [puerta,puerta+.95])t.r(s,s+.05,y+.02,y+2.1,marco,d+.004);t.r(puerta,puerta+1,y+2.06,y+2.12,marco,d+.004);t.r(puerta+.14,puerta+.18,y+.85,y+1.3,'#c9ccca',d+.02);if(azar(semilla,19)<.45)t.r(puerta+.36,puerta+.66,y+1.25,y+1.42,['#2f8a52','#b5342c'][floor(azar(semilla,23)*2)],d-.01)}
 if(aviso)tablero(k,s0+.04,s1-.04,y+alto+.02,tab,o,aviso,par,floor(azar(semilla,29)*5))
}
/** Toldo de lona liso, sin flecos. */
export function toldo({b,P,n},s0,s1,y,o,c,fondo=1.1){
 const q=[P(s0,y-.36,o+fondo),P(s0,y,o),P(s1,y,o),P(s1,y-.36,o+fondo)];b.face('solid',q,c);if(n===2)b.face('solid',[...q].reverse(),'#5a5750')
 b.face('solid',[P(s0,y-.56,o+fondo),P(s0,y-.36,o+fondo),P(s1,y-.36,o+fondo),P(s1,y-.56,o+fondo)],c)
}
