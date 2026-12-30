// Gente de Guaymaral: mecánicos y pilotos en las plataformas, casino de aviadores, golf, Bima, vivero y caminantes de San Simón. Son
// adultos. Sólo datos, en metros del juego: la mueve vendedores.js, con su tope de personas a la vez.
const M=['hombre17','mujer05','obrero01','oficina06','mujer14','hombre07','mujer07','oficinaf04','hombre20','mujer09']
const mira=(x,z,X,Z,i)=>({x,z,a:Math.atan2(X-x,Z-z),modelo:M[i%M.length]}),anda=(x,z,X,Z,i)=>({x,z,a:0,modelo:M[i%M.length],ruta:[x,z,X,Z]})
const C=[-5271,-13509],P=(r,a)=>[+(C[0]+r*Math.cos(a)).toFixed(1),+(C[1]+r*Math.sin(a)).toFixed(1)]
// Frente a las vitrinas de Bima, por la galería: van y vienen por cuerdas cortas del arco.
const galeria=[.35,.75,1.2,1.7,2.15,2.55,-.35,-.75].map((a,i)=>anda(...P(56,a),...P(56,a+.16),i)),plaza=[[.5,30],[1.4,33],[2.3,29],[3.4,34],[-1.8,31],[-2.6,30]].flatMap(([a,r],i)=>{const [x,z]=P(r,a),[X,Z]=P(r,a+.032);return [mira(x,z,X,Z,i*2),mira(X,Z,x,z,i*2+1)]})
export const genteGuaymaral=[
 // Plataformas
 mira(-8981.5,-12657,-8984,-12661,2),mira(-8980.4,-12658.2,-8984,-12661,0),mira(-8949.5,-12655.5,-8953,-12659,2),mira(-8929,-12634,-8926,-12630,0),mira(-8928.2,-12635,-8926,-12630,1),mira(-8732.5,-12688.5,-8736,-12692,2),mira(-8606.5,-12729.6,-8612,-12733,0),mira(-8257,-12862,-8252,-12866,2),
 anda(-8992,-12651,-8938,-12664,0),anda(-8725,-12698,-8728,-12712,3),anda(-8643,-12743,-8668,-12737,6),anda(-8561,-12746,-8601,-12737,0),
 // Casino de aviadores
 mira(-8658.4,-12731.6,-8656.6,-12732.6,3),mira(-8654.6,-12733.6,-8656.6,-12732.6,6),mira(-8649.6,-12736.4,-8649.3,-12734.2,8),mira(-8647.4,-12732.8,-8649.3,-12734.2,1),mira(-8643.7,-12731.6,-8645.2,-12731.1,5),mira(-8646.4,-12730.2,-8645.2,-12731.1,4),
 // Campo de golf: dos por hoyo y tres en la práctica
 mira(-6543.6,-15146.6,-6544.5,-15151,5),mira(-6541.4,-15149.2,-6544.5,-15151,1),mira(-6583.2,-15213,-6584.5,-15217,8),mira(-6319.2,-14934.4,-6320.5,-14938,3),mira(-6317.6,-14937.4,-6320.5,-14938,6),mira(-6187.6,-14949.4,-6188.5,-14953,5),
 mira(-6780,-14886,-6700,-14800,8),mira(-6752,-14887,-6680,-14800,1),mira(-6724,-14888,-6660,-14800,5),
 // Picadero y corral de polo, por fuera de la cerca
 mira(-6462,-11735.4,-6472,-11715,0),mira(-6460.6,-11736,-6472,-11715,4),
 ...galeria,...plaza,
 // Vivero y casetas de flores
 mira(-4690,-13493,-4690,-13490,2),mira(-4700,-13506,-4698,-13509,7),mira(-5807.2,-10923.4,-5809,-10928,4),mira(-5809.4,-10928,-5808,-10925,3),mira(-5778.2,-10945.8,-5777,-10943,9),
 // Hacienda San Simón
 anda(-6632.1,-13701.2,-6605.6,-13601.8,1),anda(-6594,-13595.5,-6620.2,-13693.8,3),anda(-6731.9,-13991.9,-6681,-13900.2,6),anda(-6657.4,-13805,-6635.6,-13708.8,8)
]
