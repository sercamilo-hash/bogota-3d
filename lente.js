// Lente y seguimiento de la cámara exterior. Un lente más cerrado acerca los cerros y las torres
// y deja de curvar los bordes; de lejos el carro ocupa lo mismo. ?lente=viejo vuelve al de 71°, para comparar.
const {abs,atan,atan2,cos,exp,max,min,sin,tan}=Math
export const cine=new URLSearchParams(globalThis.location?.search).get('lente')!=='viejo'
const quieta=!!globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches
// Grados de alto. `amplio` es el de antes: queda para la primera persona, los interiores y la avioneta.
export const LENTE={amplio:71,pie:55,carro:50,rapido:61}
const paso=(x,a,b)=>{const t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
const vuelta=a=>atan2(sin(a),cos(a))

// El que corresponde a lo que se está haciendo. En carro se abre con la velocidad.
export function lentePara({sentado,cabina,vuela,tercera,interior,holgura=1,velocidad=0}){
 if(!cine||vuela||cabina)return LENTE.amplio
 if(sentado)return LENTE.carro+(quieta?0:(LENTE.rapido-LENTE.carro)*paso(abs(velocidad),8,34))
 if(!tercera||interior)return LENTE.amplio
 if(holgura>=1)return LENTE.pie
 return min(LENTE.amplio,atan(tan(LENTE.pie*Math.PI/360)/max(.3,holgura))*360/Math.PI)
}
export const acercarLente=(actual,meta,dt)=>abs(meta-actual)<.02?meta:actual+(meta-actual)*(1-exp(-dt*3.2))

// Distancia, altura y punto de mira de cada vehículo con el lente cerrado.
const TOMAS={carro:{d:7.4,y:2.05,mira:1.25},moto:{d:5.9,y:1.9,mira:1.2},furgon:{d:12,y:4.3,mira:1.6},bus:{d:18,y:5.2,mira:2.1}}
export const toma=tipo=>TOMAS[tipo]

// El carro gira primero y la cámara llega después. Se corrige de una vez al subirse o al viajar.
export function rezago(){
 let a=null,de=null,x=0,z=0,ladeo=0,nuevo=true
 return {
  rumbo(p,dt){
   const salto=(p.x-x)**2+(p.z-z)**2>36
   x=p.x;z=p.z
   if(a===null||de!==p.seat||salto||abs(vuelta(p.a-a))>1.3){a=p.a;de=p.seat;ladeo=0;nuevo=true;return a}
   nuevo=false
   const falta=vuelta(p.a-a)
   a=p.a-falta*exp(-dt*(quieta?14:4.2))
   ladeo+=((quieta?0:max(-.014,min(.014,falta*.075)))-ladeo)*(1-exp(-dt*3))
   return a
  },
  get ladeo(){return ladeo},
  // Recién subido o recién llegado: nada que suavizar desde el cuadro anterior.
  get nuevo(){return nuevo},
  reiniciar(){a=null}
 }
}

// Brazo de la cámara del carro. `estorba(r,giro)` dice si hay algo a r metros por detrás, girando un poco.
// Ante una pared se recoge rápido pero sin saltar, y al quedar libre se estira despacio. Lo delgado (un poste,
// un bolardo, un tronco) pasa de largo: taparlo un instante molesta menos que mover toda la vista.
export function brazo(){
 let largo=null,quieto=0,alza=0,cerca=0
 const grueso=(estorba,r,giro)=>estorba(r,giro)&&(estorba(r,giro+.7/r)||estorba(r,giro-.7/r))
 function libre(estorba,hasta,giro){
  for(let r=2;r<hasta;r+=.4)if(grueso(estorba,r,giro)){
   let a=Math.max(1.6,r-.4),b=r
   for(let i=0;i<4;i++){const m=(a+b)/2;if(grueso(estorba,m,giro))b=m;else a=m}
   return a
  }
  return hasta
 }
 return {
  medir(deseado,estorba,dt){
   const centro=libre(estorba,deseado,0)
   // Los lados avisan: en una curva la pared entra por la orilla y la cámara ya viene recogiéndose.
   const meta=min(centro,libre(estorba,deseado,.16)+1.1,libre(estorba,deseado,-.16)+1.1)
   if(largo===null)largo=meta
   if(meta<largo-.01){quieto=.3;largo+=(meta-largo)*(1-exp(-dt*(largo-centro>.5?17:10)))}
   else if((quieto-=dt)<=0)largo+=(meta-largo)*(1-exp(-dt*(largo>deseado*.93?6:2.2)))
   return largo
  },
  // Un carro pegado atrás queda entre la cámara y el jugador: subir hasta verlo por encima del techo.
  // Avisa desde un metro antes, y espera a que se aleje de verdad para bajar.
  alzar(hay,hasta,dt){
   let toca=false;for(let r=2.8;r<hasta+1.2&&!toca;r+=1.1)toca=hay(r)
   cerca=toca?.8:max(0,cerca-dt)
   alza+=((cerca>0?1:0)-alza)*(1-exp(-dt*(cerca>0?3.6:1.5)))
   return alza
  },
  reiniciar(){largo=null;alza=cerca=0}
 }
}
