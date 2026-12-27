# MEMORY.md — True Money 
Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no 
aporte. 

## Estado actual 
- V1 en planificación. `PLAN.md` define cuatro hitos con criterios de aceptación: ingresos locales, gastos, ahorro y sincronización.
- Los planes detallados se guardan dentro del proyecto en `.opencode/plan/`. El primer hito se detalla en `.opencode/plan/PLAN_FASE_1.md`.
- Tailwind CSS v4 está integrado con `@tailwindcss/vite` y se carga desde `src/index.css`.

## Aprendizajes y errores a evitar 
- No confundir meta ajustada con saldo disponible: el descuento de una compra queda en el fondo.

## Decisiones (y por qué) 
- BackEnd: Supabase, aún falta crear la tablas y columnas de la base de datos

## Próximos pasos 
- Empezar por la prueba de dos pagos independientes del mismo proyecto y su registro sin conexión.
