// Comercio de los barrios de la Calle 80: la Transversal 94 en Quirigua, la Carrera 94 en Santa Rosita, la 112A en Villas de Granada,
// la 77A en Santa Helenita, la 110 y la 106A en Garcés Navas, y la Calle 72 en Boyacá Real. Las casas siguen siendo las de
// casasPopulares.js: esto envuelve su receta (casasBarrios.js) y en los frentes que dan a estas calles pone color, locales abiertos con lo
// que dice su aviso, tableros en trazos y toldos. Ejes y nombres con coordenada: OpenStreetMap (ODbL); sin nombre, sólo el oficio.
import {vitrinaPara,ponerVitrina,encendida,anotarCalles,azar} from './narinoVitrinas.js'
const {min,max,floor,round,hypot,abs,PI}=Math
const ejes={"tv94":[[[-6530.1,-643.7],[-6533.7,-642.0],[-6537.9,-641.4],[-6574.2,-650.5],[-6587.7,-651.2],[-6583.4,-657.6],[-6580.8,-660.1],[-6576.9,-661.9],[-6572.3,-663.2],[-6533.7,-662.7],[-6529.0,-664.4],[-6522.4,-669.8]],[[-6587.7,-651.2],[-6812.5,-248.4]]],"cr94":[[[-6920.3,-24.8],[-6992.7,472.8]]],"cr112a":[[[-8768.9,-757.4],[-8760.9,-743.8],[-8758.3,-737.5],[-8757.9,-730.9],[-8762.6,-712.1]],[[-8998.1,-207.0],[-8991.1,-224.2],[-8987.0,-238.4],[-8975.0,-295.6],[-8969.1,-311.4],[-8906.3,-436.2],[-8799.8,-643.0],[-8762.6,-712.1],[-8748.9,-726.0],[-8740.2,-730.6]]],"cr77a":[[[-5623.4,2448.6],[-5613.5,2390.9],[-5596.6,2303.7],[-5576.5,2191.2],[-5557.6,2098.7],[-5535.1,2001.3],[-5517.6,1902.6],[-5488.1,1751.5],[-5468.4,1637.8],[-5417.9,1362.5],[-5380.1,1148.4],[-5357.9,1037.3]]],"cr110":[[[-8801.0,215.7],[-8797.1,212.0],[-8713.1,28.0],[-8692.8,8.3],[-8720.7,70.5],[-8795.1,231.1],[-8800.6,248.3],[-8836.1,482.3],[-8837.5,510.6],[-8835.3,684.8]]],"cr106a":[[[-8435.0,935.4],[-8449.2,461.9],[-8453.2,450.8],[-8456.8,462.2],[-8456.3,481.7],[-8453.1,554.8],[-8441.2,935.6]]],"cl72":[[[-5131.7,1070.0],[-5227.7,1052.7],[-5221.5,1065.0],[-5088.2,1088.6]],[[-5939.9,908.3],[-5778.0,938.7],[-5478.6,1000.7],[-5357.9,1037.3],[-5229.6,1063.6],[-5242.2,1049.7],[-5355.6,1026.2],[-5370.5,1034.7],[-5780.1,950.6],[-5931.7,921.7]]]}
// [x, z, nombre, oficio]
const conNombre=[[-5401.6,1052.3,"FESTYTORTAS","cafe"],[-5397.6,1044.5,"LOS BUCAROS","mercado"],[-8903.8,-458.7,"YENCAR","papel"],[-8893.4,-480.4,"DROGUERIA ESPECIAL","drogas"],[-8890.3,-489.8,"BUCARAMANGA","zapatos"],[-8890.2,-459.4,"REMATES LA ECONOMÍA","remate"],[-8887.6,-464.3,"EXPRESS","belleza"],[-8885.4,-470.1,"BELLEZA","belleza"],[-8879.4,-482.8,"PARADISE","moda"],[-8867.6,-516.9,"TU FIESTA","papel"],[-5078.7,1067.2,"EMCOSERVICIOS","ferre"],[-5142.7,1054.5,"FERRIGASA","ferre"],[-5160.9,1053.0,"FERRETERÍA NAPOLES","ferre"],[-5256.4,1031.8,"DUROCOLOR","ferre"],[-5295.9,1023.8,"LA ÓPTICA","optica"],[-5294.2,1024.0,"ROCCA","zapatos"],[-5386.0,1005.2,"MUNDO MASCOTA","mascota"],[-5391.2,1004.1,"SABOR PARRILLA","comida"],[-5419.7,997.9,"ÓPTICA","optica"],[-5447.6,991.5,"EL CANDELAZO","comida"],[-5508.7,979.7,"ANDALE","comida"],[-5519.4,970.2,"LA REINA","remate"],[-5525.0,974.8,"VISUS ÓPTICA","optica"],[-5556.9,968.9,"EL MAESTRO","ferre"],[-5566.7,967.6,"EL CASTILLO","comida"],[-5642.5,950.4,"EL GRAN BUQUE","remate"],[-5672.8,943.6,"GUANABANAZO","comida"],[-5731.8,932.3,"MONTALLANTAS","taller"],[-5865.7,908.3,"CAROLA S","belleza"],[-5882.1,906.3,"OPTICA PREMIER","optica"],[-5889.8,905.1,"FERRETERÍA EL MIJO","ferre"],[-5895.8,902.5,"LA CLARITA","drogas"],[-5916.5,899.9,"LAVASECO","lava"],[-6776.4,-278.4,"COLOR PASTEL","belleza"],[-6780.8,-281.6,"OCULAR","optica"],[-6762.5,-312.6,"TELLTEX","hogar"],[-6757.0,-318.8,"CALZADO DONELLA","zapatos"],[-6753.3,-330.4,"ITANOS","moda"],[-6743.3,-349.9,"SUPER PERRO","comida"],[-6721.8,-366.4,"MEXICAN BROASTER","comida"],[-6715.8,-379.9,"INNA DASH","moda"],[-6717.4,-384.6,"VARANASI","moda"],[-6675.1,-473.4,"WIMPY S","cafe"],[-6671.5,-470.6,"PELU KITOS","papel"],[-6670.2,-479.8,"BVR","comida"],[-6666.2,-490.0,"CALZAEXITO","zapatos"],[-6661.6,-494.2,"MI BELLA ISLA","moda"],[-6661.3,-497.8,"MODAS Y BOLSOS","moda"],[-6656.8,-502.7,"CALZADO NUEVA MODA","zapatos"],[-6627.2,-556.3,"NEXT","moda"],[-6630.2,-551.3,"LOS PITUPOS","belleza"],[-6624.4,-564.8,"VIA OPTICA","optica"],[-6620.9,-572.1,"SURTIDOR DE AVES","comida"],[-6775.9,-337.9,"PINK CODE","moda"],[-6670.9,-526.8,"PICCOLO SHOES","zapatos"],[-6668.9,-532.1,"MAMBO","moda"],[-6652.1,-560.5,"YOSHI","fruver"],[-6619.7,-621.7,"TIENDA NATURISTA","belleza"],[-6613.0,-632.0,"SOLO PROMOCIONES","zapatos"],[-6985.9,342.4,"ALEYER","belleza"],[-6962.5,325.0,"MONSERRATE","pan"],[-6960.0,302.0,"HIPERTORTAS","comida"],[-6975.3,272.9,"DON CHANG","comida"],[-6981.4,322.7,"MPIZZA","comida"],[-6981.0,319.1,"PASTELERÍA KIWIS","pan"],[-6980.2,313.4,"GENTLEMEN S CLUB","belleza"],[-6953.8,272.9,"SPEED CEL","cel"],[-6953.0,260.1,"VANE","belleza"],[-6952.2,254.9,"AREPAS BOYACENSES","comida"],[-6950.9,245.9,"COLOMBIAN BROASTER","comida"],[-6941.8,181.7,"THE ANIMAL WORLD","mascota"],[-6969.3,243.2,"DIZFARMA","drogas"],[-6967.6,221.6,"FERRETERÍA GIRALDO","ferre"],[-6965.8,206.9,"POLLOPEZ","comida"],[-6938.0,150.6,"PROCORAPIDAS","comida"],[-6936.7,139.1,"EXPLOSIÓN DE ALEGRÍA","papel"],[-6936.2,133.9,"COMBOY PIZZA","comida"],[-6933.4,119.7,"HUILENSE","comida"],[-6924.3,68.6,"LA COMARCA","carnes"],[-6925.0,77.8,"COLOR HOUSE","ferre"],[-6923.4,55.7,"GUAPÍSIMAS","belleza"],[-6922.7,50.7,"SPEED FRUITS","comida"],[-6951.1,102.0,"MIA BOUTIQUE","moda"],[-6953.3,115.6,"COLLECTION JMS","moda"],[-6952.0,128.2,"CALZADO FATTO","zapatos"],[-6952.4,131.1,"GAIA COLOMBIANA","comida"],[-6937.3,29.2,"FARMALINE","drogas"],[-6920.3,30.7,"BARBERJA","belleza"],[-5508.0,1786.4,"DROGAS DIFAM","drogas"],[-5479.6,1763.3,"LAVASECO SONY S","lava"],[-5473.0,1731.9,"ARKANOS","papel"],[-5465.3,1682.7,"HAIR COSMETICS","belleza"],[-5457.2,1625.0,"DON FILIPPO","comida"],[-5454.7,1603.7,"PATTI","cafe"],[-5453.5,1593.5,"BLACK HORSE","belleza"],[-5451.9,1586.8,"CENTRO FRUVER","fruver"],[-5450.4,1577.7,"COFFEE PANE","cafe"],[-5445.0,1556.8,"HIPER REAL DE DROGAS","drogas"],[-5564.0,1010.8,"ANGUS","comida"],[-5536.5,1016.2,"LA CAUCHERA","papel"],[-5530.2,1017.5,"ALPES TORNILLOS","ferre"],[-5479.4,1028.8,"ALMENTA","carnes"],[-5472.6,1029.9,"MUEBLES GERRALDINR","hogar"],[-5448.3,1033.2,"MARIA PAULA","belleza"],[-5451.4,1033.1,"NEW DEPORTES","moda"],[-5444.2,1036.5,"FARMAEFFECTIVE","drogas"],[-5426.2,1039.2,"GOLD STORE","hogar"],[-5409.1,1042.4,"CALYPSO","hogar"],[-5380.5,1081.5,"RACHEL","moda"],[-5387.2,1100.0,"PRIMAVERA","moda"],[-5389.6,1116.1,"EVOLUTION JEANS","moda"],[-5391.0,1123.9,"DKCH","zapatos"],[-5398.6,1162.8,"SPEED SPORTS","moda"],[-5402.4,1188.2,"TACOS BURGUER","comida"],[-5408.9,1216.9,"ALGODÓN","moda"],[-5439.3,1396.3,"MARA S MODA","moda"],[-5442.3,1411.9,"ACUARIUS","moda"],[-5445.0,1430.9,"ACUARIOS","moda"],[-5445.3,1433.8,"CAMINO AL LLANO","comida"],[-5445.7,1439.3,"STOCK BELLEZA","belleza"],[-5452.9,1481.5,"FRUTIZOS","fruver"],[-5453.4,1483.9,"MUNDO MARINO","mascota"],[-5456.4,1496.5,"TATY S","belleza"],[-5458.0,1504.9,"BRILLAS","moda"],[-5458.9,1511.0,"ARDE LA BRASA","comida"],[-5460.0,1521.8,"OPTICA NUEVOVISION","optica"],[-5464.6,1538.9,"BOKNIA","moda"],[-5781.6,974.4,"MI CASITA","comida"],[-5487.8,1673.7,"LAS VEGAS","mercado"],[-5477.5,1627.0,"PIZZA GOURMET","comida"],[-5351.7,1067.6,"LORENS","moda"],[-5359.6,1105.0,"PAN DORADO","pan"],[-5361.2,1114.2,"ROPA INTERIOR","moda"],[-5387.6,1245.4,"ADICTOS","moda"],[-5385.0,1234.2,"OMBU","moda"],[-5379.8,1207.2,"ECO MODA","moda"],[-5377.6,1187.8,"BELLA CARMEN","belleza"],[-5399.6,1316.9,"LA TIENDA","papel"],[-5427.5,1457.4,"LA CANDELA","comida"],[-8450.5,806.5,"BOSQUES DE MARIANA","carnes"],[-8450.8,798.5,"CARLOS ROKO","belleza"],[-8450.9,794.9,"CAQUETA","carnes"],[-8451.1,792.0,"CLONADA","hogar"],[-8451.5,788.1,"HEIDY S","hogar"],[-8453.3,717.6,"PALADEO","comida"],[-8453.3,708.9,"RICO PAN","pan"],[-8453.5,697.1,"OCCIFARMA","drogas"],[-8455.4,675.4,"NEW STYLE","belleza"],[-8457.0,610.2,"HECTOR CASTILLO","belleza"],[-8462.2,580.9,"COSTA MATIC","lava"],[-8462.2,574.5,"MEDISALUD","drogas"],[-8461.7,523.4,"GALINDO GAREES","hogar"],[-8462.2,516.3,"BEGACOLOR","ferre"],[-8464.1,485.6,"SALÓN DE ONCES","pan"],[-8434.1,785.2,"MOVIFARMA","drogas"],[-8435.2,730.8,"GALILEOS PIZZA","comida"],[-8439.4,507.2,"MAFE","mercado"],[-8438.5,503.2,"XTREME BICILETAS","taller"],[-6997.0,430.8,"COORA TIENDAS","mercado"],[-6987.9,376.3,"BARBER SHOP","belleza"],[-6969.1,355.5,"BELLA IMAGEN","belleza"],[-6970.2,359.7,"SUPERMERCADO SCG","mercado"],[-6986.5,474.0,"LA UNIVERSAL","mercado"],[-6986.3,362.7,"LEO","papel"],[-8445.9,944.5,"MANAUS","comida"],[-8435.9,943.6,"LA BARRA AL ROJO","comida"],[-8814.7,297.7,"FRUTISIMA","cafe"],[-8810.9,264.1,"MISCELÁNEA PAPELERIA","papel"],[-8805.7,237.9,"MER CARNES","cafe"],[-8975.3,-238.5,"SASÓN Y SABOR","mercado"],[-8996.8,-245.6,"HIPER VILLAS","drogas"],[-8997.1,-264.9,"ANGELICA","papel"],[-8992.9,-273.8,"MIRETTA","cafe"],[-8990.8,-278.6,"MI NUEVA OPTICA","optica"],[-8982.7,-302.0,"SPA OUTLET","moda"],[-8981.1,-305.0,"VALENTINA","belleza"],[-8979.6,-307.8,"TIENDA DIGITAL SHOP","cel"],[-8976.3,-319.7,"PIJAMAS","moda"],[-8974.8,-322.6,"XIN XIAN","comida"],[-8971.4,-329.6,"REMATES EL PAISA","remate"],[-8961.2,-346.9,"WIMRAS","cafe"],[-8959.6,-349.6,"CRISTALERIA VILLAS","remate"],[-8950.9,-368.7,"FERRECENTER","ferre"],[-8949.1,-371.3,"VAINILLA","moda"],[-8941.0,-384.7,"SMOKING","moda"],[-8931.7,-404.6,"LUSAN SPORT","moda"],[-8921.4,-424.1,"ROCHELL","belleza"],[-8925.2,-416.2,"ISAIAH","moda"],[-8856.2,-552.3,"FRUTERIA Y HELADERIA","fruver"],[-8851.9,-560.1,"PINATAS Y SORPESAS","papel"],[-8846.3,-569.7,"CONSUELO PINEDA","belleza"],[-8842.7,-576.3,"CAJERO AUTOMATICO","ferre"],[-8841.2,-579.3,"COLOMBIA IMAGEN","papel"],[-8839.8,-581.9,"CHINA EXPRESS","comida"],[-8837.0,-587.6,"AUTOSERVICIO","taller"],[-8831.0,-598.8,"JABALY","comida"],[-8822.7,-615.2,"MARCEL FRANCE","moda"],[-8813.8,-631.4,"DROGUERÍA S AMARIA","drogas"],[-8449.6,821.0,"YIYOS PAN","pan"],[-8448.2,872.2,"MAYE","cafe"],[-8447.9,890.8,"LAVABLE","lava"],[-8456.9,927.4,"HIPERDROGUERIA","drogas"],[-8829.0,692.0,"PANDIKA","pan"],[-8828.5,678.4,"PINTURAS FERRETERIA","ferre"],[-8829.4,656.3,"EL PAISA","mercado"],[-8830.1,609.8,"SOFALCA","ferre"],[-8829.6,556.9,"EL RANCHO DE FER","comida"],[-8809.9,361.6,"BRASAS DEL LLANO","comida"],[-8804.2,313.2,"LUARA","belleza"],[-8805.3,324.4,"EL GRAN SANTADER","comida"],[-8799.9,289.6,"EL PORVENIR","mercado"],[-8798.4,277.2,"DROGUERIAS","drogas"],[-8792.7,243.3,"LA VILLA SUIZA","comida"],[-8761.2,180.9,"BROS PAN","pan"],[-8694.7,33.7,"RIDERIS","taller"],[-8679.7,1.9,"LAVOMATIC MAYUL","lava"],[-8800.7,-619.6,"SURTI AVES","comida"],[-8799.2,-622.5,"DIANE GEORDI","moda"],[-8797.6,-625.6,"CAMILA","moda"],[-8796.0,-628.5,"AVICAMPO","comida"],[-8800.9,285.9,"BARBERIA REAL","belleza"],[-8797.3,256.0,"HUEVOS Y POLLOS","carnes"],[-8822.8,341.9,"ETEREO","belleza"],[-8808.5,253.0,"TALLER DE REPARACIÓN","cel"],[-8813.6,285.9,"ONLYPETS","mascota"],[-8813.7,292.5,"SYPHOS","belleza"],[-6559.8,-675.1,"HORNITOS","pan"],[-5599.4,2218.0,"CACHARRERIA","remate"],[-5601.6,2230.8,"LINGUA","moda"],[-5602.9,2237.7,"PELUQUERIA TENTON","belleza"],[-5604.4,2244.9,"EL ECONOMICO","ferre"],[-5605.8,2252.0,"OPTICA","optica"],[-5572.4,2250.0,"YURLEY","papel"],[-5563.4,2211.3,"COSMETICOS","belleza"],[-5552.5,2166.6,"ASADERO EL SAGUILEÑO","comida"],[-5551.3,2160.3,"COUNTRY HAMBURGUESAS","comida"],[-5548.3,2132.4,"YISBETH BUITRAGO","belleza"],[-5547.2,2126.8,"KOOL KIDS","papel"],[-5538.8,1927.8,"BOCATOS","cafe"],[-5539.6,1932.7,"CHAMO BURGUER","comida"],[-5545.3,1950.8,"LA BARBERIA VICTORIA","belleza"],[-5503.0,1885.8,"FRUVER SAN MARCOS","mercado"],[-5498.3,1866.1,"FERRELECTRICOS","ferre"],[-5501.0,1916.2,"PRONTI BROSTER","comida"],[-5511.8,1980.8,"HERDER","moda"],[-5509.9,1969.0,"DROGAS ECONOMICA","drogas"],[-5509.0,1963.4,"ACUARAVES","mascota"],[-5507.9,1956.8,"CALZADO MAGU","zapatos"],[-5506.2,1949.5,"LAS PLEYADES","papel"],[-5505.4,1941.6,"BABILONIA","moda"],[-5504.2,1934.4,"FERIA DEL AHORRO","remate"],[-5551.6,2010.5,"FIORENCI","zapatos"],[-5552.7,2019.7,"SHALIS","moda"],[-5554.7,2028.9,"ASADERO VILLA LUZ","comida"],[-5557.2,2039.8,"ONE PIZZA","comida"],[-8913.5,-446.1,"SUPER BRASAS","comida"],[-8909.2,-453.7,"AQUI ESTOY YO","moda"],[-8892.5,-485.8,"LOS MONOS","belleza"],[-8869.9,-487.6,"SURTIDORA DE AVES","comida"],[-8881.8,-505.7,"DAVID","belleza"],[-8876.1,-516.7,"YEZENIA","belleza"],[-8871.7,-528.1,"BENDITO","moda"],[-8867.8,-535.9,"XAXARITAS","mercado"],[-8865.3,-539.7,"GREANS","moda"],[-8860.8,-548.5,"GRAN BROASTER","comida"],[-8862.0,-502.3,"BRASERO ROJO","comida"],[-8854.7,-516.6,"OPTICA OCULAR","optica"],[-8865.7,-495.2,"OPTICA SANTORINI","optica"],[-8846.9,-531.4,"CALZAMUNDO","zapatos"],[-8845.1,-535.1,"JB GALINDO","papel"],[-8841.1,-542.6,"MITOS","moda"],[-8838.9,-546.9,"SALA ITALIANA","belleza"],[-8836.8,-551.0,"CALZADO MEDELLIN","zapatos"],[-8835.0,-554.4,"GOMITA S","moda"],[-5635.2,943.8,"BICICLETAS ELECTRIKA","taller"],[-5689.6,932.7,"SUPERTIENDAS ISIS","fruver"],[-6780.9,-335.3,"FRANCHESCO S","moda"],[-6694.6,-498.2,"CALZA MODA","zapatos"],[-6945.5,238.9,"FERRETERÍA VARGAS","ferre"],[-6942.8,217.5,"BICI SPORT","taller"],[-6959.1,142.6,"OPTICA CRISAL","optica"],[-5590.4,1005.3,"LA BRASA ROJA","comida"],[-5398.3,1050.8,"LOS BÚCAROS","mercado"],[-8433.6,530.6,"MISTER CHEN CHINO","comida"],[-8797.8,300.5,"KATHERINE URREGO","moda"],[-8793.9,270.1,"ZANTIAGO","belleza"]]
const N='#ece9e0',B='#e4e2da',K='#26282c'
// alcance: metros del eje al frente. alto y bajo: acabados de arriba y de abajo; tableros: fondo y letra; rubros: oficios que se turnan.
const calles={
 // Quirigua: agrupaciones de ladrillo en escalera, locales negros y blancos, ropa y zapatos.
 tv94:{alcance:15,alto:[['ob_prensado','#ffffff'],['ob_recocido','#ffffff'],['ob_prensado','#f0ddd0'],['panete','#d9d5c8'],['panete','#4a4d50']],tableros:[[K,N],[B,'#8f2a2a'],['#8f2a2a',N],[B,K],['#5b3f74',N]],anden:'tablon',toldo:.5,rubros:'moda zapatos comida cel belleza moda pan drogas remate zapatos optica'},
 // Santa Rosita: salsamentarias, carnes y víveres junto a la 80.
 cr94:{alcance:9.5,alto:[['panete','#d6c9a8'],['ob_prensado','#ffffff'],['panete','#8fa27a'],['graniplast','#b9b4a8'],['panete','#b86a56'],['ob_liston','#ffffff']],tableros:[['#b7241f',N],['#e3b23c','#7c241b'],['#2f7f4a',N],[B,'#27508c'],['#27508c','#f0d15a']],anden:'cemento',toldo:.4,rubros:'mercado salsa carnes fruver pan drogas comida remate ferre papel mercado'},
 // Villas de Granada: amarillos, rojos y verdes, con bolardos negros en la calle peatonal.
 cr112a:{alcance:12,alto:[['panete','#d9a83f'],['panete','#a9463c'],['panete','#7f9a4c'],['panete','#e2dfd5'],['panete','#d8c48a'],['ob_prensado','#ffffff'],['panete','#8fa9bd']],tableros:[['#b7241f',N],['#27508c',N],['#e3b23c',K],[B,'#b7241f'],['#2f7f4a',N],[K,'#e3b23c']],anden:'cemento',toldo:.35,rubros:'comida cel moda belleza pan drogas papel zapatos comida fruver mascota'},
 // Santa Helenita: cuatro pisos de ladrillo naranja y edificios nuevos en blanco y rojo.
 cr77a:{alcance:12.5,alto:[['ob_prensado','#ffffff'],['ob_prensado','#f4e2d4'],['ob_recocido','#ffffff'],['panete','#e0dcd2'],['graniplast','#c9c3b4'],['panete','#a8584a'],['ob_piedra','#ffffff']],tableros:[['#a8332e',N],[K,N],[B,'#a8332e'],['#6b2f3c','#e6cf8a'],['#27508c',N],[B,'#2f6a4a']],anden:'anden',toldo:.3,rubros:'comida belleza ferre moda optica lava hogar pan drogas cafe papel mascota taller'},
 // Garcés Navas: verdes, ladrillo y blanco.
 cr110:{alcance:10,alto:[['panete','#8fae7a'],['ob_prensado','#ffffff'],['panete','#dedbd2'],['panete','#a65a4c'],['graniplast','#a9adae'],['panete','#9db6c4']],tableros:[['#2f7f4a',N],['#27508c',N],[B,'#2f7f4a'],['#b7241f','#f0d15a'],[K,N]],anden:'cemento',toldo:.3,rubros:'mercado pan ferre drogas comida belleza papel carnes taller fruver'},
 cr106a:{alcance:9.8,alto:[['panete','#c9b58a'],['panete','#6f93ad'],['ob_liston','#ffffff'],['panete','#dcd8cc'],['ob_prensado','#ffffff'],['panete','#b98a86']],tableros:[['#e3b23c',K],[B,'#27508c'],['#b7241f',N],['#2f7f4a',N],['#6b4f86',N]],anden:'cemento',toldo:0,rubros:'pan mercado belleza papel comida ferre fruver drogas carnes lava'},
 // Calle 72: negros, vidrio verdoso, amarillos y rojos; muebles, repuestos y restaurantes.
 cl72:{alcance:17,alto:[['graniplast','#54585c'],['panete','#d3a94a'],['panete','#a3403a'],['ob_prensado','#ffffff'],['panete','#d9d6cc'],['graniplast','#8b979a'],['ob_placa','#ffffff']],tableros:[[K,N],['#e3b23c',K],['#a8332e',N],[B,K],['#1f6f78',N],['#27508c',N]],anden:'anden',toldo:.22,rubros:'hogar taller comida ferre optica cel drogas moda cafe lava mascota'}
}
// oficio: [qué se ve al entrar, lo que casasCalle.js saca al andén, toldo, avisos...]. Lo que empieza por «_» se dibuja aquí.
const oficios={
 pan:['t2','panaderia','#a8542c','PANADERÍA','PAN CALIENTE','PASTELERÍA','TRIGO Y PAN'],cafe:['t2','comida','#6b4a35','CAFETERÍA','HELADERÍA','CAFÉ Y TORTAS'],drogas:['t3','drogueria','#2f62a8','DROGUERÍA','DROGAS'],belleza:['t4','peluqueria','#7a3f63','PELUQUERÍA','BARBERÍA','UÑAS Y CEJAS'],
 cel:['t6','celulares','#2a2f7a','CELULARES','ACCESORIOS','TECNOLOGÍA'],papel:['t5','papeleria','#2f7f5b','PAPELERÍA','PIÑATERÍA','FOTOCOPIAS'],fruver:['t7','fruver','#3f8f3a','FRUVER','FRUTAS Y VERDURAS'],optica:['gr_optica','celulares','#1f6f8c','ÓPTICA'],
 lava:['_lava','miscelanea','#3b6ea5','LAVASECO','LAVANDERÍA'],mascota:['ca_estantes','miscelanea','#c98f3a','MASCOTAS','VETERINARIA'],hogar:['gr_muebles','miscelanea','#4d5a68','MUEBLES','COLCHONES','CORTINAS'],
 mercado:['t0','tienda','#c9302c','AUTOSERVICIO','SUPERMERCADO','VÍVERES'],salsa:['t0','tienda','#a8332e','SALSAMENTARIA','QUESOS'],carnes:['ca_carnes','carnes','#b7241f','CARNES','CARNES FINAS'],comida:['ca_asadero','comida','#c9302c','ASADERO','RESTAURANTE','ALMUERZOS','COMIDAS RÁPIDAS'],
 moda:['t1','moda','#5b3f74','MODA','JEANS','ROPA','UNIFORMES'],zapatos:['gr_calzado','moda','#4a4f55','CALZADO','ZAPATERÍA','TENIS'],ferre:['ca_ferreteria','ferreteria','#45494d','FERRETERÍA','PINTURAS','ELÉCTRICOS'],taller:['ca_taller','llantas','#3a3f45','REPUESTOS','MONTALLANTAS','LUJOS'],remate:['t8','miscelanea','#d98b1f','VARIEDADES','REMATES','PAÑALERA']
}
export const ejesComercio=ejes,callesComercio=calles,oficiosComercio=oficios,nombresComercio=conNombre
// ---------- ¿A qué calle da? ----------
const tramos=[],M=64,malla=new Map(),ajenas=new Set(['-27_-1','-27_0','-35_3'])
for(const k in ejes)for(const p of ejes[k])for(let i=1,s=0;i<p.length;i++){
 const t=[k,...p[i-1],...p[i],s],n=tramos.push(t)-1;s+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
 for(let a=floor((min(t[1],t[3])-20)/M);a<=floor((max(t[1],t[3])+20)/M);a++)for(let b=floor((min(t[2],t[4])-20)/M);b<=floor((max(t[2],t[4])+20)/M);b++){const c=a+'_'+b;(malla.get(c)??malla.set(c,[]).get(c)).push(n)}
}
/** Sitio en la calle: su clave, los metros recorridos, el lado y qué tanto mira la normal (nx, nz) hacia el eje. */
function sitioEn(x,z,nx,nz){
 let m=1e9,cual=null
 for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){
  const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),X=a+u*t-x,Z=b+v*t-z,h=hypot(X,Z)
  if(h>calles[k].alcance||h>=m||nx!==undefined&&(X*nx+Z*nz)/(h||1)<.7)continue
  m=h;cual=[k,s+t*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0]
 }
 return cual&&!ajenas.has(floor((x+128)/256)+'_'+floor((z+243)/256))?cual:null
}
anotarCalles(tramos)
export const calleEn=(x,z,nx,nz)=>sitioEn(x,z,nx,nz)?.[0]??null
// ---------- Letra de tablero: pocos trazos por letra, la misma de los tableros de Bosa ----------
const O=[[.2,0],[0,.24],[0,.76],[.2,1],[.52,1],[.72,.76],[.72,.24],[.52,0]],letras={
 A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.32],[.64,.32]]],B:[.7,[[.45,.53],[0,.53],[0,1],[.42,1],[.62,.86],[.62,.66],[.45,.53],[.7,.36],[.7,.14],[.48,0],[0,0],[0,.53]]],C:[.7,[[.7,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.7,.2]]],D:[.72,[[0,0],[0,1],[.45,1],[.72,.74],[.72,.26],[.45,0],[0,0]]],
 E:[.6,[[.6,1],[0,1],[0,0],[.6,0]],[[0,.52],[.5,.52]]],F:[.58,[[.58,1],[0,1],[0,0]],[[0,.5],[.48,.5]]],G:[.74,[[.72,.8],[.52,1],[.2,1],[0,.76],[0,.24],[.2,0],[.52,0],[.74,.2],[.74,.46],[.42,.46]]],H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.5],[.7,.5]]],I:[0,[[0,0],[0,1]]],J:[.5,[[.5,1],[.5,.2],[.34,0],[.14,0],[0,.18]]],
 L:[.56,[[0,1],[0,0],[.56,0]]],M:[.92,[[0,0],[0,1],[.46,.3],[.92,1],[.92,0]]],N:[.72,[[0,0],[0,1],[.72,0],[.72,1]]],O:[.72,O],P:[.64,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.44],[0,.44]]],Q:[.72,O,[[.44,.26],[.76,-.06]]],R:[.68,[[0,0],[0,1],[.44,1],[.64,.84],[.64,.6],[.44,.46],[0,.46]],[[.36,.46],[.68,0]]],
 S:[.66,[[.64,.82],[.48,1],[.18,1],[0,.86],[0,.66],[.16,.54],[.5,.46],[.66,.34],[.66,.14],[.48,0],[.16,0],[0,.18]]],T:[.72,[[0,1],[.72,1]],[[.36,1],[.36,0]]],U:[.7,[[0,1],[0,.22],[.18,0],[.52,0],[.7,.22],[.7,1]]],V:[.78,[[0,1],[.39,0],[.78,1]]],X:[.72,[[0,0],[.72,1]],[[0,1],[.72,0]]],Y:[.74,[[0,1],[.37,.46],[.74,1]],[[.37,.46],[.37,0]]],Z:[.68,[[0,1],[.68,1],[0,0],[.68,0]]]}
const hechas=new Map()
const cinta=(p,g,cerrada)=>(cerrada?[...p,p[0]]:p).slice(1).map((b,i)=>{const a=p[i],l=hypot(b[0]-a[0],b[1]-a[1])||1,u=(b[0]-a[0])/l*g/2,v=(b[1]-a[1])/l*g/2,e=.42;return [[a[0]-u*e-v,a[1]-v*e+u],[a[0]-u*e+v,a[1]-v*e-u],[b[0]+u*e+v,b[1]+v*e-u],[b[0]+u*e-v,b[1]+v*e+u]]})
Object.assign(letras,{K:[.68,[[0,0],[0,1]],[[.62,1],[.04,.42]],[[.24,.6],[.68,0]]],W:[1.02,[[0,1],[.26,0],[.51,.7],[.76,0],[1.02,1]]]})
/** Trazos de una palabra centrada en x=0, de alto 1, y su ancho. g: grueso; i: inclinación. */
export function palabra(t,g=.17,i=0){
 const k=t+g+'/'+i;if(hechas.has(k))return hechas.get(k)
 const l=[];let u=0
 for(const c of t.normalize('NFD')){
  if(c===' '){u+=.42;continue}
  if(c==='\u0301'){l.push([[u-.46,1.14],[u-.32,1.14],[u-.18,1.36],[u-.36,1.36]]);continue}
  if(c==='\u0303'){l.push([[u-.86,1.12],[u-.42,1.18],[u-.42,1.32],[u-.86,1.26]]);continue}
  if(!letras[c])continue
  const [w,...z]=letras[c]
  for(const p of z)l.push(...cinta(p,g,p===O).map(q=>q.map(([x,y])=>[x+u,y])))
  u+=w+g+.13
 }
 const W=u-.13,o={ancho:W,trazos:l.map(q=>{const p=q.map(([x,y])=>[x-W/2+g/2+y*i,y]);return p.reduce((s,[a,b],j)=>{const [c,d]=p[(j+1)%p.length];return s+a*d-b*c},0)<0?p.reverse():p})}
 hechas.set(k,o);return o
}
// ---------- Receta ----------
const frentePrincipal=ring=>{let m=null,g=0;const s=ring.reduce((t,[x,z],i)=>{const [u,v]=ring[(i+1)%ring.length];return t+x*v-z*u},0)>0?1:-1
 for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=hypot(X-x,Z-z);if(l<2.2||l<g)continue;const c=sitioEn((x+X)/2,(z+Z)/2,s*(Z-z)/l,-s*(X-x)/l);if(c){m=c;g=l}}return m}
const ladrilloQuirigua=([x,z])=>{const [a,b]=ejes.tv94.find(l=>l.length&&hypot(l[0][0]-l.at(-1)[0],l[0][1]-l.at(-1)[1])>200)??[],u=b?b[0]-a[0]:0,v=b?b[1]-a[1]:0,L=hypot(u,v)||1,t=((x-a[0])*u+(z-a[1])*v)/L,d=abs((x-a[0])*v-(z-a[1])*u)/L;return t>0&&t<L&&d<62}
function vestirDe(base){return function(q,o){
 const ring=o.predio[3],id=o.predio[0],c=o.lote<900?frentePrincipal(ring):null
 if(!c){
  // Las agrupaciones de Quirigua muestran a la transversal su culata de ladrillo.
  if((q.tipo==='bloque'||o.pisos>2)&&ladrilloQuirigua(ring[0])){q.alto=['ob_prensado','#ffffff'];q.bajo=['ob_prensado','#f4e6dc'];if('muro' in q)q.muro=['ob_prensado','#f4e6dc'];const a=q.alto,b=q.bajo;base.vestir?.(q,o);q.alto=a;q.bajo=b;return}
  return base.vestir?.(q,o)
 }
 const C=calles[c[0]];q.calle80=c
 // Uno de cada ocho sigue siendo casa: puerta, garaje y ventana.
 if(azar(id,5)<.87)q.comercio=q.comercio||1
 if(q.tipo!=='bloque'&&q.tipo!=='bodega'&&azar(id,6)<.8){const e=C.alto[floor(azar(id,7)*C.alto.length)];q.alto=[...e];if(q.tipo==='obra')q.tipo=e[0];q.bajo=azar(id,8)<.5&&e[0]==='panete'?[...e]:['panete',['#dcd8cc','#b9b4a8','#e6e2d6','#8d8a83'][floor(azar(id,9)*4)]]}
 const alto=q.alto,bajo=q.bajo
 base.vestir?.(q,o)
 if(q.tipo!=='bloque'&&q.tipo!=='bodega'){q.alto=alto;q.bajo=bajo}
 if(q.diseno&&q.comercio){q.diseno.bajo='local';q.diseno.visera=null;q.diseno.toldo=1;q.diseno.gas=max(.65,q.diseno.gas);q.vuelo=min(q.vuelo||0,.35)}
}}
const andenDe=base=>(x,z)=>{const c=sitioEn(x,z);return c?calles[c[0]].anden:base.andenFijo?.(x,z)}
const tono=c=>parseInt(c.slice(1),16)
// Un oficio por turno de tres metros: los vecinos no se repiten. Donde el mapa trae el negocio, va el suyo.
let enCalle
function negocio(calle,C,metros,lado){
 // Cada nombre, en los metros de calle y la acera donde está: así cae en un solo frente y no en tres seguidos.
 enCalle??=conNombre.map(([x,z,t,e])=>{let m=1e9,r=null;for(const n of malla.get(floor(x/M)+'_'+floor(z/M))??[]){const [k,a,b,c,d,s]=tramos[n],u=c-a,v=d-b,g=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),h=hypot(x-a-u*g,z-b-v*g);if(h<m){m=h;r=[k,s+g*hypot(u,v),u*(z-b)-v*(x-a)>0?1:0,t,e]}}return r}).filter(Boolean)
 const real=enCalle.reduce((m,q)=>{const d=q[0]===calle&&q[2]===lado?abs(q[1]-metros):9;return d<m[0]?[d,q]:m},[1.45,null])[1];if(real)return [real[4],real[3]]
 const l=C.rubros.split(' '),t=floor(metros/3.4)+lado*5,e=l[(t*4+floor(t/l.length))%l.length],a=oficios[e].slice(3);return [e,a[(floor(t/3)+lado)%a.length]]
}
function frenteDe(base){return function(c){
 const {q,n,L,x,z,u,v,P}=c
 if(!q.calle80||!q.comercio||!n||L<2.2)return base.frente?.(c)
 const s0=sitioEn(x+u*L/2,z+v*L/2,v,-u);if(!s0)return base.frente?.(c)
 const C=calles[s0[0]],avisos=[],bocas=[]
 // La receta reparte puertas, persianas y avisos: aquí se guardan y se cambian por los de la calle.
 const r=base.frente?.({...c,poner(m,s,y,o,w,h,col){
  if(/^(ob_a|a|ca_a_)/.test(m)&&w>1){avisos.push([s,y,o,w,h]);return}
  if(/^n\d$/.test(m))return
  if(/^(ob_)?[ct]\d$|^ca_(taller|carnes|asadero|ferreteria|estantes)$/.test(m)&&w>1.5){bocas.push([m,s,y,o,w,h,col]);return}
  return c.poner(m,s,y,o,w,h,col)
 }})
 if(!avisos.length&&(c.principal||bocas.length))avisos.push([L/2,2.5,.12,min(L-.2,4.6),.62])
 // Un frente ancho lleva varios negocios; el tablero de cada uno llega hasta el del lado.
 const lista=[];for(const [s,y,o,w,h] of avisos){const m=w>5.6?2:1;for(let i=0;i<m;i++)lista.push([s-w/2+w*(i+.5)/m,y,o,w/m-.04,h])}
 const caras=lista.map(([s])=>{const X=x+u*s,Z=z+v*s,g=sitioEn(X,Z,v,-u)??s0;return negocio(g[0],calles[g[0]],g[1],g[2])})
 // Dos locales de la misma casa no venden lo mismo.
 for(let i=1;i<caras.length;i++)if(caras[i][0]===caras[i-1][0]){const l=C.rubros.split(' '),e=l.find((r,j)=>r!==caras[i][0]&&r!==caras[i+1]?.[0]&&j>=floor(azar(c.id,71+i)*(l.length-2)))??l[0];caras[i]=[e,oficios[e][3+(c.id+i)%(oficios[e].length-3)]]}
 for(const [m,s,y,o,w,h,col] of bocas){
  let k=0;for(let i=1;i<lista.length;i++)if(abs(lista[i][0]-s)<abs(lista[k][0]-s))k=i
  // De día casi todo está abierto; una de cada seis persianas sigue abajo.
  const e=caras[k]?.[0],a=azar(c.id,31+floor(s*3)),dentro=e&&(oficios[e][0][0]==='_'?oficios[e][0]:vitrinaPara(caras[k][1],c.id+k,oficios[e][0]))
  if(!e||a<.16)c.poner(m,s,y,o,w,h,col);else if(dentro[0]!=='_')ponerVitrina(c,dentro,s,y,o,w,h,c.id+k);else vitrina(c,dentro,s,y,o,w,h)
 }
 for(const [i,[s,y,o,w,h]] of lista.entries()){
  // El aviso común queda detrás del tablero: por él sabe casasCalle.js qué mercancía sale al andén.
  if(n===2&&!i)c.poner('ca_a_'+oficios[caras[0][0]][1]+'0',s,y+.1,o,1.2,.3)
  tablero(c,s,y,h,o,w,C,caras[i],i)
 }
 return r
}}
const envueltas=new Map()
export function conComercio(base){if(!envueltas.has(base))envueltas.set(base,{...base,vestir:vestirDe(base),frente:frenteDe(base),andenFijo:andenDe(base)});return envueltas.get(base)}
// ---------- Piezas ----------
function tablero(c,s,y,h0,o,w0,C,[oficio,texto],i){
 const {b,n,id,L,P,cara,col,vuelo=0,cotas:{ANDEN,PISO1},pisos}=c,j=azar(id,17+i),[fondo,tinta]=C.tableros[floor(azar(id,3+i*5)*C.tableros.length)],h=max(.66,min(.95,h0+.1)),w=min(L-.06,w0),a=max(.03,s-w/2),e=min(L-.03,s+w/2),F=o+.1
 cara('solid',col(fondo),a,e,y,y+h,F);if(n<2)return
 const f=tono(fondo),t=tono(tinta),q=(...p)=>b.face('solid',p,f)
 q(P(a,y,o),P(a,y,F),P(e,y,F),P(e,y,o));q(P(a,y+h,F),P(a,y+h,o),P(e,y+h,o),P(e,y+h,F));q(P(a,y,o),P(a,y+h,o),P(a,y+h,F),P(a,y,F));q(P(e,y,F),P(e,y+h,F),P(e,y+h,o),P(e,y,o))
 // Tres maneras de tablero: filete doble, franja del color de la letra al pie, o liso.
 if(j<.36){cara('solid',col(tinta),a+.05,e-.05,y+.05,y+.08,F+.006);cara('solid',col(tinta),a+.05,e-.05,y+h-.08,y+h-.05,F+.006)}else if(j<.62)cara('solid',col(tinta).multiplyScalar(.86),a,e,y,y+.1,F+.006)
 const {ancho,trazos}=palabra(texto,j<.3?.17:j<.7?.23:.2,j>.78?.18:0),H=min(h*.5,(e-a-.36)/ancho*1.15),k=min(H*1.06,(e-a-.36)/ancho),m=(a+e)/2,y0=y+h*(j>=.36&&j<.62?.54:.48)-H/2
 if(H>.09)for(const r of trazos)encendida(b,r.map(([X,Y])=>P(m-X*k,y0+Y*H,F+.012)),t)
 // Línea de luz bajo el tablero.
 b.face('warm',[P(a+.1,y-.07,o+.03),P(a+.1,y-.03,o+.03),P(e-.1,y-.03,o+.03),P(e-.1,y-.07,o+.03)],0xffffff,[0,0,0,1,1,1,1,0])
 const lona=oficios[oficio][2]
 if(vuelo<.3&&azar(id,51+i)<C.toldo){const N=max(3,round((e-a)/.7)),g=(e-a)/N,Y0=y-.1,Y1=Y0-.36,D=o+1.05,liso=azar(id,52)<.5
  for(let r=0;r<N;r++){const T=col(!liso&&r&1?'#e9e5da':lona),A=a+r*g,E=A+g,p=[P(A,Y1,D),P(A,Y0,o+.02),P(E,Y0,o+.02),P(E,Y1,D)];b.face('solid',p,T);b.face('solid',[p[3],p[2],p[1],p[0]].map(z=>z),T.clone().multiplyScalar(.5));cara('solid',T.clone().multiplyScalar(.86),A,E,Y1-.17,Y1,D)}}
 // De canto a la calle: cruz verde de la droguería y poste de barbería.
 if(i||pisos<2)return
 const S=azar(id,14)<.5?.5:L-.5,y1=ANDEN+PISO1+.6,R=vuelo+.16
 if(oficio==='drogas')for(const [X,Y,A,H1] of [[.16,0,.2,.52],[0,.16,.52,.2]])for(const [p0,p1,d] of [[R+X,R+X+A,-.05],[R+X+A,R+X,.05]])b.face('solid',[P(S+d,y1+Y,p0),P(S+d,y1+Y+H1,p0),P(S+d,y1+Y+H1,p1),P(S+d,y1+Y,p1)],0x2f9a4a)
 if(oficio==='belleza')for(let r=0;r<6;r++)b.rod('solid',[0xe9e6de,0xb7241f,0xe9e6de,0x27508c][r%4],P(S,y1-1.2+r*.13,R),P(S,y1-1.07+r*.13,R),.085,.085,8)
}
/** Vitrina de un oficio que no está en la lámina: fondo, mostrador y mercancía. */
function vitrina(c,cual,s,y,o,w,h){
 const {cara,col,n,poner,id}=c,a=s-w/2,z=(p,q,r,t,k,d=.01)=>cara('solid',col(k),a+p*w,a+q*w,y+r*h,y+t*h,o+d),r=k=>azar(id,60+k+floor(s*7))
 z(0,1,0,1,'#5b5d60',0);z(.03,.97,.02,.97,'#c9d6de',.004)
 z(.1,.9,.91,.935,'#f6f2e4',.012)
 if(n<2)return
 if(cual==='_lava'){for(const p of [.25,.5,.75]){z(p-.11,p+.11,.06,.46,'#eef0ef',.02);z(p-.065,p+.065,.13,.33,'#3f5a6b',.024);z(p-.1,p+.1,.39,.44,'#a9b0b4',.024)}for(let i=0;i<9;i++){const p=.12+i*.095;z(p-.035,p+.035,.55+.05*r(i),.85,['#e8e4da','#5b6f8a','#8a5a5a','#4a4d50'][i%4],.018)}}
 // Marco y división de la puerta de vidrio.
 for(const p of [0,.5,1])z(max(0,p-.012),min(1,p+.012),0,1,'#c9ccce',.045)
}
