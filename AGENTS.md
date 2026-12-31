# True Money

**Ingresos**: registrar cada pago por separado e indicar de qué proyecto proviene, aunque un mismo proyecto se pague en varias partes.
**Gastos**: registrar gastos y clasificarlos por categoría para saber en qué se va el dinero.
**Ahorro**: crear fondos para proyectos de compra, registrar aportes y compras, y consultar cuánto se ha ahorrado y cuánto falta.
**Sin conexión**: guardar movimientos en el celular sin internet y sincronizarlos automáticamente cuando vuelva la conexión

## Cómo funcionan las metas de ahorro

La meta se calcula sumando los precios estimados de los artículos. Por ejemplo, el fondo Nuevo setup tiene una meta inicial de $1.050: escritorio ($700), monitor ($200), teclado ($80) y mouse ($70).

Se pueden registrar compras antes o después de alcanzar la meta. Si el mouse se compra en oferta por $50, ese gasto se descuenta del fondo y el presupuesto total baja a $1.030. Los $20 ahorrados en la compra se quedan en el fondo Nuevo setup y pueden usarse para los demás artículos.

## Stack y estructura
- TypeScrite, TailwindCSS, Vite
- Node.js
- React
- Base de Datos: PosgreSQL Supabase

# Convenciones 
- Enfoque Test Driven Devolopemt
- Textos de la interfaz en español.
- Código simple, nombres descriptivos y comentarios solo donde aporten. 
- Diseño limpio y responsive; cualquier pantalla nueva debe verse bien en el móvil.
- No uses px para el css usa medidas relativas que ayuden al responsive como em o rem según sea necesario

## Datos 
- Horario de Ecuador: UTC-5
- Si cambias la forma de los datos, mantén compatibilidad con lo ya guardado o el usuario 
perderá sus sesiones.

## Forma de trabajar 
- Haz solo lo que se pide: no añadas funcionalidades por tu cuenta. 
- Cambios pequeños y enfocados; no reescribas lo que ya funciona. 
- Al terminar, resume qué has cambiado y cualquier decisión que deba revisar.
- No juntes en la misma carpeta archivos .css y .tsx. Los archivos .css de los componentes deben de ir en la capeta "src/styles"

## Memoria 
- Al empezar, lee `MEMORY.md` para conocer el estado del proyecto y las decisiones 
tomadas. 
- Al terminar una tarea, actualízalo: estado actual, decisiones importantes (con su 
porqué) y errores a evitar. 
- Mantenlo breve (máximo ~50 líneas): resume o elimina lo que ya no aporte. - Si algo se convierte en una regla permanente, propón moverlo a `AGENTS.md` en lugar de 
dejarlo en la memoria. 
- No guardes nunca datos sensibles (claves, tokens, datos personales).

## Límites
- Siempre: respetar las reglas de fechas y racha, mantener los textos en español.
- Siempre: actualizar `MEMORY.md` al terminar cada tarea.  
- Pregunta antes: crear archivos nuevos, cambiar el formato de los datos guardados. 
- Siempre pregunta antes: añadir dependencias, frameworks o un paso de buil
- Nunca: hagas commits, ni push 
- Nunca: cambies los test para pasarlos, avisa que no pasaron y porque
