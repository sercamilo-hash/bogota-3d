// Las dos torres gemelas de vivienda de la Carrera 3 con Calle 21, al pie del cerro: fajas corridas de concreto verde claro
// en cada piso, cinta de ventanas entre faja y faja, y remate macizo. Miradas en fotos de calle de 2024.
// Las huellas y los choques son los del catastro (celda 9_31).
const {min,max,hypot,floor,ceil,sin}=Math
export const TORRES_GEMELAS=[609344740,1034447097]
export const sustituye=(id,celda)=>celda==='9_31'&&TORRES_GEMELAS.includes(id)
const PISOS=29,H=2.95,FAJA=1.42,azar=(a,b)=>{const s=sin(a*127.1+b*311.7)*43758.5453;return s-floor(s)}
export function* dibujar(b,t,n,d,altura){
 if(t.id!=='9_31')return
 for(const id of TORRES_GEMELAS){
  const lote=d[1].find(p=>p[0]===id);if(!lote)continue
  let p=lote[3];if(p.reduce((s,[x,z],i)=>s+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0)<0)p=p.slice().reverse()
  const pie=min(...p.map(q=>altura(...q)))-.4,y0=max(...p.map(q=>altura(...q)))+3.4,alto=y0+PISOS*H,P=([x,z],y)=>[x,y-altura(x,z),z]
  for(const [i,a] of p.entries()){
   const c=p[(i+1)%p.length],l=hypot(c[0]-a[0],c[1]-a[1]);if(l<.3)continue
   // Con la huella en sentido positivo, afuera queda a la derecha del que la recorre.
   const u=(c[0]-a[0])/l,v=(c[1]-a[1])/l,Q=(s,y,o=0)=>P([a[0]+u*s+v*o,a[1]+v*s-u*o],y),cara=(s,e,h,k,o,m,co)=>b.face(m,[Q(e,h,o),Q(s,h,o),Q(s,k,o),Q(e,k,o)],co,[0,0,(e-s)*.3,0,(e-s)*.3,(k-h)*.3,0,(k-h)*.3])
   // Los costados cortos y los entrantes son muros de concreto con aletas; las caras largas llevan las fajas.
   const largo=l>5.2,cuerpo='#5f6b69',faja=i%2?'#c3ccbd':'#cbd3c5'
   cara(0,l,pie,y0,0,'solid','#8f8a80')
   if(!largo){cara(0,l,y0,alto+3,0,'solid','#b4bcb0');if(n&&l>1.6)for(let k=0;k<PISOS;k++)cara(l*.3,l*.7,y0+k*H+1,y0+k*H+2.1,.03,'solid','#56615f');continue}
   // Planta baja: vestíbulo de vidrio entre machones.
   if(n){const z=max(altura(...a),altura(...c))+.25,m=max(1,floor(l/4));for(let j=0;j<m;j++)cara(l*j/m+.45,l*(j+1)/m-.45,z,y0-.45,.05,'solid',j%3===1?'#6d5a48':'#39464b')}
   cara(0,l,y0,alto,0,'solid',cuerpo)
   if(!n){for(let k=0;k<PISOS;k++)cara(0,l,y0+k*H,y0+k*H+FAJA,.1,'solid',faja)}
   else for(let k=0;k<PISOS;k++){
    const y=y0+k*H,o=.38;cara(0,l,y,y+FAJA,o,'solid',faja)
    b.face('solid',[Q(0,y+FAJA,0),Q(l,y+FAJA,0),Q(l,y+FAJA,o),Q(0,y+FAJA,o)],faja);b.face('solid',[Q(0,y,o),Q(l,y,o),Q(l,y,0),Q(0,y,0)],'#7d857b')
    for(const s of [0,l]){const q=[Q(s,y,0),Q(s,y,o),Q(s,y+FAJA,o),Q(s,y+FAJA,0)];b.face('solid',s?q:q.reverse(),faja)}
    if(n<2)continue
    // Cinta de ventanas: paños de 1,4 m con parales blancos y alguna cortina.
    const m=max(2,ceil(l/1.45));for(let j=0;j<m;j++){const r=azar(k*31+i*7+j,id%997),x=l*j/m,e=l*(j+1)/m;cara(x+.05,e-.05,y+FAJA,y+H,.05,'solid',r<.2?'#c9c3b2':r<.36?'#8d9894':['#3e4b50','#4a585c','#36434a'][floor(r*30)%3]);cara(x-.04,x+.04,y+FAJA,y+H,.09,'solid','#dfe3da')}
    if(k%6===5)yield
   }
   cara(0,l,alto,alto+3,.38,'solid',faja);if(n)b.face('solid',[Q(0,alto+3,0),Q(l,alto+3,0),Q(l,alto+3,.38),Q(0,alto+3,.38)],faja)
   yield
  }
  // Terraza verde sobre la cubierta.
  const cx=p.reduce((s,q)=>s+q[0]/p.length,0),cz=p.reduce((s,q)=>s+q[1]/p.length,0)
  for(let i=0;i<p.length;i++)for(const [f,g,co,y] of [[1,.62,'#b9b3a4',alto+2.6],[.62,0,'#6f8449',alto+2.7]]){const a=p[i],c=p[(i+1)%p.length],M=(q,f)=>[cx+(q[0]-cx)*f,cz+(q[1]-cz)*f],q=g?[M(a,f),M(a,g),M(c,g),M(c,f)]:[M(a,f),[cx,cz],M(c,f)];for(const r of [q,q.slice().reverse()])b.face('solid',r.map(o=>P(o,y)),co)}
  yield
 }
}
