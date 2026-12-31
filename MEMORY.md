# MEMORY.md — True Money 
Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no 
aporte. 

## Estado actual 
- El usuario confirmó en su celular que un ingreso registrado sin internet seguía visible tras cerrar la app y reabrirla con conexión.
- Fase 1, pasos 4 a 6 completados. `src/ingresos.ts` crea pagos, calcula su total y usa el día de `America/Guayaquil` si se omite la fecha. Las cinco pruebas pasan en Tokio y Los Ángeles; lint y build correctos.
- Paso 7 completado: `src/almacenIngresos.ts` guarda y lee en IndexedDB (`true-money`, versión 1, almacén `ingresos`, clave `id`). En Edge se verificaron dos altas simultáneas, rechazo de ID duplicado y conservación de ambos pagos al recargar.
- Los planes detallados se guardan dentro del proyecto en `.opencode/plan/`. El primer hito se detalla en `.opencode/plan/PLAN_FASE_1.md`.
- Pasos 8 y 9 completados: formulario, lista y total conectados a IndexedDB. Se probó en Edge con un ancho de 320 y dos pagos del mismo proyecto.
- Paso 10 completado: Vite incorpora en `dist/sw.js` las rutas e integridades de los recursos de cada versión. El worker se registra solo en producción; la caché no contiene pagos.
- Edge de escritorio: tras una visita con red, se reabrió sin servidor, se registraron $100 y $40 y se conservaron ambos al reabrir. Una actualización con un CSS inaccesible mantuvo operativa la versión anterior.
- Tailwind v4 y todos los estilos de la interfaz están en `src/styles/index.css`. La paleta (fondo negro, verde para acciones/importes y rojo para errores) se edita en `:root`.

## Aprendizajes y errores a evitar 
- En móviles por HTTP puede faltar `crypto.randomUUID`. Los ingresos usan `getRandomValues` en ese caso y conservan el formato UUID v4. La prueba de regresión reproduce ese entorno; pasan las seis pruebas, lint y build.
- No confundir meta ajustada con saldo disponible: el descuento de una compra queda en el fondo.

## Decisiones (y por qué) 
- BackEnd: Supabase, aún falta crear la tablas y columnas de la base de datos

## Próximos pasos 
- Se confirmó que el celular usaba Vite de desarrollo por HTTP en la red local. Para probar `dist/`: HTTPS de confianza o, en Android, `adb reverse tcp:4173 tcp:4173` con el preview y Chrome en `http://localhost:4173/`. Pendiente validar la reapertura sin cable ni red.
