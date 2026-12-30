// Gente y ventas en las dos plazoletas del Portal del Norte. Los mueve vendedores.js con su tope a la vez. En metros del juego.
const modelos=['mujer05','hombre17','oficina06','mujer14','hombre07','mujer07','oficinaf04','hombre20']
const camina=(r,i)=>({x:r[0],z:r[1],a:0,modelo:modelos[i%8],ruta:r}),quieto=([x,z,X,Z],i)=>({x,z,a:Math.atan2(X-x,Z-z),modelo:modelos[(i*3+1)%8]})
export const gentePortal=[
 ...[[-3327,-7946,-3323.5,-7936],[-3329,-7957,-3325,-7944],[-3333.5,-7941,-3327.5,-7938],[-3199.5,-7982,-3203.5,-7994],[-3207,-7972,-3209.5,-7981],[-3190.5,-7955,-3186,-7946]].map(camina),
 ...[[-3328.2,-7947.4,-3326,-7950],[-3327,-7949.6,-3329,-7947],[-3334,-7937.4,-3331,-7935],[-3209.6,-7988.4,-3206,-7990],[-3207.6,-7990,-3210,-7988],[-3200.6,-7966,-3203,-7968]].map(quieto)
]
export const puestosPortal=[[-3322,-7941],[-3327.5,-7956],[-3331,-7966],[-3206,-7977],[-3205,-7999],[-3214,-7995]].map(([x,z])=>({x,z,cat:'comercial',peso:5}))
