# Pulso - Entrenador de mecanografía en español

Aplicación web estática para aprender y practicar mecanografía con la distribución española. Está construida con HTML, CSS y JavaScript puro, sin frameworks, procesos de compilación ni backend.

**Demo:** https://emmanuelvalderrama.github.io/Miportafolio/

Todo el progreso se guarda localmente en el navegador mediante `localStorage`; no requiere cuentas ni envía datos a un servidor propio.

## Funciones

- **Plan progresivo de 35 lecciones en 7 unidades**: fila base (`asdf jklñ`), fila superior, fila inferior, números y símbolos, mayúsculas y puntuación (tildes, `¿ ¡`), palabras frecuentes y frases o párrafos cortos.
- **Desbloqueo secuencial**: cada lección se desbloquea al completar la anterior con un **90 % de precisión** o más.
- **Estrellas**: ★ con 90 % de precisión · ★★ con 95 % y 0,35 PPS · ★★★ con 98 % y 0,50 PPS.
- **Práctica en vivo**: carácter actual resaltado, aciertos en verde, errores en rojo, cronómetro que arranca con la primera tecla, PPS, precisión y errores en tiempo real.
- **Dos modos de error**: estricto (el cursor no avanza hasta pulsar la tecla correcta) o fluido (se sigue escribiendo y los errores quedan marcados en rojo; permite retroceder con Retroceso).
- **Teclado virtual español** con la siguiente tecla resaltada, teclas modificadoras (Shift, AltGr, tecla muerta `´`/`¨`) y guía visual de manos y dedos.
- **Textos libres** (se desbloquean al completar las 35 lecciones): pegar texto, subir archivos `.txt`, `.md` o código fuente (`.py`, `.js`, `.html`, `.css`, `.java`, `.c`, `.cpp`, `.json`, etc.), cargar desde una URL pública con aviso claro si el sitio bloquea CORS, y biblioteca local con edición, borrado y práctica por fragmentos (o del texto completo cuando tiene 12 fragmentos o menos) retomando donde lo dejaste.
- **Opciones para textos libres**: ignorar mayúsculas, ignorar tildes y diéresis (la `ñ` sigue distinguiéndose de la `n`), ignorar signos de puntuación y convertir tabulaciones en 4 espacios.
- **Resultados completos**: PPS destacado, PPM, precisión, tiempo total, errores, teclas que más fallaste, comparación con tu mejor marca anterior y botones para repetir, pasar a la siguiente lección o volver al menú.
- **Estadísticas**: historial de sesiones filtrable (lecciones, textos libres o repaso de fallos), gráficas de evolución de PPS y precisión dibujadas en Canvas, teclas que más fallas, resumen del plan y exportación/importación del progreso en JSON y reinicio total con confirmación.
- **Repaso de fallos**: desde Estadísticas puedes generar una práctica dirigida con tus 4 teclas más falladas (combinadas con vocales para entrenar transiciones). Se registra en el historial como sesión de repaso, tiene sus propias estrellas y mejora con «Repetir».
- **Extras**: tema claro/oscuro/automático, sonidos de tecla y error sintetizados con Web Audio (se pueden silenciar), atajos de teclado (`Esc` pausa/reanuda, `Tab` y luego `Enter` reinicia), accesibilidad (contraste, foco visible, ARIA) y aviso en pantallas pequeñas recomendando un teclado físico.

## Estructura del proyecto

```text
.
├── index.html          Marcado de todas las vistas, diálogos y sprite de iconos SVG
├── styles.css          Hoja de estilos única con temas claro y oscuro (variables CSS)
├── app.js              Lógica completa de la aplicación (JavaScript puro, IIFE)
├── data/
│   ├── lessons.js      Unidades, 35 lecciones y reglas de estrellas (window.PULSO_DATA)
│   └── samples.js      Textos de ejemplo para la biblioteca (window.PULSO_DATA)
└── README.md           Este archivo
```

No hay dependencias externas ni recursos remotos. Las fuentes, imágenes y archivos JavaScript necesarios están disponibles localmente y las rutas usan referencias relativas.

## Probarlo en local

**Opción 1: abrir el archivo directamente**

Haz doble clic en `index.html` (o arrástralo a tu navegador). La app funciona con `file://` porque usa scripts clásicos con `defer` en lugar de módulos ES.

**Opción 2: servidor local (recomendado para probar la carga por URL)**

```bash
# Desde la carpeta del proyecto
python3 -m http.server 8080
# Abre http://localhost:8080 en el navegador
```

También sirve `npx serve .` o cualquier servidor estático.

> Nota: la carga de textos desde una URL usa `fetch` directamente desde el navegador. Algunos sitios bloquean peticiones externas por CORS; en ese caso la app lo explica y ofrece pegar el texto manualmente en la pestaña «Pegar».

## Despliegue

El proyecto está publicado con GitHub Pages en la raíz del repositorio:

```text
https://emmanuelvalderrama.github.io/Miportafolio/
```

Para publicar cambios en esa misma URL:

1. Haz cambios sobre los archivos del proyecto.
2. Confirma los cambios en la rama `main`.
3. Sube el commit con `git push origin main`.
4. En GitHub, comprueba **Settings → Pages**. El sitio debe usar **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`.

## Atajos y detalles útiles

| Acción | Cómo |
| --- | --- |
| Pausar o reanudar | `Esc` o el botón «Pausa» |
| Reiniciar la lección o fragmento | Pulsa `Tab` y justo después `Enter` |
| Retroceder un carácter | `Retroceso` (solo en modo fluido) |
| Tema | Botón de sol/luna en la cabecera o Ajustes → Apariencia |
| Silenciar sonidos | Botón de altavoz en la cabecera o Ajustes → Sonido |
| Exportar / importar progreso | Ajustes → Tus datos |

## Fórmulas

- **PPS** (palabras por segundo) = (caracteres escritos correctamente ÷ 5) ÷ segundos transcurridos.
- **PPM** (palabras por minuto) = PPS × 60.
- **Precisión** = pulsaciones correctas ÷ pulsaciones totales × 100.

## Privacidad

No hay cuentas, cookies, analíticas ni servidores propios. Todo el progreso (lecciones, historial, textos y ajustes) vive únicamente en el `localStorage` de tu navegador bajo la clave `pulso.typing.v1`. Puedes respaldarlo o moverlo a otro dispositivo con Exportar/Importar desde Ajustes.
