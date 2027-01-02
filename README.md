# BICHITO · v0.93
Actualización de la PWA existente.

## Actualización
1. Desde BICHITO v0.92, Ajustes → Exportar partida. Guarda el JSON en el dispositivo, nunca lo subas a GitHub.
2. Descomprime este ZIP. En el repositorio existente y la misma rama/carpeta de GitHub Pages, usa Add file → Upload files. Selecciona todos los archivos descomprimidos juntos (no el ZIP). Los audios y los iconos conservan sus nombres; deben quedar junto a index.html.
3. Commit directo a main con título «BICHITO v0.93». No cambies la dirección de la web ni borres los datos de la app. Espera al despliegue y abre la app con internet.
4. Si necesitas restaurar una partida, utiliza Ajustes → Importar partida, únicamente con tu propio JSON de copia.

Se mantiene la clave localStorage y el identificador, ámbito y dirección inicial de la PWA. La caché se actualiza sin eliminar el guardado. El nuevo service worker abre la copia local del juego inmediatamente si está instalada; al activar una versión nueva, el juego la utiliza en una apertura posterior, tras terminar el despliegue y la actualización de la caché. Android puede conservar temporalmente el icono de la pantalla inicial. La música se descarga en segundo plano tras entrar; para disponer de toda la música sin conexión, deja la app abierta y conectada durante la primera carga. Los sonidos cortos siguen integrados.
El PIN de pruebas es una barrera local, no autenticación de servidor. No hay push ni datos de partida en el paquete. Conserva los permisos de distribución de las pistas, imágenes y demás contenidos antes de publicarlos.
