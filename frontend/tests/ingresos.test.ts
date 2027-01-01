import assert from 'node:assert/strict'
import test from 'node:test'
import { crearIngreso, totalEnCentavos } from '../src/modulos/ingresos/dominio/ingresos.ts'

const proyecto = 'Proyecto A'
const fecha = '2026-01-02'

test('crea identificadores UUID distintos sin crypto.randomUUID', (t) => {
  const getRandomValues = crypto.getRandomValues.bind(crypto)
  t.mock.getter(globalThis, 'crypto', () => ({ getRandomValues }) as Crypto)
  const primero = crearIngreso(proyecto, '1', fecha)
  const segundo = crearIngreso(proyecto, '1', fecha)
  const uuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
  assert.match(primero.id, uuidV4)
  assert.match(segundo.id, uuidV4)
  assert.notEqual(primero.id, segundo.id)
})

test('dos pagos del mismo proyecto y fecha son independientes y suman $140', () => {
  const primero = crearIngreso(proyecto, '100', fecha)
  const segundo = crearIngreso(proyecto, '40', fecha)

  assert.ok(primero.id)
  assert.ok(segundo.id)
  assert.notEqual(primero.id, segundo.id)
  for (const ingreso of [primero, segundo]) {
    assert.equal(ingreso.proyecto, proyecto)
    assert.equal(ingreso.fecha, fecha)
    assert.equal(ingreso.estadoSincronizacion, 'pendiente')
  }
  assert.equal(primero.importeCentavos, 10000)
  assert.equal(segundo.importeCentavos, 4000)
  assert.equal(totalEnCentavos([primero, segundo]), 14000)
})

test('suma importes decimales en centavos exactos', () => {
  const pagos = ['0,10', '0.20'].map(importe => crearIngreso(proyecto, importe, fecha))
  assert.equal(totalEnCentavos(pagos), 30)
})

test('la fecha inicial cambia a medianoche de Ecuador y respeta la fecha elegida', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2026-01-02T04:59:59Z') })
  const anterior = crearIngreso(proyecto, '1')
  assert.equal(anterior.fecha, '2026-01-01')

  t.mock.timers.tick(1000)
  assert.equal(crearIngreso(proyecto, '1').fecha, '2026-01-02')
  assert.equal(anterior.fecha, '2026-01-01')
  assert.equal(crearIngreso(proyecto, '1', '2025-12-31').fecha, '2025-12-31')
})

test('rechaza proyectos vacíos', () => {
  assert.throws(() => crearIngreso('   ', '1', fecha), /proyecto/i)
})

test('rechaza importes vacíos, cero, negativos o con más de dos decimales', () => {
  for (const importe of ['', '0', '-1', '1,005']) {
    assert.throws(() => crearIngreso(proyecto, importe, fecha), /importe/i)
  }
})
