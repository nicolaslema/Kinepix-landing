# Web de Kinepix: diseño

Fecha: 2026-12-28. Estado: pendiente de aprobación.

Marcas: **[N]** lo decidió Nicolás. **[P]** es una propuesta que se puede corregir.

## Intención

Kinepix ya está en npm (0.1.0) y le falta un sitio propio que muestre qué hace y enseñe a usarlo. El sitio usa la librería igual que cualquier persona que la instale.

**Objetivos**

- Las cinco páginas del diseño aprobado (Inicio, Playground, Componentes, Wiki con 14 capítulos y Sistema), con su aspecto. [N]
- Contenido correcto para la 0.1.0. [N]
- Español e inglés, completos. [N]
- Todo código que se muestre compila con la versión instalada. [P]

**Fuera de alcance:** publicar el sitio, elegir hosting, analítica, buscador, blog, más idiomas y cambios en la librería.

**Sería un fracaso, aunque funcione:** mostrar una API que no existe, mezclar idiomas en una página, o reemplazar demos por videos o imágenes.

## Fuentes

`Docs/website/GUIA-WEB-KINEPIX.md` sigue valiendo para el sistema visual, las piezas, la lógica de cada página, la accesibilidad y los errores comunes. Este documento la reemplaza en: ubicación, dependencias, rutas, idiomas, contenido viejo y verificación.

Las referencias para el contenido nuevo son `API.md`, `Docs/REACT.md`, los README y los tipos del repo `Projectos/Pixel-engine`. Ese repo sólo se lee.

## Enfoques

| Enfoque | Ventaja | Costo |
| --- | --- | --- |
| A. Vite + React sin pregenerar | El más simple | El HTML llega vacío a buscadores y vistas previas |
| **B. React Router 7 con páginas pregeneradas (elegido [N])** | HTML completo por página e idioma; hosting estático | Las demos sólo pueden arrancar en el navegador |
| C. Next.js estático | Lo mismo que B | Se aleja de la base entregada |

## Proyecto

Vive en la raíz de `Projectos/Kinepix-landing`, separado del repo de la librería. [N] `Docs/website/` queda intacto como material de referencia.

- React 19, TypeScript estricto, Vite y React Router 7 en modo framework, con `ssr: false` y la lista completa de rutas en `prerender`.
- `kinepix`, `@kinepix/react`, `@kinepix/gpu`, `@kinepix/core` y `@kinepix/effects`, desde npm y con versión exacta `0.1.0`. Sin alias a código fuente.
- CSS Modules sobre los `tokens.css`, `base.css` y `fuentes.css` entregados. Sin librerías de estilos, animación, traducción ni resaltado.

```
react-router.config.ts   vite.config.ts   package.json
public/                  isotipo, imagen para compartir
src/
  root.tsx  routes.ts
  estilos/
  idiomas/               es, en y las rutas de cada idioma
  kinepix/
    demos.ts             montaje, sin código fuente ajeno
    pintar.ts            resaltado de código, sin motor
    useDemo.ts
    copiado/             archivos internos de la librería
  ejemplos/              código que se muestra en el sitio
  piezas/  paginas/
verificar/
```

### Lo que no está en npm

Se copian a `src/kinepix/copiado/`, con un encabezado que indica origen, commit y licencia MIT:

- `landscape.ts`, `machine.ts`, `waves.ts` y `palette.ts` de `examples/prototype`.
- `QualityController` y la función `sortedIndices` de `packages/gpu/src`.

`createPixelPreset` ya no existe. Las demos de presets usan `createPixelGrid` con `preset`, que es la API pública.

`demos.ts` cambia sólo sus imports, la parte de presets, el texto dibujado (que llega por parámetro según el idioma) y la separación de `pintar.ts`.

### Pregenerado y demos

- El HTML pregenerado incluye textos, enlaces y código resaltado. Los canvas llegan vacíos, con su alto fijo para que nada salte.
- El motor se carga dentro de `useEffect`, con import dinámico. Al generar páginas no se ejecuta nada que use `window`, `document` o WebGL.
- El estado inicial es igual en servidor y navegador. La preferencia de movimiento reducido se lee después de montar.
- `useDemo` destruye la demo al salir o cambiar de idioma, también si se sale antes de que termine de cargar.

## Idiomas

Inglés en la raíz y español en `/es`. [N]

| Página | Inglés | Español |
| --- | --- | --- |
| Inicio | `/` | `/es` |
| Playground | `/playground` | `/es/playground` |
| Componentes | `/components` | `/es/componentes` |
| Wiki | `/wiki/:chapter` | `/es/wiki/:capitulo` |
| Sistema | `/system` | `/es/sistema` |

- Los capítulos en español usan los nombres de la guía. En inglés: `choosing`, `loop`, `phases`, `cells`, `influences`, `masks`, `effects`, `shapes`, `order`, `progress`, `forces`, `buffers`, `quality`, `accessibility`. [P]
- El parámetro del playground es `?engine=grid|field` en inglés y `?motor=grilla|campo` en español.
- `/wiki` y los capítulos desconocidos llevan al primero de su idioma. Otra dirección desconocida muestra una página simple con un enlace al inicio.
- No hay redirección automática por idioma del navegador: cada dirección muestra siempre lo mismo. [P]
- **Selector:** enlaces "EN" y "ES" al final de la cabecera, con el estilo de los demás. Llevan a la misma página, capítulo y parámetro equivalente, y marcan el actual con `aria-current`. Conservar los ajustes hechos en el playground al cambiar de idioma queda fuera.
- **Textos:** un módulo por página e idioma. El español define el tipo y el inglés tiene que cumplirlo: si falta un texto, no compila.
- Se traduce también lo que no se ve en el cuerpo: títulos, descripciones, `aria-label`, texto dibujado en canvas, mensajes de error y comentarios e identificadores del código de ejemplo.
- El español es rioplatense. El inglés es natural, no literal. Los números usan `es-AR` y `en-US`.
- Cada página lleva su `lang`, título, descripción, `canonical`, `hreflang` (`en`, `es`, `x-default` al inglés) y datos para compartir. La dirección base sale de `SITE_URL`; sin ella, se omiten las etiquetas que necesitan una dirección absoluta.

## Contenido para 0.1.0

Regla: se conservan la estructura visual y el tono; cambia lo que ya no es cierto. Lo que sigue siendo cierto queda letra por letra en español.

### Inicio

- "Del repo a tu página" pasa a "De npm a tu página". Se quita que no está publicado.
- Pestañas: **Instalar** (`npm install kinepix`, `@kinepix/react` y `@kinepix/gpu`, con para qué sirve cada uno), **React** (`PixelGrid` con contenido), **Sin framework** (`createPixelGrid`) y **GPU** (se conserva, salvo que no compile).
- "Cinco paquetes": se agrega `kinepix` con el mismo formato de fila. Los pesos se miden sobre los paquetes instalados, con el método que ya usa la librería (gzip, sin minificar, sin dependencias), y se indica la versión 0.1.0.
- En la comparación de motores, la grilla dibuja con WebGL2 cuando conviene y con Canvas 2D si no. También se corrige la lista de paquetes.

### Componentes

Siguen siendo 21 demos. Las cinco fichas pasan a ser: [P]

| Antes | Ahora | Demo |
| --- | --- | --- |
| `PixelGridCanvas` | `PixelGrid` | HOLA / HELLO letra por letra |
| `PixelCard` | `PixelGrid` con contenido | Contenido y botón que lanza una onda por `ref` |
| `PixelSurface` | `createPixelGrid` | La grilla detrás de un elemento, sin React |
| `PixelCanvas` | `Engine` | Cuadrados que rebotan, con una entidad propia |
| `PixelField` | `PixelField` | Igual |

- El título "Componentes de React" pasa a "Componentes", porque dos fichas no son de React.
- **Presets:** los mismos cuatro, con descripciones revisadas. Se corrige el texto sobre presets que "no muestran nada": `card-soft` y `card-ripple` ahora traen textura.
- **Efectos:** los mismos once. Se revisan los valores por defecto (el de `dissolve.speed` es 0,85) y "Copiar" entrega la opción como prop, por ejemplo `waveWobble`, en vez del bloque `effects`.
- **Formas:** igual.
- **Hooks:** quedan `usePixelGrid`, `usePixelField` y `useScrollProgress`. Se suman `getScrollProgress` y `defineEffect`, y la sección pasa a llamarse "Hooks y funciones".

### Playground

- Mismos controles y aspecto. La demo de la grilla y el código salen de un único objeto de opciones de `PixelGrid`, para que no puedan diferir.
- En React se muestra `PixelGrid`; sin framework, `createPixelGrid`. Los cambios se aplican con `setOptions`, sin volver a montar.
- El puntero automático de las demos se conserva.
- La API nueva permite más opciones (`depth`, `sequence`, `image`). No se agregan controles en esta versión. [P]

### Wiki

Se conservan los 14 capítulos y sus demos. Cada afirmación y cada número se contrasta con el código de la 0.1.0. Ya se sabe que hay que revisar los paquetes y el dibujo en `elegir`, los nombres de opciones en `influencias`, `travel` en `mascaras`, y los lectores de pantalla en `accesibilidad`, porque `PixelGrid` ahora lee su texto. Los enlaces a archivos del repo existen todos.

### Sistema y pie

El contenido se conserva. En el pie, la descripción y los enlaces siguen igual; el selector de idioma está sólo en la cabecera.

## Ejemplos de código

Los ejemplos fijos viven en archivos `.ts` y `.tsx` reales de `src/ejemplos/`, que se compilan con el resto y se muestran como texto. Para el código generado por el playground, una prueba compila una muestra que cubre cada opción en los dos lenguajes. Las funciones que el ejemplo nombra sin definir se declaran sólo en la prueba.

## Verificación

El verificador entregado no puede dar verde tal cual: hay texto nuevo y un selector que corre la cabecera. Se copia a `verificar/` y se adapta; el original queda en `Docs/`.

- Apunta a las rutas en español y oculta el selector al medir, así la cabecera se compara con el diseño.
- Compara cada sección respecto de su propio inicio. Un cambio aprobado arriba no marca todo lo que sigue.
- Una lista corta nombra las secciones que cambian a propósito. Nicolás las aprueba con capturas y recién ahí se guardan sus medidas nuevas. Fuera de esa lista rige la tolerancia de 2 px.
- En inglés no se comparan medidas: se controla que no haya desborde horizontal, texto cortado, errores de consola ni textos sin traducir, en 1440 y 390 px.
- Las vistas se revisan en paralelo, con pocas pestañas a la vez para no agotar los contextos WebGL.

**Está terminado cuando:**

1. Compilan los tipos, el sitio y los ejemplos.
2. Pasan las 38 comparaciones en español y las 38 revisiones en inglés.
3. El HTML generado de cada ruta tiene su texto, idioma, título y enlaces al otro idioma.
4. No hay avisos de hidratación ni contextos WebGL perdidos tras recorrer diez veces las páginas.
5. Se cumple la lista manual de la sección 12 de la guía: teclado, teléfono, movimiento reducido y subida de imagen.

## Orden

1. Proyecto base: paquetes de npm, un planeta girando y una ruta pregenerada por idioma.
2. Idiomas, cabecera, pie, piezas y Sistema.
3. Inicio.
4. Wiki.
5. Componentes.
6. Playground.
7. Control completo.

Cada etapa se cierra en los dos idiomas y con su control en verde.

## Queda a criterio de quien programa

Nombres internos, división de componentes, forma de cargar los ejemplos como texto y herramienta de pruebas. Si algo de la librería publicada está roto, se informa y no se tapa con una copia del código.

## Pendiente, sin frenar el trabajo

El dominio final. Hace falta antes de publicar, para `SITE_URL`.
