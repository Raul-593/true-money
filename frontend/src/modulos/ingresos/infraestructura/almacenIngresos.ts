import type { Ingreso } from '../dominio/ingresos'

const almacen = 'ingresos'

function abrirBase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const solicitud = indexedDB.open('true-money', 1)
    solicitud.onupgradeneeded = () => {
      const base = solicitud.result
      if (!base.objectStoreNames.contains(almacen)) {
        base.createObjectStore(almacen, { keyPath: 'id' })
      }
    }
    solicitud.onerror = () => reject(solicitud.error)
    solicitud.onsuccess = () => resolve(solicitud.result)
  })
}

async function ejecutar<T>(
  modo: IDBTransactionMode,
  operacion: (ingresos: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const base = await abrirBase()
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaccion = base.transaction(almacen, modo)
      const solicitud = operacion(transaccion.objectStore(almacen))
      transaccion.oncomplete = () => resolve(solicitud.result)
      transaccion.onabort = () => reject(transaccion.error)
    })
  } finally {
    base.close()
  }
}

export async function guardarIngreso(ingreso: Ingreso): Promise<void> {
  await ejecutar('readwrite', ingresos => ingresos.add(ingreso))
}

export function leerIngresos(): Promise<Ingreso[]> {
  return ejecutar('readonly', ingresos => ingresos.getAll())
}
