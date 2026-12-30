// Rótulos del Portal de la 80: las letras de palo seco de almacenesMarcas.js más las cifras y la Q, que allá no están. Todo en trazos.
import {arco,cinta,letra} from './almacenesMarcas.js'
const cifras={
 '0':(w,h,g)=>cinta([...arco(w/2,h-w/2,w/2,w/2,0,180,8),...arco(w/2,w/2,w/2,w/2,180,360,8)],g,true),
 Q:(w,h,g)=>[...cifras['0'](w,h,g),[[w*.5,h*.3],[w*.5+g*1.05,h*.3],[w+g*.75,-g*.6],[w-g*.45,-g*.6]].reverse()],
 '8':(w,h,g)=>{const a=h*.27,b=h/2-a*.5;return [...cinta(arco(w/2,h-a,w*.43,a,0,345,12),g,true),...cinta(arco(w/2,h-2*a-(h/2-a),w/2,h/2-a,0,345,12),g,true)]}
}
/** Piezas de un texto en mayúsculas y cifras, de alto 1 y centrado en x=0, para poner() de almacenesMarcas.js. */
export function letras(t,color,{w=.5,g=.17,r=.16,aire=.13}={}){
 const piezas=[];let x=0
 for(const c of t){
  if(c===' '){x+=w*.8;continue}
  const [a,l]=cifras[c]?[w,cifras[c](w,1-g,g)]:letra(c,w,1-g,g,r)
  piezas.push([x+g/2,l]);x+=a+g+aire
 }
 const m=(x-aire)/2
 return piezas.flatMap(([d,l])=>l.map(p=>[color,p.map(([u,v])=>[u+d-m,v+g/2])]))
}
