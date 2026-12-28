# Guía para construir la web de Kinepix

Documento para un agente de IA que programa. Al terminar, la web tiene que verse y comportarse igual que el diseño aprobado, dentro del repositorio `github.com/nicolaslema/Kinepix`, en la carpeta `website/`.

La web tiene cinco páginas: Inicio, Playground, Componentes, Wiki (14 capítulos) y Sistema de diseño. Está en español rioplatense y todas las demos corren con el código real de la librería.

## 1. Qué viene en el paquete

El paquete es una carpeta `website/` que se copia en la raíz del repo.

| Ruta | Qué es |
| --- | --- |
| `GUIA-WEB-KINEPIX.md` | Este documento |
| `referencia/paginas/*.dc.html` | El diseño aprobado: textos, medidas, colores y lógica exactos |
| `referencia/capturas/*.jpg` | Capturas de cada vista. Las altas están cortadas en partes |
| `verificar/` | Compara tu sitio con el diseño: posiciones, textos, colores y letra |
| `src/kinepix/demos.ts` | Módulo de escenas y demos, terminado. No hay que reescribirlo |
| `src/estilos/*.css` | Tipografías, tokens y estilos base, terminados |
| `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx` | Proyecto base que ya compila, con una pantalla de prueba |

Si dos fuentes se contradicen, vale este orden:

1. `verificar/medidas.json`, para posición, tamaño, color y letra.
2. `referencia/paginas/`, para textos, estructura y lógica.
3. Este documento.
4. Las capturas. Sirven para ver el conjunto; los píxeles de las demos cambian en cada cuadro y no se comparan.

## 2. Reglas

- **Copiá, no reinterpretes.** Los textos van letra por letra y los valores (px, `clamp`, colores, tiempos) sin redondear. No agregues secciones, íconos, sombras, degradados, animaciones de entrada ni esquinas redondas.
- **Trabajá sólo dentro de `website/`.** No modifiques `packages/`, `examples/`, `reference/`, `playground/` ni la configuración de la raíz. Leé antes el `CLAUDE.md` del repo.
- **Las demos usan el motor real.** No las cambies por videos, imágenes, CSS ni otra librería.
- **No edites `demos.ts` ni `verificar/`** para que algo pase. Si encontrás un error ahí, explicalo y esperá respuesta.
- **No publiques ni despliegues** nada, ni hagas push, sin que el dueño del repo lo pida.
- `referencia/` está en `.gitignore`: es material de trabajo.

## 3. Tecnología y estructura

Vite, React 19, TypeScript estricto y `react-router` 7. Los estilos van en CSS Modules, uno por página o pieza, sobre `tokens.css` y `base.css`. No sumes Tailwind, librerías de componentes, de animación ni de resaltado de código: `demos.ts` ya trae lo que hace falta.

`@kinepix/*` apunta al código fuente de `packages/` con los alias de `vite.config.ts`, así que no hace falta compilar la librería (sí instalar las dependencias de la raíz) ni esperar a que esté en npm.

```
website/
  index.html
  public/isotipo.svg
  src/
    main.tsx                 enrutador y las cinco rutas
    estilos/                 fuentes.css, tokens.css, base.css
    kinepix/
      demos.ts               ya hecho
      useDemo.ts             monta y desmonta una demo (sección 6)
    piezas/                  Cabecera, Pie, Franja, Boton, Pildora, Deslizador, CajaCodigo, Isotipo
    paginas/
      inicio/  playground/  componentes/  wiki/  sistema/
```

Para empezar:

```bash
npm ci              # en la raíz del repo: packages/react necesita los tipos de React
cd website
npm install
npm run dev        # se tiene que ver "Kinepix" y un planeta girando
npm run build
```

Si ves el planeta, el motor, los alias y las tipografías están bien conectados. Recién ahí reemplazá `main.tsx`.

## 4. Cómo leer los archivos `.dc.html`

Cada archivo es una página. Lo que está dentro de `<x-dc>` es la plantilla, y el `<script data-dc-script>` del final es la lógica, con una clase muy parecida a un componente de React.

| En el diseño | En React |
| --- | --- |
| `{{ nombre }}` | El valor `nombre` que devuelve `renderVals()` |
| `<sc-for list="{{ items }}" as="x">` | `items.map((x) => …)` con `key` |
| `<sc-if value="{{ cond }}">` | `{cond && …}` |
| `<dc-import name="Cabecera" activa="wiki">` | `<Cabecera activa="wiki" />` |
| `style="…"` | Una clase del CSS Module con los mismos valores |
| `class="px b b1"` | Las mismas clases globales de `base.css` |
| `ref="{{ gridRef }}"` | `useRef` |
| `onInput` y `onChange` juntos | Sólo `onChange` |
| `state`, `setState`, `componentDidMount`, `componentWillUnmount` | `useState` y `useEffect` con limpieza |
| `window.KX.algo` | `import { algo } from "../../kinepix/demos"` |
| `href="Wiki.dc.html"` | `<Link to="/wiki">` |

Ignorá `hint-*`, `data-props`, `support.js`, los `/_blob/…`, el `<helmet>` (ya está pasado a `estilos/`) y la espera con `setTimeout` hasta que exista `window.KX`.

Dos detalles que cambian medidas:

- `.b` usa la forma corta `font:`, que devuelve el interlineado a `normal`. No lo cambies por `font-size` y `font-weight` sueltos.
- En Inicio, `.b` mide 18 px; en las demás páginas, 17 px. Poné `className="pagina inicio"` en el envoltorio de Inicio y `className="pagina wiki"` en el de la Wiki.

## 5. Sistema visual

La idea que lo ordena: **la página baja del cielo de noche al atardecer**, con la paleta del paisaje que dibuja el motor. La página Sistema explica las reglas; éstas son las que más se rompen al programar.

### Color

| Uso | Token | Valor |
| --- | --- | --- |
| Fondo general y primera sección | `--cielo-noche` | `#15183f` |
| Segunda sección | `--cielo-crepusculo` | `#23296b` |
| Tercera sección | `--cielo-azul` | `#28408c` |
| Cuarta sección | `--cielo-petroleo` | `#205488` |
| Sección clara, con texto noche | `--cielo-turquesa` | `#4cc7ac` |
| Pie, con texto noche | `--cielo-sol` | `#ffe39a` |
| Fondo de demos y controles | `--panel` | `#1b1e52` |
| Botón secundario y opción apagada | `--control` | `#262b66` |
| Acción principal y elemento activo | `--cian` | `#5fe0e0` |
| Perilla, foco y acción dentro de una demo | `--naranja` | `#ff9452` |
| Nombres de opciones y estado al pasar | `--crema` | `#ffe0a3` |

Sobre cian, naranja y crema el texto es siempre `--cielo-noche`.

### Tipografía

| Uso | Letra |
| --- | --- |
| Título de página | Pixelify Sans 700, `clamp(48px, 6.4vw, 92px)`, 0,96. En Inicio, `clamp(52px, 8vw, 112px)` y 0,94 |
| Título de sección | Pixelify Sans 700, `clamp(34px, 4vw, 56px)`, 1. En Inicio, `clamp(36px, 4.6vw, 64px)` |
| Título de capítulo de la wiki | Pixelify Sans 700, `clamp(38px, 4.8vw, 68px)`, 1 |
| Subtítulos | Outfit 600, de 23 a 34 px |
| Texto | Outfit 400, 18 px, 1,55 |
| Código y nombres de opciones | JetBrains Mono 400, 15 px, 1,7 |

Todos los títulos en Pixelify llevan `font-variant-ligatures: none`; si no, la "fi" de "superficie" se deforma. Usá los paquetes `@fontsource/…` del proyecto base y no los `@fontsource-variable/…`: en ésos la familia se llama distinto y `demos.ts` no la encuentra.

### Forma

- **Esquina escalonada:** clase `.px`. Va en botones, demos, paneles y cajas de código, nunca en campos de texto.
- **Foco:** hacia adentro (`outline-offset: -5px`), porque `clip-path` recorta lo que sale.
- **Franja entre secciones:** 16 px de alto, con los colores de la sección de arriba (A) y la de abajo (B):

```css
background: repeating-conic-gradient(A 0 25%, B 0 50%) 0 0 / 16px 16px;
```

- **Grillas que se acomodan solas:** `repeat(auto-fit, minmax(min(420px, 100%), 1fr))`. El mínimo de cada una está en el archivo de su página. No hacen falta puntos de corte, salvo el de 700 px del índice de la wiki, que ya está en `base.css`.
- **Botones:** 54 px de alto en la página, 48 px dentro de una demo, 44 px las opciones.

## 6. Módulo de demos

`src/kinepix/demos.ts` reúne el motor, las escenas y los dibujos explicativos. Todo lo que monta algo devuelve un objeto con `destroy()`.

| Función | Qué hace |
| --- | --- |
| `fontReady()` | Espera las tipografías, con un tope de 1,8 s. Llamala antes de montar cualquier demo |
| `mountField(canvas, { shapes, count, background, progress, onError })` | Campo WebGL2. Devuelve `{ field, destroy }`, o `null` si no hay WebGL2. Ya conecta puntero, clic y cambio de tamaño |
| `mountGrid(canvas, { config, influences, auto, background })` | Grilla 2D con un puntero automático que cede el control al real. Devuelve `set`, `ripple`, `cell`, `stats`, `size`, `effect` y `destroy` |
| `mountFx(canvas, nombre, fondo)` | Demo de uno de los once efectos |
| `mountEntity(canvas)` | Motor sin grilla, con cuadrados que rebotan |
| `scenes` | `paisaje`, `texto`, `maquina`, `mar`, `planeta`, `galaxia`, `imagen`: funciones que devuelven una forma |
| `word(texto)` | Forma de texto con los colores de la marca |
| `fileShape(archivo)` | Convierte en forma una imagen elegida por la persona. No la sube a ningún lado |
| `sketches` | Dibujos de la wiki: `fixedStep`, `flock`, `stagger`, `forces`, `pingpong`, `surface` |
| `fxDemos` | Configuración de demo de cada efecto |
| `createPixelPreset`, `QualityController` | Salen de la librería |
| `paint(codigo)` | Código a líneas de `{ t, c }` (texto y color) |
| `copy(texto)` | Copia al portapapeles y devuelve si pudo |
| `reduced()` | Si la persona pidió menos movimiento |

El recorrido automático (`auto`) puede ser `"orbit"`, `"tap"` (simula clics), `"sweep"` o `"none"`.

Los `sketches` reciben el canvas y una función que devuelve sus valores actuales. Se llama en cada cuadro, así que tiene que leer de una ref y no de un estado capturado:

```tsx
const valores = useRef({ spring: 70, drag: 9.5, vectors: true, kick: 0, pointer: true });
sketches.forces(canvas, () => valores.current);
```

### Montar una demo

```ts
import { useEffect, type DependencyList, type RefObject } from "react";
import { fontReady } from "./demos";

type Demo = { destroy(): void };

export function useDemo(
  canvas: RefObject<HTMLCanvasElement | null>,
  montar: (el: HTMLCanvasElement) => Demo | null,
  deps: DependencyList = []
) {
  useEffect(() => {
    let viva = true;
    let demo: Demo | null = null;
    void fontReady().then(() => {
      if (viva && canvas.current) demo = montar(canvas.current);
    });
    return () => {
      viva = false;
      demo?.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
```

- Un mismo `<canvas>` no puede pasar de 2D a WebGL. Donde se alterna entre grilla y campo van dos elementos distintos, cada uno con su `key`.
- Con `StrictMode`, cada demo se monta dos veces en desarrollo. Tiene que quedar una sola: revisá que siempre se llame a `destroy()`.
- Los canvas de demo van con `width: 100%; height: 100%; display: block` dentro de un contenedor con alto fijo.
- Las demos se pausan solas fuera de la pantalla. No agregues otro control de visibilidad.

## 7. Rutas

| Ruta | Archivo del diseño | `<title>` |
| --- | --- | --- |
| `/` | `Main.dc.html` | Kinepix, píxeles interactivos para la web |
| `/playground` | `Playground.dc.html` | Playground, Kinepix |
| `/componentes` | `Componentes.dc.html` | Componentes, Kinepix |
| `/wiki/:capitulo` | `Wiki.dc.html` | El nombre del capítulo en el índice, seguido de ", Kinepix" |
| `/sistema` | `Sistema.dc.html` | Sistema de diseño, Kinepix |

- `/wiki` y un capítulo que no existe llevan a `/wiki/elegir`.
- `/playground?motor=campo` abre con el campo elegido. El selector actualiza ese parámetro.
- Al cambiar de página se vuelve arriba, salvo que la dirección tenga `#`. En la Wiki es distinto: ver sección 8.
- `/componentes#efectos` y los demás anclajes (`react`, `presets`, `formas`, `hooks`) tienen que funcionar al entrar directo.
- Al desplegar, el servidor tiene que devolver `index.html` en todas las rutas.
- Los enlaces a GitHub quedan como están en el diseño.

## 8. Página por página

La estructura y los textos están en cada archivo. Acá va lo que no se ve en una captura.

### Cabecera y pie

Se repiten en todas las páginas. En la cabecera, la página actual lleva `aria-current="page"`, color cian y una línea interior de 4 px (`box-shadow: inset 0 -4px 0`). No queda fija al bajar. En teléfono los enlaces pasan a otra línea; no hay menú desplegable.

### Inicio

- **Portada:** un campo de 50.000 píxeles con `paisaje`, `texto`, `maquina` y `mar`, en ese orden.
- **Recorrido automático:** ida y vuelta de 24 s. En cada tramo la forma queda quieta 1,4 s y tarda 2,6 s en pasar a la siguiente:

```ts
const suave = (x: number) => x * x * (3 - 2 * x);
const k = reloj % 24, tramo = Math.floor(k / 4);
const f = suave(Math.max(0, Math.min(1, ((k % 4) - 1.4) / 2.6)));
const progreso = tramo < 3 ? tramo + f : 6 - tramo - f;
```

- `reloj` sólo avanza mientras se reproduce, con pasos de hasta 0,05 s.
- Mover la barra o tocar un nombre pausa el recorrido y va directo a ese valor. Al reproducir de nuevo, `reloj = progreso * 4`.
- Pasale el progreso al motor en cada cuadro con `field.setProgress`. El estado de React se actualiza sólo cuando cambia más de 0,02.
- **Sin WebGL2:** se muestra el mensaje del diseño en lugar del canvas.
- **Campo de comparación:** 24.000 píxeles, `planeta` y `galaxia`, en un ciclo de 12 s: 3 quieto, 3 de ida, 3 quieto, 3 de vuelta.
- **Código:** cuatro pestañas, con React abierta. Al cambiar de pestaña, el botón vuelve a decir "Copiar".

### Playground

Es la página con más lógica. Pasá a TypeScript `config()`, `shapes()`, `code()`, `groupsGrid()` y `groupsField()` tal como están: el código que se muestra tiene que coincidir con lo que se ve.

- Abre con la grilla y los valores de `GRILLA`. "Volver al inicio" los restaura.
- Los cambios se aplican con una espera: 90 ms en la grilla y 250 ms en el campo.
- En la grilla se llama a `grid.set(…)`; no se vuelve a montar, así las celdas siguen desde donde estaban.
- El tamaño de la máscara sale del ancho del canvas: `Math.min(260, ancho * 1.55 / Math.max(3, letras))`.
- El recorrido automático de la grilla es `"tap"` si está activa la onda expansiva o la interferencia, y `"orbit"` si no.
- En el campo se eligen de una a cinco formas. El recorrido sigue el orden en que se agregan, y al agregar una se va a ella.
- Guardá cada forma ya creada y reutilizala. Las formas se comparan por identidad: crear una nueva en cada dibujo las reconstruye todo el tiempo.
- Si se sube una imagen y ya hay cinco formas, reemplaza a la última.
- La línea de estado se actualiza cada 700 ms, con números en formato `es-AR`.
- Los grupos de controles son `<details>`. Base, Texto y Efectos vienen abiertos. Tienen que poder abrirse y cerrarse sin que el siguiente cambio de estado los devuelva a su posición.

### Componentes

- Las 21 demos corren al mismo tiempo: 19 en 2D y 2 en WebGL.
- Las demos de presets suman una textura Perlin de 0,5 y `interactionScope: "all"`. Sin eso, tres de los cuatro presets no muestran nada al pasar el puntero. El texto de la sección lo explica: no lo borres.
- En "PixelCard" y "PixelSurface", la capa de contenido tiene `pointer-events: none` y el botón `auto`, así el fondo sigue reaccionando.
- En "Formas para el campo" se monta un solo campo con las cinco formas. Al elegir otra, el progreso viaja hasta ella pasando por las del medio; con movimiento reducido salta.
- "Copiar" en un efecto copia el bloque `effects: { … }` de ese efecto.

### Wiki

Un solo componente guarda el estado de todos los capítulos, así los valores se conservan al ir y volver.

| Capítulo | Demo |
| --- | --- |
| `elegir` | `mountGrid` o `mountField`, según la primera respuesta |
| `bucle` | `sketches.fixedStep` |
| `fases` | Botones de HTML; avanza una fase cada 1,1 s |
| `celdas` | `mountGrid` con `gap: 30`; lee `grid.cell()` cada 120 ms |
| `influencias` | `mountGrid`, con las influencias que se prenden y apagan |
| `mascaras` | `mountGrid` con línea de tiempo entre HOLA y PIXEL |
| `efectos` | `mountGrid` con los efectos elegidos |
| `formas` | `sketches.surface` |
| `orden` | `sketches.flock` |
| `progreso` | `sketches.stagger` |
| `fuerzas` | `sketches.forces` |
| `buffers` | `sketches.pingpong` |
| `calidad` | Barras de HTML con el `QualityController` real; una medición cada 900 ms |
| `accesibilidad` | `mountField` con `planeta`, `mar` y `galaxia`; se vuelve a montar al cambiar el movimiento |

- Sólo está montada la demo del capítulo abierto.
- Al cambiar de capítulo se sube al comienzo del artículo sólo si quedó por encima de la pantalla.
- "Anterior" y "Siguiente" dan la vuelta: antes del primero está el último.
- En `calidad`, después de cada cambio de nivel se llama a `settle()`, como hace el motor.
- Con movimiento reducido, después de mover un control hay que llamar a `poke()` en el dibujo, porque no se redibuja solo.

### Sistema de diseño

El deslizador y el campo de texto alimentan la demo de al lado, con 80 ms de espera. El bloque de tokens se copia completo.

## 9. Accesibilidad

- Botones, enlaces, campos con etiqueta y `<details>` de verdad, como en el diseño. Nada de `div` con `onClick`.
- Conservá todos los `aria-label`, `aria-pressed`, `aria-current`, `aria-live`, `role` y `aria-hidden`.
- Las opciones que se prenden y apagan usan `aria-pressed`.
- Con movimiento reducido no arranca ningún recorrido automático, y el botón empieza en "Reproducir".
- Todo se tiene que poder usar con teclado, con el foco siempre visible.

## 10. Diferencias que sí tiene que haber

- Las direcciones reales de la sección 7 en lugar de los archivos `.dc.html`.
- Un `<title>` y una `<meta name="description">` por página. Para la descripción, usá la primera frase de la página, sin inventar otra.
- El isotipo como ícono de la pestaña (`public/isotipo.svg`).
- Un componente por cada patrón que se repite, en lugar de estilos repetidos.
- Cada página se carga por separado con `React.lazy`. Mientras carga queda el fondo noche, sin indicador.

Los pesos de los paquetes (4,0, 29,0, 15,6 y 12,6 KB) son de la versión 1.0.0. Dejalos así, salvo que la versión del repo haya cambiado; en ese caso, avisá.

## 11. Orden de trabajo

Terminá cada fase, con su control en verde, antes de empezar la siguiente.

| Fase | Qué se hace | Control |
| --- | --- | --- |
| 1 | Copiar `website/`, instalar y ver el planeta | `npm run build` |
| 2 | Rutas, cabecera, pie, piezas y página Sistema | `npm run verificar -- --solo sistema` |
| 3 | Inicio | `npm run verificar -- --solo inicio` |
| 4 | Wiki, los 14 capítulos | `npm run verificar -- --solo wiki` |
| 5 | Componentes | `npm run verificar -- --solo componentes` |
| 6 | Playground | `npm run verificar -- --solo playground` |
| 7 | Control completo y lista de la sección 12 | `npm run build` y `npm run verificar` |

El verificador necesita el sitio corriendo y Chrome instalado:

```bash
npm run build && npm run preview     # en una terminal
npm run verificar                    # en otra
npm run verificar -- --solo wiki-fuerzas --ancho 390
```

Si Chrome no está en su lugar habitual, indicá la ruta en `CHROME_PATH`. Revisa 19 vistas en 1440 y 390 px y acepta hasta 2 px de diferencia. Como un elemento corrido mueve a todos los de abajo, arreglá siempre la primera diferencia de la lista y volvé a correrlo.

## 12. Cuándo está terminado

**Automático**

- [ ] `npm run build` termina sin errores ni advertencias de tipos.
- [ ] `npm run verificar` dice "Todo coincide" en las 38 comparaciones.
- [ ] `git status` sólo muestra cambios dentro de `website/`.

**A mano, comparando con las capturas**

- [ ] La portada recorre las cuatro formas ida y vuelta, y la barra, los nombres y la pausa responden.
- [ ] En el Playground, cada control cambia la demo y también el código. El código copiado compila en un proyecto aparte, salvo las funciones propias que nombra sin definir (`pintarPaisaje`, `solidoMaquina`, `solidoPlaneta`, `superficieMar`, `espiral`).
- [ ] Subir una imagen la convierte en píxeles.
- [ ] Las 21 demos de Componentes se ven y reaccionan al puntero.
- [ ] Los 14 capítulos muestran su demo y sus controles la modifican.
- [ ] Después de pasar diez veces por todas las páginas, la consola no tiene errores ni avisos de contextos WebGL perdidos.
- [ ] Con movimiento reducido no hay nada que se mueva solo.
- [ ] Todo se puede usar con teclado y en un teléfono, sin desplazamiento horizontal.

Al terminar, informá qué controles pasaron, cuáles no y qué decisiones tomaste. Si algo no quedó igual, decilo: no lo des por hecho.

## 13. Errores comunes

| Síntoma | Causa probable |
| --- | --- |
| Las máscaras o el título 3D salen con otra letra | Se montó antes de `fontReady()` o se usó la versión variable de la tipografía |
| La grilla queda vacía | El contenedor no tiene alto, o es un preset reactivo sin textura |
| "Too many active WebGL contexts" | Falta `destroy()` al salir de una página o capítulo |
| El campo se reconstruye todo el tiempo | Las formas se crean dentro del componente |
| Un control no cambia el dibujo de la wiki | La función de valores leyó un estado viejo; usá una ref |
| Los botones quedan más altos que en el diseño | Se perdió la forma corta `font:` de `.b` |
| El anillo de foco no se ve | Se cambió `outline-offset` a un valor positivo |
| `Cannot find module 'react'` dentro de `packages/` | Falta `npm ci` en la raíz del repo |
| Todo está corrido desde un punto hacia abajo | Un texto cambió o un título ocupa otra cantidad de líneas |
