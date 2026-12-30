// Suelo de Ciudad Bolívar fuera de las calles: la tierra amarilla de las canteras (Cerro Colorado, el Tunjuelo y las del occidente), el
// monte de la ladera donde el mapa dejaba concreto liso, y las lagunas de los fosos con el agua a nivel: la orilla la hace el terreno.
// Las canteras y los caminos están trazados a mano mirando la aérea; el contorno de los colegios es de OpenStreetMap (ODbL).
import {cargarPagina} from './relieve.js'
import {estaciones} from './cableBolivar.js'
const {floor,min,max,hypot,ceil,sin,abs}=Math
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const dentro=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
export const canteras=[
 // Cerro Colorado.
 [[-4870,16620],[-4800,16640],[-4700,16700],[-4600,16740],[-4480,16700],[-4380,16640],[-4290,16660],[-4250,16720],[-4200,16800],[-4190,16920],[-4230,17010],[-4250,17090],[-4300,17110],[-4330,17290],[-4430,17230],[-4490,17080],[-4540,17010],[-4600,17080],[-4620,16990],[-4560,16900],[-4640,16820],[-4760,16780],[-4860,16720]],
 [[-4860,16880],[-4790,16870],[-4740,16930],[-4690,17000],[-4690,17110],[-4750,17150],[-4820,17050],[-4830,16980]],
 [[-5000,16820],[-4950,16790],[-4900,16860],[-4960,16930],[-5000,16900]],
 [[-4190,16570],[-4080,16540],[-3990,16580],[-3970,16700],[-4030,16760],[-4110,16700],[-4160,16640]],
 [[-4010,17400],[-3960,17290],[-3870,17260],[-3830,17340],[-3900,17400],[-3950,17460]],
 // Occidente, hacia Quiba.
 [[-6390,17000],[-6290,17000],[-6220,17130],[-6160,17300],[-6130,17390],[-6220,17390],[-6290,17320],[-6360,17330],[-6390,17200]],
 [[-6720,16950],[-6580,16860],[-6460,16860],[-6400,16900],[-6560,16960],[-6680,17040]],
 [[-5930,17730],[-5850,17760],[-5940,17900],[-6000,18000],[-6110,17990],[-6060,17900],[-5980,17820]],
 [[-5940,17400],[-5860,17380],[-5850,17440],[-5930,17460]],
 [[-5800,17510],[-5720,17520],[-5720,17650],[-5790,17640]],
 // Trituradoras y botaderos del Tunjuelo, junto a la Avenida Boyacá.
 [[-1775,16760],[-1610,16640],[-1400,16545],[-1240,16560],[-1210,16640],[-1400,16880],[-1440,16980],[-1540,16990],[-1690,16960],[-1750,16860]],
 [[-1210,16640],[-960,16580],[-830,16520],[-760,16510],[-1000,16640],[-1200,16700]],
 [[-1560,17040],[-1430,17080],[-1000,17330],[-880,17480],[-860,17560],[-930,17540],[-1100,17440],[-1400,17260],[-1560,17130]]
]
// Caminos de volqueta: [ancho, puntos].
export const caminos=[
 [20,[[-5130,16372],[-5090,16400],[-4990,16480],[-4900,16470],[-4800,16452],[-4640,16500],[-4540,16560],[-4440,16620],[-4380,16650]]],
 [9,[[-5090,16400],[-5030,16480],[-5040,16600],[-5010,16740],[-4980,16820]]],
 [10,[[-5320,16880],[-5390,16960],[-5480,17100],[-5490,17200],[-5560,17300],[-5575,17450],[-5560,17560],[-5500,17790],[-5400,17960],[-5330,18200],[-5240,18420]]],
 [8,[[-5575,17460],[-5680,17420],[-5760,17425],[-5860,17450],[-5895,17560],[-5900,17740]]],
 [6,[[-4660,17170],[-4630,17230],[-4560,17300],[-4480,17450],[-4440,17520]]],[5,[[-4640,17235],[-4575,17330],[-4570,17470],[-4640,17600],[-4760,17700]]]
]
// Lotes sin pavimentar que parquean camiones: tierra apisonada.
export const lotes=[[[-1985,16905],[-1955,16893],[-1885,16900],[-1868,16925],[-1905,16975],[-1945,16960]],[[-2050,17130],[-2030,17150],[-2020,17175],[-2060,17205],[-2098,17180]]]
// Lagunas: nivel del agua y tono. El foso manda la forma.
export const lagunas=[
 {nombre:'Embalse seco de Cantarrana',caja:[-1580,-1130,15840,16440],y:-13.5,tono:0x7f9a78},
 {nombre:'Pozo del Tunjuelo',caja:[-1700,-1380,16540,16920],y:-15.5,tono:0x6f8f8b},
 {nombre:'Laguna Santa María',caja:[-1240,-800,16440,16880],y:-13,tono:0x5f8286},
 {nombre:'Pozo Azul',caja:[-1240,-900,16900,17190],y:-11,tono:0x4f7f8c}
]
export const colegios=[[[-4439,17865],[-4394,17856],[-4377,17952],[-4421,17960]],[[-3996,18635],[-3955,18643],[-3987,18812],[-4033,18826],[-4030,18813],[-4049,18810],[-4024,18653],[-4005,18654]],[[-2549,15936],[-2517,15970],[-2453,15900],[-2514,15894]],[[-4051,17889],[-4047,17898],[-4043,17905],[-4011,17889],[-4015,17882],[-4006,17878],[-4009,17872],[-4018,17876],[-4019,17873]],[[-3249,17448],[-3236,17441],[-3235,17424],[-3212,17424],[-3213,17456],[-3220,17460],[-3237,17469],[-3238,17468],[-3241,17462],[-3243,17459]],[[-3210,16743],[-3205,16743],[-3204,16732],[-3194,16732],[-3195,16744],[-3186,16745],[-3188,16777],[-3201,16776],[-3212,16775]],[[-1838,16894],[-1817,16978],[-1793,17029],[-1871,17098],[-1936,17155],[-1992,17087],[-1937,17018]],[[-3175,18550],[-3156,18588],[-3143,18581],[-3162,18543]],[[-2462,17971],[-2492,17907],[-2518,17843],[-2565,17866],[-2600,17880],[-2647,17893],[-2654,17895],[-2679,17904],[-2702,17914],[-2727,17925],[-2702,17977],[-2695,17990],[-2653,17970],[-2649,17978],[-2622,17986],[-2593,18019],[-2576,18017],[-2560,18008],[-2556,18014],[-2538,18005],[-2536,18010],[-2517,18002],[-2499,17994],[-2474,17979],[-2473,17976],[-2468,17974]],[[-2100,16259],[-2067,16329],[-2031,16312],[-2064,16242]],[[-3793,16206],[-3760,16239],[-3730,16209],[-3746,16193],[-3763,16176]],[[-3670,16187],[-3695,16211],[-3683,16225],[-3728,16268],[-3718,16217],[-3722,16212],[-3714,16194],[-3687,16169]],[[-411,15424],[-378,15450],[-404,15484],[-437,15458]],[[-3305,16185],[-3248,16354],[-3236,16379],[-3205,16370],[-3258,16228],[-3269,16231],[-3279,16200],[-3275,16199],[-3282,16177]],[[-2960,15998],[-2921,16022],[-2889,15971],[-2928,15947]],[[-2725,16412],[-2744,16437],[-2634,16502],[-2631,16501],[-2634,16495],[-2635,16485],[-2636,16472],[-2636,16461],[-2637,16453],[-2638,16447],[-2641,16441],[-2647,16432],[-2655,16423],[-2665,16415],[-2677,16440],[-2685,16438]],[[-2718,16817],[-2669,16809],[-2667,16790],[-2669,16782],[-2674,16776],[-2682,16772],[-2688,16772],[-2694,16773],[-2699,16779]],[[-4176,17659],[-4173,17682],[-4142,17678],[-4144,17666],[-4145,17654],[-4146,17654],[-4175,17659]],[[-2304,16569],[-2322,16583],[-2291,16627],[-2273,16616]],[[-1975,16905],[-1981,16913],[-1909,16964],[-1854,16897],[-1889,16871],[-1941,16919]],[[-1639,17343],[-1640,17354],[-1656,17354],[-1639,17390],[-1633,17393],[-1588,17357],[-1595,17348]],[[-1516,17599],[-1502,17620],[-1478,17603],[-1474,17594],[-1485,17578]],[[-3610,16682],[-3582,16699],[-3575,16689],[-3578,16673]],[[-3302,17330],[-3278,17350],[-3231,17319],[-3238,17297],[-3256,17304],[-3277,17300]],[[-2941,17629],[-2907,17617],[-2877,17601],[-2843,17628],[-2915,17700]],[[-2941,17497],[-2958,17581],[-2941,17629],[-2907,17617],[-2877,17601],[-2843,17628],[-2836,17618],[-2831,17611],[-2830,17604],[-2830,17597],[-2851,17538],[-2887,17522]],[[-2815,16938],[-2761,16963],[-2752,16888],[-2770,16882]],[[-3032,16991],[-3022,17010],[-3000,16998],[-3010,16979]],[[-2985,17012],[-2972,17036],[-2956,17024],[-2946,17013],[-2961,16999],[-2965,17003],[-2971,16998]],[[-3432,16653],[-3418,16662],[-3438,16691],[-3439,16699],[-3441,16708],[-3446,16717],[-3452,16721],[-3461,16725],[-3470,16737],[-3491,16720]],[[-3638,17254],[-3611,17233],[-3587,17264],[-3614,17285]],[[-3492,17568],[-3486,17547],[-3483,17512],[-3478,17503],[-3462,17524],[-3432,17564],[-3426,17570],[-3430,17571],[-3469,17571],[-3483,17570]],[[-3411,17719],[-3455,17688],[-3450,17680],[-3487,17662],[-3485,17653],[-3472,17589],[-3464,17588],[-3462,17588],[-3462,17583],[-3442,17584],[-3438,17590],[-3421,17586],[-3419,17580],[-3365,17607],[-3371,17620],[-3362,17624],[-3384,17669]],[[-1782,17875],[-1738,17858],[-1650,17825],[-1622,17893],[-1619,17921],[-1676,17936],[-1754,17947]],[[-1930,17420],[-1909,17471],[-1956,17495],[-1933,17543],[-1801,17479],[-1822,17429],[-1839,17390],[-1847,17376]],[[-2372,17713],[-2358,17763],[-2393,17779],[-2418,17731]],[[-2682,18016],[-2662,18060],[-2631,18046],[-2640,18028],[-2634,18025],[-2646,17999]],[[-2761,18486],[-2744,18517],[-2648,18477],[-2672,18449],[-2705,18408]],[[-2422,18729],[-2396,18750],[-2385,18735],[-2411,18714]],[[-2297,18824],[-2360,18907],[-2422,18894],[-2413,18854],[-2400,18795],[-2379,18788],[-2358,18789]],[[-2105,18439],[-2060,18522],[-1956,18426],[-2023,18414],[-2030,18411],[-2036,18405],[-2041,18398],[-2078,18412],[-2090,18417],[-2097,18423],[-2102,18430]],[[-1807,18277],[-1781,18329],[-1711,18305],[-1716,18275],[-1730,18268],[-1750,18265],[-1777,18270],[-1787,18268]],[[-2181,17565],[-2166,17555],[-2149,17572],[-2164,17581]],[[-6985,17125],[-6975,17136],[-6963,17153],[-6954,17164],[-6942,17174],[-6940,17177],[-6941,17181],[-6954,17188],[-6982,17200],[-6994,17194],[-6999,17187],[-7001,17174],[-6999,17161],[-6993,17143]],[[-4212,17519],[-4248,17511],[-4258,17442],[-4220,17438],[-4200,17532],[-4198,17544],[-4207,17541]],[[-1491,18772],[-1433,18750],[-1436,18722],[-1442,18677],[-1455,18636],[-1470,18607],[-1477,18641],[-1491,18670],[-1529,18701],[-1522,18740]]]
// El borde de la tierra va mordido, como cae la arena: cada lado se parte en pedazos de 9 m que se corren hasta 3 m.
const mordido=(p,g,m=3)=>{const s=p.reduce((t,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return t+x*v-z*u},0)>0?1:-1;return p.flatMap((a,i)=>{const b=p[(i+1)%p.length],l=hypot(b[0]-a[0],b[1]-a[1])||1,n=max(1,floor(l/g));return Array.from({length:n},(_,j)=>{const t=j/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,k=(sin(x*.37+z*.21)+sin(x*.11-z*.29))*m/2*s;return [x+(b[1]-a[1])/l*k,z-(b[0]-a[0])/l*k]})})}
const franja=(l,w)=>{const lado=g=>l.map((p,i)=>{const a=l[max(0,i-1)],b=l[min(l.length-1,i+1)],h=hypot(b[0]-a[0],b[1]-a[1]);return [p[0]-(b[1]-a[1])/h*w/2*g,p[1]+(b[0]-a[0])/h*w/2*g]});return [...lado(1),...lado(-1).reverse()]}
// Recorta un contorno contra el cuadro de una celda.
function enCuadro(p,id){const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;for(const [e,lim,g] of [[0,X+256,1],[0,X,-1],[1,Z+256,1],[1,Z,-1]]){const o=[];for(let a=0,b=p.length-1;a<p.length;b=a++){const A=(p[b][e]-lim)*g,B=(p[a][e]-lim)*g;if(A<=0!==B<=0){const t=A/(A-B);o.push([p[b][0]+(p[a][0]-p[b][0])*t,p[b][1]+(p[a][1]-p[b][1])*t])}if(B<=0)o.push(p[a])}p=o}return p}
const caja=p=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const [x,z] of p){a=min(a,x);b=max(b,x);c=min(c,z);d=max(d,z)}return [a,b,c,d]}
const toca=(q,id,m=8)=>{const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243;return q[1]>X-m&&q[0]<X+256+m&&q[3]>Z-m&&q[2]<Z+256+m}
const piezas=[...canteras.map((p,i)=>[mordido(p,9),i%3===2?'tierra':'recebo']),...caminos.map(([w,l])=>[mordido(franja(l,w),8,1),'recebo']),...lotes.map(p=>[mordido(p,9,1.5),'tierra'])].map(([p,t])=>({p,t,q:caja(p)}))
const escuelas=colegios.map(p=>({p,q:caja(p)}))
// El patio de un colegio se tiende con su lindero exacto, salvo donde el mapa ya le trae prados.
const conPatio=(e,id,d)=>toca(e.q,id,0)&&!d[2].some(z=>(z[0]<=2||z[2]==='prado')&&z[1].some(([x,y])=>dentro(e.p,x,y)))
export const celdasCampo='-10_63 -10_64 -10_65 -10_66 -10_67 -10_68 -10_69 -10_70 -10_71 -10_72 -10_73 -10_74 -10_75 -10_76 -11_63 -11_64 -11_65 -11_66 -11_67 -11_68 -11_69 -11_70 -11_71 -11_72 -11_73 -11_74 -11_75 -11_76 -12_63 -12_64 -12_65 -12_66 -12_67 -12_68 -12_69 -12_70 -12_71 -12_72 -12_73 -12_74 -12_75 -13_64 -13_65 -13_66 -13_67 -13_68 -13_69 -13_70 -13_71 -13_72 -13_73 -13_74 -13_75 -14_64 -14_65 -14_66 -14_67 -14_68 -14_69 -14_70 -14_71 -14_72 -14_73 -14_74 -14_75 -15_64 -15_65 -15_66 -15_67 -15_68 -15_69 -15_70 -15_71 -15_72 -15_73 -15_74 -15_75 -16_65 -16_66 -16_67 -16_68 -16_69 -16_70 -16_71 -16_72 -16_73 -16_74 -16_75 -17_65 -17_66 -17_67 -17_68 -17_69 -17_70 -17_71 -17_72 -17_73 -17_74 -17_75 -18_65 -18_66 -18_67 -18_68 -18_69 -18_70 -18_71 -18_72 -19_65 -19_66 -19_67 -19_68 -19_69 -19_70 -19_71 -19_72 -20_66 -20_67 -20_68 -20_69 -20_70 -20_71 -20_72 -21_66 -21_67 -21_68 -21_69 -21_70 -21_71 -21_72 -22_66 -22_67 -22_68 -22_69 -22_70 -22_71 -22_72 -22_73 -23_67 -23_68 -23_69 -23_70 -23_71 -23_72 -23_73 -24_67 -24_68 -24_69 -24_70 -24_71 -24_72 -24_73 -25_67 -25_68 -25_69 -25_70 -25_71 -26_67 -26_68 -26_69 -26_70 -27_68 -2_61 -2_62 -3_61 -3_62 -3_63 -3_64 -3_65 -3_66 -4_61 -4_62 -4_63 -4_64 -4_65 -4_66 -4_67 -4_68 -4_69 -4_70 -4_71 -5_61 -5_62 -5_63 -5_64 -5_65 -5_66 -5_67 -5_68 -5_69 -5_70 -5_71 -5_72 -5_73 -6_62 -6_63 -6_64 -6_65 -6_66 -6_67 -6_68 -6_69 -6_70 -6_71 -6_72 -6_73 -6_74 -6_75 -7_62 -7_63 -7_64 -7_65 -7_66 -7_67 -7_68 -7_69 -7_70 -7_71 -7_72 -7_73 -7_74 -7_75 -8_62 -8_63 -8_64 -8_65 -8_66 -8_67 -8_68 -8_69 -8_70 -8_71 -8_72 -8_73 -8_74 -8_75 -8_76 -9_63 -9_64 -9_65 -9_66 -9_67 -9_68 -9_69 -9_70 -9_71 -9_72 -9_73 -9_74 -9_75 -9_76'.split(' ')
const mias=new Set(celdasCampo)
// ---------- Concreto o monte ----------
const LADO=64,PASO=4,mapas=new Map(),aulasDe=new Map()
/** Cuadrícula de 4 m: 1 entre casas y en patios, que van en concreto; lo demás es monte. El monte llega hasta debajo del andén y contra
 *  los muros: así su borde es el del andén o el de la casa, derecho, y no el diente de la cuadrícula. */
export function mapaDeBarrio(id,d){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,g=new Uint8Array(LADO*LADO)
 const marca=(x,z,r,m)=>{for(let u=max(0,floor((x-r-X)/PASO));u<=min(LADO-1,floor((x+r-X)/PASO));u++)for(let v=max(0,floor((z-r-Z)/PASO));v<=min(LADO-1,floor((z+r-Z)/PASO));v++)if(!(g[u*LADO+v]&m)&&hypot(X+(u+.5)*PASO-x,Z+(v+.5)*PASO-z)<r)g[u*LADO+v]|=m}
 const orilla=(p,r,cierra,m)=>{for(let k=cierra?0:1;k<p.length;k++){const [a,b]=p[(k||p.length)-1],[c,e]=p[k],n=max(1,ceil(hypot(c-a,e-b)/3));for(let s=0;s<n;s++)marca(a+(c-a)*s/n,b+(e-b)*s/n,r,m)}}
 // 1: cerca de una casa. 2: la calzada y su andén, donde el monte no pasa de un lado al otro. 4: plazoleta, siempre concreto.
 for(const e of d[1])orilla(e[3],4.6,true,1)
 for(const v of d[0])if(!v[6])orilla(v[3],v[0]/100+1.2,false,2)
 for(const z of d[2])if(z[0]===5||z[0]===8)orilla(z[1],4,false,1)
 for(const e of estaciones){const [x,z]=e.centro;if(toca([x-34,x+34,z-34,z+34],id,0))marca(x,z,34,4)}
 // Los campos abiertos de más de 400 m² son monte; un retazo menor es un patio.
 const visto=new Uint8Array(LADO*LADO),monte=new Uint8Array(LADO*LADO),VECINAS=[[1,0],[-1,0],[0,1],[0,-1]]
 for(let k=0;k<LADO*LADO;k++){
  if(g[k]||visto[k])continue
  const l=[k];visto[k]=1;let borde=false
  for(let i=0;i<l.length;i++){const c=l[i],u=c/LADO|0,v=c%LADO;if(!u||!v||u===LADO-1||v===LADO-1)borde=true;for(const [a,b] of VECINAS){const x=u+a,z=v+b,n=x*LADO+z;if(x>=0&&z>=0&&x<LADO&&z<LADO&&!g[n]&&!visto[n]){visto[n]=1;l.push(n)}}}
  if(l.length>=(borde?10:26))for(const c of l)monte[c]=1
 }
 // De ahí crece dos cuadros más, contra los muros y bajo el andén.
 for(let paso=1;paso<3;paso++)for(let k=0;k<LADO*LADO;k++)if(monte[k]===paso)for(const [a,b] of VECINAS){const u=(k/LADO|0)+a,v=k%LADO+b,n=u*LADO+v;if(u>=0&&v>=0&&u<LADO&&v<LADO&&!monte[n]&&!(g[n]&4)&&!(g[k]&2))monte[n]=paso+1}
 const plaza=g.map(v=>v&4),casas=g.map(v=>v&5);for(let k=0;k<LADO*LADO;k++)g[k]=monte[k]?0:1
 return casas.some((v,k)=>v&&g[k])?limpio(g,plaza,casas,d,X,Z):g
}
// Repaso metro a metro de lo que de verdad queda a la vista, sin lo que tapan calzadas, andenes, senderos, zonas y casas: un claro va de
// un solo piso si toca la plazoleta de una estación o si casi todo es concreto, y un retazo suelto de monte también pasa a concreto. Sin
// esto, el cuadro que cruza por debajo de un andén en diagonal asomaba al otro lado en triángulos.
const N=LADO*PASO,ANCHO=[.87,1.18,2.45,1.32,3.32]
function limpio(g,plaza,casas,d,X,Z){
 const tapa=new Uint8Array(N*N),cruces=[]
 // Relleno por renglones: un punto por metro, en el centro.
 const lleno=p=>{
  let a=1e9,b=-1e9;for(const q of p){a=min(a,q[0]);b=max(b,q[0])}
  for(let u=max(0,ceil(a-X-.5));u<=min(N-1,floor(b-X-.5));u++){
   const x=X+u+.5;cruces.length=0
   for(let i=0,j=p.length-1;i<p.length;j=i++){const [m,n]=p[i],[q,r]=p[j];if((m>x)!==(q>x))cruces.push(n+(r-n)*(x-m)/(q-m))}
   cruces.sort((m,n)=>m-n);for(let i=1;i<cruces.length;i+=2){const c=max(0,ceil(cruces[i-1]-Z-.5)),e=min(N-1,floor(cruces[i]-Z-.5));if(c<=e)tapa.fill(1,u*N+c,u*N+e+1)}
  }
 }
 const faja=(p,a,b)=>{for(let k=1;k<p.length;k++){const [x,z]=p[k-1],[c,e]=p[k],l=hypot(c-x,e-z)||1,u=(c-x)/l*.5,v=(e-z)/l*.5,n=t=>[-v*2*t,u*2*t],[f,g]=n(a),[h,o]=n(b);lleno([[x-u+f,z-v+g],[c+u+f,e+v+g],[c+u+h,e+v+o],[x-u+h,z-v+o]])}}
 for(const v of d[0])if(!v[6])faja(v[3],-v[0]/200-1.2,v[0]/200+1.2)
 for(const r of d[4])faja(r,0,2.6)
 for(const e of d[1])lleno(e[3])
 for(const z of d[2])if(z[0]<6)lleno(z[1]);else if(z[0]<11)faja(z[1],-ANCHO[z[0]-6],ANCHO[z[0]-6])
 const cuadro=k=>((k/N|0)/PASO|0)*LADO+((k%N)/PASO|0),va=new Uint8Array(N*N),visto=new Uint8Array(N*N),cola=new Int32Array(N*N)
 const claro=(k0,igual)=>{let n=1;cola[0]=k0;visto[k0]=1;for(let i=0;i<n;i++){const k=cola[i],v=k%N;for(const m of [k-N,k+N,v?k-1:-1,v<N-1?k+1:-1])if(m>=0&&m<N*N&&!tapa[m]&&!visto[m]&&igual(m)){visto[m]=1;cola[n++]=m}}return n}
 for(let k=0;k<N*N;k++){const c=cuadro(k);va[k]=g[c]?casas[c]?1:2:0}
 for(let k=0;k<N*N;k++)if(!tapa[k]&&!visto[k]){const n=claro(k,()=>true);let c=0,p=0,o=0;for(let i=0;i<n;i++){const q=cola[i],v=q%N;c+=va[q]===1;p||=plaza[cuadro(q)];o||=q<N||q>=N*N-N||!v||v===N-1}if(c&&(p&&n<4000||c>n*.75&&n-c<(o?150:400)))for(let i=0;i<n;i++)va[cola[i]]=1}
 visto.fill(0)
 for(let k=0;k<N*N;k++)if(!tapa[k]&&!visto[k]&&!va[k]){const n=claro(k,m=>!va[m]);let junto=false,ancha=false;for(let i=0;i<n&&!(junto&&ancha);i++){const q=cola[i],v=q%N;ancha||=v>0&&v<N-1&&q>=N&&q<N*N-N&&!(tapa[q-1]||tapa[q+1]||tapa[q-N]||tapa[q+N]);for(const m of [q-N,q+N,v?q-1:-1,v<N-1?q+1:-1])if(m>=0&&m<N*N&&!tapa[m]&&va[m]===1)junto=true}if(junto&&n<150)for(let i=0;i<n;i++)va[cola[i]]=1;else if(!ancha)for(let i=0;i<n;i++)tapa[cola[i]]=1}
 // Cada cuadro va con la mayoría de lo que muestra; el concreto que sólo acompaña a una calle (2) ni suma ni contagia.
 const voto=new Int16Array(LADO*LADO);for(let k=0;k<N*N;k++)if(!tapa[k])voto[cuadro(k)]+=va[k]?1:-1
 for(let k=0;k<LADO*LADO;k++)if(voto[k])g[k]=voto[k]>0?1:0
 // El que queda tapado sigue a sus vecinos: junto al bordillo se alcanza a ver una rendija.
 for(let k=0;k<LADO*LADO;k++)if(!voto[k]&&!g[k]){let c=false,m=false;const u=k/LADO|0,v=k%LADO;for(let a=max(0,u-1);a<=min(LADO-1,u+1);a++)for(let b=max(0,v-1);b<=min(LADO-1,v+1);b++){const t=voto[a*LADO+b];if(t>0)c=true;if(t<0)m=true}if(c&&!m)g[k]=1}
 return g
}
export const sustituye=()=>false
export function arboladoOnce(id,d){
 if(!mias.has(id)||d.campoCB)return
 d.campoCB=true;mapas.set(id,mapaDeBarrio(id,d))
 // Los demás colegios quedan con el prado hasta el muro: su lindero en cuadros se veía en dientes.
 const suyas=escuelas.filter(e=>conPatio(e,id,d));aulasDe.set(id,suyas)
 const patios=suyas.map(e=>enCuadro(e.p,id)).filter(r=>r.length>2)
 // El agua de los fosos la pone este módulo; ni árboles en ella ni en las canteras.
 const l=lagunas.filter(q=>toca(q.caja,id)),c=piezas.filter(q=>toca(q.q,id,0))
 for(const q of c){const r=enCuadro(q.p,id);if(r.length>2)d[2].push([5,r,q.t])}
 for(const r of patios)d[2].push([5,r,'losa'])
 if(l.length)for(const z of d[2])if(z[0]===3)z[2]='humedal'
 if(l.length||c.length)d[3]=d[3].filter(([x,z])=>!l.some(q=>x>q.caja[0]&&x<q.caja[1]&&z>q.caja[2]&&z<q.caja[3]&&alto(x,z)<q.y+.8)&&!c.some(q=>dentro(q.p,x,z)))
}
let alto=()=>0
const ARENA={recebo:['old',0xf8efdc,4.7,'recebo',true],tierra:['old',0xf3c8ab,5.3,'tierra',true]},MONTE=['grass',0x7c9468,7,'monteCB'],SECO=['grass',0x9a9a68,7,'secoCB']
export function pisoLotes(i,j){
 const id=i+'_'+j,g=mapas.get(id);if(!mias.has(id))return null
 const X=i*256-128,Z=j*256-243,cerca=piezas.filter(q=>toca(q.q,id,0)),aulas=aulasDe.get(id)??[]
 return {*preparar(){},suelo(x,z,monte){
  // Bajo la tierra, el mismo piso; en la orilla manda el contorno.
  for(const q of cerca)if(dentro(q.p,x,z)&&dentro(q.p,x-2.5,z-2.5)&&dentro(q.p,x+2.5,z-2.5)&&dentro(q.p,x-2.5,z+2.5)&&dentro(q.p,x+2.5,z+2.5))return ARENA[q.t]
  // El patio de un colegio va hasta su lindero.
  if(!monte&&aulas.some(q=>x>q.q[0]&&x<q.q[1]&&z>q.q[2]&&z<q.q[3]&&[-1.4,1.4].every(a=>[-1.4,1.4].every(b=>dentro(q.p,x+a,z+b)))))return null
  if(!monte&&g&&g[min(LADO-1,max(0,floor((x-X)/PASO)))*LADO+min(LADO-1,max(0,floor((z-Z)/PASO)))])return null
  return sin(x*.031+1.7*sin(z*.017))+sin(z*.037-1.1*sin(x*.021))>.55?SECO:MONTE
 }}
}
export async function prepararCelda(id){const [i,j]=id.split('_').map(Number);await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*127,j*256-115+b*127).catch(()=>{}))));alto=(await import('./relieve.js')).altura}
// Choques del agua: nadie camina por el fondo del pozo. Franjas de 16 m donde hay más de un metro de hondo.
export function murosInstitucionales(id,rect){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243
 for(const l of lagunas)if(toca(l.caja,id))for(let u=0;u<16;u++){let v0=-1;for(let v=0;v<=16;v++){const x=X+u*16+8,z=Z+v*16+8,hay=v<16&&x>l.caja[0]&&x<l.caja[1]&&z>l.caja[2]&&z<l.caja[3]&&alto(x,z)<l.y-1;if(hay&&v0<0)v0=v;if(!hay&&v0>=0){rect(x,Z+(v0+v)*8,16,(v-v0)*16,0,0,false);v0=-1}}}
}
const azar=(x,z)=>{const s=sin(x*12.9898+z*78.233)*43758.5453;return s-floor(s)}
export function* dibujar(b,t,n,d,altura,T,mats){
 const [i,j]=t.id.split('_').map(Number),X=i*256-128,Z=j*256-243,paso=n===2?8:16;let k=0
 for(const l of lagunas){
  if(!toca(l.caja,t.id,0))continue
  const agua=mats?.estanque?'estanque':'solid'
  for(let x=X;x<X+256;x+=paso)for(let z=Z;z<Z+256;z+=paso){
   if(x+paso<l.caja[0]||x>l.caja[1]||z+paso<l.caja[2]||z>l.caja[3])continue
   const p=[[x,z],[x,z+paso],[x+paso,z+paso],[x+paso,z]],h=p.map(q=>altura(...q)),m=altura(x+paso/2,z+paso/2)
   if(min(...h,m)>l.y+(n===2?.6:2))continue
   b.face(agua,p.map(([u,v],e)=>[u,l.y-h[e],v]),agua==='estanque'?l.tono:0x4f6f70,[x/9,z/9,x/9,(z+paso)/9,(x+paso)/9,(z+paso)/9,(x+paso)/9,z/9])
   // Junco en la orilla, a ratos.
   if(n===2&&azar(x,z)<.5&&abs(m-l.y)<.9)for(let q=0;q<5;q++){const u=x+azar(x+q,z)*paso,v=z+azar(z,x+q)*paso,y=altura(u,v),a=.9+azar(u,v)*.9;if(abs(y-l.y)>.7)continue;b.rod('solid',q%2?'#6f8248':'#87904f',[u,l.y-y-.3,v],[u+.18*sin(q*2.1),l.y-y+a,v+.18*sin(q*3.7)],.05,.012,3)}
   if(++k%40===0)yield
  }
  yield
 }
}
