// Dos estaciones de gasolina junto a la Autopista Norte: el lote del catastro chocaba entero bajo la cubierta y uno se estrellaba
// con una pared invisible. Aquí chocan sólo las islas de surtidores que se ven. Medidas sobre los modelos del juego.
const islas={
 // Autopista con Calle 180, costado occidental.
 2213434883:[[[-3361.7,-8445.2],[-3360.9,-8446.3],[-3355.8,-8442.9],[-3356.6,-8441.8]],[[-3370.7,-8474.4],[-3370,-8475.6],[-3364.8,-8472.1],[-3365.5,-8471]],
  [[-3367.7,-8464.7],[-3367,-8465.7],[-3361.8,-8462.3],[-3362.5,-8461.1]],[[-3364.9,-8455],[-3364,-8456.1],[-3358.7,-8452.6],[-3359.5,-8451.5]]],
 // Autopista con Calle 165.
 2213897838:[[[-3073,-7188.2],[-3068.9,-7189.7],[-3068.5,-7188.4],[-3072.5,-7187]],[[-3082.1,-7185.4],[-3078,-7186.7],[-3077.5,-7185.5],[-3081.6,-7184.1]]]
}
export const huellasCentro=predio=>islas[predio]
export function* dibujar(){}
