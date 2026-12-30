// Gente y puestos de las calles comerciales, los parques y las plazas de cada zona. vendedores.js trae cada lista cuando el jugador se
// acerca: son 13.000 personas y 2.600 puestos, y a la vez se ven a lo sumo catorce. Importadas todas al abrir eran 50 archivos más
// antes de poder jugar, y cada cambio de cuadra las recorría enteras.
// [x mínima, z mínima, x máxima, z máxima, cómo llega, lista de gente, lista de puestos]. Si una zona crece, source/prueba_genteZonas.mjs dice
// la caja que le toca.
export const zonasGente=[
 // Carreras 15 y 19 y Usaquén.
 [-1378,-3820,24,-1780,()=>import('./usaquenGente.js'),'genteUsaquen15','puestosUsaquen15'],
 // Portal de la 80.
 [-7993,-300,-6779,303,()=>import('./portal80Gente.js'),'gentePortal80','puestosPortal80'],
 // BD Bacatá.
 [1891,7940,1947,8024,()=>import('./bacataGente.js'),'genteBacata','puestosBacata'],
 // Occidente de Bosa.
 [-12875,10593,-9855,14417,()=>import('./bosaOccidenteGente.js'),'genteOccidente','puestosOccidente'],
 // Centro de Bosa y Piamonte.
 [-10863,13294,-9283,14452,()=>import('./bosaGente.js'),'genteBosa','puestosBosa'],
 // Oriente de Bosa.
 [-9341,13754,-6570,16232,()=>import('./bosaOrienteGente.js'),'genteOriente','puestosOriente'],
 // Tunjuelito.
 [-3455,13026,-792,16109,()=>import('./tunjuelitoGente.js'),'genteTunjuelito','puestosTunjuelito'],
 // Venecia, Isla del Sol, Candelaria La Nueva y Jerusalén.
 [-6780,12523,-3552,16347,()=>import('./tunjuelitoOccidenteGente.js'),'genteOccidente','puestosOccidente'],
 // Timiza, La Macarena y Villa del Río.
 [-7780,9950,-6262,12710,()=>import('./kennedyGente.js'),'genteKennedy','puestosKennedy'],
 // Patio Bonito, Castilla y Corabastos.
 [-10940,7694,-6307,11384,()=>import('./kennedyOccidenteGente.js'),'genteKennedy','puestosKennedy'],
 // Portal del Norte.
 [-3334,-7999,-3186,-7936,()=>import('./portalNorteGente.js'),'gentePortal','puestosPortal'],
 // Verbenal, San Antonio, Toberín y Servitá.
 [-4178,-9374,-388,-6682,()=>import('./norteGente.js'),'genteNorte','puestosNorte'],
 // Barrios de la Calle 80.
 [-8998,-2312,-4797,2438,()=>import('./calle80Gente.js'),'gente80','puestos80'],
 // Occidente de Suba.
 [-10288,-5614,-6098,-2304,()=>import('./subaGente.js'),'genteSuba','puestosSuba'],
 // Oriente de Suba.
 [-7031,-6630,-5272,-4345,()=>import('./subaOrienteGente.js'),'genteSuba','puestosSuba'],
 // Norte de Usme.
 [338,15697,4381,17626,()=>import('./usmeNorteGente.js'),null,'puestosUsme'],
 // San Cristóbal.
 [268,11734,3550,15015,()=>import('./sanCristobalCalles.js'),'genteSanCristobal','puestosSanCristobal'],
 // Parque Simón Bolívar y Barrios Unidos.
 [-4830,1334,-1487,4535,()=>import('./simonBolivarGente.js'),'genteSimonBolivar','puestosSimonBolivar'],
 // Santa Fe.
 [134,5671,1965,7895,()=>import('./santafeGente.js'),'genteSantafe','puestosSantafe'],
 // Cedritos.
 [-1144,-5842,386,-4549,()=>import('./cedritosGente.js'),'genteCedritos','puestosCedritos'],
 // Siete de Agosto, Galerías, San Luis y el estadio.
 [-1516,2573,116,5431,()=>import('./campinGente.js'),'genteCampin','puestosCampin'],
 // Colina Campestre.
 [-5356,-6822,-1159,-1429,()=>import('./colinaGente.js'),'genteColina','puestosColina'],
 // Puente Aranda.
 [-4767,7276,-2087,11213,()=>import('./puenteArandaGente.js'),'gentePuenteAranda','puestosPuenteAranda'],
 // Fontibón y Modelia.
 [-9930,4010,-5874,5429,()=>import('./fontibonGente.js'),'genteFontibon','puestosFontibon'],
 // Ciudad Bolívar.
 [-4536,16152,-1088,18771,()=>import('./bolivarCalles.js'),'genteBolivar','puestosBolivar'],
 // Monumento al Silencio.
 [2262,6074,2284,6122,()=>import('./monumentoSilencioGente.js'),'genteSilencio'],
 // Carvajal, La Alquería, Boitá y la Primera de Mayo.
 [-6752,9457,-3983,14093,()=>import('./kennedyOrienteGente.js'),'genteOriente','puestosOriente'],
 // Rafael Uribe Uribe.
 [-3182,11231,-307,14214,()=>import('./rafaelUribeGente.js'),'genteUribe','puestosUribe'],
 // Los Mártires.
 [-2407,6183,378,9688,()=>import('./martiresGente.js'),'genteMartires','puestosMartires'],
 // Antonio Nariño.
 [-2428,9608,1205,12484,()=>import('./narinoGente.js'),'genteNarino','puestosNarino'],
 // Engativá.
 [-11032,-3220,-9093,1288,()=>import('./engativaGente.js'),'genteEngativa','puestosEngativa'],
 // Santa Librada, Yomasa, El Virrey y Alfonso López.
 [939,18177,4393,21943,()=>import('./usmeSurGente.js'),'genteUsme'],
 // Guaymaral.
 [-8992,-15213,-4690,-10923,()=>import('./guaymaralGente.js'),'genteGuaymaral']
]
