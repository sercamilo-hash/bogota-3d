// Cuándo hay ciclovía: domingos y festivos de Colombia, en la hora de Bogotá esté donde esté el jugador.
// Colombia no cambia la hora: siempre UTC-5. Con los campos UTC de la fecha corrida no hace falta Intl.
const {floor}=Math,dia=864e5
export const apertura=7,cierre=14
// Días que el IDRD la suspende, 'mes-día' o 'año-mes-día', y días extra en que sí la abre. Para cambiar, editar aquí.
export const suspendida=new Set(['12-25','1-1']),extra=new Set()
const bogota=fecha=>new Date(+fecha-5*36e5)
export const horaBogota=(fecha=new Date())=>{const d=bogota(fecha);return d.getUTCHours()+d.getUTCMinutes()/60+d.getUTCSeconds()/3600}
// Domingo de Pascua, cómputo gregoriano anónimo (Meeus). Milisegundos UTC del día.
export function pascua(a){
 const n=a%19,b=floor(a/100),c=a%100,d=floor(b/4),e=b%4,g=floor((b-floor((b+8)/25)+1)/3),h=(19*n+b-d-g+15)%30
 const l=(32+2*e+2*floor(c/4)-h-c%4)%7,q=h+l-7*floor((n+11*h+22*l)/451)+114
 return Date.UTC(a,floor(q/31)-1,q%31+1)
}
// Fijos y, por la Ley 51 de 1983 (Emiliani), los que pasan al lunes siguiente; los demás cuentan desde Pascua.
// El 9 de julio (Virgen de Chiquinquirá) es festivo desde la Ley 2578 de 2026 y también pasa al lunes.
const fijos=['1-1','5-1','7-20','8-7','12-8','12-25'],lunes=[[1,6],[3,19],[6,29],[8,15],[10,12],[11,1],[11,11]],desdePascua=[-3,-2,43,64,71]
const alLunes=t=>t+(8-new Date(t).getUTCDay())%7*dia
let año,movibles
function festivoUTC(d){
 const a=d.getUTCFullYear(),m=d.getUTCMonth()+1,n=d.getUTCDate()
 if(año!==a){año=a;const p=pascua(a);movibles=new Set([...(a<2026?lunes:[...lunes,[7,9]]).map(([m,n])=>alLunes(Date.UTC(a,m-1,n))),...desdePascua.map(k=>p+k*dia)])}
 return fijos.includes(m+'-'+n)||movibles.has(Date.UTC(a,m-1,n))
}
export const festivo=(fecha=new Date())=>festivoUTC(bogota(fecha))
// Horas [abre, cierra] del día en Bogotá, o null.
function jornada(d){
 const corto=d.getUTCMonth()+1+'-'+d.getUTCDate(),largo=d.getUTCFullYear()+'-'+corto
 if(extra.has(largo))return true
 // El Viernes Santo es festivo, pero no hay ciclovía.
 if(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())===pascua(d.getUTCFullYear())-2*dia)return false
 return !suspendida.has(corto)&&!suspendida.has(largo)&&(!d.getUTCDay()||festivoUTC(d))
}
export const hayCiclovia=(fecha=new Date())=>jornada(bogota(fecha))
// modo: 'real', 'siempre' o 'apagada'. horario: el del tramo (tramos[].horario); sin él, el general.
// abierta; minutos que faltan para cerrar o para abrir (null si no aplica); motivo; y `hora` para activar() de
// cicloviaRuta.js (null = todos los tramos).
export function estado(fecha=new Date(),modo='real',horario){
 if(modo==='siempre')return {abierta:true,cierraEn:null,abreEn:null,motivo:'siempre',hora:null}
 if(modo==='apagada')return {abierta:false,cierraEn:null,abreEn:null,motivo:'apagada',hora:null}
 const d=bogota(fecha),hoy=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()),min=(+d-hoy)/6e4,[a,b]=horario??[apertura,cierre]
 const toca=jornada(d),hora=min/60
 if(toca&&min>=a*60&&min<b*60)return {abierta:true,cierraEn:b*60-min,abreEn:null,motivo:d.getUTCDay()?'festivo':'domingo',hora}
 let k=toca&&min<a*60?0:1
 while(!jornada(new Date(hoy+k*dia)))k++
 const corto=d.getUTCMonth()+1+'-'+d.getUTCDate(),cerrada=!toca&&(suspendida.has(corto)||suspendida.has(d.getUTCFullYear()+'-'+corto))
 return {abierta:false,cierraEn:null,abreEn:k*1440+a*60-min,motivo:toca?min<a*60?'temprano':'terminó':cerrada?'suspendida':'entre semana',hora}
}
