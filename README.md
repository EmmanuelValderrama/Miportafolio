# Portfolio — Desarrollador Full-Stack

Portfolio personal bilingüe (ES/EN) con estética brutalista. Construido con HTML, CSS y JavaScript puro: sin frameworks, sin build y listo para publicar en GitHub Pages.

## Vista rápida

- Diseño responsive con menú móvil accesible.
- Cambio de idioma ES/EN persistente (se guarda en `localStorage`).
- Animaciones de entrada, marquesinas y microinteracciones (respetan `prefers-reduced-motion`).
- Sección de proyectos preparada para que agregues los tuyos.
- Certificados de Platzi importados automáticamente desde el perfil público.
- Contador de rutas completadas actualizado automáticamente desde el perfil público.
- GitHub Action semanal que actualiza los certificados y vuelve a publicar.
- Metadatos SEO y Open Graph actualizados según el idioma.
- Cero dependencias de JavaScript. Solo Google Fonts para la tipografía.

## Estructura

```text
.
├── index.html          # Todo el contenido y la estructura
├── styles.css          # Estilos, paleta, responsive y animaciones
├── script.js           # Traducciones ES/EN, menú, scroll y navegación activa
├── scripts/
│   └── fetch_platzi.py # Importa los certificados desde el perfil de Platzi
├── data/
│   └── certificates.json # Copia de los certificados importados
├── .github/
│   └── workflows/
│       └── update-platzi.yml # Actualización automática semanal
├── assets/
│   └── favicon.svg
├── .nojekyll           # Evita que GitHub Pages procese el sitio con Jekyll
├── robots.txt          # Permite la indexación del sitio
└── README.md
```

## Ver el sitio en local

Abre `index.html` directamente en el navegador. Para probar el cambio de idioma persistente y todo el JavaScript sin restricciones de `file://`, es mejor levantar un servidor local:

```bash
python3 -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Personalización

### 1. Tus datos

El sitio ya está configurado con:

- Nombre: **Emmanuel Valderrama**.
- Correo: **emanuelvalderrama234@gmail.com**.
- GitHub: **https://github.com/EmmanuelValderrama**.
- Platzi: **https://platzi.com/p/emanuelvalderrama234/**.

Si cambias de correo o de usuario, actualiza `index.html` (sección de contacto y enlaces sociales) y `script.js` (traducciones `meta.title` y `meta.description`). La bio, el rol y la descripción del hero están en `script.js`, en las claves `hero.desc`, `about.p1` y `about.p2`.

### 2. Proyectos

En `index.html`, dentro de `<section id="proyectos">`, hay tres tarjetas comentadas con `<!-- EDITAR ... -->`.

Para cada proyecto real:

1. Cambia el título y la descripción. Si quieres que el texto cambie de idioma, edita las claves `projects.p1name`, `projects.p1desc`, etc. en `script.js` (y sus equivalentes en inglés).
2. Actualiza las etiquetas de tecnologías dentro de `<ul class="tags">`.
3. Reemplaza el `<span class="project-link project-link--disabled">` por un enlace real:

```html
<a class="project-link" href="https://tu-proyecto.com" target="_blank" rel="noopener noreferrer">
  Ver proyecto <span aria-hidden="true">→</span>
</a>
```

4. Opcional: cambia el estado `Próximamente` por `Publicado` o `En vivo`. Si quieres traducirlo, agrega una clave nueva en `script.js`.

Para agregar más tarjetas, duplica un `<article class="project-card">` completo y ajusta el número y el contenido. El grid se adapta automáticamente.

### 3. Certificados de Platzi

Los certificados **se importan automáticamente** desde tu perfil público de Platzi:

1. `scripts/fetch_platzi.py` descarga `https://platzi.com/p/emanuelvalderrama234/`.
2. Lee el bloque de datos estructurados (`JSON-LD`) que Platzi publica para SEO.
3. Extrae el nombre, la fecha y el enlace de cada certificado.
4. Regenera las tarjetas dentro de `index.html`, entre los marcadores `PLATZI_CERTIFICATES_START` y `PLATZI_CERTIFICATES_END`.
5. Guarda una copia en `data/certificates.json`.

Para actualizar manualmente:

```bash
python3 scripts/fetch_platzi.py
```

La GitHub Action `.github/workflows/update-platzi.yml` lo ejecuta automáticamente todos los lunes y también se puede lanzar a mano desde la pestaña **Actions** del repositorio. Cuando detecta cambios, hace commit y GitHub Pages vuelve a publicar el sitio.

Si cambias de usuario de Platzi, actualiza la constante `USERNAME` al inicio de `scripts/fetch_platzi.py` y el enlace del perfil en `index.html`.

> Nota: el importador depende de los datos estructurados públicos de Platzi. Si Platzi cambia su HTML, el script fallará de forma visible en Actions y las tarjetas ya publicadas seguirán funcionando.

### 4. Colores y tipografía

Todo el sistema visual está en `:root`, al inicio de `styles.css`:

```css
:root {
  --paper: #f3f0e7;   /* fondo */
  --ink: #0b0b0b;     /* texto y bordes */
  --acid: #d9ff3d;    /* acento principal */
  --hot: #ff5a1f;     /* acento secundario */
  --platzi: #98ca3f;  /* acento Platzi */
  --blue: #2b4bff;    /* foco y detalles */
}
```

Las fuentes son **Archivo Black** (títulos), **Space Grotesk** (texto) y **Space Mono** (detalles técnicos), cargadas desde Google Fonts en `index.html`.

### 5. Idiomas

Las traducciones están en `script.js`, en el objeto `translations`. Cada clave existe en `es` y `en`. Si agregas un texto nuevo:

1. Añade `data-i18n="mi.clave"` al elemento en `index.html`.
2. Agrega la clave en ambos idiomas dentro de `translations`.

Para atributos como `aria-label`, usa `data-i18n-aria-label="mi.clave"`.

## Publicar en GitHub Pages

### Opción A: desde la rama principal (la más sencilla)

1. Crea un repositorio en GitHub, por ejemplo `mi-portafolio`.
2. Sube estos archivos a la rama `main`:

```bash
git init
git add .
git commit -m "Primer version del portfolio"
git branch -M main
git remote add origin https://github.com/EmmanuelValderrama/mi-portafolio.git
git push -u origin main
```

3. En GitHub, entra a **Settings → Pages**.
4. En **Source**, selecciona **Deploy from a branch**.
5. Elige la rama **main** y la carpeta **/ (root)**. Guarda.
6. Espera un minuto y visita `https://EmmanuelValderrama.github.io/mi-portafolio/`.

### Opción B: repositorio de usuario

Si nombras el repositorio `EmmanuelValderrama.github.io`, el sitio se publica en `https://EmmanuelValderrama.github.io/` sin subcarpeta. Los pasos son los mismos.

### Notas sobre GitHub Pages

- El archivo `.nojekyll` ya está incluido para que GitHub Pages sirva los archivos tal cual.
- No hay proceso de build: lo que subes es lo que se publica.
- Si cambias el nombre del repositorio, no necesitas tocar rutas: todas son relativas.
- Para un dominio propio, configúralo en **Settings → Pages → Custom domain** y agrega un archivo `CNAME` con tu dominio.

## Checklist antes de publicar

- [x] Nombre, correo y enlaces sociales actualizados.
- [x] Certificados reales importados desde Platzi.
- [ ] Reemplazar los tres proyectos de ejemplo cuando estén listos.
- [ ] Actualizar el favicon (`assets/favicon.svg`) si quieres tus iniciales.
- [ ] Probar en móvil y en escritorio.
- [ ] Revisar el cambio de idioma ES/EN.
- [ ] Verificar que no queden enlaces `#` ni usuarios de ejemplo en proyectos.

## Licencia

Uso personal. Puedes adaptar el diseño y el código libremente.
