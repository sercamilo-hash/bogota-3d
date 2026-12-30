// Comercio de La Candelaria: qué negocio hay en cada casa, su puerta abierta, su vitrina según el oficio y su aviso en tablas,
// letras pintadas, colgantes de hierro, pizarras y toldos. Los sitios están en candelariaComercioDatos.js; los avisos dicen el
// oficio, no el nombre de un negocio de verdad. candelariaTejido.js llama estas piezas al armar cada fachada y
// candelariaBarrio.js usa las mismas vitrinas en Las Cruces, Belén y Santa Bárbara.
import {anchoLetras,trazar} from './letrasCalle.js'
import {negocios,nombres,placas} from './candelariaComercioDatos.js'
const {min,max,floor,round,abs,cos,sin,PI,hypot}=Math
// Difusor común del juego: de día es un vidrio claro y de noche alumbra.
const LUZ='difusorVirrey'
// Palabras del aviso y si el negocio ocupa la puerta de la casa (hostal, hotel, teatro) o abre local propio.
export const oficios={
 cafe:{palabras:['CAFÉ','CAFÉ Y PAN','TOSTADORA','CAFÉ DE ORIGEN','TINTO Y ALMOJÁBANA','CHOCOLATE Y QUESO','CAFÉ DE ALTURA']},
 restaurante:{palabras:['RESTAURANTE','AJIACO Y TAMAL','COMIDA CASERA','COCINA BOGOTANA','ALMUERZOS','PARRILLA','SOPAS Y SECOS','COCINA DE MERCADO','LA MESA LARGA']},
 bar:{palabras:['BAR','CHICHERÍA','CERVECERÍA','CHICHA Y GUARAPO','MÚSICA EN VIVO']},
 rapida:{palabras:['PIZZA','EMPANADAS','AREPAS','HAMBURGUESAS','JUGOS','PERROS Y AREPAS']},
 hostal:{puerta:true,palabras:['HOSTAL','HOSPEDAJE','CASA DE HUÉSPEDES','HOSTAL Y CAFÉ','CAMAS Y PATIO']},
 hotel:{puerta:true,palabras:['HOTEL','HOTEL COLONIAL','HOTEL Y PATIO']},
 pan:{palabras:['PANADERÍA','PASTELERÍA','PAN Y CHOCOLATE','HOJALDRES','PAN DE LEÑA']},
 tienda:{palabras:['TIENDA','CIGARRERÍA','VÍVERES','LA ESQUINA','MISCELÁNEA','GRANOS Y LICORES']},
 joyas:{palabras:['ESMERALDAS','JOYERÍA','PLATERÍA','ORO Y PLATA']},
 lavanderia:{palabras:['LAVANDERÍA','LAVASECO','ROPA LIMPIA']},
 papeleria:{palabras:['FOTOCOPIAS','PAPELERÍA','LITOGRAFÍA','IMPRESIONES']},
 libros:{palabras:['LIBRERÍA','LIBROS LEÍDOS','LIBROS USADOS','LIBROS Y MAPAS']},
 barberia:{palabras:['BARBERÍA','PELUQUERÍA','CORTE Y BARBA']},
 turismo:{palabras:['PASEOS A PIE','BICICLETAS','RECORRIDOS']},
 drogueria:{palabras:['DROGUERÍA','BOTICA','FARMACIA']},
 artesanias:{palabras:['ARTESANÍAS','MOCHILAS','SOMBREROS','TEJIDOS','RUANAS Y MANTAS','CERÁMICA']},
 galeria:{palabras:['GALERÍA','TALLER DE ARTE','GRABADO','MARCOS Y CUADROS']},
 frutas:{palabras:['FRUTAS','VERDURAS','FRUTAS Y VERDURAS']},
 flores:{palabras:['FLORES','FLORISTERÍA']},
 teatro:{puerta:true,palabras:['TEATRO','SALA DE TEATRO']},
 // Los que sólo están en los barrios de abajo y en Egipto.
 ferreteria:{palabras:['FERRETERÍA','PINTURAS','CERRAJERÍA','ELÉCTRICOS']},
 carnes:{palabras:['CARNES','FAMA','RES Y CERDO','POLLO FRESCO']},
 miscelanea:{palabras:['MISCELÁNEA','VARIEDADES','PIÑATERÍA','CACHARRERÍA']},
 muebles:{palabras:['MUEBLES','COLCHONES','SALAS Y ALCOBAS','CARPINTERÍA','TAPICERÍA']},
 moda:{palabras:['ROPA','CALZADO','SASTRERÍA','UNIFORMES']},
 asadero:{palabras:['ASADERO','POLLO ASADO','PIQUETEADERO','FRITANGA']}
}
// Fondo y letra de cada tabla: maderas y los oscuros de las casas.
const TABLAS=[['#5b3c28','#ead9b4'],['#22402f','#e8dcb8'],['#201e1c','#d9b566'],['#e6dabd','#5a2f24'],['#6d2a2c','#efe2c6'],['#23405c','#ece4cf']]
const porPredio=new Map()
for(const q of negocios){let l=porPredio.get(q[0]);if(!l)porPredio.set(q[0],l=[]);l.push(q)}
const placasDe=new Map()
for(const q of placas){let l=placasDe.get(q[0]);if(!l)placasDe.set(q[0],l=[]);l.push(q)}
const rumbo=(q,F)=>{const x=q[1]-F.a[0],z=q[2]-F.a[1],u=x*F.ux+z*F.uz,v=x*F.nx+z*F.nz;return abs(v)<.4&&u>-.05&&u<F.l+.05?u:null}
// Los negocios de un frente: [metro, oficio, palabra, aviso, color].
export function localesDe(id,F){
 const l=porPredio.get(id);if(!l)return null
 const o=[];for(const q of l){const u=rumbo(q,F);if(u!==null){const n=nombres[q[3]];o.push({u,oficio:n,texto:oficios[n].palabras[q[4]],aviso:q[5],color:q[6],puerta:!!oficios[n].puerta})}}
 return o.length?o:null
}
export function placasEn(id,F){const l=placasDe.get(id);if(!l)return null;const o=[];for(const q of l){const u=rumbo(q,F);if(u!==null)o.push([u,q[3],q[4]])}return o.length?o:null}

// ---------- Taller: rectángulos, polígonos y óvalos sobre un frente ----------
// cara(puntos [u, y, v], color, material) la pone cada quien: el tejido con su marco y las casas de barrio con el suyo.
export const taller=(cara,v0=0)=>{
 const g={r:(a,b,y0,y1,c,v=0,m)=>cara([[a,y0,v0+v],[b,y0,v0+v],[b,y1,v0+v],[a,y1,v0+v]],c,m),p:(l,c,v=0)=>{for(let i=1;i+1<l.length;i+=2){const q=i+2<l.length?[l[0],l[i],l[i+1],l[i+2]]:[l[0],l[i],l[i+1]];cara(q.map(([u,y])=>[u,y,v0+v]),c)}}}
 g.o=(u,y,a,b,c,v=0,n=8)=>g.p(Array.from({length:n},(_,i)=>[u+a*cos(i*2*PI/n+PI/n),y+b*sin(i*2*PI/n+PI/n)]),c,v)
 return g
}
// ---------- Letras ----------
const hechas=new Map()
// Cuadros de una palabra de alto 1 centrada en cero. x crece a la derecha de quien lee.
export function letras(t,grueso=.13,sep=.15,pasos=7){
 const k=t+grueso+'/'+pasos;let o=hechas.get(k);if(o)return o
 const base=t.replace(/Í/g,'I').replace(/Ú/g,'U').replace(/Ñ/g,'N'),q=trazar(base,1,{grueso,sep,pasos})
 ;[...t].forEach((c,i)=>{if(!'ÍÚÑ'.includes(c))return
  const x=i?anchoLetras(base.slice(0,i),sep)+sep:0,m=x+anchoLetras(base[i],sep)/2
  q.push(c==='Ñ'?[[m-.24,1.1],[m+.24,1.16],[m+.24,1.27],[m-.24,1.21]]:[[m-.08,1.1],[m+.05,1.1],[m+.2,1.3],[m+.05,1.3]])})
 const w=anchoLetras(base,sep);o={w,q:q.map(p=>p.map(([x,y])=>[x-w/2,y]))};hechas.set(k,o);return o
}
// Escribe centrado en u. La u de una fachada crece hacia la izquierda de quien la mira.
export function escribir(g,t,u,y,alto,ancho,c,v,grueso){
 const {w,q}=letras(t,grueso,.15,alto>.16?12:7),a=min(alto,ancho/w),b=min(alto,a*1.35)
 for(const p of q)g.p(p.map(([x,e])=>[u-x*a,y+(alto-b)/2+e*b]),c,v)
 return w*a
}

// ---------- Lo que se ve en cada vitrina: g, de a hasta b, piso y, alto h, semilla s ----------
const PAN=['#c98a3e','#b9742f','#d9a35a','#a8662c'],VIVOS=['#b5423a','#d9a441','#2f6fa0','#3f8a63','#8a4f86','#d9743c','#e6ddc8'],BOTELLA=['#2f5a3b','#7a4a22','#8a2f2c','#c9a45a','#3a4a5a']
const tablas=(g,a,b,ys,c='#8a6442')=>{for(const y of ys)g.r(a,b,y-.035,y,c,.006)}
const fila=(a,b,paso)=>{const n=max(1,floor((b-a)/paso)),e=(b-a)/n;return Array.from({length:n},(_,i)=>a+(i+.5)*e)}
export const vitrinas={
 pan(g,a,b,y,h,s){g.r(a,b,y,y+h,'#4a3524');const f=h/3.3;tablas(g,a+.05,b-.05,[y+.1,y+.1+f,y+.1+2*f]);for(let j=0;j<3;j++)fila(a+.08,b-.08,.27).forEach((u,i)=>g.o(u,y+.19+j*f,.11,.07+.015*((i+j)%2),PAN[(i+j*2+s)%4],.01))},
 cafe(g,a,b,y,h,s){const m=(a+b)/2;g.r(a,b,y,y+h,s%2?'#33261e':'#3f3a34');g.r(a,b,y,y+h*.32,'#7a5638',.008);g.r(m-.32,m+.32,y+h*.32,y+h*.32+.3,'#b9bcbb',.012);g.r(m-.24,m+.24,y+h*.32+.05,y+h*.32+.16,'#3a3d3e',.016);fila(a+.05,m-.36,.2).forEach((u,i)=>g.r(u-.07,u+.07,y+h*.32,y+h*.32+.24,['#c9a47a','#2f2a26','#8a3a2c'][(i+s)%3],.012));fila(m+.38,b-.05,.17).forEach(u=>g.o(u,y+h*.32+.06,.055,.05,'#ece6d8',.012,6));for(const u of [a+(b-a)*.28,a+(b-a)*.72]){g.r(u-.008,u+.008,y+h-.32,y+h,'#1c1a18',.01);g.o(u,y+h-.38,.1,.07,'#ffe2a0',.012)}},
 restaurante(g,a,b,y,h,s){const c=['#a63d33','#2f6b57','#c98a2c','#3a5a86'][s%4];g.r(a,b,y,y+h,'#38291f');g.r(a,b,y,y+h*.42,'#ece4d3',.01);fila(a,b,.24).forEach(u=>g.p([[u-.1,y+.04],[u+.1,y+.04],[u,y+.2]],c,.014));g.r(a,b,y+h*.4,y+h*.44,'#8a6442',.016);tablas(g,a+.06,b-.06,[y+h*.72]);fila(a+.1,b-.1,.2).forEach((u,i)=>i%3===2?g.r(u-.03,u+.03,y+h*.72,y+h*.72+.22,BOTELLA[(i+s)%5],.012):g.o(u,y+h*.72+.09,.08,.085,i%2?'#e9e2d2':c,.012))},
 rapida(g,a,b,y,h,s){const m=(a+b)/2;g.r(a,b,y,y+h,s%2?'#7a2b22':'#2d4a3e');g.r(a,b,y,y+h*.3,'#d8d2c4',.008);fila(a+.06,b-.06,.2).forEach((u,i)=>g.o(u,y+h*.3+.05,.085,.05,PAN[(i+s)%4],.012));g.o(m,y+h*.68,min(.34,(b-a)*.24),min(.34,h*.22),'#d9a441',.012,12);for(let i=0;i<5;i++)g.o(m+.17*cos(i*1.26+s),y+h*.68+.17*sin(i*1.26+s),.05,.05,'#a63428',.016,6)},
 bar(g,a,b,y,h,s){g.r(a,b,y,y+h,'#221a17');const f=h/3.4;tablas(g,a+.05,b-.05,[y+.3,y+.3+f,y+.3+2*f],'#6a4a30');for(let j=0;j<3;j++)fila(a+.07,b-.07,.12).forEach((u,i)=>{const c=BOTELLA[(i*2+j+s)%5];g.r(u-.035,u+.035,y+.3+j*f,y+.46+j*f,c,.01);g.r(u-.013,u+.013,y+.46+j*f,y+.54+j*f,c,.01)});g.r(a,b,y,y+.24,'#5a3a26',.012);g.r(a+.05,b-.05,y+.3+f-.06,y+.3+f-.035,'#ffcf80',.012,LUZ)},
 hostal(g,a,b,y,h,s){const m=(a+b)/2;g.r(a,b,y,y+h,'#26302f');g.r(m-.36,m+.36,y+h*.26,y+h*.78,'#d6dcc4',.01);g.p([[m-.24,y+h*.4],[m-.02,y+h*.33],[m+.2,y+h*.46],[m+.12,y+h*.68],[m-.14,y+h*.7]],'#7fa07a',.014);for(const [u,e] of [[a,1],[b,-1]])g.p([[u,y],[u+e*.2,y],[u+e*.12,y+h],[u,y+h]],VIVOS[s%7],.012);fila(a+.05,b-.05,.17).forEach((u,i)=>g.p([[u-.07,y+h-.04],[u+.07,y+h-.04],[u,y+h-.2]],VIVOS[(i+s)%7],.016))},
 hotel(g,a,b,y,h){const m=(a+b)/2;g.r(a,b,y,y+h,'#3a2c22');g.o(m,y+h*.62,.16,.14,'#ffe2a0',.01);g.r(m-.05,m+.05,y+h*.2,y+h*.5,'#7a5a3a',.01);for(const e of [-1,1]){const w=e<0?a:b;g.p([[w,y],[w-e*.34,y],[w-e*.14,y+h*.55],[w-e*.4,y+h],[w,y+h]],'#7d2c31',.014)}},
 tienda(g,a,b,y,h,s){g.r(a,b,y,y+h,'#3d342c');const f=h/4.2;tablas(g,a+.04,b-.04,[0,1,2,3].map(j=>y+.08+j*f));for(let j=0;j<4;j++)fila(a+.05,b-.05,.13+.03*(j%2)).forEach((u,i)=>{const k=(i*3+j*5+s)%7,e=.12+((i+j)%3)*.03;(i+j)%4===3?g.o(u,y+.15+j*f,.05,.07,VIVOS[k],.01,6):g.r(u-.05,u+.05,y+.08+j*f,y+.08+j*f+e,VIVOS[k],.01)});fila(a+.1,b-.1,.24).forEach((u,i)=>g.r(u-.08,u+.08,y+h-.3,y+h-.05,['#d9b23a','#b5423a','#3f8a63'][(i+s)%3],.016))},
 joyas(g,a,b,y,h,s){g.r(a,b,y,y+h,'#141a22');g.r(a,b,y,y+h*.24,'#5a1f2a',.008);fila(a+.05,b-.05,.4).forEach((u,i)=>{const t=y+h*.24;g.p([[u-.13,t],[u+.13,t],[u+.07,t+.3],[u-.07,t+.3]],'#e4dccb',.012);g.p([[u-.07,t+.24],[u,t+.1],[u+.07,t+.24],[u,t+.14]],'#d9b04a',.016);g.p([[u,t+.02],[u+.035,t+.065],[u,t+.11],[u-.035,t+.065]],i%2^s%2?'#1f9a62':'#d9b04a',.02)});fila(a+.05,b-.05,.13).forEach((u,i)=>g.p([[u,y+.08],[u+.035,y+.13],[u,y+.18],[u-.035,y+.13]],i%3?'#1f9a62':'#e0c068',.014))},
 lavanderia(g,a,b,y,h,s){g.r(a,b,y,y+h,'#cfd8d8');fila(a+.04,b-.04,.62).forEach(u=>{for(const j of h>1.3?[0,1]:[0]){const t=y+.06+j*.66;g.r(u-.27,u+.27,t,t+.6,'#f2f3f1',.01);g.o(u,t+.27,.18,.18,'#6d7f88',.014,10);g.o(u,t+.26,.13,.12,['#9ac0d8','#d8a0a8','#c9cfa0'][(j+s)%3],.018,8);g.r(u-.2,u+.05,t+.5,t+.55,'#5a666a',.014)}})},
 papeleria(g,a,b,y,h,s){g.r(a,b,y,y+h,'#efe8d6');const f=h/3.2;tablas(g,a+.04,b-.04,[y+.3,y+.3+f,y+.3+2*f],'#a08058');for(let j=0;j<3;j++)fila(a+.06,b-.06,.11).forEach((u,i)=>g.r(u-.04,u+.04,y+.3+j*f,y+.48+j*f+((i*5+j)%3)*.025,VIVOS[(i*3+floor(i/3)+j+s)%7],.01));g.r(a+.1,a+.62,y,y+.28,'#c4c8ca',.014)},
 libros(g,a,b,y,h,s){g.r(a,b,y,y+h,'#3a2b20');const f=h/3.15,T=['#7a2f2a','#2c4a6a','#d8c9a3','#2f5f45','#b5802c','#35312e','#e4dcc8','#5f2f55'];tablas(g,a+.03,b-.03,[y+.06,y+.06+f,y+.06+2*f]);for(let j=0;j<3;j++)fila(a+.05,b-.05,.062).forEach((u,i)=>{const e=(i*7+j*3+s)%8;if((i+j*4)%11===10){g.r(u-.03,u+.1,y+.06+j*f,y+.1+j*f,T[e],.012);return}g.r(u-.026,u+.026,y+.06+j*f,y+.06+j*f+f*(.6+.05*(e%5)),T[e],.01)})},
 barberia(g,a,b,y,h,s){const m=(a+b)/2;g.r(a,b,y,y+h,s%2?'#2f4a55':'#d9cfbd');g.r(m-.4,m+.4,y+h*.42,y+h*.92,'#8a6442',.008);g.r(m-.35,m+.35,y+h*.45,y+h*.89,'#b4ccd2',.012);g.r(m-.2,m+.2,y+.12,y+h*.4,'#7a2622',.016);g.r(m-.26,m+.26,y+.08,y+.2,'#2a2725',.02);const p=b-.12;for(let j=0;j<6;j++)g.p([[p-.05,y+h*.3+j*.12],[p+.05,y+h*.3+j*.12+.06],[p+.05,y+h*.3+j*.12+.12],[p-.05,y+h*.3+j*.12+.06]],['#b5302c','#efece4','#2f5a96'][j%3],.02)},
 turismo(g,a,b,y,h,s){const m=(a+b)/2;g.r(a,b,y,y+h,'#dfe3d2');g.p([[a+.08,y+h*.45],[a+(b-a)*.3,y+h*.85],[m,y+h*.5],[b-.1,y+h*.9],[b-.06,y+h*.4]],'#5f8f6a',.008);for(const u of [m-.3,m+.3]){g.o(u,y+.28,.2,.2,'#24272a',.012,12);g.o(u,y+.28,.165,.165,'#dfe3d2',.016,12)}g.p([[m-.3,y+.27],[m-.1,y+.6],[m-.06,y+.6],[m-.26,y+.27]],'#b5423a',.02);g.p([[m-.1,y+.56],[m+.2,y+.56],[m+.2,y+.6],[m-.1,y+.6]],'#b5423a',.02);g.p([[m+.3,y+.27],[m+.18,y+.68],[m+.22,y+.68],[m+.34,y+.27]],'#b5423a',.02);g.p([[m-.02,y+.26],[m+.2,y+.58],[m+.16,y+.6],[m-.06,y+.28]],'#b5423a',.02)},
 drogueria(g,a,b,y,h,s){g.r(a,b,y,y+h,'#e9efec');const f=h/3.4;tablas(g,a+.04,b-.04,[y+.34,y+.34+f,y+.34+2*f],'#b9c4c2');for(let j=0;j<3;j++)fila(a+.06,b-.4,.14).forEach((u,i)=>g.r(u-.055,u+.055,y+.34+j*f,y+.46+j*f+((i*7+j+s)%3)*.03,['#ffffff','#3f9a6a','#2f6fae','#d85a4a','#e8c94a'][(i*3+j*2+s)%5],.01));g.r(a,b,y,y+.3,'#2f9a62',.012);const c=b-.2,e=y+h*.62;g.r(c-.05,c+.05,e-.16,e+.16,'#1f8a4c',.016);g.r(c-.16,c+.16,e-.05,e+.05,'#1f8a4c',.018)},
 artesanias(g,a,b,y,h,s){g.r(a,b,y,y+h,'#d9c8a6');g.r(a,b,y+h-.1,y+h,'#7a5638',.008);fila(a+.04,b-.04,.36).forEach((u,i)=>{const c=['#8a3a2c','#2f4a6a','#c98a2c','#3a332c','#4f7a5a'][(i+s)%5],t=y+h*.36;if(i%3===2){for(let j=0;j<2;j++){const v=y+h*.5+j*.36;g.o(u,v,.17,.06,'#e6d6ae',.012);g.o(u,v+.05,.09,.08,'#e6d6ae',.016);g.r(u-.085,u+.085,v+.03,v+.055,'#2a2522',.02)}return}
   g.p([[u-.02,y+h-.1],[u+.02,y+h-.1],[u+.13,t+.36],[u+.1,t+.36],[u,y+h-.16],[u-.1,t+.36],[u-.13,t+.36]].slice(0,4),c,.01);g.p([[u-.13,t+.36],[u-.1,t+.36],[u,y+h-.12],[u-.03,y+h-.12]],c,.01);g.p([[u-.14,t+.36],[u+.14,t+.36],[u+.12,t+.06],[u-.12,t+.06]],c,.014);g.o(u,t+.07,.12,.06,c,.014);for(const e of [.13,.24])g.r(u-.125,u+.125,t+e,t+e+.045,i%2?'#e8dcc0':'#d9a441',.018)});g.r(a,b,y,y+h*.2,'#a8794e',.01);fila(a+.1,b-.1,.22).forEach((u,i)=>g.o(u,y+h*.2+.07,.07,.08,['#b0603e','#5a3a28','#c9a27a'][(i+s)%3],.014))},
 galeria(g,a,b,y,h,s){const m=(a+b)/2,w=b-a;g.r(a,b,y,y+h,'#ece8df');for(const [i,u,W,H,Y] of [[0,m-w*.23,w*.36,h*.52,.3],[1,m+w*.2,w*.3,h*.36,.46]]){const e=y+h*Y;g.r(u-W/2,u+W/2,e,e+H,'#2c2724',.008);g.r(u-W/2+.03,u+W/2-.03,e+.03,e+H-.03,['#d9b26a','#5f7f8f','#a8543f'][(i+s)%3],.012);g.p([[u-W*.36,e+H*.15],[u+W*.1,e+H*.2],[u+W*.3,e+H*.7],[u-W*.2,e+H*.6]],['#34506a','#d98a4a','#e8dcc0'][(i+s)%3],.016);g.o(u+W*.1,e+H*.66,W*.12,W*.12,['#a8382e','#e8dcc0','#2f4a3a'][(i+s)%3],.02)}g.r(a+.05,b-.05,y+h-.07,y+h-.04,'#fff0cc',.01,LUZ)},
 frutas(g,a,b,y,h,s){const F=['#d9862c','#b5302c','#d9c23a','#5f8f3a','#7a3a55','#c9a45a','#e0a02c'];g.r(a,b,y,y+h,'#2e3a2f');const f=h/3.1;for(let j=0;j<3;j++){fila(a,b,.5).forEach((u,i)=>{const c=F[(i+j*3+s)%7];for(let q=0;q<5;q++)g.o(u-.18+q*.09,y+.2+j*f+(q%2)*.05,.06,.06,c,.016,6)});g.r(a+.02,b-.02,y+.04+j*f,y+.18+j*f,'#8a6844',.02)}g.r(a+.05,b-.05,y+h-.07,y+h-.03,'#fff0cc',.01,LUZ)},
 flores(g,a,b,y,h,s){g.r(a,b,y,y+h,'#26332b');for(let j=0;j<2;j++)fila(a,b,.36).forEach((u,i)=>{const t=y+j*h*.42;g.p([[u-.1,t],[u+.1,t],[u+.13,t+.26],[u-.13,t+.26]],'#9aa2a0',.012+.004*j);for(let q=0;q<6;q++)g.o(u+.13*cos(q*1.05+i),t+.4+.1*sin(q*1.9+s),.055,.055,['#d9486a','#e8c23c','#efece4','#d9743c','#8a4f96'][(i*2+j+floor(q/3)+s)%5],.018,6)})},
 ferreteria(g,a,b,y,h,s){g.r(a,b,y,y+h,'#4a5257');const f=h/3.4;tablas(g,a+.04,b-.04,[y+.08,y+.08+f],'#8a8f90');for(let j=0;j<2;j++)fila(a+.06,b-.06,.24).forEach((u,i)=>{const c=['#c9433a','#e6e2d8','#2f6fae','#d9a441','#3f8a63'][(i*2+j+s)%5];g.r(u-.09,u+.09,y+.08+j*f,y+.3+j*f,'#c4c8ca',.01);g.r(u-.09,u+.09,y+.13+j*f,y+.24+j*f,c,.014)});fila(a+.1,b-.1,.26).forEach((u,i)=>{const t=y+h*.62;if(i%3===0){g.r(u-.02,u+.02,t,t+.42,'#a87a48',.012);g.r(u-.09,u+.09,t+.38,t+.47,'#2f3234',.016)}else if(i%3===1){g.r(u-.015,u+.015,t+.12,t+.46,'#a87a48',.012);g.p([[u-.07,t-.04],[u+.07,t-.04],[u+.07,t+.14],[u-.07,t+.14]],'#b9bcbb',.016)}else{g.o(u,t+.26,.11,.11,'#d9743c',.012,10);g.o(u,t+.26,.06,.06,'#4a5257',.016,8)}})},
 carnes(g,a,b,y,h,s){g.r(a,b,y,y+h,'#e4e6e2');g.r(a,b,y,y+h*.26,'#f4f4f0',.01);g.r(a,b,y+h*.26,y+h*.42,'#b9ccd2',.012);fila(a+.05,b-.05,.24).forEach((u,i)=>g.o(u,y+h*.32,.1,.05,['#a8383a','#c9716a','#8a2a30'][(i+s)%3],.016,7));g.r(a+.05,b-.05,y+h-.16,y+h-.13,'#9aa0a2',.012);fila(a+.1,b-.1,.3).forEach((u,i)=>{const t=y+h-.14,c=['#a8383a','#d9a08a','#8a2a30'][(i*2+s)%3];g.r(u-.008,u+.008,t-.1,t,'#6d7274',.014);i%3===1?[0,1,2].forEach(j=>g.o(u,t-.18-j*.13,.045,.07,'#9a4a34',.016,6)):g.p([[u-.05,t-.1],[u+.05,t-.1],[u+.11,t-.42],[u+.03,t-.62],[u-.08,t-.5],[u-.1,t-.3]],c,.016)})},
 miscelanea(g,a,b,y,h,s){g.r(a,b,y,y+h,'#dcd2e0');const f=h/3.1;tablas(g,a+.04,b-.04,[y+.06,y+.06+f],'#a08058');for(let j=0;j<2;j++)fila(a+.05,b-.05,.2).forEach((u,i)=>{const c=VIVOS[(i*2+j*3+s)%7],t=y+.06+j*f;i%3===0?g.o(u,t+.1,.09,.1,c,.012,8):i%3===1?g.r(u-.07,u+.07,t,t+.2,c,.012):g.p([[u-.09,t],[u+.09,t],[u,t+.24]],c,.012)});fila(a+.12,b-.12,.42).forEach((u,i)=>{const t=y+h*.8,c=VIVOS[(i*3+s)%7];g.o(u,t,.15,.15,c,.014,10);for(let q=0;q<5;q++)g.p([[u+.13*cos(q*1.257-.2),t+.13*sin(q*1.257-.2)],[u+.13*cos(q*1.257+.2),t+.13*sin(q*1.257+.2)],[u+.24*cos(q*1.257),t+.24*sin(q*1.257)]],VIVOS[(i+q+s)%7],.018)})},
 muebles(g,a,b,y,h,s){const m=(a+b)/2,w=min(1.5,(b-a)*.8),c=['#7a3a35','#3f5a6a','#8a7a4a'][s%3];g.r(a,b,y,y+h,'#cfc2ac');g.r(m-w/2,m+w/2,y+.16,y+.5,c,.012);g.r(m-w/2+.08,m+w/2-.08,y+.5,y+.86,c,.01);for(const e of [-1,1]){g.r(m+e*w/2-.11,m+e*w/2+.11,y+.1,y+.66,sombra(c,.8),.016);g.r(m+e*w*.2-.14,m+e*w*.2+.14,y+.48,y+.72,'#e6dcc4',.018)}g.r(m-w/2,m+w/2,y+.02,y+.1,'#4a3526',.012);if(h>1.4){g.r(m-w*.4,m+w*.4,y+h-.62,y+h-.14,'#8a5f3c',.01);g.r(m-w*.36,m+w*.36,y+h-.58,y+h-.18,'#b9ccd0',.014)}},
 moda(g,a,b,y,h,s){g.r(a,b,y,y+h,'#d8d5cf');g.r(a+.04,b-.04,y+h-.2,y+h-.17,'#6d7274',.01);fila(a+.05,b-.05,.24).forEach((u,i)=>{const c=['#2f4a6a','#a8383a','#e6ddc8','#3a3a3e','#d98a9a','#4f7a5a'][(i*2+s)%6],t=y+h-.2;g.p([[u-.05,t],[u+.05,t],[u+.12,t-.1],[u+.09,t-.6],[u-.09,t-.6],[u-.12,t-.1]],c,.014)});fila(a+.05,b-.05,.3).forEach((u,i)=>{const c=['#5a3a28','#22262a','#a8383a','#d8d2c4'][(i+s)%4];for(const e of [-.06,.06])g.p([[u+e-.045,y+.14],[u+e+.045,y+.14],[u+e+.05,y+.2],[u+e+.01,y+.3],[u+e-.045,y+.28]],c,.014)});g.r(a,b,y+.08,y+.13,'#8a6442',.012)},
 asadero(g,a,b,y,h,s){g.r(a,b,y,y+h,'#3a2420');g.r(a,b,y,y+h*.24,'#c9ccca',.01);g.r(a+.06,b-.06,y+h*.28,y+h*.86,'#e08a34',.008);for(let j=0;j<3;j++){const t=y+h*(.38+j*.18);g.r(a+.06,b-.06,t-.01,t+.01,'#5a5e60',.012);fila(a+.08,b-.08,.24).forEach((u,i)=>{g.o(u,t,.1,.075,['#a8622c','#8f4a22','#bd7a38'][(i+j+s)%3],.016,7);g.o(u+.08,t-.04,.035,.03,'#8f4a22',.018,5)})}g.r(a,b,y+h*.88,y+h,'#8a2a26',.012)},
 teatro(g,a,b,y,h,s){const w=(b-a)/2;for(const i of [0,1]){const u=a+w*(i+.5);g.r(u-w*.44,u+w*.44,y+.05,y+h-.05,['#8a2430','#22304a','#c98a2c'][(i+s)%3],.006);g.o(u-.07,y+h*.6,w*.18,h*.13,'#ece4d2',.012);g.o(u+.1,y+h*.5,w*.18,h*.13,'#2a2422',.014);g.r(u-w*.3,u+w*.3,y+h*.2,y+h*.24,'#ece4d2',.012);g.r(u-w*.2,u+w*.2,y+h*.13,y+h*.16,'#ece4d2',.012)}}
}
// ---------- Símbolos de los colgantes ----------
const simbolos={
 cafe(g,u,y,e,c,v){g.p([[u-e*.5,y+e*.35],[u+e*.35,y+e*.35],[u+e*.22,y-e*.4],[u-e*.36,y-e*.4]],c,v);g.r(u-e*.62,u-e*.5,y-e*.12,y+e*.28,c,v);g.r(u-e*.6,u+e*.5,y-e*.56,y-e*.48,c,v)},
 libros(g,u,y,e,c,v){for(const s of [-1,1])g.p([[u,y+e*.3],[u+s*e*.62,y+e*.42],[u+s*e*.62,y-e*.34],[u,y-e*.46]],c,v)},
 hostal(g,u,y,e,c,v){g.r(u-e*.62,u-e*.54,y-e*.42,y+e*.42,c,v);g.r(u-e*.62,u+e*.62,y-e*.26,y-e*.02,c,v);g.r(u+e*.54,u+e*.62,y-e*.42,y+e*.06,c,v);g.o(u-e*.34,y+e*.12,e*.15,e*.12,c,v)},
 restaurante(g,u,y,e,c,v){g.r(u+e*.24,u+e*.34,y-e*.5,y+e*.5,c,v);g.p([[u+e*.24,y],[u+e*.1,y+e*.2],[u+e*.16,y+e*.5],[u+e*.3,y+e*.5]],c,v);g.r(u-e*.32,u-e*.22,y-e*.5,y+e*.2,c,v);for(const d of [-.4,-.27,-.14])g.r(u+e*(d-.02),u+e*(d+.02),y+e*.16,y+e*.5,c,v)},
 pan(g,u,y,e,c,v){g.o(u,y,e*.6,e*.32,c,v,10)},joyas(g,u,y,e,c,v){g.p([[u-e*.45,y+e*.2],[u-e*.2,y+e*.45],[u+e*.2,y+e*.45],[u+e*.45,y+e*.2],[u,y-e*.45]],c,v)},
 bar(g,u,y,e,c,v){g.p([[u-e*.32,y+e*.42],[u+e*.32,y+e*.42],[u+e*.24,y-e*.4],[u-e*.24,y-e*.4]],c,v);g.r(u-e*.5,u-e*.32,y-e*.16,y+e*.2,c,v)},
 artesanias(g,u,y,e,c,v){g.o(u,y-e*.12,e*.62,e*.16,c,v);g.p([[u-e*.3,y-e*.08],[u+e*.3,y-e*.08],[u+e*.22,y+e*.34],[u-e*.22,y+e*.34]],c,v)},
 drogueria(g,u,y,e,c,v){g.r(u-e*.14,u+e*.14,y-e*.45,y+e*.45,c,v);g.r(u-e*.45,u+e*.45,y-e*.14,y+e*.14,c,v)},
 barberia(g,u,y,e,c,v){for(const s of [-1,1]){g.p([[u-s*e*.05,y+e*.02],[u+s*e*.05,y-e*.04],[u+s*e*.42,y+e*.46],[u+s*e*.34,y+e*.5]],c,v);g.o(u-s*e*.22,y-e*.32,e*.16,e*.14,c,v)}}
}
simbolos.asadero=simbolos.restaurante;simbolos.hotel=simbolos.hostal;simbolos.rapida=simbolos.restaurante
const sombra=(c,f)=>'#'+[1,3,5].map(i=>max(0,min(255,round(parseInt(c.slice(i,i+2),16)*f))).toString(16).padStart(2,'0')).join('')
// Taller sobre un frente del tejido.
const enFrente=(k,F,v=0)=>taller((p,c,m='solid')=>k.cara(p.map(([u,y,w])=>F.p(u,y,w)),m,c,[F.nx,0,F.nz]),v)

/** Para las fachadas que no son del tejido: k y F como los espera este archivo. a: primer punto; u crece por (ux,uz); (nx,nz) mira a la calle. */
export function suelto(b,altura,{a,ux,uz,nx,nz,l}){
 const F={a,ux,uz,nx,nz,l,p:(u,y,v=0)=>[a[0]+ux*u+nx*v,y,a[1]+uz*u+nz*v]}
 const cara=(p,m,c,N)=>{const [A,B,C]=p,x=B[0]-A[0],y=B[1]-A[1],z=B[2]-A[2],X=C[0]-A[0],Y=C[1]-A[1],Z=C[2]-A[2];if(N&&(y*Z-z*Y)*N[0]+(z*X-x*Z)*N[1]+(x*Y-y*X)*N[2]<0)p=p.slice().reverse();b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,p.length===4?[0,0,1,0,1,1,0,1]:[0,0,1,0,1,1])}
 return {k:{b,altura,cara},F}
}
// ---------- Piezas de una fachada del tejido ----------
const REPISA={ferreteria:[['#c9433a','#c4c8ca','#2f6fae','#d9a441'],.09,.13],carnes:[['#a8383a','#d9a08a','#f4f4f0'],.14,.08,1],miscelanea:[VIVOS,.1,.16],muebles:[['#7a3a35','#8a5f3c','#e6dcc4'],.2,.18],moda:[['#2f4a6a','#a8383a','#e6ddc8','#3a3a3e'],.1,.22],asadero:[['#a8622c','#8f4a22','#e08a34'],.14,.11,1],pan:[PAN,.13,.11,1],cafe:[['#ece6d8','#8a3a2c','#2f2a26','#c9a47a'],.08,.13],restaurante:[['#e9e2d2','#a63d33','#2f6b57'],.13,.14,1],rapida:[['#d9a441','#b5302c','#e6ddc8'],.12,.12,1],bar:[BOTELLA,.05,.22],tienda:[VIVOS,.09,.18],joyas:[['#1f9a62','#e0c068','#e4dccb'],.06,.1],lavanderia:[['#e8ecea','#9ac0d8','#d8a0a8'],.16,.1],papeleria:[VIVOS,.045,.2],libros:[['#7a2f2a','#2c4a6a','#d8c9a3','#2f5f45','#b5802c'],.04,.2],barberia:[['#b4ccd2','#e6ddc8','#7a2622'],.06,.15],turismo:[['#5f8f6a','#dfe3d2','#b5423a'],.1,.16],drogueria:[['#ffffff','#3f9a6a','#2f6fae','#d85a4a'],.08,.14],artesanias:[['#8a3a2c','#e6d6ae','#2f4a6a','#c98a2c'],.13,.15,1],galeria:[['#d9b26a','#5f7f8f','#a8543f'],.18,.2],frutas:[['#d9862c','#b5302c','#d9c23a','#5f8f3a'],.1,.1,1],flores:[['#d9486a','#e8c23c','#efece4','#8a4f96'],.13,.14,1]}
/** Puerta abierta de un local: adentro oscuro, mostrador, luz y las dos hojas contra las jambas. */
export function entrada(k,F,uc,y,w,h,n,casa,ocupa,q){
 const a=uc-w/2,b=uc+w/2,c=casa.pal.carp;ocupa?.push([a-.2,b+.2,y-.1,y+h+.55,.1]);if(!n)return
 const g=enFrente(k,F);g.r(a-.11,b+.11,y,y+h+.11,sombra(c,.75),.012);g.r(a,b,y,y+h,'#241c17',.022);if(n<2)return
 // El fondo se ve en perspectiva: piso claro, mostrador y repisa con lo que vende.
 g.p([[a,y],[b,y],[b-w*.2,y+h*.2],[a+w*.2,y+h*.2]],'#6a5a48',.026);g.r(a+w*.2,b-w*.2,y+h*.2,y+h*.8,'#4a3a2d',.026);g.r(a+w*.2,b-w*.2,y+h*.2,y+h*.42,'#7d5a3c',.03)
 // Dos repisas al fondo con lo del oficio: [colores, ancho, alto, redondo].
 const [T,e,H,bola]=REPISA[q.oficio]??REPISA.cafe,m=max(3,floor(w*.54/(e+.03)))
 for(const j of [0,1]){const Y=y+h*(.54+.13*j);g.r(a+w*.22,b-w*.22,Y-.025,Y,'#8a6442',.03);for(let i=0;i<m;i++){const u=a+w*.23+(i+.5)*w*.54/m,t=H*(.8+.1*((i*3+j)%3)),c=T[(i*2+j+q.color)%T.length];bola?g.o(u,Y+t/2,e/2,t/2,c,.034,6):g.r(u-e/2,u+e/2,Y,Y+t,c,.034)}}
 g.r(a+w*.22,b-w*.22,y+h*.755,y+h*.785,'#ffe2a0',.036,LUZ);g.o(uc,y+h*.86,.11,.06,'#ffe2a0',.03)
 // Las dos hojas quedan abiertas hacia adentro, contra las jambas.
 for(const [u,s] of [[a,1],[b,-1]]){g.p([[u,y],[u+s*w*.17,y+h*.17],[u+s*w*.17,y+h*.86],[u,y+h]],c,.034);g.p([[u+s*.03,y+.25],[u+s*w*.14,y+h*.22],[u+s*w*.14,y+h*.45],[u+s*.03,y+h*.45]],sombra(c,.78),.038)}
}
/** Ventana ensanchada con lo que vende el local. */
export function vitrina(k,F,uc,y,w,h,n,casa,ocupa,q){
 const a=uc-w/2,b=uc+w/2,c=casa.pal.carp;ocupa?.push([a-.15,b+.15,y-.15,y+h+.2,.12]);if(!n)return
 const g=enFrente(k,F);g.r(a-.1,b+.1,y-.08,y+h+.1,c,.012);if(n<2){g.r(a,b,y,y+h,'#4a3a2c',.024);return}
 vitrinas[q.oficio](enFrente(k,F,.022),a,b,y,h,q.color+q.texto.length)
 g.r(a+.06,b-.06,y+h-.045,y+h-.015,'#ffe9b8',.046,LUZ)
 for(const u of w>1.35?[uc]:[])g.r(u-.022,u+.022,y,y+h,c,.05);g.r(a,b,y+h*.78,y+h*.78+.035,c,.05)
 g.r(a-.16,b+.16,y-.16,y-.06,sombra(c,.85),.1);k.cara([F.p(a-.16,y-.06,0),F.p(b+.16,y-.06,0),F.p(b+.16,y-.06,.1),F.p(a-.16,y-.06,.1)],'solid',c,[0,1,0])
}
/** Aviso del local, sobre la puerta que arranca en y y mide h. tope: hasta dónde hay muro libre. */
export function aviso(k,F,uc,y,w,h,n,casa,ocupa,q,tope,lado){
 if(!n)return
 const [fondo,letra]=TABLAS[q.color],g=enFrente(k,F),libre=tope-(y+h+.14),s=q.oficio
 const ancho=min(F.l-.5,max(w+.7,min(3.2,q.texto.length*.23+.5))),u=max(ancho/2+.2,min(F.l-ancho/2-.2,uc))
 const colgar=()=>{
  // Hierro y tabla de dos caras, perpendicular al muro.
  const e=max(.45,min(F.l-.45,uc+lado*(w/2+.42))),Y=min(tope-.12,max(y+2.75,y+h+.25)),t=.52,v0=.2,v1=.98,H='#29292a'
  ocupa?.push([e-.15,e+.15,Y-t-.1,Y+.1,1]);k.cara([F.p(e,Y,0),F.p(e,Y,1.05),F.p(e,Y+.035,1.05),F.p(e,Y+.035,0)],'solid',H,[F.ux,0,F.uz]);k.cara([F.p(e,Y-.3,0),F.p(e,Y,.34),F.p(e,Y+.035,.34),F.p(e,Y-.26,0)],'solid',H,[F.ux,0,F.uz])
  if(n<2){k.cara([F.p(e,Y-.05-t,v0),F.p(e,Y-.05-t,v1),F.p(e,Y-.05,v1),F.p(e,Y-.05,v0)],'solid',fondo,[F.ux,0,F.uz]);return}
  for(const d of [-1,1]){
   // De cada lado se lee de izquierda a derecha: la x del aviso corre hacia el muro o hacia la calle.
   const G=taller((p,c)=>k.cara(p.map(([x,yy,o])=>F.p(e+d*(.022+o),yy,(v0+v1)/2-d*x)),'solid',c,[d*F.ux,0,d*F.uz])),m=(v1-v0)/2,y0=Y-.05-t,icono=simbolos[s]
   q.color%2?G.o(0,y0+t/2,m,t/2,fondo,0,14):G.r(-m,m,y0,y0+t,fondo);if(!(q.color%2)){G.r(-m+.03,m-.03,y0+.025,y0+.04,letra,.004);G.r(-m+.03,m-.03,y0+t-.04,y0+t-.025,letra,.004)}
   if(icono)icono(G,0,y0+t*.64,.17,letra,.006);escribir(G,q.texto,0,y0+t*(icono?.16:.38),icono?.1:.14,m*1.62,letra,.006,.15)
  }
 }
 const tabla=(Y,H)=>{
  if(H<.2)return colgar();ocupa?.push([u-ancho/2,u+ancho/2,Y,Y+H,.1]);const a=u-ancho/2,b=u+ancho/2
  g.r(a,b,Y,Y+H,fondo,.07);if(n<2)return
  k.cara([F.p(a,Y+H,0),F.p(b,Y+H,0),F.p(b,Y+H,.07),F.p(a,Y+H,.07)],'solid',sombra(fondo,1.2),[0,1,0]);for(const [e,d] of [[a,-1],[b,1]])k.cara([F.p(e,Y,0),F.p(e,Y,.07),F.p(e,Y+H,.07),F.p(e,Y+H,0)],'solid',sombra(fondo,.8),[d*F.ux,0,d*F.uz])
  if(q.texto.length%2){g.r(a+.04,b-.04,Y+.03,Y+.045,letra,.074);g.r(a+.04,b-.04,Y+H-.045,Y+H-.03,letra,.074)}
  escribir(g,q.texto,u,Y+H*.24,H*.52,ancho-.3,letra,.076,.12+.03*(q.color%3))
  // Dos lamparitas de cuello sobre la tabla.
  if(q.color%3===0)for(const e of [a+ancho*.25,b-ancho*.25]){k.cara([F.p(e-.012,Y+H+.02,0),F.p(e+.012,Y+H+.02,0),F.p(e+.012,Y+H+.16,.24),F.p(e-.012,Y+H+.16,.24)],'solid','#29292a',[0,1,0]);k.cara([F.p(e-.05,Y+H+.12,.22),F.p(e+.05,Y+H+.12,.22),F.p(e+.05,Y+H+.07,.32),F.p(e-.05,Y+H+.07,.32)],LUZ,'#ffdb9a',[0,-1,0])}
 }
 const pizarra=()=>{
  if(n<2)return
  // Tablero de tiza en caballete, pegado a la pared para no estorbar.
  const e=max(.5,min(F.l-.5,uc-lado*(w/2+.62))),P=(x,yy,v)=>F.p(e+x,yy,v),t=k.altura(...[F.p(e,0,.62)].flatMap(([x,,z])=>[x,z]))+.2
  k.cara([P(-.27,t,.86),P(.27,t,.86),P(.24,t+.92,.62),P(-.24,t+.92,.62)],'solid','#7a5638',[F.nx,.2,F.nz]);k.cara([P(-.27,t,.4),P(.27,t,.4),P(.24,t+.92,.6),P(-.24,t+.92,.6)],'solid','#5f4229',[-F.nx,.2,-F.nz])
  const G=taller((p,c)=>k.cara(p.map(([x,yy,o])=>{const f=(yy-t)/.92;return F.p(e+x,yy,.865-.24*f+o)}),'solid',c,[F.nx,.2,F.nz]));G.r(-.22,.22,t+.14,t+.86,'#23282a',.004);G.r(-.13,.13,t+.7,t+.76,'#f0ead8',.01);for(let i=0;i<4;i++){G.r(-.17,-.02+.04*((i*3+q.color)%4),t+.57-i*.1,t+.595-i*.1,'#d8d8d0',.01);G.r(.12,.18,t+.57-i*.1,t+.595-i*.1,'#e8c98a',.01)}
 }
 if(q.aviso===0)colgar()
 else if(q.aviso===1)tabla(y+h+.16,min(.44,libre-.06))
 else if(q.aviso===2){
  // Letras pintadas sobre la cal.
  const H=min(.34,libre-.14);if(H<.17)colgar();else{ocupa?.push([u-ancho/2,u+ancho/2,y+h+.2,y+h+.26+H,.02]);const c=casa.pal.carp;if(n<2)g.r(u-ancho*.4,u+ancho*.4,y+h+.24,y+h+.2+H,sombra(c,1.1),.016);else{const t=escribir(g,q.texto,u,y+h+.24,H,ancho-.1,c,.02,.11);g.r(u-t/2,u+t/2,y+h+.185,y+h+.2,c,.02)}}
  if(q.color%2)pizarra()
 }else if(q.aviso===3){tabla(y+h+.16,min(.36,libre-.06));pizarra()}
 else{
  // Toldo de lona a rayas con el nombre en la falda.
  const Y=min(tope-.04,y+h+.42),a=uc-w/2-.35,b=uc+w/2+.35,D=.85,B=Y-.42,c=fondo;ocupa?.push([a,b,B-.2,Y,D])
  const m=n===2?max(4,round((b-a)/.3)):1;for(let i=0;i<m;i++){const s0=a+(b-a)*i/m,s1=a+(b-a)*(i+1)/m,t=i%2?'#e9e2d0':c;k.cara([F.p(s0,Y,.03),F.p(s1,Y,.03),F.p(s1,B,D),F.p(s0,B,D)],'solid',t,[F.nx,1,F.nz])}
  g.r(a,b,B-.24,B,c,D);if(n===2)escribir(g,q.texto,uc,B-.18,.13,b-a-.2,letra,D+.008,.14)
 }
 // Farolito de luz cálida en la jamba: de noche marca la puerta.
 if(n===2){const e=uc+lado*(w/2+.22);g.r(e-.05,e+.05,y+2.02,y+2.22,'#ffdb9a',.12,LUZ);g.r(e-.07,e+.07,y+2.22,y+2.27,'#29292a',.14);g.r(e-.07,e+.07,y+1.98,y+2.02,'#29292a',.14)}
}
/** Banderines, pintura de hojas o enredadera de los hostales: se nota desde lejos sin ser igual en todos. */
export function huesped(k,F,u0,u1,y,h,n,q){
 if(n<2||u1-u0<.9||h<1)return
 const g=enFrente(k,F,.026),r=i=>{const s=sin((q.u*13.7+i)*91.7)*43758.5;return s-floor(s)},tonos=[['#2f6b62','#d98a3c','#efe0b8'],['#7a3a55','#4f8a8a','#e8c25a'],['#24476a','#c9543c','#d9c9a0']][q.color%3]
 for(let i=0,m=floor((u1-u0)*3);i<m;i++){
  // Hojas grandes desde el zócalo, cada una con su nervio.
  const u=u0+.2+(u1-u0-.4)*r(i),t=h*(.4+.55*r(i+9)),e=(r(i+17)-.5)*.7,c=tonos[i%3],a=.1+.09*r(i+23)
  g.p([[u,y],[u+e*.35-a,y+t*.5],[u+e,y+t],[u+e*.55+a,y+t*.55]],c,.002*(i%4));g.p([[u-.008,y],[u+.008,y],[u+e+.004,y+t*.94],[u+e-.004,y+t*.94]],sombra(c,.7),.01)
 }
}
/** Placa de loza azul con el nombre de la calle, en la esquina. */
export function placaCalle(k,F,u,y,t1,t2){
 const g=enFrente(k,F),w=t2?.62:.46,h=t2?.46:.3;u=max(w+.06,min(F.l-w-.06,u));g.r(u-w,u+w,y,y+h,'#e9e6da',.03);g.r(u-w+.03,u+w-.03,y+.03,y+h-.03,'#23467a',.034);escribir(g,t1,u,y+(t2?.27:.09),t2?.1:.13,w*1.75,'#f2efe4',.038,.13);if(t2)escribir(g,t2,u,y+.09,.1,w*1.75,'#f2efe4',.038,.13)
}
/** Matera de geranios sobre la baranda de un balcón. */
export function geranios(k,F,a,b,y,v,s){
 const g=enFrente(k,F,v);g.r(a,b,y,y+.17,'#8d4c36',.05);for(let i=0,m=max(3,floor((b-a)/.16));i<m;i++){const u=a+(i+.5)*(b-a)/m,e=((i*7+s)%5)*.018;g.o(u,y+.2+e,.12,.1,i%2?'#46703a':'#568045',.055+.003*(i%2),6);g.o(u+.03,y+.25+e,.045,.04,['#c9302c','#d9527a','#e8e2da'][s%3],.066,5)}
}
export {TABLAS}
export const hacerSombra=sombra
