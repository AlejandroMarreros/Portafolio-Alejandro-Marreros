# CAPIBARA-CODEX — actualización integral candidata

## Antes de instalar
1. En el Dashboard V9, descarga el respaldo JSON de Ajustes. En Supabase exporta la fila `portfolio` completa (Table Editor / Export). Guarda ambos en una ubicación privada. No publiques ese JSON.
2. Instala el paquete con `python3 apply.py /ruta/al/proyecto`. No hay publicación remota ni cambio SQL automático. Si la compilación falla, el instalador restaura los archivos fuente originales y elimina únicamente los archivos nuevos que creó.
3. Antes de iniciar sesión con el código nuevo, ejecuta `supabase/capibara-v10.sql` en Supabase SQL Editor del proyecto correcto. La migración copia el JSON original a `portfolio_private` y reemplaza el JSON público por una proyección sin `_cms*` y sin elementos `visible:false`. Las escrituras directas quedan revocadas; las nuevas RPCs validan UID y revisión. No se borra la fila principal. Revisa políticas existentes de Storage y privilegios heredados; el script no elimina políticas de otros módulos. Si ya existe el bucket, no modifica sus límites. Las imágenes del bucket público siguen accesibles por URL incluso tras enviarlas a papelera: no subas material privado.
4. `pnpm dev` (puerto 5174). Entra al CMS y verifica que se cargue la copia privada. No uses el cliente V9 para editar después de la migración.

## Pruebas
- `pnpm check`: ESLint, build y pruebas unitarias básicas.
- Edita un título, confirma la fecha de Supabase y recarga. Abre una ventana privada y verifica el contenido público. Duplica un proyecto, ocúltalo, envíalo a papelera, restaura. Prueba dos pestañas editando: una debe reportar conflicto si ambas guardan la misma revisión. Ante conflicto exporta JSON antes de recargar.
- Sube una imagen de prueba; selecciónala desde Multimedia en el campo deseado. Quitar de galería NO elimina el objeto físico; elimina referencias primero. No hay limpieza irreversible automática.
- Verifica 320, 360, 390, 768 y 1366 px; comprueba menú flotante, Login, Dashboard, scroll y efectos. Mide FPS en dispositivos reales. No se garantiza un valor.
- Comprueba que visitantes no puedan leer `portfolio_private` ni ejecutar RPCs de escritura; prueba una cuenta no autorizada en un entorno de pruebas. No publiques datos privados en campos públicos ordinarios.

## Arquitectura
React/Vite → AppRoutes (público + CMS diferido) → ContentEditor / Settings. Supabase Auth → RPC de lectura privada y guardado transaccional con revisión → tabla privada y proyección pública. Storage sirve imágenes públicas. `SectionBackground` alterna logo y relámpago; fallback SVG animado; ScrollReveal revela una sola vez.

## Producción
`pnpm assets:compat` conserva rutas antiguas de imágenes. No comprime ni elimina originales. `pnpm docker:build` crea una imagen local; `docker run --rm -p 127.0.0.1:8080:80 capibara-codex:v10`. Configura HTTPS, dominio y redirect URLs de Supabase antes de publicar. Docker no se ejecutó en el entorno de entrega. Los alias de producción anteriores que no estén en dist requieren recuperación desde el despliegue anterior.

## Límites
No se ha ejecutado SQL remoto, probado navegador/dispositivos, instalado dependencias ni desplegado. La migración cambia el contrato del CMS; restaurar el código V9 no revierte la base de datos. Conserva exportaciones y no apliques una restauración SQL a ciegas. Falta una política de borrado físico revisada, optimización WebP real, auditoría de dependencias, cobertura completa de campos/edición visual y pruebas E2E. Las URLs públicas de fotos no son privadas. Los cambios del CMS se publican al autoguardar; no hay flujo separado de aprobación para versiones visibles.
