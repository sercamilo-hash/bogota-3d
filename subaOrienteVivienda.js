// Casas y bloques de los conjuntos del oriente de Suba. El catastro los trae como predios sueltos y salían como casas de barrio, cada una
// con su color, su terraza y su tanque, o como bodegas. Aquí cada conjunto lleva un solo acabado y la cubierta que se ve en la aérea.
// Predios: Catastro (CC BY 4.0), dentro de los linderos de OpenStreetMap (ODbL). Números en base 36, cada uno sumado al anterior.
const grupos={"gris":"10huhrs 1 32q 5 1 1 1 1 1 1 1 1 1 1 1 1 1 j b 1 5 d a 1 1 1 339 1 1 1 43 91h0 1 1 1 1 1 1 1 1 1 34r 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 7 1 i 1 1 1 33b 1 5 1 1 1 1 35r 1 1 1 1 1 1 1 5 1 1 1 361 1 2 1 1 1 1 1 2 1 j 9azv 1 1 2k 1 1 1 1 1 1 1 1 336 1 1 1 fue 1 1 b 1 1 1 8y9u 1 1 1 1 1 1 1 b 1 vl9 1 1 1 1 1 1 1 1 apkx 1 1 1 1 5 1 1 1 1 1 1 1 1 1 1 1 1 1 ag3t 1 1 1 1 1 1 1 z 1 1 1 1 1 1 1 1 1 3 y 1 1 1 1 1 1 1 1 1 1 31y 1 1 1 1 1 amez 1 1 35r 1 az2a 1","grisClaro":"10i3z0g 1 1 1 1 1 1 e 1 1 1 5 1 36b 1 1 1 jubx 1 1 1 1 1 1 1 1 1 a9o8 35r 1 1 38p 1 1 1 1 1 1 1 1 1 2 j 1 1 1 a9o4 1 1 1 1 d 1 1 1 1 1 35t 1 1 1 1 1 1 1 1 1 1 1 1 1","teja":"10hukuc 97wg 9gw 1 1 1 1 1 1 1 1 jr4k 1 1 1 1 1 1 1 1 1 1 9qqu 1 1 1 1 1 1 1 1 1 1 m46 cov 1 1 1 1 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 9kfg 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 34u 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 34s 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 357 1 1 1 1 1 1 cmk 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 356 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 6ba 1 1 355 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 34y a9rq 1 35s 1 1 1 1 6bp 1 1 1 b5dg 1 1 1 2 1 1 1 1 1 1 1 1 2 1 35b 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 5 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 34i 1 2 1 1 1 6 1 1 1 1 1 1","verde":"10idgea 1 1 1 1 1 1 1 1 1 1 1 1 1 1 kw5b 1 1 aj8v","azulClaro":"10iycmt 2 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1"}
const techos={teja:['teja','#ffffff'],gris:['eternit','#e4e0d8'],verde:['eternit','#a9c79a'],azul:['eternit','#7fa6d6']}
const de=new Map();for(const k in grupos){let p=0;for(const s of grupos[k].split(' '))de.set(p+=parseInt(s,36),k)}
export const conjuntoDe=id=>de.get(id)
const LADRILLOS=['#ffffff','#fff1e4','#f2e6dc'],CLAROS=['#e9e4d6','#e2ddcf','#efe9dc']
export function vestirConjunto(q,{pisos,lote,predio}){
 const k=de.get(predio[0]);if(!k)return
 const claro=k.endsWith('Claro'),[techo,lona]=techos[claro?k.slice(0,-5):k],i=Math.floor(predio[0]/32),a=claro?['panete',CLAROS[i%3]]:['tolete',LADRILLOS[i%3]]
 Object.assign(q,{alto:a,bajo:a,muro:a,abajo:a[1],comercio:0,zocalo:null,vuelo:0,techo,lona,alerito:techo==='teja',cobertizo:false,uso:.96,sucio:.95,conjunto:k})
 // Una hilera entera de casas venía como bodega: es vivienda, con sus ventanas por piso.
 if(q.tipo!=='bloque')q.tipo=lote>300||pisos>3?'bloque':a[0]
}
export const conVivienda=B=>({...B,vestir:(q,o)=>{B.vestir?.(q,o);vestirConjunto(q,o)}})
