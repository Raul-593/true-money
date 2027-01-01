# MEMORY.md — True Money
Memoria breve entre sesiones. Las reglas y el mapa de rutas están en `AGENTS.md`; el orden de hitos, en `PLAN.md`.

## Estado actual
- Fase 1 terminada: ingresos locales implementados. Frontend en `frontend/`; módulo por capas en `frontend/src/modulos/ingresos/README.md`. Seis pruebas de dominio pasan; lint y build pasan tras la reorganización.
- Siguiente paso por decisión del usuario: crear la base de datos en Supabase (fase 2). Validar esquema y permisos antes de implementar gastos (3), ahorro (4) y sincronización automática (5).
- `Ingreso` mantiene identificador UUID v4, proyecto, centavos, fecha civil de `America/Guayaquil` y estado `pendiente`. IndexedDB mantiene `true-money`, versión 1, almacén `ingresos`, clave `id`: no hubo migración de datos.
- Vite sigue generando `dist/`; la precarga del service worker versiona los recursos, sin guardar pagos en caché. Se verificaron desarrollo, preview, pruebas, lint y build desde la raíz.
- `backend/README.md` documenta Supabase/PostgreSQL previsto: todavía no hay tablas, políticas ni servidor backend. Gastos, ahorro y sincronización no están implementados.

## Decisiones y por qué
- Separar frontend de backend y documentar cada módulo con un mapa de archivos para localizar cambios sin leer todo el proyecto. No crear módulos vacíos para hitos futuros.
- Conservar el formato local y el ámbito del service worker al mover código: los pagos y la apertura sin conexión no deben depender de las rutas de los archivos fuente.

## Aprendizajes y pendientes
- En móviles por HTTP puede faltar `crypto.randomUUID`: el dominio usa `getRandomValues` como alternativa y conserva UUID v4.
- La prueba manual en Edge de escritorio verificó ingresos sin conexión y conservación al reabrir; en celular se confirmó que un ingreso sin internet seguía visible al reabrir con conexión.
- El usuario confirmó que la versión compilada abre en el celular sin cable ni red y conserva el ingreso. Para repetir en Android: `pnpm preview`, `adb reverse tcp:4173 tcp:4173` y Chrome en `http://localhost:4173/`.
- No se identificó la compilación exacta probada en el celular; si era anterior a la reorganización, queda repetir la comprobación con la nueva.
