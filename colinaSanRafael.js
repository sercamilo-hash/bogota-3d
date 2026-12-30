// Centro Comercial Paseo San Rafael, Calle 134 con 55: cuerpo bajo de lámina gris con vitrinas abajo, terraza de comidas con carpas claras,
// portal blanco de concreto y la caja blanca del cine por detrás, con su claraboya. Visto desde la 134 (marzo de 2024) y en la aérea; los
// costados y el fondo no se vieron y van lisos. Avisos en vector: los del cine y Dollarcity, que son los que se leen.
import {borde,desde,herramientas,horario} from './nacional.js'
import {palabra,frase,mover,placa,poner,logoDollarcity} from './almacenesMarcas.js'
const {min,max,round,sin,PI}=Math
export const ID=2213508613,celda='-13_-15'
const gris='#8f959a',junta='#767c81',blanco='#e9e8e3',concreto='#cfccc2',vidrio='#3e4f58'
const alto=[[-3301,-4066],[-3241.5,-4067.6],[-3240.5,-4002],[-3298.5,-3998]],claraboya=[[-3276.5,-4051],[-3265.4,-4051.4],[-3264.8,-4013.6],[-3276,-4013.2]]
export const plazoleta=[[-3300.5,-3989.6],[-3300.2,-3978],[-3234,-3984.4],[-3234,-3995.4]]
export const sustituye=id=>id===ID
export function arboladoOnce(id,d){
 if(id!==celda||d[2].some(z=>z[3]==='sanRafael'))return
 d[2].push([5,plazoleta.map(p=>[...p]),'colina','sanRafael'])
}
// Matorral de pastos altos entre el andén y la fachada, como en la foto.
const jardineras=[[-3296,-3986.4,9],[-3280,-3987.8,8]]
export function murosInstitucionales(id,rect){if(id===celda)for(const [x,z,w] of jardineras)rect(x,z,w,1.8,.095,0,false)}
export function* dibujar(b,t,n,d,altura,T){
 if(t.id!==celda)return
 const r=d[1].find(p=>p[0]===ID)?.[3];if(!r)return
 const k=herramientas(b,altura,T),q=horario(r),y=q.reduce((s,p)=>s+altura(...p),0)/q.length+.18,pie=min(...q.map(p=>altura(...p)))-.5
 // Cuerpo gris de tres pisos.
 for(let i=0;i<q.length;i++){
  const e=borde(q[i],q[(i+1)%q.length]);k.paño(e,0,e.largo,pie,y+11.6-pie,gris)
  if(n===2){for(let h=2;h<11;h+=1.5)k.paño(e,0,e.largo,y+h,.04,junta,'solid',.02);for(let u=2.4;u<e.largo;u+=2.4)k.paño(e,u,u+.04,y+.6,11,junta,'solid',.02)}
  if(n)k.paño(e,0,e.largo,y+11.3,.35,'#b9bdc0','solid',.06)
 }
 k.piso(q,'#a9acae',()=>y+(n===2?11.1:11.6));yield
 // Caja blanca del cine y claraboya.
 const A=horario(alto);for(let i=0;i<4;i++){const e=borde(A[i],A[(i+1)%4]);k.paño(e,0,e.largo,y+10.8,7,blanco);if(n===2)for(let h=12;h<17.6;h+=1.2)k.paño(e,0,e.largo,y+h,.04,'#cfceca','solid',.02)}
 k.piso(A,'#eceae6',()=>y+17.8);k.piso(horario(claraboya),'#5b7072',()=>y+17.95);yield
 // ---------- Frente a la 134: u va de occidente a oriente ----------
 const E=q.map((p,i)=>borde(p,q[(i+1)%q.length])).reduce((m,e)=>e.largo>55&&(e.q[1]+e.a[1])/2>(m?(m.q[1]+m.a[1])/2:-1e9)?e:m,null);if(!E||!n)return
 const L=E.largo,U=u=>L-u,franja=(a,c,h,H,col,m='solid',s=.05)=>k.paño(E,min(U(a),U(c)),max(U(a),U(c)),y+h,H,col,m,s)
 const aviso=(l,u,h,e,s=.3)=>poner(b,l,(c,v,z)=>k.punto(desde(E,U(u)-c,s+z),y+v),0,h,e)
 // Vitrinas corridas abajo, con columnas de concreto, y losa clara encima.
 franja(1,41,.3,3.5,vidrio,'glass',.06);franja(56,L-1,.3,3.5,vidrio,'glass',.06);franja(.4,41.5,3.9,.5,concreto,'solid',.5);franja(55.5,L-.4,3.9,.5,concreto,'solid',.5)
 for(let u=1;u<41;u+=n===2?5:13)franja(u-.25,u+.25,0,3.9,concreto,'solid',.16);for(let u=57;u<L;u+=5)franja(u-.25,u+.25,0,3.9,concreto,'solid',.16)
 yield
 // Terraza del segundo piso: hueco oscuro, baranda y carpas claras en onda.
 franja(24,42,7.6,3.6,'#4b5358','glass',.07);franja(24,42,7.4,.2,concreto,'solid',.9)
 if(n===2){franja(24,42,8.4,.06,'#d9dcdd','solid',.86);for(let u=24;u<=42;u+=1.5)franja(u-.03,u+.03,7.6,.8,'#aab0b3','solid',.86)}
 const M=n===2?12:4,onda=u=>10.9+.75*sin((u-24)/18*3*PI);for(let i=0;i<M;i++){
  const a=24+18*i/M,c=24+18*(i+1)/M,p=(u,s,h)=>k.punto(desde(E,U(u),s),y+h),w=[p(a,.1,onda(a)+.7),p(c,.1,onda(c)+.7),p(c,3.2,onda(c)-.2),p(a,3.2,onda(a)-.2)];b.face('solid',w,'#d9cbb0');b.face('solid',[...w].reverse(),'#b9a98c')}
 // Portal blanco: dos machones, dintel y un ventanal de tres pisos con la entrada.
 for(const [a,c,h0,h1] of [[42.5,45,0,14.6],[53,55.5,0,14.6],[42.5,55.5,12.2,14.6]])franja(a,c,h0,h1-h0,blanco,'solid',1.1)
 for(const u of [42.5,55.5,45,53]){const p=(s,h)=>k.punto(desde(E,U(u),s),y+h),w=[p(0,0),p(1.1,0),p(1.1,14.6),p(0,14.6)];b.face('solid',w,'#d3d2cc');b.face('solid',[...w].reverse(),'#d3d2cc')}
 franja(45,53,.1,12.1,vidrio,'glass',.1);if(n===2)for(let h=2.7;h<12;h+=2.6)franja(45,53,h,.12,'#c9ccca','solid',.14)
 franja(45.2,52.8,2.7,.5,'#d7d8d4','solid',1.4)
 if(n===2)for(const u of [46.6,48.2,49.8,51.4])franja(u-.04,u+.04,.1,2.6,'#dfe1de','solid',.16)
 yield
 // Avisos.
 const texto=(t,c,w,h)=>n===2?palabra(t,c,{w,h,g:h*.17}):[]
 franja(9.5,22.5,8.6,2.3,'#17181a','solid',.24);aviso(texto('CINEMAS','#eceae4',.42,.5),16,10.1,1);aviso(texto('ROYAL FILMS','#eceae4',.62,.95),16,8.85,1)
 aviso(logoDollarcity(n),13.6,6.1,1.9);franja(18,23.4,5.6,2.4,'#c9d8df','solid',.22);if(n===2)for(const [a,c,h,H,col] of [[18.2,19.8,5.9,1.5,'#e0a43a'],[20,21.4,5.8,1.9,'#5f9a68'],[21.7,23.1,6,1.3,'#c9584a']])franja(a,c,h,H,col,'solid',.25)
 aviso([placa('#1f3f8f',-1.3,1.3,0,1.15)],49,13.25,1,1.15);aviso(texto('PASEO SAN RAFAEL','#4d5154',.42,.58),49,12.45,1,1.16)
 for(const [x,z,w] of jardineras){b.box('solid','#8b8577',x,.35,z,w,.6,1.8,.095);if(n===2)for(let i=0;i<w*1.6;i++){const s=(i+.5)/(w*1.6)-.5;b.box('follaje',i%2?'#9aa35c':'#7f8f4e',x+s*w,1.05,z+(i%3-1)*.4+s*w*.095,.7,1.1,.6,i)}else b.box('solid','#87934f',x,1,z,w*.95,.9,1.4,.095)}
}
