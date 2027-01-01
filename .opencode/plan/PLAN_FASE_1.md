# True Money · Fase 1: ingresos y persistencia local

> Plan histórico de implementación: las rutas `src/`, `public/`, `tests/` y `vite.config.ts` que aparecen abajo se refieren a la estructura previa. Para la ubicación actual, consulta `AGENTS.md` y `frontend/src/modulos/ingresos/README.md`.

**Resultado esperado:** después de una primera visita con conexión, una persona puede abrir la app en el celular sin red, registrar dos pagos del mismo proyecto y volver a consultarlos tras cerrar y abrir la app. Debe ver dos movimientos ($100 y $40) y un total de $140.

**Alcance:** ingresos locales y apertura sin conexión. Los gastos, fondos, cuentas de usuario y envío a Supabase corresponden a fases posteriores.

## Antes de escribir código

1. Lee `AGENTS.md`, `MEMORY.md` y el hito 1 de `PLAN.md`. Revisa `git status` y el estado real del código. Al redactar este plan, `src/App.tsx` contiene la demo de Vite; Tailwind v4 ya está integrado y `package.json` no define un comando de pruebas.
2. Revisa si ya existe almacenamiento local o una sesión que conservar. Antes de crear archivos, presenta al usuario la lista mínima, con la función de cada uno. Acuerda también el formato persistido antes de implantarlo. Propuesta para esta fase: un registro por pago con identificador estable, proyecto, importe entero en centavos, fecha civil `AAAA-MM-DD` y estado de sincronización `pendiente`. El nombre del proyecto nunca debe ser la clave del pago.
3. Usa `node:test` y `node:assert/strict`. Comprueba la versión local de Node y elige archivos de prueba que pueda ejecutar directamente con `node --test <ruta>`, importando las mismas reglas que usa la interfaz. No incorpores dependencias, frameworks ni pasos de compilación sin aprobación.

## Implementación, en orden

4. **Primera prueba en rojo.** Crea dos pagos de «Proyecto A», de $100 y $40, con la misma fecha. Comprueba que la colección contiene dos identificadores distintos, ambos pagos siguen asociados a «Proyecto A» y la suma es `14000` centavos. Ejecuta la prueba y verifica que falla por la regla aún no implementada.
5. **Pásala a verde.** Crea un identificador una sola vez por pago; calcula el total sumando los centavos de los registros, sin guardar un segundo total. Añade casos para `$0,10 + $0,20 = $0,30`, proyecto vacío e importe cero, negativo o con más de dos decimales. Valida antes de guardar; evita redondear silenciosamente lo que escribió la persona.
6. **Fija la fecha de Ecuador.** Prueba que `2026-01-02T04:59:59Z` corresponde al 1 de enero y `2026-01-02T05:00:00Z` al 2. Implementa la fecha inicial con `America/Guayaquil`. Conserva la fecha elegida como día civil: leer el pago en otra zona horaria no debe moverlo al día anterior.
7. **Guarda y recupera movimientos.** Abre IndexedDB con una versión explícita y crea el almacén solo si falta. Inserta cada pago completo, incluido `pendiente`, en una transacción de escritura. Confirma éxito al completarse la transacción. Al iniciar, lee los registros existentes sin recrear la base. Comprueba en el navegador que dos pagos del mismo proyecto sobreviven a una recarga con sus identificadores originales.
8. **Conecta el formulario.** Sustituye la demo de `src/App.tsx` por campos etiquetados «Proyecto», «Importe» y «Fecha» y el botón «Guardar ingreso». Evita envíos repetidos mientras se guarda. Si falla, conserva los valores y muestra el error en español; solo limpia el formulario y actualiza el listado después de confirmar el guardado.
9. **Presenta la lista y el total.** Muestra proyecto, fecha e importe en cada fila, usando el identificador del pago como clave de React. Incluye un mensaje para la lista vacía y distingue ese caso de un error de lectura. Comprueba que los dos pagos aparecen por separado incluso si coinciden proyecto y fecha. Diseña primero para celular, sin desplazamiento horizontal; usa Tailwind y, si necesitas CSS de componentes, `src/styles/` y unidades relativas.
10. **Permite abrir la interfaz sin red.** IndexedDB conserva movimientos, pero el navegador también necesita el HTML, JS, CSS y demás recursos esenciales. Registra un service worker en producción y completa la precarga durante la primera visita, sin requerir una segunda visita con red. Resuelve las rutas reales emitidas por Vite: no fijes a mano nombres con hash de `dist/`. Sirve la entrada guardada al navegar sin red. Versiona la caché y conserva la versión funcional si la descarga de una actualización falla. Mantén esta caché separada de IndexedDB.

## Comprobación de entrega

11. Ejecuta las pruebas de negocio, `pnpm lint` y `pnpm build`. Sirve la compilación con `pnpm preview`. Para probar el service worker usa `localhost` en el mismo dispositivo o HTTPS en el celular; una IP de red local por HTTP no basta.
12. En un perfil de prueba limpio, **visita una sola vez con red**, espera a que termine la instalación del service worker y cierra la pestaña. Desconecta la red y abre de nuevo la misma URL. Registra los pagos de $100 y $40 de «Proyecto A». Recarga y después cierra y vuelve a abrir sin conexión. Deben seguir las dos filas, el total de $140 y las fechas originales. Comprueba en IndexedDB que hay exactamente dos pagos pendientes.
13. Vuelve a conectar y verifica que no cambian las fechas ni se duplican registros. Si había datos de una versión anterior, prueba la actualización sobre una copia sin borrar los datos del sitio. Revisa formulario y lista en móvil, tablet y computadora.
14. Actualiza brevemente `MEMORY.md` con el formato acordado, el estado real y cómo repetir la prueba sin red. Entrega las rutas modificadas, los resultados de las pruebas y cualquier verificación pendiente (por ejemplo, si solo se probó en navegador de escritorio). No hagas commit ni push.
