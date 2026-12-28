# Web de Kinepix: plan de implementación

> **Para agentes:** usar superpowers:executing-plans, tarea por tarea. Los pasos llevan casillas.

**Objetivo:** el sitio de Kinepix, en español e inglés, usando la 0.1.0 desde npm.

**Arquitectura:** React Router 7 en modo framework, sin servidor y con todas las rutas pregeneradas. Los textos son módulos tipados por idioma. El motor se carga sólo en el navegador, desde `useDemo`.

**Tecnología:** React 19, TypeScript estricto, Vite, React Router 7, CSS Modules, Vitest, playwright-core.

**Diseño:** `Docs/superpowers/specs/2026-12-28-kinepix-web-design.md`. Detalle visual: `Docs/website/GUIA-WEB-KINEPIX.md` y `Docs/website/referencia/paginas/`.

## Restricciones globales

- `kinepix` y `@kinepix/*` exactamente en `0.1.0`, desde npm. No se toca `Projectos/Pixel-engine`.
- `Docs/website/` no se modifica.
- Los valores visuales se copian sin redondear. Nada de sombras, degradados ni esquinas redondas.
- Inglés en `/`, español en `/es`. Ningún texto visible fuera de `src/idiomas/`.
- Nada que use `window` o WebGL corre al generar las páginas.
- No se publica ni se hace push.

## Foco de revisión

1. Salir de una página antes de que cargue el motor: no debe quedar una demo viva (tarea 1).
2. Entrar directo a `/es/wiki/no-existe` o `/wiki`: lleva al primer capítulo del idioma (tarea 4).
3. Cambiar de idioma en `/wiki/masks` o `/playground?engine=field`: misma vista en el otro idioma (tarea 2).
4. Texto vacío o de una sola letra en el playground: la demo sigue y el código compila (tarea 6).
5. Subir un archivo que no es imagen: mensaje claro y la escena anterior intacta (tarea 6).

## Tarea 1: base

**Archivos:** `package.json`, `tsconfig.json`, `vite.config.ts`, `react-router.config.ts`, `src/root.tsx`, `src/routes.ts`, `src/estilos/*`, `src/kinepix/{demos,pintar,useDemo}.ts`, `src/kinepix/copiado/*`.

**Produce:**
- `useDemo(montar: (el: HTMLCanvasElement, kx: KX) => Demo | null, deps?): RefObject<HTMLCanvasElement | null>`, con `type KX = typeof import("./demos")` y `type Demo = { destroy(): void }`
- `pintar(codigo: string): { t: string; c: string }[][]`

- [ ] Prueba: `pintar` conserva el código letra por letra. Prueba: `useDemo` desmontado antes de cargar no llama a `montar`.
- [ ] Copiar los archivos internos con encabezado de origen; adaptar los imports de `demos.ts`.
- [ ] `npm run build` genera `/` y `/es`; en Chrome se ve el planeta, sin errores de consola.
- [ ] Commit.

## Tarea 2: idiomas, piezas, cabecera, pie y Sistema

**Archivos:** `src/idiomas/{rutas,contexto}.ts(x)`, `src/idiomas/{es,en}/*.ts`, `src/piezas/*`, `src/paginas/sistema/*`, `verificar/*`.

**Produce:**
- `type Idioma = "en" | "es"`; `type Pagina = "inicio" | "playground" | "componentes" | "wiki" | "sistema"`
- `ruta(idioma, pagina, capitulo?): string`; `equivalente(url: string, destino: Idioma): string`; `todasLasRutas(): string[]`
- `metadatos(idioma, pagina, capitulo?)` para `meta` de cada ruta
- Piezas: `Pagina`, `Seccion`, `Franja`, `Boton`, `Pildora`, `Deslizador`, `CajaCodigo`, `Lienzo`

- [ ] Pruebas: 36 rutas únicas; `equivalente("/wiki/masks", "es") === "/es/wiki/mascaras"`; `equivalente("/es/playground?motor=campo", "en") === "/playground?engine=field"`; ida y vuelta para todas.
- [ ] Implementar piezas y Sistema con sus dos idiomas.
- [ ] Verificador por sección, con selector oculto; `npm run verificar -- --solo sistema` en verde.
- [ ] Commit.

## Tarea 3: Inicio

**Archivos:** `src/paginas/inicio/*`, `src/idiomas/{es,en}/inicio.ts`, `src/ejemplos/*`, `scripts/pesos.mjs`.

- [ ] Prueba: `recorrido(reloj)` da 0 en 0, 1 en 4, 3 en 12 y 0 en 24.
- [ ] Contenido 0.1.0 según el diseño, con pesos medidos sobre `node_modules`.
- [ ] Verificar: las secciones que no cambian coinciden; captura de las que cambian. Commit.

## Tarea 4: Wiki

**Archivos:** `src/paginas/wiki/*`, `src/idiomas/{es,en}/wiki.ts`.

- [ ] Contrastar cada afirmación con el código 0.1.0 y anotar las correcciones.
- [ ] 14 capítulos con un solo estado; `/wiki` y desconocidos van al primero.
- [ ] Verificar los 14 capítulos a 1440 y 390 px. Commit.

## Tarea 5: Componentes

**Archivos:** `src/paginas/componentes/*`, `src/idiomas/{es,en}/componentes.ts`.

- [ ] 21 demos; presets con `createPixelGrid`; fichas y hooks según el diseño.
- [ ] Verificar secciones sin cambios; capturas del resto. Commit.

## Tarea 6: Playground

**Archivos:** `src/paginas/playground/{opciones,codigo}.ts`, vista, `src/idiomas/{es,en}/playground.ts`.

**Produce:** `opcionesGrilla(estado, ancho): PixelGridOptions`; `codigoGrilla(opciones, lenguaje, idioma): string`; `codigoCampo(estado, lenguaje, idioma): string`

- [ ] Prueba: el código generado compila con TypeScript para cada opción, en los dos lenguajes, con texto vacío y de una letra.
- [ ] Prueba: un archivo que no es imagen da un error y conserva las formas.
- [ ] Verificar a 1440 y 390 px. Commit.

## Tarea 7: control completo

- [ ] `npm run build`, pruebas, verificador completo en español y revisión en inglés.
- [ ] HTML de cada ruta: `lang`, título, descripción y `hreflang`.
- [ ] Teclado, movimiento reducido, diez recorridos sin contextos WebGL perdidos, subida de imagen.
- [ ] Revisión final del código e informe con las secciones que Nicolás tiene que aprobar. Commit.
