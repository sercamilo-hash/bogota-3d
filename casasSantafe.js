// Santa Fe y el Centro Internacional: las casas de La Macarena, La Perseverancia, Bosque Izquierdo, La Merced y Pardo Rubio,
// y los locales de las calles con más vida de la zona. Parte de las recetas antiguas y de ladera: aquí sólo se decide cuál
// le toca a cada casa, con qué color, y qué cambia en las que dan a una calle comercial. Las celdas de cada receta están en
// source/casas/familias/santafe_celdas.json. Los tableros dicen el oficio y no un negocio real. Ejes: OpenStreetMap (ODbL).
import {porNegocio} from './casasBase.js'
import {recetas as antiguas} from './casasAntiguas.js'
import {recetas as ladera} from './casasLadera.js'
import {trazar,anchoLetras} from './letrasCalle.js'
const {min,max,floor,round,hypot,abs}=Math
const ANDEN=.16,PISO1=2.72,PISO=2.5,L4=[0,0,0,1,1,1,1,0]
const azar=(a,k)=>{const h=Math.imul(a^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
const de=(l,v)=>l[floor(v*l.length)]
// ---------- Calles ----------
const ejes={"mac":[[[1941,7186],[1937,7179],[1935,7175],[1932,7173],[1926,7172],[1920,7172],[1916,7173],[1907,7140],[1906,7133]],[[1906,7133],[1883,7036],[1868,6972],[1855,6915]],[[1756,6995],[1786,6969],[1789,6967],[1797,6960]],[[1908,6874],[1928,6859]],[[1797,6960],[1805,6954],[1855,6915],[1908,6874]],[[1968,7117],[1945,7020],[1930,6956],[1913,6886],[1911,6880],[1908,6874]],[[1945,7020],[1883,7036],[1829,7050],[1826,7050],[1818,7053]],[[1967,7007],[1945,7020]],[[1843,7148],[1850,7147],[1906,7133]],[[1786,6917],[1781,6917]],[[1786,6917],[1793,6947],[1794,6951],[1797,6960],[1803,6988],[1814,7038],[1815,7042],[1818,7053]]],"s30":[[[1753,6739],[1750,6739],[1744,6740]],[[1744,6740],[1737,6740],[1670,6743],[1661,6744],[1652,6744],[1643,6745],[1635,6746],[1621,6748],[1616,6749]],[[1608,6736],[1600,6712]],[[1600,6712],[1585,6716]],[[1755,6677],[1738,6681],[1731,6682]],[[1731,6682],[1735,6697],[1740,6722],[1742,6731],[1744,6740]]],"per":[[[1700,6533],[1703,6548]],[[1676,6420],[1695,6512],[1698,6525],[1699,6529],[1700,6533]],[[1968,6478],[1942,6483],[1914,6489],[1893,6493],[1872,6497],[1855,6501],[1831,6506],[1790,6514],[1769,6519],[1749,6523],[1728,6527]],[[1937,6578],[1913,6583],[1890,6588],[1874,6592],[1848,6598],[1809,6606],[1789,6611],[1769,6615],[1748,6620],[1726,6625],[1719,6626]],[[1789,6611],[1769,6519]],[[1801,6667],[1789,6611]]],"nie":[[[1698,7712],[1698,7715],[1694,7810],[1690,7893],[1690,7898]],[[1585,7489],[1585,7485]],[[1578,7708],[1579,7698],[1579,7680],[1581,7631],[1581,7623],[1582,7605],[1582,7602],[1582,7600],[1582,7597],[1583,7553],[1585,7495],[1585,7493],[1585,7489]],[[1570,7885],[1571,7881],[1571,7879],[1575,7805],[1575,7801]],[[1575,7801],[1578,7716],[1578,7713],[1578,7708]],[[1502,7703],[1496,7703],[1485,7702]],[[1917,7726],[1881,7724],[1866,7723],[1783,7716],[1758,7714],[1730,7713],[1727,7713],[1721,7713],[1717,7713],[1710,7712],[1698,7712]],[[1578,7708],[1575,7707],[1510,7704],[1506,7703],[1502,7703]],[[1698,7712],[1638,7710],[1586,7708],[1582,7708],[1578,7708]],[[1451,7599],[1454,7599]],[[1696,7594],[1700,7593],[1701,7593],[1703,7592],[1707,7592]],[[1509,7600],[1514,7600],[1575,7600],[1577,7600],[1582,7600],[1587,7600],[1682,7597],[1687,7597],[1689,7596],[1691,7596],[1696,7594]],[[1454,7599],[1476,7600],[1480,7600],[1486,7600]],[[1744,7831],[1867,7838],[1895,7839]],[[1496,7795],[1500,7795],[1571,7800],[1575,7801],[1579,7801],[1694,7810]],[[1690,7898],[1577,7880],[1571,7879],[1569,7878],[1496,7867],[1492,7866]]],"k13":[[[1327,6381],[1329,6386],[1331,6394],[1339,6420],[1356,6474],[1379,6544]],[[1274,6211],[1275,6214],[1292,6268]],[[1088,5629],[1090,5635],[1092,5639]],[[1099,5659],[1100,5663],[1117,5715],[1140,5786]],[[1202,5986],[1226,6060],[1240,6104],[1241,6107],[1242,6110],[1243,6113],[1249,6132],[1250,6133],[1271,6201],[1273,6209],[1274,6211]],[[1092,5639],[1096,5651],[1099,5659]],[[1140,5786],[1150,5820],[1163,5865],[1165,5869],[1167,5876],[1177,5908],[1181,5921],[1181,5923],[1191,5952]],[[1292,6268],[1321,6363],[1325,6372],[1326,6377],[1327,6381]],[[1191,5952],[1202,5986]]],"park":[[[227,5851],[218,5827],[213,5815],[180,5733],[176,5725],[173,5717],[169,5707],[159,5682],[149,5659],[145,5649]],[[251,6009],[254,6017],[261,6029],[264,6036],[277,6057],[282,6066],[293,6081],[299,6090],[305,6096],[308,6099]],[[392,6124],[385,6119],[374,6111],[364,6102],[351,6091],[341,6081],[329,6066],[318,6053],[308,6038],[299,6023],[292,6010],[289,6003],[286,5996]],[[131,5712],[137,5727],[144,5746],[146,5752]],[[308,6099],[315,6108],[319,6112],[323,6115],[333,6125],[342,6132],[356,6142],[358,6144],[367,6149],[375,6153]],[[146,5752],[188,5857],[189,5861],[191,5866]],[[191,5866],[195,5875]],[[195,5875],[202,5893],[245,5994],[246,5998],[248,6002],[251,6009]],[[286,5996],[285,5994],[283,5989],[248,5901],[242,5887],[237,5874],[233,5865],[231,5860],[227,5851]]]}
// alto: acabado y color de los pisos de arriba; tableros: fondo y letra; vivas: parte de las casas que son negocio.
const N='#ece9e0',calles={
 // La Macarena, Carrera 4A con 27 y 26C: restaurantes en casa de familia, color, jardineras y pizarra en la puerta.
 mac:{vivas:.62,alto:[['panete','#d9a441'],['panete','#c9705a'],['tolete','#ffffff'],['panete','#cf9490'],['panete','#e6dfcf'],['panete','#97aca4'],['an_ingles','#ecdcd4'],['panete','#b9573f']],tableros:[['#2b2a28','#e8d9b0'],['#7b2d2a',N],['#e6dfcf','#7b2d2a'],['#2f4a42','#e8d9b0'],['#3a4a63',N],['#c98d2e','#2b2a28']],
  rubros:'trattoria cafe galeria bistro libreria tapas helados cocina pizza taberna panaderia cocina',toldos:.45},
 // Calle 30 y Quinta, el corredor de restaurantes frente al Museo: casas bajas pintadas de azul, ocre y magenta.
 s30:{vivas:.8,alto:[['panete','#d8a23c'],['panete','#9a5a80'],['panete','#3f78a8'],['panete','#e4ddcc'],['panete','#c65f3f'],['panete','#5fa39a']],tableros:[['#2b2a28','#e8c55a'],['#f0e8d6','#8a2f2a'],['#8a2f2a',N],['#2d5a78',N]],
  rubros:'cocina parrilla pizza cafe comida panaderia taberna cocina tapas helados',toldos:.6},
 // La Perseverancia por la Quinta y la 32: tienda, chicha y almuerzo.
 per:{vivas:.6,alto:[['panete','#6fa8b8'],['panete','#d8b24e'],['panete','#c98a72'],['panete','#e4dfd0'],['tolete','#ffffff'],['panete','#a9b58a']],tableros:[['#d8b24a','#8a2f2a'],['#e4e2da','#27508c'],['#46714f',N],['#9c3a34',N],['#e4e2da','#8a2f2a']],
  rubros:'tienda comida panaderia carnes peluqueria drogueria cocina ferreteria papeleria taberna',toldos:.35},
 // Las Nieves: fotografía, tatuajes, música y electrónica entre la Séptima y la Décima.
 nie:{vivas:.8,alto:[['tolete','#ffffff'],['an_gres','#ffffff'],['panete','#cfc6b0'],['graniplast','#a9adae'],['quemado','#efe0d6'],['an_sillar','#ffffff']],tableros:[['#27508c',N],['#1f2124','#e0b13a'],['#9c3a34',N],['#e4e2da','#27508c'],['#1f2124',N],['#d8b24a','#2b2b2b'],['#2f7a6b',N]],
  rubros:'fotografia musica comida electronica tatuajes papeleria cafe optica calzado moda panaderia libreria celulares drogueria',toldos:.18},
 // Carrera 13, de la 32 a la 45: droguerías, copias para las universidades, cafés y hoteles.
 k13:{vivas:.92,alto:[['tolete','#fff1e4'],['an_gres','#ffffff'],['panete','#d8d2c2'],['tableta','#ffffff'],['graniplast','#b9bec0'],['quemado','#ecdcd4']],tableros:[['#e4e2da','#b8432f'],['#27508c',N],['#46714f',N],['#e4e2da','#27508c'],['#b8432f',N],['#24262a','#e0b13a'],['#e8b93a','#24262a']],
  rubros:'papeleria comida drogueria cafe optica panaderia celulares pizza libreria tienda helados peluqueria',toldos:.25},
 // Park Way: casas de los cuarenta con café y restaurante en el antejardín.
 park:{vivas:.46,alto:[['panete','#e6e0d2'],['tolete','#ffffff'],['panete','#d8cdb4'],['an_ingles','#f6ece4']],tableros:[['#2f4a42','#e8d9b0'],['#2b2a28',N],['#e6dfcf','#2f4a42'],['#7b2d2a',N]],
  rubros:'cafe cocina panaderia bistro libreria helados taberna pizza',toldos:.5}
}
// dibujo de la vitrina, avisos posibles y negocio con que casasCalle.js escoge lo que sale al andén.
const oficios={
 trattoria:['mesas',['TRATTORIA','PASTAS','OSTERÍA']],bistro:['mesas',['BISTRÓ','COCINA DE AUTOR','LA MESA']],tapas:['mesas',['TAPAS','VINOS Y TAPAS','MEZE']],cocina:['mesas',['RESTAURANTE','COCINA CRIOLLA','AJIACO','PUCHERO'],'comida'],
 parrilla:['mesas',['PARRILLA','CARNES A LA BRASA','ASADOS'],'comida'],pizza:['mesas',['PIZZA','PIZZERÍA','HORNO DE LEÑA']],taberna:['barra',['TABERNA','CERVEZA','BAR','CERVECERÍA']],cafe:['barra',['CAFÉ','TOSTADORES','CAFÉ Y LIBROS']],
 comida:['ca_asadero',['ASADERO','ALMUERZOS','BROASTER'],'comida'],helados:['copas',['HELADOS','POSTRES','PALETAS']],panaderia:['panes',['PANADERÍA','PAN CALIENTE','PASTELERÍA','HOJALDRES'],'panaderia'],
 libreria:['lomos',['LIBRERÍA','LIBROS','LIBROS USADOS']],galeria:['cuadros',['GALERÍA','ARTE','MARQUETERÍA']],drogueria:['cajas',['DROGUERÍA','DROGAS','FARMACIA'],'drogueria'],papeleria:['cuadernos',['PAPELERÍA','FOTOCOPIAS','IMPRESIÓN'],'papeleria'],
 optica:['lentes',['ÓPTICA','GAFAS']],celulares:['telefonos',['CELULARES','ACCESORIOS'],'celulares'],electronica:['telefonos',['ELECTRÓNICA','SONIDO','CÁMARAS']],fotografia:['cuadros',['FOTOGRAFÍA','FOTO ESTUDIO','REVELADO']],
 musica:['guitarras',['INSTRUMENTOS','MÚSICA','GUITARRAS']],tatuajes:['cuadros',['TATUAJES','TATTOO','PIERCING']],peluqueria:['espejos',['PELUQUERÍA','BARBERÍA','UÑAS'],'peluqueria'],
 tienda:['viveres',['TIENDA','CIGARRERÍA','VÍVERES','AUTOSERVICIO'],'tienda'],moda:['t1',['MODA','JEANS','ROPA'],'moda'],calzado:['zapatos',['CALZADO','ZAPATOS']],carnes:['ca_carnes',['CARNES','FAMA'],'carnes'],ferreteria:['ca_ferreteria',['FERRETERÍA','PINTURAS'],'ferreteria']
}
export const ejesSantafe=ejes,callesSantafe=calles,oficiosSantafe=oficios
const tramos=[],M=64,malla=new Map()
for(const k in ejes)for(const p of ejes[k])for(let i=1,largo=0;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],largo],n=tramos.push(t)-1;largo+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-20)/M);a<=floor((max(t[1],t[3])+20)/M);a++)for(let b=floor((min(t[2],t[4])-20)/M);b<=floor((max(t[2],t[4])+20)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
// La Trece y el Park Way son anchas: sus casas quedan más lejos del eje.
const ALCANCE={k13:17,park:19,s30:12,mac:12,per:13,nie:12}
function sitioEn(x,z){
 let m=1,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*t,z-b-v*t)/ALCANCE[k];if(h<m){m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0]}}
 return cual
}
export const calleEn=(x,z)=>sitioEn(x,z)?.[0]??null
// ---------- Letras del tablero ----------
const palabras=new Map(),marca={'\u0301':w=>[[-w/2-.02,1.08],[-w/2+.12,1.08],[-w/2+.24,1.3],[-w/2+.06,1.3]],'\u0303':w=>[[-w/2-.2,1.1],[-w/2+.2,1.14],[-w/2+.2,1.26],[-w/2-.2,1.22]]}
/** Trazos de una palabra centrada en x=0, de alto 1, y su ancho. Cada trazo es un cuadrilátero en sentido contrario al reloj. */
export function palabra(texto,grueso=.15){
 const k=texto+grueso;if(palabras.has(k))return palabras.get(k)
 const l=[];let u=0
 for(const c of texto.normalize('NFD')){
  if(marca[c]){l.push(marca[c](.7).map(([x,y])=>[x+u-.14,y]));continue}
  for(const q of trazar(c,1,{grueso,pasos:9}))l.push(q.map(([x,y])=>[x+u,y]))
  u+=anchoLetras(c,0)+.14
 }
 const W=u-.14,o={ancho:W,trazos:l.map(q=>{const p=q.map(([x,y])=>[x-W/2,y]);return p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%4];return s+a*d-b*c},0)<0?p.reverse():p})}
 palabras.set(k,o);return o
}
const tono=c=>parseInt(c.slice(1),16)
function tablero(c,s0,s1,y,h,o,[fondo,letra],texto,estilo){
 const {b,n,P,cara,col}=c,D=.1;cara('solid',col(fondo),s0,s1,y,y+h,o+D);if(n<2)return
 const F=tono(fondo);for(const q of [[P(s0,y,o),P(s0,y,o+D),P(s1,y,o+D),P(s1,y,o)],[P(s0,y+h,o+D),P(s0,y+h,o),P(s1,y+h,o),P(s1,y+h,o+D)],[P(s0,y,o),P(s0,y+h,o),P(s0,y+h,o+D),P(s0,y,o+D)],[P(s1,y,o+D),P(s1,y+h,o+D),P(s1,y+h,o),P(s1,y,o)]])b.face('solid',q,F)
 const {ancho,trazos}=palabra(texto,estilo?.12:.17),k=min(h*.52,(s1-s0-.36)/ancho),m=(s0+s1)/2,y0=y+(h-k)*.46,co=tono(letra);if(k<.09)return
 for(const q of trazos)b.face('solid',q.map(([a,e])=>P(m-a*k,y0+e*k,o+D+.012)),co)
 // Filete bajo la palabra, o marco delgado: los dos se ven en la zona.
 if(estilo){cara('solid',col(letra),s0+.07,s1-.07,y+.05,y+.075,o+D+.008);cara('solid',col(letra),s0+.07,s1-.07,y+h-.075,y+h-.05,o+D+.008)}
}
// ---------- Vitrinas ----------
const LIBROS=['#8f3d34','#c9b58a','#3f5f80','#4f6f54','#d8d2c0','#6a4a5c','#b98a4c','#2f3a44'],PANES=['#c98a45','#d9a35c','#b87434','#e0b878'],CAJAS=['#f0f0ea','#cfe3d6','#5aa08a','#dfe8ee','#4a7fae','#f0f0ea'],HOJAS=['#b8493e','#cfa53f','#4a7fae','#5f9668','#e6e2d6','#8f5a7a'],HELADO=['#e8a0b0','#f0e0b0','#8a5a3c','#a8cf9a','#f2ede2','#c86a78'],APARATO=['#1f2226','#3a4048','#5a6470','#22303c','#8a929a']
/** Lo que se ve al fondo del local, entre s0 y s1 desde y: todo son caras planas pegadas al muro, detrás del vidrio. */
function vitrina(c,tipo,s0,s1,y,H,o,k){
 const {n,b,P,cara,col,poner,q}=c,W=s1-s0,m=(s0+s1)/2
 if(/^(t\d|ca_)/.test(tipo)){poner(tipo,m,y,o,W,H);return}
 if(q.B.familia==='-antiguas'&&(tipo==='mesas'||tipo==='barra')){poner(tipo==='mesas'?'an_lc0':'an_lc1',m,y,o,W,H);return}
 const R=(color,a,e,l,h,z=.012,mat='solid')=>cara(mat,col(color),max(s0,a),min(s1,e),y+l,y+h,o+z)
 const claro=['cuadros','cajas','lentes','copas','espejos'].includes(tipo),fondo=claro?'#cfcbc0':tipo==='telefonos'?'#262b31':'#33271f'
 R(fondo,s0,s1,0,H,0);if(n<2)return
 const repisas=(filas,l,alto,paso,colores,relleno=.86,tabla='#8a6a4a')=>{
  const g=(H-l-.42)/filas;for(let f=0;f<filas;f++){const Y=l+f*g;R(tabla,s0+.1,s1-.1,Y-.05,Y,.02);const t=max(2,min(9,round((W-.3)/paso))),w=(W-.3)/t;for(let i=0;i<t;i++){const v=azar(k+f*31+i,7);if(v>.94)continue;R(de(colores,azar(k+f*17+i,3)),s0+.15+i*w+w*(1-relleno)/2,s0+.15+(i+1)*w-w*(1-relleno)/2,Y,Y+g*alto*(.72+.28*v),.024)}}
 }
 if(tipo==='mesas'||tipo==='barra'){
  R('#4a3524',s0,s1,0,.5,.004);R('#1f2a26',m-.1,s1-.3,1.15,1.85,.02);for(let i=0;i<4;i++)R('#d8d4c4',m+.02,s1-.5-.1*(i%3),1.3+i*.13,1.325+i*.13,.026)
  for(let i=0,t=max(1,round(W/.95));i<t;i++){const a=s0+(i+.5)*W/t;R('#a87a4a',a-.3,a+.3,.74,.79,.03);R('#5a3f2a',a-.03,a+.03,.1,.74,.028);R('#6b4a30',a-.4,a-.34,.1,.98,.028);R('#6b4a30',a+.34,a+.4,.1,.98,.028);b.face('warm',[P(a-.11,y+H-.5,o+.03),P(a-.07,y+H-.36,o+.03),P(a+.07,y+H-.36,o+.03),P(a+.11,y+H-.5,o+.03)],col('#ffffff'),L4)}
 }else if(tipo==='lomos')repisas(4,.3,.86,.3,LIBROS,.94)
 else if(tipo==='panes'){repisas(3,.98,.5,.24,PANES,.8);R('#e6dfcf',s0+.08,s1-.08,.05,.9,.03);R('#8a5a34',s0+.06,s1-.06,.88,.94,.034);for(let i=0;i<4;i++)R(PANES[i],s0+.2+i*(W-.4)/4,s0+.1+(i+1)*(W-.4)/4,.45,.68,.036)}
 else if(tipo==='cajas'){repisas(3,.98,.7,.3,CAJAS,.82,'#e8e8e2');R('#e9ebe6',s0+.08,s1-.08,.05,.94,.03);R('#2f8a5c',m-.09,m+.09,.3,.72,.036);R('#2f8a5c',m-.21,m+.21,.42,.6,.036)}
 else if(tipo==='viveres'){repisas(3,1.02,.72,.32,['#b8493e','#e6e2d6','#cfa53f','#5f9668','#d8c9a8','#4a7fae'],.8);R('#8a9298',s0+.08,s1-.08,.05,.96,.03);R('#cfdde0',s0+.16,s1-.16,.42,.88,.034);for(let i=0;i<5;i++)R(['#d9a35c','#e8b93a','#c98a45','#e6dfcf','#b87434'][i],s0+.24+i*(W-.48)/5,s0+.18+(i+1)*(W-.48)/5,.48,.7,.038)}
 else if(tipo==='cuadernos'){repisas(3,.95,.8,.32,HOJAS);R('#c9c4b8',s0+.1,s0+.95,.1,.86,.03);R('#3a4048',s0+.16,s0+.89,.6,.8,.034)}
 else if(tipo==='zapatos')repisas(4,.24,.42,.42,['#2a2523','#6a4630','#e6e2d6','#8f3d34','#3f5f80','#a88a5a'],.78)
 else if(tipo==='telefonos')repisas(3,.62,.72,.42,APARATO.concat('#4a90b8','#c9d4da'),.7,'#5a6068')
 else if(tipo==='lentes'){for(let f=0;f<4;f++)for(let i=0,t=max(2,floor(W/.5));i<t;i++){const a=s0+(i+.5)*W/t,Y=.72+f*.34,e=de(['#1f2226','#6a4630','#8f3d34'],azar(k+f*9+i,5));R(e,a-.15,a-.02,Y,Y+.1,.02);R(e,a+.02,a+.15,Y,Y+.1,.02);R(e,a-.04,a+.04,Y+.06,Y+.08,.02)}R('#f0f0ea',s0+.1,s1-.1,.05,.55,.02)}
 else if(tipo==='copas'){R('#e9ebe6',s0+.08,s1-.08,.05,1.02,.02);for(let i=0,t=max(3,round(W/.32));i<t;i++)R(HELADO[(i+k)%6],s0+.16+i*(W-.32)/t,s0+.12+(i+1)*(W-.32)/t,.78,.96,.03);R('#c86a78',s0+.2,s1-.2,1.4,1.95,.02);for(let i=0;i<3;i++)R('#f2ede2',s0+.36,s1-.4-.2*i,1.52+i*.13,1.56+i*.13,.028)}
 else if(tipo==='espejos')for(let i=0,t=max(1,round(W/1.05));i<t;i++){const a=s0+(i+.5)*W/t;R('#8a929a',a-.36,a+.36,.92,1.92,.02);R('#b8c4ca',a-.31,a+.31,.97,1.87,.026);R('#2a2523',a-.24,a+.24,.42,.86,.03);R('#5a6068',a-.05,a+.05,.08,.42,.03)}
 else if(tipo==='cuadros'){for(let i=0,t=max(2,round(W/.85));i<t;i++){const a=s0+(i+.5)*W/t,h=.62+.3*azar(k+i,11),Y=.86+.2*azar(k+i,13);R('#2a2523',a-.32,a+.32,Y,Y+h,.02);R(de(['#e8b93a','#3f78a8','#c65f3f','#e6dfcf','#5f9668','#a9508a'],azar(k+i,17)),a-.27,a+.27,Y+.05,Y+h-.05,.026);R(de(['#2a2523','#e6dfcf','#8f3d34','#2f4a42'],azar(k+i,19)),a-.16,a+.1,Y+.12,Y+h*.6,.032)}}
 else if(tipo==='guitarras')for(let i=0,t=max(2,round(W/.52));i<t;i++){const a=s0+(i+.5)*W/t,e=de(['#b87434','#8f3d34','#d9a35c','#2a2523'],azar(k+i,23)),Y=.6;for(const [w,l,h] of [[.17,0,.3],[.12,.3,.4],[.15,.4,.58]])R(e,a-w,a+w,Y+l,Y+h,.022);R('#2a1c14',a-.05,a+.05,Y+.36,Y+.46,.03);R('#3a2a1c',a-.022,a+.022,Y+.5,Y+1.12,.026);R('#3a2a1c',a-.045,a+.045,Y+1.12,Y+1.26,.026)}
 // Marco y parteluces de aluminio por delante.
 const f=col(claro?'#e4e2da':'#1f2124'),t=max(1,round(W/1.5));for(let i=0;i<=t;i++){const a=s0+.03+(W-.06)*i/t;cara('solid',f,a-.03,a+.03,y,y+H,o+.05)}for(const l of [0,H-.34,H-.06])cara('solid',f,s0,s1,y+l,y+l+.06,o+.052)
}
// ---------- Vestido de las casas que dan a una calle comercial ----------
function aLaCalle(q,{r,pisos,predio}){
 const ring=predio[3];let sitio=null,largo=0
 for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=hypot(X-x,Z-z);if(l<2.4||l<largo)continue;const s=sitioEn((x+X)/2,(z+Z)/2);if(s){sitio=s;largo=l}}
 if(!sitio)return
 const [calle,metros,lado]=sitio,C=calles[calle],id=predio[0],l=C.rubros.split(' ')
 if(azar(id,5)>C.vivas)return
 q.sf=calle;q.comercio=1;q.turno_santafe=floor(metros/6.2)+lado*4;q.semillaSf=id
 q.oficio_santafe=l[(q.turno_santafe*3+lado*5+floor(q.turno_santafe/l.length))%l.length]
 if(q.tipo==='bodega'||q.tipo==='bloque')return
 if(r()<.7){const a=C.alto[floor(r()*C.alto.length)];q.alto=[a[0],a[1]];q.bajo=r()<.6?q.alto:q.bajo;if(q.muro[0]!=='tolete')q.muro=['panete','#c4beb0'];q.recerco=a[0]==='panete'&&r()<.7?'#ece6d6':null}
 q.vuelo=0
 if(q.an){q.an.reja=false;q.an.com=false;q.an.porton=false;q.an.vol=0;q.an.garaje=false}
 if(q.la)q.la=null
}
/** Primer piso de locales con su tablero, y los pisos de arriba si la casa no trae modo propio. */
function frenteComercio(c,base){
 const {q,n,L,E,A,P,b,principal,pisos,x,z,u,v,poner,losa,cara,col,lejos,andenEn,techo}=c,C=calles[q.sf]
 const grande=q.tipo==='bloque'||q.tipo==='bodega'
 if(!principal||L<2.4||sitioEn(x+u*L/2,z+v*L/2)?.[0]!==q.sf)return base?.(c)
 const alto=ANDEN+PISO1-.32
 // La receta dibuja lo de arriba; del primer piso sólo se quitan sus puertas, ventanas y repisas.
 if(q.an){const sube=f=>(m,s,y,...o)=>{if(y>ANDEN+PISO1-.4)f(m,s,y,...o)};base({...c,poner:sube(poner),losa:(a,e,y,...o)=>{if(y>ANDEN+PISO1-.6)losa(a,e,y,...o)}})}
 else if(n||!grande){
  const w=L,vanos=n?max(1,round(w/3.4)):1,g=w/vanos;for(let k=1;k<pisos;k++)for(let j=0;j<vanos;j++){
   const s=(j+.5)*g,y=ANDEN+PISO1+(k-1)*PISO+.72,W=min(g-.7,k%2||g>3?2.4:1.4),o=lejos;if(W<.6)continue
   if(q.recerco&&n)cara('solid',col(q.recerco),s-W/2-.13,s+W/2+.13,y-.13,y+1.53,o-(n===2?.01:.03));poner(W>1.6?q.ventanal??'u0':q.ventana??'s0',s,y,o,W,1.4);if(n===2)losa(s-W/2-.1,s+W/2+.1,y-.1,.1,.14,col('#cfc8b8'))
  }
  if(n===2&&pisos>1)losa(0,L,ANDEN+PISO1+.02,.14,.1,col('#cfc8b8'))
 }
 if(!n){cara('solid',col('#2c2a28'),L*.08,L*.92,ANDEN+.1,ANDEN+2.2,lejos);cara('solid',col(C.tableros[q.turno_santafe%C.tableros.length][0]),L*.04,L*.96,ANDEN+2.3,ANDEN+2.9,lejos+.03);return true}
 const id=q.semillaSf,l=C.rubros.split(' '),porton=pisos>1&&L>4.6?1.15:0,izq=azar(id,29)<.5,a0=porton&&izq?porton:0,W0=L-porton,m=max(1,round(W0/(grande?6:q.sf==='nie'||q.sf==='k13'?6.2:4.6))),w=W0/m
 if(porton){const s=izq?porton/2+.05:L-porton/2-.05,y=ANDEN+andenEn(s);poner(q.B.familia==='-antiguas'?(azar(id,31)<.5?'an_pr1':'an_pe0'):'p3',s,y,lejos,.95,min(2.2,alto-y));if(n===2)losa(s-.62,s+.62,y-.04,.12,.3,col('#a49a88'))}
 for(let i=0;i<m;i++){
  const s0=a0+i*w+.16,s1=a0+(i+1)*w-.16,s=(s0+s1)/2,y=max(ANDEN+andenEn(s0),ANDEN+andenEn(s1)),o=oficios[i?l[((q.turno_santafe+i)*3+floor(q.turno_santafe/l.length))%l.length]:q.oficio_santafe],j=azar(id,17+i),par=C.tableros[(q.turno_santafe+i*2)%C.tableros.length]
  const H=min(2.15,alto-.1-y);if(H<1.5)continue
  // Uno de cada nueve está cerrado: cortina abajo, como en cualquier cuadra.
  if(j<.11)poner(j<.05?'c2':'c0',s,y,lejos,s1-s0,H);else vitrina(c,o[0],s0,s1,y,H,lejos,(id+i*7)>>>0)
  if(n===2){losa(s0-.04,s1+.04,y-.05,.1,.16,col('#8f8a82'));const an=o[2]&&porNegocio[o[2]]?.[0];if(an&&!i)poner(an,s,alto-.05,lejos,1.2,.3)}
  const Y=pisos>1||techo>3.2?alto:techo-.62;tablero(c,s0-.08,s1+.08,Y,.62,lejos,par,o[1][floor(azar(id,37+i)*o[1].length)],j>.5)
  if(azar(id,43+i)<C.toldos){
   const f=.95,t=col(de(['#7b2d2a','#2f4a42','#c98d2e','#e6dfcf','#3a4a63'],azar(id,47+i))),y1=Y-.02,y2=y1-.42,p=[P(s0,y1,.04),P(s0,y2,f),P(s1,y2,f),P(s1,y1,.04)]
   b.face('solid',[p[1],p[0],p[3],p[2]],t,L4);if(n===2){b.face('solid',p,t.clone().multiplyScalar(.5),L4);const g=max(2,round((s1-s0)/.7)),e=(s1-s0)/g;for(let i=0;i<g;i++)cara('solid',i%2?t:t.clone().lerp(col('#f0ead8'),.65),s0+i*e,s0+(i+1)*e,y2-.2,y2,f)}
  }
 }
 // Farol de pared entre el tablero y la ventana.
 if(n===2&&q.sf!=='nie'&&q.sf!=='k13'){const s=izq?L-.14:.14,y=ANDEN+2.05;cara('solid',col('#24262a'),s-.08,s+.08,y,y+.3,.16);b.face('warm',[P(s-.055,y+.04,.168),P(s-.055,y+.25,.168),P(s+.055,y+.25,.168),P(s+.055,y+.04,.168)],col('#ffffff'),L4)}
 return true
}
/** Suma las calles de la zona a una receta: fuera de ellas no cambia nada. */
export const conCalles=B=>({...B,
 vestir(q,a){B.vestir?.call(this,q,a);aLaCalle(q,a)},
 frente(c){return c.q.sf?frenteComercio(c,B.frente):B.frente?.(c)}
})
// ---------- Jardineras de La Macarena ----------
function jardinera(c){
 const {b,n,P,q,L,poner,cara,col,pisos,principal,lejos,plano}=c;if(n<2||!principal||q.sf||pisos<2||azar(q.semilla,61)>.4)return
 const y=ANDEN+PISO1+.38,m=max(1,round(L/3.6)),w=L/m
 for(let j=0;j<m;j++){const s=(j+.5)*w,W=min(1.5,w-1);if(W<.6)continue;const p=(e,h,d)=>P(s+e*W/2,y+h,d);b.face('solid',[p(-1,0,.3),p(-1,.2,.3),p(1,.2,.3),p(1,0,.3)],col('#8a4a34'),L4);b.face('solid',[p(-1,.2,.3),p(-1,.2,.02),p(1,.2,.02),p(1,.2,.3)],col('#4a3524'),L4)
  const g=round(W/.24);for(let i=0;i<g;i++){const e=(i+.5)/g*2-1,h=.32+.16*azar(q.semilla+i,3),t=col(de(['#4f7a3a','#5f8a44','#3f6a34'],azar(q.semilla+i,5)));b.face('solid',[p(e-.13,.16,.16),p(e-.1,h,.24),p(e+.1,h+.04,.24),p(e+.13,.16,.16)],t,L4);if(i%2)b.face('solid',[p(e-.05,h-.06,.26),p(e-.05,h+.04,.26),p(e+.05,h+.04,.26),p(e+.05,h-.06,.26)],col(de(['#c8453a','#d86a8a','#e8c04a'],azar(j+q.semilla,7))),L4)}}
}
// ---------- Recetas ----------
const COLOR=['#d0a14e','#bd7460','#cf9490','#e6dfcf','#97aca4','#ad604b','#cfa9a0','#a9b58a','#dcc48a','#93a4ad','#dcd4c2'],pintable=new Set(['panete','pintado','graniplast','an_gastado'])
const OBRERO=['#6fa8b8','#d8b24e','#c98a72','#a9b58a','#b98a94','#e4dfd0','#cf7a5a','#e0c890','#dcd3bb','#7f9fb8']
const elegir=reparto=>function(q,a){
 const r=azar(a.predio[0],71),v=reparto(r,a);if(v){antiguas[v].vestir.call(antiguas[v],q,a)}
 // El volado del modo edificio pide andén ancho; en estas cuestas no lo hay.
 if(q.an&&pintable.has(q.alto[0])&&azar(a.predio[0],73)<(this.tinta??.7)){
  // El ladrillo pintado de color fuerte no se ve en el barrio: se pinta el pañete.
  if(q.alto[0]==='pintado')q.alto=['panete',q.alto[1]]
  const c=de(this.colores??COLOR,azar(a.predio[0],79));q.alto=[q.alto[0],c];if(azar(a.predio[0],83)<.75)q.bajo=q.alto;q.abajo=c;if(q.an.marco!==undefined)q.an.marco='#ece6d6'}
}
const comun={...antiguas.an_ingles,franjas:null,grafiti:.12}
export const recetas={
 // La Macarena: casa de los cuarenta con teja, bloques de ladrillo de cuatro y cinco pisos, y mucha pintura.
 sfMacarena:conCalles({...comun,tinta:.8,parteViva:.7,vivos:COLOR,andenes:[['tablon',5],['adoquin',4],['anden',3]],fachadas:[['tolete',7],['panete',5],['quemado',2],['an_gres',2],['tableta',1]],
  vestir:elegir((r,{pisos,lote,ficha})=>pisos>3?'an_alto':lote>900?null:ficha[1]===4?(r<.45?'an_soledad':r<.78?'an_ingles':'an_cruces'):r<.5?'an_soledad':r<.72?'an_cruces':'an_centro'),
  frente(c){const s=antiguas.an_ingles.frente(c);jardinera(c);return s}}),
 // Bosque Izquierdo: casas blancas de teja con antejardín, y las inglesas de ladrillo.
 sfBosque:conCalles({...comun,tinta:.75,colores:['#ece8dc','#e6e0d2','#f0ece2','#ece8dc','#d9c9a8','#c9705a'],jardin:true,andenes:[['anden',4],['adoquin',3],['tablon',2]],
  vestir:elegir((r,{pisos,lote,ficha})=>pisos>3?'an_alto':lote>1200?null:r<.5?'an_soledad':'an_ingles')}),
 // La Merced hacia el oriente: el mismo ladrillo inglés de abajo.
 sfMerced:conCalles({...comun,jardin:true}),
 // La Perseverancia: casa obrera de teja y dos colores; donde creció, placa y ladrillo.
 // Son más de 400 casas por cuadra de 256 m: a media distancia van lisas y, de lejos, con el techo plano.
 sfPerseverancia:conCalles({...comun,mediaLisa:true,casa(c){return c.n?antiguas.an_ingles.casa(c):undefined},tinta:.85,parteViva:.75,vivos:OBRERO,colores:OBRERO,negocio:.12,viejas:'panete',
  acabados:{1:[['panete',4],['pelado',2],['obra',2]],2:[['panete',36],['graniplast',10],['pintado',12],['tolete',16],['pelado',6],['obra',8]],3:[['tolete',3],['panete',3],['tableta',1]]},
  fachadas:[['panete',6],['tolete',6],['graniplast',2],['quemado',2]],alero:0,cobertizo:0,volado:{parte:.3,min:.3,max:.5},laminas:[['terraza',42],['eternit',44],['teja',14]],
  andenes:[['tablon',4],['anden',5],['cemento',3]],calzadas:{local:[['losas',6],['asfaltoViejo',4]],principal:[['asfaltoViejo',1]]},
  vestir:elegir((r,{pisos,lote,ficha})=>lote>420?null:pisos<3?(r<(ficha[1]===4||ficha[3]&&ficha[3]<1965?.9:.62)?'an_cruces':null):pisos>3?(r<.5?'an_alto':null):r<.35?'an_alto':null)}),
 // El Paraíso, Pardo Rubio y Cataluña: ladrillo en la cuesta.
 sfPardo:conCalles({...ladera.laderaNorte,mediaLisa:true,parteViva:.42,alero:0,cobertizo:0,yerba:0,gradas:.25,laminas:[['terraza',50],['eternit',42],['teja',8]]})
}
