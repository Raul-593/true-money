# MEMORY.md — True Money 
Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no 
aporte. 

## Estado actual 
- Fase 1, pasos 4 a 6 completados. `src/ingresos.ts` crea pagos, calcula su total y usa el día de `America/Guayaquil` si se omite la fecha. Las cinco pruebas pasan en Tokio y Los Ángeles; lint y build correctos.
- Paso 7 completado: `src/almacenIngresos.ts` guarda y lee en IndexedDB (`true-money`, versión 1, almacén `ingresos`, clave `id`). En Edge se verificaron dos altas simultáneas, rechazo de ID duplicado y conservación de ambos pagos al recargar.
- Los planes detallados se guardan dentro del proyecto en `.opencode/plan/`. El primer hito se detalla en `.opencode/plan/PLAN_FASE_1.md`.
- Pasos 8 y 9 completados: formulario, lista y total conectados a IndexedDB. Se probó en Edge con un ancho de 320 y dos pagos del mismo proyecto.
- Tailwind v4 y todos los estilos de la interfaz están en `src/styles/index.css`. La paleta (fondo negro, verde para acciones/importes y rojo para errores) se edita en `:root`.

## Aprendizajes y errores a evitar 
- No confundir meta ajustada con saldo disponible: el descuento de una compra queda en el fondo.

## Decisiones (y por qué) 
- BackEnd: Supabase, aún falta crear la tablas y columnas de la base de datos

## Próximos pasos 
- Paso 10: permitir abrir la interfaz sin red después de la primera visita con conexión.
