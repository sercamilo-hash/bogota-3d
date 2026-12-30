// Medidas del Monumento al Silencio («16 Torres», Eduardo Ramírez Villamizar, 1973), en metros del juego.
// Sitio, giro, paso y losa: ortofotos de Catastro, donde se cuentan las dieciséis torres. Proporciones: fotos,
// corrigiendo la perspectiva. Las fichas dicen 7 m de alto; las fotos con ese paso dan 6,1 a 6,4. Queda en 6,5.
export const CENTRO=[2266.7,6083.3]
// EJE_L corre de NNO a SSE; EJE_R, de OSO (la ciudad) a ENE (el cerro).
export const EJE_R=[.5453,-.8382],EJE_L=[.8382,.5453]
export const aMundo=(l,r)=>[CENTRO[0]+EJE_L[0]*l+EJE_R[0]*r,CENTRO[1]+EJE_L[1]*l+EJE_R[1]*r]
export const aLocal=(x,z)=>{const u=x-CENTRO[0],v=z-CENTRO[1];return [u*EJE_L[0]+v*EJE_L[1],u*EJE_R[0]+v*EJE_R[1]]}
// Cada torre: cuatro pilares; a lo largo de R se unen arriba con un dintel y a lo largo de L, abajo, con un umbral.
export const TORRE={paso:2.15,lado:1.1,pilar:.385,alto:6.5,umbral:.37,dintel:.36}
export const LOSA=[10.3,8.7],SUELO=175.05,PISO=175.34
export const torres=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)torres.push([(i-1.5)*TORRE.paso,(j-1.5)*TORRE.paso,i,j])
// Vía de los tanques del Acueducto, de la Circunvalar a la explanada, y su ramal. Trazada sobre la ortofoto.
export const vias=[
 {ancho:4,p:[[2189.4,6286.5],[2194.6,6278.2],[2198.6,6268.5],[2204.1,6251.9],[2209.1,6232.8],[2215.4,6213],[2223.6,6198.6],[2231,6187.9],[2232.4,6174.5],[2228.6,6160.1],[2225,6140.4],[2222.4,6124.1],[2216.9,6112.5],[2210.4,6098.4],[2207.7,6088.9],[2207.8,6077.3],[2211.4,6070.1],[2219.6,6064.2],[2228.4,6057.3],[2239.2,6049.8],[2251.3,6045.2],[2263.9,6044.9],[2278.5,6046.4],[2290.3,6045],[2300.6,6040.3],[2310.5,6037.2]]},
 {ancho:3.8,p:[[2209.4,6073.6],[2210,6063.9],[2212.3,6054.4],[2217,6044.7],[2223.2,6037.6],[2233.5,6029.4]]}
]
// Senderos pisados. Los dos primeros son de tierra; los otros, hierba gastada que sube de la vía a la cima.
export const sendas=[
 {ancho:1.9,p:[[2286.1,6133.6],[2284.7,6127.4],[2284,6118.9],[2280.8,6110.9],[2277.2,6103.4],[2275.4,6094.9],[2273.4,6090],[2270.6,6085.9]]},
 {ancho:1.3,p:[[2233.4,6172.9],[2241.4,6167.6],[2248.4,6156.7],[2252.5,6144.6],[2257.3,6138.6],[2264,6135.8],[2274.1,6136.6],[2282.1,6135],[2290.6,6133]]},
 {ancho:1.2,p:[[2227.4,6146.6],[2236.9,6143.9],[2248.4,6139.9],[2257.3,6138.6]]},
 {ancho:.9,p:[[2225.6,6137.8],[2235.7,6132.1],[2246,6125.6],[2249.1,6120.3],[2253.5,6111.7],[2256.3,6103.9],[2260.8,6095],[2263.2,6089.6],[2264.5,6086.7]]}
]
// Tierra pelada: [x, z, semieje mayor, menor, giro].
export const parches=[[2289,6093.4,6.2,3.4,1.4],[2279.6,6106.5,7.5,2.8,1.2],[2262,6070.8,3.4,1.5,.4],[2275,6089.4,3,1.3,1],[2285.4,6126.6,6,2.6,1.4],[2256.8,6129.5,4.2,2.6,.4],[2240.7,6058.3,3.8,1.6,-.4]]
// Redondea los quiebres (dos pasadas de recorte de esquinas) y conserva los extremos.
export const trazo=v=>{let q=v.p;for(let k=0;k<2;k++){const r=[q[0]];for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];if(i>1)r.push(P(.25));if(i<q.length-1)r.push(P(.75))}r.push(q.at(-1));q=r}return q}
export const cerca=(lista,x,z,m=0)=>lista.some(v=>(v.eje??=trazo(v)).some((b,i,q)=>{if(!i)return false;const a=q[i-1],u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*w)/(u*u+w*w)));return Math.hypot(x-a[0]-u*t,z-a[1]-w*t)<v.ancho/2+m}))
export const dentro=(p,x,z)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
// Dentro del anillo de la vía los árboles son los de la ortofoto: [x, z, alto, especie].
export const ANILLO=[[2205,6078],[2212,6066],[2240,6047],[2262,6042],[2300,6040],[2333,6050],[2319,6132],[2290,6147],[2262,6142],[2229,6150],[2222,6125],[2205,6092]]
export const arboles=[[2257.6,6078,9.5,0],[2266.2,6058.8,9,0],[2264.8,6062.3,7,0],[2258.8,6064.6,4,1],[2253.1,6066.5,3.5,2],[2293.3,6071.7,5,1],[2292.2,6090.6,3.4,2],[2290.4,6098.6,4.4,1],[2292.6,6102.4,4.6,0],[2268.7,6116.5,6.5,0],
 [2214.2,6084,6,1],[2222.8,6091.9,7.5,0],[2217.8,6091.5,6,2],[2224.8,6097.6,6.5,1],[2226.2,6103.4,5,2],[2236.6,6126.2,4.6,1],[2235,6119.8,4,2],[2244.4,6134.8,3.6,0],[2258.4,6151.6,10,0],[2270.4,6146.4,10,1]]

// Desde estos puntos de la Circunvalar asoma la obra: los árboles del relleno no la tapan.
export const vistas=[[2110,6122],[2133,6148],[2181,6190],[2189,6221],[2189,6255],[2188,6284]].map(p=>({ancho:6,p:[CENTRO,p]}))

// --- Tanque El Silencio del Acueducto, al oriente de la cima ---------------------------------------
// En su propio marco: s sobre el frente (82,2 m, de norte a sur), d hacia el fondo (62,3 m).
export const TANQUE=581993325,LARGO=82.2,FONDO=62.3,TECHO=176.8,PATIO=167.8
const F=[2332.3,6050.1],U=[-.1752,.9845],V=[.9845,.1752]
export const enTanque=(s,d)=>[F[0]+U[0]*s+V[0]*d,F[1]+U[1]*s+V[1]*d]
export const tambor=[41.1,-.4,10.8],kioscos=[14.4,20.4,26.4,55.8,61.8,67.8],pabellones=[7.2,75],cilindros=[2.3,79.9],bastiones=[5.3,15.4,25.5,35.5,45.6,55.5]
export const explanada=[[2309.4,6038.6],[2305.2,6048.2],[2293.4,6106.1],[2295,6130.6],[2290.4,6132],[2291.2,6138.6],[2295.2,6144.2],[2300.8,6146.9],[2307,6146.4],[2312.6,6143],[2316.4,6138.6],[2318.2,6132],[2333,6051],[2333.6,6043],[2331.8,6034.6],[2326.4,6028.4],[2319.6,6026.6],[2313.6,6028.6],[2309.6,6033]]
export const jardineras=[[2319.5,6041.4],[2317.2,6054.9],[2306.2,6119.5],[2304.1,6133]]
