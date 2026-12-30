// Rayas pintadas en el piso: canchas, pistas y cupos. De lejos una raya de quince centímetros mide menos de un píxel, y como el
// dibujo sólo toma el centro de cada píxel, salía cortada a trechos. Aquí ninguna baja de un píxel y cuarto: la que no llega se
// ensancha hasta ahí y se vuelve transparente en la misma proporción, así que pinta lo mismo, pero sin huecos.
// Cada vértice trae en `uv` cuánto se aparta del eje de su raya, en metros (x, z).
const PIXELES=1.25,TOPE=6
/** Los cuatro puntos de una raya entre a y q, con su `uv`. `punto` da la posición de cada esquina, ya con altura. */
export function raya(b,a,q,ancho,color,punto){
 const l=Math.hypot(q[0]-a[0],q[1]-a[1]);if(l<.02)return
 const u=(a[1]-q[1])/l*ancho/2,v=(q[0]-a[0])/l*ancho/2
 // En este orden la cara mira hacia arriba, vaya la raya hacia donde vaya.
 const uv=[u,v,u,v,-u,-v,-u,-v],p=[punto(a[0]+u,a[1]+v),punto(q[0]+u,q[1]+v),punto(q[0]-u,q[1]-v),punto(a[0]-u,a[1]-v)]
 if(b.raya)b.raya(p,color,uv);else b.face('solid',p,color,uv)
}
export function materialRaya(T,solido){
 const m=solido.clone(),{onBeforeCompile}=solido,pixel={value:.0015},lienzo=new T.Vector2()
 m.side=T.FrontSide;m.transparent=true;m.depthWrite=false
 m.userData={...solido.userData,sinSombra:true,sinReflejo:true}
 m.customProgramCacheKey=()=>'raya'
 // Radianes que mide un píxel de alto, con el zoom y la resolución de este cuadro.
 m.onBeforeRender=(r,_escena,c)=>{const h=r.getRenderTarget()?.height??r.getDrawingBufferSize(lienzo).y;pixel.value=2/(c.projectionMatrix.elements[5]*Math.max(1,h))}
 m.onBeforeCompile=(s,r)=>{
  onBeforeCompile?.(s,r)
  s.uniforms.pixelRaya=pixel
  s.vertexShader='uniform float pixelRaya;\nvarying float cubreRaya;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   cubreRaya=1.;
   float cercaRaya=0.,medioRaya=length(uv);
   if(medioRaya>0.){
    vec3 ojoRaya=(modelMatrix*vec4(transformed-vec3(uv.x,0.,uv.y),1.)).xyz-cameraPosition;
    float distRaya=max(.5,length(ojoRaya));
    vec2 fueraRaya=uv/medioRaya;
    // Grueso que se ve: lo que la raya se aparta de su eje, a través de la mirada.
    vec3 traves=cross(vec3(-fueraRaya.y,0.,fueraRaya.x),ojoRaya/distRaya);
    float visto=medioRaya*abs(dot(vec3(fueraRaya.x,0.,fueraRaya.y),traves/max(1.e-4,length(traves))))/distRaya;
    float veces=clamp(${(PIXELES/2).toFixed(3)}*pixelRaya/max(visto,1.e-7),1.,40.);
    // Mirada muy de refilón pediría metros de ancho: se detiene antes y sigue perdiéndose en transparencia.
    transformed.xz+=uv*(min(veces,${TOPE}.)-1.);
    // Un poco más firme que la cuenta exacta: la pintura clara se nota aun cuando no llena el píxel.
    cubreRaya=pow(veces,-.75);
    // Lejos se acerca al ojo por su misma línea de mirada: no cambia de sitio, y el suelo mal triangulado deja de tragársela.
    // Equivale a subirla 12 mm, no más: con más salían las rayas de una cancha tapada por otro piso.
    cercaRaya=min(.008,.012/max(1.,abs(ojoRaya.y)))*smoothstep(8.,34.,distRaya);
   }`).replace('#include <project_vertex>',`
   #include <project_vertex>
   mvPosition.xyz*=1.-cercaRaya;
   gl_Position=projectionMatrix*mvPosition;`)
  s.fragmentShader='varying float cubreRaya;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.a*=cubreRaya;')
 }
 return m
}
