# True-money

True-money es una aplicación web de finanzas personales que estoy creando para reemplazar la hoja de Excel con la que llevo mis cuentas como freelancer en Ecuador. Está pensada principalmente para celular y se adapta a tablet y computadora.

## Para orientarse

- `frontend/`: interfaz React, reglas de ingresos, IndexedDB y recursos para abrir la app sin conexión. Empieza por `frontend/src/modulos/ingresos/README.md` para cambios de ingresos.
- `backend/README.md`: alcance del backend Supabase/PostgreSQL previsto; aún no hay backend implementado.
- `AGENTS.md`: mapa para localizar cambios y reglas de trabajo; `PLAN.md`: hitos; `MEMORY.md`: estado actual y pendientes.
- Desde la raíz: `pnpm dev` para desarrollo, `node --test frontend/tests/ingresos.test.ts` para reglas de ingresos, `pnpm lint`, `pnpm build` y `pnpm preview` para la versión compilada.

## Alcance de la versión 1

- **Ingresos:** registrar cada pago por separado e indicar de qué proyecto proviene, aunque un mismo proyecto se pague en varias partes.
- **Gastos:** registrar gastos y clasificarlos por categoría para saber en qué se va el dinero.
- **Ahorro:** crear fondos para proyectos de compra, registrar aportes y compras, y consultar cuánto se ha ahorrado y cuánto falta.
- **Sin conexión:** guardar movimientos en el celular sin internet y sincronizarlos automáticamente cuando vuelva la conexión.

### Cómo funcionan las metas de ahorro

La meta se calcula sumando los precios estimados de los artículos. Por ejemplo, el fondo **Nuevo setup** tiene una meta inicial de **$1.050**: escritorio ($700), monitor ($200), teclado ($80) y mouse ($70).

Se pueden registrar compras antes o después de alcanzar la meta. Si el mouse se compra en oferta por $50, ese gasto se descuenta del fondo y el presupuesto total baja a **$1.030**. Los **$20** ahorrados en la compra se quedan en el fondo **Nuevo setup** y pueden usarse para los demás artículos.
