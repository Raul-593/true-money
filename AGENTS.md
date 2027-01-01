# True Money

**Ingresos**: registrar cada pago por separado e indicar de qué proyecto proviene, aunque un mismo proyecto se pague en varias partes.
**Gastos**: registrar gastos y clasificarlos por categoría para saber en qué se va el dinero.
**Ahorro**: crear fondos para proyectos de compra, registrar aportes y compras, y consultar cuánto se ha ahorrado y cuánto falta.
**Sin conexión**: guardar movimientos en el celular sin internet y sincronizarlos automáticamente cuando vuelva la conexión

## Cómo funcionan las metas de ahorro

La meta se calcula sumando los precios estimados de los artículos. Por ejemplo, el fondo Nuevo setup tiene una meta inicial de $1.050: escritorio ($700), monitor ($200), teclado ($80) y mouse ($70).

Se pueden registrar compras antes o después de alcanzar la meta. Si el mouse se compra en oferta por $50, ese gasto se descuenta del fondo y el presupuesto total baja a $1.030. Los $20 ahorrados en la compra se quedan en el fondo Nuevo setup y pueden usarse para los demás artículos.

## Stack y estructura
- Frontend: React, TypeScript, Tailwind CSS y Vite en `frontend/`; IndexedDB conserva movimientos sin conexión.
- Backend previsto: PostgreSQL en Supabase. `backend/` documenta su alcance; todavía no hay tablas, políticas ni servidor Node propio.
- Un monolito modular por funcionalidad: `ingresos` existe; `gastos` y `ahorro` se crean al implementar sus hitos, sin módulos vacíos.
- Dentro de cada módulo del frontend: `dominio/` para tipos y reglas puras, `aplicacion/` para casos de uso, `infraestructura/` para acceso a datos y `presentacion/` para interfaz.
- `frontend/src/App.tsx` compone pantallas; la configuración Vite y el service worker son infraestructura del frontend, no del módulo de ingresos.
- Cuando exista lógica del backend, organizarla por funcionalidad; mantener esquema, migraciones y políticas identificables sin inventar capas vacías.

## Mapa para encontrar un cambio
1. Lee `MEMORY.md` para conocer el estado; localiza el área en esta tabla.
2. Lee el `README.md` del módulo y luego solo los archivos y pruebas relacionados con el cambio. No modifiques código basándote únicamente en el mapa.
3. Si un cambio cruza módulos o altera datos persistidos, revisa los contratos y pruebas de ambos lados.
4. Al crear, mover o quitar archivos, actualiza este mapa y el del módulo en la misma tarea. No anuncies rutas futuras como existentes.

| Necesitas cambiar | Empieza en |
| --- | --- |
| Ingresos: reglas, registro, guardado o pantalla | `frontend/src/modulos/ingresos/README.md` |
| Pruebas de reglas de ingresos | `frontend/tests/ingresos.test.ts` |
| Entrada y composición de React | `frontend/src/main.tsx`, `frontend/src/App.tsx` |
| Estilos | `frontend/src/styles/index.css` |
| Apertura sin conexión | `frontend/src/main.tsx`, `frontend/public/sw.js`, `frontend/vite.config.ts` |
| Backend previsto, aún sin implementación | `backend/README.md` |
| Hitos y estado de implementación | `PLAN.md`, `MEMORY.md` |

Gastos, ahorro y sincronización aún no tienen módulos. Cada nuevo módulo debe incluir un `README.md` breve que indique qué hace cada archivo, qué pruebas lo cubren y qué datos o módulos externos utiliza.

## Convenciones
- Enfoque de desarrollo guiado por pruebas (TDD).
- Textos de la interfaz en español.
- Código simple, nombres descriptivos y comentarios solo donde aporten. 
- Diseño limpio y responsive; cualquier pantalla nueva debe verse bien en el móvil.
- No uses `px` para el CSS; usa medidas relativas como `em` o `rem` según sea necesario.

## Datos
- Horario de Ecuador: `America/Guayaquil` (UTC−5); conserva la fecha elegida como día civil.
- Si cambias la forma de los datos, mantén compatibilidad con lo ya guardado o el usuario perderá sus sesiones.
- Al integrar Supabase, conserva los identificadores locales y revisa las fechas y los pendientes de sincronización antes de modificar el contrato entre frontend y backend.

## Forma de trabajar 
- Haz solo lo que se pide: no añadas funcionalidades por tu cuenta. 
- Cambios pequeños y enfocados; no reescribas lo que ya funciona. 
- Al terminar, resume qué has cambiado y cualquier decisión que deba revisar.
- No juntes archivos `.css` y `.tsx` en la misma carpeta. Los CSS de los componentes van en `frontend/src/styles/`.

## Memoria 
- Al empezar, lee `MEMORY.md` para conocer el estado del proyecto y las decisiones 
tomadas. 
- Al terminar una tarea, actualízalo: estado actual, decisiones importantes (con su porqué) y errores a evitar.
- Mantenlo breve (máximo ~50 líneas): resume o elimina lo que ya no aporte. Si algo se convierte en una regla permanente, propón moverlo a `AGENTS.md` en lugar de dejarlo en la memoria.
- No guardes nunca datos sensibles (claves, tokens, datos personales).

## Límites
- Siempre: respetar las reglas de fechas y racha, mantener los textos en español.
- Siempre: actualizar `MEMORY.md` al terminar cada tarea.  
- Pregunta antes: crear archivos nuevos o cambiar el formato de los datos guardados.
- Siempre pregunta antes: añadir dependencias, frameworks o un paso de build.
- Nunca: hagas commits, ni push 
- Nunca: cambies los test para pasarlos, avisa que no pasaron y porque
