// Vitrinas, tableros, lonas y avisos de lado de las calles comerciales. Nacieron en Antonio Nariño y hoy son las de toda la ciudad: cada
// módulo de comercio decide sus calles, colores y oficios, y aquí se escoge qué se ve por la puerta según lo que dice el tablero. Los gremios que no traía la lámina común
// (calzado, insumos, cueros, telas, cortinas, botones, bares, muebles, colchones, motos, cascos y gafas), las palabras y los dibujos de
// oficio están en carpinteria-gremios.webp: una cara por vitrina y una por palabra. Los pinta source/narino/gremios/lamina.py.
import {piezas} from './casasPiezas.js'
import {laminaNarino,palabras,blanco} from './narinoLamina.js'
import {porNegocio} from './casasBase.js'
Object.assign(piezas,laminaNarino)
const {min,max,floor,round}=Math,FAM='carpinteria-gremios'
export const azar=(a,k)=>{const h=Math.imul(a^k*7919,0x9e3779b1)>>>0;return ((Math.imul(h^h>>>15,0x85ebca6b)^h>>>13)>>>0)/4294967296}
/** Pieza que se ve por la puerta: la de un gremio tiene dos versiones; las demás son de la lámina común. */
export const vitrinaDe=(pieza,id)=>pieza.startsWith('gr_')?pieza+(azar(id,71)<.5?0:1):pieza
export const hayPalabra=t=>t in palabras
// Qué vitrina va con cada palabra de tablero: manda lo que se lee, no el grupo de oficios en que quedó la palabra. En orden: gana la primera.
const segun=[[/PELUQUERIA CANINA|MASCOTA|VETERIN/,''],[/OPTICA|GAFAS|LENTES/,'gr_optica'],[/TALLER DE MOTO|^MOTOS$|MOTOCICLETA/,'gr_motos'],[/^CASCOS$|LUJOS PARA MOTO/,'gr_cascos'],[/CALZADO|ZAPAT|TENIS|^BOTAS$/,'gr_calzado'],[/SUELA|HORMA|PEGANTE|PLANTILLA/,'gr_insumos'],
 [/CUERO|MARROQ|BOLSO|CORREAS$|SINTETICO|PIELES|MALETA/,'gr_cueros'],[/CORTINA|PERSIANA|BLACKOUT|SABANA|MANTEL/,'gr_cortinas'],[/TELAS?$|PAÑOS|SEDAS|ALGODON|TEXTILES|RETAZOS/,'gr_telas'],[/BOTON|HILOS|HILAZA|ENCAJE|CREMALLERA|CINTAS|LANAS|TEJIDOS|MERCERIA/,'gr_merceria'],
 [/COLCHON|CAMAS|CABECERO|ESPUMAS|CUBRELECHO|LENCERIA|HOGAR TEXTIL|ALCOBAS/,'gr_colchones'],[/MUEBLES|SALAS|COMEDORES/,'gr_muebles'],[/PAN Y VINO|PANAD|^PAN |PASTEL|REPOSTER|TORTAS|TRIGO|ONCES|CAFE Y PAN|CAFE Y TORTAS/,'t2'],[/^BAR$|BAR$|TABERNA|CERVE|CANTINA|DISCOTECA|ROCKOLA|LICOR|VINOS/,'gr_bar'],
 [/DROG|FARMACIA/,'t3'],[/PELUQ|BARBER|BELLEZA|^UÑAS|ESTETICA/,'t4'],[/PAPELERIA|FOTOCOP|UTILES/,'t5'],[/CELULAR|TECNOLOG|RECARGAS/,'t6'],[/FRUVER|FRUTAS|COSECHA/,'t7'],[/VARIEDAD|MISCELANEA|PIÑAT|REGALOS|JUGUETE|TODO A MIL|REMATES|DISFRACES/,'t8'],
 [/ASADERO|BROASTER|POLLO ASADO/,'ca_asadero'],[/RESTAURANTE|ALMUERZO|COMIDA|CORRIENTAZO|DESAYUNO|PIQUETEADERO/,'t9'],[/CARNES|FAMA|RES Y CERDO|CERDO|POLLO FRESCO/,'ca_carnes'],[/FERRETER|PINTURAS$|HERRAJES|TORNILLO|HERRAMIENTA|^ELECTRICOS/,'ca_ferreteria'],
 [/REPUESTO|AUTOPARTE|FRENOS|LLANTAS|TALLER$|ALINEACION|LUBRICANTE/,'ca_taller'],[/SUPERMERCADO|AUTOSERVICIO|VIVERES|CIGARRERIA|MINIMERCADO|^MERCADO$|^TIENDA$|ABARROTES/,'t0'],[/^ROPA|JEANS|^MODA|DAMA|UNIFORMES|CAMISAS|DOTACIONES|PANTALONES|PIJAMAS|BOUTIQUE/,'t1']]
// Dibujo del tablero que le toca a cada vitrina.
const dibujoDe={gr_optica:'gafas',gr_motos:'moto',gr_cascos:'moto',gr_calzado:'zapato',gr_insumos:'suela',gr_cueros:'piel',gr_cortinas:'rollo',gr_telas:'rollo',gr_merceria:'boton',gr_colchones:'sofa',gr_muebles:'sofa',gr_bar:'jarra',t0:'bolsa',t1:'gancho',t2:'pan',t3:'cruz',t4:'poste',t5:'lapiz',t6:'celular',t7:'fruta',t8:'globo',t9:'olla',ca_asadero:'olla',ca_carnes:'res',ca_ferreteria:'llave',ca_taller:'rueda'}
const leidas=new Map(),leer=t=>{if(!leidas.has(t)){const s=t.normalize('NFD').replace(/(?<!N)\u0303|\u0301/g,'').normalize('NFC');leidas.set(t,segun.find(([r])=>r.test(s))?.[1]||null)}return leidas.get(t)}
/** Vitrina de lo que dice el tablero; si la palabra no trae una (un nombre propio, un lavaseco), la que diga `otra`. */
export const vitrinaPara=(texto,id,otra=null)=>{const p=texto&&leer(texto);return p?vitrinaDe(p,id):otra&&vitrinaDe(otra,id)}
export const dibujoPara=(texto,otra=null)=>dibujoDe[texto&&leer(texto)]??otra
// De noche las vitrinas y las palabras alumbran (LUZ, en casasPopulares.js) según el tono con que se ponen; de día no se nota. En las láminas
// de comercio, blanco es prendida y un punto menos, apagada. En las comunes, que usa toda la ciudad, blanco es lo de siempre y #fefefe,
// prendida. Bares, comidas, droguerías, panaderías y tiendas siguen abiertos; de los demás, la mitad.
const trasnocha=/^(gr_bar|t0|t2|t3|t9|ca_asadero)/
export const luzDe=(pieza,id)=>{const abre=trasnocha.test(pieza)||azar(id,97)<.5;return /^(gr_|t[2-9])/.test(pieza)?abre?'#ffffff':'#f4f4f4':abre&&!/^c\d/.test(pieza)?'#fefefe':'#ffffff'}
// Avisos pintados de la lámina común que dicen lo de su negocio. Cada negocio trae alguno de otro (una óptica entre las droguerías, una
// bicicletería entre los talleres), que en estas calles no iría con su vitrina.
const ajeno=/^ca_a_(drogueria[12]|moda2|celulares1|llantas2|ferreteria3)$/
export const avisosPropios=negocio=>(porNegocio[negocio]??[]).filter(n=>!ajeno.test(n))
/** Pone una vitrina en su vano. Las anchas se parten en dos para que no se estiren. */
export function ponerVitrina({n,poner},pieza,s,y,o,w,h,id){
 const luz=luzDe(pieza,id),m=n===2&&w>3.75?2:1;for(let i=0;i<m;i++)poner(i&&pieza.startsWith('gr_')?pieza.slice(0,-1)+(pieza.endsWith('0')?1:0):pieza,s+(i-(m-1)/2)*w/m,y,o,w/m,h,luz)
}
// Celdas por donde pasan calles de comercio: sólo ellas piden estas láminas (prepararCelda, en casasPopulares.js).
export const celdasComercio=new Set()
/** Anota una calle por sus tramos [clave, x, z, x, z, …], con lo que alcanza a cada lado. */
export function anotarCalles(tramos,alcance=20){
 for(const [,a,b,c,d] of tramos)for(let i=0,m=Math.ceil(Math.hypot(c-a,d-b)/40)||1;i<=m;i++){const x=a+(c-a)*i/m,z=b+(d-b)*i/m;for(const u of [-alcance,alcance])for(const v of [-alcance,alcance])celdasComercio.add(floor((x+u+128)/256)+'_'+floor((z+v+243)/256))}
}
/** Una cara del color que se pida, pintada con el cuadro blanco de la lámina: de noche alumbra como las palabras. */
export const encendida=(b,p,color)=>b.face(FAM,p,color,p.flatMap(()=>blanco))
/** Tablero de un local. s0 y s1, sus puntas; y, la base; o, la cara de atrás. Con `pieza`, un aviso pintado de la lámina común; si no, la
 *  palabra teñida del color del tablero, con el dibujo del oficio a un lado, y franja o filete según `j`. La palabra que no está en la
 *  lámina va en los trazos de `trazar`. */
export function tablero(c,s0,s1,y,h,o,[fondo,letra,detalle=letra],texto,dibujo,j,pieza,trazar){
 const {b,n,P,cara,col,poner}=c,D=!pieza&&j>.82?.04:.12,L=s1-s0,F=col(fondo);cara('solid',F,s0,s1,y,y+h,o+D);if(n<2)return
 const canto=(...q)=>b.face('solid',q,F);canto(P(s0,y,o),P(s0,y,o+D),P(s1,y,o+D),P(s1,y,o));canto(P(s0,y,o),P(s0,y+h,o),P(s0,y+h,o+D),P(s0,y,o+D));canto(P(s1,y,o+D),P(s1,y+h,o+D),P(s1,y+h,o),P(s1,y,o))
 if(pieza){const w=min(L-.16,h*3.9);poner(pieza,(s0+s1)/2,y+(h-w*.2)/2,o+D+.012,w,w*.2);return}
 if(j<.24)cara('solid',col(letra),s0+.05,s1-.05,y+.05,y+.09,o+D+.006);else if(j<.5)cara('solid',col(detalle),s0,s1,y,y+.12,o+D+.006)
 const con=dibujo&&L>2.3&&!(j>=.24&&j<.34),lado=con?min(h*.7,.66):0,enLamina=palabras[texto],trazos=enLamina?null:trazar(texto,.2),[u0,v0,u1,v1,ancho]=enLamina??[0,0,0,0,trazos.ancho],util=L-.3-(con?lado+.14:0),H=min(h*.52,util/ancho*1.25);if(H<.09)return
 // P crece hacia la izquierda de quien mira el frente: el dibujo va del lado de s1.
 const w=min(H*1.08*ancho,util),total=w+(con?lado+.14:0),izq=(s0+s1)/2+total/2,d=izq-total,z=o+D+.014,a=y+h*(j>=.24&&j<.5?.54:.48)-H*.62,t=a+H*1.52
 if(trazos)for(const q of trazos.trazos)encendida(b,q.map(([u,v])=>P(d+w/2-u*w/ancho,y+h*(j>=.24&&j<.5?.54:.48)+(v-.5)*H,z)),col(letra))
 else b.face(FAM,[P(d,a,z),P(d,t,z),P(d+w,t,z),P(d+w,a,z)],col(letra),[u1,1-v0,u1,1-v1,u0,1-v1,u0,1-v0])
 if(con)poner('gi_'+dibujo,izq-lado/2,y+(h-lado)/2,z,lado,lado)
}
// Lona inclinada con su faldón, por debajo del tablero.
export function lona(c,s0,s1,y,o,color){
 // Donde la calle pasa pegada a la fachada no cabe: quedaba sobre los carros.
 if([s0,s1].some(s=>{const [x,,z]=c.P(s,0,o+.95);return c.q?.enVia?.(x,z)}))return
 const {b,P,cara,col,n}=c,f=o+.95,q=[P(s0,y,o),P(s0,y-.34,f),P(s1,y-.34,f),P(s1,y,o)];b.face('solid',[q[1],q[0],q[3],q[2]],col(color));cara('solid',col(color).multiplyScalar(.86),s0,s1,y-.55,y-.34,f)
 if(n===2)b.face('solid',q,col(color).multiplyScalar(.55))
}
// Aviso de lado, perpendicular a la fachada, con sus dos caras.
export function bandera({b,P,vuelo,col},pieza,s,y){
 const [a,g,e,k,,,fam='']=piezas[pieza],i=vuelo+.1,f=i+.55;for(const [A,E,d] of [[i,f,-.012],[f,i,.012]])b.face('carpinteria'+fam,[P(s+d,y,A),P(s+d,y+1.7,A),P(s+d,y+1.7,E),P(s+d,y,E)],col('#ffffff'),[e,1-g,e,1-k,a,1-k,a,1-g])
}
const ROLLOS=[0xc23b4a,0x2f6fae,0xe2b23c,0x3f8f62,0x7b4a96,0xe9e4d6,0xd86a92,0x56a7ae],banderas={panaderia:'n0',papeleria:'n1',comida:'n3'}
/** Primer piso de una casa con comercio: una puerta a los pisos de arriba y, bajo cada tablero, la vitrina de lo que ese tablero dice.
 *  C: la calle (tableros, toldos, toldo, valla). turno: por dónde va el orden de la calle. cual(i,s): el oficio del local i, a s metros de la punta,
 *  [vitrina, negocio de casasBase.js que saca su mercancía al andén, dibujo, palabras del tablero…]. trazar: letra para las que no están en la lámina. */
export function primerPiso(c,{C,turno,cual,trazar}){
 const {q,n,L,vuelo,principal,pisos,x,z,u,v,id,poner,lejos,andenEn,altura,piso}=c,grande=q.tipo==='bloque'||q.tipo==='bodega'
 if(!grande)c.bajo=true
 const dice=(t,i)=>t[3+(floor(turno/3)+i+(id&1))%(t.length-3)],primera=cual(0,L/2)
 if(!n){if(!grande)poner('t0',L/2,.16+andenEn(L/2),lejos,min(L*.7,4.5),2.1);return}
 const sube=max(0,altura(x,z)-piso,altura(x+u*L,z+v*L)-piso)*.6,m=grande?max(1,round(L/6)):L<8?1:round(L/5.4)
 // La puerta de la escalera va en una punta y no lleva tablero encima si la casa es ancha. En las esquinas los dos lados llevan local.
 const puerta=!grande&&principal&&L>3.9?1.25:0,alFinal=azar(id,3)<.5,a0=puerta&&!alFinal?puerta:0,w=(L-puerta)/m
 const y=(grande?2.72:vuelo?2.5:2.36)+sube,h=grande?.95:pisos>1?.84:.7,o=vuelo+.05,alto=min(2.3,y-.2-sube)
 const ponga=(k,s,ancho,H=alto)=>poner(k,s,.16+andenEn(s),lejos,ancho,H)
 if(puerta){const s=alFinal?L-.66:.66;ponga(q.puerta??'p1',s,.95,2.15);if(n===2)poner('m0',s+(alFinal?-.72:.72),1.4,lejos,.4,.34)}
 for(let i=0;i<m;i++){
  const b0=a0+i*w;let s0=(m===1&&L<8?0:b0)+.06,s1=(m===1&&L<8?L:b0+w)-.06
  const t=cual(i,b0+w/2),j=azar(id,17+i),par=C.tableros[(turno+i)%C.tableros.length],propios=avisosPropios(t[1]),texto=dice(t,i),vitrina=vitrinaPara(texto,id+i,t[0])
  // Los avisos pintados de la lámina común dicen el negocio, no la palabra: sólo van donde la vitrina es la de ese negocio.
  const pintado=propios.length&&vitrina===t[0]&&t[0]!=='ca_taller'&&azar(id,29+i)<.2&&propios[floor(azar(id,31+i)*propios.length)]
  if(grande){if(n===2){const s=b0+w/2;if(j<.14)poner('c2',s,.16+andenEn(s),lejos+.03,min(3.4,w-.5),2.3);else ponerVitrina(c,vitrina,s,.16+andenEn(s),lejos+.03,min(3.4,w-.5),2.3,id+i)}} // el bloque trae ventanas abajo: aquí van los locales
  else{
   // Una vitrina de hasta 3,2 m; lo que sobra es media cortina, reja o el garaje de la casa.
   const V=min(3.2,w-.3),sobra=w-.3-V-.2,izq=azar(id,23+i)<.5;let s=b0+.15+V/2
   if(sobra>.9&&izq)s+=sobra+.2
   if(j>.93&&m>1)ponga('c0',s,V);else ponerVitrina(c,vitrina,s,.16+andenEn(s),lejos,V,alto,id+i)
   if(sobra>.9){const e=izq?b0+.15+sobra/2:b0+w-.15-sobra/2;if(sobra>2){ponga(azar(id,37+i)<.5?q.garaje??'g0':'c2',e,min(2.8,sobra),2.2);s0=max(s0,s-V/2-.25);s1=min(s1,s+V/2+.25)} // el tablero, sólo sobre su vitrina
    else{poner(q.reja??'v0',e,.94+andenEn(e),lejos,min(1.7,sobra),1.38)}}
  }
  // El aviso común queda detrás del tablero: por él sabe casasCalle.js qué mercancía sale al andén.
  if(n===2&&propios.length&&!i&&q.comercio)poner(propios[0],(s0+s1)/2,y+.1,o+.02,1.2,.3)
  tablero(c,s0,s1,y,h,o,par,texto,dibujoPara(texto,t[2]),j,pintado,trazar)
  // Los bares llevan una línea de luz bajo el tablero, como los de Kennedy.
  if(n===2&&vitrina?.startsWith('gr_bar'))c.b.face('warm',[c.P(s0+.1,y-.06,o+.1),c.P(s0+.1,y-.025,o+.1),c.P(s1-.1,y-.025,o+.1),c.P(s1-.1,y-.06,o+.1)],c.col('#ffffff'),[0,0,0,1,1,1,1,0])
  // Rollos de tela recostados junto a la puerta.
  if(n===2&&vitrina?.startsWith('gr_telas')&&!grande&&azar(id,67+i)<.6)for(let j=0;j<3;j++){const s=s0+.14+j*.2,y0=.16+andenEn(s),h=1.25+azar(id,73+j)*.4;c.b.rod('solid',ROLLOS[(id+j*5+i)%8],c.P(s,y0,.34),c.P(s,y0+h,.13),.085,.085,6)}
  if(azar(id,61+i)<(C.toldo??(vuelo>.3?0:.24)))lona(c,s0+.05,s1-.05,y-.03,vuelo+.03,q.toldo??C.toldos?.[0]??'#a8483e')
  if(n===2&&!grande&&pisos>1&&banderas[t[1]]&&azar(id,53+i)<.6)bandera(c,banderas[t[1]],alFinal?s0+.3:s1-.3,3.5+sube)
 }
 // Aviso grande sobre el segundo piso, como en las casas que son un solo negocio.
 if(!grande&&pisos>2&&L>4&&azar(id,41)<C.valla){const texto=dice(primera,0);tablero(c,.12,L-.12,3.62+sube,1.5,vuelo+.03,C.tableros[floor(azar(id,43)*C.tableros.length)],texto,dibujoPara(texto,primera[2]),.1+azar(id,47)*.6,null,trazar)}
}
/** La receta del barrio sin sus propios locales ni avisos del primer piso: quedarían detrás de los de la calle. */
export const sinBajo=c=>({...c,poner:(m,s,y,...o)=>y>2.95&&c.poner(m,s,y,...o)})
