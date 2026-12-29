# BICHITO · v0.86
Juego web y PWA. Actualización para la página de GitHub Pages existente.

## Actualizar la página
1. Descomprime este ZIP. En el repositorio existente, desde la misma rama y carpeta que publica GitHub Pages, usa Add file → Upload files.
2. Sube y reemplaza `index.html` y `sw.js` juntos, con un único commit. Opcionalmente actualiza `README.md`. El resto de los archivos se mantiene idéntico a la v0.72.
3. No cambies la URL, ni la rama de publicación, ni la configuración de Pages. Espera al despliegue y abre la web existente con conexión. Si aparece «Nueva versión disponible», actualiza.
4. Si necesitas instalar la página desde cero, sube los siete archivos de este ZIP en la raíz (incluido `.nojekyll`).

## Partidas y PWA
La partida sigue guardándose localmente (misma clave y dominio, sin servidor ni registro).
Antes de actualizar, exporta la partida desde Ajustes y guarda ese archivo fuera del repositorio. Si vienes del HTML local u otro dominio, impórtalo desde Ajustes en la web. No publiques los JSON de guardado.
La instalación y los iconos se conservan. Se ha cambiado la versión de caché del service worker a 0.86 para actualizar los archivos sin borrar las partidas. No borres los datos del sitio para forzar una actualización.

## Privacidad y publicación
Este paquete no incluye archivos de guardado ni las dos fechas con cartas personales. Las funciones de importación de cartas y partidas siguen disponibles. Las cartas que se importen desde el dispositivo permanecen en la partida local.
El juego conserva los créditos integrados. Antes de hacerlo público, confirma los permisos de distribución de textos, música, sonidos y demás materiales de terceros; una atribución no sustituye una autorización. Este paquete técnico no certifica esos permisos ni concede nuevas licencias sobre los contenidos. Consulta los créditos en el juego.
