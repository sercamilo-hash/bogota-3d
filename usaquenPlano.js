// Plano de la calle en el pueblo de Usaquén: terrazas, puestos del mercado de las pulgas, bancas, materas, faroles y luces.
// Lo comparten el dibujo (usaquenPlaza.js), los obstáculos y la gente, para que nadie se siente donde no hay silla.
import {mesas as deCalle} from './usaquenTerrazas.js'
import {caminos} from './usaquenCerroDatos.js'
const {sin,cos,atan2,hypot,PI,floor,min,max}=Math
export const suerte=(a,b=0)=>{const v=sin(a*12.9898+b*78.233)*43758.5453;return v-floor(v)}
export const PISO=.2
// ---------- Plaza fundacional ----------
// Entre la Carrera 6A y la 6, Calles 118 y 119: piso de ladrillo, jardineras de piedra, cancha y fuente. Calcada de la aérea.
export const plaza=[[1200.3,-2866.9],[1199.8,-2830.4],[1269.3,-2839.9],[1265.9,-2912.9],[1262.2,-2911.8],[1199.9,-2904.4]]
export const cancha=[1205.8,1224.6,-2894.9,-2861.5]
export const jardineras=[
 [[1231,-2903.5],[1243,-2905],[1255.5,-2906],[1257.5,-2893],[1256.5,-2882],[1244,-2880],[1231.5,-2882]],
 [[1228.6,-2876.5],[1243,-2875],[1243.5,-2868],[1236,-2864.5],[1229,-2866]],
 [[1249.5,-2874],[1259.5,-2875],[1262,-2858],[1256.5,-2856.5],[1250,-2862]],
 [[1223,-2857.5],[1238,-2858],[1242,-2850],[1238.5,-2843],[1226,-2841.5],[1220.5,-2849]],
 [[1246.5,-2843],[1262.5,-2844.6],[1262.8,-2852.4],[1256,-2852.4],[1246,-2846.6]],
 [[1202.6,-2841],[1213.5,-2842],[1215,-2835.4],[1203,-2833.8]]
]
export const fuente=[1250.2,-2851.8]
// [x,z,rumbo]: mira hacia (sen a, cos a).
export const bancas=[[1230.1,-2886,-PI/2],[1227.8,-2872,-PI/2],[1238,-2876.7,PI],[1244.3,-2868.6,PI/2],[1204,-2856.6,PI/2],[1203.4,-2880,PI/2],[1203.4,-2891,PI/2],[1260.4,-2884,PI/2],[1240.8,-2841.2,0],[1213,-2898.5,0],[1220.6,-2899.6,0]]
export const faroles=[[1203,-2849],[1203,-2871],[1203,-2899],[1230.2,-2899.4],[1227.4,-2861.4],[1248.7,-2875.8],[1248.4,-2860.4],[1262.8,-2880.6],[1263.3,-2856],[1262.8,-2904],[1242,-2839.4],[1219.4,-2836.4]]
export const guirnaldas=[[2,3],[3,5],[5,7],[4,6],[6,8],[1,4],[0,11],[11,10],[10,8],[5,6]]
export const busto=[1208.5,-2848.5]
// Músicos junto a la fuente y artesanos de fin de semana en el borde de la plaza: [x,z,rumbo del que atiende, surtido].
export const musicos=[1212.6,-2844.6]
export const artesanos=[[1207,-2858.4,0,0],[1211.4,-2858,0,3],[1215.8,-2857.6,0,5],[1230.6,-2838.6,0,1],[1234.8,-2839.1,0,4],[1202.4,-2862.6,PI/2,2],[1202.4,-2875.6,PI/2,6],[1202.4,-2885.2,PI/2,1],[1247,-2908.4,PI,3],[1251.2,-2908.9,PI,0],[1238,-2907.3,PI,5],[1233.8,-2906.8,PI,2]]

// ---------- Mercado de las pulgas ----------
// Lote de la Carrera 5 con Calle 119. Marco: s hacia la Calle 119 (sur) por el borde de la carrera, d hacia el cerro.
const o=[1375.6,-3003],L=hypot(4.6,53),e=[4.6/L,53/L]
export const enLote=(s,d)=>[o[0]+e[0]*s+e[1]*d,o[1]+e[1]*s-e[0]*d]
export const giroLote=atan2(e[1],e[0])
// Cuatro calles de carpas, espalda con espalda. [s,d,lado al que atiende,surtido]
export const carpas=[]
for(const [f,[d,lado]] of [[5.6,1],[15.6,-1],[18.8,1],[28.8,-1],[32,1],[42,-1]].entries())for(let i=0;i<11;i++)if(!(i===5))carpas.push([5+i*3.9,d,lado,(i*3+f*5)%8])
export const pasillos=[10.6,23.8,37]
export const comidas=[[3,48.5],[9,48.5],[15,48.5]]

// ---------- Gente ----------
export function genteUsaquen(){
 const l=[],pon=(x,z,a,q)=>l.push({x,z,a,y:0,clase:'pie',desde:.1,...q})
 // En las terrazas: cada silla ocupada mira a la de enfrente.
 for(const [i,[x,z,a,,n]] of deCalle.entries())for(let k=0;k<n;k++)if(suerte(i,k)<.8){const t=k?-1:1,u=cos(a),v=sin(a);pon(x+u*.72*t,z+v*.72*t,atan2(-u*t,-v*t),{clase:'sentado',y:0,desde:suerte(k,i)*.9})}
 for(const [i,[x,z,a]] of bancas.entries())for(const k of [-.45,.45])if(suerte(i,k+3)<.72)pon(x+cos(a)*k,z-sin(a)*k,a,{clase:'sentado',desde:suerte(i,k+7)*.6})
 for(const [i,[x,z,a]] of artesanos.entries()){pon(x-sin(a)*.95,z-cos(a)*.95,a,{clase:'atiende',desde:.12});if(suerte(i,2)<.6)pon(x+sin(a)*1.25+cos(a)*.3,z+cos(a)*1.25-sin(a)*.3,a+PI,{desde:.2+.5*suerte(i,4)})}
 for(const [i,[s,d,lado]] of carpas.entries()){const [x,z]=enLote(s,d-lado*.95),a=atan2(e[1]*lado,-e[0]*lado);pon(x,z,a,{clase:'atiende',desde:.12});if(suerte(i,9)<.5){const [X,Z]=enLote(s+.5*(suerte(i,8)-.5),d+lado*1.75);pon(X,Z,a+PI,{desde:.15+.6*suerte(i,3)})}}
 // Corrillos, y el ruedo de quienes oyen a los músicos.
 for(const [x,z,n,d] of [[1205.4,-2845.6,3,.2],[1226.6,-2838.4,3,.35],[1240,-2861,4,.25],[1208,-2900.6,3,.4],[1260.4,-2893,3,.5],[1257.6,-2854.4,2,.15]])for(let k=0;k<n;k++){const g=k*2*PI/n+x,r=.48+.05*n;pon(x+r*cos(g),z+r*sin(g),atan2(-cos(g),-sin(g)),{desde:d+.03*k})}
 for(const [x,z,n,d] of [[2415.6,-2808.6,3,.15],[2420.2,-2802.6,2,.3]])for(let k=0;k<n;k++){const g=k*2*PI/n+x;pon(x+.6*cos(g),z+.6*sin(g),k?atan2(-cos(g),-sin(g)):-.8,{desde:d+.05*k})}
 const [mx,mz]=musicos;pon(mx,mz,PI,{clase:'musico',desde:.2});pon(mx+1.1,mz+.1,PI,{clase:'percusion',desde:.2});for(let k=0;k<7;k++){const g=-2.5+k*.32;pon(mx+3*cos(g),mz+3*sin(g)*.9,atan2(-cos(g),-sin(g)),{desde:.25+.05*k})}
 const anda=(ruta,i,q={})=>l.push({clase:'camina',ruta,vel:.85+.45*suerte(i,9),parte:suerte(i,5),desde:.02+.9*suerte(i,2),y:0,...q})
 // Por la plaza y por los andenes anchos; en el mercado, por las tres calles.
 const paseos=[[[1217.6,-2833.4],[1217.6,-2854.4],[1205.8,-2854.4]],[[1226.3,-2903.6],[1226.3,-2879],[1264.8,-2879],[1264.9,-2908]],[[1266,-2843.6],[1265.6,-2878]],[[1244.2,-2839.6],[1244.4,-2860.6],[1247,-2863.4],[1247,-2878.8],[1226.4,-2879],[1226.4,-2862]],[[1205.8,-2854.6],[1218,-2854.6],[1226.2,-2861],[1244.4,-2861.4],[1247,-2878.6],[1265,-2878.8]]]
 for(let i=0;i<30;i++){const r=paseos[i%paseos.length],d=(suerte(i,3)-.5)*.9;anda((i%2?r:[...r].reverse()).map(([x,z])=>[x+d*.4,z+d*.4]),i)}
 for(let i=0;i<34;i++){const p=pasillos[i%3]+(suerte(i,6)-.5)*2.2,a=enLote(1.6,p),b=enLote(47,p),c=enLote(48.4,pasillos[(i+1)%3]);anda(i%3?[a,b]:[a,b,c],i+50,{desde:.1+.8*suerte(i,12)})}
 // Caminantes en la subida a los cerros, de a tramos de unos ochenta metros.
 let i=200;for(const [w,,p] of caminos)for(let a=0;a<p.length-3;a+=4){const q=p.slice(a,a+5),d=(suerte(i,3)-.5)*(w-1.2);if(q[0][0]<1830||suerte(i,8)<.25){i++;continue}anda((i%2?q:[...q].reverse()).map(([x,z])=>[x+d*.5,z+d*.5]),i++,{desde:.05+.75*suerte(i,2),vel:1+.4*suerte(i,9)})}
 return l
}
// Día: mercado y almuerzo; noche: restaurantes y bares.
const HORAS=[[0,.35],[2,.05],[7,.04],[9,.4],[11,.85],[13.5,1],[17,.8],[19.5,.95],[22,.8],[24,.35]]
export function aforoUsaquen(h){for(let i=1;i<HORAS.length;i++){const [a,x]=HORAS[i-1],[b,y]=HORAS[i];if(h<=b)return x+(y-x)*(h-a)/(b-a)}return .35}
// Metros hasta el pueblo o hasta las dos calles comerciales con terrazas.
const tramo=(x,z,a,b,c,d,r)=>{const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));return hypot(x-a-u*t,z-b-v*t)-r}
const lejos=(x,z)=>min(hypot(x-1280,z+2900)-210,tramo(x,z,-380,-1922,300,-1897,55),tramo(x,z,-1450,-2895,-970,-2740,60),tramo(x,z,-760,-2050,-880,-2300,55),x>1780&&x<2960&&z>-3070&&z< -2560?-1:1e4)
export const planoUsaquen={gente:genteUsaquen,aforo:aforoUsaquen,centro:[1280,-2900],radio:210,lejos,piso:PISO,tope:112,fuentes:()=>[musicos,[1200,-2800],[1268,-2944],[1240,-2925]]}
