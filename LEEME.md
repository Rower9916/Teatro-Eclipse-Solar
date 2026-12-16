# Sitio web de Eclipse Solar (versión para GitHub Pages)

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html`, `styles.css`, `site.js`, `common.js`, `qrcode.js` | El sitio público. No necesitas tocarlos. |
| `data.json` | **Todos tus datos**: eventos, cursos, entradas, certificados, textos y contacto. |
| `admin.html`, `admin.js` | Herramienta para editar `data.json`. **Se usa en tu computador. No hace falta subirla** (si la subes, no pasa nada grave: no guarda nada por sí sola). |
| `img/` | Fotos y documentos del sitio. Aquí pones también tu QR de Deuna. |
| `sitemap.xml`, `robots.txt`, `favicon.svg` | Para que Google encuentre el sitio. |

## Publicar el sitio (una sola vez)

1. Crea una cuenta gratis en https://github.com
2. Pulsa **New repository**. Nómbralo `eclipse-solar`, déjalo **Public** y créalo.
3. En el repositorio, pulsa **Add file → Upload files** y arrastra **todo el contenido** de esta carpeta (los archivos y la carpeta `img`). Pulsa **Commit changes**.
4. Ve a **Settings → Pages**. En **Branch** elige `main` y la carpeta `/ (root)`. Pulsa **Save**.
5. Espera 1 o 2 minutos. Tu sitio queda en `https://TUUSUARIO.github.io/eclipse-solar/`.

## Configurar tus datos (una sola vez)

1. Abre `admin.html` haciendo doble clic. Pulsa **Elegir data.json** y selecciona el de esta carpeta.
2. En **Ajustes** escribe:
   - La **dirección pública** (la del paso 5). Los QR de certificados y entradas apuntan a ella.
   - Tu cuenta de **Deuna**. Copia la imagen de tu QR a la carpeta `img` (por ejemplo `img/deuna-qr.png`) y escribe esa ruta.
   - Opcional: el enlace de un **formulario de Google** si quieres que suban el comprobante ahí.
   Pulsa **Guardar cambios**.
3. Descarga ahí mismo `sitemap.xml` y `robots.txt` (botones en Ajustes, sección «Para Google»).
4. En **Eventos**, edita o elimina el evento de ejemplo y crea los reales. En **Cursos**, agrega precios y horarios.
5. Pulsa **Descargar data.json**. Reemplaza el `data.json` de tu carpeta y sube los archivos nuevos a GitHub (**Add file → Upload files**, y confirma que reemplazas).

## Uso diario

- **Nuevo evento, curso o texto**: edítalo en `admin.html`, descarga `data.json` y súbelo a GitHub.
- **Certificados**: en la pestaña Certificados pulsa **Emitir certificados**. Puedes pegar varios nombres, uno por línea. Cada uno recibe un código único y un QR. Pulsa **Ver y descargar** para obtener la imagen, o **Copiar enlace** para mandar el enlace de verificación. Cuando termines, descarga `data.json` y súbelo. **El certificado solo se podrá verificar en la web una vez que subas el `data.json` nuevo.**
- **Entradas**: cuando alguien te envíe su comprobante de Deuna por WhatsApp y lo apruebes, usa **Emitir entrada** y envíale el enlace (botón WhatsApp). Después sube el `data.json`.
- **Anular** un certificado o una entrada: botón Anular, descarga y sube el `data.json`.

Cada vez que subes archivos a GitHub, el sitio se actualiza en uno o dos minutos.

## Aparecer en Google

1. Entra a https://search.google.com/search-console con tu cuenta de Google.
2. Agrega una propiedad de tipo **Prefijo de URL** con la dirección de tu sitio.
3. Verifica la propiedad con el método que te ofrezca (lo más simple: subir a GitHub el archivo HTML que te dan).
4. En **Sitemaps**, escribe `sitemap.xml` y envíalo.
5. Pulsa **Inspección de URL**, pega tu dirección y pide **Solicitar indexación**.

Google tarda de unos días a unas semanas en mostrar el sitio. Buscar «Eclipse Solar Quito» no garantiza el primer lugar: depende de la competencia y del tiempo.

## Dominio propio (opcional)

Si compras un dominio (por ejemplo `eclipsesolar.com`), en **Settings → Pages → Custom domain** de GitHub escribes el dominio y sigues las instrucciones de DNS que te muestra. Después actualiza la dirección pública en Ajustes y vuelve a generar `sitemap.xml` y `robots.txt`.

## Cosas que debes saber

- **Privacidad**: `data.json` es público. Cualquiera puede leerlo. Por eso los certificados solo guardan el nombre (no la cédula) y las entradas solo nombre e inicial del apellido.
- **Quién puede emitir**: solo quien tenga el archivo `data.json` y acceso a tu GitHub puede publicar cambios.
- **Entradas ya usadas**: esta versión no registra qué entradas ya entraron. Llévalo en tu lista el día del evento.
- **Pagos**: no hay cobro automático. El cliente paga con el QR de Deuna y tú apruebas el comprobante.
- **Probar en tu computador**: abrir `index.html` con doble clic no carga los datos. Usa GitHub Pages, o en esta carpeta ejecuta `python3 -m http.server` y abre http://localhost:8000
