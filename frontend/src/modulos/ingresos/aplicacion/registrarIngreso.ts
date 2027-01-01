import { crearIngreso, totalEnCentavos, type Ingreso } from '../dominio/ingresos'
import { guardarIngreso, leerIngresos } from '../infraestructura/almacenIngresos'

export function consultarIngresos(): Promise<Ingreso[]> {
  return leerIngresos()
}

export function prepararIngreso(
  proyecto: string,
  importe: string,
  fecha: string,
  ingresos: readonly Ingreso[],
): Ingreso {
  const ingreso = crearIngreso(proyecto, importe, fecha)
  totalEnCentavos([...ingresos, ingreso])
  return ingreso
}

export function registrarIngreso(ingreso: Ingreso): Promise<void> {
  return guardarIngreso(ingreso)
}
