# True Money: plan de la versión 1

La fase 1 está terminada: los pagos se registran y consultan por separado en el celular sin internet. El siguiente paso es crear la base de datos en Supabase (PostgreSQL).

## Punto de partida

El frontend está en `frontend/` con React, TypeScript y Vite. `backend/` documenta el backend previsto: Supabase/PostgreSQL, sin tablas ni políticas aún. La persistencia actual de ingresos está en IndexedDB dentro del frontend; no hay servidor Node propio.

Tailwind CSS v4 está integrado en la compilación de Vite. Diseñar primero para celular, usar medidas relativas (`rem` o `em`) y adaptar formularios y listas a tablet y computadora con las variantes responsivas de Tailwind.

## Organización y navegación

`AGENTS.md` indica dónde empezar cada cambio. Cada módulo implementado tiene un `README.md` con el propósito de sus archivos, pruebas y datos externos. Ingresos está organizado por `dominio`, `aplicacion`, `infraestructura` y `presentacion` en `frontend/src/modulos/ingresos/`. `frontend/src/App.tsx` solo compone la pantalla. La configuración de Vite y el service worker están fuera del módulo; el backend permanece separado en `backend/`.

La reorganización no cambia el formato de `Ingreso` ni IndexedDB (`true-money`, versión 1, almacén `ingresos`, clave `id`). Crear módulos de gastos y ahorro al desarrollar sus respectivos hitos, y documentar sus archivos reales. Al integrar Supabase, registrar en `backend/README.md` la ubicación de cada migración, política y funcionalidad existente, sin añadir un servidor por anticipado.

## Hitos y criterios de aceptación

Trabajar por recorridos completos. Para cada uno, escribir primero una prueba que falle, implementar lo mínimo y verificar el resultado. Usar el ejecutor de pruebas integrado de Node.js para las reglas de negocio. Pedir confirmación antes de crear archivos o cambiar el formato de datos guardados.

1. **Ingresos y persistencia local (terminada).** El formulario y la lista en español permiten registrar y consultar pagos por proyecto. IndexedDB guarda cada pago con su identificador, importe en centavos, fecha civil de Ecuador y estado de sincronización. **Aceptación:** tras una primera visita con conexión, se puede abrir la app sin red, registrar dos pagos de $100 y $40 del mismo proyecto y recargar sin perderlos. Se conservan por separado y suman $140.
2. **Base de datos en Supabase/PostgreSQL (siguiente).** Definir cómo se identifica al usuario y qué registros le pertenecen. Crear en `backend/` las migraciones con tablas, relaciones, restricciones y políticas de seguridad por fila (RLS) para proyectos y pagos, categorías y gastos, fondos, artículos, aportes y compras. Documentarlas en `backend/README.md`. **Aceptación:** aplicar las migraciones a una base vacía y comprobar con datos de prueba que dos pagos del mismo proyecto conservan sus UUID, centavos y fechas civiles, que se rechazan referencias inexistentes y que un usuario no puede leer ni modificar registros de otro. Los pagos locales siguen pendientes hasta la fase de sincronización.
3. **Gastos por categoría.** Registrar importe, fecha y categoría con la misma persistencia local. **Aceptación:** dos gastos de $12 y $8 en transporte y uno de $5 en comida muestran $20 en transporte y $5 en comida; los ingresos no entran en esos totales.
4. **Fondos de ahorro.** Crear el fondo con sus artículos y precios estimados; registrar aportes al fondo y compras vinculadas a cada artículo. Permitir comprar antes o después de alcanzar la meta. Mostrar por separado:
   - **Meta ajustada:** estimaciones de artículos pendientes más precios reales de los comprados.
   - **Saldo disponible:** aportes menos compras, solo del fondo seleccionado.
   - **Falta por aportar:** coste estimado de los artículos pendientes menos saldo disponible, con mínimo de cero.

   **Aceptación:** crear «Nuevo setup» con escritorio ($700), monitor ($200), teclado ($80) y mouse ($70). Con un aporte de $100, comprar el mouse por $50: la meta pasa de $1.050 a $1.030, quedan $50 disponibles y faltan $930. Repetir con un aporte inicial de $1.050: tras la compra quedan $1.000 disponibles para artículos estimados en $980; los $20 de diferencia siguen en el fondo.
5. **Sincronización automática con Supabase.** Conectar el frontend a la base de datos de la fase 2 con la identidad del usuario autenticado. Al abrir la app con red o recuperar la conexión, enviar primero los registros de los que dependen otros. Reutilizar sus identificadores y marcar cada registro como sincronizado solo tras la confirmación del servidor. **Aceptación:** registrar sin red, reconectar sin pulsar ningún botón e interrumpir una respuesta; al reintentar, los registros aparecen una sola vez en Supabase y los saldos coinciden con el celular.

## Comprobación de la versión

- Verificar las migraciones y los permisos en una base de prueba. Recorrer los flujos de la app en móvil y comprobar formularios, listas y totales también en tablet y computadora.
- Verificar el cambio de día a medianoche de Ecuador y que una reconexión no cambie la fecha del movimiento.
- Probar una actualización con datos locales previos: deben conservarse los movimientos, la sesión y los registros pendientes de envío.
- Desde la raíz, ejecutar `node --test frontend/tests/ingresos.test.ts`, `pnpm lint` y `pnpm build`; `pnpm preview` sirve `dist/`.
