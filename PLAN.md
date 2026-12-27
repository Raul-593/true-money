# True Money: plan de la versión 1

El primer hito es registrar en el celular dos pagos de un mismo proyecto y poder consultarlos por separado al volver a abrir la app sin internet. Ese recorrido servirá de base para gastos, ahorro y sincronización.

## Punto de partida

El repositorio ya tiene React, TypeScript y Vite. Supabase será el backend; las tablas de PostgreSQL están pendientes.

Tailwind CSS v4 está integrado en la compilación de Vite. Diseñar primero para celular, usar medidas relativas (`rem` o `em`) y adaptar formularios y listas a tablet y computadora con las variantes responsivas de Tailwind.

## Hitos y criterios de aceptación

Trabajar por recorridos completos. Para cada uno, escribir primero una prueba que falle, implementar lo mínimo y verificar el resultado. Usar el ejecutor de pruebas integrado de Node.js para las reglas de negocio. Pedir confirmación antes de crear archivos o cambiar el formato de datos guardados.

1. **Ingresos y persistencia local.** Probar que dos pagos de $100 y $40 del mismo proyecto conservan su identidad y suman $140. Implementar el formulario y la lista en español, con proyecto, importe y fecha de Ecuador (UTC−5). Propuesta: guardar importes en centavos y usar IndexedDB para guardar cada movimiento con un identificador estable y su estado de sincronización en una sola operación. **Aceptación:** tras una primera visita con conexión, se puede abrir la app sin red, registrar ambos pagos y recargar sin perderlos. Para ello, conservar también los recursos necesarios para abrir la interfaz sin conexión.
2. **Gastos por categoría.** Registrar importe, fecha y categoría con la misma persistencia local. **Aceptación:** dos gastos de $12 y $8 en transporte y uno de $5 en comida muestran $20 en transporte y $5 en comida; los ingresos no entran en esos totales.
3. **Fondos de ahorro.** Crear el fondo con sus artículos y precios estimados; registrar aportes al fondo y compras vinculadas a cada artículo. Permitir comprar antes o después de alcanzar la meta. Mostrar por separado:
   - **Meta ajustada:** estimaciones de artículos pendientes más precios reales de los comprados.
   - **Saldo disponible:** aportes menos compras, solo del fondo seleccionado.
   - **Falta por aportar:** coste estimado de los artículos pendientes menos saldo disponible, con mínimo de cero.

   **Aceptación:** crear «Nuevo setup» con escritorio ($700), monitor ($200), teclado ($80) y mouse ($70). Con un aporte de $100, comprar el mouse por $50: la meta pasa de $1.050 a $1.030, quedan $50 disponibles y faltan $930. Repetir con un aporte inicial de $1.050: tras la compra quedan $1.000 disponibles para artículos estimados en $980; los $20 de diferencia siguen en el fondo.
4. **Sincronización automática con Supabase.** Definir las tablas y relaciones a partir de los registros locales: proyectos y pagos, categorías y gastos, fondos con artículos, aportes y compras. Antes de enviar datos personales, definir cómo se identifica al usuario y restringir el acceso a sus registros. Al abrir la app con red o recuperar la conexión, enviar primero los registros de los que dependen otros. Reutilizar sus identificadores y marcar cada registro como sincronizado solo tras la confirmación del servidor. **Aceptación:** registrar sin red, reconectar sin pulsar ningún botón e interrumpir una respuesta; al reintentar, los registros aparecen una sola vez en Supabase y los saldos coinciden con el celular.

## Comprobación de la versión

- Recorrer los cuatro hitos en móvil y comprobar formularios, listas y totales también en tablet y computadora.
- Verificar el cambio de día a medianoche de Ecuador y que una reconexión no cambie la fecha del movimiento.
- Probar una actualización con datos locales previos: deben conservarse los movimientos, la sesión y los registros pendientes de envío.
- Ejecutar las pruebas de negocio y los comandos existentes `pnpm lint` y `pnpm build`.
