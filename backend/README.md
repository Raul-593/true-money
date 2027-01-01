# Backend previsto

El backend de True Money será Supabase/PostgreSQL. Por ahora no hay código backend, tablas, migraciones, políticas de acceso ni servidor Node. Los pagos se guardan en IndexedDB, dentro del frontend.

En la fase 2 de `PLAN.md` (base de datos), definir primero identidad y permisos de cada usuario, y después crear las migraciones y políticas necesarias. Documentar aquí cada archivo real y su responsabilidad, agrupando lógica por funcionalidad si llega a existir. No duplicar los módulos del frontend ni crear carpetas vacías por anticipado.

El contrato a revisar al integrar ingresos: conservar el `id` de cada pago, el importe en centavos, la fecha civil de Ecuador y los pagos pendientes; no marcar un registro como sincronizado sin confirmación del servidor.
