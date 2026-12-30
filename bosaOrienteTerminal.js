// Patio del Terminal del Sur: buses intermunicipales de nariz contra la plataforma y en la rejilla del centro, microbuses, taxis y
// carros. Son cupos quietos (cupos.js), como los del Terminal de Salitre: el de verdad releva al más próximo y se puede manejar.
import {borde,desde} from './nacional.js'
import {celdaDe} from './almacenesMarcas.js'
import {cupo} from './cupos.js'
import {autoReal,dosTonos} from './autosReales.js'
import {instanciarAutos} from './autosQuietos.js'
const {cos,sin,atan2,PI}=Math,PISO=.19
// Marco del patio: p desde la plataforma del oriente hacia la boca y q desde la rampa hacia la Autopista.
const O=[-8174.8,14077.2],e=borde(O,[-8250.1,14106.9]),en=(p,q)=>desde(e,p,q),RUMBO=atan2(e.ux,-e.uz)
export const patioSur=[en(.6,.8),en(79,.8),en(79,44),en(64,56),en(.6,56)]
const pinturas=[[0xb51f28,0xf0efe9],[0xf0f0ec,0x2458a6],[0xf0f0ec,0xb51f28],[0x2a5caa,0xf0f0ec],[0xf0f0ec,0x2f8a4b],[0xe2ad25,0xb51f28],[0xaeb4b6,0x26292b],[0xf0f0ec,0xd96a1c]]
const clases={b:['intermunicipal',2.56,12.8],m:['sprinter',2,6.95],t:['picanto3',1.6,3.65],a:['logan2',1.75,4.3]}
// [clase, p, q, giro, color]: giro 0 mira a la plataforma.
const filas=[...[6,10,14,18,26,30,34,42,46].map((q,i)=>['b',10.2,q,0,i]),...[14,18,26,30,34].map((q,i)=>['b',35.5,q,0,i+3]),['m',31,50.5,PI,0],['m',39.5,50.5,PI,1],['m',48,50.5,PI,2],
 ...[5,8,11,14,17].map((q,i)=>['t',60,q,PI,i]),...[24,27,30,36].map((q,i)=>['a',60,q,PI,i])]
export const cuposTerminal=filas.map(([k,p,q,g,i])=>{
 const [modelo,ancho,largo]=clases[k],[x,z]=en(p,q),[uno,dos]=pinturas[i%8],c=cupo(x,z,RUMBO+PI+g,{modelo,color:k==='b'?dosTonos(uno,dos):k==='t'?0xf8ba00:[0xe9e9e6,0xa5a9ac,0x2a2c2f,0x8e1f1f][i%4],taxi:k==='t',publico:k==='m'||k==='b',escaso:true})
 return Object.assign(c,{clase:k,ancho,largo,centrado:true,tono:k==='b'?uno:c.color})
})
export const celdasTerminalSur=[...new Set(cuposTerminal.map(c=>celdaDe([c.x,c.z])))]
export function* dibujarTerminal(k,id,mats){
 const autos=[]
 for(const [i,c] of cuposTerminal.entries()){
  if(celdaDe([c.x,c.z])!==id)continue
  if(k.n===2&&k.b.g&&mats&&autoReal(c.modelo,false)){const d=autoReal(c.modelo,false).centroZ||0;autos.push([c.x+d*sin(c.a),c.z-d*cos(c.a),c.a,PISO,c.modelo,c.color,0,c]);continue}
  // De lejos, dos cajas: carrocería y banda de vidrio. El ancho va a lo largo de x local, como en el choque.
  if(c.fuera)continue
  const h=c.clase==='b'?3.2:c.clase==='m'?2.4:1.3;k.b.box('solid',c.tono,c.x,PISO+.35+h/2,c.z,c.ancho,h,c.largo,c.a);if(k.n)k.b.box('solid','#20272b',c.x,PISO+.35+h*.62,c.z,c.ancho+.04,h*.28,c.largo*.94,c.a)
  if(i%8===7)yield
 }
 if(autos.length)yield* instanciarAutos(k.b,k.T,mats,k.altura,autos,k.n,null,'Patio del Terminal del Sur')
 // Rayas de los módulos, topes de la plataforma y luces.
 if(k.n<2)return
 for(const [p0,p1,l] of [[3.4,17,[4,8,12,16,20,24,28,32,36,40,44,48]],[28.6,42.4,[12,16,20,24,28,32,36]]])for(const q of l){const a=en(p0,q),b=en(p1,q);if(celdaDe([(a[0]+b[0])/2,(a[1]+b[1])/2])===id)k.s.strip(a,b,.14,.2,'#d9b23a','solid',true)}
 yield
 for(let q=6;q<48;q+=4){const p=en(2.9,q);if(celdaDe(p)===id)k.b.box('solid',q%8?'#d9b23a':'#33373a',p[0],.27,p[1],.24,.18,2,atan2(e.uz,e.ux))}
 yield
}
