// Recetas por barrio para casasPopulares.js: qué acabados, colores, techos y pisos se ven en la calle
// real de cada zona. Para sumar un barrio: copiar una receta, ajustar sus pesos mirando la calle y
// anotar sus celdas en source/casas/celdas.json. Cada familia de casas vive en su archivo. Las listas [valor, peso] se sortean con una semilla
// estable por predio o por calle; las pieles salen de casasPieles.js y las piezas de casasPiezas.js. Las calles comerciales y los
// conjuntos se suman por celda en casasComercio.js: aquí no se importa nada de una sola zona.
import {ruido} from './casasFranjas.js'
import {popular,porvenir} from './casasBase.js'
import {recetas as plana} from './casasPlana.js'
import {recetas as ladera} from './casasLadera.js'
import {recetas as obrero} from './casasObrero.js'
import {recetas as media} from './casasMedia.js'
import {recetas as antiguas} from './casasAntiguas.js'
import {recetas as conjuntos} from './casasConjuntos.js'
import {recetas as norte} from './casasNorte.js'
export const barrios={bosa:popular,porvenir,...plana,...ladera,...obrero,...media,...antiguas,...conjuntos,...norte}
// Calles de Unir, entre Villas de Granada y el humedal: siguen destapadas. Van con la piel de tierra y cemento, no con losas.
const sinPavimento='Calle 73 Calle 73A Calle 73B Calle 73C Calle 74 Calle 74B Calle 76 Calle 76A Calle 76 Bis Carrera 119A Carrera 119B Carrera 119B Bis Carrera 119C Carrera 120 Carrera 120A Carrera 120B Carrera 120C Carrera 120D Carrera 121 Carrera 122 Carrera 122A Carrera 122B Carrera 123A Carrera 123B Carrera 124 Carrera 124A Carrera 125 Carrera 125A Carrera 125B Carrera 126 Carrera 126A'
barrios.conjuntosPopular={...barrios.conjuntosPopular,fijas:{...barrios.conjuntosPopular.fijas,...Object.fromEntries(sinPavimento.split(/ (?=C[ao][lr])/).map(n=>[n,'cemento']))}}
const {floor}=Math
export const azarDeTexto=t=>{let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return((h^h>>>13)>>>0)/4294967296}
export function sortear(v,l){let s=0;for(const [,p] of l)s+=p;s*=v;for(const [e,p] of l)if((s-=p)<0)return e;return l[0][0]}
// Piso de la calle: el mismo para toda la calle aunque cruce varias celdas.
export const calzadaDe=(b,nombre,clase)=>clase>1||!b.calzadas?null:b.fijas?.[nombre]??sortear(azarDeTexto('piso '+nombre),b.calzadas[clase?'principal':'local'])
// Cada vecino hizo su pedazo de andén: cambia cada 5 o 6 m.
export function andenDe(b,x,z,u,v){
 const D=b.tramoAnden,t=floor((x*u+z*v)/(D??5.4)),w=floor((x*v-z*u)/(D??7))
 return [b.andenFijo?.(x,z)??sortear(ruido(t+.37,w+.71),b.andenes),.84+.2*ruido(w+3.3,t+.19)]
}
