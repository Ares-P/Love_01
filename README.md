# oscxr_ — Para Sharon

Sitio web romántico e interactivo creado con HTML, CSS y JavaScript puro.

## Cómo abrirlo
1. Descomprime la carpeta `Love`.
2. Abre `index.html` con Chrome, Edge u otro navegador moderno.
3. Necesitas conexión a internet para cargar las fuentes de Google y el reproductor de Spotify.

No requiere Node.js, instalación de dependencias ni base de datos.

## Personalizar el mensaje de bienvenida y la carta
Abre `js/content.js`.

- `welcomeTitle`: título de bienvenida.
- `welcomeMessage`: mensaje que aparece debajo del título.
- `letterText`: escribe aquí tu carta personal. Puedes usar saltos de línea dentro de las comillas invertidas.

Ejemplo:

```js
letterText: `Hola Sharon,

Quiero que sepas lo importante que eres para mí...

Con cariño,
Oscar`
```

## Cambiar colores
Abre `css/styles.css` y modifica las variables que están al inicio dentro de `:root`:
- `--bg`: fondo principal.
- `--panel` y `--panel2`: fondos de tarjetas.
- `--blue` y `--blue2`: tonos azules.
- `--white` y `--muted`: textos.

## Música
El reproductor oficial de Spotify está al final de la página. Si Spotify no permite reproducir la canción desde el reproductor integrado, se puede abrir desde Spotify usando el enlace original:
https://open.spotify.com/intl-es/track/4YR75fZeEXYgmWj7bjX4wM

## Fecha de inicio
El contador utiliza el 1 de octubre de 2026. Si en algún momento necesitas cambiarla, busca `new Date(2026, 9, 1)` en `js/main.js`.

## Publicar en internet
Puedes subir el contenido de esta carpeta a GitHub Pages, Netlify o Cloudflare Pages. No hace falta configurar un backend.


## Reproducción de la canción
El reproductor integrado de Spotify no puede obligar a reproducir la canción completa. Si solo reproduce una vista previa, depende de las condiciones de Spotify, del inicio de sesión y de la disponibilidad de reproducción en el navegador. El botón **“Abrir canción completa en Spotify”** lleva a la canción en la aplicación o web oficial. Para escuchar la canción completa desde la propia página, se necesitaría un archivo de audio que tengas derecho a usar y alojar.

## Diseño para celular
El sitio incluye estilos responsivos para pantallas pequeñas, navegación desplegable y ajustes específicos para teléfonos. Se recomienda probarlo en Chrome móvil y mantener conexión a internet para Spotify y las fuentes.
