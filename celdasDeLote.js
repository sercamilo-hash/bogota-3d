// En archivo propio, no en nacional.js: los módulos de colegios y universidades pueden llegar tarde a una partida abierta desde antes de
// publicar, que ya tiene cargado el nacional.js viejo, sin esta función.
// Suma a «celdas» las que pisa un lote, tanteando cada 8 m. Va por renglones: los cruces del lindero con cada z se sacan una vez y
// el punto está adentro si quedan impares a su derecha. Punto por punto, abrir un módulo de colegios costaba 30 ms en un celular.
export function tocadas(r,celdas){
 let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
 for(const [x,z] of r){if(x<x0)x0=x;if(x>x1)x1=x;if(z<z0)z0=z;if(z>z1)z1=z}
 const n=r.length,cruces=[]
 for(let z=z0;z<=z1;z+=8){
  let k=0
  for(let i=0,j=n-1;i<n;j=i++){const a=r[i],c=r[j];if((a[1]>z)!==(c[1]>z))cruces[k++]=(c[0]-a[0])*(z-a[1])/(c[1]-a[1])+a[0]}
  if(!k)continue
  const cola='_'+Math.floor((z+243)/256)
  let columna=NaN,id,esta
  for(let x=x0;x<=x1;x+=8){
   const i=Math.floor((x+128)/256)
   if(i!==columna){columna=i;id=i+cola;esta=celdas.has(id)}
   if(esta)continue
   let d=false;for(let q=0;q<k;q++)if(x<cruces[q])d=!d
   if(d){celdas.add(id);esta=true}
  }
 }
}
