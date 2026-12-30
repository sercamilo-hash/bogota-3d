// Gente y puestos de las calles comerciales de El Campín y de las plazas del estadio y de la arena: unos van y vienen, otros conversan
// en pareja. La mueve vendedores.js, con su tope de personas a la vez. Todos son adultos. Calles: source/campin/comercio.mjs.
import {caminan,quietos,puestos} from './campinComercioDatos.js'
const modelos=['hombre17','mujer07','oficina06','hombre20','mujer14','mujer05','hombre07','oficinaf04','hombre05','mujer04']
export const TOPE=24
// Plazoleta del estadio, plaza de la arena y parques de Federmán, el Antiguo Hipódromo, Benjamín Herrera y Santa Marta.
const pasean=[[-742,4286,-739,4332],[-752,4372,-770,4404],[-782,4430,-816,4450],[-975,4243,-984,4268],[-736,4350,-752,4318],[-776,4252,-744,4268],[-1086,3946,-1094,3984],[-1092,4004,-1086,4034],[-1062,3930,-1034,3918],
 [-1490,4262,-1470,4258],[-1516,4240,-1494,4226],[-1460,4236,-1458,4250],[-268,4438,-240,4459],[-236,4445,-224,4438],[-1052,3423,-1049,3444],[-1050,3396,-1043,3406],[-44,4742,-36,4754]]
const charlan=[[-734,4310],[-748,4392],[-800,4436],[-950,4264],[-1090,3972],[-1050,3924],[-1486,4264],[-254,4446],[-1046,3402],[-32,4746]].flatMap(([x,z])=>[[x,z,x+.9,z+.3],[x+.9,z+.3,x,z]])
export const genteCampin=[...[...caminan,...pasean].map((r,i)=>({x:r[0],z:r[1],a:0,modelo:modelos[i%10],ruta:r})),...[...quietos,...charlan].map(([x,z,X,Z],i)=>({x,z,a:Math.atan2(X-x,Z-z),modelo:modelos[(i*3+1)%10]}))]
/** Puestos de tinto, fruta y dulces: vendedores.js los acomoda en el andén más cercano. */
export const puestosCampin=[...puestos.map(([x,z])=>({x,z,cat:'comercial'})),...[[-731,4322,1.2],[-756,4408,.7],[-806,4446,.2],[-1084,3962,-1.6],[-1088,4012,-1.6]].map(([x,z,fija])=>({x,z,fija,cat:'parque'}))]
