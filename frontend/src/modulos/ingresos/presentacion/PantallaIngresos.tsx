import { useEffect, useRef, useState, type FormEvent } from 'react'
import { consultarIngresos, prepararIngreso, registrarIngreso } from '../aplicacion/registrarIngreso'
import { fechaActualEcuador, totalEnCentavos, type Ingreso } from '../dominio/ingresos'

const moneda = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' })

function PantallaIngresos() {
  const [ingresos, setIngresos] = useState<Ingreso[] | null>(null)
  const [errorLectura, setErrorLectura] = useState(false)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)
  const envioEnCurso = useRef(false)
  const [fecha, setFecha] = useState(fechaActualEcuador)

  useEffect(() => {
    let activo = true
    consultarIngresos().then(
      pagos => { if (activo) setIngresos(pagos) },
      () => { if (activo) setErrorLectura(true) },
    )
    return () => { activo = false }
  }, [])

  async function registrar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    if (envioEnCurso.current || !ingresos) return
    const formulario = evento.currentTarget
    const datos = new FormData(formulario)
    setError('')
    let pago: Ingreso
    try {
      pago = prepararIngreso(String(datos.get('proyecto')), String(datos.get('importe')), fecha, ingresos)
    } catch (causa) {
      setError(causa instanceof Error ? causa.message : 'Revisa los datos del ingreso.')
      return
    }
    envioEnCurso.current = true
    setGuardando(true)
    try {
      await registrarIngreso(pago)
      setIngresos([...ingresos, pago])
      formulario.reset()
      setFecha(fechaActualEcuador())
    } catch {
      setError('No se pudo guardar el ingreso. Tus datos siguen en el formulario.')
    } finally {
      envioEnCurso.current = false
      setGuardando(false)
    }
  }

  return (
    <main>
      <header>
        <p className="marca">True Money</p>
        <h1>Ingresos</h1>
      </header>
      <div className="paneles">
        <section aria-labelledby="titulo-formulario">
          <h2 id="titulo-formulario">Registrar ingreso</h2>
          <form onSubmit={registrar}>
            <fieldset disabled={guardando || !ingresos}>
              <label>Proyecto<input name="proyecto" required /></label>
              <label>Importe (USD)<input name="importe" inputMode="decimal" placeholder="0,00" required /></label>
              <label>Fecha<input name="fecha" type="date" value={fecha} onChange={e => setFecha(e.target.value)} required /></label>
              {error && <p role="alert">{error}</p>}
              <button type="submit">{guardando ? 'Guardando…' : 'Guardar ingreso'}</button>
            </fieldset>
          </form>
        </section>
        <section aria-labelledby="titulo-pagos">
          <h2 id="titulo-pagos">Pagos registrados</h2>
          {errorLectura && <p role="alert">No se pudieron leer los ingresos. Recarga para volver a intentarlo.</p>}
          {!errorLectura && !ingresos && <p>Cargando ingresos…</p>}
          {ingresos && <>
            <p className="total" role="status">Total <strong>{moneda.format(totalEnCentavos(ingresos) / 100)}</strong></p>
            {ingresos.length === 0 ? <p>Aún no hay ingresos registrados.</p> : (
              <ul>
                {ingresos.map(pago => (
                  <li key={pago.id}>
                    <div><b>{pago.proyecto}</b><time dateTime={pago.fecha}>{pago.fecha}</time></div>
                    <strong>{moneda.format(pago.importeCentavos / 100)}</strong>
                  </li>
                ))}
              </ul>
            )}
          </>}
        </section>
      </div>
    </main>
  )
}

export default PantallaIngresos
