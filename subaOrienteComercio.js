// Calles comerciales del oriente de Suba: El Salitre y El Pinar, el centro viejo, Casablanca y Tuna Alta. Acabados, locales, vitrinas,
// tableros y andenes de cada una, encima de las recetas de casasBarrios.js. El mismo taller de tunjuelitoComercio.js: la vitrina
// muestra lo que dice el tablero, y los letreros son trazos con nombres de oficio, no de negocios de verdad.
// Ejes: © colaboradores de OpenStreetMap (ODbL).
import {porNegocio} from './casasBase.js'
import {palabra} from './subaOrienteLetras.js'
import {vitrinaPara,ponerVitrina,dibujoPara,tablero,anotarCalles,azar} from './narinoVitrinas.js'
import {piezas} from './casasPiezas.js'
const {min,max,floor,round,hypot,abs,cos,sin,PI}=Math
const ejes={"so_cr92":[[[-6610.2,-6643],[-6641,-6580.8],[-6644.9,-6571.7],[-6651.5,-6551.9],[-6653.5,-6541.8],[-6664.8,-6459.8],[-6666.5,-6445.2],[-6667.6,-6429.5],[-6668.2,-6407.5],[-6668,-6387.9],[-6667.9,-6387],[-6662.5,-6339.4],[-6658.3,-6310.4],[-6649.4,-6279.4],[-6647.1,-6269.7],[-6644.9,-6256.2],[-6644.2,-6243.6],[-6649.7,-6162.3],[-6650.5,-6131],[-6650.8,-6118.8],[-6651,-6045.8],[-6647.7,-6000.1],[-6642.5,-5944.9],[-6639.7,-5901.7],[-6640.4,-5875]]],"so_cl159":[[[-6387.7,-6350.9],[-6390.2,-6346.3],[-6396.9,-6342.6],[-6456.3,-6337.1],[-6462.3,-6338.6],[-6471.3,-6344.7],[-6477.3,-6345.3],[-6528,-6343.7],[-6662.5,-6339.4]],[[-6963,-6411.1],[-6911.6,-6387],[-6876.1,-6370.4],[-6844.2,-6358.2]]],"so_cl161":[[[-6668,-6387.9],[-6528,-6394.5],[-6503.9,-6395.6],[-6495.8,-6392],[-6387,-6403.6]],[[-6910.7,-6470.3],[-6788.3,-6417.4],[-6784,-6414.8],[-6765.5,-6403.3],[-6757.2,-6401.6],[-6707.5,-6395.8],[-6668.3,-6394.2]]],"so_cl158":[[[-7040,-6302.1],[-7032,-6299.8],[-6990,-6285.1],[-6975.2,-6279.4],[-6957.6,-6273.8],[-6936,-6273.1],[-6923.9,-6273.3],[-6861.1,-6273.9],[-6810,-6275.8],[-6784,-6276],[-6760.7,-6276.3],[-6715.7,-6275.5],[-6682.4,-6274.3],[-6648.1,-6274.2]]],"so_cr90":[[[-6166.6,-4351.5],[-6189.5,-4437.1],[-6204.2,-4488.9],[-6210.4,-4517.3],[-6212.7,-4548.4],[-6217.9,-4576.6]],[[-6223.6,-4582.7],[-6229.5,-4595],[-6233.9,-4604.2],[-6254.3,-4663],[-6263.7,-4692.1],[-6272,-4717.7]],[[-6322.5,-4851],[-6332.8,-4878.1],[-6337.7,-4897.4],[-6347.1,-4954.5],[-6353,-4975.9],[-6363.4,-5004.6],[-6375.1,-5034.3],[-6381.7,-5049.2],[-6384,-5059.8],[-6388.4,-5075],[-6394.3,-5102],[-6395.9,-5107]],[[-5967,-4378.5],[-5995.4,-4390.1],[-6004.3,-4392.8],[-6016,-4395.4],[-6036.3,-4399.9],[-6047.4,-4403.8],[-6053.7,-4406.5],[-6066.6,-4414.5],[-6072.2,-4420.3],[-6076.8,-4426.5],[-6082.2,-4435.6],[-6086.6,-4444.4],[-6091.8,-4459],[-6094.2,-4464.4],[-6102.1,-4477.2],[-6108.9,-4485.5],[-6129.2,-4506.2],[-6167.3,-4536]]],"so_cr80":[[[-5473.3,-5107],[-5469.2,-5080.1],[-5463.2,-5048.1],[-5455.7,-5021.1],[-5431.2,-4944.8],[-5422.2,-4914.5],[-5417,-4893.1],[-5413.6,-4874],[-5411.5,-4858.3],[-5411.1,-4851],[-5410.6,-4841.2],[-5411.5,-4824.2],[-5412,-4780.5],[-5411,-4749],[-5406.1,-4717.7],[-5404.1,-4700.4],[-5402.6,-4655.4],[-5401.4,-4641.7],[-5394.4,-4608],[-5390,-4595]],[[-5406.1,-4717.7],[-5434.4,-4740.9],[-5443.2,-4747],[-5451.6,-4751],[-5457.8,-4752.9],[-5464.3,-4753.3],[-5470.4,-4752.1],[-5476.6,-4749.7],[-5481.2,-4746.5],[-5486.4,-4740.3],[-5490.5,-4732.5],[-5502.6,-4705.9],[-5504,-4703.9],[-5511.8,-4692.9],[-5543.9,-4657.2],[-5567.7,-4635],[-5591.6,-4619.2],[-5611.2,-4608.3],[-5621.1,-4604.4],[-5630.7,-4602.9],[-5638.7,-4602.5],[-5650.6,-4599.5],[-5660.4,-4595],[-5662.3,-4594.1],[-5674,-4586.8],[-5713,-4559.1],[-5727.6,-4553],[-5745.6,-4548.6],[-5759.6,-4546.9],[-5760,-4546.9],[-5769.2,-4547.5],[-5788.7,-4554.3],[-5797.9,-4556.4],[-5805.7,-4557.3],[-5822,-4557.9]]],"so_cr88":[[[-6264.1,-5390.4],[-6269.9,-5493],[-6262.3,-5543.6],[-6259.3,-5569.1],[-6256.5,-5598.1],[-6256.3,-5616.4],[-6256.1,-5619],[-6255,-5643.6],[-6253.6,-5651.6],[-6242.6,-5671.1],[-6234.4,-5700.9],[-6234.7,-5726.9],[-6242.7,-5755.1],[-6242.6,-5772.7],[-6241.2,-5812.5],[-6236.8,-5833.2],[-6228.4,-5854.2],[-6223.8,-5875],[-6205.5,-5957.5],[-6196.5,-5986.2],[-6186.2,-6035.5]],[[-6186.2,-6035.5],[-6233.5,-5972.1],[-6253.8,-5936.6],[-6267.5,-5899.2],[-6272,-5890.8],[-6277.7,-5880.1],[-6279.8,-5875],[-6282,-5869.7],[-6293.1,-5818.4],[-6299.1,-5766.7],[-6300.2,-5761.2],[-6313.5,-5718.1],[-6319.3,-5709],[-6328.7,-5701.5]]]}
const N='#ece9e0'
// alto: acabado y color de los pisos de arriba. tableros: fondo y letra. moderno: parte de locales con frente negro entero.
const calles={
 // Carrera 92 en El Salitre y El Pinar: la avenida del sector. Tolete corrido, andén ancho y negocio en cada puerta.
 so_cr92:{lejos:7.5,alto:[['tolete','#ffffff'],['tolete','#e6dcd4'],['tolete','#f2e6dc'],['panete','#d9d5c8'],['tableta','#ffffff'],['panete','#8fb4c9']],tableros:[['#b52f2c',N],['#27508c',N],['#ece9e0','#b52f2c'],['#d8b24a','#2b2b2b'],['#2f6b4a',N],['#1f2124',N]],anden:'anden',moderno:.12,rubros:'carnes comida drogueria tienda panaderia celulares ferreteria fruver peluqueria miscelanea moda papeleria'},
 // Calle 159A: subida de concreto hacia el cerro, casas blancas y de ladrillo con garaje de carga.
 so_cl159:{alto:[['tolete','#ffffff'],['panete','#e6e4dc'],['bloque','#ffffff'],['tolete','#e6dcd4'],['panete','#d7cbb0'],['graniplast','#b9bcb8']],tableros:[['#ece9e0','#27508c'],['#27508c',N],['#b52f2c',N],['#2f6b4a',N]],anden:'cemento',moderno:.04,casa:.34,rubros:'tienda ferreteria panaderia taller peluqueria papeleria comida fruver'},
 // Calle 161: piso de adoquín, tolete con cinta de concreto y bodegas blancas.
 so_cl161:{alto:[['tolete','#ffffff'],['tolete','#f2e6dc'],['tableta','#fff1e4'],['panete','#e2d8a8'],['panete','#d9d5c8'],['graniplast','#c9ccca']],tableros:[['#d8b24a','#9c2f2a'],['#ece9e0','#2f6b4a'],['#b52f2c',N],['#27508c',N],['#8a2f63',N]],anden:'tablon',moderno:.06,casa:.26,rubros:'comida tienda peluqueria panaderia drogueria ferreteria papeleria miscelanea'},
 // Calle 158: la entrada a El Salitre, con mercado, ropa y comida.
 so_cl158:{alto:[['panete','#d9d5c8'],['tolete','#ffffff'],['panete','#c98a5a'],['graniplast','#a8aba6'],['tolete','#f2e6dc'],['panete','#8fae9a']],tableros:[['#2f6b4a',N],['#b52f2c',N],['#d8b24a','#2b2b2b'],['#27508c',N],['#c2447a',N]],anden:'cemento',moderno:.1,rubros:'fruver moda comida panaderia carnes drogueria calzado celulares tienda miscelanea peluqueria'},
 // Carrera 90 y Transversal 88, las calles viejas que llegan a la plaza: ocre, crema y ladrillo, andén de tableta roja.
 so_cr90:{alto:[['panete','#d8b25a'],['tolete','#ffffff'],['panete','#e9e4d4'],['tolete','#f2e6dc'],['panete','#b0604e'],['graniplast','#b9b4a8']],tableros:[['#6b3a2a',N],['#ece9e0','#6b3a2a'],['#27508c',N],['#b52f2c',N],['#1f2124','#dcb53c']],anden:'tablon',moderno:.14,rubros:'papeleria comida optica drogueria moda panaderia peluqueria celulares tienda salsamentaria ferreteria'},
 // Carrera 80 y Calle 146 en Casablanca: calles de cerro, casa de familia y una tienda cada tanto.
 so_cr80:{alto:[['tolete','#ffffff'],['panete','#e6e4dc'],['panete','#9b3f3a'],['tolete','#e6dcd4'],['bloque','#ffffff'],['panete','#8fa9bd']],tableros:[['#b52f2c',N],['#27508c',N],['#ece9e0','#b52f2c'],['#2f6b4a',N],['#d8b24a','#2b2b2b']],anden:'cemento',moderno:.03,casa:.36,rubros:'tienda comida panaderia ferreteria drogueria peluqueria fruver papeleria carnes'},
 // Carreras 88 y 89 en Tuna Alta: autoconstrucción de ladrillo a la vista, verdes hondos y sardinel pintado.
 so_cr88:{alto:[['tolete','#ffffff'],['bloque','#ffffff'],['tolete','#f2e6dc'],['panete','#2f6f66'],['bloque','#f2e6dc'],['panete','#d9cfa8']],tableros:[['#27508c',N],['#b52f2c',N],['#ece9e0','#2f6b4a'],['#d8b24a','#2b2b2b']],anden:'cemento',moderno:.02,casa:.5,rubros:'tienda panaderia peluqueria ferreteria comida fruver papeleria'}
}
// Base de la lámina que queda detrás, rubro para la mercancía del andén y palabras del tablero.
const oficios={
 tienda:['t0','tienda','AUTOSERVICIO','VÍVERES','CIGARRERÍA','LA ESQUINA','GRANOS Y ASEO'],panaderia:['t2','panaderia','PANADERÍA','PAN CALIENTE','PASTELERÍA','PAN Y CAFÉ'],peluqueria:['t4','peluqueria','PELUQUERÍA','BARBERÍA','SALA DE BELLEZA','UÑAS'],
 ferreteria:['ca_ferreteria','ferreteria','FERRETERÍA','ELÉCTRICOS','TORNILLOS','PINTURAS'],papeleria:['t5','papeleria','PAPELERÍA','FOTOCOPIAS','ÚTILES'],comida:['ca_asadero','comida','ASADERO','POLLO BROASTER','POLLO ASADO'],
 miscelanea:['t8','miscelanea','VARIEDADES','PIÑATERÍA','TODO A MIL','JUGUETES'],carnes:['ca_carnes','carnes','CARNES','CARNES FINAS','RES Y CERDO'],drogueria:['t3','drogueria','DROGUERÍA','DROGAS','FARMACIA'],fruver:['t7','fruver','FRUVER','FRUTAS Y VERDURAS','LA COSECHA'],
 moda:['t1','moda','MODA','JEANS','ROPA INTERIOR','CAMISAS','DAMA Y CABALLERO','UNIFORMES'],calzado:['gr_calzado','moda','CALZADO','ZAPATOS','TENIS','BOTAS'],celulares:['t6','celulares','CELULARES','ACCESORIOS','SERVICIO TÉCNICO'],optica:['gr_optica','celulares','ÓPTICA','LENTES'],
 salsamentaria:['c0','carnes','SALSAMENTARIA','QUESOS Y JAMÓN','LÁCTEOS'],cueros:['gr_cueros','ferreteria','CUEROS','MARROQUINERÍA','SUELAS','PIELES'],taller:['ca_taller','llantas','MONTALLANTAS','REPUESTOS','TALLER DE MOTOS','LUBRICANTES']
}
// Pieza sin dibujo: un rincón transparente de la lámina, para callar lo que pondría la casa común.
piezas.nada??=[.976,.92,.994,.99,.95,.1]
export {palabra}
export const ejesComercio=ejes,callesComercio=calles,oficiosComercio=oficios
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map()
for(const k in ejes)for(const p of ejes[k])for(let i=1,largo=0;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-19)/M);a<=floor((max(t[1],t[3])+19)/M);a++)for(let b=floor((min(t[2],t[4])-19)/M);b<=floor((max(t[2],t[4])+19)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// Sitio en la calle: su clave, los metros recorridos y el lado.
// Con (p,q), el rumbo de la fachada, sólo valen las calles por las que corre a lo largo: la Carrera 92 tiene andén ancho y sus
// casas quedan a más de diez metros del eje, donde ya pasan las esquinas de las calles que la cruzan.
function sitioEn(x,z,lejos,p=0,q=0){
 let m=99,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t);if(h<m&&h<(calles[k].lejos??0)+lejos&&(!p&&!q||abs(p*u+q*v)>.8*hypot(u,v))){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0]}}
 return cual
}
anotarCalles(tramos)
export const calleEn=(x,z,lejos=11,p,q)=>sitioEn(x,z,lejos,p,q)?.[0]??null
// ---------- Ganchos de la receta ----------
// Los supermercados llevan su propio frente (subaOrienteSitios.js).
const conMarca=new Set([2207192589,2207192607,2207192651,2207192656,2207204871,2209605160])
export function vestirComercio(q,{r,predio}){
 if(conMarca.has(predio[0])){q.comercio=0;return}
 const ring=predio[3];let sitio=null
 for(let i=0;i<ring.length&&!sitio;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length];const l=hypot(X-x,Z-z);if(l>2.2)sitio=sitioEn((x+X)/2,(z+Z)/2,9.5,(X-x)/l,(Z-z)/l)}
 if(!sitio)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 // El oficio rota con los metros de calle, con otro paso en cada acera: dos vecinos no venden lo mismo.
 q.calle_casablanca=calle;q.puesto_casablanca=[metros,lado];q.turno_casablanca=floor(metros/3.4)+lado*4;q.oficio_casablanca=l[(q.turno_casablanca+lado*5)%l.length]
 q.comercio=azar(id,5)<(C.casa??.12)?0:1
 q.moderno=q.comercio&&azar(id,9)<C.moderno
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 if(r()<.76){const [m,c]=C.alto[floor(r()*C.alto.length)];q.alto=[m,c];if(q.tipo==='obra')q.tipo=m;if(r()<.4)q.bajo=['tolete','tableta','bloque'].includes(m)?['panete',q.abajo]:[m,c]}
 if(q.moderno){q.bajo=['panete','#4b4e52'];q.zocalo=null}
}
export const andenComercio=(x,z)=>{const c=calleEn(x,z,10.5);return c?calles[c].anden:undefined}
// Taller de dibujo de un frente: rectángulos y polígonos en metros de fachada, con o hacia la calle.
const taller=(c,o)=>{
 const {b,P,cara}=c,k={o,r:(s0,s1,y0,y1,col,d=0)=>cara('solid',c.col(col),s0,s1,y0,y1,o+d),
  p:(q,col,d=0)=>{const a=q.reduce((s,[x,y],i)=>{const [X,Y]=q[(i+1)%q.length];return s+x*Y-X*y},0);b.face('solid',(a>0?[...q].reverse():q).map(([s,y])=>P(s,y,o+d)),c.col(col))}}
 // Óvalo de ocho lados en tres paños.
 k.ovalo=(s,y,a,e,col,d=0)=>{const v=t=>[s+a*cos(t*PI/4+PI/8),y+e*sin(t*PI/4+PI/8)];k.p([v(0),v(1),v(2),v(3)],col,d);k.p([v(3),v(4),v(7),v(0)],col,d);k.p([v(4),v(5),v(6),v(7)],col,d)}
 return k
}
// Lo que se ve adentro. s0..s1 es el vano, y0 su piso; mide dos metros veinte de alto.
const vitrinas={
 salsamentaria(k,s0,s1,y,c,g){const w=s1-s0
  k.r(s0,s1,y,y+2.2,'#efe9dc');k.r(s0+.06,s1-.06,y+1.98,y+2.02,'#9a9c9e',.004);for(let i=0,n=floor(w/.24);i<n;i++){const s=s0+.2+i*.24,h=.34+((i*3+g)%3)*.09;k.ovalo(s,y+1.96-h/2,.055,h/2,['#8f3a30','#b0563c','#c98a5a'][(i+g)%3],.008)}
  k.r(s0,s1,y,y+.5,'#f2f3f0',.01);k.r(s0,s1,y+.5,y+1.12,'#bcd6dc',.01);for(let i=0,n=floor(w/.34);i<n;i++)k.r(s0+.1+i*.34,s0+.36+i*.34,y+.58,y+.84,['#f0d47a','#d98a86','#f3ead0','#c0564c'][(i+g)%4],.014);k.r(s0,s1,y+1.1,y+1.16,'#c9ccce',.016)}
}
// Compone el primer piso de la casa: puerta, locales con su vitrina y tableros. Lo que casasPopulares.js pondría después
// en ese piso queda sin pieza («nada»), y los pisos de arriba siguen siendo los suyos.
export function frenteComercio(c){
 const {q,n,L,vuelo,principal,pisos,x,z,u,v,id,poner,lejos,andenEn,losa,col}=c
 if(q.previo_casablanca){Object.assign(q,q.previo_casablanca);q.previo_casablanca=null}
 const C0=calles[q.calle_casablanca]
 if(!C0||!q.comercio||!principal||L<2.6||L>(C0.lejos?44:16)&&q.tipo==='bodega')return
 if(calleEn(x+u*L/2,z+v*L/2,10.5,u,v)!==q.calle_casablanca)return
 const C=calles[q.calle_casablanca],l=C.rubros.split(' '),y=.16+andenEn(L/2),grande=q.tipo==='bloque'||q.tipo==='bodega'
 const puerta=pisos>1&&L>3.7&&!grande,libre=L-.24-(puerta?1.08:0),m=max(1,round(libre/3.1)),w=libre/m,lado=azar(id,3)<.5,s00=.12+(puerta&&lado?1.08:0)
 if(!n)return
 if(puerta){const s=lado?.62:L-.62;poner(q.puerta,s,y,lejos,.95,2.12);if(n===2)losa(s-.55,s+.55,y-.02,.1,.24,col('#ffffff'),'cemento')}
 // Una casa es casi siempre un solo negocio; de nueve metros en adelante, dos o más.
 const uno=L<9&&!grande,cierra=azar(id,21)
 const dice=(e,i)=>{const t=oficios[e];return t[2+(floor((q.turno_casablanca+i)/3)+(id&3))%(t.length-2)]}
 for(let i=0;i<m;i++){
  const s0=s00+i*w+.09,s1=s00+(i+1)*w-.09,s=(s0+s1)/2,e=uno||!i?q.oficio_casablanca:l[(q.turno_casablanca+i*2+3)%l.length],O=oficios[e],W=s1-s0
  // Una de cada siete cortinas está abajo, pero nunca la única.
  if(m>1&&i&&azar(id,31+i)<.24||m===1&&cierra<.07){poner(azar(id,33+i)<.6?'c0':'c2',s,y,lejos,W,2.3);continue}
  // Manda la palabra del tablero; lo que no está en las láminas se dibuja aquí.
  const pieza=vitrinaPara(dice(e,uno?0:i),id+i,O[0]),dibujo=pieza===O[0]&&vitrinas[e];ponerVitrina(c,pieza,s,y,lejos,W,2.3,id+i)
  if(n===2&&dibujo){dibujo(taller(c,lejos+.014),s0+.05,s1-.05,y+.03,c,(q.turno_casablanca+i*3+(id&3))%12)
   const k=taller(c,lejos+.09),t=q.moderno?'#1f2124':'#c9ccca';k.r(s0,s0+.07,y,y+2.3,t);k.r(s1-.07,s1,y,y+2.3,t);k.r(s0,s1,y+2.2,y+2.34,t)}
 }
 // Tablero sobre los locales: uno corrido, o uno por local si venden cosas distintas.
 const Y=pisos>1?vuelo?2.5:2.58:2.46,h=q.moderno?1.02:pisos>1?.62+azar(id,51)*.24:.6,o=(pisos>1?vuelo:0)+.05,k=uno?1:m
 const comun=porNegocio[oficios[q.oficio_casablanca][1]]?.[0];if(n===2&&comun)poner(comun,L/2,Y+.12,o+.02,1.1,.24)
 for(let i=0;i<k;i++){
  const a=(uno?s00:s00+i*w)+.05,b=(uno?s00+libre:s00+(i+1)*w)-.05,e=uno||!i?q.oficio_casablanca:l[(q.turno_casablanca+i*2+3)%l.length],par=q.moderno?C.tableros.find(p=>p[0]==='#1f2124')??['#1f2124',N]:C.tableros[(q.turno_casablanca+i)%C.tableros.length]
  tablero(c,a,b,Y,h,o,par,dice(e,i),dibujoPara(dice(e,i)),azar(id,61+i),null,palabra)
 }
 if(n===2&&!q.moderno&&azar(id,71)<.42){// Toldo corrido bajo el tablero.
  const t=azar(id,73)<.5?q.toldo:C.tableros[(q.turno_casablanca+1)%C.tableros.length][0],a=s00+.04,b=s00+libre-.04,D=(pisos>1?vuelo:0)+.95,Q=[c.P(a,2.44+y-.16,.04),c.P(b,2.44+y-.16,.04),c.P(b,2.2+y-.16,D),c.P(a,2.2+y-.16,D)];c.b.face('solid',Q,col(t));c.b.face('solid',[...Q].reverse(),col(t).multiplyScalar(.6))
  const fr=taller(c,D);for(let i=0,N=max(4,round(libre/.5)),g=(b-a)/N;i<N;i++)fr.r(a+i*g,a+(i+1)*g,2.02+y-.16,2.2+y-.16,i%2?'#ece9e0':t)
 }
 // Aviso de lado, perpendicular a la fachada: caja delgada de dos caras.
 if(n===2&&pisos>1&&azar(id,81)<.2){const par=C.tableros[(q.turno_casablanca+2)%C.tableros.length],s=azar(id,83)<.5?.3:L-.3,a=vuelo+.08,F=col(par[0]),y0=3.35
  for(const d of [-.05,.05]){const Q=[c.P(s+d,y0,a),c.P(s+d,y0,a+.75),c.P(s+d,y0+.75,a+.75),c.P(s+d,y0+.75,a)];c.b.face('solid',d<0?Q:[...Q].reverse(),F)}
  taller(c,a+.75).r(s-.05,s+.05,y0,y0+.75,par[0])}
 // Se apaga lo que casasPopulares.js pondría en este piso, sólo para este lado.
 q.previo_casablanca={comercio:q.comercio,puerta:q.puerta,garaje:q.garaje,reja:q.reja}
 if(!grande)Object.assign(q,{comercio:0,puerta:'nada',garaje:'nada',reja:'nada'})
}

/** La receta del barrio con estas calles encima. */
export const conComercio=B=>({...B,vestir:(q,o)=>{B.vestir?.(q,o);vestirComercio(q,o)},frente:c=>B.frente?.(c)===true||(frenteComercio(c),false),andenFijo:(x,z)=>andenComercio(x,z)??B.andenFijo?.(x,z)})
