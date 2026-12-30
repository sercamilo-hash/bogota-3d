// Qué mandos se aceptan. Chrome en Android ya deja en el orden estándar los botones de un mando que no conoce, pero lo entrega con
// mapping ''. En los demás navegadores ese orden no es seguro y sólo entra el que se declara estándar.
export function perfiles(navegador){
 const ordena=/Android.*Chrome\//.test(navegador?.userAgent||'')
 return g=>g.mapping==='standard'||ordena&&g.buttons.length>=16&&g.axes.length>=4
}
