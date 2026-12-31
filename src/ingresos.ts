export interface Ingreso {
  id: string
  proyecto: string
  importeCentavos: number
  fecha: string
  estadoSincronizacion: 'pendiente'
}

const formatoFechaEcuador = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Guayaquil',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export function fechaActualEcuador(): string {
  return formatoFechaEcuador.format(Date.now())
}

export function crearIngreso(proyecto: string, importe: string, fecha = fechaActualEcuador()): Ingreso {
  const nombreProyecto = proyecto.trim()
  if (!nombreProyecto) throw new Error('Indica el proyecto del pago.')

  const partes = /^(\d+)(?:[.,](\d{1,2}))?$/.exec(importe.trim())
  if (!partes) throw new Error('Indica un importe positivo con hasta dos decimales.')

  const [, enteros, decimales = ''] = partes
  const importeCentavos = Number(enteros + decimales.padEnd(2, '0'))
  if (!Number.isSafeInteger(importeCentavos) || importeCentavos <= 0) {
    throw new Error('El importe está fuera del rango permitido.')
  }

  return {
    id: crypto.randomUUID(),
    proyecto: nombreProyecto,
    importeCentavos,
    fecha,
    estadoSincronizacion: 'pendiente',
  }
}

export function totalEnCentavos(ingresos: readonly Ingreso[]): number {
  const total = ingresos.reduce((suma, ingreso) => suma + ingreso.importeCentavos, 0)
  if (!Number.isSafeInteger(total)) throw new Error('El total supera el rango permitido.')
  return total
}
