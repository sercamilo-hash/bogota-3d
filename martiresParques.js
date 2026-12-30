// Parques de Los Mártires según la aérea: Ricaurte, La Pepita, Cundinamarca y Pensilvania. Andenes y plazoletas de ladrillo, canchas de su
// color, juegos y gimnasio. Las canchas y los árboles del mapa que estorban salen de los datos de la celda.
import {tools} from './parquesSalitre.js'
import {cancha,explanada} from './predioPolicia.js'
import {dibujarParques} from './parques.js'
import {taller} from './centroHitos.js'
import {hojas} from './martiresSitios.js'
const {hypot,cos,sin,PI}=Math
const ladrillo='#b9745c',claro='#c9bda9',caucho='#b5677a',azulCaucho='#4f6f9c'
const disco=(x,z,r,n=18,s=r)=>Array.from({length:n},(_,i)=>{const a=i*2*PI/n;return [x+cos(a)*r,z+sin(a)*s]})
const franja=(l,w)=>l.slice(1).map(([x,z],i)=>{const [a,c]=l[i],u=x-a,v=z-c,m=hypot(u,v),p=-v/m*w/2,q=u/m*w/2;return [[a+p,c+q],[x+p,z+q],[x-p,z-q],[a-p,c-q]]})
const paso=(l,w=2.4)=>franja(l,w).map(q=>[q,'pavers',ladrillo])
// pisos: [anillo, material, color]. El sitio se parte entre celdas por el centro de cada pieza.
const sitios={
 // Patio del Colegio San José.
 sanJose:{pisos:[[[[-658,8385.6],[-629.4,8391.6],[-640.4,8446.8],[-672.8,8440]],'solid','#b5663f']],canchas:[['arcilla',[[-655.4,8389.4],[-632.4,8394.2],[-637,8417],[-660.2,8412.2]]],['arcilla',[[-661,8416.6],[-638,8421.4],[-642.4,8443],[-665.4,8438.2]]]],muebles:[]},
 // Canchas del SENA de Paloquemao.
 sena:{pisos:[[[[-776.4,7887.4],[-744.6,7894.8],[-756,7947],[-784,7942]],'pavers',ladrillo]],canchas:[['colegio',[[-771.4,7890.4],[-746.6,7896.4],[-749.8,7909.4],[-774.6,7903.6]]],['colegio',[[-775.4,7908.4],[-752.4,7913.8],[-756,7929],[-779,7923.8]]],['azul',[[-779.6,7929],[-761,7933.2],[-763.6,7944.4],[-782.2,7940.4]]]],muebles:[]},
 ricaurte:{
  pisos:[[disco(-659.2,8829.1,7.8,24),'pavers',ladrillo],[disco(-613.3,8795,6.8,20),'solid',caucho]],
  canchas:[['azul',[[-660,8774.7],[-640.9,8778.8],[-646.9,8807.9],[-666,8803.9]]],['sintetica',[[-638.2,8779.4],[-620.6,8783.2],[-626.9,8812.8],[-644.5,8809]]]],
  jardin:[-659.2,8829.1,3.4],
  muebles:[['juego',-615.6,8793.4,.3],['juego',-610.8,8797,.3,1],...[0,1,2,3].map(i=>['banca',-659.2+cos(i*PI/2+.6)*6.2,8829.1+sin(i*PI/2+.6)*6.2,i*PI/2+.6-PI/2+PI,i]),['banca',-622.4,8820,1.7],['banca',-633.2,8826,-1.5,1],['banca',-606,8803.4,.6,2],['luz',-629.6,8818,0],['luz',-606,8841.8,.2],['luz',-684,8825.6,0],['luz',-616.4,8786,0],['cesta',-631,8834,0],['cesta',-651.6,8836,0],['gym',-600,8792,.4],['gym',-597,8797,.4,2]]
 },
 pepita:{
  pisos:[[[[-266,8701],[-246,8703],[-247,8733.6],[-268,8733.4]],'pavers',ladrillo],[disco(-266.4,8786.2,11,24,5.6),'solid',caucho],[disco(-269.4,8786.6,3.6,14,2.6),'solid','#5a3f4c'],...paso([[-252.8,8756.6],[-243,8757.4]],4),...paso([[-258,8691],[-257.4,8701]],2.6),...paso([[-264,8772.4],[-265,8780.8]],2.4)],
  canchas:[['azul',[[-262.6,8705],[-248.6,8706.8],[-251.4,8731.9],[-265.4,8730.2]]],['sintetica',[[-271.9,8734.6],[-253.4,8737],[-257.6,8769],[-276.1,8766.6]]]],
  muebles:[['juego',-261.4,8786,.1],['juego',-271,8786.6,.4,1],['banca',-278.6,8788,1.4],['banca',-253,8787,-1.4,1],['banca',-244.6,8745,-1.45,2],['luz',-247.4,8760,0],['luz',-279,8775,0],['luz',-268,8703,0],['cesta',-250,8759.6,0],['gym',-246.4,8769,.2],['gym',-246,8773,.2,1]]
 },
 cundinamarca:{
  pisos:[[[[-1143,7616.4],[-1123,7619.4],[-1113.2,7625],[-1099.4,7628],[-1105.4,7658],[-1121.6,7656],[-1150.6,7649]],'pavers',ladrillo],[disco(-1132.3,7610.4,6,20),'solid',azulCaucho],[disco(-1120.6,7612.2,4.6,16),'solid','#3b3f44'],[[[-1159,7614],[-1142.6,7617.4],[-1149.8,7649],[-1166.4,7643.6]],'solid','#cbb67e']],
  canchas:[['asfalto',[[-1131.7,7622.9],[-1119.5,7625.6],[-1125.5,7650.9],[-1137.7,7648.2]]],['asfalto',[[-1113.9,7626.2],[-1100.5,7629.1],[-1106.6,7656.5],[-1119.9,7653.5]]],['futbol',[[-1093.7,7610.5],[-1062.6,7618.6],[-1079,7681.8],[-1110,7673.6]]]],
  // Red de voleibol playa.
  red:[[-1162.9,7628.6],[-1146.2,7633]],
  muebles:[['juego',-1133.6,7609.4,.2],['juego',-1120.6,7612.2,.6,1],...[0,1,2,3].map(i=>['banca',-1142.4-i*1.6,7622+i*7,1.35,i]),['banca',-1116,7630,-1.8,1],['banca',-1119,7643,-1.8,2],['luz',-1140,7618.4,0],['luz',-1116.4,7624.6,0],['luz',-1147,7647,0],['cesta',-1139,7621,0],['gym',-1111,7606,.3],['gym',-1107,7607,.3,2]]
 },
 pensilvania:{
  pisos:[...paso([[-1290.9,8872.7],[-1250,8882.6],[-1209.7,8892.6]],3),...paso([[-1247.6,8835],[-1236.6,8886]],1.8),[[[-1221.9,8837.8],[-1211.5,8836],[-1210,8846],[-1220,8847.6]],'paving','#b9b8b2'],[disco(-1229,8876.5,5.6,18),'solid','#3d4a63'],[disco(-1252.6,8829.4,3.2,14),'paving','#8f8d86'],...paso([[-1222,8864],[-1217.6,8890]],1.8)],
  canchas:[['asfalto',[[-1264.8,8844.4],[-1247.4,8841.2],[-1242.2,8870.6],[-1259.6,8873.8]]],['asfalto',[[-1245.3,8835],[-1225.6,8831.4],[-1219.9,8862.6],[-1239.5,8866.2]]]],
  muebles:[['juego',-1229,8876.5,.4],['gym',-1219,8839.6,.1],['gym',-1213.6,8839,.1,1],['gym',-1216,8844,.1,2],['banca',-1270,8874.4,.24],['banca',-1246,8885.8,3.38,1],['banca',-1224,8886.4,.24,2],['luz',-1266,8880.6,0],['luz',-1232,8885.6,0],['luz',-1212.4,8888.4,0],['cesta',-1262,8876.6,0]]
 }
}
const celdaDe=([x,z])=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
const medio=r=>[r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length]
const enRing=(r,x,z)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const parques={},de=id=>parques[id]??={pisos:[],canchas:[],muebles:[],redes:[],jardines:[]}
for(const s of Object.values(sitios)){
 for(const q of s.pisos)de(celdaDe(medio(q[0]))).pisos.push(q)
 for(const q of s.canchas)de(celdaDe(medio(q[1]))).canchas.push(q)
 for(const q of s.muebles)de(celdaDe([q[1],q[2]])).muebles.push(q)
 if(s.red)de(celdaDe(medio(s.red))).redes.push(s.red)
 if(s.jardin)de(celdaDe(s.jardin)).jardines.push(s.jardin)
}
export const celdasParques=[...new Set([...Object.keys(parques),'-3_31','-3_33','-1_34','-1_35','-2_35','-3_35','-4_30','-5_30','-5_35'])]
export const sustituye=()=>false
const canchas=Object.values(sitios).flatMap(s=>s.canchas.map(q=>q[1])),duros=Object.values(sitios).flatMap(s=>[...s.pisos.map(q=>q[0]),...s.canchas.map(q=>q[1])])
// Los senderos del mapa dentro de Ricaurte y Cundinamarca son de ladrillo: se sacan del dibujo común y van aquí.
const deLadrillo=[[-690,8757,-568,8862],[-1184,7585,-1058,7700]]
export function arboladoOnce(id,d){
 if(celdasParques.includes(id)&&!d.sendasLadrillo){
  const suya=([t,r])=>t===6&&deLadrillo.some(([a,b,c,e])=>r.every(([x,z])=>x>a&&x<c&&z>b&&z<e))
  d.sendasLadrillo=d[2].filter(suya).map(q=>q[1]);d[2]=d[2].filter(q=>!suya(q))
 }
 d[2]=d[2].filter(([t,r])=>!(t===4&&canchas.some(q=>{const m=medio(r),c=medio(q);return enRing(q,...m)||hypot(m[0]-c[0],m[1]-c[1])<13})))
 d[3]=d[3].filter(([x,z])=>!duros.some(r=>enRing(r,x,z)))
}
export function* dibujar(b,t,n,d,altura,T){
 const p=parques[t.id];if(!p)return
 const k=tools(b,altura,T,n)
 // Cada piso va unos milímetros por encima del anterior para que no se crucen.
 if(n)for(const [i,[q,m,c]] of p.pisos.entries())yield* explanada(k,q,.206+(m==='solid'?.016:0)+(i%3)*.002,c,m)
 if(n)for(const l of d?.sendasLadrillo??[]){for(const q of franja(l,2.3))yield* explanada(k,q,.2,ladrillo,'pavers');for(const [x,z] of l)yield* explanada(k,disco(x,z,1.15,8),.198,ladrillo,'pavers')}
 for(const [tipo,q] of p.canchas)yield* cancha({...k,n:n===2?2:0,ground:(a,h,...r)=>k.ground(a,h+.03,...r),strip:(a,e,w,h,...r)=>k.strip(a,e,w,h+.03,...r)},[tipo,q])
 yield
 if(n){
  const s=taller(b,altura,T,n)
  for(const [x,z,r] of p.jardines){const h=altura(x,z);s.tubo(x,z,[[h-.4,r],[h+.55,r],[h+.55,r-.3]],n===2?18:8,'ladrilloFoto','#b0785c',0);s.tubo(x,z,[[h+.5,r-.3],[h+.75,.01]],n===2?18:8,'solid','#5d8446',0);if(n===2)for(let i=0;i<9;i++){const a=i*2.4,e=r*.28*(i%4);hojas(s,[x+cos(a)*e,z+sin(a)*e],h+.55,{n:12,alto:1.1,abre:.75,ancho:.12,j:i,colores:i%3?['#4a7238','#5d8a45','#3f6332']:['#7a9a45','#4a7238','#c98a4a']})}}
  for(const [a,c] of p.redes){for(const q of [a,c])k.segment(q,0,q,2.5,.06,'#d9d5c8',true);k.segment(a,2.45,c,2.45,.03,'#e9e7df',true);k.segment(a,1.5,c,1.5,.03,'#e9e7df',true);if(n===2)for(let i=1;i<24;i++){const q=[a[0]+(c[0]-a[0])*i/24,a[1]+(c[1]-a[1])*i/24];k.segment(q,1.5,q,2.45,.01,'#cfcfc8',true)}}
 }
 yield* dibujarParques(b,t.id,n,altura,p.muebles)
}
export function murosInstitucionales(id,rect){
 for(const [x,z,r] of parques[id]?.jardines??[]){rect(x,z,r*1.9,r*1.05,0);rect(x,z,r*1.05,r*1.9,0)}
}
