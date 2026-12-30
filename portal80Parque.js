// Parque San Andrés, frente al Portal de la 80: las dos canchas sintéticas, la pista de patinaje, el tenis, las múltiples, la arena y
// el coliseo de cubierta naranja. Contornos: © colaboradores de OpenStreetMap (ODbL). Colores y líneas, mirados en la aérea.
import {herramientas} from './nacional.js'
import {contiene,cuadros,marco} from './portal80Plano.js'
const {PI,abs,atan2,ceil,cos,floor,hypot,max,min,round,sin}=Math
const lerp=(a,b,t)=>a+(b-a)*t
const celda=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const CELDAS=['-29_-2','-30_-2','-29_-1','-30_-1']
const centro=q=>q.reduce(([a,b],[x,z])=>[a+x/q.length,b+z/q.length],[0,0])
// Cada cancha: [clase, cuatro esquinas; el primer lado es el largo].
export const canchas=[
 ['sintetica',[[-7569.1,-535.7],[-7620.9,-633.6],[-7555.2,-667.2],[-7503.1,-569.7]]],
 ['sintetica',[[-7635.5,-570.6],[-7612.6,-526.7],[-7588,-539.5],[-7611,-583.4]]],
 ['tenis',[[-7502.1,-494],[-7519.9,-526.6],[-7536.3,-517.6],[-7518.5,-485]]],['tenis',[[-7485.9,-502.6],[-7503.9,-535.7],[-7519,-527.5],[-7500.9,-494.4]]],
 ['tenis',[[-7484.1,-461.2],[-7501.4,-492.9],[-7518,-483.8],[-7500.7,-452.2]]],['tenis',[[-7468,-470.1],[-7485.4,-501.4],[-7500.4,-493.1],[-7483,-461.8]]],
 ['mini',[[-7519.4,-484.3],[-7529.4,-502.5],[-7537.7,-497.9],[-7527.7,-479.7]]],['mini',[[-7509.2,-465.3],[-7518.9,-483.3],[-7527.2,-478.8],[-7517.5,-460.8]]],['mini',[[-7468.2,-498.1],[-7479.7,-519],[-7490.1,-513.3],[-7478.5,-492.4]]],
 ['colores',[[-7448.9,-551.3],[-7457.4,-567.4],[-7466.8,-562.4],[-7458.3,-546.3]]],['colores',[[-7438,-530.4],[-7446.6,-546.9],[-7455.8,-542.2],[-7447.2,-525.7]]],
 ['multiple',[[-7431.1,-561.7],[-7444.4,-586.6],[-7459.2,-578.7],[-7445.9,-553.8]]],['multiple',[[-7415.4,-532.5],[-7429,-558.5],[-7443.9,-550.7],[-7430.2,-524.7]]],
 ['asfalto',[[-7406.8,-569.6],[-7424.9,-604.5],[-7445.4,-593.9],[-7427.3,-559]]],['asfalto',[[-7387.9,-534.1],[-7406.4,-569],[-7426.9,-558.2],[-7408.4,-523.3]]],
 ['voleibol',[[-7381.3,-563.6],[-7397.7,-594.5],[-7413.1,-586.3],[-7396.7,-555.4]]],['arena',[[-7448.8,-493.5],[-7431.4,-506.8],[-7422.6,-498.1],[-7439.9,-484.8]]]
]
const PISTA={fuera:[[-7601.7,-436],[-7626.3,-481.7],[-7627,-489.2],[-7624.1,-496.5],[-7618.2,-501.7],[-7610,-503.6],[-7602.2,-501.5],[-7597,-496.7],[-7582.6,-469.3],[-7573,-451.2],[-7572.2,-446.3],[-7573.1,-440.5],[-7576.4,-434.9],[-7581.8,-431],[-7587.6,-429.5],[-7594,-430.4],[-7598.5,-432.8]],dentro:[[-7617.9,-480],[-7599.7,-489.5],[-7581,-453.6],[-7599.3,-444.1]]}
export const COLISEO={predio:2205992467,q:[[-7509.3,-649.7],[-7475.7,-639.4],[-7484.2,-612.2],[-7517.9,-622.6]],alto:7.5}
// Las zonas de cancha del mapa que caen en el parque se quitan: aquí va la de verdad. La pista de bicicrós queda como está.
const PARQUE=[[-7611.6,-692.7],[-7462.6,-645.5],[-7339.4,-602.3],[-7361.6,-509.4],[-7373.9,-490.8],[-7473.8,-434.8],[-7550.1,-392.8],[-7600,-420],[-7634,-480],[-7650,-560]]
const crecePista=f=>{const c=centro(PISTA.fuera);return PISTA.fuera.map(([x,z])=>{const d=hypot(x-c[0],z-c[1]);return [c[0]+(x-c[0])*(d+f)/d,c[1]+(z-c[1])*(d+f)/d]})},ruedo=crecePista(8.2)
const enPista=(x,z)=>contiene(ruedo,x,z)
const enAlgo=(x,z,m=0)=>canchas.some(([,q])=>{const F=marco(q[0],q[1]),[s,w]=F.de([x,z]),W=F.de(q[2])[1];return s>-m&&s<F.largo+m&&w*Math.sign(W)>-m&&w*Math.sign(W)<abs(W)+m})||enPista(x,z)||contiene(COLISEO.q,x,z)
// Hileras de árboles que se ven en la aérea: [desde, hasta, cada cuánto].
const HILERAS=[[[-7552,-421],[-7466,-464],9],[[-7462,-467],[-7374,-506],8],[[-7548,-414],[-7470,-456],10],[[-7633,-668],[-7584,-672],8],[[-7628,-680],[-7560,-673],9],[[-7655,-520],[-7663,-580],9],[[-7646,-512],[-7652,-592],10],[[-7368,-520],[-7347,-590],9]]
export function arboladoOnce(id,d){
 if(!CELDAS.includes(id)||d[2].some(z=>z[3]==='portal80Parque'))return
 d[2]=d[2].filter(z=>!(z[0]===4&&contiene(PARQUE,...centro(z[1]))))
 d[3]=d[3].filter(([x,z])=>!enAlgo(x,z,1.2))
 for(const [a,b,paso] of HILERAS){const F=marco(a,b);for(let s=0;s<=F.largo;s+=paso){const p=F.P(s,((s*7)%3)-1.2);if(celda(p)===id&&!enAlgo(...p,2)&&!d[3].some(([x,z])=>hypot(x-p[0],z-p[1])<4)&&!d[0].some(v=>v[3].some((q,i)=>i&&cerca(p,v[3][i-1],q)<v[0]/100+1.5))&&!d[1].some(l=>contiene(l[3],...p))&&!d[2].some(z=>z[0]===6&&z[1].some((q,i)=>i&&cerca(p,z[1][i-1],q)<2)))d[3].push([+p[0].toFixed(1),+p[1].toFixed(1),8+(s*3)%5,5])}}
 d[2].push([5,[],'mapa','portal80Parque'])
}
const cerca=([x,z],a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
export const sustituye=predio=>predio===COLISEO.predio
// El predio del catastro es más grande que el coliseo: choca sólo lo que se ve.
export const huellasCentro=predio=>predio===COLISEO.predio?[COLISEO.q]:undefined

function* cancha(k,[clase,q]){
 const {n}=k,F=marco(q[0],q[1]),W=F.de(q[2])[1],g=Math.sign(W),A=abs(W),L=F.largo,P=(s,w)=>F.P(s,g*w)
 const tela=(s0,s1,w0,w1,c,y,m='solid',lado=5)=>{const N=max(1,ceil((s1-s0)/lado)),M=max(1,ceil((w1-w0)/lado));for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=lerp(s0,s1,i/N),b=lerp(s0,s1,(i+1)/N),c0=lerp(w0,w1,j/M),d=lerp(w0,w1,(j+1)/M);k.piso([P(a,c0),P(b,c0),P(b,d),P(a,d)],c,p=>k.altura(...p)+y,m)}}
 const raya=(s0,w0,s1,w1,c='#b9bdb7',e=.05)=>{if(abs(s1-s0)>abs(w1-w0))tela(min(s0,s1),max(s0,s1),w0-e,w0+e,c,.306);else tela(s0-e,s0+e,min(w0,w1),max(w0,w1),c,.306)}
 const cuadro=(s0,s1,w0,w1,c,e)=>{raya(s0,w0,s1,w0,c,e);raya(s0,w1,s1,w1,c,e);raya(s0,w0,s0,w1,c,e);raya(s1,w0,s1,w1,c,e)}
 const aro=(s,w,r,c,e=.05,N=n===2?22:12)=>{for(let i=0;i<N;i++){const a=i*2*PI/N,b=(i+1)*2*PI/N;k.piso([P(s+(r-e)*cos(a),w+(r-e)*sin(a)),P(s+(r+e)*cos(a),w+(r+e)*sin(a)),P(s+(r+e)*cos(b),w+(r+e)*sin(b)),P(s+(r-e)*cos(b),w+(r-e)*sin(b))],c,p=>k.altura(...p)+.306)}}
 const vara=(a,h0,b,h1,r,c)=>{const y=k.altura(...a),z=k.altura(...b);k.rod(a,b,y+h0,z+h1,r,c)}
 if(clase==='sintetica'){
  const grande=L>80,m=grande?2.6:1.4
  tela(0,L,0,A,'#5c4a44',.27);for(let i=0,N=grande?12:8;i<N;i++)tela(m+(L-2*m)*i/N,m+(L-2*m)*(i+1)/N,m,A-m,i%2?'#6fa674':'#7ab37f',.285,'grass')
  if(n){const e=grande?.07:.05;cuadro(m+.6,L-m-.6,m+.6,A-m-.6,'#b9bdb7',e);raya(L/2,m+.6,L/2,A-m-.6,'#b9bdb7',e);aro(L/2,A/2,grande?8.5:4,'#b9bdb7',e)
   for(const l of [0,1]){const s=d=>l?L-m-.6-d:m+.6+d,h=grande?17:8,f=grande?13:6;raya(s(0),A/2-h,s(f),A/2-h);raya(s(0),A/2+h,s(f),A/2+h);raya(s(f),A/2-h,s(f),A/2+h)
    const v=grande?3.66:2,H=grande?2.44:2;for(const w of [-v,v]){vara(P(s(0),A/2+w),.1,P(s(0),A/2+w),H,.06,'#e6e8e4');if(n===2)vara(P(s(0),A/2+w),H,P(s(-1.6),A/2+w),.2,.03,'#c9ccc8')}vara(P(s(0),A/2-v),H,P(s(0),A/2+v),H,.06,'#e6e8e4')}
   for(const s of grande?[8,L/2,L-8]:[L/2])for(const w of [-1.2,A+1.2]){const p=P(s,w);vara(p,-.2,p,grande?14:9,.11,'#9aa1a3');k.prisma([[-.9,-.2],[.9,-.2],[.9,.2],[-.9,.2]].map(([a,b])=>[p[0]+a*F.u[0]-b*F.u[1],p[1]+a*F.u[1]+b*F.u[0]]),k.altura(...p)+(grande?13.6:8.6),.7,'#d9dcd8')}}
 }else if(clase==='tenis'||clase==='mini'){
  const m=clase==='tenis'?4.8:2.6,w0=A/2-(clase==='tenis'?5.5:2.8),w1=A-w0
  tela(0,L,0,A,'#7c3f39',.27);tela(m,L-m,w0,w1,'#4d7f55',.285)
  if(n){cuadro(m,L-m,w0,w1);if(clase==='tenis'){for(const w of [w0+1.37,w1-1.37])raya(m,w,L-m,w);for(const s of [L/2-6.4,L/2+6.4])raya(s,w0+1.37,s,w1-1.37);raya(L/2-6.4,A/2,L/2+6.4,A/2)}
   const a=P(L/2,w0-.8),b=P(L/2,w1+.8);for(const p of [a,b])vara(p,.1,p,1.1,.05,'#39413f');const y=k.altura(...P(L/2,A/2))+.22,f=[k.punto(a,y),k.punto(b,y),k.punto(b,y+.92),k.punto(a,y+.92)];k.b.face('solid',f,'#5b6562');k.b.face('solid',[...f].reverse(),'#5b6562');vara(a,1.13,b,1.13,.03,'#e6e8e4')}
 }else if(clase==='arena'){tela(0,L,0,A,'#b5a47d',.27);if(n){cuadro(1.5,L-1.5,1.5,A-1.5,'#3f6fa5');for(const w of [0,A])vara(P(L/2,w),0,P(L/2,w),2.5,.05,'#8b9396');vara(P(L/2,0),2.43,P(L/2,A),2.43,.03,'#e6e8e4');vara(P(L/2,0),1.5,P(L/2,A),1.5,.02,'#e6e8e4')}}
 else if(clase==='voleibol'){tela(0,L,0,A,'#8b9094',.27);tela(L*.2,L*.8,A*.2,A*.8,'#7d3a33',.285);if(n){cuadro(L*.2,L*.8,A*.2,A*.8);raya(L/2,A*.2,L/2,A*.8);for(const w of [A*.16,A*.84])vara(P(L/2,w),0,P(L/2,w),2.5,.05,'#8b9396');vara(P(L/2,A*.16),2.43,P(L/2,A*.84),2.43,.03,'#e6e8e4')}}
 else{
  const c=clase==='colores'?'#a8a49b':clase==='multiple'?'#46584f':'#4b4a48';tela(0,L,0,A,c,.27)
  if(clase==='colores'&&n){for(const [s,w,r,t] of [[.28,.4,.34,'#b8503f'],[.62,.62,.38,'#b8503f'],[.45,.5,.24,'#d9b648'],[.85,.35,.2,'#d9b648'],[.12,.75,.17,'#b8503f']]){const R=r*A,S=max(R,min(L-R,s*L)),V=max(R,min(A-R,w*A));k.piso(Array.from({length:14},(_,i)=>P(S+R*cos(i*PI/7)*g,V+R*sin(i*PI/7))),t,p=>k.altura(...p)+.28+(t[1]==='d'?.006:0))}}
  if(n){const t=clase==='asfalto'?'#c9c05a':'#b9bdb7';cuadro(1,L-1,1,A-1,t);raya(L/2,1,L/2,A-1,t);aro(L/2,A/2,min(3,A*.2),t)
   for(const l of [0,1]){const s=d=>l?L-1-d:1+d,p=P(s(-.6),A/2),q=P(s(.7),A/2);raya(s(0),A/2-2.4,s(5),A/2-2.4,t);raya(s(0),A/2+2.4,s(5),A/2+2.4,t);raya(s(5),A/2-2.4,s(5),A/2+2.4,t)
    vara(p,0,p,3,.08,'#59626a');vara(p,2.9,q,3.2,.05,'#59626a');const y=k.altura(...q),f=[[-.9,2.9],[.9,2.9],[.9,3.95],[-.9,3.95]].map(([w,h])=>k.punto(P(s(.7),A/2+w),y+h));k.b.face('solid',f,'#e4e6e2');k.b.face('solid',[...f].reverse(),'#e4e6e2')
    if(n===2)for(let i=0;i<8;i++){const a=i*PI/4,b=a+PI/4;vara(P(s(1.05+.23*cos(a)),A/2+.23*sin(a)),3.05,P(s(1.05+.23*cos(b)),A/2+.23*sin(b)),3.05,.015,'#c9552f')}}}
 }
 yield
}
function* pista(k){
 const {n}=k,sup=(q,c,o,m='solid')=>{for(const r of cuadros(q,n?5:9))k.piso(r,c,p=>k.altura(...p)+o,m)}
 sup(crecePista(6.5),'#4a4a4c',.275);sup(PISTA.fuera,'#aeaba2',.29);sup(PISTA.dentro,'#a3927f',.305)
 if(n){const q=PISTA.fuera;for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];for(const h of [.55,1.05])k.rod(a,b,k.altura(...a)+.2+h,k.altura(...b)+.2+h,.035,'#7f8a8f');k.rod(a,a,k.altura(...a),k.altura(...a)+1.25,.045,'#7f8a8f')}}
 yield
}
function* coliseo(k){
 const {n}=k,{q,alto}=COLISEO,F=marco(q[0],q[1]),W=F.de(q[2])[1],y=min(...q.map(p=>k.altura(...p))),L=F.largo,P=(s,w)=>F.P(s,w*W)
 // Zócalo de bloque blanco, lucernario corrido y cubierta naranja de dos aguas que vuela sobre la entrada.
 k.prisma(q,y-.5,alto-1.6+.5,'#cfcdc6','#cfcdc6');k.prisma([P(.4,.02),P(L-.4,.02),P(L-.4,.98),P(.4,.98)],y+alto-1.6,1.6,'#66777f')
 const N=n===2?10:4,h=t=>y+alto+1.6*(1-abs(2*t-1)**1.6)
 for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N,e=t=>-.06+1.12*t,f=[k.punto(P(-1.2,e(a)),h(a)),k.punto(P(L+1.2,e(a)),h(a)),k.punto(P(L+1.2,e(b)),h(b)),k.punto(P(-1.2,e(b)),h(b))];k.b.face('solid',W>0?[...f].reverse():f,i%2?'#c98324':'#d18c2b');k.b.face('solid',W>0?f:[...f].reverse(),'#8f8f8a')}
 yield
 if(!n)return
 for(const w of [0,1])for(let s=2;s<L-2;s+=4){const o=w?1.012:-.012;k.prisma([P(s-.2,o),P(s+.2,o),P(s+.2,w?1:0),P(s-.2,w?1:0)],y-.3,alto-1.4,'#a39e94')}
 {const E=[P(L/2-2.4,-.006),P(L/2+2.4,-.006),P(L/2+2.4,.004),P(L/2-2.4,.004)];k.prisma(E,y,3,'#3f4a50')}
 yield
}
export function murosInstitucionales(id,rect){
 for(const [clase,q] of canchas){
  const c=centro(q);if(celda(c)!==id)continue
  const F=marco(q[0],q[1]),A=F.de(q[2])[1],L=F.largo,p=(s,w,a=.24,b=.24)=>rect(...F.P(s,w*A),a,b,F.giro)
  if(clase==='sintetica'){const g=L>80,m=(g?2.6:1.4)+.6,v=(g?3.66:2)/abs(A);for(const s of [m,L-m])for(const w of [.5-v,.5+v])p(s,w,.2,.2);for(const s of g?[8,L/2,L-8]:[L/2])for(const w of [-1.2/abs(A),1+1.2/abs(A)])p(s,w,.3,.3)}
  else if(clase==='tenis'||clase==='mini')p(L/2,.5,.15,(clase==='tenis'?12.6:7.2))
  else if(clase!=='arena'&&clase!=='voleibol')for(const s of [.4,L-.4])p(s,.5,.3,.3)
 }
}
export function* dibujar(b,t,n,d,altura,T){
 if(!CELDAS.includes(t.id))return
 const h=herramientas(b,altura,T),k={...h,n,T,rod:(p,q,y,g,r,c)=>b.rod('solid',c,h.punto(p,y),h.punto(q,g),r,r,n===2?6:4)}
 for(const c of canchas)if(celda(centro(c[1]))===t.id)yield* cancha(k,c)
 if(celda(centro(PISTA.fuera))===t.id)yield* pista(k)
 if(celda(centro(COLISEO.q))===t.id)yield* coliseo(k)
}
