// Gente y puestos de las calles comerciales de Los Mártires, la plaza de las hierbas, los parques y la explanada de la Carrera 32: unos
// van y vienen, otros conversan en pareja o atienden. La mueve vendedores.js, con su tope de personas a la vez. Todos son adultos.
// Calles: source/martires/comercio.mjs.
import {caminan,quietos,puestos} from './martiresComercioDatos.js'
const modelos=['hombre17','mujer07','oficina06','hombre20','mujer14','mujer05','hombre07','oficinaf04','hombre05','mujer04']
export const TOPE=24
// Parques Ricaurte, La Pepita, Cundinamarca y Pensilvania; explanada; atrio del Ricaurte; jardín de la sede de salud.
export const pasean=[[-629,8820,-631.6,8854],[-648,8835.6,-606,8841.6],[-684,8823,-668,8820.6],[-250,8757,-245,8757.6],[-1142,7634,-1129,7655.4],[-1118.4,7630,-1125,7652],[-1286,8874,-1250,8882.6],[-1244,8884,-1214,8891.4],[-1246.4,8840,-1239,8875],[-626,7376,-620,7448],[-560,7384,-572,7470],[-608,7352,-560,7364],[-899,8262,-902,8306],[-908,8349,-906,8378]]
export const charlan=[[-655,8824.6],[-612.8,8802.6],[-606,8838],[-262,8780.6],[-251.6,8716],[-1140,7626],[-1110.6,7626],[-1144,7646],[-1262,8878],[-1217,8842],[-640,7352],[-630,7424],[-560,7440],[-893,8304]].flatMap(([x,z])=>[[x,z,x+.9,z+.3],[x+.9,z+.3,x,z]])
// Quien atiende las mesas de hierba de Samper Mendoza, detrás del mesón, y quien compra al frente.
export const enMesas=[]
{
 const o=[-24,7226.4],b=[20.6,7253.6],l=Math.hypot(b[0]-o[0],b[1]-o[1]),d=[(b[0]-o[0])/l,(b[1]-o[1])/l],n=[d[1],-d[0]],w=[-d[1],d[0]] // norte y hacia el sur por la 26
 for(let i=0;i<8;i+=2){const t=7.3+i*5.2;enMesas.push([o[0]+d[0]*t+n[0]*.5,o[1]+d[1]*t+n[1]*.5,n[0],n[1]],[o[0]+d[0]*(t+.8)+n[0]*2.6,o[1]+d[1]*(t+.8)+n[1]*2.6,-n[0],-n[1]])}
 for(let i=0;i<8;i+=2){const t=6.3+i*5.2;enMesas.push([o[0]+w[0]*t-d[0]*.5,o[1]+w[1]*t-d[1]*.5,-d[0],-d[1]],[o[0]+w[0]*(t+.8)-d[0]*2.6,o[1]+w[1]*(t+.8)-d[1]*2.6,d[0],d[1]])}
}
export const genteMartires=[...[...caminan,...pasean].map((r,i)=>({x:r[0],z:r[1],a:0,modelo:modelos[i%10],ruta:r})),...[...quietos,...charlan].map(([x,z,X,Z],i)=>({x,z,a:Math.atan2(X-x,Z-z),modelo:modelos[(i*3+1)%10]})),...enMesas.map(([x,z,u,v],i)=>({x,z,a:Math.atan2(u,v),modelo:i%2?modelos[(i*3+2)%10]:['mujer09','obrero01','mujer14','hombre12'][i/2%4]}))]
/** Puestos de tinto, fruta y dulces: vendedores.js los acomoda en el andén más cercano. */
export const puestosMartires=puestos.map(([x,z])=>({x,z,cat:'comercial'}))
