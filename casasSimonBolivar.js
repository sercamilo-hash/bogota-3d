// Barrio de casas alrededor del Parque Simón Bolívar. Doce de Octubre, San Fernando, La Libertad y San Miguel son casa obrera de dos y
// tres pisos con taller o local; Modelo, J. J. Vargas y El Rosario, casas en serie de ladrillo con teja y antejardín; La Esmeralda y
// Rafael Núñez, ladrillo con portón blanco, alero blanco y andén de tablón rojo. Las calles comerciales, en simonBolivarComercio.js.
import {recetas as obrero} from './casasObrero.js'
import {recetas as media} from './casasMedia.js'
import {conComercio} from './simonBolivarComercio.js'
const {obTaller,obFerias,obAntejardin}=obrero,{mediaMandalay}=media
const con=(b,o,q={})=>({...b,...o,obrero:{...b.obrero,...q}})
// Son cuadras de más de trescientas casas: a media distancia el frente va en su versión de lejos, menos en las calles comerciales.
const ligera=b=>({...b,frente:c=>b.frente(c.n===1&&!c.q.via?{...c,n:0}:c)})
export const recetas={
 sbDoce:conComercio(ligera(con(obTaller,{parteViva:.3,
  acabados:{...obTaller.acabados,2:[['ob_recocido',26],['ob_prensado',12],['panete',30],['ob_placa',7],['ob_crema',9],['graniplast',10],['pintado',7],['tableta',4]]},
  andenes:[['anden',6],['cemento',4],['tablon',1.4],['ob_adoquin',1]],franjas:{...obTaller.franjas,parte:.14}},
  {bajos:[['garaje',44],['reja',6],['comun',50]],aguas:.3}))),
 sbFerias:conComercio(obFerias),sbTabora:conComercio(obAntejardin),
 sbModelo:{...ligera(mediaMandalay),acabados:{1:[['panete',3],['tolete',4]],2:[['me_ladrillo',50],['tolete',24],['panete',22],['graniplast',4]],3:[['me_ladrillo',50],['tolete',20],['panete',22],['me_piedra',3]]},
  tejas:[['me_tejaRoja',7],['teja',4],['eternit',1.4]],formas:[['dos',8],['una',2],['lateral',1]],parteViva:.06,
  garajes:['me_g0','me_g0','me_g3','me_g5','me_g2'],jardines:[['abierto',22],['reja',48],['cerrado',30]],muretes:[['me_ladrillo',8],['igual',2],['panete',1]],andenes:[['me_verde',8],['anden',5],['tablon',1]]},
 sbEsmeralda:{...mediaMandalay,acabados:{1:[['panete',3],['tolete',4]],2:[['me_ladrillo',58],['tolete',22],['panete',16],['me_piedra',3]],3:[['me_ladrillo',56],['tolete',18],['panete',18],['me_piedra',5]]},
  tejas:[['eternit',4],['teja',4],['me_tejaRoja',3]],formas:[['una',6],['dos',5],['lateral',1]],parteViva:.04,placas:[['blanca',9],['muro',1]],
  garajes:['me_g0','me_g3','me_g0','me_g3','me_g4'],jardines:[['abierto',12],['reja',26],['cerrado',62]],muretes:[['me_ladrillo',8],['igual',2],['panete',2]],andenes:[['tablon',7],['anden',3],['me_verde',2]]}
}
