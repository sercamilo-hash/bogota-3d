// Suelo de los barrios altos del sur de Usme. ciudad.js pone pasto en todo lo que pasa de 113 m sobre la cota base al oriente, pensando
// en los cerros, y aquí a esa altura hay barrios enteros: entre el andén y las casas quedaba una franja de prado. Donde hay barrio
// de verdad el piso de base vuelve a ser de concreto; parques, potreros y casas sueltas siguen en pasto.
import {coberturaEn} from './sueloPintado.js'
const {floor,min,max,hypot,ceil}=Math
const LADO=64,PASO=4,CERCA=12,mapas=new Map()
const CONCRETO=['paving',0xc5dcf7,4.15,'barrioUsme']
const dentro=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
/** Cuadrícula de 4 m: 1 donde hay barrio. Casas a menos de 12 m y vecindario alrededor; un bloque grande cuenta como varias casas. */
export function mapaDeBarrio(id,d){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,g=new Uint8Array(LADO*LADO),cuantos=new Uint8Array(100)
 for(const e of d[1]){const [x,z]=e[3][0],u=floor((x-X)/32)+1,v=floor((z-Z)/32)+1;if(u>=0&&v>=0&&u<10&&v<10){const r=e[3];let A=0;for(let k=0;k<r.length;k++){const [a,b]=r[k],[c,f]=r[(k+1)%r.length];A+=a*f-c*b}cuantos[u*10+v]=min(255,cuantos[u*10+v]+(Math.abs(A)>500?4:1))}}
 const vecinos=(x,z)=>{const u=floor((x-X)/32)+1,v=floor((z-Z)/32)+1;let n=0;for(let a=max(0,u-1);a<=min(9,u+1);a++)for(let b=max(0,v-1);b<=min(9,v+1);b++)n+=cuantos[a*10+b];return n}
 for(const e of d[1]){
  const r=e[3];if(vecinos(...r[0])<7)continue
  for(let k=0;k<r.length;k++){
   const [a,b]=r[k],[c,f]=r[(k+1)%r.length],m=max(1,ceil(hypot(c-a,f-b)/4))
   for(let s=0;s<m;s++){const x=a+(c-a)*s/m,z=b+(f-b)*s/m
    for(let u=max(0,floor((x-CERCA-X)/PASO));u<=min(LADO-1,floor((x+CERCA-X)/PASO));u++)for(let v=max(0,floor((z-CERCA-Z)/PASO));v<=min(LADO-1,floor((z+CERCA-Z)/PASO));v++)if(!g[u*LADO+v]&&hypot(X+(u+.5)*PASO-x,Z+(v+.5)*PASO-z)<CERCA)g[u*LADO+v]=1
   }
  }
 }
 // Donde el mapa ya trae parque, cancha o prado, el pasto se queda: el concreto asomaría entre las lomas.
 for(const z of d[2])if((z[0]<=2||z[2]==='prado')&&z[1].length>2){
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const [x,y] of z[1]){x0=min(x0,x);x1=max(x1,x);z0=min(z0,y);z1=max(z1,y)}
  for(let u=max(0,floor((x0-X)/PASO));u<=min(LADO-1,floor((x1-X)/PASO));u++)for(let v=max(0,floor((z0-Z)/PASO));v<=min(LADO-1,floor((z1-Z)/PASO));v++)if(g[u*LADO+v]&&dentro(z[1],X+(u+.5)*PASO,Z+(v+.5)*PASO))g[u*LADO+v]=0
 }
 return g
}
export function arboladoOnce(id,d){if(!mapas.has(id))mapas.set(id,mapaDeBarrio(id,d))}
export function pisoLotes(i,j){
 const g=mapas.get(i+'_'+j);if(!g)return null
 const X=i*256-128,Z=j*256-243
 return {*preparar(){},suelo:(x,z)=>g[min(LADO-1,max(0,floor((x-X)/PASO)))*LADO+min(LADO-1,max(0,floor((z-Z)/PASO)))]&&!coberturaEn(x,z)?CONCRETO:null}
}
export const sustituye=()=>false
export function* dibujar(){}
