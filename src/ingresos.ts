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

function crearIdIngreso(): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') return crypto.randomUUID()
  if (typeof globalThis.crypto?.getRandomValues !== 'function') {
    throw new Error('Este navegador no permite generar un identificador seguro para el ingreso.')
  }

  const bytes = crypto.getRandomValues(new Uint8Array(16))
  // UUID v4: fija los bits de versión y variante sin alterar los demás bits aleatorios.
  bytes[6] = (bytes[6] & 0x0f) | 0x40
  bytes[8] = (bytes[8] & 0x3f) | 0x80
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-')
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
    id: crearIdIngreso(),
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
