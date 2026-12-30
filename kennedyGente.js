// Gente y puestos de Kennedy: carpas de la alameda de Timiza, plaza de La Macarena, Villa del Río y las calles de comercio.
// Los mueve vendedores.js, con su tope de personas a la vez. Las carpas y las canchas salen de kennedyParquesDatos.js.
import * as D from './kennedyParquesDatos.js'
const {atan2,hypot}=Math
const modelos=['mujer05','hombre17','mujer14','hombre07','mujer07','hombre12','mujer08','hombre20','mujer09','hombre04']
const quieto=([x,z,X,Z],i)=>({x,z,a:atan2(X-x,Z-z),modelo:modelos[(i*3+1)%10]}),camina=(ruta,i)=>({x:ruta[0],z:ruta[1],a:0,modelo:modelos[i%10],ruta})
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
// Bajo cada carpa, quien atiende detrás de la mesa y, en una de cada dos, quien compra.
export const carpas=[0,.12,.24,.36,.48,.6,.72].map((t,i)=>{const p=mezcla([-6640,11600],[-6684,11690],t);return [p[0]+(i%2?-5.4:5),p[1]+(i%2?2:-1.6)]})
const enCarpas=carpas.flatMap(([x,z],i)=>[[x-.36,z+1,x+.4,z-1.2],...i%2?[]:[[x+.5,z-1.15,x-.3,z+1]]])
// Fútbol en las dos sintéticas y básquet: van y vienen por su media cancha.
const juego=[...D.futbol.map((r,k)=>[r,k?4:7]),[D.basket[0],3],[D.basket[2],3],[D.villaCanchas[1],3]].flatMap(([[a,b,c,d],n],k)=>Array.from({length:n},(_,i)=>{const u=.18+.64*((i*.618+k*.3)%1),v=.14+.6*((i*.382+k*.17)%1),P=(u,v)=>mezcla(mezcla(a,b,u),mezcla(d,c,u),v);return [...P(u,v),...P(Math.min(.86,Math.max(.14,u+(i%2?.24:-.2))),Math.min(.88,v+.22))]})).filter(([x,z,X,Z])=>hypot(X-x,Z-z)>4)
const plaza=[[-6869,10541,-6872,10538],[-6871,10538.6,-6868,10541],[-6884,10566,-6880,10562],[-6861,10556,-6857,10552]]
const villa=[[-6857,12652,-6853,12648],[-6852,12650,-6856,12653],[-6897,12608,-6903,12618],[-6910,12627,-6903,12618]]
export const genteKennedy=[...[...enCarpas,...plaza,...villa].map(quieto),...juego.map(camina)]
export const puestosKennedy=[
 ...[[-6652,11640],[-6700,11738],[-6779,12080]].map(([x,z])=>({x,z,cat:'parque'})),{x:-6868,z:10560,cat:'parque'},{x:-6846,z:12664,cat:'parque'},
 // La 42 Sur, la 78B, la 79, la 45 Sur y la Primero de Mayo.
 ...[[-7282,11590],[-7352,11553],[-7400,11528],[-7222,11607],[-6773,10048],[-6748,9950],[-6862,10360],[-6928,10590],[-7752,11030],[-7726,10962],[-7780,11112],[-7550,12006],[-7600,11982],[-7752,11920],[-6345,10626],[-6420,10693],[-6262,10548]].map(([x,z])=>({x,z,cat:'comercial'}))
]
