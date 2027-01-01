# Ingresos

Registra cada pago por separado y muestra los pagos y su total, incluso sin conexión. Antes de editar, consulta el archivo pertinente y sus pruebas; este mapa no sustituye la lectura del código.

| Archivo | Responsabilidad | Revísalo si cambian... |
| --- | --- | --- |
| `dominio/ingresos.ts` | `Ingreso`, identificador UUID, fecha de Ecuador, validación e importes en centavos | Las reglas o el formato del pago |
| `aplicacion/registrarIngreso.ts` | Prepara el ingreso, comprueba el total y coordina guardar y consultar | El flujo de registro o lectura |
| `infraestructura/almacenIngresos.ts` | Inserta y lee pagos mediante IndexedDB | La persistencia local |
| `presentacion/PantallaIngresos.tsx` | Formulario, lista, total, estados y mensajes | La interfaz o interacción |

## Pruebas y otras rutas

- `frontend/tests/ingresos.test.ts`: reglas de creación, suma y fecha. Desde la raíz: `node --test frontend/tests/ingresos.test.ts`.
- `frontend/src/App.tsx`: monta esta pantalla; `frontend/src/styles/index.css`: estilos de la interfaz.
- `frontend/src/main.tsx`, `frontend/public/sw.js` y `frontend/vite.config.ts`: apertura sin conexión y precarga de recursos. La caché no contiene pagos.

## Datos y límites

- IndexedDB: base `true-money`, versión `1`, almacén `ingresos`, clave `id`. No cambiar sin preservar los pagos existentes.
- Cada registro guarda `id`, `proyecto`, `importeCentavos`, `fecha` (día civil `AAAA-MM-DD`) y `estadoSincronizacion: 'pendiente'`.
- El dominio no importa React ni IndexedDB. El acceso a datos pasa por la capa de aplicación. Supabase aún no está conectado.
